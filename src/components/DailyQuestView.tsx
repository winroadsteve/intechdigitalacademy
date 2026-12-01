import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Circle,
  Flame,
  Headphones,
  MessageSquare,
  Send,
  ThumbsUp,
  Trophy,
  Users,
} from 'lucide-react';
import {
  collection,
  doc,
  increment,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  where,
  writeBatch,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import type {
  CommentCategory,
  DailyRollEntry,
  LessonModule,
  StudyComment,
} from '../types/academy';

interface DailyQuestViewProps {
  dayNumber: number;
  assignedModules: LessonModule[];
  completedModuleIndices: number[];
  briefingCompleted: boolean;
  currentStreak: number;
  bestStreak: number;
  totalXp: number;
  isSignedIn: boolean;
  emailVerified: boolean;
  userId: string | null;
  username: string | null;
  onOpenModule: (mod: LessonModule) => void;
  onToggleModuleIndex: (idx: number) => void;
  onOpenBriefing: () => void;
  onOpenAuth: () => void;
}

export function DailyQuestView({
  dayNumber,
  assignedModules,
  completedModuleIndices,
  briefingCompleted,
  currentStreak,
  bestStreak,
  totalXp,
  isSignedIn,
  emailVerified,
  userId,
  username,
  onOpenModule,
  onToggleModuleIndex,
  onOpenBriefing,
  onOpenAuth,
}: DailyQuestViewProps) {
  const [rollEntries, setRollEntries] = useState<DailyRollEntry[]>([]);
  const [comments, setComments] = useState<StudyComment[]>([]);
  const [likedCommentIds, setLikedCommentIds] = useState<Record<string, boolean>>({});
  const [commentFilter, setCommentFilter] = useState<'all' | CommentCategory>('all');
  const [newCommentText, setNewCommentText] = useState('');
  const [newCommentCategory, setNewCommentCategory] = useState<CommentCategory>('breakthrough');
  const [postingComment, setPostingComment] = useState(false);

  const targetCount = assignedModules.length || 1;
  const completedCount = completedModuleIndices.filter((i) => i < targetCount).length;
  const progressPct = Math.min(100, Math.round((completedCount / targetCount) * 100));
  const isDayComplete = completedCount >= targetCount;

  // Listen to today's Daily Cohort Roll
  useEffect(() => {
    const q = query(
      collection(db, 'dailyRolls', String(dayNumber), 'completions'),
      where('dayNumber', '>=', 1),
      limit(30)
    );
    const unsub = onSnapshot(
      q,
      (snap) => {
        const list: DailyRollEntry[] = [];
        snap.forEach((d) => list.push(d.data() as DailyRollEntry));
        setRollEntries(list);
      },
      (err) => {
        try {
          handleFirestoreError(err, OperationType.LIST, `dailyRolls/${dayNumber}/completions`);
        } catch {
          // Keep UI smooth
        }
      }
    );
    return () => unsub();
  }, [dayNumber]);

  // Listen to Community Insights comments
  useEffect(() => {
    const q = query(
      collection(db, 'comments'),
      where('dayNumber', '>=', 1),
      orderBy('dayNumber', 'desc'),
      limit(30)
    );
    const unsub = onSnapshot(
      q,
      (snap) => {
        const list: StudyComment[] = [];
        snap.forEach((d) => list.push(d.data() as StudyComment));
        setComments(list);
      },
      (err) => {
        try {
          handleFirestoreError(err, OperationType.LIST, 'comments');
        } catch {
          // Keep UI smooth
        }
      }
    );
    return () => unsub();
  }, []);

  const handlePostComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isSignedIn || !emailVerified || !userId || !username) {
      onOpenAuth();
      return;
    }
    const cleanText = newCommentText.trim().slice(0, 600);
    if (!cleanText) return;

    setPostingComment(true);
    const commentId = `c_${Date.now()}_${userId.slice(0, 8)}`;
    const primaryTitle = assignedModules[0]?.title ?? `Day ${dayNumber} Quest`;

    try {
      const batch = writeBatch(db);
      batch.set(doc(db, 'comments', commentId), {
        commentId,
        uid: userId,
        username,
        dayNumber,
        moduleTitle: primaryTitle.slice(0, 120),
        category: newCommentCategory,
        text: cleanText,
        likesCount: 0,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      await batch.commit();
      setNewCommentText('');
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `comments/${commentId}`);
    } finally {
      setPostingComment(false);
    }
  };

  const handleLikeComment = async (comment: StudyComment) => {
    if (!isSignedIn || !emailVerified || !userId) {
      onOpenAuth();
      return;
    }
    const alreadyLiked = Boolean(likedCommentIds[comment.commentId]);
    const likeRef = doc(db, 'comments', comment.commentId, 'likes', userId);
    const commentRef = doc(db, 'comments', comment.commentId);

    try {
      const batch = writeBatch(db);
      if (alreadyLiked) {
        batch.delete(likeRef);
        batch.update(commentRef, {
          likesCount: increment(-1),
          updatedAt: serverTimestamp(),
        });
      } else {
        batch.set(likeRef, {
          uid: userId,
          commentId: comment.commentId,
          createdAt: serverTimestamp(),
        });
        batch.update(commentRef, {
          likesCount: increment(1),
          updatedAt: serverTimestamp(),
        });
      }
      await batch.commit();
      setLikedCommentIds((prev) => ({
        ...prev,
        [comment.commentId]: !alreadyLiked,
      }));
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `comments/${comment.commentId}`);
    }
  };

  const filteredComments = comments.filter((c) =>
    commentFilter === 'all' ? true : c.category === commentFilter
  );

  return (
    <div className="space-y-8">
      {/* Top Quest Progress Summary */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#0B110F] p-6 md:p-8 space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              Day {dayNumber} Learning Quest
            </p>
            <h1 className="text-2xl md:text-3xl font-bold font-display text-slate-900 dark:text-slate-50">
              {isDayComplete ? 'Today’s Quest Complete' : 'Daily Modules & Briefing'}
            </h1>
          </div>

          <button
            type="button"
            onClick={onOpenBriefing}
            className="min-h-11 px-4 py-2.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-sm font-semibold hover:bg-emerald-500/20 transition-colors flex items-center gap-2"
          >
            <Headphones className="w-4 h-4" />
            <span>{briefingCompleted ? 'Replay Day Briefing' : 'Play Daily Briefing'}</span>
          </button>
        </div>

        {/* 4-Column KPI Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800/80 bg-slate-50 dark:bg-[#080D0B] p-4">
            <p className="text-xs text-slate-500 dark:text-slate-400">Today&apos;s Progress</p>
            <p className="text-xl font-bold font-display tabular-nums mt-1">
              {completedCount}/{targetCount} modules
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 dark:border-slate-800/80 bg-slate-50 dark:bg-[#080D0B] p-4">
            <p className="text-xs text-slate-500 dark:text-slate-400">Current Streak</p>
            <p className="text-xl font-bold font-display tabular-nums mt-1 flex items-center gap-1.5">
              <Flame className="w-5 h-5 text-amber-500" />
              {currentStreak} days
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 dark:border-slate-800/80 bg-slate-50 dark:bg-[#080D0B] p-4">
            <p className="text-xs text-slate-500 dark:text-slate-400">Best Streak</p>
            <p className="text-xl font-bold font-display tabular-nums mt-1">
              {bestStreak} days
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 dark:border-slate-800/80 bg-slate-50 dark:bg-[#080D0B] p-4">
            <p className="text-xs text-slate-500 dark:text-slate-400">Academy XP</p>
            <p className="text-xl font-bold font-display tabular-nums mt-1 flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
              <Trophy className="w-5 h-5" />
              {totalXp.toLocaleString()}
            </p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            <span>Daily Target Completion</span>
            <span>{progressPct}%</span>
          </div>
          <div className="h-2.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-emerald-500 transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Checklist */}
        <div className="space-y-3">
          {assignedModules.map((mod, index) => {
            const done = completedModuleIndices.includes(index);
            return (
              <div
                key={`${mod.id}-${index}`}
                className={`rounded-xl border p-4 flex flex-wrap items-center justify-between gap-4 transition-colors ${
                  done
                    ? 'border-emerald-500/40 bg-emerald-500/5'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#080D0B]'
                }`}
              >
                <div className="flex items-start gap-3.5 min-w-0 flex-1">
                  <button
                    type="button"
                    onClick={() => onToggleModuleIndex(index)}
                    aria-label={done ? `Undo ${mod.title}` : `Complete ${mod.title}`}
                    className="mt-0.5 min-h-10 min-w-10 rounded-lg flex items-center justify-center text-emerald-500 hover:bg-emerald-500/10 transition-colors shrink-0"
                  >
                    {done ? (
                      <CheckCircle2 className="w-5 h-5" />
                    ) : (
                      <Circle className="w-5 h-5 text-slate-400" />
                    )}
                  </button>

                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                        Module {mod.moduleNumber}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{mod.trackLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{mod.durationMinutes} min</span>
                    </div>
                    <h3 className="text-base font-bold font-display text-slate-900 dark:text-slate-100">
                      {mod.title}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      {mod.summary}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenModule(mod)}
                  className="min-h-10 px-4 py-2 rounded-xl bg-white dark:bg-[#0D1512] border border-slate-200 dark:border-slate-800 text-xs font-semibold hover:border-emerald-500/60 transition-colors whitespace-nowrap shrink-0"
                >
                  Open Lesson &amp; Audio
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Daily Cohort Roll & Community Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Daily Cohort Roll */}
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#0B110F] p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold font-display flex items-center gap-2">
              <Users className="w-4 h-4 text-emerald-500" />
              <span>Day {dayNumber} Cohort Roll</span>
            </h2>
            <span className="text-xs font-mono text-emerald-500 tabular-nums">
              {rollEntries.length} checked in
            </span>
          </div>

          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Complete all modules in today&apos;s plan while signed in to stamp your handle onto today&apos;s cohort roll.
          </p>

          {rollEntries.length === 0 ? (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800/80 bg-slate-50 dark:bg-[#080D0B] p-4 text-xs text-slate-500">
              Be the first builder to complete Day {dayNumber} today.
            </div>
          ) : (
            <ul className="space-y-2">
              {rollEntries.map((entry) => (
                <li
                  key={entry.uid}
                  className="flex items-center justify-between rounded-xl border border-slate-200 dark:border-slate-800/80 bg-slate-50 dark:bg-[#080D0B] px-3.5 py-2.5 text-xs"
                >
                  <span className="font-semibold">@{entry.username}</span>
                  <span className="text-emerald-600 dark:text-emerald-400">
                    Day {entry.dayNumber} Done
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Community Insights */}
        <section className="lg:col-span-2 rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#0B110F] p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-base font-bold font-display flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-emerald-500" />
              <span>Community Study Insights</span>
            </h2>

            <div className="flex flex-wrap gap-1.5">
              {(['all', 'breakthrough', 'question', 'note'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCommentFilter(cat)}
                  className={`min-h-8 px-3 py-1 rounded-lg text-xs font-medium capitalize ${
                    commentFilter === cat
                      ? 'bg-emerald-500 text-slate-950 font-semibold'
                      : 'bg-slate-100 dark:bg-[#080D0B] text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handlePostComment} className="space-y-3">
            <div className="flex flex-wrap gap-2">
              {(['breakthrough', 'question', 'note'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setNewCommentCategory(cat)}
                  className={`min-h-8 px-3 py-1 rounded-lg text-xs font-medium capitalize border ${
                    newCommentCategory === cat
                      ? 'border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                      : 'border-slate-200 dark:border-slate-800 text-slate-500'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                maxLength={600}
                value={newCommentText}
                onChange={(e) => setNewCommentText(e.target.value)}
                placeholder={
                  isSignedIn && username
                    ? 'Share a breakthrough, question, or key takeaway with peers...'
                    : 'Sign in & claim your @username to post study insights...'
                }
                className="flex-1 min-h-11 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] px-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
              <button
                type="submit"
                disabled={postingComment}
                className="min-h-11 px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-semibold text-sm hover:bg-emerald-400 flex items-center gap-1.5 shrink-0"
              >
                <Send className="w-4 h-4" />
                <span>Post</span>
              </button>
            </div>
          </form>

          <div className="space-y-3">
            {filteredComments.length === 0 ? (
              <p className="text-xs text-slate-500 py-6 text-center">
                No peer insights posted under this filter yet.
              </p>
            ) : (
              filteredComments.map((comment) => (
                <article
                  key={comment.commentId}
                  className="rounded-xl border border-slate-200 dark:border-slate-800/80 bg-slate-50 dark:bg-[#080D0B] p-4 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-slate-900 dark:text-slate-100">
                        @{comment.username}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="capitalize text-emerald-600 dark:text-emerald-400">
                        {comment.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>Day {comment.dayNumber}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleLikeComment(comment)}
                      className={`min-h-8 px-2.5 py-1 rounded-lg border text-xs font-medium flex items-center gap-1 tabular-nums ${
                        likedCommentIds[comment.commentId]
                          ? 'border-emerald-500 bg-emerald-500/15 text-emerald-600 dark:text-emerald-300'
                          : 'border-slate-200 dark:border-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
                      }`}
                    >
                      <ThumbsUp className="w-3.5 h-3.5" />
                      <span>{comment.likesCount}</span>
                    </button>
                  </div>
                  <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                    {comment.text}
                  </p>
                </article>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
