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
  onChangeLanguage: (mode: LanguageMode) => void;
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
  onChangeLanguage,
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
  const [quickMode, setQuickMode] = useState(false);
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
      {/* Back link, in-lesson language switcher & unboxed metadata */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackToOverview}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{languageMode === 'en' ? 'Back to Curriculum' : 'Quay lại Lộ trình'}</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setQuickMode((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap ${
                quickMode
                  ? 'bg-[#FFFBEB] border-[#FDE68A] text-[#B45309]'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              <span>
                {quickMode
                  ? languageMode === 'en'
                    ? '5-Min Focus ON'
                    : 'Đang bật: Học nhanh 5p'
                  : languageMode === 'en'
                    ? '5-Min Mode'
                    : 'Chế độ 5 phút'}
              </span>
            </button>

            <div
              role="group"
              aria-label="Language display mode"
              className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg"
            >
              {[
                { id: 'vi' as LanguageMode, label: 'Tiếng Việt' },
                { id: 'bilingual' as LanguageMode, label: 'Song ngữ' },
                { id: 'en' as LanguageMode, label: 'English' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onChangeLanguage(opt.id)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                    languageMode === opt.id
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

        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span className="font-semibold text-[#10A37F]">{lesson.level}</span>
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
                <span className="font-medium text-[#047857]">
                  {languageMode === 'en' ? 'Completed' : 'Đã hoàn thành'}
                </span>
              </>
            )}
          </div>

          <h1 className="text-3xl sm:text-4xl font-semibold text-slate-900 leading-tight">
            {languageMode === 'en' ? lesson.title.en : lesson.title.vi}
          </h1>

          {languageMode === 'bilingual' && (
            <p className="text-lg text-slate-500 font-medium">{lesson.title.en}</p>
          )}

          <p className="text-base text-slate-600 leading-relaxed max-w-3xl">
            {languageMode === 'en' ? lesson.intro.en : lesson.intro.vi}
          </p>
          {languageMode === 'bilingual' && (
            <p className="text-sm text-slate-500 leading-relaxed max-w-3xl">{lesson.intro.en}</p>
          )}
        </div>
      </div>

      {/* Topic & Activity Illustration Banner */}
      <LessonIllustration lesson={lesson} languageMode={languageMode} />

      {/* Goal & Daily Time Plan */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
        <div className="md:col-span-7 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <div className="text-xs font-medium text-slate-500">
              {languageMode === 'en' ? 'Today’s Goal' : 'Mục tiêu hôm nay'}
            </div>
            <p className="text-base font-semibold text-slate-900 leading-relaxed">
              {languageMode === 'en' ? lesson.goal.en : lesson.goal.vi}
            </p>
            {languageMode === 'bilingual' && (
              <p className="text-sm text-slate-500 leading-relaxed">{lesson.goal.en}</p>
            )}
          </div>

          <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={onOpenCards}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#10A37F] hover:underline whitespace-nowrap"
            >
              <ImageIcon className="w-3.5 h-3.5" />
              <span>
                {languageMode === 'en' ? 'Open Review Cards' : 'Xem thẻ tóm tắt bài này'}
              </span>
            </button>

            {isCompleted && (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#047857]">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{languageMode === 'en' ? 'Completed' : 'Đã xong bài này'}</span>
              </span>
            )}
          </div>
        </div>

        <div className="md:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span className="font-medium">
              {languageMode === 'en' ? 'Study Plan' : 'Phân bổ thời gian'}
            </span>
            <span className="font-mono tabular-nums font-semibold text-slate-800">
              {lesson.durationMinutes} {languageMode === 'en' ? 'min' : 'phút'}
            </span>
          </div>
          <ul className="divide-y divide-slate-100">
            {lesson.schedule.map((step, i) => (
              <li key={i} className="py-2 flex items-baseline justify-between gap-3 text-sm">
                <span className="text-slate-700">
                  {languageMode === 'en' ? step.task.en : step.task.vi}
                </span>
                <span className="font-mono tabular-nums text-xs text-slate-500 whitespace-nowrap shrink-0">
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
          <div className="text-xs text-slate-500">
            {languageMode === 'en'
              ? 'Tap the speaker icon to hear each word and repeat after it'
              : 'Bấm vào hình loa để nghe cách đọc chuẩn rồi nhẩm theo nhé'}
          </div>
          <h2 className="text-2xl font-semibold text-slate-900">
            01. {languageMode === 'en' ? 'Core Vocabulary' : 'Từ vựng hôm nay'}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {lesson.vocab.map((item) => (
            <div
              key={item.word}
              className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-3"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-0.5">
                  <div className="text-lg font-semibold text-slate-900">{item.word}</div>
                  <div className="text-xs font-mono text-[#0D8A6B]">{item.ipa}</div>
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
                              ? 'Saved in Wordbook'
                              : 'Đã lưu trong Sổ từ'
                            : languageMode === 'en'
                              ? 'Save to Wordbook'
                              : 'Lưu vào Sổ từ'
                        }
                        className={`p-2 border rounded-lg transition-colors shrink-0 ${
                          isSaved
                            ? 'text-[#047857] bg-[#ECFDF5] border-[#A7F3D0]'
                            : 'text-slate-500 hover:text-[#0D8A6B] bg-slate-50 hover:bg-[#ECFDF5] border-slate-200'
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
                    className="p-2 text-slate-600 hover:text-[#0D8A6B] bg-slate-50 hover:bg-[#ECFDF5] border border-slate-200 rounded-lg transition-colors shrink-0"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="text-sm font-medium text-slate-700">{item.meaningVi}</div>

              <div className="pt-3 border-t border-slate-100 flex items-start justify-between gap-2">
                <div className="space-y-0.5 text-xs">
                  <p className="text-slate-800 font-medium">{item.exampleEn}</p>
                  {languageMode !== 'en' && item.exampleVi && (
                    <p className="text-slate-500">{item.exampleVi}</p>
                  )}
                  <ProsodyGuide text={item.exampleEn} languageMode={languageMode} compact />
                </div>
                <button
                  type="button"
                  onClick={() => speakText(item.exampleEn, { rate: 1.0, speaker: 'A' })}
                  aria-label={`Hear example: ${item.exampleEn}`}
                  className="text-xs font-medium text-slate-500 hover:text-[#0D8A6B] whitespace-nowrap shrink-0"
                >
                  {languageMode === 'en' ? 'Play' : 'Nghe'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 03. Sentence Patterns */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-slate-900">
          02. {languageMode === 'en' ? 'Sentence Patterns' : 'Mẫu câu giao tiếp'}
        </h2>

        <div className="space-y-4">
          {lesson.patterns.map((pattern, idx) => (
            <div key={idx} className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="text-xs font-mono text-slate-500">{pattern.template}</div>
                  <p className="text-lg font-semibold text-slate-900">{pattern.exampleEn}</p>
                  {languageMode !== 'en' && (
                    <p className="text-sm text-slate-600">{pattern.exampleVi}</p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => speakText(pattern.exampleEn, { rate: 1.0, speaker: 'A' })}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>{languageMode === 'en' ? 'Listen' : 'Nghe mẫu'}</span>
                </button>
              </div>

              <ProsodyGuide text={pattern.exampleEn} languageMode={languageMode} />

              <div className="pt-3 border-t border-slate-100 text-sm text-slate-600 space-y-1">
                <p>{languageMode === 'en' ? pattern.note.en : pattern.note.vi}</p>
                {languageMode === 'bilingual' && (
                  <p className="text-xs text-slate-500">{pattern.note.en}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {quickMode ? (
        <div className="bg-[#FFFBEB]/70 border border-[#FDE68A] rounded-xl p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs font-semibold text-[#B45309]">
              {languageMode === 'en'
                ? '5-Minute Focus Mode · Core Audio, Vocab & Patterns'
                : 'Chế độ học nhanh 5 phút · Đã hoàn thành phần cốt lõi'}
            </div>
            <p className="text-xs text-slate-600">
              {languageMode === 'en'
                ? 'Short on time? Mark today done below to keep your streak, or expand full pronunciation & speaking drills.'
                : 'Hôm nay bận? Bạn có thể bấm Hoàn thành ngay bên dưới để giữ chuỗi ngày học, hoặc mở phần luyện sâu.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setQuickMode(false)}
              className="px-3 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg whitespace-nowrap"
            >
              {languageMode === 'en' ? 'Show Full Practice' : 'Mở phần luyện sâu'}
            </button>
            <button
              type="button"
              onClick={() => onToggleComplete(lesson.id)}
              className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                isCompleted
                  ? 'bg-[#ECFDF5] text-[#047857] border border-[#A7F3D0]'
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
        <h2 className="text-2xl font-semibold text-slate-900">
          03. {languageMode === 'en' ? 'Pronunciation Focus' : 'Chỉnh phát âm trọng tâm'}
        </h2>

        <div className="space-y-4">
          {lesson.pronunciation.map((tip, idx) => (
            <div key={`${tip.target}-${idx}`} className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-baseline gap-3">
                  <span className="text-xl font-semibold text-slate-900">{tip.target}</span>
                  <span className="text-sm font-mono text-[#0D8A6B]">{tip.ipa}</span>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  {tip.practiceWords.map((w) => (
                    <button
                      key={w}
                      type="button"
                      onClick={() => speakText(w, { rate: 1.0, speaker: 'A' })}
                      className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-[#ECFDF5] hover:text-[#0D8A6B] rounded-md transition-colors whitespace-nowrap"
                    >
                      <Volume2 className="w-3 h-3" />
                      <span>{w}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-[#FFFBEB] border border-[#FDE68A] rounded-lg p-4 space-y-1">
                  <div className="text-xs font-semibold text-[#B45309]">
                    {languageMode === 'en' ? 'Common Mistake' : 'Lỗi người Việt hay gặp'}
                  </div>
                  <p className="text-sm text-slate-800 leading-relaxed">
                    {languageMode === 'en' ? tip.commonMistake.en : tip.commonMistake.vi}
                  </p>
                </div>
                <div className="bg-[#ECFDF5] border border-[#A7F3D0] rounded-lg p-4 space-y-1">
                  <div className="text-xs font-semibold text-[#047857]">
                    {languageMode === 'en' ? 'How to Fix It' : 'Cách sửa nhanh'}
                  </div>
                  <p className="text-sm text-slate-800 leading-relaxed">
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
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="space-y-1">
          <div className="text-xs text-slate-500">
            {languageMode === 'en'
              ? 'Speaking Practice · Last 3 minutes'
              : 'Thực hành nói · 3 phút cuối bài'}
          </div>
          <h2 className="text-2xl font-semibold text-slate-900">
            04. {languageMode === 'en' ? 'Try Saying It Yourself' : 'Tự nói & nghe lại giọng mình'}
          </h2>
        </div>

        <ol className="space-y-3">
          {lesson.dailyMission.steps.map((step, idx) => (
            <li key={idx} className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed">
              <span className="font-mono tabular-nums font-semibold text-[#0D8A6B] mt-0.5">
                0{idx + 1}.
              </span>
              <div className="space-y-0.5">
                <p>{languageMode === 'en' ? step.en : step.vi}</p>
                {languageMode === 'bilingual' && (
                  <p className="text-xs text-slate-500">{step.en}</p>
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

        <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
          <span className="text-xs text-slate-600">
            {languageMode === 'en'
              ? lesson.dailyMission.nextDayTeaser.en
              : lesson.dailyMission.nextDayTeaser.vi}
          </span>
          <button
            type="button"
            onClick={() => onToggleComplete(lesson.id)}
            className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
              isCompleted
                ? 'bg-[#ECFDF5] text-[#047857] border border-[#A7F3D0] hover:bg-[#D1FAE5]'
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
        className="flex flex-wrap items-center justify-between gap-4 pt-2"
      >
        {prevLesson ? (
          <button
            type="button"
            onClick={() => onSelectLesson(prevLesson.id)}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:border-slate-300 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>
              {prevLesson.weekNumber !== lesson.weekNumber
                ? languageMode === 'en'
                  ? `W${prevLesson.weekNumber} · Day ${prevLesson.dayNumber}`
                  : `Tuần ${prevLesson.weekNumber} · Ngày ${prevLesson.dayNumber}`
                : languageMode === 'en'
                  ? `Day ${prevLesson.dayNumber}`
                  : `Ngày ${prevLesson.dayNumber}`}
              :{' '}
              {languageMode === 'en' ? prevLesson.title.en : prevLesson.title.vi}
            </span>
          </button>
        ) : (
          <div />
        )}

        {nextLesson && (
          <button
            type="button"
            onClick={() => {
              if (nextUnlocked) onSelectLesson(nextLesson.id);
            }}
            disabled={!nextUnlocked}
            className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg transition-colors ${
              nextUnlocked
                ? 'text-white bg-[#10A37F] hover:bg-[#0D8A6B]'
                : 'text-slate-500 bg-slate-100 border border-slate-200 cursor-not-allowed'
            }`}
          >
            {nextUnlocked ? (
              <>
                <span>
                  {nextLesson.weekNumber !== lesson.weekNumber
                    ? languageMode === 'en'
                      ? `W${nextLesson.weekNumber} · Day ${nextLesson.dayNumber}`
                      : `Tuần ${nextLesson.weekNumber} · Ngày ${nextLesson.dayNumber}`
                    : languageMode === 'en'
                      ? `Day ${nextLesson.dayNumber}`
                      : `Ngày ${nextLesson.dayNumber}`}
                  :{' '}
                  {languageMode === 'en' ? nextLesson.title.en : nextLesson.title.vi}
                </span>
                <ArrowRight className="w-4 h-4" />
              </>
            ) : (
              <>
                <Lock className="w-3.5 h-3.5" />
                <span>
                  {languageMode === 'en'
                    ? `Finish Day ${lesson.dayNumber} above to unlock Day ${nextLesson.dayNumber}`
                    : `Hoàn thành bài Ngày ${lesson.dayNumber} ở trên để mở khóa Ngày ${nextLesson.dayNumber}`}
                </span>
              </>
            )}
          </button>
        )}
      </nav>

      {/* Tasteful 1-on-1 Live Coaching Invitation Footer */}
      <aside className="bg-slate-900 text-white rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1.5 max-w-xl">
          <div className="text-xs text-slate-400">
            Escapeless · {languageMode === 'en' ? 'Optional 1-on-1 Coaching' : 'Kèm sửa phát âm 1-on-1'}
          </div>
          <h3 className="text-xl font-editorial font-semibold text-white">
            {languageMode === 'en'
              ? 'Want someone to coach your pronunciation & speaking each weekend?'
              : 'Muốn có người kèm sửa phát âm và tập nói cùng bạn mỗi cuối tuần?'}
          </h3>
          <p className="text-sm text-slate-300 leading-relaxed">
            {languageMode === 'en'
              ? 'You can study every daily lesson at your own pace. Whenever you want direct feedback on sounds and real conversation, book a friendly 1-on-1 session.'
              : 'Bạn cứ thoải mái tự học hết các bài hằng ngày. Khi nào muốn được chỉnh trực tiếp khẩu hình, âm cuối và tập hội thoại 1-on-1 cuối tuần, mình luôn sẵn sàng đồng hành.'}
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenCoaching}
          className="px-5 py-2.5 text-sm font-semibold text-slate-900 bg-white hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0"
        >
          {languageMode === 'en' ? 'Learn about 1-on-1' : 'Tìm hiểu học 1-on-1'}
        </button>
      </aside>
    </article>
  );
};
