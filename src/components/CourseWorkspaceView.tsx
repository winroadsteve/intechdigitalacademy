import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ClipboardCheck,
  CloudCheck,
  Code2,
  CreditCard,
  Download,
  Eye,
  Film,
  Filter,
  GraduationCap,
  Laptop,
  Lock,
  LogIn,
  PlaySquare,
  RotateCcw,
  ShieldCheck,
  Shuffle,
  Table2,
  Target,
  Trophy,
  XCircle,
} from 'lucide-react';
import {
  COURSES_CATALOG,
  getCourseById,
  TOTAL_ACADEMY_QUESTIONS,
} from '../data/coursesCatalog';
import {
  buildDefaultCoursePricingMap,
  formatNairaAmount,
} from '../data/coursePricing';
import { playTone } from '../lib/soundFx';
import type {
  CourseCatalogItem,
  CourseId,
  CourseModuleData,
  CoursePricingRuntimeItem,
  CourseTestBestScores,
  CourseTestSetId,
  GuestPaystackPayment,
  ModuleVideoRecord,
  TestAttemptRecord,
} from '../types/academy';
import { LessonAudioPlayer } from './LessonAudioPlayer';
import { RwdStudioView } from './RwdStudioView';
import { ComputerBasicsStudioView } from './ComputerBasicsStudioView';
import { ExcelPlaygroundView } from './ExcelPlaygroundView';
import { CyberSecurityLabView } from './CyberSecurityLabView';
import { GoogleAdsStudioView } from './GoogleAdsStudioView';
import { CapCutStudioView } from './CapCutStudioView';
import { CertificatePreviewModal } from './CertificatePreviewModal';
import { RichInlineText, stripInlineMarkdown } from './RichInlineText';
import { SlideVisualDiagram } from './SlideVisualDiagram';
import { buildModuleLessonSlides } from '../lib/lessonSlides';
import {
  computeCourseCertificates,
  downloadCourseCertificatePdf,
} from '../lib/certificateGenerator';
import {
  clearActiveTestResume,
  deleteTestDraftFromCloud,
  loadTestDraftsFromCloud,
  saveActiveTestResume,
  saveTestDraftToCloud,
  subscribeModuleVideos,
  subscribeStudentTestAttempts,
  toYouTubeEmbedUrl,
  type RecordTestAttemptInput,
} from '../lib/studentTracking';

interface CourseWorkspaceViewProps {
  onAwardXp: (xp: number) => void;
  totalXp: number;
  isSignedIn: boolean;
  isAdmin?: boolean;
  studentUid?: string | null;
  studentName?: string;
  studentUsername?: string;
  studentEmail?: string;
  paidCourseIds?: Set<string>;
  coursePricingMap?: Record<CourseId, CoursePricingRuntimeItem>;
  guestPaidPayments?: GuestPaystackPayment[];
  onOpenAuth: (mode?: 'signin' | 'signup') => void;
  onOpenCheckout?: (courseId: CourseId) => void;
  initialCourseId?: CourseCatalogItem['id'] | null;
  initialModuleId?: string | null;
  initialSetId?: CourseTestSetId | null;
  initialQuizMode?: 'practice' | 'exam' | null;
  initialQuestionIndex?: number | null;
  initialViewMode?:
    | 'study'
    | 'test'
    | 'rwd'
    | 'computers'
    | 'excel'
    | 'cyber'
    | 'ads'
    | 'video'
    | null;
  catalogResetNonce?: number;
  onBackToCatalog?: () => void;
  onStudyModuleChange?: (courseCode: string, courseTitle: string, moduleTitle: string) => void;
  onTestSubmitted?: (payload: RecordTestAttemptInput) => void;
}

type ModuleViewMode =
  | 'study'
  | 'test'
  | 'rwd'
  | 'computers'
  | 'excel'
  | 'cyber'
  | 'ads'
  | 'video';
type QuizMode = 'practice' | 'exam';

const SCORES_STORAGE_KEY = 'intech_course01_scores';
const AWARDED_SETS_STORAGE_KEY = 'intech_course01_awarded_sets';
const DRAFTS_STORAGE_PREFIX = 'intech_test_drafts_v1_';
const STUDY_PAGES_STORAGE_PREFIX = 'intech_study_pages_v1_';

interface LocalDraftStore {
  answersBySet: Record<string, Record<string, number>>;
  submittedBySet: Record<string, boolean>;
  recordedPracticeRuns: Record<string, boolean>;
  currentIndexBySet: Record<string, number>;
  questionOrderBySet: Record<string, number[]>;
}

const EMPTY_DRAFT_STORE: LocalDraftStore = {
  answersBySet: {},
  submittedBySet: {},
  recordedPracticeRuns: {},
  currentIndexBySet: {},
  questionOrderBySet: {},
};

function loadLocalDraftStore(scopeKey: string): LocalDraftStore {
  try {
    const raw = localStorage.getItem(`${DRAFTS_STORAGE_PREFIX}${scopeKey}`);
    if (!raw) return EMPTY_DRAFT_STORE;
    const parsed = JSON.parse(raw) as Partial<LocalDraftStore>;
    return {
      answersBySet: parsed.answersBySet ?? {},
      submittedBySet: parsed.submittedBySet ?? {},
      recordedPracticeRuns: parsed.recordedPracticeRuns ?? {},
      currentIndexBySet: parsed.currentIndexBySet ?? {},
      questionOrderBySet: parsed.questionOrderBySet ?? {},
    };
  } catch {
    return EMPTY_DRAFT_STORE;
  }
}

function saveLocalDraftStore(scopeKey: string, store: LocalDraftStore): void {
  try {
    localStorage.setItem(`${DRAFTS_STORAGE_PREFIX}${scopeKey}`, JSON.stringify(store));
  } catch {
    // Ignore storage quota errors
  }
}

function loadStudyPages(scopeKey: string): Record<string, number> {
  try {
    const raw = localStorage.getItem(`${STUDY_PAGES_STORAGE_PREFIX}${scopeKey}`);
    return raw ? (JSON.parse(raw) as Record<string, number>) : {};
  } catch {
    return {};
  }
}

function saveStudyPages(scopeKey: string, map: Record<string, number>): void {
  try {
    localStorage.setItem(`${STUDY_PAGES_STORAGE_PREFIX}${scopeKey}`, JSON.stringify(map));
  } catch {
    // Ignore storage quota errors
  }
}

function loadBestScores(): CourseTestBestScores {
  try {
    const raw = localStorage.getItem(SCORES_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as CourseTestBestScores) : {};
  } catch {
    return {};
  }
}

function loadAwardedSets(): Record<string, boolean> {
  try {
    const raw = localStorage.getItem(AWARDED_SETS_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
  } catch {
    return {};
  }
}

function createShuffledIndices(length: number): number[] {
  const arr = Array.from({ length }, (_, idx) => idx);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function isValidPermutation(order: unknown, length: number): order is number[] {
  if (!Array.isArray(order) || order.length !== length || length <= 0) return false;
  const seen = new Set<number>();
  for (const item of order) {
    if (typeof item !== 'number' || !Number.isInteger(item) || item < 0 || item >= length) {
      return false;
    }
    if (seen.has(item)) return false;
    seen.add(item);
  }
  return seen.size === length;
}

export function CourseWorkspaceView({
  onAwardXp,
  totalXp,
  isSignedIn,
  isAdmin = false,
  studentUid = null,
  studentName = '',
  studentUsername = '',
  studentEmail = '',
  paidCourseIds,
  coursePricingMap,
  guestPaidPayments = [],
  onOpenAuth,
  onOpenCheckout,
  initialCourseId = null,
  initialModuleId = null,
  initialSetId = null,
  initialQuizMode = null,
  initialQuestionIndex = null,
  initialViewMode = null,
  catalogResetNonce = 0,
  onBackToCatalog,
  onStudyModuleChange,
  onTestSubmitted,
}: CourseWorkspaceViewProps) {
  const startingCourse = getCourseById(initialCourseId);
  const storageScopeKey = studentUid || 'guest';

  const initialDrafts = useMemo(() => loadLocalDraftStore(storageScopeKey), [storageScopeKey]);

  const [focusedCourseView, setFocusedCourseView] = useState<boolean>(
    Boolean(initialCourseId || initialModuleId || initialSetId || initialViewMode)
  );
  const [selectedCourseId, setSelectedCourseId] = useState<CourseCatalogItem['id']>(
    startingCourse.id
  );
  const [selectedModuleId, setSelectedModuleId] = useState<string>(
    initialModuleId && startingCourse.modules.some((m) => m.id === initialModuleId)
      ? initialModuleId
      : startingCourse.modules[0].id
  );
  const [viewMode, setViewMode] = useState<ModuleViewMode>(
    initialSetId
      ? 'test'
      : initialViewMode === 'rwd' && startingCourse.id === 'course02'
      ? 'rwd'
      : initialViewMode === 'computers' && startingCourse.id === 'course01'
      ? 'computers'
      : initialViewMode === 'excel' && startingCourse.id === 'course06'
      ? 'excel'
      : initialViewMode === 'cyber' && startingCourse.id === 'course07'
      ? 'cyber'
      : initialViewMode === 'ads' && startingCourse.id === 'course08'
      ? 'ads'
      : initialViewMode === 'video' && startingCourse.id === 'course09'
      ? 'video'
      : 'study'
  );
  const [activeSetId, setActiveSetId] = useState<CourseTestSetId>(initialSetId || 'setA');
  const [quizMode, setQuizMode] = useState<QuizMode>(initialQuizMode || 'practice');

  // Section-by-section class reader state
  const [studyPageByModule, setStudyPageByModule] = useState<Record<string, number>>(() =>
    loadStudyPages(storageScopeKey)
  );
  const [browseSlideGroup, setBrowseSlideGroup] = useState<{
    moduleId: string;
    groupIndex: number;
  } | null>(null);
  const [showObjectives, setShowObjectives] = useState<boolean>(false);

  // Admin-posted YouTube class videos per module
  const [moduleVideos, setModuleVideos] = useState<Record<string, ModuleVideoRecord>>({});

  // Test session state keyed separately for practice vs exam: `${moduleId}:${setId}:${quizMode}`
  const [answersBySet, setAnswersBySet] = useState<Record<string, Record<string, number>>>(
    () => initialDrafts.answersBySet
  );
  const [submittedBySet, setSubmittedBySet] = useState<Record<string, boolean>>(
    () => initialDrafts.submittedBySet
  );
  const [recordedPracticeRuns, setRecordedPracticeRuns] = useState<Record<string, boolean>>(
    () => initialDrafts.recordedPracticeRuns
  );
  const [questionOrderBySet, setQuestionOrderBySet] = useState<Record<string, number[]>>(
    () => initialDrafts.questionOrderBySet
  );
  const [currentIndexBySet, setCurrentIndexBySet] = useState<Record<string, number>>(() => {
    const base = { ...initialDrafts.currentIndexBySet };
    if (
      typeof initialQuestionIndex === 'number' &&
      initialQuestionIndex >= 0 &&
      initialSetId
    ) {
      const modId =
        initialModuleId && startingCourse.modules.some((m) => m.id === initialModuleId)
          ? initialModuleId
          : startingCourse.modules[0].id;
      const mode = initialQuizMode || 'practice';
      base[`${modId}:${initialSetId}:${mode}`] = initialQuestionIndex;
    }
    return base;
  });
  const [onlyShowWrong, setOnlyShowWrong] = useState(false);
  const [autoSaveState, setAutoSaveState] = useState<'idle' | 'saving' | 'saved'>('idle');
  const navSaveTimerRef = useRef<number | null>(null);

  const [bestScores, setBestScores] = useState<CourseTestBestScores>(() => loadBestScores());
  const [cloudAttempts, setCloudAttempts] = useState<TestAttemptRecord[]>([]);
  const [certModalOpen, setCertModalOpen] = useState(false);
  const [downloadingCert, setDownloadingCert] = useState(false);
  const [awardedPassBonus, setAwardedPassBonus] = useState<Record<string, boolean>>(() =>
    loadAwardedSets()
  );
  const [xpAwardedThisSession, setXpAwardedThisSession] = useState<Record<string, boolean>>({});

  // Subscribe to admin-managed YouTube videos per module
  useEffect(() => {
    return subscribeModuleVideos((videosMap) => {
      setModuleVideos(videosMap);
    });
  }, []);

  // Subscribe to student's cloud test attempts for certificate verification
  useEffect(() => {
    if (!studentUid) {
      setCloudAttempts([]);
      return;
    }
    return subscribeStudentTestAttempts(studentUid, setCloudAttempts);
  }, [studentUid]);

  useEffect(() => {
    setStudyPageByModule(loadStudyPages(storageScopeKey));
  }, [storageScopeKey]);

  useEffect(() => {
    const targetCourse = initialCourseId ? getCourseById(initialCourseId) : null;
    let resolvedCourseId: CourseCatalogItem['id'] | undefined = targetCourse?.id;
    if (targetCourse) {
      setSelectedCourseId(targetCourse.id);
      setFocusedCourseView(true);
      if (initialModuleId && targetCourse.modules.some((m) => m.id === initialModuleId)) {
        setSelectedModuleId(initialModuleId);
      } else {
        setSelectedModuleId(targetCourse.modules[0].id);
      }
      setOnlyShowWrong(false);
    } else if (initialModuleId) {
      const ownerCourse = COURSES_CATALOG.find((c) =>
        c.modules.some((m) => m.id === initialModuleId)
      );
      if (ownerCourse) {
        resolvedCourseId = ownerCourse.id;
        setSelectedCourseId(ownerCourse.id);
        setSelectedModuleId(initialModuleId);
        setFocusedCourseView(true);
        setOnlyShowWrong(false);
      }
    } else if (catalogResetNonce > 0) {
      setFocusedCourseView(false);
    }

    if (initialSetId) {
      setActiveSetId(initialSetId);
      setViewMode('test');
      setFocusedCourseView(true);
      setOnlyShowWrong(false);
    } else if (initialViewMode === 'rwd' && resolvedCourseId === 'course02') {
      setViewMode('rwd');
      setFocusedCourseView(true);
      setOnlyShowWrong(false);
    } else if (initialViewMode === 'computers' && resolvedCourseId === 'course01') {
      setViewMode('computers');
      setFocusedCourseView(true);
      setOnlyShowWrong(false);
    } else if (initialViewMode === 'excel' && resolvedCourseId === 'course06') {
      setViewMode('excel');
      setFocusedCourseView(true);
      setOnlyShowWrong(false);
    } else if (initialViewMode === 'cyber' && resolvedCourseId === 'course07') {
      setViewMode('cyber');
      setFocusedCourseView(true);
      setOnlyShowWrong(false);
    } else if (initialViewMode === 'ads' && resolvedCourseId === 'course08') {
      setViewMode('ads');
      setFocusedCourseView(true);
      setOnlyShowWrong(false);
    } else if (initialViewMode === 'video' && resolvedCourseId === 'course09') {
      setViewMode('video');
      setFocusedCourseView(true);
      setOnlyShowWrong(false);
    } else if (initialViewMode === 'study') {
      setViewMode('study');
      setOnlyShowWrong(false);
    }
    if (initialQuizMode) {
      setQuizMode(initialQuizMode);
    }
  }, [
    catalogResetNonce,
    initialCourseId,
    initialModuleId,
    initialSetId,
    initialQuizMode,
    initialViewMode,
  ]);

  // Merge user-scoped localStorage + Firestore cloud drafts when studentUid resolves
  useEffect(() => {
    const localUser = loadLocalDraftStore(storageScopeKey);
    const localGuest = storageScopeKey !== 'guest' ? loadLocalDraftStore('guest') : EMPTY_DRAFT_STORE;

    const mergedAnswers: Record<string, Record<string, number>> = {
      ...localGuest.answersBySet,
      ...localUser.answersBySet,
    };
    const mergedSubmitted: Record<string, boolean> = {
      ...localGuest.submittedBySet,
      ...localUser.submittedBySet,
    };
    const mergedRecorded: Record<string, boolean> = {
      ...localGuest.recordedPracticeRuns,
      ...localUser.recordedPracticeRuns,
    };
    const mergedIndices: Record<string, number> = {
      ...localGuest.currentIndexBySet,
      ...localUser.currentIndexBySet,
    };
    const mergedOrders: Record<string, number[]> = {
      ...localGuest.questionOrderBySet,
      ...localUser.questionOrderBySet,
    };

    setAnswersBySet((prev) => {
      const next = { ...prev };
      for (const [k, ans] of Object.entries(mergedAnswers)) {
        const curCount = Object.keys(next[k] ?? {}).length;
        const mergedCount = Object.keys(ans).length;
        if (mergedSubmitted[k] || mergedCount > curCount) {
          next[k] = { ...(next[k] ?? {}), ...ans };
        }
      }
      return next;
    });
    setSubmittedBySet((prev) => ({ ...mergedSubmitted, ...prev }));
    setRecordedPracticeRuns((prev) => ({ ...mergedRecorded, ...prev }));
    setQuestionOrderBySet((prev) => ({ ...mergedOrders, ...prev }));
    setCurrentIndexBySet((prev) => {
      const next = { ...prev };
      for (const [k, idx] of Object.entries(mergedIndices)) {
        if (next[k] === undefined || next[k] === 0) {
          next[k] = idx;
        }
      }
      return next;
    });

    if (!studentUid) return;

    let cancelled = false;
    void loadTestDraftsFromCloud(studentUid).then((cloudDrafts) => {
      if (cancelled || cloudDrafts.length === 0) return;

      const cloudAnswersMap: Record<string, Record<string, number>> = {};
      const cloudSubmittedMap: Record<string, boolean> = {};
      const cloudIndexMap: Record<string, number> = {};
      const cloudOrderMap: Record<string, number[]> = {};

      for (const draft of cloudDrafts) {
        const course = getCourseById(draft.courseId);
        const mod = course.modules.find((m) => m.id === draft.moduleId);
        if (!mod) continue;
        const qs = draft.setId === 'setA' ? mod.setA : mod.setB;
        const key = `${mod.id}:${draft.setId}:${draft.quizMode}`;
        const ansObj: Record<string, number> = {};
        if (Array.isArray(draft.answers)) {
          draft.answers.forEach((val, idx) => {
            if (qs[idx] && typeof val === 'number' && val >= 0 && val <= 3) {
              ansObj[qs[idx].id] = val;
            }
          });
        }
        cloudAnswersMap[key] = ansObj;
        cloudSubmittedMap[key] = Boolean(draft.submitted);
        cloudIndexMap[key] = Math.max(0, Math.min(qs.length - 1, draft.currentIndex || 0));
        if (isValidPermutation(draft.questionOrder, qs.length)) {
          cloudOrderMap[key] = draft.questionOrder;
        }
      }

      setAnswersBySet((prev) => {
        const next = { ...prev };
        for (const [k, cloudAns] of Object.entries(cloudAnswersMap)) {
          const localAns = next[k] ?? {};
          const localCount = Object.keys(localAns).length;
          const cloudCount = Object.keys(cloudAns).length;
          if (cloudSubmittedMap[k] || cloudCount >= localCount) {
            next[k] = { ...localAns, ...cloudAns };
          }
        }
        return next;
      });
      setSubmittedBySet((prev) => {
        const next = { ...prev };
        for (const [k, isSub] of Object.entries(cloudSubmittedMap)) {
          if (isSub) next[k] = true;
        }
        return next;
      });
      setQuestionOrderBySet((prev) => ({ ...prev, ...cloudOrderMap }));
      setCurrentIndexBySet((prev) => {
        const next = { ...prev };
        for (const [k, cloudIdx] of Object.entries(cloudIndexMap)) {
          if (next[k] === undefined || next[k] === 0) {
            next[k] = cloudIdx;
          }
        }
        return next;
      });
    });

    return () => {
      cancelled = true;
    };
  }, [storageScopeKey, studentUid]);

  const activeCourse: CourseCatalogItem = useMemo(
    () => getCourseById(selectedCourseId),
    [selectedCourseId]
  );

  const activeModule: CourseModuleData = useMemo(
    () =>
      activeCourse.modules.find((m) => m.id === selectedModuleId) ?? activeCourse.modules[0],
    [activeCourse, selectedModuleId]
  );

  useEffect(() => {
    if (!focusedCourseView) return;
    onStudyModuleChange?.(
      activeCourse.code,
      activeCourse.title,
      `Module ${activeModule.romanNumeral}: ${activeModule.title}`
    );
  }, [activeCourse, activeModule, focusedCourseView, onStudyModuleChange]);

  const pricingMap = useMemo(
    () => coursePricingMap ?? buildDefaultCoursePricingMap(),
    [coursePricingMap]
  );

  const isGuestPaidForCourse = useCallback(
    (courseId: CourseId) =>
      guestPaidPayments.some(
        (g) => g.payment.status === 'success' && g.payment.courseId === courseId
      ),
    [guestPaidPayments]
  );

  const activePricing = pricingMap[activeCourse.id];
  const isCourseFree = Boolean(activePricing?.isFree);
  const isActiveGuestPaid = isGuestPaidForCourse(activeCourse.id);
  const isPaidForActive = Boolean(
    paidCourseIds?.has(activeCourse.id) || isActiveGuestPaid
  );
  const canAccessCourseSlides = Boolean(isAdmin || isCourseFree || isPaidForActive);

  // 20-slide deck per module
  const lessonSlides = useMemo(
    () => buildModuleLessonSlides(activeCourse, activeModule),
    [activeCourse, activeModule]
  );

  // Slide-by-slide calculation (20 full slides per module)
  const totalStudyPages = lessonSlides.length;
  const rawStudyPage = studyPageByModule[activeModule.id] ?? 0;
  const safeStudyPageIndex = canAccessCourseSlides
    ? Math.max(0, Math.min(rawStudyPage, Math.max(totalStudyPages - 1, 0)))
    : 0;
  const activeStudySection = lessonSlides[safeStudyPageIndex] ?? lessonSlides[0];

  const SLIDE_CHUNK_SIZE = 20;
  const activeSlideGroup = Math.floor(safeStudyPageIndex / SLIDE_CHUNK_SIZE);
  const displayedSlideGroup =
    browseSlideGroup && browseSlideGroup.moduleId === activeModule.id
      ? browseSlideGroup.groupIndex
      : activeSlideGroup;
  const totalSlideGroups = Math.max(1, Math.ceil(totalStudyPages / SLIDE_CHUNK_SIZE));
  const clampedDisplayedGroup = Math.max(0, Math.min(displayedSlideGroup, totalSlideGroups - 1));
  const stepperStartIdx = totalStudyPages > 25 ? clampedDisplayedGroup * SLIDE_CHUNK_SIZE : 0;
  const stepperEndIdx =
    totalStudyPages > 25
      ? Math.min(totalStudyPages, stepperStartIdx + SLIDE_CHUNK_SIZE)
      : totalStudyPages;

  const handleSetStudyPage = (nextPage: number) => {
    if (!canAccessCourseSlides && nextPage > 0) {
      if (onOpenCheckout) {
        onOpenCheckout(activeCourse.id);
      } else {
        onOpenAuth('signup');
      }
      return;
    }
    const clamped = Math.max(0, Math.min(nextPage, Math.max(totalStudyPages - 1, 0)));
    setBrowseSlideGroup(null);
    setStudyPageByModule((prev) => {
      const nextMap = { ...prev, [activeModule.id]: clamped };
      saveStudyPages(storageScopeKey, nextMap);
      return nextMap;
    });
    playTone('click', false);
  };

  // Class video attached by Admin for active module
  const activeModuleVideo = moduleVideos[activeModule.id] ?? null;
  const activeModuleEmbedUrl = activeModuleVideo
    ? toYouTubeEmbedUrl(activeModuleVideo.youtubeUrl)
    : null;

  // Test questions & randomized order
  const questions = activeSetId === 'setA' ? activeModule.setA : activeModule.setB;
  const bestScoreKey = `${activeModule.id}:${activeSetId}`;
  const sessionKey = `${activeModule.id}:${activeSetId}:${quizMode}`;

  // Ensure every session starts with a randomized question order persisted in localStorage
  useEffect(() => {
    if (questions.length === 0) return;
    setQuestionOrderBySet((prev) => {
      if (isValidPermutation(prev[sessionKey], questions.length)) {
        return prev;
      }
      const generated = createShuffledIndices(questions.length);
      const nextOrders = { ...prev, [sessionKey]: generated };
      saveLocalDraftStore(storageScopeKey, {
        answersBySet,
        submittedBySet,
        recordedPracticeRuns,
        currentIndexBySet,
        questionOrderBySet: nextOrders,
      });
      return nextOrders;
    });
  }, [
    answersBySet,
    currentIndexBySet,
    questions.length,
    recordedPracticeRuns,
    sessionKey,
    storageScopeKey,
    submittedBySet,
  ]);

  const activeOrderIndices = useMemo(() => {
    const stored = questionOrderBySet[sessionKey];
    if (isValidPermutation(stored, questions.length)) {
      return stored;
    }
    return Array.from({ length: questions.length }, (_, idx) => idx);
  }, [questionOrderBySet, questions.length, sessionKey]);

  const orderedQuestions = useMemo(
    () =>
      activeOrderIndices.map((canonicalIdx, displayIdx) => ({
        q: questions[canonicalIdx],
        canonicalIdx,
        displayIdx,
      })),
    [activeOrderIndices, questions]
  );

  const currentAnswers = answersBySet[sessionKey] ?? {};
  const isSessionSubmitted = Boolean(submittedBySet[sessionKey]);
  const requiresSignInForExam = quizMode === 'exam' && !isSignedIn;

  const answeredCount = Object.keys(currentAnswers).length;
  const correctCount = useMemo(
    () =>
      questions.reduce((acc, q) => {
        return currentAnswers[q.id] === q.correctIndex ? acc + 1 : acc;
      }, 0),
    [questions, currentAnswers]
  );

  const visibleQuestions = useMemo(() => {
    if (!onlyShowWrong || !isSessionSubmitted) {
      return orderedQuestions;
    }
    return orderedQuestions.filter(({ q }) => {
      const picked = currentAnswers[q.id];
      return picked !== undefined && picked !== q.correctIndex;
    });
  }, [orderedQuestions, onlyShowWrong, isSessionSubmitted, currentAnswers]);

  const currentIndex = currentIndexBySet[sessionKey] ?? 0;
  const safeIndex = Math.min(currentIndex, Math.max(orderedQuestions.length - 1, 0));
  const activeEntry = orderedQuestions[safeIndex];
  const activeQuestion = activeEntry?.q;
  const selectedOption = activeQuestion ? currentAnswers[activeQuestion.id] : undefined;
  // Never show correct/wrong answers or explanations until the student finishes the test/practice!
  const isRevealed = isSessionSubmitted;

  // Audio script reads the active slide clearly for signed-in students
  const audioLessonText = useMemo(() => {
    if (!activeStudySection) return '';
    const bodyText = stripInlineMarkdown(activeStudySection.body.join(' '));
    const bulletsText = activeStudySection.bullets
      ? stripInlineMarkdown(activeStudySection.bullets.join(' '))
      : '';
    const notesText = activeStudySection.notes
      ? `Instructor Notes: ${stripInlineMarkdown(activeStudySection.notes)}`
      : '';
    const pageIntro =
      safeStudyPageIndex === 0
        ? `${activeCourse.code}, ${activeCourse.title}. Module ${activeModule.romanNumeral}: ${activeModule.title}. `
        : '';
    return `${pageIntro}Slide ${safeStudyPageIndex + 1} of ${totalStudyPages}, Section ${activeStudySection.code}: ${stripInlineMarkdown(activeStudySection.title)}. ${bodyText} ${bulletsText} ${notesText}`.trim();
  }, [activeCourse, activeModule, activeStudySection, safeStudyPageIndex, totalStudyPages]);

  // Summary metrics across active course sets
  const totalCourseSets = activeCourse.modules.length * 2;
  const passedSetsCount = useMemo(() => {
    let count = 0;
    for (const mod of activeCourse.modules) {
      for (const sId of ['setA', 'setB'] as const) {
        const entry = bestScores[`${mod.id}:${sId}`];
        if (entry && entry.bestScore >= Math.ceil(entry.total * 0.7)) {
          count += 1;
        }
      }
    }
    return count;
  }, [activeCourse, bestScores]);

  const activeCourseCertificate = useMemo(
    () =>
      computeCourseCertificates({
        courses: [activeCourse],
        attempts: cloudAttempts,
        bestScores,
        studentUid,
        studentName,
        studentUsername,
        studentEmail,
      })[0],
    [activeCourse, cloudAttempts, bestScores, studentUid, studentName, studentUsername, studentEmail]
  );

  const handleDownloadActiveCertificate = async () => {
    if (!activeCourseCertificate?.earned) return;
    setDownloadingCert(true);
    try {
      await downloadCourseCertificatePdf(activeCourseCertificate);
    } finally {
      setDownloadingCert(false);
    }
  };

  const persistBestScore = (key: string, score: number, total: number) => {
    setBestScores((prev) => {
      const existing = prev[key];
      const nextScore = existing ? Math.max(existing.bestScore, score) : score;
      const next: CourseTestBestScores = {
        ...prev,
        [key]: {
          bestScore: nextScore,
          total,
          attempts: (existing?.attempts ?? 0) + 1,
        },
      };
      try {
        localStorage.setItem(SCORES_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });

    if (score >= Math.ceil(total * 0.7) && !awardedPassBonus[key]) {
      onAwardXp(150);
      playTone('milestone', false);
      setAwardedPassBonus((prev) => {
        const next = { ...prev, [key]: true };
        try {
          localStorage.setItem(AWARDED_SETS_STORAGE_KEY, JSON.stringify(next));
        } catch {
          // Ignore
        }
        return next;
      });
    }
  };

  const persistDraftNow = useCallback(
    (
      nextAnswersBySet: Record<string, Record<string, number>>,
      nextSubmittedBySet: Record<string, boolean>,
      nextRecordedPracticeRuns: Record<string, boolean>,
      nextIndexBySet: Record<string, number>,
      nextOrderBySet: Record<string, number[]>,
      options?: { syncCloudNow?: boolean; debounceCloud?: boolean }
    ) => {
      saveLocalDraftStore(storageScopeKey, {
        answersBySet: nextAnswersBySet,
        submittedBySet: nextSubmittedBySet,
        recordedPracticeRuns: nextRecordedPracticeRuns,
        currentIndexBySet: nextIndexBySet,
        questionOrderBySet: nextOrderBySet,
      });

      const sessAnswers = nextAnswersBySet[sessionKey] ?? {};
      const sessSubmitted = Boolean(nextSubmittedBySet[sessionKey]);
      const sessIndex = nextIndexBySet[sessionKey] ?? 0;
      const sessAnsweredCount = Object.keys(sessAnswers).length;
      const sessOrder = isValidPermutation(nextOrderBySet[sessionKey], questions.length)
        ? nextOrderBySet[sessionKey]
        : activeOrderIndices;

      if (viewMode === 'test' && !sessSubmitted && sessAnsweredCount > 0) {
        saveActiveTestResume({
          courseId: activeCourse.id,
          moduleId: activeModule.id,
          setId: activeSetId,
          quizMode,
          currentIndex: sessIndex,
          updatedAt: Date.now(),
        });
      } else if (sessSubmitted) {
        clearActiveTestResume();
      }

      if (!studentUid) return;

      const encodedAnswers = questions.map((q) => {
        const val = sessAnswers[q.id];
        return typeof val === 'number' && val >= 0 && val <= 3 ? val : -1;
      });

      const flushCloud = () => {
        setAutoSaveState('saving');
        void saveTestDraftToCloud({
          uid: studentUid,
          courseId: activeCourse.id,
          moduleId: activeModule.id,
          setId: activeSetId,
          quizMode,
          currentIndex: sessIndex,
          answers: encodedAnswers,
          questionOrder: sessOrder,
          submitted: sessSubmitted,
        }).then(() => {
          setAutoSaveState('saved');
        });
      };

      if (options?.syncCloudNow) {
        if (navSaveTimerRef.current) {
          window.clearTimeout(navSaveTimerRef.current);
          navSaveTimerRef.current = null;
        }
        flushCloud();
      } else if (options?.debounceCloud) {
        if (navSaveTimerRef.current) {
          window.clearTimeout(navSaveTimerRef.current);
        }
        navSaveTimerRef.current = window.setTimeout(flushCloud, 450);
      }
    },
    [
      activeCourse.id,
      activeModule.id,
      activeOrderIndices,
      activeSetId,
      questions,
      quizMode,
      sessionKey,
      storageScopeKey,
      studentUid,
      viewMode,
    ]
  );

  useEffect(() => {
    return () => {
      if (navSaveTimerRef.current) {
        window.clearTimeout(navSaveTimerRef.current);
      }
    };
  }, []);

  const setCurrentIndexForSession = useCallback(
    (nextIndexOrUpdater: number | ((prev: number) => number)) => {
      setCurrentIndexBySet((prev) => {
        const cur = prev[sessionKey] ?? 0;
        const resolved =
          typeof nextIndexOrUpdater === 'function'
            ? nextIndexOrUpdater(cur)
            : nextIndexOrUpdater;
        const clamped = Math.max(0, Math.min(resolved, Math.max(orderedQuestions.length - 1, 0)));
        const nextMap = { ...prev, [sessionKey]: clamped };
        persistDraftNow(
          answersBySet,
          submittedBySet,
          recordedPracticeRuns,
          nextMap,
          questionOrderBySet,
          { debounceCloud: true }
        );
        return nextMap;
      });
    },
    [
      answersBySet,
      orderedQuestions.length,
      persistDraftNow,
      questionOrderBySet,
      recordedPracticeRuns,
      sessionKey,
      submittedBySet,
    ]
  );

  const handleSelectOption = (optionIndex: number) => {
    if (!activeQuestion) return;
    if (quizMode === 'exam' && !isSignedIn) {
      onOpenAuth();
      return;
    }
    // Lock only after the test/practice has been submitted/finished
    if (isSessionSubmitted) {
      return;
    }

    const updatedAnswers = {
      ...currentAnswers,
      [activeQuestion.id]: optionIndex,
    };
    const nextAnswersBySet = {
      ...answersBySet,
      [sessionKey]: updatedAnswers,
    };
    const nextIndices = {
      ...currentIndexBySet,
      [sessionKey]: safeIndex,
    };

    setAnswersBySet(nextAnswersBySet);
    playTone('click', false);

    persistDraftNow(
      nextAnswersBySet,
      submittedBySet,
      recordedPracticeRuns,
      nextIndices,
      questionOrderBySet,
      { syncCloudNow: true }
    );
  };

  const handleFinishSession = () => {
    if (quizMode === 'exam' && !isSignedIn) {
      onOpenAuth('signin');
      return;
    }
    if (isSessionSubmitted) return;

    const nextSubmittedBySet = { ...submittedBySet, [sessionKey]: true };
    const nextIndices = { ...currentIndexBySet, [sessionKey]: 0 };
    setSubmittedBySet(nextSubmittedBySet);
    setCurrentIndexBySet(nextIndices);
    setOnlyShowWrong(false);

    const score = questions.reduce(
      (acc, q) => (currentAnswers[q.id] === q.correctIndex ? acc + 1 : acc),
      0
    );
    const passed = score >= Math.ceil(questions.length * 0.7);
    playTone(passed ? 'milestone' : 'click', false);

    let nextRecorded = recordedPracticeRuns;

    if (isSignedIn) {
      let newXp = 0;
      const nextXpFlags: Record<string, boolean> = {};
      for (const q of questions) {
        const k = `${bestScoreKey}:${quizMode}:${q.id}`;
        if (currentAnswers[q.id] === q.correctIndex && !xpAwardedThisSession[k]) {
          newXp += 10;
          nextXpFlags[k] = true;
        }
      }
      if (newXp > 0) {
        onAwardXp(newXp);
        setXpAwardedThisSession((prev) => ({ ...prev, ...nextXpFlags }));
      }

      if (quizMode === 'exam') {
        persistBestScore(bestScoreKey, score, questions.length);
        onTestSubmitted?.({
          courseCode: activeCourse.code,
          courseTitle: activeCourse.title,
          moduleId: activeModule.id,
          moduleTitle: `Module ${activeModule.romanNumeral}: ${activeModule.title}`,
          setId: activeSetId,
          mode: 'exam',
          score,
          total: questions.length,
          passed,
        });
      } else if (!recordedPracticeRuns[sessionKey]) {
        nextRecorded = { ...recordedPracticeRuns, [sessionKey]: true };
        setRecordedPracticeRuns(nextRecorded);
        onTestSubmitted?.({
          courseCode: activeCourse.code,
          courseTitle: activeCourse.title,
          moduleId: activeModule.id,
          moduleTitle: `Module ${activeModule.romanNumeral}: ${activeModule.title}`,
          setId: activeSetId,
          mode: 'practice',
          score,
          total: questions.length,
          passed,
        });
      }
    }

    persistDraftNow(
      answersBySet,
      nextSubmittedBySet,
      nextRecorded,
      nextIndices,
      questionOrderBySet,
      { syncCloudNow: true }
    );
  };

  const handleResetSet = () => {
    const freshOrder = createShuffledIndices(questions.length);
    const nextAnswers = { ...answersBySet, [sessionKey]: {} };
    const nextSubmitted = { ...submittedBySet, [sessionKey]: false };
    const nextRecorded = { ...recordedPracticeRuns, [sessionKey]: false };
    const nextIndices = { ...currentIndexBySet, [sessionKey]: 0 };
    const nextOrders = { ...questionOrderBySet, [sessionKey]: freshOrder };

    setAnswersBySet(nextAnswers);
    setSubmittedBySet(nextSubmitted);
    setRecordedPracticeRuns(nextRecorded);
    setCurrentIndexBySet(nextIndices);
    setQuestionOrderBySet(nextOrders);
    setOnlyShowWrong(false);
    setAutoSaveState('idle');

    saveLocalDraftStore(storageScopeKey, {
      answersBySet: nextAnswers,
      submittedBySet: nextSubmitted,
      recordedPracticeRuns: nextRecorded,
      currentIndexBySet: nextIndices,
      questionOrderBySet: nextOrders,
    });
    clearActiveTestResume();
    if (studentUid) {
      void deleteTestDraftFromCloud(studentUid, activeModule.id, activeSetId, quizMode);
    }
    playTone('click', false);
  };

  const handleSwitchCourse = (nextCourseId: CourseCatalogItem['id']) => {
    const nextCourse = getCourseById(nextCourseId);
    setSelectedCourseId(nextCourse.id);
    setSelectedModuleId(nextCourse.modules[0].id);
    setFocusedCourseView(true);
    setViewMode('study');
    setOnlyShowWrong(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExitFocusedCourse = () => {
    setFocusedCourseView(false);
    onBackToCatalog?.();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSwitchModule = (modId: string) => {
    setSelectedModuleId(modId);
    setOnlyShowWrong(false);
  };

  const handleSwitchSet = (setId: CourseTestSetId) => {
    setActiveSetId(setId);
    setViewMode('test');
    setOnlyShowWrong(false);
  };

  const handleSwitchQuizMode = (nextMode: QuizMode) => {
    setQuizMode(nextMode);
    setOnlyShowWrong(false);
  };

  const showResultsSummary = !requiresSignInForExam && isSessionSubmitted;

  const currentBest = bestScores[bestScoreKey];
  const passThreshold = Math.ceil(questions.length * 0.7);
  const moduleGridCols =
    activeCourse.modules.length === 1
      ? 'lg:grid-cols-1 max-w-xl'
      : activeCourse.modules.length <= 3
      ? 'lg:grid-cols-3'
      : activeCourse.modules.length === 4
      ? 'lg:grid-cols-4'
      : 'lg:grid-cols-5';

  // Find any unsubmitted saved test draft not currently active on screen
  const otherResumableDraft = useMemo(() => {
    for (const course of COURSES_CATALOG) {
      if (focusedCourseView && course.id !== activeCourse.id) continue;
      for (const mod of course.modules) {
        for (const sId of ['setA', 'setB'] as const) {
          for (const mode of ['exam', 'practice'] as const) {
            const key = `${mod.id}:${sId}:${mode}`;
            if (viewMode === 'test' && key === sessionKey) continue;
            if (submittedBySet[key]) continue;
            const ans = answersBySet[key];
            const count = ans ? Object.keys(ans).length : 0;
            const qs = sId === 'setA' ? mod.setA : mod.setB;
            if (count > 0 && count <= qs.length) {
              return {
                courseId: course.id,
                courseCode: course.code,
                moduleId: mod.id,
                moduleRoman: mod.romanNumeral,
                setId: sId,
                mode,
                answeredCount: count,
                total: qs.length,
                questionIndex: currentIndexBySet[key] ?? 0,
              };
            }
          }
        }
      }
    }
    return null;
  }, [activeCourse.id, answersBySet, currentIndexBySet, focusedCourseView, sessionKey, submittedBySet, viewMode]);

  return (
    <div className="space-y-8">
      {otherResumableDraft && (
        <div className="rounded-xl border border-emerald-500/45 bg-emerald-500/10 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-sm">
          <div className="flex items-center gap-2 text-slate-800 dark:text-slate-100">
            <CloudCheck className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>
              <strong>Saved progress found:</strong> {otherResumableDraft.courseCode} · Module{' '}
              {otherResumableDraft.moduleRoman} ({otherResumableDraft.setId === 'setA' ? 'Set A' : 'Set B'}{' '}
              {otherResumableDraft.mode === 'exam' ? 'Test' : 'Practice'} —{' '}
              {otherResumableDraft.answeredCount}/{otherResumableDraft.total} answered, Q
              {otherResumableDraft.questionIndex + 1})
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              setSelectedCourseId(otherResumableDraft.courseId);
              setSelectedModuleId(otherResumableDraft.moduleId);
              setActiveSetId(otherResumableDraft.setId);
              setQuizMode(otherResumableDraft.mode);
              setViewMode('test');
              setFocusedCourseView(true);
              setOnlyShowWrong(false);
            }}
            className="min-h-10 px-4 py-2 rounded-lg bg-emerald-500 text-slate-950 font-bold hover:bg-emerald-400 transition-colors shrink-0"
          >
            Resume Where I Stopped
          </button>
        </div>
      )}

      {/* Course Catalog Picker (shown ONLY when no course is currently picked or user clicked All Courses) */}
      {!focusedCourseView ? (
        <section className="rounded-2xl border-2 border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-5 sm:p-7 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="space-y-1">
              <p className="text-xs font-extrabold text-emerald-700 dark:text-emerald-400">
                Academy Course Catalog · {COURSES_CATALOG.length} Courses · More Coming Soon
              </p>
              <h1 className="text-xl sm:text-2xl font-extrabold font-display tracking-tight">
                Pick a Course to Start Learning
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                Once you pick a course, we take you straight inside it without distractions.
              </p>
            </div>
            <span className="text-xs font-mono font-bold text-slate-500 dark:text-slate-400 tabular-nums">
              {TOTAL_ACADEMY_QUESTIONS.toLocaleString()} Practice &amp; Exam Questions
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {COURSES_CATALOG.map((course) => (
              <button
                key={course.id}
                type="button"
                onClick={() => handleSwitchCourse(course.id)}
                className="text-left p-4 sm:p-5 rounded-2xl border-2 border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#080D0B] hover:border-emerald-500 hover:-translate-y-0.5 transition-all min-h-11 flex flex-col justify-between gap-3"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-1 text-xs">
                    <span className="font-bold text-emerald-700 dark:text-emerald-400">
                      {course.code}
                      {course.isOpenSource ? ' · Open Source' : ''}
                    </span>
                    <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                      {course.totalModules} Mod{course.totalModules > 1 ? 's' : ''} · {course.totalQuestions} Qs
                    </span>
                  </div>
                  <p className="text-base font-extrabold font-display leading-snug text-slate-950 dark:text-white">
                    {course.title}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {course.audienceNote}
                  </p>
                </div>
                <div className="flex items-center justify-between gap-2 pt-1">
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-700 dark:text-emerald-400">
                    <span>Open Course</span>
                    <ChevronRight className="w-4 h-4" />
                  </span>
                  {(() => {
                    const cardPrice = pricingMap[course.id];
                    const isCardPaid =
                      Boolean(paidCourseIds?.has(course.id)) || isGuestPaidForCourse(course.id);
                    if (cardPrice?.isFree) {
                      return (
                        <span className="px-2 py-0.5 rounded-md bg-emerald-500/15 text-[#1B5E20] dark:text-emerald-300 text-[11px] font-extrabold uppercase tracking-wide">
                          FREE
                        </span>
                      );
                    }
                    return (
                      <span className="text-xs font-mono font-bold text-[#1B5E20] dark:text-emerald-300 tabular-nums">
                        {isCardPaid
                          ? 'Paid'
                          : formatNairaAmount(cardPrice.fullTuitionNaira)}
                      </span>
                    );
                  })()}
                </div>
              </button>
            ))}
          </div>
        </section>
      ) : (
        <>
          {/* Clean Back-to-Catalog Bar (No other courses shown while learning) */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleExitFocusedCourse}
              className="min-h-10 px-3.5 py-2 rounded-xl border-2 border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200 hover:border-emerald-500 transition-colors inline-flex items-center gap-1.5"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>All Courses</span>
            </button>
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
              {activeCourse.code} · {activeCourse.modules.length} Module
              {activeCourse.modules.length > 1 ? 's' : ''} · {totalStudyPages} Slides per Lesson
            </span>
          </div>

          {/* Active Course Header & Module Selector */}
          <section className="rounded-2xl border-2 border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-5 sm:p-6 md:p-7 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-1.5 max-w-3xl">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-bold text-emerald-700 dark:text-emerald-400">
                    {activeCourse.code} ·{' '}
                    {activeCourse.recommendedLabel ?? activeCourse.trackLabel}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeCourse.totalModules} Modules</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">
                    {activeCourse.totalQuestions} Practice &amp; Exam Questions
                  </span>
                </div>
                <h1 className="text-xl sm:text-2xl lg:text-[1.75rem] font-extrabold font-display tracking-tight">
                  {activeCourse.title}
                </h1>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {activeCourse.subtitle}
                </p>
              </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <div className="flex items-center gap-6 border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] rounded-xl px-5 py-3.5">
              <div>
                <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  Sets Passed
                </p>
                <p className="text-xl font-bold font-display tabular-nums text-emerald-600 dark:text-emerald-400">
                  {passedSetsCount} / {totalCourseSets}
                </p>
              </div>
              <div className="h-8 w-px bg-slate-200 dark:bg-slate-800" />
              <div>
                <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  Academy XP
                </p>
                <p className="text-xl font-bold font-display tabular-nums">
                  {totalXp.toLocaleString()}
                </p>
              </div>
            </div>

            {isCourseFree ? (
              <span className="min-h-11 px-4 py-2.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 text-[#1B5E20] dark:text-emerald-300 text-xs font-extrabold inline-flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                <span>Free Course · Open Access</span>
              </span>
            ) : (
              onOpenCheckout && (
                <button
                  type="button"
                  onClick={() => onOpenCheckout(activeCourse.id)}
                  className="min-h-11 px-4 py-2.5 rounded-xl bg-[#2E7D32] hover:bg-[#1B5E20] dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-slate-950 text-xs font-extrabold inline-flex items-center gap-2 shadow-sm transition-colors"
                >
                  <CreditCard className="w-4 h-4" />
                  <span>
                    {isPaidForActive
                      ? 'Tuition Paid (View Receipt)'
                      : `Pay Tuition · ${formatNairaAmount(activePricing.fullTuitionNaira)}`}
                  </span>
                </button>
              )
            )}
          </div>
        </div>

        {isActiveGuestPaid && !isSignedIn && (
          <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3.5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs sm:text-sm font-extrabold text-emerald-900 dark:text-emerald-200">
                  Guest Tuition Verified &middot; Full Slides Unlocked
                </p>
                <p className="text-[11px] sm:text-xs text-slate-700 dark:text-slate-300">
                  Create or sign in with your payment email to permanently save your XP, take graded exams, and earn your PDF certificate.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onOpenAuth('signup')}
              className="min-h-9 px-3.5 py-1.5 rounded-lg bg-[#2E7D32] dark:bg-emerald-500 text-white dark:text-slate-950 text-xs font-bold hover:bg-[#1B5E20] dark:hover:bg-emerald-400 transition-colors inline-flex items-center gap-1.5 shrink-0"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Create Account / Sign In</span>
            </button>
          </div>
        )}

        {activeCourseCertificate?.earned && (
          <div className="rounded-xl border border-[#81C784] dark:border-emerald-700/60 bg-[#E8F5E9] dark:bg-emerald-950/35 px-4 py-3.5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-start gap-2.5">
              <Award
                className="w-5 h-5 text-[#2E7D32] dark:text-emerald-400 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <p className="text-xs sm:text-sm font-extrabold text-[#132A16] dark:text-emerald-200">
                  Course Completed &middot; Official PDF Certificate Ready
                </p>
                <p className="text-[11px] sm:text-xs text-[#4B6650] dark:text-slate-300 tabular-nums">
                  {activeCourseCertificate.modulesPassed}/{activeCourseCertificate.totalModules}{' '}
                  modules passed &middot; Average Score {activeCourseCertificate.averageScorePct}% &middot;{' '}
                  <span className="font-mono">{activeCourseCertificate.certificateId}</span>
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setCertModalOpen(true)}
                className="min-h-9 px-3.5 py-1.5 rounded-lg border border-[#81C784] dark:border-emerald-700 bg-white dark:bg-[#080D0B] text-xs font-bold text-[#1B5E20] dark:text-emerald-200 hover:border-[#2E7D32] transition-colors inline-flex items-center gap-1.5"
              >
                <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Preview Certificate</span>
              </button>
              <button
                type="button"
                disabled={downloadingCert}
                onClick={() => void handleDownloadActiveCertificate()}
                className="min-h-9 px-3.5 py-1.5 rounded-lg bg-[#2E7D32] dark:bg-emerald-500 text-white dark:text-slate-950 text-xs font-bold hover:bg-[#1B5E20] dark:hover:bg-emerald-400 transition-colors inline-flex items-center gap-1.5 disabled:opacity-60"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{downloadingCert ? 'Generating PDF...' : 'Download PDF'}</span>
              </button>
            </div>
          </div>
        )}

        {/* Module Selector Grid */}
        <div className={`grid grid-cols-1 sm:grid-cols-2 ${moduleGridCols} gap-3 pt-1`}>
          {activeCourse.modules.map((mod) => {
            const active = mod.id === activeModule.id;
            const bestA = bestScores[`${mod.id}:setA`];
            const bestB = bestScores[`${mod.id}:setB`];
            const hasVideo = Boolean(moduleVideos[mod.id]);
            const modSlideCount = buildModuleLessonSlides(activeCourse, mod).length;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => handleSwitchModule(mod.id)}
                className={`text-left p-4 rounded-xl border transition-colors min-h-11 flex flex-col justify-between gap-2.5 ${
                  active
                    ? 'border-emerald-500 bg-emerald-500/10 dark:bg-emerald-500/12'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#080D0B] hover:border-emerald-500/50'
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                      Module {mod.romanNumeral}
                    </span>
                    <span className="tabular-nums font-mono flex items-center gap-1.5">
                      {hasVideo && (
                        <PlaySquare className="w-3.5 h-3.5 text-emerald-500" aria-label="Has class video" />
                      )}
                      <span>{modSlideCount} slides</span>
                    </span>
                  </div>
                  <p className="text-sm font-extrabold font-display leading-snug text-slate-900 dark:text-slate-100">
                    {mod.title}
                  </p>
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 tabular-nums border-t border-slate-200/80 dark:border-slate-800/80 pt-2">
                  <span>Set A: {bestA ? `${bestA.bestScore}/50` : '0/50'}</span>
                  <span>Set B: {bestB ? `${bestB.bestScore}/50` : '0/50'}</span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Active Module Workspace */}
      <section className="rounded-2xl border-2 border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#0B110F] p-5 sm:p-6 md:p-7 space-y-6">
        {/* Module Title + Mode Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800/80 pb-5">
          <div className="space-y-1">
            <p className="text-xs font-extrabold text-emerald-700 dark:text-emerald-400">
              {activeCourse.code} · Module {activeModule.romanNumeral} · {totalStudyPages} Slides
            </p>
            <h2 className="text-xl sm:text-2xl font-extrabold font-display tracking-tight">
              {activeModule.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              {activeModule.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setViewMode('study');
                clearActiveTestResume();
              }}
              className={`min-h-10 px-3.5 py-2 rounded-xl text-xs font-bold transition-colors flex items-center gap-2 ${
                viewMode === 'study'
                  ? 'bg-emerald-500 text-slate-950'
                  : 'border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] hover:border-emerald-500/60'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>
                {canAccessCourseSlides ? `Lesson Slides (${totalStudyPages})` : 'Slide 1 Preview'}
              </span>
            </button>
            <button
              type="button"
              onClick={() => handleSwitchSet('setA')}
              className={`min-h-11 px-4 py-2 rounded-xl text-xs font-bold transition-colors flex items-center gap-2 tabular-nums ${
                viewMode === 'test' && activeSetId === 'setA'
                  ? 'bg-emerald-500 text-slate-950'
                  : 'border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] hover:border-emerald-500/60'
              }`}
            >
              <ClipboardCheck className="w-4 h-4" />
              <span>Set A (50 Qs)</span>
            </button>
            <button
              type="button"
              onClick={() => handleSwitchSet('setB')}
              className={`min-h-11 px-4 py-2 rounded-xl text-xs font-bold transition-colors flex items-center gap-2 tabular-nums ${
                viewMode === 'test' && activeSetId === 'setB'
                  ? 'bg-emerald-500 text-slate-950'
                  : 'border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] hover:border-emerald-500/60'
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              <span>Set B (50 Qs)</span>
            </button>
            {activeCourse.id === 'course01' && (
              <button
                type="button"
                onClick={() => {
                  setViewMode('computers');
                  clearActiveTestResume();
                }}
                className={`min-h-11 px-4 py-2 rounded-xl text-xs font-bold transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 ${
                  viewMode === 'computers'
                    ? 'bg-emerald-500 text-slate-950'
                    : 'border border-emerald-500/50 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/20'
                }`}
              >
                <Laptop className="w-4 h-4" />
                <span>Computer Basics (16 Steps)</span>
              </button>
            )}
            {activeCourse.id === 'course02' && (
              <button
                type="button"
                onClick={() => {
                  setViewMode('rwd');
                  clearActiveTestResume();
                }}
                className={`min-h-11 px-4 py-2 rounded-xl text-xs font-bold transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 ${
                  viewMode === 'rwd'
                    ? 'bg-emerald-500 text-slate-950'
                    : 'border border-emerald-500/50 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/20'
                }`}
              >
                <Code2 className="w-4 h-4" />
                <span>20 RWD Coding Challenges</span>
              </button>
            )}
            {activeCourse.id === 'course06' && (
              <button
                type="button"
                onClick={() => {
                  setViewMode('excel');
                  clearActiveTestResume();
                }}
                className={`min-h-11 px-4 py-2 rounded-xl text-xs font-bold transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 ${
                  viewMode === 'excel'
                    ? 'bg-emerald-500 text-slate-950'
                    : 'border border-emerald-500/50 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/20'
                }`}
              >
                <Table2 className="w-4 h-4" />
                <span>Interactive Formula Lab</span>
              </button>
            )}
            {activeCourse.id === 'course07' && (
              <button
                type="button"
                onClick={() => {
                  setViewMode('cyber');
                  clearActiveTestResume();
                }}
                className={`min-h-11 px-4 py-2 rounded-xl text-xs font-bold transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 ${
                  viewMode === 'cyber'
                    ? 'bg-emerald-500 text-slate-950'
                    : 'border border-emerald-500/50 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/20'
                }`}
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Cyber Defense Lab (6 Missions)</span>
              </button>
            )}
            {activeCourse.id === 'course08' && (
              <button
                type="button"
                onClick={() => {
                  setViewMode('ads');
                  clearActiveTestResume();
                }}
                className={`min-h-11 px-4 py-2 rounded-xl text-xs font-bold transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 ${
                  viewMode === 'ads'
                    ? 'bg-emerald-500 text-slate-950'
                    : 'border border-emerald-500/50 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/20'
                }`}
              >
                <Target className="w-4 h-4" />
                <span>Ads Campaign Studio (16 Projects)</span>
              </button>
            )}
            {activeCourse.id === 'course09' && (
              <button
                type="button"
                onClick={() => {
                  setViewMode('video');
                  clearActiveTestResume();
                }}
                className={`min-h-11 px-4 py-2 rounded-xl text-xs font-bold transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 ${
                  viewMode === 'video'
                    ? 'bg-emerald-500 text-slate-950'
                    : 'border border-emerald-500/50 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/20'
                }`}
              >
                <Film className="w-4 h-4" />
                <span>CapCut Video Studio (16 Projects)</span>
              </button>
            )}
          </div>
        </div>

        {/* INTERACTIVE COMPUTERS -> COMPUTER BASICS (16 STEPS) */}
        {activeCourse.id === 'course01' && viewMode === 'computers' && (
          <ComputerBasicsStudioView
            studentUid={studentUid}
            isSignedIn={isSignedIn}
            onAwardXp={onAwardXp}
            onOpenAuth={onOpenAuth}
            onActiveStepChange={(stepLabel) =>
              onStudyModuleChange?.(
                'COURSE 01 · COMPUTERS',
                activeCourse.title,
                stepLabel
              )
            }
          />
        )}

        {/* INTERACTIVE RESPONSIVE WEB DESIGN CODING STUDIO (20 CLASSES & 5 PROJECTS) */}
        {activeCourse.id === 'course02' && viewMode === 'rwd' && (
          <RwdStudioView
            studentUid={studentUid}
            isSignedIn={isSignedIn}
            onAwardXp={onAwardXp}
            onOpenAuth={onOpenAuth}
            onActiveClassChange={(classLabel) =>
              onStudyModuleChange?.(
                'COURSE 02 · RWD STUDIO',
                activeCourse.title,
                classLabel
              )
            }
          />
        )}

        {/* INTERACTIVE EXCEL MASTERY FORMULA PLAYGROUND */}
        {activeCourse.id === 'course06' && viewMode === 'excel' && (
          <ExcelPlaygroundView
            studentUid={studentUid}
            isSignedIn={isSignedIn}
            onAwardXp={onAwardXp}
            onOpenAuth={onOpenAuth}
            onActiveLabChange={(labLabel) =>
              onStudyModuleChange?.(
                'COURSE 06 · EXCEL LAB',
                activeCourse.title,
                labLabel
              )
            }
          />
        )}

        {/* INTERACTIVE SECURITY-101 CYBER DEFENSE LAB */}
        {activeCourse.id === 'course07' && viewMode === 'cyber' && (
          <CyberSecurityLabView
            studentUid={studentUid}
            isSignedIn={isSignedIn}
            onAwardXp={onAwardXp}
            onOpenAuth={onOpenAuth}
            onActiveLabChange={(labLabel) =>
              onStudyModuleChange?.(
                'COURSE 07 · CYBER LAB',
                activeCourse.title,
                labLabel
              )
            }
          />
        )}

        {/* INTERACTIVE GOOGLE & YOUTUBE ADS STUDIO (16 PROJECTS) */}
        {activeCourse.id === 'course08' && viewMode === 'ads' && (
          <GoogleAdsStudioView
            studentUid={studentUid}
            isSignedIn={isSignedIn}
            onAwardXp={onAwardXp}
            onOpenAuth={onOpenAuth}
            onActiveProjectChange={(projectLabel) =>
              onStudyModuleChange?.(
                'COURSE 08 · GOOGLE ADS STUDIO',
                activeCourse.title,
                projectLabel
              )
            }
          />
        )}

        {/* INTERACTIVE CAPCUT VIDEO EDITING STUDIO (16 PROJECTS) */}
        {activeCourse.id === 'course09' && viewMode === 'video' && (
          <CapCutStudioView
            studentUid={studentUid}
            isSignedIn={isSignedIn}
            onAwardXp={onAwardXp}
            onOpenAuth={onOpenAuth}
            onActiveProjectChange={(projectLabel) =>
              onStudyModuleChange?.(
                'COURSE 09 · CAPCUT STUDIO',
                activeCourse.title,
                projectLabel
              )
            }
          />
        )}

        {/* CLASS READING MODE (BOLD SECTION-BY-SECTION / PAGE-BY-PAGE) */}
        {viewMode === 'study' && (
          <div className="space-y-6">
            {activeCourse.id === 'course01' && (
              <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <p className="text-xs font-bold text-emerald-700 dark:text-emerald-300">
                    Interactive Track · Computers &amp; Computer Basics (16 Steps)
                  </p>
                  <p className="text-xs text-slate-700 dark:text-slate-300">
                    Step through Hardware, Pointing Devices, ISPs, Safe Logins, Developer Tools, File Systems, Web Browsing, Review, and Quiz.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setViewMode('computers');
                    clearActiveTestResume();
                  }}
                  className="min-h-10 px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-extrabold text-xs hover:bg-emerald-400 transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
                >
                  <Laptop className="w-4 h-4" />
                  <span>Open 16-Step Track</span>
                </button>
              </div>
            )}
            {activeCourse.id === 'course02' && (
              <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <p className="text-xs font-bold text-emerald-700 dark:text-emerald-300">
                    HTML5 &amp; CSS3 Mastery Track · 320 Illustrated Slides, 20 Classes &amp; 5 Projects
                  </p>
                  <p className="text-xs text-slate-700 dark:text-slate-300">
                    Study all 80 slides per module with visual diagrams &amp; Instructor Notes, then practice real HTML5 &amp; CSS3 inside the live Intech Responsive Web Design Studio.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setViewMode('rwd');
                    clearActiveTestResume();
                  }}
                  className="min-h-10 px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-extrabold text-xs hover:bg-emerald-400 transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
                >
                  <Code2 className="w-4 h-4" />
                  <span>Open Coding Studio</span>
                </button>
              </div>
            )}
            {activeCourse.id === 'course06' && (
              <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <p className="text-xs font-bold text-emerald-700 dark:text-emerald-300">
                    Hands-On Excel Track · Live Formula Playground &amp; 6 Graded Challenges
                  </p>
                  <p className="text-xs text-slate-700 dark:text-slate-300">
                    <RichInlineText text="Test real `=SUM`, `=AVERAGE`, `=COUNTIF`, `=SUMIF`, and `=IF` formulas against live academy sheets." />
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setViewMode('excel');
                    clearActiveTestResume();
                  }}
                  className="min-h-10 px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-extrabold text-xs hover:bg-emerald-400 transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
                >
                  <Table2 className="w-4 h-4" />
                  <span>Open Excel Formula Lab</span>
                </button>
              </div>
            )}
            {activeCourse.id === 'course07' && (
              <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <p className="text-xs font-bold text-emerald-700 dark:text-emerald-300">
                    Hands-On Security-101 Lab · 6 Cyber Defense &amp; AI Guardrail Missions
                  </p>
                  <p className="text-xs text-slate-700 dark:text-slate-300">
                    Triage phishing emails, audit IAM &amp; firewall ports, fix SQLi/IDOR code, and block indirect LLM prompt injections.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setViewMode('cyber');
                    clearActiveTestResume();
                  }}
                  className="min-h-10 px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-extrabold text-xs hover:bg-emerald-400 transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Open Cyber Defense Lab</span>
                </button>
              </div>
            )}
            {activeCourse.id === 'course08' && (
              <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <p className="text-xs font-bold text-emerald-700 dark:text-emerald-300">
                    Hands-On Campaign Track · 12 Challenges &amp; 4 Full Capstone Projects
                  </p>
                  <p className="text-xs text-slate-700 dark:text-slate-300">
                    Build live Search STAGs, RSAs, GTM/GA4 Enhanced Conversions, YouTube ABCD &amp; Shorts funnels, and PMax scaling inside the Campaign Studio.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setViewMode('ads');
                    clearActiveTestResume();
                  }}
                  className="min-h-10 px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-extrabold text-xs hover:bg-emerald-400 transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
                >
                  <Target className="w-4 h-4" />
                  <span>Open Ads Campaign Studio</span>
                </button>
              </div>
            )}
            {activeCourse.id === 'course09' && (
              <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <p className="text-xs font-bold text-emerald-700 dark:text-emerald-300">
                    Hands-On Editing Track · 12 Challenges &amp; 4 Commercial CapCut Projects
                  </p>
                  <p className="text-xs text-slate-700 dark:text-slate-300">
                    Practice 9:16 Safe Zones, 60fps slow-mo math, -14 LUFS loudness leveling, Rec.709 LUT color grading &amp; viral ad hooks in the CapCut Studio.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setViewMode('video');
                    clearActiveTestResume();
                  }}
                  className="min-h-10 px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-extrabold text-xs hover:bg-emerald-400 transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
                >
                  <Film className="w-4 h-4" />
                  <span>Open CapCut Video Studio</span>
                </button>
              </div>
            )}

            {canAccessCourseSlides ? (
              <LessonAudioPlayer
                title={`Module ${activeModule.romanNumeral} · Slide ${safeStudyPageIndex + 1}: ${stripInlineMarkdown(activeStudySection?.title ?? activeModule.title)}`}
                text={audioLessonText}
              />
            ) : (
              <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <Lock className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="text-sm font-bold font-display text-slate-900 dark:text-slate-100">
                      Slide 1 Preview · Pay tuition to unlock all {totalStudyPages} full slides
                    </p>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                      Complete Paystack tuition ({formatNairaAmount(activePricing.fullTuitionNaira)} full or 50% deposit) to unlock all {totalStudyPages} lesson slides, built-in audio, class videos, and certification.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onOpenCheckout ? onOpenCheckout(activeCourse.id) : onOpenAuth('signup')
                  }
                  className="w-full sm:w-auto min-h-11 px-5 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs hover:bg-emerald-400 transition-colors shrink-0 inline-flex items-center justify-center gap-2"
                >
                  <CreditCard className="w-4 h-4" />
                  <span>Pay Tuition &middot; {formatNairaAmount(activePricing.fullTuitionNaira)}</span>
                </button>
              </div>
            )}

            {/* Embedded Admin YouTube Video Lesson (when posted for this module) */}
            {activeModuleVideo && activeModuleEmbedUrl && (
              <div className="rounded-2xl border-2 border-emerald-500/35 bg-slate-50 dark:bg-[#080D0B] p-4 sm:p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <PlaySquare className="w-5 h-5 text-emerald-500 shrink-0" />
                    <div>
                      <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                        Class Video Lesson · Module {activeModule.romanNumeral}
                      </p>
                      <h3 className="text-sm sm:text-base font-extrabold font-display text-slate-900 dark:text-slate-100">
                        {activeModuleVideo.videoTitle || activeModule.title}
                      </h3>
                    </div>
                  </div>
                </div>

                {canAccessCourseSlides ? (
                  <div className="aspect-video w-full rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-black">
                    <iframe
                      src={activeModuleEmbedUrl}
                      title={activeModuleVideo.videoTitle || `${activeModule.title} Video`}
                      className="w-full h-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      referrerPolicy="strict-origin-when-cross-origin"
                    />
                  </div>
                ) : (
                  <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-5 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                      <Lock className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>
                        A class video lesson is included with this course. Unlock tuition to watch.
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        onOpenCheckout ? onOpenCheckout(activeCourse.id) : onOpenAuth('signup')
                      }
                      className="min-h-10 px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 text-xs font-bold hover:bg-emerald-400 transition-colors"
                    >
                      Unlock Course ({formatNairaAmount(activePricing.fullTuitionNaira)})
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Compact Expandable Learning Objectives */}
            <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 overflow-hidden">
              <button
                type="button"
                onClick={() => setShowObjectives((prev) => !prev)}
                className="w-full px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-emerald-500/10 transition-colors min-h-11"
              >
                <span className="text-xs sm:text-sm font-bold font-display text-emerald-700 dark:text-emerald-300">
                  Module {activeModule.romanNumeral} Learning Objectives ({activeModule.learningObjectives.length})
                </span>
                {showObjectives ? (
                  <ChevronUp className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                )}
              </button>
              {showObjectives && (
                <ul className="px-4 sm:px-5 pb-4 pt-1 grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 border-t border-emerald-500/20">
                  {activeModule.learningObjectives.map((obj, idx) => (
                    <li key={idx} className="flex items-start gap-2 pt-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>
                        <RichInlineText text={obj} />
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Slide-by-Slide Stepper Bar & Progress */}
            <div className="rounded-2xl border-2 border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-[#080D0B] p-4 sm:p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <p className="text-xs sm:text-sm font-extrabold text-emerald-700 dark:text-emerald-400 tabular-nums">
                    Slide {safeStudyPageIndex + 1} of {totalStudyPages} · Section {activeStudySection?.code}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                    {activeStudySection ? (
                      <RichInlineText text={activeStudySection.title} />
                    ) : null}
                  </p>
                </div>

                <span className="text-xs sm:text-sm font-mono font-bold text-slate-700 dark:text-slate-200 tabular-nums">
                  {Math.round(((safeStudyPageIndex + 1) / Math.max(1, totalStudyPages)) * 100)}% complete
                </span>
              </div>

              <div className="h-2.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                <div
                  style={{
                    width: `${Math.round(((safeStudyPageIndex + 1) / Math.max(1, totalStudyPages)) * 100)}%`,
                  }}
                  className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                />
              </div>

              {/* Slide Range Tabs for deep modules (>25 slides) */}
              {totalStudyPages > 25 && (
                <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                  <span className="text-[11px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400 mr-1">
                    Slides Range:
                  </span>
                  {Array.from({ length: totalSlideGroups }, (_, gIdx) => {
                    const rangeStart = gIdx * SLIDE_CHUNK_SIZE + 1;
                    const rangeEnd = Math.min(totalStudyPages, (gIdx + 1) * SLIDE_CHUNK_SIZE);
                    const isSelectedGroup = gIdx === clampedDisplayedGroup;
                    const containsActiveSlide = gIdx === activeSlideGroup;
                    return (
                      <button
                        key={gIdx}
                        type="button"
                        onClick={() =>
                          setBrowseSlideGroup({ moduleId: activeModule.id, groupIndex: gIdx })
                        }
                        className={`min-h-8 px-2.5 py-1 rounded-lg border text-xs font-bold tabular-nums transition-colors ${
                          isSelectedGroup
                            ? 'border-emerald-600 bg-emerald-500 text-slate-950'
                            : containsActiveSlide
                            ? 'border-emerald-500/60 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                            : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] text-slate-600 dark:text-slate-300 hover:border-emerald-500'
                        }`}
                      >
                        {rangeStart}–{rangeEnd}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Compact Number Stepper (shows 20 slides per range tab) */}
              <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5">
                {lessonSlides.slice(stepperStartIdx, stepperEndIdx).map((sec, offset) => {
                  const idx = stepperStartIdx + offset;
                  const isActivePage = idx === safeStudyPageIndex;
                  const isLockedPage = !canAccessCourseSlides && idx > 0;
                  return (
                    <button
                      key={`${sec.code}-${idx}`}
                      type="button"
                      title={stripInlineMarkdown(sec.title)}
                      onClick={() => handleSetStudyPage(idx)}
                      className={`min-h-10 px-2 py-1.5 rounded-xl border-2 text-xs font-extrabold transition-colors flex items-center justify-center gap-1 tabular-nums ${
                        isActivePage
                          ? 'border-emerald-600 bg-emerald-500 text-slate-950'
                          : isLockedPage
                          ? 'border-slate-200 dark:border-slate-800/80 bg-white/60 dark:bg-[#0B110F]/60 text-slate-400 dark:text-slate-500'
                          : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] text-slate-700 dark:text-slate-200 hover:border-emerald-500'
                      }`}
                    >
                      {isLockedPage && <Lock className="w-3 h-3 shrink-0" />}
                      <span>{idx + 1}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Slide Content Card — Balanced Lesson Reader */}
            {activeStudySection && (
              <article
                key={`${activeModule.id}-${safeStudyPageIndex}`}
                className="rounded-2xl border-2 border-slate-200 dark:border-slate-800 bg-white dark:bg-[#080D0B] p-5 sm:p-7 md:p-8 space-y-5 shadow-sm"
              >
                <div className="space-y-1.5 border-b border-slate-200 dark:border-slate-800 pb-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">
                    <span>SLIDE {safeStudyPageIndex + 1} / {totalStudyPages}</span>
                    <span aria-hidden="true">·</span>
                    <span>SECTION {activeStudySection.code}</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extrabold font-display tracking-tight text-slate-950 dark:text-white leading-snug">
                    <RichInlineText text={activeStudySection.title} inheritBoldColor />
                  </h3>
                </div>

                <div className="space-y-4 max-w-4xl">
                  {activeStudySection.body.map((para, pIdx) => (
                    <p
                      key={pIdx}
                      className="text-sm sm:text-base text-slate-800 dark:text-slate-100 leading-relaxed"
                    >
                      <RichInlineText text={para} />
                    </p>
                  ))}
                </div>

                {activeStudySection.visual && (
                  <SlideVisualDiagram visual={activeStudySection.visual} />
                )}

                {activeStudySection.notes && (
                  <div className="rounded-xl border border-[#A5D6A7] dark:border-emerald-800/70 bg-[#E8F5E9]/70 dark:bg-emerald-950/35 p-4 sm:p-5 space-y-2.5 max-w-4xl">
                    <p className="text-xs font-extrabold uppercase tracking-wide text-[#1B5E20] dark:text-emerald-300 flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 shrink-0" />
                      <span>Instructor Explanation &amp; Further Notes</span>
                    </p>
                    <div className="space-y-2.5">
                      {activeStudySection.notes.split(/\n\n+/).map((notePara, nIdx) => (
                        <p
                          key={nIdx}
                          className="text-sm text-[#132A16] dark:text-emerald-100 leading-relaxed"
                        >
                          <RichInlineText text={notePara} />
                        </p>
                      ))}
                    </div>
                  </div>
                )}

                {activeStudySection.bullets && activeStudySection.bullets.length > 0 && (
                  <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0B110F] p-4 sm:p-5 space-y-3 max-w-4xl">
                    <p className="text-xs font-extrabold text-emerald-700 dark:text-emerald-400">
                      Key Points to Remember
                    </p>
                    <ul className="space-y-2.5 text-sm sm:text-[15px] text-slate-800 dark:text-slate-100">
                      {activeStudySection.bullets.map((b, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2.5 leading-relaxed">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-1" />
                          <span>
                            <RichInlineText text={b} />
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {activeStudySection.table && (
                  <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                    <table className="w-full text-left border-collapse text-xs sm:text-sm">
                      <thead className="bg-slate-100 dark:bg-[#0B110F]">
                        <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100">
                          {activeStudySection.table.headers.map((h) => (
                            <th key={h} className="py-3 px-4 font-bold font-display">
                              <RichInlineText text={h} inheritBoldColor />
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200/80 dark:divide-slate-800/80">
                        {activeStudySection.table.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="bg-white dark:bg-[#080D0B]">
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`py-3 px-4 ${
                                  cIdx === 0
                                    ? 'font-bold text-slate-950 dark:text-white'
                                    : 'text-slate-700 dark:text-slate-300'
                                }`}
                              >
                                <RichInlineText text={cell} inheritBoldColor={cIdx === 0} />
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {/* Prominent Slide-by-Slide Navigation Bar */}
                <div className="pt-6 border-t-2 border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                  <button
                    type="button"
                    disabled={safeStudyPageIndex === 0}
                    onClick={() => handleSetStudyPage(safeStudyPageIndex - 1)}
                    className="min-h-12 px-5 py-3 rounded-xl border-2 border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0B110F] text-sm font-bold disabled:opacity-40 hover:border-emerald-500/60 transition-colors flex items-center justify-center gap-2"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Previous Slide</span>
                  </button>

                  <span className="text-center text-xs sm:text-sm font-mono font-bold text-slate-500 dark:text-slate-400 tabular-nums">
                    Slide {safeStudyPageIndex + 1} of {totalStudyPages}
                  </span>

                  {safeStudyPageIndex < totalStudyPages - 1 ? (
                    <button
                      type="button"
                      onClick={() => handleSetStudyPage(safeStudyPageIndex + 1)}
                      className="min-h-12 px-6 py-3 rounded-xl bg-emerald-500 text-slate-950 text-sm sm:text-base font-extrabold hover:bg-emerald-400 transition-colors flex items-center justify-center gap-2"
                    >
                      {!canAccessCourseSlides ? (
                        <>
                          <Lock className="w-4 h-4" />
                          <span>Pay Tuition for Slide {safeStudyPageIndex + 2}</span>
                        </>
                      ) : (
                        <>
                          <span>Next Slide ({safeStudyPageIndex + 2}/{totalStudyPages})</span>
                          <ChevronRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setQuizMode(isSignedIn ? 'exam' : 'practice');
                        handleSwitchSet('setA');
                      }}
                      className="min-h-12 px-6 py-3 rounded-xl bg-emerald-500 text-slate-950 text-sm sm:text-base font-extrabold hover:bg-emerald-400 transition-colors flex items-center justify-center gap-2"
                    >
                      <ClipboardCheck className="w-4 h-4" />
                      <span>Completed! Start Set A Test</span>
                    </button>
                  )}
                </div>
              </article>
            )}

            {/* Study Footer Action Bar */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] p-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-base font-extrabold font-display">
                  Ready to practice Module {activeModule.romanNumeral}?
                </p>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                  Questions randomize each attempt and answers are revealed once you finish.
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setQuizMode('practice');
                    handleSwitchSet('setA');
                  }}
                  className="min-h-11 px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 text-xs sm:text-sm font-bold hover:bg-emerald-400 transition-colors"
                >
                  Open Set A (50 Qs)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setQuizMode('practice');
                    handleSwitchSet('setB');
                  }}
                  className="min-h-11 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] text-xs sm:text-sm font-bold hover:border-emerald-500/60 transition-colors"
                >
                  Open Set B (50 Qs)
                </button>
                <button
                  type="button"
                  onClick={handleExitFocusedCourse}
                  className="min-h-11 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] text-xs sm:text-sm font-bold hover:border-emerald-500/60 transition-colors"
                >
                  All Courses
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TEST CENTER VIEW */}
        {viewMode === 'test' && (
          <div className="space-y-6">
            {/* Test Controls Bar */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-800/80 bg-slate-50 dark:bg-[#080D0B] p-4 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <span className="font-bold text-slate-900 dark:text-slate-100 inline-flex items-center gap-1.5">
                  <Shuffle className="w-3.5 h-3.5 text-emerald-500" />
                  <span>{activeSetId === 'setA' ? 'Set A' : 'Set B'} · Randomized (50 Qs)</span>
                </span>
                <span aria-hidden="true" className="text-slate-400">
                  ·
                </span>
                <span className="tabular-nums text-slate-600 dark:text-slate-300">
                  {requiresSignInForExam ? (
                    'Sign in required for graded test'
                  ) : (
                    <>
                      Answered: <strong>{answeredCount}</strong> / {questions.length}
                    </>
                  )}
                </span>
                {answeredCount > 0 && !requiresSignInForExam && (
                  <>
                    <span aria-hidden="true" className="text-slate-400">
                      ·
                    </span>
                    <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-semibold">
                      <CloudCheck className="w-3.5 h-3.5" />
                      <span>
                        {autoSaveState === 'saving'
                          ? 'Saving progress...'
                          : isSignedIn
                          ? 'Auto-saved to account'
                          : 'Saved on device'}
                      </span>
                    </span>
                  </>
                )}
                {currentBest && (
                  <>
                    <span aria-hidden="true" className="text-slate-400">
                      ·
                    </span>
                    <span className="tabular-nums text-emerald-600 dark:text-emerald-400 font-semibold">
                      Best Test Score: {currentBest.bestScore}/{currentBest.total}
                    </span>
                  </>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-1">
                  <button
                    type="button"
                    onClick={() => handleSwitchQuizMode('practice')}
                    className={`min-h-9 px-3 rounded-lg text-xs font-bold transition-colors ${
                      quizMode === 'practice'
                        ? 'bg-emerald-500 text-slate-950'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    Practice Questions
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSwitchQuizMode('exam')}
                    className={`min-h-9 px-3 rounded-lg text-xs font-bold transition-colors flex items-center gap-1.5 ${
                      quizMode === 'exam'
                        ? 'bg-emerald-500 text-slate-950'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {!isSignedIn ? (
                      <Lock className="w-3 h-3 shrink-0" />
                    ) : (
                      <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                    )}
                    <span>Take Test</span>
                  </button>
                </div>

                {!requiresSignInForExam && !isSessionSubmitted && (
                  <button
                    type="button"
                    onClick={handleFinishSession}
                    className="min-h-10 px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 text-xs font-extrabold hover:bg-emerald-400 transition-colors"
                  >
                    {quizMode === 'exam'
                      ? `Submit Test (${answeredCount}/${questions.length})`
                      : `Finish & Check Answers (${answeredCount}/${questions.length})`}
                  </button>
                )}

                {!requiresSignInForExam && (
                  <button
                    type="button"
                    onClick={handleResetSet}
                    className="min-h-10 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] text-xs font-semibold hover:border-emerald-500/60 transition-colors flex items-center gap-1.5"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{isSessionSubmitted ? 'New Shuffle' : 'Reset'}</span>
                  </button>
                )}
              </div>
            </div>

            {/* Sign-In Gate for Graded Test Mode */}
            {requiresSignInForExam ? (
              <div className="rounded-xl border border-emerald-500/35 bg-emerald-500/5 p-6 md:p-8 flex flex-col items-start gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center shrink-0">
                    <Lock className="w-5 h-5 text-emerald-500" />
                  </div>
                  <div>
                    <h3 className="text-base md:text-lg font-bold font-display">
                      Sign in required before taking the test
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      {activeCourse.code} · Module {activeModule.romanNumeral} ·{' '}
                      {activeSetId === 'setA' ? 'Set A' : 'Set B'} (50 Questions)
                    </p>
                  </div>
                </div>

                <p className="text-sm text-slate-700 dark:text-slate-300 max-w-2xl leading-relaxed">
                  Sign in to your Intech Digital Academy account before starting the graded test so your progress auto-saves across devices and your official score and XP are recorded.
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenAuth('signin')}
                    className="min-h-11 px-5 py-2.5 rounded-xl bg-emerald-500 text-slate-950 text-xs font-bold hover:bg-emerald-400 transition-colors flex items-center gap-2"
                  >
                    <LogIn className="w-4 h-4" />
                    <span>Sign In to Take Test</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSwitchQuizMode('practice')}
                    className="min-h-11 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] text-xs font-bold hover:border-emerald-500/60 transition-colors"
                  >
                    Use Practice Questions (No Sign-In)
                  </button>
                </div>
              </div>
            ) : (
              <>
                {/* Score Summary Card — Only visible AFTER finishing */}
                {showResultsSummary && (
                  <div
                    className={`rounded-xl border-2 p-5 flex flex-wrap items-center justify-between gap-4 ${
                      correctCount >= passThreshold
                        ? 'border-emerald-500/50 bg-emerald-500/10'
                        : 'border-amber-500/40 bg-amber-500/10'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      {correctCount >= passThreshold ? (
                        <Trophy className="w-7 h-7 text-emerald-500 shrink-0" />
                      ) : (
                        <Award className="w-7 h-7 text-amber-500 shrink-0" />
                      )}
                      <div>
                        <p className="text-base font-extrabold font-display tabular-nums">
                          {quizMode === 'practice' ? 'Practice Score' : 'Final Test Score'}: {correctCount} / {questions.length} (
                          {Math.round((correctCount / questions.length) * 100)}%) —{' '}
                          {correctCount >= passThreshold ? 'Passed' : 'Keep Practicing (70% to pass)'}
                        </p>
                        <p className="text-xs text-slate-600 dark:text-slate-300">
                          Answers and section explanations are now unlocked below for every question.
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {activeCourseCertificate?.earned && (
                        <button
                          type="button"
                          disabled={downloadingCert}
                          onClick={() => void handleDownloadActiveCertificate()}
                          className="min-h-10 px-3.5 py-2 rounded-xl bg-[#2E7D32] dark:bg-emerald-500 text-white dark:text-slate-950 text-xs font-bold hover:bg-[#1B5E20] dark:hover:bg-emerald-400 transition-colors flex items-center gap-1.5 disabled:opacity-60"
                        >
                          <Download className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{downloadingCert ? 'Generating PDF...' : 'Download PDF Certificate'}</span>
                        </button>
                      )}
                      {correctCount < questions.length && (
                        <button
                          type="button"
                          onClick={() => {
                            const nextOnlyWrong = !onlyShowWrong;
                            setOnlyShowWrong(nextOnlyWrong);
                            if (nextOnlyWrong) {
                              const firstWrongDisplay = orderedQuestions.findIndex(
                                ({ q }) => currentAnswers[q.id] !== q.correctIndex
                              );
                              if (firstWrongDisplay >= 0) {
                                setCurrentIndexForSession(firstWrongDisplay);
                              }
                            }
                          }}
                          className={`min-h-10 px-3.5 py-2 rounded-xl border text-xs font-bold transition-colors flex items-center gap-1.5 ${
                            onlyShowWrong
                              ? 'border-emerald-500 bg-emerald-500 text-slate-950'
                              : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B110F]'
                          }`}
                        >
                          <Filter className="w-3.5 h-3.5" />
                          <span>
                            {onlyShowWrong ? 'Show All 50 Questions' : 'Review Missed Questions'}
                          </span>
                        </button>
                      )}
                      {quizMode === 'practice' ? (
                        <button
                          type="button"
                          onClick={() => {
                            if (isSignedIn) {
                              handleSwitchQuizMode('exam');
                            } else {
                              onOpenAuth('signin');
                            }
                          }}
                          className="min-h-10 px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 text-xs font-bold hover:bg-emerald-400 transition-colors"
                        >
                          {isSignedIn ? 'Take Graded Test' : 'Sign In to Take Test'}
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleSwitchSet(activeSetId === 'setA' ? 'setB' : 'setA')}
                          className="min-h-10 px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 text-xs font-bold hover:bg-emerald-400 transition-colors"
                        >
                          Try {activeSetId === 'setA' ? 'Set B (50 Qs)' : 'Set A (50 Qs)'}
                        </button>
                      )}
                    </div>
                  </div>
                )}

                {/* Main Test Grid: Question Card + 1..50 Navigator */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  {/* Active Question Card */}
                  <div className="lg:col-span-8 rounded-xl border-2 border-slate-200 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#080D0B] p-5 md:p-6 space-y-5">
                    {activeQuestion && (
                      <>
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                          <span className="font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">
                            Question {safeIndex + 1} of {orderedQuestions.length}
                          </span>
                          <span className="font-mono">Section {activeQuestion.sectionRef}</span>
                        </div>

                        <h3 className="text-base md:text-lg font-extrabold font-display leading-snug text-slate-950 dark:text-white">
                          <RichInlineText text={activeQuestion.question} inheritBoldColor />
                        </h3>

                        <div className="space-y-2.5">
                          {activeQuestion.options.map((opt, optIdx) => {
                            const letter = String.fromCharCode(65 + optIdx);
                            const isPicked = selectedOption === optIdx;
                            const isCorrectOpt = optIdx === activeQuestion.correctIndex;

                            let btnClasses =
                              'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] hover:border-emerald-500/60 text-slate-800 dark:text-slate-200';

                            if (isRevealed) {
                              if (isCorrectOpt) {
                                btnClasses =
                                  'border-emerald-500 bg-emerald-500/15 text-emerald-950 dark:text-emerald-100 font-semibold';
                              } else if (isPicked && !isCorrectOpt) {
                                btnClasses =
                                  'border-red-500 bg-red-500/15 text-red-950 dark:text-red-100';
                              } else {
                                btnClasses =
                                  'border-slate-200 dark:border-slate-800/70 bg-white/60 dark:bg-[#0B110F]/60 opacity-65';
                              }
                            } else if (isPicked) {
                              btnClasses =
                                'border-2 border-emerald-500 bg-emerald-500/12 text-slate-950 dark:text-white font-bold';
                            }

                            return (
                              <button
                                key={optIdx}
                                type="button"
                                onClick={() => handleSelectOption(optIdx)}
                                className={`w-full min-h-11 px-4 py-3 rounded-xl border text-left text-sm transition-colors flex items-start gap-3 ${btnClasses}`}
                              >
                                <span className="font-mono text-xs font-bold shrink-0 mt-0.5 w-5 text-emerald-600 dark:text-emerald-400">
                                  {letter}.
                                </span>
                                <span className="flex-1 leading-relaxed">
                                  <RichInlineText text={opt} inheritBoldColor />
                                </span>
                                {!isRevealed && isPicked && (
                                  <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5">
                                    Selected
                                  </span>
                                )}
                                {isRevealed && isCorrectOpt && (
                                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                                )}
                                {isRevealed && isPicked && !isCorrectOpt && (
                                  <XCircle className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
                                )}
                              </button>
                            );
                          })}
                        </div>

                        {isRevealed && (
                          <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-4 text-xs md:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                            <strong className="text-emerald-700 dark:text-emerald-300">
                              Explanation (Section {activeQuestion.sectionRef}):{' '}
                            </strong>
                            <RichInlineText text={activeQuestion.explanation} />
                          </div>
                        )}

                        {/* Prev / Finish / Next Navigation */}
                        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-200 dark:border-slate-800/80">
                          <button
                            type="button"
                            disabled={safeIndex === 0}
                            onClick={() => setCurrentIndexForSession((i) => Math.max(i - 1, 0))}
                            className="min-h-11 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] text-xs font-bold disabled:opacity-40 hover:border-emerald-500/60 transition-colors flex items-center gap-1.5"
                          >
                            <ChevronLeft className="w-4 h-4" />
                            <span>Previous</span>
                          </button>

                          <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums text-center">
                            {isSessionSubmitted
                              ? `${correctCount} / ${questions.length} correct`
                              : 'Answers saved · revealed after finish'}
                          </span>

                          {!isSessionSubmitted && safeIndex >= orderedQuestions.length - 1 ? (
                            <button
                              type="button"
                              onClick={handleFinishSession}
                              className="min-h-11 px-5 py-2 rounded-xl bg-emerald-500 text-slate-950 text-xs font-extrabold hover:bg-emerald-400 transition-colors"
                            >
                              {quizMode === 'exam'
                                ? `Submit Test (${answeredCount}/${questions.length})`
                                : `Finish & Reveal (${answeredCount}/${questions.length})`}
                            </button>
                          ) : (
                            <button
                              type="button"
                              disabled={safeIndex >= orderedQuestions.length - 1}
                              onClick={() =>
                                setCurrentIndexForSession((i) =>
                                  Math.min(i + 1, orderedQuestions.length - 1)
                                )
                              }
                              className="min-h-11 px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 text-xs font-extrabold disabled:opacity-40 hover:bg-emerald-400 transition-colors flex items-center gap-1.5"
                            >
                              <span>Next</span>
                              <ChevronRight className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </>
                    )}
                  </div>

                  {/* 1-50 Question Navigator Grid */}
                  <aside className="lg:col-span-4 rounded-xl border border-slate-200 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#080D0B] p-4 space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold font-display">
                        {onlyShowWrong && isSessionSubmitted
                          ? `Missed (${visibleQuestions.length})`
                          : 'Question Navigator (1–50)'}
                      </span>
                      <span className="text-slate-500 dark:text-slate-400 tabular-nums">
                        {answeredCount}/{questions.length} done
                      </span>
                    </div>

                    <div className="grid grid-cols-5 sm:grid-cols-10 lg:grid-cols-5 gap-1.5">
                      {visibleQuestions.map(({ q, displayIdx }) => {
                        const picked = currentAnswers[q.id];
                        const isCurrent = displayIdx === safeIndex;

                        let cellClass =
                          'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] text-slate-600 dark:text-slate-400';

                        if (isSessionSubmitted && picked !== undefined) {
                          cellClass =
                            picked === q.correctIndex
                              ? 'border-emerald-500/60 bg-emerald-500/20 text-emerald-800 dark:text-emerald-200 font-semibold'
                              : 'border-red-500/60 bg-red-500/20 text-red-800 dark:text-red-200 font-semibold';
                        } else if (isSessionSubmitted && picked === undefined) {
                          cellClass =
                            'border-red-500/40 bg-red-500/10 text-red-700 dark:text-red-300';
                        } else if (picked !== undefined) {
                          cellClass =
                            'border-emerald-500/70 bg-emerald-500/15 text-emerald-800 dark:text-emerald-200 font-bold';
                        }

                        return (
                          <button
                            key={q.id}
                            type="button"
                            onClick={() => setCurrentIndexForSession(displayIdx)}
                            aria-label={`Jump to question ${displayIdx + 1}`}
                            className={`min-h-10 rounded-lg border text-xs tabular-nums transition-colors ${cellClass} ${
                              isCurrent
                                ? 'ring-2 ring-emerald-500 ring-offset-1 dark:ring-offset-[#080D0B]'
                                : ''
                            }`}
                          >
                            {displayIdx + 1}
                          </button>
                        );
                      })}
                    </div>

                    {!isSessionSubmitted && (
                      <button
                        type="button"
                        onClick={handleFinishSession}
                        className="w-full min-h-11 px-4 py-2.5 rounded-xl bg-emerald-500 text-slate-950 text-xs font-extrabold hover:bg-emerald-400 transition-colors"
                      >
                        {quizMode === 'exam'
                          ? `Submit Test (${answeredCount}/${questions.length})`
                          : `Finish & Check Answers (${answeredCount}/${questions.length})`}
                      </button>
                    )}

                    <div className="pt-2 border-t border-slate-200 dark:border-slate-800/80 flex flex-wrap items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                      {isSessionSubmitted ? (
                        <>
                          <span>Green: Correct</span>
                          <span>·</span>
                          <span>Red: Missed / Skipped</span>
                        </>
                      ) : (
                        <span>
                          Highlighted: Answered · Submit to reveal answers &amp; explanations
                        </span>
                      )}
                    </div>
                  </aside>
                </div>
                      </>
                    )}
                  </div>
                )}
              </section>
            </>
          )}

          {certModalOpen && activeCourseCertificate?.earned && (
            <CertificatePreviewModal
              certificate={activeCourseCertificate}
              onClose={() => setCertModalOpen(false)}
            />
          )}
        </div>
      );
    }
