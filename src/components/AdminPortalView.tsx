import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Activity,
  Award,
  BarChart3,
  BookOpen,
  Calendar,
  Camera,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  Copy,
  CreditCard,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  GraduationCap,
  Mail,
  Megaphone,
  MessageCircle,
  MessageSquareQuote,
  Minus,
  Phone,
  PlaySquare,
  Plus,
  Printer,
  Receipt,
  RefreshCw,
  Save,
  Search,
  Shield,
  Star,
  Tag,
  Target,
  Trash2,
  TrendingDown,
  TrendingUp,
  User as UserIcon,
  Users,
  X,
} from 'lucide-react';
import {
  collection,
  doc,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  where,
} from 'firebase/firestore';
import {
  ADMIN_EMAIL,
  auth,
  db,
  handleFirestoreError,
  OperationType,
} from '../lib/firebase';
import { COURSES_CATALOG } from '../data/coursesCatalog';
import {
  buildDefaultCoursePricingMap,
  formatNairaAmount,
  formatStudyModeLabel,
} from '../data/coursePricing';
import {
  fetchAdminPaystackTransactions,
  updateAdminCoursePricing,
  verifyPaystackPayment,
} from '../lib/paystackClient';
import {
  DEFAULT_PROMO_FLYERS,
  FLYER_IMAGE_OPTIONS,
  FLYER_THEMES,
  renderPromoFlyerPng,
  resolveFlyerImageSrc,
} from '../data/promoFlyers';
import {
  downloadPrintableReceiptPng,
  type PrintableReceiptData,
} from '../lib/receiptGenerator';
import {
  compressPassportImageFile,
  deleteStudentTestimonial,
  formatNaira,
  generateReceiptNumber,
  removeModuleVideo,
  removePromoFlyer,
  saveModuleVideo,
  savePromoFlyer,
  saveStudentStudyMeta,
  saveStudentTestimonial,
  seedDefaultPromoFlyers,
  subscribeAllStudentStudyMeta,
  subscribeAllTestimonialsAdmin,
  subscribeModuleVideos,
  subscribePromoFlyers,
  toYouTubeEmbedUrl,
  updateTestimonialCourseAdmin,
} from '../lib/studentTracking';
import { ReceiptPreviewModal } from './ReceiptPreviewModal';
import type {
  AppConfig,
  CourseCatalogItem,
  CourseId,
  CoursePricingRuntimeItem,
  FlyerTheme,
  ModuleVideoRecord,
  PaystackMode,
  PaystackPaymentRecord,
  PromoFlyerRecord,
  PublicStreak,
  ReceiptStatus,
  SiteVisitRecord,
  StudentActivityRecord,
  StudentSex,
  StudentStudyMetaRecord,
  TestimonialRecord,
  TestAttemptRecord,
  TrackScope,
  UserProfile,
} from '../types/academy';

interface AdminPortalViewProps {
  config: AppConfig;
  isAdmin: boolean;
  adminEmail: string | null;
  adminUid: string | null;
  coursePricingMap?: Record<CourseId, CoursePricingRuntimeItem>;
  onCoursePricingUpdated?: (next: Record<CourseId, CoursePricingRuntimeItem>) => void;
  onConfigSaved: (next: AppConfig) => void;
}

type AdminSectionTab =
  | 'overview'
  | 'students'
  | 'pricing'
  | 'paystack'
  | 'scores'
  | 'testimonials'
  | 'videos'
  | 'flyers'
  | 'inquiries'
  | 'traffic';

interface InquiryRow {
  id: string;
  referenceId: string;
  type: 'admission' | 'contact';
  fullName: string;
  email: string;
  phone: string;
  campus: string;
  course: string;
  schedule: string;
  message: string;
  createdAt: string;
}
type StudentFilter = 'all' | 'new7d' | 'active7d' | 'tested';

interface MergedStudentRow {
  uid: string;
  displayName: string;
  username: string;
  email: string;
  activeTrack: TrackScope;
  currentCourseCode: string;
  currentCourseTitle: string;
  currentModuleTitle: string;
  enrolledCourses: string[];
  xp: number;
  currentStreak: number;
  bestStreak: number;
  totalModulesCompleted: number;
  lessonsPerDay: number | null;
  startModule: number | null;
  planStartDate: string;
  learningGoals: string;
  hasFullProfile: boolean;
  visitCount: number;
  officialFullName: string;
  passportPhotoUrl: string;
  sex: StudentSex;
  dateOfBirth: string;
  phone: string;
  address: string;
  studyDuration: string;
  studyAdminNote: string;
  studyDurationUpdatedAtMs: number;
  amountPaidNaira: number;
  receiptNumber: string;
  paymentCourse: string;
  paymentMethod: string;
  paymentDate: string;
  receiptStatus: ReceiptStatus;
  receiptNote: string;
  testimonialCourse: string;
  testimonial: TestimonialRecord | null;
  joinedAtMs: number;
  lastActiveAtMs: number;
  attempts: TestAttemptRecord[];
  testsCount: number;
  gradedTestsCount: number;
  practiceRunsCount: number;
  passedTestsCount: number;
  bestScorePct: number | null;
  avgScorePct: number | null;
  latestScorePct: number | null;
  latestTestTitle: string;
}

const DAY_MS = 24 * 60 * 60 * 1000;

const TRACK_LABELS: Record<TrackScope, string> = {
  all: 'All-Access Mix',
  web: 'Web Engineering',
  ai: 'AI & Prompt Systems',
  design: 'UI/UX & Product',
  cloud: 'Data & Cloud',
};

const TESTIMONIAL_COURSE_PRESETS = [
  ...COURSES_CATALOG.map((c) => `${c.code} · ${c.shortTitle}`),
  'Data Analytics (Excel, SQL, Power BI & Python)',
  'Graphic Design & Digital Content Creation',
  'Full Digital Skills Track',
];

function toMillis(value: unknown): number {
  if (!value) return 0;
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (value instanceof Date) return value.getTime();
  if (typeof value === 'string') {
    const parsed = Date.parse(value);
    return Number.isFinite(parsed) ? parsed : 0;
  }
  if (typeof value === 'object') {
    const maybeTs = value as { toMillis?: () => number; seconds?: number };
    if (typeof maybeTs.toMillis === 'function') {
      return maybeTs.toMillis();
    }
    if (typeof maybeTs.seconds === 'number') {
      return maybeTs.seconds * 1000;
    }
  }
  return 0;
}

function formatDateShort(ms: number): string {
  if (!ms) return '—';
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(ms));
}

function formatDateTimeShort(ms: number): string {
  if (!ms) return '—';
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(ms));
}

function formatRelativeTime(ms: number, nowMs: number): string {
  if (!ms) return '—';
  const diff = Math.max(0, nowMs - ms);
  const mins = Math.floor(diff / 60000);
  if (mins < 2) return 'Just now';
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 14) return `${days}d ago`;
  return formatDateShort(ms);
}

function toDayKey(ms: number): string {
  const d = new Date(ms);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function computeDelta(current: number, previous: number): {
  label: string;
  pct: number | null;
  direction: 'up' | 'down' | 'flat';
} {
  if (previous === 0 && current === 0) {
    return { label: '0 vs prior 7d', pct: 0, direction: 'flat' };
  }
  if (previous === 0 && current > 0) {
    return { label: `+${current} new vs 0 prior 7d`, pct: 100, direction: 'up' };
  }
  const pct = Math.round(((current - previous) / previous) * 100);
  if (pct > 0) {
    return { label: `+${pct}% vs prior 7d`, pct, direction: 'up' };
  }
  if (pct < 0) {
    return { label: `${pct}% vs prior 7d`, pct, direction: 'down' };
  }
  return { label: '0% vs prior 7d', pct: 0, direction: 'flat' };
}

function escapeCsvCell(value: string | number): string {
  const str = String(value ?? '');
  if (/[",\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function AdminPortalView({
  config,
  isAdmin,
  adminEmail,
  adminUid,
  coursePricingMap,
  onCoursePricingUpdated,
  onConfigSaved,
}: AdminPortalViewProps) {
  const isAuthorizedAdmin =
    isAdmin &&
    Boolean(adminEmail) &&
    adminEmail!.toLowerCase() === ADMIN_EMAIL.toLowerCase();

  const [sectionTab, setSectionTab] = useState<AdminSectionTab>('overview');
  const [usersList, setUsersList] = useState<UserProfile[]>([]);
  const [activitiesList, setActivitiesList] = useState<StudentActivityRecord[]>([]);
  const [streaksList, setStreaksList] = useState<Array<PublicStreak & { updatedAt?: unknown }>>([]);
  const [attemptsList, setAttemptsList] = useState<TestAttemptRecord[]>([]);
  const [visitsList, setVisitsList] = useState<SiteVisitRecord[]>([]);
  const [listenerErrors, setListenerErrors] = useState<string[]>([]);
  const [loadingData, setLoadingData] = useState(true);

  const [studentSearch, setStudentSearch] = useState('');
  const [studentFilter, setStudentFilter] = useState<StudentFilter>('all');
  const [studyMetaByUid, setStudyMetaByUid] = useState<Record<string, StudentStudyMetaRecord>>({});
  const [testimonialsByUid, setTestimonialsByUid] = useState<Record<string, TestimonialRecord>>({});
  const [selectedProfileUid, setSelectedProfileUid] = useState<string | null>(null);
  const [fullNameInput, setFullNameInput] = useState('');
  const [passportInput, setPassportInput] = useState('');
  const [sexInput, setSexInput] = useState<StudentSex>('');
  const [dobInput, setDobInput] = useState('');
  const [phoneInput, setPhoneInput] = useState('');
  const [addressInput, setAddressInput] = useState('');
  const [durationInput, setDurationInput] = useState('');
  const [adminNoteInput, setAdminNoteInput] = useState('');
  const [amountPaidInput, setAmountPaidInput] = useState('0');
  const [receiptNumberInput, setReceiptNumberInput] = useState('');
  const [paymentCourseInput, setPaymentCourseInput] = useState('');
  const [paymentMethodInput, setPaymentMethodInput] = useState('Bank Transfer');
  const [paymentDateInput, setPaymentDateInput] = useState('');
  const [receiptStatusInput, setReceiptStatusInput] = useState<ReceiptStatus>('pending');
  const [receiptNoteInput, setReceiptNoteInput] = useState('');
  const [adminReceiptPreviewOpen, setAdminReceiptPreviewOpen] = useState(false);
  const [passportProcessing, setPassportProcessing] = useState(false);
  const [durationSaving, setDurationSaving] = useState(false);
  const [durationNotice, setDurationNotice] = useState('');
  const [durationError, setDurationError] = useState('');
  const [testimonialModBusy, setTestimonialModBusy] = useState(false);
  const [testimonialCourseInput, setTestimonialCourseInput] = useState('');
  const [testimonialCourseDrafts, setTestimonialCourseDrafts] = useState<Record<string, string>>(
    {}
  );
  const [testimonialModNotice, setTestimonialModNotice] = useState('');
  const [testimonialModError, setTestimonialModError] = useState('');
  const [testimonialSearch, setTestimonialSearch] = useState('');
  const [testimonialStatusFilter, setTestimonialStatusFilter] = useState<
    'all' | 'published' | 'hidden'
  >('all');
  const [confirmDeleteTestimonialUid, setConfirmDeleteTestimonialUid] = useState<string | null>(
    null
  );

  const [scoreSearch, setScoreSearch] = useState('');
  const [moduleFilter, setModuleFilter] = useState<string>('all');
  const [setFilter, setSetFilter] = useState<'all' | 'setA' | 'setB'>('all');
  const [modeFilter, setModeFilter] = useState<'all' | 'exam' | 'practice'>('all');
  const [outcomeFilter, setOutcomeFilter] = useState<'all' | 'passed' | 'review'>('all');

  const [announcement, setAnnouncement] = useState(config.announcement);
  const [whatsappUrl, setWhatsappUrl] = useState(config.whatsappUrl);
  const [cohortBannerTitle, setCohortBannerTitle] = useState(config.cohortBannerTitle);
  const [cohortBannerSubtitle, setCohortBannerSubtitle] = useState(config.cohortBannerSubtitle);
  const [activeLearnersBaseline, setActiveLearnersBaseline] = useState(
    config.activeLearnersBaseline
  );
  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState('');

  // Class Videos (YouTube) Manager State
  const [moduleVideos, setModuleVideos] = useState<Record<string, ModuleVideoRecord>>({});
  const [videoCourseId, setVideoCourseId] = useState<CourseCatalogItem['id']>('course01');
  const [videoModuleId, setVideoModuleId] = useState<string>('course01-mod-1');
  const [videoUrlInput, setVideoUrlInput] = useState('');
  const [videoTitleInput, setVideoTitleInput] = useState('');
  const [videoSaving, setVideoSaving] = useState(false);
  const [videoNotice, setVideoNotice] = useState('');
  const [videoError, setVideoError] = useState('');

  // Promotions & Flyers Manager State
  const [promoFlyers, setPromoFlyers] = useState<PromoFlyerRecord[]>(DEFAULT_PROMO_FLYERS);
  const [selectedFlyerId, setSelectedFlyerId] = useState<string>(DEFAULT_PROMO_FLYERS[0].flyerId);
  const [flyerKicker, setFlyerKicker] = useState<string>(DEFAULT_PROMO_FLYERS[0].kicker);
  const [flyerTitle, setFlyerTitle] = useState<string>(DEFAULT_PROMO_FLYERS[0].title);
  const [flyerBody, setFlyerBody] = useState<string>(DEFAULT_PROMO_FLYERS[0].body);
  const [flyerCtaLabel, setFlyerCtaLabel] = useState<string>(DEFAULT_PROMO_FLYERS[0].ctaLabel);
  const [flyerImageUrl, setFlyerImageUrl] = useState<string>(DEFAULT_PROMO_FLYERS[0].imageUrl);
  const [flyerTheme, setFlyerTheme] = useState<FlyerTheme>(DEFAULT_PROMO_FLYERS[0].theme);
  const [flyerPublished, setFlyerPublished] = useState<boolean>(DEFAULT_PROMO_FLYERS[0].isPublished);
  const [flyerSortOrder, setFlyerSortOrder] = useState<number>(DEFAULT_PROMO_FLYERS[0].sortOrder);
  const [flyerSaving, setFlyerSaving] = useState(false);
  const [flyerNotice, setFlyerNotice] = useState('');
  const [flyerError, setFlyerError] = useState('');
  const [flyerCopied, setFlyerCopied] = useState(false);
  const [flyerPreviewUrl, setFlyerPreviewUrl] = useState('');
  const flyerCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const autoSeedAttemptedRef = useRef(false);

  const [inquiriesList, setInquiriesList] = useState<InquiryRow[]>([]);
  const [inquiriesLoading, setInquiriesLoading] = useState(false);
  const [inquiriesError, setInquiriesError] = useState('');

  // Paystack Transactions Ledger State
  const [paystackTransactions, setPaystackTransactions] = useState<PaystackPaymentRecord[]>([]);
  const [paystackMode, setPaystackMode] = useState<PaystackMode>('unconfigured');
  const [paystackConfigured, setPaystackConfigured] = useState(false);
  const [paystackRevenueNaira, setPaystackRevenueNaira] = useState(0);
  const [paystackLoading, setPaystackLoading] = useState(false);
  const [paystackError, setPaystackError] = useState('');
  const [paystackNotice, setPaystackNotice] = useState('');
  const [manualVerifyRef, setManualVerifyRef] = useState('');
  const [verifyingRefBusy, setVerifyingRefBusy] = useState(false);
  const [syncingTxRef, setSyncingTxRef] = useState<string | null>(null);

  // Course Pricing & Free/Paid Toggle State
  const effectivePricingMap = useMemo(
    () => coursePricingMap ?? buildDefaultCoursePricingMap(),
    [coursePricingMap]
  );
  const [pricingDraftTuition, setPricingDraftTuition] = useState<Record<string, string>>({});
  const [pricingBusyCourseId, setPricingBusyCourseId] = useState<CourseId | null>(null);
  const [pricingNotice, setPricingNotice] = useState('');
  const [pricingError, setPricingError] = useState('');

  useEffect(() => {
    setAnnouncement(config.announcement);
    setWhatsappUrl(config.whatsappUrl);
    setCohortBannerTitle(config.cohortBannerTitle);
    setCohortBannerSubtitle(config.cohortBannerSubtitle);
    setActiveLearnersBaseline(config.activeLearnersBaseline);
  }, [config]);

  const handleSaveCoursePricing = async (
    courseId: CourseId,
    nextIsFree: boolean,
    rawTuitionStr?: string
  ) => {
    if (!isAuthorizedAdmin) return;
    const currentItem = effectivePricingMap[courseId];
    const parsed = Math.round(
      Number((rawTuitionStr ?? pricingDraftTuition[courseId] ?? String(currentItem.fullTuitionNaira)).replace(/,/g, '').trim())
    );
    if (!nextIsFree && (!Number.isFinite(parsed) || parsed < 100)) {
      setPricingError('Please enter a valid tuition amount (at least ₦100).');
      setPricingNotice('');
      return;
    }

    setPricingBusyCourseId(courseId);
    setPricingError('');
    setPricingNotice('');
    try {
      const tuitionToSend =
        Number.isFinite(parsed) && parsed >= 100 ? parsed : currentItem.fullTuitionNaira;

      await setDoc(doc(db, 'coursePricing', courseId), {
        courseId,
        isFree: nextIsFree,
        fullTuitionNaira: tuitionToSend,
        updatedBy: adminEmail || adminUid || ADMIN_EMAIL,
        updatedAt: serverTimestamp(),
      });

      const updatedItem: CoursePricingRuntimeItem = {
        ...currentItem,
        isFree: nextIsFree,
        fullTuitionNaira: tuitionToSend,
      };
      const nextMap: Record<CourseId, CoursePricingRuntimeItem> = {
        ...effectivePricingMap,
        [courseId]: updatedItem,
      };
      onCoursePricingUpdated?.(nextMap);

      // Best-effort sync to Express local override cache if running on Node/AI Studio
      void updateAdminCoursePricing(courseId, {
        isFree: nextIsFree,
        fullTuitionNaira: tuitionToSend,
      }).catch(() => {
        // Firestore already persisted the live pricing across all deployments
      });

      setPricingDraftTuition((prev) => {
        const next = { ...prev };
        delete next[courseId];
        return next;
      });
      setPricingNotice(
        updatedItem.isFree
          ? `${updatedItem.code} (${updatedItem.shortTitle}) is now FREE & Open Access.`
          : `${updatedItem.code} (${updatedItem.shortTitle}) is set to Paid · ${formatNairaAmount(updatedItem.fullTuitionNaira)}.`
      );
    } catch (err) {
      setPricingError(
        err instanceof Error ? err.message : 'Could not update course pricing.'
      );
    } finally {
      setPricingBusyCourseId(null);
    }
  };

  const loadPaystackTransactions = async () => {
    const user = auth.currentUser;
    if (!user || !isAuthorizedAdmin) return;
    setPaystackLoading(true);
    setPaystackError('');
    try {
      const data = await fetchAdminPaystackTransactions();
      setPaystackTransactions(data.transactions);
      setPaystackMode(data.mode);
      setPaystackConfigured(data.configured);
      setPaystackRevenueNaira(data.totalRevenueNaira);
      if (data.paystackError) {
        setPaystackError(data.paystackError);
      }
    } catch (err) {
      setPaystackError(
        err instanceof Error ? err.message : 'Could not load Paystack transactions.'
      );
    } finally {
      setPaystackLoading(false);
    }
  };

  const handleManualVerifyPaystackRef = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanRef = manualVerifyRef.trim();
    if (!cleanRef) return;
    setVerifyingRefBusy(true);
    setPaystackError('');
    setPaystackNotice('');
    try {
      const verified = await verifyPaystackPayment(cleanRef);
      setManualVerifyRef('');
      setPaystackNotice(
        `Verified Paystack ref ${verified.reference} (${formatNairaAmount(verified.amountNaira)} · ${verified.courseCode}).`
      );
      await loadPaystackTransactions();
    } catch (err) {
      setPaystackError(
        err instanceof Error ? err.message : 'Paystack transaction verification failed.'
      );
    } finally {
      setVerifyingRefBusy(false);
    }
  };

  const handleSyncPaystackToStudent = async (tx: PaystackPaymentRecord) => {
    if (!adminUid || !tx.uid) {
      setPaystackError('This transaction does not have a student account UID linked yet.');
      return;
    }
    setSyncingTxRef(tx.reference);
    setPaystackError('');
    setPaystackNotice('');
    try {
      const existing = studyMetaByUid[tx.uid];
      await saveStudentStudyMeta({
        uid: tx.uid,
        fullName: existing?.fullName || tx.studentName || 'Student',
        passportPhotoUrl: existing?.passportPhotoUrl || '',
        sex: existing?.sex || '',
        dateOfBirth: existing?.dateOfBirth || '',
        phone: existing?.phone || tx.phone || '',
        address: existing?.address || '',
        studyDuration: existing?.studyDuration || formatStudyModeLabel(tx.studyMode),
        adminNote: existing?.adminNote || '',
        amountPaidNaira: tx.amountNaira,
        receiptNumber: tx.receiptNumber || generateReceiptNumber(tx.uid),
        paymentCourse: `${tx.courseCode} · ${tx.courseTitle}`,
        paymentMethod: `Paystack${tx.channel ? ` (${tx.channel})` : ''}${
          tx.mode === 'test' ? ' · Test' : ''
        }`,
        paymentDate: (tx.paidAt || new Date().toISOString()).slice(0, 10),
        receiptStatus: 'processed',
        receiptNote: `Paystack Ref: ${tx.reference} · ${
          tx.paymentPlan === 'deposit50' ? '50% Seat Deposit' : 'Full Tuition'
        } (${formatStudyModeLabel(tx.studyMode)})`,
        testimonialCourse:
          existing?.testimonialCourse || `${tx.courseCode} · ${tx.courseTitle}`,
        adminUid,
      });
      setPaystackNotice(
        `Synced ${formatNairaAmount(tx.amountNaira)} receipt (${tx.receiptNumber}) to ${
          tx.studentName || tx.studentEmail
        }.`
      );
    } catch (err) {
      setPaystackError(
        err instanceof Error ? err.message : 'Could not sync receipt to student record.'
      );
    } finally {
      setSyncingTxRef(null);
    }
  };

  const loadInquiries = async () => {
    const user = auth.currentUser;
    if (!user || !isAuthorizedAdmin) return;
    setInquiriesLoading(true);
    setInquiriesError('');
    try {
      const idToken = await user.getIdToken();
      const resp = await fetch('/api/inquiries', {
        headers: {
          Authorization: `Bearer ${idToken}`,
        },
      });
      if (!resp.ok) {
        const errBody = (await resp.json().catch(() => ({}))) as { error?: string };
        setInquiriesError(errBody.error || 'Could not load inquiry submissions.');
        return;
      }
      const data = (await resp.json()) as { inquiries?: InquiryRow[] };
      setInquiriesList(Array.isArray(data.inquiries) ? data.inquiries : []);
    } catch {
      setInquiriesError('Network error loading admission and contact inquiries.');
    } finally {
      setInquiriesLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthorizedAdmin) {
      void loadInquiries();
      void loadPaystackTransactions();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthorizedAdmin]);

  useEffect(() => {
    if (!isAuthorizedAdmin) return;
    setLoadingData(true);
    setListenerErrors([]);

    let usersLoaded = false;
    let activityLoaded = false;
    let streaksLoaded = false;
    let attemptsLoaded = false;
    let visitsLoaded = false;
    const checkDone = () => {
      if (usersLoaded && activityLoaded && streaksLoaded && attemptsLoaded && visitsLoaded) {
        setLoadingData(false);
      }
    };

    const recordError = (label: string, err: unknown) => {
      const msg = err instanceof Error ? err.message : String(err);
      setListenerErrors((prev) => {
        const entry = `${label}: ${msg}`;
        return prev.includes(entry) ? prev : [...prev, entry];
      });
    };

    const unsubUsers = onSnapshot(
      query(collection(db, 'users'), limit(500)),
      (snap) => {
        const rows: UserProfile[] = [];
        snap.forEach((docSnap) => rows.push(docSnap.data() as UserProfile));
        setUsersList(rows);
        usersLoaded = true;
        checkDone();
      },
      (err) => {
        usersLoaded = true;
        checkDone();
        recordError('users', err);
      }
    );

    const unsubActivity = onSnapshot(
      query(collection(db, 'studentActivity'), limit(500)),
      (snap) => {
        const rows: StudentActivityRecord[] = [];
        snap.forEach((docSnap) => rows.push(docSnap.data() as StudentActivityRecord));
        setActivitiesList(rows);
        activityLoaded = true;
        checkDone();
      },
      (err) => {
        activityLoaded = true;
        checkDone();
        recordError('studentActivity', err);
      }
    );

    const unsubStreaks = onSnapshot(
      query(
        collection(db, 'publicStreaks'),
        where('xp', '>=', 0),
        orderBy('xp', 'desc'),
        limit(500)
      ),
      (snap) => {
        const rows: Array<PublicStreak & { updatedAt?: unknown }> = [];
        snap.forEach((docSnap) =>
          rows.push(docSnap.data() as PublicStreak & { updatedAt?: unknown })
        );
        setStreaksList(rows);
        streaksLoaded = true;
        checkDone();
      },
      (err) => {
        streaksLoaded = true;
        checkDone();
        recordError('publicStreaks', err);
      }
    );

    const unsubAttempts = onSnapshot(
      query(collection(db, 'testAttempts'), orderBy('submittedAt', 'desc'), limit(500)),
      (snap) => {
        const rows: TestAttemptRecord[] = [];
        snap.forEach((docSnap) => rows.push(docSnap.data() as TestAttemptRecord));
        setAttemptsList(rows);
        attemptsLoaded = true;
        checkDone();
      },
      (err) => {
        attemptsLoaded = true;
        checkDone();
        recordError('testAttempts', err);
      }
    );

    const unsubVisits = onSnapshot(
      query(collection(db, 'siteVisits'), orderBy('visitedAt', 'desc'), limit(500)),
      (snap) => {
        const rows: SiteVisitRecord[] = [];
        snap.forEach((docSnap) => rows.push(docSnap.data() as SiteVisitRecord));
        setVisitsList(rows);
        visitsLoaded = true;
        checkDone();
      },
      (err) => {
        visitsLoaded = true;
        checkDone();
        recordError('siteVisits', err);
      }
    );

    const unsubModuleVideos = subscribeModuleVideos(
      (videosMap) => {
        setModuleVideos(videosMap);
      },
      (err) => {
        recordError('moduleVideos', err);
      }
    );

    const unsubPromoFlyers = subscribePromoFlyers(
      true,
      (cloudFlyers) => {
        if (cloudFlyers.length > 0) {
          setPromoFlyers(cloudFlyers);
          return;
        }
        if (adminUid && !autoSeedAttemptedRef.current) {
          autoSeedAttemptedRef.current = true;
          let wasCleared = false;
          try {
            wasCleared = localStorage.getItem('intech_flyers_manual_clear_v1') === '1';
          } catch {
            // Ignore storage errors
          }
          if (!wasCleared) {
            void seedDefaultPromoFlyers(DEFAULT_PROMO_FLYERS, adminUid).catch((err) => {
              recordError('promoFlyers', err);
            });
          }
        }
      },
      (err) => {
        recordError('promoFlyers', err);
      }
    );

    const unsubStudyMeta = subscribeAllStudentStudyMeta(
      (metaMap) => {
        setStudyMetaByUid(metaMap);
      },
      (err) => {
        recordError('studentStudyMeta', err);
      }
    );

    const unsubTestimonials = subscribeAllTestimonialsAdmin(
      (testMap) => {
        setTestimonialsByUid(testMap);
      },
      (err) => {
        recordError('testimonials', err);
      }
    );

    return () => {
      unsubUsers();
      unsubActivity();
      unsubStreaks();
      unsubAttempts();
      unsubVisits();
      unsubModuleVideos();
      unsubPromoFlyers();
      unsubStudyMeta();
      unsubTestimonials();
    };
  }, [isAuthorizedAdmin, adminUid]);

  useEffect(() => {
    const canvas = flyerCanvasRef.current;
    if (!canvas) return;
    let cancelled = false;
    void renderPromoFlyerPng(canvas, {
      kicker: flyerKicker,
      title: flyerTitle,
      body: flyerBody,
      ctaLabel: flyerCtaLabel,
      imageUrl: flyerImageUrl,
      theme: flyerTheme,
    }).then((dataUrl) => {
      if (!cancelled && dataUrl) {
        setFlyerPreviewUrl(dataUrl);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [flyerKicker, flyerTitle, flyerBody, flyerCtaLabel, flyerImageUrl, flyerTheme, sectionTab]);

  const nowMs = Date.now();
  const sevenDaysAgoMs = nowMs - 7 * DAY_MS;
  const fourteenDaysAgoMs = nowMs - 14 * DAY_MS;

  const isExcludedAdminRecord = (uid?: string | null, email?: string | null) => {
    if (adminUid && uid === adminUid) return true;
    if (email && email.toLowerCase() === ADMIN_EMAIL.toLowerCase()) return true;
    return false;
  };

  const studentAttempts = useMemo(
    () =>
      attemptsList.filter(
        (a) => !isExcludedAdminRecord(a.uid, a.studentEmail)
      ),
    [attemptsList, adminUid]
  );

  const studentVisits = useMemo(
    () =>
      visitsList.filter(
        (v) => v.uid !== adminUid && v.path !== '/admin'
      ),
    [visitsList, adminUid]
  );

  const mergedStudents = useMemo<MergedStudentRow[]>(() => {
    const map = new Map<string, MergedStudentRow>();

    const attemptsByUid = new Map<string, TestAttemptRecord[]>();
    for (const att of studentAttempts) {
      const list = attemptsByUid.get(att.uid) ?? [];
      list.push(att);
      attemptsByUid.set(att.uid, list);
    }

    const visitsByUid = new Map<string, { firstMs: number; lastMs: number; count: number }>();
    for (const visit of studentVisits) {
      if (!visit.uid || isExcludedAdminRecord(visit.uid, null)) continue;
      const ms = toMillis(visit.visitedAt);
      const prev = visitsByUid.get(visit.uid);
      if (!prev) {
        visitsByUid.set(visit.uid, { firstMs: ms, lastMs: ms, count: 1 });
      } else {
        visitsByUid.set(visit.uid, {
          firstMs: prev.firstMs && ms ? Math.min(prev.firstMs, ms) : prev.firstMs || ms,
          lastMs: Math.max(prev.lastMs, ms),
          count: prev.count + 1,
        });
      }
    }

    for (const u of usersList) {
      if (isExcludedAdminRecord(u.uid, u.email)) continue;
      const joinedMs = toMillis(u.createdAt);
      const updatedMs = toMillis(u.updatedAt);
      map.set(u.uid, {
        uid: u.uid,
        displayName: u.displayName || u.username || u.email || 'Student',
        username: u.username || '',
        email: u.email || '',
        activeTrack: u.trackScope || 'all',
        currentCourseCode: 'COURSE 01',
        currentCourseTitle: 'Introduction to Computer, Windows OS & MS-Office Software',
        currentModuleTitle: 'Module I: Basic of Computer',
        enrolledCourses: ['COURSE 01: Introduction to Computer, Windows OS & MS-Office Software'],
        xp: u.xp || 0,
        currentStreak: u.currentStreak || 0,
        bestStreak: u.bestStreak || 0,
        totalModulesCompleted: u.totalModulesCompleted || 0,
        lessonsPerDay: typeof u.lessonsPerDay === 'number' ? u.lessonsPerDay : null,
        startModule: typeof u.startModule === 'number' ? u.startModule : null,
        planStartDate: u.planStartDate || '',
        learningGoals: u.learningGoals || '',
        hasFullProfile: true,
        visitCount: visitsByUid.get(u.uid)?.count ?? 0,
        officialFullName: '',
        passportPhotoUrl: '',
        sex: '',
        dateOfBirth: '',
        phone: '',
        address: '',
        studyDuration: '',
        studyAdminNote: '',
        studyDurationUpdatedAtMs: 0,
        amountPaidNaira: 0,
        receiptNumber: '',
        paymentCourse: '',
        paymentMethod: '',
        paymentDate: '',
        receiptStatus: 'pending',
        receiptNote: '',
        testimonialCourse: '',
        testimonial: null,
        joinedAtMs: joinedMs,
        lastActiveAtMs: updatedMs || joinedMs,
        attempts: [],
        testsCount: 0,
        gradedTestsCount: 0,
        practiceRunsCount: 0,
        passedTestsCount: 0,
        bestScorePct: null,
        avgScorePct: null,
        latestScorePct: null,
        latestTestTitle: '',
      });
    }

    for (const act of activitiesList) {
      if (isExcludedAdminRecord(act.uid, act.email)) continue;
      const existing = map.get(act.uid);
      const actCreatedMs = toMillis(act.createdAt);
      const actLastMs = toMillis(act.lastActiveAt);

      if (existing) {
        existing.displayName = act.displayName || existing.displayName;
        existing.email = act.email || existing.email;
        existing.username = act.username || existing.username;
        existing.activeTrack = act.activeTrack || existing.activeTrack;
        existing.currentCourseCode = act.currentCourseCode || existing.currentCourseCode;
        existing.currentCourseTitle = act.currentCourseTitle || existing.currentCourseTitle;
        existing.currentModuleTitle = act.currentModuleTitle || existing.currentModuleTitle;
        if (Array.isArray(act.enrolledCourses) && act.enrolledCourses.length > 0) {
          existing.enrolledCourses = Array.from(
            new Set([...act.enrolledCourses, ...existing.enrolledCourses])
          );
        }
        existing.joinedAtMs =
          existing.joinedAtMs && actCreatedMs
            ? Math.min(existing.joinedAtMs, actCreatedMs)
            : existing.joinedAtMs || actCreatedMs;
        existing.lastActiveAtMs = Math.max(existing.lastActiveAtMs, actLastMs);
        existing.testsCount = Math.max(existing.testsCount, act.testsCompletedCount || 0);
        if (act.latestTestTitle) {
          existing.latestScorePct = act.latestTestScorePct;
          existing.latestTestTitle = act.latestTestTitle;
        }
      } else {
        map.set(act.uid, {
          uid: act.uid,
          displayName: act.displayName || act.email || 'Student',
          username: act.username || '',
          email: act.email || '',
          activeTrack: act.activeTrack || 'all',
          currentCourseCode: act.currentCourseCode || 'COURSE 01',
          currentCourseTitle:
            act.currentCourseTitle ||
            'Introduction to Computer, Windows OS & MS-Office Software',
          currentModuleTitle: act.currentModuleTitle || 'Module I: Basic of Computer',
          enrolledCourses:
            Array.isArray(act.enrolledCourses) && act.enrolledCourses.length > 0
              ? act.enrolledCourses
              : ['COURSE 01: Introduction to Computer, Windows OS & MS-Office Software'],
          xp: 0,
          currentStreak: 0,
          bestStreak: 0,
          totalModulesCompleted: 0,
          lessonsPerDay: null,
          startModule: null,
          planStartDate: '',
          learningGoals: '',
          hasFullProfile: false,
          visitCount: visitsByUid.get(act.uid)?.count ?? 0,
          officialFullName: '',
          passportPhotoUrl: '',
          sex: '',
          dateOfBirth: '',
          phone: '',
          address: '',
          studyDuration: '',
          studyAdminNote: '',
          studyDurationUpdatedAtMs: 0,
          amountPaidNaira: 0,
          receiptNumber: '',
          paymentCourse: '',
          paymentMethod: '',
          paymentDate: '',
          receiptStatus: 'pending',
          receiptNote: '',
          testimonialCourse: '',
          testimonial: null,
          joinedAtMs: actCreatedMs,
          lastActiveAtMs: actLastMs || actCreatedMs,
          attempts: [],
          testsCount: act.testsCompletedCount || 0,
          gradedTestsCount: 0,
          practiceRunsCount: 0,
          passedTestsCount: 0,
          bestScorePct: null,
          avgScorePct: null,
          latestScorePct: act.latestTestTitle ? act.latestTestScorePct : null,
          latestTestTitle: act.latestTestTitle || '',
        });
      }
    }

    for (const streak of streaksList) {
      if (isExcludedAdminRecord(streak.uid, null)) continue;
      const existing = map.get(streak.uid);
      const streakUpdatedMs = toMillis(streak.updatedAt);
      if (existing) {
        existing.username = existing.username || streak.username || '';
        existing.displayName = existing.displayName || streak.displayName || 'Student';
        existing.xp = Math.max(existing.xp, streak.xp || 0);
        existing.currentStreak = Math.max(existing.currentStreak, streak.currentStreak || 0);
        existing.bestStreak = Math.max(existing.bestStreak, streak.bestStreak || 0);
        existing.totalModulesCompleted = Math.max(
          existing.totalModulesCompleted,
          streak.totalModulesCompleted || 0
        );
        existing.lastActiveAtMs = Math.max(existing.lastActiveAtMs, streakUpdatedMs);
      } else {
        map.set(streak.uid, {
          uid: streak.uid,
          displayName: streak.displayName || streak.username || 'Student',
          username: streak.username || '',
          email: '',
          activeTrack: streak.trackScope || 'all',
          currentCourseCode: 'COURSE 01',
          currentCourseTitle: 'Introduction to Computer, Windows OS & MS-Office Software',
          currentModuleTitle: 'Module I: Basic of Computer',
          enrolledCourses: ['COURSE 01: Introduction to Computer, Windows OS & MS-Office Software'],
          xp: streak.xp || 0,
          currentStreak: streak.currentStreak || 0,
          bestStreak: streak.bestStreak || 0,
          totalModulesCompleted: streak.totalModulesCompleted || 0,
          lessonsPerDay: null,
          startModule: null,
          planStartDate: '',
          learningGoals: '',
          hasFullProfile: false,
          visitCount: visitsByUid.get(streak.uid)?.count ?? 0,
          officialFullName: '',
          passportPhotoUrl: '',
          sex: '',
          dateOfBirth: '',
          phone: '',
          address: '',
          studyDuration: '',
          studyAdminNote: '',
          studyDurationUpdatedAtMs: 0,
          amountPaidNaira: 0,
          receiptNumber: '',
          paymentCourse: '',
          paymentMethod: '',
          paymentDate: '',
          receiptStatus: 'pending',
          receiptNote: '',
          testimonialCourse: '',
          testimonial: null,
          joinedAtMs: streakUpdatedMs,
          lastActiveAtMs: streakUpdatedMs,
          attempts: [],
          testsCount: 0,
          gradedTestsCount: 0,
          practiceRunsCount: 0,
          passedTestsCount: 0,
          bestScorePct: null,
          avgScorePct: null,
          latestScorePct: null,
          latestTestTitle: '',
        });
      }
    }

    for (const [uid, uidAttempts] of attemptsByUid.entries()) {
      const sorted = [...uidAttempts].sort(
        (a, b) => toMillis(b.submittedAt) - toMillis(a.submittedAt)
      );
      const avg = Math.round(
        sorted.reduce((sum, item) => sum + item.percentage, 0) / sorted.length
      );
      const best = Math.max(...sorted.map((item) => item.percentage));
      const gradedCount = sorted.filter((item) => item.mode === 'exam').length;
      const practiceCount = sorted.filter((item) => item.mode === 'practice').length;
      const passedCount = sorted.filter((item) => item.passed).length;
      const attemptCourseLabels = Array.from(
        new Set(sorted.map((item) => `${item.courseCode}: ${item.courseTitle}`))
      );
      const latest = sorted[0];
      const latestMs = toMillis(latest?.submittedAt);
      const existing = map.get(uid);

      if (existing) {
        existing.attempts = sorted;
        existing.testsCount = Math.max(existing.testsCount, sorted.length);
        existing.gradedTestsCount = gradedCount;
        existing.practiceRunsCount = practiceCount;
        existing.passedTestsCount = passedCount;
        existing.bestScorePct = best;
        existing.avgScorePct = avg;
        existing.latestScorePct = latest?.percentage ?? existing.latestScorePct;
        existing.latestTestTitle = latest
          ? `${latest.moduleTitle} (${latest.setId === 'setA' ? 'Set A' : 'Set B'})`
          : existing.latestTestTitle;
        existing.lastActiveAtMs = Math.max(existing.lastActiveAtMs, latestMs);
        existing.enrolledCourses = Array.from(
          new Set([...existing.enrolledCourses, ...attemptCourseLabels])
        );
      } else if (latest) {
        map.set(uid, {
          uid,
          displayName: latest.studentName || 'Student',
          username: latest.username || '',
          email: latest.studentEmail || '',
          activeTrack: 'all',
          currentCourseCode: latest.courseCode,
          currentCourseTitle: latest.courseTitle,
          currentModuleTitle: latest.moduleTitle,
          enrolledCourses: attemptCourseLabels,
          xp: 0,
          currentStreak: 0,
          bestStreak: 0,
          totalModulesCompleted: 0,
          lessonsPerDay: null,
          startModule: null,
          planStartDate: '',
          learningGoals: '',
          hasFullProfile: false,
          visitCount: visitsByUid.get(uid)?.count ?? 0,
          officialFullName: '',
          passportPhotoUrl: '',
          sex: '',
          dateOfBirth: '',
          phone: '',
          address: '',
          studyDuration: '',
          studyAdminNote: '',
          studyDurationUpdatedAtMs: 0,
          amountPaidNaira: 0,
          receiptNumber: '',
          paymentCourse: '',
          paymentMethod: '',
          paymentDate: '',
          receiptStatus: 'pending',
          receiptNote: '',
          testimonialCourse: '',
          testimonial: null,
          joinedAtMs: latestMs,
          lastActiveAtMs: latestMs,
          attempts: sorted,
          testsCount: sorted.length,
          gradedTestsCount: gradedCount,
          practiceRunsCount: practiceCount,
          passedTestsCount: passedCount,
          bestScorePct: best,
          avgScorePct: avg,
          latestScorePct: latest.percentage,
          latestTestTitle: `${latest.moduleTitle} (${latest.setId === 'setA' ? 'Set A' : 'Set B'})`,
        });
      }
    }

    // Fallback for any signed-in student who visited before profile/activity synced
    for (const [uid, times] of visitsByUid.entries()) {
      if (map.has(uid)) continue;
      map.set(uid, {
        uid,
        displayName: `Signed-In Learner (${uid.slice(0, 6)})`,
        username: '',
        email: 'Pending profile setup',
        activeTrack: 'all',
        currentCourseCode: 'COURSE 01',
        currentCourseTitle: 'Introduction to Computer, Windows OS & MS-Office Software',
        currentModuleTitle: 'Module I: Basic of Computer',
        enrolledCourses: ['COURSE 01: Introduction to Computer, Windows OS & MS-Office Software'],
        xp: 0,
        currentStreak: 0,
        bestStreak: 0,
        totalModulesCompleted: 0,
        lessonsPerDay: null,
        startModule: null,
        planStartDate: '',
        learningGoals: '',
        hasFullProfile: false,
        visitCount: times.count,
        officialFullName: '',
        passportPhotoUrl: '',
        sex: '',
        dateOfBirth: '',
        phone: '',
        address: '',
        studyDuration: '',
        studyAdminNote: '',
        studyDurationUpdatedAtMs: 0,
        amountPaidNaira: 0,
        receiptNumber: '',
        paymentCourse: '',
        paymentMethod: '',
        paymentDate: '',
        receiptStatus: 'pending',
        receiptNote: '',
        testimonialCourse: '',
        testimonial: null,
        joinedAtMs: times.firstMs,
        lastActiveAtMs: times.lastMs || times.firstMs,
        attempts: [],
        testsCount: 0,
        gradedTestsCount: 0,
        practiceRunsCount: 0,
        passedTestsCount: 0,
        bestScorePct: null,
        avgScorePct: null,
        latestScorePct: null,
        latestTestTitle: '',
      });
    }

    for (const row of map.values()) {
      const meta = studyMetaByUid[row.uid];
      if (meta) {
        row.officialFullName = meta.fullName || '';
        if (meta.fullName) {
          row.displayName = meta.fullName;
        }
        row.passportPhotoUrl = meta.passportPhotoUrl || '';
        row.sex = meta.sex || '';
        row.dateOfBirth = meta.dateOfBirth || '';
        row.phone = meta.phone || '';
        row.address = meta.address || '';
        row.studyDuration = meta.studyDuration || '';
        row.studyAdminNote = meta.adminNote || '';
        row.studyDurationUpdatedAtMs = toMillis(meta.updatedAt);
        row.amountPaidNaira = meta.amountPaidNaira ?? 0;
        row.receiptNumber = meta.receiptNumber || '';
        row.paymentCourse = meta.paymentCourse || '';
        row.paymentMethod = meta.paymentMethod || '';
        row.paymentDate = meta.paymentDate || '';
        row.receiptStatus = meta.receiptStatus || 'pending';
        row.receiptNote = meta.receiptNote || '';
        row.testimonialCourse = meta.testimonialCourse || '';
      }
      row.testimonial = testimonialsByUid[row.uid] ?? null;
    }

    return Array.from(map.values()).sort(
      (a, b) => b.lastActiveAtMs - a.lastActiveAtMs || b.joinedAtMs - a.joinedAtMs
    );
  }, [usersList, activitiesList, streaksList, studentAttempts, studentVisits, studyMetaByUid, testimonialsByUid, adminUid]);

  const studentLookupByUid = useMemo(() => {
    const map = new Map<string, MergedStudentRow>();
    for (const s of mergedStudents) map.set(s.uid, s);
    return map;
  }, [mergedStudents]);

  const allTestimonialsList = useMemo(() => {
    return Object.values(testimonialsByUid).sort(
      (a, b) => toMillis(b.updatedAt) - toMillis(a.updatedAt)
    );
  }, [testimonialsByUid]);

  const filteredTestimonials = useMemo(() => {
    const q = testimonialSearch.trim().toLowerCase();
    return allTestimonialsList.filter((t) => {
      if (testimonialStatusFilter === 'published' && !t.isPublished) return false;
      if (testimonialStatusFilter === 'hidden' && t.isPublished) return false;
      if (!q) return true;
      const linked = studentLookupByUid.get(t.uid);
      const hay = `${t.studentName} ${t.courseLabel} ${t.quote} ${linked?.email ?? ''} ${linked?.username ?? ''}`.toLowerCase();
      return hay.includes(q);
    });
  }, [allTestimonialsList, testimonialSearch, testimonialStatusFilter, studentLookupByUid]);

  const selectedStudent = useMemo(
    () => (selectedProfileUid ? studentLookupByUid.get(selectedProfileUid) ?? null : null),
    [selectedProfileUid, studentLookupByUid]
  );

  useEffect(() => {
    if (!selectedProfileUid) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProfileUid(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProfileUid]);

  const analytics = useMemo(() => {
    const signups7d = mergedStudents.filter(
      (s) => s.joinedAtMs >= sevenDaysAgoMs
    ).length;
    const signupsPrev7d = mergedStudents.filter(
      (s) => s.joinedAtMs >= fourteenDaysAgoMs && s.joinedAtMs < sevenDaysAgoMs
    ).length;

    const active7d = mergedStudents.filter(
      (s) => s.lastActiveAtMs >= sevenDaysAgoMs
    ).length;
    const activePrev7d = mergedStudents.filter(
      (s) => s.lastActiveAtMs >= fourteenDaysAgoMs && s.lastActiveAtMs < sevenDaysAgoMs
    ).length;

    const visits7d = studentVisits.filter(
      (v) => toMillis(v.visitedAt) >= sevenDaysAgoMs
    ).length;
    const visitsPrev7d = studentVisits.filter((v) => {
      const ms = toMillis(v.visitedAt);
      return ms >= fourteenDaysAgoMs && ms < sevenDaysAgoMs;
    }).length;

    const tests7d = studentAttempts.filter(
      (a) => toMillis(a.submittedAt) >= sevenDaysAgoMs
    ).length;
    const testsPrev7d = studentAttempts.filter((a) => {
      const ms = toMillis(a.submittedAt);
      return ms >= fourteenDaysAgoMs && ms < sevenDaysAgoMs;
    }).length;

    const avgTestScore =
      studentAttempts.length > 0
        ? Math.round(
            studentAttempts.reduce((acc, a) => acc + a.percentage, 0) /
              studentAttempts.length
          )
        : 0;
    const passRate =
      studentAttempts.length > 0
        ? Math.round(
            (studentAttempts.filter((a) => a.passed).length /
              studentAttempts.length) *
              100
          )
        : 0;

    const signupDelta = computeDelta(signups7d, signupsPrev7d);
    const visitDelta = computeDelta(visits7d, visitsPrev7d);
    const activeDelta = computeDelta(active7d, activePrev7d);
    const testDelta = computeDelta(tests7d, testsPrev7d);

    let verdict: 'growing' | 'steady' | 'declining' | 'baseline' = 'baseline';
    let verdictHeadline = 'Establishing Early Cohort Baseline';
    let verdictDetail =
      'As more learners sign in, study courses, and submit tests over the next 7–14 days, week-over-week growth trends will sharpen here.';

    const hasPriorActivity =
      signupsPrev7d > 0 || visitsPrev7d > 0 || testsPrev7d > 0 || activePrev7d > 0;
    const hasCurrentActivity =
      signups7d > 0 || visits7d > 0 || tests7d > 0 || active7d > 0;

    if (hasCurrentActivity || hasPriorActivity) {
      const scoreSignals = [
        signups7d - signupsPrev7d,
        visits7d - visitsPrev7d,
        active7d - activePrev7d,
        tests7d - testsPrev7d,
      ];
      const positiveSignals = scoreSignals.filter((d) => d > 0).length;
      const negativeSignals = scoreSignals.filter((d) => d < 0).length;

      if (!hasPriorActivity && hasCurrentActivity) {
        verdict = 'growing';
        verdictHeadline = `Academy Is Growing — ${signups7d} New Sign-Up${signups7d === 1 ? '' : 's'} & ${visits7d} Visits This Week`;
        verdictDetail = `First 7-day active cycle recorded ${active7d} active learner${active7d === 1 ? '' : 's'} and ${tests7d} submitted test${tests7d === 1 ? '' : 's'}.`;
      } else if (positiveSignals > negativeSignals) {
        verdict = 'growing';
        verdictHeadline = `Growing Week-over-Week (${signupDelta.label} Sign-Ups · ${visitDelta.label} Traffic)`;
        verdictDetail = `${signups7d} new student${signups7d === 1 ? '' : 's'} joined and ${active7d} learner${active7d === 1 ? '' : 's'} engaged in the last 7 days, up from ${signupsPrev7d} sign-ups and ${activePrev7d} active learners in the prior 7 days.`;
      } else if (negativeSignals > positiveSignals) {
        verdict = 'declining';
        verdictHeadline = `Traffic or Sign-Ups Slowed This Week (${visitDelta.label})`;
        verdictDetail = `${signups7d} new sign-ups vs ${signupsPrev7d} prior week, and ${visits7d} visits vs ${visitsPrev7d} prior week. Consider posting a fresh WhatsApp cohort announcement.`;
      } else {
        verdict = 'steady';
        verdictHeadline = 'Steady Pace Week-over-Week';
        verdictDetail = `Engagement held steady across the last 7 days with ${signups7d} new sign-ups, ${visits7d} student visits, and ${tests7d} tests submitted.`;
      }
    }

    const dailyBuckets: Array<{
      key: string;
      label: string;
      visits: number;
      signups: number;
      tests: number;
    }> = [];
    const bucketIndexByKey = new Map<string, number>();

    for (let offset = 13; offset >= 0; offset--) {
      const d = new Date(nowMs - offset * DAY_MS);
      const key = toDayKey(d.getTime());
      const label = new Intl.DateTimeFormat('en-US', {
        month: 'short',
        day: 'numeric',
      }).format(d);
      bucketIndexByKey.set(key, dailyBuckets.length);
      dailyBuckets.push({ key, label, visits: 0, signups: 0, tests: 0 });
    }

    for (const v of studentVisits) {
      const ms = toMillis(v.visitedAt);
      if (!ms) continue;
      const idx = bucketIndexByKey.get(toDayKey(ms));
      if (idx !== undefined) dailyBuckets[idx].visits += 1;
    }

    for (const s of mergedStudents) {
      if (!s.joinedAtMs) continue;
      const idx = bucketIndexByKey.get(toDayKey(s.joinedAtMs));
      if (idx !== undefined) dailyBuckets[idx].signups += 1;
    }

    for (const a of studentAttempts) {
      const ms = toMillis(a.submittedAt);
      if (!ms) continue;
      const idx = bucketIndexByKey.get(toDayKey(ms));
      if (idx !== undefined) dailyBuckets[idx].tests += 1;
    }

    const maxDailyVisits = Math.max(1, ...dailyBuckets.map((b) => b.visits));
    const maxDailySignups = Math.max(1, ...dailyBuckets.map((b) => b.signups));

    const courseCounts = new Map<string, number>();
    for (const s of mergedStudents) {
      const label =
        s.currentCourseCode && s.currentCourseCode !== 'QUEST'
          ? `${s.currentCourseCode} — ${s.currentModuleTitle}`
          : `Daily Quest · ${TRACK_LABELS[s.activeTrack]}`;
      courseCounts.set(label, (courseCounts.get(label) ?? 0) + 1);
    }
    const activeCoursesBreakdown = Array.from(courseCounts.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);

    const moduleStatsMap = new Map<
      string,
      { moduleTitle: string; attempts: number; passed: number; sumPct: number }
    >();
    for (const a of studentAttempts) {
      const cur = moduleStatsMap.get(a.moduleTitle) ?? {
        moduleTitle: a.moduleTitle,
        attempts: 0,
        passed: 0,
        sumPct: 0,
      };
      cur.attempts += 1;
      if (a.passed) cur.passed += 1;
      cur.sumPct += a.percentage;
      moduleStatsMap.set(a.moduleTitle, cur);
    }
    const modulePerformance = Array.from(moduleStatsMap.values()).map((m) => ({
      moduleTitle: m.moduleTitle,
      attempts: m.attempts,
      avgPct: Math.round(m.sumPct / m.attempts),
      passRate: Math.round((m.passed / m.attempts) * 100),
    }));

    const routeMap = new Map<string, number>();
    for (const v of studentVisits) {
      const route = v.path || '/home';
      routeMap.set(route, (routeMap.get(route) ?? 0) + 1);
    }
    const totalTrackedVisits = studentVisits.length;
    const routeBreakdown = Array.from(routeMap.entries())
      .map(([path, count]) => ({
        path,
        count,
        sharePct: totalTrackedVisits > 0 ? Math.round((count / totalTrackedVisits) * 100) : 0,
      }))
      .sort((a, b) => b.count - a.count);

    return {
      signups7d,
      signupsPrev7d,
      active7d,
      activePrev7d,
      visits7d,
      visitsPrev7d,
      tests7d,
      testsPrev7d,
      avgTestScore,
      passRate,
      signupDelta,
      visitDelta,
      activeDelta,
      testDelta,
      verdict,
      verdictHeadline,
      verdictDetail,
      dailyBuckets,
      maxDailyVisits,
      maxDailySignups,
      activeCoursesBreakdown,
      modulePerformance,
      routeBreakdown,
      totalTrackedVisits,
    };
  }, [mergedStudents, studentVisits, studentAttempts, nowMs, sevenDaysAgoMs, fourteenDaysAgoMs]);

  const filteredStudents = useMemo(() => {
    const q = studentSearch.trim().toLowerCase();
    return mergedStudents.filter((s) => {
      if (studentFilter === 'new7d' && s.joinedAtMs < sevenDaysAgoMs) return false;
      if (studentFilter === 'active7d' && s.lastActiveAtMs < sevenDaysAgoMs) return false;
      if (studentFilter === 'tested' && s.testsCount === 0) return false;
      if (!q) return true;
      const haystack = `${s.displayName} ${s.username} ${s.email} ${s.currentCourseTitle} ${s.currentModuleTitle} ${TRACK_LABELS[s.activeTrack]}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [mergedStudents, studentSearch, studentFilter, sevenDaysAgoMs]);

  const moduleFilterOptions = useMemo(() => {
    const set = new Set<string>();
    for (const a of studentAttempts) {
      if (a.moduleTitle) set.add(a.moduleTitle);
    }
    return Array.from(set).sort();
  }, [studentAttempts]);

  const filteredAttempts = useMemo(() => {
    const q = scoreSearch.trim().toLowerCase();
    return studentAttempts.filter((a) => {
      if (moduleFilter !== 'all' && a.moduleTitle !== moduleFilter) return false;
      if (setFilter !== 'all' && a.setId !== setFilter) return false;
      if (modeFilter !== 'all' && a.mode !== modeFilter) return false;
      if (outcomeFilter === 'passed' && !a.passed) return false;
      if (outcomeFilter === 'review' && a.passed) return false;
      if (!q) return true;
      const haystack = `${a.studentName} ${a.studentEmail} ${a.username} ${a.moduleTitle} ${a.courseTitle}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [studentAttempts, scoreSearch, moduleFilter, setFilter, modeFilter, outcomeFilter]);

  if (!isAuthorizedAdmin) {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-8 text-center space-y-2">
        <Shield className="w-8 h-8 text-slate-400 mx-auto" />
        <h2 className="text-lg font-bold font-display">Restricted Admin Portal</h2>
        <p className="text-sm text-slate-500">
          This dashboard is exclusively available to the verified academy administrator account.
        </p>
      </div>
    );
  }

  const openStudentProfile = (student: MergedStudentRow) => {
    setSelectedProfileUid(student.uid);
    setFullNameInput(student.officialFullName || student.displayName || '');
    setPassportInput(student.passportPhotoUrl || '');
    setSexInput(student.sex || '');
    setDobInput(student.dateOfBirth || '');
    setPhoneInput(student.phone || '');
    setAddressInput(student.address || '');
    setDurationInput(student.studyDuration || '');
    setAdminNoteInput(student.studyAdminNote || '');
    setAmountPaidInput(String(student.amountPaidNaira || 0));
    setReceiptNumberInput(student.receiptNumber || '');
    setPaymentCourseInput(
      student.paymentCourse || `${student.currentCourseCode} · ${student.currentCourseTitle}`
    );
    setPaymentMethodInput(student.paymentMethod || 'Bank Transfer');
    setPaymentDateInput(student.paymentDate || new Date().toISOString().slice(0, 10));
    setReceiptStatusInput(student.receiptStatus || 'pending');
    setReceiptNoteInput(student.receiptNote || '');
    setTestimonialCourseInput(
      student.testimonialCourse || student.testimonial?.courseLabel || ''
    );
    setAdminReceiptPreviewOpen(false);
    setDurationNotice('');
    setDurationError('');
  };

  const handlePassportFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setPassportProcessing(true);
    setDurationError('');
    try {
      const compressedDataUrl = await compressPassportImageFile(file);
      setPassportInput(compressedDataUrl);
    } catch (err) {
      setDurationError(
        err instanceof Error ? err.message : 'Could not process passport photo.'
      );
    } finally {
      setPassportProcessing(false);
    }
  };

  const persistStudentProfile = async (overrideReceiptStatus?: ReceiptStatus) => {
    if (!selectedStudent || !adminUid) return;
    setDurationSaving(true);
    setDurationNotice('');
    setDurationError('');
    const parsedAmount = Math.max(
      0,
      Math.min(100000000, Math.round(Number(amountPaidInput.replace(/[^0-9.]/g, '')) || 0))
    );
    const nextReceiptStatus = overrideReceiptStatus ?? receiptStatusInput;
    const resolvedReceiptNo =
      receiptNumberInput.trim() ||
      (nextReceiptStatus === 'processed' ? generateReceiptNumber(selectedStudent.uid) : '');
    const resolvedPayDate =
      paymentDateInput.trim() ||
      (nextReceiptStatus === 'processed' ? new Date().toISOString().slice(0, 10) : '');

    try {
      await saveStudentStudyMeta({
        uid: selectedStudent.uid,
        fullName: fullNameInput,
        passportPhotoUrl: passportInput,
        sex: sexInput,
        dateOfBirth: dobInput,
        phone: phoneInput,
        address: addressInput,
        studyDuration: durationInput,
        adminNote: adminNoteInput,
        amountPaidNaira: parsedAmount,
        receiptNumber: resolvedReceiptNo,
        paymentCourse: paymentCourseInput,
        paymentMethod: paymentMethodInput,
        paymentDate: resolvedPayDate,
        receiptStatus: nextReceiptStatus,
        receiptNote: receiptNoteInput,
        testimonialCourse: testimonialCourseInput,
        adminUid,
      });
      setReceiptStatusInput(nextReceiptStatus);
      setReceiptNumberInput(resolvedReceiptNo);
      setPaymentDateInput(resolvedPayDate);
      setAmountPaidInput(String(parsedAmount));
      setDurationNotice(
        nextReceiptStatus === 'processed'
          ? `Saved profile & processed printable receipt (${resolvedReceiptNo}) for ${
              fullNameInput.trim() || selectedStudent.displayName
            }.`
          : `Saved full profile & payment record for ${
              fullNameInput.trim() || selectedStudent.displayName
            }.`
      );
    } catch (err) {
      setDurationError(
        err instanceof Error ? err.message : 'Failed to save student profile details.'
      );
    } finally {
      setDurationSaving(false);
    }
  };

  const handleSaveStudentStudyDuration = async (e: React.FormEvent) => {
    e.preventDefault();
    await persistStudentProfile();
  };

  const handleToggleTestimonialPublishRecord = async (
    t: TestimonialRecord,
    nextPublished: boolean
  ) => {
    setTestimonialModBusy(true);
    try {
      await saveStudentTestimonial({
        uid: t.uid,
        studentName: t.studentName,
        passportPhotoUrl: t.passportPhotoUrl,
        courseLabel: t.courseLabel,
        studyDuration: t.studyDuration,
        rating: t.rating,
        quote: t.quote,
        isPublished: nextPublished,
      });
    } finally {
      setTestimonialModBusy(false);
    }
  };

  const handleToggleStudentTestimonialPublish = async (
    student: MergedStudentRow,
    nextPublished: boolean
  ) => {
    if (!student.testimonial) return;
    await handleToggleTestimonialPublishRecord(student.testimonial, nextPublished);
  };

  const handleDeleteStudentTestimonialAdmin = async (uid: string) => {
    setTestimonialModBusy(true);
    setTestimonialModNotice('');
    setTestimonialModError('');
    try {
      await deleteStudentTestimonial(uid);
      setConfirmDeleteTestimonialUid((prev) => (prev === uid ? null : prev));
      setTestimonialModNotice('Student testimonial deleted.');
    } catch (err) {
      setTestimonialModError(
        err instanceof Error ? err.message : 'Could not delete student testimonial.'
      );
    } finally {
      setTestimonialModBusy(false);
    }
  };

  const handleUpdateTestimonialCourse = async (
    uid: string,
    nextCourseLabel: string,
    fallbackStudentName?: string
  ) => {
    setTestimonialModBusy(true);
    setTestimonialModNotice('');
    setTestimonialModError('');
    try {
      const cleanCourse = nextCourseLabel.trim().slice(0, 120);
      await updateTestimonialCourseAdmin({
        uid,
        courseLabel: cleanCourse,
        adminUid,
        fallbackStudentName,
      });
      setTestimonialCourseDrafts((prev) => {
        const next = { ...prev };
        delete next[uid];
        return next;
      });
      if (selectedStudent?.uid === uid) {
        setTestimonialCourseInput(cleanCourse);
      }
      setTestimonialModNotice(
        `Updated displayed testimonial course to "${cleanCourse}".`
      );
    } catch (err) {
      setTestimonialModError(
        err instanceof Error ? err.message : 'Could not update testimonial course.'
      );
    } finally {
      setTestimonialModBusy(false);
    }
  };

  const handleExportCsv = () => {
    const headers = [
      'Student Name',
      'Username',
      'Email',
      'Sex',
      'Date of Birth',
      'Phone',
      'Address',
      'Passport Uploaded',
      'Started / Joined Date',
      'Plan Start Date',
      'Study Duration',
      'Amount Paid (NGN)',
      'Receipt Status',
      'Receipt Number',
      'Admin Study Note',
      'Active Track',
      'Current Course',
      'Current Module',
      'Enrolled Courses',
      'Tests Completed',
      'Graded Tests',
      'Latest Score %',
      'Average Score %',
      'Best Score %',
      'Current Streak',
      'XP',
      'Learning Goals',
      'Testimonial Published',
      'Last Active',
    ];
    const rows = mergedStudents.map((s) => [
      s.displayName,
      s.username ? `@${s.username}` : 'Pending',
      s.email,
      s.sex || '',
      s.dateOfBirth || '',
      s.phone || '',
      s.address || '',
      s.passportPhotoUrl ? 'Yes' : 'No',
      formatDateShort(s.joinedAtMs),
      s.planStartDate || '—',
      s.studyDuration || 'Not set',
      s.amountPaidNaira || 0,
      s.receiptStatus === 'processed' ? 'Processed' : 'Pending',
      s.receiptNumber || '',
      s.studyAdminNote || '',
      TRACK_LABELS[s.activeTrack],
      s.currentCourseTitle,
      s.currentModuleTitle,
      s.enrolledCourses.join('; '),
      s.testsCount,
      s.gradedTestsCount,
      s.latestScorePct !== null ? `${s.latestScorePct}%` : '—',
      s.avgScorePct !== null ? `${s.avgScorePct}%` : '—',
      s.bestScorePct !== null ? `${s.bestScorePct}%` : '—',
      `${s.currentStreak}d`,
      s.xp,
      s.learningGoals || '',
      s.testimonial ? (s.testimonial.isPublished ? 'Published' : 'Hidden') : 'None',
      formatDateTimeShort(s.lastActiveAtMs),
    ]);
    const csv = [headers, ...rows]
      .map((r) => r.map(escapeCsvCell).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `intech-academy-students-${toDayKey(nowMs)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleSaveConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSavedNotice('');
    const nextConfig: AppConfig = {
      announcement: announcement.trim().slice(0, 300),
      whatsappUrl: whatsappUrl.trim().slice(0, 300) || 'https://chat.whatsapp.com/',
      cohortBannerTitle: cohortBannerTitle.trim().slice(0, 120),
      cohortBannerSubtitle: cohortBannerSubtitle.trim().slice(0, 240),
      activeLearnersBaseline: Math.max(0, Math.min(Number(activeLearnersBaseline) || 0, 1000000)),
    };

    try {
      await setDoc(doc(db, 'appConfig', 'main'), {
        ...nextConfig,
        updatedAt: serverTimestamp(),
      });
      onConfigSaved(nextConfig);
      setSavedNotice('Academy configuration published to Firestore.');
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, 'appConfig/main');
    } finally {
      setSaving(false);
    }
  };

  const selectedVideoCourse =
    COURSES_CATALOG.find((c) => c.id === videoCourseId) ?? COURSES_CATALOG[0];
  const selectedVideoModule =
    selectedVideoCourse.modules.find((m) => m.id === videoModuleId) ??
    selectedVideoCourse.modules[0];

  const handleSelectVideoModule = (courseId: CourseCatalogItem['id'], moduleId: string) => {
    setVideoCourseId(courseId);
    setVideoModuleId(moduleId);
    const existingVideo = moduleVideos[moduleId];
    setVideoUrlInput(existingVideo?.youtubeUrl ?? '');
    setVideoTitleInput(existingVideo?.videoTitle ?? '');
    setVideoNotice('');
    setVideoError('');
  };

  const handleSaveClassVideo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminUid) return;
    setVideoSaving(true);
    setVideoNotice('');
    setVideoError('');
    try {
      await saveModuleVideo({
        courseId: selectedVideoCourse.id,
        moduleId: selectedVideoModule.id,
        youtubeUrl: videoUrlInput,
        videoTitle: videoTitleInput || `${selectedVideoModule.title} — Video Lesson`,
        adminUid,
      });
      setVideoNotice(
        `Saved YouTube video for ${selectedVideoCourse.code} · Module ${selectedVideoModule.romanNumeral}.`
      );
    } catch (err) {
      setVideoError(err instanceof Error ? err.message : 'Failed to save class video.');
    } finally {
      setVideoSaving(false);
    }
  };

  const handleDeleteClassVideo = async (moduleId: string) => {
    setVideoSaving(true);
    setVideoNotice('');
    setVideoError('');
    try {
      await removeModuleVideo(moduleId);
      if (moduleId === videoModuleId) {
        setVideoUrlInput('');
        setVideoTitleInput('');
      }
      setVideoNotice('Class video removed.');
    } catch (err) {
      setVideoError(err instanceof Error ? err.message : 'Failed to remove class video.');
    } finally {
      setVideoSaving(false);
    }
  };

  const liveVideoPreviewUrl = toYouTubeEmbedUrl(videoUrlInput);
  const postedVideosCount = Object.keys(moduleVideos).length;

  const handleSelectFlyer = (flyer: PromoFlyerRecord) => {
    setSelectedFlyerId(flyer.flyerId);
    setFlyerKicker(flyer.kicker);
    setFlyerTitle(flyer.title);
    setFlyerBody(flyer.body);
    setFlyerCtaLabel(flyer.ctaLabel);
    setFlyerImageUrl(flyer.imageUrl || 'flyer-2027');
    setFlyerTheme(flyer.theme);
    setFlyerPublished(flyer.isPublished);
    setFlyerSortOrder(flyer.sortOrder);
    setFlyerNotice('');
    setFlyerError('');
  };

  const handleCreateNewFlyer = () => {
    const newId = `flyer-${Date.now()}`;
    setSelectedFlyerId(newId);
    setFlyerKicker('2027 Cohort');
    setFlyerTitle('Level Up Your Digital Career');
    setFlyerBody('Hands-on practical training in Computer Apps, Web Development, Data & AI Studio.');
    setFlyerCtaLabel('Enroll Now');
    setFlyerImageUrl('flyer-2027');
    setFlyerTheme('obsidian');
    setFlyerPublished(true);
    setFlyerSortOrder(promoFlyers.length + 1);
    setFlyerNotice('');
    setFlyerError('');
  };

  const handleSaveFlyer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminUid) return;
    setFlyerSaving(true);
    setFlyerNotice('');
    setFlyerError('');
    try {
      await savePromoFlyer({
        flyerId: selectedFlyerId,
        kicker: flyerKicker,
        title: flyerTitle,
        body: flyerBody,
        ctaLabel: flyerCtaLabel,
        imageUrl: flyerImageUrl,
        theme: flyerTheme,
        isPublished: flyerPublished,
        sortOrder: flyerSortOrder,
        adminUid,
      });
      setFlyerNotice(`Saved "${flyerTitle.trim()}" to Firestore.`);
    } catch (err) {
      setFlyerError(err instanceof Error ? err.message : 'Failed to save promotion flyer.');
    } finally {
      setFlyerSaving(false);
    }
  };

  const handleRestoreDefaultFlyers = async () => {
    if (!adminUid) return;
    setFlyerSaving(true);
    setFlyerNotice('');
    setFlyerError('');
    try {
      try {
        localStorage.removeItem('intech_flyers_manual_clear_v1');
      } catch {
        // Ignore storage error
      }
      await seedDefaultPromoFlyers(DEFAULT_PROMO_FLYERS, adminUid);
      handleSelectFlyer(DEFAULT_PROMO_FLYERS[0]);
      setFlyerNotice('Synced all 8 2027 promotions & flyers to Firestore.');
    } catch (err) {
      setFlyerError(err instanceof Error ? err.message : 'Failed to sync default flyers.');
    } finally {
      setFlyerSaving(false);
    }
  };

  const handleDeleteFlyer = async (flyerId: string) => {
    setFlyerSaving(true);
    setFlyerNotice('');
    setFlyerError('');
    try {
      await removePromoFlyer(flyerId);
      const remaining = promoFlyers.filter((f) => f.flyerId !== flyerId);
      if (remaining.length === 0) {
        try {
          localStorage.setItem('intech_flyers_manual_clear_v1', '1');
        } catch {
          // Ignore
        }
        setPromoFlyers([]);
        handleCreateNewFlyer();
      } else if (selectedFlyerId === flyerId) {
        handleSelectFlyer(remaining[0]);
      }
      setFlyerNotice('Flyer deleted.');
    } catch (err) {
      setFlyerError(err instanceof Error ? err.message : 'Failed to delete flyer.');
    } finally {
      setFlyerSaving(false);
    }
  };

  const handleDownloadFlyerPng = () => {
    if (!flyerPreviewUrl) return;
    const link = document.createElement('a');
    link.href = flyerPreviewUrl;
    link.download = `intech-${selectedFlyerId}.png`;
    link.click();
  };

  const formattedFlyerCopy = `${flyerTitle.trim()}\n\n${flyerBody.trim()}\n\n${
    flyerCtaLabel ? `${flyerCtaLabel.trim()} · ` : ''
  }Intech Digital Academy${
    typeof window !== 'undefined' ? ` — ${window.location.origin}` : ''
  }`;

  const handleCopyFlyerText = async () => {
    try {
      await navigator.clipboard.writeText(formattedFlyerCopy);
      setFlyerCopied(true);
      setTimeout(() => setFlyerCopied(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  const publishedFlyersCount = promoFlyers.filter((f) => f.isPublished).length;

  return (
    <div className="space-y-8">
      {/* Header & Controls */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span className="font-semibold text-emerald-600 dark:text-emerald-400 inline-flex items-center gap-1">
              <Shield className="w-3.5 h-3.5" />
              Admin Console
            </span>
            <span aria-hidden="true">·</span>
            <span>{adminEmail}</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold font-display">
            Academy Growth, Students &amp; Test Analytics
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Live roster of enrolled students, test performance, class YouTube videos, sign-up velocity, and traffic insights.
          </p>
        </div>

        <button
          type="button"
          onClick={handleExportCsv}
          disabled={mergedStudents.length === 0}
          className="min-h-10 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] text-xs font-semibold hover:border-emerald-500/60 transition-colors flex items-center gap-2 disabled:opacity-50"
        >
          <Download className="w-3.5 h-3.5 text-emerald-500" />
          <span>Export Student Roster (CSV)</span>
        </button>
      </div>

      {/* Listener Diagnostics Banner (if any Firestore collection failed) */}
      {listenerErrors.length > 0 && (
        <div
          role="alert"
          className="rounded-xl border border-amber-500/50 bg-amber-500/10 p-4 text-xs text-amber-800 dark:text-amber-200 flex items-start gap-2.5"
        >
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-500" />
          <div className="space-y-1">
            <p className="font-bold">Some student records could not load:</p>
            <ul className="list-disc pl-4 space-y-0.5">
              {listenerErrors.map((errText) => (
                <li key={errText}>{errText}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Sub-navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
        {[
          { id: 'overview', label: 'Overview & Growth', icon: TrendingUp },
          {
            id: 'students',
            label: `Students & Courses (${mergedStudents.length})`,
            icon: Users,
          },
          {
            id: 'pricing',
            label: 'Course Pricing & Fees',
            icon: Tag,
          },
          {
            id: 'paystack',
            label: `Paystack Payments (${paystackTransactions.length})`,
            icon: CreditCard,
          },
          {
            id: 'scores',
            label: `Test Scores (${studentAttempts.length})`,
            icon: Award,
          },
          {
            id: 'testimonials',
            label: `Testimonials (${allTestimonialsList.length})`,
            icon: MessageSquareQuote,
          },
          {
            id: 'videos',
            label: `Class Videos (${postedVideosCount})`,
            icon: PlaySquare,
          },
          {
            id: 'flyers',
            label: `Promotions & Flyers (${promoFlyers.length})`,
            icon: Megaphone,
          },
          {
            id: 'inquiries',
            label: `Inquiries (${inquiriesList.length})`,
            icon: Mail,
          },
          { id: 'traffic', label: 'Traffic & Config', icon: BarChart3 },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = sectionTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSectionTab(tab.id as AdminSectionTab)}
              className={`min-h-10 px-4 py-2 rounded-xl text-xs font-semibold transition-colors flex items-center gap-2 tabular-nums ${
                active
                  ? 'bg-emerald-500 text-slate-950'
                  : 'border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] text-slate-600 dark:text-slate-300 hover:border-emerald-500/50'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Top 4 KPI Summary Strip */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-5 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Total Students</span>
            <Users className="w-4 h-4 text-emerald-500" />
          </div>
          <p className="text-2xl font-bold font-display tabular-nums">
            {loadingData ? '—' : mergedStudents.length.toLocaleString()}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
              +{analytics.signups7d}
            </span>{' '}
            new in 7d · {analytics.signupDelta.label}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-5 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Traffic Visits (7d)</span>
            <Activity className="w-4 h-4 text-emerald-500" />
          </div>
          <p className="text-2xl font-bold font-display tabular-nums">
            {loadingData ? '—' : analytics.visits7d.toLocaleString()}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {analytics.visitDelta.label} · {analytics.totalTrackedVisits.toLocaleString()} total
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-5 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Active Learners (7d)</span>
            <BookOpen className="w-4 h-4 text-emerald-500" />
          </div>
          <p className="text-2xl font-bold font-display tabular-nums">
            {loadingData ? '—' : analytics.active7d.toLocaleString()}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {analytics.activeDelta.label}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-5 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Tests Completed</span>
            <GraduationCap className="w-4 h-4 text-emerald-500" />
          </div>
          <p className="text-2xl font-bold font-display tabular-nums">
            {loadingData ? '—' : studentAttempts.length.toLocaleString()}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            Avg {analytics.avgTestScore}% · {analytics.passRate}% pass rate
          </p>
        </div>
      </section>

      {/* TAB 1: OVERVIEW & GROWTH */}
      {sectionTab === 'overview' && (
        <div className="space-y-6">
          {/* Growth Verdict Banner */}
          <section
            className={`rounded-2xl border p-6 flex flex-wrap items-start justify-between gap-5 ${
              analytics.verdict === 'growing'
                ? 'border-emerald-500/50 bg-emerald-500/10'
                : analytics.verdict === 'declining'
                ? 'border-amber-500/50 bg-amber-500/10'
                : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F]'
            }`}
          >
            <div className="flex items-start gap-3.5 max-w-3xl">
              <div className="w-10 h-10 rounded-xl bg-white/80 dark:bg-[#080D0B] border border-slate-200 dark:border-slate-800 flex items-center justify-center shrink-0">
                {analytics.verdict === 'growing' ? (
                  <TrendingUp className="w-5 h-5 text-emerald-500" />
                ) : analytics.verdict === 'declining' ? (
                  <TrendingDown className="w-5 h-5 text-amber-500" />
                ) : (
                  <Minus className="w-5 h-5 text-slate-400" />
                )}
              </div>
              <div className="space-y-1">
                <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                  Growth Verdict (Last 7 Days vs Prior 7 Days)
                </p>
                <h2 className="text-lg md:text-xl font-bold font-display">
                  {analytics.verdictHeadline}
                </h2>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {analytics.verdictDetail}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full lg:w-auto">
              {[
                { label: 'Sign-ups', cur: analytics.signups7d, prev: analytics.signupsPrev7d },
                { label: 'Visits', cur: analytics.visits7d, prev: analytics.visitsPrev7d },
                { label: 'Active', cur: analytics.active7d, prev: analytics.activePrev7d },
                { label: 'Tests', cur: analytics.tests7d, prev: analytics.testsPrev7d },
              ].map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white/80 dark:bg-[#080D0B] px-3.5 py-2.5 text-xs tabular-nums"
                >
                  <p className="text-slate-500 dark:text-slate-400">{m.label}</p>
                  <p className="font-bold text-sm mt-0.5">
                    {m.cur}{' '}
                    <span className="font-normal text-slate-400">vs {m.prev}</span>
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 14-Day Traffic & Sign-ups Chart */}
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-bold font-display">
                  14-Day Student Traffic &amp; New Sign-Ups
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Daily learner visits compared against new sign-ups over the past two weeks.
                </p>
              </div>
              <div className="flex items-center gap-4 text-xs text-slate-600 dark:text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500 inline-block" />
                  Visits
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-sky-500 inline-block" />
                  New Sign-Ups
                </span>
              </div>
            </div>

            <div className="grid grid-cols-14 gap-1.5 sm:gap-2 items-end h-44 pt-4 border-b border-slate-200 dark:border-slate-800 pb-2">
              {analytics.dailyBuckets.map((day) => {
                const visitHeight =
                  day.visits > 0
                    ? Math.max(10, Math.round((day.visits / analytics.maxDailyVisits) * 100))
                    : 4;
                const signupHeight =
                  day.signups > 0
                    ? Math.max(12, Math.round((day.signups / analytics.maxDailySignups) * 100))
                    : 4;
                return (
                  <div
                    key={day.key}
                    title={`${day.label}: ${day.visits} visits, ${day.signups} sign-ups, ${day.tests} tests`}
                    className="flex flex-col items-center justify-end h-full gap-1 group"
                  >
                    <div className="w-full flex items-end justify-center gap-0.5 flex-1">
                      <div
                        style={{ height: `${visitHeight}%` }}
                        className={`w-1/2 max-w-[14px] rounded-t transition-all ${
                          day.visits > 0
                            ? 'bg-emerald-500'
                            : 'bg-slate-200 dark:bg-slate-800'
                        }`}
                      />
                      <div
                        style={{ height: `${signupHeight}%` }}
                        className={`w-1/2 max-w-[14px] rounded-t transition-all ${
                          day.signups > 0
                            ? 'bg-sky-500'
                            : 'bg-slate-200 dark:bg-slate-800/70'
                        }`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="grid grid-cols-7 sm:grid-cols-14 gap-1 text-[10px] text-slate-500 dark:text-slate-400 text-center tabular-nums">
              {analytics.dailyBuckets.map((day, idx) => (
                <span key={day.key} className={idx % 2 === 1 ? 'hidden sm:inline' : ''}>
                  {day.label}
                </span>
              ))}
            </div>
          </section>

          {/* Courses Currently Taken + Course 01 Module Pass Rates */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold font-display">
                  Courses &amp; Modules Presently Taken
                </h2>
                <span className="text-xs text-slate-500 tabular-nums">
                  {mergedStudents.length} learners
                </span>
              </div>

              {analytics.activeCoursesBreakdown.length === 0 ? (
                <p className="text-sm text-slate-500 py-8 text-center">
                  Active course enrollments appear as students sign in and open lessons.
                </p>
              ) : (
                <div className="space-y-3">
                  {analytics.activeCoursesBreakdown.map((item) => {
                    const pct = Math.max(
                      6,
                      Math.round((item.count / Math.max(1, mergedStudents.length)) * 100)
                    );
                    return (
                      <div key={item.name} className="space-y-1">
                        <div className="flex items-center justify-between text-xs gap-3">
                          <span className="font-medium text-slate-700 dark:text-slate-200 truncate">
                            {item.name}
                          </span>
                          <span className="text-slate-500 dark:text-slate-400 tabular-nums shrink-0">
                            {item.count} student{item.count === 1 ? '' : 's'}
                          </span>
                        </div>
                        <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                          <div
                            style={{ width: `${pct}%` }}
                            className="h-full rounded-full bg-emerald-500"
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>

            <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold font-display">
                  Module Test Performance
                </h2>
                <span className="text-xs text-slate-500 tabular-nums">
                  {studentAttempts.length} submissions
                </span>
              </div>

              {analytics.modulePerformance.length === 0 ? (
                <p className="text-sm text-slate-500 py-8 text-center">
                  Module averages and pass rates appear after students submit tests.
                </p>
              ) : (
                <div className="divide-y divide-slate-200 dark:divide-slate-800/80">
                  {analytics.modulePerformance.map((mod) => (
                    <div
                      key={mod.moduleTitle}
                      className="py-3 flex items-center justify-between gap-4 text-xs"
                    >
                      <div className="min-w-0">
                        <p className="font-semibold text-slate-900 dark:text-slate-100 truncate">
                          {mod.moduleTitle}
                        </p>
                        <p className="text-slate-500 dark:text-slate-400 tabular-nums">
                          {mod.attempts} attempt{mod.attempts === 1 ? '' : 's'}
                        </p>
                      </div>
                      <div className="text-right shrink-0 tabular-nums">
                        <p className="font-bold text-emerald-600 dark:text-emerald-400">
                          {mod.avgPct}% avg
                        </p>
                        <p className="text-slate-500 dark:text-slate-400">
                          {mod.passRate}% pass rate
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>

          {/* Recent Signed-Up Students Preview */}
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-bold font-display">
                  Recent Signed-Up Students
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Every learner who signed up with Google or Email appears here automatically.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSectionTab('students')}
                className="min-h-9 px-3.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 text-xs font-semibold hover:border-emerald-500/60 transition-colors"
              >
                View all ({mergedStudents.length})
              </button>
            </div>

            {mergedStudents.length === 0 ? (
              <p className="text-sm text-slate-500 py-6 text-center">
                No signed-up students recorded yet.
              </p>
            ) : (
              <div className="divide-y divide-slate-200 dark:divide-slate-800/80">
                {mergedStudents.slice(0, 6).map((s) => (
                  <button
                    key={s.uid}
                    type="button"
                    onClick={() => openStudentProfile(s)}
                    className="w-full py-3 px-2 rounded-xl flex flex-wrap items-center justify-between gap-3 text-xs text-left hover:bg-slate-50 dark:hover:bg-[#080D0B] transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      {s.passportPhotoUrl ? (
                        <img
                          src={s.passportPhotoUrl}
                          alt={s.displayName}
                          className="w-9 h-9 rounded-lg object-cover border border-slate-200 dark:border-slate-700 shrink-0"
                        />
                      ) : (
                        <div className="w-9 h-9 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 font-bold flex items-center justify-center text-[11px] shrink-0">
                          {s.displayName.slice(0, 2).toUpperCase()}
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="font-semibold text-slate-900 dark:text-slate-100 truncate">
                          {s.displayName}{' '}
                          <span className="font-normal text-slate-500 dark:text-slate-400">
                            {s.username ? `(@${s.username})` : ''}
                          </span>
                        </p>
                        <p className="text-slate-500 dark:text-slate-400 truncate">
                          {s.email || 'No email'} · {s.currentCourseCode} ·{' '}
                          {s.testsCount} test{s.testsCount === 1 ? '' : 's'}
                          {s.studyDuration ? ` · ${s.studyDuration}` : ''}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 shrink-0 tabular-nums">
                      <div className="text-right">
                        <p className="font-semibold text-emerald-600 dark:text-emerald-400">
                          {s.latestScorePct !== null ? `${s.latestScorePct}% latest` : 'Joined'}
                        </p>
                        <p className="text-slate-400">
                          Started {formatDateShort(s.joinedAtMs)}
                        </p>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400" />
                    </div>
                  </button>
                ))}
              </div>
            )}
          </section>
        </div>
      )}

      {/* TAB 2: ALL STUDENTS & COURSES */}
      {sectionTab === 'students' && (
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="relative flex-1 min-w-[240px] max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={studentSearch}
                onChange={(e) => setStudentSearch(e.target.value)}
                placeholder="Search student name, email, @username, or course..."
                className="w-full min-h-10 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] pl-9 pr-3.5 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              {[
                { id: 'all', label: 'All Students' },
                { id: 'new7d', label: 'New (7d)' },
                { id: 'active7d', label: 'Active (7d)' },
                { id: 'tested', label: 'With Test Scores' },
              ].map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setStudentFilter(f.id as StudentFilter)}
                  className={`min-h-9 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    studentFilter === f.id
                      ? 'bg-emerald-500 text-slate-950'
                      : 'border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-emerald-500/50'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {filteredStudents.length === 0 ? (
            <p className="text-sm text-slate-500 py-10 text-center">
              {mergedStudents.length === 0
                ? 'No signed-in students recorded yet. Students appear automatically when they sign in, browse courses, or submit tests.'
                : 'No students match your current search or filter.'}
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                    <th className="py-3 pr-4 font-semibold">Student</th>
                    <th className="py-3 pr-4 font-semibold">Started</th>
                    <th className="py-3 pr-4 font-semibold">Study Duration</th>
                    <th className="py-3 pr-4 font-semibold">Paid (₦) &amp; Receipt</th>
                    <th className="py-3 pr-4 font-semibold">Courses Taking</th>
                    <th className="py-3 pr-4 font-semibold">Tests &amp; Scores</th>
                    <th className="py-3 pr-4 font-semibold text-right">Last Active</th>
                    <th className="py-3 font-semibold text-right">Profile</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/80 dark:divide-slate-800/80">
                  {filteredStudents.map((student) => (
                    <tr
                      key={student.uid}
                      onClick={() => openStudentProfile(student)}
                      className="cursor-pointer hover:bg-slate-50 dark:hover:bg-[#080D0B]/80 transition-colors"
                    >
                      <td className="py-3.5 pr-4 align-top">
                        <div className="flex items-center gap-3">
                          {student.passportPhotoUrl ? (
                            <img
                              src={student.passportPhotoUrl}
                              alt={student.displayName}
                              className="w-9 h-9 rounded-lg object-cover border border-slate-200 dark:border-slate-700 shrink-0"
                            />
                          ) : (
                            <div className="w-9 h-9 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 font-bold flex items-center justify-center text-[11px] shrink-0">
                              {student.displayName.slice(0, 2).toUpperCase()}
                            </div>
                          )}
                          <div>
                            <p className="font-semibold text-slate-900 dark:text-slate-100">
                              {student.displayName}
                            </p>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400">
                              {student.username ? `@${student.username}` : 'Handle pending'} ·{' '}
                              {student.email || 'No email'}
                              {student.sex ? ` · ${student.sex}` : ''}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 pr-4 align-top tabular-nums text-slate-600 dark:text-slate-300 whitespace-nowrap">
                        <p>{formatDateShort(student.joinedAtMs)}</p>
                        {student.planStartDate && (
                          <p className="text-[11px] text-slate-400">
                            Plan: {student.planStartDate}
                          </p>
                        )}
                      </td>
                      <td className="py-3.5 pr-4 align-top whitespace-nowrap">
                        {student.studyDuration ? (
                          <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-500/12 border border-emerald-500/30 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                            <Clock className="w-3 h-3" />
                            {student.studyDuration}
                          </span>
                        ) : (
                          <span className="text-[11px] text-slate-400 italic">
                            Not set · Click to add
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 pr-4 align-top whitespace-nowrap tabular-nums">
                        <p className="font-bold text-slate-900 dark:text-slate-100">
                          {formatNaira(student.amountPaidNaira)}
                        </p>
                        <p
                          className={`text-[11px] font-semibold ${
                            student.receiptStatus === 'processed' && student.amountPaidNaira > 0
                              ? 'text-emerald-600 dark:text-emerald-400'
                              : 'text-slate-400'
                          }`}
                        >
                          {student.receiptStatus === 'processed' && student.amountPaidNaira > 0
                            ? `Receipt Ready${student.receiptNumber ? ` · ${student.receiptNumber}` : ''}`
                            : 'Pending receipt'}
                        </p>
                      </td>
                      <td className="py-3.5 pr-4 align-top">
                        <p className="font-semibold text-slate-800 dark:text-slate-200">
                          {student.currentCourseTitle}
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                          {student.currentModuleTitle} · {student.enrolledCourses.length} course
                          {student.enrolledCourses.length === 1 ? '' : 's'}
                        </p>
                      </td>
                      <td className="py-3.5 pr-4 align-top tabular-nums">
                        {student.testsCount > 0 ? (
                          <>
                            <p className="font-semibold text-emerald-600 dark:text-emerald-400">
                              {student.testsCount} test{student.testsCount === 1 ? '' : 's'} taken
                            </p>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400">
                              {student.latestScorePct !== null
                                ? `${student.latestScorePct}% latest`
                                : ''}
                              {student.avgScorePct !== null
                                ? ` · ${student.avgScorePct}% avg`
                                : ''}
                            </p>
                          </>
                        ) : (
                          <span className="text-slate-400">0 tests taken</span>
                        )}
                      </td>
                      <td className="py-3.5 pr-4 align-top text-right tabular-nums text-slate-500 dark:text-slate-400 whitespace-nowrap">
                        {formatRelativeTime(student.lastActiveAtMs, nowMs)}
                      </td>
                      <td className="py-3.5 align-top text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            openStudentProfile(student);
                          }}
                          className="min-h-8 px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080D0B] text-[11px] font-bold hover:border-emerald-500 transition-colors"
                        >
                          View Profile
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}

      {/* TAB 3: TEST SCORES LOG */}
      {sectionTab === 'scores' && (
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            <div className="relative lg:col-span-2">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={scoreSearch}
                onChange={(e) => setScoreSearch(e.target.value)}
                placeholder="Search student or module..."
                className="w-full min-h-10 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] pl-9 pr-3.5 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <select
              value={moduleFilter}
              onChange={(e) => setModuleFilter(e.target.value)}
              aria-label="Filter by module"
              className="min-h-10 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] px-3 text-xs"
            >
              <option value="all">All Modules</option>
              {moduleFilterOptions.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>

            <select
              value={`${setFilter}:${modeFilter}`}
              onChange={(e) => {
                const [nextSet, nextMode] = e.target.value.split(':') as [
                  'all' | 'setA' | 'setB',
                  'all' | 'exam' | 'practice'
                ];
                setSetFilter(nextSet);
                setModeFilter(nextMode);
              }}
              aria-label="Filter by set and mode"
              className="min-h-10 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] px-3 text-xs"
            >
              <option value="all:all">All Sets &amp; Modes</option>
              <option value="all:exam">Graded Tests Only</option>
              <option value="all:practice">Practice Runs Only</option>
              <option value="setA:all">Set A Only</option>
              <option value="setB:all">Set B Only</option>
            </select>

            <select
              value={outcomeFilter}
              onChange={(e) =>
                setOutcomeFilter(e.target.value as 'all' | 'passed' | 'review')
              }
              aria-label="Filter by outcome"
              className="min-h-10 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] px-3 text-xs"
            >
              <option value="all">All Outcomes</option>
              <option value="passed">Passed (&gt;= 70%)</option>
              <option value="review">Needs Review (&lt; 70%)</option>
            </select>
          </div>

          {filteredAttempts.length === 0 ? (
            <p className="text-sm text-slate-500 py-10 text-center">
              {studentAttempts.length === 0
                ? 'No test submissions recorded yet. Graded tests and completed 50-question practice sets appear here automatically.'
                : 'No test attempts match the selected filters.'}
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                    <th className="py-3 pr-4 font-semibold">Student</th>
                    <th className="py-3 pr-4 font-semibold">Course &amp; Module</th>
                    <th className="py-3 pr-4 font-semibold">Set · Mode</th>
                    <th className="py-3 pr-4 font-semibold">Score</th>
                    <th className="py-3 pr-4 font-semibold">Status</th>
                    <th className="py-3 font-semibold text-right">Submitted</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/80 dark:divide-slate-800/80">
                  {filteredAttempts.map((att) => (
                    <tr key={att.attemptId}>
                      <td className="py-3 pr-4">
                        <button
                          type="button"
                          onClick={() => {
                            const found = studentLookupByUid.get(att.uid);
                            if (found) openStudentProfile(found);
                          }}
                          className="text-left hover:text-emerald-500 transition-colors"
                        >
                          <p className="font-semibold text-slate-900 dark:text-slate-100 hover:underline">
                            {att.studentName}
                          </p>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400">
                            {att.username ? `@${att.username}` : att.studentEmail || att.uid}
                          </p>
                        </button>
                      </td>
                      <td className="py-3 pr-4">
                        <p className="font-medium text-slate-800 dark:text-slate-200">
                          {att.moduleTitle}
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                          {att.courseCode} · {att.courseTitle}
                        </p>
                      </td>
                      <td className="py-3 pr-4 text-slate-600 dark:text-slate-300 whitespace-nowrap">
                        {att.setId === 'setA' ? 'Set A' : 'Set B'} ·{' '}
                        {att.mode === 'exam' ? 'Graded Test' : 'Practice'}
                      </td>
                      <td className="py-3 pr-4 font-bold font-mono tabular-nums whitespace-nowrap">
                        {att.score}/{att.total} ({att.percentage}%)
                      </td>
                      <td className="py-3 pr-4 whitespace-nowrap">
                        <span
                          className={`font-semibold ${
                            att.passed
                              ? 'text-emerald-600 dark:text-emerald-400'
                              : 'text-amber-600 dark:text-amber-400'
                          }`}
                        >
                          {att.passed ? 'Passed' : 'Needs Review'}
                        </span>
                      </td>
                      <td className="py-3 text-right tabular-nums text-slate-500 dark:text-slate-400 whitespace-nowrap">
                        {formatDateTimeShort(toMillis(att.submittedAt))}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}

      {/* TAB: STUDENT TESTIMONIALS MODERATION */}
      {sectionTab === 'testimonials' && (
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-6 space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1">
              <h2 className="text-base sm:text-lg font-bold font-display flex items-center gap-2">
                <MessageSquareQuote className="w-5 h-5 text-emerald-500" />
                <span>Student Testimonials Moderation</span>
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Review every testimonial submitted by students. Hide or permanently delete any unreasonable entries from the academy front page.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-xs tabular-nums">
              <span>
                Total: <strong>{allTestimonialsList.length}</strong>
              </span>
              <span className="text-emerald-600 dark:text-emerald-400">
                Published: <strong>{allTestimonialsList.filter((t) => t.isPublished).length}</strong>
              </span>
              <span className="text-slate-500">
                Hidden: <strong>{allTestimonialsList.filter((t) => !t.isPublished).length}</strong>
              </span>
            </div>
          </div>

          {testimonialModNotice && (
            <div
              role="status"
              className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-2.5 text-xs font-bold text-emerald-700 dark:text-emerald-300 flex items-center justify-between gap-2"
            >
              <span>{testimonialModNotice}</span>
              <button
                type="button"
                onClick={() => setTestimonialModNotice('')}
                className="text-[11px] underline opacity-80 hover:opacity-100"
              >
                Dismiss
              </button>
            </div>
          )}

          {testimonialModError && (
            <div
              role="alert"
              className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-2.5 text-xs font-bold text-red-700 dark:text-red-300"
            >
              {testimonialModError}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="relative flex-1 min-w-[240px] max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={testimonialSearch}
                onChange={(e) => setTestimonialSearch(e.target.value)}
                placeholder="Search student name, course, or quote..."
                className="w-full min-h-10 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] pl-9 pr-3.5 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              {[
                { id: 'all', label: 'All Testimonials' },
                { id: 'published', label: 'Published on Home' },
                { id: 'hidden', label: 'Hidden' },
              ].map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() =>
                    setTestimonialStatusFilter(f.id as 'all' | 'published' | 'hidden')
                  }
                  className={`min-h-9 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    testimonialStatusFilter === f.id
                      ? 'bg-emerald-500 text-slate-950'
                      : 'border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-emerald-500/50'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {filteredTestimonials.length === 0 ? (
            <p className="text-sm text-slate-500 py-10 text-center">
              {allTestimonialsList.length === 0
                ? 'No student testimonials have been submitted yet.'
                : 'No testimonials match your current search or filter.'}
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredTestimonials.map((t) => {
                const linkedStudent = studentLookupByUid.get(t.uid);
                const confirmingDelete = confirmDeleteTestimonialUid === t.uid;
                const draftCourse = testimonialCourseDrafts[t.uid] ?? t.courseLabel;
                const hasCourseChange =
                  draftCourse.trim().length > 0 && draftCourse.trim() !== t.courseLabel;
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
                    className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#080D0B] p-4 flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                          {t.passportPhotoUrl ? (
                            <img
                              src={t.passportPhotoUrl}
                              alt={t.studentName}
                              className="w-11 h-11 rounded-xl object-cover border border-slate-200 dark:border-slate-700 shrink-0"
                            />
                          ) : (
                            <div className="w-11 h-11 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 font-bold flex items-center justify-center text-xs shrink-0">
                              {initials}
                            </div>
                          )}
                          <div className="min-w-0">
                            <p className="text-sm font-bold text-slate-900 dark:text-white truncate">
                              {t.studentName}
                            </p>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                              {linkedStudent?.email || t.uid.slice(0, 12)}
                              {linkedStudent?.username ? ` · @${linkedStudent.username}` : ''}
                            </p>
                          </div>
                        </div>

                        <span
                          className={`text-[11px] font-bold shrink-0 ${
                            t.isPublished
                              ? 'text-emerald-600 dark:text-emerald-400'
                              : 'text-amber-600 dark:text-amber-400'
                          }`}
                        >
                          {t.isPublished ? 'Published' : 'Hidden'}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-300">
                        <span className="font-semibold">
                          {t.courseLabel}
                          {t.studyDuration ? ` · ${t.studyDuration}` : ''}
                        </span>
                        <span className="text-amber-500 font-bold">
                          {'★'.repeat(t.rating)} ({t.rating}/5)
                        </span>
                      </div>

                      <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed whitespace-pre-line">
                        &ldquo;{t.quote}&rdquo;
                      </p>

                      {/* Admin Course Override for Testimonial */}
                      <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-2.5 space-y-2">
                        <label className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 block">
                          Course Displayed on Testimonial (Admin Override)
                        </label>
                        <div className="flex flex-wrap gap-1.5">
                          <select
                            value={
                              TESTIMONIAL_COURSE_PRESETS.includes(draftCourse)
                                ? draftCourse
                                : ''
                            }
                            onChange={(e) => {
                              if (e.target.value) {
                                setTestimonialCourseDrafts((prev) => ({
                                  ...prev,
                                  [t.uid]: e.target.value,
                                }));
                              }
                            }}
                            aria-label={`Select course preset for ${t.studentName}`}
                            className="w-full sm:w-auto sm:flex-1 min-h-8 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#080D0B] px-2.5 text-[11px]"
                          >
                            <option value="">Choose course preset...</option>
                            {TESTIMONIAL_COURSE_PRESETS.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <input
                            type="text"
                            maxLength={120}
                            value={draftCourse}
                            onChange={(e) =>
                              setTestimonialCourseDrafts((prev) => ({
                                ...prev,
                                [t.uid]: e.target.value,
                              }))
                            }
                            placeholder="Type or pick course shown on testimonial"
                            className="flex-1 min-w-0 min-h-8 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#080D0B] px-2.5 text-[11px]"
                          />
                          <button
                            type="button"
                            disabled={testimonialModBusy || !hasCourseChange}
                            onClick={() =>
                              void handleUpdateTestimonialCourse(
                                t.uid,
                                draftCourse,
                                t.studentName
                              )
                            }
                            className="min-h-8 px-3 py-1 rounded-lg bg-emerald-500 text-slate-950 text-[11px] font-bold hover:bg-emerald-400 disabled:opacity-40 shrink-0"
                          >
                            Save Course
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[11px] text-slate-400 tabular-nums">
                        Updated {formatDateTimeShort(toMillis(t.updatedAt))}
                      </span>

                      <div className="flex flex-wrap items-center gap-2">
                        {linkedStudent && (
                          <button
                            type="button"
                            onClick={() => openStudentProfile(linkedStudent)}
                            className="min-h-8 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0B110F] text-[11px] font-semibold hover:border-emerald-500"
                          >
                            Student Profile
                          </button>
                        )}

                        <button
                          type="button"
                          disabled={testimonialModBusy}
                          onClick={() =>
                            void handleToggleTestimonialPublishRecord(t, !t.isPublished)
                          }
                          className="min-h-8 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0B110F] text-[11px] font-semibold hover:border-emerald-500 inline-flex items-center gap-1 disabled:opacity-50"
                        >
                          {t.isPublished ? (
                            <>
                              <EyeOff className="w-3 h-3" />
                              <span>Hide</span>
                            </>
                          ) : (
                            <>
                              <Eye className="w-3 h-3" />
                              <span>Publish</span>
                            </>
                          )}
                        </button>

                        {confirmingDelete ? (
                          <>
                            <button
                              type="button"
                              disabled={testimonialModBusy}
                              onClick={() => void handleDeleteStudentTestimonialAdmin(t.uid)}
                              className="min-h-8 px-2.5 py-1 rounded-lg bg-red-600 text-white text-[11px] font-bold hover:bg-red-500 disabled:opacity-50"
                            >
                              Confirm Delete
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteTestimonialUid(null)}
                              className="min-h-8 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-[11px] font-semibold"
                            >
                              Cancel
                            </button>
                          </>
                        ) : (
                          <button
                            type="button"
                            disabled={testimonialModBusy}
                            onClick={() => setConfirmDeleteTestimonialUid(t.uid)}
                            className="min-h-8 px-2.5 py-1 rounded-lg border border-red-500/40 text-red-600 dark:text-red-400 text-[11px] font-semibold hover:bg-red-500/10 inline-flex items-center gap-1 disabled:opacity-50"
                          >
                            <Trash2 className="w-3 h-3" />
                            <span>Delete</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* TAB 4: CLASS VIDEOS (YOUTUBE LINKS PER MODULE) */}
      {sectionTab === 'videos' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <form
            onSubmit={handleSaveClassVideo}
            className="lg:col-span-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-6 space-y-4"
          >
            <div className="space-y-1">
              <h2 className="text-base font-bold font-display flex items-center gap-2">
                <PlaySquare className="w-4 h-4 text-emerald-500" />
                <span>Attach YouTube Video to a Class Module</span>
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Paste any YouTube video URL (`youtube.com/watch?v=...`, `youtu.be/...`, or Shorts). Signed-in students see the embedded video inside that class automatically.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Course
                </label>
                <select
                  value={selectedVideoCourse.id}
                  onChange={(e) => {
                    const nextCourse =
                      COURSES_CATALOG.find((c) => c.id === e.target.value) ?? COURSES_CATALOG[0];
                    handleSelectVideoModule(nextCourse.id, nextCourse.modules[0].id);
                  }}
                  className="w-full min-h-11 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] px-3 text-xs font-semibold"
                >
                  {COURSES_CATALOG.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.code} · {c.shortTitle}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Module
                </label>
                <select
                  value={selectedVideoModule.id}
                  onChange={(e) =>
                    handleSelectVideoModule(selectedVideoCourse.id, e.target.value)
                  }
                  className="w-full min-h-11 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] px-3 text-xs font-semibold"
                >
                  {selectedVideoCourse.modules.map((m) => (
                    <option key={m.id} value={m.id}>
                      Module {m.romanNumeral} · {m.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                YouTube Video Link
              </label>
              <input
                type="url"
                required
                maxLength={300}
                value={videoUrlInput}
                onChange={(e) => setVideoUrlInput(e.target.value)}
                placeholder="https://www.youtube.com/watch?v=..."
                className="w-full min-h-11 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] px-3.5 text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Class Video Title (optional)
              </label>
              <input
                type="text"
                maxLength={140}
                value={videoTitleInput}
                onChange={(e) => setVideoTitleInput(e.target.value)}
                placeholder={`${selectedVideoModule.title} — Video Lesson`}
                className="w-full min-h-11 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] px-3.5 text-sm"
              />
            </div>

            {liveVideoPreviewUrl && (
              <div className="space-y-1.5">
                <p className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                  Live Video Preview
                </p>
                <div className="aspect-video w-full rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-black">
                  <iframe
                    src={liveVideoPreviewUrl}
                    title="YouTube video preview"
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                </div>
              </div>
            )}

            {videoError && (
              <p className="text-xs text-red-600 dark:text-red-400 font-semibold">{videoError}</p>
            )}
            {videoNotice && (
              <p className="text-xs text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5 font-semibold">
                <CheckCircle2 className="w-4 h-4" />
                <span>{videoNotice}</span>
              </p>
            )}

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="submit"
                disabled={videoSaving}
                className="min-h-11 px-5 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-sm hover:bg-emerald-400 flex items-center gap-2 disabled:opacity-60"
              >
                <Save className="w-4 h-4" />
                <span>{videoSaving ? 'Saving...' : 'Save Class Video'}</span>
              </button>

              {moduleVideos[selectedVideoModule.id] && (
                <button
                  type="button"
                  disabled={videoSaving}
                  onClick={() => handleDeleteClassVideo(selectedVideoModule.id)}
                  className="min-h-11 px-4 py-2.5 rounded-xl border border-red-500/40 bg-red-500/10 text-red-600 dark:text-red-300 font-semibold text-xs hover:bg-red-500/20 flex items-center gap-1.5"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Remove Video</span>
                </button>
              )}
            </div>
          </form>

          <section className="lg:col-span-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold font-display">
                All Modules Video Status
              </h2>
              <span className="text-xs text-slate-500 tabular-nums">
                {postedVideosCount} linked
              </span>
            </div>

            <div className="divide-y divide-slate-200 dark:divide-slate-800/80 max-h-[540px] overflow-y-auto">
              {COURSES_CATALOG.flatMap((course) =>
                course.modules.map((mod) => {
                  const posted = moduleVideos[mod.id];
                  const isEditing = mod.id === selectedVideoModule.id;
                  return (
                    <div
                      key={mod.id}
                      className={`py-3 px-2 rounded-lg flex flex-wrap items-center justify-between gap-3 text-xs ${
                        isEditing ? 'bg-emerald-500/5' : ''
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold text-slate-900 dark:text-slate-100 truncate">
                          {course.code} · Mod {mod.romanNumeral}: {mod.title}
                        </p>
                        {posted ? (
                          <p className="text-[11px] text-emerald-600 dark:text-emerald-400 truncate">
                            {posted.videoTitle || posted.youtubeUrl}
                          </p>
                        ) : (
                          <p className="text-[11px] text-slate-400">
                            No YouTube link posted yet
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {posted && (
                          <a
                            href={posted.youtubeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open YouTube video for ${mod.title}`}
                            className="min-h-9 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-emerald-500/60 inline-flex items-center gap-1"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={() => handleSelectVideoModule(course.id, mod.id)}
                          className="min-h-9 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] font-semibold hover:border-emerald-500/60 transition-colors"
                        >
                          {posted ? 'Edit Link' : 'Add Link'}
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </section>
        </div>
      )}

      {/* TAB 5: PROMOTIONS & FLYERS CMS */}
      {sectionTab === 'flyers' && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-5 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <h2 className="text-base font-bold font-display flex items-center gap-2">
                <Megaphone className="w-4 h-4 text-emerald-500" />
                <span>2027 Promotions &amp; Social Media Flyers</span>
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Manage campaign copy stored in Firestore ({publishedFlyersCount} live on site), edit text anytime, or export crisp 1080×1080 PNG flyers for WhatsApp and social media.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={flyerSaving}
                onClick={handleRestoreDefaultFlyers}
                className="min-h-10 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] text-xs font-semibold hover:border-emerald-500/60 transition-colors flex items-center gap-1.5 disabled:opacity-50"
              >
                <RefreshCw className="w-3.5 h-3.5 text-emerald-500" />
                <span>Sync 2027 Flyers to Cloud</span>
              </button>

              <button
                type="button"
                onClick={handleCreateNewFlyer}
                className="min-h-10 px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 text-xs font-bold hover:bg-emerald-400 transition-colors flex items-center gap-1.5"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>New Flyer</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Column: Campaign Flyers Roster */}
            <section className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold font-display">
                  Saved Campaigns ({promoFlyers.length})
                </h3>
                <span className="text-[11px] text-slate-500 tabular-nums">
                  {publishedFlyersCount} published
                </span>
              </div>

              {promoFlyers.length === 0 ? (
                <p className="text-xs text-slate-500 py-8 text-center">
                  No flyers yet. Click &quot;Sync 2027 Flyers to Cloud&quot; or &quot;New Flyer&quot;.
                </p>
              ) : (
                <div className="divide-y divide-slate-200 dark:divide-slate-800/80 max-h-[640px] overflow-y-auto">
                  {promoFlyers.map((flyer) => {
                    const isSelected = flyer.flyerId === selectedFlyerId;
                    return (
                      <button
                        key={flyer.flyerId}
                        type="button"
                        onClick={() => handleSelectFlyer(flyer)}
                        className={`w-full text-left py-3 px-3 rounded-xl transition-colors flex items-start gap-3 ${
                          isSelected
                            ? 'bg-emerald-500/10 border border-emerald-500/40'
                            : 'hover:bg-slate-50 dark:hover:bg-slate-900/50'
                        }`}
                      >
                        <img
                          src={resolveFlyerImageSrc(flyer.imageUrl)}
                          alt={flyer.title}
                          className="w-12 h-12 rounded-lg object-cover shrink-0 border border-slate-200 dark:border-slate-800"
                        />
                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="flex items-center justify-between gap-2 text-[11px]">
                            <span className="font-semibold text-emerald-600 dark:text-emerald-400 truncate">
                              {flyer.kicker || 'Campaign'}
                            </span>
                            <span
                              className={`inline-flex items-center gap-1 font-semibold shrink-0 ${
                                flyer.isPublished
                                  ? 'text-emerald-600 dark:text-emerald-400'
                                  : 'text-slate-400'
                              }`}
                            >
                              {flyer.isPublished ? (
                                <>
                                  <Eye className="w-3 h-3" />
                                  <span>Live</span>
                                </>
                              ) : (
                                <>
                                  <EyeOff className="w-3 h-3" />
                                  <span>Draft</span>
                                </>
                              )}
                            </span>
                          </div>
                          <p className="text-sm font-bold text-slate-900 dark:text-slate-100 leading-snug truncate">
                            {flyer.title}
                          </p>
                          <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                            {flyer.body}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </section>

            {/* Right Column: Live Canvas Flyer Preview + Editor */}
            <div className="lg:col-span-7 space-y-6">
              <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-5 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-sm font-bold font-display">
                    Live Flyer Preview (1080 × 1080 PNG)
                  </h3>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={handleDownloadFlyerPng}
                      disabled={!flyerPreviewUrl}
                      className="min-h-10 px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs hover:bg-emerald-400 transition-colors flex items-center gap-1.5 disabled:opacity-50"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download PNG</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleCopyFlyerText}
                      className="min-h-10 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] text-xs font-semibold hover:border-emerald-500/60 transition-colors flex items-center gap-1.5"
                    >
                      {flyerCopied ? (
                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      <span>{flyerCopied ? 'Copied' : 'Copy Copy'}</span>
                    </button>

                    <a
                      href={`https://wa.me/?text=${encodeURIComponent(formattedFlyerCopy)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-10 px-3.5 py-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-xs font-semibold hover:bg-emerald-500/20 transition-colors inline-flex items-center gap-1.5"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>

                <canvas ref={flyerCanvasRef} className="hidden" />
                <div className="max-w-md mx-auto">
                  {flyerPreviewUrl ? (
                    <img
                      src={flyerPreviewUrl}
                      alt={`Flyer preview for ${flyerTitle}`}
                      className="w-full aspect-square rounded-xl border border-slate-200 dark:border-slate-800 object-cover shadow-lg"
                    />
                  ) : (
                    <div className="w-full aspect-square rounded-xl bg-slate-100 dark:bg-slate-900 flex items-center justify-center text-xs text-slate-500">
                      Rendering flyer preview...
                    </div>
                  )}
                </div>
              </section>

              <form
                onSubmit={handleSaveFlyer}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-5 sm:p-6 space-y-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-sm font-bold font-display">Edit Flyer Copy &amp; Style</h3>
                  <label className="inline-flex items-center gap-2 text-xs font-semibold cursor-pointer">
                    <input
                      type="checkbox"
                      checked={flyerPublished}
                      onChange={(e) => setFlyerPublished(e.target.checked)}
                      className="w-4 h-4 accent-emerald-500 rounded"
                    />
                    <span>Publish on Academy Site</span>
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Kicker Label
                    </label>
                    <input
                      type="text"
                      maxLength={80}
                      value={flyerKicker}
                      onChange={(e) => setFlyerKicker(e.target.value)}
                      placeholder="2027 Enrollment"
                      className="w-full min-h-11 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] px-3.5 text-sm"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Visual Theme
                    </label>
                    <select
                      value={flyerTheme}
                      onChange={(e) => setFlyerTheme(e.target.value as FlyerTheme)}
                      className="w-full min-h-11 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] px-3 text-sm font-medium"
                    >
                      {FLYER_THEMES.map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Flyer Artwork Image
                  </label>
                  <select
                    value={flyerImageUrl}
                    onChange={(e) => setFlyerImageUrl(e.target.value)}
                    className="w-full min-h-11 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] px-3 text-sm font-medium"
                  >
                    {FLYER_IMAGE_OPTIONS.map((opt) => (
                      <option key={opt.key} value={opt.key}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Flyer Headline
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={120}
                    value={flyerTitle}
                    onChange={(e) => setFlyerTitle(e.target.value)}
                    className="w-full min-h-11 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] px-3.5 text-sm"
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                    <label className="font-semibold">Flyer Body Copy</label>
                    <span className="tabular-nums">{flyerBody.length}/2500</span>
                  </div>
                  <textarea
                    rows={8}
                    required
                    maxLength={2500}
                    value={flyerBody}
                    onChange={(e) => setFlyerBody(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] p-3.5 text-sm leading-relaxed"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Call-to-Action Footer Label
                    </label>
                    <input
                      type="text"
                      maxLength={60}
                      value={flyerCtaLabel}
                      onChange={(e) => setFlyerCtaLabel(e.target.value)}
                      placeholder="Start Learning"
                      className="w-full min-h-11 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] px-3.5 text-sm"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Display Order
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={1000}
                      value={flyerSortOrder}
                      onChange={(e) => setFlyerSortOrder(Number(e.target.value))}
                      className="w-full min-h-11 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] px-3.5 text-sm tabular-nums"
                    />
                  </div>
                </div>

                {flyerError && (
                  <p className="text-xs text-red-600 dark:text-red-400 font-semibold">{flyerError}</p>
                )}
                {flyerNotice && (
                  <p className="text-xs text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5 font-semibold">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{flyerNotice}</span>
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <button
                    type="submit"
                    disabled={flyerSaving}
                    className="min-h-11 px-5 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-sm hover:bg-emerald-400 flex items-center gap-2 disabled:opacity-60"
                  >
                    <Save className="w-4 h-4" />
                    <span>{flyerSaving ? 'Saving...' : 'Save Flyer to Cloud'}</span>
                  </button>

                  {promoFlyers.some((f) => f.flyerId === selectedFlyerId) && (
                    <button
                      type="button"
                      disabled={flyerSaving}
                      onClick={() => handleDeleteFlyer(selectedFlyerId)}
                      className="min-h-11 px-4 py-2.5 rounded-xl border border-red-500/40 bg-red-500/10 text-red-600 dark:text-red-300 font-semibold text-xs hover:bg-red-500/20 flex items-center gap-1.5"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete Flyer</span>
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* TAB 6: TRAFFIC & LIVE CONFIG */}
      {sectionTab === 'traffic' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-6">
            <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold font-display">
                  Traffic by Section
                </h2>
                <span className="text-xs text-slate-500 tabular-nums">
                  {analytics.totalTrackedVisits.toLocaleString()} student visits
                </span>
              </div>

              {analytics.routeBreakdown.length === 0 ? (
                <p className="text-sm text-slate-500 py-6 text-center">
                  Route breakdown appears as signed-in learners browse the academy.
                </p>
              ) : (
                <div className="space-y-3">
                  {analytics.routeBreakdown.map((route) => (
                    <div key={route.path} className="space-y-1">
                      <div className="flex items-center justify-between text-xs tabular-nums">
                        <span className="font-mono font-semibold text-slate-800 dark:text-slate-200">
                          {route.path}
                        </span>
                        <span className="text-slate-500 dark:text-slate-400">
                          {route.count} ({route.sharePct}%)
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                        <div
                          style={{ width: `${Math.max(4, route.sharePct)}%` }}
                          className="h-full rounded-full bg-emerald-500"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>

            <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold font-display flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-emerald-500" />
                  <span>Recent Authenticated Visits</span>
                </h2>
                <span className="text-xs text-slate-500 tabular-nums">
                  Latest {Math.min(40, studentVisits.length)}
                </span>
              </div>

              {studentVisits.length === 0 ? (
                <p className="text-sm text-slate-500 py-8 text-center">
                  Visitor logs appear as signed-in learners navigate the academy.
                </p>
              ) : (
                <div className="divide-y divide-slate-200 dark:divide-slate-800/80 max-h-80 overflow-y-auto">
                  {studentVisits.slice(0, 40).map((v) => {
                    const who = studentLookupByUid.get(v.uid);
                    return (
                      <div
                        key={v.visitId}
                        className="py-2.5 flex items-center justify-between gap-3 text-xs"
                      >
                        <div className="min-w-0">
                          <span className="font-mono font-semibold text-slate-700 dark:text-slate-200">
                            {v.path}
                          </span>
                          <span className="text-slate-400 mx-1.5">·</span>
                          <span className="text-slate-500 dark:text-slate-400 truncate">
                            {who
                              ? `${who.displayName}${who.username ? ` (@${who.username})` : ''}`
                              : v.uid.slice(0, 10)}
                          </span>
                        </div>
                        <span className="text-slate-400 tabular-nums shrink-0">
                          {formatRelativeTime(toMillis(v.visitedAt), nowMs)}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          </div>

          <form
            onSubmit={handleSaveConfig}
            className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-6 space-y-4 h-fit"
          >
            <h2 className="text-base font-bold font-display">
              Live Academy Configuration
            </h2>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Top Announcement Banner
              </label>
              <input
                type="text"
                maxLength={300}
                value={announcement}
                onChange={(e) => setAnnouncement(e.target.value)}
                className="w-full min-h-11 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] px-3.5 text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Official WhatsApp Community Invite URL
              </label>
              <input
                type="url"
                maxLength={300}
                value={whatsappUrl}
                onChange={(e) => setWhatsappUrl(e.target.value)}
                className="w-full min-h-11 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] px-3.5 text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Cohort Spotlight Title
              </label>
              <input
                type="text"
                maxLength={120}
                value={cohortBannerTitle}
                onChange={(e) => setCohortBannerTitle(e.target.value)}
                className="w-full min-h-11 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] px-3.5 text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Cohort Spotlight Subtitle
              </label>
              <textarea
                rows={2}
                maxLength={240}
                value={cohortBannerSubtitle}
                onChange={(e) => setCohortBannerSubtitle(e.target.value)}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] p-3 text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Active Learners Baseline
              </label>
              <input
                type="number"
                min={0}
                max={1000000}
                value={activeLearnersBaseline}
                onChange={(e) => setActiveLearnersBaseline(Number(e.target.value))}
                className="w-full min-h-11 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] px-3.5 text-sm tabular-nums"
              />
            </div>

            {savedNotice && (
              <p className="text-xs text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                <span>{savedNotice}</span>
              </p>
            )}

            <button
              type="submit"
              disabled={saving}
              className="min-h-11 px-5 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-semibold text-sm hover:bg-emerald-400 flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              <span>{saving ? 'Saving...' : 'Publish Config'}</span>
            </button>
          </form>
        </div>
      )}

      {/* TAB 7: ADMISSION & CONTACT INQUIRIES */}
      {sectionTab === 'inquiries' && (
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold font-display flex items-center gap-2">
                <Mail className="w-4 h-4 text-emerald-500" />
                <span>Admission Applications &amp; Contact Messages</span>
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Submissions sent through the Admission and Contact Us pages for Jos, Lagos, and Online classes.
              </p>
            </div>
            <button
              type="button"
              onClick={() => void loadInquiries()}
              disabled={inquiriesLoading}
              className="min-h-10 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold hover:border-emerald-500 flex items-center gap-2 disabled:opacity-60"
            >
              <RefreshCw className="w-3.5 h-3.5 text-emerald-500" />
              <span>{inquiriesLoading ? 'Refreshing...' : 'Refresh List'}</span>
            </button>
          </div>

          {inquiriesError && (
            <div className="rounded-xl border border-red-500/40 bg-red-500/10 p-3.5 text-xs text-red-700 dark:text-red-300 font-semibold">
              {inquiriesError}
            </div>
          )}

          {inquiriesList.length === 0 ? (
            <p className="text-sm text-slate-500 py-10 text-center">
              {inquiriesLoading
                ? 'Loading inquiry records...'
                : 'No admission or contact inquiries submitted yet.'}
            </p>
          ) : (
            <div className="divide-y divide-slate-200 dark:divide-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
              {inquiriesList.map((inq) => (
                <div
                  key={inq.id}
                  className="p-4 sm:p-5 bg-white dark:bg-[#0B110F] space-y-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`px-2.5 py-0.5 rounded text-[11px] font-bold uppercase tracking-wide ${
                          inq.type === 'admission'
                            ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                            : 'bg-sky-500/15 text-sky-700 dark:text-sky-300'
                        }`}
                      >
                        {inq.type === 'admission' ? 'Admission' : 'Contact'}
                      </span>
                      <span className="font-mono text-xs font-bold text-slate-500">
                        {inq.referenceId}
                      </span>
                      <span className="text-sm font-bold text-slate-900 dark:text-white">
                        {inq.fullName}
                      </span>
                    </div>
                    <span className="text-xs text-slate-500 tabular-nums">
                      {formatDateTimeShort(Date.parse(inq.createdAt) || 0)}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-x-5 gap-y-1 text-xs text-slate-600 dark:text-slate-300">
                    <span>
                      <strong className="font-semibold">Email:</strong>{' '}
                      <a href={`mailto:${inq.email}`} className="underline">
                        {inq.email}
                      </a>
                    </span>
                    {inq.phone && (
                      <span>
                        <strong className="font-semibold">Phone:</strong>{' '}
                        <a href={`tel:${inq.phone}`} className="underline">
                          {inq.phone}
                        </a>
                      </span>
                    )}
                    {inq.campus && (
                      <span>
                        <strong className="font-semibold">Campus:</strong> {inq.campus}
                      </span>
                    )}
                    {inq.course && (
                      <span>
                        <strong className="font-semibold">Program/Topic:</strong> {inq.course}
                      </span>
                    )}
                    {inq.schedule && (
                      <span>
                        <strong className="font-semibold">Schedule:</strong> {inq.schedule}
                      </span>
                    )}
                  </div>

                  {inq.message && (
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-[#080D0B] rounded-lg p-3 leading-relaxed">
                      {inq.message}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* TAB 8: PAYSTACK PAYMENTS & VERIFICATION LEDGER */}
      {sectionTab === 'paystack' && (
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-6 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-lg font-bold font-display flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-emerald-500" />
                  <span>Paystack Course Payments Ledger</span>
                </h2>
                <span
                  className={`px-2.5 py-0.5 rounded text-[11px] font-bold uppercase tracking-wide ${
                    paystackMode === 'live'
                      ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                      : paystackMode === 'test'
                        ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                        : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {paystackMode === 'live'
                    ? 'Live Mode'
                    : paystackMode === 'test'
                      ? 'Test Mode (sk_test)'
                      : 'Key Not Set'}
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Real-time verified course tuition transactions tagged for Intech Academy (`site: intech-academy`) so scratch card payments stay isolated.
              </p>
            </div>

            <button
              type="button"
              onClick={() => void loadPaystackTransactions()}
              disabled={paystackLoading}
              className="min-h-10 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold hover:border-emerald-500 flex items-center gap-2 disabled:opacity-60"
            >
              <RefreshCw className={`w-3.5 h-3.5 text-emerald-500 ${paystackLoading ? 'animate-spin' : ''}`} />
              <span>{paystackLoading ? 'Syncing...' : 'Refresh from Paystack'}</span>
            </button>
          </div>

          {!paystackConfigured && (
            <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-4 text-xs text-amber-900 dark:text-amber-200 space-y-1">
              <p className="font-bold">Connect Your Paystack Secret Key</p>
              <p>
                Add <code className="font-mono font-bold">PAYSTACK_SECRET_KEY</code> (
                <code className="font-mono">sk_test_...</code>) in{' '}
                <strong>Vercel Project Settings → Environment Variables</strong> (then{' '}
                <strong>Redeploy</strong>) or in <strong>AI Studio Settings → Secrets</strong> (and restart the server). Optional webhook URL:{' '}
                <code className="font-mono">/api/paystack/webhook</code>.
              </p>
            </div>
          )}

          {/* Summary KPI Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] p-4 space-y-1">
              <p className="text-xs text-slate-500 dark:text-slate-400">Verified Tuition Revenue</p>
              <p className="text-2xl font-extrabold font-display tabular-nums text-emerald-600 dark:text-emerald-400">
                {formatNairaAmount(paystackRevenueNaira)}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] p-4 space-y-1">
              <p className="text-xs text-slate-500 dark:text-slate-400">Successful Checkouts</p>
              <p className="text-2xl font-extrabold font-display tabular-nums">
                {paystackTransactions.length}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] p-4 space-y-1">
              <p className="text-xs text-slate-500 dark:text-slate-400">Webhook &amp; Key Status</p>
              <p className="text-sm font-bold mt-1">
                {paystackConfigured
                  ? paystackMode === 'live'
                    ? 'Active · Live Payments'
                    : 'Active · Test Mode Ready'
                  : 'Waiting for PAYSTACK_SECRET_KEY'}
              </p>
            </div>
          </div>

          {/* Quick Link to Dedicated Course Pricing Section */}
          <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-0.5">
              <p className="text-sm font-bold text-slate-900 dark:text-white">
                Course Tuition Prices &amp; Free/Paid Access
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Manage custom Naira fees or toggle any course Free/Paid—updates reflect live on the public homepage, catalog, and checkout.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSectionTab('pricing')}
              className="min-h-10 px-4 py-2 rounded-xl bg-[#2E7D32] hover:bg-[#1B5E20] dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-slate-950 text-xs font-extrabold inline-flex items-center gap-1.5 transition-colors"
            >
              <Tag className="w-3.5 h-3.5" />
              <span>Open Course Pricing &amp; Fees</span>
            </button>
          </div>

          {/* Verify Reference Manually */}
          <form
            onSubmit={handleManualVerifyPaystackRef}
            className="flex flex-wrap items-center gap-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] p-3.5"
          >
            <input
              type="text"
              value={manualVerifyRef}
              onChange={(e) => setManualVerifyRef(e.target.value)}
              placeholder="Paste Paystack reference (e.g. INT-COURSE01-...) to verify manually"
              className="flex-1 min-w-[240px] min-h-10 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0B110F] px-3 text-xs font-mono"
            />
            <button
              type="submit"
              disabled={verifyingRefBusy || !manualVerifyRef.trim()}
              className="min-h-10 px-4 py-2 rounded-lg bg-[#2E7D32] dark:bg-emerald-500 text-white dark:text-slate-950 text-xs font-bold hover:bg-[#1B5E20] dark:hover:bg-emerald-400 disabled:opacity-50"
            >
              {verifyingRefBusy ? 'Verifying...' : 'Verify Reference'}
            </button>
          </form>

          {paystackNotice && (
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3.5 text-xs text-emerald-700 dark:text-emerald-300 font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{paystackNotice}</span>
            </div>
          )}

          {paystackError && (
            <div className="rounded-xl border border-red-500/40 bg-red-500/10 p-3.5 text-xs text-red-700 dark:text-red-300 font-semibold flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>{paystackError}</span>
            </div>
          )}

          {paystackTransactions.length === 0 ? (
            <p className="text-sm text-slate-500 py-10 text-center">
              {paystackLoading
                ? 'Loading Paystack course transactions...'
                : 'No verified Paystack course payments recorded yet.'}
            </p>
          ) : (
            <div className="divide-y divide-slate-200 dark:divide-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
              {paystackTransactions.map((tx) => {
                const existingMeta = tx.uid ? studyMetaByUid[tx.uid] : undefined;
                const isAlreadySynced =
                  Boolean(existingMeta) &&
                  existingMeta?.receiptNumber === tx.receiptNumber &&
                  existingMeta?.receiptStatus === 'processed';
                const isSyncingThis = syncingTxRef === tx.reference;

                return (
                  <div
                    key={tx.reference}
                    className="p-4 sm:p-5 bg-white dark:bg-[#0B110F] flex flex-wrap items-center justify-between gap-4"
                  >
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                          {tx.courseCode}
                        </span>
                        <span className="text-sm font-bold text-slate-900 dark:text-white">
                          {tx.studentName || tx.studentEmail || 'Student'}
                        </span>
                        <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[11px] font-semibold">
                          {tx.paymentPlan === 'deposit50' ? '50% Deposit' : 'Full Tuition'}
                        </span>
                        <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-[11px] font-semibold">
                          {formatStudyModeLabel(tx.studyMode)}
                        </span>
                        {tx.mode === 'test' && (
                          <span className="px-2 py-0.5 rounded bg-amber-500/15 text-amber-700 dark:text-amber-300 text-[10px] font-bold uppercase">
                            Test
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-300">
                        {tx.courseTitle} · {tx.studentEmail}
                        {tx.phone ? ` · ${tx.phone}` : ''}
                      </p>
                      <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                        Ref: {tx.reference} · Receipt: {tx.receiptNumber} · Channel:{' '}
                        {tx.channel || 'card'} ·{' '}
                        {formatDateTimeShort(Date.parse(tx.paidAt) || 0)}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 shrink-0">
                      <p className="text-base sm:text-lg font-extrabold font-display tabular-nums text-emerald-600 dark:text-emerald-400">
                        {formatNairaAmount(tx.amountNaira)}
                      </p>
                      {tx.uid && (
                        <button
                          type="button"
                          disabled={isSyncingThis || isAlreadySynced}
                          onClick={() => void handleSyncPaystackToStudent(tx)}
                          className={`min-h-9 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors inline-flex items-center gap-1.5 ${
                            isAlreadySynced
                              ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 cursor-default'
                              : 'bg-[#2E7D32] dark:bg-emerald-500 text-white dark:text-slate-950 hover:bg-[#1B5E20] dark:hover:bg-emerald-400 disabled:opacity-60'
                          }`}
                        >
                          <Receipt className="w-3.5 h-3.5" />
                          <span>
                            {isAlreadySynced
                              ? 'Synced to Student'
                              : isSyncingThis
                                ? 'Syncing...'
                                : 'Sync to Student Receipt'}
                          </span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* TAB 9: DEDICATED COURSE PRICING & FEES SECTION */}
      {sectionTab === 'pricing' && (
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-6 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-lg font-bold font-display flex items-center gap-2">
                  <Tag className="w-4 h-4 text-emerald-500" />
                  <span>Course Pricing &amp; Free/Paid Access Manager</span>
                </h2>
                <span className="px-2.5 py-0.5 rounded bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-[11px] font-bold uppercase tracking-wide">
                  Instant Live Sync
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Set tuition fees in Naira (₦) or switch any course between Paid Tuition and Free Open Access. Every saved price updates the public Homepage, Course Catalog, Admissions Page, and Paystack Checkout immediately.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setSectionTab('paystack')}
              className="min-h-10 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold hover:border-emerald-500 flex items-center gap-2"
            >
              <CreditCard className="w-3.5 h-3.5 text-emerald-500" />
              <span>View Paystack Transactions</span>
            </button>
          </div>

          {/* Pricing Summary Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] p-4 space-y-1">
              <p className="text-xs text-slate-500 dark:text-slate-400">Total Courses</p>
              <p className="text-2xl font-extrabold font-display tabular-nums">
                {Object.values(effectivePricingMap).length}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] p-4 space-y-1">
              <p className="text-xs text-slate-500 dark:text-slate-400">Paid Courses</p>
              <p className="text-2xl font-extrabold font-display tabular-nums text-emerald-600 dark:text-emerald-400">
                {Object.values(effectivePricingMap).filter((c) => !c.isFree).length}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] p-4 space-y-1">
              <p className="text-xs text-slate-500 dark:text-slate-400">Free Open Access</p>
              <p className="text-2xl font-extrabold font-display tabular-nums">
                {Object.values(effectivePricingMap).filter((c) => c.isFree).length}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] p-4 space-y-1">
              <p className="text-xs text-slate-500 dark:text-slate-400">Lowest Paid Tuition</p>
              <p className="text-2xl font-extrabold font-display tabular-nums">
                {(() => {
                  const paid = Object.values(effectivePricingMap).filter((c) => !c.isFree);
                  if (paid.length === 0) return 'FREE';
                  return formatNairaAmount(Math.min(...paid.map((c) => c.fullTuitionNaira)));
                })()}
              </p>
            </div>
          </div>

          {pricingNotice && (
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-700 dark:text-emerald-300 font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{pricingNotice}</span>
            </div>
          )}

          {pricingError && (
            <div className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs text-red-700 dark:text-red-300 font-semibold flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>{pricingError}</span>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Object.values(effectivePricingMap).map((item) => {
              const draftVal = pricingDraftTuition[item.courseId] ?? String(item.fullTuitionNaira);
              const isBusy = pricingBusyCourseId === item.courseId;
              const isModified =
                item.isFree || item.fullTuitionNaira !== item.defaultTuitionNaira;

              return (
                <div
                  key={item.courseId}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#080D0B] p-4 sm:p-5 space-y-4 flex flex-col justify-between"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-extrabold text-emerald-700 dark:text-emerald-400">
                        {item.code}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-md text-[11px] font-extrabold uppercase tracking-wide tabular-nums ${
                          item.isFree
                            ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                            : 'bg-white dark:bg-[#0B110F] border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100'
                        }`}
                      >
                        {item.isFree
                          ? 'FREE · Open Access'
                          : formatNairaAmount(item.fullTuitionNaira)}
                      </span>
                    </div>
                    <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-snug">
                      {item.shortTitle}
                    </h3>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                      Default fee: {formatNairaAmount(item.defaultTuitionNaira)} &middot; 50% Deposit:{' '}
                      {item.isFree
                        ? '₦0'
                        : formatNairaAmount(Math.round(item.fullTuitionNaira / 2))}
                    </p>
                  </div>

                  <div className="space-y-2.5 pt-2 border-t border-slate-200 dark:border-slate-800">
                    <div className="space-y-1">
                      <label
                        htmlFor={`admin-price-${item.courseId}`}
                        className="block text-[11px] font-bold text-slate-600 dark:text-slate-300"
                      >
                        Set Tuition Fee (₦ NGN)
                      </label>
                      <div className="flex items-center gap-2">
                        <input
                          id={`admin-price-${item.courseId}`}
                          type="number"
                          min={100}
                          step={500}
                          value={draftVal}
                          onChange={(e) =>
                            setPricingDraftTuition((prev) => ({
                              ...prev,
                              [item.courseId]: e.target.value,
                            }))
                          }
                          disabled={isBusy}
                          className="w-full min-h-10 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B110F] px-3 text-sm font-mono font-bold tabular-nums focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        />
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() =>
                            void handleSaveCoursePricing(item.courseId, item.isFree, draftVal)
                          }
                          className="min-h-10 px-4 py-2 rounded-xl bg-[#2E7D32] hover:bg-[#1B5E20] dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-slate-950 text-xs font-extrabold shrink-0 transition-colors disabled:opacity-60"
                        >
                          {isBusy ? 'Saving...' : 'Save Price'}
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() =>
                          void handleSaveCoursePricing(item.courseId, !item.isFree, draftVal)
                        }
                        className={`flex-1 min-h-9 px-3 py-1.5 rounded-xl text-xs font-bold transition-colors disabled:opacity-60 ${
                          item.isFree
                            ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 hover:opacity-90'
                            : 'border border-emerald-500/50 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/10'
                        }`}
                      >
                        {item.isFree ? 'Switch to Paid' : 'Make Course Free'}
                      </button>
                      {isModified && (
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() =>
                            void handleSaveCoursePricing(
                              item.courseId,
                              false,
                              String(item.defaultTuitionNaira)
                            )
                          }
                          className="min-h-9 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:border-emerald-500 transition-colors disabled:opacity-60"
                        >
                          Reset
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Admin Student Profile Detail Modal */}
      {selectedStudent && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label={`Student profile for ${selectedStudent.displayName}`}
          onClick={() => setSelectedProfileUid(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] shadow-2xl"
          >
            {/* Modal Header */}
            <div className="sticky top-0 z-10 bg-white/95 dark:bg-[#0B110F]/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-5 sm:px-7 py-4 flex items-start justify-between gap-4">
              <div className="flex items-start gap-3.5 min-w-0">
                {selectedStudent.passportPhotoUrl ? (
                  <img
                    src={selectedStudent.passportPhotoUrl}
                    alt={selectedStudent.displayName}
                    className="w-12 h-12 rounded-xl object-cover border border-emerald-500/40 shrink-0"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 font-extrabold font-display flex items-center justify-center text-base shrink-0">
                    {selectedStudent.displayName.slice(0, 2).toUpperCase()}
                  </div>
                )}
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-lg sm:text-xl font-extrabold font-display text-slate-900 dark:text-white truncate">
                      {selectedStudent.displayName}
                    </h2>
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                      {TRACK_LABELS[selectedStudent.activeTrack]}
                    </span>
                    {selectedStudent.sex && (
                      <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        · {selectedStudent.sex}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    <span>
                      {selectedStudent.username ? `@${selectedStudent.username}` : 'Username pending'}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <Mail className="w-3 h-3" />
                      {selectedStudent.email || 'No email'}
                    </span>
                    {selectedStudent.phone && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1">
                          <Phone className="w-3 h-3" />
                          {selectedStudent.phone}
                        </span>
                      </>
                    )}
                    <span aria-hidden="true">·</span>
                    <span className="font-mono text-[11px]">ID: {selectedStudent.uid.slice(0, 12)}</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProfileUid(null)}
                aria-label="Close student profile"
                className="min-h-10 min-w-10 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-500 hover:text-slate-900 dark:hover:text-white hover:border-emerald-500/60 shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 sm:p-7 space-y-6">
              {/* Top 4 Profile KPIs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#080D0B] p-4 space-y-1">
                  <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-emerald-500" />
                    <span>Started / Joined</span>
                  </p>
                  <p className="text-base font-extrabold font-display tabular-nums">
                    {formatDateShort(selectedStudent.joinedAtMs)}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                    {selectedStudent.planStartDate
                      ? `Plan Start: ${selectedStudent.planStartDate}`
                      : `Last active ${formatRelativeTime(selectedStudent.lastActiveAtMs, nowMs)}`}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#080D0B] p-4 space-y-1">
                  <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5 text-emerald-500" />
                    <span>Tests Taken</span>
                  </p>
                  <p className="text-base font-extrabold font-display tabular-nums">
                    {selectedStudent.testsCount} total
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                    {selectedStudent.gradedTestsCount} graded · {selectedStudent.practiceRunsCount}{' '}
                    practice
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#080D0B] p-4 space-y-1">
                  <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                    <TrendingUp className="w-3.5 h-3.5 text-emerald-500" />
                    <span>Score Performance</span>
                  </p>
                  <p className="text-base font-extrabold font-display tabular-nums text-emerald-600 dark:text-emerald-400">
                    {selectedStudent.avgScorePct !== null
                      ? `${selectedStudent.avgScorePct}% avg`
                      : 'No scores yet'}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                    {selectedStudent.bestScorePct !== null
                      ? `Best ${selectedStudent.bestScorePct}% · ${selectedStudent.passedTestsCount} passed`
                      : 'Waiting for first test'}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#080D0B] p-4 space-y-1">
                  <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                    <UserIcon className="w-3.5 h-3.5 text-emerald-500" />
                    <span>XP · Streak · Visits</span>
                  </p>
                  <p className="text-base font-extrabold font-display tabular-nums">
                    {selectedStudent.xp.toLocaleString()} XP
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                    {selectedStudent.currentStreak}d streak (best {selectedStudent.bestStreak}d) ·{' '}
                    {selectedStudent.visitCount} visits
                  </p>
                </div>
              </div>

              {/* Admin-Editable Full Student Biodata, Passport & Study Duration Form */}
              <form
                onSubmit={handleSaveStudentStudyDuration}
                className="rounded-2xl border border-emerald-500/40 bg-emerald-500/5 p-5 space-y-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-bold font-display flex items-center gap-2">
                      <Camera className="w-4 h-4 text-emerald-500" />
                      <span>Full Student Biodata, Passport &amp; Study Duration (Admin Input)</span>
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      Enter this student&apos;s official name, passport photograph, sex, date of birth, contact details, and study duration. Name &amp; passport face automatically appear on any front-page testimonial they write.
                    </p>
                  </div>
                  {selectedStudent.studyDurationUpdatedAtMs > 0 && (
                    <span className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                      Updated {formatDateTimeShort(selectedStudent.studyDurationUpdatedAtMs)}
                    </span>
                  )}
                </div>

                {/* Passport Photo + Name / Sex / DOB */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
                  <div className="md:col-span-4 flex flex-col items-center sm:items-start gap-2.5">
                    <div className="w-28 h-28 rounded-2xl border-2 border-dashed border-emerald-500/40 bg-white dark:bg-[#080D0B] overflow-hidden flex items-center justify-center shrink-0">
                      {passportInput ? (
                        <img
                          src={passportInput}
                          alt="Student passport preview"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="text-center px-2 space-y-1">
                          <Camera className="w-6 h-6 text-slate-400 mx-auto" />
                          <p className="text-[10px] text-slate-400">No passport</p>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <label className="cursor-pointer min-h-9 px-3 py-1.5 rounded-lg bg-emerald-500 text-slate-950 font-bold text-[11px] hover:bg-emerald-400 inline-flex items-center gap-1.5">
                        <Camera className="w-3.5 h-3.5" />
                        <span>{passportProcessing ? 'Processing...' : 'Upload Passport'}</span>
                        <input
                          type="file"
                          accept="image/jpeg,image/png,image/webp"
                          onChange={(e) => void handlePassportFileChange(e)}
                          className="sr-only"
                        />
                      </label>
                      {passportInput && (
                        <button
                          type="button"
                          onClick={() => setPassportInput('')}
                          className="min-h-9 px-2.5 py-1.5 rounded-lg border border-red-500/40 text-[11px] font-semibold text-red-600 dark:text-red-400 hover:bg-red-500/10"
                        >
                          Remove
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className="sm:col-span-2 space-y-1.5">
                      <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                        Official Full Name
                      </label>
                      <input
                        type="text"
                        maxLength={80}
                        value={fullNameInput}
                        onChange={(e) => setFullNameInput(e.target.value)}
                        placeholder="Student full name (shown on testimonial & profile)"
                        className="w-full min-h-10 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080D0B] px-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                        Sex
                      </label>
                      <select
                        value={sexInput}
                        onChange={(e) => setSexInput(e.target.value as StudentSex)}
                        className="w-full min-h-10 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080D0B] px-3 text-sm"
                      >
                        <option value="">Not specified</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                        Date of Birth (DOB)
                      </label>
                      <input
                        type="date"
                        value={dobInput}
                        onChange={(e) => setDobInput(e.target.value)}
                        className="w-full min-h-10 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080D0B] px-3 text-sm"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        maxLength={30}
                        value={phoneInput}
                        onChange={(e) => setPhoneInput(e.target.value)}
                        placeholder="e.g. +234 800 000 0000"
                        className="w-full min-h-10 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080D0B] px-3 text-sm"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                        Address / City
                      </label>
                      <input
                        type="text"
                        maxLength={200}
                        value={addressInput}
                        onChange={(e) => setAddressInput(e.target.value)}
                        placeholder="Residential address or city"
                        className="w-full min-h-10 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080D0B] px-3 text-sm"
                      />
                    </div>
                  </div>
                </div>

                {/* Duration & Instructor Notes */}
                <div className="space-y-2 pt-2 border-t border-emerald-500/20">
                  <label className="text-xs font-semibold text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-emerald-500" />
                    <span>Duration of Study</span>
                  </label>
                  <input
                    type="text"
                    maxLength={100}
                    value={durationInput}
                    onChange={(e) => setDurationInput(e.target.value)}
                    placeholder="e.g. 8 Weeks (Dec 2026 – Jan 2027) or 3 Months Physical + Online"
                    className="w-full min-h-11 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080D0B] px-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                  <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                    <span className="text-[11px] text-slate-500 mr-1">Quick presets:</span>
                    {['4 Weeks', '8 Weeks', '3 Months', '6 Months', '1 Year'].map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setDurationInput(preset)}
                        className="px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0B110F] text-[11px] font-semibold hover:border-emerald-500 transition-colors"
                      >
                        {preset}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2 pt-2 border-t border-emerald-500/20">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label className="text-xs font-semibold text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
                      <MessageSquareQuote className="w-3.5 h-3.5 text-emerald-500" />
                      <span>Course Shown on Student Testimonial (Admin Override)</span>
                    </label>
                    {testimonialCourseInput && (
                      <button
                        type="button"
                        onClick={() => setTestimonialCourseInput('')}
                        className="text-[11px] font-semibold text-slate-500 hover:text-red-500"
                      >
                        Clear (let student choose)
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <select
                      value={
                        TESTIMONIAL_COURSE_PRESETS.includes(testimonialCourseInput)
                          ? testimonialCourseInput
                          : ''
                      }
                      onChange={(e) => setTestimonialCourseInput(e.target.value)}
                      className="w-full min-h-10 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080D0B] px-3 text-xs sm:text-sm"
                    >
                      <option value="">Select preset course (or type custom →)</option>
                      {TESTIMONIAL_COURSE_PRESETS.map((preset) => (
                        <option key={preset} value={preset}>
                          {preset}
                        </option>
                      ))}
                    </select>
                    <input
                      type="text"
                      maxLength={120}
                      value={testimonialCourseInput}
                      onChange={(e) => setTestimonialCourseInput(e.target.value)}
                      placeholder="Leave blank to let student choose, or type course"
                      className="w-full min-h-10 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080D0B] px-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                    Instructor / Cohort Note (optional)
                  </label>
                  <textarea
                    rows={2}
                    maxLength={500}
                    value={adminNoteInput}
                    onChange={(e) => setAdminNoteInput(e.target.value)}
                    placeholder="Attendance schedule, physical/online mode, or project feedback..."
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080D0B] p-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                {/* Admin-Only Amount Paid (₦) & Printable Receipt Controls */}
                <div className="pt-4 border-t border-emerald-500/20 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h4 className="text-sm font-bold font-display flex items-center gap-2">
                        <Receipt className="w-4 h-4 text-emerald-500" />
                        <span>Tuition Amount Paid (₦) &amp; Official Receipt (Admin Only)</span>
                      </h4>
                      <p className="text-xs text-slate-600 dark:text-slate-400">
                        Only you (Admin) can edit payment amounts and process receipts. Students see their Naira amount paid on their dashboard and can print/download once you mark the receipt as Processed.
                      </p>
                    </div>
                    <span
                      className={`text-[11px] font-bold ${
                        receiptStatusInput === 'processed'
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : 'text-amber-600 dark:text-amber-400'
                      }`}
                    >
                      {receiptStatusInput === 'processed'
                        ? 'Processed · Student Can Download'
                        : 'Pending · Not Downloadable Yet'}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                        Amount Paid (₦ Naira)
                      </label>
                      <input
                        type="number"
                        min={0}
                        max={100000000}
                        step={500}
                        value={amountPaidInput}
                        onChange={(e) => setAmountPaidInput(e.target.value)}
                        placeholder="e.g. 150000"
                        className="w-full min-h-10 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080D0B] px-3.5 text-sm font-mono tabular-nums focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                      <div className="flex flex-wrap gap-1 pt-0.5">
                        {[50000, 100000, 150000, 250000].map((amt) => (
                          <button
                            key={amt}
                            type="button"
                            onClick={() => setAmountPaidInput(String(amt))}
                            className="px-2 py-0.5 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0B110F] text-[10px] font-mono font-semibold hover:border-emerald-500"
                          >
                            {formatNaira(amt)}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                        Receipt Status
                      </label>
                      <select
                        value={receiptStatusInput}
                        onChange={(e) =>
                          setReceiptStatusInput(e.target.value as ReceiptStatus)
                        }
                        className="w-full min-h-10 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080D0B] px-3 text-sm"
                      >
                        <option value="pending">Pending (Admin Processing)</option>
                        <option value="processed">Processed (Ready for Student Download)</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                          Receipt Number
                        </label>
                        <button
                          type="button"
                          onClick={() =>
                            setReceiptNumberInput(generateReceiptNumber(selectedStudent.uid))
                          }
                          className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 hover:underline"
                        >
                          Auto-generate
                        </button>
                      </div>
                      <input
                        type="text"
                        maxLength={60}
                        value={receiptNumberInput}
                        onChange={(e) => setReceiptNumberInput(e.target.value)}
                        placeholder="e.g. IDA-2026-0042"
                        className="w-full min-h-10 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080D0B] px-3.5 text-sm font-mono"
                      />
                    </div>

                    <div className="sm:col-span-2 space-y-1.5">
                      <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                        Program / Course Paid For
                      </label>
                      <input
                        type="text"
                        maxLength={140}
                        value={paymentCourseInput}
                        onChange={(e) => setPaymentCourseInput(e.target.value)}
                        placeholder="e.g. Course 01 · Computer Applications & MS-Office"
                        className="w-full min-h-10 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080D0B] px-3.5 text-sm"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                        Payment Method
                      </label>
                      <select
                        value={paymentMethodInput}
                        onChange={(e) => setPaymentMethodInput(e.target.value)}
                        className="w-full min-h-10 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080D0B] px-3 text-sm"
                      >
                        <option value="Bank Transfer">Bank Transfer</option>
                        <option value="Cash">Cash</option>
                        <option value="POS Terminal">POS Terminal</option>
                        <option value="Online Card / Transfer">Online Card / Transfer</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                        Payment Date
                      </label>
                      <input
                        type="date"
                        value={paymentDateInput}
                        onChange={(e) => setPaymentDateInput(e.target.value)}
                        className="w-full min-h-10 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080D0B] px-3 text-sm"
                      />
                    </div>

                    <div className="sm:col-span-2 space-y-1.5">
                      <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                        Receipt Remarks / Note
                      </label>
                      <input
                        type="text"
                        maxLength={300}
                        value={receiptNoteInput}
                        onChange={(e) => setReceiptNoteInput(e.target.value)}
                        placeholder="e.g. Full tuition payment cleared — Physical + Online classes"
                        className="w-full min-h-10 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#080D0B] px-3.5 text-sm"
                      />
                    </div>
                  </div>
                </div>

                {durationError && (
                  <p className="text-xs text-red-600 dark:text-red-400 font-semibold">{durationError}</p>
                )}
                {durationNotice && (
                  <p className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{durationNotice}</span>
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="submit"
                    disabled={durationSaving || passportProcessing}
                    className="min-h-10 px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs hover:bg-emerald-400 flex items-center gap-2 disabled:opacity-60"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>{durationSaving ? 'Saving...' : 'Save Full Profile & Payment'}</span>
                  </button>

                  <button
                    type="button"
                    disabled={durationSaving || passportProcessing}
                    onClick={() => void persistStudentProfile('processed')}
                    className="min-h-10 px-4 py-2 rounded-xl border border-emerald-500/60 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-bold text-xs hover:bg-emerald-500/25 flex items-center gap-2 disabled:opacity-60"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Process &amp; Issue Receipt</span>
                  </button>

                  {(Number(amountPaidInput) > 0 || receiptStatusInput === 'processed') && (
                    <button
                      type="button"
                      onClick={() => setAdminReceiptPreviewOpen(true)}
                      className="min-h-10 px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B110F] font-bold text-xs hover:border-emerald-500 flex items-center gap-1.5"
                    >
                      <Printer className="w-3.5 h-3.5 text-emerald-500" />
                      <span>Preview / Print Receipt</span>
                    </button>
                  )}

                  {(Number(amountPaidInput) > 0 || receiptStatusInput === 'processed') && (
                    <button
                      type="button"
                      onClick={() => {
                        const receiptData: PrintableReceiptData = {
                          studentName: fullNameInput.trim() || selectedStudent.displayName,
                          studentEmail: selectedStudent.email,
                          studentUsername: selectedStudent.username,
                          passportPhotoUrl: passportInput,
                          phone: phoneInput,
                          studyDuration: durationInput,
                          amountPaidNaira: Math.max(0, Math.round(Number(amountPaidInput) || 0)),
                          receiptNumber:
                            receiptNumberInput || generateReceiptNumber(selectedStudent.uid),
                          paymentCourse: paymentCourseInput,
                          paymentMethod: paymentMethodInput,
                          paymentDate: paymentDateInput,
                          receiptStatus: receiptStatusInput,
                          receiptNote: receiptNoteInput,
                        };
                        void downloadPrintableReceiptPng(receiptData);
                      }}
                      className="min-h-10 px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B110F] font-semibold text-xs hover:border-emerald-500 flex items-center gap-1.5"
                    >
                      <Download className="w-3.5 h-3.5 text-emerald-500" />
                      <span>Download PNG</span>
                    </button>
                  )}
                </div>
              </form>

              {/* Linked Student Testimonial Preview & Moderation */}
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-bold font-display flex items-center gap-2">
                    <Star className="w-4 h-4 text-emerald-500" />
                    <span>Front-Page Student Testimonial</span>
                  </h3>
                  {selectedStudent.testimonial ? (
                    <span
                      className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                        selectedStudent.testimonial.isPublished
                          ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                          : 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                      }`}
                    >
                      {selectedStudent.testimonial.isPublished ? 'Published on Home' : 'Hidden'}
                    </span>
                  ) : (
                    <span className="text-[11px] text-slate-400">Not written yet</span>
                  )}
                </div>

                {selectedStudent.testimonial ? (
                  <div className="rounded-xl bg-slate-50 dark:bg-[#080D0B] border border-slate-200/80 dark:border-slate-800 p-3.5 space-y-3 text-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-semibold text-slate-800 dark:text-slate-200">
                        {selectedStudent.testimonial.courseLabel} · {'★'.repeat(selectedStudent.testimonial.rating)}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          disabled={testimonialModBusy}
                          onClick={() =>
                            void handleToggleStudentTestimonialPublish(
                              selectedStudent,
                              !selectedStudent.testimonial!.isPublished
                            )
                          }
                          className="min-h-8 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0B110F] text-[11px] font-semibold hover:border-emerald-500"
                        >
                          {selectedStudent.testimonial.isPublished ? 'Hide' : 'Publish'}
                        </button>
                        <button
                          type="button"
                          disabled={testimonialModBusy}
                          onClick={() => void handleDeleteStudentTestimonialAdmin(selectedStudent.uid)}
                          className="min-h-8 px-2.5 py-1 rounded-lg border border-red-500/40 text-red-600 dark:text-red-400 text-[11px] font-semibold hover:bg-red-500/10"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                    <p className="text-slate-700 dark:text-slate-300 italic leading-relaxed whitespace-pre-line">
                      &ldquo;{selectedStudent.testimonial.quote}&rdquo;
                    </p>
                    <div className="pt-2 border-t border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center gap-2">
                      <select
                        value={
                          TESTIMONIAL_COURSE_PRESETS.includes(testimonialCourseInput)
                            ? testimonialCourseInput
                            : ''
                        }
                        onChange={(e) => {
                          if (e.target.value) setTestimonialCourseInput(e.target.value);
                        }}
                        aria-label="Choose course for student testimonial"
                        className="min-h-8 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0B110F] px-2.5 text-[11px]"
                      >
                        <option value="">Pick course preset...</option>
                        {TESTIMONIAL_COURSE_PRESETS.map((preset) => (
                          <option key={preset} value={preset}>
                            {preset}
                          </option>
                        ))}
                      </select>
                      <input
                        type="text"
                        maxLength={120}
                        value={testimonialCourseInput}
                        onChange={(e) => setTestimonialCourseInput(e.target.value)}
                        placeholder="Course to display on testimonial"
                        className="flex-1 min-w-[180px] min-h-8 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0B110F] px-2.5 text-[11px]"
                      />
                      <button
                        type="button"
                        disabled={
                          testimonialModBusy ||
                          !testimonialCourseInput.trim() ||
                          testimonialCourseInput.trim() === selectedStudent.testimonial.courseLabel
                        }
                        onClick={() =>
                          void handleUpdateTestimonialCourse(
                            selectedStudent.uid,
                            testimonialCourseInput,
                            selectedStudent.officialFullName || selectedStudent.displayName
                          )
                        }
                        className="min-h-8 px-3 py-1 rounded-lg bg-emerald-500 text-slate-950 font-bold text-[11px] hover:bg-emerald-400 disabled:opacity-40"
                      >
                        Update Course
                      </button>
                    </div>
                  </div>
                ) : (
                  <p className="text-xs text-slate-500">
                    The student can write their own testimonial from their account under <strong>My Portal → Write Testimonial</strong>. Their official name and passport photo saved above will link automatically.
                  </p>
                )}
              </div>

              {/* Courses Taking & Student Profile Info */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-3">
                  <h3 className="text-sm font-bold font-display flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-emerald-500" />
                    <span>Courses Taking</span>
                  </h3>

                  <div className="rounded-xl bg-slate-50 dark:bg-[#080D0B] border border-slate-200/80 dark:border-slate-800 p-3 space-y-1 text-xs">
                    <p className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                      Currently Studying
                    </p>
                    <p className="font-bold text-slate-900 dark:text-slate-100">
                      {selectedStudent.currentCourseCode} — {selectedStudent.currentCourseTitle}
                    </p>
                    <p className="text-slate-500 dark:text-slate-400">
                      Active Module: {selectedStudent.currentModuleTitle}
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      Enrolled &amp; Active Courses ({selectedStudent.enrolledCourses.length})
                    </p>
                    <div className="space-y-1.5">
                      {selectedStudent.enrolledCourses.map((courseLabel) => {
                        const courseCodePrefix = courseLabel.split(':')[0]?.trim() || '';
                        const courseAttempts = selectedStudent.attempts.filter(
                          (a) => a.courseCode === courseCodePrefix
                        );
                        return (
                          <div
                            key={courseLabel}
                            className="rounded-lg border border-slate-200/80 dark:border-slate-800 px-3 py-2 text-xs flex items-center justify-between gap-2"
                          >
                            <span className="font-medium text-slate-800 dark:text-slate-200">
                              {courseLabel}
                            </span>
                            <span className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums shrink-0">
                              {courseAttempts.length > 0
                                ? `${courseAttempts.length} test${
                                    courseAttempts.length === 1 ? '' : 's'
                                  }`
                                : 'Enrolled'}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-3">
                  <h3 className="text-sm font-bold font-display flex items-center gap-2">
                    <Target className="w-4 h-4 text-emerald-500" />
                    <span>Learner Profile &amp; Study Plan</span>
                  </h3>

                  <dl className="grid grid-cols-2 gap-3 text-xs">
                    <div className="rounded-lg bg-slate-50 dark:bg-[#080D0B] p-2.5">
                      <dt className="text-[11px] text-slate-500">Started Date</dt>
                      <dd className="font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
                        {formatDateTimeShort(selectedStudent.joinedAtMs)}
                      </dd>
                    </div>
                    <div className="rounded-lg bg-slate-50 dark:bg-[#080D0B] p-2.5">
                      <dt className="text-[11px] text-slate-500">Last Seen</dt>
                      <dd className="font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
                        {formatDateTimeShort(selectedStudent.lastActiveAtMs)}
                      </dd>
                    </div>
                    <div className="rounded-lg bg-slate-50 dark:bg-[#080D0B] p-2.5">
                      <dt className="text-[11px] text-slate-500">Daily Pace</dt>
                      <dd className="font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
                        {selectedStudent.lessonsPerDay !== null
                          ? `${selectedStudent.lessonsPerDay} lessons / day`
                          : 'Standard pace'}
                      </dd>
                    </div>
                    <div className="rounded-lg bg-slate-50 dark:bg-[#080D0B] p-2.5">
                      <dt className="text-[11px] text-slate-500">Profile Status</dt>
                      <dd className="font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
                        {selectedStudent.hasFullProfile ? 'Verified Profile' : 'Quick Sign-In'}
                      </dd>
                    </div>
                  </dl>

                  <div className="rounded-lg bg-slate-50 dark:bg-[#080D0B] p-3 text-xs space-y-1">
                    <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      Student Learning Goals
                    </p>
                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                      {selectedStudent.learningGoals ||
                        'No written learning goals entered by this student yet.'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Full Test History for This Student */}
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-bold font-display flex items-center gap-2">
                    <GraduationCap className="w-4 h-4 text-emerald-500" />
                    <span>Tests Taken ({selectedStudent.testsCount})</span>
                  </h3>
                  {selectedStudent.latestTestTitle && (
                    <span className="text-[11px] text-slate-500 dark:text-slate-400">
                      Latest: {selectedStudent.latestTestTitle}
                    </span>
                  )}
                </div>

                {selectedStudent.attempts.length === 0 ? (
                  <p className="text-xs text-slate-500 py-4 text-center">
                    This student has not submitted any module tests or 50-question practice runs yet.
                  </p>
                ) : (
                  <div className="rounded-xl border border-slate-200 dark:border-slate-800 divide-y divide-slate-200/80 dark:divide-slate-800/80 max-h-72 overflow-y-auto">
                    {selectedStudent.attempts.map((att) => (
                      <div
                        key={att.attemptId}
                        className="px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs tabular-nums"
                      >
                        <div>
                          <p className="font-semibold text-slate-800 dark:text-slate-200">
                            {att.courseCode} · {att.moduleTitle}
                          </p>
                          <p className="text-[11px] text-slate-500">
                            {att.setId === 'setA' ? 'Set A' : 'Set B'} ·{' '}
                            {att.mode === 'exam' ? 'Graded Test' : 'Practice'}
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span
                            className={`font-semibold ${
                              att.passed
                                ? 'text-emerald-600 dark:text-emerald-400'
                                : 'text-amber-600 dark:text-amber-400'
                            }`}
                          >
                            {att.score}/{att.total} ({att.percentage}%) ·{' '}
                            {att.passed ? 'Passed' : 'Needs Review'}
                          </span>
                          <span className="text-slate-400">
                            {formatDateTimeShort(toMillis(att.submittedAt))}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {selectedStudent && adminReceiptPreviewOpen && (
        <ReceiptPreviewModal
          receipt={{
            studentName: fullNameInput.trim() || selectedStudent.displayName,
            studentEmail: selectedStudent.email,
            studentUsername: selectedStudent.username,
            passportPhotoUrl: passportInput,
            phone: phoneInput,
            studyDuration: durationInput,
            amountPaidNaira: Math.max(0, Math.round(Number(amountPaidInput) || 0)),
            receiptNumber: receiptNumberInput || generateReceiptNumber(selectedStudent.uid),
            paymentCourse: paymentCourseInput || 'Digital Skills Training Program',
            paymentMethod: paymentMethodInput || 'Bank Transfer',
            paymentDate: paymentDateInput || new Date().toISOString().slice(0, 10),
            receiptStatus: receiptStatusInput,
            receiptNote: receiptNoteInput,
          }}
          onClose={() => setAdminReceiptPreviewOpen(false)}
        />
      )}
    </div>
  );
}
