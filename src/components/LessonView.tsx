import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Volume2,
  CheckCircle2,
  Circle,
  Lock,
  Image as ImageIcon,
  BookMarked,
  Zap,
  Bookmark,
} from 'lucide-react';
import { LanguageMode, LessonDay, VocabItem } from '../types/curriculum';
import { normalizeWordKey } from '../utils/learningState';
import { ErrorBankEntry } from '../lib/firebase';
import { prefetchSpeech, speakText } from '../utils/speech';
import { AudioPlayer } from './AudioPlayer';
import { VoiceRecorder } from './VoiceRecorder';
import { SpeedDrill } from './SpeedDrill';
import { RolePlayLab } from './RolePlayLab';
import { SelfAssessmentRubric } from './SelfAssessmentRubric';
import { ListeningQuiz } from './ListeningQuiz';
import { LessonIllustration } from './LessonIllustration';
import { ProsodyGuide } from './ProsodyGuide';

interface LessonViewProps {
  lesson: LessonDay;
  languageMode: LanguageMode;
  showIpa?: boolean;
  initialQuickMode?: boolean;
  isCompleted: boolean;
  onToggleComplete: (id: string) => void;
  onBackToOverview: () => void;
  prevLesson: LessonDay | null;
  nextLesson: LessonDay | null;
  isLessonUnlocked: (l: LessonDay) => boolean;
  onSelectLesson: (id: string) => void;
  onOpenCards: () => void;
  onOpenCoaching: () => void;
  errorBankEntries?: ErrorBankEntry[];
  savedWordIds?: Set<string>;
  onToggleSaveWord?: (item: VocabItem, lessonId: string, weekNumber: number) => void;
}

export const LessonView: React.FC<LessonViewProps> = ({
  lesson,
  languageMode,
  showIpa = true,
  initialQuickMode = false,
  isCompleted,
  onToggleComplete,
  onBackToOverview,
  prevLesson,
  nextLesson,
  isLessonUnlocked,
  onSelectLesson,
  onOpenCards,
  onOpenCoaching,
  errorBankEntries = [],
  savedWordIds,
  onToggleSaveWord,
}) => {
  const [quickMode, setQuickMode] = useState(initialQuickMode);
  const nextUnlocked = nextLesson ? isLessonUnlocked(nextLesson) : false;
  const lessonFeedback = errorBankEntries.filter((e) => e.lessonId === lesson.id);

  // Gently prefetch core vocabulary words so tapping any word plays immediately.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      lesson.vocab.slice(0, 6).forEach((item) => {
        prefetchSpeech(item.word, { speaker: 'A', pace: 'natural' });
      });
    }, 300);
    return () => window.clearTimeout(timer);
  }, [lesson.id]);

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-10">
      {/* Back link, 5-min mode toggle & clean metadata */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackToOverview}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{languageMode === 'en' ? 'Back to Roadmap' : 'Quay lại Lộ trình'}</span>
          </button>

          <button
            type="button"
            onClick={() => setQuickMode((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-xl border transition-colors whitespace-nowrap ${
              quickMode
                ? 'bg-[#FFFBEB] dark:bg-amber-950/50 border-[#FDE68A] dark:border-amber-800 text-[#B45309] dark:text-amber-300'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            <span>
              {quickMode
                ? languageMode === 'en'
                  ? '5-Min Focus ON'
                  : 'Đang bật: Học nhanh 5p'
                : languageMode === 'en'
                  ? '5-Min Quick Mode'
                  : 'Chế độ nhanh 5 phút'}
            </span>
          </button>
        </div>

        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span className="font-semibold text-[#0D8A6B] dark:text-emerald-400">{lesson.level}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">
              Week {lesson.weekNumber} · Day {lesson.dayNumber}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">
              {lesson.durationMinutes} {languageMode === 'en' ? 'min' : 'phút'}
            </span>
            {isCompleted && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-[#047857] dark:text-emerald-400">
                  {languageMode === 'en' ? 'Completed' : 'Đã hoàn thành'}
                </span>
              </>
            )}
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold text-[#18181B] dark:text-white leading-tight">
            {languageMode === 'en' ? lesson.title.en : lesson.title.vi}
          </h1>

          {languageMode === 'bilingual' && (
            <p className="text-lg text-slate-500 dark:text-slate-400 font-medium">{lesson.title.en}</p>
          )}

          <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
            {languageMode === 'en' ? lesson.intro.en : lesson.intro.vi}
          </p>
          {languageMode === 'bilingual' && (
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed max-w-3xl">{lesson.intro.en}</p>
          )}
        </div>
      </div>

      {/* Topic & Activity Illustration Banner */}
      <LessonIllustration lesson={lesson} languageMode={languageMode} />

      {/* Goal & Daily Time Plan */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
        <div className="md:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {languageMode === 'en' ? 'Today’s Goal' : 'Mục tiêu hôm nay'}
            </div>
            <p className="text-base font-semibold text-[#18181B] dark:text-white leading-relaxed">
              {languageMode === 'en' ? lesson.goal.en : lesson.goal.vi}
            </p>
            {languageMode === 'bilingual' && (
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{lesson.goal.en}</p>
            )}
          </div>

          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={onOpenCards}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D8A6B] dark:text-emerald-400 hover:underline whitespace-nowrap"
            >
              <ImageIcon className="w-3.5 h-3.5" />
              <span>
                {languageMode === 'en' ? 'Open Study Cards' : 'Xem thẻ tóm tắt bài này'}
              </span>
            </button>

            {isCompleted && (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#047857] dark:text-emerald-400">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{languageMode === 'en' ? 'Completed' : 'Đã xong bài này'}</span>
              </span>
            )}
          </div>
        </div>

        <div className="md:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span className="font-semibold uppercase tracking-wider">
              {languageMode === 'en' ? 'Study Plan' : 'Phân bổ thời gian'}
            </span>
            <span className="font-mono tabular-nums font-semibold text-[#18181B] dark:text-white">
              {lesson.durationMinutes} {languageMode === 'en' ? 'min' : 'phút'}
            </span>
          </div>
          <ul className="divide-y divide-slate-100 dark:divide-slate-800">
            {lesson.schedule.map((step, i) => (
              <li key={i} className="py-2 flex items-baseline justify-between gap-3 text-sm">
                <span className="text-slate-700 dark:text-slate-300">
                  {languageMode === 'en' ? step.task.en : step.task.vi}
                </span>
                <span className="font-mono tabular-nums text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap shrink-0">
                  {step.minutes}p
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Lesson-specific Coach Feedback (from Error Bank) */}
      {lessonFeedback.length > 0 && (
        <section className="bg-[#ECFDF5]/60 border border-[#A7F3D0] rounded-xl p-5 space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#047857]">
            <BookMarked className="w-4 h-4" />
            <span>
              {languageMode === 'en'
                ? 'Error Bank · Notes for This Lesson'
                : 'Sổ tay lỗi · Điểm cần lưu ý ở bài này'}
            </span>
          </div>
          <div className="space-y-2.5">
            {lessonFeedback.map((fb) => (
              <div
                key={fb.id}
                className="bg-white border border-[#A7F3D0]/80 rounded-lg p-3.5 space-y-1.5 text-xs"
              >
                {fb.learnerMistake && (
                  <div className="text-slate-600">
                    <span className="font-medium text-slate-500">
                      {languageMode === 'en' ? 'To fix:' : 'Điểm cần sửa:'}
                    </span>{' '}
                    <span className="text-[#B91C1C] font-medium">{fb.learnerMistake}</span>
                  </div>
                )}
                {fb.correctedEn && (
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                    <span>→ {fb.correctedEn}</span>
                    <button
                      type="button"
                      onClick={() => speakText(fb.correctedEn, { rate: 1.0 })}
                      title={languageMode === 'en' ? 'Listen' : 'Nghe câu chuẩn'}
                      className="p-1 text-[#10A37F] bg-[#ECFDF5] hover:bg-[#D1FAE5] rounded-md shrink-0"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
                {(fb.explanationVi || fb.explanationEn) && (
                  <p className="text-slate-600 leading-relaxed">
                    {languageMode === 'en'
                      ? fb.explanationEn || fb.explanationVi
                      : fb.explanationVi || fb.explanationEn}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 01. Smart Audio Player */}
      <AudioPlayer lesson={lesson} languageMode={languageMode} />

      {/* 02. Core Vocabulary */}
      <section className="space-y-4">
        <div className="space-y-1">
          <div className="text-xs text-slate-500 dark:text-slate-400">
            {languageMode === 'en'
              ? 'Tap the speaker icon to hear each word and repeat after it'
              : 'Bấm vào hình loa để nghe cách đọc chuẩn rồi nhẩm theo nhé'}
          </div>
          <h2 className="text-2xl font-bold text-[#18181B] dark:text-white">
            01. {languageMode === 'en' ? 'Core Vocabulary' : 'Từ vựng hôm nay'}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {lesson.vocab.map((item) => (
            <div
              key={item.word}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 flex flex-col justify-between gap-3"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-0.5">
                  <div className="text-lg font-bold text-[#18181B] dark:text-white">{item.word}</div>
                  {showIpa && (
                    <div className="text-xs font-mono text-[#0D8A6B] dark:text-emerald-400">
                      {item.ipa}
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  {onToggleSaveWord && (() => {
                    const isSaved = savedWordIds?.has(normalizeWordKey(item.word)) ?? false;
                    return (
                      <button
                        type="button"
                        onClick={() => onToggleSaveWord(item, lesson.id, lesson.weekNumber)}
                        aria-label={isSaved ? `Remove ${item.word} from wordbook` : `Save ${item.word} to wordbook`}
                        title={
                          isSaved
                            ? languageMode === 'en'
                              ? 'Saved in Notebook'
                              : 'Đã lưu trong Sổ từ'
                            : languageMode === 'en'
                              ? 'Save to Notebook'
                              : 'Lưu vào Sổ từ'
                        }
                        className={`p-2 border rounded-xl transition-colors shrink-0 ${
                          isSaved
                            ? 'text-[#047857] dark:text-emerald-300 bg-[#ECFDF5] dark:bg-emerald-950/60 border-[#A7F3D0] dark:border-emerald-800'
                            : 'text-slate-500 dark:text-slate-400 hover:text-[#0D8A6B] bg-slate-50 dark:bg-slate-800 hover:bg-[#ECFDF5] border-slate-200 dark:border-slate-700'
                        }`}
                      >
                        <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                      </button>
                    );
                  })()}
                  <button
                    type="button"
                    onClick={() => speakText(item.word, { rate: 1.0, speaker: 'A' })}
                    aria-label={`Pronounce ${item.word}`}
                    className="p-2 text-slate-600 dark:text-slate-300 hover:text-[#0D8A6B] bg-slate-50 dark:bg-slate-800 hover:bg-[#ECFDF5] border border-slate-200 dark:border-slate-700 rounded-xl transition-colors shrink-0"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="text-sm font-medium text-slate-700 dark:text-slate-200">{item.meaningVi}</div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-start justify-between gap-2">
                <div className="space-y-0.5 text-xs">
                  <p className="text-slate-800 dark:text-slate-100 font-medium">{item.exampleEn}</p>
                  {languageMode !== 'en' && item.exampleVi && (
                    <p className="text-slate-500 dark:text-slate-400">{item.exampleVi}</p>
                  )}
                  {showIpa && <ProsodyGuide text={item.exampleEn} languageMode={languageMode} compact />}
                </div>
                <button
                  type="button"
                  onClick={() => speakText(item.exampleEn, { rate: 1.0, speaker: 'A' })}
                  aria-label={`Hear example: ${item.exampleEn}`}
                  className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-[#047857] dark:text-emerald-300 bg-[#ECFDF5] dark:bg-emerald-950/60 hover:bg-[#D1FAE5] dark:hover:bg-emerald-900/70 border border-[#A7F3D0] dark:border-emerald-800/80 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>{languageMode === 'en' ? 'Listen' : 'Nghe'}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 03. Sentence Patterns */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-[#18181B] dark:text-white">
          02. {languageMode === 'en' ? 'Sentence Patterns' : 'Mẫu câu giao tiếp'}
        </h2>

        <div className="space-y-4">
          {lesson.patterns.map((pattern, idx) => (
            <div key={idx} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-3">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  {pattern.template.trim() !== pattern.exampleEn.trim() && (
                    <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                      {pattern.template}
                    </div>
                  )}
                  <p className="text-lg font-bold text-[#18181B] dark:text-white">{pattern.exampleEn}</p>
                  {languageMode !== 'en' && (
                    <p className="text-sm text-slate-600 dark:text-slate-300">{pattern.exampleVi}</p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => speakText(pattern.exampleEn, { rate: 1.0, speaker: 'A' })}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl transition-colors whitespace-nowrap shrink-0"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>{languageMode === 'en' ? 'Listen' : 'Nghe mẫu'}</span>
                </button>
              </div>

              {showIpa && <ProsodyGuide text={pattern.exampleEn} languageMode={languageMode} />}

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 text-sm text-slate-600 dark:text-slate-300 space-y-1">
                <p>{languageMode === 'en' ? pattern.note.en : pattern.note.vi}</p>
                {languageMode === 'bilingual' && (
                  <p className="text-xs text-slate-500 dark:text-slate-400">{pattern.note.en}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {quickMode ? (
        <div className="bg-[#FFFBEB]/80 dark:bg-amber-950/40 border border-[#FDE68A] dark:border-amber-800/80 rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs font-semibold text-[#B45309] dark:text-amber-300">
              {languageMode === 'en'
                ? '5-Minute Focus Mode · Core Audio, Vocab & Patterns'
                : 'Chế độ học nhanh 5 phút · Đã hoàn thành phần cốt lõi'}
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              {languageMode === 'en'
                ? 'Short on time? Mark today done below to keep your streak, or expand full pronunciation & speaking drills.'
                : 'Hôm nay bận? Bạn có thể bấm Hoàn thành ngay bên dưới để giữ chuỗi ngày học, hoặc mở phần luyện sâu.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setQuickMode(false)}
              className="px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl whitespace-nowrap"
            >
              {languageMode === 'en' ? 'Show Full Practice' : 'Mở phần luyện sâu'}
            </button>
            <button
              type="button"
              onClick={() => onToggleComplete(lesson.id)}
              className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-xl transition-colors whitespace-nowrap ${
                isCompleted
                  ? 'bg-[#ECFDF5] dark:bg-emerald-950/60 text-[#047857] dark:text-emerald-300 border border-[#A7F3D0] dark:border-emerald-800'
                  : 'bg-[#10A37F] text-white hover:bg-[#0D8A6B]'
              }`}
            >
              {isCompleted ? <CheckCircle2 className="w-4 h-4" /> : <Circle className="w-4 h-4" />}
              <span>
                {isCompleted
                  ? languageMode === 'en'
                    ? 'Finished Today’s Lesson'
                    : 'Đã xong bài hôm nay'
                  : languageMode === 'en'
                    ? 'Finish & Keep Streak'
                    : 'Hoàn thành bài hôm nay'}
              </span>
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* 04. Pronunciation Focus */}
          <section className="space-y-4">
        <h2 className="text-2xl font-bold text-[#18181B] dark:text-white">
          03. {languageMode === 'en' ? 'Pronunciation Focus' : 'Chỉnh phát âm trọng tâm'}
        </h2>

        <div className="space-y-4">
          {lesson.pronunciation.map((tip, idx) => (
            <div key={`${tip.target}-${idx}`} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-baseline gap-3">
                  <span className="text-xl font-bold text-[#18181B] dark:text-white">{tip.target}</span>
                  {showIpa && (
                    <span className="text-sm font-mono text-[#0D8A6B] dark:text-emerald-400">
                      {tip.ipa}
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  {tip.practiceWords.map((w) => (
                    <button
                      key={w}
                      type="button"
                      onClick={() => speakText(w, { rate: 1.0, speaker: 'A' })}
                      className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-[#ECFDF5] hover:text-[#0D8A6B] rounded-lg transition-colors whitespace-nowrap"
                    >
                      <Volume2 className="w-3 h-3" />
                      <span>{w}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-[#FFFBEB] dark:bg-amber-950/40 border border-[#FDE68A] dark:border-amber-800/80 rounded-xl p-4 space-y-1">
                  <div className="text-xs font-semibold text-[#B45309] dark:text-amber-300">
                    {languageMode === 'en' ? 'Common Mistake' : 'Lỗi người Việt hay gặp'}
                  </div>
                  <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                    {languageMode === 'en' ? tip.commonMistake.en : tip.commonMistake.vi}
                  </p>
                </div>
                <div className="bg-[#ECFDF5] dark:bg-emerald-950/40 border border-[#A7F3D0] dark:border-emerald-800/80 rounded-xl p-4 space-y-1">
                  <div className="text-xs font-semibold text-[#047857] dark:text-emerald-300">
                    {languageMode === 'en' ? 'How to Fix It' : 'Cách sửa nhanh'}
                  </div>
                  <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                    {languageMode === 'en' ? tip.howToFix.en : tip.howToFix.vi}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Special Interactive Modules (Day 6 Drill, Day 7 Role-Play & Rubric, W13 Blind Listening) */}
      {lesson.speedDrill && (
        <SpeedDrill
          items={lesson.speedDrill}
          pronunciationChecklist={lesson.pronunciation}
          languageMode={languageMode}
          lessonId={lesson.id}
        />
      )}

      {lesson.rolePlay && (
        <RolePlayLab
          scenario={lesson.rolePlay.scenario}
          partnerName={lesson.rolePlay.partnerName}
          learnerRole={lesson.rolePlay.learnerRole}
          lines={lesson.rolePlay.lines}
          languageMode={languageMode}
          lessonId={lesson.id}
        />
      )}

      {lesson.selfAssessment && (
        <SelfAssessmentRubric
          title={lesson.selfAssessment.title}
          criteria={lesson.selfAssessment.criteria}
          languageMode={languageMode}
          lessonId={lesson.id}
        />
      )}

      {lesson.listeningQuiz && (
        <ListeningQuiz
          instruction={lesson.listeningQuiz.instruction}
          items={lesson.listeningQuiz.items}
          languageMode={languageMode}
        />
      )}

      {/* 05. Daily Mission & Voice Practice */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-5">
        <div className="space-y-1">
          <div className="text-xs text-slate-500 dark:text-slate-400">
            {languageMode === 'en'
              ? 'Speaking Practice · Last 3 minutes'
              : 'Thực hành nói · 3 phút cuối bài'}
          </div>
          <h2 className="text-2xl font-bold text-[#18181B] dark:text-white">
            04. {languageMode === 'en' ? 'Try Saying It Yourself' : 'Tự nói & nghe lại giọng mình'}
          </h2>
        </div>

        <ol className="space-y-3">
          {lesson.dailyMission.steps.map((step, idx) => (
            <li key={idx} className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              <span className="font-mono tabular-nums font-semibold text-[#0D8A6B] dark:text-emerald-400 mt-0.5">
                0{idx + 1}.
              </span>
              <div className="space-y-0.5">
                <p>{languageMode === 'en' ? step.en : step.vi}</p>
                {languageMode === 'bilingual' && (
                  <p className="text-xs text-slate-500 dark:text-slate-400">{step.en}</p>
                )}
              </div>
            </li>
          ))}
        </ol>

        <VoiceRecorder
          promptEn={lesson.dailyMission.voicePromptEn}
          promptVi={lesson.dailyMission.voicePromptVi}
          languageMode={languageMode}
          lessonId={lesson.id}
        />

        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
          <span className="text-xs text-slate-600 dark:text-slate-400">
            {languageMode === 'en'
              ? lesson.dailyMission.nextDayTeaser.en
              : lesson.dailyMission.nextDayTeaser.vi}
          </span>
          <button
            type="button"
            onClick={() => onToggleComplete(lesson.id)}
            className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0 ${
              isCompleted
                ? 'bg-[#ECFDF5] dark:bg-emerald-950/60 text-[#047857] dark:text-emerald-300 border border-[#A7F3D0] dark:border-emerald-800 hover:bg-[#D1FAE5]'
                : 'bg-[#10A37F] text-white hover:bg-[#0D8A6B]'
            }`}
          >
            {isCompleted ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                <span>{languageMode === 'en' ? 'Finished Today’s Lesson' : 'Đã xong bài hôm nay'}</span>
              </>
            ) : (
              <>
                <Circle className="w-4 h-4" />
                <span>
                  {nextLesson
                    ? languageMode === 'en'
                      ? 'Finish Lesson & Unlock Next'
                      : 'Hoàn thành bài hôm nay'
                    : languageMode === 'en'
                      ? 'Finish Today’s Lesson'
                      : 'Hoàn thành bài hôm nay'}
                </span>
              </>
            )}
          </button>
        </div>
      </section>
        </>
      )}

      {/* Previous / Next Day Navigation */}
      <nav
        aria-label="Lesson pagination"
        className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2"
      >
        {prevLesson ? (
          <button
            type="button"
            onClick={() => onSelectLesson(prevLesson.id)}
            className="order-2 sm:order-1 group flex items-center gap-3 px-4 py-3 text-left bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 rounded-2xl transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-slate-400 group-hover:text-slate-700 dark:group-hover:text-slate-200 shrink-0 transition-colors" />
            <div className="min-w-0">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                {languageMode === 'en' ? 'Previous Lesson' : 'Bài trước'}
                {' · '}
                {languageMode === 'en'
                  ? `Week ${prevLesson.weekNumber} · Day ${prevLesson.dayNumber}`
                  : `Tuần ${prevLesson.weekNumber} · Ngày ${prevLesson.dayNumber}`}
              </div>
              <div className="text-sm font-medium text-slate-700 dark:text-slate-200 truncate">
                {languageMode === 'en' ? prevLesson.title.en : prevLesson.title.vi}
              </div>
            </div>
          </button>
        ) : (
          <div className="hidden sm:block order-1" />
        )}

        {nextLesson && (
          <button
            type="button"
            onClick={() => {
              if (nextUnlocked) onSelectLesson(nextLesson.id);
            }}
            disabled={!nextUnlocked}
            className={`order-1 sm:order-2 group flex items-center justify-between gap-3 px-5 py-3.5 text-left rounded-2xl transition-colors ${
              nextUnlocked
                ? 'text-white bg-[#10A37F] hover:bg-[#0D8A6B] shadow-sm'
                : 'text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 cursor-not-allowed'
            }`}
          >
            {nextUnlocked ? (
              <>
                <div className="min-w-0">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-emerald-100">
                    {languageMode === 'en' ? 'Next Lesson' : 'Bài tiếp theo'}
                    {' · '}
                    {languageMode === 'en'
                      ? `Week ${nextLesson.weekNumber} · Day ${nextLesson.dayNumber}`
                      : `Tuần ${nextLesson.weekNumber} · Ngày ${nextLesson.dayNumber}`}
                  </div>
                  <div className="text-sm font-bold text-white truncate">
                    {languageMode === 'en' ? nextLesson.title.en : nextLesson.title.vi}
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-white shrink-0 transition-transform group-hover:translate-x-0.5" />
              </>
            ) : (
              <div className="flex items-center gap-2.5">
                <Lock className="w-4 h-4 shrink-0" />
                <div className="min-w-0">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    {languageMode === 'en'
                      ? `Locked · Week ${nextLesson.weekNumber} · Day ${nextLesson.dayNumber}`
                      : `Chưa mở khóa · Tuần ${nextLesson.weekNumber} · Ngày ${nextLesson.dayNumber}`}
                  </div>
                  <div className="text-xs font-medium">
                    {languageMode === 'en'
                      ? `Finish Day ${lesson.dayNumber} above to unlock`
                      : `Bấm "Hoàn thành bài hôm nay" ở trên để mở khóa`}
                  </div>
                </div>
              </div>
            )}
          </button>
        )}
      </nav>

      {/* Tasteful 1-on-1 Live Coaching Invitation Footer */}
      <aside className="bg-slate-900 dark:bg-slate-900 border border-slate-800 text-white rounded-2xl p-6 sm:p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
        <div className="space-y-1.5 max-w-xl">
          <div className="text-xs font-medium text-emerald-400">
            {languageMode === 'en' ? 'Flexible 1-on-1 Coaching' : 'Kèm 1-on-1 linh hoạt'}
          </div>
          <h3 className="text-lg sm:text-xl font-editorial font-semibold text-white">
            {languageMode === 'en'
              ? 'Live pronunciation & speaking practice'
              : 'Sửa phát âm & tập nói trực tiếp cùng Admin'}
          </h3>
          <p className="text-sm text-slate-300 leading-relaxed">
            {languageMode === 'en'
              ? 'Study daily on the app, and book one 60-minute weekly session to refine pronunciation, ending sounds, and real conversation.'
              : 'Tự học hằng ngày trên app, đặt lịch 1 buổi 60 phút mỗi tuần để chỉnh khẩu hình, âm cuối và phản xạ hội thoại.'}
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenCoaching}
          className="px-5 py-2.5 text-sm font-semibold text-slate-900 bg-white hover:bg-slate-100 rounded-xl transition-colors whitespace-nowrap shrink-0"
        >
          {languageMode === 'en' ? 'Book 1-on-1' : 'Đăng ký kèm 1-on-1'}
        </button>
      </aside>
    </article>
  );
};
