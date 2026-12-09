import type { Config, Context } from '@netlify/functions';
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';
import { prepareTextForSpeech } from '../../src/utils/speechText';

const ALLOWED_VOICES = new Set(['Kore', 'Zephyr', 'Puck', 'Charon', 'Fenrir']);

const EDGE_VOICE_MAP: Record<string, { primary: string; fallback: string; accent: 'us' | 'gb' }> = {
  Kore: { primary: 'en-US-AvaMultilingualNeural', fallback: 'en-US-JennyNeural', accent: 'us' },
  Zephyr: { primary: 'en-GB-LibbyNeural', fallback: 'en-GB-SoniaNeural', accent: 'gb' },
  Puck: { primary: 'en-US-AndrewMultilingualNeural', fallback: 'en-US-GuyNeural', accent: 'us' },
  Charon: { primary: 'en-GB-RyanNeural', fallback: 'en-GB-ThomasNeural', accent: 'gb' },
  Fenrir: { primary: 'en-US-AndrewMultilingualNeural', fallback: 'en-US-GuyNeural', accent: 'us' },
};

async function tryOxfordWordMp3(text: string, accent: 'us' | 'gb'): Promise<Buffer | null> {
  if (!/^[a-zA-Z]{1,32}$/.test(text)) return null;
  const word = text.toLowerCase();
  const suffix = accent === 'gb' ? '_gb_1.mp3' : '_us_1.mp3';
  const url = `https://ssl.gstatic.com/dictionary/static/sounds/oxford/${word}--${suffix}`;
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(2500) });
    if (!res.ok) return null;
    const arr = await res.arrayBuffer();
    const buf = Buffer.from(arr);
    return buf.length > 0 ? buf : null;
  } catch {
    return null;
  }
}

async function synthEdgeVoice(
  text: string,
  edgeVoice: string,
  pace: 'slow' | 'natural',
  timeoutMs = 6000
): Promise<Buffer> {
  const tts = new MsEdgeTTS();
  let timer: ReturnType<typeof setTimeout> | null = null;
  try {
    const work = (async () => {
      await tts.setMetadata(edgeVoice, OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3);
      const { audioStream } = tts.toStream(text, {
        rate: pace === 'slow' ? '-15%' : '+0%',
      });
      const chunks: Buffer[] = [];
      for await (const chunk of audioStream) {
        chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
      }
      const buf = Buffer.concat(chunks);
      if (buf.length === 0) {
        throw new Error('No audio data returned from Edge TTS.');
      }
      return buf;
    })();

    const timeout = new Promise<never>((_resolve, reject) => {
      timer = setTimeout(() => {
        tts.close();
        reject(new Error('Edge TTS timed out.'));
      }, timeoutMs);
    });

    return await Promise.race([work, timeout]);
  } finally {
    if (timer) clearTimeout(timer);
    tts.close();
  }
}

async function synthesizeEdgeMp3(
  text: string,
  voiceName: string,
  pace: 'slow' | 'natural'
): Promise<Buffer> {
  const cfg = EDGE_VOICE_MAP[voiceName] || EDGE_VOICE_MAP.Kore;
  if (pace === 'natural') {
    const oxford = await tryOxfordWordMp3(text, cfg.accent);
    if (oxford) return oxford;
  }
  try {
    return await synthEdgeVoice(text, cfg.primary, pace);
  } catch {
    return await synthEdgeVoice(text, cfg.fallback, pace);
  }
}

function jsonError(status: number, code: string, error: string): Response {
  return Response.json({ error, code }, { status });
}

const IP_PER_MINUTE = 120;
const ipWindows = new Map<string, { windowStart: number; count: number }>();

function checkIpRateLimit(ip: string): number {
  const now = Date.now();
  const entry = ipWindows.get(ip);
  if (!entry || now - entry.windowStart >= 60_000) {
    ipWindows.set(ip, { windowStart: now, count: 1 });
    return 0;
  }
  if (entry.count >= IP_PER_MINUTE) {
    return Math.max(1, Math.ceil((entry.windowStart + 60_000 - now) / 1000));
  }
  entry.count += 1;
  return 0;
}

export default async (req: Request, context: Context): Promise<Response> => {
  const ip =
    context?.ip ||
    req.headers.get('x-nf-client-connection-ip') ||
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    'unknown';
  const retryAfter = checkIpRateLimit(ip);
  if (retryAfter > 0) {
    return new Response(
      JSON.stringify({
        error: 'Bạn đang bấm nghe hơi nhanh, đợi vài giây rồi thử lại nhé. / Too many requests, please wait a moment.',
        code: 'RATE_LIMITED',
      }),
      {
        status: 429,
        headers: {
          'Content-Type': 'application/json',
          'Retry-After': String(retryAfter),
        },
      }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return jsonError(400, 'BAD_JSON', 'Invalid JSON body.');
  }

  const pathname = new URL(req.url).pathname;

  try {
    if (pathname.endsWith('/dialogue')) {
      const lines = Array.isArray(body?.lines) ? body.lines : [];
      const voiceA =
        typeof body?.voiceA === 'string' && ALLOWED_VOICES.has(body.voiceA) ? body.voiceA : 'Kore';
      const voiceB =
        typeof body?.voiceB === 'string' && ALLOWED_VOICES.has(body.voiceB) ? body.voiceB : 'Puck';

      if (lines.length === 0 || lines.length > 20) {
        return jsonError(400, 'BAD_INPUT', 'Dialogue must have between 1 and 20 lines.');
      }

      const sanitized = lines
        .map((line: { speaker?: string; text?: string }) => ({
          speaker: line?.speaker === 'B' ? 'B' : 'A',
          text:
            typeof line?.text === 'string'
              ? prepareTextForSpeech(line.text).slice(0, 260)
              : '',
        }))
        .filter((l) => l.text.length > 0);

      if (sanitized.length === 0) {
        return jsonError(400, 'BAD_INPUT', 'Dialogue lines cannot be empty.');
      }

      // Limit concurrency to avoid Edge TTS WebSocket rate-limiting on serverless IPs
      const lineBuffers: Buffer[] = new Array(sanitized.length);
      const CONCURRENCY = 3;
      let cursor = 0;
      await Promise.all(
        Array.from({ length: Math.min(CONCURRENCY, sanitized.length) }, async () => {
          while (cursor < sanitized.length) {
            const idx = cursor;
            cursor += 1;
            const item = sanitized[idx];
            lineBuffers[idx] = await synthesizeEdgeMp3(
              item.text,
              item.speaker === 'B' ? voiceB : voiceA,
              'natural'
            );
          }
        })
      );
      const mp3Buffer = Buffer.concat(lineBuffers);

      return new Response(new Uint8Array(mp3Buffer), {
        status: 200,
        headers: {
          'Content-Type': 'audio/mpeg',
          'Cache-Control': 'private, max-age=86400',
        },
      });
    }

    const inputText = typeof body?.text === 'string' ? body.text.trim() : '';
    const rawText = prepareTextForSpeech(inputText);
    const voiceName =
      typeof body?.voiceName === 'string' && ALLOWED_VOICES.has(body.voiceName)
        ? body.voiceName
        : 'Kore';
    const pace = body?.pace === 'slow' ? 'slow' : 'natural';

    if (!rawText || rawText.length > 600) {
      return jsonError(400, 'BAD_INPUT', 'Text must be between 1 and 600 characters.');
    }

    const mp3Buffer = await synthesizeEdgeMp3(rawText, voiceName, pace);
    return new Response(new Uint8Array(mp3Buffer), {
      status: 200,
      headers: {
        'Content-Type': 'audio/mpeg',
        'Cache-Control': 'private, max-age=86400',
      },
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Unable to generate speech right now.';
    return jsonError(502, 'TTS_ERROR', msg);
  }
};

export const config: Config = {
  path: ['/api/tts', '/api/tts/dialogue'],
  method: ['POST'],
};
