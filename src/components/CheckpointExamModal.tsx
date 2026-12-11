import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Award,
  CheckCircle2,
  Clock,
  Loader2,
  RotateCcw,
  Volume2,
  X,
  XCircle,
} from 'lucide-react';
import { LanguageMode } from '../types/curriculum';
import {
  CHECKPOINT_EXAM_SECONDS,
  CHECKPOINT_MILESTONES,
  CHECKPOINT_PASS_SCORE,
  CHECKPOINT_QUESTION_COUNT,
  CheckpointMilestone,
  CheckpointQuestion,
  CheckpointQuestionType,
  buildCheckpointQuestions,
} from '../data/checkpointExams';
import { EarnedBadge } from '../utils/learningState';
import { speakText, stopSpeaking } from '../utils/speech';

interface CheckpointExamModalProps {
  isOpen: boolean;
  onClose: () => void;
  languageMode: LanguageMode;
  earnedBadges: EarnedBadge[];
  onEarnBadge: (badge: EarnedBadge) => void;
}

const QUESTION_TYPE_LABELS: Record<CheckpointQuestionType, { vi: string; en: string }> = {
  listening: { vi: 'Nghe hiểu', en: 'Listening' },
  vocab: { vi: 'Từ vựng ngữ cảnh', en: 'Vocab in Context' },
  pattern: { vi: 'Hoàn thành mẫu câu', en: 'Sentence Pattern' },
  situation: { vi: 'Phản xạ tình huống', en: 'Real-Life Response' },
};

export const CheckpointExamModal: React.FC<CheckpointExamModalProps> = ({
  isOpen,
  onClose,
  languageMode,
  earnedBadges,
  onEarnBadge,
}) => {
  const [selectedMilestone, setSelectedMilestone] = useState<CheckpointMilestone | null>(null);
  const [questions, setQuestions] = useState<CheckpointQuestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [timeLeft, setTimeLeft] = useState(CHECKPOINT_EXAM_SECONDS);
  const [submitted, setSubmitted] = useState(false);
  const [confirmIncomplete, setConfirmIncomplete] = useState(false);
  const [audioLoadingId, setAudioLoadingId] = useState<string | null>(null);
  const [audioPlayingId, setAudioPlayingId] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) {
      stopSpeaking();
      setSelectedMilestone(null);
      setQuestions([]);
      setAnswers({});
      setTimeLeft(CHECKPOINT_EXAM_SECONDS);
      setSubmitted(false);
      setConfirmIncomplete(false);
      setAudioLoadingId(null);
      setAudioPlayingId(null);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || !selectedMilestone || loading || submitted || questions.length === 0) return;
    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isOpen, selectedMilestone, loading, submitted, questions.length]);

  const finishExam = (
    milestone: CheckpointMilestone,
    qs: CheckpointQuestion[],
    ans: Record<string, string>
  ) => {
    stopSpeaking();
    setAudioLoadingId(null);
    setAudioPlayingId(null);
    setSubmitted(true);
    setConfirmIncomplete(false);
    const score = qs.reduce((acc, q) => acc + (ans[q.id] === q.correctOptionId ? 1 : 0), 0);
    const passThreshold = Math.min(CHECKPOINT_PASS_SCORE, Math.ceil(qs.length * 0.8));
    if (score >= passThreshold) {
      onEarnBadge({
        id: milestone.id,
        code: milestone.code,
        titleVi: milestone.titleVi,
        titleEn: milestone.titleEn,
        weekNumber: milestone.weekNumber,
        bestScore: score,
        total: qs.length,
        earnedAt: Date.now(),
      });
    }
  };

  // Auto-submit if timer reaches 0
  useEffect(() => {
    if (timeLeft === 0 && selectedMilestone && questions.length > 0 && !submitted) {
      finishExam(selectedMilestone, questions, answers);
    }
  }, [timeLeft, selectedMilestone, questions, answers, submitted]);

  const skillSummary = useMemo(() => {
    const types: CheckpointQuestionType[] = ['listening', 'vocab', 'pattern', 'situation'];
    return types
      .map((t) => {
        const subset = questions.filter((q) => q.type === t);
        if (subset.length === 0) return null;
        const correct = subset.filter((q) => answers[q.id] === q.correctOptionId).length;
        return { type: t, correct, total: subset.length };
      })
      .filter((x): x is { type: CheckpointQuestionType; correct: number; total: number } => x !== null);
  }, [questions, answers]);

  const missedWeeks = useMemo(() => {
    if (!submitted) return [];
    const weeks = new Set<number>();
    for (const q of questions) {
      if (answers[q.id] !== q.correctOptionId) {
        weeks.add(q.weekNumber);
      }
    }
    return Array.from(weeks).sort((a, b) => a - b);
  }, [submitted, questions, answers]);

  if (!isOpen) return null;

  const startMilestone = async (milestone: CheckpointMilestone) => {
    stopSpeaking();
    setSelectedMilestone(milestone);
    setLoading(true);
    setAnswers({});
    setTimeLeft(CHECKPOINT_EXAM_SECONDS);
    setSubmitted(false);
    setConfirmIncomplete(false);
    try {
      // Fresh random seed every attempt so retakes generate new questions & distractors
      const qs = await buildCheckpointQuestions(milestone, Date.now());
      setQuestions(qs);
    } finally {
      setLoading(false);
    }
  };

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const score = questions.reduce((acc, q) => acc + (answers[q.id] === q.correctOptionId ? 1 : 0), 0);
  const answeredCount = Object.keys(answers).length;
  const passThreshold = Math.min(CHECKPOINT_PASS_SCORE, Math.ceil(questions.length * 0.8));
  const passed = score >= passThreshold;
  const unansweredCount = Math.max(0, questions.length - answeredCount);

  const handlePlayQuestionAudio = (q: CheckpointQuestion) => {
    if (!q.audioText) return;
    setAudioPlayingId(q.id);
    speakText(q.audioText, {
      rate: q.audioRate ?? 0.96,
      speaker: 'A',
      onLoading: () => setAudioLoadingId(q.id),
      onStart: () => setAudioLoadingId((prev) => (prev === q.id ? null : prev)),
      onEnd: () => {
        setAudioLoadingId((prev) => (prev === q.id ? null : prev));
        setAudioPlayingId((prev) => (prev === q.id ? null : prev));
      },
      onError: () => {
        setAudioLoadingId((prev) => (prev === q.id ? null : prev));
        setAudioPlayingId((prev) => (prev === q.id ? null : prev));
      },
    });
  };

  const handleRequestSubmit = () => {
    if (!selectedMilestone) return;
    if (unansweredCount > 0 && !confirmIncomplete) {
      setConfirmIncomplete(true);
      return;
    }
    finishExam(selectedMilestone, questions, answers);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-[2px] flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-3xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-xl my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 bg-slate-50/70 dark:bg-slate-950/60 shrink-0">
          <div className="space-y-0.5 min-w-0">
            <div className="text-xs font-semibold text-[#0F766E] dark:text-emerald-400">
              {languageMode === 'en'
                ? `Timed CEFR Checkpoint · 10 Minutes · ${CHECKPOINT_QUESTION_COUNT} Questions (4 Skills)`
                : `Thi thử mốc Checkpoint CEFR · 10 phút · ${CHECKPOINT_QUESTION_COUNT} câu (4 kỹ năng)`}
            </div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white truncate">
              {selectedMilestone
                ? languageMode === 'en'
                  ? selectedMilestone.titleEn
                  : selectedMilestone.titleVi
                : languageMode === 'en'
                  ? 'Choose a Checkpoint Milestone'
                  : 'Chọn mốc Checkpoint muốn thi thử'}
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {selectedMilestone && !loading && (
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-mono tabular-nums text-xs font-bold ${
                  timeLeft <= 60 && !submitted
                    ? 'bg-[#FEF2F2] dark:bg-rose-950/60 text-[#DC2626] dark:text-rose-300 border border-[#FECACA] dark:border-rose-800'
                    : 'bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700'
                }`}
              >
                <Clock className="w-3.5 h-3.5" />
                {formatTimer(timeLeft)}
              </span>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="p-2 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-5 overflow-y-auto space-y-5 flex-1">
          {!selectedMilestone ? (
            <div className="space-y-4">
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {languageMode === 'en'
                  ? 'Each attempt generates a fresh 12-question exam covering Listening, Context Vocabulary, Sentence Patterns, and Situational Replies. Score 10/12 or higher to earn the milestone badge.'
                  : 'Mỗi lượt thi tạo ngẫu nhiên 12 câu mới gồm 4 phần: Nghe hiểu, Từ vựng ngữ cảnh, Hoàn thành mẫu câu và Phản xạ tình huống. Đạt từ 10/12 để mở khóa huy hiệu mốc CEFR.'}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {CHECKPOINT_MILESTONES.map((m) => {
                  const earned = earnedBadges.find((b) => b.id === m.id);
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => startMilestone(m)}
                      className={`text-left p-4 rounded-2xl border transition-all hover:border-[#00897B] dark:hover:border-emerald-500 hover:shadow-xs space-y-2 ${
                        earned
                          ? 'bg-[#F0FDFA] dark:bg-emerald-950/30 border-[#99F6E4] dark:border-emerald-800'
                          : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-mono font-bold text-[#00796B] dark:text-emerald-400">
                          {m.code}
                        </span>
                        {earned ? (
                          <span className="inline-flex items-center gap-1 font-mono tabular-nums font-semibold text-[#00796B] dark:text-emerald-300">
                            <Award className="w-3.5 h-3.5" />
                            {earned.bestScore}/{earned.total}
                          </span>
                        ) : (
                          <span className="text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                            {languageMode === 'en'
                              ? `W${m.weekStart}–${m.weekEnd}`
                              : `Tuần ${m.weekStart}–${m.weekEnd}`}
                          </span>
                        )}
                      </div>
                      <div className="text-sm font-bold text-slate-900 dark:text-white">
                        {languageMode === 'en' ? m.titleEn : m.titleVi}
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {languageMode === 'en' ? m.subtitleEn : m.subtitleVi}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : loading ? (
            <div className="py-16 flex flex-col items-center justify-center gap-3 text-slate-500 dark:text-slate-400">
              <Loader2 className="w-6 h-6 animate-spin text-[#00897B]" />
              <p className="text-sm">
                {languageMode === 'en'
                  ? 'Generating a fresh 12-question multi-skill exam…'
                  : 'Đang tạo bộ đề ngẫu nhiên 12 câu đủ 4 kỹ năng…'}
              </p>
            </div>
          ) : (
            <>
              {submitted && (
                <div
                  className={`rounded-2xl border p-5 space-y-4 ${
                    passed
                      ? 'bg-[#ECFDF5] dark:bg-emerald-950/35 border-[#A7F3D0] dark:border-emerald-800'
                      : 'bg-[#FFFBEB] dark:bg-amber-950/30 border-[#FDE68A] dark:border-amber-800/80'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <Award
                          className={`w-5 h-5 ${
                            passed
                              ? 'text-[#047857] dark:text-emerald-400'
                              : 'text-[#B45309] dark:text-amber-400'
                          }`}
                        />
                        <span className="text-base font-bold text-slate-900 dark:text-white font-mono tabular-nums">
                          {languageMode === 'en'
                            ? `Score: ${score}/${questions.length}`
                            : `Kết quả: ${score}/${questions.length} câu đúng`}
                        </span>
                      </div>
                      <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
                        {passed
                          ? languageMode === 'en'
                            ? `Congratulations! You passed (≥ ${passThreshold}/${questions.length}) and unlocked the ${selectedMilestone.code} Checkpoint Badge.`
                            : `Chúc mừng! Bạn đã đạt từ ${passThreshold}/${questions.length} và mở khóa Huy hiệu ${selectedMilestone.code}.`
                          : languageMode === 'en'
                            ? `Need at least ${passThreshold}/${questions.length} to earn this badge. Review the skill breakdown & explanations below, then take a fresh paper!`
                            : `Cần từ ${passThreshold}/${questions.length} để mở khóa huy hiệu mốc này. Xem phần cần ôn bên dưới rồi bấm Thi đề mới nhé!`}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => startMilestone(selectedMilestone)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-colors"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>{languageMode === 'en' ? 'New Paper' : 'Thi đề mới'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setSelectedMilestone(null)}
                        className="px-3.5 py-2 text-xs font-semibold text-white bg-[#00897B] hover:bg-[#00796B] rounded-xl transition-colors"
                      >
                        {languageMode === 'en' ? 'Other Milestones' : 'Chọn mốc khác'}
                      </button>
                    </div>
                  </div>

                  {/* Skill Breakdown Strip */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
                    {skillSummary.map((s) => {
                      const lbl = QUESTION_TYPE_LABELS[s.type];
                      return (
                        <div
                          key={s.type}
                          className="rounded-xl bg-white/80 dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800 px-3 py-2 flex items-center justify-between text-xs"
                        >
                          <span className="text-slate-600 dark:text-slate-300 truncate pr-2">
                            {languageMode === 'en' ? lbl.en : lbl.vi}
                          </span>
                          <span className="font-mono tabular-nums font-bold text-slate-900 dark:text-white shrink-0">
                            {s.correct}/{s.total}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  {missedWeeks.length > 0 && (
                    <div className="text-xs text-slate-700 dark:text-slate-200">
                      <span className="font-semibold">
                        {languageMode === 'en' ? 'Suggested weeks to review: ' : 'Gợi ý ôn lại nhanh: '}
                      </span>
                      <span className="font-mono">
                        {missedWeeks
                          .map((w) => (languageMode === 'en' ? `Week ${w}` : `Tuần ${w}`))
                          .join(' · ')}
                      </span>
                    </div>
                  )}
                </div>
              )}

              <div className="space-y-4">
                {questions.map((q, idx) => {
                  const picked = answers[q.id];
                  const isCorrect = picked === q.correctOptionId;
                  const typeLabel = QUESTION_TYPE_LABELS[q.type];
                  const isLoadingAudio = audioLoadingId === q.id;
                  const isPlayingAudio = audioPlayingId === q.id;
                  const typeBadgeClass =
                    q.type === 'listening'
                      ? 'bg-sky-50 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300'
                      : q.type === 'vocab'
                        ? 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300'
                        : q.type === 'pattern'
                          ? 'bg-[#E0F2F1] dark:bg-emerald-950/60 text-[#00796B] dark:text-emerald-300'
                          : 'bg-violet-50 dark:bg-violet-950/60 text-violet-700 dark:text-violet-300';

                  return (
                    <div
                      key={q.id}
                      className="border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5 space-y-3 bg-slate-50/40 dark:bg-slate-950/40"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                          <span className="font-mono tabular-nums font-bold text-slate-900 dark:text-white">
                            {languageMode === 'en' ? `Q${idx + 1}` : `Câu ${idx + 1}`}
                          </span>
                          <span className={`px-2 py-0.5 rounded-lg font-semibold ${typeBadgeClass}`}>
                            {languageMode === 'en' ? typeLabel.en : typeLabel.vi}
                          </span>
                          <span className="font-mono tabular-nums">
                            {languageMode === 'en' ? `W${q.weekNumber}` : `Tuần ${q.weekNumber}`}
                          </span>
                        </div>
                        {q.audioText && (
                          <button
                            type="button"
                            onClick={() => handlePlayQuestionAudio(q)}
                            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-xl border transition-colors ${
                              isPlayingAudio
                                ? 'bg-[#00897B] text-white border-[#00897B]'
                                : 'text-[#00796B] dark:text-emerald-300 bg-[#F0FDFA] dark:bg-emerald-950/60 hover:bg-[#CCFBF1] dark:hover:bg-emerald-900/60 border-[#99F6E4] dark:border-emerald-800'
                            }`}
                          >
                            {isLoadingAudio ? (
                              <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            ) : (
                              <Volume2 className="w-3.5 h-3.5" />
                            )}
                            <span>
                              {isLoadingAudio
                                ? languageMode === 'en'
                                  ? 'Loading…'
                                  : 'Đang mở…'
                                : isPlayingAudio
                                  ? languageMode === 'en'
                                    ? 'Playing…'
                                    : 'Đang đọc…'
                                  : languageMode === 'en'
                                    ? 'Play Audio'
                                    : 'Nghe audio'}
                            </span>
                          </button>
                        )}
                      </div>

                      <p className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white leading-relaxed">
                        {languageMode === 'en' ? q.promptEn : q.promptVi}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {q.options.map((opt) => {
                          const isSelected = picked === opt.id;
                          const optText = languageMode === 'en' ? opt.en : opt.vi;
                          let cls =
                            'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-[#00897B]/60 dark:hover:border-slate-500';
                          if (submitted) {
                            if (opt.id === q.correctOptionId) {
                              cls =
                                'bg-[#ECFDF5] dark:bg-emerald-950/60 border-[#00897B] dark:border-emerald-500 text-[#00695C] dark:text-emerald-200 font-semibold';
                            } else if (isSelected && opt.id !== q.correctOptionId) {
                              cls =
                                'bg-[#FEF2F2] dark:bg-rose-950/60 border-[#DC2626] dark:border-rose-500 text-[#991B1B] dark:text-rose-200 font-semibold';
                            }
                          } else if (isSelected) {
                            cls =
                              'bg-[#F0FDFA] dark:bg-emerald-950/50 border-[#00897B] dark:border-emerald-500 text-[#00695C] dark:text-emerald-200 font-semibold';
                          }
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              disabled={submitted}
                              onClick={() => {
                                setConfirmIncomplete(false);
                                setAnswers((prev) => ({ ...prev, [q.id]: opt.id }));
                              }}
                              className={`px-3.5 py-2.5 text-xs sm:text-sm rounded-xl border text-left transition-colors leading-snug ${cls}`}
                            >
                              {optText}
                            </button>
                          );
                        })}
                      </div>

                      {submitted && (
                        <div className="flex items-start gap-2 text-xs pt-1">
                          {isCorrect ? (
                            <CheckCircle2 className="w-4 h-4 text-[#00897B] dark:text-emerald-400 shrink-0 mt-0.5" />
                          ) : (
                            <XCircle className="w-4 h-4 text-[#DC2626] dark:text-rose-400 shrink-0 mt-0.5" />
                          )}
                          <span className="text-slate-700 dark:text-slate-300 leading-relaxed">
                            {languageMode === 'en' ? q.explanationEn : q.explanationVi}
                          </span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>

        {/* Footer Submit Bar */}
        {selectedMilestone && !loading && !submitted && questions.length > 0 && (
          <div className="px-5 py-3.5 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2.5 shrink-0">
            {confirmIncomplete && unansweredCount > 0 && (
              <div className="flex items-center justify-between gap-2 text-xs text-[#92400E] dark:text-amber-200 bg-[#FFFBEB] dark:bg-amber-950/40 border border-[#FDE68A] dark:border-amber-800 rounded-xl px-3.5 py-2">
                <div className="flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>
                    {languageMode === 'en'
                      ? `You still have ${unansweredCount} unanswered question(s). Click Submit again to grade now.`
                      : `Bạn còn ${unansweredCount} câu chưa chọn đáp án. Bấm Nộp bài lần nữa nếu muốn chấm ngay nhé.`}
                  </span>
                </div>
              </div>
            )}

            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setSelectedMilestone(null)}
                className="text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                {languageMode === 'en' ? '← All Milestones' : '← Chọn mốc khác'}
              </button>
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                  {answeredCount}/{questions.length}
                </span>
                <button
                  type="button"
                  disabled={answeredCount === 0}
                  onClick={handleRequestSubmit}
                  className="px-5 py-2.5 text-xs font-semibold text-white bg-[#00897B] hover:bg-[#00796B] disabled:bg-slate-300 dark:disabled:bg-slate-700 rounded-xl transition-colors whitespace-nowrap"
                >
                  {confirmIncomplete && unansweredCount > 0
                    ? languageMode === 'en'
                      ? 'Confirm Submit'
                      : 'Xác nhận nộp bài'
                    : languageMode === 'en'
                      ? 'Submit & Grade'
                      : 'Nộp bài & Chấm điểm'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
