import { useCallback, useEffect, useMemo, useState } from 'react';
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
import { COURSES_CATALOG, getCourseById } from './data/coursesCatalog';
import { buildDefaultCoursePricingMap } from './data/coursePricing';
import { DEFAULT_PROMO_FLYERS } from './data/promoFlyers';
import { CURATED_SPARKS } from './data/sparks';
import { playTone } from './lib/soundFx';
import { normalizePathname, ROUTE_META, type PageRoute } from './lib/routes';
import { trackTrafficEvent } from './lib/trafficAnalytics';
import type {
  AppConfig,
  CourseCatalogItem,
  CourseId,
  CoursePricingRuntimeItem,
  CourseTestSetId,
  DailySpark,
  GuestPaystackPayment,
  PaystackPaymentRecord,
  PromoFlyerRecord,
  SavedSparkState,
  TestimonialRecord,
  UserProfile,
} from './types/academy';
import {
  claimGuestPaystackPayment,
  clearPendingGuestInit,
  fetchCoursePricingMap,
  fetchMyPaystackPayments,
  loadPendingGuestInit,
  loadVerifiedGuestPayments,
  removeVerifiedGuestPayment,
  saveVerifiedGuestPayment,
  verifyGuestPaystackPayment,
  verifyPaystackPayment,
} from './lib/paystackClient';
import { PaystackCheckoutModal } from './components/PaystackCheckoutModal';
import { SiteHeader } from './components/SiteHeader';
import { SiteFooter } from './components/SiteFooter';
import { HomePageView } from './components/HomePageView';
import { CoursesCatalogPage } from './components/CoursesCatalogPage';
import { AboutUsPage } from './components/AboutUsPage';
import { AdmissionPage } from './components/AdmissionPage';
import { ContactUsPage } from './components/ContactUsPage';
import { FaqsPage } from './components/FaqsPage';
import { BlogPage } from './components/BlogPage';
import { CourseWorkspaceView } from './components/CourseWorkspaceView';
import { AdminPortalView } from './components/AdminPortalView';
import {
  StudentPortalView,
  type StudentPortalSection,
} from './components/StudentPortalView';
import { DailySparkModal } from './components/DailySparkModal';
import { ShareStudioModal } from './components/ShareStudioModal';
import { CommandPaletteModal } from './components/CommandPaletteModal';
import { AuthProfileModal } from './components/AuthProfileModal';

const DEFAULT_CONFIG: AppConfig = {
  announcement:
    'Try something new in 2027 — Learn digital skills in Excel, Word, PowerPoint, Computers, Cybersecurity, Web Dev & AI in Jos & Lagos.',
  whatsappUrl: 'https://chat.whatsapp.com/',
  cohortBannerTitle: 'Physical Classes (Jos & Lagos) & Live Online · 2027 Cohort',
  cohortBannerSubtitle:
    'Learn faster with direct instructor help, real workplace exercises, and practical skills employers expect.',
  activeLearnersBaseline: 500,
};

const LEGACY_PRESET_ANNOUNCEMENTS = new Set([
  'Try something new in 2027 — Learn digital skills in Computer Apps, Web Dev, Data & AI.',
  'Start anywhere in 2027 — Computers, MS-Office, Excel Mastery, Cybersecurity, Web Dev & AI. More courses coming soon!',
]);

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem('intech_theme') === 'dark';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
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
      if (normalizePathname(window.location.pathname) !== '/') return null;
      return loadActiveTestResume();
    } catch {
      return null;
    }
  }, []);

  const [currentRoute, setCurrentRoute] = useState<PageRoute>(() => {
    if (initialResume) return '/courses';
    return normalizePathname(window.location.pathname);
  });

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
    'study' | 'test' | 'rwd' | 'computers' | 'excel' | 'cyber' | 'ads' | 'video' | null
  >(null);
  const [courseCatalogResetNonce, setCourseCatalogResetNonce] = useState(0);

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
          'Google & YouTube Ads',
          'Video Editing & CapCut',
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
  const [authPrefill, setAuthPrefill] = useState<{
    email?: string;
    name?: string;
    note?: string;
  } | null>(null);
  const [checkoutCourseId, setCheckoutCourseId] = useState<CourseId | null>(null);
  const [coursePricingMap, setCoursePricingMap] = useState<Record<CourseId, CoursePricingRuntimeItem>>(
    () => buildDefaultCoursePricingMap()
  );
  const [myPaystackPayments, setMyPaystackPayments] = useState<PaystackPaymentRecord[]>([]);
  const [guestPayments, setGuestPayments] = useState<GuestPaystackPayment[]>(() =>
    loadVerifiedGuestPayments()
  );
  const [paystackToast, setPaystackToast] = useState('');

  const paidCourseIds = useMemo(
    () =>
      new Set<string>(
        myPaystackPayments.filter((p) => p.status === 'success').map((p) => p.courseId)
      ),
    [myPaystackPayments]
  );

  const openAuthModal = useCallback(
    (
      mode: 'signin' | 'signup' = 'signin',
      prefill?: { email?: string; name?: string; note?: string }
    ) => {
      setAuthInitialMode(mode);
      setAuthPrefill(prefill ?? null);
      setAuthModalOpen(true);
    },
    []
  );

  // Sync browser document.title & meta description with current route
  useEffect(() => {
    const meta = ROUTE_META[currentRoute];
    if (!meta) return;
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) {
      descEl.setAttribute('content', meta.description);
    }
  }, [currentRoute]);

  // Listen to browser back/forward navigation
  useEffect(() => {
    const onPopState = () => {
      const nextRoute = normalizePathname(window.location.pathname);
      setCurrentRoute(nextRoute);
      if (nextRoute !== '/courses') {
        setCourseInitialCourseId(null);
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Backward-compatible URL Deep Linking (?view=courses&course=course06 | ?view=excel | ?view=cyber | ?view=rwd | ?view=computers | ?view=spark)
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
      setCurrentRoute('/courses');
    } else if (viewParam === 'rwd') {
      const c2 = getCourseById('course02');
      setCourseInitialCourseId('course02');
      setCourseInitialModuleId(c2.modules[0].id);
      setCourseInitialViewMode('rwd');
      setCurrentRoute('/courses');
    } else if (viewParam === 'computers') {
      const c1 = getCourseById('course01');
      setCourseInitialCourseId('course01');
      setCourseInitialModuleId(c1.modules[0].id);
      setCourseInitialViewMode('computers');
      setCurrentRoute('/courses');
    } else if (viewParam === 'excel') {
      const c6 = getCourseById('course06');
      setCourseInitialCourseId('course06');
      setCourseInitialModuleId(c6.modules[0].id);
      setCourseInitialViewMode('excel');
      setCurrentRoute('/courses');
    } else if (viewParam === 'cyber') {
      const c7 = getCourseById('course07');
      setCourseInitialCourseId('course07');
      setCourseInitialModuleId(c7.modules[0].id);
      setCourseInitialViewMode('cyber');
      setCurrentRoute('/courses');
    } else if (viewParam === 'ads') {
      const c8 = getCourseById('course08');
      setCourseInitialCourseId('course08');
      setCourseInitialModuleId(c8.modules[0].id);
      setCourseInitialViewMode('ads');
      setCurrentRoute('/courses');
    } else if (viewParam === 'video' || viewParam === 'capcut') {
      const c9 = getCourseById('course09');
      setCourseInitialCourseId('course09');
      setCourseInitialModuleId(c9.modules[0].id);
      setCourseInitialViewMode('video');
      setCurrentRoute('/courses');
    } else if (viewParam === 'about') {
      setCurrentRoute('/about-us');
    } else if (viewParam === 'portal') {
      setCurrentRoute('/portal');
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

  // Sync live course tuition & Free/Paid overrides from Firestore (per-document get) + backend fallback
  useEffect(() => {
    let active = true;
    let backendBaseMap: Record<CourseId, CoursePricingRuntimeItem> | null = null;
    const docOverrides: Partial<
      Record<CourseId, { isFree: boolean; fullTuitionNaira: number }>
    > = {};

    const applyCombinedPricing = () => {
      if (!active) return;
      const baseMap = backendBaseMap ?? buildDefaultCoursePricingMap();
      const nextMap = { ...baseMap };
      for (const cid of Object.keys(nextMap) as CourseId[]) {
        const ov = docOverrides[cid];
        if (!ov) continue;
        nextMap[cid] = {
          ...nextMap[cid],
          isFree: ov.isFree,
          fullTuitionNaira: ov.fullTuitionNaira,
        };
      }
      setCoursePricingMap(nextMap);
    };

    fetchCoursePricingMap().then((map) => {
      backendBaseMap = map;
      applyCombinedPricing();
    });

    const defaults = buildDefaultCoursePricingMap();
    const courseIds = Object.keys(defaults) as CourseId[];
    const unsubs = courseIds.map((cid) =>
      onSnapshot(
        doc(db, 'coursePricing', cid),
        (docSnap) => {
          if (!active) return;
          if (docSnap.exists()) {
            const data = docSnap.data() as {
              isFree?: boolean;
              fullTuitionNaira?: number;
            };
            const tuition =
              typeof data.fullTuitionNaira === 'number' &&
              Number.isFinite(data.fullTuitionNaira) &&
              data.fullTuitionNaira >= 100 &&
              data.fullTuitionNaira <= 10000000
                ? Math.round(data.fullTuitionNaira)
                : defaults[cid].defaultTuitionNaira;
            docOverrides[cid] = {
              isFree: Boolean(data.isFree),
              fullTuitionNaira: tuition,
            };
          } else {
            delete docOverrides[cid];
          }
          applyCombinedPricing();
        },
        () => {
          // Fallback to backend/default pricing map if listener is offline
        }
      )
    );

    return () => {
      active = false;
      for (const unsub of unsubs) {
        unsub();
      }
    };
  }, []);

  // Load student's verified Paystack payments, handle redirect callbacks (signed-in & guest), and claim guest payments after signup
  useEffect(() => {
    let cancelled = false;

    const cleanCallbackParams = (params: URLSearchParams) => {
      params.delete('reference');
      params.delete('trxref');
      const cleanQuery = params.toString();
      const cleanUrl = `${window.location.pathname}${cleanQuery ? `?${cleanQuery}` : ''}${window.location.hash}`;
      window.history.replaceState({}, '', cleanUrl);
    };

    const syncPayments = async () => {
      const params = new URLSearchParams(window.location.search);
      const callbackRef = (params.get('reference') || params.get('trxref') || '').trim();

      if (!firebaseUser) {
        setMyPaystackPayments([]);
        if (callbackRef) {
          const pendingGuest = loadPendingGuestInit();
          if (pendingGuest && pendingGuest.reference === callbackRef) {
            try {
              const verified = await verifyGuestPaystackPayment({
                reference: callbackRef,
                email: pendingGuest.email,
                guestVerifyToken: pendingGuest.guestVerifyToken,
              });
              if (!cancelled) {
                const entry: GuestPaystackPayment = {
                  payment: verified,
                  guestVerifyToken: pendingGuest.guestVerifyToken,
                };
                const updatedGuests = saveVerifiedGuestPayment(entry);
                setGuestPayments(updatedGuests);
                clearPendingGuestInit();
                setPaystackToast(
                  `Payment verified for ${verified.courseCode} (${verified.courseTitle}). Create or sign in with ${verified.studentEmail} to unlock full course access.`
                );
                playTone('success', false);
                openAuthModal('signup', {
                  email: verified.studentEmail,
                  name: verified.studentName,
                  note: `Receipt ${verified.receiptNumber} (${verified.courseCode}) is verified! Create your student account with ${verified.studentEmail} (or Google) to unlock your course immediately.`,
                });
              }
            } catch (err) {
              if (!cancelled) {
                setPaystackToast(
                  err instanceof Error ? err.message : 'Could not verify Paystack checkout.'
                );
              }
            } finally {
              cleanCallbackParams(params);
            }
          }
        }
        return;
      }

      if (callbackRef) {
        try {
          const verified = await verifyPaystackPayment(callbackRef);
          if (!cancelled) {
            setPaystackToast(
              `Paystack payment verified for ${verified.courseCode}: ${verified.courseTitle} (₦${verified.amountNaira.toLocaleString('en-NG')}).`
            );
            setPortalInitialSection('progress');
            setCurrentRoute('/portal');
            playTone('success', false);
          }
        } catch (err) {
          if (!cancelled) {
            setPaystackToast(
              err instanceof Error ? err.message : 'Could not verify Paystack callback.'
            );
          }
        } finally {
          cleanCallbackParams(params);
        }
      }

      const pendingGuestClaims = loadVerifiedGuestPayments();
      let claimedCourseMsg = '';
      for (const item of pendingGuestClaims) {
        try {
          const claimed = await claimGuestPaystackPayment({
            reference: item.payment.reference,
            guestVerifyToken: item.guestVerifyToken,
          });
          removeVerifiedGuestPayment(item.payment.reference);
          claimedCourseMsg = `${claimed.courseCode}: ${claimed.courseTitle}`;
        } catch (claimErr) {
          const msg = claimErr instanceof Error ? claimErr.message.toLowerCase() : '';
          if (msg.includes('not found') || msg.includes('expired')) {
            removeVerifiedGuestPayment(item.payment.reference);
          }
        }
      }

      if (!cancelled) {
        setGuestPayments(loadVerifiedGuestPayments());
        if (claimedCourseMsg) {
          setPaystackToast(
            `Course unlocked! Your verified payment for ${claimedCourseMsg} is now linked to ${firebaseUser.email}.`
          );
          playTone('success', false);
        }
      }

      try {
        const res = await fetchMyPaystackPayments();
        if (!cancelled) {
          setMyPaystackPayments(res.payments);
        }
      } catch {
        // Non-fatal fallback
      }
    };

    void syncPayments();
    return () => {
      cancelled = true;
    };
  }, [firebaseUser, openAuthModal]);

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
      setCurrentRoute('/admin');
      setPendingAdminDeepLink(false);
    }
  }, [isAdminUser, pendingAdminDeepLink]);

  useEffect(() => {
    if (currentRoute === '/admin' && !isAdminUser) {
      setCurrentRoute('/');
    }
  }, [currentRoute, isAdminUser]);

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

  // Log daily public & authenticated visitor traffic for admin analytics (exclude admin clicks)
  useEffect(() => {
    if (currentRoute === '/admin' || isAdminUser) return;
    if (
      firebaseUser &&
      (firebaseUser.email || '').toLowerCase() === ADMIN_EMAIL.toLowerCase()
    ) {
      return;
    }

    void trackTrafficEvent({
      eventType: 'page_view',
      path: currentRoute,
      courseId: courseInitialCourseId ?? '',
      isAuthenticated: Boolean(firebaseUser),
      skip: isAdminUser,
    });

    if (!firebaseUser) return;
    const visitId = `v_${Date.now()}_${firebaseUser.uid.slice(0, 6)}`;
    setDoc(doc(db, 'siteVisits', visitId), {
      visitId,
      uid: firebaseUser.uid,
      path: currentRoute,
      visitedAt: serverTimestamp(),
    }).catch(() => {
      // Non-fatal analytics write
    });
  }, [firebaseUser, isAdminUser, currentRoute, courseInitialCourseId]);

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

  const pushRouteUrl = useCallback((route: PageRoute, hash?: string) => {
    const cleanHash = hash ? (hash.startsWith('#') ? hash : `#${hash}`) : '';
    const targetUrl = `${route}${cleanHash}`;
    if (window.location.pathname + window.location.hash !== targetUrl) {
      window.history.pushState({}, '', targetUrl);
    }
  }, []);

  const openCoursesCatalog = useCallback(
    (hash?: string) => {
      setCourseInitialCourseId(null);
      setCourseInitialModuleId(null);
      setCourseInitialSetId(null);
      setCourseInitialQuizMode(null);
      setCourseInitialQuestionIndex(null);
      setCourseInitialViewMode(null);
      setCourseCatalogResetNonce((n) => n + 1);
      setCurrentRoute('/courses');
      pushRouteUrl('/courses', hash);
      if (hash) {
        const cleanId = hash.replace(/^#/, '');
        setTimeout(() => {
          const el = document.getElementById(cleanId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }, 60);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [pushRouteUrl]
  );

  const navigateToRoute = useCallback(
    (route: PageRoute, hash?: string) => {
      if (route === '/courses') {
        openCoursesCatalog(hash);
        return;
      }
      if (route === '/portal') {
        setPortalInitialSection('progress');
      }
      setCourseInitialCourseId(null);
      setCurrentRoute(route);
      pushRouteUrl(route, hash);
      if (hash) {
        const cleanId = hash.replace(/^#/, '');
        setTimeout(() => {
          const el = document.getElementById(cleanId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }, 60);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [openCoursesCatalog, pushRouteUrl]
  );

  const openCourseAt = useCallback(
    (
      courseId: CourseCatalogItem['id'] = 'course01',
      moduleId: string | null = null,
      setId: CourseTestSetId | null = null,
      quizMode: 'practice' | 'exam' | null = null,
      viewMode:
        | 'study'
        | 'test'
        | 'rwd'
        | 'computers'
        | 'excel'
        | 'cyber'
        | 'ads'
        | 'video'
        | null = null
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
      setCurrentRoute('/courses');
      pushRouteUrl('/courses');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      void trackTrafficEvent({
        eventType: 'course_open',
        path: '/courses',
        courseId: targetCourse.id,
        isAuthenticated: Boolean(firebaseUser),
        skip: isAdminUser,
      });
    },
    [pushRouteUrl, firebaseUser, isAdminUser]
  );

  const openCourseCheckout = useCallback(
    (courseId: CourseId) => {
      setCheckoutCourseId(courseId);
      void trackTrafficEvent({
        eventType: 'checkout_open',
        path: currentRoute,
        courseId,
        isAuthenticated: Boolean(firebaseUser),
        skip: isAdminUser,
      });
    },
    [currentRoute, firebaseUser, isAdminUser]
  );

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

  const openStudentTestimonialEditor = () => {
    setPortalInitialSection('testimonial');
    navigateToRoute('/portal');
  };

  const featuredSparkSaved = featuredSpark;

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFDFA] dark:bg-[#050C07] text-[var(--dark-text-color)] transition-colors overflow-x-clip">
      <SiteHeader
        currentRoute={currentRoute}
        announcement={appConfig.announcement}
        isSignedIn={Boolean(firebaseUser)}
        isAdmin={isAdminUser}
        username={profile?.username}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((prev) => !prev)}
        onNavigate={navigateToRoute}
        onOpenSparks={() => {
          setIsLockedSingleSpark(false);
          setFocusedSparkId(null);
          setSparkModalOpen(true);
        }}
        onOpenSearch={() => setCmdKOpen(true)}
        onOpenAuth={() => openAuthModal('signin')}
      />

      <main className="flex-1 w-full">
        {paystackToast && (
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 xl:px-12 pt-4">
            <div
              role="status"
              className="rounded-xl border border-[#81C784] dark:border-emerald-700 bg-[#E8F5E9] dark:bg-emerald-950/50 px-4 py-3 text-xs sm:text-sm font-bold text-[#1B5E20] dark:text-emerald-200 flex items-center justify-between gap-3"
            >
              <span>{paystackToast}</span>
              <button
                type="button"
                onClick={() => setPaystackToast('')}
                className="text-xs underline underline-offset-2 shrink-0"
              >
                Dismiss
              </button>
            </div>
          </div>
        )}

        {currentRoute === '/' && (
          <HomePageView
            appConfig={appConfig}
            featuredSpark={featuredSparkSaved}
            savedSparksMap={savedSparksMap}
            publishedTestimonials={publishedTestimonials}
            isSignedIn={Boolean(firebaseUser)}
            isAdmin={isAdminUser}
            upcomingVotes={upcomingVotes}
            paidCourseIds={paidCourseIds}
            coursePricingMap={coursePricingMap}
            onNavigate={navigateToRoute}
            onOpenCourseAt={openCourseAt}
            onOpenCheckout={openCourseCheckout}
            onToggleSparkSave={handleToggleSparkSave}
            onToggleSparkLike={handleToggleSparkLike}
            onOpenAllSparks={() => {
              setIsLockedSingleSpark(false);
              setFocusedSparkId(null);
              setSparkModalOpen(true);
            }}
            onShareSpark={(spark) => setShareStudioSpark(spark)}
            onOpenAuth={openAuthModal}
            onOpenStudentTestimonialEditor={openStudentTestimonialEditor}
            onVoteUpcoming={handleVoteUpcoming}
          />
        )}

        {currentRoute === '/courses' &&
          (courseInitialCourseId ? (
            <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 xl:px-12 py-6 sm:py-10 lg:py-12">
              <CourseWorkspaceView
                onAwardXp={handleAwardXp}
                totalXp={totalXp}
                isSignedIn={Boolean(firebaseUser)}
                isAdmin={isAdminUser}
                studentUid={firebaseUser?.uid ?? null}
                studentName={profile?.displayName || firebaseUser?.displayName || ''}
                studentUsername={profile?.username || ''}
                studentEmail={firebaseUser?.email || ''}
                paidCourseIds={paidCourseIds}
                coursePricingMap={coursePricingMap}
                guestPaidPayments={guestPayments}
                onOpenAuth={openAuthModal}
                onOpenCheckout={openCourseCheckout}
                initialCourseId={courseInitialCourseId}
                initialModuleId={courseInitialModuleId}
                initialSetId={courseInitialSetId}
                initialQuizMode={courseInitialQuizMode}
                initialQuestionIndex={courseInitialQuestionIndex}
                initialViewMode={courseInitialViewMode}
                catalogResetNonce={courseCatalogResetNonce}
                onBackToCatalog={() => openCoursesCatalog()}
                onStudyModuleChange={handleCourseStudyModuleChange}
                onTestSubmitted={handleCourseTestSubmitted}
              />
            </div>
          ) : (
            <CoursesCatalogPage
              isSignedIn={Boolean(firebaseUser)}
              paidCourseIds={paidCourseIds}
              coursePricingMap={coursePricingMap}
              onNavigate={navigateToRoute}
              onOpenCourseAt={openCourseAt}
              onOpenCheckout={openCourseCheckout}
            />
          ))}

        {currentRoute === '/about-us' && (
          <AboutUsPage
            whatsappUrl={appConfig.whatsappUrl}
            isSignedIn={Boolean(firebaseUser)}
            onNavigate={navigateToRoute}
            onOpenAuth={openAuthModal}
          />
        )}

        {currentRoute === '/admission' && (
          <AdmissionPage
            coursePricingMap={coursePricingMap}
            onNavigate={navigateToRoute}
            onOpenCheckout={openCourseCheckout}
          />
        )}

        {currentRoute === '/contact-us' && (
          <ContactUsPage
            whatsappUrl={appConfig.whatsappUrl}
            onNavigate={navigateToRoute}
          />
        )}

        {currentRoute === '/faqs' && <FaqsPage onNavigate={navigateToRoute} />}

        {currentRoute === '/blog' && (
          <BlogPage
            sparks={sparks}
            savedSparksMap={savedSparksMap}
            isGeneratingSparks={isGeneratingSparks}
            sparkGenError={sparkGenError}
            onGenerateFreshSparks={handleGenerateFreshSparks}
            onToggleSparkSave={handleToggleSparkSave}
            onToggleSparkLike={handleToggleSparkLike}
            onShareSpark={(spark) => setShareStudioSpark(spark)}
            onOpenAllSparks={() => {
              setIsLockedSingleSpark(false);
              setFocusedSparkId(null);
              setSparkModalOpen(true);
            }}
            onOpenCourse={(courseId) =>
              openCourseAt(courseId, getCourseById(courseId).modules[0].id, null, null)
            }
            onNavigate={navigateToRoute}
          />
        )}

        {currentRoute === '/portal' && (
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 xl:px-12 py-6 sm:py-10 lg:py-12">
            <StudentPortalView
              studentUid={firebaseUser?.uid ?? null}
              firebaseUser={firebaseUser}
              profile={profile}
              totalXp={totalXp}
              promoFlyers={publishedFlyers}
              initialSection={portalInitialSection}
              paystackPayments={myPaystackPayments}
              coursePricingMap={coursePricingMap}
              onOpenCheckout={openCourseCheckout}
              onRefreshPaystackPayments={async () => {
                const res = await fetchMyPaystackPayments();
                setMyPaystackPayments(res.payments);
              }}
              onAwardXp={handleAwardXp}
              onOpenAuth={openAuthModal}
              onOpenModule={(courseId, moduleId, setId, quizMode) =>
                openCourseAt(courseId, moduleId, setId ?? null, quizMode ?? null)
              }
            />
          </div>
        )}

        {currentRoute === '/admin' && isAdminUser && (
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 xl:px-12 py-6 sm:py-10 lg:py-12">
            <AdminPortalView
              config={appConfig}
              isAdmin={isAdminUser}
              adminEmail={firebaseUser?.email ?? null}
              adminUid={firebaseUser?.uid ?? null}
              coursePricingMap={coursePricingMap}
              onCoursePricingUpdated={setCoursePricingMap}
              onConfigSaved={setAppConfig}
            />
          </div>
        )}
      </main>

      <SiteFooter
        whatsappUrl={appConfig.whatsappUrl}
        isSignedIn={Boolean(firebaseUser)}
        isAdmin={isAdminUser}
        onNavigate={navigateToRoute}
        onOpenSparks={() => {
          setIsLockedSingleSpark(false);
          setFocusedSparkId(null);
          setSparkModalOpen(true);
        }}
      />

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
          onOpenShareStudio={(spark) => setShareStudioSpark(spark)}
          onGenerateFreshSparks={handleGenerateFreshSparks}
          isGenerating={isGeneratingSparks}
          generationError={sparkGenError}
          whatsappUrl={appConfig.whatsappUrl}
          onActionOpenCourse={() => {
            setSparkModalOpen(false);
            openCourseAt('course06', getCourseById('course06').modules[0].id, null, null);
          }}
          onActionPracticeTest={() => {
            setSparkModalOpen(false);
            openCourseAt('course06', getCourseById('course06').modules[0].id, 'setA', 'practice');
          }}
          onClose={() => {
            setSparkModalOpen(false);
            setIsLockedSingleSpark(false);
            setFocusedSparkId(null);
          }}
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
          onNavigate={navigateToRoute}
          onSelectCourseModule={(courseId, moduleId, setId) =>
            openCourseAt(
              courseId,
              moduleId ?? getCourseById(courseId).modules[0].id,
              setId ?? null,
              setId ? 'practice' : null
            )
          }
          onSelectSpark={(spark) => {
            setFocusedSparkId(spark.id);
            setIsLockedSingleSpark(false);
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
          authPrefill={authPrefill}
          savedSparks={savedSparksList}
          localXp={totalXp}
          onProfileUpdated={(saved) => {
            const wasFirstProfile = !profile;
            setProfile(saved);
            if (wasFirstProfile) {
              void trackTrafficEvent({
                eventType: 'signup_complete',
                path: currentRoute,
                courseId: courseInitialCourseId ?? '',
                isAuthenticated: true,
                skip: isAdminUser,
              });
            }
          }}
          onOpenAdmin={() => {
            setAuthModalOpen(false);
            setAuthPrefill(null);
            navigateToRoute('/admin');
          }}
          onOpenStudentPortal={() => {
            setAuthModalOpen(false);
            setAuthPrefill(null);
            navigateToRoute('/portal');
          }}
          onAuthRefresh={refreshAuthUser}
          onClose={() => {
            setAuthModalOpen(false);
            setAuthPrefill(null);
          }}
        />
      )}

      {checkoutCourseId && (
        <PaystackCheckoutModal
          initialCourseId={checkoutCourseId}
          coursePricingMap={coursePricingMap}
          isSignedIn={Boolean(firebaseUser)}
          studentName={profile?.displayName || firebaseUser?.displayName || ''}
          studentEmail={firebaseUser?.email || ''}
          studentUsername={profile?.username || ''}
          paidCourseIds={paidCourseIds}
          onOpenAuth={openAuthModal}
          onPaymentVerified={(payment) => {
            setMyPaystackPayments((prev) => {
              const without = prev.filter((p) => p.reference !== payment.reference);
              return [payment, ...without];
            });
          }}
          onGuestPaymentVerified={(entry) => {
            setGuestPayments((prev) => {
              const without = prev.filter(
                (item) => item.payment.reference !== entry.payment.reference
              );
              return [entry, ...without];
            });
          }}
          onOpenCourse={(courseId) => {
            setCheckoutCourseId(null);
            openCourseAt(courseId, getCourseById(courseId).modules[0].id, null, null, 'study');
          }}
          onOpenPortal={() => {
            setPortalInitialSection('progress');
            navigateToRoute('/portal');
          }}
          onClose={() => setCheckoutCourseId(null)}
        />
      )}
    </div>
  );
}
