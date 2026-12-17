import express from 'express';
import type { NextFunction, Request, Response } from 'express';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';
import crypto from 'crypto';
import type { DecodedIdToken } from 'firebase-admin/auth';
import {
  COURSE_PRICING,
  buildDefaultCoursePricingMap,
  computeCheckoutAmountNaira,
  formatStudyModeLabel,
  getCoursePricing,
} from './data/coursePricing.js';

function loadFirebaseIdentifiers(): { projectId: string; firestoreDatabaseId: string } {
  try {
    const cfgPath = path.resolve(process.cwd(), 'firebase-applet-config.json');
    if (fs.existsSync(cfgPath)) {
      const parsed = JSON.parse(fs.readFileSync(cfgPath, 'utf8')) as {
        projectId?: string;
        firestoreDatabaseId?: string;
      };
      if (parsed.projectId && parsed.firestoreDatabaseId) {
        return {
          projectId: parsed.projectId,
          firestoreDatabaseId: parsed.firestoreDatabaseId,
        };
      }
    }
  } catch {
    // Fallback to known project identifiers
  }
  return {
    projectId: 'neat-coast-2szp9',
    firestoreDatabaseId: 'ai-studio-399283ed-d6de-418d-b5d5-dbca519b83ee',
  };
}

const firebaseConfig = loadFirebaseIdentifiers();
import type {
  CourseId,
  CoursePricingRuntimeItem,
  PaymentPlan,
  PaystackMode,
  PaystackPaymentRecord,
  StudyMode,
} from './types/academy.js';

try {
  dotenv.config();
} catch {
  // Vercel injects environment variables directly without a .env file
}

const ADMIN_EMAIL = 'e.iheanyinnamdi@gmail.com';
const PAYSTACK_API_BASE = 'https://api.paystack.co';
const DATA_DIR = process.env.VERCEL
  ? path.join('/tmp', 'intech-academy-data')
  : path.resolve(process.cwd(), '.data');
const PAYMENTS_STORE_FILE = path.join(DATA_DIR, 'paystack-payments.json');
const INQUIRIES_STORE_FILE = path.join(DATA_DIR, 'inquiries.json');
const PRICING_OVERRIDES_FILE = path.join(DATA_DIR, 'course-pricing-overrides.json');
const EPHEMERAL_GUEST_SIGNING_SECRET = crypto.randomBytes(32).toString('hex');

interface CoursePricingOverrideRecord {
  isFree: boolean;
  fullTuitionNaira?: number;
  updatedAt: string;
  updatedBy: string;
}

interface RawBodyRequest extends Request {
  rawBody?: Buffer;
}

interface InquiryRecord {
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

interface FirestoreDocumentJson {
  name?: string;
  fields?: Record<
    string,
    {
      stringValue?: string;
      booleanValue?: boolean;
      integerValue?: string;
      doubleValue?: number;
    }
  >;
}

// Firebase Admin is initialized lazily on first authenticated token verification

function cleanEnvValue(raw: string | undefined): string {
  return (raw || '').trim().replace(/^["']|["']$/g, '').trim();
}

function ensureDataDir(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function readJsonStore<T>(filePath: string): T[] {
  try {
    if (!fs.existsSync(filePath)) return [];
    const raw = fs.readFileSync(filePath, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

function writeJsonStore<T>(filePath: string, items: T[]): void {
  try {
    ensureDataDir();
    const tmpPath = `${filePath}.${process.pid}.tmp`;
    fs.writeFileSync(tmpPath, JSON.stringify(items, null, 2), 'utf8');
    fs.renameSync(tmpPath, filePath);
  } catch {
    // Non-fatal in read-only or ephemeral serverless environments
  }
}

function upsertStoredPayment(record: PaystackPaymentRecord): void {
  const existing = readJsonStore<PaystackPaymentRecord>(PAYMENTS_STORE_FILE);
  const idx = existing.findIndex((p) => p.reference === record.reference);
  if (idx >= 0) {
    existing[idx] = {
      ...existing[idx],
      ...record,
      uid: record.uid || existing[idx].uid || '',
    };
  } else {
    existing.unshift(record);
  }
  writeJsonStore(PAYMENTS_STORE_FILE, existing.slice(0, 1000));
}

function readPricingOverrides(): Partial<Record<CourseId, CoursePricingOverrideRecord>> {
  try {
    if (!fs.existsSync(PRICING_OVERRIDES_FILE)) return {};
    const raw = fs.readFileSync(PRICING_OVERRIDES_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    return parsed as Partial<Record<CourseId, CoursePricingOverrideRecord>>;
  } catch {
    return {};
  }
}

function writePricingOverrides(
  overrides: Partial<Record<CourseId, CoursePricingOverrideRecord>>
): void {
  try {
    ensureDataDir();
    const tmpPath = `${PRICING_OVERRIDES_FILE}.${process.pid}.tmp`;
    fs.writeFileSync(tmpPath, JSON.stringify(overrides, null, 2), 'utf8');
    fs.renameSync(tmpPath, PRICING_OVERRIDES_FILE);
  } catch {
    // Non-fatal when filesystem is read-only
  }
}

async function fetchFirestoreCoursePricingOverrides(): Promise<
  Partial<Record<CourseId, CoursePricingOverrideRecord>>
> {
  const projectId = firebaseConfig.projectId;
  const dbId = firebaseConfig.firestoreDatabaseId || '(default)';
  const courseIds = Object.keys(COURSE_PRICING) as CourseId[];

  const result: Partial<Record<CourseId, CoursePricingOverrideRecord>> = {};
  await Promise.all(
    courseIds.map(async (courseId) => {
      const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(
        projectId
      )}/databases/${encodeURIComponent(dbId)}/documents/coursePricing/${encodeURIComponent(
        courseId
      )}`;

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 4000);
      try {
        const resp = await fetch(url, { signal: controller.signal });
        if (!resp.ok) return;
        const docItem = (await resp.json().catch(() => null)) as FirestoreDocumentJson | null;
        const fields = docItem?.fields;
        if (!fields) return;
        const valid = getCoursePricing(courseId);
        if (!valid) return;

        const rawTuition =
          fields.fullTuitionNaira?.integerValue !== undefined
            ? Number(fields.fullTuitionNaira.integerValue)
            : fields.fullTuitionNaira?.doubleValue !== undefined
            ? Number(fields.fullTuitionNaira.doubleValue)
            : valid.fullTuitionNaira;

        result[valid.courseId] = {
          isFree: Boolean(fields.isFree?.booleanValue),
          fullTuitionNaira:
            Number.isFinite(rawTuition) && rawTuition >= 100 && rawTuition <= 10000000
              ? Math.round(rawTuition)
              : valid.fullTuitionNaira,
          updatedAt: new Date().toISOString(),
          updatedBy: fields.updatedBy?.stringValue || ADMIN_EMAIL,
        };
      } catch {
        // Ignore individual course fetch failure and fall back to default/local cache
      } finally {
        clearTimeout(timeoutId);
      }
    })
  );
  return result;
}

async function persistCoursePricingToFirestoreRest(
  courseId: CourseId,
  isFree: boolean,
  fullTuitionNaira: number,
  updatedBy: string,
  bearerIdToken: string
): Promise<boolean> {
  const projectId = firebaseConfig.projectId;
  const dbId = firebaseConfig.firestoreDatabaseId || '(default)';
  const docName = `projects/${projectId}/databases/${dbId}/documents/coursePricing/${courseId}`;
  const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(
    projectId
  )}/databases/${encodeURIComponent(dbId)}/documents:commit`;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 5000);
  try {
    const resp = await fetch(url, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${bearerIdToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        writes: [
          {
            update: {
              name: docName,
              fields: {
                courseId: { stringValue: courseId },
                isFree: { booleanValue: isFree },
                fullTuitionNaira: { integerValue: String(Math.round(fullTuitionNaira)) },
                updatedBy: { stringValue: updatedBy.slice(0, 160) },
              },
            },
            updateTransforms: [
              {
                fieldPath: 'updatedAt',
                setToServerValue: 'REQUEST_TIME',
              },
            ],
          },
        ],
      }),
      signal: controller.signal,
    });
    return resp.ok;
  } catch {
    return false;
  } finally {
    clearTimeout(timeoutId);
  }
}

function mergePricingMap(
  localOverrides: Partial<Record<CourseId, CoursePricingOverrideRecord>>,
  cloudOverrides: Partial<Record<CourseId, CoursePricingOverrideRecord>>
): Record<CourseId, CoursePricingRuntimeItem> {
  const baseMap = buildDefaultCoursePricingMap();
  for (const key of Object.keys(baseMap) as CourseId[]) {
    const ov = cloudOverrides[key] ?? localOverrides[key];
    if (!ov) continue;
    const baseTuition = baseMap[key].defaultTuitionNaira;
    const customTuition =
      typeof ov.fullTuitionNaira === 'number' &&
      Number.isFinite(ov.fullTuitionNaira) &&
      ov.fullTuitionNaira >= 100 &&
      ov.fullTuitionNaira <= 10000000
        ? Math.round(ov.fullTuitionNaira)
        : baseTuition;
    baseMap[key] = {
      ...baseMap[key],
      fullTuitionNaira: customTuition,
      isFree: Boolean(ov.isFree),
    };
  }
  return baseMap;
}

async function getEffectivePricingMapAsync(): Promise<Record<CourseId, CoursePricingRuntimeItem>> {
  const localOverrides = readPricingOverrides();
  const cloudOverrides = await fetchFirestoreCoursePricingOverrides();
  return mergePricingMap(localOverrides, cloudOverrides);
}

async function getEffectiveCoursePricingAsync(
  courseId: string
): Promise<CoursePricingRuntimeItem | null> {
  const base = getCoursePricing(courseId);
  if (!base) return null;
  const map = await getEffectivePricingMapAsync();
  return map[base.courseId];
}

function getGuestSigningSecret(): string {
  return (
    cleanEnvValue(process.env.PAYSTACK_SECRET_KEY) ||
    cleanEnvValue(process.env.PAYSTACK_WEBHOOK_SECRET) ||
    EPHEMERAL_GUEST_SIGNING_SECRET
  );
}

function createGuestVerifyToken(reference: string, email: string): string {
  return crypto
    .createHmac('sha256', getGuestSigningSecret())
    .update(`${reference.trim()}|${email.trim().toLowerCase()}`)
    .digest('hex');
}

function verifyGuestToken(reference: string, email: string, token: string): boolean {
  if (!reference || !email || !token || typeof token !== 'string') return false;
  const expected = createGuestVerifyToken(reference, email);
  const actualBuf = Buffer.from(token.trim(), 'utf8');
  const expectedBuf = Buffer.from(expected, 'utf8');
  if (actualBuf.length !== expectedBuf.length) return false;
  return crypto.timingSafeEqual(actualBuf, expectedBuf);
}

function getPaystackSecretKey(): string {
  return cleanEnvValue(process.env.PAYSTACK_SECRET_KEY);
}

function getPaystackWebhookSecret(): string {
  return (
    cleanEnvValue(process.env.PAYSTACK_WEBHOOK_SECRET) ||
    cleanEnvValue(process.env.PAYSTACK_SECRET_KEY)
  );
}

function getPaystackPublicKey(): string {
  const raw = cleanEnvValue(
    process.env.PAYSTACK_PUBLIC_KEY || process.env.VITE_PAYSTACK_PUBLIC_KEY
  );
  // Never expose a secret key even if accidentally placed in a public var
  if (raw.startsWith('pk_test_') || raw.startsWith('pk_live_')) {
    return raw;
  }
  return '';
}

function getPaystackMode(): PaystackMode {
  const sk = getPaystackSecretKey();
  if (!sk) return 'unconfigured';
  if (sk.startsWith('sk_test_')) return 'test';
  if (sk.startsWith('sk_live_')) return 'live';
  return 'unconfigured';
}

function isAdminToken(decoded: DecodedIdToken | null): boolean {
  return Boolean(
    decoded &&
      decoded.email_verified === true &&
      typeof decoded.email === 'string' &&
      decoded.email.toLowerCase() === ADMIN_EMAIL.toLowerCase()
  );
}

async function verifyFirebaseBearerToken(req: Request): Promise<DecodedIdToken | null> {
  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) return null;
  const idToken = authHeader.slice(7).trim();
  if (!idToken) return null;
  try {
    const [{ getApps, initializeApp }, { getAuth }] = await Promise.all([
      import('firebase-admin/app'),
      import('firebase-admin/auth'),
    ]);
    if (getApps().length === 0) {
      initializeApp({ projectId: firebaseConfig.projectId });
    }
    return await getAuth().verifyIdToken(idToken);
  } catch {
    return null;
  }
}

function resolveSafeCallbackUrl(req: Request): string {
  const envUrl = cleanEnvValue(process.env.APP_URL);
  if (envUrl && envUrl !== 'MY_APP_URL') {
    try {
      const parsed = new URL(envUrl);
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
        return `${parsed.origin}/portal`;
      }
    } catch {
      // Fallback to request origin
    }
  }
  const protoHeader = String(req.headers['x-forwarded-proto'] || req.protocol || 'https')
    .split(',')[0]
    .trim();
  const hostHeader = String(req.headers['x-forwarded-host'] || req.headers.host || 'localhost:3000')
    .split(',')[0]
    .trim();
  const safeProto = protoHeader === 'http' ? 'http' : 'https';
  return `${safeProto}://${hostHeader}/portal`;
}

function sanitizePaymentPlan(raw: unknown): PaymentPlan {
  return raw === 'deposit50' ? 'deposit50' : 'full';
}

function sanitizeStudyMode(raw: unknown): StudyMode {
  if (raw === 'jos' || raw === 'lagos') return raw;
  return 'online';
}

function buildReceiptNumber(courseId: string, uid: string): string {
  const year = new Date().getFullYear();
  const courseNum = courseId.replace(/[^0-9]/g, '').padStart(2, '0');
  const uidPart = (uid.replace(/[^a-zA-Z0-9]/g, '').toUpperCase().slice(0, 4) || 'ACAD');
  const suffix = String(Date.now()).slice(-4);
  return `IDA-${year}-C${courseNum}-${uidPart}-${suffix}`;
}

interface PaystackRawTransaction {
  reference?: string;
  amount?: number;
  currency?: string;
  status?: string;
  channel?: string;
  paid_at?: string;
  created_at?: string;
  gateway_response?: string;
  customer?: {
    email?: string;
  };
  metadata?: Record<string, unknown>;
}

function normalizePaystackTransaction(
  tx: PaystackRawTransaction,
  pricingMap?: Record<CourseId, CoursePricingRuntimeItem>
): PaystackPaymentRecord | null {
  const reference = typeof tx.reference === 'string' ? tx.reference.trim() : '';
  if (!reference) return null;

  const meta = (tx.metadata && typeof tx.metadata === 'object' ? tx.metadata : {}) as Record<
    string,
    unknown
  >;
  if (meta.site !== 'intech-academy') return null;

  const rawCourseId = typeof meta.courseId === 'string' ? meta.courseId : '';
  const pricing = getCoursePricing(rawCourseId);
  if (!pricing) return null;
  const effectivePricing = pricingMap?.[pricing.courseId] ?? pricing;

  const paymentPlan = sanitizePaymentPlan(meta.paymentPlan);
  const studyMode = sanitizeStudyMode(meta.studyMode);
  const expectedFromCurrent = computeCheckoutAmountNaira(pricing.courseId, paymentPlan, effectivePricing);
  const expectedFromDefault = computeCheckoutAmountNaira(pricing.courseId, paymentPlan, pricing);
  const minAcceptedNaira =
    expectedFromCurrent > 0
      ? Math.min(expectedFromCurrent, expectedFromDefault)
      : expectedFromDefault;
  const amountNaira = typeof tx.amount === 'number' ? Math.round(tx.amount / 100) : 0;

  // Enforce server-authoritative amount & currency match for successful records
  const rawStatus = tx.status === 'success' ? 'success' : tx.status === 'failed' ? 'failed' : 'pending';
  if (rawStatus === 'success' && (tx.currency !== 'NGN' || amountNaira <= 0 || amountNaira < minAcceptedNaira)) {
    return null;
  }

  const uid = typeof meta.uid === 'string' ? meta.uid.slice(0, 128) : '';
  const studentName =
    typeof meta.studentName === 'string' && meta.studentName.trim()
      ? meta.studentName.trim().slice(0, 80)
      : 'Academy Student';
  const studentEmail =
    (typeof meta.studentEmail === 'string' && meta.studentEmail.trim()) ||
    (typeof tx.customer?.email === 'string' ? tx.customer.email.trim() : '');
  const phone = typeof meta.phone === 'string' ? meta.phone.trim().slice(0, 30) : '';
  const receiptNumber =
    typeof meta.receiptNumber === 'string' && meta.receiptNumber.trim()
      ? meta.receiptNumber.trim().slice(0, 60)
      : buildReceiptNumber(pricing.courseId, uid || 'PAY');

  const mode = getPaystackMode() === 'live' ? 'live' : 'test';

  return {
    reference,
    uid,
    studentName,
    studentEmail: studentEmail.slice(0, 160),
    phone,
    courseId: pricing.courseId,
    courseCode: pricing.code,
    courseTitle: pricing.shortTitle,
    paymentPlan,
    studyMode,
    amountNaira,
    fullTuitionNaira: effectivePricing.fullTuitionNaira,
    currency: 'NGN',
    status: rawStatus,
    channel: typeof tx.channel === 'string' && tx.channel ? tx.channel : 'paystack',
    receiptNumber,
    paidAt:
      (typeof tx.paid_at === 'string' && tx.paid_at) ||
      (typeof tx.created_at === 'string' && tx.created_at) ||
      new Date().toISOString(),
    mode,
    gatewayResponse:
      typeof tx.gateway_response === 'string' ? tx.gateway_response.slice(0, 120) : 'Approved',
  };
}

async function callPaystackApi<T>(
  endpointPath: string,
  options: { method?: 'GET' | 'POST'; body?: Record<string, unknown> } = {}
): Promise<{ ok: boolean; status: number; data?: T; message?: string }> {
  const secretKey = getPaystackSecretKey();
  if (!secretKey) {
    return {
      ok: false,
      status: 503,
      message:
        'Paystack is not configured on the server yet. Add PAYSTACK_SECRET_KEY (sk_test_...) in AI Studio Secrets or Vercel Environment Variables and redeploy/restart.',
    };
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 15000);
  try {
    const resp = await fetch(`${PAYSTACK_API_BASE}${endpointPath}`, {
      method: options.method ?? 'GET',
      headers: {
        Authorization: `Bearer ${secretKey}`,
        'Content-Type': 'application/json',
      },
      body: options.body ? JSON.stringify(options.body) : undefined,
      signal: controller.signal,
    });

    const json = (await resp.json().catch(() => ({}))) as {
      status?: boolean;
      message?: string;
      data?: T;
    };

    if (!resp.ok || json.status === false) {
      return {
        ok: false,
        status: resp.status || 502,
        message: json.message || 'Paystack API request failed.',
      };
    }

    return {
      ok: true,
      status: resp.status,
      data: json.data,
      message: json.message,
    };
  } catch (err) {
    return {
      ok: false,
      status: 502,
      message: err instanceof Error ? err.message : 'Network error reaching Paystack API.',
    };
  } finally {
    clearTimeout(timeoutId);
  }
}

async function getAiClient() {
  const apiKey = cleanEnvValue(process.env.GEMINI_API_KEY);
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured on the server.');
  }
  const { GoogleGenAI } = await import('@google/genai');
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

export function createApiApp() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(
    express.json({
      limit: '1mb',
      verify: (req, _res, buf) => {
        (req as RawBodyRequest).rawBody = buf;
      },
    })
  );

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({
      ok: true,
      service: 'intech-digital-academy',
      runtime: process.env.VERCEL ? 'vercel' : 'express',
      paystackMode: getPaystackMode(),
      timestamp: new Date().toISOString(),
    });
  });

  // Public: live academy course pricing (Firestore + local overrides)
  app.get('/api/courses/pricing', async (_req: Request, res: Response) => {
    const pricing = await getEffectivePricingMapAsync();
    res.json({ pricing });
  });

  // Admin-only: toggle a course Free/Paid or update custom Naira tuition
  app.put('/api/admin/courses/:courseId/pricing', async (req: Request, res: Response) => {
    const decoded = await verifyFirebaseBearerToken(req);
    if (!isAdminToken(decoded)) {
      res.status(403).json({ error: 'Verified Academy Admin access required.' });
      return;
    }

    const courseId = String(req.params.courseId || '').trim();
    const base = getCoursePricing(courseId);
    if (!base) {
      res.status(400).json({ error: 'Unknown courseId.' });
      return;
    }

    const body = (req.body ?? {}) as {
      isFree?: unknown;
      fullTuitionNaira?: unknown;
    };

    if (typeof body.isFree !== 'boolean') {
      res.status(400).json({ error: 'isFree boolean field is required.' });
      return;
    }

    const currentMap = await getEffectivePricingMapAsync();
    const prevEffective = currentMap[base.courseId];

    let nextTuition = prevEffective?.fullTuitionNaira ?? base.fullTuitionNaira;
    if (body.fullTuitionNaira !== undefined && body.fullTuitionNaira !== null) {
      const parsed = Number(body.fullTuitionNaira);
      if (!Number.isFinite(parsed) || parsed < 100 || parsed > 10000000) {
        res.status(400).json({ error: 'Tuition must be between ₦100 and ₦10,000,000.' });
        return;
      }
      nextTuition = Math.round(parsed);
    }

    const updatedBy = decoded?.email || ADMIN_EMAIL;
    const overrides = readPricingOverrides();
    overrides[base.courseId] = {
      isFree: body.isFree,
      fullTuitionNaira: nextTuition,
      updatedAt: new Date().toISOString(),
      updatedBy,
    };
    writePricingOverrides(overrides);

    // Also persist to Firestore via caller's verified Admin Bearer token so Vercel persists permanently
    const rawBearer = (req.headers.authorization || '').slice(7).trim();
    if (rawBearer) {
      await persistCoursePricingToFirestoreRest(
        base.courseId,
        body.isFree,
        nextTuition,
        updatedBy,
        rawBearer
      );
    }

    const pricing = await getEffectivePricingMapAsync();
    res.json({
      course: pricing[base.courseId],
      pricing,
    });
  });

  // Paystack Public Configuration Status (never exposes secret keys)
  app.get('/api/paystack/config', (_req: Request, res: Response) => {
    const mode = getPaystackMode();
    res.json({
      configured: mode !== 'unconfigured',
      mode,
      publicKey: getPaystackPublicKey(),
      currency: 'NGN',
    });
  });

  // Initialize Paystack Transaction (supports both signed-in students AND guest checkout without signing up first)
  app.post('/api/paystack/initialize', async (req: Request, res: Response) => {
    const decoded = await verifyFirebaseBearerToken(req);

    const body = (req.body ?? {}) as {
      courseId?: unknown;
      paymentPlan?: unknown;
      studyMode?: unknown;
      phone?: unknown;
      studentName?: unknown;
      guestEmail?: unknown;
      guestName?: unknown;
    };

    const rawGuestEmail = typeof body.guestEmail === 'string' ? body.guestEmail.trim().slice(0, 160) : '';
    const rawGuestName = typeof body.guestName === 'string' ? body.guestName.trim().slice(0, 80) : '';

    const email =
      decoded && typeof decoded.email === 'string' && decoded.email.trim()
        ? decoded.email.trim()
        : rawGuestEmail;

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      res.status(400).json({
        error: 'Please enter a valid email address so Paystack can send your receipt and link your account.',
      });
      return;
    }

    const courseId = typeof body.courseId === 'string' ? body.courseId.trim() : '';
    const pricing = await getEffectiveCoursePricingAsync(courseId);
    if (!pricing) {
      res.status(400).json({ error: 'Invalid course selected for checkout.' });
      return;
    }

    if (pricing.isFree) {
      res.status(400).json({
        error: `${pricing.code} is currently FREE! Open the course directly to start learning without paying.`,
      });
      return;
    }

    const paymentPlan = sanitizePaymentPlan(body.paymentPlan);
    const studyMode = sanitizeStudyMode(body.studyMode);
    const phone = typeof body.phone === 'string' ? body.phone.trim().slice(0, 30) : '';
    const studentName =
      (typeof body.studentName === 'string' && body.studentName.trim().slice(0, 80)) ||
      rawGuestName ||
      (decoded && typeof decoded.name === 'string' && decoded.name.trim().slice(0, 80)) ||
      email.split('@')[0] ||
      'Academy Student';

    const uid = decoded?.uid || '';
    const isGuestCheckout = !uid;
    const amountNaira = computeCheckoutAmountNaira(pricing.courseId, paymentPlan, pricing);
    const amountKobo = amountNaira * 100;
    const reference = `IDA-${pricing.courseId.toUpperCase()}-${Date.now()}-${crypto
      .randomBytes(3)
      .toString('hex')}`;
    const receiptNumber = buildReceiptNumber(pricing.courseId, uid || email);
    const callbackUrl = resolveSafeCallbackUrl(req);

    const initResp = await callPaystackApi<{
      authorization_url: string;
      access_code: string;
      reference: string;
    }>('/transaction/initialize', {
      method: 'POST',
      body: {
        email,
        amount: amountKobo,
        currency: 'NGN',
        reference,
        callback_url: callbackUrl,
        metadata: {
          site: 'intech-academy',
          uid,
          isGuest: isGuestCheckout,
          studentName,
          studentEmail: email,
          phone,
          courseId: pricing.courseId,
          courseCode: pricing.code,
          courseTitle: pricing.shortTitle,
          paymentPlan,
          studyMode,
          expectedNaira: amountNaira,
          fullTuitionNaira: pricing.fullTuitionNaira,
          receiptNumber,
          custom_fields: [
            {
              display_name: 'Course',
              variable_name: 'course_title',
              value: `${pricing.code}: ${pricing.shortTitle}`,
            },
            {
              display_name: 'Student Name',
              variable_name: 'student_name',
              value: studentName,
            },
            {
              display_name: 'Payment Plan',
              variable_name: 'payment_plan',
              value:
                paymentPlan === 'deposit50'
                  ? '50% First Installment Deposit'
                  : 'Full Course Tuition (100%)',
            },
            {
              display_name: 'Study Location',
              variable_name: 'study_mode',
              value: formatStudyModeLabel(studyMode),
            },
          ],
        },
      },
    });

    if (!initResp.ok || !initResp.data) {
      res.status(initResp.status).json({
        error: initResp.message || 'Could not initialize Paystack checkout.',
      });
      return;
    }

    const finalRef = initResp.data.reference || reference;
    const guestVerifyToken = isGuestCheckout ? createGuestVerifyToken(finalRef, email) : '';

    res.json({
      reference: finalRef,
      accessCode: initResp.data.access_code,
      authorizationUrl: initResp.data.authorization_url,
      amountNaira,
      fullTuitionNaira: pricing.fullTuitionNaira,
      paymentPlan,
      studyMode,
      courseId: pricing.courseId,
      courseCode: pricing.code,
      courseTitle: pricing.shortTitle,
      receiptNumber,
      mode: getPaystackMode(),
      isGuest: isGuestCheckout,
      guestVerifyToken,
    });
  });

  // Guest verification: confirms a Paystack checkout started without signing up using its session-bound HMAC token
  app.post('/api/paystack/verify-guest', async (req: Request, res: Response) => {
    const body = (req.body ?? {}) as {
      reference?: unknown;
      email?: unknown;
      guestVerifyToken?: unknown;
    };
    const reference = typeof body.reference === 'string' ? body.reference.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    const guestVerifyToken =
      typeof body.guestVerifyToken === 'string' ? body.guestVerifyToken.trim() : '';

    if (!/^[A-Za-z0-9._-]{6,100}$/.test(reference) || !email || !guestVerifyToken) {
      res.status(400).json({ error: 'Invalid Paystack guest verification parameters.' });
      return;
    }

    if (!verifyGuestToken(reference, email, guestVerifyToken)) {
      res.status(403).json({ error: 'Invalid verification token for this checkout session.' });
      return;
    }

    const verifyResp = await callPaystackApi<PaystackRawTransaction>(
      `/transaction/verify/${encodeURIComponent(reference)}`
    );
    if (!verifyResp.ok || !verifyResp.data) {
      res.status(verifyResp.status).json({
        error: verifyResp.message || 'Could not verify transaction with Paystack.',
      });
      return;
    }

    const tx = verifyResp.data;
    if (tx.status !== 'success') {
      res.status(402).json({
        error: `Payment status is "${tx.status || 'incomplete'}" (${tx.gateway_response || 'Not completed'}).`,
        status: tx.status,
      });
      return;
    }

    const pricingMap = await getEffectivePricingMapAsync();
    const normalized = normalizePaystackTransaction(tx, pricingMap);
    if (!normalized || normalized.studentEmail.toLowerCase() !== email) {
      res.status(422).json({
        error: 'Transaction does not match this guest checkout email and Intech Academy course.',
      });
      return;
    }

    upsertStoredPayment(normalized);
    res.json({ payment: normalized });
  });

  // Claim a guest payment after creating/signing into a Firebase student account with matching email
  app.post('/api/paystack/claim-guest', async (req: Request, res: Response) => {
    const decoded = await verifyFirebaseBearerToken(req);
    if (!decoded) {
      res.status(401).json({ error: 'Sign in to link your Paystack receipt.' });
      return;
    }

    const body = (req.body ?? {}) as {
      reference?: unknown;
      guestVerifyToken?: unknown;
    };
    const reference = typeof body.reference === 'string' ? body.reference.trim() : '';
    const guestVerifyToken =
      typeof body.guestVerifyToken === 'string' ? body.guestVerifyToken.trim() : '';

    if (!/^[A-Za-z0-9._-]{6,100}$/.test(reference) || !guestVerifyToken) {
      res.status(400).json({ error: 'Missing Paystack reference or verification token.' });
      return;
    }

    const stored = readJsonStore<PaystackPaymentRecord>(PAYMENTS_STORE_FILE);
    let target = stored.find((p) => p.reference === reference);

    if (!target) {
      const verifyResp = await callPaystackApi<PaystackRawTransaction>(
        `/transaction/verify/${encodeURIComponent(reference)}`
      );
      if (verifyResp.ok && verifyResp.data && verifyResp.data.status === 'success') {
        const pricingMap = await getEffectivePricingMapAsync();
        const normalized = normalizePaystackTransaction(verifyResp.data, pricingMap);
        if (normalized) target = normalized;
      }
    }

    if (!target) {
      res.status(404).json({ error: 'Paystack payment record not found.' });
      return;
    }

    if (!verifyGuestToken(reference, target.studentEmail, guestVerifyToken)) {
      res.status(403).json({ error: 'Guest verification token mismatch.' });
      return;
    }

    if (
      !decoded.email ||
      decoded.email.toLowerCase() !== target.studentEmail.toLowerCase()
    ) {
      res.status(403).json({
        error: `Please sign up or sign in using ${target.studentEmail} to claim this paid course.`,
      });
      return;
    }

    const claimed: PaystackPaymentRecord = {
      ...target,
      uid: decoded.uid,
    };
    upsertStoredPayment(claimed);
    res.json({ payment: claimed });
  });

  // Verify a Paystack transaction reference against Paystack REST API (authenticated student/admin)
  app.get('/api/paystack/verify/:reference', async (req: Request, res: Response) => {
    const decoded = await verifyFirebaseBearerToken(req);
    if (!decoded) {
      res.status(401).json({ error: 'Authentication required to verify payment.' });
      return;
    }

    const reference = String(req.params.reference || '').trim();
    if (!/^[A-Za-z0-9._-]{6,100}$/.test(reference)) {
      res.status(400).json({ error: 'Invalid Paystack transaction reference format.' });
      return;
    }

    const verifyResp = await callPaystackApi<PaystackRawTransaction>(
      `/transaction/verify/${encodeURIComponent(reference)}`
    );

    if (!verifyResp.ok || !verifyResp.data) {
      res.status(verifyResp.status).json({
        error: verifyResp.message || 'Could not verify transaction with Paystack.',
      });
      return;
    }

    const tx = verifyResp.data;
    if (tx.status !== 'success') {
      res.status(402).json({
        error: `Payment status is "${tx.status || 'incomplete'}" (${tx.gateway_response || 'Not completed'}).`,
        status: tx.status,
      });
      return;
    }

    const pricingMap = await getEffectivePricingMapAsync();
    const normalized = normalizePaystackTransaction(tx, pricingMap);
    if (!normalized) {
      res.status(422).json({
        error:
          'Transaction does not match an Intech Digital Academy course tuition amount or NGN currency.',
      });
      return;
    }

    const adminCaller = isAdminToken(decoded);
    const ownsByUid = Boolean(normalized.uid && normalized.uid === decoded.uid);
    const ownsByVerifiedEmail = Boolean(
      decoded.email_verified &&
        decoded.email &&
        normalized.studentEmail &&
        normalized.studentEmail.toLowerCase() === decoded.email.toLowerCase()
    );

    if (!adminCaller && !ownsByUid && !ownsByVerifiedEmail) {
      res.status(403).json({ error: 'You are not authorized to access this payment receipt.' });
      return;
    }

    const recordToStore: PaystackPaymentRecord =
      !normalized.uid && ownsByVerifiedEmail ? { ...normalized, uid: decoded.uid } : normalized;
    upsertStoredPayment(recordToStore);
    res.json({ payment: recordToStore });
  });

  // List verified Intech Academy Paystack payments for the signed-in student
  app.get('/api/paystack/my-payments', async (req: Request, res: Response) => {
    const decoded = await verifyFirebaseBearerToken(req);
    if (!decoded) {
      res.status(401).json({ error: 'Authentication required.' });
      return;
    }

    const localRecords = readJsonStore<PaystackPaymentRecord>(PAYMENTS_STORE_FILE);
    const mergedMap = new Map<string, PaystackPaymentRecord>();

    const matchesStudent = (p: PaystackPaymentRecord): boolean => {
      if (p.uid && p.uid === decoded.uid) return true;
      if (
        decoded.email_verified &&
        decoded.email &&
        p.studentEmail &&
        p.studentEmail.toLowerCase() === decoded.email.toLowerCase()
      ) {
        return true;
      }
      return false;
    };

    for (const item of localRecords) {
      if (item.status === 'success' && matchesStudent(item)) {
        mergedMap.set(item.reference, item);
      }
    }

    // Also fetch live transactions from Paystack API if configured so payments persist across restarts & Vercel cold starts
    if (getPaystackMode() !== 'unconfigured') {
      const pricingMap = await getEffectivePricingMapAsync();
      const listResp = await callPaystackApi<PaystackRawTransaction[]>(
        '/transaction?perPage=100&status=success'
      );
      if (listResp.ok && Array.isArray(listResp.data)) {
        for (const rawTx of listResp.data) {
          const normalized = normalizePaystackTransaction(rawTx, pricingMap);
          if (normalized && normalized.status === 'success' && matchesStudent(normalized)) {
            mergedMap.set(normalized.reference, normalized);
            upsertStoredPayment(normalized);
          }
        }
      }
    }

    const payments = Array.from(mergedMap.values()).sort(
      (a, b) => Date.parse(b.paidAt) - Date.parse(a.paidAt)
    );

    res.json({
      mode: getPaystackMode(),
      payments,
      paidCourseIds: Array.from(new Set(payments.map((p) => p.courseId))),
    });
  });

  // Admin-only: view all Intech Academy Paystack transactions + revenue summary
  app.get('/api/paystack/admin/transactions', async (req: Request, res: Response) => {
    const decoded = await verifyFirebaseBearerToken(req);
    if (!isAdminToken(decoded)) {
      res.status(403).json({ error: 'Verified Academy Admin access required.' });
      return;
    }

    const mode = getPaystackMode();
    const localRecords = readJsonStore<PaystackPaymentRecord>(PAYMENTS_STORE_FILE);
    const mergedMap = new Map<string, PaystackPaymentRecord>();

    for (const item of localRecords) {
      mergedMap.set(item.reference, item);
    }

    let paystackError = '';
    if (mode !== 'unconfigured') {
      const pricingMap = await getEffectivePricingMapAsync();
      const listResp = await callPaystackApi<PaystackRawTransaction[]>('/transaction?perPage=100');
      if (listResp.ok && Array.isArray(listResp.data)) {
        for (const rawTx of listResp.data) {
          const normalized = normalizePaystackTransaction(rawTx, pricingMap);
          if (normalized) {
            mergedMap.set(normalized.reference, normalized);
            if (normalized.status === 'success') {
              upsertStoredPayment(normalized);
            }
          }
        }
      } else if (listResp.message) {
        paystackError = listResp.message;
      }
    }

    const transactions = Array.from(mergedMap.values()).sort(
      (a, b) => Date.parse(b.paidAt) - Date.parse(a.paidAt)
    );
    const successfulTransactions = transactions.filter((t) => t.status === 'success');
    const totalRevenueNaira = successfulTransactions.reduce((sum, t) => sum + t.amountNaira, 0);

    res.json({
      configured: mode !== 'unconfigured',
      mode,
      paystackError,
      totalRevenueNaira,
      successfulCount: successfulTransactions.length,
      transactions,
    });
  });

  // Paystack Webhook endpoint (verifies HMAC-SHA512 x-paystack-signature over raw request body)
  app.post('/api/paystack/webhook', async (req: Request, res: Response) => {
    const webhookSecret = getPaystackWebhookSecret();
    if (!webhookSecret) {
      res.status(503).json({ error: 'Paystack webhook secret is not configured.' });
      return;
    }

    const signature = String(req.headers['x-paystack-signature'] || '').trim();
    const rawBody = (req as RawBodyRequest).rawBody;
    if (!signature || !rawBody) {
      res.status(401).json({ error: 'Missing Paystack webhook signature or body.' });
      return;
    }

    const computedHash = crypto
      .createHmac('sha512', webhookSecret)
      .update(rawBody)
      .digest('hex');

    const sigBuf = Buffer.from(signature, 'utf8');
    const expectedBuf = Buffer.from(computedHash, 'utf8');
    if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
      res.status(401).json({ error: 'Invalid Paystack webhook signature.' });
      return;
    }

    const payload = (req.body ?? {}) as {
      event?: string;
      data?: PaystackRawTransaction;
    };

    if (payload.event === 'charge.success' && payload.data) {
      const pricingMap = await getEffectivePricingMapAsync();
      const normalized = normalizePaystackTransaction(payload.data, pricingMap);
      if (normalized && normalized.status === 'success') {
        upsertStoredPayment(normalized);
      }
    }

    res.status(200).json({ received: true });
  });

  // Admission & Contact Inquiries API
  app.post('/api/inquiries', (req: Request, res: Response) => {
    const body = (req.body ?? {}) as {
      type?: unknown;
      fullName?: unknown;
      email?: unknown;
      phone?: unknown;
      campus?: unknown;
      course?: unknown;
      schedule?: unknown;
      message?: unknown;
    };

    const fullName = typeof body.fullName === 'string' ? body.fullName.trim().slice(0, 100) : '';
    const email = typeof body.email === 'string' ? body.email.trim().slice(0, 160) : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim().slice(0, 40) : '';

    if (!fullName || !email || !email.includes('@')) {
      res.status(400).json({ error: 'Valid full name and email address are required.' });
      return;
    }

    const type = body.type === 'admission' ? 'admission' : 'contact';
    const referenceId = `${type === 'admission' ? 'ADM' : 'MSG'}-${Date.now().toString().slice(-6)}`;
    const record: InquiryRecord = {
      id: `inq_${Date.now()}_${crypto.randomBytes(3).toString('hex')}`,
      referenceId,
      type,
      fullName,
      email,
      phone,
      campus: typeof body.campus === 'string' ? body.campus.trim().slice(0, 80) : 'Online',
      course: typeof body.course === 'string' ? body.course.trim().slice(0, 140) : '',
      schedule: typeof body.schedule === 'string' ? body.schedule.trim().slice(0, 80) : '',
      message: typeof body.message === 'string' ? body.message.trim().slice(0, 1500) : '',
      createdAt: new Date().toISOString(),
    };

    const existing = readJsonStore<InquiryRecord>(INQUIRIES_STORE_FILE);
    existing.unshift(record);
    writeJsonStore(INQUIRIES_STORE_FILE, existing.slice(0, 500));

    res.status(201).json({ referenceId, inquiry: record });
  });

  app.get('/api/inquiries', async (req: Request, res: Response) => {
    const decoded = await verifyFirebaseBearerToken(req);
    if (!isAdminToken(decoded)) {
      res.status(403).json({ error: 'Verified Academy Admin access required.' });
      return;
    }
    const inquiries = readJsonStore<InquiryRecord>(INQUIRIES_STORE_FILE);
    res.json({ inquiries });
  });

  app.post('/api/sparks/generate', async (req: Request, res: Response) => {
    try {
      const body = req.body as {
        topic?: unknown;
        excludeSnippets?: unknown;
        count?: unknown;
      };

      const topic =
        typeof body?.topic === 'string' && body.topic.trim() && body.topic !== 'All'
          ? body.topic.trim().slice(0, 40)
          : 'Mixed Career Tech Skills (Computer Basics, Windows OS, MS Word, MS Excel, PowerPoint, HTML & CSS, JavaScript & React, AI & Video, Digital Career)';

      const count =
        typeof body?.count === 'number' && Number.isFinite(body.count)
          ? Math.min(Math.max(Math.round(body.count), 1), 6)
          : 3;

      const excludeList = Array.isArray(body?.excludeSnippets)
        ? body.excludeSnippets
            .filter((item): item is string => typeof item === 'string')
            .slice(0, 30)
        : [];

      const { Type } = await import('@google/genai');
      const ai = await getAiClient();
      const exclusionText =
        excludeList.length > 0
          ? `Do NOT repeat or closely paraphrase any of these existing tips:\n- ${excludeList.join('\n- ')}`
          : '';

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `Generate ${count} crisp, actionable micro-learning sparks for Intech Digital Academy learners focused on: ${topic}.
Each spark must help ambitious job seekers, students, aspiring web developers, or freelancers level up practical skills across Computer Basics, Windows OS, MS-Office, HTML & CSS, JavaScript & React, Google AI Studio, AI Website Building, or AI Video Creation.
Allowed topics: Computer Basics, Windows OS, MS Word, MS Excel, PowerPoint, HTML & CSS, JavaScript & React, AI & Video, Digital Career.
${exclusionText}`,
        config: {
          systemInstruction:
            'You are a practical tech, web development, and AI instructor at Intech Digital Academy. Write sharp, zero-fluff career tips focused on getting hired, shipping websites, using Google AI Studio cleanly, and producing crisp video content.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: {
                  type: Type.STRING,
                  description: 'URL-safe slug id using lowercase letters, numbers, and hyphens',
                },
                topic: {
                  type: Type.STRING,
                  description:
                    'One of: Computer Basics, Windows OS, MS Word, MS Excel, PowerPoint, HTML & CSS, JavaScript & React, AI & Video, Digital Career',
                },
                tipText: {
                  type: Type.STRING,
                  description: 'Sharp 1-2 sentence core tip, AI Studio tip, or keyboard shortcut',
                },
                reference: {
                  type: Type.STRING,
                  description: 'Course module or workplace skill reference',
                },
                commentary: {
                  type: Type.STRING,
                  description: '2-3 sentence practical explanation showing why it helps in real jobs or client projects',
                },
                codeSnippet: {
                  type: Type.STRING,
                  description: 'Optional short shortcut cheat sheet, HTML/CSS/JS snippet, AI prompt pattern, or Excel formula',
                },
              },
              required: ['id', 'topic', 'tipText', 'reference', 'commentary'],
            },
          },
        },
      });

      const rawText = (response.text ?? '[]').trim();
      const parsed = JSON.parse(rawText) as Array<{
        id?: string;
        topic?: string;
        tipText?: string;
        reference?: string;
        commentary?: string;
        codeSnippet?: string;
      }>;

      const validTopics = [
        'Computer Basics',
        'Windows OS',
        'MS Word',
        'MS Excel',
        'PowerPoint',
        'HTML & CSS',
        'JavaScript & React',
        'AI & Video',
        'Digital Career',
      ];
      const sparks = (Array.isArray(parsed) ? parsed : [])
        .filter((item) => item && typeof item.tipText === 'string' && typeof item.commentary === 'string')
        .map((item, idx) => ({
          id:
            (item.id ?? `spark-ai-${Date.now()}-${idx}`)
              .toLowerCase()
              .replace(/[^a-z0-9-]+/g, '-')
              .slice(0, 64) + `-${Math.floor(Math.random() * 900 + 100)}`,
          topic: validTopics.includes(item.topic ?? '') ? item.topic! : 'Computer Basics',
          tipText: item.tipText!.slice(0, 900),
          reference: (item.reference ?? 'Intech Academy Practical Guide').slice(0, 180),
          commentary: item.commentary!.slice(0, 1100),
          codeSnippet: typeof item.codeSnippet === 'string' ? item.codeSnippet.slice(0, 600) : '',
          isAiGenerated: true,
        }));

      res.json({ sparks });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to generate sparks.';
      res.status(502).json({ error: message });
    }
  });

  // Ensure unknown /api/* requests and server exceptions always return clean JSON (never HTML)
  app.use('/api', (_req: Request, res: Response) => {
    res.status(404).json({ error: 'API endpoint not found.' });
  });

  app.use((err: unknown, req: Request, res: Response, next: NextFunction) => {
    if (res.headersSent) {
      next(err);
      return;
    }
    if (req.path.startsWith('/api')) {
      res.status(500).json({
        error: err instanceof Error ? err.message : 'Internal API server error.',
      });
      return;
    }
    next(err);
  });

  return app;
}
