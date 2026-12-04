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
  StudentStudyMetaRecord,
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
  const q = query(collection(db, 'moduleVideos'), limit(100));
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
        const data = docSnap.data() as StudentStudyMetaRecord;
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
      onUpdate(snap.exists() ? (snap.data() as StudentStudyMetaRecord) : null);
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
  studyDuration: string;
  adminNote: string;
  adminUid: string;
}): Promise<void> {
  const cleanUid = params.uid.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 128);
  if (!cleanUid) {
    throw new Error('Invalid student ID.');
  }
  await setDoc(doc(db, 'studentStudyMeta', cleanUid), {
    uid: cleanUid,
    studyDuration: params.studyDuration.trim().slice(0, 100),
    adminNote: params.adminNote.trim().slice(0, 500),
    updatedBy: params.adminUid,
    updatedAt: serverTimestamp(),
  });
}
