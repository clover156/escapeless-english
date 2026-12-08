import React, { useEffect, useState } from 'react';
import {
  X,
  Volume2,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  CheckCircle2,
  Loader2,
  Compass,
} from 'lucide-react';
import { LanguageMode } from '../types/curriculum';
import {
  PLACEMENT_QUESTIONS,
  PlacementResult,
  evaluatePlacement,
} from '../data/placementTest';
import { speakText, stopSpeaking } from '../utils/speech';

interface PlacementTestModalProps {
  isOpen: boolean;
  onClose: () => void;
  languageMode: LanguageMode;
  existingResult: PlacementResult | null;
  onApplyPlacement: (result: PlacementResult, startLessonNow: boolean) => void;
}

export const PlacementTestModal: React.FC<PlacementTestModalProps> = ({
  isOpen,
  onClose,
  languageMode,
  existingResult,
  onApplyPlacement,
}) => {
  const [stepIdx, setStepIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submittedResult, setSubmittedResult] = useState<PlacementResult | null>(null);
  const [loadingAudio, setLoadingAudio] = useState(false);
  const [playingAudio, setPlayingAudio] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      stopSpeaking();
      setLoadingAudio(false);
      setPlayingAudio(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const total = PLACEMENT_QUESTIONS.length;
  const currentQ = PLACEMENT_QUESTIONS[stepIdx];
  const selectedOpt = answers[currentQ.id];

  const handlePlayAudio = (text: string) => {
    setPlayingAudio(true);
    speakText(text, {
      rate: 0.9,
      speaker: 'A',
      onLoading: () => setLoadingAudio(true),
      onStart: () => setLoadingAudio(false),
      onEnd: () => {
        setLoadingAudio(false);
        setPlayingAudio(false);
      },
      onError: () => {
        setLoadingAudio(false);
        setPlayingAudio(false);
      },
    });
  };

  const handleSelectOption = (optionId: string) => {
    setAnswers((prev) => ({ ...prev, [currentQ.id]: optionId }));
  };

  const handleNext = () => {
    stopSpeaking();
    setLoadingAudio(false);
    setPlayingAudio(false);

    if (stepIdx < total - 1) {
      setStepIdx((i) => i + 1);
      return;
    }

    const score = PLACEMENT_QUESTIONS.reduce(
      (acc, q) => acc + (answers[q.id] === q.correctOptionId ? 1 : 0),
      0
    );
    setSubmittedResult(evaluatePlacement(score));
  };

  const handlePrev = () => {
    stopSpeaking();
    setLoadingAudio(false);
    setPlayingAudio(false);
    setStepIdx((i) => Math.max(0, i - 1));
  };

  const handleRetake = () => {
    stopSpeaking();
    setAnswers({});
    setStepIdx(0);
    setSubmittedResult(null);
  };

  const handleClose = () => {
    stopSpeaking();
    onClose();
  };

  const progressPct = submittedResult
    ? 100
    : Math.round(((stepIdx + (selectedOpt ? 1 : 0)) / total) * 100);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="placement-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/55 backdrop-blur-[2px] overflow-y-auto"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-2xl bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar inside modal */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between gap-4">
          <div className="space-y-0.5">
            <div className="text-xs text-slate-500">
              ESCAPELESS ·{' '}
              {languageMode === 'en'
                ? 'Free Placement Check · 3 min'
                : 'Kiểm tra đầu vào miễn phí · 3 phút'}
            </div>
            <h2 id="placement-modal-title" className="text-lg font-semibold text-slate-900">
              {submittedResult
                ? languageMode === 'en'
                  ? 'Your Recommended Starting Week'
                  : 'Tuần học phù hợp nhất với bạn'
                : languageMode === 'en'
                  ? 'Find Your Best Starting Week'
                  : 'Tìm tuần học phù hợp với trình độ của bạn'}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Đóng"
            className="p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Thin progress bar */}
        <div className="w-full h-1 bg-slate-100">
          <div
            className="h-full bg-[#10A37F] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Body */}
        {!submittedResult ? (
          <div className="p-6 space-y-6">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span className="font-medium text-[#0D8A6B]">
                {languageMode === 'en' ? currentQ.weekTag.en : currentQ.weekTag.vi}
              </span>
              <span className="font-mono tabular-nums font-semibold text-slate-700">
                {languageMode === 'en' ? `Question ${stepIdx + 1}/${total}` : `Câu ${stepIdx + 1} / ${total}`}
              </span>
            </div>

            <div className="space-y-4">
              <p className="text-base sm:text-lg font-semibold text-slate-900 leading-relaxed">
                {languageMode === 'en' ? currentQ.prompt.en : currentQ.prompt.vi}
              </p>

              {currentQ.audioText && (
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="text-xs text-slate-600">
                    {languageMode === 'en'
                      ? 'Tap Play to listen carefully (you can replay as many times as you like).'
                      : 'Bấm nghe rồi chọn đáp án nhé (bạn có thể nghe lại bao nhiêu lần tùy thích).'}
                  </div>
                  <button
                    type="button"
                    onClick={() => handlePlayAudio(currentQ.audioText!)}
                    className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                      playingAudio
                        ? 'bg-[#0D8A6B] text-white'
                        : 'bg-[#10A37F] hover:bg-[#0D8A6B] text-white'
                    }`}
                  >
                    {loadingAudio ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Volume2 className="w-3.5 h-3.5" />
                    )}
                    <span>
                      {loadingAudio
                        ? languageMode === 'en'
                          ? 'Opening…'
                          : 'Đang mở…'
                        : playingAudio
                          ? languageMode === 'en'
                            ? 'Listening…'
                            : 'Đang đọc…'
                          : languageMode === 'en'
                            ? 'Play Audio'
                            : 'Nghe câu mẫu'}
                    </span>
                  </button>
                </div>
              )}

              <div className="space-y-2.5">
                {currentQ.options.map((opt, idx) => {
                  const isPicked = selectedOpt === opt.id;
                  const letter = String.fromCharCode(65 + idx);
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleSelectOption(opt.id)}
                      className={`w-full text-left px-4 py-3 rounded-lg border text-sm transition-colors flex items-start gap-3 ${
                        isPicked
                          ? 'bg-[#ECFDF5] border-[#10A37F] text-[#065F46] font-semibold'
                          : 'bg-white border-slate-200 text-slate-800 hover:border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <span
                        className={`font-mono text-xs mt-0.5 shrink-0 ${
                          isPicked ? 'text-[#0D8A6B] font-bold' : 'text-slate-400'
                        }`}
                      >
                        {letter}.
                      </span>
                      <span>{opt.text}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={handlePrev}
                disabled={stepIdx === 0}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 disabled:opacity-40 rounded-lg transition-colors whitespace-nowrap"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{languageMode === 'en' ? 'Previous' : 'Câu trước'}</span>
              </button>

              <button
                type="button"
                onClick={handleNext}
                disabled={!selectedOpt}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#10A37F] hover:bg-[#0D8A6B] disabled:bg-slate-300 rounded-lg transition-colors whitespace-nowrap"
              >
                <span>
                  {stepIdx < total - 1
                    ? languageMode === 'en'
                      ? 'Next Question'
                      : 'Câu tiếp theo'
                    : languageMode === 'en'
                      ? 'See My Starting Week'
                      : 'Xem tuần học phù hợp'}
                </span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ) : (
          <div className="p-6 space-y-6">
            <div className="bg-[#ECFDF5] border border-[#A7F3D0] rounded-xl p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#047857]">
                  <Compass className="w-4 h-4" />
                  <span>{submittedResult.levelLabel}</span>
                </span>
                <span className="font-mono tabular-nums font-semibold text-[#065F46]">
                  {languageMode === 'en'
                    ? `Score: ${submittedResult.score}/${submittedResult.total}`
                    : `Kết quả: ${submittedResult.score}/${submittedResult.total} câu đúng`}
                </span>
              </div>

              <div className="space-y-1">
                <h3 className="text-2xl font-editorial font-semibold text-slate-900">
                  {languageMode === 'en'
                    ? submittedResult.headline.en
                    : submittedResult.headline.vi}
                </h3>
                <p className="text-sm font-medium text-[#065F46]">
                  {languageMode === 'en'
                    ? submittedResult.weekTitle.en
                    : submittedResult.weekTitle.vi}
                </p>
              </div>

              <p className="text-sm text-slate-700 leading-relaxed">
                {languageMode === 'en' ? submittedResult.advice.en : submittedResult.advice.vi}
              </p>
            </div>

            {existingResult && (
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#10A37F] shrink-0" />
                <span>
                  {languageMode === 'en'
                    ? `Previous check: Week ${existingResult.recommendedWeek} (${existingResult.score}/${existingResult.total})`
                    : `Lần kiểm tra trước: Tuần ${existingResult.recommendedWeek} (${existingResult.score}/${existingResult.total} câu đúng)`}
                </span>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={handleRetake}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{languageMode === 'en' ? 'Retake Test' : 'Làm lại test'}</span>
              </button>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onApplyPlacement(submittedResult, false);
                    handleClose();
                  }}
                  className="px-4 py-2.5 text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap"
                >
                  {languageMode === 'en' ? 'Save to Roadmap' : 'Lưu & Xem lộ trình'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onApplyPlacement(submittedResult, true);
                    handleClose();
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#10A37F] hover:bg-[#0D8A6B] rounded-lg transition-colors whitespace-nowrap"
                >
                  <span>
                    {languageMode === 'en'
                      ? submittedResult.ctaLabel.en
                      : submittedResult.ctaLabel.vi}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
