import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  CircleDashed,
  ClipboardCheck,
  ExternalLink,
  Laptop,
  RotateCcw,
  Scale,
  Sparkles,
  Trophy,
  X,
  XCircle,
} from 'lucide-react';
import {
  COMPUTER_BASICS_BLOCKS,
  TOTAL_COMPUTER_BASICS_STEPS,
} from '../data/course01/computerBasicsData';
import { playTone } from '../lib/soundFx';
import type {
  ComputerBasicsProgressStore,
  ComputerBasicsStep,
} from '../types/computerBasicsLab';
import { LessonAudioPlayer } from './LessonAudioPlayer';

interface ComputerBasicsStudioViewProps {
  studentUid?: string | null;
  isSignedIn: boolean;
  onAwardXp: (xp: number) => void;
  onOpenAuth: (mode?: 'signin' | 'signup') => void;
  onActiveStepChange?: (stepLabel: string) => void;
}

const CB_STORAGE_PREFIX = 'intech_computer_basics_v1_';

const EMPTY_CB_PROGRESS: ComputerBasicsProgressStore = {
  passedStepIds: {},
  answersByStep: {},
};

function loadProgress(scopeKey: string): ComputerBasicsProgressStore {
  try {
    const raw = localStorage.getItem(`${CB_STORAGE_PREFIX}${scopeKey}`);
    if (!raw) return EMPTY_CB_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<ComputerBasicsProgressStore>;
    return {
      passedStepIds: parsed.passedStepIds ?? {},
      answersByStep: parsed.answersByStep ?? {},
    };
  } catch {
    return EMPTY_CB_PROGRESS;
  }
}

function saveProgress(scopeKey: string, store: ComputerBasicsProgressStore): void {
  try {
    localStorage.setItem(`${CB_STORAGE_PREFIX}${scopeKey}`, JSON.stringify(store));
  } catch {
    // Ignore storage quota errors
  }
}

export function ComputerBasicsStudioView({
  studentUid = null,
  isSignedIn,
  onAwardXp,
  onOpenAuth,
  onActiveStepChange,
}: ComputerBasicsStudioViewProps) {
  const scopeKey = studentUid || 'guest';

  const allSteps: ComputerBasicsStep[] = useMemo(
    () => COMPUTER_BASICS_BLOCKS.flatMap((b) => b.steps),
    []
  );

  const [progress, setProgress] = useState<ComputerBasicsProgressStore>(() =>
    loadProgress(scopeKey)
  );
  const [expandedBlocks, setExpandedBlocks] = useState<Record<string, boolean>>({
    'cb-block-1': true,
    'cb-block-2': true,
    'cb-block-3': false,
    'cb-block-4': false,
    'cb-block-5': false,
  });
  const [activeStepId, setActiveStepId] = useState<string>(allSteps[0].id);
  const [submittedThisView, setSubmittedThisView] = useState<Record<string, boolean>>({});
  const [legalModalOpen, setLegalModalOpen] = useState<boolean>(false);

  useEffect(() => {
    setProgress(loadProgress(scopeKey));
  }, [scopeKey]);

  const activeStep = useMemo(
    () => allSteps.find((s) => s.id === activeStepId) ?? allSteps[0],
    [activeStepId, allSteps]
  );

  const activeBlock = useMemo(
    () => COMPUTER_BASICS_BLOCKS.find((b) => b.id === activeStep.blockId) ?? COMPUTER_BASICS_BLOCKS[0],
    [activeStep.blockId]
  );

  useEffect(() => {
    onActiveStepChange?.(
      `Computers · Step ${String(activeStep.stepNumber).padStart(2, '0')}: ${activeStep.title}`
    );
  }, [activeStep.stepNumber, activeStep.title, onActiveStepChange]);

  const completedCount = useMemo(
    () => allSteps.filter((s) => Boolean(progress.passedStepIds[s.id])).length,
    [allSteps, progress.passedStepIds]
  );

  const progressPct = Math.round((completedCount / TOTAL_COMPUTER_BASICS_STEPS) * 100);

  const currentStepAnswers = progress.answersByStep[activeStep.id] ?? {};
  const isStepPassed = Boolean(progress.passedStepIds[activeStep.id]);
  const isStepRevealed = Boolean(submittedThisView[activeStep.id]) || isStepPassed;

  const correctCount = useMemo(
    () =>
      activeStep.checkQuestions.reduce((acc, q) => {
        return currentStepAnswers[q.id] === q.correctIndex ? acc + 1 : acc;
      }, 0),
    [activeStep.checkQuestions, currentStepAnswers]
  );

  const passTarget =
    activeStep.kind === 'Quiz'
      ? Math.ceil(activeStep.checkQuestions.length * 0.7)
      : activeStep.checkQuestions.length;

  const handleSelectOption = (questionId: string, optionIdx: number) => {
    if (isStepRevealed) return;
    setProgress((prev) => {
      const next: ComputerBasicsProgressStore = {
        ...prev,
        answersByStep: {
          ...prev.answersByStep,
          [activeStep.id]: {
            ...(prev.answersByStep[activeStep.id] ?? {}),
            [questionId]: optionIdx,
          },
        },
      };
      saveProgress(scopeKey, next);
      return next;
    });
    playTone('click', false);
  };

  const handleSubmitStepCheck = () => {
    const answeredCount = Object.keys(currentStepAnswers).length;
    if (answeredCount < activeStep.checkQuestions.length) return;

    const passed = correctCount >= passTarget;
    setSubmittedThisView((prev) => ({ ...prev, [activeStep.id]: true }));

    if (passed) {
      const alreadyPassed = Boolean(progress.passedStepIds[activeStep.id]);
      setProgress((prev) => {
        const next: ComputerBasicsProgressStore = {
          ...prev,
          passedStepIds: {
            ...prev.passedStepIds,
            [activeStep.id]: true,
          },
        };
        saveProgress(scopeKey, next);
        return next;
      });
      if (!alreadyPassed) {
        onAwardXp(activeStep.xpReward);
        playTone('milestone', false);
      } else {
        playTone('success', false);
      }
    } else {
      playTone('click', false);
    }
  };

  const handleRetryStep = () => {
    setSubmittedThisView((prev) => ({ ...prev, [activeStep.id]: false }));
    setProgress((prev) => {
      const next: ComputerBasicsProgressStore = {
        ...prev,
        answersByStep: {
          ...prev.answersByStep,
          [activeStep.id]: {},
        },
      };
      saveProgress(scopeKey, next);
      return next;
    });
    playTone('click', false);
  };

  const openStepByIndex = useCallback(
    (idx: number) => {
      const target = allSteps[Math.max(0, Math.min(idx, allSteps.length - 1))];
      if (!target) return;
      setActiveStepId(target.id);
      setExpandedBlocks((prev) => ({ ...prev, [target.blockId]: true }));
      playTone('click', false);
    },
    [allSteps]
  );

  const audioText = useMemo(() => {
    return `Computers. Computer Basics. Step ${activeStep.stepNumber} of ${TOTAL_COMPUTER_BASICS_STEPS}: ${activeStep.title}. ${activeStep.intro} ${activeStep.paragraphs.join(' ')} Key takeaways: ${activeStep.keyTakeaways.join(' ')}`;
  }, [activeStep]);

  const activeGlobalIndex = allSteps.findIndex((s) => s.id === activeStep.id);

  return (
    <div className="space-y-6">
      {/* Computers / Computer Basics Progress Overview */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#080D0B] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span className="font-bold text-emerald-600 dark:text-emerald-400 inline-flex items-center gap-1.5">
                <Laptop className="w-3.5 h-3.5" />
                <span>Computers · Computer Basics</span>
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums font-semibold text-slate-700 dark:text-slate-200">
                {completedCount} of {TOTAL_COMPUTER_BASICS_STEPS} steps complete
              </span>
              <span aria-hidden="true">·</span>
              <span>Course 01 Interactive Track</span>
            </div>
            <h3 className="text-lg sm:text-xl font-extrabold font-display tracking-tight text-slate-900 dark:text-white">
              Computers &amp; Computer Basics ({TOTAL_COMPUTER_BASICS_STEPS} Steps)
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Work step-by-step through hardware, pointing devices, Internet providers, safe logins, developer tools, file systems, web browsing, review, and the final mastery quiz.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setLegalModalOpen(true)}
              className="min-h-10 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] text-xs font-semibold hover:border-emerald-500/60 transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <Scale className="w-3.5 h-3.5 text-emerald-500" />
              <span>Legal &amp; License Terms</span>
            </button>
          </div>
        </div>

        {/* Clean Linear Completion Bar */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs tabular-nums">
            <span className="font-semibold text-slate-700 dark:text-slate-300">
              Computer Basics Completion
            </span>
            <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
              {completedCount} / {TOTAL_COMPUTER_BASICS_STEPS} ({progressPct}%)
            </span>
          </div>
          <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-emerald-500 transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>

      {!isSignedIn && (
        <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
          <p className="text-slate-700 dark:text-slate-200">
            All 16 Computer Basics steps work immediately. Sign in to sync earned XP and listen to built-in lesson voice playback.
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

      {/* Two-Column Interactive Curriculum Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Sidebar: 5 Expandable Blocks / 16 Steps */}
        <aside className="lg:col-span-5 space-y-3">
          {COMPUTER_BASICS_BLOCKS.map((block) => {
            const isExpanded = Boolean(expandedBlocks[block.id]);
            const blockPassedCount = block.steps.filter((s) =>
              Boolean(progress.passedStepIds[s.id])
            ).length;
            const blockStatusLabel =
              blockPassedCount === 0
                ? 'Not started'
                : blockPassedCount === block.steps.length
                ? 'Completed'
                : `${blockPassedCount} of ${block.steps.length} passed`;

            return (
              <div
                key={block.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-[#080D0B] overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  onClick={() =>
                    setExpandedBlocks((prev) => ({ ...prev, [block.id]: !isExpanded }))
                  }
                  className="w-full p-4 text-left flex items-start justify-between gap-3 hover:bg-white/60 dark:hover:bg-[#0B110F]/70 transition-colors"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                      <span className="font-bold text-emerald-600 dark:text-emerald-400">
                        {block.kind}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums font-medium">{blockStatusLabel}</span>
                    </div>
                    <h4 className="text-sm font-extrabold font-display text-slate-900 dark:text-slate-100 leading-snug">
                      {block.title}
                    </h4>
                  </div>

                  {isExpanded ? (
                    <ChevronUp className="w-4 h-4 text-slate-400 shrink-0 mt-1" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-400 shrink-0 mt-1" />
                  )}
                </button>

                {isExpanded && (
                  <div className="border-t border-slate-200 dark:border-slate-800/80 divide-y divide-slate-200/70 dark:divide-slate-800/70 bg-white dark:bg-[#0B110F]">
                    {block.steps.map((step) => {
                      const passed = Boolean(progress.passedStepIds[step.id]);
                      const isActive = step.id === activeStep.id;

                      return (
                        <button
                          key={step.id}
                          type="button"
                          onClick={() => {
                            setActiveStepId(step.id);
                            playTone('click', false);
                          }}
                          className={`w-full px-4 py-3 text-left flex items-start gap-3 transition-colors ${
                            isActive
                              ? 'bg-emerald-500/12 text-slate-950 dark:text-white'
                              : 'hover:bg-slate-50 dark:hover:bg-[#080D0B] text-slate-700 dark:text-slate-300'
                          }`}
                        >
                          {passed ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          ) : (
                            <CircleDashed
                              className={`w-4 h-4 shrink-0 mt-0.5 ${
                                isActive ? 'text-emerald-500' : 'text-slate-400'
                              }`}
                            />
                          )}

                          <div className="flex-1 min-w-0 space-y-0.5">
                            <p className="text-xs font-bold leading-snug">{step.title}</p>
                            <div className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                              <span>Step {step.stepNumber}</span>
                              <span aria-hidden="true">·</span>
                              <span
                                className={
                                  passed
                                    ? 'text-emerald-600 dark:text-emerald-400 font-semibold'
                                    : ''
                                }
                              >
                                {passed ? 'Passed' : 'Not Passed'}
                              </span>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </aside>

        {/* Right Workspace: Lesson Theory + Comprehension Check / Quiz */}
        <section className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#080D0B] p-5 sm:p-6 space-y-6">
          {/* Active Step Header */}
          <div className="space-y-2 border-b border-slate-200 dark:border-slate-800 pb-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">
                  Step {activeStep.stepNumber} of {TOTAL_COMPUTER_BASICS_STEPS}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeBlock.title}</span>
                <span aria-hidden="true">·</span>
                <span>{activeStep.kind}</span>
              </div>

              <span
                className={`inline-flex items-center gap-1 font-bold ${
                  isStepPassed
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                {isStepPassed ? (
                  <CheckCircle2 className="w-3.5 h-3.5" />
                ) : (
                  <CircleDashed className="w-3.5 h-3.5" />
                )}
                <span>{isStepPassed ? 'Passed' : 'Not Passed'}</span>
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl font-extrabold font-display tracking-tight text-slate-900 dark:text-white">
              {activeStep.title}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {activeStep.intro}
            </p>
          </div>

          {/* Optional Audio Player */}
          {isSignedIn && (
            <LessonAudioPlayer
              title={`Step ${activeStep.stepNumber}: ${activeStep.title}`}
              text={audioText}
            />
          )}

          {/* Prose Content */}
          <div className="space-y-3 text-sm sm:text-[15px] text-slate-800 dark:text-slate-200 leading-relaxed">
            {activeStep.paragraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          {/* Key Takeaways */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-4 space-y-2.5">
            <p className="text-xs font-extrabold font-display text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Key Points to Remember</span>
            </p>
            <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
              {activeStep.keyTakeaways.map((tip, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-emerald-500 font-bold mt-0.5">•</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Structured Reference Table */}
          {activeStep.comparisonTable && (
            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F]">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-100/70 dark:bg-[#050807]">
                    {activeStep.comparisonTable.headers.map((h) => (
                      <th
                        key={h}
                        scope="col"
                        className="px-3.5 py-2.5 font-extrabold text-slate-700 dark:text-slate-200"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800/70">
                  {activeStep.comparisonTable.rows.map((row, rIdx) => (
                    <tr key={rIdx}>
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`px-3.5 py-2.5 ${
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

          {/* Step Check / Quiz Area */}
          <div className="rounded-xl border-2 border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-4 sm:p-5 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-extrabold font-display text-emerald-600 dark:text-emerald-400">
                <ClipboardCheck className="w-4 h-4" />
                <span>
                  {activeStep.kind === 'Quiz'
                    ? `Computer Basics Mastery Quiz (${activeStep.checkQuestions.length} Questions · Pass >= 70%)`
                    : 'Step Comprehension Check'}
                </span>
              </div>
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                +{activeStep.xpReward} XP on pass
              </span>
            </div>

            <div className="space-y-5">
              {activeStep.checkQuestions.map((q, qIdx) => {
                const picked = currentStepAnswers[q.id];
                const isCorrect = picked === q.correctIndex;

                return (
                  <div key={q.id} className="space-y-2.5">
                    <p className="text-sm font-bold text-slate-900 dark:text-slate-100 leading-snug">
                      {activeStep.checkQuestions.length > 1 ? `${qIdx + 1}. ` : ''}
                      {q.prompt}
                    </p>

                    <div className="space-y-2">
                      {q.options.map((opt, optIdx) => {
                        const letter = String.fromCharCode(65 + optIdx);
                        const selected = picked === optIdx;
                        const rightOpt = optIdx === q.correctIndex;

                        let cls =
                          'border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#080D0B] hover:border-emerald-500/60 text-slate-800 dark:text-slate-200';
                        if (isStepRevealed) {
                          if (rightOpt) {
                            cls =
                              'border-emerald-500 bg-emerald-500/15 text-emerald-950 dark:text-emerald-100 font-semibold';
                          } else if (selected && !rightOpt) {
                            cls =
                              'border-red-500 bg-red-500/15 text-red-950 dark:text-red-100';
                          } else {
                            cls =
                              'border-slate-200 dark:border-slate-800/60 bg-slate-50/40 dark:bg-[#080D0B]/50 opacity-70';
                          }
                        } else if (selected) {
                          cls =
                            'border-2 border-emerald-500 bg-emerald-500/12 text-slate-950 dark:text-white font-bold';
                        }

                        return (
                          <button
                            key={optIdx}
                            type="button"
                            onClick={() => handleSelectOption(q.id, optIdx)}
                            className={`w-full min-h-11 px-3.5 py-2.5 rounded-xl border text-left text-xs sm:text-sm transition-colors flex items-start gap-2.5 ${cls}`}
                          >
                            <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400 shrink-0">
                              {letter}.
                            </span>
                            <span className="flex-1 leading-relaxed">{opt}</span>
                            {isStepRevealed && rightOpt && (
                              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                            )}
                            {isStepRevealed && selected && !rightOpt && (
                              <XCircle className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {isStepRevealed && (
                      <p
                        className={`rounded-lg border p-3 text-xs leading-relaxed ${
                          isCorrect
                            ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-900 dark:text-emerald-100'
                            : 'border-amber-500/35 bg-amber-500/10 text-amber-950 dark:text-amber-100'
                        }`}
                      >
                        <strong>Explanation:</strong> {q.explanation}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Submit / Result / Advance Controls */}
            <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
              {!isStepRevealed ? (
                <button
                  type="button"
                  disabled={
                    Object.keys(currentStepAnswers).length < activeStep.checkQuestions.length
                  }
                  onClick={handleSubmitStepCheck}
                  className="min-h-11 px-5 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-extrabold text-xs disabled:opacity-45 hover:bg-emerald-400 transition-colors flex items-center gap-2 whitespace-nowrap shrink-0"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>
                    {activeStep.kind === 'Quiz'
                      ? `Submit Quiz (${Object.keys(currentStepAnswers).length}/${activeStep.checkQuestions.length})`
                      : 'Check Answer & Mark Step Passed'}
                  </span>
                </button>
              ) : (
                <div className="flex flex-wrap items-center gap-3 w-full justify-between">
                  <div className="flex items-center gap-2 text-xs font-bold">
                    {correctCount >= passTarget || isStepPassed ? (
                      <>
                        <Trophy className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span className="text-emerald-600 dark:text-emerald-400">
                          Step Passed ({correctCount}/{activeStep.checkQuestions.length})
                        </span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0" />
                        <span className="text-red-600 dark:text-red-400">
                          Score: {correctCount}/{activeStep.checkQuestions.length} — Need{' '}
                          {passTarget} to pass
                        </span>
                      </>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={handleRetryStep}
                      className="min-h-10 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-bold hover:border-emerald-500 transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Try Again</span>
                    </button>

                    {activeGlobalIndex < allSteps.length - 1 && (
                      <button
                        type="button"
                        onClick={() => openStepByIndex(activeGlobalIndex + 1)}
                        className="min-h-10 px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 text-xs font-extrabold hover:bg-emerald-400 transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
                      >
                        <span>Next Step</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Step Footer Navigation */}
          <div className="flex items-center justify-between gap-3 pt-2 border-t border-slate-200 dark:border-slate-800">
            <button
              type="button"
              disabled={activeGlobalIndex <= 0}
              onClick={() => openStepByIndex(activeGlobalIndex - 1)}
              className="min-h-10 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] text-xs font-bold disabled:opacity-40 hover:border-emerald-500/60 transition-colors flex items-center gap-1.5"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous Step</span>
            </button>

            <span className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
              {activeStep.stepNumber} / {TOTAL_COMPUTER_BASICS_STEPS}
            </span>

            <button
              type="button"
              disabled={activeGlobalIndex >= allSteps.length - 1}
              onClick={() => openStepByIndex(activeGlobalIndex + 1)}
              className="min-h-10 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] text-xs font-bold disabled:opacity-40 hover:border-emerald-500/60 transition-colors flex items-center gap-1.5"
            >
              <span>Next Step</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      </div>

      {/* Legal & Compliance Modal */}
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
                  Intech Digital Academy · Legal &amp; Curriculum Notice
                </p>
                <h3 className="text-lg font-extrabold font-display">
                  Independent Curriculum Authorship &amp; BSD-3-Clause Compliance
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

            <div className="space-y-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              <p>
                Intech Digital Academy is an independent educational platform and is{' '}
                <strong>not affiliated with, sponsored by, or endorsed by freeCodeCamp.org</strong>.
              </p>
              <p>
                To respect freeCodeCamp.org&apos;s <code className="text-xs">/curriculum</code>{' '}
                copyright (<strong>Copyright © 2014 freeCodeCamp.org</strong>) and Terms of
                Service while following standard BSD-3-Clause non-endorsement terms, all 16
                Computer Basics lessons, examples, tables, and mastery quiz questions in Course 01
                are <strong>original works written for Intech Digital Academy</strong>.
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <a
                  href="https://www.freecodecamp.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
                >
                  <span>freeCodeCamp.org</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://github.com/freeCodeCamp/freeCodeCamp/blob/main/LICENSE.md"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
                >
                  <span>BSD-3-Clause Software License</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setLegalModalOpen(false)}
                className="min-h-10 px-5 py-2 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs hover:bg-emerald-400 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
