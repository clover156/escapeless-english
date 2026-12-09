import React, { useEffect, useRef, useState } from 'react';
import { Mic, Square, Trash2, CheckCircle2, Loader2, RefreshCw, WifiOff } from 'lucide-react';
import { LanguageMode } from '../types/curriculum';
import { auth, uploadDailyLessonRecording } from '../lib/firebase';
import { stopSpeaking } from '../utils/speech';

interface VoiceRecorderProps {
  promptEn: string;
  promptVi: string;
  languageMode: LanguageMode;
  lessonId: string;
}

type SyncState = 'idle' | 'uploading' | 'saved' | 'timeout' | 'error';

const UPLOAD_TIMEOUT_MS = 30_000;

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = window.setTimeout(() => {
      reject(new Error('UPLOAD_TIMEOUT'));
    }, ms);
    promise
      .then((val) => {
        window.clearTimeout(timer);
        resolve(val);
      })
      .catch((err) => {
        window.clearTimeout(timer);
        reject(err);
      });
  });
}

/**
 * Picks the most universally playable recording MIME type supported by the
 * current browser (MP4/AAC works on Safari iOS/macOS, Chrome, Firefox & Edge).
 */
function pickSupportedRecordingMimeType(): string {
  if (typeof MediaRecorder === 'undefined' || typeof MediaRecorder.isTypeSupported !== 'function') {
    return '';
  }
  const candidates = [
    'audio/mp4',
    'audio/mp4;codecs=mp4a.40.2',
    'audio/webm;codecs=opus',
    'audio/webm',
    'audio/ogg;codecs=opus',
  ];
  for (const type of candidates) {
    try {
      if (MediaRecorder.isTypeSupported(type)) return type;
    } catch {
      // ignore unsupported check
    }
  }
  return '';
}

export const VoiceRecorder: React.FC<VoiceRecorderProps> = ({
  promptEn,
  promptVi,
  languageMode,
  lessonId,
}) => {
  const [isRecording, setIsRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [syncState, setSyncState] = useState<SyncState>('idle');

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<number | null>(null);
  const secondsRef = useRef(0);
  const audioUrlRef = useRef<string | null>(null);
  const lastBlobRef = useRef<Blob | null>(null);
  const uploadRunIdRef = useRef(0);

  const releaseAudioUrl = () => {
    if (audioUrlRef.current) {
      URL.revokeObjectURL(audioUrlRef.current);
      audioUrlRef.current = null;
    }
    lastBlobRef.current = null;
    setAudioUrl(null);
  };

  const uploadRecordingBlob = (blob: Blob, durationSec: number) => {
    const currentUser = auth.currentUser;
    if (!currentUser || !currentUser.emailVerified || blob.size > 2 * 1024 * 1024) {
      return;
    }
    const runId = ++uploadRunIdRef.current;
    setSyncState('uploading');
    withTimeout(
      uploadDailyLessonRecording({
        uid: currentUser.uid,
        lessonId,
        blob,
        durationSec: Math.max(1, durationSec),
      }),
      UPLOAD_TIMEOUT_MS
    )
      .then(() => {
        if (uploadRunIdRef.current === runId) setSyncState('saved');
      })
      .catch((err) => {
        if (uploadRunIdRef.current !== runId) return;
        if (err instanceof Error && err.message === 'UPLOAD_TIMEOUT') {
          setSyncState('timeout');
        } else {
          setSyncState('error');
        }
      });
  };

  useEffect(() => {
    // Clear previous lesson recording and invalidate any in-flight upload
    uploadRunIdRef.current += 1;
    stopRecording();
    releaseAudioUrl();
    setSeconds(0);
    secondsRef.current = 0;
    setErrorMsg(null);
    setSyncState('idle');
    return () => {
      uploadRunIdRef.current += 1;
      if (timerRef.current) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
        try {
          mediaRecorderRef.current.stop();
        } catch {
          // ignore
        }
      }
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
      }
      if (audioUrlRef.current) {
        URL.revokeObjectURL(audioUrlRef.current);
        audioUrlRef.current = null;
      }
    };
  }, [lessonId]);

  const startRecording = async () => {
    uploadRunIdRef.current += 1;
    setErrorMsg(null);
    setSyncState('idle');
    stopSpeaking();

    if (
      !navigator.mediaDevices ||
      !navigator.mediaDevices.getUserMedia ||
      typeof MediaRecorder === 'undefined'
    ) {
      setErrorMsg(
        languageMode === 'en'
          ? 'Microphone recording is not supported in this browser. Try opening in Safari or Chrome (HTTPS).'
          : 'Trình duyệt này chưa hỗ trợ ghi âm trực tiếp. Bạn hãy mở bằng Safari hoặc Chrome nhé.'
      );
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const preferredMime = pickSupportedRecordingMimeType();
      let recorder: MediaRecorder;
      try {
        const opts: MediaRecorderOptions = { audioBitsPerSecond: 24000 };
        if (preferredMime) opts.mimeType = preferredMime;
        recorder = new MediaRecorder(stream, opts);
      } catch {
        try {
          recorder = preferredMime
            ? new MediaRecorder(stream, { mimeType: preferredMime })
            : new MediaRecorder(stream);
        } catch {
          recorder = new MediaRecorder(stream);
        }
      }
      chunksRef.current = [];

      recorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) chunksRef.current.push(e.data);
      };

      recorder.onstop = () => {
        const actualMime =
          recorder.mimeType ||
          chunksRef.current[0]?.type ||
          preferredMime ||
          'audio/mp4';
        const blob = new Blob(chunksRef.current, { type: actualMime });

        if (streamRef.current) {
          streamRef.current.getTracks().forEach((t) => t.stop());
          streamRef.current = null;
        }

        if (blob.size === 0) {
          setErrorMsg(
            languageMode === 'en'
              ? 'No audio was captured. Try speaking a bit longer and tap Stop again.'
              : 'Chưa thu được âm thanh. Bạn thử nói dài hơn 1 giây rồi bấm Dừng thu nhé.'
          );
          return;
        }

        if (audioUrlRef.current) URL.revokeObjectURL(audioUrlRef.current);
        const url = URL.createObjectURL(blob);
        audioUrlRef.current = url;
        lastBlobRef.current = blob;
        setAudioUrl(url);

        uploadRecordingBlob(blob, Math.max(1, secondsRef.current));
      };

      mediaRecorderRef.current = recorder;
      // Use a short timeslice so iOS Safari reliably flushes chunks even on short takes.
      try {
        recorder.start(250);
      } catch {
        recorder.start();
      }
      setIsRecording(true);
      setSeconds(0);
      secondsRef.current = 0;
      timerRef.current = window.setInterval(() => {
        setSeconds((s) => {
          const next = s + 1;
          secondsRef.current = next;
          return next;
        });
      }, 1000);
    } catch {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
      }
      setErrorMsg(
        languageMode === 'en'
          ? 'Microphone access was blocked. Allow microphone permission in your browser to practice recording.'
          : 'Chưa được cấp quyền micro. Hãy bật quyền micro trên trình duyệt hoặc dùng app ghi âm điện thoại.'
      );
    }
  };

  const stopRecording = () => {
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      try {
        mediaRecorderRef.current.requestData?.();
      } catch {
        // ignore if not supported
      }
      mediaRecorderRef.current.stop();
    }
    setIsRecording(false);
  };

  const clearRecording = () => {
    uploadRunIdRef.current += 1;
    releaseAudioUrl();
    setSeconds(0);
    secondsRef.current = 0;
    setSyncState('idle');
  };

  const retryUpload = () => {
    if (lastBlobRef.current) {
      uploadRecordingBlob(lastBlobRef.current, Math.max(1, secondsRef.current));
    }
  };

  const formatSec = (s: number) => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
      <div className="space-y-1">
        <div className="text-xs text-slate-500 dark:text-slate-400">
          {languageMode === 'en'
            ? 'Record & listen back · Today’s final take is saved to your account for comparison & coaching (no device storage used)'
            : 'Tự thu âm & nghe lại · Bản thu cuối mỗi ngày được lưu trên tài khoản để bạn đối chiếu và giảng viên hỗ trợ (không tốn bộ nhớ máy)'}
        </div>
        <p className="text-base font-semibold text-slate-900 dark:text-white">{promptEn}</p>
        {languageMode !== 'en' && <p className="text-sm text-slate-600 dark:text-slate-300">{promptVi}</p>}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        {!isRecording ? (
          <button
            type="button"
            onClick={startRecording}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#10A37F] hover:bg-[#0D8A6B] rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <Mic className="w-4 h-4" />
            <span>
              {audioUrl
                ? languageMode === 'en'
                  ? 'Try Recording Again'
                  : 'Thu lại lần nữa'
                : languageMode === 'en'
                  ? 'Record Your Voice'
                  : 'Thu âm giọng của bạn'}
            </span>
          </button>
        ) : (
          <button
            type="button"
            onClick={stopRecording}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#DC2626] hover:bg-[#B91C1C] rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <Square className="w-4 h-4 fill-current" />
            <span className="font-mono tabular-nums">
              {languageMode === 'en' ? `Stop (${formatSec(seconds)})` : `Dừng thu (${formatSec(seconds)})`}
            </span>
          </button>
        )}

        {audioUrl && !isRecording && (
          <button
            type="button"
            onClick={clearRecording}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>{languageMode === 'en' ? 'Clear' : 'Xóa'}</span>
          </button>
        )}

        {syncState === 'uploading' && (
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
            <Loader2 className="w-3.5 h-3.5 animate-spin text-[#10A37F]" />
            <span>
              {languageMode === 'en'
                ? 'Sending recording (auto-timeout 30s)…'
                : 'Đang gửi bản thu (tự ngắt sau 30 giây)…'}
            </span>
          </span>
        )}
        {syncState === 'saved' && (
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#047857] dark:text-emerald-400">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>
              {languageMode === 'en'
                ? 'Saved today’s final take to your account'
                : 'Đã lưu bản thu hôm nay lên tài khoản'}
            </span>
          </span>
        )}
        {syncState === 'error' && (
          <span className="text-xs text-[#B45309] dark:text-amber-300">
            {languageMode === 'en'
              ? 'Recorded locally (cloud sync skipped — try a shorter clip under 60s)'
              : 'Đã thu trên máy (chưa đồng bộ được lên tài khoản — thử thu ngắn dưới 60 giây nhé)'}
          </span>
        )}
      </div>

      {syncState === 'timeout' && (
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#92400E] dark:text-amber-200 bg-[#FEF3C7]/70 dark:bg-amber-950/50 border border-[#FDE68A] dark:border-amber-800 rounded-lg px-3.5 py-2.5">
          <div className="flex items-start gap-2">
            <WifiOff className="w-4 h-4 shrink-0 mt-0.5" />
            <span>
              {languageMode === 'en'
                ? 'Timed out after 30s on weak mobile data — your recording is still kept locally to listen back. Retry when your connection is stronger.'
                : 'Đã tự động ngắt sau 30 giây do mạng 4G yếu — bản thu vẫn được giữ nguyên bên dưới để bạn nghe lại, bấm thử gửi lại khi mạng ổn định hơn nhé.'}
            </span>
          </div>
          {lastBlobRef.current && (
            <button
              type="button"
              onClick={retryUpload}
              className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold bg-white dark:bg-slate-900 border border-[#F59E0B]/50 text-[#92400E] dark:text-amber-200 hover:bg-amber-50 dark:hover:bg-amber-900/40 rounded-md shrink-0"
            >
              <RefreshCw className="w-3 h-3" />
              <span>{languageMode === 'en' ? 'Retry send' : 'Gửi lại'}</span>
            </button>
          )}
        </div>
      )}

      {errorMsg && (
        <p className="text-xs text-[#B45309] dark:text-amber-200 bg-[#FEF3C7]/60 dark:bg-amber-950/50 border border-[#FDE68A] dark:border-amber-800 rounded-md px-3 py-2">
          {errorMsg}
        </p>
      )}

      {audioUrl && !isRecording && (
        <div className="pt-1">
          <audio
            key={audioUrl}
            controls
            playsInline
            preload="metadata"
            src={audioUrl}
            className="w-full h-10"
          />
        </div>
      )}
    </div>
  );
};
