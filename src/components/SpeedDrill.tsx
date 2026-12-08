import React, { useEffect, useRef, useState } from 'react';
import {
  Play,
  Square,
  Volume2,
  Eye,
  EyeOff,
  CheckCircle2,
  Circle,
  RotateCcw,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { LanguageMode, PronunciationTip, SpeedDrillItem } from '../types/curriculum';
import { prefetchSpeech, speakText, stopSpeaking } from '../utils/speech';

interface SpeedDrillProps {
  items: SpeedDrillItem[];
  pronunciationChecklist: PronunciationTip[];
  languageMode: LanguageMode;
  lessonId: string;
}

export const SpeedDrill: React.FC<SpeedDrillProps> = ({
  items,
  pronunciationChecklist,
  languageMode,
  lessonId,
}) => {
  const [isRunning, setIsRunning] = useState(false);
  const [isLoadingAudio, setIsLoadingAudio] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [phase, setPhase] = useState<'idle' | 'asking' | 'answering' | 'done'>('idle');
  const [timeLeft, setTimeLeft] = useState<number>(0);
  const [showHints, setShowHints] = useState(true);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [checkedClinic, setCheckedClinic] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(`escapeless-clinic-${lessonId}`);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const cancelRef = useRef(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      stopDrill();
    };
  }, [lessonId]);

  const toggleClinicItem = (target: string) => {
    setCheckedClinic((prev) => {
      const next = { ...prev, [target]: !prev[target] };
      try {
        localStorage.setItem(`escapeless-clinic-${lessonId}`, JSON.stringify(next));
      } catch {
        // ignore storage quota errors
      }
      return next;
    });
  };

  const stopDrill = () => {
    cancelRef.current = true;
    stopSpeaking();
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setIsRunning(false);
    setIsLoadingAudio(false);
    setPhase('idle');
    setTimeLeft(0);
  };

  const runQuestion = (idx: number) => {
    if (cancelRef.current || idx >= items.length) {
      setIsRunning(false);
      setIsLoadingAudio(false);
      setPhase('done');
      setTimeLeft(0);
      return;
    }

    const item = items[idx];
    const nextItem = items[idx + 1];
    setCurrentIdx(idx);
    setPhase('asking');
    setTimeLeft(item.responseSeconds);
    setErrorMsg(null);

    if (nextItem) {
      prefetchSpeech(nextItem.questionEn, { speaker: 'A', pace: 'natural' });
    }

    speakText(item.questionEn, {
      rate: 0.92,
      speaker: 'A',
      onLoading: () => {
        if (!cancelRef.current) setIsLoadingAudio(true);
      },
      onStart: () => {
        if (!cancelRef.current) setIsLoadingAudio(false);
      },
      onEnd: () => {
        if (cancelRef.current) return;
        setIsLoadingAudio(false);
        setPhase('answering');
        let remaining = item.responseSeconds;
        setTimeLeft(remaining);

        timerRef.current = window.setInterval(() => {
          if (cancelRef.current) {
            if (timerRef.current) window.clearInterval(timerRef.current);
            return;
          }
          remaining = Math.max(0, +(remaining - 0.1).toFixed(1));
          setTimeLeft(remaining);
          if (remaining <= 0) {
            if (timerRef.current) {
              window.clearInterval(timerRef.current);
              timerRef.current = null;
            }
            runQuestion(idx + 1);
          }
        }, 100);
      },
      onError: (msg) => {
        setIsRunning(false);
        setIsLoadingAudio(false);
        setPhase('idle');
        setErrorMsg(msg);
      },
    });
  };

  const startDrill = (startIndex = 0) => {
    stopDrill();
    cancelRef.current = false;
    setIsRunning(true);
    runQuestion(startIndex);
  };

  const activeItem = items[currentIdx];
  const checkedCount = pronunciationChecklist.filter((p) => checkedClinic[p.target]).length;

  return (
    <div className="space-y-8">
      {/* 6-Second Speed Q&A Drill */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs text-slate-500">
              {languageMode === 'en'
                ? 'Quick-Response Practice · 6 seconds per question'
                : 'Luyện phản xạ hỏi – đáp · 6 giây trả lời mỗi câu'}
            </div>
            <h3 className="text-xl font-semibold text-slate-900">
              {languageMode === 'en' ? 'Speed Q&A Practice' : 'Luyện phản xạ hỏi – đáp nhanh'}
            </h3>
            <p className="text-sm text-slate-600">
              {languageMode === 'en'
                ? 'Listen to each question and speak your full answer aloud before the 6 seconds run out.'
                : 'Nghe từng câu hỏi rồi nói to câu trả lời đầy đủ trước khi hết 6 giây nhé.'}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShowHints((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              {showHints ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              <span>
                {showHints
                  ? languageMode === 'en'
                    ? 'Hide Hints'
                    : 'Ẩn gợi ý để tự nói'
                  : languageMode === 'en'
                    ? 'Show Hints'
                    : 'Hiện gợi ý'}
              </span>
            </button>

            {!isRunning ? (
              <button
                type="button"
                onClick={() => startDrill(0)}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#10A37F] hover:bg-[#0D8A6B] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>{languageMode === 'en' ? 'Start Practice' : 'Bắt đầu luyện'}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={stopDrill}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <Square className="w-4 h-4 fill-current" />
                <span>{languageMode === 'en' ? 'Stop' : 'Dừng'}</span>
              </button>
            )}
          </div>
        </div>

        {errorMsg && (
          <div className="flex items-start gap-2 text-xs text-[#991B1B] bg-[#FEF2F2] border border-[#FECACA] rounded-lg px-3.5 py-2.5">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Active live stage */}
        {(isRunning || phase === 'done') && (
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-5 space-y-3">
            {phase === 'done' ? (
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-base font-semibold text-[#047857]">
                    {languageMode === 'en'
                      ? 'Awesome — you finished all 6 questions!'
                      : 'Tuyệt vời, bạn đã vượt qua trọn 6 câu hỏi!'}
                  </p>
                  <p className="text-sm text-slate-600">
                    {languageMode === 'en'
                      ? 'Try one more round with hints hidden to see how naturally your answers come out.'
                      : 'Giờ bạn thử ẩn gợi ý và luyện thêm một lượt nữa để xem mình bật ra tự nhiên tới đâu nhé.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setShowHints(false);
                    startDrill(0);
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#10A37F] hover:bg-[#0D8A6B] rounded-lg whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{languageMode === 'en' ? 'Try Without Hints' : 'Luyện lại không cần gợi ý'}</span>
                </button>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="font-mono tabular-nums">
                    {languageMode === 'en' ? 'Question' : 'Câu hỏi'} {currentIdx + 1}/{items.length}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono tabular-nums font-semibold text-[#0D8A6B]">
                    {isLoadingAudio && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                    {isLoadingAudio
                      ? languageMode === 'en'
                        ? 'Getting ready…'
                        : 'Đang mở câu hỏi…'
                      : phase === 'asking'
                        ? languageMode === 'en'
                          ? 'Listen carefully…'
                          : 'Nghe câu hỏi nhé…'
                        : languageMode === 'en'
                          ? `Your turn to answer (${timeLeft.toFixed(1)}s)`
                          : `Đến lượt bạn nói (${timeLeft.toFixed(1)}s)`}
                  </span>
                </div>
                <p className="text-2xl font-editorial font-semibold text-slate-900">
                  {activeItem.questionEn}
                </p>
                {showHints && (
                  <div className="space-y-1 text-sm">
                    {languageMode !== 'en' && (
                      <p className="text-slate-600">{activeItem.questionVi}</p>
                    )}
                    <p className="text-slate-800">
                      <span className="text-slate-500">
                        {languageMode === 'en' ? 'Sample: ' : 'Gợi ý: '}
                      </span>
                      <strong>{activeItem.modelAnswerEn}</strong>
                    </p>
                  </div>
                )}
                <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-100 ${
                      phase === 'answering' ? 'bg-[#10A37F]' : 'bg-slate-400'
                    }`}
                    style={{
                      width:
                        phase === 'answering'
                          ? `${Math.max(0, (timeLeft / activeItem.responseSeconds) * 100)}%`
                          : '100%',
                    }}
                  />
                </div>
              </>
            )}
          </div>
        )}

        {/* Question deck list */}
        <div className="divide-y divide-slate-100 border border-slate-200 rounded-lg overflow-hidden">
          {items.map((item, idx) => {
            const isCurrent = isRunning && currentIdx === idx;
            const isRevealed = showHints || revealedIds[item.id];
            return (
              <div
                key={item.id}
                className={`p-4 flex flex-wrap items-center justify-between gap-4 transition-colors ${
                  isCurrent ? 'bg-[#ECFDF5]' : 'bg-white'
                }`}
              >
                <div className="space-y-1 min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-mono tabular-nums">0{idx + 1}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{item.responseSeconds}s</span>
                  </div>
                  <p className="text-base font-semibold text-slate-900">{item.questionEn}</p>
                  {isRevealed ? (
                    <div className="space-y-0.5 text-sm">
                      <p className="text-slate-700">
                        → <span className="font-medium">{item.modelAnswerEn}</span>
                      </p>
                      {languageMode !== 'en' && (
                        <p className="text-xs text-slate-500">{item.hintVi}</p>
                      )}
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        setRevealedIds((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                      }
                      className="text-xs font-medium text-[#0D8A6B] hover:underline"
                    >
                      {languageMode === 'en' ? 'See sample answer' : 'Xem gợi ý trả lời'}
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => speakText(item.questionEn, { rate: 0.9, speaker: 'A' })}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors whitespace-nowrap shrink-0"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>{languageMode === 'en' ? 'Hear' : 'Nghe'}</span>
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Interactive Pronunciation Clinic Checklist */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <div className="text-xs text-slate-500">
              {languageMode === 'en'
                ? 'Pronunciation Check · Say each word aloud and tick when it feels clear'
                : 'Tự kiểm tra phát âm · Đọc to từng từ rồi đánh dấu khi thấy rõ âm nhé'}
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mt-0.5">
              {languageMode === 'en'
                ? '3 Key Sounds to Check (name · live · years old)'
                : 'Kiểm tra lại 3 âm dễ quên (name · live · years old)'}
            </h3>
          </div>
          <span className="text-sm font-mono tabular-nums font-semibold text-slate-700">
            {checkedCount}/{pronunciationChecklist.length}{' '}
            {languageMode === 'en' ? 'clear' : 'đã rõ'}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {pronunciationChecklist.map((tip) => {
            const checked = !!checkedClinic[tip.target];
            return (
              <div
                key={tip.target}
                className={`border rounded-xl p-4 flex flex-col justify-between gap-4 transition-colors ${
                  checked
                    ? 'bg-[#ECFDF5]/60 border-[#A7F3D0]'
                    : 'bg-slate-50/70 border-slate-200'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-lg font-semibold text-slate-900">{tip.target}</p>
                      <p className="text-xs font-mono text-slate-500">{tip.ipa}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => speakText(tip.target, { rate: 0.78, speaker: 'A' })}
                      aria-label={`Pronounce ${tip.target}`}
                      className="p-2 bg-white border border-slate-200 hover:border-[#10A37F] text-slate-700 hover:text-[#0D8A6B] rounded-lg transition-colors shrink-0"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {languageMode === 'en' ? tip.howToFix.en : tip.howToFix.vi}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => toggleClinicItem(tip.target)}
                  className={`w-full inline-flex items-center justify-center gap-2 px-3 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                    checked
                      ? 'bg-[#10A37F] text-white'
                      : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {checked ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      <span>{languageMode === 'en' ? 'Sounds Clear' : 'Đọc rõ rồi'}</span>
                    </>
                  ) : (
                    <>
                      <Circle className="w-4 h-4" />
                      <span>{languageMode === 'en' ? 'Mark as Clear' : 'Đánh dấu đã rõ'}</span>
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
