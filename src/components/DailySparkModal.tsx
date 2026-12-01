import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  Gamepad2,
  Loader2,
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
  currentDayNumber: number;
  isSignedIn: boolean;
  whatsappUrl: string;
  onActionChallenge: () => void;
  onActionOpenLesson: () => void;
  onActionPlayArcade: () => void;
  onClose: () => void;
}

const TOPICS: Array<'All' | 'Saved' | SparkTopic> = [
  'All',
  'Saved',
  'Frontend',
  'AI Systems',
  'Career',
  'Productivity',
  'Design',
  'Cloud',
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
  currentDayNumber,
  isSignedIn,
  whatsappUrl,
  onActionChallenge,
  onActionOpenLesson,
  onActionPlayArcade,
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
      className="fixed inset-0 z-40 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Daily Spark Micro-Learning Feed"
    >
      <div className="max-w-4xl w-full rounded-2xl border border-slate-200 dark:border-emerald-950/80 bg-white dark:bg-[#0B110F] text-slate-900 dark:text-slate-100 shadow-2xl max-h-[92vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b border-slate-200 dark:border-slate-800/80">
          <div>
            <h2 className="text-xl font-bold font-display">
              {isLockedSingleSpark ? 'Shared Daily Spark' : 'Daily Spark Feed'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {isLockedSingleSpark
                ? 'Focused insight view · Click "View Other Sparks" below to browse the full feed'
                : 'Bite-sized engineering, AI, and design mental models'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Daily Spark modal"
            className="min-h-10 min-w-10 rounded-lg border border-slate-200 dark:border-slate-800 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Filter & AI Controls (hidden in focused single-spark lock mode) */}
        {!isLockedSingleSpark && (
          <div className="px-6 py-3 border-b border-slate-200 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#080D0B] flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {TOPICS.map((topic) => {
                const active = selectedTopic === topic;
                return (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => setSelectedTopic(topic)}
                    className={`min-h-9 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-emerald-500 text-slate-950 font-semibold'
                        : 'bg-white dark:bg-[#0D1512] text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:text-slate-900 dark:hover:text-slate-200'
                    }`}
                  >
                    {topic}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShuffleSeed((s) => s + 1)}
                className="min-h-9 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1512] text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Shuffle</span>
              </button>

              <button
                type="button"
                disabled={isGenerating}
                onClick={() => onGenerateFreshSparks(selectedTopic === 'Saved' ? 'All' : selectedTopic)}
                className="min-h-9 px-3.5 py-1.5 rounded-lg bg-emerald-500/15 border border-emerald-500/40 text-emerald-700 dark:text-emerald-300 text-xs font-semibold hover:bg-emerald-500/25 transition-colors flex items-center gap-1.5 disabled:opacity-60 whitespace-nowrap shrink-0"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Generating</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Generate Fresh Sparks</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-5">
          {generationError && (
            <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-xs text-amber-800 dark:text-amber-200">
              {generationError}
            </div>
          )}

          {visibleSparks.length === 0 ? (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-8 text-center space-y-3">
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                No Sparks matched this filter yet.
              </p>
              <button
                type="button"
                onClick={() => setSelectedTopic('All')}
                className="min-h-10 px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 text-xs font-semibold"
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
                  className="relative rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-slate-50/50 dark:bg-[#080D0B] p-6 space-y-4"
                >
                  {/* Card Header with Floating Quick-Save Button */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                        {spark.topic}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{spark.reference}</span>
                      {spark.isAiGenerated && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>Fresh AI Insight</span>
                        </>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleSave(spark)}
                      aria-pressed={isSaved}
                      className={`min-h-10 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                        isSaved
                          ? 'bg-emerald-500 text-slate-950 border-emerald-500'
                          : 'bg-white dark:bg-[#0D1512] text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-800 hover:border-emerald-500/60'
                      }`}
                    >
                      <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
                      <span>{isSaved ? 'Saved' : 'Quick-Save'}</span>
                    </button>
                  </div>

                  <h3 className="text-lg md:text-xl font-bold font-display text-slate-900 dark:text-slate-50 leading-snug">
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

                  {/* Card Actions */}
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => onToggleLike(spark)}
                      aria-pressed={isLiked}
                      className={`min-h-10 px-3.5 py-2 rounded-xl text-xs font-medium border transition-colors flex items-center gap-1.5 ${
                        isLiked
                          ? 'bg-emerald-500/15 border-emerald-500/50 text-emerald-700 dark:text-emerald-300'
                          : 'bg-white dark:bg-[#0D1512] border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      <ThumbsUp className="w-3.5 h-3.5" />
                      <span>{isLiked ? 'Endorsed' : 'Amen / Upvote'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleOpenNoteDrawer(spark)}
                      className={`min-h-10 px-3.5 py-2 rounded-xl text-xs font-medium border transition-colors flex items-center gap-1.5 ${
                        hasNote || noteOpen
                          ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-700 dark:text-emerald-300'
                          : 'bg-white dark:bg-[#0D1512] border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      <NotebookPen className="w-3.5 h-3.5" />
                      <span>{hasNote ? 'Edit Study Note' : 'Reflect / Study Note'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onOpenShareStudio(spark)}
                      className="min-h-10 px-3.5 py-2 rounded-xl text-xs font-medium border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1512] text-slate-700 dark:text-slate-200 hover:border-emerald-500/50 transition-colors flex items-center gap-1.5"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                      <span>Share Studio</span>
                    </button>
                  </div>

                  {/* Personal Study Reflection Drawer */}
                  {noteOpen && (
                    <div className="pt-3 border-t border-slate-200 dark:border-slate-800/80 space-y-2.5">
                      <label
                        htmlFor={`spark-note-${spark.id}`}
                        className="block text-xs font-medium text-slate-600 dark:text-slate-400"
                      >
                        Personal Study Reflection (synced to your vault)
                      </label>
                      <textarea
                        id={`spark-note-${spark.id}`}
                        rows={3}
                        maxLength={1500}
                        value={noteDrafts[spark.id] ?? ''}
                        onChange={(e) =>
                          setNoteDrafts((prev) => ({ ...prev, [spark.id]: e.target.value }))
                        }
                        placeholder="Write how you'll apply this insight in your current build..."
                        className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setOpenNoteId(null)}
                          className="min-h-9 px-3 py-1.5 rounded-lg text-xs text-slate-600 dark:text-slate-400 hover:bg-slate-200/50 dark:hover:bg-slate-800"
                        >
                          Cancel
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            onSaveNote(spark, noteDrafts[spark.id] ?? '');
                            setOpenNoteId(null);
                          }}
                          className="min-h-9 px-4 py-1.5 rounded-lg bg-emerald-500 text-slate-950 text-xs font-semibold hover:bg-emerald-400"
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

          {/* Focused Single-Spark "What would you like to do next?" Action Deck */}
          {isLockedSingleSpark && (
            <section className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-6 space-y-4">
              <div>
                <h3 className="text-base font-bold font-display text-slate-900 dark:text-slate-100">
                  What would you like to do next?
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Continue your daily tech mastery across Intech Digital Academy.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={onActionChallenge}
                  className="min-h-11 px-4 py-3 rounded-xl bg-emerald-500 text-slate-950 font-semibold text-sm hover:bg-emerald-400 transition-colors flex items-center justify-between gap-2"
                >
                  <span>
                    {isSignedIn
                      ? `Continue Day ${currentDayNumber} Quest`
                      : 'Join the Learning Challenge'}
                  </span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>

                <button
                  type="button"
                  onClick={onUnlockFeed}
                  className="min-h-11 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1512] text-sm font-semibold hover:border-emerald-500/50 transition-colors flex items-center justify-between gap-2"
                >
                  <span>View Other Sparks</span>
                  <Sparkles className="w-4 h-4 text-emerald-500 shrink-0" />
                </button>

                <button
                  type="button"
                  onClick={onActionOpenLesson}
                  className="min-h-11 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1512] text-sm font-medium hover:border-emerald-500/50 transition-colors flex items-center justify-between gap-2"
                >
                  <span>Open Today&apos;s Lesson &amp; Voice Tutor</span>
                  <BookOpen className="w-4 h-4 text-emerald-500 shrink-0" />
                </button>

                <button
                  type="button"
                  onClick={onActionPlayArcade}
                  className="min-h-11 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1512] text-sm font-medium hover:border-emerald-500/50 transition-colors flex items-center justify-between gap-2"
                >
                  <span>Play Tech Arcade Games</span>
                  <Gamepad2 className="w-4 h-4 text-emerald-500 shrink-0" />
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sm:col-span-2 min-h-11 px-4 py-3 rounded-xl border border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-sm font-semibold hover:bg-emerald-500/20 transition-colors flex items-center justify-between gap-2"
                >
                  <span>Join Our Official WhatsApp Community</span>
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
