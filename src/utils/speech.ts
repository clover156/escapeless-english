/**
 * Live Natural AI Voice Client (backed by server-side Gemini 3.8 TTS).
 * Handles client-side WAV Blob URL caching, in-flight deduplication,
 * background prefetching for gapless shadowing, and single/dual-speaker playback.
 *
 * AI voice requires a signed-in learner (Firebase ID token). Generated clips
 * are kept in a persistent browser cache; guests fall back to the browser voice.
 */

import { auth } from '../lib/firebase';
import { prepareTextForSpeech } from './speechText';

export type NaturalVoiceId = 'Kore' | 'Zephyr' | 'Puck' | 'Charon';

export interface NaturalVoiceOption {
  id: NaturalVoiceId;
  name: string;
  labelVi: string;
  labelEn: string;
  gender: 'female' | 'male';
}

export const NATURAL_VOICES: NaturalVoiceOption[] = [
  {
    id: 'Kore',
    name: 'Ava (US)',
    labelVi: 'Nữ Mỹ · Trầm ấm, truyền cảm (Ava)',
    labelEn: 'US Female · Warm & expressive (Ava)',
    gender: 'female',
  },
  {
    id: 'Zephyr',
    name: 'Libby (UK)',
    labelVi: 'Nữ Anh · Thanh lịch chuẩn BBC (Libby)',
    labelEn: 'UK Female · Crisp Oxford/BBC (Libby)',
    gender: 'female',
  },
  {
    id: 'Puck',
    name: 'Andrew (US)',
    labelVi: 'Nam Mỹ · Tự nhiên như Podcast (Andrew)',
    labelEn: 'US Male · Natural podcast host (Andrew)',
    gender: 'male',
  },
  {
    id: 'Charon',
    name: 'Ryan (UK)',
    labelVi: 'Nam Anh · Chuẩn tự nhiên (Ryan)',
    labelEn: 'UK Male · Natural British (Ryan)',
    gender: 'male',
  },
];

const VOICE_STORAGE_KEY = 'escapeless-natural-voice';

export function getSelectedVoice(): NaturalVoiceId {
  try {
    const saved = localStorage.getItem(VOICE_STORAGE_KEY) as NaturalVoiceId | null;
    if (saved && NATURAL_VOICES.some((v) => v.id === saved)) {
      return saved;
    }
  } catch {
    // ignore storage errors
  }
  return 'Kore';
}

export function setSelectedVoice(voice: NaturalVoiceId): void {
  try {
    localStorage.setItem(VOICE_STORAGE_KEY, voice);
  } catch {
    // ignore storage errors
  }
}

export function getPartnerVoice(primary: NaturalVoiceId): NaturalVoiceId {
  if (primary === 'Kore' || primary === 'Zephyr') return 'Puck';
  return 'Kore';
}

const blobUrlCache = new Map<string, string>();
const inFlightRequests = new Map<string, Promise<string>>();

// Single reusable audio element unlocked synchronously on the first user tap
// so iOS Safari / mobile browsers allow playback after async fetches and pauses.
let sharedAudioEl: HTMLAudioElement | null = null;
let audioUnlocked = false;
let speechSynthPrimed = false;
let currentUtterance: SpeechSynthesisUtterance | null = null;
let speechFallbackTimer: number | null = null;
let playbackToken = 0;

// 44-byte valid silent WAV used to unlock HTMLAudioElement inside a user gesture.
const SILENT_WAV_DATA_URI =
  'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

let cachedSynthVoices: SpeechSynthesisVoice[] = [];
if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  const loadVoices = () => {
    try {
      const list = window.speechSynthesis.getVoices();
      if (list.length > 0) cachedSynthVoices = list;
    } catch {
      // ignore
    }
  };
  loadVoices();
  window.speechSynthesis.onvoiceschanged = loadVoices;
}

let authInitialized = false;
if (typeof window !== 'undefined') {
  auth
    .authStateReady()
    .then(() => {
      authInitialized = true;
    })
    .catch(() => {
      authInitialized = true;
    });
}

function getSharedAudio(): HTMLAudioElement | null {
  if (typeof window === 'undefined' || typeof Audio === 'undefined') return null;
  if (!sharedAudioEl) {
    const audio = new Audio();
    audio.preload = 'auto';
    audio.setAttribute('playsinline', '');
    (audio as HTMLAudioElement & { playsInline?: boolean }).playsInline = true;
    sharedAudioEl = audio;
  }
  return sharedAudioEl;
}

/**
 * Unlocks the shared HTMLAudioElement synchronously within a tap/click handler
 * so mobile Safari/Chrome won't reject `.play()` after an async network fetch.
 */
function primeMobileAudio(token: number): void {
  const audio = getSharedAudio();
  if (audio && !audioUnlocked) {
    try {
      audio.muted = true;
      audio.src = SILENT_WAV_DATA_URI;
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            audioUnlocked = true;
            if (token === playbackToken && audio.src.startsWith('data:audio/wav')) {
              audio.pause();
            }
            audio.muted = false;
          })
          .catch(() => {
            audio.muted = false;
          });
      } else {
        audioUnlocked = true;
        audio.muted = false;
      }
    } catch {
      audio.muted = false;
    }
  }

  // Warm up the voice list without queueing an empty utterance (an empty
  // SpeechSynthesisUtterance('') can jam the speech queue on macOS Chrome/Safari).
  if (
    !speechSynthPrimed &&
    typeof window !== 'undefined' &&
    'speechSynthesis' in window
  ) {
    speechSynthPrimed = true;
    try {
      const list = window.speechSynthesis.getVoices();
      if (list.length > 0) cachedSynthVoices = list;
    } catch {
      // ignore speechSynthesis errors
    }
  }
}

/** Thrown when the AI voice endpoint needs a signed-in learner. */
export class TtsAuthRequiredError extends Error {
  constructor(message = 'Vui lòng đăng nhập bằng Gmail để nghe giọng đọc AI. / Please sign in to use the AI voice.') {
    super(message);
    this.name = 'TtsAuthRequiredError';
  }
}

/** Returns a fresh Firebase ID token, or null for guests. */
async function getIdTokenOrNull(): Promise<string | null> {
  try {
    await auth.authStateReady();
    authInitialized = true;
    return auth.currentUser ? await auth.currentUser.getIdToken() : null;
  } catch {
    return null;
  }
}

// ---------------------------------------------------------------------------
// Persistent browser cache (Cache Storage): each clip is downloaded once per
// device and replays offline-fast across sessions, even after reloads.
// ---------------------------------------------------------------------------
const PERSISTENT_CACHE_NAME = 'escapeless-tts-v5';
const PERSISTENT_CACHE_MAX_ENTRIES = 800;
let persistentPutsSinceTrim = 0;

function persistentCacheAvailable(): boolean {
  return (
    typeof window !== 'undefined' &&
    'caches' in window &&
    typeof crypto !== 'undefined' &&
    Boolean(crypto.subtle)
  );
}

async function persistentCacheUrl(key: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(key));
  const hex = Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
  return `${window.location.origin}/__tts-cache/v1/${hex}`;
}

async function persistentGet(key: string): Promise<Blob | null> {
  if (!persistentCacheAvailable()) return null;
  try {
    const cache = await caches.open(PERSISTENT_CACHE_NAME);
    const hit = await cache.match(await persistentCacheUrl(key));
    if (!hit) return null;
    const blob = await hit.blob();
    return blob.size > 0 ? blob : null;
  } catch {
    return null;
  }
}

async function persistentPut(key: string, blob: Blob): Promise<void> {
  if (!persistentCacheAvailable() || blob.size === 0) return;
  try {
    const cache = await caches.open(PERSISTENT_CACHE_NAME);
    await cache.put(
      await persistentCacheUrl(key),
      new Response(blob, { headers: { 'Content-Type': blob.type || 'audio/mpeg' } })
    );
    persistentPutsSinceTrim += 1;
    if (persistentPutsSinceTrim >= 25) {
      persistentPutsSinceTrim = 0;
      const keys = await cache.keys();
      // Oldest entries first (insertion order); keep storage bounded (~100 MB).
      const excess = keys.length - PERSISTENT_CACHE_MAX_ENTRIES;
      for (let i = 0; i < excess; i += 1) await cache.delete(keys[i]);
    }
  } catch {
    // Storage full / private mode: in-memory cache still works.
  }
}

/**
 * Shared fetch path: memory -> persistent browser cache -> authenticated
 * server request (which itself is cached server-side).
 */
async function loadAudioUrl(
  key: string,
  endpoint: string,
  body: unknown,
  defaultError: string
): Promise<string> {
  const cached = blobUrlCache.get(key);
  if (cached) return cached;

  const existing = inFlightRequests.get(key);
  if (existing) return existing;

  const promise = (async () => {
    const stored = await persistentGet(key);
    if (stored) {
      const url = URL.createObjectURL(stored);
      blobUrlCache.set(key, url);
      return url;
    }

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 12_000);
    let res: Response;
    try {
      res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
        signal: controller.signal,
      });
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        throw new Error(defaultError);
      }
      throw err;
    } finally {
      window.clearTimeout(timeoutId);
    }

    if (!res.ok) {
      let errText = defaultError;
      let code: string | undefined;
      try {
        const data = await res.json();
        if (data?.error) errText = data.error;
        code = data?.code;
      } catch {
        // ignore JSON parse error
      }
      if (res.status === 401 || code === 'AUTH_REQUIRED') throw new TtsAuthRequiredError(errText);
      throw new Error(errText);
    }

    const contentType = (res.headers.get('content-type') || '').toLowerCase();
    if (!contentType.startsWith('audio/')) {
      throw new Error(defaultError);
    }

    const blob = await res.blob();
    if (blob.size === 0) {
      throw new Error(defaultError);
    }

    void persistentPut(key, blob);
    const url = URL.createObjectURL(blob);
    blobUrlCache.set(key, url);
    return url;
  })();

  inFlightRequests.set(key, promise);
  try {
    return await promise;
  } finally {
    inFlightRequests.delete(key);
  }
}

export function stopSpeaking(): void {
  playbackToken += 1;
  if (speechFallbackTimer !== null) {
    window.clearTimeout(speechFallbackTimer);
    speechFallbackTimer = null;
  }
  if (sharedAudioEl) {
    sharedAudioEl.onended = null;
    sharedAudioEl.onerror = null;
    sharedAudioEl.onloadedmetadata = null;
    sharedAudioEl.pause();
    try {
      sharedAudioEl.currentTime = 0;
    } catch {
      // ignore if audio metadata not loaded yet
    }
  }
  currentUtterance = null;
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    const synth = window.speechSynthesis;
    if (synth.speaking || synth.pending) {
      synth.cancel();
    }
  }
}

function getSingleAudioCacheKey(text: string, voiceName: NaturalVoiceId, pace: 'slow' | 'natural'): string {
  return `single:${voiceName}:${pace}:${text.trim()}`;
}

export async function fetchTtsAudioUrl(params: {
  text: string;
  voiceName?: NaturalVoiceId;
  pace?: 'slow' | 'natural';
}): Promise<string> {
  const voiceName = params.voiceName || getSelectedVoice();
  const pace = params.pace || 'natural';
  const cleanText = prepareTextForSpeech(params.text);
  if (!cleanText) {
    throw new Error('Không có nội dung để đọc.');
  }
  const key = getSingleAudioCacheKey(cleanText, voiceName, pace);

  return loadAudioUrl(
    key,
    '/api/tts',
    { text: cleanText, voiceName, pace },
    'Không thể tạo giọng đọc lúc này.'
  );
}

export async function fetchDialogueAudioUrl(params: {
  lines: Array<{ speaker: 'A' | 'B'; text: string }>;
  voiceA?: NaturalVoiceId;
  voiceB?: NaturalVoiceId;
}): Promise<string> {
  const voiceA = params.voiceA || 'Kore';
  const voiceB = params.voiceB || 'Puck';
  const cleanLines = params.lines
    .map((line) => ({
      speaker: line.speaker,
      text: prepareTextForSpeech(line.text),
    }))
    .filter((line) => line.text.length > 0);
  const key = `dialogue:${voiceA}:${voiceB}:${JSON.stringify(cleanLines)}`;

  return loadAudioUrl(
    key,
    '/api/tts/dialogue',
    { lines: cleanLines, voiceA, voiceB },
    'Không thể tạo hội thoại 2 giọng lúc này.'
  );
}

/**
 * Browser built-in voice fallback (works for guests and whenever AI TTS or
 * mobile audio playback is unavailable).
 */
function speakWithBrowserVoice(
  text: string,
  rate: number,
  myToken: number,
  voiceName: NaturalVoiceId,
  options?: {
    onStart?: () => void;
    onEnd?: () => void;
    onError?: (message: string) => void;
  }
): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return false;
  const spoken = prepareTextForSpeech(text);
  if (!spoken) return false;
  const synth = window.speechSynthesis;
  const preferGb = voiceName === 'Zephyr' || voiceName === 'Charon';
  const targetLang = preferGb ? 'en-GB' : 'en-US';

  const utterance = new SpeechSynthesisUtterance(spoken);
  utterance.lang = targetLang;
  utterance.rate = Math.max(0.6, Math.min(1.1, rate));

  const voices = synth.getVoices().length > 0 ? synth.getVoices() : cachedSynthVoices;
  const preferMale = voiceName === 'Puck' || voiceName === 'Charon';
  const maleHints = /(daniel|alex|aaron|arthur|fred|ralph|oliver|ryan|andrew|guy|david|mark|male)/i;
  const femaleHints = /(samantha|ava|allison|susan|victoria|karen|serena|kate|martha|libby|jenny|zira|female)/i;
  const genderHints = preferMale ? maleHints : femaleHints;

  const langVoices = voices.filter((v) => v.lang.toLowerCase().startsWith(targetLang.toLowerCase()));
  const enVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('en'));
  const enVoice =
    langVoices.find((v) => genderHints.test(v.name)) ||
    langVoices[0] ||
    enVoices.find((v) => genderHints.test(v.name)) ||
    enVoices[0];
  if (enVoice) utterance.voice = enVoice;

  currentUtterance = utterance;
  let started = false;

  utterance.onstart = () => {
    started = true;
    if (myToken === playbackToken) options?.onStart?.();
  };
  utterance.onend = () => {
    if (currentUtterance === utterance) currentUtterance = null;
    if (myToken === playbackToken) options?.onEnd?.();
  };
  utterance.onerror = (event) => {
    if (currentUtterance === utterance) currentUtterance = null;
    if (myToken !== playbackToken) return;
    if (event.error === 'canceled' || event.error === 'interrupted') return;
    options?.onError?.('Không phát được giọng đọc trên trình duyệt này. / Unable to play audio.');
  };

  const doSpeak = () => {
    if (myToken !== playbackToken) return;
    if (!started) options?.onStart?.();
    synth.speak(utterance);
  };

  // On iOS Safari, calling cancel() when idle or right before speak() can swallow
  // the new utterance; only cancel when active, then yield briefly.
  if (synth.speaking || synth.pending) {
    synth.cancel();
    speechFallbackTimer = window.setTimeout(() => {
      speechFallbackTimer = null;
      doSpeak();
    }, 50);
  } else {
    doSpeak();
  }
  return true;
}

function playAudioUrl(
  url: string,
  text: string,
  rate: number,
  myToken: number,
  resolvedVoice: NaturalVoiceId,
  options?: {
    onStart?: () => void;
    onEnd?: () => void;
    onError?: (message: string) => void;
  }
): void {
  const audio = getSharedAudio();
  if (!audio) {
    if (!speakWithBrowserVoice(text, rate, myToken, resolvedVoice, options)) {
      options?.onError?.('Unable to play generated audio.');
    }
    return;
  }

  const targetRate =
    rate < 0.8 ? 0.88 : rate >= 1.1 ? 1.14 : rate > 0.98 ? 1.0 : 0.95;
  audio.muted = false;
  audio.onended = () => {
    if (myToken !== playbackToken) return;
    audio.onended = null;
    audio.onerror = null;
    audio.onloadedmetadata = null;
    options?.onEnd?.();
  };
  audio.onerror = () => {
    if (myToken !== playbackToken) return;
    audio.onended = null;
    audio.onerror = null;
    audio.onloadedmetadata = null;
    if (speakWithBrowserVoice(text, rate, myToken, resolvedVoice, options)) return;
    options?.onError?.('Unable to play generated audio.');
  };
  audio.onloadedmetadata = () => {
    if (myToken === playbackToken) {
      audio.playbackRate = targetRate;
    }
  };

  audio.src = url;
  audio.defaultPlaybackRate = targetRate;
  audio.playbackRate = targetRate;

  options?.onStart?.();
  const playPromise = audio.play();
  if (playPromise && typeof playPromise.then === 'function') {
    playPromise
      .then(() => {
        audioUnlocked = true;
        if (myToken === playbackToken) {
          audio.playbackRate = targetRate;
        }
      })
      .catch(() => {
        if (myToken !== playbackToken) return;
        audio.onended = null;
        audio.onerror = null;
        audio.onloadedmetadata = null;
        if (speakWithBrowserVoice(text, rate, myToken, resolvedVoice, options)) return;
        options?.onError?.('Browser blocked audio playback. Tap Play again.');
      });
  }
}

export function prefetchSpeech(
  text: string,
  options?: {
    speaker?: 'A' | 'B';
    voiceName?: NaturalVoiceId;
    pace?: 'slow' | 'natural';
  }
): void {
  const cleanText = prepareTextForSpeech(text);
  if (!cleanText) return;
  const primary = options?.voiceName || getSelectedVoice();
  const resolvedVoice = options?.speaker === 'B' ? getPartnerVoice(primary) : primary;
  fetchTtsAudioUrl({
    text: cleanText,
    voiceName: resolvedVoice,
    pace: options?.pace || 'natural',
  }).catch(() => {
    // quiet prefetch ignore
  });
}

export function speakText(
  text: string,
  options?: {
    rate?: number;
    speaker?: 'A' | 'B';
    voiceName?: NaturalVoiceId;
    onLoading?: () => void;
    onStart?: () => void;
    onEnd?: () => void;
    onError?: (message: string) => void;
  }
): void {
  const cleanText = prepareTextForSpeech(text);
  if (!cleanText) return;

  stopSpeaking();
  const myToken = playbackToken;

  const rate = options?.rate ?? 0.92;
  const pace: 'slow' | 'natural' = rate <= 0.88 ? 'slow' : 'natural';
  const primary = options?.voiceName || getSelectedVoice();
  const resolvedVoice = options?.speaker === 'B' ? getPartnerVoice(primary) : primary;
  const cacheKey = getSingleAudioCacheKey(cleanText, resolvedVoice, pace);

  // Fast synchronous path: already cached in memory -> play immediately inside the tap gesture.
  const memoryUrl = blobUrlCache.get(cacheKey);
  if (memoryUrl) {
    playAudioUrl(memoryUrl, cleanText, rate, myToken, resolvedVoice, options);
    return;
  }

  // Synchronously unlock audio & speechSynthesis on this tap before starting async fetch.
  primeMobileAudio(myToken);
  options?.onLoading?.();

  fetchTtsAudioUrl({ text: cleanText, voiceName: resolvedVoice, pace })
    .then((url) => {
      if (myToken !== playbackToken) return;
      playAudioUrl(url, cleanText, rate, myToken, resolvedVoice, options);
    })
    .catch((err: unknown) => {
      if (myToken !== playbackToken) return;
      // Always fall back to built-in browser voice so words & sentences remain playable
      // even if AI TTS is temporarily unreachable, rate-limited, or requires sign-in.
      if (speakWithBrowserVoice(cleanText, rate, myToken, resolvedVoice, options)) return;
      const msg = err instanceof Error ? err.message : 'Unable to generate natural voice.';
      options?.onError?.(msg);
    });
}
