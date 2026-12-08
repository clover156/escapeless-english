import React, { useEffect, useState } from 'react';
import { CheckCircle2, RotateCcw, AlertCircle } from 'lucide-react';
import { LanguageMode, RubricCriterion } from '../types/curriculum';

interface SelfAssessmentRubricProps {
  title: { vi: string; en: string };
  criteria: RubricCriterion[];
  languageMode: LanguageMode;
  lessonId: string;
}

export const SelfAssessmentRubric: React.FC<SelfAssessmentRubricProps> = ({
  title,
  criteria,
  languageMode,
  lessonId,
}) => {
  const storageKey = `escapeless-rubric-${lessonId}`;
  const [scores, setScores] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(scores));
    } catch {
      // ignore storage errors
    }
  }, [scores, storageKey]);

  const maxTotal = criteria.reduce((sum, c) => sum + c.maxPoints, 0);
  const answeredCount = criteria.filter((c) => scores[c.id] !== undefined).length;
  const totalScore = criteria.reduce((sum, c) => sum + (scores[c.id] ?? 0), 0);
  const allAnswered = answeredCount === criteria.length;

  const setCriterionScore = (id: string, val: number) => {
    setScores((prev) => ({ ...prev, [id]: val }));
  };

  const resetScores = () => setScores({});

  const scoreLabels = [
    { val: 0, vi: '0 · Cần ôn lại', en: '0 · Needs Review' },
    { val: 1, vi: '1 · Nói được nhưng còn chậm', en: '1 · Understandable' },
    { val: 2, vi: '2 · Tự tin & rõ âm', en: '2 · Clear & Confident' },
  ];

  return (
    <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1">
          <div className="text-xs text-slate-500">
            {languageMode === 'en'
              ? 'End-of-Week Check-In · See how confident you feel'
              : 'Tự chấm sau tuần đầu tiên · Xem mình đã tự tin tới đâu nhé'}
          </div>
          <h3 className="text-xl font-semibold text-slate-900">
            {languageMode === 'en' ? title.en : title.vi}
          </h3>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className="text-xs text-slate-500">
              {languageMode === 'en' ? 'Your Score' : 'Điểm của bạn'}
            </div>
            <div className="text-2xl font-mono tabular-nums font-semibold text-slate-900">
              {totalScore}
              <span className="text-sm text-slate-400">/{maxTotal}</span>
            </div>
          </div>

          {answeredCount > 0 && (
            <button
              type="button"
              onClick={resetScores}
              aria-label="Reset rubric"
              className="p-2 text-slate-500 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Criteria rows */}
      <div className="divide-y divide-slate-100 border border-slate-200 rounded-lg overflow-hidden">
        {criteria.map((item) => {
          const selected = scores[item.id];
          return (
            <div key={item.id} className="p-4 bg-white space-y-3">
              <div className="space-y-0.5">
                <p className="text-sm font-semibold text-slate-900">
                  {languageMode === 'en' ? item.label.en : item.label.vi}
                </p>
                <p className="text-xs text-slate-600">
                  {languageMode === 'en' ? item.description.en : item.description.vi}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {scoreLabels.map((opt) => {
                  const active = selected === opt.val;
                  return (
                    <button
                      key={opt.val}
                      type="button"
                      onClick={() => setCriterionScore(item.id, opt.val)}
                      className={`px-3 py-2 text-xs font-medium rounded-lg border text-left transition-colors ${
                        active
                          ? opt.val === 2
                            ? 'bg-[#ECFDF5] border-[#10A37F] text-[#065F46] font-semibold'
                            : opt.val === 1
                              ? 'bg-slate-100 border-[#5C6E83] text-slate-800 font-semibold'
                              : 'bg-[#FEF3C7] border-[#B45309] text-[#92400E] font-semibold'
                          : 'bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-300'
                      }`}
                    >
                      {languageMode === 'en' ? opt.en : opt.vi}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Outcome summary */}
      {allAnswered && (
        <div
          className={`rounded-lg border p-4 flex items-start gap-3 ${
            totalScore >= 8
              ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46]'
              : 'bg-[#FEF3C7]/60 border-[#FDE68A] text-[#92400E]'
          }`}
        >
          {totalScore >= 8 ? (
            <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
          ) : (
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          )}
          <div className="space-y-1 text-sm">
            <p className="font-semibold">
              {totalScore >= 8
                ? languageMode === 'en'
                  ? `Ready for Week 2 (${totalScore}/${maxTotal})`
                  : `Bạn đã sẵn sàng sang Tuần 2 (${totalScore}/${maxTotal} điểm)`
                : languageMode === 'en'
                  ? `Almost there (${totalScore}/${maxTotal}) — Review Day 6 practice once more`
                  : `Gần đạt rồi (${totalScore}/${maxTotal} điểm) — Mình ôn lại bài phản xạ Ngày 6 thêm một lượt nhé`}
            </p>
            <p className="text-xs opacity-90">
              {totalScore >= 8
                ? languageMode === 'en'
                  ? 'You can introduce yourself clearly and hold a first-meeting chat. Keep up your 20-minute daily habit!'
                  : 'Bạn đã tự giới thiệu trôi chảy và phản xạ tốt khi gặp người mới. Giữ nhịp 20 phút mỗi ngày như vậy nhé!'
                : languageMode === 'en'
                  ? 'Focus on any row scored 0 or 1, replay the listening practice, or join a 1-on-1 weekend session to fine-tune together.'
                  : 'Mục nào còn ở mức 0 hoặc 1, bạn cứ nghe nhại lại thêm vài lần, hoặc hẹn buổi kèm 1-on-1 cuối tuần để sửa cùng giáo viên nhé.'}
            </p>
          </div>
        </div>
      )}
    </section>
  );
};
