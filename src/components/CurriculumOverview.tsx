import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookMarked,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Compass,
  Eye,
  Flame,
  Loader2,
  Lock,
  Play,
  RotateCcw,
  Search,
  Volume2,
  X,
  Zap,
} from 'lucide-react';
import { User } from 'firebase/auth';
import { CefrStage, LanguageMode, LessonDay, VocabItem, WeekSyllabusItem } from '../types/curriculum';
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
  showIpa: boolean;
  completedIds: string[];
  isLessonUnlocked: (lesson: LessonDay) => boolean;
  onOpenLesson: (id: string, options?: { quickMode?: boolean }) => void;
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

interface MicroReviewCard {
  item: VocabItem;
  weekNumber: number;
  dayNumber: number;
}

export const CurriculumOverview: React.FC<CurriculumOverviewProps> = ({
  lessons,
  loadingWeek = false,
  onEnsureWeekLoaded,
  syllabus,
  cefrStages,
  selectedLessonId,
  languageMode,
  showIpa,
  completedIds,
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
  const [weekFilter, setWeekFilter] = useState<
    'all' | 'a0' | 'a1' | 'a2' | 'b1' | 'b2' | 'c1' | 'c2' | 'checkpoint'
  >('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [jumpWeekInput, setJumpWeekInput] = useState<string>('');
  const [visibleLimit, setVisibleLimit] = useState<number>(24);
  const [showUpcoming, setShowUpcoming] = useState<boolean>(false);

  // Interactive 4-word Quick Micro-Review state
  const [reviewIdx, setReviewIdx] = useState<number>(0);
  const [reviewRevealed, setReviewRevealed] = useState<boolean>(false);
  const [reviewFinished, setReviewFinished] = useState<boolean>(false);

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
      window.requestAnimationFrame(() => {
        document
          .getElementById('week-days-panel')
          ?.scrollIntoView({ behavior: 'auto', block: 'start' });
      });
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

  const CHECKPOINT_WEEKS = useMemo(
    () =>
      new Set([
        9, 12, 19, 25, 31, 36, 46, 56, 66, 76, 86, 96, 106, 116, 126, 136, 146, 156, 166, 176,
        186, 196, 206, 216, 226, 236, 246, 256, 266, 276, 286, 296, 306, 316, 326, 336, 346,
        356, 366, 376, 386, 396, 406, 416, 421, 431, 441, 451, 461, 471, 481, 491, 501, 511,
        521, 531, 541, 551, 561, 571, 581, 591, 595, 596,
      ]),
    []
  );

  const filteredWeeks = useMemo(() => {
    let base = publishedWeeks;
    if (weekFilter === 'a0') base = publishedWeeks.filter((w) => w.weekNumber <= 12);
    else if (weekFilter === 'a1')
      base = publishedWeeks.filter((w) => w.weekNumber >= 13 && w.weekNumber <= 36);
    else if (weekFilter === 'a2')
      base = publishedWeeks.filter((w) => w.weekNumber >= 37 && w.weekNumber <= 86);
    else if (weekFilter === 'b1')
      base = publishedWeeks.filter((w) => w.weekNumber >= 87 && w.weekNumber <= 176);
    else if (weekFilter === 'b2')
      base = publishedWeeks.filter((w) => w.weekNumber >= 177 && w.weekNumber <= 286);
    else if (weekFilter === 'c1')
      base = publishedWeeks.filter((w) => w.weekNumber >= 287 && w.weekNumber <= 421);
    else if (weekFilter === 'c2')
      base = publishedWeeks.filter((w) => w.weekNumber >= 422 && w.weekNumber <= 596);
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
  }, [publishedWeeks, weekFilter, searchQuery, CHECKPOINT_WEEKS]);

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

  // Build 4-word deck for Quick Micro-Review from recent completed or active lessons
  const reviewDeck = useMemo<MicroReviewCard[]>(() => {
    const candidateLessons: LessonDay[] = [];
    const seenIds = new Set<string>();
    const pushLesson = (l?: LessonDay) => {
      if (l && !seenIds.has(l.id)) {
        seenIds.add(l.id);
        candidateLessons.push(l);
      }
    };

    for (let i = completedIds.length - 1; i >= Math.max(0, completedIds.length - 3); i -= 1) {
      pushLesson(lessons.find((l) => l.id === completedIds[i]));
    }
    pushLesson(lessons.find((l) => l.id === selectedLessonId));
    pushLesson(nextActiveLesson);
    lessons.slice(0, 4).forEach((l) => pushLesson(l));

    const deck: MicroReviewCard[] = [];
    const seenWords = new Set<string>();
    for (const l of candidateLessons) {
      for (const item of l.vocab) {
        const key = item.word.trim().toLowerCase();
        if (!seenWords.has(key)) {
          seenWords.add(key);
          deck.push({ item, weekNumber: l.weekNumber, dayNumber: l.dayNumber });
          if (deck.length >= 4) return deck;
        }
      }
    }
    return deck;
  }, [completedIds, lessons, selectedLessonId, nextActiveLesson]);

  const activeReviewCard = reviewDeck[reviewIdx % Math.max(1, reviewDeck.length)] || null;

  const firstName = user?.displayName?.split(' ')[0] || 'bạn';
  const totalPublishedLessons = TOTAL_PUBLISHED_LESSONS;
  const completionPercent = Math.min(
    100,
    Math.round((completedIds.length / Math.max(1, totalPublishedLessons)) * 100)
  );
  const nextLessonCode = nextActiveLesson
    ? languageMode === 'en'
      ? `W${nextActiveLesson.weekNumber}·D${nextActiveLesson.dayNumber}`
      : `T${nextActiveLesson.weekNumber}·N${nextActiveLesson.dayNumber}`
    : 'W1·D1';

  const handleAdvanceReview = () => {
    if (reviewIdx + 1 >= reviewDeck.length) {
      setReviewFinished(true);
      setReviewRevealed(false);
      onCompleteQuickReview?.();
    } else {
      setReviewIdx((i) => i + 1);
      setReviewRevealed(false);
    }
  };

  const handleRestartReview = () => {
    setReviewIdx(0);
    setReviewRevealed(false);
    setReviewFinished(false);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-10 sm:space-y-12">
      {/* Hero Split: Clear Value Prop + Consolidated Progress Card */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-between gap-7 py-1">
          <div className="space-y-4">
            <div className="text-xs font-bold tracking-[0.08em] uppercase text-[#0D8A6B] dark:text-emerald-400">
              {languageMode === 'en'
                ? 'ENGLISH FROM ZERO · 6-STAGE CEFR A0–C2 ROADMAP'
                : 'TIẾNG ANH TỪ CON SỐ 0 · LỘ TRÌNH 6 CHẶNG CEFR A0–C2'}
            </div>

            <h1 className="text-4xl sm:text-[50px] font-bold text-[#18181B] dark:text-white leading-[1.1] tracking-tight">
              {languageMode === 'en'
                ? 'Real listening, real speaking — one day at a time.'
                : 'Nghe thật, nói thật — tiến bộ từng ngày một.'}
            </h1>

            <p className="text-base sm:text-[17px] text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
              {languageMode === 'en'
                ? 'Spend 20–25 minutes a day with natural American AI voices, clear IPA & linking guides, 6-second reflex drills, and weekend role-play. Switch seamlessly between Vietnamese, Bilingual, or English anytime.'
                : 'Mỗi ngày 20–25 phút luyện cùng giọng Mỹ AI tự nhiên, hướng dẫn IPA & nối âm rõ ràng, bài tập phản xạ 6 giây và đóng vai cuối tuần. Chuyển đổi linh hoạt Tiếng Việt, Song ngữ hoặc English ngay thanh trên.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenLesson(nextActiveLesson.id)}
              className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-white bg-[#00897B] hover:bg-[#00796B] rounded-xl transition-colors whitespace-nowrap shrink-0 shadow-xs"
            >
              <span>
                {languageMode === 'en'
                  ? `Open today’s lesson (${nextLessonCode})`
                  : `Vào bài hôm nay (${nextLessonCode})`}
              </span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>

            <button
              type="button"
              onClick={onOpenPlacement}
              className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#18181B] dark:text-slate-100 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-[#00897B] dark:hover:border-emerald-500 rounded-xl transition-colors whitespace-nowrap shrink-0"
            >
              <Compass className="w-4 h-4 text-[#00897B] dark:text-emerald-400 shrink-0" />
              <span>
                {placementResult
                  ? languageMode === 'en'
                    ? `Placed: Week ${placementResult.recommendedWeek} · Retake`
                    : `Gợi ý: Tuần ${placementResult.recommendedWeek} · Làm lại test`
                  : languageMode === 'en'
                    ? 'Free CEFR placement test (3 min)'
                    : 'Test đầu vào CEFR miễn phí (3 phút)'}
              </span>
            </button>
          </div>
        </div>

        {/* Right Consolidated Progress Card */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold tracking-[0.08em] uppercase text-slate-500 dark:text-slate-400">
                {languageMode === 'en' ? 'Your Progress' : 'Tiến độ của bạn'}
              </span>
              <span className="font-mono tabular-nums font-semibold text-[#0F766E] dark:text-emerald-400">
                {completionPercent}%
              </span>
            </div>

            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold font-mono tabular-nums text-[#18181B] dark:text-white">
                {completedIds.length}
              </span>
              <span className="text-sm text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                / {totalPublishedLessons.toLocaleString()}{' '}
                {languageMode === 'en' ? 'lessons done' : 'bài đã xong'}
              </span>
            </div>

            <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-[#00897B] rounded-full transition-all duration-300"
                style={{ width: `${Math.max(completionPercent, completedIds.length > 0 ? 2 : 0)}%` }}
              />
            </div>

            <div className="bg-[#FFFBEB] dark:bg-amber-950/40 border border-[#FDE68A] dark:border-amber-800/80 rounded-xl px-4 py-3 flex items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#18181B] dark:text-amber-100">
                <Flame className="w-4 h-4 text-[#D97706] fill-[#F59E0B]/20 shrink-0" />
                <span className="tabular-nums">
                  {languageMode === 'en' ? `${streak}-day streak` : `Chuỗi ${streak} ngày`}
                </span>
              </div>
              <span className="text-xs font-medium text-[#B45309] dark:text-amber-300 whitespace-nowrap">
                {studiedToday
                  ? languageMode === 'en'
                    ? 'Done today ✓'
                    : 'Đã giữ chuỗi ✓'
                  : languageMode === 'en'
                    ? 'Start today!'
                    : 'Bắt đầu hôm nay!'}
              </span>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
            {user ? (
              <>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {syncingCloud
                    ? languageMode === 'en'
                      ? `Hi ${firstName} — syncing your progress to the cloud…`
                      : `Chào ${firstName} — đang đồng bộ tiến độ lên tài khoản…`
                    : languageMode === 'en'
                      ? `Hi ${firstName}, your progress & wordbook sync automatically across devices.`
                      : `Chào ${firstName}, tiến độ và Sổ từ của bạn đang tự động lưu trên mọi thiết bị.`}
                </p>
                {onOpenCheckpoint && (
                  <button
                    type="button"
                    onClick={onOpenCheckpoint}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D8A6B] dark:text-emerald-400 hover:underline"
                  >
                    <Award className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      {languageMode === 'en'
                        ? `Checkpoint Exam (8 min)${earnedBadgeCount > 0 ? ` · ${earnedBadgeCount} badges` : ''} →`
                        : `Thi Checkpoint nhận huy hiệu (8p)${earnedBadgeCount > 0 ? ` · ${earnedBadgeCount}` : ''} →`}
                    </span>
                  </button>
                )}
              </>
            ) : (
              <>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {languageMode === 'en'
                    ? 'Sign in free with Google to sync your progress across devices and unlock each new day automatically.'
                    : 'Đăng nhập miễn phí bằng Google để lưu tiến độ xuyên suốt điện thoại & máy tính, mở khóa bài mới tự động.'}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={onSignIn}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#0D8A6B] dark:text-emerald-400 hover:underline"
                  >
                    <span>
                      {languageMode === 'en' ? 'Sign in with Google' : 'Đăng nhập bằng Google'}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  {onOpenCheckpoint && (
                    <button
                      type="button"
                      onClick={onOpenCheckpoint}
                      className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                    >
                      <Award className="w-3.5 h-3.5 text-[#10A37F]" />
                      <span>{languageMode === 'en' ? 'Checkpoint Exam' : 'Thi Checkpoint'}</span>
                    </button>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Low-Friction Daily Habit: Interactive 4-Word Quick Micro-Review */}
      {activeReviewCard && (
        <section className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-5">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.06em] uppercase text-[#0D8A6B] dark:text-emerald-400">
              <Zap className="w-3.5 h-3.5 shrink-0" />
              <span>
                {languageMode === 'en'
                  ? 'LOW-FRICTION DAILY HABIT · 2-MINUTE WIN'
                  : 'THÓI QUEN NHẸ NHÀNG · 2 PHÚT GIỮ NHỊP'}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#18181B] dark:text-white">
              {languageMode === 'en'
                ? `Quick Micro-Review (${reviewDeck.length} words from recent lessons)`
                : `Ôn nhanh 2 phút (${reviewDeck.length} từ từ bài gần đây)`}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              {languageMode === 'en'
                ? 'Busy today? Listen, recall the meaning & pronunciation of 4 words — or jump into a 5-minute quick lesson to keep your streak alive.'
                : 'Hôm nay bận rộn? Nghe và nhớ lại nghĩa + cách đọc 4 từ dưới đây — hoặc vào ngay bài học nhanh 5 phút để giữ chuỗi ngày học.'}
            </p>
          </div>

          <div className="inline-flex items-center gap-3 bg-[#FFFBEB] dark:bg-amber-950/40 border border-[#FDE68A] dark:border-amber-800/80 rounded-xl px-4 py-2.5">
            <Flame className="w-4 h-4 text-[#D97706] shrink-0" />
            <div className="leading-tight">
              <div className="text-sm font-bold text-[#18181B] dark:text-amber-100 tabular-nums">
                {streak}{' '}
                <span className="font-medium text-xs text-slate-600 dark:text-amber-200/80">
                  {languageMode === 'en' ? 'days streak' : 'ngày liên tiếp'}
                </span>
              </div>
              <div className="text-xs text-slate-600 dark:text-amber-200/70">
                {studiedToday || reviewFinished
                  ? languageMode === 'en'
                    ? 'Today’s habit locked in ✓'
                    : 'Đã tính nhịp học hôm nay ✓'
                  : languageMode === 'en'
                    ? `Finish ${reviewDeck.length} words to count today`
                    : `Ôn xong ${reviewDeck.length} từ để tính hôm nay`}
              </div>
            </div>
          </div>

          {/* Interactive Micro-Review Flashcard Box */}
          <div className="border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 bg-[#FCFCFD] dark:bg-slate-950/50 space-y-5">
            {reviewFinished ? (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-2">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#10A37F] shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <div className="text-base font-bold text-[#18181B] dark:text-white">
                      {languageMode === 'en'
                        ? '2-Minute Micro-Review complete!'
                        : 'Tuyệt vời! Bạn đã xong 2 phút ôn nhanh hôm nay!'}
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      {languageMode === 'en'
                        ? 'Your daily streak is safe. Ready for today’s full lesson or a 5-minute quick session?'
                        : 'Chuỗi ngày học của bạn đã được giữ vững. Muốn học tiếp bài hôm nay hay bản rút gọn 5 phút?'}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handleRestartReview}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 rounded-xl transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{languageMode === 'en' ? 'Review again' : 'Ôn lại 4 từ'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenLesson(nextActiveLesson.id, { quickMode: true })}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#10A37F] hover:bg-[#0D8A6B] rounded-xl transition-colors"
                  >
                    <span>
                      {languageMode === 'en'
                        ? `5-min lesson (${nextLessonCode})`
                        : `Bài nhanh 5p (${nextLessonCode})`}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                    <span className="font-semibold text-[#18181B] dark:text-white">
                      {reviewIdx + 1} / {reviewDeck.length}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {languageMode === 'en'
                        ? `From Week ${activeReviewCard.weekNumber} · Day ${activeReviewCard.dayNumber}`
                        : `Từ Tuần ${activeReviewCard.weekNumber} · Ngày ${activeReviewCard.dayNumber}`}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenLesson(nextActiveLesson.id, { quickMode: true })}
                    className="inline-flex items-center gap-1 font-semibold text-[#0F766E] dark:text-emerald-400 hover:underline whitespace-nowrap"
                  >
                    <span>
                      {languageMode === 'en'
                        ? `Busy? 5-min lesson (${nextLessonCode})`
                        : `Đang bận? Bài nhanh 5p (${nextLessonCode})`}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="space-y-1.5 min-w-0">
                    <div className="text-3xl sm:text-4xl font-bold text-[#18181B] dark:text-white tracking-tight">
                      {activeReviewCard.item.word}
                    </div>
                    {reviewRevealed && (
                      <div className="space-y-1 pt-1">
                        <div className="flex flex-wrap items-center gap-2.5">
                          {showIpa && (
                            <span className="text-sm font-mono font-medium text-[#0D8A6B] dark:text-emerald-400">
                              {activeReviewCard.item.ipa}
                            </span>
                          )}
                          <span className="text-base font-semibold text-slate-800 dark:text-slate-100">
                            {activeReviewCard.item.meaningVi}
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 pt-0.5">
                          <p className="text-xs text-slate-600 dark:text-slate-400">
                            {activeReviewCard.item.exampleEn}
                            {languageMode !== 'en' && activeReviewCard.item.exampleVi
                              ? ` — ${activeReviewCard.item.exampleVi}`
                              : ''}
                          </p>
                          {activeReviewCard.item.exampleEn && (
                            <button
                              type="button"
                              onClick={() =>
                                speakText(activeReviewCard.item.exampleEn, {
                                  rate: 1.0,
                                  speaker: 'A',
                                })
                              }
                              className="inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-semibold text-[#0F766E] dark:text-emerald-300 bg-[#10A37F]/10 hover:bg-[#10A37F]/20 rounded-md transition-colors whitespace-nowrap shrink-0"
                            >
                              <Volume2 className="w-3 h-3" />
                              <span>{languageMode === 'en' ? 'Example' : 'Nghe câu'}</span>
                            </button>
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => speakText(activeReviewCard.item.word, { rate: 1.0, speaker: 'A' })}
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-[#10A37F] rounded-xl transition-colors whitespace-nowrap shrink-0"
                  >
                    <Volume2 className="w-4 h-4 text-[#10A37F]" />
                    <span>{languageMode === 'en' ? 'Listen' : 'Nghe'}</span>
                  </button>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {reviewRevealed
                      ? languageMode === 'en'
                        ? 'Say the word & example sentence aloud once, then continue.'
                        : 'Đọc to lại từ và câu ví dụ 1 lần rồi bấm sang từ tiếp theo nhé.'
                      : languageMode === 'en'
                        ? 'Listen and try recalling the meaning & pronunciation aloud first.'
                        : 'Bấm Nghe và thử nhớ lại nghĩa + cách đọc trước khi mở đáp án.'}
                  </p>

                  {!reviewRevealed ? (
                    <button
                      type="button"
                      onClick={() => setReviewRevealed(true)}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#00897B] hover:bg-[#00796B] rounded-xl transition-colors whitespace-nowrap shrink-0"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>
                        {languageMode === 'en' ? 'Reveal meaning & IPA' : 'Hiện nghĩa & phiên âm'}
                      </span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleAdvanceReview}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#00897B] hover:bg-[#00796B] rounded-xl transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>
                        {reviewIdx + 1 >= reviewDeck.length
                          ? languageMode === 'en'
                            ? 'Complete 2-min review'
                            : 'Hoàn thành ôn nhanh'
                          : languageMode === 'en'
                            ? 'Next word'
                            : 'Từ tiếp theo'}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </>
            )}
          </div>
        </section>
      )}

      {/* Personal Error Bank (Teacher / AI Feedback accumulated across lessons) */}
      {user && errorBankEntries.length > 0 && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <BookMarked className="w-4 h-4 text-[#10A37F]" />
              <h2 className="text-lg font-bold text-[#18181B] dark:text-white">
                {languageMode === 'en'
                  ? `Personal Error Bank (${errorBankEntries.length})`
                  : `Sổ tay lỗi cá nhân · Error Bank (${errorBankEntries.length})`}
              </h2>
            </div>
            <span className="text-xs text-slate-500 dark:text-slate-400">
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
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <button
                      type="button"
                      onClick={() => onOpenLesson(eb.lessonId)}
                      className="font-mono font-semibold text-[#047857] dark:text-emerald-400 hover:underline"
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
                    <div className="text-xs text-slate-600 dark:text-slate-400">
                      <span className="font-medium text-slate-500">
                        {languageMode === 'en' ? 'To fix:' : 'Điểm cần sửa:'}
                      </span>{' '}
                      <span className="text-[#B91C1C] dark:text-rose-400 font-medium">
                        {eb.learnerMistake}
                      </span>
                    </div>
                  )}
                  {eb.correctedEn && (
                    <div className="flex items-center gap-2 text-sm font-semibold text-[#18181B] dark:text-white">
                      <span>→ {eb.correctedEn}</span>
                      <button
                        type="button"
                        onClick={() => speakText(eb.correctedEn, { rate: 1.0 })}
                        title={languageMode === 'en' ? 'Listen' : 'Nghe câu chuẩn'}
                        className="p-1 text-[#10A37F] bg-[#ECFDF5] dark:bg-emerald-950/60 hover:bg-[#D1FAE5] rounded-md shrink-0"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                  {(eb.explanationVi || eb.explanationEn) && (
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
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

      {/* Active Week Explorer (Clean Stage Filter Bar + Week Cards + 7-Day Selector) */}
      <section id="active-week" className="space-y-6">
        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <span className="w-10 h-10 rounded-xl bg-[#E0F2F1] dark:bg-emerald-950/70 text-[#00897B] dark:text-emerald-400 inline-flex items-center justify-center shrink-0 mt-0.5">
              <Calendar className="w-5 h-5" />
            </span>
            <div className="space-y-1">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#18181B] dark:text-white leading-tight">
                {languageMode === 'en'
                  ? `Choose your week (All 6 stages · Week 1 – Week ${publishedWeeks.length})`
                  : `Chọn tuần học (Đủ 6 chặng · Tuần 1 – Tuần ${publishedWeeks.length})`}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 max-w-3xl">
                {languageMode === 'en'
                  ? `${totalPublishedLessons.toLocaleString()} full daily lessons (${publishedWeeks.length} weeks, complete Stages 1–6 · CEFR A0–C2) ready right now with natural American AI voices, IPA & stress coaching, and 5-minute quick mode.`
                  : `${totalPublishedLessons.toLocaleString()} bài học hằng ngày (${publishedWeeks.length} tuần, trọn bộ 6 chặng CEFR A0–C2) sẵn sàng với giọng đọc Mỹ AI tự nhiên, hướng dẫn nhấn âm & nối âm, và chế độ học nhanh 5 phút.`}
              </p>
            </div>
          </div>

          {/* Crisp Single-Container Stage Filter Bar */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-1.5 flex flex-wrap items-center gap-1">
            {[
              {
                id: 'all' as const,
                vi: `Tất cả (${publishedWeeks.length})`,
                en: `All (${publishedWeeks.length})`,
              },
              { id: 'a0' as const, vi: 'A0 · T1–12', en: 'A0 · W1–12' },
              { id: 'a1' as const, vi: 'A1 · T13–36', en: 'A1 · W13–36' },
              { id: 'a2' as const, vi: 'A2 · T37–86', en: 'A2 · W37–86' },
              { id: 'b1' as const, vi: 'B1 · T87–176', en: 'B1 · W87–176' },
              { id: 'b2' as const, vi: 'B2 · T177–286', en: 'B2 · W177–286' },
              { id: 'c1' as const, vi: 'C1 · T287–421', en: 'C1 · W287–421' },
              { id: 'c2' as const, vi: 'C2 · T422–596', en: 'C2 · W422–596' },
              { id: 'checkpoint' as const, vi: 'Checkpoint', en: 'Checkpoint' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setWeekFilter(tab.id)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0 ${
                  weekFilter === tab.id
                    ? 'bg-[#00897B] text-white shadow-2xs'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                {languageMode === 'en' ? tab.en : tab.vi}
              </button>
            ))}
          </div>

          {/* Understated Search + Jump to Week Row */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5">
            <div className="md:col-span-5 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  languageMode === 'en'
                    ? 'Search topic or week (e.g. meeting, travel, 120)…'
                    : 'Tìm chủ đề hoặc số tuần (vd: họp, du lịch, 120)…'
                }
                className="w-full pl-9 pr-8 py-2.5 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-[#10A37F]"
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
                className="w-full px-3.5 py-2.5 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-[#10A37F]"
              />
              <button
                type="submit"
                className="px-3.5 py-2.5 text-xs font-semibold text-white bg-[#10A37F] hover:bg-[#0D8A6B] rounded-xl whitespace-nowrap shrink-0 transition-colors"
              >
                {languageMode === 'en' ? 'Go' : 'Mở'}
              </button>
            </form>

            <div className="md:col-span-4">
              <select
                aria-label={
                  languageMode === 'en'
                    ? 'Quick select week by stage'
                    : 'Chọn nhanh tuần theo chặng'
                }
                value={selectedWeek}
                onChange={(e) => handleJumpToWeek(Number(e.target.value), true)}
                className="w-full px-3.5 py-2.5 text-xs font-medium bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-800 dark:text-slate-100 focus:outline-none focus:border-[#10A37F]"
              >
                {cefrStages
                  .filter((s) => s.publishedWeekCount > 0)
                  .map((stage) => (
                    <optgroup
                      key={stage.id}
                      label={`${stage.code} · ${
                        languageMode === 'en'
                          ? `Weeks ${stage.weekStart}–${stage.weekEnd}`
                          : `Tuần ${stage.weekStart}–${stage.weekEnd}`
                      }`}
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
        </div>

        {/* 2-Column Visual Week Cards */}
        {displayedWeeks.length === 0 ? (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 text-center text-sm text-slate-500 dark:text-slate-400">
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
                LESSON_PHOTO_URLS[firstLessonId] || `/assets/lessons/${theme.key}.jpg`;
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
                  className={`group cursor-pointer bg-white dark:bg-slate-900 rounded-2xl border overflow-hidden transition-all hover:shadow-md ${
                    isSelected
                      ? 'border-[#10A37F] ring-2 ring-[#10A37F]/20'
                      : isRecommended
                        ? 'border-[#10A37F]/60'
                        : 'border-slate-200/90 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  {/* Card Top Image */}
                  <div className="relative h-40 w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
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
                      <div className="text-xs font-semibold text-[#0D8A6B] dark:text-emerald-400">
                        {languageMode === 'en'
                          ? `Week ${week.weekNumber}`
                          : `Tuần ${week.weekNumber}`}{' '}
                        ·{' '}
                        <span className="text-slate-400 font-medium">{week.level}</span>
                      </div>
                      <h3 className="text-lg font-bold text-[#18181B] dark:text-white leading-snug">
                        {languageMode === 'en' ? week.title.en : week.title.vi}
                      </h3>
                      {languageMode === 'bilingual' && (
                        <div className="text-xs text-slate-400">{week.title.en}</div>
                      )}
                      <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed pt-0.5">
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
                              done ? 'bg-[#10A37F]' : 'bg-slate-200 dark:bg-slate-700'
                            }`}
                          />
                        );
                      })}
                    </div>

                    <div className="flex items-center justify-between pt-2 text-xs">
                      <span className="text-slate-500 dark:text-slate-400 font-mono tabular-nums font-medium">
                        {doneCount}/7 {languageMode === 'en' ? 'days done' : 'ngày đã xong'}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedWeek(week.weekNumber);
                          onOpenLesson(nextDayId);
                        }}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl font-semibold transition-colors whitespace-nowrap shrink-0 ${
                          isSelected || isRecommended
                            ? 'bg-[#00897B] hover:bg-[#00796B] text-white shadow-2xs'
                            : 'bg-[#F0FDFA] dark:bg-emerald-950/50 text-[#00796B] dark:text-emerald-300 border border-[#99F6E4] dark:border-emerald-800/80 hover:bg-[#00897B] hover:text-white hover:border-[#00897B]'
                        }`}
                      >
                        <Play className="w-3 h-3 fill-current" />
                        <span>{languageMode === 'en' ? 'Study now' : 'Vào học ngay'}</span>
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
              className="px-5 py-2.5 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-[#10A37F] hover:text-[#047857] dark:hover:text-emerald-400 rounded-xl transition-colors"
            >
              {languageMode === 'en'
                ? `Show more weeks (${displayedWeeks.length}/${filteredWeeks.length})`
                : `Xem thêm tuần (${displayedWeeks.length}/${filteredWeeks.length})`}
            </button>
          </div>
        )}

        {/* Active Week Focus + 7-Day Quick Selector (Companion Style) */}
        {(() => {
          const nextReadyLesson =
            activeWeekLessons.find((l) => isLessonUnlocked(l) && !completedIds.includes(l.id)) ||
            activeWeekLessons.find((l) => isLessonUnlocked(l)) ||
            activeWeekLessons[0];

          return (
            <>
              <div
                id="week-days-panel"
                className="scroll-mt-36 bg-white dark:bg-slate-900 border-2 border-[#00897B]/35 rounded-2xl p-5 sm:p-6 space-y-4 shadow-[0_2px_10px_rgba(0,137,123,0.06)]"
              >
                {/* Header Row: Prev/Next Week + Title + Primary CTA */}
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          disabled={selectedWeek <= 1}
                          onClick={() => handleJumpToWeek(selectedWeek - 1, false)}
                          aria-label={languageMode === 'en' ? 'Previous week' : 'Tuần trước'}
                          className="w-8 h-8 inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:border-[#00897B] hover:text-[#00897B] disabled:opacity-35 transition-colors"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          disabled={selectedWeek >= maxPublishedWeek}
                          onClick={() => handleJumpToWeek(selectedWeek + 1, false)}
                          aria-label={languageMode === 'en' ? 'Next week' : 'Tuần sau'}
                          className="w-8 h-8 inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:border-[#00897B] hover:text-[#00897B] disabled:opacity-35 transition-colors"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-lg text-xs font-bold bg-[#E0F2F1] dark:bg-emerald-950/70 text-[#00796B] dark:text-emerald-300">
                        {selectedWeekMeta.level}
                      </span>
                      <span className="text-xs font-mono tabular-nums font-semibold text-slate-500 dark:text-slate-400">
                        {completedInActiveWeek}/7 {languageMode === 'en' ? 'days done' : 'ngày đã học'}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold text-[#18181B] dark:text-white leading-snug">
                      {languageMode === 'en'
                        ? `Week ${selectedWeekMeta.weekNumber}: ${selectedWeekMeta.title.en}`
                        : `Tuần ${selectedWeekMeta.weekNumber}: ${selectedWeekMeta.title.vi}`}
                    </h3>

                    <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 space-y-0.5">
                      <div>
                        <span className="font-semibold text-slate-800 dark:text-slate-200">
                          {languageMode === 'en' ? 'Focus' : 'Trọng tâm'}:{' '}
                        </span>
                        {languageMode === 'en'
                          ? selectedWeekMeta.focus.en
                          : selectedWeekMeta.focus.vi}
                      </div>
                      {selectedWeekMeta.outcome && (
                        <div className="text-slate-500 dark:text-slate-400">
                          <strong className="text-[#00796B] dark:text-emerald-400 font-semibold">
                            {languageMode === 'en' ? 'Weekly outcome' : 'Đầu ra cuối tuần'}:
                          </strong>{' '}
                          {languageMode === 'en'
                            ? selectedWeekMeta.outcome.en
                            : selectedWeekMeta.outcome.vi}
                        </div>
                      )}
                    </div>
                  </div>

                  {nextReadyLesson && (
                    <button
                      type="button"
                      onClick={() => onOpenLesson(nextReadyLesson.id)}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold text-white bg-[#00897B] hover:bg-[#00796B] rounded-xl shadow-sm transition-colors whitespace-nowrap shrink-0"
                    >
                      <Play className="w-4 h-4 fill-current shrink-0" />
                      <span>
                        {languageMode === 'en'
                          ? `Start Day ${nextReadyLesson.dayNumber} Now`
                          : `Vào học Ngày ${nextReadyLesson.dayNumber} ngay`}
                      </span>
                      <ArrowRight className="w-4 h-4 shrink-0" />
                    </button>
                  )}
                </div>

                {/* 7-Day Visual Quick Tiles (1 tap opens that day directly) */}
                {activeWeekLessons.length > 0 && (
                  <div className="grid grid-cols-4 sm:grid-cols-7 gap-2 pt-1">
                    {activeWeekLessons.map((lesson) => {
                      const unlocked = isLessonUnlocked(lesson);
                      const completed = completedIds.includes(lesson.id);
                      const isNext = nextReadyLesson?.id === lesson.id;

                      return (
                        <button
                          key={lesson.id}
                          type="button"
                          disabled={!unlocked}
                          onClick={() => unlocked && onOpenLesson(lesson.id)}
                          className={`flex flex-col items-center justify-center py-2.5 px-2 rounded-xl border transition-all ${
                            isNext
                              ? 'bg-[#00897B] border-[#00897B] text-white shadow-sm'
                              : completed
                                ? 'bg-[#F0FDFA] dark:bg-emerald-950/40 border-[#99F6E4] dark:border-emerald-800 text-[#00796B] dark:text-emerald-300 hover:border-[#00897B]'
                                : unlocked
                                  ? 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-[#18181B] dark:text-slate-100 hover:border-[#00897B]'
                                  : 'bg-slate-50 dark:bg-slate-900/40 border-slate-200/70 dark:border-slate-800 text-slate-400 dark:text-slate-500 cursor-not-allowed'
                          }`}
                        >
                          <span
                            className={`text-[11px] font-medium ${
                              isNext
                                ? 'text-teal-50'
                                : completed
                                  ? 'text-[#00796B]/80 dark:text-emerald-400/80'
                                  : 'text-slate-500 dark:text-slate-400'
                            }`}
                          >
                            {languageMode === 'en' ? 'Day' : 'Ngày'}
                          </span>
                          <span className="mt-0.5 inline-flex items-center gap-1 text-base font-bold tabular-nums">
                            <span>{lesson.dayNumber}</span>
                            {completed && !isNext && (
                              <Check className="w-3.5 h-3.5 text-[#00897B] dark:text-emerald-400" />
                            )}
                            {!unlocked && <Lock className="w-3 h-3 text-slate-400" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}

                <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#00897B] transition-all duration-300"
                    style={{ width: `${Math.round((completedInActiveWeek / 7) * 100)}%` }}
                  />
                </div>
              </div>

              {/* 7 Daily Cards for Selected Week */}
              {activeWeekLessons.length === 0 && loadingWeek ? (
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-10 flex items-center justify-center gap-2.5 text-sm text-slate-500 dark:text-slate-400">
                  <Loader2 className="w-4 h-4 animate-spin text-[#00897B]" />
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
                    const isNext = unlocked && !completed && nextReadyLesson?.id === lesson.id;

                    return (
                      <div
                        key={lesson.id}
                        role={unlocked ? 'button' : undefined}
                        tabIndex={unlocked ? 0 : undefined}
                        onClick={() => unlocked && onOpenLesson(lesson.id)}
                        onKeyDown={(e) => {
                          if (unlocked && (e.key === 'Enter' || e.key === ' ')) {
                            e.preventDefault();
                            onOpenLesson(lesson.id);
                          }
                        }}
                        className={`rounded-2xl border p-5 sm:p-6 flex flex-col justify-between gap-5 transition-all ${
                          isNext
                            ? 'cursor-pointer bg-gradient-to-b from-[#F0FDFA]/80 to-white dark:from-emerald-950/35 dark:to-slate-900 border-2 border-[#00897B] shadow-md shadow-[#00897B]/10 hover:shadow-lg'
                            : completed
                              ? 'cursor-pointer bg-white dark:bg-slate-900 border-[#99F6E4] dark:border-emerald-800/80 hover:border-[#00897B] hover:shadow-sm'
                              : unlocked
                                ? 'cursor-pointer bg-white dark:bg-slate-900 border-slate-200/90 dark:border-slate-800 hover:border-[#00897B] hover:shadow-sm'
                                : 'bg-slate-50/80 dark:bg-slate-900/40 border-slate-200/80 dark:border-slate-800/60 opacity-80'
                        }`}
                      >
                        <div className="space-y-3">
                          <div className="flex items-center justify-between gap-2 text-xs">
                            <span
                              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg font-mono tabular-nums font-bold ${
                                isNext
                                  ? 'bg-[#00897B] text-white'
                                  : completed
                                    ? 'bg-[#E0F2F1] dark:bg-emerald-950/70 text-[#00796B] dark:text-emerald-300'
                                    : unlocked
                                      ? 'bg-slate-100 dark:bg-slate-800 text-[#18181B] dark:text-white'
                                      : 'bg-slate-100/80 dark:bg-slate-800/60 text-slate-500 dark:text-slate-400'
                              }`}
                            >
                              {languageMode === 'en'
                                ? `Day 0${lesson.dayNumber}`
                                : `Ngày 0${lesson.dayNumber}`}
                            </span>

                            <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                              <span className="font-mono tabular-nums">
                                {lesson.durationMinutes}p
                              </span>
                              <span aria-hidden="true">·</span>
                              {completed ? (
                                <span className="inline-flex items-center gap-1 font-semibold text-[#00897B] dark:text-emerald-400">
                                  <CheckCircle2 className="w-3.5 h-3.5" />
                                  {languageMode === 'en' ? 'Done' : 'Đã xong'}
                                </span>
                              ) : isNext ? (
                                <span className="font-bold text-[#00796B] dark:text-emerald-300">
                                  {languageMode === 'en' ? 'Up next' : 'Học bài này'}
                                </span>
                              ) : unlocked ? (
                                <span className="text-[#00897B] dark:text-emerald-400 font-semibold">
                                  {languageMode === 'en' ? 'Ready' : 'Sẵn sàng'}
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 text-slate-400 dark:text-slate-500">
                                  <Lock className="w-3 h-3" />
                                  {languageMode === 'en' ? 'Locked' : 'Chưa mở'}
                                </span>
                              )}
                            </div>
                          </div>

                          <div className="space-y-1">
                            <h3 className="text-lg font-bold text-[#18181B] dark:text-white leading-snug">
                              {languageMode === 'en' ? lesson.title.en : lesson.title.vi}
                            </h3>
                            {languageMode === 'bilingual' && (
                              <p className="text-xs text-slate-500 dark:text-slate-400">
                                {lesson.title.en}
                              </p>
                            )}
                          </div>

                          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                            {languageMode === 'en' ? lesson.subtitle.en : lesson.subtitle.vi}
                          </p>
                        </div>

                        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
                          <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                            <span className="truncate">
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
                            {!unlocked && (
                              <span className="text-slate-400 dark:text-slate-500 whitespace-nowrap shrink-0">
                                {languageMode === 'en'
                                  ? `Finish Day ${lesson.dayNumber - 1}`
                                  : `Xong Ngày ${lesson.dayNumber - 1}`}
                              </span>
                            )}
                          </div>

                          {unlocked && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onOpenLesson(lesson.id);
                              }}
                              className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-bold rounded-xl transition-colors whitespace-nowrap ${
                                isNext
                                  ? 'bg-[#00897B] hover:bg-[#00796B] text-white shadow-sm'
                                  : completed
                                    ? 'bg-[#F0FDFA] dark:bg-emerald-950/60 hover:bg-[#CCFBF1] text-[#00796B] dark:text-emerald-300 border border-[#99F6E4] dark:border-emerald-800'
                                    : 'bg-slate-900/5 dark:bg-slate-800 hover:bg-[#00897B] text-[#18181B] dark:text-slate-100 hover:text-white'
                              }`}
                            >
                              {isNext && <Play className="w-3.5 h-3.5 fill-current" />}
                              <span>
                                {completed
                                  ? languageMode === 'en'
                                    ? 'Review Lesson'
                                    : 'Ôn lại bài này'
                                  : isNext
                                    ? languageMode === 'en'
                                      ? `Start Day ${lesson.dayNumber} Now`
                                      : `Vào học Ngày ${lesson.dayNumber} ngay`
                                    : languageMode === 'en'
                                      ? 'Open Lesson'
                                      : 'Vào học'}
                              </span>
                              <ArrowRight className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          );
        })()}
      </section>

      {/* Full 6-Stage CEFR Roadmap (A0 -> C2, 596 Weeks Total) */}
      <section id="roadmap" className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex items-start gap-3">
            <span className="w-10 h-10 rounded-xl bg-sky-100/90 dark:bg-sky-950/70 text-sky-600 dark:text-sky-400 inline-flex items-center justify-center shrink-0 mt-0.5">
              <Compass className="w-5 h-5" />
            </span>
            <div className="space-y-0.5">
              <div className="text-xs font-semibold text-sky-700 dark:text-sky-400">
                {languageMode === 'en'
                  ? 'Standard CEFR pacing · 6 stages across 596 real-life weeks'
                  : 'Lộ trình chuẩn khung CEFR · 6 chặng xuyên suốt 596 tuần học thực tế'}
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#18181B] dark:text-white leading-tight">
                {languageMode === 'en'
                  ? 'Full CEFR Learning Roadmap (A0 → C2)'
                  : 'Lộ trình tổng thể theo từng bậc (A0 → C2)'}
              </h2>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {onOpenCheckpoint && (
              <button
                type="button"
                onClick={onOpenCheckpoint}
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-[#00796B] dark:text-emerald-300 bg-[#F0FDFA] dark:bg-emerald-950/60 hover:bg-[#CCFBF1] border border-[#99F6E4] dark:border-emerald-800 rounded-xl transition-colors whitespace-nowrap shrink-0"
              >
                <Award className="w-4 h-4 text-[#00897B] dark:text-emerald-400" />
                <span>
                  {languageMode === 'en'
                    ? `Checkpoint Exam (10m)${earnedBadgeCount > 0 ? ` · ${earnedBadgeCount}` : ''}`
                    : `Thi Checkpoint (10p)${earnedBadgeCount > 0 ? ` · ${earnedBadgeCount}` : ''}`}
                </span>
              </button>
            )}
            <button
              type="button"
              onClick={onOpenPlacement}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D8A6B] dark:text-emerald-400 hover:underline whitespace-nowrap shrink-0"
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
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
                  <th className="py-3.5 px-5 font-semibold whitespace-nowrap">
                    {languageMode === 'en' ? 'Stage' : 'Giai đoạn'}
                  </th>
                  <th className="py-3.5 px-5 font-semibold whitespace-nowrap">
                    {languageMode === 'en' ? 'CEFR Hours' : 'Số giờ chuẩn'}
                  </th>
                  <th className="py-3.5 px-5 font-semibold whitespace-nowrap">
                    {languageMode === 'en' ? 'Weeks' : 'Số tuần thực tế'}
                  </th>
                  <th className="py-3.5 px-5 font-semibold hidden md:table-cell whitespace-nowrap">
                    {languageMode === 'en' ? 'Duration' : 'Thời gian quy đổi'}
                  </th>
                  <th className="py-3.5 px-5 font-semibold hidden lg:table-cell whitespace-nowrap">
                    {languageMode === 'en' ? 'Cumulative (from A0)' : 'Tổng tích lũy (Từ A0)'}
                  </th>
                  <th className="py-3.5 px-5 font-semibold text-right whitespace-nowrap">
                    {languageMode === 'en' ? 'Status' : 'Tình trạng'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {cefrStages.map((stage) => {
                  const isLive = stage.publishedWeekCount > 0;
                  return (
                    <tr
                      key={stage.id}
                      className={
                        isLive
                          ? 'bg-[#ECFDF5]/35 dark:bg-emerald-950/20'
                          : 'hover:bg-slate-50/70 dark:hover:bg-slate-800/40'
                      }
                    >
                      <td className="py-3.5 px-5 whitespace-nowrap">
                        <div className="font-semibold text-[#18181B] dark:text-white">
                          {stage.code}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400">
                          {languageMode === 'en'
                            ? `Weeks ${stage.weekStart}–${stage.weekEnd}`
                            : `Tuần ${stage.weekStart}–${stage.weekEnd}`}
                        </div>
                      </td>
                      <td className="py-3.5 px-5 font-mono tabular-nums text-xs text-slate-700 dark:text-slate-300 whitespace-nowrap">
                        {stage.cefrHours}
                      </td>
                      <td className="py-3.5 px-5 font-mono tabular-nums text-xs font-semibold text-[#18181B] dark:text-white whitespace-nowrap">
                        {stage.totalWeeks} {languageMode === 'en' ? 'weeks' : 'tuần'}
                      </td>
                      <td className="py-3.5 px-5 text-xs text-slate-600 dark:text-slate-400 hidden md:table-cell whitespace-nowrap">
                        {languageMode === 'en' ? stage.durationText.en : stage.durationText.vi}
                      </td>
                      <td className="py-3.5 px-5 text-xs text-slate-600 dark:text-slate-400 hidden lg:table-cell whitespace-nowrap">
                        {languageMode === 'en' ? stage.cumulativeText.en : stage.cumulativeText.vi}
                      </td>
                      <td className="py-3.5 px-5 text-right whitespace-nowrap">
                        {isLive ? (
                          <span className="text-xs font-semibold text-[#047857] dark:text-emerald-400">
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

        {/* Collapsible Upcoming Section (only shown if any weeks or stages remain unpublished) */}
        {(upcomingA1Weeks.length > 0 || upcomingCefrStages.length > 0) && (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
            <button
              type="button"
              onClick={() => setShowUpcoming((v) => !v)}
              className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-slate-50/70 dark:hover:bg-slate-800/50 transition-colors"
            >
              <div className="space-y-0.5">
                <div className="text-sm font-semibold text-[#18181B] dark:text-white">
                  {languageMode === 'en'
                    ? 'Coming Soon · Upcoming Weeks & Stages'
                    : 'Sắp ra mắt · Các tuần & chặng tiếp theo'}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  {languageMode === 'en'
                    ? `${upcomingA1Weeks.length} upcoming weeks and ${upcomingCefrStages.length} higher CEFR stages`
                    : `${upcomingA1Weeks.length} tuần sắp mở và ${upcomingCefrStages.length} chặng nâng cao`}
                </div>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 dark:text-slate-300 whitespace-nowrap shrink-0">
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
              <div className="border-t border-slate-200 dark:border-slate-800 px-5 py-5 space-y-6 bg-slate-50/50 dark:bg-slate-950/40">
                {upcomingA1Weeks.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {upcomingA1Weeks.map((week) => (
                      <div
                        key={week.weekNumber}
                        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 flex items-start justify-between gap-3"
                      >
                        <div className="space-y-0.5">
                          <div className="text-xs font-mono tabular-nums font-semibold text-slate-500">
                            {languageMode === 'en'
                              ? `Week ${week.weekNumber}`
                              : `Tuần ${week.weekNumber}`}
                          </div>
                          <div className="text-sm font-semibold text-[#18181B] dark:text-white">
                            {languageMode === 'en' ? week.title.en : week.title.vi}
                          </div>
                          <div className="text-xs text-slate-500 dark:text-slate-400">
                            {languageMode === 'en' ? week.focus.en : week.focus.vi}
                          </div>
                        </div>
                        <span className="text-xs text-slate-400 whitespace-nowrap shrink-0 mt-0.5">
                          {languageMode === 'en' ? 'Soon' : 'Sắp mở'}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {upcomingCefrStages.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    {upcomingCefrStages.map((stage) => (
                      <div
                        key={stage.id}
                        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 space-y-1"
                      >
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold text-[#18181B] dark:text-white">
                            {stage.code}
                          </span>
                          <span className="font-mono tabular-nums text-slate-500">
                            {stage.totalWeeks} {languageMode === 'en' ? 'wks' : 'tuần'}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                          {languageMode === 'en' ? stage.summary.en : stage.summary.vi}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
};
