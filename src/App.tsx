import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  GraduationCap,
  Home,
  Info,
  MessageCircle,
  Moon,
  Search,
  Share2,
  Shield,
  Sparkles,
  Sun,
  ThumbsUp,
  User as UserIcon,
} from 'lucide-react';
import { onAuthStateChanged, signOut, type User } from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  onSnapshot,
  serverTimestamp,
  setDoc,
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
  COURSES_CATALOG,
  getCourseById,
  TOTAL_ACADEMY_QUESTIONS,
} from './data/coursesCatalog';
import { CURATED_SPARKS } from './data/sparks';
import { playTone } from './lib/soundFx';
import type {
  AppConfig,
  CourseCatalogItem,
  CourseTestSetId,
  DailySpark,
  NavTab,
  SavedSparkState,
  UserProfile,
} from './types/academy';
import { CourseWorkspaceView } from './components/CourseWorkspaceView';
import { AboutView } from './components/AboutView';
import { AdminPortalView } from './components/AdminPortalView';
import { DailySparkModal } from './components/DailySparkModal';
import { ShareStudioModal } from './components/ShareStudioModal';
import { CommandPaletteModal } from './components/CommandPaletteModal';
import { AuthProfileModal } from './components/AuthProfileModal';

const DEFAULT_CONFIG: AppConfig = {
  announcement:
    'Start with Course 01 (Recommended Starter & Skill Refresher) or explore Web Dev (02–03) & AI Studio, Websites & Video (04).',
  whatsappUrl: 'https://chat.whatsapp.com/',
  cohortBannerTitle: 'Join Our Peer Study & Career Community',
  cohortBannerSubtitle:
    'Connect with learners across Lagos, Abuja, and remote teams worldwide—ask technical questions, share websites and videos, and stay consistent.',
  activeLearnersBaseline: 428,
};

export default function App() {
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

  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [homeSelectedCourseId, setHomeSelectedCourseId] =
    useState<CourseCatalogItem['id']>('course01');
  const [courseInitialCourseId, setCourseInitialCourseId] =
    useState<CourseCatalogItem['id'] | null>(null);
  const [courseInitialModuleId, setCourseInitialModuleId] = useState<string | null>(null);
  const [courseInitialSetId, setCourseInitialSetId] = useState<CourseTestSetId | null>(null);
  const [courseInitialQuizMode, setCourseInitialQuizMode] = useState<'practice' | 'exam' | null>(
    null
  );

  const [sparkModalOpen, setSparkModalOpen] = useState(false);
  const [focusedSparkId, setFocusedSparkId] = useState<string | null>(null);
  const [isLockedSingleSpark, setIsLockedSingleSpark] = useState(false);

  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isAdminUser, setIsAdminUser] = useState(false);
  const [pendingAdminDeepLink, setPendingAdminDeepLink] = useState(false);

  const [appConfig, setAppConfig] = useState<AppConfig>(DEFAULT_CONFIG);

  const [totalXp, setTotalXp] = useState<number>(() => {
    try {
      return Number(localStorage.getItem('intech_total_xp')) || 0;
    } catch {
      return 0;
    }
  });

  const [sparks, setSparks] = useState<DailySpark[]>(() => {
    try {
      const raw = localStorage.getItem('intech_generated_sparks');
      const extra = raw ? (JSON.parse(raw) as DailySpark[]) : [];
      const validExtra = extra.filter((s) =>
        [
          'Computer Basics',
          'Windows OS',
          'MS Word',
          'MS Excel',
          'PowerPoint',
          'HTML & CSS',
          'JavaScript & React',
          'AI & Video',
          'Digital Career',
        ].includes(s.topic)
      );
      return [...validExtra, ...CURATED_SPARKS];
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

  const [shareStudioSpark, setShareStudioSpark] = useState<DailySpark | null>(null);
  const [cmdKOpen, setCmdKOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authInitialMode, setAuthInitialMode] = useState<'signin' | 'signup'>('signin');

  const openAuthModal = useCallback((mode: 'signin' | 'signup' = 'signin') => {
    setAuthInitialMode(mode);
    setAuthModalOpen(true);
  }, []);

  // URL Deep Linking (?view=courses&course=course02 | ?view=spark&spark=<id> | ?view=about | ?view=admin)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const viewParam = params.get('view');
    const sparkParam = params.get('spark');
    const courseParam = params.get('course');
    if (viewParam === 'spark' && sparkParam) {
      setFocusedSparkId(sparkParam);
      setIsLockedSingleSpark(true);
      setSparkModalOpen(true);
    } else if (viewParam === 'courses') {
      if (courseParam && COURSES_CATALOG.some((c) => c.id === courseParam)) {
        setCourseInitialCourseId(courseParam as CourseCatalogItem['id']);
      }
      setActiveTab('courses');
    } else if (viewParam === 'about') {
      setActiveTab('about');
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
        // Default config fallback
      }
    );
    return () => unsub();
  }, []);

  // Firebase Auth listener + 90-day session window + strict admin check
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

      const adminFlag = Boolean(
        user.emailVerified &&
          (user.email || '').toLowerCase() === ADMIN_EMAIL.toLowerCase()
      );
      setIsAdminUser(adminFlag);

      let loadedProfile: UserProfile | null = null;
      try {
        const userSnap = await getDoc(doc(db, 'users', user.uid));
        if (userSnap.exists()) {
          const p = userSnap.data() as UserProfile;
          loadedProfile = p;
          setProfile(p);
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

  // Log authenticated student visits for admin traffic analytics (exclude admin clicks)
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

  useEffect(() => {
    try {
      localStorage.setItem('intech_total_xp', String(totalXp));
    } catch {
      // Ignore storage error
    }
  }, [totalXp]);

  const featuredSpark = sparks[0] ?? CURATED_SPARKS[0];

  const savedSparksList = useMemo(
    () => Object.values(savedSparksMap).filter((item) => item.saved),
    [savedSparksMap]
  );

  const syncUserXp = useCallback(
    async (nextXp: number) => {
      if (!firebaseUser || !firebaseUser.emailVerified || !profile) return;
      const merged: UserProfile = {
        ...profile,
        xp: nextXp,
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
          xp: nextXp,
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
          xp: nextXp,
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

  const handleAwardXp = useCallback(
    (amount: number) => {
      setTotalXp((prev) => {
        const nextXp = prev + amount;
        void syncUserXp(nextXp);
        return nextXp;
      });
    },
    [syncUserXp]
  );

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
        setSparkGenError(errBody.error || 'Could not generate fresh tips right now.');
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
      setSparkGenError('Network error while generating fresh tips.');
    } finally {
      setIsGeneratingSparks(false);
    }
  };

  const handleCourseStudyModuleChange = useCallback(
    (courseCode: string, courseTitle: string, moduleTitle: string) => {
      if (!firebaseUser || !firebaseUser.emailVerified || isAdminUser) return;
      void syncStudentActivity(firebaseUser, profile, 'all', {
        currentCourseCode: courseCode,
        currentCourseTitle: courseTitle,
        currentModuleTitle: moduleTitle,
        enrolledCourseLabel: `${courseCode}: ${courseTitle}`,
      });
    },
    [firebaseUser, isAdminUser, profile]
  );

  const handleCourseTestSubmitted = useCallback(
    (payload: RecordTestAttemptInput) => {
      if (!firebaseUser || !firebaseUser.emailVerified) return;
      void recordTestAttempt(firebaseUser, profile, 'all', payload);
    },
    [firebaseUser, profile]
  );

  const openCourseAt = (
    courseId: CourseCatalogItem['id'] = 'course01',
    moduleId: string | null = null,
    setId: CourseTestSetId | null = null,
    quizMode: 'practice' | 'exam' | null = null
  ) => {
    const targetCourse = getCourseById(courseId);
    setCourseInitialCourseId(targetCourse.id);
    setCourseInitialModuleId(moduleId ?? targetCourse.modules[0].id);
    setCourseInitialSetId(setId);
    setCourseInitialQuizMode(quizMode);
    setActiveTab('courses');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks: Array<{ id: NavTab; label: string }> = [
    { id: 'home', label: 'Home' },
    { id: 'courses', label: 'Courses' },
    { id: 'about', label: 'About' },
    ...(isAdminUser ? [{ id: 'admin' as NavTab, label: 'Admin' }] : []),
  ];

  const featuredLiked = Boolean(savedSparksMap[featuredSpark.id]?.liked);
  const starterCourse = COURSES_CATALOG[0];
  const activeHomeCourse = getCourseById(homeSelectedCourseId);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-[#050807] dark:text-slate-100 pb-20 md:pb-0">
      {/* Subtle Top Announcement Strip */}
      {appConfig.announcement && (
        <div className="border-b border-slate-200 dark:border-emerald-950/60 bg-emerald-500/10 px-4 py-2 text-center text-xs font-medium text-emerald-900 dark:text-emerald-200">
          {appConfig.announcement}
        </div>
      )}

      {/* Clean 3-Zone Top Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 dark:border-slate-800/80 bg-white/95 dark:bg-[#050807]/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 md:h-16 flex items-center justify-between gap-4 md:gap-8">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-lg"
          >
            <svg
              width="28"
              height="28"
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
                className="fill-emerald-500/20 stroke-emerald-500"
                strokeWidth="2"
              />
              <path
                d="M9 18.5V9.5M14 18.5V12.5M19 18.5V9.5L14 13.5"
                className="stroke-emerald-500"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="text-base sm:text-lg font-extrabold font-display tracking-tight whitespace-nowrap shrink-0">
              Intech Digital Academy
            </span>
          </button>

          {/* Zone 2: Clean Single-Line Nav Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-semibold"
          >
            {navLinks.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
                    active
                      ? 'border-emerald-500 text-slate-900 dark:text-white'
                      : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                  }`}
                >
                  {item.label}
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
              className="py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
            >
              Daily Sparks
            </button>
          </nav>

          {/* Zone 3: Compact Utility + Primary Sign-In Action */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setCmdKOpen(true)}
              aria-label="Search modules and tips"
              className="min-h-10 min-w-10 px-2.5 sm:px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0B110F] text-xs font-semibold text-slate-600 dark:text-slate-300 hover:border-emerald-500/60 transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <Search className="w-4 h-4" />
              <span className="hidden lg:inline font-mono">Search</span>
            </button>

            <button
              type="button"
              onClick={() => setDarkMode((d) => !d)}
              aria-label={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="min-h-10 min-w-10 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0B110F] flex items-center justify-center hover:border-emerald-500/60 transition-colors shrink-0"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => openAuthModal('signin')}
              className="min-h-10 px-3.5 sm:px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs sm:text-sm hover:bg-emerald-400 transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <UserIcon className="w-4 h-4" />
              <span>{profile ? `@${profile.username}` : firebaseUser ? 'Account' : 'Sign In'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 md:py-10">
        {activeTab === 'home' && (
          <div className="space-y-12 sm:space-y-14">
            {/* 1. Career-Focused Hero */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#0B110F] p-6 sm:p-8 md:p-10 flex flex-col justify-between gap-7">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                      Career Tech &amp; AI Training
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums font-medium">
                      {COURSES_CATALOG.length} Courses · {TOTAL_ACADEMY_QUESTIONS.toLocaleString()} Practice Qs
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums font-medium">
                      {appConfig.activeLearnersBaseline.toLocaleString()}+ Learners
                    </span>
                  </div>

                  <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold font-display tracking-tight text-slate-900 dark:text-white leading-[1.08]">
                    Build practical computer, web, and AI skills that get you hired.
                  </h1>

                  <p className="text-sm sm:text-base md:text-lg text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
                    Employers and clients hire people who deliver real output—clean spreadsheets, responsive websites, and practical AI workflows. New to tech or refreshing your skills? Start with recommended{' '}
                    <strong className="text-slate-900 dark:text-white">Course 01</strong> (Computer &amp; MS-Office), advance through{' '}
                    <strong className="text-slate-900 dark:text-white">Web Dev (02–03)</strong>, and build smart tools, sites &amp; videos in{' '}
                    <strong className="text-slate-900 dark:text-white">Course 04</strong>.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
                  {firebaseUser ? (
                    <button
                      type="button"
                      onClick={() => openCourseAt('course01', starterCourse.modules[0].id, null, null)}
                      className="w-full sm:w-auto min-h-12 px-6 py-3.5 rounded-xl bg-emerald-500 text-slate-950 font-extrabold text-sm sm:text-base hover:bg-emerald-400 transition-colors flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
                    >
                      <span>Continue Course 01</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => openAuthModal('signup')}
                      className="w-full sm:w-auto min-h-12 px-6 py-3.5 rounded-xl bg-emerald-500 text-slate-950 font-extrabold text-sm sm:text-base hover:bg-emerald-400 transition-colors flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
                    >
                      <span>Sign Up to Start Learning</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => openCourseAt('course01', starterCourse.modules[0].id, null, null)}
                    className="w-full sm:w-auto min-h-12 px-5 py-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#080D0B] text-sm sm:text-base font-bold hover:border-emerald-500 transition-colors flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
                  >
                    <BookOpen className="w-4 h-4 text-emerald-500" />
                    <span>{firebaseUser ? 'Browse Courses' : 'Preview Course 01'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      openCourseAt('course01', starterCourse.modules[0].id, 'setA', 'practice')
                    }
                    className="min-h-11 px-2 py-2 text-xs sm:text-sm font-semibold text-emerald-600 dark:text-emerald-400 hover:underline underline-offset-4 inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0"
                  >
                    <ClipboardCheck className="w-4 h-4" />
                    <span>Try Free Practice Qs</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800/90 overflow-hidden relative min-h-[260px] sm:min-h-[300px] bg-gradient-to-br from-emerald-950 via-slate-900 to-slate-950">
                <img
                  src="/src/assets/images/hero_sanctuary_academy_1796045092101.jpg"
                  alt="Focused digital skills workstation at Intech Digital Academy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full lg:h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 space-y-1.5 text-white">
                  <p className="text-xs font-semibold text-emerald-400">
                    Recommended Starting Track · Course 01
                  </p>
                  <p className="text-base sm:text-lg font-extrabold font-display leading-snug">
                    {starterCourse.title}
                  </p>
                  <p className="text-xs text-slate-300">
                    Best starting point &amp; workplace refresher before Web Dev &amp; AI Studio
                  </p>
                </div>
              </div>
            </section>

            {/* 2. Career Outcomes Editorial Strip (No Card Clones) */}
            <section className="border-y border-slate-200 dark:border-slate-800/80 py-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-0 md:divide-x divide-slate-200 dark:divide-slate-800/80">
                <div className="md:pr-8 space-y-2">
                  <p className="text-xs font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                    01 · WORKPLACE READINESS
                  </p>
                  <h2 className="text-base sm:text-lg font-bold font-display">
                    Pass office &amp; analyst screenings
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    Clean Excel formulas, formatted Word proposals, and crisp PowerPoint decks give you confidence on day-one assignments and corporate tests.
                  </p>
                </div>

                <div className="md:px-8 space-y-2">
                  <p className="text-xs font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                    02 · WEB DEVELOPMENT
                  </p>
                  <h2 className="text-base sm:text-lg font-bold font-display">
                    Ship responsive websites &amp; React apps
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    Move from static mockups to live interfaces built with semantic HTML5, CSS3 Grid, JavaScript, REST APIs, and React.
                  </p>
                </div>

                <div className="md:pl-8 space-y-2">
                  <p className="text-xs font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                    03 · AI STUDIO &amp; VIDEO
                  </p>
                  <h2 className="text-base sm:text-lg font-bold font-display">
                    Multiply output with AI &amp; video
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    Prototype workflows in Google AI Studio, launch polished websites faster, and create sharp product &amp; explainer videos that win clients.
                  </p>
                </div>
              </div>
            </section>

            {/* 3. Course 04 Spotlight: Google AI Studio, Websites & Video Creation */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-6 rounded-2xl border border-slate-200 dark:border-slate-800/90 overflow-hidden relative min-h-[260px] bg-gradient-to-br from-slate-900 via-emerald-950/60 to-slate-950">
                <img
                  src="/src/assets/images/ai_creator_workspace_1796219104625.jpg"
                  alt="AI Studio, website layout builder, and video editing workspace"
                  referrerPolicy="no-referrer"
                  className="w-full h-full lg:h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-white space-y-1">
                  <p className="text-xs font-semibold text-emerald-400">
                    Course 04 · AI Studio, Web &amp; Video Track
                  </p>
                  <p className="text-sm text-slate-200">
                    4 Modules · 400 Practice &amp; Exam Questions
                  </p>
                </div>
              </div>

              <div className="lg:col-span-6 rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#0B110F] p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                    New Career Track · Course 04
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-extrabold font-display tracking-tight leading-tight">
                    Master Google AI Studio, AI Website Building &amp; Video Creation
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Go beyond basic chat prompts. Learn how teams and freelancers turn Gemini models inside Google AI Studio into real tools, launch complete responsive websites with strict QA, and edit studio-grade videos.
                  </p>

                  <ul className="space-y-2 pt-2 text-sm text-slate-700 dark:text-slate-300">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>
                        <strong>Google AI Studio:</strong> System instructions, JSON schemas, multimodal screenshots &amp; safe API routes
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>
                        <strong>Websites with AI:</strong> Outcome-driven copy, clean responsive QA, SEO previews &amp; live deployment
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>
                        <strong>AI Video Creation:</strong> 3-second hooks, storyboards, voice/music mix, captions &amp; 16:9 / 9:16 exports
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      openCourseAt('course04', COURSES_CATALOG[3].modules[0].id, null, null)
                    }
                    className="min-h-11 px-5 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs sm:text-sm hover:bg-emerald-400 transition-colors flex items-center gap-2"
                  >
                    <span>{firebaseUser ? 'Study Course 04' : 'Preview Course 04'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      openCourseAt('course04', COURSES_CATALOG[3].modules[0].id, 'setA', 'practice')
                    }
                    className="min-h-11 px-5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#080D0B] text-xs sm:text-sm font-bold hover:border-emerald-500 transition-colors"
                  >
                    Practice AI Questions
                  </button>
                </div>
              </div>
            </section>

            {/* 4. Consolidated 4-Course & Module Explorer (Single Clean Section) */}
            <section className="space-y-6">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                    Structured Curriculum · 4 Courses · 17 Modules
                  </p>
                  <h2 className="text-xl sm:text-2xl font-extrabold font-display tracking-tight">
                    Explore Every Course &amp; Practice Set
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
                    New to tech or updating workplace skills? Start with Course 01, or switch tabs below to preview Web Development and AI Studio modules.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    firebaseUser
                      ? openCourseAt(activeHomeCourse.id, activeHomeCourse.modules[0].id, null, null)
                      : openAuthModal('signup')
                  }
                  className="min-h-11 px-5 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs sm:text-sm hover:bg-emerald-400 transition-colors flex items-center gap-2 shrink-0"
                >
                  <GraduationCap className="w-4 h-4" />
                  <span>{firebaseUser ? 'Open Course Workspace' : 'Sign Up to Unlock All'}</span>
                </button>
              </div>

              {/* Interactive 4-Course Selector */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {COURSES_CATALOG.map((course) => {
                  const active = course.id === activeHomeCourse.id;
                  return (
                    <button
                      key={course.id}
                      type="button"
                      onClick={() => setHomeSelectedCourseId(course.id)}
                      className={`text-left p-4 rounded-xl border transition-colors min-h-11 flex flex-col justify-between gap-2 ${
                        active
                          ? 'border-emerald-500 bg-emerald-500/10 dark:bg-emerald-500/12'
                          : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] hover:border-emerald-500/60'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-bold text-emerald-600 dark:text-emerald-400">
                          {course.code}
                          {course.recommended ? ' · Recommended' : ''}
                        </span>
                        <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                          {course.totalQuestions} Qs
                        </span>
                      </div>
                      <p className="text-sm font-extrabold font-display leading-snug text-slate-900 dark:text-white">
                        {course.shortTitle}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Selected Course Overview + Modules */}
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#0B110F] p-5 sm:p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800/80 pb-4">
                  <div className="space-y-1 max-w-3xl">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-bold text-emerald-600 dark:text-emerald-400">
                        {activeHomeCourse.code} ·{' '}
                        {activeHomeCourse.recommendedLabel ?? activeHomeCourse.trackLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">
                        {activeHomeCourse.totalModules} Modules · {activeHomeCourse.totalQuestions} Questions
                      </span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-extrabold font-display text-slate-900 dark:text-white">
                      {activeHomeCourse.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                      {activeHomeCourse.audienceNote}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        openCourseAt(activeHomeCourse.id, activeHomeCourse.modules[0].id, null, null)
                      }
                      className="min-h-10 px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 text-xs font-bold hover:bg-emerald-400 transition-colors"
                    >
                      {firebaseUser ? 'Study Course' : 'Preview Course'}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        openCourseAt(
                          activeHomeCourse.id,
                          activeHomeCourse.modules[0].id,
                          'setA',
                          'practice'
                        )
                      }
                      className="min-h-10 px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#080D0B] text-xs font-bold hover:border-emerald-500 transition-colors"
                    >
                      Practice Set A
                    </button>
                  </div>
                </div>

                <div
                  className={`grid grid-cols-1 md:grid-cols-2 ${
                    activeHomeCourse.modules.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-5'
                  } gap-3.5`}
                >
                  {activeHomeCourse.modules.map((cm) => (
                    <article
                      key={cm.id}
                      className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#080D0B] p-4 flex flex-col justify-between gap-4 hover:border-emerald-500/70 transition-colors"
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                          <span className="font-bold text-emerald-600 dark:text-emerald-400">
                            Module {cm.romanNumeral}
                          </span>
                          <span className="tabular-nums font-mono">100 Qs</span>
                        </div>
                        <h4 className="text-sm font-extrabold font-display leading-snug text-slate-900 dark:text-slate-100">
                          {cm.title}
                        </h4>
                        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3">
                          {cm.subtitle}
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
                        <button
                          type="button"
                          onClick={() => openCourseAt(activeHomeCourse.id, cm.id, null, null)}
                          className="min-h-10 px-3 py-2 rounded-lg bg-emerald-500 text-slate-950 font-bold text-xs hover:bg-emerald-400 transition-colors flex items-center justify-center gap-1"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          <span>{firebaseUser ? 'Study' : 'Preview'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            openCourseAt(activeHomeCourse.id, cm.id, 'setA', 'practice')
                          }
                          className="min-h-10 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B110F] text-xs font-bold hover:border-emerald-500 transition-colors flex items-center justify-center"
                        >
                          Practice
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            {/* 5. Featured Daily Spark + Peer Study Community */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <article className="lg:col-span-6 rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#0B110F] overflow-hidden flex flex-col justify-between">
                <div className="relative h-44 bg-gradient-to-br from-emerald-950 via-slate-900 to-slate-950">
                  <img
                    src="/src/assets/images/spark_sanctuary_backdrop_1796045093921.jpg"
                    alt="Daily Spark Tip Backdrop"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/35" />

                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-emerald-300">
                      Daily Spark · {featuredSpark.topic}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleToggleSparkSave(featuredSpark)}
                      aria-pressed={Boolean(savedSparksMap[featuredSpark.id]?.saved)}
                      className={`min-h-10 px-3.5 py-2 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 shadow-lg ${
                        savedSparksMap[featuredSpark.id]?.saved
                          ? 'bg-emerald-500 text-slate-950'
                          : 'bg-black/80 text-white border border-white/25 hover:border-emerald-400'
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

                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-xs font-medium text-slate-300">{featuredSpark.reference}</p>
                  </div>
                </div>

                <div className="p-5 sm:p-6 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <h2 className="text-lg sm:text-xl font-extrabold font-display leading-snug">
                      {featuredSpark.tipText}
                    </h2>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {featuredSpark.commentary}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={() => handleToggleSparkLike(featuredSpark)}
                      aria-pressed={featuredLiked}
                      className={`min-h-11 px-4 py-2 rounded-xl text-xs font-bold border transition-colors flex items-center gap-1.5 ${
                        featuredLiked
                          ? 'bg-emerald-500 text-slate-950 border-emerald-500'
                          : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] hover:border-emerald-500/60'
                      }`}
                    >
                      <ThumbsUp className={`w-3.5 h-3.5 ${featuredLiked ? 'fill-current' : ''}`} />
                      <span>{featuredLiked ? 'Upvoted' : 'Upvote'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setIsLockedSingleSpark(false);
                        setFocusedSparkId(null);
                        setSparkModalOpen(true);
                      }}
                      className="min-h-11 px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 text-xs font-bold hover:bg-emerald-400 transition-colors"
                    >
                      Browse All Sparks
                    </button>

                    <button
                      type="button"
                      onClick={() => setShareStudioSpark(featuredSpark)}
                      className="min-h-11 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-bold hover:border-emerald-500/60 transition-colors flex items-center gap-1.5"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                      <span>Share Card</span>
                    </button>
                  </div>
                </div>
              </article>

              <article className="lg:col-span-6 rounded-2xl border border-emerald-500/40 bg-emerald-500/8 p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                    Peer Study &amp; Accountability Network
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900 dark:text-slate-50 leading-tight">
                    {appConfig.cohortBannerTitle}
                  </h2>
                  <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                    {appConfig.cohortBannerSubtitle}
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-semibold text-slate-700 dark:text-slate-200">
                    <div className="rounded-xl border border-emerald-500/25 bg-white/80 dark:bg-[#080D0B] p-3.5">
                      Share MS-Office, Web Dev, AI Studio &amp; video projects for feedback
                    </div>
                    <div className="rounded-xl border border-emerald-500/25 bg-white/80 dark:bg-[#080D0B] p-3.5">
                      Track your graded test scores and build consistent weekly momentum
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href={appConfig.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto min-h-12 px-5 py-3 rounded-xl bg-emerald-500 text-slate-950 font-extrabold text-sm hover:bg-emerald-400 transition-colors flex items-center justify-center gap-2"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Join WhatsApp Community</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => openAuthModal(firebaseUser ? 'signin' : 'signup')}
                      className="w-full sm:w-auto min-h-12 px-5 py-3 rounded-xl border border-emerald-500/40 bg-white/80 dark:bg-[#0B110F] text-sm font-bold hover:border-emerald-500 transition-colors"
                    >
                      {firebaseUser ? 'View Student Account' : 'Create Free Account'}
                    </button>
                  </div>
                </div>
              </article>
            </section>
          </div>
        )}

        {activeTab === 'courses' && (
          <CourseWorkspaceView
            onAwardXp={(xp) => handleAwardXp(xp)}
            totalXp={totalXp}
            isSignedIn={Boolean(firebaseUser)}
            onOpenAuth={(mode) => openAuthModal(mode ?? 'signin')}
            initialCourseId={courseInitialCourseId}
            initialModuleId={courseInitialModuleId}
            initialSetId={courseInitialSetId}
            initialQuizMode={courseInitialQuizMode}
            onStudyModuleChange={handleCourseStudyModuleChange}
            onTestSubmitted={handleCourseTestSubmitted}
          />
        )}

        {activeTab === 'about' && (
          <AboutView
            whatsappUrl={appConfig.whatsappUrl}
            isSignedIn={Boolean(firebaseUser)}
            onOpenAuth={(mode) => openAuthModal(mode ?? 'signin')}
            onNavigate={setActiveTab}
          />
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
          <span>
            Intech Digital Academy · Career Tech, Web &amp; AI Training (Lagos · Worldwide)
          </span>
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
              <button
                type="button"
                onClick={() => setActiveTab('admin')}
                className="hover:text-emerald-500 inline-flex items-center gap-1"
              >
                <Shield className="w-3 h-3" />
                Admin
              </button>
            )}
          </div>
        </div>
      </footer>

      {/* Bold Thumb-Friendly Mobile Bottom Bar */}
      <nav
        aria-label="Mobile navigation"
        className={`md:hidden fixed bottom-0 left-0 right-0 z-30 h-15 border-t border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#050807]/95 backdrop-blur-md grid ${
          isAdminUser ? 'grid-cols-5' : 'grid-cols-4'
        }`}
      >
        <button
          type="button"
          onClick={() => setActiveTab('home')}
          className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-bold ${
            activeTab === 'home' ? 'text-emerald-500' : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          <Home className="w-5 h-5" />
          <span>Home</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('courses')}
          className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-bold ${
            activeTab === 'courses' ? 'text-emerald-500' : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          <GraduationCap className="w-5 h-5" />
          <span>Courses</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setIsLockedSingleSpark(false);
            setFocusedSparkId(null);
            setSparkModalOpen(true);
          }}
          className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-bold ${
            sparkModalOpen ? 'text-emerald-500' : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          <Sparkles className="w-5 h-5 text-emerald-500" />
          <span>Sparks</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('about')}
          className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-bold ${
            activeTab === 'about' ? 'text-emerald-500' : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          <Info className="w-5 h-5" />
          <span>About</span>
        </button>

        {isAdminUser && (
          <button
            type="button"
            onClick={() => setActiveTab('admin')}
            className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-bold ${
              activeTab === 'admin' ? 'text-emerald-500' : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            <Shield className="w-5 h-5" />
            <span>Admin</span>
          </button>
        )}
      </nav>

      {/* Modals */}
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
          whatsappUrl={appConfig.whatsappUrl}
          onActionOpenCourse={() => {
            setSparkModalOpen(false);
            openCourseAt('course01', starterCourse.modules[0].id, null, null);
          }}
          onActionPracticeTest={() => {
            setSparkModalOpen(false);
            openCourseAt('course01', starterCourse.modules[0].id, 'setA', 'practice');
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
          sparks={sparks}
          onNavigate={(tab) => setActiveTab(tab)}
          onSelectCourseModule={(courseId, moduleId, setId) => {
            openCourseAt(courseId, moduleId ?? null, setId ?? null, setId ? 'practice' : null);
          }}
          onSelectSpark={(s) => {
            setFocusedSparkId(s.id);
            setIsLockedSingleSpark(true);
            setSparkModalOpen(true);
          }}
          onClose={() => setCmdKOpen(false)}
        />
      )}

      {authModalOpen && (
        <AuthProfileModal
          firebaseUser={firebaseUser}
          profile={profile}
          isAdmin={isAdminUser}
          initialMode={authInitialMode}
          onOpenAdmin={() => {
            setAuthModalOpen(false);
            setActiveTab('admin');
          }}
          savedSparks={savedSparksList}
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
