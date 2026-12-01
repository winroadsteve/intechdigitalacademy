import { useEffect, useMemo, useState } from 'react';
import { BookOpen, Compass, Gamepad2, GraduationCap, Search, Sparkles, X } from 'lucide-react';
import { COURSE_01_MODULES } from '../data/course01/course01Data';
import type { ArcadeGameId, CourseTestSetId, DailySpark, LessonModule, NavTab } from '../types/academy';

interface CommandPaletteModalProps {
  modules: LessonModule[];
  sparks: DailySpark[];
  onNavigate: (tab: NavTab) => void;
  onSelectModule: (mod: LessonModule) => void;
  onSelectCourseModule: (moduleId: string, setId?: CourseTestSetId | null) => void;
  onSelectSpark: (spark: DailySpark) => void;
  onSelectGame: (gameId: ArcadeGameId) => void;
  onClose: () => void;
}

interface PaletteItem {
  id: string;
  group: 'Navigation' | 'Course 01' | 'Curriculum Module' | 'Daily Spark' | 'Tech Arcade';
  title: string;
  subtitle: string;
  onExecute: () => void;
}

export function CommandPaletteModal({
  modules,
  sparks,
  onNavigate,
  onSelectModule,
  onSelectCourseModule,
  onSelectSpark,
  onSelectGame,
  onClose,
}: CommandPaletteModalProps) {
  const [queryText, setQueryText] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  const items = useMemo<PaletteItem[]>(() => {
    const q = queryText.trim().toLowerCase();
    const all: PaletteItem[] = [
      {
        id: 'nav-courses',
        group: 'Navigation',
        title: 'Open Course 01: Computer, Windows OS & MS-Office',
        subtitle: '5 syllabus modules · 500 test questions (Set A & B)',
        onExecute: () => onNavigate('courses'),
      },
      {
        id: 'nav-quest',
        group: 'Navigation',
        title: "Open Today's Quest Tracker",
        subtitle: 'Checklist, streak tracker, and cohort roll',
        onExecute: () => onNavigate('quest'),
      },
      {
        id: 'nav-plan',
        group: 'Navigation',
        title: 'Customize My Learning Plan',
        subtitle: 'Adjust 1-12 lessons/day pace and track focus',
        onExecute: () => onNavigate('plan'),
      },
      {
        id: 'nav-arcade',
        group: 'Navigation',
        title: 'Enter Tech Arcade',
        subtitle: 'Play Fill the Stack, 60-Second Blitz, and Skill Surf',
        onExecute: () => onNavigate('arcade'),
      },
      {
        id: 'game-fill',
        group: 'Tech Arcade',
        title: 'Fill the Stack (Code Completion)',
        subtitle: 'Multi-level Beginner -> Pro -> Architect challenges',
        onExecute: () => onSelectGame('fill-stack'),
      },
      {
        id: 'game-blitz',
        group: 'Tech Arcade',
        title: '60-Second Tech Blitz',
        subtitle: 'Rapid-fire technical skill sprint',
        onExecute: () => onSelectGame('tech-blitz'),
      },
      {
        id: 'game-surf',
        group: 'Tech Arcade',
        title: 'Skill Surf',
        subtitle: '3-lane endless quiz runner',
        onExecute: () => onSelectGame('skill-surf'),
      },
      ...COURSE_01_MODULES.flatMap((cm) => [
        {
          id: `c01-study-${cm.id}`,
          group: 'Course 01' as const,
          title: `Module ${cm.romanNumeral}: ${cm.title}`,
          subtitle: `Course 01 Study Guide · p. ${cm.pageRef} · 100 Questions`,
          onExecute: () => onSelectCourseModule(cm.id, null),
        },
        {
          id: `c01-seta-${cm.id}`,
          group: 'Course 01' as const,
          title: `Module ${cm.romanNumeral} Test Set A (50 Questions)`,
          subtitle: `${cm.title} · Assessment Set A`,
          onExecute: () => onSelectCourseModule(cm.id, 'setA'),
        },
        {
          id: `c01-setb-${cm.id}`,
          group: 'Course 01' as const,
          title: `Module ${cm.romanNumeral} Test Set B (50 Questions)`,
          subtitle: `${cm.title} · Assessment Set B`,
          onExecute: () => onSelectCourseModule(cm.id, 'setB'),
        },
      ]),
      ...modules.map((m) => ({
        id: `mod-${m.id}`,
        group: 'Curriculum Module' as const,
        title: `Module ${m.moduleNumber}: ${m.title}`,
        subtitle: `${m.trackLabel} · ${m.durationMinutes} min`,
        onExecute: () => onSelectModule(m),
      })),
      ...sparks.map((s) => ({
        id: `spark-${s.id}`,
        group: 'Daily Spark' as const,
        title: s.tipText,
        subtitle: `${s.topic} · ${s.reference}`,
        onExecute: () => onSelectSpark(s),
      })),
    ];

    if (!q) return all.slice(0, 12);
    return all
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.group.toLowerCase().includes(q)
      )
      .slice(0, 14);
  }, [
    queryText,
    modules,
    sparks,
    onNavigate,
    onSelectModule,
    onSelectCourseModule,
    onSelectSpark,
    onSelectGame,
  ]);

  useEffect(() => {
    setActiveIndex(0);
  }, [queryText]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (items.length > 0 ? (prev + 1) % items.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          items.length > 0 ? (prev - 1 + items.length) % items.length : 0
        );
      } else if (e.key === 'Enter' && items[activeIndex]) {
        e.preventDefault();
        items[activeIndex].onExecute();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [items, activeIndex, onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 backdrop-blur-sm p-4 pt-[12vh]"
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette Search"
    >
      <div className="max-w-2xl w-full rounded-2xl border border-slate-200 dark:border-emerald-950/80 bg-white dark:bg-[#0B110F] text-slate-900 dark:text-slate-100 shadow-2xl overflow-hidden">
        <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-200 dark:border-slate-800/80">
          <Search className="w-4 h-4 text-emerald-500 shrink-0" />
          <input
            type="text"
            autoFocus
            value={queryText}
            onChange={(e) => setQueryText(e.target.value)}
            placeholder="Search modules, Daily Sparks, Arcade games, or actions..."
            className="w-full bg-transparent text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none min-h-10"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="min-h-9 min-w-9 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-900"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto p-2 space-y-1">
          {items.length === 0 ? (
            <div className="py-10 text-center text-sm text-slate-500">
              No matching lessons, Sparks, or games found.
            </div>
          ) : (
            items.map((item, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => {
                    item.onExecute();
                    onClose();
                  }}
                  className={`w-full text-left px-3.5 py-2.5 rounded-xl flex items-center gap-3 transition-colors min-h-11 ${
                    selected
                      ? 'bg-emerald-500/15 text-slate-900 dark:text-white'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#0F1815]'
                  }`}
                >
                  <span className="text-emerald-500 shrink-0">
                    {item.group === 'Curriculum Module' ? (
                      <BookOpen className="w-4 h-4" />
                    ) : item.group === 'Course 01' ? (
                      <GraduationCap className="w-4 h-4" />
                    ) : item.group === 'Daily Spark' ? (
                      <Sparkles className="w-4 h-4" />
                    ) : item.group === 'Tech Arcade' ? (
                      <Gamepad2 className="w-4 h-4" />
                    ) : (
                      <Compass className="w-4 h-4" />
                    )}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium truncate">{item.title}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                      {item.group} · {item.subtitle}
                    </p>
                  </div>
                </button>
              );
            })
          )}
        </div>

        <div className="px-4 py-2.5 border-t border-slate-200 dark:border-slate-800/80 bg-slate-50 dark:bg-[#080D0B] flex items-center justify-between text-[11px] text-slate-500">
          <span>Use Up/Down arrows and Enter to jump directly</span>
          <span className="font-mono">Esc to close</span>
        </div>
      </div>
    </div>
  );
}
