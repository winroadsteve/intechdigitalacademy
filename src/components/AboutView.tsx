import { BookOpen, ClipboardCheck, Headphones, MessageCircle } from 'lucide-react';
import type { NavTab } from '../types/academy';

interface AboutViewProps {
  whatsappUrl: string;
  isSignedIn?: boolean;
  onOpenAuth?: (mode?: 'signin' | 'signup') => void;
  onNavigate: (tab: NavTab) => void;
}

export function AboutView({
  whatsappUrl,
  isSignedIn = false,
  onOpenAuth,
  onNavigate,
}: AboutViewProps) {
  return (
    <div className="space-y-8">
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-6 sm:p-8 md:p-10 space-y-5">
        <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
          About Intech Digital Academy
        </p>
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-display max-w-2xl leading-tight tracking-tight">
          Practical computer, web, and AI skills that help you get hired.
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
          Start with Course 01 (Computer &amp; MS-Office), build web projects in Courses 02–03, or launch websites and videos with Google AI Studio in Course 04.
        </p>

        <div className="flex flex-col sm:flex-row flex-wrap gap-3 pt-2">
          {isSignedIn ? (
            <button
              type="button"
              onClick={() => onNavigate('courses')}
              className="w-full sm:w-auto min-h-12 px-6 py-3 rounded-xl bg-emerald-500 text-slate-950 font-bold text-sm hover:bg-emerald-400 transition-colors"
            >
              Open Courses
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={() => (onOpenAuth ? onOpenAuth('signup') : onNavigate('courses'))}
                className="w-full sm:w-auto min-h-12 px-6 py-3 rounded-xl bg-emerald-500 text-slate-950 font-bold text-sm hover:bg-emerald-400 transition-colors"
              >
                Sign Up Free
              </button>
              <button
                type="button"
                onClick={() => onNavigate('courses')}
                className="w-full sm:w-auto min-h-12 px-6 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#080D0B] font-bold text-sm hover:border-emerald-500 transition-colors"
              >
                Preview Courses
              </button>
            </>
          )}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto min-h-12 px-6 py-3 rounded-xl border border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-bold text-sm hover:bg-emerald-500/20 transition-colors inline-flex items-center justify-center gap-2"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Peer Study Group</span>
          </a>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {[
          {
            icon: BookOpen,
            title: '01. Physical & Online Classes',
            copy: 'Learn faster with direct access to instructors so you can ask questions when stuck.',
          },
          {
            icon: ClipboardCheck,
            title: '02. 1,700 Exam Questions',
            copy: 'Practice freely anytime, or sign in for graded 50-question tests across all 17 modules.',
          },
          {
            icon: Headphones,
            title: '03. Built-In Audio',
            copy: 'Listen to module summaries hands-free on mobile or desktop once signed in.',
          },
          {
            icon: MessageCircle,
            title: '04. Real Project Proof',
            copy: 'Build small projects, document your progress, and let your skills speak beyond certificates.',
          },
        ].map((pillar) => {
          const Icon = pillar.icon;
          return (
            <article
              key={pillar.title}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-6 space-y-3"
            >
              <Icon className="w-5 h-5 text-emerald-500" />
              <h2 className="text-base font-extrabold font-display">{pillar.title}</h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {pillar.copy}
              </p>
            </article>
          );
        })}
      </div>
    </div>
  );
}
