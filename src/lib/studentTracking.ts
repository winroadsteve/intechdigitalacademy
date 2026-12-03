import type { User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { db } from './firebase';
import type {
  ActiveTestResumeState,
  CourseCatalogItem,
  CourseTestSetId,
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
  submitted: boolean;
}): Promise<void> {
  const draftId = buildTestDraftId(params.uid, params.moduleId, params.setId, params.quizMode);
  const cleanModuleId =
    params.moduleId.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 80) || 'course01-mod1';
  const safeAnswers = params.answers.slice(0, 200).map((val) => {
    const n = Math.round(val);
    return Number.isFinite(n) && n >= 0 && n <= 3 ? n : -1;
  });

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
