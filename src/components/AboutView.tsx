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
      <section className="rounded-2xl border-2 border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-6 sm:p-8 md:p-10 space-y-5">
        <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
          About Intech Digital Academy Nigeria
        </p>
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-display max-w-3xl leading-tight tracking-tight">
          From Computer &amp; MS-Office foundations to modern Web Development—built for Nigerian learners.
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
          Whether you are just starting out, refreshing workplace skills for university, NYSC, or corporate interviews, or advancing into software engineering, Intech Digital Academy gives you a clear step-by-step path: start with our recommended flagship Course 01 (Computer, Windows OS &amp; MS-Office Software), then progress into Web Development Courses 02 (HTML5, CSS3 &amp; Responsive UI) and 03 (JavaScript, DOM, APIs &amp; React).
        </p>

        <div className="flex flex-col sm:flex-row flex-wrap gap-3 pt-2">
          {isSignedIn ? (
            <button
              type="button"
              onClick={() => onNavigate('courses')}
              className="w-full sm:w-auto min-h-12 px-6 py-3 rounded-xl bg-emerald-500 text-slate-950 font-bold text-sm hover:bg-emerald-400 transition-colors"
            >
              Open Courses Workspace
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={() => (onOpenAuth ? onOpenAuth('signup') : onNavigate('courses'))}
                className="w-full sm:w-auto min-h-12 px-6 py-3 rounded-xl bg-emerald-500 text-slate-950 font-bold text-sm hover:bg-emerald-400 transition-colors"
              >
                Sign Up to Start Course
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
            className="w-full sm:w-auto min-h-12 px-6 py-3 rounded-xl border border-emerald-500/50 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-bold text-sm hover:bg-emerald-500/20 transition-colors inline-flex items-center justify-center gap-2"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Join Nigerian WhatsApp Community</span>
          </a>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {[
          {
            icon: BookOpen,
            title: '01. Progressive 3-Course Path',
            copy: 'Start with Course 01 (Recommended Starter & Skill Refresher) before building responsive websites and React apps in Courses 02 & 03.',
          },
          {
            icon: ClipboardCheck,
            title: '02. 1,300 Real Exam Questions',
            copy: 'Practice freely without signing in, or sign in to take graded 50-question tests (Set A & Set B) across all 13 modules.',
          },
          {
            icon: Headphones,
            title: '03. Built-In Audio Lessons',
            copy: 'Listen to clear study summaries hands-free on your phone or laptop across every module once signed in.',
          },
          {
            icon: MessageCircle,
            title: '04. Nationwide Peer Support',
            copy: 'Learn alongside fellow Nigerian students, ask questions on WhatsApp, and save Daily Spark tips.',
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
