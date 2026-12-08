import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Lock,
  CheckCircle2,
  Headphones,
  Unlock,
  UserCheck,
  LogIn,
  Loader2,
  Compass,
  ChevronDown,
  ChevronUp,
  BookMarked,
  Volume2,
  Flame,
  Search,
  X,
  Award,
} from 'lucide-react';
import { User } from 'firebase/auth';
import { CefrStage, LanguageMode, LessonDay, WeekSyllabusItem } from '../types/curriculum';
import { PlacementResult } from '../data/placementTest';
import {
  TOTAL_PUBLISHED_LESSONS,
  getFirstLessonIdForWeek,
  getLessonId,
  parseLessonId,
} from '../data/curriculum';
import { ErrorBankEntry } from '../lib/firebase';
import { LESSON_PHOTO_URLS } from '../data/lessonPhotos';
import { getWeekTheme } from './LessonIllustration';
import { speakText } from '../utils/speech';

interface CurriculumOverviewProps {
  lessons: LessonDay[];
  loadingWeek?: boolean;
  onEnsureWeekLoaded?: (weekNumber: number) => void;
  syllabus: WeekSyllabusItem[];
  cefrStages: CefrStage[];
  selectedLessonId: string;
  languageMode: LanguageMode;
  onChangeLanguage: (mode: LanguageMode) => void;
  completedIds: string[];
  previewAllUnlocked: boolean;
  onTogglePreviewAll: () => void;
  isLessonUnlocked: (lesson: LessonDay) => boolean;
  onOpenLesson: (id: string) => void;
  user: User | null;
  syncingCloud: boolean;
  onSignIn: () => void;
  placementResult: PlacementResult | null;
  onOpenPlacement: () => void;
  onOpenCheckpoint?: () => void;
  earnedBadgeCount?: number;
  onOpenCoaching: () => void;
  errorBankEntries?: ErrorBankEntry[];
  streak?: number;
  studiedToday?: boolean;
  onCompleteQuickReview?: () => void;
}

export const CurriculumOverview: React.FC<CurriculumOverviewProps> = ({
  lessons,
  loadingWeek = false,
  onEnsureWeekLoaded,
  syllabus,
  cefrStages,
  selectedLessonId,
  languageMode,
  onChangeLanguage,
  completedIds,
  previewAllUnlocked,
  onTogglePreviewAll,
  isLessonUnlocked,
  onOpenLesson,
  user,
  syncingCloud,
  onSignIn,
  placementResult,
  onOpenPlacement,
  onOpenCheckpoint,
  earnedBadgeCount = 0,
  errorBankEntries = [],
  streak = 0,
  studiedToday = false,
  onCompleteQuickReview,
}) => {
  const publishedWeeks = useMemo(
    () => syllabus.filter((w) => w.status === 'published'),
    [syllabus]
  );
  const upcomingA1Weeks = useMemo(
    () => syllabus.filter((w) => w.status === 'upcoming'),
    [syllabus]
  );
  const upcomingCefrStages = useMemo(
    () => cefrStages.filter((s) => s.publishedWeekCount === 0),
    [cefrStages]
  );

  // Pick initial week: placement recommended week (if published) -> selected lesson's week -> Week 1
  const initialWeek = useMemo(() => {
    if (
      placementResult &&
      publishedWeeks.some((w) => w.weekNumber === placementResult.recommendedWeek)
    ) {
      return placementResult.recommendedWeek;
    }
    const parsed = parseLessonId(selectedLessonId);
    if (parsed && publishedWeeks.some((w) => w.weekNumber === parsed.weekNumber)) {
      return parsed.weekNumber;
    }
    return 1;
  }, [placementResult, publishedWeeks, selectedLessonId]);

  const [selectedWeek, setSelectedWeek] = useState<number>(initialWeek);
  const [weekFilter, setWeekFilter] = useState<'all' | 'a0' | 'a1' | 'a2' | 'b1' | 'b2' | 'c1' | 'c2' | 'checkpoint'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [jumpWeekInput, setJumpWeekInput] = useState<string>('');
  const [visibleLimit, setVisibleLimit] = useState<number>(24);
  const [showUpcoming, setShowUpcoming] = useState<boolean>(false);

  // Ensure the selected week's CEFR stage chunk is loaded on demand
  useEffect(() => {
    onEnsureWeekLoaded?.(selectedWeek);
  }, [selectedWeek, onEnsureWeekLoaded]);

  // Reset pagination when filter or search changes
  useEffect(() => {
    setVisibleLimit(24);
  }, [weekFilter, searchQuery]);

  const maxPublishedWeek = useMemo(
    () => publishedWeeks.reduce((max, w) => (w.weekNumber > max ? w.weekNumber : max), 1),
    [publishedWeeks]
  );

  const handleJumpToWeek = (weekNum: number, scrollToDays = true) => {
    const clamped = Math.max(1, Math.min(maxPublishedWeek, Math.round(weekNum)));
    setSelectedWeek(clamped);
    onEnsureWeekLoaded?.(clamped);
    if (scrollToDays) {
      window.setTimeout(() => {
        document
          .getElementById('week-days-panel')
          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 80);
    }
  };

  // Sync active week when placement test updates
  useEffect(() => {
    if (
      placementResult &&
      publishedWeeks.some((w) => w.weekNumber === placementResult.recommendedWeek)
    ) {
      setSelectedWeek(placementResult.recommendedWeek);
    }
  }, [placementResult, publishedWeeks]);

  const CHECKPOINT_WEEKS = new Set([9, 12, 19, 25, 31, 36, 46, 56, 66, 76, 86, 96, 106, 116, 126, 136, 146, 156, 166, 176, 186, 196, 206, 216, 226, 236, 246, 256, 266, 276, 286]);
  const filteredWeeks = useMemo(() => {
    let base = publishedWeeks;
    if (weekFilter === 'a0') base = publishedWeeks.filter((w) => w.weekNumber <= 12);
    else if (weekFilter === 'a1') base = publishedWeeks.filter((w) => w.weekNumber >= 13 && w.weekNumber <= 36);
    else if (weekFilter === 'a2') base = publishedWeeks.filter((w) => w.weekNumber >= 37 && w.weekNumber <= 86);
    else if (weekFilter === 'b1') base = publishedWeeks.filter((w) => w.weekNumber >= 87 && w.weekNumber <= 176);
    else if (weekFilter === 'b2') base = publishedWeeks.filter((w) => w.weekNumber >= 177 && w.weekNumber <= 286);
    else if (weekFilter === 'c1') base = publishedWeeks.filter((w) => w.weekNumber >= 287 && w.weekNumber <= 421);
    else if (weekFilter === 'c2') base = publishedWeeks.filter((w) => w.weekNumber >= 422 && w.weekNumber <= 596);
    else if (weekFilter === 'checkpoint') {
      base = publishedWeeks.filter(
        (w) =>
          CHECKPOINT_WEEKS.has(w.weekNumber) ||
          w.title.en.includes('Checkpoint') ||
          w.title.en.includes('Graduation')
      );
    }

    const q = searchQuery.trim().toLowerCase();
    if (!q) return base;
    const numeric = Number(q.replace(/^(tuần|tuan|week|w)\s*/i, ''));
    return base.filter((w) => {
      if (Number.isInteger(numeric) && numeric > 0 && w.weekNumber === numeric) return true;
      return (
        w.title.vi.toLowerCase().includes(q) ||
        w.title.en.toLowerCase().includes(q) ||
        w.focus.vi.toLowerCase().includes(q) ||
        w.focus.en.toLowerCase().includes(q) ||
        w.level.toLowerCase().includes(q)
      );
    });
  }, [publishedWeeks, weekFilter, searchQuery]);

  const displayedWeeks = useMemo(() => {
    if (searchQuery.trim()) return filteredWeeks;
    return filteredWeeks.slice(0, visibleLimit);
  }, [filteredWeeks, searchQuery, visibleLimit]);

  const selectedWeekMeta =
    publishedWeeks.find((w) => w.weekNumber === selectedWeek) || publishedWeeks[0];

  const activeWeekLessons = useMemo(
    () =>
      lessons
        .filter((l) => l.weekNumber === selectedWeek)
        .sort((a, b) => a.dayNumber - b.dayNumber),
    [lessons, selectedWeek]
  );

  const completedInActiveWeek = useMemo(() => {
    let count = 0;
    for (let d = 1; d <= 7; d += 1) {
      if (completedIds.includes(getLessonId(selectedWeek, d))) count += 1;
    }
    return count;
  }, [completedIds, selectedWeek]);

  const weekProgressMap = useMemo(() => {
    const counts: Record<number, number> = {};
    for (const id of completedIds) {
      const parsed = parseLessonId(id);
      if (parsed) {
        counts[parsed.weekNumber] = (counts[parsed.weekNumber] || 0) + 1;
      }
    }
    return counts;
  }, [completedIds]);

  const nextActiveLesson = useMemo(() => {
    const inSelected = activeWeekLessons.find(
      (l) => isLessonUnlocked(l) && !completedIds.includes(l.id)
    );
    if (inSelected) return inSelected;
    if (activeWeekLessons.length > 0) return activeWeekLessons[0];
    return lessons[0];
  }, [activeWeekLessons, isLessonUnlocked, completedIds, lessons]);

  const firstName = user?.displayName?.split(' ')[0] || 'bạn';
  const totalPublishedLessons = TOTAL_PUBLISHED_LESSONS;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-12">
      {/* Hero Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span className="font-semibold text-[#10A37F]">Tiếng Anh từ con số 0</span>
              <span aria-hidden="true">·</span>
              <span>{publishedWeeks.length} tuần đã mở (A0 → B2)</span>
              <span aria-hidden="true">·</span>
              <span>Song ngữ Anh–Việt</span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-semibold text-slate-900 leading-[1.14] tracking-tight">
              {languageMode === 'en'
                ? '20 minutes a day to speak English from zero.'
                : 'Mỗi ngày 20 phút, nói tiếng Anh tự nhiên từ con số 0.'}
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              {languageMode === 'en'
                ? 'Follow a clear weekly path from A0 to C2. Listen to natural American voices, speak out loud, and finish each day to unlock the next.'
                : 'Học chậm mà chắc theo từng tuần từ A0 lên A1 và các bậc tiếp theo. Bạn cứ nghe giọng mẫu, nói to theo từng câu, rồi đánh dấu xong bài hôm nay để mở tiếp ngày sau nhé.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onOpenLesson(nextActiveLesson.id)}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#10A37F] hover:bg-[#0D8A6B] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <span>
                {languageMode === 'en'
                  ? `Start Week ${nextActiveLesson.weekNumber} · Day ${nextActiveLesson.dayNumber}`
                  : `Vào học Tuần ${nextActiveLesson.weekNumber} · Ngày ${nextActiveLesson.dayNumber}`}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onOpenPlacement}
              className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-slate-800 bg-white border border-slate-200 hover:border-[#10A37F] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <Compass className="w-4 h-4 text-[#10A37F]" />
              <span>
                {placementResult
                  ? languageMode === 'en'
                    ? `Placed: Week ${placementResult.recommendedWeek} · Retake`
                    : `Gợi ý: Tuần ${placementResult.recommendedWeek} · Làm lại test`
                  : languageMode === 'en'
                    ? 'Free Placement Test (3 min)'
                    : 'Test đầu vào miễn phí (3 phút)'}
              </span>
            </button>

            {onOpenCheckpoint && (
              <button
                type="button"
                onClick={onOpenCheckpoint}
                className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-slate-800 bg-white border border-slate-200 hover:border-[#10A37F] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <Award className="w-4 h-4 text-[#10A37F]" />
                <span>
                  {languageMode === 'en'
                    ? `Checkpoint Exam (8m)${earnedBadgeCount > 0 ? ` · ${earnedBadgeCount}` : ''}`
                    : `Thi Checkpoint (8p)${earnedBadgeCount > 0 ? ` · ${earnedBadgeCount} huy hiệu` : ''}`}
                </span>
              </button>
            )}
          </div>
        </div>

        {/* Right Featured Next Lesson Card */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>
                {user
                  ? languageMode === 'en'
                    ? `Welcome back, ${firstName}`
                    : `Bài học hôm nay của ${firstName}`
                  : languageMode === 'en'
                    ? 'Start Here Today'
                    : 'Bài học dành cho hôm nay'}
              </span>
              <span className="font-mono tabular-nums">
                Week {nextActiveLesson.weekNumber} · Day {nextActiveLesson.dayNumber} ·{' '}
                {nextActiveLesson.durationMinutes}p
              </span>
            </div>

            <div className="space-y-1">
              <h2 className="text-2xl font-semibold text-slate-900">
                {languageMode === 'en' ? nextActiveLesson.title.en : nextActiveLesson.title.vi}
              </h2>
              {languageMode === 'bilingual' && (
                <p className="text-sm text-slate-500">{nextActiveLesson.title.en}</p>
              )}
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">
              {languageMode === 'en' ? nextActiveLesson.goal.en : nextActiveLesson.goal.vi}
            </p>
          </div>

          <div className="space-y-3 pt-4 border-t border-slate-100">
            <div className="flex items-center justify-between text-xs text-slate-600">
              <span className="inline-flex items-center gap-1.5 font-medium text-slate-700">
                <Headphones className="w-3.5 h-3.5 text-[#10A37F]" />
                {languageMode === 'en' ? 'With US voice audio' : 'Kèm bài nghe giọng Mỹ'}
              </span>
              <span className="font-mono tabular-nums">
                {nextActiveLesson.vocab.length} {languageMode === 'en' ? 'key words' : 'từ cốt lõi'}
              </span>
            </div>

            <button
              type="button"
              onClick={() => onOpenLesson(nextActiveLesson.id)}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
            >
              <span>{languageMode === 'en' ? 'Open Today’s Lesson' : 'Vào học bài này ngay'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* Clean 4-column Learner Progress Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-1">
          <div className="text-xs text-slate-500">
            {languageMode === 'en' ? `Week ${selectedWeek} Progress` : `Tiến độ Tuần ${selectedWeek}`}
          </div>
          <div className="text-2xl font-mono tabular-nums font-semibold text-slate-900">
            {completedInActiveWeek}/7
          </div>
          <div className="text-xs text-slate-500">
            {languageMode === 'en' ? 'days completed' : 'ngày đã hoàn thành'}
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-1">
          <div className="text-xs text-slate-500">
            {languageMode === 'en' ? 'Total Completed' : 'Tổng bài đã xong'}
          </div>
          <div className="text-2xl font-mono tabular-nums font-semibold text-slate-900">
            {completedIds.length}/{totalPublishedLessons}
          </div>
          <div className="text-xs text-slate-500">
            {languageMode === 'en'
              ? `${publishedWeeks.length} weeks live now`
              : `${publishedWeeks.length} tuần đang mở học`}
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-1">
          <div className="text-xs text-slate-500">
            {languageMode === 'en' ? 'Daily Rhythm' : 'Nhịp học mỗi ngày'}
          </div>
          <div className="text-2xl font-mono tabular-nums font-semibold text-slate-900">
            {selectedWeek >= 13 ? '30p' : '20–25p'}
          </div>
          <div className="text-xs text-slate-500">
            {languageMode === 'en' ? 'Listen · Shadow · Speak' : 'Nghe mẫu · Nhại theo · Tự nói'}
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-1">
          <div className="text-xs text-slate-500">
            {languageMode === 'en' ? 'Your Progress' : 'Lưu bài đang học'}
          </div>
          <div className="text-2xl font-semibold text-slate-900">
            {user
              ? syncingCloud
                ? languageMode === 'en'
                  ? 'Saving…'
                  : 'Đang lưu…'
                : languageMode === 'en'
                  ? 'Saved'
                  : 'Đã lưu'
              : languageMode === 'en'
                ? 'Guest'
                : 'Học thử'}
          </div>
          <div className="text-xs text-slate-500">
            {user
              ? languageMode === 'en'
                ? 'Synced across your devices'
                : 'Mở điện thoại hay máy tính đều còn'
              : languageMode === 'en'
                ? 'Sign in free to keep progress'
                : 'Đăng nhập để giữ nguyên tiến độ'}
          </div>
        </div>
      </section>

      {/* Learner Preferences Bar */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-xs font-medium text-slate-500">
            {languageMode === 'en' ? 'Reading view:' : 'Cách hiển thị:'}
          </span>
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
            {[
              { id: 'bilingual' as LanguageMode, label: 'Song ngữ Anh–Việt' },
              { id: 'vi' as LanguageMode, label: 'Tiếng Việt' },
              { id: 'en' as LanguageMode, label: 'English' },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => onChangeLanguage(opt.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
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

        <div className="flex flex-wrap items-center gap-4">
          {user ? (
            <div className="inline-flex items-center gap-1.5 text-xs text-[#047857] font-medium">
              {syncingCloud ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <UserCheck className="w-3.5 h-3.5" />
              )}
              <span>
                {languageMode === 'en'
                  ? `Hi ${firstName}, your progress is saved automatically`
                  : `Chào ${firstName}, bài học của bạn đang được lưu tự động`}
              </span>
            </div>
          ) : (
            <button
              type="button"
              onClick={onSignIn}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#10A37F] hover:underline whitespace-nowrap"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>
                {languageMode === 'en'
                  ? 'Sign up / Sign in free to save your progress'
                  : 'Đăng ký / Đăng nhập miễn phí để không mất tiến độ'}
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={onTogglePreviewAll}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
              previewAllUnlocked
                ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46]'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            {previewAllUnlocked ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
            <span>
              {previewAllUnlocked
                ? languageMode === 'en'
                  ? 'All days unlocked'
                  : 'Đang mở xem trước tất cả'
                : languageMode === 'en'
                  ? 'Unlock day by day'
                  : 'Mở từng ngày theo tiến độ'}
            </span>
          </button>
        </div>
      </section>

      {/* Low-friction Daily Habit: Streak + 5-Minute Micro-Review */}
      {(() => {
        const lastCompletedId =
          completedIds.length > 0 ? completedIds[completedIds.length - 1] : selectedLessonId;
        const reviewLesson =
          lessons.find((l) => l.id === lastCompletedId) ||
          lessons.find((l) => l.id === selectedLessonId) ||
          lessons[0];
        const reviewWords = reviewLesson ? reviewLesson.vocab.slice(0, 3) : [];

        return (
          <section className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-2 min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-[#FFFBEB] border border-[#FDE68A] text-[#B45309]">
                  <Flame className="w-3.5 h-3.5 fill-current" />
                  <span>
                    {streak > 0
                      ? languageMode === 'en'
                        ? `${streak}-day streak`
                        : `Chuỗi ${streak} ngày`
                      : languageMode === 'en'
                        ? 'Start Day 1 streak'
                        : 'Bắt đầu chuỗi ngày 1'}
                  </span>
                </span>
                <span className="text-xs font-medium text-slate-600">
                  {studiedToday
                    ? languageMode === 'en'
                      ? 'Today’s habit locked in ✓'
                      : 'Đã giữ nhịp học hôm nay ✓'
                    : languageMode === 'en'
                      ? 'Busy today? Tap 3 words below for a 2-min win'
                      : 'Bận rộn? Nghe nhanh 3 từ dưới đây để giữ nhịp 2 phút'}
                </span>
              </div>

              {reviewWords.length > 0 && (
                <div className="flex flex-wrap items-center gap-2 pt-0.5">
                  <span className="text-xs text-slate-400 font-mono">
                    W{reviewLesson.weekNumber}·D{reviewLesson.dayNumber}:
                  </span>
                  {reviewWords.map((item) => (
                    <button
                      key={item.word}
                      type="button"
                      onClick={() => speakText(item.word, { rate: 1.0 })}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-50 hover:bg-[#ECFDF5] border border-slate-200 hover:border-[#A7F3D0] text-xs transition-colors"
                    >
                      <Volume2 className="w-3 h-3 text-[#10A37F] shrink-0" />
                      <span className="font-semibold text-slate-800">{item.word}</span>
                      {languageMode !== 'en' && (
                        <span className="text-slate-500">· {item.meaningVi}</span>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {onCompleteQuickReview && !studiedToday && (
                <button
                  type="button"
                  onClick={onCompleteQuickReview}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#047857] bg-[#ECFDF5] border border-[#A7F3D0] hover:bg-[#D1FAE5] rounded-lg transition-colors whitespace-nowrap"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{languageMode === 'en' ? 'Done 2-min review' : 'Đã ôn nhanh 2 phút'}</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => onOpenLesson(nextActiveLesson?.id || selectedLessonId)}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#10A37F] hover:bg-[#0D8A6B] rounded-lg transition-colors whitespace-nowrap"
              >
                <span>{languageMode === 'en' ? 'Open Today’s Lesson' : 'Vào bài hôm nay'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </section>
        );
      })()}

      {/* Personal Error Bank (Teacher / AI Feedback accumulated across lessons) */}
      {user && errorBankEntries.length > 0 && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <BookMarked className="w-4 h-4 text-[#10A37F]" />
              <h2 className="text-lg font-semibold text-slate-900">
                {languageMode === 'en'
                  ? `Personal Error Bank (${errorBankEntries.length})`
                  : `Sổ tay lỗi cá nhân · Error Bank (${errorBankEntries.length})`}
              </h2>
            </div>
            <span className="text-xs text-slate-500">
              {languageMode === 'en'
                ? 'Accumulated notes by Week & Day'
                : 'Tích lũy theo từng tuần & ngày học'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {errorBankEntries.map((eb) => {
              const ebLesson = lessons.find((l) => l.id === eb.lessonId);
              return (
                <div
                  key={eb.id}
                  className="bg-white border border-slate-200 rounded-xl p-4 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <button
                      type="button"
                      onClick={() => onOpenLesson(eb.lessonId)}
                      className="font-mono font-semibold text-[#047857] hover:underline"
                    >
                      {ebLesson
                        ? languageMode === 'en'
                          ? `Week ${ebLesson.weekNumber} · Day ${ebLesson.dayNumber}`
                          : `Tuần ${ebLesson.weekNumber} · Ngày ${ebLesson.dayNumber}`
                        : eb.lessonId}
                    </button>
                    <span className="text-slate-400">
                      {eb.day} · {eb.category}
                    </span>
                  </div>
                  {eb.learnerMistake && (
                    <div className="text-xs text-slate-600">
                      <span className="font-medium text-slate-500">
                        {languageMode === 'en' ? 'To fix:' : 'Điểm cần sửa:'}
                      </span>{' '}
                      <span className="text-[#B91C1C] font-medium">{eb.learnerMistake}</span>
                    </div>
                  )}
                  {eb.correctedEn && (
                    <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                      <span>→ {eb.correctedEn}</span>
                      <button
                        type="button"
                        onClick={() => speakText(eb.correctedEn, { rate: 1.0 })}
                        title={languageMode === 'en' ? 'Listen' : 'Nghe câu chuẩn'}
                        className="p-1 text-[#10A37F] bg-[#ECFDF5] hover:bg-[#D1FAE5] rounded-md shrink-0"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                  {(eb.explanationVi || eb.explanationEn) && (
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {languageMode === 'en'
                        ? eb.explanationEn || eb.explanationVi
                        : eb.explanationVi || eb.explanationEn}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Active Week Explorer (Weeks 1–25 Published) */}
      <section id="active-week" className="space-y-6">
        <div className="space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            {languageMode === 'en'
              ? `Choose your week (${publishedWeeks.length} live weeks)`
              : `Chọn tuần học (Tuần 1 – Tuần ${publishedWeeks.length})`}
          </h2>
          <p className="text-sm text-slate-600 max-w-2xl">
            {languageMode === 'en'
              ? `Full ${publishedWeeks.length} weeks (${totalPublishedLessons} daily lessons) across A0 to B2 ready to study with natural AI voices, stress & linking guides.`
              : `Trọn bộ ${publishedWeeks.length} tuần (${totalPublishedLessons} bài học từng ngày) từ A0 đến B2 sẵn sàng với giọng đọc tự nhiên, hướng dẫn nhấn âm & nối âm.`}
          </p>

          {/* Search + Jump to Week + Grouped Stage Selector (fast on mobile) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5 pt-2">
            <div className="md:col-span-5 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  languageMode === 'en'
                    ? 'Search topic or week (e.g. meeting, travel, 120)…'
                    : 'Tìm chủ đề hoặc số tuần (vd: họp, du lịch, 120)…'
                }
                className="w-full pl-9 pr-8 py-2 text-xs bg-white border border-slate-200 rounded-lg text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#10A37F]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                const cleaned = jumpWeekInput.replace(/[^\d]/g, '');
                const num = Number.parseInt(cleaned, 10);
                if (Number.isFinite(num) && num >= 1) {
                  handleJumpToWeek(num, true);
                  setJumpWeekInput('');
                }
              }}
              className="md:col-span-3 flex items-center gap-1.5"
            >
              <input
                type="text"
                inputMode="numeric"
                value={jumpWeekInput}
                onChange={(e) => setJumpWeekInput(e.target.value.replace(/[^\d]/g, ''))}
                placeholder={
                  languageMode === 'en'
                    ? `Jump week (1–${maxPublishedWeek})`
                    : `Nhảy tuần (1–${maxPublishedWeek})`
                }
                className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#10A37F]"
              />
              <button
                type="submit"
                className="px-3 py-2 text-xs font-semibold text-white bg-[#10A37F] hover:bg-[#0D8A6B] rounded-lg whitespace-nowrap shrink-0 transition-colors"
              >
                {languageMode === 'en' ? 'Go' : 'Mở'}
              </button>
            </form>

            <div className="md:col-span-4">
              <select
                aria-label={languageMode === 'en' ? 'Quick select week by stage' : 'Chọn nhanh tuần theo chặng'}
                value={selectedWeek}
                onChange={(e) => handleJumpToWeek(Number(e.target.value), true)}
                className="w-full px-3 py-2 text-xs font-medium bg-white border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-[#10A37F]"
              >
                {cefrStages
                  .filter((s) => s.publishedWeekCount > 0)
                  .map((stage) => (
                    <optgroup
                      key={stage.id}
                      label={`${stage.code} · ${languageMode === 'en' ? `Weeks ${stage.weekStart}–${stage.weekEnd}` : `Tuần ${stage.weekStart}–${stage.weekEnd}`}`}
                    >
                      {publishedWeeks
                        .filter(
                          (w) =>
                            w.weekNumber >= stage.weekStart && w.weekNumber <= stage.weekEnd
                        )
                        .map((w) => (
                          <option key={w.weekNumber} value={w.weekNumber}>
                            {languageMode === 'en'
                              ? `W${w.weekNumber} — ${w.title.en}`
                              : `Tuần ${w.weekNumber} — ${w.title.vi}`}
                          </option>
                        ))}
                    </optgroup>
                  ))}
              </select>
            </div>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            {[
              { id: 'all' as const, vi: `Tất cả (${publishedWeeks.length})`, en: `All (${publishedWeeks.length})` },
              { id: 'a0' as const, vi: 'A0 · Tuần 1–12', en: 'A0 · W1–12' },
              { id: 'a1' as const, vi: 'A1 · Tuần 13–36', en: 'A1 · W13–36' },
              { id: 'a2' as const, vi: 'A1→A2 · Tuần 37–86', en: 'A1→A2 · W37–86' },
              { id: 'b1' as const, vi: 'A2→B1 · Tuần 87–176', en: 'A2→B1 · W87–176' },
              { id: 'b2' as const, vi: 'B1→B2 · Tuần 177–286', en: 'B1→B2 · W177–286' },
              { id: 'c1' as const, vi: 'B2→C1 · Tuần 287–421', en: 'B2→C1 · W287–421' },
              { id: 'c2' as const, vi: 'C1→C2 · Tuần 422–596', en: 'C1→C2 · W422–596' },
              { id: 'checkpoint' as const, vi: 'Checkpoint', en: 'Checkpoint' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setWeekFilter(tab.id)}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-full border transition-colors whitespace-nowrap ${
                  weekFilter === tab.id
                    ? 'bg-slate-900 border-slate-900 text-white'
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                {languageMode === 'en' ? tab.en : tab.vi}
              </button>
            ))}
          </div>
        </div>

        {/* 2-Column Visual Week Cards */}
        {displayedWeeks.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center text-sm text-slate-500">
            {languageMode === 'en'
              ? 'No matching weeks found. Try another keyword or clear the filter.'
              : 'Không tìm thấy tuần phù hợp. Bạn thử từ khóa khác hoặc xóa bộ lọc nhé.'}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {displayedWeeks.map((week) => {
              const doneCount = weekProgressMap[week.weekNumber] || 0;
              const isSelected = week.weekNumber === selectedWeek;
              const isRecommended = placementResult?.recommendedWeek === week.weekNumber;
              const theme = getWeekTheme(week.weekNumber);
              const firstLessonId = getFirstLessonIdForWeek(week.weekNumber);
              const cardPhoto =
                LESSON_PHOTO_URLS[firstLessonId] ||
                `/assets/lessons/${theme.key}.jpg`;
              let nextDayId = firstLessonId;
              for (let d = 1; d <= 7; d += 1) {
                const candidateId = getLessonId(week.weekNumber, d);
                if (!completedIds.includes(candidateId)) {
                  nextDayId = candidateId;
                  break;
                }
              }

              return (
                <div
                  key={week.weekNumber}
                  onClick={() => handleJumpToWeek(week.weekNumber, true)}
                  className={`group cursor-pointer bg-white rounded-2xl border overflow-hidden transition-all hover:shadow-md ${
                    isSelected
                      ? 'border-[#10A37F] ring-2 ring-[#10A37F]/20'
                      : isRecommended
                        ? 'border-[#10A37F]/60'
                        : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {/* Card Top Image */}
                  <div className="relative h-40 w-full overflow-hidden bg-slate-100">
                    <img
                      src={cardPhoto}
                      alt={languageMode === 'en' ? week.title.en : week.title.vi}
                      onError={(e) => {
                        const img = e.currentTarget;
                        const fallback = `/assets/lessons/${theme.key}.jpg`;
                        if (!img.src.endsWith(fallback)) img.src = fallback;
                      }}
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                      loading="lazy"
                    />
                    {isRecommended && (
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-semibold bg-[#10A37F] text-white shadow-xs">
                        {languageMode === 'en' ? 'Recommended Start' : 'Gợi ý bắt đầu'}
                      </span>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="p-5 space-y-3">
                    <div className="space-y-1">
                      <div className="text-xs font-semibold text-[#10A37F]">
                        {languageMode === 'en' ? `Week ${week.weekNumber}` : `Tuần ${week.weekNumber}`} ·{' '}
                        <span className="text-slate-400 font-medium">{week.level}</span>
                      </div>
                      <h3 className="text-lg font-bold text-slate-900 leading-snug">
                        {languageMode === 'en' ? week.title.en : week.title.vi}
                      </h3>
                      {languageMode === 'bilingual' && (
                        <div className="text-xs text-slate-400">{week.title.en}</div>
                      )}
                      <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed pt-0.5">
                        {languageMode === 'en' ? week.focus.en : week.focus.vi}
                      </p>
                    </div>

                    {/* 7-Segment Day Progress Bar */}
                    <div className="grid grid-cols-7 gap-1 pt-1">
                      {Array.from({ length: 7 }).map((_, idx) => {
                        const dayId = getLessonId(week.weekNumber, idx + 1);
                        const done = completedIds.includes(dayId);
                        return (
                          <div
                            key={idx}
                            className={`h-1.5 rounded-full transition-colors ${
                              done ? 'bg-[#10A37F]' : 'bg-slate-200'
                            }`}
                          />
                        );
                      })}
                    </div>

                    <div className="flex items-center justify-between pt-1 text-xs">
                      <span className="text-slate-500 font-mono tabular-nums">
                        {doneCount}/7 {languageMode === 'en' ? 'days done' : 'ngày đã xong'}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedWeek(week.weekNumber);
                          onOpenLesson(nextDayId);
                        }}
                        className="inline-flex items-center gap-1 font-semibold text-slate-900 hover:text-[#10A37F] transition-colors"
                      >
                        <span>{languageMode === 'en' ? 'Study now' : 'Học ngay'}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {!searchQuery.trim() && filteredWeeks.length > displayedWeeks.length && (
          <div className="flex justify-center pt-1">
            <button
              type="button"
              onClick={() => setVisibleLimit((n) => n + 24)}
              className="px-5 py-2.5 text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:border-[#10A37F] hover:text-[#047857] rounded-lg transition-colors"
            >
              {languageMode === 'en'
                ? `Show more weeks (${displayedWeeks.length}/${filteredWeeks.length})`
                : `Xem thêm tuần (${displayedWeeks.length}/${filteredWeeks.length})`}
            </button>
          </div>
        )}

        {/* Active Week Focus & 7-Day Selector */}
        <div
          id="week-days-panel"
          className="scroll-mt-24 bg-white border-2 border-[#10A37F]/30 rounded-2xl p-5 space-y-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
            <div className="space-y-0.5">
              <div className="text-sm font-bold text-slate-900">
                {languageMode === 'en'
                  ? `Week ${selectedWeekMeta.weekNumber}: ${selectedWeekMeta.title.en}`
                  : `Tuần ${selectedWeekMeta.weekNumber}: ${selectedWeekMeta.title.vi}`}
              </div>
              <span>
                <span className="font-semibold text-slate-800">
                  {languageMode === 'en' ? 'Focus' : 'Trọng tâm'}:{' '}
                </span>
                {languageMode === 'en' ? selectedWeekMeta.focus.en : selectedWeekMeta.focus.vi}
              </span>
              {selectedWeekMeta.outcome && (
                <span className="block text-slate-500 mt-0.5">
                  <strong className="text-[#047857] font-medium">
                    {languageMode === 'en' ? 'Weekly outcome' : 'Đầu ra cuối tuần'}:
                  </strong>{' '}
                  {languageMode === 'en'
                    ? selectedWeekMeta.outcome.en
                    : selectedWeekMeta.outcome.vi}
                </span>
              )}
            </div>
            <span className="font-mono tabular-nums font-semibold text-slate-800 shrink-0">
              {completedInActiveWeek}/7 {languageMode === 'en' ? 'days' : 'ngày'}
            </span>
          </div>
          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#10A37F] transition-all duration-300"
              style={{ width: `${Math.round((completedInActiveWeek / 7) * 100)}%` }}
            />
          </div>
        </div>

        {/* 7 Daily Cards for Selected Week */}
        {activeWeekLessons.length === 0 && loadingWeek ? (
          <div className="bg-white border border-slate-200 rounded-xl p-10 flex items-center justify-center gap-2.5 text-sm text-slate-500">
            <Loader2 className="w-4 h-4 animate-spin text-[#10A37F]" />
            <span>
              {languageMode === 'en'
                ? `Loading Week ${selectedWeek} lessons…`
                : `Đang tải 7 ngày học của Tuần ${selectedWeek}…`}
            </span>
          </div>
        ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {activeWeekLessons.map((lesson) => {
            const unlocked = isLessonUnlocked(lesson);
            const completed = completedIds.includes(lesson.id);

            return (
              <div
                key={lesson.id}
                className={`rounded-xl border p-6 flex flex-col justify-between gap-5 transition-colors ${
                  unlocked
                    ? 'bg-white border-slate-200 hover:border-slate-300'
                    : 'bg-slate-50/70 border-slate-200/80'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="font-mono tabular-nums font-semibold text-slate-800">
                      {languageMode === 'en'
                        ? `Day 0${lesson.dayNumber}`
                        : `Ngày 0${lesson.dayNumber}`}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="font-mono tabular-nums">{lesson.durationMinutes}p</span>
                      <span aria-hidden="true">·</span>
                      {completed ? (
                        <span className="inline-flex items-center gap-1 font-medium text-[#047857]">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          {languageMode === 'en' ? 'Done' : 'Đã xong'}
                        </span>
                      ) : unlocked ? (
                        <span className="text-[#10A37F] font-medium">
                          {languageMode === 'en' ? 'Ready' : 'Sẵn sàng học'}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-slate-500">
                          <Lock className="w-3 h-3" />
                          {languageMode === 'en' ? 'Locked' : 'Chưa mở'}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-lg font-semibold text-slate-900 leading-snug">
                      {languageMode === 'en' ? lesson.title.en : lesson.title.vi}
                    </h3>
                    {languageMode === 'bilingual' && (
                      <p className="text-xs text-slate-500">{lesson.title.en}</p>
                    )}
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {languageMode === 'en' ? lesson.subtitle.en : lesson.subtitle.vi}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <span className="text-xs text-slate-500 truncate">
                    {lesson.dayNumber === 6
                      ? languageMode === 'en'
                        ? 'Speed Q&A Drill'
                        : 'Luyện phản xạ nhanh'
                      : lesson.dayNumber === 7
                        ? languageMode === 'en'
                          ? 'Role-Play & Self-Check'
                          : 'Đóng vai & Tự chấm'
                        : lesson.listeningQuiz
                          ? languageMode === 'en'
                            ? 'Listening Quiz & Audio'
                            : 'Nghe hiểu & Audio Mỹ'
                          : languageMode === 'en'
                            ? 'US voice audio'
                            : 'Nghe giọng Mỹ mẫu'}
                  </span>

                  {unlocked ? (
                    <button
                      type="button"
                      onClick={() => onOpenLesson(lesson.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#10A37F] hover:text-[#0D8A6B] whitespace-nowrap shrink-0"
                    >
                      <span>
                        {completed
                          ? languageMode === 'en'
                            ? 'Review'
                            : 'Ôn lại'
                          : languageMode === 'en'
                            ? 'Start lesson'
                            : 'Vào học'}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <span className="text-xs text-slate-400 whitespace-nowrap shrink-0">
                      {languageMode === 'en'
                        ? `Finish Day ${lesson.dayNumber - 1}`
                        : `Xong Ngày ${lesson.dayNumber - 1} để mở`}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
        )}
      </section>

      {/* Full 6-Stage CEFR Roadmap (A0 -> C2, 596 Weeks Total) */}
      <section id="roadmap" className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs text-slate-500">
              {languageMode === 'en'
                ? 'Standard CEFR pacing · 6 stages across 596 real-life weeks'
                : 'Lộ trình chuẩn khung CEFR · 6 chặng xuyên suốt 596 tuần học thực tế'}
            </div>
            <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900">
              {languageMode === 'en'
                ? 'Full CEFR Learning Roadmap (A0 → C2)'
                : 'Lộ trình tổng thể theo từng bậc (A0 → C2)'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onOpenPlacement}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D8A6B] hover:underline whitespace-nowrap shrink-0"
          >
            <Compass className="w-3.5 h-3.5" />
            <span>
              {placementResult
                ? languageMode === 'en'
                  ? `Recommended: Week ${placementResult.recommendedWeek} · Retake check`
                  : `Đang gợi ý: Tuần ${placementResult.recommendedWeek} · Làm lại test`
                : languageMode === 'en'
                  ? 'Find my starting week →'
                  : 'Kiểm tra tuần học phù hợp →'}
            </span>
          </button>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs text-slate-500">
                  <th className="py-3 px-5 font-medium whitespace-nowrap">
                    {languageMode === 'en' ? 'Stage' : 'Giai đoạn'}
                  </th>
                  <th className="py-3 px-5 font-medium whitespace-nowrap">
                    {languageMode === 'en' ? 'CEFR Hours' : 'Số giờ chuẩn'}
                  </th>
                  <th className="py-3 px-5 font-medium whitespace-nowrap">
                    {languageMode === 'en' ? 'Weeks' : 'Số tuần thực tế'}
                  </th>
                  <th className="py-3 px-5 font-medium hidden md:table-cell whitespace-nowrap">
                    {languageMode === 'en' ? 'Duration' : 'Thời gian quy đổi'}
                  </th>
                  <th className="py-3 px-5 font-medium hidden lg:table-cell whitespace-nowrap">
                    {languageMode === 'en' ? 'Cumulative (from A0)' : 'Tổng tích lũy (Từ A0)'}
                  </th>
                  <th className="py-3 px-5 font-medium text-right whitespace-nowrap">
                    {languageMode === 'en' ? 'Status' : 'Tình trạng'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {cefrStages.map((stage) => {
                  const isLive = stage.publishedWeekCount > 0;
                  return (
                    <tr
                      key={stage.id}
                      className={isLive ? 'bg-[#ECFDF5]/40' : 'hover:bg-slate-50/70'}
                    >
                      <td className="py-3.5 px-5 whitespace-nowrap">
                        <div className="font-semibold text-slate-900">{stage.code}</div>
                        <div className="text-xs text-slate-500">
                          {languageMode === 'en'
                            ? `Weeks ${stage.weekStart}–${stage.weekEnd}`
                            : `Tuần ${stage.weekStart}–${stage.weekEnd}`}
                        </div>
                      </td>
                      <td className="py-3.5 px-5 font-mono tabular-nums text-xs text-slate-700 whitespace-nowrap">
                        {stage.cefrHours}
                      </td>
                      <td className="py-3.5 px-5 font-mono tabular-nums text-xs font-semibold text-slate-900 whitespace-nowrap">
                        {stage.totalWeeks} {languageMode === 'en' ? 'weeks' : 'tuần'}
                      </td>
                      <td className="py-3.5 px-5 text-xs text-slate-600 hidden md:table-cell whitespace-nowrap">
                        {languageMode === 'en' ? stage.durationText.en : stage.durationText.vi}
                      </td>
                      <td className="py-3.5 px-5 text-xs text-slate-600 hidden lg:table-cell whitespace-nowrap">
                        {languageMode === 'en' ? stage.cumulativeText.en : stage.cumulativeText.vi}
                      </td>
                      <td className="py-3.5 px-5 text-right whitespace-nowrap">
                        {isLive ? (
                          <span className="text-xs font-semibold text-[#047857]">
                            {languageMode === 'en'
                              ? `${stage.publishedWeekCount}/${stage.totalWeeks} weeks live`
                              : `Đang mở ${stage.publishedWeekCount}/${stage.totalWeeks} tuần`}
                          </span>
                        ) : (
                          <span className="text-xs text-slate-400">
                            {languageMode === 'en' ? 'Coming soon' : 'Sắp ra mắt'}
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Collapsible "Sắp ra mắt" Section (Weeks 26–36 & Stages A1→C2) */}
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <button
            type="button"
            onClick={() => setShowUpcoming((v) => !v)}
            className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-slate-50/70 transition-colors"
          >
            <div className="space-y-0.5">
              <div className="text-sm font-semibold text-slate-900">
                {languageMode === 'en'
                  ? 'Coming Soon · Weeks 26–36 (A0 → A1) & Stages A1 → C2'
                  : 'Sắp ra mắt · Tuần 26–36 (chặng cuối A1) & các bậc A1 → C2'}
              </div>
              <div className="text-xs text-slate-500">
                {languageMode === 'en'
                  ? `${upcomingA1Weeks.length} upcoming A1 weeks and ${upcomingCefrStages.length} higher CEFR stages`
                  : `${upcomingA1Weeks.length} tuần cuối của chặng A0 → A1 và ${upcomingCefrStages.length} chặng nâng cao (gập gọn để bạn dễ tập trung)`}
              </div>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 whitespace-nowrap shrink-0">
              <span>
                {showUpcoming
                  ? languageMode === 'en'
                    ? 'Hide'
                    : 'Thu gọn'
                  : languageMode === 'en'
                    ? 'View list'
                    : 'Xem danh sách'}
              </span>
              {showUpcoming ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </span>
          </button>

          {showUpcoming && (
            <div className="border-t border-slate-200 px-5 py-5 space-y-6 bg-slate-50/50">
              <div className="space-y-3">
                <h3 className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                  {languageMode === 'en'
                    ? 'A0 → A1 · Weeks 26–36 (In Preparation)'
                    : 'Chặng A0 → A1 · Tuần 26 đến Tuần 36 (Đang hoàn thiện)'}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {upcomingA1Weeks.map((week) => (
                    <div
                      key={week.weekNumber}
                      className="bg-white border border-slate-200 rounded-lg px-4 py-3 flex items-start justify-between gap-3"
                    >
                      <div className="space-y-0.5">
                        <div className="text-xs font-mono tabular-nums font-semibold text-slate-500">
                          {languageMode === 'en'
                            ? `Week ${week.weekNumber}`
                            : `Tuần ${week.weekNumber}`}
                        </div>
                        <div className="text-sm font-semibold text-slate-900">
                          {languageMode === 'en' ? week.title.en : week.title.vi}
                        </div>
                        <div className="text-xs text-slate-500">
                          {languageMode === 'en' ? week.focus.en : week.focus.vi}
                        </div>
                      </div>
                      <span className="text-xs text-slate-400 whitespace-nowrap shrink-0 mt-0.5">
                        {languageMode === 'en' ? 'Soon' : 'Sắp mở'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                  {languageMode === 'en'
                    ? 'Higher CEFR Stages · Weeks 37–596'
                    : 'Các chặng tiếp theo · Tuần 37 đến Tuần 596'}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {upcomingCefrStages.map((stage) => (
                    <div
                      key={stage.id}
                      className="bg-white border border-slate-200 rounded-lg px-4 py-3 space-y-1"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-slate-900">{stage.code}</span>
                        <span className="font-mono tabular-nums text-slate-500">
                          {stage.totalWeeks} {languageMode === 'en' ? 'wks' : 'tuần'}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {languageMode === 'en' ? stage.summary.en : stage.summary.vi}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
