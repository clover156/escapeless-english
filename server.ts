import 'dotenv/config';
import express from 'express';
import type { NextFunction, Request, Response } from 'express';
import crypto from 'crypto';
import fs from 'fs';
import fsp from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';
import { GoogleGenAI } from '@google/genai';
import { initializeApp as initializeAdminApp } from 'firebase-admin/app';
import { getAuth as getAdminAuth } from 'firebase-admin/auth';
import { getStorage as getAdminStorage } from 'firebase-admin/storage';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function resolvePort(): number {
  const argv = process.argv.slice(2);
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--port' && argv[i + 1]) {
      const n = Number(argv[i + 1]);
      if (Number.isInteger(n) && n > 0 && n <= 65535) return n;
    } else if (arg.startsWith('--port=')) {
      const n = Number(arg.slice('--port='.length));
      if (Number.isInteger(n) && n > 0 && n <= 65535) return n;
    }
  }
  const envPort = Number(process.env.PORT);
  if (process.env.NODE_ENV === 'production' && Number.isInteger(envPort) && envPort > 0) {
    return envPort;
  }
  if (Number.isInteger(envPort) && envPort > 0 && envPort !== 8080) {
    return envPort;
  }
  return 3000;
}

const PORT = resolvePort();
const ALLOWED_VOICES = new Set(['Kore', 'Zephyr', 'Puck', 'Charon', 'Fenrir']);

// ---------------------------------------------------------------------------
// Configuration (all overridable via environment variables / AI Studio Secrets)
// ---------------------------------------------------------------------------
function envInt(name: string, fallback: number): number {
  const raw = process.env[name];
  if (raw === undefined || raw.trim() === '') return fallback;
  const n = Number(raw);
  return Number.isFinite(n) && n >= 0 ? Math.floor(n) : fallback;
}

/** Max TTS requests (cache hits included) per learner per minute. */
const USER_PER_MINUTE = envInt('TTS_USER_PER_MINUTE', 60);
/** Max NEW audio generations per learner per day (0 = unlimited; Edge TTS is free). */
const USER_DAILY_GENERATIONS = envInt('TTS_USER_DAILY_GENERATIONS', 0);
/** Max TTS requests per IP per minute (checked before token verification). */
const IP_PER_MINUTE = envInt('TTS_IP_PER_MINUTE', 180);
/** Optional app-wide cap on new generations per day (0 = unlimited). */
const GLOBAL_DAILY_GENERATIONS = envInt('TTS_GLOBAL_DAILY_GENERATIONS', 0);
/** In-memory audio cache size. */
const MEMORY_CACHE_BYTES = envInt('TTS_MEMORY_CACHE_MB', 64) * 1024 * 1024;
/** Local disk cache size (survives restarts on a VM / persistent volume). */
const DISK_CACHE_BYTES = envInt('TTS_DISK_CACHE_MB', 512) * 1024 * 1024;
// On Cloud Run the filesystem is RAM-backed and wiped on restart, so the disk
// layer is off there unless TTS_DISK_CACHE_DIR is set explicitly.
const DISK_CACHE_DIR =
  process.env.TTS_DISK_CACHE_DIR ?? (process.env.K_SERVICE ? '' : path.join(__dirname, '.tts-cache'));
/** Directory for daily learner voice recordings (free, stored on server disk). */
const RECORDINGS_DIR = process.env.RECORDINGS_DIR || path.join(__dirname, '.recordings');
const ADMIN_EMAILS = new Set(['hello.escapeless@gmail.com', 'vothithuthao15677@gmail.com']);
const SAFE_ID_RE = /^[a-zA-Z0-9_-]+$/;
const SAFE_DAY_FILE_RE = /^\d{4}-\d{2}-\d{2}\.webm$/;

/** Bump when model / voice style prompts change so stale audio is not reused. */
const CACHE_VERSION = 'v3-edge';

function readFirebaseConfig(): { projectId: string; storageBucket?: string } {
  try {
    const raw = fs.readFileSync(path.join(__dirname, 'firebase-applet-config.json'), 'utf8');
    return JSON.parse(raw);
  } catch {
    return { projectId: process.env.GOOGLE_CLOUD_PROJECT || '' };
  }
}

const firebaseConfig = readFirebaseConfig();
// Shared, durable cache bucket (Firebase Storage / GCS). Set TTS_CACHE_BUCKET=off to disable.
const CACHE_BUCKET_NAME =
  process.env.TTS_CACHE_BUCKET === 'off'
    ? ''
    : process.env.TTS_CACHE_BUCKET || firebaseConfig.storageBucket || '';
const BUCKET_PREFIX = `tts-cache/${CACHE_VERSION}/`;

// Token verification only needs the project ID (public keys are fetched from
// Google), so it works even where no service-account credentials exist.
const adminApp = initializeAdminApp({
  projectId: firebaseConfig.projectId,
  ...(CACHE_BUCKET_NAME ? { storageBucket: CACHE_BUCKET_NAME } : {}),
});
const adminAuth = getAdminAuth(adminApp);

// 4 primary + 4 fallback Neural voices via Microsoft Edge TTS (free, unlimited)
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
  timeoutMs = 8000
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
        throw httpError(502, 'NO_AUDIO', 'No audio data returned from Edge TTS.');
      }
      return buf;
    })();

    const timeout = new Promise<never>((_resolve, reject) => {
      timer = setTimeout(() => {
        tts.close();
        reject(httpError(504, 'TTS_TIMEOUT', 'Edge TTS timed out.'));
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

// ---------------------------------------------------------------------------
// Errors
// ---------------------------------------------------------------------------
interface HttpErrorShape extends Error {
  status: number;
  code: string;
  retryAfterSec?: number;
}

function httpError(status: number, code: string, message: string, retryAfterSec?: number): HttpErrorShape {
  const err = new Error(message) as HttpErrorShape;
  err.status = status;
  err.code = code;
  if (retryAfterSec) err.retryAfterSec = retryAfterSec;
  return err;
}

function isHttpError(err: unknown): err is HttpErrorShape {
  return err instanceof Error && typeof (err as HttpErrorShape).status === 'number';
}

function sendError(res: Response, err: HttpErrorShape) {
  if (err.retryAfterSec) res.setHeader('Retry-After', String(err.retryAfterSec));
  return res.status(err.status).json({ error: err.message, code: err.code });
}

function getApiErrorStatus(err: unknown): { status: number; message: string } {
  const msg = err instanceof Error ? err.message : 'Unable to generate speech right now.';
  if (msg.includes('API_KEY_INVALID') || msg.includes('PERMISSION_DENIED') || msg.includes('403')) {
    return {
      status: 403,
      message: 'API key error. Please check GEMINI_API_KEY in Settings > Secrets.',
    };
  }
  if (msg.includes('RESOURCE_EXHAUSTED') || msg.includes('429')) {
    return {
      status: 429,
      message: 'Hệ thống giọng đọc AI đang quá tải, bạn đợi một chút rồi thử lại nhé. / Voice generation is busy, please try again shortly.',
    };
  }
  return { status: 500, message: msg };
}

// ---------------------------------------------------------------------------
// Rate limiting (in-memory, per server instance)
// ---------------------------------------------------------------------------
interface MinuteWindow {
  windowStart: number;
  count: number;
}

const ipWindows = new Map<string, MinuteWindow>();
const userWindows = new Map<string, MinuteWindow>();
const userDailyGenerations = new Map<string, { day: string; count: number }>();
let globalDaily = { day: '', count: 0 };

/** Calendar day in Vietnam time (UTC+7), used for daily quotas. */
function vnDayKey(): string {
  return new Date(Date.now() + 7 * 3600 * 1000).toISOString().slice(0, 10);
}

function allowInWindow(map: Map<string, MinuteWindow>, key: string, max: number): number {
  if (max <= 0) return 0;
  const now = Date.now();
  const entry = map.get(key);
  if (!entry || now - entry.windowStart >= 60_000) {
    map.set(key, { windowStart: now, count: 1 });
    return 0;
  }
  if (entry.count >= max) {
    return Math.max(1, Math.ceil((entry.windowStart + 60_000 - now) / 1000));
  }
  entry.count += 1;
  return 0;
}

function consumeGeneration(uid: string): void {
  const day = vnDayKey();
  if (GLOBAL_DAILY_GENERATIONS > 0) {
    if (globalDaily.day !== day) globalDaily = { day, count: 0 };
    if (globalDaily.count >= GLOBAL_DAILY_GENERATIONS) {
      throw httpError(
        429,
        'GLOBAL_DAILY_LIMIT',
        'Hôm nay hệ thống đã dùng hết lượt tạo giọng AI mới. Các câu đã có sẵn vẫn nghe được bình thường. / Daily AI voice capacity reached; previously generated audio still plays.'
      );
    }
  }
  if (USER_DAILY_GENERATIONS > 0) {
    const entry = userDailyGenerations.get(uid);
    const current = entry && entry.day === day ? entry.count : 0;
    if (current >= USER_DAILY_GENERATIONS) {
      throw httpError(
        429,
        'DAILY_LIMIT',
        'Bạn đã dùng hết lượt tạo giọng AI mới hôm nay. Các câu đã nghe trước đó vẫn phát được — quay lại vào ngày mai nhé. / You have reached today\'s AI voice limit; audio you already played still works.'
      );
    }
    userDailyGenerations.set(uid, { day, count: current + 1 });
  }
  if (GLOBAL_DAILY_GENERATIONS > 0) globalDaily.count += 1;
}

function refundGeneration(uid: string): void {
  const entry = userDailyGenerations.get(uid);
  if (entry && entry.count > 0) entry.count -= 1;
  if (GLOBAL_DAILY_GENERATIONS > 0 && globalDaily.count > 0) globalDaily.count -= 1;
}

// Periodically drop stale limiter entries so memory stays bounded.
setInterval(() => {
  const now = Date.now();
  for (const [k, v] of ipWindows) if (now - v.windowStart > 120_000) ipWindows.delete(k);
  for (const [k, v] of userWindows) if (now - v.windowStart > 120_000) userWindows.delete(k);
  const day = vnDayKey();
  for (const [k, v] of userDailyGenerations) if (v.day !== day) userDailyGenerations.delete(k);
}, 5 * 60_000).unref();

function allowTtsCaller(req: Request, res: Response, next: NextFunction) {
  const ip = req.ip || req.socket.remoteAddress || 'unknown';
  const ipRetry = allowInWindow(ipWindows, ip, IP_PER_MINUTE);
  if (ipRetry) {
    return sendError(
      res,
      httpError(429, 'RATE_LIMITED', 'Quá nhiều yêu cầu, bạn đợi vài giây rồi thử lại nhé. / Too many requests, please wait a moment.', ipRetry)
    );
  }
  res.locals.uid = `ip:${ip}`;
  return next();
}

// ---------------------------------------------------------------------------
// Auth: protected endpoints (recordings, admin) require a verified Firebase token
// ---------------------------------------------------------------------------
async function requireLearner(req: Request, res: Response, next: NextFunction) {
  const ip = req.ip || req.socket.remoteAddress || 'unknown';
  const ipRetry = allowInWindow(ipWindows, ip, IP_PER_MINUTE);
  if (ipRetry) {
    return sendError(
      res,
      httpError(429, 'RATE_LIMITED', 'Quá nhiều yêu cầu, bạn đợi vài giây rồi thử lại nhé. / Too many requests, please wait a moment.', ipRetry)
    );
  }

  const match = /^Bearer\s+(.+)$/i.exec(req.get('authorization') || '');
  if (!match) {
    return sendError(
      res,
      httpError(401, 'AUTH_REQUIRED', 'Vui lòng đăng nhập bằng Gmail để nghe giọng đọc AI. / Please sign in to use the AI voice.')
    );
  }

  try {
    const decoded = await adminAuth.verifyIdToken(match[1]);
    if (decoded.email_verified !== true) {
      return sendError(
        res,
        httpError(401, 'AUTH_REQUIRED', 'Tài khoản cần có email đã xác minh để dùng giọng đọc AI. / A verified email is required.')
      );
    }
    res.locals.uid = decoded.uid;
    res.locals.email = typeof decoded.email === 'string' ? decoded.email.toLowerCase() : '';
  } catch {
    return sendError(
      res,
      httpError(401, 'AUTH_REQUIRED', 'Phiên đăng nhập đã hết hạn, bạn đăng nhập lại nhé. / Your session expired, please sign in again.')
    );
  }

  const userRetry = allowInWindow(userWindows, res.locals.uid, USER_PER_MINUTE);
  if (userRetry) {
    return sendError(
      res,
      httpError(429, 'RATE_LIMITED', 'Bạn đang bấm nghe hơi nhanh, đợi vài giây rồi thử lại nhé. / Slow down a little and try again.', userRetry)
    );
  }
  return next();
}

// ---------------------------------------------------------------------------
// Audio cache: memory (LRU, byte-bounded) -> local disk -> shared bucket
// ---------------------------------------------------------------------------
const memoryCache = new Map<string, Buffer>();
let memoryBytes = 0;

function memoryGet(hash: string): Buffer | undefined {
  const hit = memoryCache.get(hash);
  if (!hit) return undefined;
  memoryCache.delete(hash);
  memoryCache.set(hash, hit);
  return hit;
}

function memorySet(hash: string, buf: Buffer): void {
  if (MEMORY_CACHE_BYTES <= 0 || buf.length > MEMORY_CACHE_BYTES) return;
  const prev = memoryCache.get(hash);
  if (prev) {
    memoryBytes -= prev.length;
    memoryCache.delete(hash);
  }
  memoryCache.set(hash, buf);
  memoryBytes += buf.length;
  while (memoryBytes > MEMORY_CACHE_BYTES) {
    const oldest = memoryCache.keys().next().value;
    if (oldest === undefined) break;
    memoryBytes -= memoryCache.get(oldest)?.length ?? 0;
    memoryCache.delete(oldest);
  }
}

// Disk layer: index of file sizes/last access for size-bounded eviction.
const diskIndex = new Map<string, { size: number; lastAccess: number }>();
let diskBytes = 0;
let diskEnabled = false;

async function initDiskCache(): Promise<void> {
  if (!DISK_CACHE_DIR || DISK_CACHE_BYTES <= 0) return;
  try {
    await fsp.mkdir(DISK_CACHE_DIR, { recursive: true });
    const names = await fsp.readdir(DISK_CACHE_DIR);
    for (const name of names) {
      if (!name.endsWith('.wav')) continue;
      const stat = await fsp.stat(path.join(DISK_CACHE_DIR, name));
      diskIndex.set(name.slice(0, -4), { size: stat.size, lastAccess: stat.mtimeMs });
      diskBytes += stat.size;
    }
    diskEnabled = true;
    console.log(`[tts-cache] disk cache at ${DISK_CACHE_DIR} (${diskIndex.size} clips)`);
  } catch (err) {
    console.warn('[tts-cache] disk cache disabled:', err instanceof Error ? err.message : err);
  }
}

async function diskGet(hash: string): Promise<Buffer | undefined> {
  if (!diskEnabled) return undefined;
  const entry = diskIndex.get(hash);
  if (!entry) return undefined;
  try {
    const buf = await fsp.readFile(path.join(DISK_CACHE_DIR, `${hash}.wav`));
    entry.lastAccess = Date.now();
    return buf;
  } catch {
    diskIndex.delete(hash);
    diskBytes -= entry.size;
    return undefined;
  }
}

async function diskSet(hash: string, buf: Buffer): Promise<void> {
  if (!diskEnabled || diskIndex.has(hash) || buf.length > DISK_CACHE_BYTES) return;
  const finalPath = path.join(DISK_CACHE_DIR, `${hash}.wav`);
  const tmpPath = `${finalPath}.${process.pid}.tmp`;
  try {
    await fsp.writeFile(tmpPath, buf);
    await fsp.rename(tmpPath, finalPath);
    diskIndex.set(hash, { size: buf.length, lastAccess: Date.now() });
    diskBytes += buf.length;
  } catch (err) {
    console.warn('[tts-cache] disk write failed:', err instanceof Error ? err.message : err);
    return;
  }
  if (diskBytes > DISK_CACHE_BYTES) {
    const byAge = Array.from(diskIndex.entries()).sort((a, b) => a[1].lastAccess - b[1].lastAccess);
    for (const [oldHash, info] of byAge) {
      if (diskBytes <= DISK_CACHE_BYTES * 0.9) break;
      diskIndex.delete(oldHash);
      diskBytes -= info.size;
      fsp.unlink(path.join(DISK_CACHE_DIR, `${oldHash}.wav`)).catch(() => {});
    }
  }
}

// Bucket layer: durable and shared by every server instance / restart.
type CacheBucket = ReturnType<ReturnType<typeof getAdminStorage>['bucket']>;
let cacheBucket: CacheBucket | null = null;

function errorStatus(err: unknown): number | undefined {
  const e = err as { code?: unknown; response?: { status?: unknown } };
  if (typeof e?.code === 'number') return e.code;
  if (typeof e?.response?.status === 'number') return e.response.status;
  return undefined;
}

function disableBucket(reason: unknown) {
  if (!cacheBucket) return;
  cacheBucket = null;
  console.warn(
    '[tts-cache] shared bucket cache disabled:',
    reason instanceof Error ? reason.message : reason
  );
}

async function initBucketCache(): Promise<void> {
  if (!CACHE_BUCKET_NAME) return;
  // Skip GCS bucket probe on local dev without explicit GCP credentials to avoid metadata timeouts.
  if (!process.env.K_SERVICE && !process.env.GOOGLE_APPLICATION_CREDENTIALS) {
    return;
  }
  try {
    const bucket = getAdminStorage(adminApp).bucket(CACHE_BUCKET_NAME);
    // Probe credentials + permissions once at startup.
    await bucket.file(`${BUCKET_PREFIX}.probe`).exists();
    cacheBucket = bucket;
    console.log(`[tts-cache] shared bucket cache: gs://${CACHE_BUCKET_NAME}/${BUCKET_PREFIX}`);
  } catch (err) {
    console.warn(
      `[tts-cache] shared bucket cache unavailable (gs://${CACHE_BUCKET_NAME}). ` +
        'Audio is still cached in memory/disk and in each browser. Reason:',
      err instanceof Error ? err.message : err
    );
  }
}

async function bucketGet(hash: string): Promise<Buffer | undefined> {
  const bucket = cacheBucket;
  if (!bucket) return undefined;
  try {
    const [buf] = await bucket.file(`${BUCKET_PREFIX}${hash}.wav`).download();
    return buf;
  } catch (err) {
    const status = errorStatus(err);
    if (status === 401 || status === 403) disableBucket(err);
    return undefined;
  }
}

async function bucketSet(hash: string, buf: Buffer): Promise<void> {
  const bucket = cacheBucket;
  if (!bucket) return;
  try {
    await bucket.file(`${BUCKET_PREFIX}${hash}.wav`).save(buf, {
      resumable: false,
      contentType: 'audio/wav',
      metadata: { cacheControl: 'private, max-age=31536000' },
    });
  } catch (err) {
    const status = errorStatus(err);
    if (status === 401 || status === 403) disableBucket(err);
    else console.warn('[tts-cache] bucket write failed:', err instanceof Error ? err.message : err);
  }
}

const inFlight = new Map<string, Promise<Buffer>>();

/**
 * Returns cached audio from the fastest available layer, or generates it once
 * (deduplicated across concurrent requests) and stores it in every layer.
 * Only real generations count toward the learner's daily quota.
 */
async function getOrGenerateAudio(
  cacheKey: string,
  uid: string,
  generate: () => Promise<Buffer>
): Promise<Buffer> {
  const hash = crypto.createHash('sha256').update(`${CACHE_VERSION}|${cacheKey}`).digest('hex');

  const mem = memoryGet(hash);
  if (mem) return mem;

  const pending = inFlight.get(hash);
  if (pending) return pending;

  const promise = (async () => {
    const fromDisk = await diskGet(hash);
    if (fromDisk) {
      memorySet(hash, fromDisk);
      return fromDisk;
    }

    const fromBucket = await bucketGet(hash);
    if (fromBucket) {
      memorySet(hash, fromBucket);
      void diskSet(hash, fromBucket);
      return fromBucket;
    }

    consumeGeneration(uid);
    let buf: Buffer;
    try {
      buf = await generate();
    } catch (err) {
      refundGeneration(uid);
      throw err;
    }
    memorySet(hash, buf);
    void diskSet(hash, buf);
    void bucketSet(hash, buf);
    return buf;
  })();

  inFlight.set(hash, promise);
  try {
    return await promise;
  } finally {
    inFlight.delete(hash);
  }
}

function sendAudio(res: Response, buf: Buffer) {
  res.setHeader('Content-Type', 'audio/mpeg');
  // Response is per-user authenticated: only the browser may cache it.
  res.setHeader('Cache-Control', 'private, max-age=86400');
  return res.send(buf);
}

function handleTtsError(res: Response, err: unknown) {
  if (isHttpError(err)) return sendError(res, err);
  const { status, message } = getApiErrorStatus(err);
  return res.status(status).json({ error: message });
}

async function createApp() {
  const app = express();
  // Cloud Run / AI Studio sit behind one proxy hop: use the forwarded client IP.
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '128kb' }));

  // Health check
  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      ttsReady: true,
      ttsProvider: 'edge-tts',
      ttsCache: {
        memoryClips: memoryCache.size,
        diskClips: diskEnabled ? diskIndex.size : null,
        sharedBucket: Boolean(cacheBucket),
      },
    });
  });

  // Single-speaker natural AI TTS via Microsoft Edge Neural Voices (free, unlimited)
  app.post('/api/tts', allowTtsCaller, async (req, res) => {
    try {
      const rawText = typeof req.body?.text === 'string' ? req.body.text.trim() : '';
      const voiceName =
        typeof req.body?.voiceName === 'string' && ALLOWED_VOICES.has(req.body.voiceName)
          ? req.body.voiceName
          : 'Kore';
      const pace = req.body?.pace === 'slow' ? 'slow' : 'natural';

      if (!rawText || rawText.length > 600) {
        return res.status(400).json({ error: 'Text must be between 1 and 600 characters.' });
      }

      const cacheKey = `single:edge:${voiceName}:${pace}:${rawText}`;
      const mp3Buffer = await getOrGenerateAudio(cacheKey, res.locals.uid, () =>
        synthesizeEdgeMp3(rawText, voiceName, pace)
      );

      return sendAudio(res, mp3Buffer);
    } catch (err) {
      return handleTtsError(res, err);
    }
  });

  // Dual-speaker natural dialogue TTS via Microsoft Edge Neural Voices (free, unlimited)
  app.post('/api/tts/dialogue', allowTtsCaller, async (req, res) => {
    try {
      const lines = Array.isArray(req.body?.lines) ? req.body.lines : [];
      const voiceA =
        typeof req.body?.voiceA === 'string' && ALLOWED_VOICES.has(req.body.voiceA)
          ? req.body.voiceA
          : 'Kore';
      const voiceB =
        typeof req.body?.voiceB === 'string' && ALLOWED_VOICES.has(req.body.voiceB)
          ? req.body.voiceB
          : 'Puck';

      if (lines.length === 0 || lines.length > 20) {
        return res.status(400).json({ error: 'Dialogue must have between 1 and 20 lines.' });
      }

      const sanitized = lines
        .map((line: { speaker?: string; text?: string }) => ({
          speaker: line?.speaker === 'B' ? 'B' : 'A',
          text: typeof line?.text === 'string' ? line.text.trim().slice(0, 260) : '',
        }))
        .filter((l: { text: string }) => l.text.length > 0);

      if (sanitized.length === 0) {
        return res.status(400).json({ error: 'Dialogue lines cannot be empty.' });
      }

      const cacheKey = `dialogue:edge:${voiceA}:${voiceB}:${JSON.stringify(sanitized)}`;
      const mp3Buffer = await getOrGenerateAudio(cacheKey, res.locals.uid, async () => {
        const lineBuffers = await Promise.all(
          sanitized.map((item: { speaker: string; text: string }) => {
            const voice = item.speaker === 'B' ? voiceB : voiceA;
            return getOrGenerateAudio(
              `single:edge:${voice}:natural:${item.text}`,
              res.locals.uid,
              () => synthesizeEdgeMp3(item.text, voice, 'natural')
            );
          })
        );
        return Buffer.concat(lineBuffers);
      });

      return sendAudio(res, mp3Buffer);
    } catch (err) {
      return handleTtsError(res, err);
    }
  });

  // Upload daily final voice recording: overwrites today's file for (uid, lessonId),
  // preserving previous days' recordings for comparison.
  app.post(
    '/api/recordings/:lessonId',
    requireLearner,
    express.raw({ type: ['audio/*', 'application/octet-stream'], limit: '2mb' }),
    async (req, res) => {
      try {
        const uid = String(res.locals.uid || '');
        const lessonId = String(req.params.lessonId || '').trim();
        if (!SAFE_ID_RE.test(uid) || uid.length > 128 || !SAFE_ID_RE.test(lessonId) || lessonId.length > 40) {
          return res.status(400).json({ error: 'Invalid lessonId or userId.' });
        }
        const buf = Buffer.isBuffer(req.body) ? req.body : Buffer.alloc(0);
        if (buf.length === 0 || buf.length > 2 * 1024 * 1024) {
          return res.status(400).json({ error: 'Recording must be between 1 byte and 2 MB.' });
        }

        const day = vnDayKey();
        const dir = path.join(RECORDINGS_DIR, uid, lessonId);
        await fsp.mkdir(dir, { recursive: true });
        const finalPath = path.join(dir, `${day}.webm`);
        const tmpPath = `${finalPath}.${process.pid}.tmp`;
        await fsp.writeFile(tmpPath, buf);
        await fsp.rename(tmpPath, finalPath);

        return res.json({
          ok: true,
          day,
          path: `${uid}/${lessonId}/${day}.webm`,
          bytes: buf.length,
        });
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Unable to save recording.';
        return res.status(500).json({ error: msg });
      }
    }
  );

  // Authenticated playback of a stored daily recording (owner or verified admin only)
  app.get('/api/recordings/:uid/:lessonId/:fileName', requireLearner, async (req, res) => {
    try {
      const targetUid = String(req.params.uid || '');
      const lessonId = String(req.params.lessonId || '');
      const fileName = String(req.params.fileName || '');

      if (
        !SAFE_ID_RE.test(targetUid) ||
        targetUid.length > 128 ||
        !SAFE_ID_RE.test(lessonId) ||
        lessonId.length > 40 ||
        !SAFE_DAY_FILE_RE.test(fileName)
      ) {
        return res.status(400).json({ error: 'Invalid recording path.' });
      }

      const callerUid = String(res.locals.uid || '');
      const callerEmail = String(res.locals.email || '');
      if (callerUid !== targetUid && !ADMIN_EMAILS.has(callerEmail)) {
        return res.status(403).json({ error: 'Forbidden.' });
      }

      const filePath = path.join(RECORDINGS_DIR, targetUid, lessonId, fileName);
      const buf = await fsp.readFile(filePath);
      res.setHeader('Content-Type', 'audio/webm');
      res.setHeader('Cache-Control', 'private, max-age=3600');
      return res.send(buf);
    } catch (err) {
      if ((err as { code?: string })?.code === 'ENOENT') {
        return res.status(404).json({ error: 'Recording not found.' });
      }
      return res.status(500).json({ error: 'Unable to load recording.' });
    }
  });

  // Admin-only AI feedback tuner (uses Gemini text model, free tier)
  app.post('/api/admin/tune-feedback', requireLearner, async (req, res) => {
    const callerEmail = String(res.locals.email || '');
    if (!ADMIN_EMAILS.has(callerEmail)) {
      return res.status(403).json({ error: 'Admin access required.' });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({ error: 'GEMINI_API_KEY is not configured in .env.' });
    }

    const draftNote =
      typeof req.body?.draftNote === 'string' ? req.body.draftNote.trim().slice(0, 600) : '';
    const learnerMistake =
      typeof req.body?.learnerMistake === 'string'
        ? req.body.learnerMistake.trim().slice(0, 300)
        : '';
    const lessonTitle =
      typeof req.body?.lessonTitle === 'string' ? req.body.lessonTitle.trim().slice(0, 120) : '';
    const allowedCats = new Set(['pronunciation', 'grammar', 'vocabulary', 'fluency']);
    const category =
      typeof req.body?.category === 'string' && allowedCats.has(req.body.category)
        ? req.body.category
        : 'pronunciation';

    if (!draftNote && !learnerMistake) {
      return res.status(400).json({ error: 'Please enter a mistake or draft note first.' });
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
        config: { responseMimeType: 'application/json' },
      });

      const rawText = response.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
      const parsed = JSON.parse(rawText) as Record<string, unknown>;

      return res.json({
        category:
          typeof parsed.category === 'string' && allowedCats.has(parsed.category)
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
      const { status, message } = getApiErrorStatus(err);
      return res.status(status).json({ error: message });
    }
  });

  // -------------------------------------------------------------------------
  // POST /api/coaching-request — Send 1-on-1 booking notification email to Admin
  // Rate-limited per IP (max 5 requests / 10 minutes). Works cleanly with or
  // without RESEND_API_KEY (Firestore inbox always captures signed-in bookings).
  // -------------------------------------------------------------------------
  const coachingHitsByIp = new Map<string, number[]>();
  const COACHING_WINDOW_MS = 10 * 60 * 1000;
  const COACHING_MAX_PER_WINDOW = 5;

  const escapeHtml = (input: string): string =>
    input
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

  app.post('/api/coaching-request', async (req: Request, res: Response) => {
    const rawIp =
      (typeof req.headers['x-forwarded-for'] === 'string'
        ? req.headers['x-forwarded-for'].split(',')[0]?.trim()
        : undefined) ||
      req.socket.remoteAddress ||
      'unknown';
    const now = Date.now();
    const recent = (coachingHitsByIp.get(rawIp) || []).filter((t) => now - t < COACHING_WINDOW_MS);
    if (recent.length >= COACHING_MAX_PER_WINDOW) {
      return res.status(429).json({
        error: 'Bạn gửi hơi nhanh, vui lòng đợi vài phút rồi thử lại nhé.',
        code: 'RATE_LIMITED',
      });
    }
    recent.push(now);
    coachingHitsByIp.set(rawIp, recent);
    if (coachingHitsByIp.size > 2000) {
      for (const [k, v] of coachingHitsByIp) {
        if (v.every((t) => now - t >= COACHING_WINDOW_MS)) coachingHitsByIp.delete(k);
      }
    }

    const learnerName =
      typeof req.body?.learnerName === 'string' ? req.body.learnerName.trim().slice(0, 100) : '';
    const contact =
      typeof req.body?.contact === 'string' ? req.body.contact.trim().slice(0, 160) : '';
    const schedule =
      typeof req.body?.schedule === 'string' ? req.body.schedule.trim().slice(0, 100) : '';
    const trickySounds =
      typeof req.body?.trickySounds === 'string' ? req.body.trickySounds.trim().slice(0, 500) : '';
    const completedCount =
      typeof req.body?.completedCount === 'number' && Number.isFinite(req.body.completedCount)
        ? Math.max(0, Math.min(4200, Math.round(req.body.completedCount)))
        : 0;
    const languageMode =
      req.body?.languageMode === 'en' || req.body?.languageMode === 'vi'
        ? req.body.languageMode
        : 'bilingual';

    if (learnerName.length < 1 || contact.length < 3) {
      return res.status(400).json({
        error: 'Vui lòng nhập tên và Email hoặc Zalo/SĐT để Admin liên hệ lại nhé.',
        code: 'INVALID_INPUT',
      });
    }

    const resendApiKey = (process.env.RESEND_API_KEY || '').trim();
    const adminEmails = (
      process.env.ADMIN_NOTIFY_EMAIL || 'vothithuthao15677@gmail.com,hello.escapeless@gmail.com'
    )
      .split(',')
      .map((s) => s.trim())
      .filter((s) => s.includes('@'));
    const fromEmail =
      (process.env.RESEND_FROM_EMAIL || '').trim() ||
      'Escapeless English <onboarding@resend.dev>';

    if (!resendApiKey || adminEmails.length === 0) {
      return res.json({
        ok: true,
        emailed: false,
        reason: 'EMAIL_NOT_CONFIGURED',
      });
    }

    const htmlBody = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #18181B; max-width: 560px; line-height: 1.6;">
        <h2 style="margin: 0 0 12px; color: #0F766E;">Đăng ký buổi kèm 1-on-1 mới · Escapeless English</h2>
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 6px 0; color: #64748B; width: 150px;">Học viên:</td><td style="padding: 6px 0; font-weight: 600;">${escapeHtml(learnerName)}</td></tr>
          <tr><td style="padding: 6px 0; color: #64748B;">Liên hệ (Email/Zalo):</td><td style="padding: 6px 0; font-weight: 600;">${escapeHtml(contact)}</td></tr>
          <tr><td style="padding: 6px 0; color: #64748B;">Khung giờ mong muốn:</td><td style="padding: 6px 0;">${escapeHtml(schedule || 'Cuối tuần linh hoạt')}</td></tr>
          <tr><td style="padding: 6px 0; color: #64748B;">Tiến độ hiện tại:</td><td style="padding: 6px 0;">Đã hoàn thành ${completedCount} bài học (${escapeHtml(languageMode)})</td></tr>
          <tr><td style="padding: 6px 0; color: #64748B; vertical-align: top;">Mục tiêu / Âm muốn sửa:</td><td style="padding: 6px 0;">${escapeHtml(trickySounds || '(Chưa ghi chú thêm)')}</td></tr>
        </table>
      </div>
    `;

    const textBody = [
      'Đăng ký buổi kèm 1-on-1 mới · Escapeless English',
      `Học viên: ${learnerName}`,
      `Liên hệ: ${contact}`,
      `Khung giờ: ${schedule || 'Cuối tuần linh hoạt'}`,
      `Tiến độ: ${completedCount} bài đã hoàn thành`,
      `Mục tiêu / Âm muốn sửa: ${trickySounds || '(Chưa ghi chú thêm)'}`,
    ].join('\n');

    try {
      const emailRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: adminEmails,
          subject: `[Escapeless 1-on-1] ${learnerName} đăng ký buổi kèm cuối tuần`,
          html: htmlBody,
          text: textBody,
          ...(contact.includes('@') ? { reply_to: contact } : {}),
        }),
        signal: AbortSignal.timeout(10000),
      });

      if (!emailRes.ok) {
        return res.json({
          ok: true,
          emailed: false,
          reason: 'EMAIL_PROVIDER_ERROR',
        });
      }

      return res.json({ ok: true, emailed: true });
    } catch {
      return res.json({
        ok: true,
        emailed: false,
        reason: 'EMAIL_TIMEOUT',
      });
    }
  });

  // Mount Vite middleware in development (initialized asynchronously so port 3000
  // opens immediately for health checks) or serve built dist/ in production.
  if (process.env.NODE_ENV !== 'production') {
    let viteMiddleware: express.RequestHandler | null = null;
    const viteReady: Promise<express.RequestHandler> = (async () => {
      const { createServer: createViteServer } = await import('vite');
      const vite = await createViteServer({
        server: { middlewareMode: true, hmr: false, ws: false },
        appType: 'spa',
      });
      viteMiddleware = vite.middlewares;
      return vite.middlewares;
    })();

    viteReady.catch((err) => {
      console.error('Failed to initialize Vite middleware:', err);
    });

    app.use((req, res, next) => {
      if (viteMiddleware) {
        viteMiddleware(req, res, next);
        return;
      }
      viteReady
        .then((mw) => mw(req, res, next))
        .catch((err) => next(err));
    });
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Escapeless English server listening on http://localhost:${PORT}`);
  });

  // Cache layers warm up in the background; requests work before they finish.
  void initDiskCache();
  void initBucketCache();
}

createApp().catch((err) => {
  console.error('Failed to start Escapeless English server:', err);
  process.exit(1);
});
