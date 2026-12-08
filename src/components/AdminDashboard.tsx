import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Search,
  RefreshCw,
  Download,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Users,
  Mic,
  Volume2,
  Sparkles,
  Trash2,
  BookMarked,
} from 'lucide-react';
import {
  TOTAL_PUBLISHED_LESSONS,
  WEEK_SYLLABUS,
  getFirstLessonIdForWeek,
  getLessonId,
  getLessonMetaById,
  parseLessonId,
} from '../data/curriculum';
import {
  AdminLearnerCursor,
  AdminLearnerStats,
  AdminLearnerSummary,
  AdminLessonProgressItem,
  ErrorBankCategory,
  ErrorBankEntry,
  LearnerRecordingItem,
  fetchLearnerErrorBank,
  fetchLearnerLessonProgressAdmin,
  fetchLearnerRecordingsAdmin,
  fetchLearnerStatsAdmin,
  fetchLearnersPageAdmin,
  getRecordingDownloadUrl,
  saveLearnerErrorBankAdmin,
  setLearnerStartWeekAdmin,
  tuneFeedbackWithAi,
  vnTodayKey,
} from '../lib/firebase';
import { speakText } from '../utils/speech';
import { LanguageMode } from '../types/curriculum';

const ADMIN_PAGE_SIZE = 50;

interface AdminDashboardProps {
  adminEmail: string;
  languageMode: LanguageMode;
}

type ProgressFilter = 'all' | 'not_started' | 'in_progress' | 'week1_done';

function formatDateTime(date: Date | null): string {
  if (!date) return '—';
  return new Intl.DateTimeFormat('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

function escapeCsvCell(value: string | number): string {
  const str = String(value);
  if (/[",\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ adminEmail, languageMode }) => {
  const [learners, setLearners] = useState<AdminLearnerSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [nextCursor, setNextCursor] = useState<AdminLearnerCursor | null>(null);
  const [hasMore, setHasMore] = useState(false);
  const [serverStats, setServerStats] = useState<AdminLearnerStats | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<ProgressFilter>('all');

  const [expandedUid, setExpandedUid] = useState<string | null>(null);
  const [detailsByUid, setDetailsByUid] = useState<Record<string, AdminLessonProgressItem[]>>({});
  const [recordingsByUid, setRecordingsByUid] = useState<Record<string, LearnerRecordingItem[]>>({});
  const [recordingUrls, setRecordingUrls] = useState<Record<string, string>>({});
  const [loadingRecPath, setLoadingRecPath] = useState<string | null>(null);
  const [loadingDetailUid, setLoadingDetailUid] = useState<string | null>(null);
  const [weekDraftByUid, setWeekDraftByUid] = useState<Record<string, number>>({});
  const [savingWeekUid, setSavingWeekUid] = useState<string | null>(null);
  const [savedWeekUid, setSavedWeekUid] = useState<string | null>(null);

  const [errorBankByUid, setErrorBankByUid] = useState<Record<string, ErrorBankEntry[]>>({});
  const [ebLessonId, setEbLessonId] = useState<string>('a0-w1-d1');
  const [ebCategory, setEbCategory] = useState<ErrorBankCategory>('pronunciation');
  const [ebDraftNote, setEbDraftNote] = useState<string>('');
  const [ebMistake, setEbMistake] = useState<string>('');
  const [ebCorrected, setEbCorrected] = useState<string>('');
  const [ebExplainVi, setEbExplainVi] = useState<string>('');
  const [ebExplainEn, setEbExplainEn] = useState<string>('');
  const [tuningAi, setTuningAi] = useState<boolean>(false);
  const [savingEb, setSavingEb] = useState<boolean>(false);
  const [ebError, setEbError] = useState<string | null>(null);

  const publishedWeeks = useMemo(
    () => WEEK_SYLLABUS.filter((w) => w.status === 'published'),
    []
  );
  const allLessonOptions = useMemo(
    () =>
      publishedWeeks.flatMap((w) =>
        [1, 2, 3, 4, 5, 6, 7].map((dayNumber) => ({
          id: getLessonId(w.weekNumber, dayNumber),
          weekNumber: w.weekNumber,
          dayNumber,
          label: `W${w.weekNumber}·D${dayNumber} — ${w.title.vi}`,
        }))
      ),
    [publishedWeeks]
  );
  const totalPublishedLessons = TOTAL_PUBLISHED_LESSONS;

  const loadErrorText =
    languageMode === 'en'
      ? 'Could not load learner records. Please make sure you are signed in with a verified admin Gmail.'
      : 'Không thể tải danh sách học viên lúc này. Hãy đảm bảo bạn đang đăng nhập bằng tài khoản Gmail admin đã xác minh.';

  // First page (sorted on the server by latest activity) + server-side KPI aggregates.
  const loadLearners = useCallback(async () => {
    setLoading(true);
    setErrorMsg(null);
    setDetailsByUid({});
    setExpandedUid(null);

    const statsPromise = fetchLearnerStatsAdmin()
      .then((stats) => setServerStats(stats))
      .catch((err) => {
        // KPIs fall back to the loaded pages if aggregation is unavailable.
        console.error('Admin stats error:', err);
        setServerStats(null);
      });

    try {
      const page = await fetchLearnersPageAdmin({ pageSize: ADMIN_PAGE_SIZE });
      setLearners(page.learners);
      setNextCursor(page.nextCursor);
      setHasMore(page.hasMore);
    } catch (err) {
      console.error('Admin fetch error:', err);
      setErrorMsg(loadErrorText);
    } finally {
      setLoading(false);
    }
    await statsPromise;
  }, [loadErrorText]);

  const loadMoreLearners = async () => {
    if (!nextCursor || loadingMore) return;
    setLoadingMore(true);
    setErrorMsg(null);
    try {
      const page = await fetchLearnersPageAdmin({ pageSize: ADMIN_PAGE_SIZE, cursor: nextCursor });
      setLearners((prev) => {
        const seen = new Set(prev.map((l) => l.userId));
        return [...prev, ...page.learners.filter((l) => !seen.has(l.userId))];
      });
      setNextCursor(page.nextCursor);
      setHasMore(page.hasMore);
    } catch (err) {
      console.error('Admin load-more error:', err);
      setErrorMsg(loadErrorText);
    } finally {
      setLoadingMore(false);
    }
  };

  useEffect(() => {
    loadLearners();
  }, [loadLearners]);

  const toggleExpandLearner = async (uid: string) => {
    if (expandedUid === uid) {
      setExpandedUid(null);
      return;
    }
    setExpandedUid(uid);
    const targetLearner = learners.find((l) => l.userId === uid);
    if (targetLearner) {
      setEbLessonId(targetLearner.currentLessonId);
    }
    setEbDraftNote('');
    setEbMistake('');
    setEbCorrected('');
    setEbExplainVi('');
    setEbExplainEn('');

    if (detailsByUid[uid]) return;

    setLoadingDetailUid(uid);
    try {
      const [items, recs, eb] = await Promise.all([
        fetchLearnerLessonProgressAdmin(uid),
        fetchLearnerRecordingsAdmin(uid),
        fetchLearnerErrorBank(uid),
      ]);
      setDetailsByUid((prev) => ({ ...prev, [uid]: items }));
      setRecordingsByUid((prev) => ({ ...prev, [uid]: recs }));
      setErrorBankByUid((prev) => ({ ...prev, [uid]: eb }));
    } catch (err) {
      console.error('Failed to load learner progress detail:', err);
    } finally {
      setLoadingDetailUid(null);
    }
  };

  const handleLoadRecordingUrl = async (path: string) => {
    if (recordingUrls[path] || loadingRecPath === path) return;
    setLoadingRecPath(path);
    try {
      const url = await getRecordingDownloadUrl(path);
      setRecordingUrls((prev) => ({ ...prev, [path]: url }));
    } catch (err) {
      console.error('Failed to load recording URL:', err);
    } finally {
      setLoadingRecPath(null);
    }
  };

  const handleAssignStartWeek = async (learner: AdminLearnerSummary) => {
    const targetWeek = weekDraftByUid[learner.userId] ?? learner.recommendedWeek ?? 1;
    const startLessonId = getFirstLessonIdForWeek(targetWeek);

    setSavingWeekUid(learner.userId);
    setSavedWeekUid(null);
    setErrorMsg(null);
    try {
      await setLearnerStartWeekAdmin({
        uid: learner.userId,
        weekNumber: targetWeek,
        startLessonId,
      });
      setLearners((prev) =>
        prev.map((l) =>
          l.userId === learner.userId
            ? { ...l, recommendedWeek: targetWeek, currentLessonId: startLessonId, updatedAt: new Date() }
            : l
        )
      );
      setSavedWeekUid(learner.userId);
    } catch (err) {
      console.error('Failed to assign start week:', err);
      setErrorMsg(
        languageMode === 'en'
          ? 'Could not update starting week right now. Make sure Firestore rules are deployed.'
          : 'Chưa lưu được tuần bắt đầu lúc này. Hãy đảm bảo đã deploy firestore.rules mới nhất.'
      );
    } finally {
      setSavingWeekUid(null);
    }
  };

  const handleAiTuneFeedback = async () => {
    if ((!ebDraftNote.trim() && !ebMistake.trim()) || tuningAi) return;
    setTuningAi(true);
    setEbError(null);
    const lesson = getLessonMetaById(ebLessonId);
    try {
      const tuned = await tuneFeedbackWithAi({
        draftNote: ebDraftNote,
        learnerMistake: ebMistake,
        lessonTitle: `Week ${lesson.weekNumber} Day ${lesson.dayNumber}: ${lesson.weekTitleEn}`,
        category: ebCategory,
      });
      setEbCategory(tuned.category);
      if (tuned.learnerMistake) setEbMistake(tuned.learnerMistake);
      if (tuned.correctedEn) setEbCorrected(tuned.correctedEn);
      if (tuned.explanationVi) setEbExplainVi(tuned.explanationVi);
      if (tuned.explanationEn) setEbExplainEn(tuned.explanationEn);
    } catch (err) {
      setEbError(
        err instanceof Error
          ? err.message
          : 'Không gọi được trợ lý AI Gemini lúc này.'
      );
    } finally {
      setTuningAi(false);
    }
  };

  const handleSaveErrorBankEntry = async (uid: string) => {
    if ((!ebMistake.trim() && !ebCorrected.trim() && !ebExplainVi.trim()) || savingEb) return;
    setSavingEb(true);
    setErrorMsg(null);
    const newEntry: ErrorBankEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      lessonId: ebLessonId,
      day: vnTodayKey(),
      category: ebCategory,
      learnerMistake: ebMistake.trim() || ebDraftNote.trim(),
      correctedEn: ebCorrected.trim(),
      explanationVi: ebExplainVi.trim(),
      explanationEn: ebExplainEn.trim(),
      createdAtMs: Date.now(),
    };
    const nextList = [newEntry, ...(errorBankByUid[uid] || [])];
    try {
      await saveLearnerErrorBankAdmin(uid, nextList);
      setErrorBankByUid((prev) => ({ ...prev, [uid]: nextList }));
      setEbDraftNote('');
      setEbMistake('');
      setEbCorrected('');
      setEbExplainVi('');
      setEbExplainEn('');
    } catch (err) {
      console.error('Failed to save Error Bank:', err);
      setErrorMsg('Chưa lưu được vào Error Bank lúc này.');
    } finally {
      setSavingEb(false);
    }
  };

  const handleDeleteErrorBankEntry = async (uid: string, entryId: string) => {
    const nextList = (errorBankByUid[uid] || []).filter((e) => e.id !== entryId);
    try {
      await saveLearnerErrorBankAdmin(uid, nextList);
      setErrorBankByUid((prev) => ({ ...prev, [uid]: nextList }));
    } catch (err) {
      console.error('Failed to delete Error Bank entry:', err);
    }
  };

  const filteredLearners = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return learners.filter((learner) => {
      if (filter === 'not_started' && learner.completedCount > 0) return false;
      if (filter === 'in_progress' && (learner.completedCount < 1 || learner.completedCount >= 7))
        return false;
      if (filter === 'week1_done' && learner.completedCount < 7) return false;

      if (!q) return true;
      return (
        learner.displayName.toLowerCase().includes(q) ||
        (learner.email && learner.email.toLowerCase().includes(q)) ||
        learner.currentLessonId.toLowerCase().includes(q)
      );
    });
  }, [learners, searchQuery, filter]);

  // KPIs come from server-side aggregates over ALL learners; if unavailable,
  // fall back to the pages loaded so far.
  const loadedCount = learners.length;
  const totalLearners = serverStats?.totalLearners ?? loadedCount;
  const activeLearners =
    serverStats?.startedLearners ?? learners.filter((l) => l.completedCount >= 1).length;
  const completedOnePlusWeeks =
    serverStats?.weekOnePlusLearners ?? learners.filter((l) => l.completedCount >= 7).length;
  const avgCompleted =
    serverStats?.avgCompleted ??
    (loadedCount > 0 ? learners.reduce((sum, l) => sum + l.completedCount, 0) / loadedCount : 0);

  const handleExportCsv = () => {
    const headers = [
      'Tên học viên',
      'Gmail',
      'Đầu vào (Tuần gợi ý)',
      'Điểm test đầu vào',
      'Số bài đã xong',
      'Đang học bài',
      'Ngày tham gia',
      'Hoạt động gần nhất',
    ];
    const rows = filteredLearners.map((l) => {
      const lesson = getLessonMetaById(l.currentLessonId);
      return [
        l.displayName,
        l.email || '',
        l.recommendedWeek ? `Tuần ${l.recommendedWeek}` : 'Chưa làm test',
        typeof l.placementScore === 'number' ? `${l.placementScore}/12` : '',
        l.completedCount,
        `Tuần ${lesson.weekNumber} · Ngày ${lesson.dayNumber} — ${lesson.weekTitleVi}`,
        formatDateTime(l.createdAt),
        formatDateTime(l.updatedAt),
      ];
    });

    const csvContent =
      '\uFEFF' +
      [headers, ...rows].map((row) => row.map(escapeCsvCell).join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `escapeless-hoc-vien-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <div className="text-xs text-slate-500">
            ESCAPELESS · {languageMode === 'en' ? 'Admin Dashboard' : 'Quản trị học viên'} ·{' '}
            <span className="font-mono text-slate-700">{adminEmail}</span>
          </div>
          <h1 className="text-3xl font-semibold text-slate-900">
            {languageMode === 'en' ? 'Learner Directory & Progress' : 'Danh sách & Tiến độ học viên'}
          </h1>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={loadLearners}
            disabled={loading}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>{languageMode === 'en' ? 'Refresh' : 'Làm mới'}</span>
          </button>

          <button
            type="button"
            onClick={handleExportCsv}
            disabled={filteredLearners.length === 0}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#10A37F] hover:bg-[#0D8A6B] disabled:bg-slate-300 rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{languageMode === 'en' ? 'Export CSV' : 'Xuất danh sách CSV'}</span>
          </button>
        </div>
      </div>

      {/* 4-Column KPI Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-1">
          <div className="text-xs text-slate-500">
            {languageMode === 'en' ? 'Total Learners' : 'Tổng học viên'}
          </div>
          <div className="text-2xl font-mono tabular-nums font-semibold text-slate-900">
            {totalLearners}
          </div>
          <div className="text-xs text-slate-500">
            {languageMode === 'en' ? 'registered via Gmail' : 'tài khoản đã đăng ký'}
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-1">
          <div className="text-xs text-slate-500">
            {languageMode === 'en' ? 'Started Learning' : 'Đã bắt đầu học'}
          </div>
          <div className="text-2xl font-mono tabular-nums font-semibold text-slate-900">
            {activeLearners}
          </div>
          <div className="text-xs text-slate-500">
            {languageMode === 'en' ? 'completed ≥ 1 lesson' : 'hoàn thành từ 1 bài trở lên'}
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-1">
          <div className="text-xs text-slate-500">
            {languageMode === 'en' ? 'Completed 1+ Week' : 'Xong từ 1 tuần trở lên'}
          </div>
          <div className="text-2xl font-mono tabular-nums font-semibold text-[#047857]">
            {completedOnePlusWeeks}
          </div>
          <div className="text-xs text-slate-500">
            {languageMode === 'en' ? 'completed 7+ lessons' : 'đạt từ 7 bài trở lên'}
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-1">
          <div className="text-xs text-slate-500">
            {languageMode === 'en' ? 'Avg. Lessons Done' : 'Trung bình bài đã xong'}
          </div>
          <div className="text-2xl font-mono tabular-nums font-semibold text-slate-900">
            {avgCompleted.toFixed(1)}
          </div>
          <div className="text-xs text-slate-500">
            {languageMode === 'en'
              ? `out of ${totalPublishedLessons} live lessons`
              : `trên tổng ${totalPublishedLessons} bài đang mở`}
          </div>
        </div>
      </section>

      {errorMsg && (
        <div className="flex items-start gap-2.5 text-xs text-[#991B1B] bg-[#FEF2F2] border border-[#FECACA] rounded-xl p-4">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Search & Filter Controls */}
      <section className="bg-white border border-slate-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="relative flex-1 min-w-[240px] max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              languageMode === 'en'
                ? 'Search by learner name or Gmail…'
                : 'Tìm theo tên học viên hoặc Gmail…'
            }
            className="w-full pl-9 pr-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-[#10A37F]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
          {[
            { id: 'all' as ProgressFilter, vi: 'Tất cả', en: 'All' },
            { id: 'not_started' as ProgressFilter, vi: 'Mới vào (0)', en: 'New (0)' },
            { id: 'in_progress' as ProgressFilter, vi: 'Đang học (1–6)', en: 'Active (1–6)' },
            { id: 'week1_done' as ProgressFilter, vi: 'Đạt 1+ tuần (7+)', en: '1+ Week (7+)' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                filter === tab.id
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {languageMode === 'en' ? tab.en : tab.vi}
            </button>
          ))}
        </div>
      </section>

      {/* Learner Directory Table */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        {loading ? (
          <div className="p-12 flex items-center justify-center gap-2.5 text-sm text-slate-500">
            <Loader2 className="w-4 h-4 animate-spin text-[#10A37F]" />
            <span>
              {languageMode === 'en' ? 'Loading learners…' : 'Đang tải danh sách học viên…'}
            </span>
          </div>
        ) : filteredLearners.length === 0 ? (
          <div className="p-12 text-center space-y-2">
            <Users className="w-7 h-7 text-slate-300 mx-auto" />
            <p className="text-sm font-medium text-slate-700">
              {learners.length === 0
                ? languageMode === 'en'
                  ? 'No learners registered yet'
                  : 'Chưa có học viên nào đăng ký'
                : languageMode === 'en'
                  ? 'No learners match your search'
                  : 'Không tìm thấy học viên phù hợp với bộ lọc'}
            </p>
            <p className="text-xs text-slate-500">
              {learners.length === 0
                ? languageMode === 'en'
                  ? 'As soon as learners sign in with Gmail, their name, email, and progress appear here.'
                  : 'Ngay khi học viên đăng nhập bằng Gmail, tên, email và tiến độ từng bài sẽ tự động hiển thị ở đây.'
                : languageMode === 'en'
                  ? 'Try clearing your search or switching the filter tab.'
                  : 'Thử xóa từ khóa tìm kiếm hoặc chọn tab Tất cả nhé.'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs text-slate-500">
                  <th className="py-3 px-5 font-medium">
                    {languageMode === 'en' ? 'Learner' : 'Học viên'}
                  </th>
                  <th className="py-3 px-5 font-medium">
                    {languageMode === 'en' ? 'Placement' : 'Đầu vào'}
                  </th>
                  <th className="py-3 px-5 font-medium">
                    {languageMode === 'en' ? 'Current Lesson' : 'Bài đang học'}
                  </th>
                  <th className="py-3 px-5 font-medium w-44">
                    {languageMode === 'en' ? 'Overall Progress' : 'Tổng tiến độ'}
                  </th>
                  <th className="py-3 px-5 font-medium hidden md:table-cell">
                    {languageMode === 'en' ? 'Last Active' : 'Cập nhật gần nhất'}
                  </th>
                  <th className="py-3 px-5 font-medium w-24 text-right">
                    {languageMode === 'en' ? 'Details' : 'Chi tiết'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredLearners.map((learner) => {
                  const currentLesson = getLessonMetaById(learner.currentLessonId);
                  const pct = Math.min(
                    100,
                    Math.round((learner.completedCount / totalPublishedLessons) * 100)
                  );
                  const isExpanded = expandedUid === learner.userId;
                  const detailItems = detailsByUid[learner.userId];
                  const completedSet = new Set(
                    (detailItems || []).filter((i) => i.completed).map((i) => i.lessonId)
                  );
                  const completedWeekCounts: Record<number, number> = {};
                  completedSet.forEach((id) => {
                    const parsed = parseLessonId(id);
                    if (parsed) {
                      completedWeekCounts[parsed.weekNumber] =
                        (completedWeekCounts[parsed.weekNumber] || 0) + 1;
                    }
                  });
                  const completedLessonsList = Array.from(completedSet)
                    .map((id) => getLessonMetaById(id))
                    .sort((a, b) => a.weekNumber - b.weekNumber || a.dayNumber - b.dayNumber);

                  return (
                    <React.Fragment key={learner.userId}>
                      <tr className="hover:bg-slate-50/70">
                        <td className="py-3.5 px-5">
                          <div className="font-semibold text-slate-900">{learner.displayName}</div>
                          <div className="text-xs text-slate-500">
                            {learner.email || (
                              <span className="italic text-slate-400">
                                {languageMode === 'en'
                                  ? 'Email syncs on next login'
                                  : 'Gmail sẽ cập nhật ở lần đăng nhập tới'}
                              </span>
                            )}
                          </div>
                        </td>

                        <td className="py-3.5 px-5 whitespace-nowrap">
                          {learner.recommendedWeek ? (
                            <div>
                              <div className="text-xs font-semibold text-[#047857]">
                                {languageMode === 'en'
                                  ? `Week ${learner.recommendedWeek}`
                                  : `Tuần ${learner.recommendedWeek}`}
                              </div>
                              {typeof learner.placementScore === 'number' && (
                                <div className="text-xs font-mono tabular-nums text-slate-500">
                                  {learner.placementScore}/8
                                </div>
                              )}
                            </div>
                          ) : (
                            <span className="text-xs text-slate-400">
                              {languageMode === 'en' ? 'Not taken' : 'Chưa test'}
                            </span>
                          )}
                        </td>

                        <td className="py-3.5 px-5">
                          <div className="text-xs font-mono tabular-nums text-slate-500">
                            {languageMode === 'en'
                              ? `Week ${currentLesson.weekNumber} · Day ${currentLesson.dayNumber}`
                              : `Tuần ${currentLesson.weekNumber} · Ngày ${currentLesson.dayNumber}`}
                          </div>
                          <div className="text-sm text-slate-800 font-medium">
                            {languageMode === 'en' ? currentLesson.weekTitleEn : currentLesson.weekTitleVi}
                          </div>
                        </td>

                        <td className="py-3.5 px-5">
                          <div className="flex items-center gap-2.5">
                            <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-[#10A37F] transition-all"
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                            <span className="text-xs font-mono tabular-nums font-semibold text-slate-700 whitespace-nowrap">
                              {learner.completedCount}/{totalPublishedLessons}
                            </span>
                          </div>
                        </td>

                        <td className="py-3.5 px-5 text-xs font-mono tabular-nums text-slate-500 hidden md:table-cell whitespace-nowrap">
                          {formatDateTime(learner.updatedAt || learner.createdAt)}
                        </td>

                        <td className="py-3.5 px-5 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => toggleExpandLearner(learner.userId)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#0D8A6B] hover:underline whitespace-nowrap"
                          >
                            <span>
                              {isExpanded
                                ? languageMode === 'en'
                                  ? 'Hide'
                                  : 'Thu gọn'
                                : languageMode === 'en'
                                  ? 'View'
                                  : 'Xem bài'}
                            </span>
                            {isExpanded ? (
                              <ChevronUp className="w-3.5 h-3.5" />
                            ) : (
                              <ChevronDown className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </td>
                      </tr>

                      {isExpanded && (
                        <tr className="bg-slate-50/70">
                          <td colSpan={6} className="px-5 py-4">
                            <div className="space-y-4">
                              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                                <span>
                                  {languageMode === 'en' ? 'Joined:' : 'Ngày tham gia:'}{' '}
                                  <strong className="font-mono tabular-nums text-slate-700">
                                    {formatDateTime(learner.createdAt)}
                                  </strong>
                                </span>
                                <span>
                                  {languageMode === 'en' ? 'Voice:' : 'Giọng nghe:'}{' '}
                                  <strong className="text-slate-700">{learner.preferredVoice}</strong>{' '}
                                  · {languageMode === 'en' ? 'View:' : 'Hiển thị:'}{' '}
                                  <strong className="text-slate-700">{learner.languageMode}</strong>
                                </span>
                              </div>

                              {/* Admin: Assign Starting Week */}
                              <div className="bg-white border border-slate-200 rounded-lg p-3 flex flex-wrap items-center justify-between gap-3">
                                <div className="text-xs text-slate-600">
                                  <span className="font-semibold text-slate-800">
                                    {languageMode === 'en' ? 'Assign Starting Week:' : 'Xếp tuần bắt đầu:'}
                                  </span>{' '}
                                  <span>
                                    {languageMode === 'en'
                                      ? 'Unlocks all weeks before the chosen week and opens Day 1.'
                                      : 'Mở khóa các tuần trước đó và đưa học viên tới Ngày 1 của tuần được chọn.'}
                                  </span>
                                </div>
                                <div className="flex items-center gap-2 shrink-0">
                                  <select
                                    value={weekDraftByUid[learner.userId] ?? learner.recommendedWeek ?? 1}
                                    onChange={(e) =>
                                      setWeekDraftByUid((prev) => ({
                                        ...prev,
                                        [learner.userId]: Number(e.target.value),
                                      }))
                                    }
                                    className="px-2.5 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:outline-none focus:border-[#10A37F]"
                                  >
                                    {publishedWeeks.map((w) => (
                                      <option key={w.weekNumber} value={w.weekNumber}>
                                        {languageMode === 'en'
                                          ? `Week ${w.weekNumber} · ${w.title.en}`
                                          : `Tuần ${w.weekNumber} · ${w.title.vi}`}
                                      </option>
                                    ))}
                                  </select>
                                  <button
                                    type="button"
                                    onClick={() => handleAssignStartWeek(learner)}
                                    disabled={savingWeekUid === learner.userId}
                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#10A37F] hover:bg-[#0D8A6B] disabled:opacity-60 rounded-md transition-colors whitespace-nowrap"
                                  >
                                    {savingWeekUid === learner.userId && (
                                      <Loader2 className="w-3 h-3 animate-spin" />
                                    )}
                                    <span>{languageMode === 'en' ? 'Apply' : 'Lưu tuần'}</span>
                                  </button>
                                  {savedWeekUid === learner.userId && (
                                    <span className="text-xs font-medium text-[#047857]">
                                      {languageMode === 'en' ? 'Saved' : 'Đã lưu'}
                                    </span>
                                  )}
                                </div>
                              </div>

                              {loadingDetailUid === learner.userId ? (
                                <div className="flex items-center gap-2 text-xs text-slate-500 py-2">
                                  <Loader2 className="w-3.5 h-3.5 animate-spin text-[#10A37F]" />
                                  <span>
                                    {languageMode === 'en'
                                      ? 'Loading completed lessons…'
                                      : 'Đang tải chi tiết từng bài…'}
                                  </span>
                                </div>
                              ) : (
                                <div className="space-y-3">
                                  {/* Compact Week-by-Week Progress Grid (Weeks 1–25) */}
                                  <div className="grid grid-cols-5 sm:grid-cols-9 lg:grid-cols-13 gap-1.5">
                                    {publishedWeeks.map((week) => {
                                      const weekDoneCount = completedWeekCounts[week.weekNumber] || 0;
                                      return (
                                        <div
                                          key={week.weekNumber}
                                          title={`Tuần ${week.weekNumber}: ${week.title.vi} (${weekDoneCount}/7)`}
                                          className={`px-2 py-1.5 rounded-md border text-center font-mono tabular-nums text-xs ${
                                            weekDoneCount === 7
                                              ? 'bg-[#ECFDF5] border-[#10A37F] text-[#047857] font-semibold'
                                              : weekDoneCount > 0
                                                ? 'bg-[#ECFDF5]/60 border-[#A7F3D0] text-[#065F46]'
                                                : 'bg-white border-slate-200 text-slate-400'
                                          }`}
                                        >
                                          <div>W{week.weekNumber}</div>
                                          <div className="text-xs">{weekDoneCount}/7</div>
                                        </div>
                                      );
                                    })}
                                  </div>

                                  {completedLessonsList.length > 0 ? (
                                    <div className="space-y-1.5">
                                      <div className="text-xs font-medium text-slate-600">
                                        {languageMode === 'en'
                                          ? `Completed lessons (${completedLessonsList.length}):`
                                          : `Các bài đã hoàn thành (${completedLessonsList.length} bài):`}
                                      </div>
                                      <div className="flex flex-wrap gap-1.5">
                                        {completedLessonsList.map((lesson) => (
                                          <span
                                            key={lesson.id}
                                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#ECFDF5] border border-[#A7F3D0] text-[#065F46] text-xs"
                                          >
                                            <CheckCircle2 className="w-3 h-3 text-[#10A37F] shrink-0" />
                                            <span className="font-mono tabular-nums">
                                              W{lesson.weekNumber}·D{lesson.dayNumber}
                                            </span>
                                            <span>{lesson.weekTitleVi}</span>
                                          </span>
                                        ))}
                                      </div>
                                    </div>
                                  ) : (
                                    <div className="text-xs text-slate-500">
                                      {languageMode === 'en'
                                        ? 'No lessons completed yet.'
                                        : 'Học viên chưa đánh dấu hoàn thành bài nào.'}
                                    </div>
                                  )}

                                  {/* Daily Voice Recordings for Comparison */}
                                  {(recordingsByUid[learner.userId] || []).length > 0 && (
                                    <div className="pt-2 border-t border-slate-200/80 space-y-2">
                                      <div className="text-xs font-medium text-slate-600 flex items-center gap-1.5">
                                        <Mic className="w-3.5 h-3.5 text-[#10A37F]" />
                                        <span>
                                          {languageMode === 'en'
                                            ? `Daily voice recordings (${recordingsByUid[learner.userId].length}):`
                                            : `Bản thu âm đối chiếu theo ngày (${recordingsByUid[learner.userId].length}):`}
                                        </span>
                                      </div>
                                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                        {recordingsByUid[learner.userId].map((rec) => {
                                          const recLesson = getLessonMetaById(rec.lessonId);
                                          const playUrl = recordingUrls[rec.path];
                                          return (
                                            <div
                                              key={`${rec.lessonId}-${rec.day}`}
                                              className="bg-white border border-slate-200 rounded-lg p-2.5 space-y-2"
                                            >
                                              <div className="flex items-center justify-between gap-2 text-xs">
                                                <span className="font-medium text-slate-800 truncate">
                                                  <span className="font-mono text-[#047857]">
                                                    W{recLesson.weekNumber}·D{recLesson.dayNumber}
                                                  </span>{' '}
                                                  · {rec.day} ({rec.durationSec}s)
                                                </span>
                                                {!playUrl && (
                                                  <button
                                                    type="button"
                                                    onClick={() => handleLoadRecordingUrl(rec.path)}
                                                    disabled={loadingRecPath === rec.path}
                                                    className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-[#047857] bg-[#ECFDF5] hover:bg-[#D1FAE5] rounded-md whitespace-nowrap shrink-0"
                                                  >
                                                    {loadingRecPath === rec.path ? (
                                                      <Loader2 className="w-3 h-3 animate-spin" />
                                                    ) : (
                                                      <Volume2 className="w-3 h-3" />
                                                    )}
                                                    <span>{languageMode === 'en' ? 'Listen' : 'Nghe'}</span>
                                                  </button>
                                                )}
                                              </div>
                                              {playUrl && (
                                                <audio
                                                  key={playUrl}
                                                  controls
                                                  playsInline
                                                  preload="metadata"
                                                  src={playUrl}
                                                  className="w-full h-8"
                                                />
                                              )}
                                            </div>
                                          );
                                        })}
                                      </div>
                                    </div>
                                  )}

                                  {/* Error Bank & AI Gemini Feedback Assistant */}
                                  <div className="pt-3 border-t border-slate-200/80 space-y-3">
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                      <div className="text-xs font-semibold text-slate-800 flex items-center gap-1.5">
                                        <BookMarked className="w-3.5 h-3.5 text-[#10A37F]" />
                                        <span>
                                          {languageMode === 'en'
                                            ? `Learner Error Bank (${(errorBankByUid[learner.userId] || []).length})`
                                            : `Error Bank · Sổ tay lỗi của học viên (${(errorBankByUid[learner.userId] || []).length})`}
                                        </span>
                                      </div>
                                    </div>

                                    <div className="bg-white border border-slate-200 rounded-lg p-3.5 space-y-3">
                                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                        <select
                                          value={ebLessonId}
                                          onChange={(e) => setEbLessonId(e.target.value)}
                                          className="px-2.5 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-md"
                                        >
                                          {allLessonOptions.map((opt) => (
                                            <option key={opt.id} value={opt.id}>
                                              {opt.label}
                                            </option>
                                          ))}
                                        </select>
                                        <select
                                          value={ebCategory}
                                          onChange={(e) =>
                                            setEbCategory(e.target.value as ErrorBankCategory)
                                          }
                                          className="px-2.5 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-md"
                                        >
                                          <option value="pronunciation">Phát âm (Pronunciation)</option>
                                          <option value="grammar">Ngữ pháp (Grammar)</option>
                                          <option value="vocabulary">Từ vựng (Vocabulary)</option>
                                          <option value="fluency">Trôi chảy (Fluency)</option>
                                        </select>
                                      </div>

                                      <div className="flex flex-wrap items-center gap-2">
                                        <input
                                          type="text"
                                          value={ebDraftNote}
                                          onChange={(e) => setEbDraftNote(e.target.value)}
                                          placeholder="Ghi chú nhanh lỗi học viên (vd: quên âm cuối /m/ ở name, nói 'My name An' thiếu is)…"
                                          className="flex-1 min-w-[220px] px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:outline-none focus:border-[#10A37F]"
                                        />
                                        <button
                                          type="button"
                                          onClick={handleAiTuneFeedback}
                                          disabled={tuningAi || (!ebDraftNote.trim() && !ebMistake.trim())}
                                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#047857] bg-[#ECFDF5] border border-[#A7F3D0] hover:bg-[#D1FAE5] disabled:opacity-50 rounded-md whitespace-nowrap"
                                        >
                                          {tuningAi ? (
                                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                          ) : (
                                            <Sparkles className="w-3.5 h-3.5" />
                                          )}
                                          <span>AI tinh chỉnh &amp; giải nghĩa</span>
                                        </button>
                                      </div>

                                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                        <input
                                          type="text"
                                          value={ebMistake}
                                          onChange={(e) => setEbMistake(e.target.value)}
                                          placeholder="Lỗi / câu học viên nói"
                                          className="px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-md"
                                        />
                                        <div className="flex items-center gap-1.5">
                                          <input
                                            type="text"
                                            value={ebCorrected}
                                            onChange={(e) => setEbCorrected(e.target.value)}
                                            placeholder="Câu tiếng Anh chuẩn tự nhiên"
                                            className="flex-1 px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-md"
                                          />
                                          {ebCorrected.trim() && (
                                            <button
                                              type="button"
                                              onClick={() => speakText(ebCorrected.trim(), { rate: 1.0 })}
                                              title="Nghe thử câu chuẩn"
                                              className="p-1.5 text-[#047857] bg-[#ECFDF5] rounded-md hover:bg-[#D1FAE5]"
                                            >
                                              <Volume2 className="w-3.5 h-3.5" />
                                            </button>
                                          )}
                                        </div>
                                      </div>

                                      <textarea
                                        rows={2}
                                        value={ebExplainVi}
                                        onChange={(e) => setEbExplainVi(e.target.value)}
                                        placeholder="Giải thích ngắn gọn & mẹo sửa cho học viên (Tiếng Việt)…"
                                        className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-md"
                                      />

                                      <div className="flex flex-wrap items-center justify-between gap-2">
                                        {ebError ? (
                                          <span className="text-xs text-[#991B1B]">{ebError}</span>
                                        ) : (
                                          <span />
                                        )}
                                        <button
                                          type="button"
                                          onClick={() => handleSaveErrorBankEntry(learner.userId)}
                                          disabled={
                                            savingEb ||
                                            (!ebMistake.trim() && !ebCorrected.trim() && !ebExplainVi.trim())
                                          }
                                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-[#10A37F] hover:bg-[#0D8A6B] disabled:opacity-50 rounded-md"
                                        >
                                          {savingEb && <Loader2 className="w-3 h-3 animate-spin" />}
                                          <span>Lưu vào Error Bank</span>
                                        </button>
                                      </div>
                                    </div>

                                    {(errorBankByUid[learner.userId] || []).length > 0 && (
                                      <div className="space-y-2">
                                        {errorBankByUid[learner.userId].map((eb) => {
                                          const ebLesson = getLessonMetaById(eb.lessonId);
                                          return (
                                            <div
                                              key={eb.id}
                                              className="bg-white border border-slate-200 rounded-lg p-3 text-xs space-y-1"
                                            >
                                              <div className="flex items-center justify-between gap-2">
                                                <div className="flex flex-wrap items-center gap-1.5">
                                                  <span className="font-mono font-semibold text-[#047857]">
                                                    W{ebLesson.weekNumber}·D{ebLesson.dayNumber}
                                                  </span>
                                                  <span className="text-slate-400">· {eb.day}</span>
                                                  <span className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 text-xs uppercase">
                                                    {eb.category}
                                                  </span>
                                                </div>
                                                <button
                                                  type="button"
                                                  onClick={() =>
                                                    handleDeleteErrorBankEntry(learner.userId, eb.id)
                                                  }
                                                  className="text-slate-400 hover:text-[#DC2626] p-1"
                                                  title="Xóa mục này"
                                                >
                                                  <Trash2 className="w-3.5 h-3.5" />
                                                </button>
                                              </div>
                                              {eb.learnerMistake && (
                                                <div className="text-slate-600">
                                                  <span className="font-medium text-slate-500">Điểm cần sửa:</span>{' '}
                                                  <span className="text-[#B91C1C] font-medium">{eb.learnerMistake}</span>
                                                </div>
                                              )}
                                              {eb.correctedEn && (
                                                <div className="font-semibold text-slate-900 flex items-center gap-1.5">
                                                  <span>→ {eb.correctedEn}</span>
                                                  <button
                                                    type="button"
                                                    onClick={() => speakText(eb.correctedEn, { rate: 1.0 })}
                                                    className="text-[#10A37F] hover:text-[#047857]"
                                                  >
                                                    <Volume2 className="w-3.5 h-3.5" />
                                                  </button>
                                                </div>
                                              )}
                                              {eb.explanationVi && (
                                                <div className="text-slate-600">{eb.explanationVi}</div>
                                              )}
                                            </div>
                                          );
                                        })}
                                      </div>
                                    )}
                                  </div>
                                </div>
                              )}
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Pagination: newest activity first, sorted on the server */}
      {!loading && learners.length > 0 && (
        <section className="flex flex-col items-center gap-2">
          <p className="text-xs text-slate-500 text-center">
            {languageMode === 'en'
              ? `Showing ${loadedCount} of ${totalLearners} learners (most recent activity first). Search, filters and CSV export apply to loaded learners.`
              : `Đang hiển thị ${loadedCount}/${totalLearners} học viên (hoạt động gần nhất lên trước). Tìm kiếm, bộ lọc và xuất CSV áp dụng cho các học viên đã tải.`}
          </p>
          {hasMore && (
            <button
              type="button"
              onClick={loadMoreLearners}
              disabled={loadingMore}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 disabled:opacity-60 rounded-lg transition-colors whitespace-nowrap"
            >
              {loadingMore ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin text-[#10A37F]" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
              <span>
                {languageMode === 'en'
                  ? `Load ${ADMIN_PAGE_SIZE} more`
                  : `Tải thêm ${ADMIN_PAGE_SIZE} học viên`}
              </span>
            </button>
          )}
        </section>
      )}
    </div>
  );
};
