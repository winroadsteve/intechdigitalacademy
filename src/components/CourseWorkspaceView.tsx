import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  CloudCheck,
  Filter,
  GraduationCap,
  Lock,
  LogIn,
  RotateCcw,
  ShieldCheck,
  Trophy,
  XCircle,
} from 'lucide-react';
import {
  COURSES_CATALOG,
  getCourseById,
  TOTAL_ACADEMY_QUESTIONS,
} from '../data/coursesCatalog';
import { playTone } from '../lib/soundFx';
import type {
  CourseCatalogItem,
  CourseModuleData,
  CourseTestBestScores,
  CourseTestSetId,
} from '../types/academy';
import { LessonAudioPlayer } from './LessonAudioPlayer';
import {
  clearActiveTestResume,
  deleteTestDraftFromCloud,
  loadTestDraftsFromCloud,
  saveActiveTestResume,
  saveTestDraftToCloud,
  type RecordTestAttemptInput,
} from '../lib/studentTracking';

interface CourseWorkspaceViewProps {
  onAwardXp: (xp: number) => void;
  totalXp: number;
  isSignedIn: boolean;
  studentUid?: string | null;
  onOpenAuth: (mode?: 'signin' | 'signup') => void;
  initialCourseId?: CourseCatalogItem['id'] | null;
  initialModuleId?: string | null;
  initialSetId?: CourseTestSetId | null;
  initialQuizMode?: 'practice' | 'exam' | null;
  initialQuestionIndex?: number | null;
  onStudyModuleChange?: (courseCode: string, courseTitle: string, moduleTitle: string) => void;
  onTestSubmitted?: (payload: RecordTestAttemptInput) => void;
}

type ModuleViewMode = 'study' | 'test';
type QuizMode = 'practice' | 'exam';

const SCORES_STORAGE_KEY = 'intech_course01_scores';
const AWARDED_SETS_STORAGE_KEY = 'intech_course01_awarded_sets';
const DRAFTS_STORAGE_PREFIX = 'intech_test_drafts_v1_';

interface LocalDraftStore {
  answersBySet: Record<string, Record<string, number>>;
  submittedBySet: Record<string, boolean>;
  recordedPracticeRuns: Record<string, boolean>;
  currentIndexBySet: Record<string, number>;
}

const EMPTY_DRAFT_STORE: LocalDraftStore = {
  answersBySet: {},
  submittedBySet: {},
  recordedPracticeRuns: {},
  currentIndexBySet: {},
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

export function CourseWorkspaceView({
  onAwardXp,
  totalXp,
  isSignedIn,
  studentUid = null,
  onOpenAuth,
  initialCourseId = null,
  initialModuleId = null,
  initialSetId = null,
  initialQuizMode = null,
  initialQuestionIndex = null,
  onStudyModuleChange,
  onTestSubmitted,
}: CourseWorkspaceViewProps) {
  const startingCourse = getCourseById(initialCourseId);
  const storageScopeKey = studentUid || 'guest';

  const initialDrafts = useMemo(() => loadLocalDraftStore(storageScopeKey), [storageScopeKey]);

  const [selectedCourseId, setSelectedCourseId] = useState<CourseCatalogItem['id']>(
    startingCourse.id
  );
  const [selectedModuleId, setSelectedModuleId] = useState<string>(
    initialModuleId && startingCourse.modules.some((m) => m.id === initialModuleId)
      ? initialModuleId
      : startingCourse.modules[0].id
  );
  const [viewMode, setViewMode] = useState<ModuleViewMode>(initialSetId ? 'test' : 'study');
  const [activeSetId, setActiveSetId] = useState<CourseTestSetId>(initialSetId || 'setA');
  const [quizMode, setQuizMode] = useState<QuizMode>(initialQuizMode || 'practice');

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
  const [awardedPassBonus, setAwardedPassBonus] = useState<Record<string, boolean>>(() =>
    loadAwardedSets()
  );
  const [xpAwardedThisSession, setXpAwardedThisSession] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const targetCourse = initialCourseId ? getCourseById(initialCourseId) : null;
    if (targetCourse) {
      setSelectedCourseId(targetCourse.id);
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
        setSelectedCourseId(ownerCourse.id);
        setSelectedModuleId(initialModuleId);
        setOnlyShowWrong(false);
      }
    }

    if (initialSetId) {
      setActiveSetId(initialSetId);
      setViewMode('test');
      setOnlyShowWrong(false);
    }
    if (initialQuizMode) {
      setQuizMode(initialQuizMode);
    }
  }, [initialCourseId, initialModuleId, initialSetId, initialQuizMode]);

  // Merge user-scoped localStorage + Firestore cloud drafts when studentUid resolves (e.g. after refresh/login)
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
    onStudyModuleChange?.(
      activeCourse.code,
      activeCourse.title,
      `Module ${activeModule.romanNumeral}: ${activeModule.title}`
    );
  }, [activeCourse, activeModule, onStudyModuleChange]);

  const questions = activeSetId === 'setA' ? activeModule.setA : activeModule.setB;
  const bestScoreKey = `${activeModule.id}:${activeSetId}`;
  const sessionKey = `${activeModule.id}:${activeSetId}:${quizMode}`;
  const currentAnswers = answersBySet[sessionKey] ?? {};
  const isExamSubmitted = Boolean(submittedBySet[sessionKey]);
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
    if (!onlyShowWrong) {
      return questions.map((q, idx) => ({ q, originalIndex: idx }));
    }
    return questions
      .map((q, idx) => ({ q, originalIndex: idx }))
      .filter(({ q }) => {
        const picked = currentAnswers[q.id];
        return picked !== undefined && picked !== q.correctIndex;
      });
  }, [questions, onlyShowWrong, currentAnswers]);

  const currentIndex = currentIndexBySet[sessionKey] ?? 0;
  const safeIndex = Math.min(currentIndex, Math.max(questions.length - 1, 0));
  const activeQuestion = questions[safeIndex];
  const selectedOption = activeQuestion ? currentAnswers[activeQuestion.id] : undefined;
  const isRevealed =
    selectedOption !== undefined && (quizMode === 'practice' || isExamSubmitted);

  // Audio summary script for built-in lesson player
  const audioLessonText = useMemo(() => {
    const objectivesText = activeModule.learningObjectives.slice(0, 4).join(' ');
    const sectionsText = activeModule.sections
      .slice(0, 5)
      .map((s) => `${s.code} ${s.title}. ${s.body[0] ?? ''}`)
      .join(' ');
    return `${activeCourse.code}, ${activeCourse.title}. Module ${activeModule.romanNumeral}: ${activeModule.title}. Learning objectives: ${objectivesText} Key concepts: ${sectionsText}`;
  }, [activeCourse, activeModule]);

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
      options?: { syncCloudNow?: boolean; debounceCloud?: boolean }
    ) => {
      saveLocalDraftStore(storageScopeKey, {
        answersBySet: nextAnswersBySet,
        submittedBySet: nextSubmittedBySet,
        recordedPracticeRuns: nextRecordedPracticeRuns,
        currentIndexBySet: nextIndexBySet,
      });

      const sessAnswers = nextAnswersBySet[sessionKey] ?? {};
      const sessSubmitted = Boolean(nextSubmittedBySet[sessionKey]);
      const sessIndex = nextIndexBySet[sessionKey] ?? 0;
      const sessAnsweredCount = Object.keys(sessAnswers).length;

      if (viewMode === 'test' && !sessSubmitted && sessAnsweredCount > 0 && sessAnsweredCount < questions.length) {
        saveActiveTestResume({
          courseId: activeCourse.id,
          moduleId: activeModule.id,
          setId: activeSetId,
          quizMode,
          currentIndex: sessIndex,
          updatedAt: Date.now(),
        });
      } else if (sessSubmitted || (quizMode === 'practice' && sessAnsweredCount >= questions.length)) {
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
        const clamped = Math.max(0, Math.min(resolved, Math.max(questions.length - 1, 0)));
        const nextMap = { ...prev, [sessionKey]: clamped };
        persistDraftNow(answersBySet, submittedBySet, recordedPracticeRuns, nextMap, {
          debounceCloud: true,
        });
        return nextMap;
      });
    },
    [
      answersBySet,
      persistDraftNow,
      questions.length,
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
    if (quizMode === 'practice' && currentAnswers[activeQuestion.id] !== undefined) {
      return;
    }
    if (quizMode === 'exam' && isExamSubmitted) {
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

    let nextRecorded = recordedPracticeRuns;

    if (quizMode === 'practice') {
      const isRight = optionIndex === activeQuestion.correctIndex;
      playTone(isRight ? 'success' : 'error', false);
      if (isSignedIn) {
        const questionAwardKey = `${bestScoreKey}:practice:${activeQuestion.id}`;
        if (isRight && !xpAwardedThisSession[questionAwardKey]) {
          onAwardXp(10);
          setXpAwardedThisSession((prev) => ({ ...prev, [questionAwardKey]: true }));
        }
        if (
          Object.keys(updatedAnswers).length === questions.length &&
          !recordedPracticeRuns[sessionKey]
        ) {
          const practiceScore = questions.reduce(
            (acc, q) => (updatedAnswers[q.id] === q.correctIndex ? acc + 1 : acc),
            0
          );
          const practicePassed = practiceScore >= Math.ceil(questions.length * 0.7);
          nextRecorded = { ...recordedPracticeRuns, [sessionKey]: true };
          setRecordedPracticeRuns(nextRecorded);
          onTestSubmitted?.({
            courseCode: activeCourse.code,
            courseTitle: activeCourse.title,
            moduleId: activeModule.id,
            moduleTitle: `Module ${activeModule.romanNumeral}: ${activeModule.title}`,
            setId: activeSetId,
            mode: 'practice',
            score: practiceScore,
            total: questions.length,
            passed: practicePassed,
          });
        }
      }
    } else {
      playTone('click', false);
    }

    persistDraftNow(nextAnswersBySet, submittedBySet, nextRecorded, nextIndices, {
      syncCloudNow: true,
    });
  };

  const handleSubmitExam = () => {
    if (!isSignedIn) {
      onOpenAuth();
      return;
    }
    if (isExamSubmitted) return;

    const nextSubmittedBySet = { ...submittedBySet, [sessionKey]: true };
    const nextIndices = { ...currentIndexBySet, [sessionKey]: 0 };
    setSubmittedBySet(nextSubmittedBySet);
    setCurrentIndexBySet(nextIndices);

    const score = questions.reduce(
      (acc, q) => (currentAnswers[q.id] === q.correctIndex ? acc + 1 : acc),
      0
    );
    const passed = score >= Math.ceil(questions.length * 0.7);
    playTone(passed ? 'milestone' : 'click', false);
    let newXp = 0;
    const nextXpFlags: Record<string, boolean> = {};
    for (const q of questions) {
      const k = `${bestScoreKey}:exam:${q.id}`;
      if (currentAnswers[q.id] === q.correctIndex && !xpAwardedThisSession[k]) {
        newXp += 10;
        nextXpFlags[k] = true;
      }
    }
    if (newXp > 0) {
      onAwardXp(newXp);
      setXpAwardedThisSession((prev) => ({ ...prev, ...nextXpFlags }));
    }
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

    persistDraftNow(answersBySet, nextSubmittedBySet, recordedPracticeRuns, nextIndices, {
      syncCloudNow: true,
    });
  };

  const handleResetSet = () => {
    const nextAnswers = { ...answersBySet, [sessionKey]: {} };
    const nextSubmitted = { ...submittedBySet, [sessionKey]: false };
    const nextRecorded = { ...recordedPracticeRuns, [sessionKey]: false };
    const nextIndices = { ...currentIndexBySet, [sessionKey]: 0 };

    setAnswersBySet(nextAnswers);
    setSubmittedBySet(nextSubmitted);
    setRecordedPracticeRuns(nextRecorded);
    setCurrentIndexBySet(nextIndices);
    setOnlyShowWrong(false);
    setAutoSaveState('idle');

    saveLocalDraftStore(storageScopeKey, {
      answersBySet: nextAnswers,
      submittedBySet: nextSubmitted,
      recordedPracticeRuns: nextRecorded,
      currentIndexBySet: nextIndices,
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
    setOnlyShowWrong(false);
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

  const showResultsSummary =
    !requiresSignInForExam &&
    ((quizMode === 'exam' && isExamSubmitted) ||
      (quizMode === 'practice' && answeredCount === questions.length));

  const currentBest = bestScores[bestScoreKey];
  const passThreshold = Math.ceil(questions.length * 0.7);
  const moduleGridCols =
    activeCourse.modules.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-5';

  // Find any unsubmitted saved test draft that is not currently active on screen
  const otherResumableDraft = useMemo(() => {
    for (const course of COURSES_CATALOG) {
      for (const mod of course.modules) {
        for (const sId of ['setA', 'setB'] as const) {
          for (const mode of ['exam', 'practice'] as const) {
            const key = `${mod.id}:${sId}:${mode}`;
            if (viewMode === 'test' && key === sessionKey) continue;
            if (submittedBySet[key]) continue;
            const ans = answersBySet[key];
            const count = ans ? Object.keys(ans).length : 0;
            const qs = sId === 'setA' ? mod.setA : mod.setB;
            if (count > 0 && count < qs.length) {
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
  }, [answersBySet, currentIndexBySet, sessionKey, submittedBySet, viewMode]);

  return (
    <div className="space-y-8">
      {otherResumableDraft && (
        <div className="rounded-xl border border-emerald-500/45 bg-emerald-500/10 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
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
              setOnlyShowWrong(false);
            }}
            className="min-h-9 px-3.5 py-1.5 rounded-lg bg-emerald-500 text-slate-950 font-bold hover:bg-emerald-400 transition-colors shrink-0"
          >
            Resume Where I Stopped
          </button>
        </div>
      )}

      {/* 4-Course Switcher */}
      <section className="rounded-2xl border-2 border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-4 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
              Academy Learning Path · {COURSES_CATALOG.length} Courses
            </p>
            <h2 className="text-base sm:text-lg font-extrabold font-display">
              Select a Course — Course 01 is recommended for beginners &amp; skill refreshers
            </h2>
          </div>
          <span className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
            {TOTAL_ACADEMY_QUESTIONS.toLocaleString()} Practice &amp; Exam Questions
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {COURSES_CATALOG.map((course) => {
            const isSelected = course.id === activeCourse.id;
            return (
              <button
                key={course.id}
                type="button"
                onClick={() => handleSwitchCourse(course.id)}
                className={`text-left p-4 rounded-xl border-2 transition-colors min-h-11 flex flex-col justify-between gap-2.5 ${
                  isSelected
                    ? 'border-emerald-500 bg-emerald-500/10 dark:bg-emerald-500/12'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#080D0B] hover:border-emerald-500/50'
                }`}
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center justify-between gap-1 text-xs">
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">
                      {course.code}
                      {course.recommended ? ' · Recommended' : ` · ${course.trackLabel}`}
                    </span>
                    <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                      {course.totalModules} Mods · {course.totalQuestions} Qs
                    </span>
                  </div>
                  <p className="text-sm font-extrabold font-display leading-snug text-slate-900 dark:text-slate-100">
                    {course.title}
                  </p>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {course.audienceNote}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Active Course Header & Module Selector */}
      <section className="rounded-2xl border-2 border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-5 sm:p-6 md:p-8 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span className="font-bold text-emerald-600 dark:text-emerald-400">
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
            <h1 className="text-2xl sm:text-3xl font-extrabold font-display tracking-tight">
              {activeCourse.title}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {activeCourse.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-6 shrink-0 border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] rounded-xl px-5 py-3.5">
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
        </div>

        {/* Module Selector Grid */}
        <div className={`grid grid-cols-1 sm:grid-cols-2 ${moduleGridCols} gap-3 pt-1`}>
          {activeCourse.modules.map((mod) => {
            const active = mod.id === activeModule.id;
            const bestA = bestScores[`${mod.id}:setA`];
            const bestB = bestScores[`${mod.id}:setB`];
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
                    <span className="tabular-nums font-mono">p. {mod.pageRef}</span>
                  </div>
                  <p className="text-sm font-bold font-display leading-snug text-slate-900 dark:text-slate-100">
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
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#0B110F] p-6 md:p-8 space-y-6">
        {/* Module Title + Mode Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800/80 pb-5">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              {activeCourse.code} · Module {activeModule.romanNumeral} · Syllabus Page{' '}
              {activeModule.pageRef}
            </p>
            <h2 className="text-xl md:text-2xl font-bold font-display">{activeModule.title}</h2>
            <p className="text-xs md:text-sm text-slate-600 dark:text-slate-400">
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
              className={`min-h-10 px-4 py-2 rounded-xl text-xs font-semibold transition-colors flex items-center gap-2 ${
                viewMode === 'study'
                  ? 'bg-emerald-500 text-slate-950'
                  : 'border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] hover:border-emerald-500/60'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>{isSignedIn ? 'Study Guide' : 'Course Preview'}</span>
            </button>
            <button
              type="button"
              onClick={() => handleSwitchSet('setA')}
              className={`min-h-10 px-4 py-2 rounded-xl text-xs font-semibold transition-colors flex items-center gap-2 tabular-nums ${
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
              className={`min-h-10 px-4 py-2 rounded-xl text-xs font-semibold transition-colors flex items-center gap-2 tabular-nums ${
                viewMode === 'test' && activeSetId === 'setB'
                  ? 'bg-emerald-500 text-slate-950'
                  : 'border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] hover:border-emerald-500/60'
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              <span>Set B (50 Qs)</span>
            </button>
          </div>
        </div>

        {/* STUDY GUIDE / PREVIEW VIEW */}
        {viewMode === 'study' && (
          <div className="space-y-6">
            {isSignedIn ? (
              <LessonAudioPlayer
                title={`Module ${activeModule.romanNumeral}: ${activeModule.title}`}
                text={audioLessonText}
              />
            ) : (
              <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <Lock className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="text-sm font-bold font-display text-slate-900 dark:text-slate-100">
                      Course Preview · Sign up free to start this course
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      You are viewing an introductory preview of {activeCourse.code} · Module{' '}
                      {activeModule.romanNumeral}. Create a free student account to unlock all{' '}
                      {activeModule.sections.length} study sections, built-in audio lessons, and
                      graded tests.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenAuth('signup')}
                  className="w-full sm:w-auto min-h-11 px-5 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs hover:bg-emerald-400 transition-colors shrink-0"
                >
                  Sign Up to Start Course
                </button>
              </div>
            )}

            {/* Learning Objectives */}
            <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-5 space-y-3">
              <h3 className="text-sm font-bold font-display text-emerald-700 dark:text-emerald-300">
                Learning Objectives — After going through this module, you will be able to:
              </h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                {activeModule.learningObjectives.map((obj, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Structured Syllabus Sections */}
            <div className="space-y-5">
              {(isSignedIn ? activeModule.sections : activeModule.sections.slice(0, 1)).map(
                (section) => (
                  <article
                    key={section.code}
                    className="rounded-xl border border-slate-200 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#080D0B] p-5 space-y-3"
                  >
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                        {section.code}
                      </span>
                      <h3 className="text-base md:text-lg font-bold font-display">
                        {section.title}
                      </h3>
                    </div>

                    {section.body.map((para, pIdx) => (
                      <p
                        key={pIdx}
                        className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed"
                      >
                        {para}
                      </p>
                    ))}

                    {section.bullets && section.bullets.length > 0 && (
                      <ul className="space-y-1.5 pt-1 text-sm text-slate-700 dark:text-slate-300 list-disc pl-5">
                        {section.bullets.map((b, bIdx) => (
                          <li key={bIdx} className="leading-relaxed">
                            {b}
                          </li>
                        ))}
                      </ul>
                    )}

                    {section.table && (
                      <div className="overflow-x-auto pt-2">
                        <table className="w-full text-left border-collapse text-xs md:text-sm">
                          <thead>
                            <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400">
                              {section.table.headers.map((h) => (
                                <th key={h} className="py-2 pr-4 font-semibold">
                                  {h}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800/70">
                            {section.table.rows.map((row, rIdx) => (
                              <tr key={rIdx}>
                                {row.map((cell, cIdx) => (
                                  <td
                                    key={cIdx}
                                    className={`py-2 pr-4 ${
                                      cIdx === 0
                                        ? 'font-semibold text-slate-900 dark:text-slate-100'
                                        : 'text-slate-600 dark:text-slate-300'
                                    }`}
                                  >
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </article>
                )
              )}
            </div>

            {!isSignedIn && activeModule.sections.length > 1 && (
              <div className="rounded-2xl border-2 border-emerald-500/40 bg-emerald-500/5 p-6 sm:p-7 space-y-5">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center shrink-0">
                    <Lock className="w-5 h-5 text-emerald-500" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-base sm:text-lg font-extrabold font-display">
                      Sign up to start Module {activeModule.romanNumeral} &amp; unlock the full course
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                      {activeModule.sections.length - 1} more lesson sections and built-in audio playback are locked in Preview Mode:
                    </p>
                  </div>
                </div>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700 dark:text-slate-300">
                  {activeModule.sections.slice(1).map((sec) => (
                    <li
                      key={sec.code}
                      className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-[#080D0B] px-3 py-2 flex items-center gap-2"
                    >
                      <Lock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="font-mono text-emerald-600 dark:text-emerald-400 shrink-0">
                        {sec.code}
                      </span>
                      <span className="truncate">{sec.title}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-col sm:flex-row flex-wrap gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => onOpenAuth('signup')}
                    className="w-full sm:w-auto min-h-11 px-5 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs sm:text-sm hover:bg-emerald-400 transition-colors flex items-center justify-center gap-2"
                  >
                    <LogIn className="w-4 h-4" />
                    <span>Sign Up to Start Course</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenAuth('signin')}
                    className="w-full sm:w-auto min-h-11 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B110F] text-xs sm:text-sm font-bold hover:border-emerald-500 transition-colors"
                  >
                    Already Signed Up? Sign In
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setQuizMode('practice');
                      handleSwitchSet('setA');
                    }}
                    className="w-full sm:w-auto min-h-11 px-4 py-2.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-xs sm:text-sm font-bold hover:bg-emerald-500/20 transition-colors"
                  >
                    Try Practice Questions Free
                  </button>
                </div>
              </div>
            )}

            {/* Study Footer Action Bar */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] p-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-sm font-bold font-display">
                  Ready to practice Module {activeModule.romanNumeral}?
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Practice Questions are open to everyone without signing in. Sign in to take the graded 50-question test for XP and completion.
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setQuizMode('practice');
                    handleSwitchSet('setA');
                  }}
                  className="min-h-10 px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 text-xs font-semibold hover:bg-emerald-400 transition-colors"
                >
                  Open Set A (50 Qs)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setQuizMode('practice');
                    handleSwitchSet('setB');
                  }}
                  className="min-h-10 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] text-xs font-semibold hover:border-emerald-500/60 transition-colors"
                >
                  Open Set B (50 Qs)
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
                <span className="font-bold text-slate-900 dark:text-slate-100">
                  {activeSetId === 'setA' ? 'Set A' : 'Set B'} · 50 Questions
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
                          ? 'Progress auto-saved'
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
                    className={`min-h-8 px-3 rounded-lg text-xs font-semibold transition-colors ${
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
                    className={`min-h-8 px-3 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 ${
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

                {quizMode === 'exam' && isSignedIn && !isExamSubmitted && (
                  <button
                    type="button"
                    onClick={handleSubmitExam}
                    className="min-h-10 px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 text-xs font-semibold hover:bg-emerald-400 transition-colors"
                  >
                    Submit 50-Q Test ({answeredCount}/50)
                  </button>
                )}

                {!requiresSignInForExam && (
                  <button
                    type="button"
                    onClick={handleResetSet}
                    className="min-h-10 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] text-xs font-semibold hover:border-emerald-500/60 transition-colors flex items-center gap-1.5"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset</span>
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
                  Please sign in to your Intech Digital Academy account before starting the graded module test so your official score, pass milestone, and XP rewards are verified. Practice questions remain available without signing in.
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenAuth('signin')}
                    className="min-h-11 px-5 py-2.5 rounded-xl bg-emerald-500 text-slate-950 text-xs font-semibold hover:bg-emerald-400 transition-colors flex items-center gap-2"
                  >
                    <LogIn className="w-4 h-4" />
                    <span>Sign In to Take Test</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSwitchQuizMode('practice')}
                    className="min-h-11 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] text-xs font-semibold hover:border-emerald-500/60 transition-colors"
                  >
                    Use Practice Questions (No Sign-In)
                  </button>
                </div>
              </div>
            ) : (
              <>
                {/* Score Summary Card */}
                {showResultsSummary && (
                  <div
                    className={`rounded-xl border p-5 flex flex-wrap items-center justify-between gap-4 ${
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
                        <p className="text-base font-bold font-display tabular-nums">
                          {quizMode === 'practice' ? 'Practice Score' : 'Test Score'}: {correctCount} / {questions.length} (
                          {Math.round((correctCount / questions.length) * 100)}%) —{' '}
                          {correctCount >= passThreshold ? 'Passed' : 'Keep Practicing (70% to pass)'}
                        </p>
                        <p className="text-xs text-slate-600 dark:text-slate-300">
                          {quizMode === 'exam'
                            ? `${activeCourse.code} · Module ${activeModule.romanNumeral} · ${activeSetId === 'setA' ? 'Set A' : 'Set B'} recorded to your Academy profile.`
                            : isSignedIn
                            ? 'Practice complete — switch to Take Test whenever you are ready for official grading.'
                            : 'Practice complete — sign in and take the graded test to save official scores.'}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {correctCount < questions.length && (
                        <button
                          type="button"
                          onClick={() => {
                            setOnlyShowWrong((w) => !w);
                            if (!onlyShowWrong) {
                              const firstWrong = questions.findIndex(
                                (q) =>
                                  currentAnswers[q.id] !== undefined &&
                                  currentAnswers[q.id] !== q.correctIndex
                              );
                              if (firstWrong >= 0) setCurrentIndexForSession(firstWrong);
                            }
                          }}
                          className={`min-h-10 px-3.5 py-2 rounded-xl border text-xs font-semibold transition-colors flex items-center gap-1.5 ${
                            onlyShowWrong
                              ? 'border-emerald-500 bg-emerald-500 text-slate-950'
                              : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B110F]'
                          }`}
                        >
                          <Filter className="w-3.5 h-3.5" />
                          <span>
                            {onlyShowWrong ? 'Showing Missed Only' : 'Review Missed Questions'}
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
                          className="min-h-10 px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 text-xs font-semibold hover:bg-emerald-400 transition-colors"
                        >
                          {isSignedIn ? 'Take Graded Test' : 'Sign In to Take Test'}
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleSwitchSet(activeSetId === 'setA' ? 'setB' : 'setA')}
                          className="min-h-10 px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 text-xs font-semibold hover:bg-emerald-400 transition-colors"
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
                  <div className="lg:col-span-8 rounded-xl border border-slate-200 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#080D0B] p-5 md:p-6 space-y-5">
                    {activeQuestion && (
                      <>
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                          <span className="font-semibold text-emerald-600 dark:text-emerald-400 tabular-nums">
                            Question {safeIndex + 1} of {questions.length}
                          </span>
                          <span className="font-mono">Section {activeQuestion.sectionRef}</span>
                        </div>

                        <h3 className="text-base md:text-lg font-bold font-display leading-snug text-slate-900 dark:text-slate-100">
                          {activeQuestion.question}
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
                                  'border-rose-500 bg-rose-500/15 text-rose-950 dark:text-rose-100';
                              } else {
                                btnClasses =
                                  'border-slate-200 dark:border-slate-800/70 bg-white/60 dark:bg-[#0B110F]/60 opacity-65';
                              }
                            } else if (isPicked) {
                              btnClasses =
                                'border-emerald-500 bg-emerald-500/15 text-slate-900 dark:text-white font-semibold';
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
                                <span className="flex-1 leading-relaxed">{opt}</span>
                                {isRevealed && isCorrectOpt && (
                                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                                )}
                                {isRevealed && isPicked && !isCorrectOpt && (
                                  <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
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
                            {activeQuestion.explanation}
                          </div>
                        )}

                        {/* Prev / Next Navigation */}
                        <div className="flex items-center justify-between pt-2 border-t border-slate-200 dark:border-slate-800/80">
                          <button
                            type="button"
                            disabled={safeIndex === 0}
                            onClick={() => setCurrentIndexForSession((i) => Math.max(i - 1, 0))}
                            className="min-h-10 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] text-xs font-semibold disabled:opacity-40 hover:border-emerald-500/60 transition-colors flex items-center gap-1.5"
                          >
                            <ChevronLeft className="w-4 h-4" />
                            <span>Previous</span>
                          </button>

                          <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                            {quizMode === 'practice'
                              ? `${correctCount} correct so far`
                              : isExamSubmitted
                              ? `${correctCount} / ${questions.length} correct`
                              : 'Exam mode — answers auto-saved'}
                          </span>

                          <button
                            type="button"
                            disabled={safeIndex >= questions.length - 1}
                            onClick={() =>
                              setCurrentIndexForSession((i) => Math.min(i + 1, questions.length - 1))
                            }
                            className="min-h-10 px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 text-xs font-semibold disabled:opacity-40 hover:bg-emerald-400 transition-colors flex items-center gap-1.5"
                          >
                            <span>Next</span>
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      </>
                    )}
                  </div>

                  {/* 1-50 Question Navigator Grid */}
                  <aside className="lg:col-span-4 rounded-xl border border-slate-200 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#080D0B] p-4 space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold font-display">
                        {onlyShowWrong ? `Missed (${visibleQuestions.length})` : 'Question Navigator (1–50)'}
                      </span>
                      <span className="text-slate-500 dark:text-slate-400 tabular-nums">
                        {answeredCount}/50 done
                      </span>
                    </div>

                    <div className="grid grid-cols-5 sm:grid-cols-10 lg:grid-cols-5 gap-1.5">
                      {visibleQuestions.map(({ q, originalIndex }) => {
                        const picked = currentAnswers[q.id];
                        const revealedQ =
                          picked !== undefined && (quizMode === 'practice' || isExamSubmitted);
                        const isCurrent = originalIndex === safeIndex;

                        let cellClass =
                          'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] text-slate-600 dark:text-slate-400';

                        if (revealedQ) {
                          cellClass =
                            picked === q.correctIndex
                              ? 'border-emerald-500/60 bg-emerald-500/20 text-emerald-800 dark:text-emerald-200 font-semibold'
                              : 'border-rose-500/60 bg-rose-500/20 text-rose-800 dark:text-rose-200 font-semibold';
                        } else if (picked !== undefined) {
                          cellClass =
                            'border-emerald-500/50 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-semibold';
                        }

                        return (
                          <button
                            key={q.id}
                            type="button"
                            onClick={() => setCurrentIndexForSession(originalIndex)}
                            aria-label={`Jump to question ${originalIndex + 1}`}
                            className={`min-h-9 rounded-lg border text-xs tabular-nums transition-colors ${cellClass} ${
                              isCurrent ? 'ring-2 ring-emerald-500 ring-offset-1 dark:ring-offset-[#080D0B]' : ''
                            }`}
                          >
                            {originalIndex + 1}
                          </button>
                        );
                      })}
                    </div>

                    <div className="pt-2 border-t border-slate-200 dark:border-slate-800/80 flex flex-wrap items-center gap-3 text-[11px] text-slate-500 dark:text-slate-400">
                      <span>Green: Correct / Answered</span>
                      <span>·</span>
                      <span>Red: Missed</span>
                      <span>·</span>
                      <span>
                        {isSignedIn
                          ? '+10 XP / Q · +150 XP Pass'
                          : 'Sign in & take test to earn XP'}
                      </span>
                    </div>
                  </aside>
                </div>
              </>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
