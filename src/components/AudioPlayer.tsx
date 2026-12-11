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
  Lock,
  CheckCircle2,
  Headphones,
  Repeat,
  SkipForward,
  Plus,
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

  // Transcript drawer & 2-listen ear-first unlocking
  const REQUIRED_LISTENS = 2;
  const [showTranscript, setShowTranscript] = useState(false);
  const [completedListens, setCompletedListens] = useState(0);
  const [pauseScale, setPauseScale] = useState<number>(1.0); // 1.0 = Generous, 1.4 = Extra wide

  const cancelRef = useRef<boolean>(false);
  const timerRef = useRef<number | null>(null);
  const modeRef = useRef<PlaybackMode>(playbackMode);
  modeRef.current = playbackMode;
  const pauseScaleRef = useRef<number>(pauseScale);
  pauseScaleRef.current = pauseScale;
  const remainingRef = useRef<number>(0);
  const advanceStepRef = useRef<(() => void) | null>(null);
  const replayCurrentRef = useRef<(() => void) | null>(null);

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
    setCompletedListens(0);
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

  const clearActiveTimer = () => {
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const cancelSequence = () => {
    cancelRef.current = true;
    stopSpeaking();
    clearActiveTimer();
    advanceStepRef.current = null;
    replayCurrentRef.current = null;
    remainingRef.current = 0;
    setIsPlayingSequence(false);
    setIsLoadingLine(false);
    setActiveBlockIdx(null);
    setPauseRemaining(0);
    setPauseTotal(0);
  };

  const computeShadowPauseSec = (block: AudioBlock, playbackSpeed: number): number => {
    const wordCount = block.text.trim().split(/\s+/).filter(Boolean).length;
    // Learners need ~1.5x native speaking duration + 2.4s breath/reaction buffer
    const estimatedSpeakSec = wordCount / (2.05 * (playbackSpeed || 1));
    const naturalBase = Math.max(
      5.5,
      Math.min(20, Math.round((estimatedSpeakSec * 1.5 + 2.4) * 2) / 2)
    );
    const rawPause = Math.max(block.pauseAfterSec || 0, naturalBase);
    return Math.min(26, Math.round(rawPause * pauseScaleRef.current * 2) / 2);
  };

  const handleExtendPause = () => {
    if (remainingRef.current <= 0) return;
    remainingRef.current = +(remainingRef.current + 3).toFixed(1);
    setPauseRemaining(remainingRef.current);
    setPauseTotal((prev) => Math.max(prev + 3, remainingRef.current));
  };

  const handleSkipPause = () => {
    if (!advanceStepRef.current) return;
    clearActiveTimer();
    remainingRef.current = 0;
    setPauseRemaining(0);
    setPauseTotal(0);
    const next = advanceStepRef.current;
    advanceStepRef.current = null;
    next();
  };

  const handleReplayCurrentLine = () => {
    if (!replayCurrentRef.current) return;
    clearActiveTimer();
    stopSpeaking();
    remainingRef.current = 0;
    setPauseRemaining(0);
    setPauseTotal(0);
    replayCurrentRef.current();
  };

  const playBlockSequence = (startIndex = 0, modeOverride?: PlaybackMode) => {
    cancelSequence();
    setErrorMsg(null);
    cancelRef.current = false;
    setIsPlayingSequence(true);

    const activeMode = modeOverride ?? modeRef.current;
    const pace: 'slow' | 'natural' = speed <= 0.88 ? 'slow' : 'natural';
    const startedFromBeginning = startIndex === 0;

    const runStep = (idx: number) => {
      if (cancelRef.current || idx >= lesson.audioScript.length) {
        const finishedFullPass = !cancelRef.current && startedFromBeginning && idx >= lesson.audioScript.length;
        clearActiveTimer();
        advanceStepRef.current = null;
        replayCurrentRef.current = null;
        remainingRef.current = 0;
        setIsPlayingSequence(false);
        setIsLoadingLine(false);
        setActiveBlockIdx(null);
        setPauseRemaining(0);
        setPauseTotal(0);
        if (finishedFullPass) {
          setCompletedListens((c) => c + 1);
        }
        return;
      }

      const block = lesson.audioScript[idx];
      const nextBlock = lesson.audioScript[idx + 1];
      setActiveBlockIdx(idx);
      setPauseRemaining(0);
      setPauseTotal(0);
      remainingRef.current = 0;
      advanceStepRef.current = null;
      replayCurrentRef.current = () => {
        if (!cancelRef.current) runStep(idx);
      };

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

          // Natural Flow mode: tight conversational beat (~0.35s) between turns
          if (activeMode === 'flow') {
            if (isLast) {
              runStep(idx + 1);
              return;
            }
            timerRef.current = window.setTimeout(() => {
              timerRef.current = null;
              if (!cancelRef.current) runStep(idx + 1);
            }, 350);
            return;
          }

          // Shadowing mode: generous sentence-length pause (including on the last line so learner can repeat it too!)
          const pauseSec = computeShadowPauseSec(block, speed);
          setPauseTotal(pauseSec);
          remainingRef.current = pauseSec;
          setPauseRemaining(pauseSec);
          advanceStepRef.current = () => {
            if (!cancelRef.current) runStep(idx + 1);
          };

          timerRef.current = window.setInterval(() => {
            if (cancelRef.current) {
              clearActiveTimer();
              return;
            }
            remainingRef.current = Math.max(0, +(remainingRef.current - 0.1).toFixed(1));
            setPauseRemaining(remainingRef.current);
            if (remainingRef.current <= 0) {
              clearActiveTimer();
              advanceStepRef.current = null;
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
  const isTranscriptUnlocked = completedListens >= REQUIRED_LISTENS;
  const listensRemaining = Math.max(0, REQUIRED_LISTENS - completedListens);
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
      className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-5 shadow-[0_1px_3px_rgba(15,23,42,0.03)]"
    >
      {/* Header row: Title + Voice & Speed Controls */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span className="font-semibold text-[#00897B] dark:text-emerald-400">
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
          <h3 className="text-lg font-bold text-[#18181B] dark:text-white">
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
                ? 'Listen all the way through without reading first (at least 2 full listens unlock the script), then switch to Shadowing mode to speak aloud.'
                : 'Nghe liền mạch trọn bài ít nhất 2 lượt không nhìn chữ để luyện tai thật, sau đó lời thoại sẽ tự mở khóa để bạn đối chiếu và nhại theo.'
              : languageMode === 'en'
                ? 'Press play and repeat aloud during each generous pause. You can add +3s, replay a line, or skip ahead anytime.'
                : 'Bấm nghe rồi nói to theo từng khoảng nghỉ rộng rãi. Bạn có thể bấm +3s, nghe lại câu vừa rồi hoặc qua câu tiếp bất cứ lúc nào.'}
          </p>
        </div>

        {/* Voice selector + Speed segmented control */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <select
            aria-label="Select natural voice"
            value={voice}
            onChange={(e) => handleVoiceChange(e.target.value as NaturalVoiceId)}
            className="px-3 py-1.5 text-xs font-medium bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-800 dark:text-slate-100 hover:border-slate-300 dark:hover:border-slate-600"
          >
            {NATURAL_VOICES.map((v) => (
              <option key={v.id} value={v.id}>
                {languageMode === 'en' ? v.labelEn : v.labelVi}
              </option>
            ))}
          </select>

          <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl shrink-0">
            {speedOptions.map((opt) => (
              <button
                key={opt.val}
                type="button"
                onClick={() => setSpeed(opt.val)}
                className={`px-2.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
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

      {/* Mode Switch + Shadow Pause Width + 2-Listen Progress */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
            <button
              type="button"
              onClick={() => {
                setPlaybackMode('flow');
                if (isPlayingSequence) playBlockSequence(0, 'flow');
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                playbackMode === 'flow'
                  ? 'bg-white dark:bg-slate-950 text-[#00897B] dark:text-emerald-400 shadow-xs'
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
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                playbackMode === 'shadow'
                  ? 'bg-white dark:bg-slate-950 text-[#00897B] dark:text-emerald-400 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Repeat className="w-3.5 h-3.5" />
              <span>{languageMode === 'en' ? 'Shadow (+Pauses)' : 'Nghe & Nhại (có nghỉ)'}</span>
            </button>
          </div>

          {playbackMode === 'shadow' && (
            <div
              role="group"
              aria-label={languageMode === 'en' ? 'Shadowing pause length' : 'Thời gian nghỉ để nhại'}
              className="inline-flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl"
            >
              {[
                { scale: 1.0, label: languageMode === 'en' ? 'Normal pause' : 'Nghỉ rộng rãi' },
                { scale: 1.4, label: languageMode === 'en' ? 'Extra +40%' : 'Nghỉ cực rộng (+40%)' },
              ].map((opt) => (
                <button
                  key={opt.scale}
                  type="button"
                  onClick={() => setPauseScale(opt.scale)}
                  className={`px-2.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                    Math.abs(pauseScale - opt.scale) < 0.05
                      ? 'bg-white dark:bg-slate-950 text-[#00897B] dark:text-emerald-400 shadow-xs font-semibold'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Clean 2-Listen Unlock Progress Readout */}
        <div className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 font-mono tabular-nums">
          {isTranscriptUnlocked ? (
            <>
              <CheckCircle2 className="w-3.5 h-3.5 text-[#00897B] dark:text-emerald-400" />
              <span className="text-[#00897B] dark:text-emerald-400 font-sans font-semibold">
                {languageMode === 'en'
                  ? `Transcript unlocked (${completedListens}/${REQUIRED_LISTENS} listens)`
                  : `Đã mở lời thoại (${Math.min(completedListens, REQUIRED_LISTENS)}/${REQUIRED_LISTENS} lượt)`}
              </span>
            </>
          ) : (
            <>
              <Lock className="w-3.5 h-3.5 text-slate-400" />
              <span className="font-sans">
                {languageMode === 'en'
                  ? `Full listens: ${completedListens}/${REQUIRED_LISTENS} to unlock text`
                  : `Nghe trọn bài: ${completedListens}/${REQUIRED_LISTENS} lượt để mở lời thoại`}
              </span>
            </>
          )}
        </div>
      </div>

      {/* Main Control Panel */}
      <div className="bg-[#FAFAFB] dark:bg-slate-950/60 border border-slate-200/90 dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            {!isPlayingSequence ? (
              <button
                type="button"
                onClick={() => playBlockSequence(0)}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#00897B] hover:bg-[#00796B] rounded-xl transition-colors whitespace-nowrap shrink-0 shadow-xs"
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
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-slate-900 dark:bg-slate-700 hover:bg-slate-800 rounded-xl transition-colors whitespace-nowrap shrink-0"
              >
                <Square className="w-4 h-4 fill-current" />
                <span>{languageMode === 'en' ? 'Stop' : 'Dừng lại'}</span>
              </button>
            )}

            {isPlayingSequence && (
              <button
                type="button"
                onClick={() => playBlockSequence(0)}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-xl transition-colors whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{languageMode === 'en' ? 'Start Over' : 'Nghe lại từ đầu'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleGenerateFullAudio}
              disabled={loadingDialogue}
              className="inline-flex items-center gap-2 px-3.5 py-2.5 text-xs font-semibold text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 disabled:opacity-60 rounded-xl transition-colors whitespace-nowrap shrink-0"
            >
              {loadingDialogue ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin text-[#00897B]" />
              ) : (
                <Volume2 className="w-3.5 h-3.5 text-[#00897B]" />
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
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-4 space-y-2.5">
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
                className="inline-flex items-center gap-1 text-[#00897B] dark:text-emerald-400 hover:underline font-medium"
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
              onEnded={() => setCompletedListens((c) => c + 1)}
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

        {/* Active line & generous shadowing pause countdown */}
        {currentBlock ? (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-2">
                <span>
                  {languageMode === 'en' ? 'Turn' : 'Lượt'}{' '}
                  <strong className="font-mono tabular-nums text-slate-900 dark:text-white">
                    {currentBlock.index}/{lesson.audioScript.length}
                  </strong>
                  {currentBlock.speakerLabel ? ` · ${currentBlock.speakerLabel}` : ''}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums text-slate-600 dark:text-slate-300">
                  {languageMode === 'en'
                    ? `Completed ${Math.min(completedListens, REQUIRED_LISTENS)}/${REQUIRED_LISTENS}`
                    : `Đã nghe ${Math.min(completedListens, REQUIRED_LISTENS)}/${REQUIRED_LISTENS} lượt`}
                </span>
              </div>
              {isLoadingLine ? (
                <span className="inline-flex items-center gap-1.5 font-medium text-[#00897B] dark:text-emerald-400">
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  {languageMode === 'en' ? 'Getting ready…' : 'Đang chuẩn bị giọng đọc…'}
                </span>
              ) : pauseRemaining > 0 ? (
                <span className="font-semibold text-[#00897B] dark:text-emerald-400 font-mono tabular-nums">
                  {languageMode === 'en'
                    ? `Your turn — repeat aloud (${pauseRemaining.toFixed(1)}s)`
                    : `Đến lượt bạn nói theo nhé (${pauseRemaining.toFixed(1)}s)`}
                </span>
              ) : (
                <span className="font-medium text-[#00796B] dark:text-emerald-400">
                  {languageMode === 'en' ? 'Listening naturally…' : 'Đang phát tự nhiên…'}
                </span>
              )}
            </div>

            {isTranscriptUnlocked ? (
              <p className="text-base sm:text-lg font-semibold text-slate-900 dark:text-white leading-relaxed">
                {currentBlock.text}
              </p>
            ) : (
              <div className="bg-[#FAFAFB] dark:bg-slate-800/70 border border-dashed border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 space-y-1">
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                  {languageMode === 'en'
                    ? 'Transcript hidden so your ears lock onto native speed and intonation first.'
                    : 'Đang ẩn lời thoại để tai bạn bắt nhịp tốc độ và ngữ điệu bản xứ tự nhiên trước.'}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {languageMode === 'en'
                    ? `Finish ${listensRemaining} more full ${listensRemaining === 1 ? 'listen' : 'listens'} (${completedListens}/${REQUIRED_LISTENS}) to unlock the text both here and below.`
                    : `Nghe trọn bài thêm ${listensRemaining} lượt nữa (${completedListens}/${REQUIRED_LISTENS}) để tự động mở khóa lời thoại ở đây và danh sách từng câu bên dưới.`}
                </p>
              </div>
            )}

            {pauseTotal > 0 && (
              <div className="space-y-2.5">
                <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#00897B] transition-all duration-100"
                    style={{ width: `${Math.max(0, (pauseRemaining / pauseTotal) * 100)}%` }}
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">
                    {languageMode === 'en'
                      ? 'Take your time — add +3s or replay this sentence if needed.'
                      : 'Cứ nói thoải mái theo nhịp — bấm +3 giây hoặc nghe lại câu này nếu cần nhé.'}
                  </span>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={handleReplayCurrentLine}
                      className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors whitespace-nowrap"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>{languageMode === 'en' ? 'Replay line' : 'Nghe lại câu này'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleExtendPause}
                      className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-[#00796B] dark:text-emerald-300 bg-[#F0FDFA] dark:bg-emerald-950/60 border border-[#99F6E4] dark:border-emerald-800 hover:bg-[#CCFBF1] rounded-lg transition-colors whitespace-nowrap"
                    >
                      <Plus className="w-3 h-3" />
                      <span>{languageMode === 'en' ? '+3s more' : '+3 giây'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleSkipPause}
                      className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-white bg-[#00897B] hover:bg-[#00796B] rounded-lg transition-colors whitespace-nowrap"
                    >
                      <span>{languageMode === 'en' ? 'Next line' : 'Qua câu tiếp'}</span>
                      <SkipForward className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            {isTranscriptUnlocked
              ? languageMode === 'en'
                ? 'You completed 2+ full listens — the transcript is now unlocked below so you can verify every word and shadow along.'
                : 'Bạn đã nghe đủ 2 lượt — lời thoại bên dưới đã được mở khóa để bạn đối chiếu từng chữ và nhại lại thật chuẩn nhé.'
              : languageMode === 'en'
                ? `Ear-first training: listen through ${REQUIRED_LISTENS} full times without text (${completedListens}/${REQUIRED_LISTENS} done). Once finished, every line unlocks automatically.`
                : `Luyện tai trước khi nhìn chữ: nghe trọn bài ${REQUIRED_LISTENS} lượt (${completedListens}/${REQUIRED_LISTENS}) để tai bắt nhịp tự nhiên — nghe đủ 2 lượt lời thoại sẽ tự hiện ra cả ở trên và ở dưới.`}
          </div>
        )}
      </div>

      {/* Collapsible Interactive Transcript (Strictly Synced with 2-Listen Unlock) */}
      <div className="border-t border-slate-200 dark:border-slate-800 pt-4">
        <button
          type="button"
          onClick={() => setShowTranscript((v) => !v)}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-200 hover:text-[#00897B] dark:hover:text-emerald-400 transition-colors"
        >
          {showTranscript ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          <span>
            {isTranscriptUnlocked
              ? languageMode === 'en'
                ? `Show Lesson Script (${lesson.audioScript.length} turns — tap any line to replay)`
                : `Xem lời bài nghe (${lesson.audioScript.length} lượt — bấm vào từng câu để nghe lại)`
              : languageMode === 'en'
                ? `Line-by-Line Audio Replay (${lesson.audioScript.length} turns · text unlocks after 2 listens: ${completedListens}/${REQUIRED_LISTENS})`
                : `Nghe lại từng câu (${lesson.audioScript.length} lượt · mở chữ sau 2 lượt nghe: ${completedListens}/${REQUIRED_LISTENS})`}
          </span>
        </button>

        {showTranscript && (
          <div className="mt-4 space-y-3">
            {!isTranscriptUnlocked && (
              <div className="flex items-start gap-2.5 bg-[#FAFAFB] dark:bg-slate-800/70 border border-dashed border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-xs text-slate-600 dark:text-slate-300">
                <Lock className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <span>
                  {languageMode === 'en'
                    ? `Transcript text is locked until you complete ${REQUIRED_LISTENS} full listens (${completedListens}/${REQUIRED_LISTENS}). You can still tap the speaker icon on any turn below to replay its audio.`
                    : `Đang ẩn lời thoại để tai bạn bắt nhịp tốc độ và ngữ điệu bản xứ tự nhiên trước. Hoàn thành đủ ${REQUIRED_LISTENS} lượt nghe trọn bài (${completedListens}/${REQUIRED_LISTENS}) thì nội dung chữ bên dưới sẽ tự động hiện ra (bạn vẫn có thể bấm loa từng câu để nghe lại).`}
                </span>
              </div>
            )}

            <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-xl">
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
                            ? 'bg-[#F0FDFA] dark:bg-emerald-950/40'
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
                        <td className="py-2.5 px-3 leading-relaxed">
                          {isTranscriptUnlocked ? (
                            <span className="text-slate-900 dark:text-slate-100 font-medium">
                              {block.text}
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 text-xs text-slate-400 dark:text-slate-500 italic">
                              <Lock className="w-3 h-3 shrink-0" />
                              <span>
                                {languageMode === 'en'
                                  ? `Hidden until 2 full listens (${completedListens}/${REQUIRED_LISTENS})`
                                  : `Đang ẩn chữ · nghe đủ 2 lượt (${completedListens}/${REQUIRED_LISTENS}) sẽ tự mở`}
                              </span>
                            </span>
                          )}
                        </td>
                        <td className="py-2.5 px-3 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => playSingleBlock(block, idx)}
                            aria-label={`Play line ${block.index}`}
                            className="p-1.5 text-slate-600 dark:text-slate-300 hover:text-[#00897B] dark:hover:text-emerald-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                          >
                            {isActive && isLoadingLine ? (
                              <Loader2 className="w-3.5 h-3.5 animate-spin text-[#00897B]" />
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
          </div>
        )}
      </div>
    </section>
  );
};
