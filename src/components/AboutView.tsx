import { BookOpen, ClipboardCheck, Headphones, MessageCircle } from 'lucide-react';
import { COURSES_CATALOG, TOTAL_ACADEMY_MODULES, TOTAL_ACADEMY_QUESTIONS } from '../data/coursesCatalog';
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
      <section className="rounded-2xl border-2 border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-6 sm:p-8 md:p-10 space-y-5 shadow-sm">
        <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
          About Intech Digital Academy
        </p>
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-display max-w-2xl leading-tight tracking-tight">
          Start anywhere across {COURSES_CATALOG.length} standalone career tracks — build real proof beyond certificates.
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
          Begin directly in whichever track sparks your interest: standalone <strong>Computers</strong>, Best-Selling <strong>MS-Office Suite</strong>, MIT open-source <strong>Excel Mastery &amp; Analytics</strong>, CC0 public-domain <strong>Cybersecurity (Security-101)</strong>, <strong>Web Development</strong>, or <strong>Google AI Studio &amp; Video</strong> — with more standalone courses coming soon.
        </p>

        <div className="flex flex-col sm:flex-row flex-wrap gap-3 pt-2">
          {isSignedIn ? (
            <button
              type="button"
              onClick={() => onNavigate('courses')}
              className="w-full sm:w-auto min-h-12 px-6 py-3 rounded-xl bg-emerald-500 text-slate-950 font-extrabold text-sm hover:bg-emerald-400 transition-colors"
            >
              Explore All {COURSES_CATALOG.length} Courses
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={() => (onOpenAuth ? onOpenAuth('signup') : onNavigate('courses'))}
                className="w-full sm:w-auto min-h-12 px-6 py-3 rounded-xl bg-emerald-500 text-slate-950 font-extrabold text-sm hover:bg-emerald-400 transition-colors"
              >
                Sign Up Free
              </button>
              <button
                type="button"
                onClick={() => onNavigate('courses')}
                className="w-full sm:w-auto min-h-12 px-6 py-3 rounded-xl border-2 border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#080D0B] font-bold text-sm hover:border-emerald-500 transition-colors"
              >
                Browse {COURSES_CATALOG.length} Courses
              </button>
            </>
          )}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto min-h-12 px-6 py-3 rounded-xl border-2 border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-bold text-sm hover:bg-emerald-500/20 transition-colors inline-flex items-center justify-center gap-2"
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
            title: '01. Start Anywhere',
            copy: 'Every course is standalone—jump straight into Excel Mastery, Cybersecurity, Computers, MS-Office, Web Dev, or AI Studio.',
          },
          {
            icon: ClipboardCheck,
            title: `02. ${TOTAL_ACADEMY_QUESTIONS.toLocaleString()} Exam Questions`,
            copy: `Practice freely anytime, or sign in for graded 50-question tests across all ${TOTAL_ACADEMY_MODULES} modules plus 4 hands-on labs.`,
          },
          {
            icon: Headphones,
            title: '03. Open-Source & Audio',
            copy: 'Listen to module study guides hands-free while learning MIT Excel, CC0 Security-101, and BSD-3-Clause web/computer standards.',
          },
          {
            icon: MessageCircle,
            title: '04. Real Project Proof',
            copy: 'Solve interactive coding, formula, and cyber-defense challenges, document progress, and let your skills speak beyond certificates.',
          },
        ].map((pillar) => {
          const Icon = pillar.icon;
          return (
            <article
              key={pillar.title}
              className="rounded-2xl border-2 border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-6 space-y-3 shadow-sm"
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
