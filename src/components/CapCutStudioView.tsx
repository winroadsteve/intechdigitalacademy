import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Film,
  HelpCircle,
  LayoutGrid,
  Play,
  RotateCcw,
  Scissors,
  Sliders,
  Trophy,
  Volume2,
  XCircle,
} from 'lucide-react';
import {
  VIDEO_LAB_STAGES,
  VIDEO_PRACTICE_PROJECTS,
  simulateVideoMetrics,
  type VideoEditConfig,
} from '../data/course09/videoProjectsData';
import { playTone } from '../lib/soundFx';

interface CapCutStudioViewProps {
  studentUid?: string | null;
  isSignedIn: boolean;
  onAwardXp: (xp: number) => void;
  onOpenAuth: (mode?: 'signin' | 'signup') => void;
  onActiveProjectChange?: (label: string) => void;
}

interface VideoProjectProgress {
  completed: boolean;
  config: VideoEditConfig;
  updatedAt: number;
}

interface VideoCheckOutput {
  label: string;
  passed: boolean;
}

const CAPCUT_STUDIO_PREFIX = 'intech_capcut_studio_v1_';

function loadVideoProgress(scopeKey: string): Record<string, VideoProjectProgress> {
  try {
    const raw = localStorage.getItem(`${CAPCUT_STUDIO_PREFIX}${scopeKey}`);
    return raw ? (JSON.parse(raw) as Record<string, VideoProjectProgress>) : {};
  } catch {
    return {};
  }
}

function saveVideoProgress(scopeKey: string, map: Record<string, VideoProjectProgress>): void {
  try {
    localStorage.setItem(`${CAPCUT_STUDIO_PREFIX}${scopeKey}`, JSON.stringify(map));
  } catch {
    // Ignore storage quota errors
  }
}

export function CapCutStudioView({
  studentUid = null,
  isSignedIn,
  onAwardXp,
  onOpenAuth,
  onActiveProjectChange,
}: CapCutStudioViewProps) {
  const scopeKey = studentUid || 'guest';

  const [progressMap, setProgressMap] = useState<Record<string, VideoProjectProgress>>(() =>
    loadVideoProgress(scopeKey)
  );
  const [stageFilter, setStageFilter] = useState<'all' | 1 | 2 | 3 | 4>('all');
  const [showMap, setShowMap] = useState<boolean>(true);
  const [activeId, setActiveId] = useState<string>(VIDEO_PRACTICE_PROJECTS[0].id);

  const activeProject = useMemo(
    () => VIDEO_PRACTICE_PROJECTS.find((p) => p.id === activeId) ?? VIDEO_PRACTICE_PROJECTS[0],
    [activeId]
  );

  const activeIdx = useMemo(
    () => VIDEO_PRACTICE_PROJECTS.findIndex((p) => p.id === activeProject.id),
    [activeProject.id]
  );

  const [config, setConfig] = useState<VideoEditConfig>(() => {
    const saved = loadVideoProgress(scopeKey)[activeProject.id];
    return saved?.config ?? activeProject.starter;
  });
  const [showHint, setShowHint] = useState<boolean>(false);
  const [checkResults, setCheckResults] = useState<VideoCheckOutput[] | null>(null);
  const [hasJustPassed, setHasJustPassed] = useState<boolean>(false);

  useEffect(() => {
    setProgressMap(loadVideoProgress(scopeKey));
  }, [scopeKey]);

  useEffect(() => {
    const saved = progressMap[activeProject.id];
    setConfig(saved?.config ?? activeProject.starter);
    setShowHint(false);
    setCheckResults(null);
    setHasJustPassed(Boolean(saved?.completed));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeProject.id]);

  useEffect(() => {
    onActiveProjectChange?.(`CapCut Lab · ${activeProject.title}`);
  }, [activeProject.title, onActiveProjectChange]);

  const persistConfig = useCallback(
    (nextCfg: VideoEditConfig, completedOverride?: boolean) => {
      setProgressMap((prev) => {
        const existing = prev[activeProject.id];
        const next: Record<string, VideoProjectProgress> = {
          ...prev,
          [activeProject.id]: {
            completed: completedOverride ?? existing?.completed ?? false,
            config: nextCfg,
            updatedAt: Date.now(),
          },
        };
        saveVideoProgress(scopeKey, next);
        return next;
      });
    },
    [activeProject.id, scopeKey]
  );

  const updateField = <K extends keyof VideoEditConfig>(key: K, value: VideoEditConfig[K]) => {
    setConfig((prev) => {
      const next = { ...prev, [key]: value };
      persistConfig(next);
      return next;
    });
  };

  const handleRunVerify = useCallback(() => {
    const results: VideoCheckOutput[] = activeProject.checks.map((chk) => ({
      label: chk.label,
      passed: chk.test(config),
    }));
    setCheckResults(results);

    const allPassed = results.every((r) => r.passed);
    if (allPassed) {
      const alreadyDone = Boolean(progressMap[activeProject.id]?.completed);
      setHasJustPassed(true);
      persistConfig(config, true);
      if (!alreadyDone) {
        onAwardXp(activeProject.xpReward);
        playTone('milestone', false);
      } else {
        playTone('success', false);
      }
    } else {
      setHasJustPassed(false);
      playTone('click', false);
    }
  }, [activeProject, config, onAwardXp, persistConfig, progressMap]);

  const handleReset = () => {
    setConfig(activeProject.starter);
    setCheckResults(null);
    setHasJustPassed(false);
    persistConfig(activeProject.starter, false);
    playTone('click', false);
  };

  const handleSelectProject = (id: string) => {
    setActiveId(id);
    setShowMap(false);
    playTone('click', false);
  };

  const handleNextProject = () => {
    if (activeIdx >= 0 && activeIdx < VIDEO_PRACTICE_PROJECTS.length - 1) {
      setActiveId(VIDEO_PRACTICE_PROJECTS[activeIdx + 1].id);
      playTone('click', false);
    }
  };

  const handlePrevProject = () => {
    if (activeIdx > 0) {
      setActiveId(VIDEO_PRACTICE_PROJECTS[activeIdx - 1].id);
      playTone('click', false);
    }
  };

  const filteredProjects = useMemo(
    () =>
      stageFilter === 'all'
        ? VIDEO_PRACTICE_PROJECTS
        : VIDEO_PRACTICE_PROJECTS.filter((p) => p.stage === stageFilter),
    [stageFilter]
  );

  const completedTotal = useMemo(
    () => VIDEO_PRACTICE_PROJECTS.filter((p) => Boolean(progressMap[p.id]?.completed)).length,
    [progressMap]
  );
  const completedCapstones = useMemo(
    () =>
      VIDEO_PRACTICE_PROJECTS.filter(
        (p) => p.kind === 'capstone' && Boolean(progressMap[p.id]?.completed)
      ).length,
    [progressMap]
  );
  const totalChallenges = VIDEO_PRACTICE_PROJECTS.filter((p) => p.kind === 'challenge').length;
  const totalCapstones = VIDEO_PRACTICE_PROJECTS.filter((p) => p.kind === 'capstone').length;

  const metrics = useMemo(() => simulateVideoMetrics(config), [config]);
  const passedCount = checkResults ? checkResults.filter((r) => r.passed).length : 0;
  const isCompleted = Boolean(progressMap[activeProject.id]?.completed);

  // Live visual filter approximation for interactive Studio Monitor
  const previewFilter = useMemo(() => {
    const bright = (100 + config.exposureAdj * 1.4).toFixed(0);
    const cont = (100 + config.contrastAdj * 1.5).toFixed(0);
    const sat = (100 + config.saturationAdj * 1.6).toFixed(0);
    return `brightness(${bright}%) contrast(${cont}%) saturate(${sat}%)`;
  }, [config.contrastAdj, config.exposureAdj, config.saturationAdj]);

  const monitorFrameSize =
    config.aspectRatio === '9:16'
      ? 'w-[172px] aspect-[9/16]'
      : config.aspectRatio === '4:5'
      ? 'w-[200px] aspect-[4/5]'
      : config.aspectRatio === '1:1'
      ? 'w-[215px] aspect-square'
      : 'w-full aspect-video';

  return (
    <div className="space-y-6">
      {/* Studio Header */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#080D0B] p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span className="font-bold text-emerald-700 dark:text-emerald-400">
              Intech CapCut Video Editing Studio
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{totalChallenges} Guided Challenges</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{totalCapstones} Capstone Projects</span>
          </div>
          <h3 className="text-lg sm:text-xl font-extrabold font-display tracking-tight text-slate-900 dark:text-white">
            Master Ratios, Ripple Cuts, -14 LUFS Audio, Rec.709 Color &amp; H.264 Delivery
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Configure timelines interactively, watch the live Safe-Zone Preview Monitor &amp; Multi-Track Stack respond instantly, and verify production quality gates.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <div className="flex items-center gap-4 border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] rounded-xl px-4 py-2.5 text-xs tabular-nums">
            <div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">Completed</p>
              <p className="font-bold text-emerald-700 dark:text-emerald-400">
                {completedTotal} / {VIDEO_PRACTICE_PROJECTS.length}
              </p>
            </div>
            <div className="h-7 w-px bg-slate-200 dark:bg-slate-800" />
            <div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">Capstones</p>
              <p className="font-bold text-slate-900 dark:text-white">
                {completedCapstones} / {totalCapstones}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowMap((s) => !s)}
            className="min-h-10 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400 text-xs font-bold transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>{showMap ? 'Hide Project Map' : 'Browse 16 Projects'}</span>
          </button>
        </div>
      </div>

      {!isSignedIn && (
        <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
          <p className="text-slate-700 dark:text-slate-200">
            All 16 CapCut interactive timeline labs run locally right away. Sign in to save XP to your official student portal leaderboard.
          </p>
          <button
            type="button"
            onClick={() => onOpenAuth('signin')}
            className="min-h-10 px-3.5 py-2 rounded-lg bg-emerald-600 text-white dark:bg-emerald-500 dark:text-slate-950 font-bold hover:opacity-95 transition-opacity whitespace-nowrap shrink-0"
          >
            Sign In to Sync XP
          </button>
        </div>
      )}

      {/* Stage & Project Map */}
      {showMap && (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-[#080D0B] p-4 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-200/70 dark:bg-[#0B110F] border border-slate-200 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setStageFilter('all')}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  stageFilter === 'all'
                    ? 'bg-emerald-600 text-white dark:bg-emerald-500 dark:text-slate-950'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                All 16 Labs
              </button>
              {VIDEO_LAB_STAGES.map((st) => (
                <button
                  key={st.stage}
                  type="button"
                  onClick={() => setStageFilter(st.stage)}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    stageFilter === st.stage
                      ? 'bg-emerald-600 text-white dark:bg-emerald-500 dark:text-slate-950'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  Stage {st.stage}
                </button>
              ))}
            </div>

            <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              Showing {filteredProjects.length} of {VIDEO_PRACTICE_PROJECTS.length} labs
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {filteredProjects.map((proj) => {
              const selected = proj.id === activeProject.id;
              const done = Boolean(progressMap[proj.id]?.completed);
              return (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => handleSelectProject(proj.id)}
                  className={`text-left p-3.5 rounded-xl border transition-colors min-h-11 flex flex-col justify-between gap-2 ${
                    selected
                      ? 'border-emerald-500 bg-emerald-500/12'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] hover:border-emerald-500/60'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center justify-between gap-1 text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                      <span className="font-bold text-emerald-700 dark:text-emerald-400">
                        Stage {proj.stage} · {proj.kind === 'capstone' ? 'Capstone' : 'Challenge'}
                      </span>
                      <span>+{proj.xpReward} XP</span>
                    </div>
                    <p className="text-xs font-extrabold font-display leading-snug text-slate-900 dark:text-slate-100">
                      {proj.title}
                    </p>
                  </div>

                  <div className="flex items-center justify-between text-[11px] tabular-nums pt-1.5 border-t border-slate-200/70 dark:border-slate-800/80 text-slate-500 dark:text-slate-400">
                    <span>{proj.checks.length} QA checks</span>
                    <span className="inline-flex items-center gap-1 font-semibold">
                      {done ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                          <span className="text-emerald-700 dark:text-emerald-400">Passed</span>
                        </>
                      ) : proj.kind === 'capstone' ? (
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

      {/* Active Challenge Header */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span className="font-bold text-emerald-700 dark:text-emerald-400">
              Lab {activeIdx + 1} of {VIDEO_PRACTICE_PROJECTS.length}
            </span>
            <span aria-hidden="true">·</span>
            <span>Stage {activeProject.stage}</span>
            <span aria-hidden="true">·</span>
            <span>{activeProject.kind === 'capstone' ? 'Capstone Project' : 'Guided Challenge'}</span>
          </div>
          <h4 className="text-base sm:text-lg font-extrabold font-display text-slate-900 dark:text-white">
            {activeProject.title}
          </h4>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={activeIdx <= 0}
            onClick={handlePrevProject}
            className="min-h-10 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] text-xs font-bold disabled:opacity-40 hover:border-emerald-500/60 transition-colors flex items-center gap-1 whitespace-nowrap shrink-0"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Prev Lab</span>
          </button>

          <span className="text-xs font-mono font-bold tabular-nums px-2 text-slate-700 dark:text-slate-300">
            {activeIdx + 1} / {VIDEO_PRACTICE_PROJECTS.length}
          </span>

          <button
            type="button"
            disabled={activeIdx >= VIDEO_PRACTICE_PROJECTS.length - 1}
            onClick={handleNextProject}
            className="min-h-10 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] text-xs font-bold disabled:opacity-40 hover:border-emerald-500/60 transition-colors flex items-center gap-1 whitespace-nowrap shrink-0"
          >
            <span>Next Lab</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Interactive 3-Pane Video Studio */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Pane 1: Production Brief & Automated Check Runner */}
        <section className="lg:col-span-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#080D0B] p-4 sm:p-5 flex flex-col justify-between gap-4">
          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-bold text-emerald-700 dark:text-emerald-400">
                  Editing Brief
                </span>
                <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                  +{activeProject.xpReward} XP · {isCompleted ? 'Passed' : 'In Progress'}
                </span>
              </div>
              <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                {activeProject.brief}
              </p>
              <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-3 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                <span className="font-bold text-slate-900 dark:text-white">Goal: </span>
                {activeProject.goalSummary}
              </div>
            </div>

            <div>
              <button
                type="button"
                onClick={() => setShowHint((h) => !h)}
                className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline inline-flex items-center gap-1.5"
              >
                <HelpCircle className="w-3.5 h-3.5" />
                <span>{showHint ? 'Hide Edit Hint' : 'Show Edit Hint'}</span>
              </button>
              {showHint && (
                <p className="mt-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-3 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {activeProject.hint}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleRunVerify}
                className="flex-1 min-h-11 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400 font-extrabold text-xs transition-colors flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Verify Edit Project</span>
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="min-h-11 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] text-xs font-semibold hover:border-emerald-500/60 transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 text-slate-700 dark:text-slate-200"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>

            {hasJustPassed && checkResults && (
              <div className="rounded-xl border border-emerald-500/50 bg-emerald-500/12 p-3.5 space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-800 dark:text-emerald-300">
                  <Trophy className="w-4 h-4 shrink-0" />
                  <span>
                    All {activeProject.checks.length} QC gates passed! (+{activeProject.xpReward} XP)
                  </span>
                </div>
                {activeIdx < VIDEO_PRACTICE_PROJECTS.length - 1 && (
                  <button
                    type="button"
                    onClick={handleNextProject}
                    className="w-full min-h-10 px-4 py-2 rounded-lg bg-emerald-600 text-white dark:bg-emerald-500 dark:text-slate-950 font-extrabold text-xs hover:opacity-95 transition-opacity flex items-center justify-center gap-1.5"
                  >
                    <span>Continue to Next Lab</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            )}

            <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-slate-800">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-700 dark:text-slate-300">
                  Production Quality Checks
                </span>
                <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                  {checkResults
                    ? `${passedCount}/${activeProject.checks.length} passed`
                    : `${activeProject.checks.length} gates ready`}
                </span>
              </div>

              <ul className="space-y-2">
                {activeProject.checks.map((chk, idx) => {
                  const res = checkResults?.[idx];
                  return (
                    <li
                      key={chk.label}
                      className={`rounded-lg border p-2.5 text-xs ${
                        res
                          ? res.passed
                            ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-950 dark:text-emerald-100'
                            : 'border-red-500/40 bg-red-500/10 text-red-950 dark:text-red-100'
                          : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <div className="flex items-start gap-2">
                        {res ? (
                          res.passed ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                          ) : (
                            <XCircle className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
                          )
                        ) : (
                          <Film className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                        )}
                        <p className="font-medium leading-snug">
                          {res ? (res.passed ? '[PASS] ' : '[NEEDED] ') : ''}
                          {chk.label}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </section>

        {/* Pane 2: CapCut Inspector Controls (Ratio, Timeline, Audio, Color, Export) */}
        <section className="lg:col-span-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-4 sm:p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
            <h5 className="text-xs font-extrabold uppercase tracking-wider text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
              <Sliders className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>CapCut Studio Inspector</span>
            </h5>
            <span className="text-[11px] font-mono text-emerald-700 dark:text-emerald-400">
              4-Pass Mixer
            </span>
          </div>

          <div className="space-y-3 text-xs">
            {/* Pass 1: Ratio & Frame Rate */}
            <div className="grid grid-cols-2 gap-2">
              <label className="space-y-1 block">
                <span className="font-semibold text-slate-700 dark:text-slate-300">Aspect Ratio</span>
                <select
                  value={config.aspectRatio}
                  onChange={(e) =>
                    updateField('aspectRatio', e.target.value as VideoEditConfig['aspectRatio'])
                  }
                  className="w-full min-h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#080D0B] px-2.5 py-1.5 text-xs text-slate-900 dark:text-slate-100"
                >
                  <option value="9:16">9:16 Vertical (Reels/Shorts)</option>
                  <option value="16:9">16:9 Widescreen (YouTube)</option>
                  <option value="4:5">4:5 Social Feed</option>
                  <option value="1:1">1:1 Square</option>
                </select>
              </label>

              <label className="space-y-1 block">
                <span className="font-semibold text-slate-700 dark:text-slate-300">Timeline FPS</span>
                <select
                  value={config.timelineFps}
                  onChange={(e) =>
                    updateField('timelineFps', Number(e.target.value) as VideoEditConfig['timelineFps'])
                  }
                  className="w-full min-h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#080D0B] px-2.5 py-1.5 text-xs text-slate-900 dark:text-slate-100"
                >
                  <option value={24}>24 fps (Cinema)</option>
                  <option value={30}>30 fps (Standard Social/YT)</option>
                  <option value={60}>60 fps (Action/Sport)</option>
                </select>
              </label>
            </div>

            {/* Slow-Mo B-Roll Physics */}
            <div className="grid grid-cols-3 gap-2">
              <label className="space-y-1 block">
                <span className="font-semibold text-slate-700 dark:text-slate-300">B-Roll FPS</span>
                <select
                  value={config.slowMoClipFps}
                  onChange={(e) =>
                    updateField(
                      'slowMoClipFps',
                      Number(e.target.value) as VideoEditConfig['slowMoClipFps']
                    )
                  }
                  className="w-full min-h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#080D0B] px-2 py-1.5 text-xs text-slate-900 dark:text-slate-100"
                >
                  <option value={24}>24 fps</option>
                  <option value={60}>60 fps</option>
                </select>
              </label>

              <label className="space-y-1 block">
                <span className="font-semibold text-slate-700 dark:text-slate-300">Speed</span>
                <select
                  value={config.slowMoSpeed}
                  onChange={(e) =>
                    updateField(
                      'slowMoSpeed',
                      Number(e.target.value) as VideoEditConfig['slowMoSpeed']
                    )
                  }
                  className="w-full min-h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#080D0B] px-2 py-1.5 text-xs text-slate-900 dark:text-slate-100"
                >
                  <option value={1.0}>1.0x Normal</option>
                  <option value={0.5}>0.5x Slow-Mo</option>
                </select>
              </label>

              <label className="flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] px-2.5 py-2 mt-5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.opticalFlowOn}
                  onChange={(e) => updateField('opticalFlowOn', e.target.checked)}
                  className="accent-emerald-600 w-4 h-4"
                />
                <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                  Optical Flow
                </span>
              </label>
            </div>

            {/* Timeline Hygiene Switches */}
            <div className="grid grid-cols-2 gap-2">
              <label className="flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] px-2.5 py-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.deadSilenceTrimmed}
                  onChange={(e) => updateField('deadSilenceTrimmed', e.target.checked)}
                  className="accent-emerald-600 w-4 h-4"
                />
                <span className="text-[11px] font-medium text-slate-700 dark:text-slate-300">
                  Trim Frame-0 Silence
                </span>
              </label>

              <label className="flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] px-2.5 py-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.blackGapsRemoved}
                  onChange={(e) => updateField('blackGapsRemoved', e.target.checked)}
                  className="accent-emerald-600 w-4 h-4"
                />
                <span className="text-[11px] font-medium text-slate-700 dark:text-slate-300">
                  Ripple Remove Gaps
                </span>
              </label>

              <label className="flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] px-2.5 py-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.jCutApplied}
                  onChange={(e) => updateField('jCutApplied', e.target.checked)}
                  className="accent-emerald-600 w-4 h-4"
                />
                <span className="text-[11px] font-medium text-slate-700 dark:text-slate-300">
                  Audio-First J-Cut
                </span>
              </label>

              <label className="flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] px-2.5 py-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.safeZoneGuidesOn}
                  onChange={(e) => updateField('safeZoneGuidesOn', e.target.checked)}
                  className="accent-emerald-600 w-4 h-4"
                />
                <span className="text-[11px] font-medium text-slate-700 dark:text-slate-300">
                  Safe Zone Guides
                </span>
              </label>
            </div>

            {/* Pass 2: Audio & Captions */}
            <div className="space-y-2.5 pt-2 border-t border-slate-200 dark:border-slate-800">
              <div className="grid grid-cols-2 gap-2">
                <label className="space-y-1 block">
                  <span className="font-semibold text-slate-700 dark:text-slate-300">Captions</span>
                  <select
                    value={config.captionStyle}
                    onChange={(e) =>
                      updateField('captionStyle', e.target.value as VideoEditConfig['captionStyle'])
                    }
                    className="w-full min-h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#080D0B] px-2 py-1.5 text-xs text-slate-900 dark:text-slate-100"
                  >
                    <option value="none">None</option>
                    <option value="tiny_bottom">Tiny Bottom (Covered)</option>
                    <option value="bold_safe_kinetic">Bold Safe Kinetic</option>
                  </select>
                </label>

                <label className="space-y-1 block">
                  <div className="flex justify-between text-slate-700 dark:text-slate-300">
                    <span className="font-semibold">Music Bed</span>
                    <span className="font-mono font-bold tabular-nums">{config.musicBedDb} dB</span>
                  </div>
                  <input
                    type="range"
                    min={-30}
                    max={0}
                    step={1}
                    value={config.musicBedDb}
                    onChange={(e) => updateField('musicBedDb', Number(e.target.value))}
                    className="w-full accent-emerald-600 mt-2"
                  />
                </label>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <label className="flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] px-2 py-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={config.voiceLoudnessNormalized}
                    onChange={(e) => updateField('voiceLoudnessNormalized', e.target.checked)}
                    className="accent-emerald-600 w-3.5 h-3.5"
                  />
                  <span className="text-[11px] font-medium text-slate-700 dark:text-slate-300">
                    -14 LUFS
                  </span>
                </label>

                <label className="flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] px-2 py-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={config.sfxLayerOn}
                    onChange={(e) => updateField('sfxLayerOn', e.target.checked)}
                    className="accent-emerald-600 w-3.5 h-3.5"
                  />
                  <span className="text-[11px] font-medium text-slate-700 dark:text-slate-300">
                    SFX Layer
                  </span>
                </label>

                <label className="flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] px-2 py-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={config.musicCommercialSafe}
                    onChange={(e) => updateField('musicCommercialSafe', e.target.checked)}
                    className="accent-emerald-600 w-3.5 h-3.5"
                  />
                  <span className="text-[11px] font-medium text-slate-700 dark:text-slate-300">
                    Ad-Safe Audio
                  </span>
                </label>
              </div>
            </div>

            {/* Pass 3: Color & Adjustment Layer Stack */}
            <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-slate-800">
              <div className="grid grid-cols-2 gap-2">
                <label className="space-y-1 block">
                  <span className="font-semibold text-slate-700 dark:text-slate-300">
                    Adjustment Order
                  </span>
                  <select
                    value={config.adjustmentLayerOrder}
                    onChange={(e) =>
                      updateField(
                        'adjustmentLayerOrder',
                        e.target.value as VideoEditConfig['adjustmentLayerOrder']
                      )
                    }
                    className="w-full min-h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#080D0B] px-2 py-1.5 text-xs text-slate-900 dark:text-slate-100"
                  >
                    <option value="below_text">Below Text &amp; White Logos</option>
                    <option value="above_text">Above Text (Stains Logos)</option>
                  </select>
                </label>

                <label className="space-y-1 block">
                  <div className="flex justify-between text-slate-700 dark:text-slate-300">
                    <span className="font-semibold">LUT Blend</span>
                    <span className="font-mono font-bold tabular-nums">{config.lutStrengthPct}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={5}
                    value={config.lutStrengthPct}
                    onChange={(e) => updateField('lutStrengthPct', Number(e.target.value))}
                    className="w-full accent-emerald-600 mt-2"
                  />
                </label>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <label className="space-y-1 block">
                  <span className="text-[11px] font-mono text-slate-600 dark:text-slate-400">
                    Exp ({config.exposureAdj >= 0 ? `+${config.exposureAdj}` : config.exposureAdj})
                  </span>
                  <input
                    type="range"
                    min={-20}
                    max={20}
                    value={config.exposureAdj}
                    onChange={(e) => updateField('exposureAdj', Number(e.target.value))}
                    className="w-full accent-emerald-600"
                  />
                </label>

                <label className="space-y-1 block">
                  <span className="text-[11px] font-mono text-slate-600 dark:text-slate-400">
                    Con ({config.contrastAdj >= 0 ? `+${config.contrastAdj}` : config.contrastAdj})
                  </span>
                  <input
                    type="range"
                    min={-20}
                    max={20}
                    value={config.contrastAdj}
                    onChange={(e) => updateField('contrastAdj', Number(e.target.value))}
                    className="w-full accent-emerald-600"
                  />
                </label>

                <label className="space-y-1 block">
                  <span className="text-[11px] font-mono text-slate-600 dark:text-slate-400">
                    Sat ({config.saturationAdj >= 0 ? `+${config.saturationAdj}` : config.saturationAdj})
                  </span>
                  <input
                    type="range"
                    min={-20}
                    max={35}
                    value={config.saturationAdj}
                    onChange={(e) => updateField('saturationAdj', Number(e.target.value))}
                    className="w-full accent-emerald-600"
                  />
                </label>
              </div>
            </div>

            {/* Pass 4: Export & Handoff */}
            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
              <label className="space-y-1 block">
                <span className="font-semibold text-slate-700 dark:text-slate-300">Resolution</span>
                <select
                  value={config.exportResolution}
                  onChange={(e) =>
                    updateField(
                      'exportResolution',
                      e.target.value as VideoEditConfig['exportResolution']
                    )
                  }
                  className="w-full min-h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#080D0B] px-2 py-1.5 text-xs text-slate-900 dark:text-slate-100"
                >
                  <option value="720p">720p HD</option>
                  <option value="1080p">1080p Full HD</option>
                  <option value="4k">4K Ultra HD</option>
                </select>
              </label>

              <label className="space-y-1 block">
                <span className="font-semibold text-slate-700 dark:text-slate-300">Codec &amp; Rate</span>
                <div className="grid grid-cols-2 gap-1">
                  <select
                    value={config.exportCodec}
                    onChange={(e) =>
                      updateField('exportCodec', e.target.value as VideoEditConfig['exportCodec'])
                    }
                    className="min-h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#080D0B] px-1.5 py-1.5 text-[11px] text-slate-900 dark:text-slate-100"
                  >
                    <option value="h264">H.264</option>
                    <option value="hevc">HEVC</option>
                  </select>
                  <select
                    value={config.exportBitrate}
                    onChange={(e) =>
                      updateField('exportBitrate', e.target.value as VideoEditConfig['exportBitrate'])
                    }
                    className="min-h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#080D0B] px-1.5 py-1.5 text-[11px] text-slate-900 dark:text-slate-100"
                  >
                    <option value="high">High</option>
                    <option value="low">Low</option>
                  </select>
                </div>
              </label>

              <label className="space-y-1 block col-span-2">
                <span className="font-semibold text-slate-700 dark:text-slate-300">
                  Client Handoff Channel
                </span>
                <select
                  value={config.deliveryMethod}
                  onChange={(e) =>
                    updateField(
                      'deliveryMethod',
                      e.target.value as VideoEditConfig['deliveryMethod']
                    )
                  }
                  className="w-full min-h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#080D0B] px-2.5 py-1.5 text-xs text-slate-900 dark:text-slate-100"
                >
                  <option value="google_drive">Google Drive / Frame.io (Lossless)</option>
                  <option value="whatsapp_video">Standard WhatsApp Video (Compressed)</option>
                </select>
              </label>
            </div>
          </div>
        </section>

        {/* Pane 3: Dark CapCut Monitor, Track Stack & Telemetry */}
        <section className="lg:col-span-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-[#050C07] text-slate-100 p-4 sm:p-5 flex flex-col justify-between gap-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-emerald-950/80 pb-3">
              <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-emerald-300">
                <Scissors className="w-4 h-4 text-emerald-400" />
                <span>Studio Preview Monitor</span>
              </div>
              <span className="text-[11px] font-mono text-slate-400 tabular-nums">
                {config.aspectRatio} · {config.timelineFps}fps
              </span>
            </div>

            {/* Interactive Canvas Monitor */}
            <div className="rounded-xl bg-[#020604] border border-slate-800 p-4 flex items-center justify-center min-h-[250px]">
              <div
                className={`${monitorFrameSize} relative rounded-lg overflow-hidden border border-emerald-500/40 bg-gradient-to-br from-[#14331E] via-[#0A180F] to-[#060E09] flex flex-col justify-between p-3 transition-all`}
                style={{ filter: previewFilter }}
              >
                {/* Safe zone borders when enabled */}
                {config.safeZoneGuidesOn && (
                  <div className="absolute inset-x-2 top-3 bottom-10 border border-dashed border-emerald-400/70 rounded pointer-events-none">
                    <span className="absolute -top-2.5 left-1.5 bg-[#050C07] px-1 text-[9px] font-mono text-emerald-300">
                      SAFE ZONE
                    </span>
                  </div>
                )}

                {/* Top Logo Brand Indicator showing tint risk if ADJ above text */}
                <div className="relative z-10 flex items-center justify-between">
                  <span
                    className={`text-[10px] font-extrabold tracking-tight px-1.5 py-0.5 rounded ${
                      config.adjustmentLayerOrder === 'above_text'
                        ? 'bg-amber-200/80 text-amber-900'
                        : 'bg-white text-slate-950'
                    }`}
                  >
                    INTECH BRAND LOGO
                  </span>
                  <span className="text-[10px] font-mono text-emerald-300">
                    {config.slowMoSpeed === 0.5 ? `0.5x (${config.slowMoClipFps}fps)` : '1.0x'}
                  </span>
                </div>

                {/* Simulated Subject */}
                <div className="relative z-10 text-center my-auto py-2">
                  <p className="text-xs font-bold text-white drop-shadow">
                    {config.deadSilenceTrimmed ? 'Instant 0.00s Action' : '1.5s Blank Silence...'}
                  </p>
                  <p className="text-[10px] text-emerald-200/90 mt-0.5">
                    {config.opticalFlowOn ? 'Optical Flow Smooth' : 'Standard Frames'}
                  </p>
                </div>

                {/* Caption Preview */}
                <div
                  className={`relative z-10 text-center transition-all ${
                    config.captionStyle === 'tiny_bottom' ? 'translate-y-2' : '-translate-y-4'
                  }`}
                >
                  {config.captionStyle === 'bold_safe_kinetic' && (
                    <span className="inline-block px-2.5 py-1 rounded bg-slate-950/85 border border-emerald-400/50 text-[11px] font-extrabold text-white">
                      SAVE <span className="text-emerald-400">3 HOURS</span> DAILY
                    </span>
                  )}
                  {config.captionStyle === 'tiny_bottom' && (
                    <span className="inline-block text-[9px] text-slate-300 bg-black/50 px-1.5 py-0.5 rounded">
                      tiny caption covered by tiktok ui
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Simplified Visual Timeline Tracks */}
            <div className="rounded-xl border border-slate-800 bg-[#080D0B] p-3 space-y-1.5 text-[11px] font-mono">
              <div className="flex items-center gap-2">
                <span className="w-10 text-slate-400 shrink-0">
                  {config.adjustmentLayerOrder === 'above_text' ? 'ADJ!' : 'TEXT'}
                </span>
                <div
                  className={`flex-1 rounded px-2 py-1 truncate ${
                    config.adjustmentLayerOrder === 'above_text'
                      ? 'bg-amber-500/20 border border-amber-500/40 text-amber-200'
                      : 'bg-emerald-500/20 border border-emerald-500/40 text-emerald-200'
                  }`}
                >
                  {config.adjustmentLayerOrder === 'above_text'
                    ? 'LUT Layer Above White Logos (Fix!)'
                    : 'White Logos + Safe Captions Above LUT'}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-10 text-slate-400 shrink-0">V1</span>
                <div className="flex-1 rounded px-2 py-1 bg-sky-500/20 border border-sky-500/40 text-sky-200 truncate">
                  {config.blackGapsRemoved ? 'Magnetic Tight Cuts (0 Gaps)' : 'Has Black Gaps + Hesitation'}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-10 text-slate-400 shrink-0 flex items-center gap-1">
                  <Volume2 className="w-3 h-3" /> A1
                </span>
                <div className="flex-1 rounded px-2 py-1 bg-emerald-500/15 border border-emerald-500/30 text-emerald-200 truncate">
                  {config.voiceLoudnessNormalized ? '-14 LUFS Voice' : 'Un-leveled Voice'} · Music{' '}
                  {config.musicBedDb} dB · {config.jCutApplied ? 'J-Cut' : 'Flat Cut'}
                </div>
              </div>
            </div>

            {/* Telemetry Metrics */}
            <div className="grid grid-cols-2 gap-2 text-xs tabular-nums">
              <div className="rounded-xl border border-slate-800 bg-[#080D0B] p-3">
                <p className="text-[11px] text-slate-400">Est. Watch Retention</p>
                <p className="text-lg font-extrabold text-emerald-400 mt-0.5">
                  {metrics.retentionScorePct}%
                </p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-[#080D0B] p-3">
                <p className="text-[11px] text-slate-400">Audio Clarity Gap</p>
                <p className="text-lg font-extrabold text-white mt-0.5">
                  +{metrics.audioClarityDbGap} dB
                </p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-[#080D0B] p-3">
                <p className="text-[11px] text-slate-400">Color Natural Score</p>
                <p className="text-lg font-extrabold text-emerald-400 mt-0.5">
                  {metrics.visualNaturalScore} / 100
                </p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-[#080D0B] p-3">
                <p className="text-[11px] text-slate-400">Export Delivery Grade</p>
                <p className="text-xs font-extrabold text-white mt-1.5 truncate">
                  {metrics.exportSharpnessGrade}
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
