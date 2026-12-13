import type { User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { db } from './firebase';
import type {
  ActiveTestResumeState,
  CourseCatalogItem,
  CourseTestSetId,
  FlyerShareRecord,
  FlyerTheme,
  ModuleVideoRecord,
  PromoFlyerRecord,
  ReceiptStatus,
  StudentSex,
  StudentStudyMetaRecord,
  TestimonialRecord,
  TestAttemptRecord,
  TestDraftRecord,
  TrackScope,
  UserProfile,
} from '../types/academy';

export interface StudentActivityPatch {
  activeTrack?: TrackScope;
  currentCourseCode?: string;
  currentCourseTitle?: string;
  currentModuleTitle?: string;
  enrolledCourseLabel?: string;
  incrementTestsBy?: number;
  latestTestScorePct?: number;
  latestTestTitle?: string;
}

function getSafeDisplayName(user: User, profile: UserProfile | null): string {
  const raw =
    profile?.displayName ||
    user.displayName ||
    (user.email ? user.email.split('@')[0] : '') ||
    'Student';
  return raw.trim().slice(0, 80) || 'Student';
}

export async function syncStudentActivity(
  user: User,
  profile: UserProfile | null,
  activeTrack: TrackScope,
  patch: StudentActivityPatch = {}
): Promise<void> {
  const ref = doc(db, 'studentActivity', user.uid);
  const displayName = getSafeDisplayName(user, profile);
  const email = (profile?.email || user.email || '').slice(0, 160);
  const username = (profile?.username || '').slice(0, 24);
  const resolvedTrack: TrackScope = patch.activeTrack ?? profile?.trackScope ?? activeTrack ?? 'all';

  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      const initialCourses: string[] = [];
      if (patch.enrolledCourseLabel) {
        initialCourses.push(patch.enrolledCourseLabel.slice(0, 120));
      } else {
        initialCourses.push('COURSE 01: Introduction to Computer, Windows OS & MS-Office Software');
      }

      await setDoc(ref, {
        uid: user.uid,
        displayName,
        email,
        username,
        activeTrack: resolvedTrack,
        currentCourseCode: (patch.currentCourseCode || 'COURSE 01').slice(0, 40),
        currentCourseTitle: (
          patch.currentCourseTitle ||
          'Introduction to Computer, Windows OS & MS-Office Software'
        ).slice(0, 140),
        currentModuleTitle: (patch.currentModuleTitle || 'Module I: Basic of Computer').slice(0, 120),
        enrolledCourses: initialCourses,
        testsCompletedCount: Math.max(0, patch.incrementTestsBy ?? 0),
        latestTestScorePct: Math.max(0, Math.min(100, Math.round(patch.latestTestScorePct ?? 0))),
        latestTestTitle: (patch.latestTestTitle || '').slice(0, 140),
        createdAt: serverTimestamp(),
        lastActiveAt: serverTimestamp(),
      });
      return;
    }

    const existing = snap.data() as Record<string, unknown>;
    const prevCourses = Array.isArray(existing.enrolledCourses)
      ? existing.enrolledCourses.filter((c): c is string => typeof c === 'string')
      : [];

    const nextCourses = [...prevCourses];
    if (patch.enrolledCourseLabel) {
      const label = patch.enrolledCourseLabel.slice(0, 120);
      if (label && !nextCourses.includes(label) && nextCourses.length < 20) {
        nextCourses.push(label);
      }
    }

    const prevTests =
      typeof existing.testsCompletedCount === 'number' && Number.isFinite(existing.testsCompletedCount)
        ? existing.testsCompletedCount
        : 0;

    const existingUsername =
      typeof existing.username === 'string' ? existing.username.slice(0, 24) : '';
    const resolvedUsername = username || existingUsername;

    const updatePayload: Record<string, unknown> = {
      displayName,
      email,
      username: resolvedUsername,
      activeTrack: resolvedTrack,
      enrolledCourses: nextCourses,
      lastActiveAt: serverTimestamp(),
    };

    if (patch.currentCourseCode !== undefined) {
      updatePayload.currentCourseCode = patch.currentCourseCode.slice(0, 40);
    }
    if (patch.currentCourseTitle !== undefined) {
      updatePayload.currentCourseTitle = patch.currentCourseTitle.slice(0, 140);
    }
    if (patch.currentModuleTitle !== undefined) {
      updatePayload.currentModuleTitle = patch.currentModuleTitle.slice(0, 120);
    }
    if (patch.incrementTestsBy && patch.incrementTestsBy > 0) {
      updatePayload.testsCompletedCount = Math.min(10000, prevTests + patch.incrementTestsBy);
    }
    if (patch.latestTestScorePct !== undefined) {
      updatePayload.latestTestScorePct = Math.max(
        0,
        Math.min(100, Math.round(patch.latestTestScorePct))
      );
    }
    if (patch.latestTestTitle !== undefined) {
      updatePayload.latestTestTitle = patch.latestTestTitle.slice(0, 140);
    }

    await updateDoc(ref, updatePayload);
  } catch (err) {
    console.warn('Student activity sync failed:', err);
  }
}

export interface RecordTestAttemptInput {
  courseCode: string;
  courseTitle: string;
  moduleId: string;
  moduleTitle: string;
  setId: CourseTestSetId;
  mode: 'exam' | 'practice';
  score: number;
  total: number;
  passed: boolean;
}

export async function recordTestAttempt(
  user: User,
  profile: UserProfile | null,
  activeTrack: TrackScope,
  input: RecordTestAttemptInput
): Promise<void> {
  const safeTotal = Math.max(1, Math.min(200, Math.round(input.total)));
  const safeScore = Math.max(0, Math.min(safeTotal, Math.round(input.score)));
  const percentage = Math.max(0, Math.min(100, Math.round((safeScore / safeTotal) * 100)));
  const attemptId = `att_${Date.now()}_${Math.random().toString(36).slice(2, 8)}_${user.uid.slice(0, 6)}`;

  try {
    await setDoc(doc(db, 'testAttempts', attemptId), {
      attemptId,
      uid: user.uid,
      studentName: getSafeDisplayName(user, profile),
      studentEmail: (profile?.email || user.email || '').slice(0, 160),
      username: (profile?.username || '').slice(0, 24),
      courseCode: input.courseCode.slice(0, 40) || 'COURSE 01',
      courseTitle: input.courseTitle.slice(0, 140),
      moduleId: input.moduleId.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 120) || 'course01-mod1',
      moduleTitle: input.moduleTitle.slice(0, 120),
      setId: input.setId,
      mode: input.mode,
      score: safeScore,
      total: safeTotal,
      percentage,
      passed: Boolean(input.passed),
      submittedAt: serverTimestamp(),
    });

    const setLabel = input.setId === 'setA' ? 'Set A' : 'Set B';
    const modeLabel = input.mode === 'exam' ? 'Test' : 'Practice';

    await syncStudentActivity(user, profile, activeTrack, {
      currentCourseCode: input.courseCode,
      currentCourseTitle: input.courseTitle,
      currentModuleTitle: input.moduleTitle,
      enrolledCourseLabel: `${input.courseCode}: ${input.courseTitle}`,
      incrementTestsBy: 1,
      latestTestScorePct: percentage,
      latestTestTitle: `${input.moduleTitle} (${setLabel} · ${modeLabel})`,
    });
  } catch (err) {
    console.warn('Test attempt sync failed:', err);
  }
}

const ACTIVE_RESUME_KEY = 'intech_active_test_resume_v1';

export function loadActiveTestResume(): ActiveTestResumeState | null {
  try {
    const raw = localStorage.getItem(ACTIVE_RESUME_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ActiveTestResumeState>;
    if (
      !parsed ||
      !parsed.courseId ||
      !parsed.moduleId ||
      (parsed.setId !== 'setA' && parsed.setId !== 'setB') ||
      (parsed.quizMode !== 'practice' && parsed.quizMode !== 'exam')
    ) {
      return null;
    }
    return {
      courseId: parsed.courseId,
      moduleId: parsed.moduleId,
      setId: parsed.setId,
      quizMode: parsed.quizMode,
      currentIndex: typeof parsed.currentIndex === 'number' ? Math.max(0, parsed.currentIndex) : 0,
      updatedAt: typeof parsed.updatedAt === 'number' ? parsed.updatedAt : Date.now(),
    };
  } catch {
    return null;
  }
}

export function saveActiveTestResume(state: ActiveTestResumeState): void {
  try {
    localStorage.setItem(ACTIVE_RESUME_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage errors
  }
}

export function clearActiveTestResume(): void {
  try {
    localStorage.removeItem(ACTIVE_RESUME_KEY);
  } catch {
    // Ignore storage errors
  }
}

export function buildTestDraftId(
  uid: string,
  moduleId: string,
  setId: CourseTestSetId,
  quizMode: 'practice' | 'exam'
): string {
  const cleanUid = uid.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 40);
  const cleanMod = moduleId.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 56);
  return `${cleanUid}__${cleanMod}__${setId}__${quizMode}`.slice(0, 128);
}

export async function saveTestDraftToCloud(params: {
  uid: string;
  courseId: CourseCatalogItem['id'];
  moduleId: string;
  setId: CourseTestSetId;
  quizMode: 'practice' | 'exam';
  currentIndex: number;
  answers: number[];
  questionOrder?: number[];
  submitted: boolean;
}): Promise<void> {
  const draftId = buildTestDraftId(params.uid, params.moduleId, params.setId, params.quizMode);
  const cleanModuleId =
    params.moduleId.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 80) || 'course01-mod1';
  const safeAnswers = params.answers.slice(0, 200).map((val) => {
    const n = Math.round(val);
    return Number.isFinite(n) && n >= 0 && n <= 3 ? n : -1;
  });
  const safeOrder = Array.isArray(params.questionOrder)
    ? params.questionOrder
        .slice(0, 200)
        .map((n) => Math.round(n))
        .filter((n) => Number.isFinite(n) && n >= 0 && n < 200)
    : [];

  try {
    await setDoc(doc(db, 'testDrafts', draftId), {
      draftId,
      uid: params.uid,
      courseId: params.courseId,
      moduleId: cleanModuleId,
      setId: params.setId,
      quizMode: params.quizMode,
      currentIndex: Math.max(0, Math.min(200, Math.round(params.currentIndex))),
      answers: safeAnswers,
      questionOrder: safeOrder,
      submitted: Boolean(params.submitted),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    console.warn('Could not save test draft to cloud:', err);
  }
}

export async function loadTestDraftsFromCloud(uid: string): Promise<TestDraftRecord[]> {
  try {
    const q = query(collection(db, 'testDrafts'), where('uid', '==', uid), limit(100));
    const snap = await getDocs(q);
    const items: TestDraftRecord[] = [];
    snap.forEach((docSnap) => {
      items.push(docSnap.data() as TestDraftRecord);
    });
    return items;
  } catch (err) {
    console.warn('Could not load cloud test drafts:', err);
    return [];
  }
}

export async function deleteTestDraftFromCloud(
  uid: string,
  moduleId: string,
  setId: CourseTestSetId,
  quizMode: 'practice' | 'exam'
): Promise<void> {
  const draftId = buildTestDraftId(uid, moduleId, setId, quizMode);
  try {
    await deleteDoc(doc(db, 'testDrafts', draftId));
  } catch {
    // Non-fatal if draft didn't exist yet
  }
}

const YOUTUBE_ID_REGEX = /^[a-zA-Z0-9_-]{11}$/;

export function extractYouTubeVideoId(rawUrl: string): string | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  let candidate = trimmed;
  if (!/^https?:\/\//i.test(candidate)) {
    candidate = `https://${candidate}`;
  }

  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return null;
    const host = parsed.hostname.toLowerCase();

    if (host === 'youtu.be' || host.endsWith('.youtu.be')) {
      const seg = parsed.pathname.split('/').filter(Boolean)[0] ?? '';
      return YOUTUBE_ID_REGEX.test(seg) ? seg : null;
    }

    if (
      host === 'youtube.com' ||
      host.endsWith('.youtube.com') ||
      host === 'youtube-nocookie.com' ||
      host.endsWith('.youtube-nocookie.com')
    ) {
      const vParam = parsed.searchParams.get('v') ?? '';
      if (YOUTUBE_ID_REGEX.test(vParam)) return vParam;

      const parts = parsed.pathname.split('/').filter(Boolean);
      if (parts.length >= 2 && ['embed', 'shorts', 'live', 'v'].includes(parts[0])) {
        const seg = parts[1];
        return YOUTUBE_ID_REGEX.test(seg) ? seg : null;
      }
    }
  } catch {
    return null;
  }

  return null;
}

export function normalizeYouTubeWatchUrl(rawUrl: string): string | null {
  const videoId = extractYouTubeVideoId(rawUrl);
  return videoId ? `https://www.youtube.com/watch?v=${videoId}` : null;
}

export function toYouTubeEmbedUrl(rawUrl: string): string | null {
  const videoId = extractYouTubeVideoId(rawUrl);
  return videoId ? `https://www.youtube.com/embed/${videoId}?rel=0` : null;
}

export function subscribeModuleVideos(
  onUpdate: (videosByModuleId: Record<string, ModuleVideoRecord>) => void,
  onError?: (err: unknown) => void
): () => void {
  const q = query(
    collection(db, 'moduleVideos'),
    where('courseId', 'in', [
      'course01',
      'course02',
      'course03',
      'course04',
      'course05',
      'course06',
      'course07',
      'course08',
      'course09',
    ]),
    limit(100)
  );
  return onSnapshot(
    q,
    (snap) => {
      const next: Record<string, ModuleVideoRecord> = {};
      snap.forEach((docSnap) => {
        const data = docSnap.data() as ModuleVideoRecord;
        if (data?.moduleId && data?.youtubeUrl) {
          next[data.moduleId] = data;
        }
      });
      onUpdate(next);
    },
    (err) => {
      if (onError) {
        onError(err);
      } else {
        console.warn('Module videos subscription error:', err);
      }
    }
  );
}

export async function saveModuleVideo(params: {
  courseId: CourseCatalogItem['id'];
  moduleId: string;
  youtubeUrl: string;
  videoTitle: string;
  adminUid: string;
}): Promise<void> {
  const normalizedUrl = normalizeYouTubeWatchUrl(params.youtubeUrl);
  if (!normalizedUrl) {
    throw new Error('Please enter a valid YouTube video URL (youtube.com/watch?v=..., youtu.be/..., or youtube.com/shorts/...).');
  }
  const cleanModuleId = params.moduleId.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 80);
  if (!cleanModuleId) {
    throw new Error('Invalid module selected.');
  }

  await setDoc(doc(db, 'moduleVideos', cleanModuleId), {
    moduleId: cleanModuleId,
    courseId: params.courseId,
    youtubeUrl: normalizedUrl,
    videoTitle: params.videoTitle.trim().slice(0, 140),
    updatedBy: params.adminUid,
    updatedAt: serverTimestamp(),
  });
}

export async function removeModuleVideo(moduleId: string): Promise<void> {
  const cleanModuleId = moduleId.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 80);
  if (!cleanModuleId) return;
  await deleteDoc(doc(db, 'moduleVideos', cleanModuleId));
}

const VALID_FLYER_THEMES: FlyerTheme[] = ['obsidian', 'emerald', 'blueprint', 'paper'];

export function subscribePromoFlyers(
  includeDrafts: boolean,
  onUpdate: (flyers: PromoFlyerRecord[]) => void,
  onError?: (err: unknown) => void
): () => void {
  const q = includeDrafts
    ? query(collection(db, 'promoFlyers'), limit(100))
    : query(collection(db, 'promoFlyers'), where('isPublished', '==', true), limit(50));

  return onSnapshot(
    q,
    (snap) => {
      const items: PromoFlyerRecord[] = [];
      snap.forEach((docSnap) => {
        const data = docSnap.data() as PromoFlyerRecord;
        if (data?.flyerId && data?.title && data?.body) {
          items.push(data);
        }
      });
      items.sort((a, b) => (a.sortOrder ?? 99) - (b.sortOrder ?? 99));
      onUpdate(items);
    },
    (err) => {
      if (onError) {
        onError(err);
      } else {
        console.warn('Promo flyers subscription error:', err);
      }
    }
  );
}

export async function savePromoFlyer(params: {
  flyerId: string;
  title: string;
  kicker: string;
  body: string;
  ctaLabel: string;
  imageUrl: string;
  theme: FlyerTheme;
  isPublished: boolean;
  sortOrder: number;
  adminUid: string;
}): Promise<void> {
  const cleanId = params.flyerId.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 80);
  if (!cleanId) throw new Error('Invalid flyer ID.');
  const title = params.title.trim().slice(0, 120);
  const body = params.body.trim().slice(0, 2500);
  if (!title || !body) {
    throw new Error('Flyer title and body copy are required.');
  }
  const safeTheme: FlyerTheme = VALID_FLYER_THEMES.includes(params.theme)
    ? params.theme
    : 'obsidian';

  await setDoc(doc(db, 'promoFlyers', cleanId), {
    flyerId: cleanId,
    title,
    kicker: params.kicker.trim().slice(0, 80),
    body,
    ctaLabel: params.ctaLabel.trim().slice(0, 60),
    imageUrl: (params.imageUrl || 'flyer-2027').trim().slice(0, 300),
    theme: safeTheme,
    isPublished: Boolean(params.isPublished),
    sortOrder: Math.max(0, Math.min(1000, Math.round(params.sortOrder))),
    updatedBy: params.adminUid,
    updatedAt: serverTimestamp(),
  });
}

export async function seedDefaultPromoFlyers(
  flyers: PromoFlyerRecord[],
  adminUid: string
): Promise<void> {
  const batch = writeBatch(db);
  for (const flyer of flyers) {
    const cleanId = flyer.flyerId.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 80);
    if (!cleanId) continue;
    const safeTheme: FlyerTheme = VALID_FLYER_THEMES.includes(flyer.theme)
      ? flyer.theme
      : 'obsidian';
    batch.set(doc(db, 'promoFlyers', cleanId), {
      flyerId: cleanId,
      title: flyer.title.trim().slice(0, 120),
      kicker: flyer.kicker.trim().slice(0, 80),
      body: flyer.body.trim().slice(0, 2500),
      ctaLabel: flyer.ctaLabel.trim().slice(0, 60),
      imageUrl: (flyer.imageUrl || 'flyer-2027').trim().slice(0, 300),
      theme: safeTheme,
      isPublished: Boolean(flyer.isPublished),
      sortOrder: Math.max(0, Math.min(1000, Math.round(flyer.sortOrder))),
      updatedBy: adminUid,
      updatedAt: serverTimestamp(),
    });
  }
  await batch.commit();
}

export async function removePromoFlyer(flyerId: string): Promise<void> {
  const cleanId = flyerId.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 80);
  if (!cleanId) return;
  await deleteDoc(doc(db, 'promoFlyers', cleanId));
}

export function subscribeStudentTestAttempts(
  uid: string,
  onUpdate: (attempts: TestAttemptRecord[]) => void,
  onError?: (err: unknown) => void
): () => void {
  const q = query(collection(db, 'testAttempts'), where('uid', '==', uid), limit(150));
  return onSnapshot(
    q,
    (snap) => {
      const rows: TestAttemptRecord[] = [];
      snap.forEach((docSnap) => {
        rows.push(docSnap.data() as TestAttemptRecord);
      });
      rows.sort((a, b) => {
        const toMs = (v: unknown) => {
          if (!v) return 0;
          if (typeof v === 'number') return v;
          if (typeof v === 'object') {
            const obj = v as { toMillis?: () => number; seconds?: number };
            if (typeof obj.toMillis === 'function') return obj.toMillis();
            if (typeof obj.seconds === 'number') return obj.seconds * 1000;
          }
          return 0;
        };
        return toMs(b.submittedAt) - toMs(a.submittedAt);
      });
      onUpdate(rows);
    },
    (err) => {
      if (onError) {
        onError(err);
      } else {
        console.warn('Student test attempts subscription error:', err);
      }
    }
  );
}

export function subscribeStudentFlyerShares(
  uid: string,
  onUpdate: (shares: Record<string, FlyerShareRecord>) => void,
  onError?: (err: unknown) => void
): () => void {
  const q = query(collection(db, 'users', uid, 'flyerShares'), limit(100));
  return onSnapshot(
    q,
    (snap) => {
      const next: Record<string, FlyerShareRecord> = {};
      snap.forEach((docSnap) => {
        const data = docSnap.data() as FlyerShareRecord;
        if (data?.flyerId) {
          next[data.flyerId] = data;
        }
      });
      onUpdate(next);
    },
    (err) => {
      if (onError) {
        onError(err);
      } else {
        console.warn('Student flyer shares subscription error:', err);
      }
    }
  );
}

export const FLYER_SHARE_REWARD_XP = 25;

export async function claimFlyerShareReward(params: {
  uid: string;
  flyerId: string;
  channel: 'whatsapp' | 'copy' | 'download';
}): Promise<boolean> {
  const cleanId = params.flyerId.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 80);
  if (!cleanId) return false;
  const shareRef = doc(db, 'users', params.uid, 'flyerShares', cleanId);
  try {
    const existing = await getDoc(shareRef);
    if (existing.exists()) {
      return false;
    }
    await setDoc(shareRef, {
      uid: params.uid,
      flyerId: cleanId,
      channel: params.channel,
      rewardXp: FLYER_SHARE_REWARD_XP,
      sharedAt: serverTimestamp(),
    });
    return true;
  } catch (err) {
    console.warn('Could not persist flyer share reward to cloud:', err);
    return false;
  }
}

export async function compressPassportImageFile(file: File): Promise<string> {
  if (!file.type.startsWith('image/')) {
    throw new Error('Please choose a JPG, PNG, or WebP passport photograph.');
  }

  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Failed to read selected image file.'));
    reader.readAsDataURL(file);
  });

  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const el = new Image();
    el.onload = () => resolve(el);
    el.onerror = () => reject(new Error('Could not decode image file.'));
    el.src = dataUrl;
  });

  const size = 280;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Canvas image processing is unavailable in this browser.');
  }

  const srcSide = Math.min(img.width, img.height);
  const srcX = Math.max(0, Math.round((img.width - srcSide) / 2));
  const srcY = Math.max(0, Math.round((img.height - srcSide) / 2));

  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, size, size);
  ctx.drawImage(img, srcX, srcY, srcSide, srcSide, 0, 0, size, size);

  let compressed = canvas.toDataURL('image/jpeg', 0.84);
  if (compressed.length > 160000) {
    compressed = canvas.toDataURL('image/jpeg', 0.65);
  }
  if (compressed.length > 175000) {
    throw new Error('Passport image is too large even after compression. Try a smaller photo.');
  }
  return compressed;
}

export function formatNaira(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.max(0, Math.round(amount)) : 0;
  return `₦${safe.toLocaleString('en-NG')}`;
}

export function generateReceiptNumber(uid: string): string {
  const year = new Date().getFullYear();
  const suffix = (uid.replace(/[^a-zA-Z0-9]/g, '').toUpperCase().slice(0, 4) || 'STDN');
  const seq = String(Date.now()).slice(-4);
  return `IDA-${year}-${suffix}-${seq}`;
}

function normalizeStudyMeta(raw: Record<string, unknown>, fallbackUid: string): StudentStudyMetaRecord {
  const rawSex = raw.sex;
  const safeSex: StudentSex =
    rawSex === 'Male' || rawSex === 'Female' || rawSex === 'Other' ? rawSex : '';
  const rawReceiptStatus = raw.receiptStatus;
  const safeReceiptStatus: ReceiptStatus =
    rawReceiptStatus === 'processed' ? 'processed' : 'pending';
  const rawAmount = typeof raw.amountPaidNaira === 'number' && Number.isFinite(raw.amountPaidNaira)
    ? Math.max(0, Math.min(100000000, Math.round(raw.amountPaidNaira)))
    : 0;

  return {
    uid: typeof raw.uid === 'string' && raw.uid ? raw.uid : fallbackUid,
    fullName: typeof raw.fullName === 'string' ? raw.fullName : '',
    passportPhotoUrl: typeof raw.passportPhotoUrl === 'string' ? raw.passportPhotoUrl : '',
    sex: safeSex,
    dateOfBirth: typeof raw.dateOfBirth === 'string' ? raw.dateOfBirth : '',
    phone: typeof raw.phone === 'string' ? raw.phone : '',
    address: typeof raw.address === 'string' ? raw.address : '',
    studyDuration: typeof raw.studyDuration === 'string' ? raw.studyDuration : '',
    adminNote: typeof raw.adminNote === 'string' ? raw.adminNote : '',
    amountPaidNaira: rawAmount,
    receiptNumber: typeof raw.receiptNumber === 'string' ? raw.receiptNumber : '',
    paymentCourse: typeof raw.paymentCourse === 'string' ? raw.paymentCourse : '',
    paymentMethod: typeof raw.paymentMethod === 'string' ? raw.paymentMethod : '',
    paymentDate: typeof raw.paymentDate === 'string' ? raw.paymentDate : '',
    receiptStatus: safeReceiptStatus,
    receiptNote: typeof raw.receiptNote === 'string' ? raw.receiptNote : '',
    testimonialCourse: typeof raw.testimonialCourse === 'string' ? raw.testimonialCourse : '',
    updatedBy: typeof raw.updatedBy === 'string' ? raw.updatedBy : '',
    updatedAt: raw.updatedAt,
  };
}

export function subscribeAllStudentStudyMeta(
  onUpdate: (metaByUid: Record<string, StudentStudyMetaRecord>) => void,
  onError?: (err: unknown) => void
): () => void {
  const q = query(collection(db, 'studentStudyMeta'), limit(500));
  return onSnapshot(
    q,
    (snap) => {
      const next: Record<string, StudentStudyMetaRecord> = {};
      snap.forEach((docSnap) => {
        const raw = docSnap.data() as Record<string, unknown>;
        const uid = (typeof raw.uid === 'string' && raw.uid) || docSnap.id;
        if (uid) {
          next[uid] = normalizeStudyMeta(raw, uid);
        }
      });
      onUpdate(next);
    },
    (err) => {
      if (onError) {
        onError(err);
      } else {
        console.warn('Student study meta list subscription error:', err);
      }
    }
  );
}

export function subscribeStudentStudyMeta(
  uid: string,
  onUpdate: (meta: StudentStudyMetaRecord | null) => void,
  onError?: (err: unknown) => void
): () => void {
  const cleanUid = uid.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 128);
  if (!cleanUid) {
    onUpdate(null);
    return () => {};
  }
  return onSnapshot(
    doc(db, 'studentStudyMeta', cleanUid),
    (snap) => {
      onUpdate(
        snap.exists()
          ? normalizeStudyMeta(snap.data() as Record<string, unknown>, cleanUid)
          : null
      );
    },
    (err) => {
      if (onError) {
        onError(err);
      } else {
        console.warn('Student study meta subscription error:', err);
      }
    }
  );
}

export async function saveStudentStudyMeta(params: {
  uid: string;
  fullName: string;
  passportPhotoUrl: string;
  sex: StudentSex;
  dateOfBirth: string;
  phone: string;
  address: string;
  studyDuration: string;
  adminNote: string;
  amountPaidNaira: number;
  receiptNumber: string;
  paymentCourse: string;
  paymentMethod: string;
  paymentDate: string;
  receiptStatus: ReceiptStatus;
  receiptNote: string;
  testimonialCourse?: string;
  adminUid: string;
}): Promise<void> {
  const cleanUid = params.uid.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 128);
  if (!cleanUid) {
    throw new Error('Invalid student ID.');
  }

  const safeFullName = params.fullName.trim().slice(0, 80);
  const safePassport = params.passportPhotoUrl.trim().slice(0, 180000);
  const safeSex: StudentSex =
    params.sex === 'Male' || params.sex === 'Female' || params.sex === 'Other' ? params.sex : '';
  const safeDob = params.dateOfBirth.trim().slice(0, 20);
  const safePhone = params.phone.trim().slice(0, 30);
  const safeAddress = params.address.trim().slice(0, 200);
  const safeDuration = params.studyDuration.trim().slice(0, 100);
  const safeAdminNote = params.adminNote.trim().slice(0, 500);
  const safeAmount = Number.isFinite(params.amountPaidNaira)
    ? Math.max(0, Math.min(100000000, Math.round(params.amountPaidNaira)))
    : 0;
  const safeReceiptStatus: ReceiptStatus =
    params.receiptStatus === 'processed' ? 'processed' : 'pending';
  const safeReceiptNo =
    params.receiptNumber.trim().slice(0, 60) ||
    (safeReceiptStatus === 'processed' ? generateReceiptNumber(cleanUid) : '');
  const safePaymentCourse = params.paymentCourse.trim().slice(0, 140);
  const safePaymentMethod = params.paymentMethod.trim().slice(0, 60);
  const safePaymentDate =
    params.paymentDate.trim().slice(0, 32) ||
    (safeReceiptStatus === 'processed' ? new Date().toISOString().slice(0, 10) : '');
  const safeReceiptNote = params.receiptNote.trim().slice(0, 300);
  const safeTestimonialCourse = (params.testimonialCourse ?? '').trim().slice(0, 120);

  await setDoc(doc(db, 'studentStudyMeta', cleanUid), {
    uid: cleanUid,
    fullName: safeFullName,
    passportPhotoUrl: safePassport,
    sex: safeSex,
    dateOfBirth: safeDob,
    phone: safePhone,
    address: safeAddress,
    studyDuration: safeDuration,
    adminNote: safeAdminNote,
    amountPaidNaira: safeAmount,
    receiptNumber: safeReceiptNo,
    paymentCourse: safePaymentCourse,
    paymentMethod: safePaymentMethod,
    paymentDate: safePaymentDate,
    receiptStatus: safeReceiptStatus,
    receiptNote: safeReceiptNote,
    testimonialCourse: safeTestimonialCourse,
    updatedBy: params.adminUid,
    updatedAt: serverTimestamp(),
  });

  // Sync verified name, passport face, duration, and admin-set course onto an existing testimonial if present
  try {
    const testRef = doc(db, 'testimonials', cleanUid);
    const testSnap = await getDoc(testRef);
    if (testSnap.exists()) {
      const prev = testSnap.data() as TestimonialRecord;
      await updateDoc(testRef, {
        studentName: safeFullName || prev.studentName,
        passportPhotoUrl: safePassport,
        studyDuration: safeDuration || prev.studyDuration || '',
        courseLabel:
          safeTestimonialCourse || prev.courseLabel || 'Course 01 · Computer & MS-Office',
        updatedAt: serverTimestamp(),
      });
    }
  } catch (err) {
    console.warn('Could not sync biodata onto testimonial:', err);
  }
}

export async function updateTestimonialCourseAdmin(params: {
  uid: string;
  courseLabel: string;
  adminUid?: string | null;
  fallbackStudentName?: string;
}): Promise<void> {
  const cleanUid = params.uid.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 128);
  if (!cleanUid) throw new Error('Invalid student ID.');
  const safeCourse = params.courseLabel.trim().slice(0, 120);
  if (!safeCourse) {
    throw new Error('Please choose or type the course to display on this testimonial.');
  }

  const testRef = doc(db, 'testimonials', cleanUid);
  const testSnap = await getDoc(testRef);
  if (testSnap.exists()) {
    await updateDoc(testRef, {
      courseLabel: safeCourse,
      updatedAt: serverTimestamp(),
    });
  }

  if (params.adminUid) {
    const metaRef = doc(db, 'studentStudyMeta', cleanUid);
    const metaSnap = await getDoc(metaRef);
    const base = metaSnap.exists()
      ? normalizeStudyMeta(metaSnap.data() as Record<string, unknown>, cleanUid)
      : normalizeStudyMeta(
          {
            uid: cleanUid,
            fullName: (params.fallbackStudentName || '').trim().slice(0, 80),
          },
          cleanUid
        );

    await setDoc(metaRef, {
      uid: cleanUid,
      fullName: base.fullName,
      passportPhotoUrl: base.passportPhotoUrl,
      sex: base.sex,
      dateOfBirth: base.dateOfBirth,
      phone: base.phone,
      address: base.address,
      studyDuration: base.studyDuration,
      adminNote: base.adminNote,
      amountPaidNaira: base.amountPaidNaira,
      receiptNumber: base.receiptNumber,
      paymentCourse: base.paymentCourse,
      paymentMethod: base.paymentMethod,
      paymentDate: base.paymentDate,
      receiptStatus: base.receiptStatus,
      receiptNote: base.receiptNote,
      testimonialCourse: safeCourse,
      updatedBy: params.adminUid,
      updatedAt: serverTimestamp(),
    });
  }
}

function toTestimonialSortMs(value: unknown): number {
  if (!value) return 0;
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (value instanceof Date) return value.getTime();
  if (typeof value === 'object') {
    const obj = value as { toMillis?: () => number; seconds?: number };
    if (typeof obj.toMillis === 'function') return obj.toMillis();
    if (typeof obj.seconds === 'number') return obj.seconds * 1000;
  }
  return 0;
}

export function subscribePublishedTestimonials(
  onUpdate: (testimonials: TestimonialRecord[]) => void,
  onError?: (err: unknown) => void
): () => void {
  const q = query(
    collection(db, 'testimonials'),
    where('isPublished', '==', true),
    limit(40)
  );
  return onSnapshot(
    q,
    (snap) => {
      const items: TestimonialRecord[] = [];
      snap.forEach((docSnap) => {
        const data = docSnap.data() as TestimonialRecord;
        if (data?.uid && data?.quote) {
          items.push(data);
        }
      });
      items.sort((a, b) => toTestimonialSortMs(b.updatedAt) - toTestimonialSortMs(a.updatedAt));
      onUpdate(items);
    },
    (err) => {
      if (onError) {
        onError(err);
      } else {
        console.warn('Published testimonials subscription error:', err);
      }
    }
  );
}

export function subscribeAllTestimonialsAdmin(
  onUpdate: (byUid: Record<string, TestimonialRecord>) => void,
  onError?: (err: unknown) => void
): () => void {
  const q = query(collection(db, 'testimonials'), limit(300));
  return onSnapshot(
    q,
    (snap) => {
      const next: Record<string, TestimonialRecord> = {};
      snap.forEach((docSnap) => {
        const data = docSnap.data() as TestimonialRecord;
        if (data?.uid) {
          next[data.uid] = data;
        }
      });
      onUpdate(next);
    },
    (err) => {
      if (onError) {
        onError(err);
      } else {
        console.warn('Admin testimonials subscription error:', err);
      }
    }
  );
}

export function subscribeStudentTestimonial(
  uid: string,
  onUpdate: (testimonial: TestimonialRecord | null) => void,
  onError?: (err: unknown) => void
): () => void {
  const cleanUid = uid.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 128);
  if (!cleanUid) {
    onUpdate(null);
    return () => {};
  }
  return onSnapshot(
    doc(db, 'testimonials', cleanUid),
    (snap) => {
      onUpdate(snap.exists() ? (snap.data() as TestimonialRecord) : null);
    },
    (err) => {
      if (onError) {
        onError(err);
      } else {
        console.warn('Student testimonial subscription error:', err);
      }
    }
  );
}

export async function saveStudentTestimonial(params: {
  uid: string;
  studentName: string;
  passportPhotoUrl: string;
  courseLabel: string;
  studyDuration: string;
  rating: number;
  quote: string;
  isPublished: boolean;
}): Promise<void> {
  const cleanUid = params.uid.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 128);
  if (!cleanUid) throw new Error('Invalid student ID.');

  const safeName = params.studentName.trim().slice(0, 80);
  const safeQuote = params.quote.trim().slice(0, 1000);
  if (!safeName) throw new Error('Your display name is required.');
  if (safeQuote.length < 10) {
    throw new Error('Please write at least 10 characters for your testimonial.');
  }

  const ref = doc(db, 'testimonials', cleanUid);
  const existing = await getDoc(ref);
  const safeRating = Math.max(1, Math.min(5, Math.round(params.rating || 5)));

  if (!existing.exists()) {
    await setDoc(ref, {
      uid: cleanUid,
      studentName: safeName,
      passportPhotoUrl: (params.passportPhotoUrl || '').trim().slice(0, 180000),
      courseLabel: (params.courseLabel || 'Course 01 · Computer & MS-Office').trim().slice(0, 120),
      studyDuration: (params.studyDuration || '').trim().slice(0, 100),
      rating: safeRating,
      quote: safeQuote,
      isPublished: Boolean(params.isPublished),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } else {
    await updateDoc(ref, {
      studentName: safeName,
      passportPhotoUrl: (params.passportPhotoUrl || '').trim().slice(0, 180000),
      courseLabel: (params.courseLabel || 'Course 01 · Computer & MS-Office').trim().slice(0, 120),
      studyDuration: (params.studyDuration || '').trim().slice(0, 100),
      rating: safeRating,
      quote: safeQuote,
      isPublished: Boolean(params.isPublished),
      updatedAt: serverTimestamp(),
    });
  }
}

export async function deleteStudentTestimonial(uid: string): Promise<void> {
  const cleanUid = uid.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 128);
  if (!cleanUid) return;
  await deleteDoc(doc(db, 'testimonials', cleanUid));
}
