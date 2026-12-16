import { useEffect, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  CreditCard,
  Download,
  ExternalLink,
  FlaskConical,
  ShieldCheck,
  Sparkles,
  UserPlus,
  X,
} from 'lucide-react';
import {
  COURSE_PRICING,
  buildDefaultCoursePricingMap,
  computeCheckoutAmountNaira,
  formatNairaAmount,
  formatStudyModeLabel,
} from '../data/coursePricing';
import {
  clearPendingGuestInit,
  fetchPaystackConfig,
  initializePaystackCheckout,
  launchPaystackInlinePopup,
  savePendingGuestInit,
  saveVerifiedGuestPayment,
  verifyGuestPaystackPayment,
  verifyPaystackPayment,
} from '../lib/paystackClient';
import { downloadPrintableReceiptPng } from '../lib/receiptGenerator';
import { playTone } from '../lib/soundFx';
import type {
  CourseId,
  CoursePricingRuntimeItem,
  GuestPaystackPayment,
  PaymentPlan,
  PaystackConfigInfo,
  PaystackPaymentRecord,
  StudyMode,
} from '../types/academy';

interface PaystackCheckoutModalProps {
  initialCourseId: CourseId;
  coursePricingMap?: Record<CourseId, CoursePricingRuntimeItem>;
  isSignedIn: boolean;
  studentName: string;
  studentEmail: string;
  studentUsername?: string;
  paidCourseIds?: Set<string>;
  onOpenAuth: (
    mode?: 'signin' | 'signup',
    prefill?: { email?: string; name?: string; note?: string }
  ) => void;
  onPaymentVerified: (payment: PaystackPaymentRecord) => void;
  onGuestPaymentVerified?: (entry: GuestPaystackPayment) => void;
  onOpenCourse?: (courseId: CourseId) => void;
  onOpenPortal: () => void;
  onClose: () => void;
}

export function PaystackCheckoutModal({
  initialCourseId,
  coursePricingMap,
  isSignedIn,
  studentName,
  studentEmail,
  studentUsername = '',
  paidCourseIds,
  onOpenAuth,
  onPaymentVerified,
  onGuestPaymentVerified,
  onOpenCourse,
  onOpenPortal,
  onClose,
}: PaystackCheckoutModalProps) {
  const pricingMap = coursePricingMap ?? buildDefaultCoursePricingMap();
  const pricingList = Object.values(pricingMap);

  const [selectedCourseId, setSelectedCourseId] = useState<CourseId>(initialCourseId);
  const [paymentPlan, setPaymentPlan] = useState<PaymentPlan>('full');
  const [studyMode, setStudyMode] = useState<StudyMode>('online');
  const [guestName, setGuestName] = useState(studentName);
  const [guestEmail, setGuestEmail] = useState(studentEmail);
  const [phone, setPhone] = useState('');
  const [configInfo, setConfigInfo] = useState<PaystackConfigInfo | null>(null);
  const [loadingConfig, setLoadingConfig] = useState(true);

  const [step, setStep] = useState<'configure' | 'paying' | 'verifying' | 'success'>('configure');
  const [errorMsg, setErrorMsg] = useState('');
  const [fallbackAuthUrl, setFallbackAuthUrl] = useState('');
  const [activeReference, setActiveReference] = useState('');
  const [activeGuestToken, setActiveGuestToken] = useState('');
  const [activeCheckoutEmail, setActiveCheckoutEmail] = useState('');
  const [verifiedPayment, setVerifiedPayment] = useState<PaystackPaymentRecord | null>(null);
  const [downloadingReceipt, setDownloadingReceipt] = useState(false);

  useEffect(() => {
    if (isSignedIn) {
      setGuestName(studentName);
      setGuestEmail(studentEmail);
    }
  }, [isSignedIn, studentName, studentEmail]);

  useEffect(() => {
    let active = true;
    setLoadingConfig(true);
    fetchPaystackConfig()
      .then((info) => {
        if (active) setConfigInfo(info);
      })
      .catch(() => {
        if (active) {
          setConfigInfo({
            configured: false,
            mode: 'unconfigured',
            publicKey: '',
            currency: 'NGN',
          });
        }
      })
      .finally(() => {
        if (active) setLoadingConfig(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const pricing = pricingMap[selectedCourseId] ?? {
    ...COURSE_PRICING.course01,
    defaultTuitionNaira: COURSE_PRICING.course01.fullTuitionNaira,
    isFree: false,
  };
  const isFreeCourse = Boolean(pricing.isFree);
  const checkoutAmountNaira = computeCheckoutAmountNaira(pricing.courseId, paymentPlan, pricing);
  const depositAmountNaira = computeCheckoutAmountNaira(pricing.courseId, 'deposit50', pricing);
  const alreadyPaid = Boolean(paidCourseIds?.has(pricing.courseId));

  const verifyCurrentTransaction = async (params: {
    reference: string;
    checkoutEmail: string;
    guestToken: string;
  }) => {
    if (isSignedIn) {
      const payment = await verifyPaystackPayment(params.reference);
      setVerifiedPayment(payment);
      setStep('success');
      playTone('success', false);
      onPaymentVerified(payment);
      return;
    }

    const payment = await verifyGuestPaystackPayment({
      reference: params.reference,
      email: params.checkoutEmail,
      guestVerifyToken: params.guestToken,
    });
    clearPendingGuestInit();
    const guestEntry: GuestPaystackPayment = {
      payment,
      guestVerifyToken: params.guestToken,
    };
    saveVerifiedGuestPayment(guestEntry);
    onGuestPaymentVerified?.(guestEntry);
    setVerifiedPayment(payment);
    setStep('success');
    playTone('success', false);
  };

  const handleStartPaystack = async () => {
    setErrorMsg('');
    if (isFreeCourse) {
      onClose();
      onOpenCourse?.(pricing.courseId);
      return;
    }

    const effectiveName = (isSignedIn ? studentName : guestName).trim();
    const effectiveEmail = (isSignedIn ? studentEmail : guestEmail).trim();

    if (!isSignedIn) {
      if (effectiveName.length < 2) {
        setErrorMsg('Please enter your full name for your official tuition receipt.');
        return;
      }
      if (!effectiveEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(effectiveEmail)) {
        setErrorMsg(
          'Please enter a valid email address so Paystack sends your receipt and links your course access.'
        );
        return;
      }
    }

    setStep('paying');
    setFallbackAuthUrl('');
    try {
      const init = await initializePaystackCheckout({
        courseId: pricing.courseId,
        paymentPlan,
        studyMode,
        phone: phone.trim(),
        studentName: effectiveName,
        guestEmail: isSignedIn ? undefined : effectiveEmail,
        guestName: isSignedIn ? undefined : effectiveName,
      });

      const sessionToken = init.guestVerifyToken || '';
      setActiveReference(init.reference);
      setActiveGuestToken(sessionToken);
      setActiveCheckoutEmail(effectiveEmail);
      setFallbackAuthUrl(init.authorizationUrl);

      if (!isSignedIn && sessionToken) {
        savePendingGuestInit({
          reference: init.reference,
          email: effectiveEmail,
          guestVerifyToken: sessionToken,
          courseId: pricing.courseId,
          createdAt: Date.now(),
        });
      }

      launchPaystackInlinePopup({
        accessCode: init.accessCode,
        onSuccess: async (returnedRef) => {
          setStep('verifying');
          try {
            await verifyCurrentTransaction({
              reference: returnedRef || init.reference,
              checkoutEmail: effectiveEmail,
              guestToken: sessionToken,
            });
          } catch (verifyErr) {
            setErrorMsg(
              verifyErr instanceof Error
                ? verifyErr.message
                : 'Payment completed, please click Verify Reference to confirm your receipt.'
            );
            setStep('configure');
          }
        },
        onCancel: () => {
          setStep('configure');
          setErrorMsg('Paystack checkout was closed before payment finished. You can try again anytime.');
        },
        onError: (msg) => {
          setStep('configure');
          setErrorMsg(
            `${msg} You can also open the Paystack Hosted Checkout link below if an inline frame was blocked.`
          );
        },
      });
    } catch (err) {
      setStep('configure');
      setErrorMsg(
        err instanceof Error ? err.message : 'Unable to start Paystack payment right now.'
      );
    }
  };

  const handleManualVerify = async () => {
    if (!activeReference) return;
    setErrorMsg('');
    setStep('verifying');
    try {
      await verifyCurrentTransaction({
        reference: activeReference,
        checkoutEmail: activeCheckoutEmail || guestEmail.trim(),
        guestToken: activeGuestToken,
      });
    } catch (err) {
      setStep('configure');
      setErrorMsg(err instanceof Error ? err.message : 'Could not confirm payment yet.');
    }
  };

  const handleDownloadVerifiedReceipt = async () => {
    if (!verifiedPayment) return;
    setDownloadingReceipt(true);
    try {
      await downloadPrintableReceiptPng({
        studentName: verifiedPayment.studentName,
        studentEmail: verifiedPayment.studentEmail,
        studentUsername,
        passportPhotoUrl: '',
        phone: verifiedPayment.phone,
        studyDuration: pricing.durationLabel,
        amountPaidNaira: verifiedPayment.amountNaira,
        receiptNumber: verifiedPayment.receiptNumber,
        paymentCourse: `${verifiedPayment.courseCode} · ${verifiedPayment.courseTitle}`,
        paymentMethod: `Paystack (${verifiedPayment.channel.toUpperCase()} · ${verifiedPayment.mode === 'test' ? 'Test Mode' : 'Live'})`,
        paymentDate: verifiedPayment.paidAt.slice(0, 10),
        receiptStatus: 'processed',
        receiptNote: `Online tuition payment verified via Paystack Ref ${verifiedPayment.reference} (${formatStudyModeLabel(verifiedPayment.studyMode)}).`,
      });
    } finally {
      setDownloadingReceipt(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Course Enrollment Checkout with Paystack"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl rounded-2xl border border-[#81C784] dark:border-emerald-700/60 bg-white dark:bg-[#0B110F] text-slate-900 dark:text-slate-100 shadow-2xl overflow-hidden my-4"
      >
        {/* Modal Header */}
        <div className="bg-[#1B5E20] dark:bg-emerald-950 text-white px-5 sm:px-6 py-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
              <CreditCard className="w-4 h-4 text-[#A5D6A7]" />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-base sm:text-lg font-extrabold font-heading truncate">
                  Course Tuition Checkout
                </h2>
                {configInfo?.mode === 'test' && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-amber-400 text-slate-950 text-[10px] font-extrabold uppercase tracking-wide">
                    <FlaskConical className="w-3 h-3" />
                    <span>Paystack Test Mode</span>
                  </span>
                )}
              </div>
              <p className="text-xs text-emerald-100/85 truncate">
                Intech Digital Academy · Pay First, Unlock Course Instantly
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Paystack checkout"
            className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Success View */}
        {step === 'success' && verifiedPayment ? (
          <div className="p-6 sm:p-8 space-y-6 text-center">
            <div className="w-16 h-16 rounded-2xl bg-[#E8F5E9] dark:bg-emerald-950/60 border border-[#81C784] text-[#2E7D32] dark:text-emerald-400 mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-1.5">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#2E7D32] dark:text-emerald-400">
                Payment Confirmed &amp; Verified
                {verifiedPayment.mode === 'test' ? ' · Paystack Test Mode' : ''}
              </p>
              <h3 className="text-2xl font-extrabold font-heading">
                {formatNairaAmount(verifiedPayment.amountNaira)} Received
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto">
                Tuition paid for <strong>{verifiedPayment.courseCode}: {verifiedPayment.courseTitle}</strong>.{' '}
                {isSignedIn
                  ? 'Your course is unlocked and your official receipt is ready.'
                  : 'Create your student account with your payment email below to unlock the full course, tests, and PDF certificates.'}
              </p>
            </div>

            {!isSignedIn && (
              <div className="rounded-xl border-2 border-[#2E7D32] dark:border-emerald-500 bg-[#E8F5E9] dark:bg-emerald-950/40 p-4 text-left space-y-2.5">
                <p className="text-xs font-extrabold uppercase tracking-wide text-[#1B5E20] dark:text-emerald-300">
                  Final Step: Create Account to Unlock Course
                </p>
                <p className="text-xs text-slate-700 dark:text-slate-300">
                  Use <strong className="font-mono">{verifiedPayment.studentEmail}</strong> (or Google Sign-In with that email) so your verified payment automatically links to your student profile.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenAuth('signup', {
                      email: verifiedPayment.studentEmail,
                      name: verifiedPayment.studentName,
                      note: `Payment verified (${verifiedPayment.receiptNumber}) for ${verifiedPayment.courseCode}. Create your account with ${verifiedPayment.studentEmail} to unlock full course access.`,
                    });
                  }}
                  className="w-full min-h-11 px-5 py-2.5 rounded-xl bg-[#2E7D32] hover:bg-[#1B5E20] dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-slate-950 text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-sm"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Create Account ({verifiedPayment.studentEmail}) to Access Course</span>
                </button>
              </div>
            )}

            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] p-4 text-left grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <p className="text-slate-500">Receipt Number</p>
                <p className="font-mono font-bold mt-0.5">{verifiedPayment.receiptNumber}</p>
              </div>
              <div>
                <p className="text-slate-500">Paystack Reference</p>
                <p className="font-mono font-bold mt-0.5 truncate">{verifiedPayment.reference}</p>
              </div>
              <div>
                <p className="text-slate-500">Payment Channel</p>
                <p className="font-bold mt-0.5 capitalize">{verifiedPayment.channel}</p>
              </div>
              <div>
                <p className="text-slate-500">Study Format</p>
                <p className="font-bold mt-0.5">{formatStudyModeLabel(verifiedPayment.studyMode)}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                disabled={downloadingReceipt}
                onClick={() => void handleDownloadVerifiedReceipt()}
                className="min-h-11 px-5 py-2.5 rounded-xl bg-[#2E7D32] dark:bg-emerald-500 text-white dark:text-slate-950 text-xs sm:text-sm font-bold hover:bg-[#1B5E20] dark:hover:bg-emerald-400 inline-flex items-center gap-2 disabled:opacity-60"
              >
                <Download className="w-4 h-4" />
                <span>{downloadingReceipt ? 'Preparing Receipt...' : 'Download Official Receipt'}</span>
              </button>
              {isSignedIn && onOpenCourse ? (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenCourse(verifiedPayment.courseId);
                  }}
                  className="min-h-11 px-5 py-2.5 rounded-xl border border-emerald-500 text-emerald-700 dark:text-emerald-300 text-xs sm:text-sm font-bold hover:bg-emerald-500/10 transition-colors"
                >
                  Open {verifiedPayment.courseCode} Now
                </button>
              ) : null}
              {isSignedIn && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenPortal();
                  }}
                  className="min-h-11 px-5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs sm:text-sm font-bold hover:border-emerald-500 transition-colors"
                >
                  Open Student Portal
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="p-5 sm:p-6 space-y-5">
            {!loadingConfig && configInfo && !configInfo.configured && !isFreeCourse && (
              <div className="rounded-xl border border-amber-500/45 bg-amber-500/10 p-4 text-xs text-amber-900 dark:text-amber-200 space-y-1">
                <p className="font-extrabold">Paystack Secret Key Not Active on This Deployment</p>
                <p>
                  Make sure <code className="font-mono font-bold">PAYSTACK_SECRET_KEY</code> (
                  <code className="font-mono">sk_test_...</code>) is saved in{' '}
                  <strong>Vercel Project Settings &rarr; Environment Variables</strong> (and trigger a fresh <strong>Redeploy</strong> after pushing), or in{' '}
                  <strong>AI Studio Settings &rarr; Secrets</strong> (with server restart).
                </p>
              </div>
            )}

            {alreadyPaid && (
              <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3.5 text-xs font-semibold text-emerald-800 dark:text-emerald-200 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>
                  You already have a verified Paystack payment on record for {pricing.code}. You can open your course directly or complete a balance payment below.
                </span>
              </div>
            )}

            {/* Course Selection */}
            <div className="space-y-1.5">
              <label
                htmlFor="paystack-course-select"
                className="block text-xs font-bold text-slate-600 dark:text-slate-300"
              >
                Selected Course
              </label>
              <select
                id="paystack-course-select"
                value={selectedCourseId}
                onChange={(e) => setSelectedCourseId(e.target.value as CourseId)}
                disabled={step === 'paying' || step === 'verifying'}
                className="w-full min-h-11 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#080D0B] px-3.5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                {pricingList.map((item) => (
                  <option key={item.courseId} value={item.courseId}>
                    {item.code}: {item.shortTitle} —{' '}
                    {item.isFree ? 'FREE (Open Access)' : formatNairaAmount(item.fullTuitionNaira)}{' '}
                    ({item.durationLabel})
                  </option>
                ))}
              </select>
            </div>

            {/* Course Summary Card */}
            <div className="rounded-xl border border-[#C8E6C9] dark:border-emerald-800/60 bg-[#F1F8E9] dark:bg-emerald-950/25 p-4 space-y-2.5">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p className="text-xs font-extrabold text-[#2E7D32] dark:text-emerald-400">
                    {pricing.code} · {pricing.durationLabel}
                  </p>
                  <p className="text-sm sm:text-base font-extrabold font-display">
                    {pricing.fullTitle}
                  </p>
                </div>
                {isFreeCourse ? (
                  <span className="px-3 py-1 rounded-lg bg-[#2E7D32] text-white text-xs font-extrabold uppercase tracking-wide inline-flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Free Access</span>
                  </span>
                ) : (
                  <span className="text-lg font-extrabold font-display tabular-nums text-[#1B5E20] dark:text-emerald-300">
                    {formatNairaAmount(pricing.fullTuitionNaira)}
                  </span>
                )}
              </div>
              <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-300">
                {pricing.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#2E7D32] dark:text-emerald-400 shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            {isFreeCourse ? (
              <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-5 text-center space-y-3">
                <p className="text-sm font-extrabold text-[#1B5E20] dark:text-emerald-300">
                  {pricing.code} is currently unlocked FREE by Intech Digital Academy!
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  No Paystack payment is needed. Start reading slides, practicing labs, and taking module exercises right away.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenCourse?.(pricing.courseId);
                  }}
                  className="min-h-11 px-6 py-2.5 rounded-xl bg-[#2E7D32] hover:bg-[#1B5E20] dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-slate-950 font-extrabold text-sm inline-flex items-center gap-2"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Open Free Course Now</span>
                </button>
              </div>
            ) : (
              <>
                {/* Payment Plan & Study Location */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <span className="block text-xs font-bold text-slate-600 dark:text-slate-300">
                      Payment Plan
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        disabled={step !== 'configure'}
                        onClick={() => setPaymentPlan('full')}
                        className={`p-2.5 rounded-xl border text-left transition-colors ${
                          paymentPlan === 'full'
                            ? 'border-[#2E7D32] bg-[#E8F5E9] dark:bg-emerald-500/15 dark:border-emerald-500'
                            : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#080D0B]'
                        }`}
                      >
                        <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                          Full Tuition
                        </p>
                        <p className="text-sm font-extrabold tabular-nums">
                          {formatNairaAmount(pricing.fullTuitionNaira)}
                        </p>
                      </button>
                      <button
                        type="button"
                        disabled={step !== 'configure'}
                        onClick={() => setPaymentPlan('deposit50')}
                        className={`p-2.5 rounded-xl border text-left transition-colors ${
                          paymentPlan === 'deposit50'
                            ? 'border-[#2E7D32] bg-[#E8F5E9] dark:bg-emerald-500/15 dark:border-emerald-500'
                            : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#080D0B]'
                        }`}
                      >
                        <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                          50% Start Deposit
                        </p>
                        <p className="text-sm font-extrabold tabular-nums">
                          {formatNairaAmount(depositAmountNaira)}
                        </p>
                      </button>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="paystack-study-mode"
                      className="block text-xs font-bold text-slate-600 dark:text-slate-300"
                    >
                      Preferred Training Location
                    </label>
                    <select
                      id="paystack-study-mode"
                      value={studyMode}
                      onChange={(e) => setStudyMode(e.target.value as StudyMode)}
                      disabled={step !== 'configure'}
                      className="w-full min-h-11 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#080D0B] px-3 text-xs sm:text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    >
                      <option value="online">Live Online + Self-Paced Portal</option>
                      <option value="jos">Jos Physical Center (Plateau State)</option>
                      <option value="lagos">Lagos Physical Center (Ikeja)</option>
                    </select>
                  </div>
                </div>

                {/* Student Contact Details (No account needed before paying!) */}
                {isSignedIn ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
                    <div className="space-y-1">
                      <label
                        htmlFor="paystack-phone"
                        className="block text-xs font-bold text-slate-600 dark:text-slate-300"
                      >
                        Phone / WhatsApp Number (for receipt)
                      </label>
                      <input
                        id="paystack-phone"
                        type="tel"
                        maxLength={30}
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+234 800 000 0000"
                        disabled={step !== 'configure'}
                        className="w-full min-h-10 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#080D0B] px-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>

                    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] px-3.5 py-2.5 text-xs">
                      <p className="text-slate-500 dark:text-slate-400">Paying as Verified Student</p>
                      <p className="font-bold truncate">
                        {studentName || studentEmail} · {studentEmail}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] p-4 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs font-bold text-[#1B5E20] dark:text-emerald-400">
                        Express Guest Checkout (No Sign-Up Needed Yet)
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onOpenAuth('signin');
                        }}
                        className="text-[11px] font-bold underline text-slate-600 dark:text-slate-300 hover:text-emerald-600"
                      >
                        Already have an account? Sign In
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="space-y-1">
                        <label
                          htmlFor="paystack-guest-name"
                          className="block text-[11px] font-bold text-slate-600 dark:text-slate-300"
                        >
                          Full Name *
                        </label>
                        <input
                          id="paystack-guest-name"
                          type="text"
                          required
                          maxLength={80}
                          value={guestName}
                          onChange={(e) => setGuestName(e.target.value)}
                          placeholder="e.g. Chidi Okafor"
                          disabled={step !== 'configure'}
                          className="w-full min-h-10 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B110F] px-3 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        />
                      </div>
                      <div className="space-y-1">
                        <label
                          htmlFor="paystack-guest-email"
                          className="block text-[11px] font-bold text-slate-600 dark:text-slate-300"
                        >
                          Email Address *
                        </label>
                        <input
                          id="paystack-guest-email"
                          type="email"
                          required
                          maxLength={160}
                          value={guestEmail}
                          onChange={(e) => setGuestEmail(e.target.value)}
                          placeholder="you@example.com"
                          disabled={step !== 'configure'}
                          className="w-full min-h-10 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B110F] px-3 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        />
                      </div>
                      <div className="space-y-1">
                        <label
                          htmlFor="paystack-guest-phone"
                          className="block text-[11px] font-bold text-slate-600 dark:text-slate-300"
                        >
                          WhatsApp / Phone
                        </label>
                        <input
                          id="paystack-guest-phone"
                          type="tel"
                          maxLength={30}
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+234 800..."
                          disabled={step !== 'configure'}
                          className="w-full min-h-10 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B110F] px-3 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        />
                      </div>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      After payment succeeds, you&apos;ll create your free student account with this same email to unlock full course slides, labs, tests, and PDF certificates.
                    </p>
                  </div>
                )}

                {errorMsg && (
                  <div
                    role="alert"
                    className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs font-semibold text-red-700 dark:text-red-300 space-y-2"
                  >
                    <p>{errorMsg}</p>
                    {fallbackAuthUrl && (
                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        <a
                          href={fallbackAuthUrl}
                          target="_top"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-bold underline text-emerald-700 dark:text-emerald-300"
                        >
                          <span>Open Paystack Checkout Page</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                        {activeReference && (
                          <button
                            type="button"
                            onClick={() => void handleManualVerify()}
                            className="font-bold underline"
                          >
                            Verify Reference ({activeReference})
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {/* Pay Action Footer */}
                <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      Amount Due Now (NGN)
                    </p>
                    <p className="text-2xl font-extrabold font-display tabular-nums text-[#1B5E20] dark:text-emerald-400">
                      {formatNairaAmount(checkoutAmountNaira)}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    {activeReference && step === 'configure' && (
                      <button
                        type="button"
                        onClick={() => void handleManualVerify()}
                        className="min-h-11 px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold hover:border-emerald-500"
                      >
                        Already Paid? Verify
                      </button>
                    )}

                    <button
                      type="button"
                      disabled={step === 'paying' || step === 'verifying'}
                      onClick={() => void handleStartPaystack()}
                      className="min-h-11 px-6 py-2.5 rounded-xl bg-[#2E7D32] hover:bg-[#1B5E20] dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-slate-950 font-extrabold text-xs sm:text-sm inline-flex items-center gap-2 shadow-md transition-colors disabled:opacity-60"
                    >
                      <ShieldCheck className="w-4 h-4" />
                      <span>
                        {step === 'verifying'
                          ? 'Verifying Payment...'
                          : step === 'paying'
                          ? 'Opening Paystack...'
                          : `Pay ${formatNairaAmount(checkoutAmountNaira)} with Paystack`}
                      </span>
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
