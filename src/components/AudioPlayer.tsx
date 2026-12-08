import React, { useEffect, useRef, useState } from 'react';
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

export const AudioPlayer: React.FC<AudioPlayerProps> = ({ lesson, languageMode }) => {
  const [speed, setSpeed] = useState<number>(lesson.audioSpeed <= 0.88 ? 0.85 : 1.0);
  const [voice, setVoice] = useState<NaturalVoiceId>(() => getSelectedVoice());

  // Guided live AI voice sequence state
  const [isPlayingSequence, setIsPlayingSequence] = useState(false);
  const [isLoadingLine, setIsLoadingLine] = useState(false);
  const [activeBlockIdx, setActiveBlockIdx] = useState<number | null>(null);
  const [pauseRemaining, setPauseRemaining] = useState<number>(0);
  const [pauseTotal, setPauseTotal] = useState<number>(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Full natural dialogue audio (for 2-speaker lessons like Day 7)
  const hasTwoSpeakers = lesson.audioScript.some((b) => b.speaker === 'B');
  const [dialogueUrl, setDialogueUrl] = useState<string | null>(null);
  const [loadingDialogue, setLoadingDialogue] = useState(false);

  // Transcript drawer & 3-listen blind-listening mode
  const [showTranscript, setShowTranscript] = useState(false);
  const [listenCount, setListenCount] = useState(0);
  const [manualRevealText, setManualRevealText] = useState(false);

  const cancelRef = useRef<boolean>(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    cancelSequence();
    setSpeed(lesson.audioSpeed <= 0.88 ? 0.85 : 1.0);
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

  const playBlockSequence = (startIndex = 0) => {
    cancelSequence();
    setErrorMsg(null);
    cancelRef.current = false;
    setIsPlayingSequence(true);
    setListenCount((c) => c + 1);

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

      // Prefetch the next line right away so transitions are gapless
      if (nextBlock) {
        prefetchSpeech(nextBlock.text, {
          speaker: nextBlock.speaker,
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
          if (block.pauseAfterSec > 0 && idx < lesson.audioScript.length - 1) {
            setPauseTotal(block.pauseAfterSec);
            let remaining = block.pauseAfterSec;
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
          } else {
            runStep(idx + 1);
          }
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

  const handleGenerateFullDialogue = async () => {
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
        err instanceof Error ? err.message : 'Unable to generate natural dialogue audio.'
      );
    } finally {
      setLoadingDialogue(false);
    }
  };

  const currentBlock = activeBlockIdx !== null ? lesson.audioScript[activeBlockIdx] : null;
  const partnerVoice = getPartnerVoice(voice);
  const isTextUnlocked = listenCount >= 3 || showTranscript || manualRevealText;

  return (
    <section
      aria-label="Live Natural AI Audio Studio"
      className="bg-white border border-slate-200 rounded-xl p-6 space-y-5"
    >
      {/* Header row: Title + Voice & Speed Controls */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span className="font-semibold text-[#10A37F]">
              {languageMode === 'en' ? 'Today’s Listening' : 'Bài nghe hôm nay'}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {hasTwoSpeakers
                ? `${voice} & ${partnerVoice}`
                : languageMode === 'en'
                  ? `US Voice (${voice})`
                  : `Giọng Mỹ (${voice})`}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">
              {lesson.audioScript.length} {languageMode === 'en' ? 'sentences' : 'câu'}
            </span>
          </div>
          <h3 className="text-lg font-semibold text-slate-900">
            {languageMode === 'en' ? 'Listen & Repeat Out Loud' : 'Nghe mẫu & nói theo'}
          </h3>
          <p className="text-sm text-slate-600">
            {languageMode === 'en'
              ? 'Press play and repeat aloud during each short pause. Pick a slower pace whenever you want to hear ending sounds clearly.'
              : 'Bấm nghe rồi nói to theo từng khoảng nghỉ nhé. Nếu mới bắt đầu, bạn cứ để tốc độ chậm 0.85x để nghe rõ âm cuối.'}
          </p>
        </div>

        {/* Voice selector + Speed segmented control */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <select
            aria-label="Select natural voice"
            value={voice}
            onChange={(e) => handleVoiceChange(e.target.value as NaturalVoiceId)}
            className="px-3 py-1.5 text-xs font-medium bg-slate-50 border border-slate-200 rounded-lg text-slate-800 hover:border-slate-300"
          >
            {NATURAL_VOICES.map((v) => (
              <option key={v.id} value={v.id}>
                {languageMode === 'en' ? v.labelEn : v.labelVi}
              </option>
            ))}
          </select>

          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg shrink-0">
            {[
              { val: 0.85, label: languageMode === 'en' ? '0.85x Slow' : '0.85x Chậm rõ' },
              { val: 1.0, label: languageMode === 'en' ? '1.0x Natural' : '1.0x Tự nhiên' },
            ].map((opt) => (
              <button
                key={opt.val}
                type="button"
                onClick={() => setSpeed(opt.val)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  Math.abs(speed - opt.val) < 0.06
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Guided Shadowing Control Panel */}
      <div className="bg-slate-50 border border-slate-200 rounded-lg p-5 space-y-4">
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
                  {languageMode === 'en'
                    ? 'Listen & Repeat'
                    : 'Bắt đầu nghe & nói theo'}
                </span>
              </button>
            ) : (
              <button
                type="button"
                onClick={cancelSequence}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <Square className="w-4 h-4 fill-current" />
                <span>{languageMode === 'en' ? 'Stop' : 'Dừng lại'}</span>
              </button>
            )}

            {isPlayingSequence && (
              <button
                type="button"
                onClick={() => playBlockSequence(0)}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{languageMode === 'en' ? 'Start Over' : 'Nghe lại từ đầu'}</span>
              </button>
            )}

            {hasTwoSpeakers && (
              <button
                type="button"
                onClick={handleGenerateFullDialogue}
                disabled={loadingDialogue}
                className="inline-flex items-center gap-2 px-3.5 py-2.5 text-xs font-semibold text-slate-800 bg-white border border-slate-200 hover:border-slate-300 disabled:opacity-60 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                {loadingDialogue ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-[#10A37F]" />
                ) : (
                  <Volume2 className="w-3.5 h-3.5 text-[#10A37F]" />
                )}
                <span>
                  {loadingDialogue
                    ? languageMode === 'en'
                      ? 'Opening conversation…'
                      : 'Đang mở đoạn hội thoại…'
                    : languageMode === 'en'
                      ? 'Listen to Full Conversation'
                      : 'Nghe trọn đoạn hội thoại 2 người'}
                </span>
              </button>
            )}
          </div>
        </div>

        {/* Seamless 2-Speaker Dialogue Audio Bar (when generated) */}
        {dialogueUrl && (
          <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-2.5">
            <div className="flex items-center justify-between gap-2 text-xs text-slate-600">
              <span className="font-medium text-slate-900">
                {languageMode === 'en'
                  ? `Full Conversation (${voice} & ${partnerVoice})`
                  : `Đoạn hội thoại mẫu (${voice} & ${partnerVoice})`}
              </span>
              <a
                href={dialogueUrl}
                download={`Escapeless-W${lesson.weekNumber}-D${lesson.dayNumber}-Audio.mp3`}
                className="inline-flex items-center gap-1 text-[#10A37F] hover:underline font-medium"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{languageMode === 'en' ? 'Save audio' : 'Lưu bài nghe'}</span>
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
          <div className="flex items-start gap-2 text-xs text-[#991B1B] bg-[#FEF2F2] border border-[#FECACA] rounded-lg px-3.5 py-2.5">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Active line & shadowing pause countdown */}
        {currentBlock ? (
          <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
              <div className="flex items-center gap-2">
                <span>
                  {languageMode === 'en' ? 'Line' : 'Câu'}{' '}
                  <strong className="font-mono tabular-nums text-slate-900">
                    {currentBlock.index}/{lesson.audioScript.length}
                  </strong>
                  {currentBlock.speakerLabel ? ` · ${currentBlock.speakerLabel}` : ''}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 font-mono tabular-nums text-xs">
                  {languageMode === 'en'
                    ? `Listen ${Math.min(listenCount, 3)}/3`
                    : `Lần nghe ${Math.min(listenCount, 3)}/3`}
                </span>
              </div>
              {isLoadingLine ? (
                <span className="inline-flex items-center gap-1.5 font-medium text-[#10A37F]">
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  {languageMode === 'en' ? 'Getting ready…' : 'Đang chuẩn bị giọng đọc…'}
                </span>
              ) : pauseRemaining > 0 ? (
                <span className="font-medium text-[#10A37F] font-mono tabular-nums">
                  {languageMode === 'en'
                    ? `Your turn — say it aloud (${pauseRemaining.toFixed(1)}s)`
                    : `Đến lượt bạn nói theo nhé (${pauseRemaining.toFixed(1)}s)`}
                </span>
              ) : (
                <span className="font-medium text-[#047857]">
                  {languageMode === 'en' ? 'Listen carefully…' : 'Nghe kỹ câu này nhé…'}
                </span>
              )}
            </div>
            {isTextUnlocked ? (
              <div className="flex items-start justify-between gap-3">
                <p className="text-lg font-semibold text-slate-900">{currentBlock.text}</p>
                {listenCount < 3 && !showTranscript && (
                  <button
                    type="button"
                    onClick={() => setManualRevealText(false)}
                    className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-slate-500 hover:text-slate-800 bg-slate-100 rounded-md shrink-0"
                  >
                    <EyeOff className="w-3 h-3" />
                    <span>{languageMode === 'en' ? 'Hide' : 'Ẩn chữ'}</span>
                  </button>
                )}
              </div>
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-50 border border-dashed border-slate-200 rounded-lg px-3.5 py-3">
                <div className="space-y-0.5">
                  <p className="text-sm font-semibold text-slate-800">
                    {languageMode === 'en'
                      ? `Blind listening (${listenCount}/3) — focus on the sound first`
                      : `Đang luyện nghe không nhìn chữ (Lần ${listenCount}/3)`}
                  </p>
                  <p className="text-xs text-slate-500">
                    {languageMode === 'en'
                      ? 'Text unlocks automatically on your 3rd listen.'
                      : 'Chữ sẽ tự động hiện từ lần nghe thứ 3 để bạn đối chiếu nhé.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setManualRevealText(true)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 bg-white border border-slate-200 rounded-md shrink-0"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>{languageMode === 'en' ? 'Peek text' : 'Hiện chữ sớm'}</span>
                </button>
              </div>
            )}
            {pauseTotal > 0 && (
              <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#10A37F] transition-all duration-100"
                  style={{ width: `${Math.max(0, (pauseRemaining / pauseTotal) * 100)}%` }}
                />
              </div>
            )}
          </div>
        ) : (
          <p className="text-xs text-slate-500">
            {languageMode === 'en'
              ? 'Tip: Text stays hidden for your first 2 listens so your ears train first, then unlocks automatically on listen #3.'
              : 'Mẹo nhỏ: 2 lần nghe đầu hệ thống sẽ ẩn chữ để bạn luyện tai tự nhiên; từ lần nghe thứ 3 chữ sẽ tự động hiện để bạn đối chiếu và nói theo nhé.'}
          </p>
        )}
      </div>

      {/* Collapsible Interactive Transcript */}
      <div className="border-t border-slate-200 pt-4">
        <button
          type="button"
          onClick={() => setShowTranscript((v) => !v)}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 hover:text-slate-900 transition-colors"
        >
          {showTranscript ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          <span>
            {languageMode === 'en'
              ? `Show Lesson Script (${lesson.audioScript.length} sentences — tap any line to replay)`
              : `Xem lời bài nghe (${lesson.audioScript.length} câu — bấm vào từng câu để nghe lại)`}
          </span>
        </button>

        {showTranscript && (
          <div className="mt-4 overflow-x-auto border border-slate-200 rounded-lg">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs text-slate-500">
                  <th className="py-2.5 px-3 font-medium w-10">#</th>
                  {hasTwoSpeakers && (
                    <th className="py-2.5 px-3 font-medium w-28">
                      {languageMode === 'en' ? 'Speaker' : 'Vai nói'}
                    </th>
                  )}
                  <th className="py-2.5 px-3 font-medium">
                    {languageMode === 'en' ? 'Sentence' : 'Nội dung'}
                  </th>
                  <th className="py-2.5 px-3 font-medium w-24 text-right">
                    {languageMode === 'en' ? 'Pause' : 'Nghỉ nhại'}
                  </th>
                  <th className="py-2.5 px-3 font-medium w-20 text-right">
                    {languageMode === 'en' ? 'Listen' : 'Nghe'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {lesson.audioScript.map((block, idx) => {
                  const isActive = activeBlockIdx === idx;
                  return (
                    <tr
                      key={block.index}
                      className={isActive ? 'bg-[#EFF6FF]' : 'hover:bg-slate-50/70'}
                    >
                      <td className="py-2.5 px-3 font-mono tabular-nums text-xs text-slate-500">
                        {block.index}
                      </td>
                      {hasTwoSpeakers && (
                        <td className="py-2.5 px-3 text-xs text-slate-600 whitespace-nowrap">
                          {block.speakerLabel || `Speaker ${block.speaker}`}
                        </td>
                      )}
                      <td className="py-2.5 px-3 text-slate-900 font-medium">{block.text}</td>
                      <td className="py-2.5 px-3 font-mono tabular-nums text-xs text-slate-500 text-right whitespace-nowrap">
                        {block.pauseAfterSec}s
                      </td>
                      <td className="py-2.5 px-3 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => playSingleBlock(block, idx)}
                          aria-label={`Play line ${block.index}`}
                          className="p-1.5 text-slate-600 hover:text-[#1D4ED8] hover:bg-slate-100 rounded-md transition-colors"
                        >
                          {isActive && isLoadingLine ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin text-[#1D4ED8]" />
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
