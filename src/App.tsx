import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  ClipboardCheck,
  Code2,
  Flame,
  GraduationCap,
  Home,
  Info,
  Laptop,
  LayoutDashboard,
  MessageCircle,
  MessageSquareQuote,
  Moon,
  Rocket,
  Search,
  Share2,
  Shield,
  ShieldCheck,
  Sparkles,
  Star,
  Sun,
  Table2,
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
  clearActiveTestResume,
  loadActiveTestResume,
  recordTestAttempt,
  subscribePromoFlyers,
  subscribePublishedTestimonials,
  syncStudentActivity,
  type RecordTestAttemptInput,
} from './lib/studentTracking';
import {
  BEST_SELLING_COURSES,
  COURSES_CATALOG,
  getCourseById,
  TOTAL_ACADEMY_QUESTIONS,
} from './data/coursesCatalog';
import { DEFAULT_PROMO_FLYERS } from './data/promoFlyers';
import { CURATED_SPARKS } from './data/sparks';
import { playTone } from './lib/soundFx';
import type {
  AppConfig,
  CourseCatalogItem,
  CourseTestSetId,
  DailySpark,
  NavTab,
  PromoFlyerRecord,
  SavedSparkState,
  TestimonialRecord,
  UserProfile,
} from './types/academy';
import { CourseWorkspaceView } from './components/CourseWorkspaceView';
import { AboutView } from './components/AboutView';
import { AdminPortalView } from './components/AdminPortalView';
import {
  StudentPortalView,
  type StudentPortalSection,
} from './components/StudentPortalView';
import { DailySparkModal } from './components/DailySparkModal';
import { ShareStudioModal } from './components/ShareStudioModal';
import { CommandPaletteModal } from './components/CommandPaletteModal';
import { AuthProfileModal } from './components/AuthProfileModal';
import { WhyLearnSection } from './components/WhyLearnSection';
import heroWorkspaceImg from './assets/images/hero_sanctuary_academy_1796045092101.jpg';
import aiCreatorWorkspaceImg from './assets/images/ai_creator_workspace_1796219104625.jpg';

const DEFAULT_CONFIG: AppConfig = {
  announcement:
    'Try something new in 2027 — Learn digital skills in Computers, MS-Office, Excel Mastery, Cybersecurity, Web Dev & AI. More courses coming soon!',
  whatsappUrl: 'https://chat.whatsapp.com/',
  cohortBannerTitle: 'Physical & Online Classes · 2027 Cohort',
  cohortBannerSubtitle:
    'Learn faster with direct instructor help, real projects, and hands-on skills employers value.',
  activeLearnersBaseline: 428,
};

const LEGACY_PRESET_ANNOUNCEMENTS = new Set([
  'Try something new in 2027 — Learn digital skills in Computer Apps, Web Dev, Data & AI.',
  'Start anywhere in 2027 — Computers, MS-Office, Excel Mastery, Cybersecurity, Web Dev & AI. More courses coming soon!',
]);

type CatalogFilter = 'all' | 'bestsellers' | 'office-data' | 'security' | 'web-computers' | 'ai';

interface UpcomingCourseItem {
  id: string;
  title: string;
  trackLabel: string;
  summary: string;
  etaLabel: string;
  baseVotes: number;
}

const UPCOMING_COURSES: UpcomingCourseItem[] = [
  {
    id: 'upcoming-sql',
    title: 'SQL & Relational Databases',
    trackLabel: 'Data Engineering Track',
    summary: 'Query PostgreSQL & real business tables with JOINs, aggregations, window functions, and schema design.',
    etaLabel: 'Coming Next · Q2 2027',
    baseVotes: 94,
  },
  {
    id: 'upcoming-powerbi',
    title: 'Power BI Executive Dashboards',
    trackLabel: 'Business Intelligence Track',
    summary: 'Connect live datasets, model DAX measures, and publish interactive Naira KPI & sales dashboards.',
    etaLabel: 'In Production · 2027',
    baseVotes: 81,
  },
  {
    id: 'upcoming-python',
    title: 'Python Programming & Automation',
    trackLabel: 'Software & Data Track',
    summary: 'Automate Excel reports, scrape structured feeds safely, and build backend APIs from scratch.',
    etaLabel: 'In Production · 2027',
    baseVotes: 112,
  },
  {
    id: 'upcoming-design',
    title: 'Graphic Design & Content Creation',
    trackLabel: 'Creative Digital Media',
    summary: 'Design high-converting flyers, brand kits, social carousels, and engaging short-form content.',
    etaLabel: 'Planned · 2027',
    baseVotes: 67,
  },
];

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('intech_theme');
      return saved === 'dark';
    } catch {
      return false;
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

  const initialResume = useMemo(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get('view')) return null;
      return loadActiveTestResume();
    } catch {
      return null;
    }
  }, []);

  const [activeTab, setActiveTab] = useState<NavTab>(initialResume ? 'courses' : 'home');
  const [courseInitialCourseId, setCourseInitialCourseId] =
    useState<CourseCatalogItem['id'] | null>(initialResume?.courseId ?? null);
  const [courseInitialModuleId, setCourseInitialModuleId] = useState<string | null>(
    initialResume?.moduleId ?? null
  );
  const [courseInitialSetId, setCourseInitialSetId] = useState<CourseTestSetId | null>(
    initialResume?.setId ?? null
  );
  const [courseInitialQuizMode, setCourseInitialQuizMode] = useState<'practice' | 'exam' | null>(
    initialResume?.quizMode ?? null
  );
  const [courseInitialQuestionIndex, setCourseInitialQuestionIndex] = useState<number | null>(
    initialResume?.currentIndex ?? null
  );
  const [courseInitialViewMode, setCourseInitialViewMode] = useState<
    'study' | 'test' | 'rwd' | 'computers' | 'excel' | 'cyber' | null
  >(null);
  const [courseCatalogResetNonce, setCourseCatalogResetNonce] = useState(0);

  const [selectedGoalCourseId, setSelectedGoalCourseId] =
    useState<CourseCatalogItem['id']>('course06');
  const [catalogFilter, setCatalogFilter] = useState<CatalogFilter>('all');
  const [upcomingVotes, setUpcomingVotes] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem('intech_upcoming_votes_v1');
      return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });

  const [sparkModalOpen, setSparkModalOpen] = useState(false);
  const [focusedSparkId, setFocusedSparkId] = useState<string | null>(null);
  const [isLockedSingleSpark, setIsLockedSingleSpark] = useState(false);

  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isAdminUser, setIsAdminUser] = useState(false);
  const [pendingAdminDeepLink, setPendingAdminDeepLink] = useState(false);

  const [appConfig, setAppConfig] = useState<AppConfig>(DEFAULT_CONFIG);
  const [publishedFlyers, setPublishedFlyers] = useState<PromoFlyerRecord[]>(() =>
    DEFAULT_PROMO_FLYERS.filter((f) => f.isPublished)
  );
  const [publishedTestimonials, setPublishedTestimonials] = useState<TestimonialRecord[]>([]);
  const [portalInitialSection, setPortalInitialSection] =
    useState<StudentPortalSection>('progress');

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
          'Excel Analytics',
          'PowerPoint',
          'Cybersecurity',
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

  // URL Deep Linking (?view=courses&course=course06 | ?view=excel | ?view=cyber | ?view=rwd | ?view=computers | ?view=spark)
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
    } else if (viewParam === 'rwd') {
      const c2 = getCourseById('course02');
      setCourseInitialCourseId('course02');
      setCourseInitialModuleId(c2.modules[0].id);
      setCourseInitialViewMode('rwd');
      setActiveTab('courses');
    } else if (viewParam === 'computers') {
      const c1 = getCourseById('course01');
      setCourseInitialCourseId('course01');
      setCourseInitialModuleId(c1.modules[0].id);
      setCourseInitialViewMode('computers');
      setActiveTab('courses');
    } else if (viewParam === 'excel') {
      const c6 = getCourseById('course06');
      setCourseInitialCourseId('course06');
      setCourseInitialModuleId(c6.modules[0].id);
      setCourseInitialViewMode('excel');
      setActiveTab('courses');
    } else if (viewParam === 'cyber') {
      const c7 = getCourseById('course07');
      setCourseInitialCourseId('course07');
      setCourseInitialModuleId(c7.modules[0].id);
      setCourseInitialViewMode('cyber');
      setActiveTab('courses');
    } else if (viewParam === 'about') {
      setActiveTab('about');
    } else if (viewParam === 'portal') {
      setActiveTab('portal');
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
          const incomingAnnouncement = data.announcement?.trim();
          const safeAnnouncement =
            incomingAnnouncement && !LEGACY_PRESET_ANNOUNCEMENTS.has(incomingAnnouncement)
              ? incomingAnnouncement
              : DEFAULT_CONFIG.announcement;
          setAppConfig((prev) => ({
            ...prev,
            ...data,
            announcement: safeAnnouncement,
          }));
        }
      },
      () => {
        // Default config fallback
      }
    );
    return () => unsub();
  }, []);

  // Listen to published backend promo flyers
  useEffect(() => {
    const unsub = subscribePromoFlyers(
      false,
      (cloudFlyers) => {
        if (cloudFlyers.length > 0) {
          setPublishedFlyers(cloudFlyers);
        }
      },
      () => {
        // Default 2027 flyers fallback
      }
    );
    return () => unsub();
  }, []);

  // Listen to published front-page student testimonials
  useEffect(() => {
    const unsub = subscribePublishedTestimonials(setPublishedTestimonials, () => {
      // Non-fatal fallback
    });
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

      if (!adminFlag) {
        void syncStudentActivity(
          user,
          loadedProfile,
          loadedProfile?.trackScope ?? 'all'
        );
      }
    });
    return () => unsub();
  }, []);

  const refreshAuthUser = useCallback(async () => {
    const user = auth.currentUser;
    if (!user) return;
    try {
      await user.reload();
      await user.getIdToken(true);
    } catch {
      // Proceed with current session state if token reload fails offline
    }
    const freshUser = auth.currentUser ?? user;
    setFirebaseUser(freshUser);

    const adminFlag = Boolean(
      freshUser.emailVerified &&
        (freshUser.email || '').toLowerCase() === ADMIN_EMAIL.toLowerCase()
    );
    setIsAdminUser(adminFlag);

    let loadedProfile: UserProfile | null = profile;
    try {
      const userSnap = await getDoc(doc(db, 'users', freshUser.uid));
      if (userSnap.exists()) {
        loadedProfile = userSnap.data() as UserProfile;
        setProfile(loadedProfile);
        setTotalXp(loadedProfile.xp || 0);
      }
    } catch {
      // Non-fatal profile lookup fallback
    }

    if (!adminFlag) {
      void syncStudentActivity(
        freshUser,
        loadedProfile,
        loadedProfile?.trackScope ?? 'all'
      );
    }
  }, [profile]);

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
      const safeXp = Math.max(0, Math.min(1000000, Math.round(Number(nextXp) || 0)));
      const merged: UserProfile = {
        ...profile,
        xp: safeXp,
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
          xp: safeXp,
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
          xp: safeXp,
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
      if (!firebaseUser || isAdminUser) return;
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
      if (!firebaseUser || isAdminUser) return;
      void recordTestAttempt(firebaseUser, profile, 'all', payload);
    },
    [firebaseUser, isAdminUser, profile]
  );

  const openCoursesCatalog = useCallback(() => {
    setCourseInitialCourseId(null);
    setCourseInitialModuleId(null);
    setCourseInitialSetId(null);
    setCourseInitialQuizMode(null);
    setCourseInitialQuestionIndex(null);
    setCourseInitialViewMode(null);
    setCourseCatalogResetNonce((n) => n + 1);
    setActiveTab('courses');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateToTab = useCallback(
    (tab: NavTab) => {
      if (tab === 'courses') {
        openCoursesCatalog();
        return;
      }
      if (tab === 'portal') {
        setPortalInitialSection('progress');
      }
      setActiveTab(tab);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [openCoursesCatalog]
  );

  const openCourseAt = (
    courseId: CourseCatalogItem['id'] = 'course01',
    moduleId: string | null = null,
    setId: CourseTestSetId | null = null,
    quizMode: 'practice' | 'exam' | null = null,
    viewMode: 'study' | 'test' | 'rwd' | 'computers' | 'excel' | 'cyber' | null = null
  ) => {
    const targetCourse = getCourseById(courseId);
    setCourseInitialCourseId(targetCourse.id);
    setCourseInitialModuleId(moduleId ?? targetCourse.modules[0].id);
    setCourseInitialSetId(setId);
    setCourseInitialQuizMode(quizMode);
    setCourseInitialQuestionIndex(null);
    setCourseInitialViewMode(setId ? 'test' : viewMode);
    if (!setId) {
      clearActiveTestResume();
    }
    setActiveTab('courses');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleVoteUpcoming = (upcomingId: string) => {
    playTone('click', false);
    setUpcomingVotes((prev) => {
      const next = { ...prev, [upcomingId]: !prev[upcomingId] };
      try {
        localStorage.setItem('intech_upcoming_votes_v1', JSON.stringify(next));
      } catch {
        // Ignore
      }
      return next;
    });
  };

  const showStudentPortalNav = Boolean(firebaseUser) && !isAdminUser;

  const navLinks: Array<{ id: NavTab; label: string }> = [
    { id: 'home', label: 'Home' },
    { id: 'courses', label: 'Courses' },
    ...(showStudentPortalNav ? [{ id: 'portal' as NavTab, label: 'My Portal' }] : []),
    { id: 'about', label: 'About' },
    ...(isAdminUser ? [{ id: 'admin' as NavTab, label: 'Admin' }] : []),
  ];

  const featuredLiked = Boolean(savedSparksMap[featuredSpark.id]?.liked);
  const selectedGoalCourse = getCourseById(selectedGoalCourseId);
  const aiStudioCourse = getCourseById('course04');

  const filteredCatalog = useMemo(() => {
    if (catalogFilter === 'bestsellers') return COURSES_CATALOG.filter((c) => c.isBestSeller);
    if (catalogFilter === 'office-data')
      return COURSES_CATALOG.filter(
        (c) => c.interestCategory === 'office' || c.interestCategory === 'excel'
      );
    if (catalogFilter === 'security')
      return COURSES_CATALOG.filter((c) => c.interestCategory === 'cybersecurity');
    if (catalogFilter === 'web-computers')
      return COURSES_CATALOG.filter(
        (c) => c.interestCategory === 'web' || c.interestCategory === 'computers'
      );
    if (catalogFilter === 'ai') return COURSES_CATALOG.filter((c) => c.interestCategory === 'ai');
    return COURSES_CATALOG;
  }, [catalogFilter]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-[#050807] dark:text-slate-100 pb-20 md:pb-0">
      {/* Bold Top Announcement Strip */}
      {appConfig.announcement && (
        <div className="border-b border-emerald-500/25 bg-emerald-500/12 dark:bg-emerald-950/50 px-4 py-2 text-center text-xs font-semibold text-emerald-950 dark:text-emerald-200">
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
                  onClick={() => navigateToTab(item.id)}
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
            {/* 1. Bold Light-First Hero + Interactive Start-Anywhere Track Picker */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-7 rounded-2xl border-2 border-slate-900/10 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-6 sm:p-8 md:p-10 flex flex-col justify-between gap-6 shadow-sm">
                <div className="space-y-4">
                  <p className="text-xs font-extrabold text-emerald-700 dark:text-emerald-400 tabular-nums">
                    {COURSES_CATALOG.length} Courses · {TOTAL_ACADEMY_QUESTIONS.toLocaleString()} Practice Questions ·{' '}
                    {appConfig.activeLearnersBaseline.toLocaleString()}+ Learners
                  </p>

                  <h1 className="text-2xl sm:text-3xl lg:text-[2.55rem] font-extrabold font-display tracking-tight text-slate-950 dark:text-white leading-[1.08]">
                    Practical computer, web, and AI skills that get you hired.
                  </h1>

                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
                    Pick whichever subject fits your goals right now —{' '}
                    <strong className="text-slate-950 dark:text-white">Excel Mastery</strong>,{' '}
                    <strong className="text-slate-950 dark:text-white">Cybersecurity (Security-101)</strong>,{' '}
                    <strong className="text-slate-950 dark:text-white">MS-Office Suite</strong>,{' '}
                    <strong className="text-slate-950 dark:text-white">Computers</strong>,{' '}
                    <strong className="text-slate-950 dark:text-white">Web Coding</strong>, or{' '}
                    <strong className="text-slate-950 dark:text-white">Google AI Studio</strong>. You can start with any course, and new classes are on the way.
                  </p>
                </div>

                {/* Interactive Interest Picker */}
                <div className="space-y-2.5">
                  <p className="text-xs font-extrabold text-slate-600 dark:text-slate-400">
                    Step 1 · Choose what you want to learn first:
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {[
                      { id: 'course06' as const, label: 'Excel & Data', icon: Table2 },
                      { id: 'course07' as const, label: 'Cybersecurity', icon: ShieldCheck },
                      { id: 'course05' as const, label: 'MS-Office Suite', icon: ClipboardCheck },
                      { id: 'course01' as const, label: 'Computers (16 Steps)', icon: Laptop },
                      { id: 'course02' as const, label: 'HTML & CSS Studio', icon: Code2 },
                      { id: 'course04' as const, label: 'AI Studio & Video', icon: Sparkles },
                    ].map((opt) => {
                      const Icon = opt.icon;
                      const picked = selectedGoalCourseId === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            playTone('click', false);
                            setSelectedGoalCourseId(opt.id);
                          }}
                          className={`min-h-11 px-3 py-2.5 rounded-xl border-2 text-left text-xs font-extrabold transition-all flex items-center gap-2 ${
                            picked
                              ? 'border-emerald-600 bg-emerald-500 text-slate-950 shadow-sm -translate-y-0.5'
                              : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] text-slate-800 dark:text-slate-200 hover:border-emerald-500/70'
                          }`}
                        >
                          <Icon className={`w-4 h-4 shrink-0 ${picked ? 'text-slate-950' : 'text-emerald-600 dark:text-emerald-400'}`} />
                          <span className="truncate">{opt.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-1">
                  {firebaseUser ? (
                    <button
                      type="button"
                      onClick={() =>
                        openCourseAt(selectedGoalCourse.id, selectedGoalCourse.modules[0].id, null, null)
                      }
                      className="w-full sm:w-auto min-h-12 px-6 py-3.5 rounded-xl bg-slate-950 dark:bg-emerald-500 text-white dark:text-slate-950 font-extrabold text-sm sm:text-base hover:bg-emerald-600 dark:hover:bg-emerald-400 transition-colors flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
                    >
                      <span>Start {selectedGoalCourse.shortTitle}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => openAuthModal('signup')}
                      className="w-full sm:w-auto min-h-12 px-6 py-3.5 rounded-xl bg-emerald-500 text-slate-950 font-extrabold text-sm sm:text-base hover:bg-emerald-400 transition-colors flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
                    >
                      <span>Join Free Cohort</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() =>
                      openCourseAt(
                        selectedGoalCourse.id,
                        selectedGoalCourse.modules[0].id,
                        'setA',
                        'practice'
                      )
                    }
                    className="w-full sm:w-auto min-h-12 px-5 py-3.5 rounded-xl border-2 border-slate-300 dark:border-slate-700 bg-white dark:bg-[#080D0B] text-sm sm:text-base font-bold hover:border-emerald-500 transition-colors flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
                  >
                    <ClipboardCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    <span>Try Practice Questions</span>
                  </button>
                </div>
              </div>

              {/* Dynamic Interactive Selected Track Card */}
              <div className="lg:col-span-5 rounded-2xl border-2 border-slate-900/15 dark:border-slate-800 bg-white dark:bg-[#0B110F] overflow-hidden flex flex-col justify-between shadow-sm">
                <div className="relative h-48 sm:h-52 bg-slate-950">
                  <img
                    src={heroWorkspaceImg}
                    alt="Intech Digital Academy practical learning workspace"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover opacity-85"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                  <div className="absolute bottom-4 left-5 right-5 text-white space-y-1">
                    <p className="text-xs font-extrabold text-emerald-400">
                      {selectedGoalCourse.code}
                      {selectedGoalCourse.isOpenSource ? ' · Open Source' : ''}
                    </p>
                    <p className="text-lg sm:text-xl font-extrabold font-display leading-snug">
                      {selectedGoalCourse.shortTitle}
                    </p>
                  </div>
                </div>

                <div className="p-5 sm:p-6 space-y-4 flex-1 flex flex-col justify-between bg-slate-50/70 dark:bg-[#080D0B]">
                  <div className="space-y-2">
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      {selectedGoalCourse.audienceNote}
                    </p>
                    <p className="text-xs font-mono font-bold text-slate-500 dark:text-slate-400 tabular-nums">
                      {selectedGoalCourse.totalModules} Module{selectedGoalCourse.totalModules > 1 ? 's' : ''} ·{' '}
                      {selectedGoalCourse.totalQuestions} Practice &amp; Exam Questions
                      {selectedGoalCourse.openSourceLicense ? ` · ${selectedGoalCourse.openSourceLicense}` : ''}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() =>
                        openCourseAt(selectedGoalCourse.id, selectedGoalCourse.modules[0].id, null, null)
                      }
                      className="min-h-11 px-4 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-extrabold text-xs sm:text-sm hover:bg-emerald-400 transition-colors flex items-center justify-center gap-1.5"
                    >
                      <BookOpen className="w-4 h-4" />
                      <span>Open Class Guide</span>
                    </button>

                    {selectedGoalCourse.id === 'course06' ? (
                      <button
                        type="button"
                        onClick={() =>
                          openCourseAt('course06', selectedGoalCourse.modules[0].id, null, null, 'excel')
                        }
                        className="min-h-11 px-4 py-2.5 rounded-xl bg-slate-950 dark:bg-white text-white dark:text-slate-950 font-extrabold text-xs sm:text-sm hover:opacity-90 transition-opacity flex items-center justify-center gap-1.5"
                      >
                        <Table2 className="w-4 h-4 text-emerald-400 dark:text-emerald-600" />
                        <span>Live Formula Lab</span>
                      </button>
                    ) : selectedGoalCourse.id === 'course07' ? (
                      <button
                        type="button"
                        onClick={() =>
                          openCourseAt('course07', selectedGoalCourse.modules[0].id, null, null, 'cyber')
                        }
                        className="min-h-11 px-4 py-2.5 rounded-xl bg-slate-950 dark:bg-white text-white dark:text-slate-950 font-extrabold text-xs sm:text-sm hover:opacity-90 transition-opacity flex items-center justify-center gap-1.5"
                      >
                        <ShieldCheck className="w-4 h-4 text-emerald-400 dark:text-emerald-600" />
                        <span>Cyber Defense Lab</span>
                      </button>
                    ) : selectedGoalCourse.id === 'course01' ? (
                      <button
                        type="button"
                        onClick={() =>
                          openCourseAt('course01', selectedGoalCourse.modules[0].id, null, null, 'computers')
                        }
                        className="min-h-11 px-4 py-2.5 rounded-xl bg-slate-950 dark:bg-white text-white dark:text-slate-950 font-extrabold text-xs sm:text-sm hover:opacity-90 transition-opacity flex items-center justify-center gap-1.5"
                      >
                        <Laptop className="w-4 h-4 text-emerald-400 dark:text-emerald-600" />
                        <span>16-Step Basics Lab</span>
                      </button>
                    ) : selectedGoalCourse.id === 'course02' ? (
                      <button
                        type="button"
                        onClick={() =>
                          openCourseAt('course02', selectedGoalCourse.modules[0].id, null, null, 'rwd')
                        }
                        className="min-h-11 px-4 py-2.5 rounded-xl bg-slate-950 dark:bg-white text-white dark:text-slate-950 font-extrabold text-xs sm:text-sm hover:opacity-90 transition-opacity flex items-center justify-center gap-1.5"
                      >
                        <Code2 className="w-4 h-4 text-emerald-400 dark:text-emerald-600" />
                        <span>20 RWD Challenges</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          openCourseAt(selectedGoalCourse.id, selectedGoalCourse.modules[0].id, 'setA', 'practice')
                        }
                        className="min-h-11 px-4 py-2.5 rounded-xl border-2 border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B110F] font-extrabold text-xs sm:text-sm hover:border-emerald-500 transition-colors"
                      >
                        Practice Set A
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </section>

            {/* 2. Best Selling Courses Showcase (MS-Office + Excel Mastery + Cybersecurity) */}
            <section className="space-y-5">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-xs font-extrabold text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
                    <Flame className="w-4 h-4 text-amber-500" />
                    <span>Best Selling Courses</span>
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-extrabold font-display tracking-tight">
                    Most Popular Courses
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                    Featuring Windows &amp; MS-Office alongside our MIT Excel Mastery and CC0 Cybersecurity courses.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {BEST_SELLING_COURSES.map((course) => (
                  <article
                    key={course.id}
                    className="rounded-2xl border-2 border-emerald-600/35 dark:border-emerald-500/40 bg-white dark:bg-[#0B110F] p-6 flex flex-col justify-between gap-5 shadow-sm hover:-translate-y-0.5 hover:border-emerald-500 transition-all"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-extrabold text-emerald-700 dark:text-emerald-400">
                          {course.code}
                          {course.openSourceLicense ? ` · ${course.openSourceLicense}` : ''}
                        </span>
                        <span className="font-mono text-[11px] font-bold text-slate-500 dark:text-slate-400 tabular-nums">
                          {course.totalModules} Mods · {course.totalQuestions} Qs
                        </span>
                      </div>

                      <h3 className="text-lg font-extrabold font-display text-slate-950 dark:text-white leading-snug">
                        {course.shortTitle}
                      </h3>

                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {course.audienceNote}
                      </p>

                      {course.openSourceRepo && (
                        <p className="text-[11px] font-mono text-emerald-700 dark:text-emerald-300 truncate">
                          Open Source: {course.openSourceRepo}
                        </p>
                      )}
                    </div>

                    <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2">
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => openCourseAt(course.id, course.modules[0].id, null, null)}
                          className="min-h-11 px-3 py-2 rounded-xl bg-emerald-500 text-slate-950 font-extrabold text-xs hover:bg-emerald-400 transition-colors"
                        >
                          {firebaseUser ? 'Study Track' : 'Preview Track'}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            openCourseAt(course.id, course.modules[0].id, 'setA', 'practice')
                          }
                          className="min-h-11 px-3 py-2 rounded-xl border-2 border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#080D0B] text-xs font-extrabold hover:border-emerald-500 transition-colors"
                        >
                          Practice (400 Qs)
                        </button>
                      </div>

                      {course.id === 'course06' && (
                        <button
                          type="button"
                          onClick={() =>
                            openCourseAt('course06', course.modules[0].id, null, null, 'excel')
                          }
                          className="w-full min-h-11 px-3 py-2 rounded-xl bg-slate-950 dark:bg-white text-white dark:text-slate-950 font-extrabold text-xs hover:opacity-90 transition-opacity flex items-center justify-center gap-1.5"
                        >
                          <Table2 className="w-4 h-4 text-emerald-400 dark:text-emerald-600" />
                          <span>Launch Interactive Formula Lab</span>
                        </button>
                      )}

                      {course.id === 'course07' && (
                        <button
                          type="button"
                          onClick={() =>
                            openCourseAt('course07', course.modules[0].id, null, null, 'cyber')
                          }
                          className="w-full min-h-11 px-3 py-2 rounded-xl bg-slate-950 dark:bg-white text-white dark:text-slate-950 font-extrabold text-xs hover:opacity-90 transition-opacity flex items-center justify-center gap-1.5"
                        >
                          <ShieldCheck className="w-4 h-4 text-emerald-400 dark:text-emerald-600" />
                          <span>Launch Cyber Defense Lab</span>
                        </button>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* 3. All 7 Courses Catalog + Interactive Filter */}
            <section className="space-y-5">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div className="space-y-1">
                  <h2 className="text-xl sm:text-2xl font-extrabold font-display tracking-tight">
                    All {COURSES_CATALOG.length} Courses
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                    Computers is now its own course. Choose any subject below to get started.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter courses by interest">
                  {[
                    { id: 'all' as const, label: `All (${COURSES_CATALOG.length})` },
                    { id: 'bestsellers' as const, label: 'Best Sellers (3)' },
                    { id: 'office-data' as const, label: 'Office & Excel' },
                    { id: 'security' as const, label: 'Cybersecurity' },
                    { id: 'web-computers' as const, label: 'Computers & Web' },
                    { id: 'ai' as const, label: 'AI Studio' },
                  ].map((tab) => {
                    const active = catalogFilter === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setCatalogFilter(tab.id)}
                        className={`min-h-9 px-3 py-1.5 rounded-xl text-xs font-extrabold border-2 transition-colors ${
                          active
                            ? 'border-emerald-500 bg-emerald-500 text-slate-950'
                            : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] text-slate-700 dark:text-slate-300 hover:border-emerald-500/60'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {filteredCatalog.map((course) => (
                  <article
                    key={course.id}
                    className={`rounded-2xl border-2 p-5 flex flex-col justify-between gap-5 transition-all hover:-translate-y-0.5 ${
                      course.isBestSeller
                        ? 'border-emerald-500/60 bg-white dark:bg-[#0B110F] shadow-sm'
                        : 'border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#0B110F] hover:border-emerald-500/60'
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-extrabold text-emerald-700 dark:text-emerald-400">
                          {course.code}
                        </span>
                        <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                          {course.totalModules} Mod{course.totalModules > 1 ? 's' : ''} · {course.totalQuestions} Qs
                        </span>
                      </div>

                      <h3 className="text-base font-extrabold font-display text-slate-950 dark:text-white leading-snug">
                        {course.shortTitle}
                      </h3>

                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2">
                        {course.audienceNote}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-slate-200/80 dark:border-slate-800 space-y-2">
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => openCourseAt(course.id, course.modules[0].id, null, null)}
                          className="min-h-10 px-3 py-2 rounded-xl bg-emerald-500 text-slate-950 font-extrabold text-xs hover:bg-emerald-400 transition-colors"
                        >
                          {firebaseUser ? 'Study' : 'Preview'}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            openCourseAt(course.id, course.modules[0].id, 'setA', 'practice')
                          }
                          className="min-h-10 px-3 py-2 rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#080D0B] text-xs font-extrabold hover:border-emerald-500 transition-colors"
                        >
                          Practice
                        </button>
                      </div>
                      {course.id === 'course01' && (
                        <button
                          type="button"
                          onClick={() =>
                            openCourseAt('course01', course.modules[0].id, null, null, 'computers')
                          }
                          className="w-full min-h-10 px-3 py-2 rounded-xl border-2 border-emerald-500/45 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 font-extrabold text-xs hover:bg-emerald-500/20 transition-colors"
                        >
                          16 Interactive Computer Steps
                        </button>
                      )}
                      {course.id === 'course02' && (
                        <button
                          type="button"
                          onClick={() =>
                            openCourseAt('course02', course.modules[0].id, null, null, 'rwd')
                          }
                          className="w-full min-h-10 px-3 py-2 rounded-xl border-2 border-emerald-500/45 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 font-extrabold text-xs hover:bg-emerald-500/20 transition-colors"
                        >
                          20 Interactive RWD Challenges
                        </button>
                      )}
                      {course.id === 'course06' && (
                        <button
                          type="button"
                          onClick={() =>
                            openCourseAt('course06', course.modules[0].id, null, null, 'excel')
                          }
                          className="w-full min-h-10 px-3 py-2 rounded-xl border-2 border-emerald-500/45 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 font-extrabold text-xs hover:bg-emerald-500/20 transition-colors"
                        >
                          Live Excel Formula Lab
                        </button>
                      )}
                      {course.id === 'course07' && (
                        <button
                          type="button"
                          onClick={() =>
                            openCourseAt('course07', course.modules[0].id, null, null, 'cyber')
                          }
                          className="w-full min-h-10 px-3 py-2 rounded-xl border-2 border-emerald-500/45 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 font-extrabold text-xs hover:bg-emerald-500/20 transition-colors"
                        >
                          6 Cyber Defense Missions
                        </button>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* 5. More Courses Coming Soon (Interactive Roadmap Voter) */}
            <section className="rounded-2xl border-2 border-dashed border-emerald-500/45 bg-white dark:bg-[#0B110F] p-6 sm:p-8 space-y-5 shadow-sm">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div className="space-y-1 max-w-2xl">
                  <p className="text-xs font-extrabold text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
                    <Rocket className="w-4 h-4" />
                    <span>More Courses Coming Soon</span>
                  </p>
                  <h2 className="text-xl sm:text-2xl font-extrabold font-display tracking-tight">
                    Our catalog is growing — vote on which course we release next
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                    New courses are on the way so you can keep building practical career skills.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {UPCOMING_COURSES.map((item) => {
                  const voted = Boolean(upcomingVotes[item.id]);
                  const votesCount = item.baseVotes + (voted ? 1 : 0);
                  return (
                    <article
                      key={item.id}
                      className="rounded-2xl border-2 border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-[#080D0B] p-5 flex flex-col justify-between gap-4"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                          <span className="text-emerald-700 dark:text-emerald-400">
                            {item.trackLabel}
                          </span>
                          <span className="font-mono text-slate-500 dark:text-slate-400">
                            {item.etaLabel}
                          </span>
                        </div>
                        <h3 className="text-base font-extrabold font-display text-slate-950 dark:text-white">
                          {item.title}
                        </h3>
                        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                          {item.summary}
                        </p>
                      </div>

                      <button
                        type="button"
                        aria-pressed={voted}
                        onClick={() => handleVoteUpcoming(item.id)}
                        className={`w-full min-h-10 px-3 py-2 rounded-xl border-2 text-xs font-extrabold transition-colors flex items-center justify-between ${
                          voted
                            ? 'border-emerald-500 bg-emerald-500 text-slate-950'
                            : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B110F] hover:border-emerald-500'
                        }`}
                      >
                        <span className="inline-flex items-center gap-1.5">
                          <ThumbsUp className={`w-3.5 h-3.5 ${voted ? 'fill-current' : ''}`} />
                          <span>{voted ? 'Voted!' : 'Vote Next'}</span>
                        </span>
                        <span className="font-mono tabular-nums">{votesCount}</span>
                      </button>
                    </article>
                  );
                })}
              </div>
            </section>

            {/* 5. Compact AI Studio Spotlight & Daily Spark / Community */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <article className="lg:col-span-6 rounded-2xl border-2 border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#0B110F] overflow-hidden flex flex-col justify-between shadow-sm">
                <div className="relative h-48 sm:h-52 bg-gradient-to-br from-slate-900 via-emerald-950/60 to-slate-950">
                  <img
                    src={aiCreatorWorkspaceImg}
                    alt="Google AI Studio, websites, and video creation workspace"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                  <p className="absolute bottom-4 left-5 right-5 text-xs font-semibold text-emerald-400">
                    Featured Track · Course 04
                  </p>
                </div>

                <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <h2 className="text-lg sm:text-xl font-extrabold font-display">
                      AI Studio, Websites &amp; Video Creation
                    </h2>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      Build real workflows in Google AI Studio, ship responsive websites faster, and edit clean product videos.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={() =>
                        openCourseAt('course04', aiStudioCourse.modules[0].id, null, null)
                      }
                      className="min-h-11 px-5 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-extrabold text-xs sm:text-sm hover:bg-emerald-400 transition-colors flex items-center gap-2"
                    >
                      <span>{firebaseUser ? 'Study Course 04' : 'Explore Course 04'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        openCourseAt('course04', aiStudioCourse.modules[0].id, 'setA', 'practice')
                      }
                      className="min-h-11 px-4 py-2.5 rounded-xl border-2 border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#080D0B] text-xs sm:text-sm font-extrabold hover:border-emerald-500 transition-colors"
                    >
                      Practice Qs
                    </button>
                  </div>
                </div>
              </article>

              <div className="lg:col-span-6 flex flex-col justify-between gap-4">
                <article className="rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#0B110F] p-6 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                        Daily Spark · {featuredSpark.topic}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleToggleSparkSave(featuredSpark)}
                        aria-pressed={Boolean(savedSparksMap[featuredSpark.id]?.saved)}
                        className="text-xs font-semibold text-slate-500 hover:text-emerald-500 inline-flex items-center gap-1"
                      >
                        <Bookmark
                          className={`w-3.5 h-3.5 ${
                            savedSparksMap[featuredSpark.id]?.saved
                              ? 'fill-current text-emerald-500'
                              : ''
                          }`}
                        />
                        <span>{savedSparksMap[featuredSpark.id]?.saved ? 'Saved' : 'Save'}</span>
                      </button>
                    </div>

                    <h2 className="text-lg font-extrabold font-display leading-snug">
                      {featuredSpark.tipText}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 line-clamp-2">
                      {featuredSpark.commentary}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => handleToggleSparkLike(featuredSpark)}
                      aria-pressed={featuredLiked}
                      className={`min-h-10 px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors flex items-center gap-1.5 ${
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
                      className="min-h-10 px-3.5 py-2 rounded-xl bg-emerald-500 text-slate-950 text-xs font-bold hover:bg-emerald-400 transition-colors"
                    >
                      All Sparks
                    </button>

                    <button
                      type="button"
                      onClick={() => setShareStudioSpark(featuredSpark)}
                      className="min-h-10 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-bold hover:border-emerald-500/60 transition-colors flex items-center gap-1.5"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                      <span>Share</span>
                    </button>
                  </div>
                </article>

                <article className="rounded-2xl border border-emerald-500/40 bg-emerald-500/8 p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
                  <div className="space-y-1 max-w-sm">
                    <h2 className="text-base sm:text-lg font-extrabold font-display">
                      {appConfig.cohortBannerTitle}
                    </h2>
                    <p className="text-xs text-slate-700 dark:text-slate-300">
                      {appConfig.cohortBannerSubtitle}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <a
                      href={appConfig.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-11 px-4 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-extrabold text-xs sm:text-sm hover:bg-emerald-400 transition-colors inline-flex items-center gap-2 shrink-0"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Join WhatsApp</span>
                    </a>
                  </div>
                </article>
              </div>
            </section>

            {/* 4. Student Stories & Testimonials (Written by Students, Linked to Verified Biodata & Passport Photo) */}
            <section className="space-y-5">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div className="space-y-1">
                  <h2 className="text-xl sm:text-2xl font-extrabold font-display tracking-tight">
                    Student Stories &amp; Testimonials
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                    Written directly by our students from their own accounts, featuring their official profile name and portrait.
                  </p>
                </div>

                {firebaseUser && !isAdminUser ? (
                  <button
                    type="button"
                    onClick={() => {
                      setPortalInitialSection('testimonial');
                      setActiveTab('portal');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="min-h-10 px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs hover:bg-emerald-400 transition-colors inline-flex items-center gap-1.5 shrink-0"
                  >
                    <MessageSquareQuote className="w-3.5 h-3.5" />
                    <span>Write Your Testimonial</span>
                  </button>
                ) : !firebaseUser ? (
                  <button
                    type="button"
                    onClick={() => openAuthModal('signin')}
                    className="min-h-10 px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B110F] text-xs font-bold hover:border-emerald-500 transition-colors inline-flex items-center gap-1.5 shrink-0"
                  >
                    <MessageSquareQuote className="w-3.5 h-3.5 text-emerald-500" />
                    <span>Sign In to Write Yours</span>
                  </button>
                ) : null}
              </div>

              {publishedTestimonials.length === 0 ? (
                <div className="rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#0B110F] p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4">
                  <div className="space-y-1 max-w-xl">
                    <p className="text-sm font-extrabold font-display">
                      Be the first student to share your experience
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      Sign in to your student account and open My Portal to write a testimonial that showcases your verified name, passport face, and course progress.
                    </p>
                  </div>
                  {firebaseUser && !isAdminUser ? (
                    <button
                      type="button"
                      onClick={() => {
                        setPortalInitialSection('testimonial');
                        setActiveTab('portal');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="min-h-10 px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs hover:bg-emerald-400"
                    >
                      Open Testimonial Editor
                    </button>
                  ) : !firebaseUser ? (
                    <button
                      type="button"
                      onClick={() => openAuthModal('signin')}
                      className="min-h-10 px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs hover:bg-emerald-400"
                    >
                      Sign In
                    </button>
                  ) : null}
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {publishedTestimonials.slice(0, 9).map((t) => {
                    const initials =
                      t.studentName
                        .split(/\s+/)
                        .filter(Boolean)
                        .slice(0, 2)
                        .map((p) => p[0]?.toUpperCase() ?? '')
                        .join('') || 'S';

                    return (
                      <article
                        key={t.uid}
                        className="rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#0B110F] p-5 flex flex-col justify-between gap-4"
                      >
                        <div className="space-y-3">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-xl border border-slate-200 dark:border-slate-800 bg-emerald-500/15 overflow-hidden shrink-0 flex items-center justify-center">
                              {t.passportPhotoUrl ? (
                                <img
                                  src={t.passportPhotoUrl}
                                  alt={`${t.studentName} portrait`}
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <span className="text-sm font-extrabold font-display text-emerald-600 dark:text-emerald-400">
                                  {initials}
                                </span>
                              )}
                            </div>

                            <div className="min-w-0">
                              <h3 className="text-sm font-extrabold font-display truncate">
                                {t.studentName}
                              </h3>
                              <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                                {t.courseLabel}
                                {t.studyDuration ? ` · ${t.studyDuration}` : ''}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-0.5">
                            {[1, 2, 3, 4, 5].map((s) => (
                              <Star
                                key={s}
                                className={`w-3.5 h-3.5 ${
                                  s <= t.rating
                                    ? 'fill-amber-400 text-amber-400'
                                    : 'text-slate-300 dark:text-slate-700'
                                }`}
                              />
                            ))}
                          </div>

                          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                            &ldquo;{t.quote}&rdquo;
                          </p>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </section>

            {/* Graphic "Why Learn With Us" Showcase */}
            <WhyLearnSection />
          </div>
        )}

        {activeTab === 'courses' && (
          <CourseWorkspaceView
            onAwardXp={(xp) => handleAwardXp(xp)}
            totalXp={totalXp}
            isSignedIn={Boolean(firebaseUser)}
            studentUid={firebaseUser?.uid ?? null}
            onOpenAuth={(mode) => openAuthModal(mode ?? 'signin')}
            initialCourseId={courseInitialCourseId}
            initialModuleId={courseInitialModuleId}
            initialSetId={courseInitialSetId}
            initialQuizMode={courseInitialQuizMode}
            initialQuestionIndex={courseInitialQuestionIndex}
            initialViewMode={courseInitialViewMode}
            catalogResetNonce={courseCatalogResetNonce}
            onBackToCatalog={openCoursesCatalog}
            onStudyModuleChange={handleCourseStudyModuleChange}
            onTestSubmitted={handleCourseTestSubmitted}
          />
        )}

        {activeTab === 'about' && (
          <AboutView
            whatsappUrl={appConfig.whatsappUrl}
            isSignedIn={Boolean(firebaseUser)}
            onOpenAuth={(mode) => openAuthModal(mode ?? 'signin')}
            onNavigate={navigateToTab}
          />
        )}

        {activeTab === 'portal' && (
          <StudentPortalView
            studentUid={firebaseUser?.uid ?? null}
            firebaseUser={firebaseUser}
            profile={profile}
            totalXp={totalXp}
            promoFlyers={publishedFlyers}
            initialSection={portalInitialSection}
            onAwardXp={(xp) => handleAwardXp(xp)}
            onOpenAuth={(mode) => openAuthModal(mode ?? 'signin')}
            onOpenModule={openCourseAt}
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
          isAdminUser || showStudentPortalNav ? 'grid-cols-5' : 'grid-cols-4'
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
          onClick={() => openCoursesCatalog()}
          className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-bold ${
            activeTab === 'courses' ? 'text-emerald-500' : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          <GraduationCap className="w-5 h-5" />
          <span>Courses</span>
        </button>

        {showStudentPortalNav && (
          <button
            type="button"
            onClick={() => {
              setPortalInitialSection('progress');
              setActiveTab('portal');
            }}
            className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-bold ${
              activeTab === 'portal' ? 'text-emerald-500' : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            <LayoutDashboard className="w-5 h-5" />
            <span>Portal</span>
          </button>
        )}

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
            openCourseAt(selectedGoalCourse.id, selectedGoalCourse.modules[0].id, null, null);
          }}
          onActionPracticeTest={() => {
            setSparkModalOpen(false);
            openCourseAt(selectedGoalCourse.id, selectedGoalCourse.modules[0].id, 'setA', 'practice');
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
          onNavigate={navigateToTab}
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
          onOpenStudentPortal={() => {
            setAuthModalOpen(false);
            setPortalInitialSection('progress');
            setActiveTab('portal');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onAuthRefresh={refreshAuthUser}
          savedSparks={savedSparksList}
          localXp={totalXp}
          onProfileUpdated={(nextProfile) => {
            setProfile(nextProfile);
            if (firebaseUser && !isAdminUser) {
              void syncStudentActivity(firebaseUser, nextProfile, nextProfile.trackScope);
            }
          }}
          onClose={() => setAuthModalOpen(false)}
        />
      )}
    </div>
  );
}
