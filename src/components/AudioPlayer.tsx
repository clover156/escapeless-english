import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Play,
  Square,
  Volume2,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  Loader2,
  Download,
  AlertCircle,
  Eye,
  EyeOff,
  Headphones,
  Repeat,
} from 'lucide-react';
import { AudioBlock, LanguageMode, LessonDay } from '../types/curriculum';
import {
  NATURAL_VOICES,
  NaturalVoiceId,
  fetchDialogueAudioUrl,
  getPartnerVoice,
  getSelectedVoice,
  prefetchSpeech,
  setSelectedVoice,
  speakText,
  stopSpeaking,
} from '../utils/speech';

interface AudioPlayerProps {
  lesson: LessonDay;
  languageMode: LanguageMode;
}

type PlaybackMode = 'flow' | 'shadow';

function isUpperLevel(level: LessonDay['level']): boolean {
  return (
    level === 'Level B1→B2' ||
    level === 'Level B2→C1' ||
    level === 'Level C1→C2'
  );
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({ lesson, languageMode }) => {
  const upperLevel = isUpperLevel(lesson.level);

  const [speed, setSpeed] = useState<number>(lesson.audioSpeed <= 0.88 ? 0.85 : 1.0);
  const [voice, setVoice] = useState<NaturalVoiceId>(() => getSelectedVoice());
  // Upper levels default to continuous Natural Flow (podcast/conversation style);
  // A0-B1 default to Shadowing with pauses so learners repeat line-by-line.
  const [playbackMode, setPlaybackMode] = useState<PlaybackMode>(() =>
    upperLevel ? 'flow' : 'shadow'
  );

  // Guided live AI voice sequence state
  const [isPlayingSequence, setIsPlayingSequence] = useState(false);
  const [isLoadingLine, setIsLoadingLine] = useState(false);
  const [activeBlockIdx, setActiveBlockIdx] = useState<number | null>(null);
  const [pauseRemaining, setPauseRemaining] = useState<number>(0);
  const [pauseTotal, setPauseTotal] = useState<number>(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Full seamless audio track (works for both 1-speaker and 2-speaker lessons)
  const hasTwoSpeakers = lesson.audioScript.some((b) => b.speaker === 'B');
  const [dialogueUrl, setDialogueUrl] = useState<string | null>(null);
  const [loadingDialogue, setLoadingDialogue] = useState(false);

  // Transcript drawer & blind-listening mode
  const [showTranscript, setShowTranscript] = useState(false);
  const [listenCount, setListenCount] = useState(0);
  const [manualRevealText, setManualRevealText] = useState(false);

  const cancelRef = useRef<boolean>(false);
  const timerRef = useRef<number | null>(null);
  const modeRef = useRef<PlaybackMode>(playbackMode);
  modeRef.current = playbackMode;

  const { totalWords, approxSec } = useMemo(() => {
    const words = lesson.audioScript.reduce(
      (sum, b) => sum + b.text.split(/\s+/).filter(Boolean).length,
      0
    );
    const sec = Math.max(12, Math.round((words / 2.55) / (speed || 1)));
    return { totalWords: words, approxSec: sec };
  }, [lesson.audioScript, speed]);

  useEffect(() => {
    cancelSequence();
    setSpeed(lesson.audioSpeed <= 0.88 ? 0.85 : 1.0);
    setPlaybackMode(isUpperLevel(lesson.level) ? 'flow' : 'shadow');
    setDialogueUrl(null);
    setErrorMsg(null);
    setShowTranscript(false);
    setListenCount(0);
    setManualRevealText(false);
    return () => {
      cancelSequence();
    };
  }, [lesson.id]);

  // Warm up the first 2 lines in the background so tapping Play starts instantly.
  useEffect(() => {
    const pace: 'slow' | 'natural' = speed <= 0.88 ? 'slow' : 'natural';
    lesson.audioScript.slice(0, 2).forEach((block) => {
      prefetchSpeech(block.text, {
        speaker: block.speaker,
        voiceName: voice,
        pace,
      });
    });
  }, [lesson.id, voice, speed]);

  const handleVoiceChange = (nextVoice: NaturalVoiceId) => {
    cancelSequence();
    setVoice(nextVoice);
    setSelectedVoice(nextVoice);
    setDialogueUrl(null);
    setErrorMsg(null);
  };

  const cancelSequence = () => {
    cancelRef.current = true;
    stopSpeaking();
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setIsPlayingSequence(false);
    setIsLoadingLine(false);
    setActiveBlockIdx(null);
    setPauseRemaining(0);
    setPauseTotal(0);
  };

  const playBlockSequence = (startIndex = 0, modeOverride?: PlaybackMode) => {
    cancelSequence();
    setErrorMsg(null);
    cancelRef.current = false;
    setIsPlayingSequence(true);
    setListenCount((c) => c + 1);

    const activeMode = modeOverride ?? modeRef.current;
    const pace: 'slow' | 'natural' = speed <= 0.88 ? 'slow' : 'natural';

    const runStep = (idx: number) => {
      if (cancelRef.current || idx >= lesson.audioScript.length) {
        setIsPlayingSequence(false);
        setIsLoadingLine(false);
        setActiveBlockIdx(null);
        setPauseRemaining(0);
        setPauseTotal(0);
        return;
      }

      const block = lesson.audioScript[idx];
      const nextBlock = lesson.audioScript[idx + 1];
      setActiveBlockIdx(idx);
      setPauseRemaining(0);
      setPauseTotal(0);

      // Prefetch the next 2 lines right away so natural flow transitions are gapless
      if (nextBlock) {
        prefetchSpeech(nextBlock.text, {
          speaker: nextBlock.speaker,
          voiceName: voice,
          pace,
        });
      }
      const lookahead = lesson.audioScript[idx + 2];
      if (lookahead) {
        prefetchSpeech(lookahead.text, {
          speaker: lookahead.speaker,
          voiceName: voice,
          pace,
        });
      }

      speakText(block.text, {
        rate: speed,
        speaker: block.speaker,
        voiceName: voice,
        onLoading: () => {
          if (!cancelRef.current) setIsLoadingLine(true);
        },
        onStart: () => {
          if (!cancelRef.current) setIsLoadingLine(false);
        },
        onEnd: () => {
          if (cancelRef.current) return;
          setIsLoadingLine(false);

          const isLast = idx >= lesson.audioScript.length - 1;
          if (isLast) {
            runStep(idx + 1);
            return;
          }

          // Natural Flow mode: tight conversational beat (~0.35s) instead of long 3-5s gaps
          if (activeMode === 'flow') {
            timerRef.current = window.setTimeout(() => {
              timerRef.current = null;
              if (!cancelRef.current) runStep(idx + 1);
            }, 350);
            return;
          }

          // Shadowing mode: guided countdown pause for speaking aloud
          const pauseSec = block.pauseAfterSec > 0 ? block.pauseAfterSec : 3;
          setPauseTotal(pauseSec);
          let remaining = pauseSec;
          setPauseRemaining(remaining);

          timerRef.current = window.setInterval(() => {
            if (cancelRef.current) {
              if (timerRef.current) window.clearInterval(timerRef.current);
              return;
            }
            remaining = Math.max(0, +(remaining - 0.1).toFixed(1));
            setPauseRemaining(remaining);
            if (remaining <= 0) {
              if (timerRef.current) {
                window.clearInterval(timerRef.current);
                timerRef.current = null;
              }
              runStep(idx + 1);
            }
          }, 100);
        },
        onError: (msg) => {
          setIsPlayingSequence(false);
          setIsLoadingLine(false);
          setActiveBlockIdx(null);
          setErrorMsg(msg);
        },
      });
    };

    runStep(startIndex);
  };

  const playSingleBlock = (block: AudioBlock, idx: number) => {
    cancelSequence();
    setErrorMsg(null);
    setActiveBlockIdx(idx);
    speakText(block.text, {
      rate: speed,
      speaker: block.speaker,
      voiceName: voice,
      onLoading: () => setIsLoadingLine(true),
      onStart: () => setIsLoadingLine(false),
      onEnd: () => {
        setIsLoadingLine(false);
        setActiveBlockIdx(null);
      },
      onError: (msg) => {
        setIsLoadingLine(false);
        setActiveBlockIdx(null);
        setErrorMsg(msg);
      },
    });
  };

  const handleGenerateFullAudio = async () => {
    cancelSequence();
    setErrorMsg(null);
    setLoadingDialogue(true);
    setListenCount((c) => c + 1);
    try {
      const url = await fetchDialogueAudioUrl({
        lines: lesson.audioScript.map((b) => ({ speaker: b.speaker, text: b.text })),
        voiceA: voice,
        voiceB: getPartnerVoice(voice),
      });
      setDialogueUrl(url);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Unable to generate full continuous audio.'
      );
    } finally {
      setLoadingDialogue(false);
    }
  };

  const currentBlock = activeBlockIdx !== null ? lesson.audioScript[activeBlockIdx] : null;
  const partnerVoice = getPartnerVoice(voice);
  const isTextUnlocked = listenCount >= 3 || showTranscript || manualRevealText;
  const formattedDuration =
    approxSec >= 60
      ? `~${Math.floor(approxSec / 60)}m${approxSec % 60 > 5 ? ` ${approxSec % 60}s` : ''}`
      : `~${approxSec}s`;

  const speedOptions = [
    { val: 0.85, label: languageMode === 'en' ? '0.85x Slow' : '0.85x Chậm rõ' },
    { val: 1.0, label: languageMode === 'en' ? '1.0x Natural' : '1.0x Tự nhiên' },
    { val: 1.15, label: languageMode === 'en' ? '1.15x Fast' : '1.15x Bản xứ' },
  ];

  return (
    <section
      aria-label="Live Natural Audio Studio"
      className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 sm:p-6 space-y-5"
    >
      {/* Header row: Title + Voice & Speed Controls */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span className="font-semibold text-[#10A37F] dark:text-emerald-400">
              {languageMode === 'en' ? 'Today’s Listening' : 'Bài nghe hôm nay'}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {hasTwoSpeakers
                ? `${voice} & ${partnerVoice}`
                : languageMode === 'en'
                  ? `Voice (${voice})`
                  : `Giọng đọc (${voice})`}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">
              {lesson.audioScript.length} {languageMode === 'en' ? 'turns' : 'lượt'} · {totalWords}{' '}
              {languageMode === 'en' ? 'words' : 'từ'} ({formattedDuration})
            </span>
          </div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
            {playbackMode === 'flow'
              ? languageMode === 'en'
                ? 'Natural Listening Flow (Like Real Speech)'
                : 'Nghe liền mạch tự nhiên như hội thoại thật'
              : languageMode === 'en'
                ? 'Listen & Shadow Out Loud'
                : 'Nghe mẫu & nói nhại theo nhịp'}
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            {playbackMode === 'flow'
              ? languageMode === 'en'
                ? 'Listen all the way through without awkward gaps first—then switch to Shadowing mode whenever you want pauses to repeat aloud.'
                : 'Nghe trôi chảy cả đoạn không bị ngắt quãng để luyện tai thật; khi cần luyện khẩu hình & nhại theo từng câu, chuyển sang chế độ Nghe & Nhại nhé.'
              : languageMode === 'en'
                ? 'Press play and repeat aloud during each pause. Switch to Natural Flow to hear the full conversation continuously.'
                : 'Bấm nghe rồi nói to theo từng khoảng nghỉ. Bạn có thể chuyển sang Nghe liền mạch bất cứ lúc nào để nghe trôi chảy cả đoạn.'}
          </p>
        </div>

        {/* Voice selector + Speed segmented control */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <select
            aria-label="Select natural voice"
            value={voice}
            onChange={(e) => handleVoiceChange(e.target.value as NaturalVoiceId)}
            className="px-3 py-1.5 text-xs font-medium bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-800 dark:text-slate-100 hover:border-slate-300 dark:hover:border-slate-600"
          >
            {NATURAL_VOICES.map((v) => (
              <option key={v.id} value={v.id}>
                {languageMode === 'en' ? v.labelEn : v.labelVi}
              </option>
            ))}
          </select>

          <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg shrink-0">
            {speedOptions.map((opt) => (
              <button
                key={opt.val}
                type="button"
                onClick={() => setSpeed(opt.val)}
                className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  Math.abs(speed - opt.val) < 0.06
                    ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Mode Switch: Natural Flow vs Guided Shadowing */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg">
          <button
            type="button"
            onClick={() => {
              setPlaybackMode('flow');
              if (isPlayingSequence) playBlockSequence(0, 'flow');
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
              playbackMode === 'flow'
                ? 'bg-white dark:bg-slate-950 text-[#0F766E] dark:text-emerald-400 shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Headphones className="w-3.5 h-3.5" />
            <span>{languageMode === 'en' ? 'Natural Flow' : 'Nghe liền mạch'}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaybackMode('shadow');
              if (isPlayingSequence) playBlockSequence(0, 'shadow');
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
              playbackMode === 'shadow'
                ? 'bg-white dark:bg-slate-950 text-[#0F766E] dark:text-emerald-400 shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Repeat className="w-3.5 h-3.5" />
            <span>{languageMode === 'en' ? 'Shadow (+Pauses)' : 'Nghe & Nhại (có nghỉ)'}</span>
          </button>
        </div>
      </div>

      {/* Main Control Panel */}
      <div className="bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-lg p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            {!isPlayingSequence ? (
              <button
                type="button"
                onClick={() => playBlockSequence(0)}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#10A37F] hover:bg-[#0D8A6B] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>
                  {playbackMode === 'flow'
                    ? languageMode === 'en'
                      ? 'Play Continuous Audio'
                      : 'Nghe liền mạch ngay'
                    : languageMode === 'en'
                      ? 'Start Listen & Repeat'
                      : 'Bắt đầu nghe & nói theo'}
                </span>
              </button>
            ) : (
              <button
                type="button"
                onClick={cancelSequence}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-slate-900 dark:bg-slate-700 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <Square className="w-4 h-4 fill-current" />
                <span>{languageMode === 'en' ? 'Stop' : 'Dừng lại'}</span>
              </button>
            )}

            {isPlayingSequence && (
              <button
                type="button"
                onClick={() => playBlockSequence(0)}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{languageMode === 'en' ? 'Start Over' : 'Nghe lại từ đầu'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleGenerateFullAudio}
              disabled={loadingDialogue}
              className="inline-flex items-center gap-2 px-3.5 py-2.5 text-xs font-semibold text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 disabled:opacity-60 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              {loadingDialogue ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin text-[#10A37F]" />
              ) : (
                <Volume2 className="w-3.5 h-3.5 text-[#10A37F]" />
              )}
              <span>
                {loadingDialogue
                  ? languageMode === 'en'
                    ? 'Preparing full track…'
                    : 'Đang ghép trọn bài nghe…'
                  : hasTwoSpeakers
                    ? languageMode === 'en'
                      ? 'Full 2-Speaker MP3'
                      : 'Tải / nghe trọn hội thoại MP3'
                    : languageMode === 'en'
                      ? 'Full Continuous MP3'
                      : 'Tải / nghe trọn bài MP3'}
              </span>
            </button>
          </div>
        </div>

        {/* Seamless Full Track Audio Bar (when generated) */}
        {dialogueUrl && (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-4 space-y-2.5">
            <div className="flex items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-300">
              <span className="font-medium text-slate-900 dark:text-white">
                {hasTwoSpeakers
                  ? languageMode === 'en'
                    ? `Full Conversation (${voice} & ${partnerVoice})`
                    : `Trọn đoạn hội thoại (${voice} & ${partnerVoice})`
                  : languageMode === 'en'
                    ? `Full Audio Track (${voice})`
                    : `Trọn bài nghe liền mạch (${voice})`}
              </span>
              <a
                href={dialogueUrl}
                download={`Escapeless-W${lesson.weekNumber}-D${lesson.dayNumber}-Audio.mp3`}
                className="inline-flex items-center gap-1 text-[#10A37F] dark:text-emerald-400 hover:underline font-medium"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{languageMode === 'en' ? 'Save MP3' : 'Lưu file nghe'}</span>
              </a>
            </div>
            <audio
              key={dialogueUrl}
              controls
              playsInline
              preload="metadata"
              src={dialogueUrl}
              className="w-full h-10"
            />
          </div>
        )}

        {/* Error Display */}
        {errorMsg && (
          <div className="flex items-start gap-2 text-xs text-[#991B1B] dark:text-rose-300 bg-[#FEF2F2] dark:bg-rose-950/50 border border-[#FECACA] dark:border-rose-800 rounded-lg px-3.5 py-2.5">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Active line & shadowing pause countdown */}
        {currentBlock ? (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-4 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-2">
                <span>
                  {languageMode === 'en' ? 'Turn' : 'Lượt'}{' '}
                  <strong className="font-mono tabular-nums text-slate-900 dark:text-white">
                    {currentBlock.index}/{lesson.audioScript.length}
                  </strong>
                  {currentBlock.speakerLabel ? ` · ${currentBlock.speakerLabel}` : ''}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-mono tabular-nums text-xs">
                  {languageMode === 'en'
                    ? `Listen ${Math.min(listenCount, 3)}/3`
                    : `Lần nghe ${Math.min(listenCount, 3)}/3`}
                </span>
              </div>
              {isLoadingLine ? (
                <span className="inline-flex items-center gap-1.5 font-medium text-[#10A37F] dark:text-emerald-400">
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  {languageMode === 'en' ? 'Getting ready…' : 'Đang chuẩn bị giọng đọc…'}
                </span>
              ) : pauseRemaining > 0 ? (
                <span className="font-medium text-[#10A37F] dark:text-emerald-400 font-mono tabular-nums">
                  {languageMode === 'en'
                    ? `Your turn — say it aloud (${pauseRemaining.toFixed(1)}s)`
                    : `Đến lượt bạn nói theo nhé (${pauseRemaining.toFixed(1)}s)`}
                </span>
              ) : (
                <span className="font-medium text-[#047857] dark:text-emerald-400">
                  {languageMode === 'en' ? 'Listening naturally…' : 'Đang phát tự nhiên…'}
                </span>
              )}
            </div>
            {isTextUnlocked ? (
              <div className="flex items-start justify-between gap-3">
                <p className="text-base sm:text-lg font-semibold text-slate-900 dark:text-white leading-relaxed">
                  {currentBlock.text}
                </p>
                {listenCount < 3 && !showTranscript && (
                  <button
                    type="button"
                    onClick={() => setManualRevealText(false)}
                    className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-slate-500 dark:text-slate-300 hover:text-slate-800 dark:hover:text-white bg-slate-100 dark:bg-slate-800 rounded-md shrink-0"
                  >
                    <EyeOff className="w-3 h-3" />
                    <span>{languageMode === 'en' ? 'Hide' : 'Ẩn chữ'}</span>
                  </button>
                )}
              </div>
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-50 dark:bg-slate-800/70 border border-dashed border-slate-200 dark:border-slate-700 rounded-lg px-3.5 py-3">
                <div className="space-y-0.5">
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                    {languageMode === 'en'
                      ? `Ear-first listening (${listenCount}/3) — catch the flow before reading`
                      : `Đang luyện nghe không nhìn chữ (Lần ${listenCount}/3)`}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {languageMode === 'en'
                      ? 'Transcript unlocks automatically on listen #3 (or tap Peek anytime).'
                      : 'Chữ sẽ tự động hiện từ lần nghe thứ 3 để bạn đối chiếu nhé.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setManualRevealText(true)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-md shrink-0"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>{languageMode === 'en' ? 'Peek text' : 'Hiện chữ sớm'}</span>
                </button>
              </div>
            )}
            {pauseTotal > 0 && (
              <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#10A37F] transition-all duration-100"
                  style={{ width: `${Math.max(0, (pauseRemaining / pauseTotal) * 100)}%` }}
                />
              </div>
            )}
          </div>
        ) : (
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {languageMode === 'en'
              ? 'Tip: Listen through once in Natural Flow without reading to train real comprehension, then switch to Shadowing to practice speaking.'
              : 'Mẹo luyện nghe–nói thật: Nghe liền mạch 1–2 lượt không nhìn chữ để luyện tai trước, sau đó chuyển sang Nghe & Nhại (hoặc mở lời bài nghe) để nói theo đúng nhịp.'}
          </p>
        )}
      </div>

      {/* Collapsible Interactive Transcript */}
      <div className="border-t border-slate-200 dark:border-slate-800 pt-4">
        <button
          type="button"
          onClick={() => setShowTranscript((v) => !v)}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white transition-colors"
        >
          {showTranscript ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          <span>
            {languageMode === 'en'
              ? `Show Lesson Script (${lesson.audioScript.length} turns — tap any line to replay)`
              : `Xem lời bài nghe (${lesson.audioScript.length} lượt — bấm vào từng câu để nghe lại)`}
          </span>
        </button>

        {showTranscript && (
          <div className="mt-4 overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-lg">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
                  <th className="py-2.5 px-3 font-medium w-10">#</th>
                  {hasTwoSpeakers && (
                    <th className="py-2.5 px-3 font-medium w-28">
                      {languageMode === 'en' ? 'Speaker' : 'Vai nói'}
                    </th>
                  )}
                  <th className="py-2.5 px-3 font-medium">
                    {languageMode === 'en' ? 'Spoken Line' : 'Nội dung'}
                  </th>
                  <th className="py-2.5 px-3 font-medium w-20 text-right">
                    {languageMode === 'en' ? 'Listen' : 'Nghe'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {lesson.audioScript.map((block, idx) => {
                  const isActive = activeBlockIdx === idx;
                  return (
                    <tr
                      key={block.index}
                      className={
                        isActive
                          ? 'bg-[#ECFDF5] dark:bg-emerald-950/40'
                          : 'hover:bg-slate-50/70 dark:hover:bg-slate-800/50'
                      }
                    >
                      <td className="py-2.5 px-3 font-mono tabular-nums text-xs text-slate-500 dark:text-slate-400">
                        {block.index}
                      </td>
                      {hasTwoSpeakers && (
                        <td className="py-2.5 px-3 text-xs font-medium text-slate-600 dark:text-slate-300 whitespace-nowrap">
                          {block.speakerLabel || `Speaker ${block.speaker}`}
                        </td>
                      )}
                      <td className="py-2.5 px-3 text-slate-900 dark:text-slate-100 font-medium leading-relaxed">
                        {block.text}
                      </td>
                      <td className="py-2.5 px-3 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => playSingleBlock(block, idx)}
                          aria-label={`Play line ${block.index}`}
                          className="p-1.5 text-slate-600 dark:text-slate-300 hover:text-[#10A37F] dark:hover:text-emerald-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md transition-colors"
                        >
                          {isActive && isLoadingLine ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin text-[#10A37F]" />
                          ) : (
                            <Volume2 className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
};
