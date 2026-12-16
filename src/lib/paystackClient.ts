import PaystackPop from '@paystack/inline-js';
import { auth } from './firebase';
import { buildDefaultCoursePricingMap } from '../data/coursePricing';
import type {
  CourseId,
  CoursePricingRuntimeItem,
  GuestPaystackPayment,
  PaymentPlan,
  PaystackConfigInfo,
  PaystackMode,
  PaystackPaymentRecord,
  StudyMode,
} from '../types/academy';

const PENDING_GUEST_INIT_KEY = 'intech_pending_guest_paystack_v1';
const VERIFIED_GUEST_PAYMENTS_KEY = 'intech_verified_guest_paystack_v1';

export interface InitializePaystackPayload {
  courseId: CourseId;
  paymentPlan: PaymentPlan;
  studyMode: StudyMode;
  phone?: string;
  studentName?: string;
  guestEmail?: string;
  guestName?: string;
}

export interface InitializePaystackResult {
  reference: string;
  accessCode: string;
  authorizationUrl: string;
  amountNaira: number;
  fullTuitionNaira: number;
  paymentPlan: PaymentPlan;
  studyMode: StudyMode;
  courseId: CourseId;
  courseCode: string;
  courseTitle: string;
  receiptNumber: string;
  mode: PaystackMode;
  isGuest?: boolean;
  guestVerifyToken?: string;
}

export interface PendingGuestInitSession {
  reference: string;
  email: string;
  guestVerifyToken: string;
  courseId: CourseId;
  createdAt: number;
}

export interface AdminPaystackTransactionsResponse {
  configured: boolean;
  mode: PaystackMode;
  paystackError?: string;
  totalRevenueNaira: number;
  successfulCount: number;
  transactions: PaystackPaymentRecord[];
}

async function getBearerHeaders(): Promise<Record<string, string>> {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('Please sign in to your student account first.');
  }
  const idToken = await user.getIdToken();
  return {
    Authorization: `Bearer ${idToken}`,
    'Content-Type': 'application/json',
  };
}

async function getOptionalBearerHeaders(): Promise<Record<string, string>> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  const user = auth.currentUser;
  if (user) {
    try {
      const idToken = await user.getIdToken();
      headers.Authorization = `Bearer ${idToken}`;
    } catch {
      // Fallback to guest checkout headers
    }
  }
  return headers;
}

export function savePendingGuestInit(session: PendingGuestInitSession): void {
  try {
    localStorage.setItem(PENDING_GUEST_INIT_KEY, JSON.stringify(session));
  } catch {
    // Ignore storage error
  }
}

export function loadPendingGuestInit(): PendingGuestInitSession | null {
  try {
    const raw = localStorage.getItem(PENDING_GUEST_INIT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<PendingGuestInitSession>;
    if (!parsed.reference || !parsed.email || !parsed.guestVerifyToken) return null;
    return parsed as PendingGuestInitSession;
  } catch {
    return null;
  }
}

export function clearPendingGuestInit(): void {
  try {
    localStorage.removeItem(PENDING_GUEST_INIT_KEY);
  } catch {
    // Ignore
  }
}

export function loadVerifiedGuestPayments(): GuestPaystackPayment[] {
  try {
    const raw = localStorage.getItem(VERIFIED_GUEST_PAYMENTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as GuestPaystackPayment[]) : [];
  } catch {
    return [];
  }
}

export function saveVerifiedGuestPayment(entry: GuestPaystackPayment): GuestPaystackPayment[] {
  const current = loadVerifiedGuestPayments().filter(
    (item) => item.payment.reference !== entry.payment.reference
  );
  const next = [entry, ...current].slice(0, 20);
  try {
    localStorage.setItem(VERIFIED_GUEST_PAYMENTS_KEY, JSON.stringify(next));
  } catch {
    // Ignore
  }
  return next;
}

export function removeVerifiedGuestPayment(reference: string): GuestPaystackPayment[] {
  const next = loadVerifiedGuestPayments().filter(
    (item) => item.payment.reference !== reference
  );
  try {
    localStorage.setItem(VERIFIED_GUEST_PAYMENTS_KEY, JSON.stringify(next));
  } catch {
    // Ignore
  }
  return next;
}

async function parseApiJson<T>(resp: Response): Promise<T | null> {
  const contentType = resp.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    return null;
  }
  try {
    return (await resp.json()) as T;
  } catch {
    return null;
  }
}

export async function fetchCoursePricingMap(): Promise<Record<CourseId, CoursePricingRuntimeItem>> {
  const defaults = buildDefaultCoursePricingMap();
  try {
    const resp = await fetch('/api/courses/pricing');
    if (!resp.ok) return defaults;
    const data = await parseApiJson<{
      pricing?: Partial<Record<CourseId, CoursePricingRuntimeItem>>;
    }>(resp);
    if (!data?.pricing) return defaults;
    const merged = { ...defaults };
    for (const id of Object.keys(defaults) as CourseId[]) {
      if (data.pricing[id]) {
        merged[id] = {
          ...defaults[id],
          ...data.pricing[id],
        };
      }
    }
    return merged;
  } catch {
    return defaults;
  }
}

export async function updateAdminCoursePricing(
  courseId: CourseId,
  payload: { isFree: boolean; fullTuitionNaira?: number }
): Promise<{
  course: CoursePricingRuntimeItem;
  pricing: Record<CourseId, CoursePricingRuntimeItem>;
}> {
  const headers = await getBearerHeaders();
  const resp = await fetch(`/api/admin/courses/${encodeURIComponent(courseId)}/pricing`, {
    method: 'PUT',
    headers,
    body: JSON.stringify(payload),
  });
  const data = await parseApiJson<{
    course?: CoursePricingRuntimeItem;
    pricing?: Record<CourseId, CoursePricingRuntimeItem>;
    error?: string;
  }>(resp);
  if (!resp.ok || !data?.course || !data?.pricing) {
    throw new Error(data?.error || 'Could not update course pricing.');
  }
  return {
    course: data.course,
    pricing: data.pricing,
  };
}

export async function fetchPaystackConfig(): Promise<PaystackConfigInfo> {
  try {
    const resp = await fetch('/api/paystack/config');
    if (!resp.ok) {
      return { configured: false, mode: 'unconfigured', publicKey: '', currency: 'NGN' };
    }
    const data = await parseApiJson<PaystackConfigInfo>(resp);
    if (!data || typeof data.configured !== 'boolean') {
      return { configured: false, mode: 'unconfigured', publicKey: '', currency: 'NGN' };
    }
    return data;
  } catch {
    return { configured: false, mode: 'unconfigured', publicKey: '', currency: 'NGN' };
  }
}

export async function initializePaystackCheckout(
  payload: InitializePaystackPayload
): Promise<InitializePaystackResult> {
  const headers = await getOptionalBearerHeaders();
  const resp = await fetch('/api/paystack/initialize', {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
  });
  const data = await parseApiJson<
    Partial<InitializePaystackResult> & { error?: string }
  >(resp);
  if (!resp.ok || !data?.accessCode || !data?.reference) {
    throw new Error(
      data?.error ||
        `Could not reach the Paystack backend (/api/paystack/initialize, HTTP ${resp.status}). Ensure your Vercel deployment includes /api/[...path].ts and PAYSTACK_SECRET_KEY.`
    );
  }
  return data as InitializePaystackResult;
}

export async function verifyPaystackPayment(reference: string): Promise<PaystackPaymentRecord> {
  const headers = await getBearerHeaders();
  const resp = await fetch(`/api/paystack/verify/${encodeURIComponent(reference.trim())}`, {
    headers,
  });
  const data = (await resp.json().catch(() => ({}))) as {
    payment?: PaystackPaymentRecord;
    error?: string;
  };
  if (!resp.ok || !data.payment) {
    throw new Error(data.error || 'Could not verify Paystack transaction.');
  }
  return data.payment;
}

export async function verifyGuestPaystackPayment(params: {
  reference: string;
  email: string;
  guestVerifyToken: string;
}): Promise<PaystackPaymentRecord> {
  const resp = await fetch('/api/paystack/verify-guest', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params),
  });
  const data = (await resp.json().catch(() => ({}))) as {
    payment?: PaystackPaymentRecord;
    error?: string;
  };
  if (!resp.ok || !data.payment) {
    throw new Error(data.error || 'Could not verify Paystack guest transaction.');
  }
  return data.payment;
}

export async function claimGuestPaystackPayment(params: {
  reference: string;
  guestVerifyToken: string;
}): Promise<PaystackPaymentRecord> {
  const headers = await getBearerHeaders();
  const resp = await fetch('/api/paystack/claim-guest', {
    method: 'POST',
    headers,
    body: JSON.stringify(params),
  });
  const data = (await resp.json().catch(() => ({}))) as {
    payment?: PaystackPaymentRecord;
    error?: string;
  };
  if (!resp.ok || !data.payment) {
    throw new Error(data.error || 'Could not link payment receipt to your account.');
  }
  return data.payment;
}

export async function fetchMyPaystackPayments(): Promise<{
  mode: PaystackMode;
  payments: PaystackPaymentRecord[];
  paidCourseIds: CourseId[];
}> {
  const headers = await getBearerHeaders();
  const resp = await fetch('/api/paystack/my-payments', { headers });
  const data = (await resp.json().catch(() => ({}))) as {
    mode?: PaystackMode;
    payments?: PaystackPaymentRecord[];
    paidCourseIds?: CourseId[];
    error?: string;
  };
  if (!resp.ok) {
    throw new Error(data.error || 'Could not load your Paystack payments.');
  }
  return {
    mode: data.mode ?? 'unconfigured',
    payments: Array.isArray(data.payments) ? data.payments : [],
    paidCourseIds: Array.isArray(data.paidCourseIds) ? data.paidCourseIds : [],
  };
}

export async function fetchAdminPaystackTransactions(): Promise<AdminPaystackTransactionsResponse> {
  const headers = await getBearerHeaders();
  const resp = await fetch('/api/paystack/admin/transactions', { headers });
  const data = (await resp.json().catch(() => ({}))) as Partial<AdminPaystackTransactionsResponse> & {
    error?: string;
  };
  if (!resp.ok) {
    throw new Error(data.error || 'Could not load Paystack transactions.');
  }
  return {
    configured: Boolean(data.configured),
    mode: data.mode ?? 'unconfigured',
    paystackError: data.paystackError || '',
    totalRevenueNaira: Number(data.totalRevenueNaira) || 0,
    successfulCount: Number(data.successfulCount) || 0,
    transactions: Array.isArray(data.transactions) ? data.transactions : [],
  };
}

export function launchPaystackInlinePopup(params: {
  accessCode: string;
  onSuccess: (reference: string) => void;
  onCancel: () => void;
  onError: (message: string) => void;
  onLoad?: () => void;
}): void {
  try {
    const popup = new PaystackPop();
    popup.resumeTransaction(params.accessCode, {
      onLoad: () => {
        params.onLoad?.();
      },
      onSuccess: (tx) => {
        params.onSuccess(tx.reference);
      },
      onCancel: () => {
        params.onCancel();
      },
      onError: (err) => {
        params.onError(err?.message || 'Paystack checkout could not load.');
      },
    });
  } catch (err) {
    params.onError(
      err instanceof Error ? err.message : 'Unable to launch Paystack inline checkout.'
    );
  }
}
