/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  getRedirectResult,
  onAuthStateChanged,
  signInWithPopup,
  signInWithRedirect,
  signOut,
  User,
} from 'firebase/auth';
import {
  ArrowLeft,
  BookOpen,
  Bookmark,
  Coffee,
  Eye,
  Heart,
  Layers,
  Loader2,
  Lock,
  LogIn,
  LogOut,
  Map,
  Moon,
  Shield,
  Sun,
  Type,
  WifiOff,
} from 'lucide-react';
import {
  CEFR_STAGES,
  WEEK_1_LESSONS,
  WEEK_SYLLABUS,
  getAdjacentLessonId,
  getCachedAllLessons,
  getCachedLessonById,
  getFirstLessonIdForWeek,
  getLessonId,
  getStageForLessonId,
  getStageForWeek,
  isValidPublishedLessonId,
  loadStageLessons,
  parseLessonId,
} from './data/curriculum';
import { LanguageMode, LessonDay, VocabItem } from './types/curriculum';
import { CurriculumOverview } from './components/CurriculumOverview';
import { LessonView } from './components/LessonView';
import { StudyCardStudio } from './components/StudyCardStudio';
import { LiveCoachingModal } from './components/LiveCoachingModal';
import { EscapelessLogo } from './components/EscapelessLogo';
import { AdminDashboard } from './components/AdminDashboard';
import { PlacementTestModal } from './components/PlacementTestModal';
import { VocabNotebook } from './components/VocabNotebook';
import { CheckpointExamModal } from './components/CheckpointExamModal';
import { PwaInstallButton, OfflineIndicator } from './components/PwaInstallButton';
import { DonateModal } from './components/DonateModal';
import { PlacementResult, evaluatePlacement } from './data/placementTest';
import {
  ErrorBankEntry,
  auth,
  fetchLearnerErrorBank,
  fetchLearningStateCloud,
  googleProvider,
  isAdminUser,
  isInAppBrowser,
  saveLearningStateCloud,
  saveLessonCompletionCloud,
  savePlacementResultCloud,
  saveUserPreferencesCloud,
  syncOrCreateUserProgress,
} from './lib/firebase';
import {
  EarnedBadge,
  SavedVocabWord,
  SrsRating,
  applySrsReview,
  mergeBadges,
  mergeSavedWords,
  mergeStudyDays,
  normalizeWordKey,
  readEarnedBadges,
  readSavedWords,
  writeEarnedBadges,
  writeSavedWords,
} from './utils/learningState';
import { getSelectedVoice, setSelectedVoice } from './utils/speech';
import { getStreakStats, readStudyDays, recordStudyToday, writeStudyDays } from './utils/streak';

type AppRoute = 'overview' | 'lesson' | 'cards' | 'vocab' | 'admin';

// Remembers which account the progress stored on this device belongs to,
// so a different learner signing in on a shared device never inherits it.
const PROGRESS_OWNER_KEY = 'escapeless-progress-owner';

function readProgressOwner(): string | null {
  try {
    return localStorage.getItem(PROGRESS_OWNER_KEY);
  } catch {
    return null;
  }
}

function writeProgressOwner(uid: string): void {
  try {
    localStorage.setItem(PROGRESS_OWNER_KEY, uid);
  } catch {
    // ignore storage errors
  }
}

const SELECTED_LESSON_KEY = 'escapeless-selected-lesson';
const ROUTE_KEY = 'escapeless-route';

function readSavedLessonId(): string {
  try {
    const saved = localStorage.getItem(SELECTED_LESSON_KEY);
    if (saved && isValidPublishedLessonId(saved)) return saved;
  } catch {
    // ignore storage errors
  }
  return 'a0-w1-d1';
}

function readSavedRoute(): AppRoute {
  try {
    const saved = localStorage.getItem(ROUTE_KEY);
    if (saved === 'overview' || saved === 'lesson' || saved === 'cards' || saved === 'vocab') {
      return saved;
    }
  } catch {
    // ignore storage errors
  }
  return 'overview';
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(readSavedRoute);
  const [previousRoute, setPreviousRoute] = useState<AppRoute>('overview');
  const [selectedLessonId, setSelectedLessonId] = useState<string>(readSavedLessonId);
  const [languageMode, setLanguageMode] = useState<LanguageMode>('bilingual');
  const [showIpa, setShowIpa] = useState<boolean>(() => {
    try {
      return localStorage.getItem('escapeless-show-ipa') !== 'false';
    } catch {
      return true;
    }
  });
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem('escapeless-theme') === 'dark';
    } catch {
      return false;
    }
  });
  const [launchQuickMode, setLaunchQuickMode] = useState<boolean>(false);
  const [coachingOpen, setCoachingOpen] = useState(false);
  const [placementOpen, setPlacementOpen] = useState(false);
  const [checkpointOpen, setCheckpointOpen] = useState(false);
  const [donateOpen, setDonateOpen] = useState(false);
  const [isOffline, setIsOffline] = useState<boolean>(
    typeof navigator !== 'undefined' ? !navigator.onLine : false
  );
  const [savedWords, setSavedWords] = useState<SavedVocabWord[]>(readSavedWords);
  const [earnedBadges, setEarnedBadges] = useState<EarnedBadge[]>(readEarnedBadges);

  const [placementResult, setPlacementResult] = useState<PlacementResult | null>(() => {
    try {
      const saved = localStorage.getItem('escapeless-placement');
      if (!saved) return null;
      const parsed = JSON.parse(saved);
      if (typeof parsed?.score === 'number') {
        return evaluatePlacement(parsed.score, parsed.recommendedWeek);
      }
      return null;
    } catch {
      return null;
    }
  });

  // Firebase Auth & Cloud Sync state
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [signingIn, setSigningIn] = useState(false);
  const [syncingCloud, setSyncingCloud] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [cloudStartWeek, setCloudStartWeek] = useState<number | null>(null);
  const [errorBankEntries, setErrorBankEntries] = useState<ErrorBankEntry[]>([]);
  const [studyDays, setStudyDays] = useState<string[]>(readStudyDays);
  const { streak, studiedToday } = getStreakStats(studyDays);
  const [stageVersion, setStageVersion] = useState(0);
  const [loadingStage, setLoadingStage] = useState(false);

  const ensureWeekLoaded = useCallback((weekNumber: number) => {
    const stageId = getStageForWeek(weekNumber);
    setLoadingStage(true);
    loadStageLessons(stageId)
      .then(() => setStageVersion((v) => v + 1))
      .finally(() => setLoadingStage(false));
  }, []);

  // Load the active lesson's CEFR stage chunk on demand (and prefetch adjacent stage at boundaries)
  useEffect(() => {
    let cancelled = false;
    const stageId = getStageForLessonId(selectedLessonId);
    if (!getCachedLessonById(selectedLessonId)) {
      setLoadingStage(true);
    }
    loadStageLessons(stageId)
      .then(() => {
        if (!cancelled) setStageVersion((v) => v + 1);
      })
      .finally(() => {
        if (!cancelled) setLoadingStage(false);
      });
    return () => {
      cancelled = true;
    };
  }, [selectedLessonId]);

  const loadedLessons = useMemo(() => getCachedAllLessons(), [stageVersion]);

  // Sequential progress unlocking by default (finish Day N to unlock Day N+1);
  // Teacher/creator can toggle Preview All anytime in Workspace Controls.
  const [previewAllUnlocked, setPreviewAllUnlocked] = useState<boolean>(false);

  // Local fallback progress (automatically synced to Firestore upon sign-in)
  const [completedIds, setCompletedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('escapeless-completed-days');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('escapeless-completed-days', JSON.stringify(completedIds));
    } catch {
      // ignore storage errors
    }
  }, [completedIds]);

  useEffect(() => {
    try {
      if (placementResult) {
        localStorage.setItem(
          'escapeless-placement',
          JSON.stringify({
            score: placementResult.score,
            recommendedWeek: placementResult.recommendedWeek,
          })
        );
      } else {
        localStorage.removeItem('escapeless-placement');
      }
    } catch {
      // ignore storage errors
    }
  }, [placementResult]);

  useEffect(() => {
    try {
      localStorage.setItem(SELECTED_LESSON_KEY, selectedLessonId);
    } catch {
      // ignore storage errors
    }
  }, [selectedLessonId]);

  useEffect(() => {
    const onOnline = () => setIsOffline(false);
    const onOffline = () => setIsOffline(true);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  useEffect(() => {
    writeSavedWords(savedWords);
  }, [savedWords]);

  useEffect(() => {
    writeEarnedBadges(earnedBadges);
  }, [earnedBadges]);

  useEffect(() => {
    try {
      localStorage.setItem('escapeless-show-ipa', showIpa ? 'true' : 'false');
    } catch {
      // ignore storage errors
    }
  }, [showIpa]);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('escapeless-theme', darkMode ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [darkMode]);

  useEffect(() => {
    try {
      if (route === 'overview' || route === 'lesson' || route === 'cards' || route === 'vocab') {
        localStorage.setItem(ROUTE_KEY, route);
      }
    } catch {
      // ignore storage errors
    }
  }, [route]);

  // Always-current snapshot of local state for the (once-registered) auth listener.
  const latestStateRef = useRef({
    completedIds,
    languageMode,
    selectedLessonId,
    placementResult,
    studyDays,
    savedWords,
    earnedBadges,
  });
  latestStateRef.current = {
    completedIds,
    languageMode,
    selectedLessonId,
    placementResult,
    studyDays,
    savedWords,
    earnedBadges,
  };

  const runCloudSync = useCallback(async (firebaseUser: User) => {
    setSyncingCloud(true);
    setAuthError(null);

    // Read the LATEST local state (the listener is registered once, so plain
    // state variables here would be stale after studying as a guest).
    const latest = latestStateRef.current;

    // Device progress is merged into the account only if it was made as a
    // guest or by this same account — never another learner's progress
    // left on a shared device.
    const localOwner = readProgressOwner();
    const canMergeLocal = localOwner === null || localOwner === firebaseUser.uid;

    try {
      const [cloud, errorBank, cloudLearning] = await Promise.all([
        syncOrCreateUserProgress(firebaseUser, {
          completedIds: canMergeLocal ? latest.completedIds : [],
          languageMode: latest.languageMode,
          preferredVoice: getSelectedVoice(),
          currentLessonId: latest.selectedLessonId,
          recommendedWeek: canMergeLocal ? latest.placementResult?.recommendedWeek ?? null : null,
          placementScore: canMergeLocal ? latest.placementResult?.score ?? null : null,
        }),
        fetchLearnerErrorBank(firebaseUser.uid),
        fetchLearningStateCloud(firebaseUser.uid),
      ]);
      setErrorBankEntries(errorBank);
      const mergedDays = canMergeLocal
        ? mergeStudyDays(latest.studyDays, cloudLearning.studyDays)
        : cloudLearning.studyDays;
      const mergedWords = canMergeLocal
        ? mergeSavedWords(latest.savedWords, cloudLearning.savedWords)
        : cloudLearning.savedWords;
      const mergedBadges = canMergeLocal
        ? mergeBadges(latest.earnedBadges, cloudLearning.badges)
        : cloudLearning.badges;
      setStudyDays(mergedDays);
      writeStudyDays(mergedDays);
      setSavedWords(mergedWords);
      setEarnedBadges(mergedBadges);
      if (
        mergedDays.length !== cloudLearning.studyDays.length ||
        mergedWords.length !== cloudLearning.savedWords.length ||
        mergedBadges.length !== cloudLearning.badges.length
      ) {
        void saveLearningStateCloud(firebaseUser.uid, {
          studyDays: mergedDays,
          savedWords: mergedWords,
          badges: mergedBadges,
        });
      }
      writeProgressOwner(firebaseUser.uid);
      setCompletedIds((prev) => {
        if (!canMergeLocal) return cloud.completedIds;
        // Union keeps lessons ticked while the sync was in flight.
        const merged = new Set(cloud.completedIds);
        prev.forEach((id) => merged.add(id));
        return Array.from(merged);
      });
      setLanguageMode(cloud.languageMode);
      setSelectedVoice(cloud.preferredVoice);
      if (typeof cloud.placementScore === 'number') {
        setPlacementResult(evaluatePlacement(cloud.placementScore, cloud.recommendedWeek));
      } else if (!canMergeLocal) {
        setPlacementResult(null);
      }
      setCloudStartWeek(
        typeof cloud.recommendedWeek === 'number' ? cloud.recommendedWeek : null
      );
      if (
        isValidPublishedLessonId(cloud.currentLessonId) &&
        (!canMergeLocal || latest.selectedLessonId === 'a0-w1-d1')
      ) {
        setSelectedLessonId(cloud.currentLessonId);
      }
    } catch (err) {
      console.error('Failed to sync learner progress:', err);
      const errMsg = err instanceof Error ? err.message : String(err ?? '');
      const isPermError =
        errMsg.includes('permission-denied') ||
        errMsg.includes('Missing or insufficient permissions');
      if (isPermError && isAdminUser(firebaseUser)) {
        setAuthError(
          latest.languageMode === 'en'
            ? 'Firestore blocked cloud sync (permission-denied). Paste the latest firestore.rules into Firebase Console → Firestore Database → Rules and click Publish.'
            : 'Firestore đang chặn quyền lưu dữ liệu (permission-denied). Bạn hãy dán file firestore.rules mới nhất vào Firebase Console → Firestore Database → Rules rồi bấm Publish nhé.'
        );
      } else {
        setAuthError(
          latest.languageMode === 'en'
            ? 'Could not save to your account right now — your progress is still kept safely on this device.'
            : 'Tạm thời chưa lưu được vào tài khoản lúc này — bài bạn vừa học vẫn được giữ lại trên máy.'
        );
      }
    } finally {
      setSyncingCloud(false);
    }
  }, []);

  // Complete any pending Google redirect sign-in (used if a browser blocked popups)
  useEffect(() => {
    getRedirectResult(auth).catch((err) => {
      const code =
        typeof (err as { code?: unknown })?.code === 'string'
          ? (err as { code: string }).code
          : '';
      if (!code || code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
        return;
      }
      const lang = latestStateRef.current.languageMode;
      if (code === 'auth/unauthorized-domain') {
        setAuthError(
          lang === 'en'
            ? `This domain (${window.location.hostname}) is not authorized in Firebase Authentication. Add it in Firebase Console → Authentication → Settings → Authorized domains.`
            : `Tên miền (${window.location.hostname}) chưa được thêm vào Authorized domains trong Firebase Authentication.`
        );
      } else if (code === 'auth/web-storage-unsupported') {
        setAuthError(
          lang === 'en'
            ? 'Your browser is blocking third-party storage/cookies. Please allow cookies or open in a regular Chrome/Safari tab to sign in.'
            : 'Trình duyệt đang chặn cookie/bộ nhớ đăng nhập (thường do chế độ ẩn danh). Hãy mở bằng tab thường trên Chrome hoặc Safari nhé.'
        );
      }
    });
  }, []);

  // Listen to Firebase Auth state and load learner's cloud roadmap progress
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      setAuthLoading(false);
      setSigningIn(false);

      if (!firebaseUser) return;
      await runCloudSync(firebaseUser);
    });

    return () => unsubscribe();
  }, [runCloudSync]);

  const handleSignIn = async () => {
    if (signingIn) return;
    setAuthError(null);

    if (isInAppBrowser()) {
      setAuthError(
        languageMode === 'en'
          ? 'Google blocks sign-in inside in-app browsers (Zalo/Facebook/Messenger). Tap the ⋯ menu at the top corner and choose "Open in Chrome / Safari" to sign in.'
          : 'Google chặn đăng nhập trực tiếp trong trình duyệt của Zalo / Facebook / Messenger. Bạn bấm dấu ⋯ ở góc trên rồi chọn "Mở bằng Chrome / Safari" để đăng nhập nhé.'
      );
      return;
    }

    setSigningIn(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const code =
        typeof (err as { code?: unknown })?.code === 'string'
          ? (err as { code: string }).code
          : '';
      const msg = err instanceof Error ? err.message : '';
      if (
        code === 'auth/popup-closed-by-user' ||
        code === 'auth/cancelled-popup-request' ||
        msg.includes('popup-closed-by-user')
      ) {
        return;
      }
      if (code === 'auth/popup-blocked') {
        try {
          await signInWithRedirect(auth, googleProvider);
          return;
        } catch {
          setAuthError(
            languageMode === 'en'
              ? 'Your browser blocked the Google sign-in popup. Please allow popups for this site and tap Sign in again.'
              : 'Trình duyệt đang chặn cửa sổ đăng nhập Google. Bạn hãy cho phép mở popup cho trang này rồi bấm đăng nhập lại nhé.'
          );
          return;
        }
      }
      console.error('Google sign-in error:', code || msg, err);
      if (code === 'auth/operation-not-allowed' || code === 'auth/configuration-not-found') {
        setAuthError(
          languageMode === 'en'
            ? 'Google Sign-In is not enabled yet in Firebase Console (Authentication → Sign-in method → Google).'
            : 'Chưa bật đăng nhập Google trong Firebase Console (Authentication → Sign-in method → Google).'
        );
        return;
      }
      if (code === 'auth/unauthorized-domain') {
        setAuthError(
          languageMode === 'en'
            ? `This domain (${window.location.hostname}) is not authorized in Firebase Authentication. Add it in Firebase Console → Authentication → Settings → Authorized domains.`
            : `Tên miền (${window.location.hostname}) chưa được cấp phép trong Firebase Authentication. Hãy thêm tên miền này vào Firebase Console → Authentication → Settings → Authorized domains.`
        );
        return;
      }
      if (code === 'auth/network-request-failed') {
        setAuthError(
          languageMode === 'en'
            ? 'Network error while contacting Google Sign-In. Please check your internet connection and try again.'
            : 'Mạng đang không kết nối được tới Google. Bạn kiểm tra kết nối Wi-Fi / 4G rồi thử bấm đăng nhập lại nhé.'
        );
        return;
      }
      if (code === 'auth/web-storage-unsupported') {
        setAuthError(
          languageMode === 'en'
            ? 'Your browser is blocking sign-in storage (often in private/incognito mode). Please try a regular Chrome or Safari tab.'
            : 'Trình duyệt đang chặn bộ nhớ đăng nhập (thường gặp ở tab ẩn danh). Bạn thử mở bằng tab thường trên Chrome hoặc Safari nhé.'
        );
        return;
      }
      setAuthError(
        languageMode === 'en'
          ? `Sign-in did not go through (${code || 'unknown error'}). Please try again.`
          : `Chưa đăng nhập được lúc này (${code || 'lỗi kết nối'}). Bạn thử bấm đăng nhập lại nhé.`
      );
    } finally {
      setSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    setAuthError(null);
    setCloudStartWeek(null);
    setErrorBankEntries([]);
    if (route === 'admin') {
      setRoute('overview');
    }
    try {
      await signOut(auth);
    } catch {
      // ignore sign-out error
    }
  };

  const userIsAdmin = isAdminUser(user);

  const handleLanguageChange = (nextMode: LanguageMode) => {
    setLanguageMode(nextMode);
    if (user) {
      saveUserPreferencesCloud({
        uid: user.uid,
        languageMode: nextMode,
        preferredVoice: getSelectedVoice(),
      }).catch(() => {
        // handled inside helper
      });
    }
  };

  // Sequential Unlock Rule:
  // - Admin or Preview All ON -> all lessons open
  // - Placed at Week W (via placement test or admin assignment) -> all weeks before W are unlocked
  // - Day 1 of every published week (Weeks 1–25) -> open so learners can start their placed or chosen week
  // - Day N (N > 1) -> unlocks automatically once Day N-1 in that week is completed
  const isDayUnlocked = (weekNumber: number, dayNumber: number): boolean => {
    if (userIsAdmin || previewAllUnlocked) return true;
    const effectiveStartWeek = cloudStartWeek ?? placementResult?.recommendedWeek ?? 1;
    if (weekNumber < effectiveStartWeek) {
      return true;
    }
    if (dayNumber <= 1) return true;
    const prevId = getLessonId(weekNumber, dayNumber - 1);
    return completedIds.includes(prevId);
  };

  const isLessonUnlocked = (lesson: LessonDay): boolean =>
    isDayUnlocked(lesson.weekNumber, lesson.dayNumber);

  const handleApplyPlacement = (result: PlacementResult, startLessonNow: boolean) => {
    setPlacementResult(result);
    setCloudStartWeek(result.recommendedWeek);
    setSelectedLessonId(result.recommendedLessonId);

    if (user) {
      setSyncingCloud(true);
      savePlacementResultCloud({
        uid: user.uid,
        recommendedWeek: result.recommendedWeek,
        placementScore: result.score,
        currentLessonId: result.recommendedLessonId,
      })
        .catch(() => {
          // Local placement result is already persisted
        })
        .finally(() => setSyncingCloud(false));
    }

    if (startLessonNow) {
      setRoute('lesson');
      window.scrollTo({ top: 0, behavior: 'auto' });
    } else {
      setRoute('overview');
      window.setTimeout(() => {
        document.getElementById('roadmap')?.scrollIntoView({ behavior: 'auto' });
      }, 80);
    }
  };

  const syncLearningState = useCallback(
    (nextDays: string[], nextWords: SavedVocabWord[], nextBadges: EarnedBadge[]) => {
      if (user && user.emailVerified) {
        void saveLearningStateCloud(user.uid, {
          studyDays: nextDays,
          savedWords: nextWords,
          badges: nextBadges,
        });
      }
    },
    [user]
  );

  const savedWordIds = useMemo(() => new Set(savedWords.map((w) => w.id)), [savedWords]);

  const handleToggleSaveWord = useCallback(
    (item: VocabItem, lessonId: string, weekNumber: number) => {
      const id = normalizeWordKey(item.word);
      setSavedWords((prev) => {
        const exists = prev.some((w) => w.id === id);
        const next = exists
          ? prev.filter((w) => w.id !== id)
          : [
              {
                id,
                word: item.word,
                ipa: item.ipa,
                meaningVi: item.meaningVi,
                exampleEn: item.exampleEn,
                exampleVi: item.exampleVi,
                lessonId,
                weekNumber,
                addedAt: Date.now(),
                intervalDays: 0,
                nextReviewAt: Date.now(),
                reviewCount: 0,
                mastered: false,
              },
              ...prev,
            ];
        syncLearningState(latestStateRef.current.studyDays, next, latestStateRef.current.earnedBadges);
        return next;
      });
    },
    [syncLearningState]
  );

  const handleReviewWord = useCallback(
    (wordId: string, rating: SrsRating) => {
      setSavedWords((prev) => {
        const next = prev.map((w) => (w.id === wordId ? applySrsReview(w, rating) : w));
        syncLearningState(latestStateRef.current.studyDays, next, latestStateRef.current.earnedBadges);
        return next;
      });
    },
    [syncLearningState]
  );

  const handleRemoveWord = useCallback(
    (wordId: string) => {
      setSavedWords((prev) => {
        const next = prev.filter((w) => w.id !== wordId);
        syncLearningState(latestStateRef.current.studyDays, next, latestStateRef.current.earnedBadges);
        return next;
      });
    },
    [syncLearningState]
  );

  const handleEarnBadge = useCallback(
    (badge: EarnedBadge) => {
      setEarnedBadges((prev) => {
        const next = mergeBadges([badge], prev);
        const nextDays = recordStudyToday();
        setStudyDays(nextDays);
        syncLearningState(nextDays, latestStateRef.current.savedWords, next);
        return next;
      });
    },
    [syncLearningState]
  );

  const toggleComplete = (id: string) => {
    const alreadyDone = completedIds.includes(id);
    const nextCompleted = alreadyDone
      ? completedIds.filter((item) => item !== id)
      : [...completedIds, id];

    setCompletedIds(nextCompleted);
    if (!alreadyDone) {
      const nextDays = recordStudyToday();
      setStudyDays(nextDays);
      syncLearningState(nextDays, savedWords, earnedBadges);
    }

    // Determine next lesson (same week or Day 1 of next week) to update learner's current milestone
    const nextInSequenceId = getAdjacentLessonId(id, 1);
    const milestoneId = !alreadyDone && nextInSequenceId ? nextInSequenceId : id;

    if (user) {
      setSyncingCloud(true);
      saveLessonCompletionCloud({
        uid: user.uid,
        lessonId: id,
        completed: !alreadyDone,
        totalCompletedCount: nextCompleted.length,
        nextLessonId: milestoneId,
      })
        .catch(() => {
          setAuthError(
            languageMode === 'en'
              ? 'Your lesson is marked done on this device, though your connection briefly dipped.'
              : 'Bài học đã được lưu trên máy, nhưng mạng hơi chập chờn nên chưa kịp cập nhật vào tài khoản.'
          );
        })
        .finally(() => setSyncingCloud(false));
    }
  };

  useEffect(() => {
    const onPopState = (e: PopStateEvent) => {
      const state = e.state as { route?: AppRoute; lessonId?: string } | null;
      if (state?.lessonId && isValidPublishedLessonId(state.lessonId)) {
        setSelectedLessonId(state.lessonId);
      }
      if (state?.route) {
        setRoute(state.route);
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateRoute = (next: AppRoute, lessonIdOverride?: string) => {
    if (next !== route) {
      setPreviousRoute(route);
    }
    const targetLessonId = lessonIdOverride || selectedLessonId;
    setRoute(next);
    try {
      window.history.pushState({ route: next, lessonId: targetLessonId }, '');
    } catch {
      // ignore history errors
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleGoBack = () => {
    const fallback: AppRoute = previousRoute !== route ? previousRoute : 'overview';
    setRoute(fallback);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const openLesson = (id: string, options?: { quickMode?: boolean }) => {
    const parsed = parseLessonId(id);
    let resolvedId = id;
    if (parsed) {
      ensureWeekLoaded(parsed.weekNumber);
      const cached = getCachedLessonById(id);
      if (cached && !isLessonUnlocked(cached)) {
        const effectiveStartWeek = cloudStartWeek ?? placementResult?.recommendedWeek ?? 1;
        if (!userIsAdmin && !previewAllUnlocked && parsed.weekNumber >= effectiveStartWeek) {
          let firstUnlockedDay = 1;
          for (let d = 1; d <= 7; d += 1) {
            const dId = getLessonId(parsed.weekNumber, d);
            const prevDone = d === 1 || completedIds.includes(getLessonId(parsed.weekNumber, d - 1));
            if (prevDone && !completedIds.includes(dId)) {
              firstUnlockedDay = d;
              break;
            }
          }
          resolvedId = getLessonId(parsed.weekNumber, firstUnlockedDay);
        }
      }
    }
    setLaunchQuickMode(Boolean(options?.quickMode));
    setSelectedLessonId(resolvedId);
    navigateRoute('lesson', resolvedId);
  };

  const openCardsForLesson = (id?: string) => {
    const resolvedId = id || selectedLessonId;
    const parsed = parseLessonId(resolvedId);
    if (parsed) ensureWeekLoaded(parsed.weekNumber);
    if (id) setSelectedLessonId(id);
    navigateRoute('cards', resolvedId);
  };

  const cachedActiveLesson = getCachedLessonById(selectedLessonId);
  const activeLesson = cachedActiveLesson || WEEK_1_LESSONS[0];
  const isWaitingForActiveLesson = !cachedActiveLesson && loadingStage;

  const prevLessonId = getAdjacentLessonId(activeLesson.id, -1);
  const nextLessonId = getAdjacentLessonId(activeLesson.id, 1);
  const prevLesson = prevLessonId ? getCachedLessonById(prevLessonId) ?? null : null;
  const nextLesson = nextLessonId ? getCachedLessonById(nextLessonId) ?? null : null;

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFB] dark:bg-slate-950 text-[#18181B] dark:text-slate-100 overflow-x-clip transition-colors duration-150">
      {/* Frozen Two-Tier Sticky Header: Row 1 Primary Navigation + Row 2 Quick Controls */}
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md border-b border-slate-200/90 dark:border-slate-800 shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
        {/* Row 1: Brand + Primary Nav + Account */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-3 sm:gap-6">
          {/* Zone 1: Brand Wordmark + CEFR Descriptor */}
          <button
            type="button"
            onClick={() => {
              setRoute('overview');
              window.scrollTo({ top: 0, behavior: 'auto' });
            }}
            aria-label="ESCAPELESS English Home"
            className="flex items-center whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10A37F] rounded"
          >
            <EscapelessLogo size="md" subtitle="ENGLISH · CEFR A0–C2" />
          </button>

          {/* Zone 2: Clean Icon + Text Primary Tabs (High-contrast active pill) */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-1.5 text-sm font-medium"
          >
            <button
              type="button"
              onClick={() => {
                setRoute('overview');
                window.scrollTo({ top: 0, behavior: 'auto' });
              }}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full transition-colors whitespace-nowrap shrink-0 ${
                route === 'overview'
                  ? 'bg-[#00897B] text-white font-semibold shadow-2xs'
                  : 'text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100/80 dark:hover:bg-slate-800/70'
              }`}
            >
              <Map
                className={`w-4 h-4 shrink-0 ${
                  route === 'overview' ? 'text-white' : 'text-[#00897B] dark:text-emerald-400'
                }`}
              />
              <span>{languageMode === 'en' ? 'Roadmap' : 'Lộ trình'}</span>
            </button>

            <button
              type="button"
              onClick={() => openLesson(selectedLessonId)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full transition-colors whitespace-nowrap shrink-0 ${
                route === 'lesson'
                  ? 'bg-[#00897B] text-white font-semibold shadow-2xs'
                  : 'text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100/80 dark:hover:bg-slate-800/70'
              }`}
            >
              <BookOpen
                className={`w-4 h-4 shrink-0 ${
                  route === 'lesson' ? 'text-white' : 'text-sky-600 dark:text-sky-400'
                }`}
              />
              <span>{languageMode === 'en' ? 'Today’s Lesson' : 'Bài hôm nay'}</span>
            </button>

            <button
              type="button"
              onClick={() => navigateRoute('vocab')}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full transition-colors whitespace-nowrap shrink-0 ${
                route === 'vocab'
                  ? 'bg-[#00897B] text-white font-semibold shadow-2xs'
                  : 'text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100/80 dark:hover:bg-slate-800/70'
              }`}
            >
              <Bookmark
                className={`w-4 h-4 shrink-0 ${
                  route === 'vocab' ? 'text-white' : 'text-amber-500 dark:text-amber-400'
                }`}
              />
              <span>{languageMode === 'en' ? 'Notebook' : 'Sổ từ'}</span>
              {savedWords.length > 0 && (
                <span
                  className={`inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full text-[11px] font-mono font-bold tabular-nums leading-none transition-colors ${
                    route === 'vocab'
                      ? 'bg-white text-[#00796B]'
                      : 'bg-amber-500 text-white shadow-2xs'
                  }`}
                >
                  {savedWords.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => openCardsForLesson(selectedLessonId)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full transition-colors whitespace-nowrap shrink-0 ${
                route === 'cards'
                  ? 'bg-[#00897B] text-white font-semibold shadow-2xs'
                  : 'text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100/80 dark:hover:bg-slate-800/70'
              }`}
            >
              <Layers
                className={`w-4 h-4 shrink-0 ${
                  route === 'cards' ? 'text-white' : 'text-violet-600 dark:text-violet-400'
                }`}
              />
              <span>{languageMode === 'en' ? 'Study Cards' : 'Thẻ ôn tập'}</span>
            </button>

            {userIsAdmin && (
              <button
                type="button"
                onClick={() => {
                  setRoute('admin');
                  window.scrollTo({ top: 0, behavior: 'auto' });
                }}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full transition-colors whitespace-nowrap shrink-0 ${
                  route === 'admin'
                    ? 'bg-[#00897B] text-white font-semibold shadow-2xs'
                    : 'text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100/80 dark:hover:bg-slate-800/70'
                }`}
              >
                <Shield
                  className={`w-4 h-4 shrink-0 ${
                    route === 'admin' ? 'text-white' : 'text-rose-500 dark:text-rose-400'
                  }`}
                />
                <span>{languageMode === 'en' ? 'Admin' : 'Quản trị'}</span>
              </button>
            )}
          </nav>

          {/* Zone 3: Single Clean Primary Account Button */}
          <div className="flex items-center gap-2 shrink-0">
            {user ? (
              <button
                type="button"
                onClick={handleSignOut}
                title={languageMode === 'en' ? 'Sign out' : 'Đăng xuất'}
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-slate-800 dark:text-slate-100 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl transition-colors whitespace-nowrap shrink-0 max-w-[180px]"
              >
                <span className="truncate">{user.displayName || 'Tài khoản'}</span>
                <LogOut className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400 shrink-0" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSignIn}
                disabled={authLoading || signingIn}
                title={
                  languageMode === 'en'
                    ? 'Sign in or create a free account in 1 tap with Google'
                    : 'Đăng nhập hoặc tạo tài khoản miễn phí trong 1 chạm bằng Google'
                }
                className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#00897B] hover:bg-[#00796B] disabled:opacity-60 rounded-xl transition-colors whitespace-nowrap shrink-0"
              >
                {signingIn ? (
                  <Loader2 className="w-4 h-4 shrink-0 animate-spin" />
                ) : (
                  <LogIn className="w-4 h-4 shrink-0" />
                )}
                <span className="sm:hidden">
                  {signingIn
                    ? languageMode === 'en'
                      ? 'Signing in…'
                      : 'Đang mở…'
                    : languageMode === 'en'
                      ? 'Sign in'
                      : 'Đăng nhập'}
                </span>
                <span className="hidden sm:inline">
                  {signingIn
                    ? languageMode === 'en'
                      ? 'Signing in…'
                      : 'Đang đăng nhập…'
                    : languageMode === 'en'
                      ? 'Sign in with Google'
                      : 'Đăng nhập Google'}
                </span>
              </button>
            )}
          </div>
        </div>

        {/* Row 2: Slim Frozen Utility Bar (Study Language + IPA + Preview + Support + Theme) */}
        <div className="border-t border-slate-100 dark:border-slate-800/80 bg-[#FCFCFD]/95 dark:bg-slate-900/90">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2 flex items-center justify-between gap-3 overflow-x-auto">
            {/* Left: Language Mode Switcher */}
            <div className="flex items-center gap-2.5 shrink-0">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400 hidden sm:inline whitespace-nowrap">
                {languageMode === 'en' ? 'Study in:' : 'Học bằng:'}
              </span>
              <div
                role="group"
                aria-label="Study language mode"
                className="inline-flex items-center p-0.5 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl"
              >
                {[
                  { id: 'vi' as LanguageMode, label: 'Tiếng Việt' },
                  { id: 'bilingual' as LanguageMode, label: 'Việt + Anh' },
                  { id: 'en' as LanguageMode, label: 'English' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleLanguageChange(opt.id)}
                    className={`px-2.5 sm:px-3 py-1 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                      languageMode === opt.id
                        ? 'bg-[#00897B] text-white shadow-2xs'
                        : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Right: Color-coded Utility Controls */}
            <div className="flex items-center gap-2 shrink-0">
              <PwaInstallButton languageMode={languageMode} />

              <button
                type="button"
                onClick={() => setShowIpa((v) => !v)}
                aria-pressed={showIpa}
                title={
                  languageMode === 'en'
                    ? 'Toggle IPA phonetic guide & stress marks'
                    : 'Bật / tắt phiên âm IPA & hướng dẫn nhấn âm'
                }
                className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-xs font-semibold rounded-xl border transition-colors whitespace-nowrap shrink-0 ${
                  showIpa
                    ? 'bg-[#ECFDF5] dark:bg-emerald-950/60 border-[#99F6E4] dark:border-emerald-800 text-[#0F766E] dark:text-emerald-300'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                <Type className="w-3.5 h-3.5 shrink-0" />
                <span>
                  {showIpa
                    ? languageMode === 'en'
                      ? 'IPA On'
                      : 'IPA: Bật'
                    : languageMode === 'en'
                      ? 'IPA Off'
                      : 'IPA: Tắt'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setPreviewAllUnlocked((v) => !v)}
                aria-pressed={previewAllUnlocked}
                className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-xl border transition-colors whitespace-nowrap shrink-0 ${
                  previewAllUnlocked
                    ? 'bg-[#FFFBEB] dark:bg-amber-950/50 border-[#FDE68A] dark:border-amber-800 text-[#B45309] dark:text-amber-300'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                {previewAllUnlocked ? (
                  <Eye className="w-3.5 h-3.5 shrink-0" />
                ) : (
                  <Lock className="w-3.5 h-3.5 shrink-0" />
                )}
                <span>
                  {previewAllUnlocked
                    ? languageMode === 'en'
                      ? 'Preview: All Open'
                      : 'Xem trước: Mở hết'
                    : languageMode === 'en'
                      ? 'Day-by-Day'
                      : 'Mở từng ngày'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setDarkMode((v) => !v)}
                aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
                title={
                  darkMode
                    ? languageMode === 'en'
                      ? 'Light mode'
                      : 'Chế độ sáng'
                    : languageMode === 'en'
                      ? 'Dark mode'
                      : 'Chế độ tối'
                }
                className="p-1.5 text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-colors shrink-0"
              >
                {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>

        {/* Compact Mobile Navigation Strip */}
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-slate-100 dark:border-slate-800 px-2 py-1.5 flex items-center justify-around gap-1 text-xs font-medium text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-950"
        >
          <button
            type="button"
            onClick={() => {
              setRoute('overview');
              window.scrollTo({ top: 0, behavior: 'auto' });
            }}
            className={`px-2.5 py-1.5 rounded-full whitespace-nowrap transition-colors ${
              route === 'overview'
                ? 'bg-[#00897B] text-white font-semibold'
                : 'hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            {languageMode === 'en' ? 'Roadmap' : 'Lộ trình'}
          </button>
          <button
            type="button"
            onClick={() => openLesson(selectedLessonId)}
            className={`px-2.5 py-1.5 rounded-full whitespace-nowrap transition-colors ${
              route === 'lesson'
                ? 'bg-[#00897B] text-white font-semibold'
                : 'hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            {languageMode === 'en' ? 'Lesson' : 'Bài học'}
          </button>
          <button
            type="button"
            onClick={() => navigateRoute('vocab')}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full whitespace-nowrap transition-colors ${
              route === 'vocab'
                ? 'bg-[#00897B] text-white font-semibold'
                : 'hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            <span>{languageMode === 'en' ? 'Notebook' : 'Sổ từ'}</span>
            {savedWords.length > 0 && (
              <span
                className={`inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-mono font-bold tabular-nums leading-none ${
                  route === 'vocab'
                    ? 'bg-white text-[#00796B]'
                    : 'bg-amber-500 text-white'
                }`}
              >
                {savedWords.length}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => openCardsForLesson(selectedLessonId)}
            className={`px-2.5 py-1.5 rounded-full whitespace-nowrap transition-colors ${
              route === 'cards'
                ? 'bg-[#00897B] text-white font-semibold'
                : 'hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            {languageMode === 'en' ? 'Cards' : 'Thẻ ôn'}
          </button>
          {userIsAdmin && (
            <button
              type="button"
              onClick={() => {
                setRoute('admin');
                window.scrollTo({ top: 0, behavior: 'auto' });
              }}
              className={`px-2.5 py-1.5 rounded-full whitespace-nowrap transition-colors ${
                route === 'admin'
                  ? 'bg-[#00897B] text-white font-semibold'
                  : 'hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              {languageMode === 'en' ? 'Admin' : 'Admin'}
            </button>
          )}
        </nav>
      </header>

      {isOffline && (
        <div className="bg-[#FFFBEB] dark:bg-amber-950/60 border-b border-[#FDE68A] dark:border-amber-800 px-4 py-2 text-xs text-[#92400E] dark:text-amber-200 flex items-center justify-center gap-2">
          <WifiOff className="w-3.5 h-3.5 shrink-0" />
          <span>
            {languageMode === 'en'
              ? 'You are offline — cached audio, saved words & device voice still work.'
              : 'Bạn đang ngoại tuyến — âm thanh đã nghe, Sổ từ và giọng đọc thiết bị vẫn hoạt động bình thường.'}
          </span>
        </div>
      )}

      {authError && (
        <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 pt-4">
          <div className="text-xs text-[#92400E] dark:text-amber-200 bg-[#FEF3C7]/70 dark:bg-amber-950/50 border border-[#FDE68A] dark:border-amber-800 rounded-xl px-4 py-2.5 flex items-center justify-between gap-3">
            <span>{authError}</span>
            <div className="flex items-center gap-3 shrink-0">
              {user && !syncingCloud && (
                <button
                  type="button"
                  onClick={() => void runCloudSync(user)}
                  className="font-semibold underline underline-offset-2 hover:opacity-80"
                >
                  {languageMode === 'en' ? 'Retry sync' : 'Thử đồng bộ lại'}
                </button>
              )}
              <button
                type="button"
                onClick={() => setAuthError(null)}
                className="font-semibold hover:underline"
              >
                {languageMode === 'en' ? 'Dismiss' : 'Đóng'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1">
        {route === 'overview' && (
          <CurriculumOverview
            lessons={loadedLessons}
            loadingWeek={loadingStage}
            onEnsureWeekLoaded={ensureWeekLoaded}
            syllabus={WEEK_SYLLABUS}
            cefrStages={CEFR_STAGES}
            selectedLessonId={selectedLessonId}
            languageMode={languageMode}
            showIpa={showIpa}
            completedIds={completedIds}
            isLessonUnlocked={isLessonUnlocked}
            onOpenLesson={openLesson}
            user={user}
            syncingCloud={syncingCloud}
            onSignIn={handleSignIn}
            placementResult={placementResult}
            onOpenPlacement={() => setPlacementOpen(true)}
            onOpenCheckpoint={() => setCheckpointOpen(true)}
            earnedBadgeCount={earnedBadges.length}
            onOpenCoaching={() => setCoachingOpen(true)}
            errorBankEntries={errorBankEntries}
            streak={streak}
            studiedToday={studiedToday}
            onCompleteQuickReview={() => setStudyDays(recordStudyToday())}
          />
        )}

        {route === 'lesson' && (
          isWaitingForActiveLesson ? (
            <div className="max-w-4xl mx-auto px-4 sm:px-6 py-20 flex flex-col items-center justify-center gap-3 text-slate-500 dark:text-slate-400">
              <Loader2 className="w-6 h-6 animate-spin text-[#10A37F]" />
              <p className="text-sm">
                {languageMode === 'en' ? 'Loading lesson…' : 'Đang tải nội dung bài học…'}
              </p>
            </div>
          ) : (
            <LessonView
              key={`${activeLesson.id}-${launchQuickMode ? 'q' : 'f'}`}
              lesson={activeLesson}
              languageMode={languageMode}
              showIpa={showIpa}
              initialQuickMode={launchQuickMode}
              isCompleted={completedIds.includes(activeLesson.id)}
              completedIds={completedIds}
              onToggleComplete={toggleComplete}
              onBackToOverview={() => {
                setRoute('overview');
                window.scrollTo({ top: 0, behavior: 'auto' });
              }}
              prevLesson={prevLesson}
              nextLesson={nextLesson}
              isLessonUnlocked={isLessonUnlocked}
              isDayUnlocked={isDayUnlocked}
              onSelectLesson={(id) => openLesson(id)}
              onOpenCards={() => openCardsForLesson(activeLesson.id)}
              onOpenCoaching={() => setCoachingOpen(true)}
              errorBankEntries={errorBankEntries}
              savedWordIds={savedWordIds}
              onToggleSaveWord={handleToggleSaveWord}
            />
          )
        )}

        {route === 'cards' && (
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
            <button
              type="button"
              onClick={handleGoBack}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>
                {previousRoute === 'lesson'
                  ? languageMode === 'en'
                    ? 'Back to Lesson'
                    : 'Quay lại bài học'
                  : languageMode === 'en'
                    ? 'Back'
                    : 'Quay lại'}
              </span>
            </button>

            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="space-y-1">
                <div className="text-xs font-semibold tracking-wider uppercase text-[#10A37F]">
                  ESCAPELESS · {languageMode === 'en' ? 'Quick Review' : 'Tài liệu ôn tập'}
                </div>
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
                  {languageMode === 'en'
                    ? 'Lesson Summary Cards'
                    : 'Thẻ tóm tắt bài học để ôn nhanh'}
                </h1>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <label htmlFor="card-week-select" className="text-xs font-medium text-slate-600 dark:text-slate-400">
                  {languageMode === 'en' ? 'Week:' : 'Tuần:'}
                </label>
                <select
                  id="card-week-select"
                  value={parseLessonId(selectedLessonId)?.weekNumber ?? 1}
                  onChange={(e) => {
                    const wk = Number(e.target.value);
                    const curDay = parseLessonId(selectedLessonId)?.dayNumber ?? 1;
                    ensureWeekLoaded(wk);
                    setSelectedLessonId(getLessonId(wk, curDay));
                  }}
                  className="px-3 py-2 text-xs font-medium bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-800 dark:text-slate-100 max-w-[220px] sm:max-w-xs"
                >
                  {CEFR_STAGES.filter((s) => s.publishedWeekCount > 0).map((stage) => (
                    <optgroup
                      key={stage.id}
                      label={`${stage.code} (${languageMode === 'en' ? `Weeks ${stage.weekStart}–${stage.weekEnd}` : `Tuần ${stage.weekStart}–${stage.weekEnd}`})`}
                    >
                      {WEEK_SYLLABUS.filter(
                        (w) =>
                          w.status === 'published' &&
                          w.weekNumber >= stage.weekStart &&
                          w.weekNumber <= stage.weekEnd
                      ).map((week) => (
                        <option key={week.weekNumber} value={week.weekNumber}>
                          {languageMode === 'en'
                            ? `W${week.weekNumber} — ${week.title.en}`
                            : `Tuần ${week.weekNumber} — ${week.title.vi}`}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
                <select
                  aria-label={languageMode === 'en' ? 'Select day' : 'Chọn ngày'}
                  value={parseLessonId(selectedLessonId)?.dayNumber ?? 1}
                  onChange={(e) => {
                    const wk = parseLessonId(selectedLessonId)?.weekNumber ?? 1;
                    setSelectedLessonId(getLessonId(wk, Number(e.target.value)));
                  }}
                  className="px-3 py-2 text-xs font-medium bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-800 dark:text-slate-100"
                >
                  {[1, 2, 3, 4, 5, 6, 7].map((d) => (
                    <option key={d} value={d}>
                      {languageMode === 'en' ? `Day ${d}` : `Ngày ${d}`}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {isWaitingForActiveLesson ? (
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-16 flex flex-col items-center justify-center gap-3 text-slate-500 dark:text-slate-400">
                <Loader2 className="w-6 h-6 animate-spin text-[#10A37F]" />
                <p className="text-sm">
                  {languageMode === 'en' ? 'Loading study card…' : 'Đang tải thẻ ôn tập…'}
                </p>
              </div>
            ) : (
              <StudyCardStudio lesson={activeLesson} languageMode={languageMode} />
            )}
          </div>
        )}

        {route === 'vocab' && (
          <VocabNotebook
            languageMode={languageMode}
            savedWords={savedWords}
            badges={earnedBadges}
            streak={streak}
            errorBankEntries={errorBankEntries}
            isSignedIn={Boolean(user)}
            onSignIn={handleSignIn}
            onReviewWord={handleReviewWord}
            onRemoveWord={handleRemoveWord}
            onOpenLesson={(id) => openLesson(id)}
            onOpenCheckpoint={() => setCheckpointOpen(true)}
          />
        )}

        {route === 'admin' && userIsAdmin && user?.email && (
          <div>
            <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6">
              <button
                type="button"
                onClick={handleGoBack}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>{languageMode === 'en' ? 'Back' : 'Quay lại'}</span>
              </button>
            </div>
            <AdminDashboard adminEmail={user.email} languageMode={languageMode} />
          </div>
        )}
      </main>

      {/* Bright Community Support Banner & Clean ESCAPELESS Footer */}
      <footer className="border-t border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-950 mt-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-6 space-y-6">
          {/* Warm Community VietQR Card */}
          <div className="bg-[#FAFAFB] dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-5 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1 max-w-2xl">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C93327] dark:text-rose-400">
                <Heart className="w-3.5 h-3.5 fill-current" />
                <span>
                  {languageMode === 'en'
                    ? '100% Free for Self-Learners'
                    : 'Miễn phí 100% cho cộng đồng tự học'}
                </span>
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {languageMode === 'en'
                  ? 'Finding the 596-week A0 → C2 roadmap and natural voices helpful? Treat the Admin to a coffee and leave a kind note!'
                  : 'Thấy lộ trình 596 tuần A0 → C2 và giọng đọc hữu ích? Mời Admin ly cà phê tùy tâm và gieo một câu chúc vui nhé!'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setDonateOpen(true)}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#C93327] hover:bg-[#B22B20] rounded-xl transition-colors whitespace-nowrap shrink-0 shadow-xs"
            >
              <Coffee className="w-4 h-4" />
              <span>
                {languageMode === 'en'
                  ? 'Buy Admin a Coffee · VietQR'
                  : 'Mời Admin ly cà phê · VietQR'}
              </span>
            </button>
          </div>

          {/* Crisp Single-Row Footer Bar */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-1 text-xs text-slate-500 dark:text-slate-400">
            <div className="flex items-center gap-2.5">
              <EscapelessLogo size="sm" />
              <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                English
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <span className="text-slate-500 dark:text-slate-400">
                {languageMode === 'en'
                  ? '6-stage CEFR A0 → C2 roadmap · Vietnamese, Bilingual & English'
                  : 'Lộ trình tiếng Anh 6 chặng A0 → C2 · Hỗ trợ Tiếng Việt, Song ngữ & Tiếng Anh'}
              </span>
              <div className="flex items-center gap-4 font-medium">
                <button
                  type="button"
                  onClick={() => {
                    setRoute('overview');
                    window.scrollTo({ top: 0, behavior: 'auto' });
                  }}
                  className="hover:text-[#00897B] dark:hover:text-emerald-400 transition-colors"
                >
                  {languageMode === 'en' ? 'Roadmap' : 'Lộ trình'}
                </button>
                <button
                  type="button"
                  onClick={() => openCardsForLesson(selectedLessonId)}
                  className="hover:text-[#00897B] dark:hover:text-emerald-400 transition-colors"
                >
                  {languageMode === 'en' ? 'Study Cards' : 'Thẻ ôn tập'}
                </button>
                <button
                  type="button"
                  onClick={() => setCoachingOpen(true)}
                  className="hover:text-[#00897B] dark:hover:text-emerald-400 transition-colors text-slate-700 dark:text-slate-200"
                >
                  {languageMode === 'en' ? '1-on-1 Coaching' : 'Kèm 1-on-1'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </footer>

      <LiveCoachingModal
        isOpen={coachingOpen}
        onClose={() => setCoachingOpen(false)}
        languageMode={languageMode}
        completedCount={completedIds.length}
        user={user}
        onSignIn={handleSignIn}
      />

      <PlacementTestModal
        isOpen={placementOpen}
        onClose={() => setPlacementOpen(false)}
        languageMode={languageMode}
        existingResult={placementResult}
        onApplyPlacement={handleApplyPlacement}
      />

      <CheckpointExamModal
        isOpen={checkpointOpen}
        onClose={() => setCheckpointOpen(false)}
        languageMode={languageMode}
        earnedBadges={earnedBadges}
        onEarnBadge={handleEarnBadge}
      />

      <DonateModal
        isOpen={donateOpen}
        onClose={() => setDonateOpen(false)}
        languageMode={languageMode}
      />

      <OfflineIndicator languageMode={languageMode} />
    </div>
  );
}
