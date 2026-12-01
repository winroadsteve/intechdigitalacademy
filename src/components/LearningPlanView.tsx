import { useState } from 'react';
import { BookOpen, Check, Play, SlidersHorizontal } from 'lucide-react';
import { CURRICULUM_MODULES, getModulesForTrack, TRACK_OPTIONS } from '../data/curriculum';
import type { LearningPlanConfig, LessonModule, TrackScope } from '../types/academy';

interface LearningPlanViewProps {
  plan: LearningPlanConfig;
  learningGoals: string;
  onUpdatePlan: (next: LearningPlanConfig) => void;
  onUpdateGoals: (goals: string) => void;
  onOpenModule: (mod: LessonModule) => void;
  onGoToQuest: () => void;
}

export function LearningPlanView({
  plan,
  learningGoals,
  onUpdatePlan,
  onUpdateGoals,
  onOpenModule,
  onGoToQuest,
}: LearningPlanViewProps) {
  const [goalDraft, setGoalDraft] = useState(learningGoals);
  const [goalSaved, setGoalSaved] = useState(false);

  const trackModules = getModulesForTrack(plan.trackScope);
  const totalDaysEstimate = Math.max(
    1,
    Math.ceil(trackModules.length / Math.max(plan.lessonsPerDay, 1))
  );

  const handleTrackChange = (trackScope: TrackScope) => {
    onUpdatePlan({
      ...plan,
      trackScope,
      startModule: 1,
    });
  };

  const handleSaveGoals = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateGoals(goalDraft.trim().slice(0, 500));
    setGoalSaved(true);
    setTimeout(() => setGoalSaved(false), 2000);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold font-display">
            My Learning Plan
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Configure your daily pace (1–12 modules/day), specialization track, and starting module.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            if (!plan.hasStartedPlan) {
              onUpdatePlan({ ...plan, hasStartedPlan: true });
            }
            onGoToQuest();
          }}
          className="min-h-11 px-5 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-semibold text-sm hover:bg-emerald-400 transition-colors flex items-center gap-2"
        >
          <Play className="w-4 h-4" />
          <span>{plan.hasStartedPlan ? "Continue Today's Quest" : 'Lock & Start Plan'}</span>
        </button>
      </div>

      {/* Plan Customizer Panel */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#0B110F] p-6 md:p-8 space-y-6">
        <div className="flex items-center gap-2 text-sm font-bold font-display">
          <SlidersHorizontal className="w-4 h-4 text-emerald-500" />
          <span>Track &amp; Pace Controls</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3">
          {TRACK_OPTIONS.map((t) => {
            const active = plan.trackScope === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => handleTrackChange(t.id)}
                className={`rounded-xl border p-4 text-left transition-colors space-y-1.5 ${
                  active
                    ? 'border-emerald-500 bg-emerald-500/10'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <p className="text-sm font-bold font-display text-slate-900 dark:text-slate-100">
                  {t.label}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {t.description}
                </p>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2 border-t border-slate-200 dark:border-slate-800/80">
          {/* Pace 1-12 */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="text-slate-600 dark:text-slate-400">Daily Pace</span>
              <span className="text-emerald-600 dark:text-emerald-400 tabular-nums">
                {plan.lessonsPerDay} {plan.lessonsPerDay === 1 ? 'module' : 'modules'} / day
              </span>
            </div>
            <input
              type="range"
              min={1}
              max={12}
              value={plan.lessonsPerDay}
              onChange={(e) =>
                onUpdatePlan({ ...plan, lessonsPerDay: Number(e.target.value) })
              }
              aria-label="Lessons per day"
              className="w-full accent-emerald-500 cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-slate-400 tabular-nums">
              <span>1/day (Steady)</span>
              <span>6/day</span>
              <span>12/day (Sprint)</span>
            </div>
          </div>

          {/* Starting Module */}
          <div className="space-y-2">
            <label
              htmlFor="start-module-select"
              className="block text-xs font-semibold text-slate-600 dark:text-slate-400"
            >
              Starting Module in Track
            </label>
            <select
              id="start-module-select"
              value={plan.startModule}
              onChange={(e) =>
                onUpdatePlan({ ...plan, startModule: Number(e.target.value) })
              }
              className="w-full min-h-11 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] px-3.5 text-sm"
            >
              {trackModules.map((mod, idx) => (
                <option key={mod.id} value={idx + 1}>
                  Start #{idx + 1}: {mod.title}
                </option>
              ))}
            </select>
          </div>

          {/* Projected Horizon */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800/80 bg-slate-50 dark:bg-[#080D0B] p-4 flex flex-col justify-center">
            <p className="text-xs text-slate-500 dark:text-slate-400">Track Completion Horizon</p>
            <p className="text-xl font-bold font-display tabular-nums mt-1">
              {totalDaysEstimate} {totalDaysEstimate === 1 ? 'day' : 'days'} ({trackModules.length} modules)
            </p>
          </div>
        </div>

        {/* Personal Learning Goals */}
        <form onSubmit={handleSaveGoals} className="space-y-2.5 pt-2 border-t border-slate-200 dark:border-slate-800/80">
          <label
            htmlFor="learning-goals-input"
            className="block text-xs font-semibold text-slate-600 dark:text-slate-400"
          >
            Personal Learning North Star
          </label>
          <div className="flex flex-wrap gap-2">
            <input
              id="learning-goals-input"
              type="text"
              maxLength={500}
              value={goalDraft}
              onChange={(e) => setGoalDraft(e.target.value)}
              placeholder="e.g., Ship 2 production AI apps and master TypeScript architecture in 30 days"
              className="flex-1 min-w-[240px] min-h-11 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] px-3.5 text-sm"
            />
            <button
              type="submit"
              className="min-h-11 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1512] text-xs font-semibold hover:border-emerald-500/60 flex items-center gap-1.5"
            >
              {goalSaved && <Check className="w-3.5 h-3.5 text-emerald-500" />}
              <span>{goalSaved ? 'Saved' : 'Save Goal'}</span>
            </button>
          </div>
        </form>
      </section>

      {/* Curriculum Catalog */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold font-display">
            Curriculum Library ({trackModules.length} of {CURRICULUM_MODULES.length} Modules)
          </h2>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Click any module to open the Lesson Reader &amp; Audio Tutor
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {trackModules.map((mod) => (
            <article
              key={mod.id}
              className="rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#0B110F] p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                    Module {mod.moduleNumber}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{mod.trackLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{mod.durationMinutes} min</span>
                </div>
                <h3 className="text-base font-bold font-display text-slate-900 dark:text-slate-100">
                  {mod.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {mod.summary}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onOpenModule(mod)}
                className="min-h-10 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] text-xs font-semibold hover:border-emerald-500/60 transition-colors flex items-center justify-center gap-2"
              >
                <BookOpen className="w-3.5 h-3.5 text-emerald-500" />
                <span>Open Module</span>
              </button>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
