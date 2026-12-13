import { useEffect, useMemo, useState } from 'react';
import { Compass, GraduationCap, Search, Sparkles, X } from 'lucide-react';
import { COURSES_CATALOG } from '../data/coursesCatalog';
import type { PageRoute } from '../lib/routes';
import type { CourseCatalogItem, CourseTestSetId, DailySpark } from '../types/academy';

interface CommandPaletteModalProps {
  sparks: DailySpark[];
  onNavigate: (route: PageRoute) => void;
  onSelectCourseModule: (
    courseId: CourseCatalogItem['id'],
    moduleId?: string | null,
    setId?: CourseTestSetId | null
  ) => void;
  onSelectSpark: (spark: DailySpark) => void;
  onClose: () => void;
}

interface PaletteItem {
  id: string;
  group: 'Navigation' | 'Courses' | 'Daily Spark';
  title: string;
  subtitle: string;
  onExecute: () => void;
}

export function CommandPaletteModal({
  sparks,
  onNavigate,
  onSelectCourseModule,
  onSelectSpark,
  onClose,
}: CommandPaletteModalProps) {
  const [queryText, setQueryText] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  const items = useMemo<PaletteItem[]>(() => {
    const q = queryText.trim().toLowerCase();
    const all: PaletteItem[] = [
      {
        id: 'nav-home',
        group: 'Navigation',
        title: 'Academy Home',
        subtitle: 'Best Selling Courses, Interactive Goal Picker, Daily Sparks & Roadmap',
        onExecute: () => onNavigate('/'),
      },
      {
        id: 'nav-courses',
        group: 'Navigation',
        title: `All ${COURSES_CATALOG.length} Courses`,
        subtitle:
          'Excel, MS-Office, Cybersecurity, Google & YouTube Ads, CapCut Video Editing, Web Dev & AI',
        onExecute: () => onNavigate('/courses'),
      },
      {
        id: 'nav-about',
        group: 'Navigation',
        title: 'About Intech Digital Academy',
        subtitle: 'How our practical courses build job-ready skills',
        onExecute: () => onNavigate('/about-us'),
      },
      ...COURSES_CATALOG.flatMap((course) => [
        {
          id: `course-root-${course.id}`,
          group: 'Courses' as const,
          title: `${course.code}: ${course.title}`,
          subtitle: `${course.isBestSeller ? 'Best Seller · ' : ''}${course.trackLabel} · ${course.totalModules} module${course.totalModules > 1 ? 's' : ''} · ${course.totalQuestions} Qs`,
          onExecute: () => onSelectCourseModule(course.id, course.modules[0].id, null),
        },
        ...course.modules.flatMap((cm) => [
          {
            id: `${course.id}-study-${cm.id}`,
            group: 'Courses' as const,
            title: `${course.code} · Module ${cm.romanNumeral}: ${cm.title}`,
            subtitle: `Study Guide · p. ${cm.pageRef} · 100 Questions`,
            onExecute: () => onSelectCourseModule(course.id, cm.id, null),
          },
          {
            id: `${course.id}-seta-${cm.id}`,
            group: 'Courses' as const,
            title: `${course.code} · Module ${cm.romanNumeral} Set A (50 Questions)`,
            subtitle: `${cm.title} · Practice & Graded Test`,
            onExecute: () => onSelectCourseModule(course.id, cm.id, 'setA'),
          },
          {
            id: `${course.id}-setb-${cm.id}`,
            group: 'Courses' as const,
            title: `${course.code} · Module ${cm.romanNumeral} Set B (50 Questions)`,
            subtitle: `${cm.title} · Practice & Graded Test`,
            onExecute: () => onSelectCourseModule(course.id, cm.id, 'setB'),
          },
        ]),
      ]),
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
  }, [queryText, sparks, onNavigate, onSelectCourseModule, onSelectSpark]);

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
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/80 backdrop-blur-sm p-3 sm:p-4 pt-[10vh]"
      role="dialog"
      aria-modal="true"
      aria-label="Search Courses, Modules and Daily Sparks"
    >
      <div className="max-w-2xl w-full rounded-2xl border-2 border-slate-200 dark:border-emerald-900/70 bg-white dark:bg-[#0B110F] text-slate-900 dark:text-slate-100 shadow-2xl overflow-hidden">
        <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-200 dark:border-slate-800/80">
          <Search className="w-4 h-4 text-emerald-500 shrink-0" />
          <input
            type="text"
            autoFocus
            value={queryText}
            onChange={(e) => setQueryText(e.target.value)}
            placeholder="Search Excel, Google Ads, YouTube, CapCut, Cybersecurity, MS-Office, Web Dev..."
            className="w-full bg-transparent text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none min-h-11"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="min-h-10 min-w-10 rounded-xl flex items-center justify-center text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-900"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto p-2 space-y-1">
          {items.length === 0 ? (
            <div className="py-10 text-center text-sm text-slate-500">
              No matching courses, modules, tests, or tips found.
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
                  className={`w-full text-left px-3.5 py-2.5 rounded-xl flex items-center gap-3 transition-colors min-h-12 ${
                    selected
                      ? 'bg-emerald-500/15 text-slate-900 dark:text-white'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#0F1815]'
                  }`}
                >
                  <span className="text-emerald-500 shrink-0">
                    {item.group === 'Courses' ? (
                      <GraduationCap className="w-4 h-4" />
                    ) : item.group === 'Daily Spark' ? (
                      <Sparkles className="w-4 h-4" />
                    ) : (
                      <Compass className="w-4 h-4" />
                    )}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold truncate">{item.title}</p>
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
          <span>Tap or press Enter to jump right in</span>
          <span className="font-mono">Esc to close</span>
        </div>
      </div>
    </div>
  );
}
