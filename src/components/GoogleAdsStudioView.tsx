import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  LayoutGrid,
  Play,
  RotateCcw,
  ShieldCheck,
  Target,
  TrendingUp,
  Trophy,
  Tv,
  XCircle,
} from 'lucide-react';
import {
  ADS_LAB_STAGES,
  ADS_PRACTICE_PROJECTS,
  simulateAdsMetrics,
  type AdsPracticeConfig,
} from '../data/course08/adsProjectsData';
import { playTone } from '../lib/soundFx';

interface GoogleAdsStudioViewProps {
  studentUid?: string | null;
  isSignedIn: boolean;
  onAwardXp: (xp: number) => void;
  onOpenAuth: (mode?: 'signin' | 'signup') => void;
  onActiveProjectChange?: (label: string) => void;
}

interface AdsProjectProgress {
  completed: boolean;
  config: AdsPracticeConfig;
  updatedAt: number;
}

interface AdsCheckOutput {
  label: string;
  passed: boolean;
}

const ADS_STUDIO_PREFIX = 'intech_ads_studio_v1_';

function loadAdsProgress(scopeKey: string): Record<string, AdsProjectProgress> {
  try {
    const raw = localStorage.getItem(`${ADS_STUDIO_PREFIX}${scopeKey}`);
    return raw ? (JSON.parse(raw) as Record<string, AdsProjectProgress>) : {};
  } catch {
    return {};
  }
}

function saveAdsProgress(scopeKey: string, map: Record<string, AdsProjectProgress>): void {
  try {
    localStorage.setItem(`${ADS_STUDIO_PREFIX}${scopeKey}`, JSON.stringify(map));
  } catch {
    // Ignore storage quota errors
  }
}

export function GoogleAdsStudioView({
  studentUid = null,
  isSignedIn,
  onAwardXp,
  onOpenAuth,
  onActiveProjectChange,
}: GoogleAdsStudioViewProps) {
  const scopeKey = studentUid || 'guest';

  const [progressMap, setProgressMap] = useState<Record<string, AdsProjectProgress>>(() =>
    loadAdsProgress(scopeKey)
  );
  const [stageFilter, setStageFilter] = useState<'all' | 1 | 2 | 3 | 4>('all');
  const [showMap, setShowMap] = useState<boolean>(true);
  const [activeId, setActiveId] = useState<string>(ADS_PRACTICE_PROJECTS[0].id);

  const activeProject = useMemo(
    () => ADS_PRACTICE_PROJECTS.find((p) => p.id === activeId) ?? ADS_PRACTICE_PROJECTS[0],
    [activeId]
  );

  const activeIdx = useMemo(
    () => ADS_PRACTICE_PROJECTS.findIndex((p) => p.id === activeProject.id),
    [activeProject.id]
  );

  const [config, setConfig] = useState<AdsPracticeConfig>(() => {
    const saved = loadAdsProgress(scopeKey)[activeProject.id];
    return saved?.config ?? activeProject.starter;
  });
  const [showHint, setShowHint] = useState<boolean>(false);
  const [checkResults, setCheckResults] = useState<AdsCheckOutput[] | null>(null);
  const [hasJustPassed, setHasJustPassed] = useState<boolean>(false);

  useEffect(() => {
    setProgressMap(loadAdsProgress(scopeKey));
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
    onActiveProjectChange?.(`Ads Lab · ${activeProject.title}`);
  }, [activeProject.title, onActiveProjectChange]);

  const persistConfig = useCallback(
    (nextCfg: AdsPracticeConfig, completedOverride?: boolean) => {
      setProgressMap((prev) => {
        const existing = prev[activeProject.id];
        const next: Record<string, AdsProjectProgress> = {
          ...prev,
          [activeProject.id]: {
            completed: completedOverride ?? existing?.completed ?? false,
            config: nextCfg,
            updatedAt: Date.now(),
          },
        };
        saveAdsProgress(scopeKey, next);
        return next;
      });
    },
    [activeProject.id, scopeKey]
  );

  const updateField = <K extends keyof AdsPracticeConfig>(key: K, value: AdsPracticeConfig[K]) => {
    setConfig((prev) => {
      const next = { ...prev, [key]: value };
      persistConfig(next);
      return next;
    });
  };

  const updateHeadline = (index: 0 | 1 | 2, value: string) => {
    setConfig((prev) => {
      const headlines: [string, string, string] = [
        prev.rsaHeadlines[0],
        prev.rsaHeadlines[1],
        prev.rsaHeadlines[2],
      ];
      headlines[index] = value;
      const next = { ...prev, rsaHeadlines: headlines };
      persistConfig(next);
      return next;
    });
  };

  const handleRunChecks = useCallback(() => {
    const results: AdsCheckOutput[] = activeProject.checks.map((chk) => ({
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
    if (activeIdx >= 0 && activeIdx < ADS_PRACTICE_PROJECTS.length - 1) {
      setActiveId(ADS_PRACTICE_PROJECTS[activeIdx + 1].id);
      playTone('click', false);
    }
  };

  const handlePrevProject = () => {
    if (activeIdx > 0) {
      setActiveId(ADS_PRACTICE_PROJECTS[activeIdx - 1].id);
      playTone('click', false);
    }
  };

  const filteredProjects = useMemo(
    () =>
      stageFilter === 'all'
        ? ADS_PRACTICE_PROJECTS
        : ADS_PRACTICE_PROJECTS.filter((p) => p.stage === stageFilter),
    [stageFilter]
  );

  const completedTotal = useMemo(
    () => ADS_PRACTICE_PROJECTS.filter((p) => Boolean(progressMap[p.id]?.completed)).length,
    [progressMap]
  );
  const completedCapstones = useMemo(
    () =>
      ADS_PRACTICE_PROJECTS.filter(
        (p) => p.kind === 'capstone' && Boolean(progressMap[p.id]?.completed)
      ).length,
    [progressMap]
  );
  const totalChallenges = ADS_PRACTICE_PROJECTS.filter((p) => p.kind === 'challenge').length;
  const totalCapstones = ADS_PRACTICE_PROJECTS.filter((p) => p.kind === 'capstone').length;

  const metrics = useMemo(() => simulateAdsMetrics(config), [config]);
  const passedCount = checkResults ? checkResults.filter((r) => r.passed).length : 0;
  const isCompleted = Boolean(progressMap[activeProject.id]?.completed);
  const isVideoMode =
    config.campaignType === 'youtube_action' || config.campaignType === 'youtube_views';

  return (
    <div className="space-y-6">
      {/* Studio Overview Banner */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#080D0B] p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span className="font-bold text-emerald-700 dark:text-emerald-400">
              Intech Google &amp; YouTube Ads Campaign Lab
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{totalChallenges} Guided Challenges</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{totalCapstones} Capstone Projects</span>
          </div>
          <h3 className="text-lg sm:text-xl font-extrabold font-display tracking-tight text-slate-900 dark:text-white">
            Configure Live Search, Conversion Tracking, YouTube Hooks &amp; PMax Blueprints
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Eliminate wasted ad spend, craft high-CTR RSAs and 0–5s YouTube hooks, verify GTM tracking rules, and watch live Quality Score &amp; ROAS telemetry respond cleanly.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <div className="flex items-center gap-4 border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] rounded-xl px-4 py-2.5 text-xs tabular-nums">
            <div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">Completed</p>
              <p className="font-bold text-emerald-700 dark:text-emerald-400">
                {completedTotal} / {ADS_PRACTICE_PROJECTS.length}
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
            All 16 Google &amp; YouTube Ads practice labs run right away locally. Sign in to save XP to your official Academy transcript &amp; leaderboard.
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

      {/* Project & Stage Selector Grid */}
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
              {ADS_LAB_STAGES.map((st) => (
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
              Showing {filteredProjects.length} of {ADS_PRACTICE_PROJECTS.length} labs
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

      {/* Active Challenge Header Bar */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span className="font-bold text-emerald-700 dark:text-emerald-400">
              Lab {activeIdx + 1} of {ADS_PRACTICE_PROJECTS.length}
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
            {activeIdx + 1} / {ADS_PRACTICE_PROJECTS.length}
          </span>

          <button
            type="button"
            disabled={activeIdx >= ADS_PRACTICE_PROJECTS.length - 1}
            onClick={handleNextProject}
            className="min-h-10 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] text-xs font-bold disabled:opacity-40 hover:border-emerald-500/60 transition-colors flex items-center gap-1 whitespace-nowrap shrink-0"
          >
            <span>Next Lab</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Interactive 3-Pane Campaign Workbench */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Pane 1: Client Brief & Automated Campaign Checks */}
        <section className="lg:col-span-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#080D0B] p-4 sm:p-5 flex flex-col justify-between gap-4">
          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-bold text-emerald-700 dark:text-emerald-400">
                  Client Brief
                </span>
                <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                  +{activeProject.xpReward} XP · {isCompleted ? 'Passed' : 'In Progress'}
                </span>
              </div>
              <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                {activeProject.clientScenario}
              </p>
              <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-3 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                <span className="font-bold text-slate-900 dark:text-white">Goal: </span>
                {activeProject.goalSummary}
              </div>
            </div>

            {/* Hint */}
            <div>
              <button
                type="button"
                onClick={() => setShowHint((h) => !h)}
                className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline inline-flex items-center gap-1.5"
              >
                <HelpCircle className="w-3.5 h-3.5" />
                <span>{showHint ? 'Hide Strategy Hint' : 'Show Strategy Hint'}</span>
              </button>
              {showHint && (
                <p className="mt-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-3 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {activeProject.hint}
                </p>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleRunChecks}
                className="flex-1 min-h-11 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400 font-extrabold text-xs transition-colors flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Run Campaign Checks</span>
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

            {/* Pass Banner */}
            {hasJustPassed && checkResults && (
              <div className="rounded-xl border border-emerald-500/50 bg-emerald-500/12 p-3.5 space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-800 dark:text-emerald-300">
                  <Trophy className="w-4 h-4 shrink-0" />
                  <span>
                    All {activeProject.checks.length} QA checks passed! (+{activeProject.xpReward} XP)
                  </span>
                </div>
                {activeIdx < ADS_PRACTICE_PROJECTS.length - 1 && (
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

            {/* QA Rules Checklist */}
            <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-slate-800">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-700 dark:text-slate-300">
                  Campaign Audit Checklist
                </span>
                <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                  {checkResults
                    ? `${passedCount}/${activeProject.checks.length} passed`
                    : `${activeProject.checks.length} rules ready`}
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
                          <Target className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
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

        {/* Pane 2: Interactive Google Ads Builder Controls */}
        <section className="lg:col-span-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-4 sm:p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
            <h5 className="text-xs font-extrabold uppercase tracking-wider text-slate-800 dark:text-slate-200">
              Campaign &amp; Ad Configurator
            </h5>
            <span className="text-[11px] font-mono text-emerald-700 dark:text-emerald-400">
              Live Sync
            </span>
          </div>

          <div className="space-y-3 text-xs">
            {/* Campaign Type & Geo */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <label className="space-y-1 block">
                <span className="font-semibold text-slate-700 dark:text-slate-300">Campaign Type</span>
                <select
                  value={config.campaignType}
                  onChange={(e) =>
                    updateField('campaignType', e.target.value as AdsPracticeConfig['campaignType'])
                  }
                  className="w-full min-h-10 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#080D0B] px-2.5 py-2 text-xs text-slate-900 dark:text-slate-100"
                >
                  <option value="smart">Smart Mode (Auto)</option>
                  <option value="search">Search (Expert)</option>
                  <option value="youtube_action">YouTube Action (Conv)</option>
                  <option value="youtube_views">YouTube Video Views</option>
                  <option value="pmax">Performance Max</option>
                </select>
              </label>

              <label className="space-y-1 block">
                <span className="font-semibold text-slate-700 dark:text-slate-300">Location Mode</span>
                <select
                  value={config.locationMode}
                  onChange={(e) =>
                    updateField('locationMode', e.target.value as AdsPracticeConfig['locationMode'])
                  }
                  className="w-full min-h-10 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#080D0B] px-2.5 py-2 text-xs text-slate-900 dark:text-slate-100"
                >
                  <option value="presence">Presence Only (Targeted Geo)</option>
                  <option value="presence_interest">Presence or Interest (Leaky)</option>
                </select>
              </label>
            </div>

            {/* Channel & Device Safeguard Toggles */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <label className="flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] px-3 py-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.displayExpansion}
                  onChange={(e) => updateField('displayExpansion', e.target.checked)}
                  className="accent-emerald-600 w-4 h-4"
                />
                <span className="text-slate-700 dark:text-slate-300 font-medium">
                  Display Network Expansion
                </span>
              </label>

              <label className="flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] px-3 py-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.tvScreensEnabled}
                  onChange={(e) => updateField('tvScreensEnabled', e.target.checked)}
                  className="accent-emerald-600 w-4 h-4"
                />
                <span className="text-slate-700 dark:text-slate-300 font-medium">
                  Living-Room TV Screens
                </span>
              </label>
            </div>

            {/* Keywords & Negatives */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <label className="space-y-1 block">
                <span className="font-semibold text-slate-700 dark:text-slate-300">Keyword Match Mix</span>
                <select
                  value={config.matchTypeMix}
                  onChange={(e) =>
                    updateField('matchTypeMix', e.target.value as AdsPracticeConfig['matchTypeMix'])
                  }
                  className="w-full min-h-10 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#080D0B] px-2.5 py-2 text-xs text-slate-900 dark:text-slate-100"
                >
                  <option value="exact_phrase">[Exact] + &quot;Phrase&quot; Mix</option>
                  <option value="broad_uncapped">Uncapped Broad Match</option>
                  <option value="smart_auto">Smart Automated Keywords</option>
                </select>
              </label>

              <label className="space-y-1 block">
                <span className="font-semibold text-slate-700 dark:text-slate-300">
                  Negative Keywords
                </span>
                <input
                  type="text"
                  value={config.negativesText}
                  onChange={(e) => updateField('negativesText', e.target.value)}
                  placeholder="free, jobs, torrent, crack"
                  className="w-full min-h-10 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#080D0B] px-2.5 py-2 text-xs text-slate-900 dark:text-slate-100"
                />
              </label>
            </div>

            {/* Bidding & Budget */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <label className="space-y-1 block sm:col-span-1">
                <span className="font-semibold text-slate-700 dark:text-slate-300">Bid Strategy</span>
                <select
                  value={config.bidStrategy}
                  onChange={(e) =>
                    updateField('bidStrategy', e.target.value as AdsPracticeConfig['bidStrategy'])
                  }
                  className="w-full min-h-10 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#080D0B] px-2 py-2 text-xs text-slate-900 dark:text-slate-100"
                >
                  <option value="max_clicks_capped">Max Clicks (Cap)</option>
                  <option value="max_conv">Max Conversions</option>
                  <option value="target_cpa">Target CPA</option>
                  <option value="target_roas">Target ROAS</option>
                  <option value="cpv">Max CPV</option>
                </select>
              </label>

              <label className="space-y-1 block">
                <span className="font-semibold text-slate-700 dark:text-slate-300">
                  Daily Budget ($)
                </span>
                <input
                  type="number"
                  min={1}
                  max={5000}
                  value={config.dailyBudgetUsd}
                  onChange={(e) => updateField('dailyBudgetUsd', Number(e.target.value) || 0)}
                  className="w-full min-h-10 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#080D0B] px-2.5 py-2 text-xs tabular-nums text-slate-900 dark:text-slate-100"
                />
              </label>

              <label className="space-y-1 block">
                <span className="font-semibold text-slate-700 dark:text-slate-300">
                  Max CPC Cap ($)
                </span>
                <input
                  type="number"
                  min={0}
                  max={100}
                  step={0.1}
                  value={config.maxCpcCapUsd}
                  onChange={(e) => updateField('maxCpcCapUsd', Number(e.target.value) || 0)}
                  className="w-full min-h-10 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#080D0B] px-2.5 py-2 text-xs tabular-nums text-slate-900 dark:text-slate-100"
                />
              </label>
            </div>

            {/* RSA Headlines & Description */}
            <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-slate-800">
              <p className="font-bold text-slate-800 dark:text-slate-200">
                RSA Headlines (10–30 chars) &amp; Copy
              </p>
              {([0, 1, 2] as const).map((idx) => {
                const val = config.rsaHeadlines[idx];
                const tooLong = val.trim().length > 30;
                return (
                  <div key={idx} className="space-y-0.5">
                    <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                      <span>Headline {idx + 1}</span>
                      <span
                        className={`font-mono tabular-nums ${
                          tooLong ? 'text-red-500 font-bold' : ''
                        }`}
                      >
                        {val.trim().length}/30
                      </span>
                    </div>
                    <input
                      type="text"
                      value={val}
                      onChange={(e) => updateHeadline(idx, e.target.value)}
                      className="w-full min-h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#080D0B] px-2.5 py-1.5 text-xs text-slate-900 dark:text-slate-100"
                    />
                  </div>
                );
              })}

              <div className="space-y-0.5">
                <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                  <span>Description (40–90 chars)</span>
                  <span
                    className={`font-mono tabular-nums ${
                      config.rsaDescription.trim().length > 90 ? 'text-red-500 font-bold' : ''
                    }`}
                  >
                    {config.rsaDescription.trim().length}/90
                  </span>
                </div>
                <textarea
                  rows={2}
                  value={config.rsaDescription}
                  onChange={(e) => updateField('rsaDescription', e.target.value)}
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#080D0B] px-2.5 py-1.5 text-xs text-slate-900 dark:text-slate-100 resize-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <label className="space-y-1 block">
                  <div className="flex justify-between text-[11px] text-slate-500 dark:text-slate-400">
                    <span>CTA Button (&lt;=10ch)</span>
                    <span className="font-mono tabular-nums">{config.ctaLabel.trim().length}/10</span>
                  </div>
                  <input
                    type="text"
                    value={config.ctaLabel}
                    onChange={(e) => updateField('ctaLabel', e.target.value)}
                    className="w-full min-h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#080D0B] px-2.5 py-1.5 text-xs text-slate-900 dark:text-slate-100"
                  />
                </label>

                <label className="space-y-1 block">
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">
                    YouTube 0–5s Spoken Hook
                  </span>
                  <input
                    type="text"
                    value={config.youtubeHookText}
                    onChange={(e) => updateField('youtubeHookText', e.target.value)}
                    className="w-full min-h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#080D0B] px-2.5 py-1.5 text-xs text-slate-900 dark:text-slate-100"
                  />
                </label>
              </div>
            </div>

            {/* Tracking & PMax Safeguards */}
            <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-slate-800">
              <label className="space-y-1 block">
                <span className="font-semibold text-slate-700 dark:text-slate-300">
                  Primary Bidding Conversion Goal
                </span>
                <select
                  value={config.primaryGoal}
                  onChange={(e) =>
                    updateField('primaryGoal', e.target.value as AdsPracticeConfig['primaryGoal'])
                  }
                  className="w-full min-h-10 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#080D0B] px-2.5 py-2 text-xs text-slate-900 dark:text-slate-100"
                >
                  <option value="purchase_unique_id">Purchase / Lead (Unique Transaction ID)</option>
                  <option value="button_click_double">Raw Button Click (Double-Count Risk)</option>
                  <option value="none">None Configured</option>
                </select>
              </label>

              <div className="grid grid-cols-2 gap-2">
                <label className="flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] px-2.5 py-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={config.conversionLinkerOn}
                    onChange={(e) => updateField('conversionLinkerOn', e.target.checked)}
                    className="accent-emerald-600 w-4 h-4"
                  />
                  <span className="text-[11px] text-slate-700 dark:text-slate-300 font-medium">
                    GTM Conv. Linker
                  </span>
                </label>

                <label className="flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] px-2.5 py-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={config.enhancedConvOn}
                    onChange={(e) => updateField('enhancedConvOn', e.target.checked)}
                    className="accent-emerald-600 w-4 h-4"
                  />
                  <span className="text-[11px] text-slate-700 dark:text-slate-300 font-medium">
                    Enhanced (SHA-256)
                  </span>
                </label>

                <label className="flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] px-2.5 py-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={config.pmaxBrandExcluded}
                    onChange={(e) => updateField('pmaxBrandExcluded', e.target.checked)}
                    className="accent-emerald-600 w-4 h-4"
                  />
                  <span className="text-[11px] text-slate-700 dark:text-slate-300 font-medium">
                    PMax Brand Exclusion
                  </span>
                </label>

                <label className="flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] px-2.5 py-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={config.pmaxCustomVideoUploaded}
                    onChange={(e) => updateField('pmaxCustomVideoUploaded', e.target.checked)}
                    className="accent-emerald-600 w-4 h-4"
                  />
                  <span className="text-[11px] text-slate-700 dark:text-slate-300 font-medium">
                    PMax Custom Video
                  </span>
                </label>
              </div>
            </div>
          </div>
        </section>

        {/* Pane 3: Live Ad Preview & Simulated Telemetry */}
        <section className="lg:col-span-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-[#080D0B] p-4 sm:p-5 flex flex-col justify-between gap-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-slate-800 dark:text-slate-200">
                <TrendingUp className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>Live Auction &amp; Ad Preview</span>
              </div>
              <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                {isVideoMode ? 'YouTube Player' : 'SERP Preview'}
              </span>
            </div>

            {/* Live Ad Card Mockup */}
            {isVideoMode ? (
              <div className="rounded-xl border border-slate-300 dark:border-slate-700 bg-[#050C07] text-white overflow-hidden">
                <div className="p-4 bg-gradient-to-br from-[#0F2416] to-[#050C07] space-y-3 border-b border-emerald-900/40">
                  <div className="flex items-center justify-between text-[11px] text-emerald-300 font-mono">
                    <span className="inline-flex items-center gap-1.5">
                      <Tv className="w-3.5 h-3.5" />
                      0:00–0:05 Pre-Skip Hook
                    </span>
                    <span>Skip Ad in 5s</span>
                  </div>
                  <p className="text-sm font-bold leading-snug text-white">
                    &ldquo;{config.youtubeHookText}&rdquo;
                  </p>
                  <div className="flex items-center justify-between gap-2 pt-2">
                    <div className="text-[11px] text-slate-300">
                      Sponsored · intech.org.ng
                    </div>
                    <span className="px-3 py-1.5 rounded-lg bg-emerald-500 text-slate-950 font-extrabold text-xs whitespace-nowrap">
                      {config.ctaLabel.trim() || 'Enroll Now'}
                    </span>
                  </div>
                </div>
                <div className="px-4 py-2.5 bg-[#080D0B] flex items-center justify-between text-[11px] text-slate-400">
                  <span>TV Screens: {config.tvScreensEnabled ? 'Included (Waste Risk)' : 'Excluded (Safe)'}</span>
                  <span>Geo: {config.locationMode === 'presence' ? 'Presence Only' : 'Interest Leak'}</span>
                </div>
              </div>
            ) : (
              <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0B110F] p-4 space-y-2">
                <div className="text-[11px] font-bold text-slate-900 dark:text-slate-100">
                  Sponsored
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
                  <span className="w-5 h-5 rounded-full bg-emerald-600 text-white font-bold text-[10px] flex items-center justify-center shrink-0">
                    I
                  </span>
                  <div className="truncate">
                    <p className="font-semibold text-slate-800 dark:text-slate-200 leading-none">
                      Intech Digital Academy
                    </p>
                    <p className="text-[11px] truncate">https://intech.org.ng/courses</p>
                  </div>
                </div>
                <p className="text-sm font-bold text-blue-700 dark:text-emerald-400 leading-snug">
                  {config.rsaHeadlines.filter((h) => h.trim()).join(' | ')}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {config.rsaDescription}
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-2 text-[11px] text-emerald-700 dark:text-emerald-400 font-semibold border-t border-slate-100 dark:border-slate-800">
                  <span>{config.ctaLabel.trim() || 'Enroll Now'}</span>
                  <span>·</span>
                  <span>Verified Certificates</span>
                  <span>·</span>
                  <span>Interactive Labs</span>
                </div>
              </div>
            )}

            {/* Real-Time Metrics Telemetry */}
            <div className="grid grid-cols-2 gap-2.5 tabular-nums">
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-3">
                <p className="text-[11px] text-slate-500 dark:text-slate-400">Quality Score</p>
                <p className="text-lg font-extrabold text-slate-900 dark:text-white mt-0.5">
                  {metrics.qualityScore} / 10
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-3">
                <p className="text-[11px] text-slate-500 dark:text-slate-400">Est. CTR</p>
                <p className="text-lg font-extrabold text-emerald-700 dark:text-emerald-400 mt-0.5">
                  {metrics.estCtrPct}%
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-3">
                <p className="text-[11px] text-slate-500 dark:text-slate-400">Est. CPC / CPA</p>
                <p className="text-sm font-extrabold text-slate-900 dark:text-white mt-1">
                  ${metrics.estCpcUsd} · ${metrics.estCpaUsd}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-3">
                <p className="text-[11px] text-slate-500 dark:text-slate-400">Projected ROAS</p>
                <p className="text-lg font-extrabold text-emerald-700 dark:text-emerald-400 mt-0.5">
                  {metrics.projectedRoas}x
                </p>
              </div>
            </div>

            {/* Spend Efficiency Meter */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-3.5 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  Waste Leak Risk
                </span>
                <span
                  className={`font-mono font-bold tabular-nums ${
                    metrics.wasteLeakPct <= 15
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : metrics.wasteLeakPct <= 35
                      ? 'text-amber-600 dark:text-amber-400'
                      : 'text-red-600 dark:text-red-400'
                  }`}
                >
                  {metrics.wasteLeakPct}% leak
                </span>
              </div>
              <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                <div
                  className={`h-full transition-all duration-300 ${
                    metrics.wasteLeakPct <= 15
                      ? 'bg-emerald-500'
                      : metrics.wasteLeakPct <= 35
                      ? 'bg-amber-500'
                      : 'bg-red-500'
                  }`}
                  style={{ width: `${metrics.wasteLeakPct}%` }}
                />
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                Eliminate Smart Mode defaults, Presence+Interest drift, Display Expansion, and TV-screen waste to keep leak below 15%.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
