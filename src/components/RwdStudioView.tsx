import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  ExternalLink,
  Eye,
  HelpCircle,
  LayoutGrid,
  Maximize2,
  Monitor,
  Play,
  RotateCcw,
  Scale,
  Smartphone,
  Tablet,
  Trophy,
  X,
  XCircle,
} from 'lucide-react';
import {
  RWD_CURRICULUM_CLASSES,
  RWD_STAGES,
  TOTAL_RWD_CLASSES,
  TOTAL_RWD_PROJECTS,
  TOTAL_RWD_STEPS,
} from '../data/course02/rwdCurriculumData';
import { buildPreviewSrcDoc, runRwdChecks } from '../lib/rwdTestRunner';
import { playTone } from '../lib/soundFx';
import type {
  RwdStageNumber,
  RwdStepProgress,
  RwdTestResult,
} from '../types/rwdLab';

interface RwdStudioViewProps {
  studentUid?: string | null;
  isSignedIn: boolean;
  onAwardXp: (xp: number) => void;
  onOpenAuth: (mode?: 'signin' | 'signup') => void;
  onActiveClassChange?: (classLabel: string) => void;
}

type EditorFileTab = 'html' | 'css';
type PreviewViewport = 'mobile' | 'tablet' | 'desktop';

const RWD_PROGRESS_PREFIX = 'intech_rwd_studio_v1_';

function loadRwdProgress(scopeKey: string): Record<string, RwdStepProgress> {
  try {
    const raw = localStorage.getItem(`${RWD_PROGRESS_PREFIX}${scopeKey}`);
    return raw ? (JSON.parse(raw) as Record<string, RwdStepProgress>) : {};
  } catch {
    return {};
  }
}

function saveRwdProgress(scopeKey: string, map: Record<string, RwdStepProgress>): void {
  try {
    localStorage.setItem(`${RWD_PROGRESS_PREFIX}${scopeKey}`, JSON.stringify(map));
  } catch {
    // Ignore storage quota errors
  }
}

export function RwdStudioView({
  studentUid = null,
  isSignedIn,
  onAwardXp,
  onOpenAuth,
  onActiveClassChange,
}: RwdStudioViewProps) {
  const scopeKey = studentUid || 'guest';

  const [progressMap, setProgressMap] = useState<Record<string, RwdStepProgress>>(() =>
    loadRwdProgress(scopeKey)
  );
  const [stageFilter, setStageFilter] = useState<'all' | RwdStageNumber>('all');
  const [showClassPicker, setShowClassPicker] = useState<boolean>(true);
  const [activeClassId, setActiveClassId] = useState<string>(RWD_CURRICULUM_CLASSES[0].id);
  const [activeStepIdx, setActiveStepIdx] = useState<number>(0);

  const activeClass = useMemo(
    () => RWD_CURRICULUM_CLASSES.find((c) => c.id === activeClassId) ?? RWD_CURRICULUM_CLASSES[0],
    [activeClassId]
  );

  const activeStep = activeClass.steps[activeStepIdx] ?? activeClass.steps[0];

  const [htmlCode, setHtmlCode] = useState<string>(() => {
    const saved = loadRwdProgress(scopeKey)[activeStep.id];
    return saved?.html ?? activeStep.starterHtml;
  });
  const [cssCode, setCssCode] = useState<string>(() => {
    const saved = loadRwdProgress(scopeKey)[activeStep.id];
    return saved?.css ?? activeStep.starterCss;
  });
  const [activeFile, setActiveFile] = useState<EditorFileTab>(activeStep.focusFile);
  const [viewport, setViewport] = useState<PreviewViewport>('desktop');
  const [showHint, setShowHint] = useState<boolean>(false);
  const [testResults, setTestResults] = useState<RwdTestResult[] | null>(null);
  const [hasJustPassed, setHasJustPassed] = useState<boolean>(false);
  const [legalModalOpen, setLegalModalOpen] = useState<boolean>(false);
  const [expandedPreviewOpen, setExpandedPreviewOpen] = useState<boolean>(false);

  const previewIframeRef = useRef<HTMLIFrameElement | null>(null);
  const htmlTextareaRef = useRef<HTMLTextAreaElement | null>(null);
  const cssTextareaRef = useRef<HTMLTextAreaElement | null>(null);

  // Sync saved progress when signed-in user changes
  useEffect(() => {
    setProgressMap(loadRwdProgress(scopeKey));
  }, [scopeKey]);

  // Load saved code or starter template whenever active step changes
  useEffect(() => {
    const saved = progressMap[activeStep.id];
    setHtmlCode(saved?.html ?? activeStep.starterHtml);
    setCssCode(saved?.css ?? activeStep.starterCss);
    setActiveFile(activeStep.focusFile);
    setShowHint(false);
    setTestResults(null);
    setHasJustPassed(Boolean(saved?.completed));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeStep.id]);

  // Report current RWD class to student activity tracker
  useEffect(() => {
    onActiveClassChange?.(
      `RWD Studio · Class ${String(activeClass.number).padStart(2, '0')}: ${activeClass.shortTitle}`
    );
  }, [activeClass.number, activeClass.shortTitle, onActiveClassChange]);

  // Auto-save code edits locally as student types
  const persistCodeDraft = useCallback(
    (nextHtml: string, nextCss: string, completedOverride?: boolean) => {
      setProgressMap((prev) => {
        const existing = prev[activeStep.id];
        const next: Record<string, RwdStepProgress> = {
          ...prev,
          [activeStep.id]: {
            completed: completedOverride ?? existing?.completed ?? false,
            html: nextHtml,
            css: nextCss,
            updatedAt: Date.now(),
          },
        };
        saveRwdProgress(scopeKey, next);
        return next;
      });
    },
    [activeStep.id, scopeKey]
  );

  const handleHtmlChange = (val: string) => {
    setHtmlCode(val);
    persistCodeDraft(val, cssCode);
  };

  const handleCssChange = (val: string) => {
    setCssCode(val);
    persistCodeDraft(htmlCode, val);
  };

  const handleRunTests = useCallback(() => {
    const iframeDoc = previewIframeRef.current?.contentDocument ?? null;
    const results = runRwdChecks(htmlCode, cssCode, activeStep.checks, iframeDoc);
    setTestResults(results);

    const allPassed = results.every((r) => r.passed);
    if (allPassed) {
      const alreadyDone = Boolean(progressMap[activeStep.id]?.completed);
      setHasJustPassed(true);
      persistCodeDraft(htmlCode, cssCode, true);
      if (!alreadyDone) {
        onAwardXp(activeStep.xpReward);
        playTone('milestone', false);
      } else {
        playTone('success', false);
      }
    } else {
      setHasJustPassed(false);
      playTone('click', false);
    }
  }, [activeStep, cssCode, htmlCode, onAwardXp, persistCodeDraft, progressMap]);

  const handleResetStep = () => {
    setHtmlCode(activeStep.starterHtml);
    setCssCode(activeStep.starterCss);
    setTestResults(null);
    setHasJustPassed(false);
    persistCodeDraft(activeStep.starterHtml, activeStep.starterCss, false);
    playTone('click', false);
  };

  const handleAdvanceNext = () => {
    if (activeStepIdx < activeClass.steps.length - 1) {
      setActiveStepIdx((idx) => idx + 1);
      return;
    }
    const currentClassIdx = RWD_CURRICULUM_CLASSES.findIndex((c) => c.id === activeClass.id);
    if (currentClassIdx >= 0 && currentClassIdx < RWD_CURRICULUM_CLASSES.length - 1) {
      setActiveClassId(RWD_CURRICULUM_CLASSES[currentClassIdx + 1].id);
      setActiveStepIdx(0);
      setShowClassPicker(false);
    }
  };

  const insertSnippet = (snippet: string) => {
    const textarea = activeFile === 'html' ? htmlTextareaRef.current : cssTextareaRef.current;
    const currentValue = activeFile === 'html' ? htmlCode : cssCode;
    const updater = activeFile === 'html' ? handleHtmlChange : handleCssChange;

    if (!textarea) {
      updater(`${currentValue}\n${snippet}`);
      return;
    }

    const start = textarea.selectionStart ?? currentValue.length;
    const end = textarea.selectionEnd ?? currentValue.length;
    const updated = currentValue.slice(0, start) + snippet + currentValue.slice(end);
    updater(updated);

    window.requestAnimationFrame(() => {
      textarea.focus();
      const pos = start + snippet.length;
      textarea.setSelectionRange(pos, pos);
    });
  };

  const handleEditorKeyDown = (
    e: React.KeyboardEvent<HTMLTextAreaElement>,
    fileType: EditorFileTab
  ) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault();
      handleRunTests();
      return;
    }
    if (e.key === 'Tab') {
      e.preventDefault();
      const el = e.currentTarget;
      const start = el.selectionStart;
      const end = el.selectionEnd;
      const val = fileType === 'html' ? htmlCode : cssCode;
      const updated = `${val.slice(0, start)}  ${val.slice(end)}`;
      if (fileType === 'html') {
        handleHtmlChange(updated);
      } else {
        handleCssChange(updated);
      }
      window.requestAnimationFrame(() => {
        el.selectionStart = start + 2;
        el.selectionEnd = start + 2;
      });
    }
  };

  // Summary metrics
  const completedStepsCount = useMemo(
    () =>
      RWD_CURRICULUM_CLASSES.reduce(
        (acc, cls) =>
          acc + cls.steps.filter((s) => Boolean(progressMap[s.id]?.completed)).length,
        0
      ),
    [progressMap]
  );

  const completedClassesCount = useMemo(
    () =>
      RWD_CURRICULUM_CLASSES.filter((cls) =>
        cls.steps.every((s) => Boolean(progressMap[s.id]?.completed))
      ).length,
    [progressMap]
  );

  const completedProjectsCount = useMemo(
    () =>
      RWD_CURRICULUM_CLASSES.filter(
        (cls) =>
          cls.kind === 'certification-project' &&
          cls.steps.every((s) => Boolean(progressMap[s.id]?.completed))
      ).length,
    [progressMap]
  );

  const filteredClasses = useMemo(
    () =>
      stageFilter === 'all'
        ? RWD_CURRICULUM_CLASSES
        : RWD_CURRICULUM_CLASSES.filter((cls) => cls.stage === stageFilter),
    [stageFilter]
  );

  const srcDoc = useMemo(() => buildPreviewSrcDoc(htmlCode, cssCode), [htmlCode, cssCode]);

  const viewportWidthClass =
    viewport === 'mobile'
      ? 'w-[375px] max-w-full'
      : viewport === 'tablet'
      ? 'w-[768px] max-w-full'
      : 'w-full';

  const activeStepPassedChecks = testResults
    ? testResults.filter((t) => t.passed).length
    : 0;

  const isCurrentStepCompleted = Boolean(progressMap[activeStep.id]?.completed);

  const quickSnippets =
    activeFile === 'html'
      ? ['<section>\n  \n</section>', '<div class=""></div>', '<label for=""></label>', '<button type="submit">Submit</button>']
      : ['display: flex;\njustify-content: space-between;', 'display: grid;\ngrid-template-columns: repeat(2, 1fr);', '@media (max-width: 768px) {\n  \n}', 'box-sizing: border-box;'];

  return (
    <div className="space-y-6">
      {/* Studio Overview & Legal Header */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#080D0B] p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span className="font-bold text-emerald-600 dark:text-emerald-400">
              Intech Responsive Web Design Studio
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{TOTAL_RWD_CLASSES} Interactive Classes</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{TOTAL_RWD_PROJECTS} Certification Projects</span>
          </div>
          <h3 className="text-lg sm:text-xl font-extrabold font-display tracking-tight text-slate-900 dark:text-white">
            Learn HTML5 &amp; CSS3 by Building Real Responsive Pages
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Write real HTML &amp; CSS side-by-side with live viewport previews and instant automated code checks across all 20 classes.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <div className="flex items-center gap-4 border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] rounded-xl px-4 py-2.5 text-xs tabular-nums">
            <div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">Classes</p>
              <p className="font-bold text-emerald-600 dark:text-emerald-400">
                {completedClassesCount} / {TOTAL_RWD_CLASSES}
              </p>
            </div>
            <div className="h-7 w-px bg-slate-200 dark:bg-slate-800" />
            <div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">Steps</p>
              <p className="font-bold">
                {completedStepsCount} / {TOTAL_RWD_STEPS}
              </p>
            </div>
            <div className="h-7 w-px bg-slate-200 dark:bg-slate-800" />
            <div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">Projects</p>
              <p className="font-bold">
                {completedProjectsCount} / {TOTAL_RWD_PROJECTS}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setLegalModalOpen(true)}
            className="min-h-10 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] text-xs font-semibold hover:border-emerald-500/60 transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <Scale className="w-3.5 h-3.5 text-emerald-500" />
            <span>Legal &amp; License Terms</span>
          </button>

          <button
            type="button"
            onClick={() => setShowClassPicker((s) => !s)}
            className="min-h-10 px-3.5 py-2 rounded-xl bg-emerald-500 text-slate-950 text-xs font-bold hover:bg-emerald-400 transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>{showClassPicker ? 'Hide 20-Class Map' : 'Browse 20 Classes'}</span>
          </button>
        </div>
      </div>

      {!isSignedIn && (
        <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
          <p className="text-slate-700 dark:text-slate-200">
            All 20 Responsive Web Design workshops run locally right away. Sign in to save XP to your official student leaderboard &amp; portal profile.
          </p>
          <button
            type="button"
            onClick={() => onOpenAuth('signin')}
            className="min-h-10 px-3.5 py-2 rounded-lg bg-emerald-500 text-slate-950 font-bold hover:bg-emerald-400 transition-colors whitespace-nowrap shrink-0"
          >
            Sign In to Sync XP
          </button>
        </div>
      )}

      {/* 20-Class Curriculum Map */}
      {showClassPicker && (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-[#080D0B] p-4 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-200/70 dark:bg-[#0B110F] border border-slate-200 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setStageFilter('all')}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  stageFilter === 'all'
                    ? 'bg-emerald-500 text-slate-950'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                All 20 Classes
              </button>
              {RWD_STAGES.map((st) => (
                <button
                  key={st.stage}
                  type="button"
                  onClick={() => setStageFilter(st.stage)}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    stageFilter === st.stage
                      ? 'bg-emerald-500 text-slate-950'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  Stage {st.stage}
                </button>
              ))}
            </div>

            <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              Showing {filteredClasses.length} of {TOTAL_RWD_CLASSES} classes
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {filteredClasses.map((cls) => {
              const isSelected = cls.id === activeClass.id;
              const doneSteps = cls.steps.filter((s) =>
                Boolean(progressMap[s.id]?.completed)
              ).length;
              const isClassDone = doneSteps === cls.steps.length;

              return (
                <button
                  key={cls.id}
                  type="button"
                  onClick={() => {
                    setActiveClassId(cls.id);
                    setActiveStepIdx(0);
                    setShowClassPicker(false);
                    playTone('click', false);
                  }}
                  className={`text-left p-3.5 rounded-xl border transition-colors min-h-11 flex flex-col justify-between gap-2 ${
                    isSelected
                      ? 'border-emerald-500 bg-emerald-500/12'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] hover:border-emerald-500/60'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center justify-between gap-1 text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                      <span className="font-bold text-emerald-600 dark:text-emerald-400">
                        Class {String(cls.number).padStart(2, '0')} ·{' '}
                        {cls.kind === 'certification-project' ? 'Project' : 'Workshop'}
                      </span>
                      <span>{cls.estimatedMinutes}m</span>
                    </div>
                    <p className="text-xs font-extrabold font-display leading-snug text-slate-900 dark:text-slate-100">
                      {cls.shortTitle}
                    </p>
                  </div>

                  <div className="flex items-center justify-between text-[11px] tabular-nums pt-1.5 border-t border-slate-200/70 dark:border-slate-800/80 text-slate-500 dark:text-slate-400">
                    <span>
                      {doneSteps}/{cls.steps.length} steps
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold">
                      {isClassDone ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                          <span className="text-emerald-600 dark:text-emerald-400">Done</span>
                        </>
                      ) : cls.kind === 'certification-project' ? (
                        <>
                          <Award className="w-3.5 h-3.5 text-amber-500" />
                          <span>Build</span>
                        </>
                      ) : (
                        <span>Open</span>
                      )}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Active Class Header & Step Bar */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span className="font-bold text-emerald-600 dark:text-emerald-400">
              Class {String(activeClass.number).padStart(2, '0')} of {TOTAL_RWD_CLASSES}
            </span>
            <span aria-hidden="true">·</span>
            <span>Stage {activeClass.stage}: {activeClass.stageTitle}</span>
            <span aria-hidden="true">·</span>
            <span>
              {activeClass.kind === 'certification-project' ? 'Certification Project' : 'Guided Workshop'}
            </span>
          </div>
          <h4 className="text-base sm:text-lg font-extrabold font-display text-slate-900 dark:text-white">
            {activeClass.title}
          </h4>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={activeStepIdx === 0}
            onClick={() => setActiveStepIdx((i) => Math.max(0, i - 1))}
            className="min-h-10 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] text-xs font-bold disabled:opacity-40 hover:border-emerald-500/60 transition-colors flex items-center gap-1 whitespace-nowrap shrink-0"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Prev Step</span>
          </button>

          <span className="text-xs font-mono font-bold tabular-nums px-2">
            Step {activeStepIdx + 1} / {activeClass.steps.length}
          </span>

          <button
            type="button"
            disabled={activeStepIdx >= activeClass.steps.length - 1}
            onClick={() =>
              setActiveStepIdx((i) => Math.min(activeClass.steps.length - 1, i + 1))
            }
            className="min-h-10 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] text-xs font-bold disabled:opacity-40 hover:border-emerald-500/60 transition-colors flex items-center gap-1 whitespace-nowrap shrink-0"
          >
            <span>Next Step</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Interactive 3-Pane Coding Studio */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Pane 1: Instructions & Live Test Runner */}
        <section className="lg:col-span-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#080D0B] p-4 sm:p-5 flex flex-col justify-between gap-4">
          <div className="space-y-4">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-bold text-emerald-600 dark:text-emerald-400">
                  {activeStep.title}
                </span>
                <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                  +{activeStep.xpReward} XP · {isCurrentStepCompleted ? 'Completed' : 'In Progress'}
                </span>
              </div>
              <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                {activeStep.instruction}
              </p>
            </div>

            {/* Hint Disclosure */}
            <div>
              <button
                type="button"
                onClick={() => setShowHint((h) => !h)}
                className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline inline-flex items-center gap-1.5"
              >
                <HelpCircle className="w-3.5 h-3.5" />
                <span>{showHint ? 'Hide Hint' : 'Show Hint'}</span>
              </button>
              {showHint && (
                <p className="mt-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-3 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {activeStep.hint}
                </p>
              )}
            </div>

            {/* Run Tests & Reset Controls */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleRunTests}
                className="flex-1 min-h-11 px-4 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-extrabold text-xs hover:bg-emerald-400 transition-colors flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Check My Code</span>
              </button>

              <button
                type="button"
                onClick={handleResetStep}
                className="min-h-11 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] text-xs font-semibold hover:border-emerald-500/60 transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Step</span>
              </button>
            </div>

            {/* Pass Banner */}
            {hasJustPassed && testResults && (
              <div className="rounded-xl border border-emerald-500/50 bg-emerald-500/12 p-3.5 space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                  <Trophy className="w-4 h-4 shrink-0" />
                  <span>
                    All {activeStep.checks.length} checks passed! (+{activeStep.xpReward} XP)
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleAdvanceNext}
                  className="w-full min-h-10 px-4 py-2 rounded-lg bg-emerald-500 text-slate-950 font-extrabold text-xs hover:bg-emerald-400 transition-colors flex items-center justify-center gap-1.5"
                >
                  <span>
                    {activeStepIdx < activeClass.steps.length - 1
                      ? 'Continue to Next Step'
                      : activeClass.number < TOTAL_RWD_CLASSES
                      ? `Advance to Class ${String(activeClass.number + 1).padStart(2, '0')}`
                      : 'Curriculum Completed'}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            {/* Requirements / Automated Test Output */}
            <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-slate-800">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-700 dark:text-slate-300">
                  Test Checklist
                </span>
                <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                  {testResults
                    ? `${activeStepPassedChecks}/${activeStep.checks.length} passed`
                    : `${activeStep.checks.length} checks ready`}
                </span>
              </div>

              <ul className="space-y-2">
                {activeStep.checks.map((chk) => {
                  const res = testResults?.find((r) => r.checkId === chk.id);
                  return (
                    <li
                      key={chk.id}
                      className={`rounded-lg border p-2.5 text-xs space-y-1 ${
                        res
                          ? res.passed
                            ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-900 dark:text-emerald-100'
                            : 'border-red-500/40 bg-red-500/10 text-red-900 dark:text-red-100'
                          : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <div className="flex items-start gap-2">
                        {res ? (
                          res.passed ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          ) : (
                            <XCircle className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
                          )
                        ) : (
                          <Code2 className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                        )}
                        <div className="space-y-0.5 flex-1">
                          <p className="font-medium leading-snug">
                            {res ? (res.passed ? '[PASS] ' : '[NEEDED] ') : ''}
                            {chk.description}
                          </p>
                          {res && !res.passed && res.reason && (
                            <p className="text-[11px] opacity-90">{res.reason}</p>
                          )}
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <p className="text-[11px] text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-200 dark:border-slate-800">
            Tip: Press <kbd className="font-mono px-1 py-0.5 rounded border border-slate-300 dark:border-slate-700">Ctrl+Enter</kbd> in the editor anytime to run tests.
          </p>
        </section>

        {/* Pane 2: Dual-Tab HTML5 & CSS3 Code Editor */}
        <section className="lg:col-span-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-[#0B110F] text-slate-100 flex flex-col overflow-hidden min-h-[460px]">
          <div className="flex items-center justify-between gap-2 px-3 py-2.5 border-b border-slate-800 bg-[#080D0B]">
            <div className="flex items-center gap-1 p-0.5 rounded-lg bg-[#050807] border border-slate-800">
              <button
                type="button"
                onClick={() => setActiveFile('html')}
                className={`px-3 py-1.5 rounded-md text-xs font-mono font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  activeFile === 'html'
                    ? 'bg-emerald-500 text-slate-950'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                index.html{activeStep.focusFile === 'html' ? ' *' : ''}
              </button>
              <button
                type="button"
                onClick={() => setActiveFile('css')}
                className={`px-3 py-1.5 rounded-md text-xs font-mono font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  activeFile === 'css'
                    ? 'bg-emerald-500 text-slate-950'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                styles.css{activeStep.focusFile === 'css' ? ' *' : ''}
              </button>
            </div>

            <span className="text-[11px] font-mono text-slate-400 tabular-nums whitespace-nowrap shrink-0">
              {(activeFile === 'html' ? htmlCode : cssCode).split('\n').length} lines
            </span>
          </div>

          {/* Quick Syntax Insert Helpers */}
          <div className="px-3 py-2 border-b border-slate-800/80 flex items-center gap-1.5 overflow-x-auto bg-[#080D0B]/70">
            <span className="text-[10px] font-mono text-slate-400 shrink-0">Insert:</span>
            {quickSnippets.map((snip, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => insertSnippet(snip)}
                className="px-2 py-1 rounded border border-slate-700 bg-[#050807] text-[11px] font-mono text-emerald-400 hover:border-emerald-500 transition-colors whitespace-nowrap shrink-0"
              >
                {snip.split('\n')[0].slice(0, 22)}
              </button>
            ))}
          </div>

          {activeFile === 'html' ? (
            <textarea
              ref={htmlTextareaRef}
              aria-label="HTML code editor"
              spellCheck={false}
              value={htmlCode}
              onChange={(e) => handleHtmlChange(e.target.value)}
              onKeyDown={(e) => handleEditorKeyDown(e, 'html')}
              className="flex-1 w-full p-4 bg-[#0B110F] text-emerald-100 font-mono text-xs leading-relaxed resize-none focus:outline-none min-h-[380px]"
            />
          ) : (
            <textarea
              ref={cssTextareaRef}
              aria-label="CSS stylesheet editor"
              spellCheck={false}
              value={cssCode}
              onChange={(e) => handleCssChange(e.target.value)}
              onKeyDown={(e) => handleEditorKeyDown(e, 'css')}
              className="flex-1 w-full p-4 bg-[#0B110F] text-sky-100 font-mono text-xs leading-relaxed resize-none focus:outline-none min-h-[380px]"
            />
          )}
        </section>

        {/* Pane 3: Live Responsive Preview */}
        <section className="lg:col-span-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-[#080D0B] flex flex-col overflow-hidden min-h-[460px]">
          <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F]">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-200">
              <Eye className="w-3.5 h-3.5 text-emerald-500" />
              <span>Live Preview</span>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                aria-label="Mobile 375px preview"
                onClick={() => setViewport('mobile')}
                className={`p-1.5 rounded-lg border text-xs transition-colors ${
                  viewport === 'mobile'
                    ? 'border-emerald-500 bg-emerald-500 text-slate-950'
                    : 'border-slate-200 dark:border-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                aria-label="Tablet 768px preview"
                onClick={() => setViewport('tablet')}
                className={`p-1.5 rounded-lg border text-xs transition-colors ${
                  viewport === 'tablet'
                    ? 'border-emerald-500 bg-emerald-500 text-slate-950'
                    : 'border-slate-200 dark:border-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Tablet className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                aria-label="Desktop full width preview"
                onClick={() => setViewport('desktop')}
                className={`p-1.5 rounded-lg border text-xs transition-colors ${
                  viewport === 'desktop'
                    ? 'border-emerald-500 bg-emerald-500 text-slate-950'
                    : 'border-slate-200 dark:border-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Monitor className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                aria-label="Expand preview modal"
                onClick={() => setExpandedPreviewOpen(true)}
                className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-500 hover:text-emerald-500 transition-colors ml-1"
              >
                <Maximize2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="flex-1 p-3 overflow-auto flex justify-center bg-slate-200/70 dark:bg-[#050807]">
            <iframe
              ref={previewIframeRef}
              title="Intech Responsive Web Design Live Preview"
              sandbox="allow-same-origin"
              srcDoc={srcDoc}
              className={`${viewportWidthClass} h-full min-h-[390px] bg-white rounded-lg border border-slate-300 dark:border-slate-700 transition-all`}
            />
          </div>
        </section>
      </div>

      {/* Expanded Preview Modal */}
      {expandedPreviewOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Expanded responsive preview"
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm p-4 sm:p-6 flex items-center justify-center"
        >
          <div className="w-full max-w-6xl h-[85vh] rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] flex flex-col overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-3 text-xs font-bold">
                <span>
                  Class {String(activeClass.number).padStart(2, '0')} · {activeClass.shortTitle}
                </span>
                <span className="text-slate-500 dark:text-slate-400">
                  Viewport: {viewport === 'mobile' ? '375px Mobile' : viewport === 'tablet' ? '768px Tablet' : 'Full Desktop'}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setExpandedPreviewOpen(false)}
                className="min-h-10 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 text-xs font-bold hover:border-emerald-500 flex items-center gap-1.5"
              >
                <X className="w-4 h-4" />
                <span>Close</span>
              </button>
            </div>
            <div className="flex-1 p-4 overflow-auto flex justify-center bg-slate-100 dark:bg-[#050807]">
              <iframe
                title="Expanded Responsive Web Design Preview"
                sandbox="allow-same-origin"
                srcDoc={srcDoc}
                className={`${viewportWidthClass} h-full bg-white rounded-lg border border-slate-300 dark:border-slate-700`}
              />
            </div>
          </div>
        </div>
      )}

      {/* Legal, Copyright & BSD-3-Clause Attribution Modal */}
      {legalModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Legal and Open-Source Licensing Terms"
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm p-4 sm:p-6 flex items-center justify-center"
        >
          <div className="w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-6 space-y-5">
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
              <div className="space-y-1">
                <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                  Intech Digital Academy · Legal &amp; Open-Source Compliance
                </p>
                <h3 className="text-lg font-extrabold font-display">
                  Curriculum Ownership, Non-Affiliation &amp; BSD-3-Clause Terms
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLegalModalOpen(false)}
                aria-label="Close legal terms dialog"
                className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-emerald-500"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] p-4 space-y-1.5">
                <p className="font-bold text-slate-900 dark:text-white">
                  1. Independent Institution Notice (No Endorsement)
                </p>
                <p>
                  Intech Digital Academy operates independently and is <strong>not affiliated with, sponsored by, or endorsed by freeCodeCamp.org</strong>. No freeCodeCamp trademarks, logos, or hosted assets are used or framed within this platform.
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] p-4 space-y-1.5">
                <p className="font-bold text-slate-900 dark:text-white">
                  2. Curriculum Copyright Compliance
                </p>
                <p>
                  Per the official <code className="text-xs">freeCodeCamp/freeCodeCamp</code> repository README, learning resources in freeCodeCamp&apos;s <code className="text-xs">/curriculum</code> directory remain <strong>Copyright © 2014 freeCodeCamp.org</strong> (not openly licensed for verbatim republication). To honor their copyright and Terms of Service, all 20 Responsive Web Design classes, challenge prompts, starter templates, SVG illustrations, and DOM/CSS assertion checks inside Intech Digital Academy are <strong>original works authored for Intech students</strong> following industry-standard HTML5 &amp; CSS3 pedagogy.
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] p-4 space-y-2">
                <p className="font-bold text-slate-900 dark:text-white">
                  3. Open-Source Software License Reference (BSD 3-Clause)
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  freeCodeCamp&apos;s open-source platform software is distributed under the BSD 3-Clause License (Copyright (c) 2014, freeCodeCamp. All rights reserved), which forbids using the copyright holder&apos;s name to endorse or promote derived products without written permission.
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <a
                    href="https://www.freecodecamp.org"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
                  >
                    <span>Visit freeCodeCamp.org</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href="https://github.com/freeCodeCamp/freeCodeCamp"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
                  >
                    <span>BSD-3-Clause Repository</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href="https://www.freecodecamp.org/news/terms-of-service/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
                  >
                    <span>Terms of Service</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setLegalModalOpen(false)}
                className="min-h-10 px-5 py-2 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs hover:bg-emerald-400 transition-colors"
              >
                Got It
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
