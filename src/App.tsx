/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signInWithRedirect, signOut, User } from 'firebase/auth';
import { ArrowLeft, Coffee, Loader2, LogOut, WifiOff } from 'lucide-react';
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
import { PwaInstallButton } from './components/PwaInstallButton';
import { DonateModal } from './components/DonateModal';
import { PlacementResult, evaluatePlacement } from './data/placementTest';
import {
  ErrorBankEntry,
  auth,
  fetchLearnerErrorBank,
  fetchLearningStateCloud,
  googleProvider,
  isAdminUser,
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
        return evaluatePlacement(parsed.score);
      }
      return null;
    } catch {
      return null;
    }
  });

  // Firebase Auth & Cloud Sync state
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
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

  // Listen to Firebase Auth state and load learner's cloud roadmap progress
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      setAuthLoading(false);

      if (!firebaseUser) return;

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
          setPlacementResult(evaluatePlacement(cloud.placementScore));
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
        setAuthError(
          latest.languageMode === 'en'
            ? 'Could not save to your account right now — your progress is still kept safely on this device.'
            : 'Tạm thời chưa lưu được vào tài khoản lúc này — bài bạn vừa học vẫn được giữ lại trên máy.'
        );
      } finally {
        setSyncingCloud(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const handleSignIn = async () => {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const code = typeof (err as { code?: unknown })?.code === 'string'
        ? (err as { code: string }).code
        : '';
      const msg = err instanceof Error ? err.message : '';
      if (code === 'auth/popup-closed-by-user' || msg.includes('popup-closed-by-user')) return;
      if (code === 'auth/popup-blocked') {
        await signInWithRedirect(auth, googleProvider).catch(() => {});
        return;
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
            ? `This domain (${window.location.hostname}) is not authorized in Firebase Authentication. Open http://localhost:3000 or add it in Authorized domains.`
            : `Tên miền (${window.location.hostname}) chưa được cấp phép trong Firebase Authentication. Hãy mở http://localhost:3000 hoặc thêm vào Authorized domains.`
        );
        return;
      }
      setAuthError(
        languageMode === 'en'
          ? `Sign-in did not go through (${code || 'unknown error'}). Please try again.`
          : `Chưa đăng nhập được lúc này (${code || 'lỗi kết nối'}). Bạn thử bấm đăng nhập lại nhé.`
      );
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
  const isLessonUnlocked = (lesson: LessonDay): boolean => {
    if (userIsAdmin || previewAllUnlocked) return true;
    const effectiveStartWeek = cloudStartWeek ?? placementResult?.recommendedWeek ?? 1;
    if (lesson.weekNumber < effectiveStartWeek) {
      return true;
    }
    if (lesson.dayNumber <= 1) return true;
    const prevId = getLessonId(lesson.weekNumber, lesson.dayNumber - 1);
    return completedIds.includes(prevId);
  };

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
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setRoute('overview');
      window.setTimeout(() => {
        document.getElementById('roadmap')?.scrollIntoView({ behavior: 'smooth' });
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
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGoBack = () => {
    const fallback: AppRoute = previousRoute !== route ? previousRoute : 'overview';
    setRoute(fallback);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openLesson = (id: string) => {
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
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A] overflow-x-hidden">
      {/* Strict 3-Zone Top Bar Contract (single row on desktop, compact + tab strip on mobile) */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-xs border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-3 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-8">
          {/* Zone 1: Single-element brand wordmark (ESCAPELESS logo) */}
          <button
            type="button"
            onClick={() => {
              setRoute('overview');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            aria-label="ESCAPELESS Home"
            className="flex items-center whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10A37F] rounded"
          >
            <EscapelessLogo size="md" />
          </button>

          {/* Zone 2: 3 concise, zero-overlap navigation tabs */}
          <nav
            aria-label="Primary navigation"
            className="hidden sm:flex items-center gap-7 text-sm font-medium text-slate-600"
          >
            <button
              type="button"
              onClick={() => {
                setRoute('overview');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-slate-900 ${
                route === 'overview'
                  ? 'text-slate-900 underline underline-offset-8 decoration-[#10A37F] decoration-2'
                  : ''
              }`}
            >
              {languageMode === 'en' ? 'Roadmap' : 'Lộ trình'}
            </button>
            <button
              type="button"
              onClick={() => openLesson(selectedLessonId)}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-slate-900 ${
                route === 'lesson'
                  ? 'text-slate-900 underline underline-offset-8 decoration-[#10A37F] decoration-2'
                  : ''
              }`}
            >
              {languageMode === 'en' ? 'Today’s Lesson' : 'Bài hôm nay'}
            </button>
            <button
              type="button"
              onClick={() => openCardsForLesson(selectedLessonId)}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-slate-900 ${
                route === 'cards'
                  ? 'text-slate-900 underline underline-offset-8 decoration-[#10A37F] decoration-2'
                  : ''
              }`}
            >
              {languageMode === 'en' ? 'Review Cards' : 'Thẻ ôn tập'}
            </button>
            <button
              type="button"
              onClick={() => navigateRoute('vocab')}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-slate-900 ${
                route === 'vocab'
                  ? 'text-slate-900 underline underline-offset-8 decoration-[#10A37F] decoration-2'
                  : ''
              }`}
            >
              {languageMode === 'en'
                ? `Wordbook${savedWords.length > 0 ? ` (${savedWords.length})` : ''}`
                : `Sổ từ${savedWords.length > 0 ? ` (${savedWords.length})` : ''}`}
            </button>
            {userIsAdmin && (
              <button
                type="button"
                onClick={() => {
                  setRoute('admin');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`whitespace-nowrap shrink-0 transition-colors hover:text-slate-900 ${
                  route === 'admin'
                    ? 'text-slate-900 underline underline-offset-8 decoration-[#10A37F] decoration-2'
                    : ''
                }`}
              >
                {languageMode === 'en' ? 'Admin' : 'Quản trị'}
              </button>
            )}
          </nav>

          {/* Zone 3: Donate + PWA Install + Account Sign-In / Sign-Out */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setDonateOpen(true)}
              title={languageMode === 'en' ? 'Support this free project' : 'Mời admin ly cà phê · Ủng hộ tùy tâm'}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 sm:py-2 text-xs font-semibold text-[#B45309] bg-[#FFFBEB] border border-[#FDE68A] hover:bg-[#FEF3C7] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <Coffee className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden md:inline">
                {languageMode === 'en' ? 'Donate' : 'Ủng hộ'}
              </span>
            </button>
            <PwaInstallButton languageMode={languageMode} />
            {user ? (
              <button
                type="button"
                onClick={handleSignOut}
                title={languageMode === 'en' ? 'Sign out' : 'Đăng xuất'}
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 max-w-[180px]"
              >
                <span className="truncate">{user.displayName || 'Tài khoản'}</span>
                <LogOut className="w-3.5 h-3.5 text-slate-500 shrink-0" />
              </button>
            ) : (
              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleSignIn}
                  disabled={authLoading}
                  className="px-2.5 sm:px-3.5 py-1.5 sm:py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 disabled:opacity-60 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  {languageMode === 'en' ? 'Sign In' : 'Đăng nhập'}
                </button>
                <button
                  type="button"
                  onClick={handleSignIn}
                  disabled={authLoading}
                  className="px-3 sm:px-4 py-1.5 sm:py-2 text-xs font-semibold text-white bg-[#10A37F] hover:bg-[#0D8A6B] disabled:opacity-60 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  {languageMode === 'en' ? 'Sign Up' : 'Đăng ký miễn phí'}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Mobile navigation strip so phones have 1-tap access to Roadmap, Lesson, Cards & Admin */}
        <nav
          aria-label="Mobile navigation"
          className="sm:hidden border-t border-slate-100 px-2 py-1.5 flex items-center justify-around gap-1 text-xs font-medium text-slate-600 bg-white"
        >
          <button
            type="button"
            onClick={() => {
              setRoute('overview');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className={`px-2.5 py-1.5 rounded-md whitespace-nowrap transition-colors ${
              route === 'overview'
                ? 'bg-[#ECFDF5] text-[#047857] font-semibold'
                : 'hover:bg-slate-50'
            }`}
          >
            {languageMode === 'en' ? 'Roadmap' : 'Lộ trình'}
          </button>
          <button
            type="button"
            onClick={() => openLesson(selectedLessonId)}
            className={`px-2.5 py-1.5 rounded-md whitespace-nowrap transition-colors ${
              route === 'lesson'
                ? 'bg-[#ECFDF5] text-[#047857] font-semibold'
                : 'hover:bg-slate-50'
            }`}
          >
            {languageMode === 'en' ? 'Lesson' : 'Bài hôm nay'}
          </button>
          <button
            type="button"
            onClick={() => openCardsForLesson(selectedLessonId)}
            className={`px-2.5 py-1.5 rounded-md whitespace-nowrap transition-colors ${
              route === 'cards'
                ? 'bg-[#ECFDF5] text-[#047857] font-semibold'
                : 'hover:bg-slate-50'
            }`}
          >
            {languageMode === 'en' ? 'Cards' : 'Thẻ ôn tập'}
          </button>
          <button
            type="button"
            onClick={() => navigateRoute('vocab')}
            className={`px-2.5 py-1.5 rounded-md whitespace-nowrap transition-colors ${
              route === 'vocab'
                ? 'bg-[#ECFDF5] text-[#047857] font-semibold'
                : 'hover:bg-slate-50'
            }`}
          >
            {languageMode === 'en' ? 'Wordbook' : 'Sổ từ'}
          </button>
          {userIsAdmin && (
            <button
              type="button"
              onClick={() => {
                setRoute('admin');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`px-2.5 py-1.5 rounded-md whitespace-nowrap transition-colors ${
                route === 'admin'
                  ? 'bg-[#ECFDF5] text-[#047857] font-semibold'
                  : 'hover:bg-slate-50'
              }`}
            >
              {languageMode === 'en' ? 'Admin' : 'Quản trị'}
            </button>
          )}
        </nav>
      </header>

      {isOffline && (
        <div className="bg-[#FFFBEB] border-b border-[#FDE68A] px-4 py-2 text-xs text-[#92400E] flex items-center justify-center gap-2">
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
          <div className="text-xs text-[#92400E] bg-[#FEF3C7]/70 border border-[#FDE68A] rounded-lg px-4 py-2.5 flex items-center justify-between gap-3">
            <span>{authError}</span>
            <button
              type="button"
              onClick={() => setAuthError(null)}
              className="font-semibold hover:underline shrink-0"
            >
              {languageMode === 'en' ? 'Dismiss' : 'Đóng'}
            </button>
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
            onChangeLanguage={handleLanguageChange}
            completedIds={completedIds}
            previewAllUnlocked={previewAllUnlocked}
            onTogglePreviewAll={() => setPreviewAllUnlocked((v) => !v)}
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
            <div className="max-w-4xl mx-auto px-4 sm:px-6 py-20 flex flex-col items-center justify-center gap-3 text-slate-500">
              <Loader2 className="w-6 h-6 animate-spin text-[#10A37F]" />
              <p className="text-sm">
                {languageMode === 'en' ? 'Loading lesson…' : 'Đang tải nội dung bài học…'}
              </p>
            </div>
          ) : (
            <LessonView
            key={activeLesson.id}
            lesson={activeLesson}
            languageMode={languageMode}
            onChangeLanguage={handleLanguageChange}
            isCompleted={completedIds.includes(activeLesson.id)}
            onToggleComplete={toggleComplete}
            onBackToOverview={() => {
              setRoute('overview');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            prevLesson={prevLesson}
            nextLesson={nextLesson}
            isLessonUnlocked={isLessonUnlocked}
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
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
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
                <div className="text-xs text-slate-500">
                  ESCAPELESS · {languageMode === 'en' ? 'Quick Review' : 'Tài liệu ôn tập'}
                </div>
                <h1 className="text-3xl font-semibold text-slate-900">
                  {languageMode === 'en'
                    ? 'Lesson Summary Cards'
                    : 'Thẻ tóm tắt bài học để ôn nhanh'}
                </h1>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <label htmlFor="card-week-select" className="text-xs font-medium text-slate-600">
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
                  className="px-3 py-2 text-xs font-medium bg-white border border-slate-200 rounded-lg text-slate-800 max-w-[220px] sm:max-w-xs"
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
                  className="px-3 py-2 text-xs font-medium bg-white border border-slate-200 rounded-lg text-slate-800"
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
              <div className="bg-white border border-slate-200 rounded-xl p-16 flex flex-col items-center justify-center gap-3 text-slate-500">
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
            onReviewWord={handleReviewWord}
            onRemoveWord={handleRemoveWord}
            onOpenLesson={openLesson}
            onOpenCheckpoint={() => setCheckpointOpen(true)}
          />
        )}

        {route === 'admin' && userIsAdmin && user?.email && (
          <div>
            <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6">
              <button
                type="button"
                onClick={handleGoBack}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>{languageMode === 'en' ? 'Back' : 'Quay lại'}</span>
              </button>
            </div>
            <AdminDashboard adminEmail={user.email} languageMode={languageMode} />
          </div>
        )}
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <div className="space-y-2">
            <EscapelessLogo size="sm" />
            <p>
              {languageMode === 'en'
                ? 'English from Zero · 20 minutes a day to listen, speak, and build real confidence.'
                : 'Tiếng Anh từ con số 0 · Mỗi ngày 20 phút nghe, nói và dần tự tin giao tiếp.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => {
                setRoute('overview');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:text-slate-900 transition-colors"
            >
              {languageMode === 'en' ? 'Roadmap' : 'Lộ trình'}
            </button>
            <button
              type="button"
              onClick={() => openCardsForLesson(selectedLessonId)}
              className="hover:text-slate-900 transition-colors"
            >
              {languageMode === 'en' ? 'Review Cards' : 'Thẻ ôn tập'}
            </button>
            <button
              type="button"
              onClick={() => setCoachingOpen(true)}
              className="hover:text-slate-900 transition-colors font-medium text-slate-700"
            >
              {languageMode === 'en' ? '1-on-1 Coaching' : 'Kèm 1-on-1'}
            </button>
            <button
              type="button"
              onClick={() => setDonateOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFFBEB] border border-[#FDE68A] text-[#B45309] hover:bg-[#FEF3C7] font-semibold transition-colors"
            >
              <Coffee className="w-3.5 h-3.5" />
              <span>
                {languageMode === 'en' ? 'Buy Me a Coffee' : 'Mời Admin ly cà phê (Ủng hộ tùy tâm)'}
              </span>
            </button>
          </div>
        </div>
      </footer>

      <LiveCoachingModal
        isOpen={coachingOpen}
        onClose={() => setCoachingOpen(false)}
        languageMode={languageMode}
        completedCount={completedIds.length}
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
    </div>
  );
}
