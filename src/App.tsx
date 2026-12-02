import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  Bookmark,
  BookOpen,
  Compass,
  Flame,
  Gamepad2,
  GraduationCap,
  Home,
  MessageCircle,
  Moon,
  RefreshCw,
  Search,
  Share2,
  Shield,
  Sparkles,
  Sun,
  Trophy,
  User as UserIcon,
  Users,
} from 'lucide-react';
import { onAuthStateChanged, signOut, type User } from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import {
  ADMIN_EMAIL,
  auth,
  db,
  handleFirestoreError,
  isSessionWithin90Days,
  OperationType,
  touchSessionWindow,
} from './lib/firebase';
import {
  recordTestAttempt,
  syncStudentActivity,
  type RecordTestAttemptInput,
} from './lib/studentTracking';
import {
  CURRICULUM_MODULES,
  getAssignedModulesForDay,
  getDailyBriefingText,
  getShuffledPreviewModules,
  TRACK_OPTIONS,
} from './data/curriculum';
import { COURSE_01_INFO, COURSE_01_MODULES } from './data/course01/course01Data';
import { CURATED_SPARKS } from './data/sparks';
import { playTone } from './lib/soundFx';
import type {
  AppConfig,
  ArcadeGameId,
  CourseTestSetId,
  DailySpark,
  LearningPlanConfig,
  LessonModule,
  NavTab,
  SavedSparkState,
  TrackScope,
  UserDayProgress,
  UserProfile,
} from './types/academy';
import { DailyQuestView } from './components/DailyQuestView';
import { Course01View } from './components/Course01View';
import { LearningPlanView } from './components/LearningPlanView';
import { TechArcadeView } from './components/TechArcadeView';
import { AboutView } from './components/AboutView';
import { AdminPortalView } from './components/AdminPortalView';
import { LessonReaderModal } from './components/LessonReaderModal';
import { DailyBriefingModal } from './components/DailyBriefingModal';
import { DailySparkModal } from './components/DailySparkModal';
import { ShareStudioModal } from './components/ShareStudioModal';
import { CommandPaletteModal } from './components/CommandPaletteModal';
import { AuthProfileModal } from './components/AuthProfileModal';

const DEFAULT_CONFIG: AppConfig = {
  announcement: 'Cohort 14 Daily Learning Quest is live — build 20 minutes every day.',
  whatsappUrl: 'https://chat.whatsapp.com/',
  cohortBannerTitle: 'Join Our Official WhatsApp Community',
  cohortBannerSubtitle:
    'Drop your daily "Day X done ✅" check-in, ask technical questions, and stay accountable with fellow builders.',
  activeLearnersBaseline: 428,
};

const DEFAULT_PLAN: LearningPlanConfig = {
  lessonsPerDay: 3,
  trackScope: 'all',
  startModule: 1,
  planStartDate: new Date().toISOString().slice(0, 10),
  hasStartedPlan: false,
};

export default function App() {
  // Theme (dark-first Obsidian Tech Sanctuary)
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('intech_theme');
      return saved ? saved === 'dark' : true;
    } catch {
      return true;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('intech_theme', darkMode ? 'dark' : 'light');
    } catch {
      // Ignore storage error
    }
  }, [darkMode]);

  // Navigation & Deep Linking (?view=spark&spark=<id>)
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [arcadeInitialGame, setArcadeInitialGame] = useState<ArcadeGameId | null>(null);
  const [courseInitialModuleId, setCourseInitialModuleId] = useState<string | null>(null);
  const [courseInitialSetId, setCourseInitialSetId] = useState<CourseTestSetId | null>(null);
  const [sparkModalOpen, setSparkModalOpen] = useState(false);
  const [focusedSparkId, setFocusedSparkId] = useState<string | null>(null);
  const [isLockedSingleSpark, setIsLockedSingleSpark] = useState(false);

  // Auth & Profile
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isAdminUser, setIsAdminUser] = useState(false);
  const [pendingAdminDeepLink, setPendingAdminDeepLink] = useState(false);

  // App Config & Live Cohort Metrics
  const [appConfig, setAppConfig] = useState<AppConfig>(DEFAULT_CONFIG);
  const [todayRollCount, setTodayRollCount] = useState(0);

  // Local + Cloud Learning State
  const [plan, setPlan] = useState<LearningPlanConfig>(() => {
    try {
      const raw = localStorage.getItem('intech_plan_config');
      return raw ? { ...DEFAULT_PLAN, ...(JSON.parse(raw) as Partial<LearningPlanConfig>) } : DEFAULT_PLAN;
    } catch {
      return DEFAULT_PLAN;
    }
  });

  const [learningGoals, setLearningGoals] = useState<string>(() => {
    try {
      return localStorage.getItem('intech_learning_goals') || '';
    } catch {
      return '';
    }
  });

  const [completedDayNumbers, setCompletedDayNumbers] = useState<number[]>(() => {
    try {
      const raw = localStorage.getItem('intech_completed_days');
      return raw ? (JSON.parse(raw) as number[]) : [];
    } catch {
      return [];
    }
  });

  const [currentStreak, setCurrentStreak] = useState<number>(() => {
    try {
      return Number(localStorage.getItem('intech_current_streak')) || 0;
    } catch {
      return 0;
    }
  });

  const [bestStreak, setBestStreak] = useState<number>(() => {
    try {
      return Number(localStorage.getItem('intech_best_streak')) || 0;
    } catch {
      return 0;
    }
  });

  const [totalXp, setTotalXp] = useState<number>(() => {
    try {
      return Number(localStorage.getItem('intech_total_xp')) || 0;
    } catch {
      return 0;
    }
  });

  const currentDayNumber = Math.max(completedDayNumbers.length + 1, 1);

  const [dayProgress, setDayProgress] = useState<UserDayProgress>(() => {
    try {
      const raw = localStorage.getItem(`intech_day_progress_${currentDayNumber}`);
      if (raw) return JSON.parse(raw) as UserDayProgress;
    } catch {
      // Ignore
    }
    return {
      uid: 'local',
      dayNumber: currentDayNumber,
      completedModuleIndices: [],
      targetLessonCount: plan.lessonsPerDay,
      isDayCompleted: false,
      briefingCompleted: false,
    };
  });

  // Sparks & Saved Sparks State
  const [sparks, setSparks] = useState<DailySpark[]>(() => {
    try {
      const raw = localStorage.getItem('intech_generated_sparks');
      const extra = raw ? (JSON.parse(raw) as DailySpark[]) : [];
      return [...extra, ...CURATED_SPARKS];
    } catch {
      return CURATED_SPARKS;
    }
  });

  const [savedSparksMap, setSavedSparksMap] = useState<Record<string, SavedSparkState>>(() => {
    try {
      const raw = localStorage.getItem('intech_saved_sparks');
      return raw ? (JSON.parse(raw) as Record<string, SavedSparkState>) : {};
    } catch {
      return {};
    }
  });

  const [isGeneratingSparks, setIsGeneratingSparks] = useState(false);
  const [sparkGenError, setSparkGenError] = useState('');

  // Modals & Preview Shuffle
  const [previewSeed, setPreviewSeed] = useState(1);
  const [activeLessonModule, setActiveLessonModule] = useState<LessonModule | null>(null);
  const [briefingModalOpen, setBriefingModalOpen] = useState(false);
  const [shareStudioSpark, setShareStudioSpark] = useState<DailySpark | null>(null);
  const [cmdKOpen, setCmdKOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [milestoneBannerDays, setMilestoneBannerDays] = useState<number | null>(null);

  // Parse URL deep link (?view=spark&spark=<id>) on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const viewParam = params.get('view');
    const sparkParam = params.get('spark');
    if (viewParam === 'spark' && sparkParam) {
      setFocusedSparkId(sparkParam);
      setIsLockedSingleSpark(true);
      setSparkModalOpen(true);
    } else if (viewParam === 'courses') {
      setActiveTab('courses');
    } else if (viewParam === 'quest') {
      setActiveTab('quest');
    } else if (viewParam === 'arcade') {
      setActiveTab('arcade');
    } else if (viewParam === 'plan') {
      setActiveTab('plan');
    } else if (viewParam === 'admin') {
      setPendingAdminDeepLink(true);
    }
  }, []);

  // Global Cmd+K / Ctrl+K shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdKOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Listen to public appConfig/main
  useEffect(() => {
    const unsub = onSnapshot(
      doc(db, 'appConfig', 'main'),
      (snap) => {
        if (snap.exists()) {
          const data = snap.data() as Partial<AppConfig>;
          setAppConfig((prev) => ({
            ...prev,
            ...data,
          }));
        }
      },
      () => {
        // Use default config smoothly if doc doesn't exist yet
      }
    );
    return () => unsub();
  }, []);

  // Listen to today's Daily Roll count
  useEffect(() => {
    const q = query(
      collection(db, 'dailyRolls', String(currentDayNumber), 'completions'),
      where('dayNumber', '>=', 1)
    );
    const unsub = onSnapshot(
      q,
      (snap) => {
        setTodayRollCount(snap.size);
      },
      () => {
        // Non-fatal
      }
    );
    return () => unsub();
  }, [currentDayNumber]);

  // Firebase Auth listener + 90-day sliding window check
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      if (user && !isSessionWithin90Days()) {
        await signOut(auth);
        setFirebaseUser(null);
        setProfile(null);
        setIsAdminUser(false);
        return;
      }

      setFirebaseUser(user);
      if (!user) {
        setProfile(null);
        setIsAdminUser(false);
        return;
      }

      touchSessionWindow();

      // Strict Admin Check: only verified e.iheanyinnamdi@gmail.com may access Admin Dashboard
      const adminFlag = Boolean(
        user.emailVerified &&
          (user.email || '').toLowerCase() === ADMIN_EMAIL.toLowerCase()
      );
      setIsAdminUser(adminFlag);

      // Load user profile if exists
      let loadedProfile: UserProfile | null = null;
      try {
        const userSnap = await getDoc(doc(db, 'users', user.uid));
        if (userSnap.exists()) {
          const p = userSnap.data() as UserProfile;
          loadedProfile = p;
          setProfile(p);
          setPlan({
            lessonsPerDay: p.lessonsPerDay,
            trackScope: p.trackScope,
            startModule: p.startModule,
            planStartDate: p.planStartDate,
            hasStartedPlan: true,
          });
          setLearningGoals(p.learningGoals || '');
          setCompletedDayNumbers(p.completedDayNumbers || []);
          setCurrentStreak(p.currentStreak || 0);
          setBestStreak(p.bestStreak || 0);
          setTotalXp(p.xp || 0);
        }
      } catch (err) {
        try {
          handleFirestoreError(err, OperationType.GET, `users/${user.uid}`);
        } catch {
          // Allow guest state fallback
        }
      }

      if (!adminFlag && user.emailVerified) {
        void syncStudentActivity(
          user,
          loadedProfile,
          loadedProfile?.trackScope ?? 'all'
        );
      }
    });
    return () => unsub();
  }, []);

  // Honor ?view=admin deep link only after verified admin status is confirmed, and guard route
  useEffect(() => {
    if (isAdminUser && pendingAdminDeepLink) {
      setActiveTab('admin');
      setPendingAdminDeepLink(false);
    }
  }, [isAdminUser, pendingAdminDeepLink]);

  useEffect(() => {
    if (activeTab === 'admin' && !isAdminUser) {
      setActiveTab('home');
    }
  }, [activeTab, isAdminUser]);

  // Load cloud-synced Saved Sparks when signed-in user has profile
  useEffect(() => {
    if (!firebaseUser || !profile) return;
    const unsub = onSnapshot(
      collection(db, 'users', firebaseUser.uid, 'sparksSaved'),
      (snap) => {
        setSavedSparksMap((prev) => {
          const merged = { ...prev };
          snap.forEach((docSnap) => {
            const data = docSnap.data() as SavedSparkState;
            merged[data.sparkId] = data;
          });
          try {
            localStorage.setItem('intech_saved_sparks', JSON.stringify(merged));
          } catch {
            // Ignore
          }
          return merged;
        });
      },
      (err) => {
        try {
          handleFirestoreError(err, OperationType.LIST, `users/${firebaseUser.uid}/sparksSaved`);
        } catch {
          // Non-fatal
        }
      }
    );
    return () => unsub();
  }, [firebaseUser, profile]);

  // Log authenticated student site visit for admin traffic analytics (exclude admin clicks)
  useEffect(() => {
    if (!firebaseUser) return;
    if (activeTab === 'admin') return;
    if ((firebaseUser.email || '').toLowerCase() === ADMIN_EMAIL.toLowerCase()) return;
    const visitId = `v_${Date.now()}_${firebaseUser.uid.slice(0, 6)}`;
    setDoc(doc(db, 'siteVisits', visitId), {
      visitId,
      uid: firebaseUser.uid,
      path: `/${activeTab}`,
      visitedAt: serverTimestamp(),
    }).catch(() => {
      // Non-fatal analytics write
    });
  }, [firebaseUser, activeTab]);

  // Persist local learning states
  useEffect(() => {
    try {
      localStorage.setItem('intech_plan_config', JSON.stringify(plan));
      localStorage.setItem('intech_learning_goals', learningGoals);
      localStorage.setItem('intech_completed_days', JSON.stringify(completedDayNumbers));
      localStorage.setItem('intech_current_streak', String(currentStreak));
      localStorage.setItem('intech_best_streak', String(bestStreak));
      localStorage.setItem('intech_total_xp', String(totalXp));
      localStorage.setItem(
        `intech_day_progress_${currentDayNumber}`,
        JSON.stringify(dayProgress)
      );
    } catch {
      // Ignore storage errors
    }
  }, [
    plan,
    learningGoals,
    completedDayNumbers,
    currentStreak,
    bestStreak,
    totalXp,
    currentDayNumber,
    dayProgress,
  ]);

  // Computed Modules for Today (shuffled preview before starting plan; deterministic locked schedule once started)
  const heroRecommendedModules = useMemo(() => {
    if (!plan.hasStartedPlan) {
      return getShuffledPreviewModules(plan.lessonsPerDay, plan.trackScope, previewSeed);
    }
    return getAssignedModulesForDay(plan, currentDayNumber);
  }, [plan, previewSeed, currentDayNumber]);

  const questAssignedModules = useMemo(
    () => getAssignedModulesForDay(plan, currentDayNumber),
    [plan, currentDayNumber]
  );

  const featuredSpark = sparks[0] ?? CURATED_SPARKS[0];

  const savedSparksList = useMemo(
    () => Object.values(savedSparksMap).filter((item) => item.saved),
    [savedSparksMap]
  );

  // Sync user profile + publicStreaks helper
  const syncUserCloudStats = useCallback(
    async (nextStats: {
      completedDayNumbers?: number[];
      currentStreak?: number;
      bestStreak?: number;
      totalModulesCompleted?: number;
      xp?: number;
      lessonsPerDay?: number;
      trackScope?: TrackScope;
      startModule?: number;
      planStartDate?: string;
      learningGoals?: string;
    }) => {
      if (!firebaseUser || !firebaseUser.emailVerified || !profile) return;
      const merged: UserProfile = {
        ...profile,
        ...nextStats,
      };
      setProfile(merged);

      try {
        const batch = writeBatch(db);
        batch.update(doc(db, 'users', firebaseUser.uid), {
          username: merged.username,
          displayName: merged.displayName,
          completedDayNumbers: merged.completedDayNumbers,
          currentStreak: merged.currentStreak,
          bestStreak: merged.bestStreak,
          totalModulesCompleted: merged.totalModulesCompleted,
          xp: merged.xp,
          lessonsPerDay: merged.lessonsPerDay,
          trackScope: merged.trackScope,
          startModule: merged.startModule,
          planStartDate: merged.planStartDate,
          learningGoals: merged.learningGoals,
          updatedAt: serverTimestamp(),
        });
        batch.set(doc(db, 'publicStreaks', firebaseUser.uid), {
          uid: firebaseUser.uid,
          username: merged.username,
          displayName: merged.displayName,
          currentStreak: merged.currentStreak,
          bestStreak: merged.bestStreak,
          totalModulesCompleted: merged.totalModulesCompleted,
          xp: merged.xp,
          trackScope: merged.trackScope,
          updatedAt: serverTimestamp(),
        });
        await batch.commit();
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, `users/${firebaseUser.uid}`);
      }
    },
    [firebaseUser, profile]
  );

  const handleUpdatePlan = (nextPlan: LearningPlanConfig) => {
    setPlan(nextPlan);
    void syncUserCloudStats({
      lessonsPerDay: nextPlan.lessonsPerDay,
      trackScope: nextPlan.trackScope,
      startModule: nextPlan.startModule,
      planStartDate: nextPlan.planStartDate,
    });
    if (firebaseUser && firebaseUser.emailVerified && !isAdminUser) {
      void syncStudentActivity(firebaseUser, profile, nextPlan.trackScope, {
        activeTrack: nextPlan.trackScope,
      });
    }
  };

  const handleUpdateGoals = (goals: string) => {
    setLearningGoals(goals);
    void syncUserCloudStats({ learningGoals: goals });
  };

  const handleAwardXp = useCallback(
    (amount: number) => {
      setTotalXp((prev) => {
        const nextXp = prev + amount;
        void syncUserCloudStats({ xp: nextXp });
        return nextXp;
      });
    },
    [syncUserCloudStats]
  );

  const handleToggleModuleIndex = async (idx: number) => {
    const exists = dayProgress.completedModuleIndices.includes(idx);
    const nextIndices = exists
      ? dayProgress.completedModuleIndices.filter((i) => i !== idx)
      : [...dayProgress.completedModuleIndices, idx];

    const targetCount = questAssignedModules.length || plan.lessonsPerDay;
    const isNowDayComplete = nextIndices.length >= targetCount;
    const nextDayProgress: UserDayProgress = {
      ...dayProgress,
      uid: firebaseUser?.uid ?? 'local',
      dayNumber: currentDayNumber,
      completedModuleIndices: nextIndices,
      targetLessonCount: targetCount,
      isDayCompleted: isNowDayComplete,
    };

    setDayProgress(nextDayProgress);

    const moduleXp = questAssignedModules[idx]?.xpReward ?? 120;
    const nextXp = Math.max(0, totalXp + (exists ? -moduleXp : moduleXp));
    setTotalXp(nextXp);

    if (!exists) {
      playTone('success', false);
    }

    let nextCompletedDays = completedDayNumbers;
    let nextStreak = currentStreak;
    let nextBest = bestStreak;

    if (isNowDayComplete && !completedDayNumbers.includes(currentDayNumber)) {
      nextCompletedDays = [...completedDayNumbers, currentDayNumber];
      nextStreak = currentStreak + 1;
      nextBest = Math.max(bestStreak, nextStreak);
      setCompletedDayNumbers(nextCompletedDays);
      setCurrentStreak(nextStreak);
      setBestStreak(nextBest);

      if (nextStreak === 7 || nextStreak === 30 || nextStreak === 100) {
        playTone('milestone', false);
        setMilestoneBannerDays(nextStreak);
      }
    }

    if (!plan.hasStartedPlan) {
      setPlan((prev) => ({ ...prev, hasStartedPlan: true }));
    }

    // Cloud Sync Day + Profile + Daily Roll
    if (firebaseUser && firebaseUser.emailVerified && profile) {
      try {
        const batch = writeBatch(db);
        batch.set(
          doc(db, 'users', firebaseUser.uid, 'days', String(currentDayNumber)),
          {
            uid: firebaseUser.uid,
            dayNumber: currentDayNumber,
            completedModuleIndices: nextIndices,
            targetLessonCount: targetCount,
            isDayCompleted: isNowDayComplete,
            briefingCompleted: nextDayProgress.briefingCompleted,
            updatedAt: serverTimestamp(),
          }
        );

        if (isNowDayComplete) {
          batch.set(
            doc(db, 'dailyRolls', String(currentDayNumber), 'completions', firebaseUser.uid),
            {
              uid: firebaseUser.uid,
              username: profile.username,
              dayNumber: currentDayNumber,
              trackScope: plan.trackScope,
              completedAt: serverTimestamp(),
            }
          );
        }
        await batch.commit();

        await syncUserCloudStats({
          completedDayNumbers: nextCompletedDays,
          currentStreak: nextStreak,
          bestStreak: nextBest,
          totalModulesCompleted:
            (profile.totalModulesCompleted || 0) + (exists ? -1 : 1),
          xp: nextXp,
        });
      } catch (err) {
        handleFirestoreError(
          err,
          OperationType.WRITE,
          `users/${firebaseUser.uid}/days/${currentDayNumber}`
        );
      }
    }
  };

  const handleCompleteBriefing = async () => {
    if (dayProgress.briefingCompleted) return;
    const nextProgress = { ...dayProgress, briefingCompleted: true };
    setDayProgress(nextProgress);
    const nextXp = totalXp + 25;
    setTotalXp(nextXp);
    playTone('success', false);

    if (firebaseUser && firebaseUser.emailVerified && profile) {
      try {
        await setDoc(
          doc(db, 'users', firebaseUser.uid, 'days', String(currentDayNumber)),
          {
            uid: firebaseUser.uid,
            dayNumber: currentDayNumber,
            completedModuleIndices: nextProgress.completedModuleIndices,
            targetLessonCount: questAssignedModules.length || plan.lessonsPerDay,
            isDayCompleted: nextProgress.isDayCompleted,
            briefingCompleted: true,
            updatedAt: serverTimestamp(),
          }
        );
        await syncUserCloudStats({ xp: nextXp });
      } catch (err) {
        handleFirestoreError(
          err,
          OperationType.WRITE,
          `users/${firebaseUser.uid}/days/${currentDayNumber}`
        );
      }
    }
  };

  // Spark Save / Like / Note Persistence (Local + Cloud)
  const persistSparkState = async (spark: DailySpark, patch: Partial<SavedSparkState>) => {
    const existing: SavedSparkState = savedSparksMap[spark.id] ?? {
      sparkId: spark.id,
      topic: spark.topic,
      tipText: spark.tipText,
      reference: spark.reference,
      commentary: spark.commentary,
      saved: false,
      liked: false,
      note: '',
    };
    const nextState: SavedSparkState = {
      ...existing,
      ...patch,
      updatedAt: new Date().toISOString(),
    };

    setSavedSparksMap((prev) => {
      const updated = { ...prev, [spark.id]: nextState };
      try {
        localStorage.setItem('intech_saved_sparks', JSON.stringify(updated));
      } catch {
        // Ignore
      }
      return updated;
    });

    if (firebaseUser && firebaseUser.emailVerified && profile) {
      try {
        await setDoc(
          doc(db, 'users', firebaseUser.uid, 'sparksSaved', spark.id),
          {
            uid: firebaseUser.uid,
            sparkId: spark.id,
            topic: spark.topic.slice(0, 60),
            tipText: spark.tipText.slice(0, 1000),
            reference: spark.reference.slice(0, 200),
            commentary: spark.commentary.slice(0, 1200),
            saved: nextState.saved,
            liked: nextState.liked,
            note: nextState.note.slice(0, 1500),
            updatedAt: serverTimestamp(),
          }
        );
      } catch (err) {
        handleFirestoreError(
          err,
          OperationType.WRITE,
          `users/${firebaseUser.uid}/sparksSaved/${spark.id}`
        );
      }
    }
  };

  const handleToggleSparkSave = (spark: DailySpark) => {
    const nextSaved = !savedSparksMap[spark.id]?.saved;
    if (nextSaved) playTone('click', false);
    void persistSparkState(spark, { saved: nextSaved });
  };

  const handleToggleSparkLike = (spark: DailySpark) => {
    const nextLiked = !savedSparksMap[spark.id]?.liked;
    if (nextLiked) playTone('click', false);
    void persistSparkState(spark, { liked: nextLiked });
  };

  const handleSaveSparkNote = (spark: DailySpark, note: string) => {
    void persistSparkState(spark, { note: note.trim().slice(0, 1500), saved: true });
  };

  const handleGenerateFreshSparks = async (topic: string) => {
    setIsGeneratingSparks(true);
    setSparkGenError('');
    try {
      const response = await fetch('/api/sparks/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic,
          count: 3,
          excludeSnippets: sparks.slice(0, 20).map((s) => s.tipText),
        }),
      });
      if (!response.ok) {
        const errBody = (await response.json().catch(() => ({}))) as { error?: string };
        setSparkGenError(errBody.error || 'Could not generate fresh Sparks right now.');
        return;
      }
      const data = (await response.json()) as { sparks?: DailySpark[] };
      if (data.sparks && data.sparks.length > 0) {
        setSparks((prev) => {
          const next = [...data.sparks!, ...prev];
          try {
            localStorage.setItem(
              'intech_generated_sparks',
              JSON.stringify(next.filter((s) => s.isAiGenerated).slice(0, 24))
            );
          } catch {
            // Ignore
          }
          return next;
        });
        playTone('success', false);
      }
    } catch {
      setSparkGenError('Network error while generating fresh Sparks.');
    } finally {
      setIsGeneratingSparks(false);
    }
  };

  const activeBriefing = useMemo(
    () => getDailyBriefingText(currentDayNumber, questAssignedModules),
    [currentDayNumber, questAssignedModules]
  );

  const liveActiveLearners = appConfig.activeLearnersBaseline + todayRollCount;

  const openModuleById = (mod: LessonModule) => {
    setActiveLessonModule(mod);
    if (firebaseUser && firebaseUser.emailVerified && !isAdminUser) {
      void syncStudentActivity(firebaseUser, profile, plan.trackScope, {
        currentCourseCode: mod.trackLabel,
        currentCourseTitle: 'Daily Learning Quest',
        currentModuleTitle: mod.title,
        enrolledCourseLabel: 'Daily Learning Quest',
      });
    }
  };

  const handleCourseStudyModuleChange = useCallback(
    (courseCode: string, courseTitle: string, moduleTitle: string) => {
      if (!firebaseUser || !firebaseUser.emailVerified || isAdminUser) return;
      void syncStudentActivity(firebaseUser, profile, plan.trackScope, {
        currentCourseCode: courseCode,
        currentCourseTitle: courseTitle,
        currentModuleTitle: moduleTitle,
        enrolledCourseLabel: `${courseCode}: ${courseTitle}`,
      });
    },
    [firebaseUser, isAdminUser, profile, plan.trackScope]
  );

  const handleCourseTestSubmitted = useCallback(
    (payload: RecordTestAttemptInput) => {
      if (!firebaseUser || !firebaseUser.emailVerified) return;
      void recordTestAttempt(firebaseUser, profile, plan.trackScope, payload);
    },
    [firebaseUser, profile, plan.trackScope]
  );

  const activeModuleCompleted = activeLessonModule
    ? questAssignedModules.findIndex((m) => m.id === activeLessonModule.id) >= 0 &&
      dayProgress.completedModuleIndices.includes(
        questAssignedModules.findIndex((m) => m.id === activeLessonModule.id)
      )
    : false;

  const handleToggleActiveModalModule = () => {
    if (!activeLessonModule) return;
    const idxInQuest = questAssignedModules.findIndex((m) => m.id === activeLessonModule.id);
    if (idxInQuest >= 0) {
      void handleToggleModuleIndex(idxInQuest);
    } else {
      handleAwardXp(activeLessonModule.xpReward);
      playTone('success', false);
    }
  };

  const navItems: Array<{ id: NavTab; label: string }> = [
    { id: 'home', label: 'Home' },
    { id: 'courses', label: 'Course 01' },
    { id: 'quest', label: "Today's Quest" },
    { id: 'plan', label: 'My Plan' },
    { id: 'arcade', label: 'Arcade' },
    { id: 'about', label: 'About' },
    ...(isAdminUser ? [{ id: 'admin' as NavTab, label: 'Admin' }] : []),
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-[#050807] dark:text-slate-100 pb-16 md:pb-0">
      {/* Top Announcement Strip (subtle, no pulsing dots or fake telemetry) */}
      {appConfig.announcement && (
        <div className="border-b border-slate-200 dark:border-emerald-950/60 bg-emerald-500/10 px-4 py-1.5 text-center text-xs text-emerald-900 dark:text-emerald-200">
          {appConfig.announcement}
        </div>
      )}

      {/* Top Navigation Bar (Strict 3-Zone Contract) */}
      <header className="sticky top-0 z-30 border-b border-slate-200 dark:border-slate-800/80 bg-white/90 dark:bg-[#050807]/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Crisp minimal brand mark + wordmark */}
          <button
            type="button"
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-lg"
          >
            <svg
              width="26"
              height="26"
              viewBox="0 0 28 28"
              fill="none"
              aria-hidden="true"
              className="shrink-0"
            >
              <rect
                x="2"
                y="2"
                width="24"
                height="24"
                rx="6"
                className="fill-emerald-500/15 stroke-emerald-500"
                strokeWidth="1.75"
              />
              <path
                d="M9 18.5V9.5M14 18.5V12.5M19 18.5V9.5L14 13.5"
                className="stroke-emerald-500"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="text-base md:text-lg font-bold font-display tracking-tight whitespace-nowrap shrink-0">
              Intech Digital Academy
            </span>
          </button>

          {/* Zone 2: Clean single-line text nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium"
          >
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
                    active
                      ? 'border-emerald-500 text-slate-900 dark:text-white font-semibold'
                      : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Utility triggers + Primary Profile/Quest Action */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setCmdKOpen(true)}
              aria-label="Open Search Command Palette"
              className="min-h-10 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0B110F] text-xs font-medium text-slate-600 dark:text-slate-300 hover:border-emerald-500/50 transition-colors flex items-center gap-2 whitespace-nowrap shrink-0"
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden lg:inline font-mono">Cmd+K</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setIsLockedSingleSpark(false);
                setFocusedSparkId(null);
                setSparkModalOpen(true);
              }}
              aria-label={`Saved Sparks (${savedSparksList.length})`}
              className="min-h-10 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0B110F] text-xs font-medium hover:border-emerald-500/50 transition-colors flex items-center gap-1.5 tabular-nums whitespace-nowrap shrink-0"
            >
              <Bookmark className="w-3.5 h-3.5 text-emerald-500" />
              <span>{savedSparksList.length}</span>
            </button>

            <button
              type="button"
              onClick={() => setDarkMode((d) => !d)}
              aria-label={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="min-h-10 min-w-10 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0B110F] flex items-center justify-center hover:border-emerald-500/50 transition-colors shrink-0"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => setAuthModalOpen(true)}
              className="min-h-10 px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-semibold text-xs hover:bg-emerald-400 transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <UserIcon className="w-3.5 h-3.5" />
              <span>{profile ? `@${profile.username}` : firebaseUser ? 'Profile' : 'Sign In'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Milestone Celebration Banner */}
      {milestoneBannerDays !== null && (
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 pt-4">
          <div className="rounded-2xl border border-emerald-500/50 bg-emerald-500/15 p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <Award className="w-6 h-6 text-emerald-500 shrink-0" />
              <div>
                <p className="text-sm font-bold font-display">
                  Milestone Unlocked: {milestoneBannerDays}-Day Streak Badge
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  Share your milestone with the Intech Digital Academy WhatsApp cohort!
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <a
                href={`https://wa.me/?text=${encodeURIComponent(
                  `Day ${milestoneBannerDays} done ✅ — just unlocked my ${milestoneBannerDays}-Day Badge on Intech Digital Academy!`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-9 px-3.5 py-1.5 rounded-lg bg-emerald-500 text-slate-950 text-xs font-semibold"
              >
                Share on WhatsApp
              </a>
              <button
                type="button"
                onClick={() => setMilestoneBannerDays(null)}
                className="min-h-9 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300"
              >
                Dismiss
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 md:py-10">
        {activeTab === 'home' && (
          <div className="space-y-12">
            {/* 1. Futuristic Hero Sanctuary Split */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#0B110F] p-6 md:p-10 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                      Daily Learning Sanctuary
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      {liveActiveLearners.toLocaleString()} active learners
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      {todayRollCount} completed Day {currentDayNumber} today
                    </span>
                  </div>

                  <h1 className="text-3xl md:text-5xl font-bold font-display tracking-tight text-slate-900 dark:text-slate-50 leading-[1.12]">
                    Master modern tech skills through one focused daily quest.
                  </h1>

                  <p className="text-sm md:text-base text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
                    Build durable fluency across Web Development, AI Engineering, UI/UX Design, and Cloud Systems. Pick 1 to 12 modules per day, listen with the Zipphora Voice Tutor, and test recall in the Tech Arcade.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      if (!plan.hasStartedPlan) {
                        handleUpdatePlan({ ...plan, hasStartedPlan: true });
                      }
                      setActiveTab('quest');
                    }}
                    className="min-h-11 px-6 py-3 rounded-xl bg-emerald-500 text-slate-950 font-semibold text-sm hover:bg-emerald-400 transition-colors flex items-center gap-2"
                  >
                    <span>
                      {plan.hasStartedPlan
                        ? `Continue Day ${currentDayNumber} Quest`
                        : 'Start My Learning Plan'}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setIsLockedSingleSpark(false);
                      setFocusedSparkId(null);
                      setSparkModalOpen(true);
                    }}
                    className="min-h-11 px-5 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] text-sm font-semibold hover:border-emerald-500/60 transition-colors flex items-center gap-2"
                  >
                    <Sparkles className="w-4 h-4 text-emerald-500" />
                    <span>Explore Daily Sparks</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800/90 overflow-hidden relative min-h-[280px] bg-slate-900">
                <img
                  src="/src/assets/images/hero_sanctuary_academy_1796045092101.jpg"
                  alt="Intech Digital Academy Obsidian Study Sanctuary"
                  referrerPolicy="no-referrer"
                  className="w-full h-full lg:h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 space-y-1 text-white">
                  <p className="text-xs font-semibold text-emerald-400">
                    Day {currentDayNumber} Snapshot
                  </p>
                  <p className="text-sm font-medium text-slate-100">
                    {plan.hasStartedPlan
                      ? `Locked to ${TRACK_OPTIONS.find((t) => t.id === plan.trackScope)?.label} · ${plan.lessonsPerDay}/day`
                      : 'Previewing randomized daily modules — customize your track below.'}
                  </p>
                </div>
              </div>
            </section>

            {/* 2. Live Recommended Lessons Preview + Plan Customizer */}
            <section className="rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#0B110F] p-6 md:p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold font-display">
                    {plan.hasStartedPlan
                      ? `Today's Assigned Quest (Day ${currentDayNumber})`
                      : "Today's Recommended Lesson Preview"}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {plan.hasStartedPlan
                      ? 'Your daily modules are locked to your active track. Switch plans anytime.'
                      : 'Randomized preview until you lock your plan — shuffle or adjust pace below.'}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {!plan.hasStartedPlan && (
                    <button
                      type="button"
                      onClick={() => setPreviewSeed((s) => s + 1)}
                      className="min-h-10 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] text-xs font-semibold hover:border-emerald-500/60 transition-colors flex items-center gap-1.5"
                    >
                      <RefreshCw className="w-3.5 h-3.5 text-emerald-500" />
                      <span>Shuffle Preview</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setActiveTab('plan')}
                    className="min-h-10 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors"
                  >
                    Full Plan Customizer
                  </button>
                </div>
              </div>

              {/* Inline Plan Controls (1-12 Pace & Track Switcher) */}
              <div className="rounded-xl border border-slate-200 dark:border-slate-800/80 bg-slate-50 dark:bg-[#080D0B] p-4 grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                <div className="space-y-1">
                  <label
                    htmlFor="home-track-select"
                    className="block text-xs font-semibold text-slate-500 dark:text-slate-400"
                  >
                    Active Track
                  </label>
                  <select
                    id="home-track-select"
                    value={plan.trackScope}
                    onChange={(e) =>
                      handleUpdatePlan({
                        ...plan,
                        trackScope: e.target.value as TrackScope,
                        startModule: 1,
                      })
                    }
                    className="w-full min-h-10 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] px-3 text-xs font-medium"
                  >
                    {TRACK_OPTIONS.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-slate-500 dark:text-slate-400">Daily Pace (1–12)</span>
                    <span className="text-emerald-600 dark:text-emerald-400 tabular-nums">
                      {plan.lessonsPerDay} modules/day
                    </span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={12}
                    value={plan.lessonsPerDay}
                    onChange={(e) =>
                      handleUpdatePlan({
                        ...plan,
                        lessonsPerDay: Number(e.target.value),
                      })
                    }
                    aria-label="Daily modules pace"
                    className="w-full accent-emerald-500"
                  />
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      handleUpdatePlan({ ...plan, hasStartedPlan: !plan.hasStartedPlan });
                    }}
                    className="w-full md:w-auto min-h-10 px-4 py-2 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-700 dark:text-emerald-300 text-xs font-semibold hover:bg-emerald-500/25 transition-colors"
                  >
                    {plan.hasStartedPlan ? 'Unlock & Switch Plan' : 'Lock This Plan'}
                  </button>
                </div>
              </div>

              {/* Preview Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {heroRecommendedModules.map((mod) => (
                  <article
                    key={mod.id}
                    className="rounded-xl border border-slate-200 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#080D0B] p-5 flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                          Module {mod.moduleNumber}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{mod.trackLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{mod.durationMinutes} min</span>
                      </div>
                      <h3 className="text-base font-bold font-display">{mod.title}</h3>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        {mod.summary}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => openModuleById(mod)}
                      className="min-h-10 px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] text-xs font-semibold hover:border-emerald-500/60 transition-colors flex items-center justify-center gap-2"
                    >
                      <BookOpen className="w-3.5 h-3.5 text-emerald-500" />
                      <span>Read &amp; Listen</span>
                    </button>
                  </article>
                ))}
              </div>
            </section>

            {/* 2b. Course 01: Introduction to Computer, Windows OS & MS-Office Software */}
            <section className="rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#0B110F] p-6 md:p-8 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                    {COURSE_01_INFO.code} · 5 Modules · 500 Test Questions (Set A &amp; B)
                  </p>
                  <h2 className="text-xl font-bold font-display">{COURSE_01_INFO.title}</h2>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setCourseInitialModuleId(null);
                    setCourseInitialSetId(null);
                    setActiveTab('courses');
                  }}
                  className="min-h-10 px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 text-xs font-semibold hover:bg-emerald-400 transition-colors flex items-center gap-1.5"
                >
                  <GraduationCap className="w-4 h-4" />
                  <span>Open Course 01</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                {COURSE_01_MODULES.map((cm) => (
                  <button
                    key={cm.id}
                    type="button"
                    onClick={() => {
                      setCourseInitialModuleId(cm.id);
                      setCourseInitialSetId(null);
                      setActiveTab('courses');
                    }}
                    className="text-left rounded-xl border border-slate-200 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#080D0B] p-4 hover:border-emerald-500/60 transition-colors flex flex-col justify-between gap-2 min-h-11"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                        <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                          Module {cm.romanNumeral}
                        </span>
                        <span className="tabular-nums font-mono">p. {cm.pageRef}</span>
                      </div>
                      <p className="text-sm font-bold font-display leading-snug">{cm.title}</p>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                      Set A (50 Qs) · Set B (50 Qs)
                    </p>
                  </button>
                ))}
              </div>
            </section>

            {/* 3. Featured Daily Spark Preview Card (with Floating Quick-Save Button in Header) + Games Spotlight */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Featured Micro-Lesson Daily Spark Card */}
              <article className="lg:col-span-6 rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#0B110F] overflow-hidden flex flex-col justify-between">
                <div className="relative h-44 bg-slate-900">
                  <img
                    src="/src/assets/images/spark_sanctuary_backdrop_1796045093921.jpg"
                    alt="Daily Spark Obsidian Sanctuary Backdrop"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/30" />

                  {/* Floating Quick-Save Button in Card Header */}
                  <div className="absolute top-4 left-5 right-5 flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-emerald-300">
                      Featured Daily Spark · {featuredSpark.topic}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleToggleSparkSave(featuredSpark)}
                      aria-pressed={Boolean(savedSparksMap[featuredSpark.id]?.saved)}
                      className={`min-h-10 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors flex items-center gap-1.5 shadow-lg ${
                        savedSparksMap[featuredSpark.id]?.saved
                          ? 'bg-emerald-500 text-slate-950'
                          : 'bg-black/75 text-white border border-white/20 hover:border-emerald-400'
                      }`}
                    >
                      <Bookmark
                        className={`w-3.5 h-3.5 ${
                          savedSparksMap[featuredSpark.id]?.saved ? 'fill-current' : ''
                        }`}
                      />
                      <span>
                        {savedSparksMap[featuredSpark.id]?.saved ? 'Saved' : 'Quick-Save'}
                      </span>
                    </button>
                  </div>

                  <div className="absolute bottom-4 left-5 right-5">
                    <p className="text-xs text-slate-300">{featuredSpark.reference}</p>
                  </div>
                </div>

                <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <h2 className="text-lg md:text-xl font-bold font-display leading-snug">
                      {featuredSpark.tipText}
                    </h2>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {featuredSpark.commentary}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setIsLockedSingleSpark(false);
                        setFocusedSparkId(null);
                        setSparkModalOpen(true);
                      }}
                      className="min-h-10 px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 text-xs font-semibold hover:bg-emerald-400 transition-colors"
                    >
                      Open Sparks Feed
                    </button>
                    <button
                      type="button"
                      onClick={() => setShareStudioSpark(featuredSpark)}
                      className="min-h-10 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-semibold hover:border-emerald-500/60 transition-colors flex items-center gap-1.5"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                      <span>Share Card</span>
                    </button>
                  </div>
                </div>
              </article>

              {/* Games Spotlight Banner */}
              <article className="lg:col-span-6 rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#0B110F] overflow-hidden flex flex-col justify-between">
                <div className="relative h-44 bg-slate-900">
                  <img
                    src="/src/assets/images/game_banner_code_completion_1796045092722.jpg"
                    alt="Tech Arcade Spotlight Banner"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                  <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs text-slate-200">
                    <span className="font-semibold text-emerald-400">
                      Gamified Tech Arcade
                    </span>
                    <span>3 Playable Skill Modes</span>
                  </div>
                </div>

                <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <h2 className="text-lg md:text-xl font-bold font-display">
                      Turn syntax &amp; architecture recall into high-momentum play.
                    </h2>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      Challenge yourself in Fill the Stack (Beginner to Architect), 60-Second Tech Blitz, and the 3-lane Skill Surf quiz runner.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setArcadeInitialGame(null);
                        setActiveTab('arcade');
                      }}
                      className="min-h-10 px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 text-xs font-semibold hover:bg-emerald-400 transition-colors flex items-center gap-1.5"
                    >
                      <Gamepad2 className="w-4 h-4" />
                      <span>Enter Tech Arcade</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setArcadeInitialGame('skill-surf');
                        setActiveTab('arcade');
                      }}
                      className="min-h-10 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-semibold hover:border-emerald-500/60 transition-colors"
                    >
                      Play Skill Surf
                    </button>
                  </div>
                </div>
              </article>
            </section>

            {/* 4. Dedicated Official WhatsApp Community Section */}
            <section className="rounded-2xl border border-emerald-500/35 bg-emerald-500/10 p-6 md:p-8 flex flex-wrap items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                  Daily Accountability Cohort
                </p>
                <h2 className="text-xl md:text-2xl font-bold font-display text-slate-900 dark:text-slate-50">
                  {appConfig.cohortBannerTitle}
                </h2>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {appConfig.cohortBannerSubtitle}
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={appConfig.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-11 px-5 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-semibold text-sm hover:bg-emerald-400 transition-colors flex items-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Join Our WhatsApp Community</span>
                </a>
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(
                    `Day ${currentDayNumber} check-in ✅ — building my daily tech skills at Intech Digital Academy!`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-11 px-4 py-2.5 rounded-xl border border-emerald-500/40 bg-white/70 dark:bg-[#0B110F] text-sm font-semibold hover:border-emerald-500 transition-colors flex items-center gap-2"
                >
                  <span>Share Check-In</span>
                </a>
              </div>
            </section>
          </div>
        )}

        {activeTab === 'courses' && (
          <Course01View
            onAwardXp={(xp) => handleAwardXp(xp)}
            totalXp={totalXp}
            isSignedIn={Boolean(firebaseUser)}
            onOpenAuth={() => setAuthModalOpen(true)}
            initialModuleId={courseInitialModuleId}
            initialSetId={courseInitialSetId}
            onStudyModuleChange={handleCourseStudyModuleChange}
            onTestSubmitted={handleCourseTestSubmitted}
          />
        )}

        {activeTab === 'quest' && (
          <DailyQuestView
            dayNumber={currentDayNumber}
            assignedModules={questAssignedModules}
            completedModuleIndices={dayProgress.completedModuleIndices}
            briefingCompleted={dayProgress.briefingCompleted}
            currentStreak={currentStreak}
            bestStreak={bestStreak}
            totalXp={totalXp}
            isSignedIn={Boolean(firebaseUser)}
            emailVerified={Boolean(firebaseUser?.emailVerified)}
            userId={firebaseUser?.uid ?? null}
            username={profile?.username ?? null}
            onOpenModule={openModuleById}
            onToggleModuleIndex={(idx) => void handleToggleModuleIndex(idx)}
            onOpenBriefing={() => setBriefingModalOpen(true)}
            onOpenAuth={() => setAuthModalOpen(true)}
          />
        )}

        {activeTab === 'plan' && (
          <LearningPlanView
            plan={plan}
            learningGoals={learningGoals}
            onUpdatePlan={handleUpdatePlan}
            onUpdateGoals={handleUpdateGoals}
            onOpenModule={openModuleById}
            onGoToQuest={() => setActiveTab('quest')}
          />
        )}

        {activeTab === 'arcade' && (
          <TechArcadeView
            initialGame={arcadeInitialGame}
            onAwardXp={(xp) => handleAwardXp(xp)}
            totalXp={totalXp}
          />
        )}

        {activeTab === 'about' && (
          <AboutView whatsappUrl={appConfig.whatsappUrl} onNavigate={setActiveTab} />
        )}

        {activeTab === 'admin' && isAdminUser && (
          <AdminPortalView
            config={appConfig}
            isAdmin={isAdminUser}
            adminEmail={firebaseUser?.email ?? null}
            adminUid={firebaseUser?.uid ?? null}
            onConfigSaved={setAppConfig}
          />
        )}
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800/80 py-6 px-4 sm:px-6 text-xs text-slate-500 dark:text-slate-400">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <span>Intech Digital Academy · Daily Tech Learning Sanctuary</span>
          <div className="flex items-center gap-4">
            <button type="button" onClick={() => setActiveTab('about')} className="hover:text-emerald-500">
              About
            </button>
            <a
              href={appConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-emerald-500"
            >
              WhatsApp Community
            </a>
            {isAdminUser && (
              <button type="button" onClick={() => setActiveTab('admin')} className="hover:text-emerald-500 inline-flex items-center gap-1">
                <Shield className="w-3 h-3" />
                Admin
              </button>
            )}
          </div>
        </div>
      </footer>

      {/* Thumb-Friendly Mobile Bottom Navigation Bar (< 15% mobile height) */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-30 h-14 border-t border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#050807]/95 backdrop-blur-md grid grid-cols-5"
      >
        {[
          { id: 'home', label: 'Home', icon: Home },
          { id: 'courses', label: 'Course 01', icon: GraduationCap },
          { id: 'quest', label: 'Quest', icon: Flame },
          { id: 'arcade', label: 'Arcade', icon: Gamepad2 },
        ].map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id as NavTab)}
              className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium ${
                active ? 'text-emerald-500 font-semibold' : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{item.label}</span>
            </button>
          );
        })}
        <button
          type="button"
          onClick={() => {
            setIsLockedSingleSpark(false);
            setFocusedSparkId(null);
            setSparkModalOpen(true);
          }}
          className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-slate-500 dark:text-slate-400"
        >
          <Sparkles className="w-4 h-4 text-emerald-500" />
          <span>Sparks</span>
        </button>
      </nav>

      {/* Modals */}
      {activeLessonModule && (
        <LessonReaderModal
          module={activeLessonModule}
          isCompleted={activeModuleCompleted}
          onToggleComplete={handleToggleActiveModalModule}
          userId={firebaseUser?.uid ?? null}
          username={profile?.username ?? null}
          emailVerified={Boolean(firebaseUser?.emailVerified)}
          onClose={() => setActiveLessonModule(null)}
        />
      )}

      {briefingModalOpen && (
        <DailyBriefingModal
          dayNumber={currentDayNumber}
          title={activeBriefing.title}
          body={activeBriefing.body}
          isCompleted={dayProgress.briefingCompleted}
          onMarkComplete={() => void handleCompleteBriefing()}
          onClose={() => setBriefingModalOpen(false)}
        />
      )}

      {sparkModalOpen && (
        <DailySparkModal
          sparks={sparks}
          savedMap={savedSparksMap}
          focusedSparkId={focusedSparkId}
          isLockedSingleSpark={isLockedSingleSpark}
          onUnlockFeed={() => setIsLockedSingleSpark(false)}
          onToggleSave={handleToggleSparkSave}
          onToggleLike={handleToggleSparkLike}
          onSaveNote={handleSaveSparkNote}
          onOpenShareStudio={(s) => setShareStudioSpark(s)}
          onGenerateFreshSparks={handleGenerateFreshSparks}
          isGenerating={isGeneratingSparks}
          generationError={sparkGenError}
          currentDayNumber={currentDayNumber}
          isSignedIn={Boolean(firebaseUser)}
          whatsappUrl={appConfig.whatsappUrl}
          onActionChallenge={() => {
            setSparkModalOpen(false);
            if (!plan.hasStartedPlan) {
              handleUpdatePlan({ ...plan, hasStartedPlan: true });
            }
            setActiveTab('quest');
          }}
          onActionOpenLesson={() => {
            setSparkModalOpen(false);
            const firstMod = questAssignedModules[0] ?? CURRICULUM_MODULES[0];
            if (firstMod) setActiveLessonModule(firstMod);
          }}
          onActionPlayArcade={() => {
            setSparkModalOpen(false);
            setActiveTab('arcade');
          }}
          onClose={() => setSparkModalOpen(false)}
        />
      )}

      {shareStudioSpark && (
        <ShareStudioModal
          spark={shareStudioSpark}
          onClose={() => setShareStudioSpark(null)}
        />
      )}

      {cmdKOpen && (
        <CommandPaletteModal
          modules={CURRICULUM_MODULES}
          sparks={sparks}
          onNavigate={(tab) => setActiveTab(tab)}
          onSelectModule={(mod) => setActiveLessonModule(mod)}
          onSelectCourseModule={(moduleId, setId) => {
            setCourseInitialModuleId(moduleId);
            setCourseInitialSetId(setId ?? null);
            setActiveTab('courses');
          }}
          onSelectSpark={(s) => {
            setFocusedSparkId(s.id);
            setIsLockedSingleSpark(true);
            setSparkModalOpen(true);
          }}
          onSelectGame={(gameId) => {
            setArcadeInitialGame(gameId);
            setActiveTab('arcade');
          }}
          onClose={() => setCmdKOpen(false)}
        />
      )}

      {authModalOpen && (
        <AuthProfileModal
          firebaseUser={firebaseUser}
          profile={profile}
          isAdmin={isAdminUser}
          onOpenAdmin={() => {
            setAuthModalOpen(false);
            setActiveTab('admin');
          }}
          savedSparks={savedSparksList}
          localStreak={currentStreak}
          localBestStreak={bestStreak}
          localCompletedDays={completedDayNumbers}
          localXp={totalXp}
          onProfileUpdated={(nextProfile) => {
            setProfile(nextProfile);
            if (firebaseUser && firebaseUser.emailVerified && !isAdminUser) {
              void syncStudentActivity(firebaseUser, nextProfile, nextProfile.trackScope);
            }
          }}
          onClose={() => setAuthModalOpen(false)}
        />
      )}
    </div>
  );
}
