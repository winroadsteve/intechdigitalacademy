import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  Camera,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Copy,
  CreditCard,
  Download,
  Eye,
  EyeOff,
  Gift,
  GraduationCap,
  MapPin,
  Megaphone,
  MessageCircle,
  MessageSquareQuote,
  Phone,
  PlayCircle,
  Printer,
  Receipt,
  RefreshCw,
  Sparkles,
  Star,
  Trash2,
  Trophy,
  UserCheck,
} from 'lucide-react';
import { doc, onSnapshot } from 'firebase/firestore';
import type { User } from 'firebase/auth';
import { db } from '../lib/firebase';
import { COURSES_CATALOG } from '../data/coursesCatalog';
import {
  buildDefaultCoursePricingMap,
  COURSE_PRICING,
  formatNairaAmount,
  formatStudyModeLabel,
} from '../data/coursePricing';
import {
  DEFAULT_PROMO_FLYERS,
  renderPromoFlyerPng,
  resolveFlyerImageSrc,
} from '../data/promoFlyers';
import {
  claimFlyerShareReward,
  deleteStudentTestimonial,
  FLYER_SHARE_REWARD_XP,
  formatNaira,
  loadTestDraftsFromCloud,
  saveStudentTestimonial,
  subscribeStudentFlyerShares,
  subscribeStudentStudyMeta,
  subscribeStudentTestimonial,
  subscribeStudentTestAttempts,
} from '../lib/studentTracking';
import {
  downloadPrintableReceiptPng,
  type PrintableReceiptData,
} from '../lib/receiptGenerator';
import {
  computeCourseCertificates,
  downloadCourseCertificatePdf,
  type CourseCertificateRecord,
} from '../lib/certificateGenerator';
import { ReceiptPreviewModal } from './ReceiptPreviewModal';
import { CertificatePreviewModal } from './CertificatePreviewModal';
import { playTone } from '../lib/soundFx';
import type {
  CourseCatalogItem,
  CourseId,
  CoursePricingRuntimeItem,
  CourseTestBestScores,
  CourseTestSetId,
  FlyerShareRecord,
  PaystackPaymentRecord,
  PromoFlyerRecord,
  StudentActivityRecord,
  StudentStudyMetaRecord,
  TestAttemptRecord,
  TestDraftRecord,
  TestimonialRecord,
  UserProfile,
} from '../types/academy';

export type StudentPortalSection =
  | 'progress'
  | 'scores'
  | 'certificates'
  | 'flyers'
  | 'testimonial';

interface StudentPortalViewProps {
  studentUid: string | null;
  firebaseUser: User | null;
  profile: UserProfile | null;
  totalXp: number;
  promoFlyers: PromoFlyerRecord[];
  initialSection?: StudentPortalSection;
  paystackPayments?: PaystackPaymentRecord[];
  coursePricingMap?: Record<CourseId, CoursePricingRuntimeItem>;
  onOpenCheckout?: (courseId: CourseId) => void;
  onRefreshPaystackPayments?: () => Promise<void>;
  onAwardXp: (amount: number) => void;
  onOpenAuth: (mode?: 'signin' | 'signup') => void;
  onOpenModule: (
    courseId: CourseCatalogItem['id'],
    moduleId: string,
    setId?: CourseTestSetId | null,
    quizMode?: 'practice' | 'exam' | null
  ) => void;
}

type PortalTab = StudentPortalSection;

function toMillis(value: unknown): number {
  if (!value) return 0;
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (value instanceof Date) return value.getTime();
  if (typeof value === 'string') {
    const parsed = Date.parse(value);
    return Number.isFinite(parsed) ? parsed : 0;
  }
  if (typeof value === 'object') {
    const obj = value as { toMillis?: () => number; seconds?: number };
    if (typeof obj.toMillis === 'function') return obj.toMillis();
    if (typeof obj.seconds === 'number') return obj.seconds * 1000;
  }
  return 0;
}

function formatDateTimeShort(ms: number): string {
  if (!ms) return 'Just now';
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(ms));
}

function loadLocalStudyPages(uid: string | null): Record<string, number> {
  const merged: Record<string, number> = {};
  try {
    const guestRaw = localStorage.getItem('intech_study_pages_v1_guest');
    if (guestRaw) Object.assign(merged, JSON.parse(guestRaw) as Record<string, number>);
  } catch {
    // Ignore storage error
  }
  if (uid) {
    try {
      const uidRaw = localStorage.getItem(`intech_study_pages_v1_${uid}`);
      if (uidRaw) Object.assign(merged, JSON.parse(uidRaw) as Record<string, number>);
    } catch {
      // Ignore storage error
    }
  }
  return merged;
}

function loadLocalBestScores(): CourseTestBestScores {
  try {
    const raw = localStorage.getItem('intech_course01_scores');
    return raw ? (JSON.parse(raw) as CourseTestBestScores) : {};
  } catch {
    return {};
  }
}

function loadLocalShareClaims(uid: string | null): Record<string, boolean> {
  if (!uid) return {};
  try {
    const raw = localStorage.getItem(`intech_local_flyer_shares_v1_${uid}`);
    return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
  } catch {
    return {};
  }
}

function saveLocalShareClaim(uid: string, flyerId: string): Record<string, boolean> {
  const current = loadLocalShareClaims(uid);
  const next = { ...current, [flyerId]: true };
  try {
    localStorage.setItem(`intech_local_flyer_shares_v1_${uid}`, JSON.stringify(next));
  } catch {
    // Ignore storage error
  }
  return next;
}

export function StudentPortalView({
  studentUid,
  firebaseUser,
  profile,
  totalXp,
  promoFlyers,
  initialSection = 'progress',
  paystackPayments = [],
  coursePricingMap,
  onOpenCheckout,
  onRefreshPaystackPayments,
  onAwardXp,
  onOpenAuth,
  onOpenModule,
}: StudentPortalViewProps) {
  const effectivePricingMap = useMemo(
    () => coursePricingMap ?? buildDefaultCoursePricingMap(),
    [coursePricingMap]
  );
  const [activeTab, setActiveTab] = useState<PortalTab>(initialSection);
  const [attempts, setAttempts] = useState<TestAttemptRecord[]>([]);
  const [cloudDrafts, setCloudDrafts] = useState<TestDraftRecord[]>([]);
  const [activity, setActivity] = useState<StudentActivityRecord | null>(null);
  const [studyMeta, setStudyMeta] = useState<StudentStudyMetaRecord | null>(null);
  const [myTestimonial, setMyTestimonial] = useState<TestimonialRecord | null>(null);
  const [testimonialCourse, setTestimonialCourse] = useState(
    `${COURSES_CATALOG[0].code} · ${COURSES_CATALOG[0].shortTitle}`
  );
  const [testimonialRating, setTestimonialRating] = useState<number>(5);
  const [testimonialQuote, setTestimonialQuote] = useState('');
  const [testimonialPublished, setTestimonialPublished] = useState(true);
  const [savingTestimonial, setSavingTestimonial] = useState(false);
  const [deletingTestimonial, setDeletingTestimonial] = useState(false);
  const [testimonialFeedback, setTestimonialFeedback] = useState('');
  const [testimonialError, setTestimonialError] = useState('');
  const [cloudShares, setCloudShares] = useState<Record<string, FlyerShareRecord>>({});
  const [localShares, setLocalShares] = useState<Record<string, boolean>>(() =>
    loadLocalShareClaims(studentUid)
  );
  const [rewardBanner, setRewardBanner] = useState('');
  const [copiedFlyerId, setCopiedFlyerId] = useState<string | null>(null);
  const [downloadingFlyerId, setDownloadingFlyerId] = useState<string | null>(null);
  const [activeReceiptData, setActiveReceiptData] = useState<PrintableReceiptData | null>(null);
  const [downloadingReceipt, setDownloadingReceipt] = useState(false);
  const [downloadingPaystackRef, setDownloadingPaystackRef] = useState<string | null>(null);
  const [refreshingPaystack, setRefreshingPaystack] = useState(false);
  const [previewCertificate, setPreviewCertificate] =
    useState<CourseCertificateRecord | null>(null);
  const [downloadingCertId, setDownloadingCertId] = useState<string | null>(null);
  const exportCanvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    setActiveTab(initialSection);
  }, [initialSection]);

  useEffect(() => {
    setLocalShares(loadLocalShareClaims(studentUid));
  }, [studentUid]);

  useEffect(() => {
    if (!studentUid) {
      setAttempts([]);
      setCloudDrafts([]);
      setActivity(null);
      setStudyMeta(null);
      setMyTestimonial(null);
      setCloudShares({});
      return;
    }

    const unsubAttempts = subscribeStudentTestAttempts(studentUid, setAttempts);
    const unsubShares = subscribeStudentFlyerShares(studentUid, setCloudShares);
    const unsubStudyMeta = subscribeStudentStudyMeta(studentUid, setStudyMeta);
    const unsubTestimonial = subscribeStudentTestimonial(studentUid, (docVal) => {
      setMyTestimonial(docVal);
      if (docVal) {
        setTestimonialCourse(
          docVal.courseLabel || `${COURSES_CATALOG[0].code} · ${COURSES_CATALOG[0].shortTitle}`
        );
        setTestimonialRating(docVal.rating || 5);
        setTestimonialQuote(docVal.quote || '');
        setTestimonialPublished(Boolean(docVal.isPublished));
      }
    });
    const unsubActivity = onSnapshot(
      doc(db, 'studentActivity', studentUid),
      (snap) => {
        if (snap.exists()) {
          setActivity(snap.data() as StudentActivityRecord);
        }
      },
      () => {
        // Ignore read error
      }
    );

    void loadTestDraftsFromCloud(studentUid).then((drafts) => {
      setCloudDrafts(drafts.filter((d) => !d.submitted && d.answers.some((a) => a >= 0)));
    });

    return () => {
      unsubAttempts();
      unsubShares();
      unsubStudyMeta();
      unsubTestimonial();
      unsubActivity();
    };
  }, [studentUid]);

  const studyPagesByModule = useMemo(() => loadLocalStudyPages(studentUid), [studentUid]);
  const localBestScores = useMemo(() => loadLocalBestScores(), []);

  const flyers = useMemo(
    () =>
      promoFlyers.length > 0
        ? promoFlyers
        : DEFAULT_PROMO_FLYERS.filter((f) => f.isPublished),
    [promoFlyers]
  );

  const allModulesCount = useMemo(
    () => COURSES_CATALOG.reduce((sum, c) => sum + c.modules.length, 0),
    []
  );

  const moduleProgressLookup = useMemo(() => {
    const map = new Map<
      string,
      {
        studied: boolean;
        pageIndex: number;
        totalPages: number;
        bestPct: number | null;
        passed: boolean;
        attemptsCount: number;
      }
    >();

    for (const course of COURSES_CATALOG) {
      for (const mod of course.modules) {
        const modAttempts = attempts.filter((a) => a.moduleId === mod.id);
        const pageIdx = studyPagesByModule[mod.id];
        const hasLocalPage = typeof pageIdx === 'number';
        const isCurrentCloudMod = activity?.currentModuleTitle === mod.title;

        const setAScore =
          localBestScores[`${mod.id}:setA`] ?? localBestScores[`${mod.id}_setA`];
        const setBScore =
          localBestScores[`${mod.id}:setB`] ?? localBestScores[`${mod.id}_setB`];
        const localBestPctCandidates = [
          setAScore ? Math.round((setAScore.bestScore / Math.max(1, setAScore.total)) * 100) : -1,
          setBScore ? Math.round((setBScore.bestScore / Math.max(1, setBScore.total)) * 100) : -1,
        ].filter((v) => v >= 0);

        const cloudBestPct =
          modAttempts.length > 0
            ? Math.max(...modAttempts.map((a) => a.percentage))
            : null;
        const bestPct =
          cloudBestPct !== null
            ? Math.max(cloudBestPct, ...localBestPctCandidates)
            : localBestPctCandidates.length > 0
              ? Math.max(...localBestPctCandidates)
              : null;

        const passed =
          modAttempts.some((a) => a.passed) || (bestPct !== null && bestPct >= 70);
        const studied = hasLocalPage || modAttempts.length > 0 || isCurrentCloudMod || passed;

        map.set(mod.id, {
          studied,
          pageIndex: hasLocalPage ? Math.min(pageIdx, mod.sections.length - 1) : 0,
          totalPages: mod.sections.length,
          bestPct,
          passed,
          attemptsCount: modAttempts.length,
        });
      }
    }
    return map;
  }, [attempts, studyPagesByModule, activity, localBestScores]);

  const metrics = useMemo(() => {
    let classesTaken = 0;
    let modulesPassed = 0;
    for (const val of moduleProgressLookup.values()) {
      if (val.studied) classesTaken += 1;
      if (val.passed) modulesPassed += 1;
    }

    const totalTests = attempts.length;
    const avgScorePct =
      totalTests > 0
        ? Math.round(attempts.reduce((sum, a) => sum + a.percentage, 0) / totalTests)
        : null;
    const bestScorePct =
      totalTests > 0 ? Math.max(...attempts.map((a) => a.percentage)) : null;
    const passedTestsCount = attempts.filter((a) => a.passed).length;

    const claimedFlyerIds = new Set<string>([
      ...Object.keys(cloudShares),
      ...Object.keys(localShares).filter((k) => localShares[k]),
    ]);
    const flyersSharedCount = claimedFlyerIds.size;
    const rewardXpEarned = flyersSharedCount * FLYER_SHARE_REWARD_XP;
    const overallPct = Math.round((classesTaken / Math.max(1, allModulesCount)) * 100);

    return {
      classesTaken,
      modulesPassed,
      overallPct,
      totalTests,
      avgScorePct,
      bestScorePct,
      passedTestsCount,
      claimedFlyerIds,
      flyersSharedCount,
      rewardXpEarned,
    };
  }, [moduleProgressLookup, attempts, cloudShares, localShares, allModulesCount]);

  const resolvedCertStudentName =
    studyMeta?.fullName?.trim() ||
    profile?.displayName ||
    firebaseUser?.displayName ||
    firebaseUser?.email?.split('@')[0] ||
    'Student';

  const courseCertificates = useMemo(
    () =>
      computeCourseCertificates({
        courses: COURSES_CATALOG,
        attempts,
        bestScores: localBestScores,
        studentUid,
        studentName: resolvedCertStudentName,
        studentUsername: profile?.username || '',
        studentEmail: firebaseUser?.email || '',
      }),
    [
      attempts,
      localBestScores,
      studentUid,
      resolvedCertStudentName,
      profile?.username,
      firebaseUser?.email,
    ]
  );

  const earnedCertificates = useMemo(
    () => courseCertificates.filter((c) => c.earned),
    [courseCertificates]
  );

  const handleDownloadCertificatePdf = async (cert: CourseCertificateRecord) => {
    setDownloadingCertId(cert.courseId);
    try {
      await downloadCourseCertificatePdf(cert);
    } finally {
      setDownloadingCertId(null);
    }
  };

  if (!firebaseUser || !studentUid) {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-8 sm:p-10 text-center space-y-4">
        <GraduationCap className="w-10 h-10 text-emerald-500 mx-auto" />
        <h1 className="text-2xl font-extrabold font-display">
          Sign In to Open Your Student Portal
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto">
          Track your full progress across Courses 01–04, review all classes taken and test scores, and earn XP rewards when you share academy image flyers.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => onOpenAuth('signup')}
            className="min-h-11 px-6 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-sm hover:bg-emerald-400"
          >
            Create Free Account
          </button>
          <button
            type="button"
            onClick={() => onOpenAuth('signin')}
            className="min-h-11 px-6 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 font-bold text-sm hover:border-emerald-500"
          >
            Sign In
          </button>
        </div>
      </div>
    );
  }

  const handleRewardForFlyer = async (
    flyer: PromoFlyerRecord,
    channel: 'whatsapp' | 'copy' | 'download'
  ) => {
    if (!studentUid) return;
    if (metrics.claimedFlyerIds.has(flyer.flyerId)) {
      return;
    }

    if (profile && firebaseUser.emailVerified) {
      const awarded = await claimFlyerShareReward({
        uid: studentUid,
        flyerId: flyer.flyerId,
        channel,
      });
      if (awarded) {
        setLocalShares(saveLocalShareClaim(studentUid, flyer.flyerId));
        onAwardXp(FLYER_SHARE_REWARD_XP);
        playTone('success', false);
        setRewardBanner(
          `+${FLYER_SHARE_REWARD_XP} XP Reward Earned! Thanks for sharing "${flyer.title}".`
        );
      }
    } else {
      setLocalShares(saveLocalShareClaim(studentUid, flyer.flyerId));
      onAwardXp(FLYER_SHARE_REWARD_XP);
      playTone('success', false);
      setRewardBanner(
        `+${FLYER_SHARE_REWARD_XP} XP Reward Earned! Claim your @username in Account to sync rewards to the leaderboard.`
      );
    }
  };

  const buildShareText = (flyer: PromoFlyerRecord) => {
    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    const refTag = profile?.username ? `?ref=${encodeURIComponent(profile.username)}` : '';
    return `${flyer.title}\n\n${flyer.body}\n\n${flyer.ctaLabel || 'Learn Digital Skills'} at Intech Digital Academy: ${origin}${refTag}`;
  };

  const handleShareWhatsApp = (flyer: PromoFlyerRecord) => {
    const text = buildShareText(flyer);
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
    void handleRewardForFlyer(flyer, 'whatsapp');
  };

  const handleCopyFlyerInvite = async (flyer: PromoFlyerRecord) => {
    try {
      await navigator.clipboard.writeText(buildShareText(flyer));
      setCopiedFlyerId(flyer.flyerId);
      setTimeout(() => setCopiedFlyerId(null), 2000);
      void handleRewardForFlyer(flyer, 'copy');
    } catch {
      // Ignore clipboard failure
    }
  };

  const handleDownloadFlyerImage = async (flyer: PromoFlyerRecord) => {
    const canvas = exportCanvasRef.current;
    if (!canvas) return;
    setDownloadingFlyerId(flyer.flyerId);
    try {
      const pngUrl = await renderPromoFlyerPng(canvas, flyer);
      if (pngUrl) {
        const link = document.createElement('a');
        link.href = pngUrl;
        link.download = `intech-ad-${flyer.flyerId}.png`;
        link.click();
        void handleRewardForFlyer(flyer, 'download');
      }
    } finally {
      setDownloadingFlyerId(null);
    }
  };

  const displayName =
    profile?.displayName || firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'Student';
  const officialName = studyMeta?.fullName?.trim() || displayName;
  const passportPhotoUrl = studyMeta?.passportPhotoUrl?.trim() || '';
  const nameInitials = officialName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('') || 'S';

  const adminAssignedTestimonialCourse = studyMeta?.testimonialCourse?.trim() || '';
  const effectiveTestimonialCourse = adminAssignedTestimonialCourse || testimonialCourse;

  const handleSaveTestimonial = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentUid) return;
    setTestimonialError('');
    setTestimonialFeedback('');
    setSavingTestimonial(true);
    try {
      await saveStudentTestimonial({
        uid: studentUid,
        studentName: officialName,
        passportPhotoUrl,
        courseLabel: effectiveTestimonialCourse,
        studyDuration: studyMeta?.studyDuration || '',
        rating: testimonialRating,
        quote: testimonialQuote,
        isPublished: testimonialPublished,
      });
      playTone('success', false);
      setTestimonialFeedback(
        testimonialPublished
          ? 'Your testimonial is now live on the Academy front page!'
          : 'Testimonial saved as a private draft.'
      );
    } catch (err) {
      setTestimonialError(err instanceof Error ? err.message : 'Could not save testimonial.');
    } finally {
      setSavingTestimonial(false);
    }
  };

  const amountPaidNaira = studyMeta?.amountPaidNaira ?? 0;
  const isReceiptProcessed =
    studyMeta?.receiptStatus === 'processed' && amountPaidNaira > 0;

  const paidCourseIdSet = useMemo(
    () => new Set<CourseId>(paystackPayments.map((p) => p.courseId)),
    [paystackPayments]
  );

  const paystackTotalNaira = useMemo(
    () => paystackPayments.reduce((sum, p) => sum + (p.amountNaira || 0), 0),
    [paystackPayments]
  );

  const printableReceiptData: PrintableReceiptData = {
    studentName: officialName,
    studentEmail: firebaseUser.email || '',
    studentUsername: profile?.username || '',
    passportPhotoUrl,
    phone: studyMeta?.phone || '',
    studyDuration: studyMeta?.studyDuration || '',
    amountPaidNaira,
    receiptNumber: studyMeta?.receiptNumber || '',
    paymentCourse: studyMeta?.paymentCourse || 'Digital Skills Training Program',
    paymentMethod: studyMeta?.paymentMethod || 'Bank Transfer',
    paymentDate: studyMeta?.paymentDate || '',
    receiptStatus: studyMeta?.receiptStatus || 'pending',
    receiptNote: studyMeta?.receiptNote || '',
  };

  const buildPaystackReceiptData = (p: PaystackPaymentRecord): PrintableReceiptData => ({
    studentName: p.studentName || officialName,
    studentEmail: p.studentEmail || firebaseUser.email || '',
    studentUsername: profile?.username || '',
    passportPhotoUrl,
    phone: p.phone || studyMeta?.phone || '',
    studyDuration: studyMeta?.studyDuration || formatStudyModeLabel(p.studyMode),
    amountPaidNaira: p.amountNaira,
    receiptNumber: p.receiptNumber || p.reference,
    paymentCourse: `${p.courseCode} · ${p.courseTitle} (${
      p.paymentPlan === 'deposit50' ? '50% Seat Deposit' : 'Full Tuition'
    })`,
    paymentMethod: `Paystack${p.channel ? ` (${p.channel})` : ''}${
      p.mode === 'test' ? ' · Test Mode' : ''
    }`,
    paymentDate: (p.paidAt || '').slice(0, 10),
    receiptStatus: 'processed',
    receiptNote: `Paystack Ref: ${p.reference} · Campus: ${formatStudyModeLabel(p.studyMode)}`,
  });

  const handleDownloadStudentReceipt = async () => {
    if (!isReceiptProcessed) return;
    setDownloadingReceipt(true);
    try {
      await downloadPrintableReceiptPng(printableReceiptData);
    } finally {
      setDownloadingReceipt(false);
    }
  };

  const handleDownloadPaystackReceipt = async (payment: PaystackPaymentRecord) => {
    setDownloadingPaystackRef(payment.reference);
    try {
      await downloadPrintableReceiptPng(buildPaystackReceiptData(payment));
    } finally {
      setDownloadingPaystackRef(null);
    }
  };

  const handleRefreshPaystack = async () => {
    if (!onRefreshPaystackPayments) return;
    setRefreshingPaystack(true);
    try {
      await onRefreshPaystackPayments();
    } finally {
      setRefreshingPaystack(false);
    }
  };

  const handleDeleteTestimonial = async () => {
    if (!studentUid) return;
    setTestimonialError('');
    setTestimonialFeedback('');
    setDeletingTestimonial(true);
    try {
      await deleteStudentTestimonial(studentUid);
      setTestimonialQuote('');
      setTestimonialPublished(true);
      setTestimonialFeedback('Your testimonial was removed from the front page.');
    } catch (err) {
      setTestimonialError(err instanceof Error ? err.message : 'Could not remove testimonial.');
    } finally {
      setDeletingTestimonial(false);
    }
  };

  return (
    <div className="space-y-8">
      <canvas ref={exportCanvasRef} className="hidden" />

      {/* Header with Official Passport Portrait & Biodata */}
      <div className="flex flex-wrap items-start justify-between gap-5">
        <div className="flex items-start gap-4 min-w-0">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border border-slate-200 dark:border-slate-800 bg-emerald-500/10 overflow-hidden shrink-0 flex items-center justify-center">
            {passportPhotoUrl ? (
              <img
                src={passportPhotoUrl}
                alt={`${officialName} passport`}
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-lg sm:text-xl font-extrabold font-display text-emerald-600 dark:text-emerald-400">
                {nameInitials}
              </span>
            )}
          </div>

          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span className="font-semibold text-emerald-600 dark:text-emerald-400 inline-flex items-center gap-1">
                <GraduationCap className="w-3.5 h-3.5" />
                Student Portal
              </span>
              <span aria-hidden="true">·</span>
              <span>{profile ? `@${profile.username}` : firebaseUser.email}</span>
              {studyMeta?.studyDuration && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-emerald-600 dark:text-emerald-400">
                    <Clock className="w-3.5 h-3.5" />
                    Duration: {studyMeta.studyDuration}
                  </span>
                </>
              )}
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold font-display tracking-tight truncate">
              Welcome back, {officialName}
            </h1>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600 dark:text-slate-400">
              {studyMeta?.sex && <span>Sex: <strong className="text-slate-800 dark:text-slate-200">{studyMeta.sex}</strong></span>}
              {studyMeta?.dateOfBirth && (
                <span className="inline-flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-emerald-500" />
                  DOB: <strong className="text-slate-800 dark:text-slate-200">{studyMeta.dateOfBirth}</strong>
                </span>
              )}
              {studyMeta?.phone && (
                <span className="inline-flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5 text-emerald-500" />
                  {studyMeta.phone}
                </span>
              )}
              {studyMeta?.address && (
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-emerald-500" />
                  {studyMeta.address}
                </span>
              )}
              {!studyMeta?.fullName && !passportPhotoUrl && (
                <span className="inline-flex items-center gap-1 text-slate-500">
                  <Camera className="w-3.5 h-3.5" />
                  Your official name &amp; passport portrait will appear here once added by your instructor.
                </span>
              )}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onOpenModule('course01', COURSES_CATALOG[0].modules[0].id, null, null)}
          className="min-h-11 px-5 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs sm:text-sm hover:bg-emerald-400 transition-colors flex items-center gap-2 shrink-0"
        >
          <BookOpen className="w-4 h-4" />
          <span>Continue Studying</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Inline Setup Reminder if @username not claimed yet */}
      {!profile && (
        <div className="rounded-2xl border border-amber-500/40 bg-amber-500/10 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <UserCheck className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
            <div>
              <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100">
                Finish your @username setup to lock in cloud leaderboard &amp; reward sync
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                {firebaseUser.emailVerified
                  ? 'Pick your @username in 10 seconds so your XP and flyer rewards sync across devices.'
                  : 'Verify your email and pick your @username to sync all rewards to the leaderboard.'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onOpenAuth('signin')}
            className="min-h-10 px-4 py-2 rounded-xl bg-amber-500 text-slate-950 font-bold text-xs hover:bg-amber-400 transition-colors shrink-0"
          >
            Complete Profile
          </button>
        </div>
      )}

      {/* Reward Toast Banner */}
      {rewardBanner && (
        <div
          role="status"
          className="rounded-2xl border border-emerald-500/50 bg-emerald-500/15 px-5 py-3.5 text-xs sm:text-sm font-bold text-emerald-800 dark:text-emerald-200 flex items-center justify-between gap-3"
        >
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>{rewardBanner}</span>
          </div>
          <button
            type="button"
            onClick={() => setRewardBanner('')}
            className="text-xs underline underline-offset-2 shrink-0"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Top 4 KPI Summary Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-5 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Academy Progress</span>
            <BookOpen className="w-4 h-4 text-emerald-500" />
          </div>
          <p className="text-2xl font-extrabold font-display tabular-nums">
            {metrics.overallPct}%
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {metrics.classesTaken} of {allModulesCount} classes taken · {metrics.modulesPassed} passed
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-5 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Tests &amp; Avg Score</span>
            <Award className="w-4 h-4 text-emerald-500" />
          </div>
          <p className="text-2xl font-extrabold font-display tabular-nums">
            {metrics.avgScorePct !== null ? `${metrics.avgScorePct}%` : '—'}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {metrics.totalTests} test{metrics.totalTests === 1 ? '' : 's'} submitted
            {metrics.bestScorePct !== null ? ` · Best ${metrics.bestScorePct}%` : ''}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-5 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Total Academy XP</span>
            <Trophy className="w-4 h-4 text-emerald-500" />
          </div>
          <p className="text-2xl font-extrabold font-display tabular-nums text-emerald-600 dark:text-emerald-400">
            {totalXp.toLocaleString()} XP
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            From tests &amp; shared flyers
          </p>
        </div>

        <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/8 p-5 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-emerald-700 dark:text-emerald-300 font-semibold">
            <span>Share Rewards Earned</span>
            <Gift className="w-4 h-4 text-emerald-500" />
          </div>
          <p className="text-2xl font-extrabold font-display tabular-nums text-emerald-700 dark:text-emerald-300">
            +{metrics.rewardXpEarned} XP
          </p>
          <p className="text-xs text-slate-600 dark:text-slate-300 tabular-nums">
            {metrics.flyersSharedCount} / {flyers.length} flyers shared (+{FLYER_SHARE_REWARD_XP} XP each)
          </p>
        </div>
      </section>

      {/* Tuition Paid (₦), Paystack Payments & Printable Receipts */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span className="font-semibold text-emerald-600 dark:text-emerald-400 inline-flex items-center gap-1.5">
                <Receipt className="w-4 h-4" />
                Tuition &amp; Payment Status
              </span>
              {studyMeta?.receiptNumber && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono">{studyMeta.receiptNumber}</span>
                </>
              )}
              {studyMeta?.paymentDate && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{studyMeta.paymentDate}</span>
                </>
              )}
            </div>

            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <p className="text-2xl sm:text-3xl font-extrabold font-display tabular-nums text-slate-900 dark:text-white">
                {formatNaira(Math.max(amountPaidNaira, paystackTotalNaira))}
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                {isReceiptProcessed
                  ? `Processed (${studyMeta?.paymentMethod || 'Bank Transfer'}) · ${studyMeta?.paymentCourse || 'Digital Skills Program'}`
                  : paystackPayments.length > 0
                    ? `${paystackPayments.length} verified Paystack checkout${
                        paystackPayments.length === 1 ? '' : 's'
                      } · Official receipts ready below`
                    : amountPaidNaira > 0
                      ? 'Recorded · Receipt awaiting admin processing before download'
                      : 'Enroll online via Paystack or pay at Jos / Lagos campus'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {onOpenCheckout && (
              <button
                type="button"
                onClick={() => onOpenCheckout('course01')}
                className="min-h-10 px-4 py-2 rounded-xl bg-[#2E7D32] dark:bg-emerald-500 text-white dark:text-slate-950 text-xs font-bold hover:bg-[#1B5E20] dark:hover:bg-emerald-400 transition-colors inline-flex items-center gap-1.5"
              >
                <CreditCard className="w-3.5 h-3.5" />
                <span>
                  {paystackPayments.length > 0 ? 'Pay / Enroll Another Course' : 'Pay Tuition Online'}
                </span>
              </button>
            )}

            {isReceiptProcessed && (
              <>
                <button
                  type="button"
                  onClick={() => setActiveReceiptData(printableReceiptData)}
                  className="min-h-10 px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#080D0B] text-xs font-bold hover:border-emerald-500 transition-colors inline-flex items-center gap-1.5"
                >
                  <Printer className="w-3.5 h-3.5 text-emerald-500" />
                  <span>View Admin Receipt</span>
                </button>
                <button
                  type="button"
                  disabled={downloadingReceipt}
                  onClick={() => void handleDownloadStudentReceipt()}
                  className="min-h-10 px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 text-xs font-bold hover:bg-emerald-400 transition-colors inline-flex items-center gap-1.5 disabled:opacity-60"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{downloadingReceipt ? 'Preparing...' : 'Download Admin Receipt'}</span>
                </button>
              </>
            )}
          </div>
        </div>

        {/* Verified Online Paystack Course Payments */}
        {(paystackPayments.length > 0 || onRefreshPaystackPayments) && (
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Verified Paystack Course Receipts ({paystackPayments.length})</span>
              </p>
              {onRefreshPaystackPayments && (
                <button
                  type="button"
                  disabled={refreshingPaystack}
                  onClick={() => void handleRefreshPaystack()}
                  className="min-h-8 px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-[11px] font-semibold hover:border-emerald-500 inline-flex items-center gap-1.5 disabled:opacity-50"
                >
                  <RefreshCw className={`w-3 h-3 ${refreshingPaystack ? 'animate-spin' : ''}`} />
                  <span>{refreshingPaystack ? 'Checking...' : 'Sync Paystack'}</span>
                </button>
              )}
            </div>

            {paystackPayments.length === 0 ? (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                No online Paystack payments found for this account yet. Click &ldquo;Pay Tuition Online&rdquo; to enroll in any course with instant card, bank transfer, or USSD verification.
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {paystackPayments.map((payment) => {
                  const receiptObj = buildPaystackReceiptData(payment);
                  const isDownloadingThis = downloadingPaystackRef === payment.reference;
                  return (
                    <div
                      key={payment.reference}
                      className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-4 space-y-3"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                              {payment.courseCode}
                            </span>
                            {payment.mode === 'test' && (
                              <span className="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-700 dark:text-amber-300 text-[10px] font-bold uppercase">
                                Test Mode
                              </span>
                            )}
                          </div>
                          <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate">
                            {payment.courseTitle}
                          </p>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                            {payment.paymentPlan === 'deposit50' ? '50% Deposit' : 'Full Tuition'} ·{' '}
                            {formatStudyModeLabel(payment.studyMode)} ·{' '}
                            {(payment.paidAt || '').slice(0, 10)}
                          </p>
                        </div>
                        <p className="text-sm sm:text-base font-extrabold font-display tabular-nums text-emerald-700 dark:text-emerald-300 shrink-0">
                          {formatNairaAmount(payment.amountNaira)}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-emerald-500/20 text-[11px]">
                        <span className="font-mono text-slate-500 dark:text-slate-400 truncate">
                          {payment.receiptNumber} · {payment.reference}
                        </span>
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => setActiveReceiptData(receiptObj)}
                            className="min-h-8 px-2.5 py-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#080D0B] font-bold hover:border-emerald-500 inline-flex items-center gap-1"
                          >
                            <Printer className="w-3 h-3 text-emerald-500" />
                            <span>View</span>
                          </button>
                          <button
                            type="button"
                            disabled={isDownloadingThis}
                            onClick={() => void handleDownloadPaystackReceipt(payment)}
                            className="min-h-8 px-2.5 py-1 rounded-lg bg-[#2E7D32] dark:bg-emerald-500 text-white dark:text-slate-950 font-bold hover:bg-[#1B5E20] dark:hover:bg-emerald-400 inline-flex items-center gap-1 disabled:opacity-60"
                          >
                            <Download className="w-3 h-3" />
                            <span>{isDownloadingThis ? 'Saving...' : 'Receipt PNG'}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </section>

      {/* Sub-Navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
        {[
          {
            id: 'progress',
            label: `Full Progress & Classes (${metrics.classesTaken}/${allModulesCount})`,
            icon: BookOpen,
          },
          {
            id: 'scores',
            label: `Tests & Scores (${attempts.length})`,
            icon: ClipboardCheck,
          },
          {
            id: 'certificates',
            label: `Certificates (${earnedCertificates.length})`,
            icon: Award,
          },
          {
            id: 'flyers',
            label: `Ad Flyers & Rewards (${metrics.flyersSharedCount}/${flyers.length})`,
            icon: Megaphone,
          },
          {
            id: 'testimonial',
            label: myTestimonial ? 'My Testimonial (Published)' : 'Write Testimonial',
            icon: MessageSquareQuote,
          },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as PortalTab)}
              className={`min-h-10 px-4 py-2 rounded-xl text-xs font-bold transition-colors flex items-center gap-2 tabular-nums ${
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

      {/* TAB 1: FULL PROGRESS & CLASSES TAKEN */}
      {activeTab === 'progress' && (
        <div className="space-y-6">
          {cloudDrafts.length > 0 && (
            <section className="rounded-2xl border border-amber-500/40 bg-amber-500/10 p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-sm font-bold font-display flex items-center gap-2">
                  <PlayCircle className="w-4 h-4 text-amber-500" />
                  <span>Saved In-Progress Tests Ready to Resume ({cloudDrafts.length})</span>
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {cloudDrafts.map((draft) => {
                  const answeredCount = draft.answers.filter((a) => a >= 0).length;
                  const course = COURSES_CATALOG.find((c) => c.id === draft.courseId);
                  const mod = course?.modules.find((m) => m.id === draft.moduleId);
                  return (
                    <div
                      key={draft.draftId}
                      className="rounded-xl border border-amber-500/30 bg-white dark:bg-[#0B110F] p-4 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-bold truncate">
                          {mod ? `Mod ${mod.romanNumeral}: ${mod.title}` : draft.moduleId}
                        </p>
                        <p className="text-[11px] text-slate-500 tabular-nums">
                          {draft.setId === 'setA' ? 'Set A' : 'Set B'} ·{' '}
                          {draft.quizMode === 'exam' ? 'Graded Test' : 'Practice'} ·{' '}
                          {answeredCount}/{draft.answers.length} answered
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          onOpenModule(draft.courseId, draft.moduleId, draft.setId, draft.quizMode)
                        }
                        className="min-h-9 px-3 py-1.5 rounded-lg bg-emerald-500 text-slate-950 font-bold text-xs shrink-0 hover:bg-emerald-400"
                      >
                        Resume
                      </button>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {COURSES_CATALOG.map((course) => {
              const studiedInCourse = course.modules.filter(
                (m) => moduleProgressLookup.get(m.id)?.studied
              ).length;
              const passedInCourse = course.modules.filter(
                (m) => moduleProgressLookup.get(m.id)?.passed
              ).length;
              const coursePct = Math.round(
                (studiedInCourse / Math.max(1, course.modules.length)) * 100
              );

              return (
                <section
                  key={course.id}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-5 sm:p-6 space-y-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-emerald-600 dark:text-emerald-400">
                        {course.code}
                        {course.recommended ? ' · Recommended Starter' : ''}
                      </span>
                      <span className="font-mono text-slate-500 tabular-nums">
                        {studiedInCourse}/{course.modules.length} studied · {passedInCourse} passed
                      </span>
                    </div>
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <h2 className="text-base sm:text-lg font-extrabold font-display leading-snug">
                        {course.title}
                      </h2>
                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        {(() => {
                          const coursePrice =
                            effectivePricingMap[course.id] ?? COURSE_PRICING[course.id];
                          const isFreeCourse = Boolean(
                            'isFree' in coursePrice && coursePrice.isFree
                          );
                          if (paidCourseIdSet.has(course.id)) {
                            return (
                              <span className="min-h-8 px-2.5 py-1 rounded-lg bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-[11px] font-bold inline-flex items-center gap-1">
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                <span>Tuition Paid</span>
                              </span>
                            );
                          }
                          if (isFreeCourse) {
                            return (
                              <span className="min-h-8 px-2.5 py-1 rounded-lg bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-[11px] font-bold inline-flex items-center gap-1">
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                <span>Free Course</span>
                              </span>
                            );
                          }
                          return onOpenCheckout ? (
                            <button
                              type="button"
                              onClick={() => onOpenCheckout(course.id)}
                              className="min-h-8 px-3 py-1.5 rounded-lg border border-emerald-500/50 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/10 text-[11px] font-bold transition-colors inline-flex items-center gap-1.5 tabular-nums"
                            >
                              <CreditCard className="w-3.5 h-3.5" />
                              <span>Pay {formatNairaAmount(coursePrice.fullTuitionNaira)}</span>
                            </button>
                          ) : null;
                        })()}
                        {(() => {
                          const cert = courseCertificates.find((c) => c.courseId === course.id);
                          if (!cert?.earned) return null;
                          const isDownloading = downloadingCertId === cert.courseId;
                          return (
                            <button
                              type="button"
                              disabled={isDownloading}
                              onClick={() => void handleDownloadCertificatePdf(cert)}
                              className="min-h-8 px-3 py-1.5 rounded-lg bg-[#2E7D32] dark:bg-emerald-500 text-white dark:text-slate-950 text-[11px] font-bold hover:bg-[#1B5E20] dark:hover:bg-emerald-400 transition-colors inline-flex items-center gap-1.5 shrink-0 disabled:opacity-60"
                            >
                              <Download className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>{isDownloading ? 'Preparing PDF...' : 'Download PDF Certificate'}</span>
                            </button>
                          );
                        })()}
                      </div>
                    </div>
                    <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div
                        style={{ width: `${coursePct}%` }}
                        className="h-full rounded-full bg-emerald-500 transition-all"
                      />
                    </div>
                  </div>

                  <div className="divide-y divide-slate-200 dark:divide-slate-800/80">
                    {course.modules.map((mod) => {
                      const stat = moduleProgressLookup.get(mod.id);
                      const isPassed = Boolean(stat?.passed);
                      const isStudied = Boolean(stat?.studied);

                      return (
                        <div
                          key={mod.id}
                          className="py-3 flex flex-wrap items-center justify-between gap-3 text-xs"
                        >
                          <div className="min-w-0 flex-1 space-y-0.5">
                            <p className="font-semibold text-slate-900 dark:text-slate-100 truncate">
                              Module {mod.romanNumeral}: {mod.title}
                            </p>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                              {isPassed ? (
                                <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                                  Passed ({stat?.bestPct}%)
                                </span>
                              ) : isStudied ? (
                                <span>
                                  Studied · Page {(stat?.pageIndex ?? 0) + 1}/{stat?.totalPages ?? mod.sections.length}
                                  {stat?.bestPct !== null && stat?.bestPct !== undefined
                                    ? ` · Best Score ${stat.bestPct}%`
                                    : ''}
                                </span>
                              ) : (
                                <span>Not started yet · {mod.sections.length} class pages</span>
                              )}
                            </p>
                          </div>

                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => onOpenModule(course.id, mod.id, null, null)}
                              className="min-h-9 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] font-semibold hover:border-emerald-500/60 transition-colors"
                            >
                              {isStudied ? 'Resume Class' : 'Open Class'}
                            </button>
                            <button
                              type="button"
                              onClick={() => onOpenModule(course.id, mod.id, 'setA', 'exam')}
                              className="min-h-9 px-3 py-1.5 rounded-lg bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-bold hover:bg-emerald-500/25 transition-colors"
                            >
                              Test
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: TESTS TAKEN & SCORES */}
      {activeTab === 'scores' && (
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base sm:text-lg font-extrabold font-display">
                Your Tests &amp; Practice History
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Every completed Graded Test and 50-question Practice session appears here.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-xs tabular-nums">
              <span>
                Submitted: <strong>{metrics.totalTests}</strong>
              </span>
              <span>
                Passed: <strong className="text-emerald-600 dark:text-emerald-400">{metrics.passedTestsCount}</strong>
              </span>
              <span>
                Avg: <strong>{metrics.avgScorePct !== null ? `${metrics.avgScorePct}%` : '—'}</strong>
              </span>
            </div>
          </div>

          {attempts.length === 0 ? (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] p-8 text-center space-y-3">
              <ClipboardCheck className="w-8 h-8 text-emerald-500 mx-auto" />
              <p className="text-sm font-bold">No completed tests recorded yet</p>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                Open any module, click Start Test or Practice, and submit your answers to see your scores and earn XP here.
              </p>
              <button
                type="button"
                onClick={() =>
                  onOpenModule('course01', COURSES_CATALOG[0].modules[0].id, 'setA', 'exam')
                }
                className="min-h-10 px-5 py-2 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs hover:bg-emerald-400"
              >
                Take Course 01 Module I Test
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                    <th className="py-3 pr-4 font-semibold">Course &amp; Module</th>
                    <th className="py-3 pr-4 font-semibold">Set · Mode</th>
                    <th className="py-3 pr-4 font-semibold">Score</th>
                    <th className="py-3 pr-4 font-semibold">Result</th>
                    <th className="py-3 pr-4 font-semibold">Date</th>
                    <th className="py-3 font-semibold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/80 dark:divide-slate-800/80">
                  {attempts.map((att) => {
                    const matchedCourse =
                      COURSES_CATALOG.find((c) => c.code === att.courseCode) ?? COURSES_CATALOG[0];
                    return (
                      <tr key={att.attemptId}>
                        <td className="py-3 pr-4">
                          <p className="font-bold text-slate-900 dark:text-slate-100">
                            {att.moduleTitle}
                          </p>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400">
                            {att.courseCode} · {att.courseTitle}
                          </p>
                        </td>
                        <td className="py-3 pr-4 whitespace-nowrap text-slate-600 dark:text-slate-300">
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
                        <td className="py-3 pr-4 text-slate-500 dark:text-slate-400 whitespace-nowrap tabular-nums">
                          {formatDateTimeShort(toMillis(att.submittedAt))}
                        </td>
                        <td className="py-3 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() =>
                              onOpenModule(matchedCourse.id, att.moduleId, att.setId, att.mode)
                            }
                            className="min-h-8 px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-800 font-semibold hover:border-emerald-500/60"
                          >
                            Retake
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}

      {/* TAB: EARNED COURSE COMPLETION CERTIFICATES (PDF) */}
      {activeTab === 'certificates' && (
        <div className="space-y-6">
          <section className="rounded-2xl border border-emerald-500/35 bg-emerald-500/8 p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1 max-w-2xl">
              <h2 className="text-base sm:text-lg font-extrabold font-display flex items-center gap-2">
                <Award className="w-5 h-5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                <span>Course Completion Certificates (PDF)</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Pass every module in a course with a score of 70% or higher to earn your official formatted PDF certificate bearing your name, completion date, and verification ID.
              </p>
            </div>
            <div className="text-left sm:text-right tabular-nums shrink-0">
              <p className="text-2xl font-extrabold font-display text-emerald-700 dark:text-emerald-400">
                {earnedCertificates.length} / {COURSES_CATALOG.length}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Certificates Earned
              </p>
            </div>
          </section>

          {earnedCertificates.length > 0 && (
            <section className="space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                Ready to Download ({earnedCertificates.length})
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {earnedCertificates.map((cert) => {
                  const isDownloading = downloadingCertId === cert.courseId;
                  return (
                    <article
                      key={cert.courseId}
                      className="rounded-2xl border border-[#99AD7A] dark:border-emerald-700/60 bg-white dark:bg-[#0B110F] p-5 sm:p-6 space-y-4 flex flex-col justify-between"
                    >
                      <div className="space-y-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <span className="font-bold text-[#2E7D32] dark:text-emerald-400 inline-flex items-center gap-1.5">
                            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                            <span>{cert.courseCode} &middot; Completed</span>
                          </span>
                          <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                            {cert.certificateId}
                          </span>
                        </div>

                        <h4 className="text-lg font-extrabold font-display text-slate-900 dark:text-white leading-snug">
                          {cert.courseTitle}
                        </h4>

                        <p className="text-xs text-slate-600 dark:text-slate-400 tabular-nums">
                          Awarded to <strong className="text-slate-900 dark:text-slate-100">{cert.studentName}</strong> &middot;{' '}
                          {cert.modulesPassed}/{cert.totalModules} modules passed &middot;{' '}
                          Avg score <strong className="text-emerald-700 dark:text-emerald-400">{cert.averageScorePct}%</strong> &middot;{' '}
                          Issued {cert.completionDate}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-slate-200 dark:border-slate-800/80">
                        <button
                          type="button"
                          onClick={() => setPreviewCertificate(cert)}
                          className="min-h-10 px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#080D0B] text-xs font-bold hover:border-emerald-500 transition-colors inline-flex items-center gap-1.5"
                        >
                          <Eye className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                          <span>Preview Certificate</span>
                        </button>
                        <button
                          type="button"
                          disabled={isDownloading}
                          onClick={() => void handleDownloadCertificatePdf(cert)}
                          className="min-h-10 px-4 py-2 rounded-xl bg-[#2E7D32] dark:bg-emerald-500 text-white dark:text-slate-950 text-xs font-bold hover:bg-[#1B5E20] dark:hover:bg-emerald-400 transition-colors inline-flex items-center gap-1.5 disabled:opacity-60"
                        >
                          <Download className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{isDownloading ? 'Generating PDF...' : 'Download PDF'}</span>
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          <section className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
              {earnedCertificates.length > 0
                ? 'Remaining Courses to Unlock'
                : 'Track Your Certificate Progress'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {courseCertificates
                .filter((c) => !c.earned)
                .map((cert) => {
                  const pct = Math.round(
                    (cert.modulesPassed / Math.max(1, cert.totalModules)) * 100
                  );
                  const nextMod =
                    cert.moduleBreakdown.find((m) => !m.passed) ??
                    cert.moduleBreakdown[0];
                  return (
                    <article
                      key={cert.courseId}
                      className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-5 space-y-3"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-bold text-slate-500 dark:text-slate-400">
                          {cert.courseCode} &middot; {cert.trackLabel}
                        </span>
                        <span className="font-mono font-bold text-slate-700 dark:text-slate-300 tabular-nums">
                          {cert.modulesPassed}/{cert.totalModules} modules passed
                        </span>
                      </div>
                      <h4 className="text-base font-extrabold font-display text-slate-900 dark:text-white leading-snug">
                        {cert.courseTitle}
                      </h4>
                      <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                        <div
                          style={{ width: `${pct}%` }}
                          className="h-full rounded-full bg-[#2E7D32] dark:bg-emerald-500 transition-all"
                        />
                      </div>
                      <div className="flex items-center justify-between gap-3 pt-1">
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                          {nextMod
                            ? `Next up: Mod ${nextMod.romanNumeral} (${nextMod.moduleTitle})`
                            : 'Complete all modules with 70%+'}
                        </p>
                        {nextMod && (
                          <button
                            type="button"
                            onClick={() =>
                              onOpenModule(cert.courseId, nextMod.moduleId, 'setA', 'exam')
                            }
                            className="min-h-9 px-3 py-1.5 rounded-lg bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-xs font-bold hover:bg-emerald-500/25 shrink-0 transition-colors"
                          >
                            Take Next Test
                          </button>
                        )}
                      </div>
                    </article>
                  );
                })}
            </div>
          </section>
        </div>
      )}

      {/* TAB 3: IMAGE AD FLYERS & SHARE REWARDS */}
      {activeTab === 'flyers' && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1 max-w-2xl">
              <h2 className="text-base sm:text-lg font-extrabold font-display flex items-center gap-2">
                <Gift className="w-5 h-5 text-emerald-500" />
                <span>Share Academy Image Flyers &amp; Earn +{FLYER_SHARE_REWARD_XP} XP Each</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                Help friends discover practical digital skills. Every unique ad flyer you share on WhatsApp, copy with your invite link, or download as an image unlocks +{FLYER_SHARE_REWARD_XP} XP toward your rank.
              </p>
            </div>
            <div className="text-right tabular-nums shrink-0">
              <p className="text-xl font-extrabold font-display text-emerald-600 dark:text-emerald-400">
                {metrics.flyersSharedCount} / {flyers.length} Shared
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                +{metrics.rewardXpEarned} XP earned
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {flyers.map((flyer) => {
              const claimed = metrics.claimedFlyerIds.has(flyer.flyerId);
              const isCopied = copiedFlyerId === flyer.flyerId;
              const isDownloading = downloadingFlyerId === flyer.flyerId;

              return (
                <article
                  key={flyer.flyerId}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] overflow-hidden flex flex-col justify-between"
                >
                  {/* Visual Image Ad Poster Preview */}
                  <div className="relative aspect-square bg-slate-900 overflow-hidden">
                    <img
                      src={resolveFlyerImageSrc(flyer.imageUrl)}
                      alt={flyer.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-black/25" />

                    <div className="absolute top-3.5 left-4 right-4 flex items-center justify-between gap-2 text-[11px] font-bold">
                      <span className="text-emerald-400 truncate">
                        Intech Digital Academy · {flyer.kicker}
                      </span>
                      <span
                        className={`shrink-0 inline-flex items-center gap-1 ${
                          claimed ? 'text-emerald-300' : 'text-amber-300'
                        }`}
                      >
                        {claimed ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>+{FLYER_SHARE_REWARD_XP} XP</span>
                          </>
                        ) : (
                          <span>Earn +{FLYER_SHARE_REWARD_XP} XP</span>
                        )}
                      </span>
                    </div>

                    <div className="absolute bottom-4 left-4 right-4 space-y-2 text-white">
                      <h3 className="text-lg font-extrabold font-display leading-snug">
                        {flyer.title}
                      </h3>
                      <p className="text-xs text-slate-200 leading-relaxed line-clamp-3">
                        {flyer.body}
                      </p>
                      <p className="text-[11px] font-bold text-emerald-400 pt-1">
                        {flyer.ctaLabel || 'Enroll Now'} →
                      </p>
                    </div>
                  </div>

                  {/* Share Actions */}
                  <div className="p-4 space-y-2.5 bg-white dark:bg-[#0B110F]">
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => handleShareWhatsApp(flyer)}
                        className="min-h-10 px-3 py-2 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs hover:bg-emerald-400 transition-colors flex items-center justify-center gap-1.5"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>WhatsApp</span>
                      </button>

                      <button
                        type="button"
                        disabled={isDownloading}
                        onClick={() => void handleDownloadFlyerImage(flyer)}
                        className="min-h-10 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] font-bold text-xs hover:border-emerald-500/60 transition-colors flex items-center justify-center gap-1.5 disabled:opacity-50"
                      >
                        <Download className="w-3.5 h-3.5 text-emerald-500" />
                        <span>{isDownloading ? 'Saving...' : 'Save PNG'}</span>
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => void handleCopyFlyerInvite(flyer)}
                      className="w-full min-h-9 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:border-emerald-500/60 transition-colors flex items-center justify-center gap-1.5"
                    >
                      {isCopied ? (
                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      <span>{isCopied ? 'Invite Copied!' : 'Copy Ad & Personal Invite Link'}</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 4: WRITE TESTIMONIAL (LINKED TO OFFICIAL NAME & PASSPORT FACE ON HOME PAGE) */}
      {activeTab === 'testimonial' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <form
            onSubmit={handleSaveTestimonial}
            className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-5 sm:p-6 space-y-5"
          >
            <div className="space-y-1">
              <h2 className="text-base sm:text-lg font-extrabold font-display flex items-center gap-2">
                <MessageSquareQuote className="w-5 h-5 text-emerald-500" />
                <span>Share Your Academy Testimonial</span>
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Write your honest review from your own account. Your official name and passport face from your academy profile appear alongside your story on the Home page.
              </p>
            </div>

            {/* Verified Identity Strip */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] p-3.5 flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl border border-slate-200 dark:border-slate-800 bg-emerald-500/10 overflow-hidden shrink-0 flex items-center justify-center">
                {passportPhotoUrl ? (
                  <img
                    src={passportPhotoUrl}
                    alt={`${officialName} passport`}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-sm font-extrabold font-display text-emerald-600 dark:text-emerald-400">
                    {nameInitials}
                  </span>
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold truncate">{officialName}</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                  {passportPhotoUrl
                    ? 'Verified Passport Portrait & Name linked from Academy Admin'
                    : 'Passport photo will appear once uploaded by your Academy Admin'}
                  {studyMeta?.studyDuration ? ` · ${studyMeta.studyDuration}` : ''}
                </p>
              </div>
            </div>

            {testimonialFeedback && (
              <div
                role="status"
                className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-xs font-bold text-emerald-700 dark:text-emerald-300 flex items-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{testimonialFeedback}</span>
              </div>
            )}

            {testimonialError && (
              <div
                role="alert"
                className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs font-bold text-red-700 dark:text-red-300"
              >
                {testimonialError}
              </div>
            )}

            <div className="space-y-4">
              {adminAssignedTestimonialCourse ? (
                <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 px-3.5 py-3 space-y-1">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-200 block">
                    Course Shown on Testimonial (Verified by Academy Admin)
                  </span>
                  <p className="text-xs sm:text-sm font-bold text-emerald-700 dark:text-emerald-300">
                    {adminAssignedTestimonialCourse}
                  </p>
                </div>
              ) : (
                <label className="block space-y-1.5">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Course Taken
                  </span>
                  <select
                    value={testimonialCourse}
                    onChange={(e) => setTestimonialCourse(e.target.value)}
                    className="w-full min-h-11 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#080D0B] px-3.5 text-xs sm:text-sm font-medium focus:outline-none focus:border-emerald-500"
                  >
                    {COURSES_CATALOG.map((c) => {
                      const label = `${c.code} · ${c.shortTitle}`;
                      return (
                        <option key={c.id} value={label}>
                          {label}
                        </option>
                      );
                    })}
                    <option value="Data Analytics (Excel, SQL, Power BI & Python)">
                      Data Analytics (Excel, SQL, Power BI &amp; Python)
                    </option>
                    <option value="Graphic Design & Digital Content Creation">
                      Graphic Design &amp; Digital Content Creation
                    </option>
                    <option value="Full Digital Skills Track">Full Digital Skills Track</option>
                    {testimonialCourse &&
                      !COURSES_CATALOG.some(
                        (c) => `${c.code} · ${c.shortTitle}` === testimonialCourse
                      ) &&
                      ![
                        'Data Analytics (Excel, SQL, Power BI & Python)',
                        'Graphic Design & Digital Content Creation',
                        'Full Digital Skills Track',
                      ].includes(testimonialCourse) && (
                        <option value={testimonialCourse}>{testimonialCourse}</option>
                      )}
                  </select>
                </label>
              )}

              <div className="space-y-1.5">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                  Your Rating
                </span>
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((starVal) => {
                    const filled = starVal <= testimonialRating;
                    return (
                      <button
                        key={starVal}
                        type="button"
                        onClick={() => setTestimonialRating(starVal)}
                        aria-label={`Rate ${starVal} star${starVal === 1 ? '' : 's'}`}
                        className="p-1.5 rounded-lg hover:bg-emerald-500/10 transition-colors"
                      >
                        <Star
                          className={`w-6 h-6 ${
                            filled
                              ? 'fill-amber-400 text-amber-400'
                              : 'text-slate-300 dark:text-slate-700'
                          }`}
                        />
                      </button>
                    );
                  })}
                  <span className="text-xs font-semibold text-slate-500 ml-2 tabular-nums">
                    {testimonialRating}/5 Stars
                  </span>
                </div>
              </div>

              <label className="block space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-700 dark:text-slate-300">
                    Your Experience &amp; Story
                  </span>
                  <span className="font-mono text-[11px] text-slate-500 tabular-nums">
                    {testimonialQuote.trim().length}/1000
                  </span>
                </div>
                <textarea
                  rows={5}
                  maxLength={1000}
                  value={testimonialQuote}
                  onChange={(e) => setTestimonialQuote(e.target.value)}
                  placeholder="How has Intech Digital Academy helped your skills, confidence, or projects?"
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#080D0B] p-3.5 text-xs sm:text-sm leading-relaxed focus:outline-none focus:border-emerald-500"
                />
              </label>

              <label className="flex items-center gap-2.5 text-xs font-semibold cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={testimonialPublished}
                  onChange={(e) => setTestimonialPublished(e.target.checked)}
                  className="w-4 h-4 accent-emerald-500 rounded"
                />
                <span>Show my testimonial on the Academy Front Page</span>
              </label>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200 dark:border-slate-800">
              <button
                type="submit"
                disabled={savingTestimonial}
                className="min-h-11 px-5 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs sm:text-sm hover:bg-emerald-400 transition-colors disabled:opacity-50 flex items-center gap-2"
              >
                {testimonialPublished ? (
                  <Eye className="w-4 h-4" />
                ) : (
                  <EyeOff className="w-4 h-4" />
                )}
                <span>
                  {savingTestimonial
                    ? 'Saving...'
                    : testimonialPublished
                      ? 'Save & Publish Testimonial'
                      : 'Save Private Draft'}
                </span>
              </button>

              {myTestimonial && (
                <button
                  type="button"
                  disabled={deletingTestimonial}
                  onClick={() => void handleDeleteTestimonial()}
                  className="min-h-10 px-4 py-2 rounded-xl border border-red-500/40 text-red-600 dark:text-red-400 font-bold text-xs hover:bg-red-500/10 transition-colors flex items-center gap-1.5 disabled:opacity-50"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>{deletingTestimonial ? 'Removing...' : 'Remove'}</span>
                </button>
              )}
            </div>
          </form>

          {/* Live Front-Page Preview */}
          <aside className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                Front Page Card Preview
              </p>
              <span
                className={`text-[11px] font-bold ${
                  testimonialPublished
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-slate-500'
                }`}
              >
                {testimonialPublished ? 'Visible on Home Page' : 'Hidden Draft'}
              </span>
            </div>

            <article className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] p-5 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl border border-slate-200 dark:border-slate-800 bg-emerald-500/15 overflow-hidden shrink-0 flex items-center justify-center">
                  {passportPhotoUrl ? (
                    <img
                      src={passportPhotoUrl}
                      alt={officialName}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-sm font-extrabold font-display text-emerald-600 dark:text-emerald-400">
                      {nameInitials}
                    </span>
                  )}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-extrabold font-display truncate">{officialName}</p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                    {effectiveTestimonialCourse}
                    {studyMeta?.studyDuration ? ` · ${studyMeta.studyDuration}` : ''}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-0.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    className={`w-3.5 h-3.5 ${
                      s <= testimonialRating
                        ? 'fill-amber-400 text-amber-400'
                        : 'text-slate-300 dark:text-slate-700'
                    }`}
                  />
                ))}
              </div>

              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                &ldquo;
                {testimonialQuote.trim() ||
                  'Write your review on the left to preview how your name, passport photo, and story appear to visitors.'}
                &rdquo;
              </p>
            </article>
          </aside>
        </div>
      )}

      {activeReceiptData && (
        <ReceiptPreviewModal
          receipt={activeReceiptData}
          onClose={() => setActiveReceiptData(null)}
        />
      )}

      {previewCertificate && (
        <CertificatePreviewModal
          certificate={previewCertificate}
          onClose={() => setPreviewCertificate(null)}
        />
      )}
    </div>
  );
}
