import { CheckCircle2, X } from 'lucide-react';
import { ZipphoraAudioPlayer } from './ZipphoraAudioPlayer';

interface DailyBriefingModalProps {
  dayNumber: number;
  title: string;
  body: string;
  isCompleted: boolean;
  onMarkComplete: () => void;
  onClose: () => void;
}

export function DailyBriefingModal({
  dayNumber,
  title,
  body,
  isCompleted,
  onMarkComplete,
  onClose,
}: DailyBriefingModalProps) {
  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Daily Mentorship Briefing"
    >
      <div className="max-w-xl w-full rounded-2xl border border-slate-200 dark:border-emerald-950/80 bg-white dark:bg-[#0B110F] text-slate-900 dark:text-slate-100 shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800/80">
          <div>
            <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              Day {dayNumber} Mentorship
            </p>
            <h2 className="text-lg font-bold font-display">{title}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close briefing"
            className="min-h-10 min-w-10 rounded-lg border border-slate-200 dark:border-slate-800 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <ZipphoraAudioPlayer
            title={title}
            text={body}
            mode="briefing"
            onFinished={() => {
              if (!isCompleted) onMarkComplete();
            }}
          />

          <p className="text-sm md:text-[15px] text-slate-700 dark:text-slate-300 leading-relaxed">
            {body}
          </p>

          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              onClick={onClose}
              className="min-h-10 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-900"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onMarkComplete();
                onClose();
              }}
              className="min-h-10 px-5 py-2.5 rounded-xl bg-emerald-500 text-slate-950 text-sm font-semibold hover:bg-emerald-400 transition-colors flex items-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{isCompleted ? 'Briefing Complete' : 'Complete Briefing (+25 XP)'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
