import React, { useEffect, useMemo, useState } from 'react';
import {
  X,
  Volume2,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  CheckCircle2,
  XCircle,
  Loader2,
  Compass,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  Headphones,
} from 'lucide-react';
import { LanguageMode } from '../types/curriculum';
import {
  PLACEMENT_QUESTIONS,
  PlacementResult,
  PlacementSkill,
  UNSURE_OPTION_ID,
  evaluatePlacementAnswers,
} from '../data/placementTest';
import { speakText, stopSpeaking } from '../utils/speech';

interface PlacementTestModalProps {
  isOpen: boolean;
  onClose: () => void;
  languageMode: LanguageMode;
  existingResult: PlacementResult | null;
  onApplyPlacement: (result: PlacementResult, startLessonNow: boolean) => void;
}

const SKILL_LABELS: Record<PlacementSkill, { vi: string; en: string }> = {
  listening: { vi: 'Nghe hiểu', en: 'Listening' },
  grammar: { vi: 'Ngữ pháp & Cấu trúc', en: 'Grammar & Structure' },
  usage: { vi: 'Từ vựng & Giao tiếp', en: 'Vocab & Usage' },
};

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
  const [showReview, setShowReview] = useState(false);
  const [loadingAudio, setLoadingAudio] = useState(false);
  const [playingAudio, setPlayingAudio] = useState(false);
  const [attemptSeed, setAttemptSeed] = useState(() => Date.now());

  useEffect(() => {
    if (!isOpen) {
      stopSpeaking();
      setLoadingAudio(false);
      setPlayingAudio(false);
    }
  }, [isOpen]);

  const total = PLACEMENT_QUESTIONS.length;
  const currentQ = PLACEMENT_QUESTIONS[stepIdx];

  const shuffledOptions = useMemo(() => {
    const opts = [...currentQ.options];
    let s = (attemptSeed + stepIdx * 9973) % 2147483647 || 1337;
    for (let i = opts.length - 1; i > 0; i -= 1) {
      s = (s * 1664525 + 1013904223) % 4294967296;
      const j = s % (i + 1);
      [opts[i], opts[j]] = [opts[j], opts[i]];
    }
    return opts;
  }, [currentQ, attemptSeed, stepIdx]);

  if (!isOpen) return null;

  const selectedOpt = answers[currentQ.id];

  const handlePlayAudio = (text: string, rate = 0.96) => {
    setPlayingAudio(true);
    speakText(text, {
      rate,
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

    setSubmittedResult(evaluatePlacementAnswers(answers));
    setShowReview(false);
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
    setShowReview(false);
    setAttemptSeed(Date.now());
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
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/60 backdrop-blur-[2px] overflow-y-auto"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-2xl max-h-[92vh] flex flex-col bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar inside modal */}
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-4 shrink-0">
          <div className="space-y-0.5">
            <div className="text-xs text-slate-500 dark:text-slate-400">
              Escapeless ·{' '}
              {languageMode === 'en'
                ? 'CEFR Diagnostic A0 → C2 · 16 Questions'
                : 'Đánh giá đầu vào CEFR A0 → C2 · 16 câu'}
            </div>
            <h2 id="placement-modal-title" className="text-lg font-bold text-slate-900 dark:text-white">
              {submittedResult
                ? languageMode === 'en'
                  ? 'Your CEFR Diagnostic Report'
                  : 'Kết quả đánh giá trình độ CEFR của bạn'
                : languageMode === 'en'
                  ? 'Find Your Accurate Starting Week'
                  : 'Xác định chính xác tuần học phù hợp'}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Đóng"
            className="p-1.5 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Thin progress bar */}
        <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 shrink-0">
          <div
            className="h-full bg-[#00897B] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Body */}
        <div className="overflow-y-auto flex-1">
          {!submittedResult ? (
            <div className="p-6 space-y-5">
              {/* Blinded CEFR skill header (level revealed in final diagnostic report) */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                  <span className="px-2.5 py-0.5 rounded-lg font-semibold bg-[#E0F2F1] dark:bg-emerald-950/70 text-[#00796B] dark:text-emerald-300">
                    {languageMode === 'en'
                      ? SKILL_LABELS[currentQ.skill].en
                      : SKILL_LABELS[currentQ.skill].vi}
                  </span>
                </div>
                <span className="font-mono tabular-nums font-semibold text-slate-700 dark:text-slate-300">
                  {languageMode === 'en' ? `Q${stepIdx + 1}/${total}` : `Câu ${stepIdx + 1} / ${total}`}
                </span>
              </div>

              <div className="space-y-4">
                <p className="text-base sm:text-lg font-semibold text-slate-900 dark:text-white leading-relaxed">
                  {languageMode === 'en' ? currentQ.prompt.en : currentQ.prompt.vi}
                </p>

                {currentQ.audioText && (
                  <div className="bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
                      <Headphones className="w-4 h-4 text-[#00897B] shrink-0" />
                      <span>
                        {languageMode === 'en'
                          ? 'Listen at natural speed (you may replay before answering).'
                          : 'Nghe ở tốc độ tự nhiên (bạn có thể bấm nghe lại rồi chọn đáp án).'}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handlePlayAudio(currentQ.audioText!, currentQ.audioRate ?? 0.96)}
                      className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0 ${
                        playingAudio
                          ? 'bg-[#00796B] text-white'
                          : 'bg-[#00897B] hover:bg-[#00796B] text-white'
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
                            ? 'Loading…'
                            : 'Đang mở…'
                          : playingAudio
                            ? languageMode === 'en'
                              ? 'Playing…'
                              : 'Đang đọc…'
                            : languageMode === 'en'
                              ? 'Play Audio'
                              : 'Nghe audio'}
                      </span>
                    </button>
                  </div>
                )}

                <div className="space-y-2.5">
                  {shuffledOptions.map((opt, idx) => {
                    const isPicked = selectedOpt === opt.id;
                    const letter = String.fromCharCode(65 + idx);
                    const optLabel = languageMode === 'en' ? opt.textEn || opt.text : opt.text;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleSelectOption(opt.id)}
                        className={`w-full text-left px-4 py-3 rounded-xl border text-sm transition-colors flex items-start gap-3 ${
                          isPicked
                            ? 'bg-[#F0FDFA] dark:bg-emerald-950/50 border-[#00897B] dark:border-emerald-500 text-[#00695C] dark:text-emerald-200 font-semibold'
                            : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-[#00897B]/50 hover:bg-slate-50 dark:hover:bg-slate-800/70'
                        }`}
                      >
                        <span
                          className={`font-mono text-xs mt-0.5 shrink-0 ${
                            isPicked
                              ? 'text-[#00897B] dark:text-emerald-400 font-bold'
                              : 'text-slate-400 dark:text-slate-500'
                          }`}
                        >
                          {letter}.
                        </span>
                        <span>{optLabel}</span>
                      </button>
                    );
                  })}

                  {/* Explicit Anti-Guessing "Not Sure" Option */}
                  <button
                    type="button"
                    onClick={() => handleSelectOption(UNSURE_OPTION_ID)}
                    className={`w-full text-left px-4 py-2.5 rounded-xl border border-dashed text-xs transition-colors flex items-center gap-2.5 ${
                      selectedOpt === UNSURE_OPTION_ID
                        ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-400 dark:border-amber-600 text-amber-900 dark:text-amber-200 font-semibold'
                        : 'bg-slate-50/70 dark:bg-slate-950/40 border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                    }`}
                  >
                    <HelpCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      {languageMode === 'en'
                        ? "I'm not sure — skip without guessing (keeps your placement accurate)"
                        : 'Mình chưa chắc — bỏ qua không đoán bừa (giúp chấm trình độ chính xác hơn)'}
                    </span>
                  </button>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={handlePrev}
                  disabled={stepIdx === 0}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white disabled:opacity-40 rounded-xl transition-colors whitespace-nowrap"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>{languageMode === 'en' ? 'Previous' : 'Câu trước'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  disabled={!selectedOpt}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#00897B] hover:bg-[#00796B] disabled:bg-slate-300 dark:disabled:bg-slate-700 rounded-xl transition-colors whitespace-nowrap"
                >
                  <span>
                    {stepIdx < total - 1
                      ? languageMode === 'en'
                        ? 'Next Question'
                        : 'Câu tiếp theo'
                      : languageMode === 'en'
                        ? 'Analyze My CEFR Level'
                        : 'Phân tích kết quả CEFR'}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ) : (
            <div className="p-6 space-y-5">
              {/* Primary Placement Result Card */}
              <div className="bg-[#ECFDF5] dark:bg-emerald-950/35 border border-[#A7F3D0] dark:border-emerald-800/80 rounded-2xl p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-bold text-[#047857] dark:text-emerald-300">
                    <Compass className="w-4 h-4 shrink-0" />
                    <span>{submittedResult.levelLabel}</span>
                  </span>
                  <span className="font-mono tabular-nums font-semibold text-[#065F46] dark:text-emerald-300">
                    {languageMode === 'en'
                      ? `${submittedResult.rawScore ?? submittedResult.score}/${submittedResult.rawTotal ?? submittedResult.total} accurate`
                      : `Đúng ${submittedResult.rawScore ?? submittedResult.score}/${submittedResult.rawTotal ?? submittedResult.total} câu`}
                    {submittedResult.skippedCount ? (
                      <span className="font-normal opacity-80">
                        {' '}
                        ·{' '}
                        {languageMode === 'en'
                          ? `${submittedResult.skippedCount} skipped`
                          : `${submittedResult.skippedCount} bỏ qua`}
                      </span>
                    ) : null}
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="text-xl sm:text-2xl font-editorial font-bold text-slate-900 dark:text-white">
                    {languageMode === 'en'
                      ? submittedResult.headline.en
                      : submittedResult.headline.vi}
                  </h3>
                  <p className="text-sm font-semibold text-[#065F46] dark:text-emerald-300">
                    {languageMode === 'en'
                      ? submittedResult.weekTitle.en
                      : submittedResult.weekTitle.vi}
                  </p>
                </div>

                <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  {languageMode === 'en' ? submittedResult.advice.en : submittedResult.advice.vi}
                </p>

                {submittedResult.listeningNote && (
                  <div className="pt-2 border-t border-[#A7F3D0]/80 dark:border-emerald-800/70 flex items-start gap-2 text-xs text-[#065F46] dark:text-emerald-200 leading-relaxed">
                    <Headphones className="w-4 h-4 shrink-0 mt-0.5 text-[#047857] dark:text-emerald-400" />
                    <span>
                      {languageMode === 'en'
                        ? submittedResult.listeningNote.en
                        : submittedResult.listeningNote.vi}
                    </span>
                  </div>
                )}
              </div>

              {/* 3-Skill Diagnostic Breakdown */}
              {submittedResult.skillBreakdown && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {submittedResult.skillBreakdown.map((item) => {
                    const pct = item.total > 0 ? Math.round((item.correct / item.total) * 100) : 0;
                    const label = SKILL_LABELS[item.skill];
                    return (
                      <div
                        key={item.skill}
                        className="rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200/80 dark:border-slate-800 p-3.5 space-y-2"
                      >
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="font-semibold text-slate-700 dark:text-slate-200">
                            {languageMode === 'en' ? label.en : label.vi}
                          </span>
                          <span className="font-mono tabular-nums font-bold text-slate-900 dark:text-white">
                            {item.correct}/{item.total}
                          </span>
                        </div>
                        <div className="h-1.5 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              pct >= 67 ? 'bg-[#10A37F]' : pct >= 40 ? 'bg-amber-500' : 'bg-rose-500'
                            }`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* CEFR Band Ladder (A0 -> C2) */}
              {submittedResult.bandBreakdown && (
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                    {languageMode === 'en'
                      ? 'CEFR Band Accuracy (A0 → C2)'
                      : 'Độ vững theo từng bậc CEFR (A0 → C2)'}
                  </div>
                  <div className="grid grid-cols-7 gap-1.5">
                    {submittedResult.bandBreakdown.map((b) => {
                      const isTarget = b.band === submittedResult.cefrBand;
                      return (
                        <div
                          key={b.band}
                          className={`rounded-xl p-2 text-center border ${
                            isTarget
                              ? 'bg-[#ECFDF5] dark:bg-emerald-950/60 border-[#10A37F] dark:border-emerald-500'
                              : b.passed
                                ? 'bg-slate-50 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700'
                                : 'bg-white dark:bg-slate-950/50 border-slate-200/70 dark:border-slate-800'
                          }`}
                        >
                          <div
                            className={`text-xs font-mono font-bold ${
                              isTarget
                                ? 'text-[#047857] dark:text-emerald-300'
                                : 'text-slate-700 dark:text-slate-200'
                            }`}
                          >
                            {b.band}
                          </div>
                          <div className="text-[11px] font-mono tabular-nums text-slate-500 dark:text-slate-400">
                            {b.correct}/{b.total}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Collapsible Answer Review */}
              <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => setShowReview((v) => !v)}
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950/60 flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/70 transition-colors"
                >
                  <span>
                    {languageMode === 'en'
                      ? 'Review all 16 questions & explanations'
                      : 'Xem lại đáp án & giải thích chi tiết 16 câu'}
                  </span>
                  {showReview ? (
                    <ChevronUp className="w-4 h-4 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 shrink-0" />
                  )}
                </button>

                {showReview && (
                  <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-72 overflow-y-auto bg-white dark:bg-slate-900">
                    {PLACEMENT_QUESTIONS.map((q, idx) => {
                      const picked = answers[q.id];
                      const isSkipped = !picked || picked === UNSURE_OPTION_ID;
                      const isCorrect = picked === q.correctOptionId;
                      const correctOpt = q.options.find((o) => o.id === q.correctOptionId);
                      return (
                        <div key={q.id} className="p-3.5 space-y-1.5 text-xs">
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-center gap-1.5 font-semibold text-slate-800 dark:text-slate-100">
                              {isCorrect ? (
                                <CheckCircle2 className="w-3.5 h-3.5 text-[#10A37F] shrink-0" />
                              ) : isSkipped ? (
                                <HelpCircle className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                              ) : (
                                <XCircle className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                              )}
                              <span>
                                {idx + 1}. [{q.band}] {languageMode === 'en' ? q.weekTag.en : q.weekTag.vi}
                              </span>
                            </div>
                            <span
                              className={`font-medium shrink-0 ${
                                isCorrect
                                  ? 'text-[#047857] dark:text-emerald-400'
                                  : isSkipped
                                    ? 'text-amber-600 dark:text-amber-400'
                                    : 'text-rose-600 dark:text-rose-400'
                              }`}
                            >
                              {isCorrect
                                ? languageMode === 'en'
                                  ? 'Correct'
                                  : 'Đúng'
                                : isSkipped
                                  ? languageMode === 'en'
                                    ? 'Skipped'
                                    : 'Bỏ qua'
                                  : languageMode === 'en'
                                    ? 'Missed'
                                    : 'Chưa đúng'}
                            </span>
                          </div>
                          {!isCorrect && correctOpt && (
                            <p className="text-slate-700 dark:text-slate-200">
                              <span className="font-semibold text-[#00796B] dark:text-emerald-400">
                                {languageMode === 'en' ? 'Answer: ' : 'Đáp án đúng: '}
                              </span>
                              {languageMode === 'en'
                                ? correctOpt.textEn || correctOpt.text
                                : correctOpt.text}
                            </p>
                          )}
                          <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
                            {languageMode === 'en' ? q.explanation.en : q.explanation.vi}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {existingResult && (
                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#10A37F] shrink-0" />
                  <span>
                    {languageMode === 'en'
                      ? `Previous placement: Week ${existingResult.recommendedWeek} (${existingResult.levelLabel})`
                      : `Lần kiểm tra trước: Tuần ${existingResult.recommendedWeek} (${existingResult.levelLabel})`}
                  </span>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={handleRetake}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl transition-colors whitespace-nowrap"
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
                    className="px-4 py-2.5 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-colors whitespace-nowrap"
                  >
                    {languageMode === 'en' ? 'Save to Roadmap' : 'Lưu & Xem lộ trình'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onApplyPlacement(submittedResult, true);
                      handleClose();
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#00897B] hover:bg-[#00796B] rounded-xl transition-colors whitespace-nowrap"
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
    </div>
  );
};
