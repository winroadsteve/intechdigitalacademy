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
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-display max-w-3xl leading-tight tracking-tight">
          Practical computer, web development, and AI skills built to help you get hired and ship real work.
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
          Whether you are starting from scratch, sharpening office skills for interviews, or transitioning into freelance and remote tech roles, Intech Digital Academy gives you a structured four-course path: start with our recommended flagship Course 01 (Computer, Windows OS &amp; MS-Office), advance through Web Development Courses 02 &amp; 03 (HTML5, CSS3, JavaScript &amp; React), and master Course 04 (Google AI Studio, Website Launching &amp; AI Video Creation).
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
                Sign Up to Start Learning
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
            <span>Join Peer Study Group</span>
          </a>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {[
          {
            icon: BookOpen,
            title: '01. Progressive 4-Course Path',
            copy: 'Start with Course 01 (Recommended Starter & Refresher) before building React web apps (02–03) and AI Studio, Web & Video workflows (04).',
          },
          {
            icon: ClipboardCheck,
            title: '02. 1,700 Real Exam Questions',
            copy: 'Practice freely anytime without signing in, or sign in to take graded 50-question tests (Set A & Set B) across all 17 modules.',
          },
          {
            icon: Headphones,
            title: '03. Built-In Audio Lessons',
            copy: 'Listen to concise module study summaries hands-free on mobile or desktop once signed in.',
          },
          {
            icon: MessageCircle,
            title: '04. Lagos & Global Community',
            copy: 'Learn alongside peers in Lagos, Abuja, and remote teams worldwide—ask questions on WhatsApp and share portfolio wins.',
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
