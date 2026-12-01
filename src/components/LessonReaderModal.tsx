import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Terminal,
  Users,
  X,
} from 'lucide-react';
import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  where,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import type { LessonModule } from '../types/academy';
import { ZipphoraAudioPlayer } from './ZipphoraAudioPlayer';

interface LessonReaderModalProps {
  module: LessonModule;
  isCompleted: boolean;
  onToggleComplete: () => void;
  userId: string | null;
  username: string | null;
  emailVerified: boolean;
  onClose: () => void;
}

export function LessonReaderModal({
  module,
  isCompleted,
  onToggleComplete,
  userId,
  username,
  emailVerified,
  onClose,
}: LessonReaderModalProps) {
  const [activePeers, setActivePeers] = useState<string[]>([]);

  // Live "Learning Together" presence heartbeat & listener
  useEffect(() => {
    const q = query(
      collection(db, 'lessonPresence'),
      where('moduleId', '==', module.id)
    );
    const unsub = onSnapshot(
      q,
      (snapshot) => {
        const fiveMinsAgo = Date.now() - 5 * 60 * 1000;
        const names: string[] = [];
        snapshot.forEach((docSnap) => {
          const data = docSnap.data() as {
            username?: string;
            activeAt?: { toMillis?: () => number };
          };
          const ms = data.activeAt?.toMillis?.() ?? Date.now();
          if (ms >= fiveMinsAgo && data.username) {
            names.push(data.username);
          }
        });
        setActivePeers(names);
      },
      (error) => {
        // Presence read failure is non-fatal, log structured error
        try {
          handleFirestoreError(error, OperationType.LIST, 'lessonPresence');
        } catch {
          // Ignore so reader stays usable
        }
      }
    );

    let intervalId: number | null = null;
    const presenceId = userId ? `${module.id}_${userId}` : null;

    if (userId && emailVerified && username && presenceId) {
      const writeHeartbeat = async () => {
        try {
          await setDoc(doc(db, 'lessonPresence', presenceId), {
            uid: userId,
            moduleId: module.id,
            username,
            activeAt: serverTimestamp(),
          });
        } catch {
          // Ignore transient heartbeat errors
        }
      };
      void writeHeartbeat();
      intervalId = window.setInterval(() => void writeHeartbeat(), 90000);
    }

    return () => {
      unsub();
      if (intervalId !== null) window.clearInterval(intervalId);
      if (userId && emailVerified && presenceId) {
        deleteDoc(doc(db, 'lessonPresence', presenceId)).catch(() => {
          // Ignore cleanup errors
        });
      }
    };
  }, [module.id, userId, username, emailVerified]);

  const fullLessonSpeech = `${module.summary}. Key takeaways: ${module.keyTakeaways.join(
    '. '
  )}. ${module.deepDive.join(' ')} Practice prompt: ${module.practicePrompt}`;

  const peerDisplayCount = Math.max(activePeers.length, 1);

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Lesson Reader: ${module.title}`}
    >
      <div className="max-w-3xl w-full rounded-2xl border border-slate-200 dark:border-emerald-950/80 bg-white dark:bg-[#0B110F] text-slate-900 dark:text-slate-100 shadow-2xl max-h-[92vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-slate-200 dark:border-slate-800/80">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                Module {module.moduleNumber}
              </span>
              <span aria-hidden="true">·</span>
              <span>{module.trackLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 tabular-nums">
                <Clock className="w-3.5 h-3.5" />
                {module.durationMinutes} min
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums font-medium text-emerald-600 dark:text-emerald-400">
                +{module.xpReward} XP
              </span>
            </div>
            <h2 className="text-xl md:text-2xl font-bold font-display leading-tight">
              {module.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Lesson Reader"
            className="min-h-10 min-w-10 rounded-lg border border-slate-200 dark:border-slate-800 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Live Learning Together Presence Telemetry */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-500/25 bg-emerald-500/5 px-4 py-2.5 text-xs">
            <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-300 font-medium">
              <Users className="w-4 h-4 shrink-0" />
              <span>
                Learning Together: <strong className="tabular-nums">{peerDisplayCount}</strong>{' '}
                {peerDisplayCount === 1 ? 'learner' : 'learners'} in this module right now
              </span>
            </div>
            {activePeers.length > 0 && (
              <span className="text-slate-500 dark:text-slate-400 truncate max-w-xs">
                Active: {activePeers.slice(0, 4).map((n) => `@${n}`).join(', ')}
              </span>
            )}
          </div>

          {/* Zipphora AI Voice Tutor */}
          <ZipphoraAudioPlayer
            title={module.title}
            text={fullLessonSpeech}
            mode="lesson"
          />

          {/* Summary & Deep Dive */}
          <div className="space-y-4">
            <p className="text-base font-medium text-slate-800 dark:text-slate-200 leading-relaxed">
              {module.summary}
            </p>
            {module.deepDive.map((para, idx) => (
              <p
                key={idx}
                className="text-sm md:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed"
              >
                {para}
              </p>
            ))}
          </div>

          {/* Key Takeaways */}
          <section className="rounded-xl border border-slate-200 dark:border-slate-800/90 bg-slate-50 dark:bg-[#080D0B] p-5 space-y-3">
            <h3 className="text-sm font-bold font-display text-slate-900 dark:text-slate-100">
              Core Engineering Takeaways
            </h3>
            <ul className="space-y-2.5">
              {module.keyTakeaways.map((point, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300 leading-relaxed"
                >
                  <span className="text-emerald-500 font-mono text-xs font-bold mt-1 shrink-0">
                    0{idx + 1}.
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Code Example */}
          <section className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
              <Terminal className="w-3.5 h-3.5 text-emerald-500" />
              <span>Reference Pattern</span>
            </div>
            <pre className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-950 text-emerald-300 p-4 text-xs md:text-[13px] font-mono overflow-x-auto leading-relaxed">
              <code>{module.codeExample}</code>
            </pre>
          </section>

          {/* Practice & Reflection */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800/90 p-4 space-y-1.5">
              <h4 className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                Hands-On Practice
              </h4>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {module.practicePrompt}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 dark:border-slate-800/90 p-4 space-y-1.5">
              <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400">
                Daily Roll Prompt
              </h4>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {module.reflectionQuestion}
              </p>
            </div>
          </section>
        </div>

        {/* Footer CTA */}
        <div className="px-6 py-4 border-t border-slate-200 dark:border-slate-800/80 bg-slate-50 dark:bg-[#080D0B] flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="min-h-10 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors"
          >
            Back to Quest
          </button>

          <button
            type="button"
            onClick={onToggleComplete}
            className={`min-h-11 px-5 py-2.5 rounded-xl font-semibold text-sm transition-colors flex items-center gap-2 ${
              isCompleted
                ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-500/40'
                : 'bg-emerald-500 text-slate-950 hover:bg-emerald-400'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{isCompleted ? 'Completed (Click to Undo)' : 'Mark Module Complete'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
