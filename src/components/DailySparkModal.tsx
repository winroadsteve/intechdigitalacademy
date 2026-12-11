import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  ClipboardCheck,
  MessageCircle,
  NotebookPen,
  RefreshCw,
  Share2,
  Sparkles,
  ThumbsUp,
  X,
} from 'lucide-react';
import type { DailySpark, SavedSparkState, SparkTopic } from '../types/academy';

interface DailySparkModalProps {
  sparks: DailySpark[];
  savedMap: Record<string, SavedSparkState>;
  focusedSparkId: string | null;
  isLockedSingleSpark: boolean;
  onUnlockFeed: () => void;
  onToggleSave: (spark: DailySpark) => void;
  onToggleLike: (spark: DailySpark) => void;
  onSaveNote: (spark: DailySpark, note: string) => void;
  onOpenShareStudio: (spark: DailySpark) => void;
  onGenerateFreshSparks: (topic: string) => Promise<void>;
  isGenerating: boolean;
  generationError: string;
  whatsappUrl: string;
  onActionOpenCourse: () => void;
  onActionPracticeTest: () => void;
  onClose: () => void;
}

const TOPICS: Array<'All' | 'Saved' | SparkTopic> = [
  'All',
  'Saved',
  'Computer Basics',
  'Windows OS',
  'MS Word',
  'MS Excel',
  'PowerPoint',
  'HTML & CSS',
  'JavaScript & React',
  'AI & Video',
  'Digital Career',
];

export function DailySparkModal({
  sparks,
  savedMap,
  focusedSparkId,
  isLockedSingleSpark,
  onUnlockFeed,
  onToggleSave,
  onToggleLike,
  onSaveNote,
  onOpenShareStudio,
  onGenerateFreshSparks,
  isGenerating,
  generationError,
  whatsappUrl,
  onActionOpenCourse,
  onActionPracticeTest,
  onClose,
}: DailySparkModalProps) {
  const [selectedTopic, setSelectedTopic] = useState<'All' | 'Saved' | SparkTopic>('All');
  const [openNoteId, setOpenNoteId] = useState<string | null>(null);
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});
  const [shuffleSeed, setShuffleSeed] = useState(0);

  const visibleSparks = useMemo(() => {
    if (isLockedSingleSpark && focusedSparkId) {
      const exact = sparks.find((s) => s.id === focusedSparkId);
      return exact ? [exact] : sparks.slice(0, 1);
    }

    let filtered = sparks.filter((spark) => {
      if (selectedTopic === 'All') return true;
      if (selectedTopic === 'Saved') return Boolean(savedMap[spark.id]?.saved);
      return spark.topic === selectedTopic;
    });

    if (shuffleSeed > 0) {
      filtered = [...filtered].sort((a, b) => {
        const ha = (a.id.charCodeAt(0) + shuffleSeed * 17) % 97;
        const hb = (b.id.charCodeAt(0) + shuffleSeed * 17) % 97;
        return ha - hb;
      });
    }
    return filtered;
  }, [sparks, focusedSparkId, isLockedSingleSpark, selectedTopic, savedMap, shuffleSeed]);

  const handleOpenNoteDrawer = (spark: DailySpark) => {
    if (openNoteId === spark.id) {
      setOpenNoteId(null);
      return;
    }
    setNoteDrafts((prev) => ({
      ...prev,
      [spark.id]: prev[spark.id] ?? savedMap[spark.id]?.note ?? '',
    }));
    setOpenNoteId(spark.id);
  };

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-black/80 backdrop-blur-sm p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Daily Spark Micro-Learning Feed"
    >
      <div className="max-w-4xl w-full rounded-2xl border-2 border-slate-200 dark:border-emerald-900/70 bg-white dark:bg-[#0B110F] text-slate-900 dark:text-slate-100 shadow-2xl max-h-[92vh] flex flex-col overflow-hidden">
        <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-4 border-b border-slate-200 dark:border-slate-800/80">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold font-display tracking-tight">
              {isLockedSingleSpark ? 'Shared Daily Spark' : 'Daily Spark Tips'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {isLockedSingleSpark
                ? 'Focused tip view · Tap "View All Sparks" below for more'
                : 'Practical Computer, MS-Office, Web Dev, Google AI Studio & Video shortcuts for your career'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Daily Spark modal"
            className="min-h-11 min-w-11 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!isLockedSingleSpark && (
          <div className="px-4 sm:px-6 py-3 border-b border-slate-200 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#080D0B] space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {TOPICS.map((topic) => {
                const active = selectedTopic === topic;
                return (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => setSelectedTopic(topic)}
                    className={`min-h-10 px-3.5 py-2 rounded-xl text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-emerald-500 text-slate-950'
                        : 'bg-white dark:bg-[#0D1512] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/50'
                    }`}
                  >
                    {topic}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setShuffleSeed((s) => s + 1)}
                className="min-h-10 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1512] text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-emerald-500/50 transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Shuffle</span>
              </button>

              <button
                type="button"
                disabled={isGenerating}
                onClick={() => onGenerateFreshSparks(selectedTopic === 'Saved' ? 'All' : selectedTopic)}
                className="min-h-10 px-4 py-2 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-700 dark:text-emerald-300 text-xs font-bold hover:bg-emerald-500/25 transition-colors flex items-center gap-1.5 disabled:opacity-60 whitespace-nowrap shrink-0"
              >
                {isGenerating ? (
                  <>
                    <i className="fa-solid fa-hourglass-half text-xs" aria-hidden="true" />
                    <span>Generating Tips...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Get Fresh Tips</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        <div className="p-4 sm:p-6 overflow-y-auto space-y-5">
          {generationError && (
            <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-xs text-amber-800 dark:text-amber-200">
              {generationError}
            </div>
          )}

          {visibleSparks.length === 0 ? (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-8 text-center space-y-3">
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                No Sparks matched this filter yet.
              </p>
              <button
                type="button"
                onClick={() => setSelectedTopic('All')}
                className="min-h-11 px-5 py-2.5 rounded-xl bg-emerald-500 text-slate-950 text-xs font-bold"
              >
                Show All Sparks
              </button>
            </div>
          ) : (
            visibleSparks.map((spark) => {
              const state = savedMap[spark.id];
              const isSaved = Boolean(state?.saved);
              const isLiked = Boolean(state?.liked);
              const hasNote = Boolean(state?.note?.trim());
              const noteOpen = openNoteId === spark.id;

              return (
                <article
                  key={spark.id}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#080D0B] p-5 sm:p-6 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-bold text-emerald-600 dark:text-emerald-400">
                        {spark.topic}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{spark.reference}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleSave(spark)}
                      aria-pressed={isSaved}
                      className={`min-h-10 px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                        isSaved
                          ? 'bg-emerald-500 text-slate-950 border-emerald-500'
                          : 'bg-white dark:bg-[#0D1512] text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-800 hover:border-emerald-500/60'
                      }`}
                    >
                      <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
                      <span>{isSaved ? 'Saved' : 'Quick-Save'}</span>
                    </button>
                  </div>

                  <h3 className="text-lg sm:text-xl font-extrabold font-display text-slate-900 dark:text-slate-50 leading-snug">
                    {spark.tipText}
                  </h3>

                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {spark.commentary}
                  </p>

                  {spark.codeSnippet && (
                    <pre className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-900 text-emerald-300 p-3.5 text-xs font-mono overflow-x-auto">
                      <code>{spark.codeSnippet}</code>
                    </pre>
                  )}

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => onToggleLike(spark)}
                      aria-pressed={isLiked}
                      className={`min-h-11 px-4 py-2 rounded-xl text-xs font-bold border transition-colors flex items-center gap-1.5 ${
                        isLiked
                          ? 'bg-emerald-500 text-slate-950 border-emerald-500'
                          : 'bg-white dark:bg-[#0D1512] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:border-emerald-500/50'
                      }`}
                    >
                      <ThumbsUp className={`w-3.5 h-3.5 ${isLiked ? 'fill-current' : ''}`} />
                      <span>{isLiked ? 'Upvoted' : 'Upvote'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleOpenNoteDrawer(spark)}
                      className={`min-h-11 px-4 py-2 rounded-xl text-xs font-semibold border transition-colors flex items-center gap-1.5 ${
                        hasNote || noteOpen
                          ? 'bg-emerald-500/15 border-emerald-500/50 text-emerald-700 dark:text-emerald-300'
                          : 'bg-white dark:bg-[#0D1512] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:border-emerald-500/50'
                      }`}
                    >
                      <NotebookPen className="w-3.5 h-3.5" />
                      <span>{hasNote ? 'Edit Note' : 'Add Study Note'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onOpenShareStudio(spark)}
                      className="min-h-11 px-4 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1512] text-slate-700 dark:text-slate-200 hover:border-emerald-500/50 transition-colors flex items-center gap-1.5"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                      <span>Share</span>
                    </button>
                  </div>

                  {noteOpen && (
                    <div className="pt-3 border-t border-slate-200 dark:border-slate-800/80 space-y-2.5">
                      <label
                        htmlFor={`spark-note-${spark.id}`}
                        className="block text-xs font-semibold text-slate-600 dark:text-slate-400"
                      >
                        Personal Study Note
                      </label>
                      <textarea
                        id={`spark-note-${spark.id}`}
                        rows={3}
                        maxLength={1500}
                        value={noteDrafts[spark.id] ?? ''}
                        onChange={(e) =>
                          setNoteDrafts((prev) => ({ ...prev, [spark.id]: e.target.value }))
                        }
                        placeholder="Write how you'll apply this shortcut or workflow in jobs, client work, or projects..."
                        className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setOpenNoteId(null)}
                          className="min-h-10 px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-200/50 dark:hover:bg-slate-800"
                        >
                          Cancel
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            onSaveNote(spark, noteDrafts[spark.id] ?? '');
                            setOpenNoteId(null);
                          }}
                          className="min-h-10 px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 text-xs font-bold hover:bg-emerald-400"
                        >
                          Save Note
                        </button>
                      </div>
                    </div>
                  )}
                </article>
              );
            })
          )}

          {isLockedSingleSpark && (
            <section className="rounded-2xl border border-emerald-500/35 bg-emerald-500/10 p-5 sm:p-6 space-y-4">
              <div>
                <h3 className="text-base font-extrabold font-display text-slate-900 dark:text-slate-100">
                  Continue Learning on Intech Digital Academy
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Build practical Computer, Office, Web Dev &amp; AI Studio skills step by step.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={onActionOpenCourse}
                  className="min-h-12 px-4 py-3 rounded-xl bg-emerald-500 text-slate-950 font-bold text-sm hover:bg-emerald-400 transition-colors flex items-center justify-between gap-2"
                >
                  <span>Open Recommended Course 01</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>

                <button
                  type="button"
                  onClick={onUnlockFeed}
                  className="min-h-12 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1512] text-sm font-bold hover:border-emerald-500/50 transition-colors flex items-center justify-between gap-2"
                >
                  <span>View All Daily Sparks</span>
                  <BookOpen className="w-4 h-4 text-emerald-500 shrink-0" />
                </button>

                <button
                  type="button"
                  onClick={onActionPracticeTest}
                  className="min-h-12 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1512] text-sm font-semibold hover:border-emerald-500/50 transition-colors flex items-center justify-between gap-2"
                >
                  <span>Practice 50 Module Questions</span>
                  <ClipboardCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-12 px-4 py-3 rounded-xl border border-emerald-500/40 bg-emerald-500/15 text-emerald-800 dark:text-emerald-200 text-sm font-bold hover:bg-emerald-500/25 transition-colors flex items-center justify-between gap-2"
                >
                  <span>Join Peer WhatsApp Group</span>
                  <MessageCircle className="w-4 h-4 shrink-0" />
                </a>
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
