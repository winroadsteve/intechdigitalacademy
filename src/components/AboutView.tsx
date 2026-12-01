import { BookOpen, Compass, Gamepad2, MessageCircle, Sparkles } from 'lucide-react';
import type { NavTab } from '../types/academy';

interface AboutViewProps {
  whatsappUrl: string;
  onNavigate: (tab: NavTab) => void;
}

export function AboutView({ whatsappUrl, onNavigate }: AboutViewProps) {
  return (
    <div className="space-y-8">
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#0B110F] p-6 md:p-10 space-y-5">
        <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
          About Intech Digital Academy
        </p>
        <h1 className="text-2xl md:text-4xl font-bold font-display max-w-2xl leading-tight">
          Built for builders who turn daily curiosity into durable engineering skill.
        </h1>
        <p className="text-sm md:text-base text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
          Intech Digital Academy replaces passive video playlists with an intentional daily learning quest. Choose a sustainable pace from 1 to 12 modules per day across Web Development, AI Engineering, UI/UX Design, and Cloud Systems—supported by voice mentorship, bite-sized Daily Sparks, and fast-recall Arcade drills.
        </p>

        <div className="flex flex-wrap gap-3 pt-2">
          <button
            type="button"
            onClick={() => onNavigate('quest')}
            className="min-h-11 px-5 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-semibold text-sm hover:bg-emerald-400 transition-colors"
          >
            Start Today&apos;s Quest
          </button>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-11 px-5 py-2.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-semibold text-sm hover:bg-emerald-500/20 transition-colors inline-flex items-center gap-2"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Join Our WhatsApp Community</span>
          </a>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {[
          {
            icon: Compass,
            title: '01. Sovereign Pacing',
            copy: 'Pick 1 to 12 modules per day and switch tracks anytime without losing your streak history.',
          },
          {
            icon: BookOpen,
            title: '02. Multimodal Mastery',
            copy: 'Read concise architecture notes, run code patterns, or listen with the Zipphora Voice Tutor.',
          },
          {
            icon: Sparkles,
            title: '03. Daily Sparks',
            copy: 'Capture fresh engineering heuristics, annotate personal study notes, and export Share Studio cards.',
          },
          {
            icon: Gamepad2,
            title: '04. Active Recall Arcade',
            copy: 'Test syntax intuition and systems judgment inside Fill the Stack, 60-Second Blitz, and Skill Surf.',
          },
        ].map((pillar) => {
          const Icon = pillar.icon;
          return (
            <article
              key={pillar.title}
              className="rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#0B110F] p-6 space-y-3"
            >
              <Icon className="w-5 h-5 text-emerald-500" />
              <h2 className="text-base font-bold font-display">{pillar.title}</h2>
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
