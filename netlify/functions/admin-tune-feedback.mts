import type { Config, Context } from '@netlify/functions';
import { GoogleGenAI } from '@google/genai';
import { getApps, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import firebaseConfig from '../../firebase-applet-config.json';

const adminApp = getApps()[0] ?? initializeApp({ projectId: firebaseConfig.projectId });
const adminAuth = getAuth(adminApp);
const ADMIN_EMAILS = new Set(['hello.escapeless@gmail.com', 'vothithuthao15677@gmail.com']);

const ALLOWED_CATEGORIES = new Set(['pronunciation', 'grammar', 'vocabulary', 'fluency']);

function jsonError(status: number, code: string, error: string): Response {
  return Response.json({ error, code }, { status });
}

export default async (req: Request, _context: Context): Promise<Response> => {
  const match = /^Bearer\s+(.+)$/i.exec(req.headers.get('authorization') || '');
  if (!match) {
    return jsonError(401, 'AUTH_REQUIRED', 'Admin sign-in required.');
  }

  try {
    const decoded = await adminAuth.verifyIdToken(match[1]);
    const email = typeof decoded.email === 'string' ? decoded.email.toLowerCase() : '';
    if (decoded.email_verified !== true || !ADMIN_EMAILS.has(email)) {
      return jsonError(403, 'FORBIDDEN', 'Admin access required.');
    }
  } catch {
    return jsonError(401, 'AUTH_REQUIRED', 'Session expired, please sign in again.');
  }

  const apiKey =
    (typeof Netlify !== 'undefined' ? Netlify.env.get('GEMINI_API_KEY') : undefined) ||
    process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return jsonError(
      500,
      'NO_API_KEY',
      'GEMINI_API_KEY is not configured in Environment Variables.'
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return jsonError(400, 'BAD_JSON', 'Invalid JSON body.');
  }

  const draftNote = typeof body.draftNote === 'string' ? body.draftNote.trim().slice(0, 600) : '';
  const learnerMistake =
    typeof body.learnerMistake === 'string' ? body.learnerMistake.trim().slice(0, 300) : '';
  const lessonTitle =
    typeof body.lessonTitle === 'string' ? body.lessonTitle.trim().slice(0, 120) : '';
  const category =
    typeof body.category === 'string' && ALLOWED_CATEGORIES.has(body.category)
      ? body.category
      : 'pronunciation';

  if (!draftNote && !learnerMistake) {
    return jsonError(400, 'BAD_INPUT', 'Please enter a mistake or draft note first.');
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const prompt = `You are a warm, practical bilingual Vietnamese-English speaking & grammar coach helping an English teacher write clear feedback for a beginner/elementary Vietnamese learner's Error Bank.

Lesson context: ${lessonTitle || 'Daily English speaking practice'}
Focus category: ${category}
Learner mistake / what they said: ${learnerMistake || '(not separated yet)'}
Teacher draft note: ${draftNote || '(none)'}

Return STRICT JSON with exactly these 5 string keys:
{
  "category": one of "pronunciation" | "grammar" | "vocabulary" | "fluency",
  "learnerMistake": concise quote or summary of the mistake (English or short Vietnamese note, <= 160 chars),
  "correctedEn": natural, grammatically accurate American English sentence/phrase the learner should say (<= 180 chars),
  "explanationVi": clear, encouraging Vietnamese explanation of WHY it was wrong and a concrete tip to fix it (<= 280 chars),
  "explanationEn": concise English explanation of the correction (<= 200 chars)
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash-lite',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      },
    });

    const rawText = response.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
    const parsed = JSON.parse(rawText) as Record<string, unknown>;

    return Response.json({
      category:
        typeof parsed.category === 'string' && ALLOWED_CATEGORIES.has(parsed.category)
          ? parsed.category
          : category,
      learnerMistake:
        typeof parsed.learnerMistake === 'string' && parsed.learnerMistake.trim()
          ? parsed.learnerMistake.trim().slice(0, 200)
          : learnerMistake || draftNote,
      correctedEn:
        typeof parsed.correctedEn === 'string' ? parsed.correctedEn.trim().slice(0, 220) : '',
      explanationVi:
        typeof parsed.explanationVi === 'string' ? parsed.explanationVi.trim().slice(0, 400) : '',
      explanationEn:
        typeof parsed.explanationEn === 'string' ? parsed.explanationEn.trim().slice(0, 300) : '',
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Unable to tune feedback with AI right now.';
    return jsonError(502, 'AI_ERROR', msg);
  }
};

export const config: Config = {
  path: '/api/admin/tune-feedback',
  method: ['POST'],
};
