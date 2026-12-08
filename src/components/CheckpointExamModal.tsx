import React, { useEffect, useState } from 'react';
import {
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
  CHECKPOINT_MILESTONES,
  CheckpointMilestone,
  CheckpointQuestion,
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

const EXAM_SECONDS = 8 * 60; // 8 minutes
const PASS_SCORE = 8; // >= 8/10 earns badge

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
  const [timeLeft, setTimeLeft] = useState(EXAM_SECONDS);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      stopSpeaking();
      setSelectedMilestone(null);
      setQuestions([]);
      setAnswers({});
      setTimeLeft(EXAM_SECONDS);
      setSubmitted(false);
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

  const finishExam = (milestone: CheckpointMilestone, qs: CheckpointQuestion[], ans: Record<string, string>) => {
    stopSpeaking();
    setSubmitted(true);
    const score = qs.reduce((acc, q) => acc + (ans[q.id] === q.correctAnswer ? 1 : 0), 0);
    if (score >= PASS_SCORE) {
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

  if (!isOpen) return null;

  const startMilestone = async (milestone: CheckpointMilestone) => {
    stopSpeaking();
    setSelectedMilestone(milestone);
    setLoading(true);
    setAnswers({});
    setTimeLeft(EXAM_SECONDS);
    setSubmitted(false);
    try {
      const qs = await buildCheckpointQuestions(milestone);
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

  const score = questions.reduce((acc, q) => acc + (answers[q.id] === q.correctAnswer ? 1 : 0), 0);
  const answeredCount = Object.keys(answers).length;
  const passed = score >= PASS_SCORE;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-white border border-slate-200 rounded-2xl max-w-3xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-xl my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-3 bg-slate-50/70">
          <div className="space-y-0.5 min-w-0">
            <div className="text-xs font-semibold text-[#10A37F]">
              {languageMode === 'en'
                ? 'Timed CEFR Checkpoint · 8 Minutes · 10 Questions'
                : 'Thi thử mốc Checkpoint CEFR · Bấm giờ 8 phút · 10 câu'}
            </div>
            <h2 className="text-lg font-bold text-slate-900 truncate">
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
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono tabular-nums text-xs font-bold ${
                  timeLeft <= 60 && !submitted
                    ? 'bg-[#FEF2F2] text-[#DC2626] border border-[#FECACA]'
                    : 'bg-white text-slate-800 border border-slate-200'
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
              className="p-2 text-slate-500 hover:text-slate-900 rounded-lg"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-5 overflow-y-auto space-y-5 flex-1">
          {!selectedMilestone ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {CHECKPOINT_MILESTONES.map((m) => {
                const earned = earnedBadges.find((b) => b.id === m.id);
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => startMilestone(m)}
                    className={`text-left p-4 rounded-xl border transition-all hover:border-[#10A37F] hover:shadow-xs space-y-2 ${
                      earned
                        ? 'bg-[#ECFDF5]/40 border-[#A7F3D0]'
                        : 'bg-white border-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-slate-900 text-white text-xs font-semibold">
                        {m.code}
                      </span>
                      {earned ? (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#047857]">
                          <Award className="w-3.5 h-3.5" />
                          {earned.bestScore}/{earned.total}
                        </span>
                      ) : (
                        <span className="text-xs text-slate-500 font-mono">
                          {languageMode === 'en' ? `W${m.weekStart}–${m.weekEnd}` : `Tuần ${m.weekStart}–${m.weekEnd}`}
                        </span>
                      )}
                    </div>
                    <div className="text-sm font-bold text-slate-900">
                      {languageMode === 'en' ? m.titleEn : m.titleVi}
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {languageMode === 'en' ? m.subtitleEn : m.subtitleVi}
                    </p>
                  </button>
                );
              })}
            </div>
          ) : loading ? (
            <div className="py-16 flex flex-col items-center justify-center gap-3 text-slate-500">
              <Loader2 className="w-6 h-6 animate-spin text-[#10A37F]" />
              <p className="text-sm">
                {languageMode === 'en'
                  ? 'Building 10 listening & reading questions from your curriculum…'
                  : 'Đang tạo bộ đề 10 câu nghe–đọc từ giáo trình…'}
              </p>
            </div>
          ) : (
            <>
              {submitted && (
                <div
                  className={`rounded-xl border p-5 flex flex-wrap items-center justify-between gap-4 ${
                    passed
                      ? 'bg-[#ECFDF5] border-[#A7F3D0]'
                      : 'bg-[#FFFBEB] border-[#FDE68A]'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Award className={`w-5 h-5 ${passed ? 'text-[#047857]' : 'text-[#B45309]'}`} />
                      <span className="text-base font-bold text-slate-900">
                        {languageMode === 'en'
                          ? `Score: ${score}/${questions.length}`
                          : `Kết quả: ${score}/${questions.length} câu đúng`}
                      </span>
                    </div>
                    <p className="text-xs text-slate-700">
                      {passed
                        ? languageMode === 'en'
                          ? `Congratulations! You earned the ${selectedMilestone.code} Checkpoint Badge.`
                          : `Chúc mừng! Bạn đã đạt từ 8/10 và mở khóa Huy hiệu ${selectedMilestone.code}.`
                        : languageMode === 'en'
                          ? 'Score 8/10 or higher to unlock this Checkpoint badge. Review the explanations below and try again!'
                          : 'Cần từ 8/10 để nhận huy hiệu mốc này. Bạn xem giải thích từng câu bên dưới rồi thi lại nhé!'}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => startMilestone(selectedMilestone)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-800 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>{languageMode === 'en' ? 'Retake' : 'Thi lại'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedMilestone(null)}
                      className="px-3.5 py-2 text-xs font-semibold text-white bg-[#10A37F] hover:bg-[#0D8A6B] rounded-lg"
                    >
                      {languageMode === 'en' ? 'Other Milestones' : 'Chọn mốc khác'}
                    </button>
                  </div>
                </div>
              )}

              <div className="space-y-4">
                {questions.map((q, idx) => {
                  const picked = answers[q.id];
                  const isCorrect = picked === q.correctAnswer;
                  return (
                    <div
                      key={q.id}
                      className="border border-slate-200 rounded-xl p-4 space-y-3 bg-slate-50/40"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-mono font-semibold text-slate-500">
                          {languageMode === 'en' ? `Q${idx + 1}` : `Câu ${idx + 1}`} ·{' '}
                          {q.type === 'listening'
                            ? languageMode === 'en'
                              ? 'Listening'
                              : 'Nghe hiểu'
                            : languageMode === 'en'
                              ? 'Reading & Vocab'
                              : 'Đọc & Từ vựng'}{' '}
                          · W{q.weekNumber}
                        </span>
                        {q.audioText && (
                          <button
                            type="button"
                            onClick={() => speakText(q.audioText!, { rate: 0.92, speaker: 'A' })}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#047857] bg-[#ECFDF5] hover:bg-[#D1FAE5] rounded-lg"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                            <span>{languageMode === 'en' ? 'Listen' : 'Nghe audio'}</span>
                          </button>
                        )}
                      </div>

                      <p className="text-sm font-semibold text-slate-900 leading-relaxed">
                        {languageMode === 'en' ? q.promptEn : q.promptVi}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {q.options.map((opt) => {
                          const isSelected = picked === opt;
                          let cls = 'bg-white border-slate-200 text-slate-700 hover:border-slate-400';
                          if (submitted) {
                            if (opt === q.correctAnswer) {
                              cls = 'bg-[#ECFDF5] border-[#047857] text-[#065F46] font-semibold';
                            } else if (isSelected && opt !== q.correctAnswer) {
                              cls = 'bg-[#FEF2F2] border-[#DC2626] text-[#991B1B] font-semibold';
                            }
                          } else if (isSelected) {
                            cls = 'bg-[#ECFDF5] border-[#10A37F] text-[#065F46] font-semibold';
                          }
                          return (
                            <button
                              key={opt}
                              type="button"
                              disabled={submitted}
                              onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt }))}
                              className={`px-3.5 py-2.5 text-xs rounded-lg border text-left transition-colors ${cls}`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>

                      {submitted && (
                        <div className="flex items-start gap-2 text-xs pt-1">
                          {isCorrect ? (
                            <CheckCircle2 className="w-4 h-4 text-[#047857] shrink-0 mt-0.5" />
                          ) : (
                            <XCircle className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" />
                          )}
                          <span className="text-slate-700 leading-relaxed">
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
          <div className="px-5 py-3.5 border-t border-slate-200 bg-white flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setSelectedMilestone(null)}
              className="text-xs font-medium text-slate-500 hover:text-slate-800"
            >
              {languageMode === 'en' ? '← All Milestones' : '← Chọn mốc khác'}
            </button>
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-slate-500">
                {answeredCount}/{questions.length}
              </span>
              <button
                type="button"
                disabled={answeredCount === 0}
                onClick={() => finishExam(selectedMilestone, questions, answers)}
                className="px-5 py-2 text-xs font-semibold text-white bg-[#10A37F] hover:bg-[#0D8A6B] disabled:bg-slate-300 rounded-lg transition-colors"
              >
                {languageMode === 'en' ? 'Submit & Grade' : 'Nộp bài & Chấm điểm'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
