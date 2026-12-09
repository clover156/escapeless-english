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
  CalendarClock,
  Mail,
  Copy,
  Check,
} from 'lucide-react';
import {
  CEFR_STAGES,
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
  CoachingRequestRecord,
  CoachingRequestStatus,
  ErrorBankCategory,
  ErrorBankEntry,
  LearnerRecordingItem,
  fetchCoachingRequestsAdmin,
  fetchLearnerErrorBank,
  fetchLearnerLessonProgressAdmin,
  fetchLearnerRecordingsAdmin,
  fetchLearnerStatsAdmin,
  fetchLearnersPageAdmin,
  getRecordingDownloadUrl,
  saveLearnerErrorBankAdmin,
  setLearnerStartWeekAdmin,
  tuneFeedbackWithAi,
  updateCoachingRequestStatusAdmin,
  vnTodayKey,
} from '../lib/firebase';
import { speakText } from '../utils/speech';
import { LanguageMode } from '../types/curriculum';

const ADMIN_PAGE_SIZE = 50;

interface AdminDashboardProps {
  adminEmail: string;
  languageMode: LanguageMode;
}

type AdminTab = 'learners' | 'coaching';
type ProgressFilter = 'all' | 'not_started' | 'in_progress' | 'week1_done';
type CoachingFilter = 'all' | CoachingRequestStatus;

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

const COACHING_STATUS_STYLES: Record<CoachingRequestStatus, { vi: string; en: string; cls: string }> = {
  pending: {
    vi: 'Chờ liên hệ',
    en: 'Pending',
    cls: 'bg-[#FFFBEB] dark:bg-amber-950/50 border-[#FDE68A] dark:border-amber-800 text-[#92400E] dark:text-amber-300',
  },
  contacted: {
    vi: 'Đã nhắn lại',
    en: 'Contacted',
    cls: 'bg-[#EFF6FF] dark:bg-blue-950/50 border-[#BFDBFE] dark:border-blue-800 text-[#1D4ED8] dark:text-blue-300',
  },
  scheduled: {
    vi: 'Đã chốt lịch',
    en: 'Scheduled',
    cls: 'bg-[#ECFDF5] dark:bg-emerald-950/50 border-[#A7F3D0] dark:border-emerald-800 text-[#047857] dark:text-emerald-300',
  },
  archived: {
    vi: 'Đã lưu trữ',
    en: 'Archived',
    cls: 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400',
  },
};

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ adminEmail, languageMode }) => {
  const [activeTab, setActiveTab] = useState<AdminTab>('learners');

  const [learners, setLearners] = useState<AdminLearnerSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [nextCursor, setNextCursor] = useState<AdminLearnerCursor | null>(null);
  const [hasMore, setHasMore] = useState(false);
  const [serverStats, setServerStats] = useState<AdminLearnerStats | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<ProgressFilter>('all');

  const [coachingRequests, setCoachingRequests] = useState<CoachingRequestRecord[]>([]);
  const [loadingCoaching, setLoadingCoaching] = useState(true);
  const [coachingFilter, setCoachingFilter] = useState<CoachingFilter>('all');
  const [coachingNoteDraft, setCoachingNoteDraft] = useState<Record<string, string>>({});
  const [savingReqId, setSavingReqId] = useState<string | null>(null);
  const [copiedContactId, setCopiedContactId] = useState<string | null>(null);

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
  const totalPublishedLessons = TOTAL_PUBLISHED_LESSONS;

  const ebParsed = parseLessonId(ebLessonId) || { weekNumber: 1, dayNumber: 1 };

  const loadErrorText =
    languageMode === 'en'
      ? 'Could not load learner records. Please make sure you are signed in with a verified admin Gmail.'
      : 'Không thể tải danh sách học viên lúc này. Hãy đảm bảo bạn đang đăng nhập bằng tài khoản Gmail admin đã xác minh.';

  const loadCoachingRequests = useCallback(async () => {
    setLoadingCoaching(true);
    try {
      const list = await fetchCoachingRequestsAdmin(100);
      setCoachingRequests(list);
      setCoachingNoteDraft((prev) => {
        const next = { ...prev };
        for (const r of list) {
          if (next[r.id] === undefined) next[r.id] = r.adminNote;
        }
        return next;
      });
    } catch (err) {
      console.error('Admin coaching requests fetch error:', err);
    } finally {
      setLoadingCoaching(false);
    }
  }, []);

  const loadLearners = useCallback(async () => {
    setLoading(true);
    setErrorMsg(null);
    setDetailsByUid({});
    setExpandedUid(null);

    const statsPromise = fetchLearnerStatsAdmin()
      .then((stats) => setServerStats(stats))
      .catch((err) => {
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

  const handleRefreshAll = () => {
    void loadLearners();
    void loadCoachingRequests();
  };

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
    void loadLearners();
    void loadCoachingRequests();
  }, [loadLearners, loadCoachingRequests]);

  const handleUpdateCoachingStatus = async (
    req: CoachingRequestRecord,
    nextStatus: CoachingRequestStatus
  ) => {
    setSavingReqId(req.id);
    setErrorMsg(null);
    const note = coachingNoteDraft[req.id] ?? req.adminNote;
    try {
      await updateCoachingRequestStatusAdmin({
        requestId: req.id,
        status: nextStatus,
        adminNote: note,
      });
      setCoachingRequests((prev) =>
        prev.map((item) =>
          item.id === req.id
            ? { ...item, status: nextStatus, adminNote: note, updatedAt: new Date() }
            : item
        )
      );
    } catch (err) {
      console.error('Failed to update coaching request status:', err);
      setErrorMsg(
        languageMode === 'en'
          ? 'Could not update request status right now.'
          : 'Chưa cập nhật được trạng thái yêu cầu kèm 1-1 lúc này.'
      );
    } finally {
      setSavingReqId(null);
    }
  };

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
          : 'Không gọi được trợ lý AI lúc này.'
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

  const pendingCoachingCount = useMemo(
    () => coachingRequests.filter((r) => r.status === 'pending').length,
    [coachingRequests]
  );

  const filteredCoachingRequests = useMemo(() => {
    if (coachingFilter === 'all') return coachingRequests;
    return coachingRequests.filter((r) => r.status === coachingFilter);
  }, [coachingRequests, coachingFilter]);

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
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-7">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <div className="text-xs text-slate-500 dark:text-slate-400">
            ESCAPELESS · {languageMode === 'en' ? 'Admin Dashboard' : 'Quản trị học viên'} ·{' '}
            <span className="font-mono text-slate-700 dark:text-slate-200">{adminEmail}</span>
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            {languageMode === 'en' ? 'Learner Directory & 1-on-1 Inbox' : 'Quản trị Học viên & Kèm 1-1'}
          </h1>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleRefreshAll}
            disabled={loading || loadingCoaching}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-colors whitespace-nowrap shrink-0"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading || loadingCoaching ? 'animate-spin' : ''}`} />
            <span>{languageMode === 'en' ? 'Refresh' : 'Làm mới'}</span>
          </button>

          {activeTab === 'learners' && (
            <button
              type="button"
              onClick={handleExportCsv}
              disabled={filteredLearners.length === 0}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#10A37F] hover:bg-[#0D8A6B] disabled:bg-slate-300 dark:disabled:bg-slate-700 rounded-xl transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{languageMode === 'en' ? 'Export CSV' : 'Xuất CSV'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Primary Tab Bar: Learners vs. 1-on-1 Coaching Requests */}
      <div className="inline-flex items-center gap-1 p-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl">
        <button
          type="button"
          onClick={() => setActiveTab('learners')}
          className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-colors whitespace-nowrap ${
            activeTab === 'learners'
              ? 'bg-[#18181B] dark:bg-white text-white dark:text-slate-950'
              : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <Users className="w-4 h-4 shrink-0" />
          <span>{languageMode === 'en' ? `Learners (${totalLearners})` : `Học viên (${totalLearners})`}</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('coaching')}
          className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-colors whitespace-nowrap ${
            activeTab === 'coaching'
              ? 'bg-[#18181B] dark:bg-white text-white dark:text-slate-950'
              : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <CalendarClock className="w-4 h-4 shrink-0" />
          <span>
            {languageMode === 'en' ? '1-on-1 Requests' : 'Yêu cầu kèm 1-1'}
          </span>
          {pendingCoachingCount > 0 && (
            <span className="px-1.5 py-0.5 text-[11px] font-mono font-bold rounded-md bg-[#10A37F] text-white">
              {pendingCoachingCount}
            </span>
          )}
        </button>
      </div>

      {errorMsg && (
        <div className="flex items-start gap-2.5 text-xs text-[#991B1B] dark:text-rose-200 bg-[#FEF2F2] dark:bg-rose-950/50 border border-[#FECACA] dark:border-rose-800 rounded-xl p-4">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* TAB 2: 1-ON-1 COACHING REQUESTS INBOX */}
      {activeTab === 'coaching' && (
        <section className="space-y-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="text-sm text-slate-600 dark:text-slate-300">
              {languageMode === 'en'
                ? `${coachingRequests.length} total requests · ${pendingCoachingCount} pending`
                : `Tổng ${coachingRequests.length} yêu cầu · ${pendingCoachingCount} đang chờ liên hệ`}
            </div>
            <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
              {(
                [
                  { id: 'all', vi: 'Tất cả', en: 'All' },
                  { id: 'pending', vi: 'Chờ liên hệ', en: 'Pending' },
                  { id: 'contacted', vi: 'Đã nhắn lại', en: 'Contacted' },
                  { id: 'scheduled', vi: 'Đã chốt lịch', en: 'Scheduled' },
                  { id: 'archived', vi: 'Lưu trữ', en: 'Archived' },
                ] as { id: CoachingFilter; vi: string; en: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCoachingFilter(tab.id)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                    coachingFilter === tab.id
                      ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-white shadow-2xs'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {languageMode === 'en' ? tab.en : tab.vi}
                </button>
              ))}
            </div>
          </div>

          {loadingCoaching ? (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-12 flex items-center justify-center gap-2.5 text-sm text-slate-500 dark:text-slate-400">
              <Loader2 className="w-4 h-4 animate-spin text-[#10A37F]" />
              <span>
                {languageMode === 'en'
                  ? 'Loading 1-on-1 coaching requests…'
                  : 'Đang tải danh sách yêu cầu kèm 1-1…'}
              </span>
            </div>
          ) : filteredCoachingRequests.length === 0 ? (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-12 text-center space-y-2">
              <CalendarClock className="w-7 h-7 text-slate-300 dark:text-slate-600 mx-auto" />
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                {languageMode === 'en'
                  ? 'No 1-on-1 requests in this view yet'
                  : 'Chưa có yêu cầu kèm 1-1 nào trong mục này'}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {languageMode === 'en'
                  ? 'Whenever a signed-in learner submits the 1-on-1 form, it appears here immediately.'
                  : 'Ngay khi học viên bấm gửi form đăng ký kèm 1-1, thông tin sẽ xuất hiện trực tiếp tại đây.'}
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredCoachingRequests.map((req) => {
                const st = COACHING_STATUS_STYLES[req.status];
                const isEmailContact = req.contact.includes('@');
                const replyHref = isEmailContact
                  ? `mailto:${encodeURIComponent(req.contact)}?subject=${encodeURIComponent(
                      `[Escapeless English] Xác nhận lịch kèm 1-on-1 cho ${req.learnerName}`
                    )}&body=${encodeURIComponent(
                      `Chào ${req.learnerName},\n\nCảm ơn bạn đã đăng ký buổi kèm 1-on-1 cuối tuần (${req.schedule}). Mình đã nhận thông tin và muốn xác nhận giờ học cụ thể với bạn nhé!\n\nThân mến,\nEscapeless English`
                    )}`
                  : null;

                return (
                  <div
                    key={req.id}
                    className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-base font-bold text-slate-900 dark:text-white">
                            {req.learnerName}
                          </h3>
                          <span
                            className={`px-2 py-0.5 text-[11px] font-semibold rounded-md border ${st.cls}`}
                          >
                            {languageMode === 'en' ? st.en : st.vi}
                          </span>
                          <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                            · {req.completedCount} {languageMode === 'en' ? 'lessons done' : 'bài đã xong'}
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
                          <span className="font-mono font-semibold text-[#047857] dark:text-emerald-400">
                            {req.contact}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              navigator.clipboard?.writeText(req.contact);
                              setCopiedContactId(req.id);
                              window.setTimeout(() => setCopiedContactId(null), 1500);
                            }}
                            className="inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white rounded-md"
                          >
                            {copiedContactId === req.id ? (
                              <Check className="w-3 h-3 text-[#10A37F]" />
                            ) : (
                              <Copy className="w-3 h-3" />
                            )}
                            <span>{copiedContactId === req.id ? 'Đã chép' : 'Chép'}</span>
                          </button>
                          <span className="text-slate-400">·</span>
                          <span>{formatDateTime(req.createdAt)}</span>
                        </div>
                      </div>

                      {replyHref && (
                        <a
                          href={replyHref}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#10A37F] hover:bg-[#0D8A6B] rounded-xl transition-colors whitespace-nowrap"
                        >
                          <Mail className="w-3.5 h-3.5" />
                          <span>{languageMode === 'en' ? 'Reply via Email' : 'Trả lời Email'}</span>
                        </a>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                      <div className="bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 rounded-xl p-3">
                        <div className="text-slate-500 dark:text-slate-400 font-medium mb-1">
                          {languageMode === 'en' ? 'Preferred Schedule' : 'Khung giờ mong muốn'}
                        </div>
                        <div className="font-semibold text-slate-900 dark:text-white">
                          {req.schedule || '—'}
                        </div>
                      </div>
                      <div className="bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 rounded-xl p-3">
                        <div className="text-slate-500 dark:text-slate-400 font-medium mb-1">
                          {languageMode === 'en' ? 'Focus / Speaking Goal' : 'Điểm muốn được sửa kỹ'}
                        </div>
                        <div className="text-slate-800 dark:text-slate-200 leading-relaxed">
                          {req.trickySounds || '—'}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <input
                        type="text"
                        maxLength={500}
                        value={coachingNoteDraft[req.id] ?? req.adminNote}
                        onChange={(e) =>
                          setCoachingNoteDraft((prev) => ({ ...prev, [req.id]: e.target.value }))
                        }
                        placeholder={
                          languageMode === 'en'
                            ? 'Internal admin note (e.g. confirmed Sat 9:00 AM via Google Meet)…'
                            : 'Ghi chú nội bộ của Admin (vd: đã chốt Thứ 7 9h sáng qua Google Meet)…'
                        }
                        className="flex-1 min-w-[220px] px-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:border-[#10A37F]"
                      />
                      <div className="flex flex-wrap items-center gap-1.5">
                        {(['pending', 'contacted', 'scheduled', 'archived'] as CoachingRequestStatus[]).map(
                          (statusOption) => (
                            <button
                              key={statusOption}
                              type="button"
                              disabled={savingReqId === req.id}
                              onClick={() => handleUpdateCoachingStatus(req, statusOption)}
                              className={`px-2.5 py-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap ${
                                req.status === statusOption
                                  ? 'bg-[#18181B] dark:bg-white text-white dark:text-slate-950 border-transparent'
                                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
                              }`}
                            >
                              {languageMode === 'en'
                                ? COACHING_STATUS_STYLES[statusOption].en
                                : COACHING_STATUS_STYLES[statusOption].vi}
                            </button>
                          )
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* TAB 1: LEARNER DIRECTORY & PROGRESS */}
      {activeTab === 'learners' && (
        <>
          {/* 4-Column KPI Strip */}
          <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-1">
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {languageMode === 'en' ? 'Total Learners' : 'Tổng học viên'}
              </div>
              <div className="text-2xl font-mono tabular-nums font-bold text-slate-900 dark:text-white">
                {totalLearners}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {languageMode === 'en' ? 'registered via Gmail' : 'tài khoản đã đăng ký'}
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-1">
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {languageMode === 'en' ? 'Started Learning' : 'Đã bắt đầu học'}
              </div>
              <div className="text-2xl font-mono tabular-nums font-bold text-slate-900 dark:text-white">
                {activeLearners}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {languageMode === 'en' ? 'completed ≥ 1 lesson' : 'hoàn thành từ 1 bài trở lên'}
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-1">
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {languageMode === 'en' ? 'Completed 1+ Week' : 'Xong từ 1 tuần trở lên'}
              </div>
              <div className="text-2xl font-mono tabular-nums font-bold text-[#047857] dark:text-emerald-400">
                {completedOnePlusWeeks}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {languageMode === 'en' ? 'completed 7+ lessons' : 'đạt từ 7 bài trở lên'}
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-1">
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {languageMode === 'en' ? 'Avg. Lessons Done' : 'Trung bình bài đã xong'}
              </div>
              <div className="text-2xl font-mono tabular-nums font-bold text-slate-900 dark:text-white">
                {avgCompleted.toFixed(1)}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {languageMode === 'en'
                  ? `out of ${totalPublishedLessons.toLocaleString()} live lessons`
                  : `trên tổng ${totalPublishedLessons.toLocaleString()} bài đang mở`}
              </div>
            </div>
          </section>

          {/* Search & Filter Controls */}
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4">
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
                className="w-full pl-9 pr-3 py-2 text-sm bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl focus:bg-white dark:focus:bg-slate-950 focus:outline-none focus:border-[#10A37F]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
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
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                    filter === tab.id
                      ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-white shadow-2xs'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {languageMode === 'en' ? tab.en : tab.vi}
                </button>
              ))}
            </div>
          </section>

          {/* Learner Directory Table */}
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
            {loading ? (
              <div className="p-12 flex items-center justify-center gap-2.5 text-sm text-slate-500 dark:text-slate-400">
                <Loader2 className="w-4 h-4 animate-spin text-[#10A37F]" />
                <span>
                  {languageMode === 'en' ? 'Loading learners…' : 'Đang tải danh sách học viên…'}
                </span>
              </div>
            ) : filteredLearners.length === 0 ? (
              <div className="p-12 text-center space-y-2">
                <Users className="w-7 h-7 text-slate-300 dark:text-slate-600 mx-auto" />
                <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                  {learners.length === 0
                    ? languageMode === 'en'
                      ? 'No learners registered yet'
                      : 'Chưa có học viên nào đăng ký'
                    : languageMode === 'en'
                      ? 'No learners match your search'
                      : 'Không tìm thấy học viên phù hợp với bộ lọc'}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {learners.length === 0
                    ? languageMode === 'en'
                      ? 'As soon as learners sign in with Google, their name, email, and progress appear here.'
                      : 'Ngay khi học viên đăng nhập bằng Google, tên, email và tiến độ từng bài sẽ tự động hiển thị ở đây.'
                    : languageMode === 'en'
                      ? 'Try clearing your search or switching the filter tab.'
                      : 'Thử xóa từ khóa tìm kiếm hoặc chọn tab Tất cả nhé.'}
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm border-collapse">
                  <thead>
                    <tr className="bg-slate-50 dark:bg-slate-950/70 border-b border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
                      <th className="py-3 px-5 font-semibold">
                        {languageMode === 'en' ? 'Learner' : 'Học viên'}
                      </th>
                      <th className="py-3 px-5 font-semibold">
                        {languageMode === 'en' ? 'Placement' : 'Đầu vào'}
                      </th>
                      <th className="py-3 px-5 font-semibold">
                        {languageMode === 'en' ? 'Current Lesson' : 'Bài đang học'}
                      </th>
                      <th className="py-3 px-5 font-semibold w-44">
                        {languageMode === 'en' ? 'Overall Progress' : 'Tổng tiến độ'}
                      </th>
                      <th className="py-3 px-5 font-semibold hidden md:table-cell">
                        {languageMode === 'en' ? 'Last Active' : 'Cập nhật gần nhất'}
                      </th>
                      <th className="py-3 px-5 font-semibold w-24 text-right">
                        {languageMode === 'en' ? 'Details' : 'Chi tiết'}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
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
                      const activeWeekNumbers = Array.from(
                        new Set([
                          ...Object.keys(completedWeekCounts).map(Number),
                          currentLesson.weekNumber,
                        ])
                      ).sort((a, b) => a - b);

                      const completedLessonsList = Array.from(completedSet)
                        .map((id) => getLessonMetaById(id))
                        .sort((a, b) => a.weekNumber - b.weekNumber || a.dayNumber - b.dayNumber);

                      return (
                        <React.Fragment key={learner.userId}>
                          <tr className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                            <td className="py-3.5 px-5">
                              <div className="font-semibold text-slate-900 dark:text-white">
                                {learner.displayName}
                              </div>
                              <div className="text-xs text-slate-500 dark:text-slate-400">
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
                                  <div className="text-xs font-semibold text-[#047857] dark:text-emerald-400">
                                    {languageMode === 'en'
                                      ? `Week ${learner.recommendedWeek}`
                                      : `Tuần ${learner.recommendedWeek}`}
                                  </div>
                                  {typeof learner.placementScore === 'number' && (
                                    <div className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                                      {learner.placementScore}/12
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
                              <div className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                                {languageMode === 'en'
                                  ? `Week ${currentLesson.weekNumber} · Day ${currentLesson.dayNumber}`
                                  : `Tuần ${currentLesson.weekNumber} · Ngày ${currentLesson.dayNumber}`}
                              </div>
                              <div className="text-sm text-slate-800 dark:text-slate-200 font-medium">
                                {languageMode === 'en' ? currentLesson.weekTitleEn : currentLesson.weekTitleVi}
                              </div>
                            </td>

                            <td className="py-3.5 px-5">
                              <div className="flex items-center gap-2.5">
                                <div className="flex-1 h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                                  <div
                                    className="h-full bg-[#10A37F] transition-all"
                                    style={{ width: `${pct}%` }}
                                  />
                                </div>
                                <span className="text-xs font-mono tabular-nums font-semibold text-slate-700 dark:text-slate-200 whitespace-nowrap">
                                  {learner.completedCount}/{totalPublishedLessons}
                                </span>
                              </div>
                            </td>

                            <td className="py-3.5 px-5 text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400 hidden md:table-cell whitespace-nowrap">
                              {formatDateTime(learner.updatedAt || learner.createdAt)}
                            </td>

                            <td className="py-3.5 px-5 text-right whitespace-nowrap">
                              <button
                                type="button"
                                onClick={() => toggleExpandLearner(learner.userId)}
                                className="inline-flex items-center gap-1 text-xs font-semibold text-[#0D8A6B] dark:text-emerald-400 hover:underline whitespace-nowrap"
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
                            <tr className="bg-slate-50/70 dark:bg-slate-950/60">
                              <td colSpan={6} className="px-5 py-4">
                                <div className="space-y-4">
                                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                                    <span>
                                      {languageMode === 'en' ? 'Joined:' : 'Ngày tham gia:'}{' '}
                                      <strong className="font-mono tabular-nums text-slate-700 dark:text-slate-200">
                                        {formatDateTime(learner.createdAt)}
                                      </strong>
                                    </span>
                                    <span>
                                      {languageMode === 'en' ? 'Voice:' : 'Giọng nghe:'}{' '}
                                      <strong className="text-slate-700 dark:text-slate-200">
                                        {learner.preferredVoice}
                                      </strong>{' '}
                                      · {languageMode === 'en' ? 'View:' : 'Hiển thị:'}{' '}
                                      <strong className="text-slate-700 dark:text-slate-200">
                                        {learner.languageMode}
                                      </strong>
                                    </span>
                                  </div>

                                  {/* Admin: Assign Starting Week */}
                                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 flex flex-wrap items-center justify-between gap-3">
                                    <div className="text-xs text-slate-600 dark:text-slate-300">
                                      <span className="font-semibold text-slate-800 dark:text-white">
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
                                        className="max-w-[260px] px-2.5 py-1.5 text-xs bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:border-[#10A37F]"
                                      >
                                        {publishedWeeks.map((w) => (
                                          <option key={w.weekNumber} value={w.weekNumber}>
                                            {languageMode === 'en'
                                              ? `W${w.weekNumber} · ${w.title.en}`
                                              : `T${w.weekNumber} · ${w.title.vi}`}
                                          </option>
                                        ))}
                                      </select>
                                      <button
                                        type="button"
                                        onClick={() => handleAssignStartWeek(learner)}
                                        disabled={savingWeekUid === learner.userId}
                                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#10A37F] hover:bg-[#0D8A6B] disabled:opacity-60 rounded-lg transition-colors whitespace-nowrap"
                                      >
                                        {savingWeekUid === learner.userId && (
                                          <Loader2 className="w-3 h-3 animate-spin" />
                                        )}
                                        <span>{languageMode === 'en' ? 'Apply' : 'Lưu tuần'}</span>
                                      </button>
                                      {savedWeekUid === learner.userId && (
                                        <span className="text-xs font-semibold text-[#047857] dark:text-emerald-400">
                                          {languageMode === 'en' ? 'Saved' : 'Đã lưu'}
                                        </span>
                                      )}
                                    </div>
                                  </div>

                                  {loadingDetailUid === learner.userId ? (
                                    <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 py-2">
                                      <Loader2 className="w-3.5 h-3.5 animate-spin text-[#10A37F]" />
                                      <span>
                                        {languageMode === 'en'
                                          ? 'Loading completed lessons…'
                                          : 'Đang tải chi tiết từng bài…'}
                                      </span>
                                    </div>
                                  ) : (
                                    <div className="space-y-3">
                                      {/* Scalable 6-Stage CEFR Progress Strip (replaces 596-tile grid) */}
                                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
                                        {CEFR_STAGES.map((stage) => {
                                          let stageDone = 0;
                                          for (let w = stage.weekStart; w <= stage.weekEnd; w += 1) {
                                            stageDone += completedWeekCounts[w] || 0;
                                          }
                                          const stageTotal = stage.totalWeeks * 7;
                                          return (
                                            <div
                                              key={stage.id}
                                              className={`px-3 py-2 rounded-xl border text-xs ${
                                                stageDone > 0
                                                  ? 'bg-[#ECFDF5] dark:bg-emerald-950/40 border-[#A7F3D0] dark:border-emerald-800 text-[#065F46] dark:text-emerald-300'
                                                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400'
                                              }`}
                                            >
                                              <div className="font-semibold">{stage.code}</div>
                                              <div className="font-mono tabular-nums mt-0.5">
                                                {stageDone}/{stageTotal}
                                              </div>
                                            </div>
                                          );
                                        })}
                                      </div>

                                      {/* Active / Completed Weeks Strip */}
                                      {activeWeekNumbers.length > 0 && (
                                        <div className="flex flex-wrap gap-1.5">
                                          {activeWeekNumbers.slice(0, 40).map((weekNum) => {
                                            const weekDoneCount = completedWeekCounts[weekNum] || 0;
                                            const wMeta = publishedWeeks.find(
                                              (w) => w.weekNumber === weekNum
                                            );
                                            return (
                                              <div
                                                key={weekNum}
                                                title={
                                                  wMeta
                                                    ? `Tuần ${weekNum}: ${wMeta.title.vi} (${weekDoneCount}/7)`
                                                    : `Tuần ${weekNum} (${weekDoneCount}/7)`
                                                }
                                                className={`px-2.5 py-1 rounded-lg border font-mono tabular-nums text-xs ${
                                                  weekDoneCount === 7
                                                    ? 'bg-[#ECFDF5] dark:bg-emerald-950/60 border-[#10A37F] text-[#047857] dark:text-emerald-300 font-semibold'
                                                    : weekDoneCount > 0
                                                      ? 'bg-[#ECFDF5]/60 dark:bg-emerald-950/30 border-[#A7F3D0] dark:border-emerald-800 text-[#065F46] dark:text-emerald-300'
                                                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400'
                                                }`}
                                              >
                                                W{weekNum} · {weekDoneCount}/7
                                              </div>
                                            );
                                          })}
                                          {activeWeekNumbers.length > 40 && (
                                            <span className="px-2.5 py-1 text-xs text-slate-500 dark:text-slate-400">
                                              +{activeWeekNumbers.length - 40} tuần khác
                                            </span>
                                          )}
                                        </div>
                                      )}

                                      {completedLessonsList.length > 0 ? (
                                        <div className="space-y-1.5">
                                          <div className="text-xs font-medium text-slate-600 dark:text-slate-300">
                                            {languageMode === 'en'
                                              ? `Completed lessons (${completedLessonsList.length}):`
                                              : `Các bài đã hoàn thành (${completedLessonsList.length} bài):`}
                                          </div>
                                          <div className="flex flex-wrap gap-1.5">
                                            {completedLessonsList.slice(0, 35).map((lesson) => (
                                              <span
                                                key={lesson.id}
                                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#ECFDF5] dark:bg-emerald-950/50 border border-[#A7F3D0] dark:border-emerald-800 text-[#065F46] dark:text-emerald-300 text-xs"
                                              >
                                                <CheckCircle2 className="w-3 h-3 text-[#10A37F] shrink-0" />
                                                <span className="font-mono tabular-nums">
                                                  W{lesson.weekNumber}·D{lesson.dayNumber}
                                                </span>
                                                <span className="truncate max-w-[180px]">
                                                  {lesson.weekTitleVi}
                                                </span>
                                              </span>
                                            ))}
                                            {completedLessonsList.length > 35 && (
                                              <span className="px-2 py-1 text-xs text-slate-500 dark:text-slate-400">
                                                +{completedLessonsList.length - 35} bài khác
                                              </span>
                                            )}
                                          </div>
                                        </div>
                                      ) : (
                                        <div className="text-xs text-slate-500 dark:text-slate-400">
                                          {languageMode === 'en'
                                            ? 'No lessons completed yet.'
                                            : 'Học viên chưa đánh dấu hoàn thành bài nào.'}
                                        </div>
                                      )}

                                      {/* Daily Voice Recordings for Comparison */}
                                      {(recordingsByUid[learner.userId] || []).length > 0 && (
                                        <div className="pt-2 border-t border-slate-200/80 dark:border-slate-800 space-y-2">
                                          <div className="text-xs font-semibold text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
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
                                                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-2.5 space-y-2"
                                                >
                                                  <div className="flex items-center justify-between gap-2 text-xs">
                                                    <span className="font-medium text-slate-800 dark:text-slate-200 truncate">
                                                      <span className="font-mono text-[#047857] dark:text-emerald-400">
                                                        W{recLesson.weekNumber}·D{recLesson.dayNumber}
                                                      </span>{' '}
                                                      · {rec.day} ({rec.durationSec}s)
                                                    </span>
                                                    {!playUrl && (
                                                      <button
                                                        type="button"
                                                        onClick={() => handleLoadRecordingUrl(rec.path)}
                                                        disabled={loadingRecPath === rec.path}
                                                        className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-[#047857] dark:text-emerald-300 bg-[#ECFDF5] dark:bg-emerald-950/60 hover:bg-[#D1FAE5] rounded-lg whitespace-nowrap shrink-0"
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

                                      {/* Error Bank & AI Feedback Assistant (2-step Week + Day selector) */}
                                      <div className="pt-3 border-t border-slate-200/80 dark:border-slate-800 space-y-3">
                                        <div className="flex flex-wrap items-center justify-between gap-2">
                                          <div className="text-xs font-semibold text-slate-800 dark:text-white flex items-center gap-1.5">
                                            <BookMarked className="w-3.5 h-3.5 text-[#10A37F]" />
                                            <span>
                                              {languageMode === 'en'
                                                ? `Learner Error Bank (${(errorBankByUid[learner.userId] || []).length})`
                                                : `Error Bank · Sổ tay lỗi của học viên (${(errorBankByUid[learner.userId] || []).length})`}
                                            </span>
                                          </div>
                                        </div>

                                        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3.5 space-y-3">
                                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                                            <select
                                              aria-label="Select week"
                                              value={ebParsed.weekNumber}
                                              onChange={(e) =>
                                                setEbLessonId(
                                                  getLessonId(Number(e.target.value), ebParsed.dayNumber)
                                                )
                                              }
                                              className="px-2.5 py-1.5 text-xs bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-lg"
                                            >
                                              {publishedWeeks.map((w) => (
                                                <option key={w.weekNumber} value={w.weekNumber}>
                                                  W{w.weekNumber} — {w.title.vi}
                                                </option>
                                              ))}
                                            </select>
                                            <select
                                              aria-label="Select day"
                                              value={ebParsed.dayNumber}
                                              onChange={(e) =>
                                                setEbLessonId(
                                                  getLessonId(ebParsed.weekNumber, Number(e.target.value))
                                                )
                                              }
                                              className="px-2.5 py-1.5 text-xs bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-lg"
                                            >
                                              {[1, 2, 3, 4, 5, 6, 7].map((dayNum) => (
                                                <option key={dayNum} value={dayNum}>
                                                  {languageMode === 'en' ? `Day ${dayNum}` : `Ngày ${dayNum}`}
                                                </option>
                                              ))}
                                            </select>
                                            <select
                                              aria-label="Select category"
                                              value={ebCategory}
                                              onChange={(e) =>
                                                setEbCategory(e.target.value as ErrorBankCategory)
                                              }
                                              className="px-2.5 py-1.5 text-xs bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-lg"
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
                                              className="flex-1 min-w-[220px] px-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:border-[#10A37F]"
                                            />
                                            <button
                                              type="button"
                                              onClick={handleAiTuneFeedback}
                                              disabled={tuningAi || (!ebDraftNote.trim() && !ebMistake.trim())}
                                              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#047857] dark:text-emerald-300 bg-[#ECFDF5] dark:bg-emerald-950/60 border border-[#A7F3D0] dark:border-emerald-800 hover:bg-[#D1FAE5] disabled:opacity-50 rounded-lg whitespace-nowrap"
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
                                              className="px-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-lg"
                                            />
                                            <div className="flex items-center gap-1.5">
                                              <input
                                                type="text"
                                                value={ebCorrected}
                                                onChange={(e) => setEbCorrected(e.target.value)}
                                                placeholder="Câu tiếng Anh chuẩn tự nhiên"
                                                className="flex-1 px-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-lg"
                                              />
                                              {ebCorrected.trim() && (
                                                <button
                                                  type="button"
                                                  onClick={() => speakText(ebCorrected.trim(), { rate: 1.0 })}
                                                  title="Nghe thử câu chuẩn"
                                                  className="p-1.5 text-[#047857] dark:text-emerald-300 bg-[#ECFDF5] dark:bg-emerald-950/60 rounded-lg hover:bg-[#D1FAE5]"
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
                                            className="w-full px-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-lg"
                                          />

                                          <div className="flex flex-wrap items-center justify-between gap-2">
                                            {ebError ? (
                                              <span className="text-xs text-[#991B1B] dark:text-rose-300">
                                                {ebError}
                                              </span>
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
                                              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-[#10A37F] hover:bg-[#0D8A6B] disabled:opacity-50 rounded-lg"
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
                                                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 text-xs space-y-1"
                                                >
                                                  <div className="flex items-center justify-between gap-2">
                                                    <div className="flex flex-wrap items-center gap-1.5">
                                                      <span className="font-mono font-semibold text-[#047857] dark:text-emerald-400">
                                                        W{ebLesson.weekNumber}·D{ebLesson.dayNumber}
                                                      </span>
                                                      <span className="text-slate-400">· {eb.day}</span>
                                                      <span className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs uppercase">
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
                                                    <div className="text-slate-600 dark:text-slate-300">
                                                      <span className="font-medium text-slate-500 dark:text-slate-400">
                                                        Điểm cần sửa:
                                                      </span>{' '}
                                                      <span className="text-[#B91C1C] dark:text-rose-400 font-medium">
                                                        {eb.learnerMistake}
                                                      </span>
                                                    </div>
                                                  )}
                                                  {eb.correctedEn && (
                                                    <div className="font-semibold text-slate-900 dark:text-white flex items-center gap-1.5">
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
                                                    <div className="text-slate-600 dark:text-slate-300">
                                                      {eb.explanationVi}
                                                    </div>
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

          {/* Pagination */}
          {!loading && learners.length > 0 && (
            <section className="flex flex-col items-center gap-2">
              <p className="text-xs text-slate-500 dark:text-slate-400 text-center">
                {languageMode === 'en'
                  ? `Showing ${loadedCount} of ${totalLearners} learners (most recent activity first). Search, filters and CSV export apply to loaded learners.`
                  : `Đang hiển thị ${loadedCount}/${totalLearners} học viên (hoạt động gần nhất lên trước). Tìm kiếm, bộ lọc và xuất CSV áp dụng cho các học viên đã tải.`}
              </p>
              {hasMore && (
                <button
                  type="button"
                  onClick={loadMoreLearners}
                  disabled={loadingMore}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-60 rounded-xl transition-colors whitespace-nowrap"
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
        </>
      )}
    </div>
  );
};
