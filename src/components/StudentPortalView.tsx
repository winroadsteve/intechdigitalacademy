import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Copy,
  Download,
  Gift,
  GraduationCap,
  Megaphone,
  MessageCircle,
  PlayCircle,
  Sparkles,
  Trophy,
  UserCheck,
} from 'lucide-react';
import { doc, onSnapshot } from 'firebase/firestore';
import type { User } from 'firebase/auth';
import { db } from '../lib/firebase';
import { COURSES_CATALOG } from '../data/coursesCatalog';
import {
  DEFAULT_PROMO_FLYERS,
  renderPromoFlyerPng,
  resolveFlyerImageSrc,
} from '../data/promoFlyers';
import {
  claimFlyerShareReward,
  FLYER_SHARE_REWARD_XP,
  loadTestDraftsFromCloud,
  subscribeStudentFlyerShares,
  subscribeStudentStudyMeta,
  subscribeStudentTestAttempts,
} from '../lib/studentTracking';
import { playTone } from '../lib/soundFx';
import type {
  CourseCatalogItem,
  CourseTestBestScores,
  CourseTestSetId,
  FlyerShareRecord,
  PromoFlyerRecord,
  StudentActivityRecord,
  StudentStudyMetaRecord,
  TestAttemptRecord,
  TestDraftRecord,
  UserProfile,
} from '../types/academy';

interface StudentPortalViewProps {
  studentUid: string | null;
  firebaseUser: User | null;
  profile: UserProfile | null;
  totalXp: number;
  promoFlyers: PromoFlyerRecord[];
  onAwardXp: (amount: number) => void;
  onOpenAuth: (mode?: 'signin' | 'signup') => void;
  onOpenModule: (
    courseId: CourseCatalogItem['id'],
    moduleId: string,
    setId?: CourseTestSetId | null,
    quizMode?: 'practice' | 'exam' | null
  ) => void;
}

type PortalTab = 'progress' | 'scores' | 'flyers';

function toMillis(value: unknown): number {
  if (!value) return 0;
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (value instanceof Date) return value.getTime();
  if (typeof value === 'string') {
    const parsed = Date.parse(value);
    return Number.isFinite(parsed) ? parsed : 0;
  }
  if (typeof value === 'object') {
    const obj = value as { toMillis?: () => number; seconds?: number };
    if (typeof obj.toMillis === 'function') return obj.toMillis();
    if (typeof obj.seconds === 'number') return obj.seconds * 1000;
  }
  return 0;
}

function formatDateTimeShort(ms: number): string {
  if (!ms) return 'Just now';
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(ms));
}

function loadLocalStudyPages(uid: string | null): Record<string, number> {
  const merged: Record<string, number> = {};
  try {
    const guestRaw = localStorage.getItem('intech_study_pages_v1_guest');
    if (guestRaw) Object.assign(merged, JSON.parse(guestRaw) as Record<string, number>);
  } catch {
    // Ignore storage error
  }
  if (uid) {
    try {
      const uidRaw = localStorage.getItem(`intech_study_pages_v1_${uid}`);
      if (uidRaw) Object.assign(merged, JSON.parse(uidRaw) as Record<string, number>);
    } catch {
      // Ignore storage error
    }
  }
  return merged;
}

function loadLocalBestScores(): CourseTestBestScores {
  try {
    const raw = localStorage.getItem('intech_course01_scores');
    return raw ? (JSON.parse(raw) as CourseTestBestScores) : {};
  } catch {
    return {};
  }
}

function loadLocalShareClaims(uid: string | null): Record<string, boolean> {
  if (!uid) return {};
  try {
    const raw = localStorage.getItem(`intech_local_flyer_shares_v1_${uid}`);
    return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
  } catch {
    return {};
  }
}

function saveLocalShareClaim(uid: string, flyerId: string): Record<string, boolean> {
  const current = loadLocalShareClaims(uid);
  const next = { ...current, [flyerId]: true };
  try {
    localStorage.setItem(`intech_local_flyer_shares_v1_${uid}`, JSON.stringify(next));
  } catch {
    // Ignore storage error
  }
  return next;
}

export function StudentPortalView({
  studentUid,
  firebaseUser,
  profile,
  totalXp,
  promoFlyers,
  onAwardXp,
  onOpenAuth,
  onOpenModule,
}: StudentPortalViewProps) {
  const [activeTab, setActiveTab] = useState<PortalTab>('progress');
  const [attempts, setAttempts] = useState<TestAttemptRecord[]>([]);
  const [cloudDrafts, setCloudDrafts] = useState<TestDraftRecord[]>([]);
  const [activity, setActivity] = useState<StudentActivityRecord | null>(null);
  const [studyMeta, setStudyMeta] = useState<StudentStudyMetaRecord | null>(null);
  const [cloudShares, setCloudShares] = useState<Record<string, FlyerShareRecord>>({});
  const [localShares, setLocalShares] = useState<Record<string, boolean>>(() =>
    loadLocalShareClaims(studentUid)
  );
  const [rewardBanner, setRewardBanner] = useState('');
  const [copiedFlyerId, setCopiedFlyerId] = useState<string | null>(null);
  const [downloadingFlyerId, setDownloadingFlyerId] = useState<string | null>(null);
  const exportCanvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    setLocalShares(loadLocalShareClaims(studentUid));
  }, [studentUid]);

  useEffect(() => {
    if (!studentUid) {
      setAttempts([]);
      setCloudDrafts([]);
      setActivity(null);
      setStudyMeta(null);
      setCloudShares({});
      return;
    }

    const unsubAttempts = subscribeStudentTestAttempts(studentUid, setAttempts);
    const unsubShares = subscribeStudentFlyerShares(studentUid, setCloudShares);
    const unsubStudyMeta = subscribeStudentStudyMeta(studentUid, setStudyMeta);
    const unsubActivity = onSnapshot(
      doc(db, 'studentActivity', studentUid),
      (snap) => {
        if (snap.exists()) {
          setActivity(snap.data() as StudentActivityRecord);
        }
      },
      () => {
        // Ignore read error
      }
    );

    void loadTestDraftsFromCloud(studentUid).then((drafts) => {
      setCloudDrafts(drafts.filter((d) => !d.submitted && d.answers.some((a) => a >= 0)));
    });

    return () => {
      unsubAttempts();
      unsubShares();
      unsubStudyMeta();
      unsubActivity();
    };
  }, [studentUid]);

  const studyPagesByModule = useMemo(() => loadLocalStudyPages(studentUid), [studentUid]);
  const localBestScores = useMemo(() => loadLocalBestScores(), []);

  const flyers = useMemo(
    () =>
      promoFlyers.length > 0
        ? promoFlyers
        : DEFAULT_PROMO_FLYERS.filter((f) => f.isPublished),
    [promoFlyers]
  );

  const allModulesCount = useMemo(
    () => COURSES_CATALOG.reduce((sum, c) => sum + c.modules.length, 0),
    []
  );

  const moduleProgressLookup = useMemo(() => {
    const map = new Map<
      string,
      {
        studied: boolean;
        pageIndex: number;
        totalPages: number;
        bestPct: number | null;
        passed: boolean;
        attemptsCount: number;
      }
    >();

    for (const course of COURSES_CATALOG) {
      for (const mod of course.modules) {
        const modAttempts = attempts.filter((a) => a.moduleId === mod.id);
        const pageIdx = studyPagesByModule[mod.id];
        const hasLocalPage = typeof pageIdx === 'number';
        const isCurrentCloudMod = activity?.currentModuleTitle === mod.title;

        const setAScore = localBestScores[`${mod.id}_setA`];
        const setBScore = localBestScores[`${mod.id}_setB`];
        const localBestPctCandidates = [
          setAScore ? Math.round((setAScore.bestScore / Math.max(1, setAScore.total)) * 100) : -1,
          setBScore ? Math.round((setBScore.bestScore / Math.max(1, setBScore.total)) * 100) : -1,
        ].filter((v) => v >= 0);

        const cloudBestPct =
          modAttempts.length > 0
            ? Math.max(...modAttempts.map((a) => a.percentage))
            : null;
        const bestPct =
          cloudBestPct !== null
            ? Math.max(cloudBestPct, ...localBestPctCandidates)
            : localBestPctCandidates.length > 0
              ? Math.max(...localBestPctCandidates)
              : null;

        const passed =
          modAttempts.some((a) => a.passed) || (bestPct !== null && bestPct >= 70);
        const studied = hasLocalPage || modAttempts.length > 0 || isCurrentCloudMod || passed;

        map.set(mod.id, {
          studied,
          pageIndex: hasLocalPage ? Math.min(pageIdx, mod.sections.length - 1) : 0,
          totalPages: mod.sections.length,
          bestPct,
          passed,
          attemptsCount: modAttempts.length,
        });
      }
    }
    return map;
  }, [attempts, studyPagesByModule, activity, localBestScores]);

  const metrics = useMemo(() => {
    let classesTaken = 0;
    let modulesPassed = 0;
    for (const val of moduleProgressLookup.values()) {
      if (val.studied) classesTaken += 1;
      if (val.passed) modulesPassed += 1;
    }

    const totalTests = attempts.length;
    const avgScorePct =
      totalTests > 0
        ? Math.round(attempts.reduce((sum, a) => sum + a.percentage, 0) / totalTests)
        : null;
    const bestScorePct =
      totalTests > 0 ? Math.max(...attempts.map((a) => a.percentage)) : null;
    const passedTestsCount = attempts.filter((a) => a.passed).length;

    const claimedFlyerIds = new Set<string>([
      ...Object.keys(cloudShares),
      ...Object.keys(localShares).filter((k) => localShares[k]),
    ]);
    const flyersSharedCount = claimedFlyerIds.size;
    const rewardXpEarned = flyersSharedCount * FLYER_SHARE_REWARD_XP;
    const overallPct = Math.round((classesTaken / Math.max(1, allModulesCount)) * 100);

    return {
      classesTaken,
      modulesPassed,
      overallPct,
      totalTests,
      avgScorePct,
      bestScorePct,
      passedTestsCount,
      claimedFlyerIds,
      flyersSharedCount,
      rewardXpEarned,
    };
  }, [moduleProgressLookup, attempts, cloudShares, localShares, allModulesCount]);

  if (!firebaseUser || !studentUid) {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-8 sm:p-10 text-center space-y-4">
        <GraduationCap className="w-10 h-10 text-emerald-500 mx-auto" />
        <h1 className="text-2xl font-extrabold font-display">
          Sign In to Open Your Student Portal
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto">
          Track your full progress across Courses 01–04, review all classes taken and test scores, and earn XP rewards when you share academy image flyers.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => onOpenAuth('signup')}
            className="min-h-11 px-6 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-sm hover:bg-emerald-400"
          >
            Create Free Account
          </button>
          <button
            type="button"
            onClick={() => onOpenAuth('signin')}
            className="min-h-11 px-6 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 font-bold text-sm hover:border-emerald-500"
          >
            Sign In
          </button>
        </div>
      </div>
    );
  }

  const handleRewardForFlyer = async (
    flyer: PromoFlyerRecord,
    channel: 'whatsapp' | 'copy' | 'download'
  ) => {
    if (!studentUid) return;
    if (metrics.claimedFlyerIds.has(flyer.flyerId)) {
      return;
    }

    if (profile && firebaseUser.emailVerified) {
      const awarded = await claimFlyerShareReward({
        uid: studentUid,
        flyerId: flyer.flyerId,
        channel,
      });
      if (awarded) {
        setLocalShares(saveLocalShareClaim(studentUid, flyer.flyerId));
        onAwardXp(FLYER_SHARE_REWARD_XP);
        playTone('success', false);
        setRewardBanner(
          `+${FLYER_SHARE_REWARD_XP} XP Reward Earned! Thanks for sharing "${flyer.title}".`
        );
      }
    } else {
      setLocalShares(saveLocalShareClaim(studentUid, flyer.flyerId));
      onAwardXp(FLYER_SHARE_REWARD_XP);
      playTone('success', false);
      setRewardBanner(
        `+${FLYER_SHARE_REWARD_XP} XP Reward Earned! Claim your @username in Account to sync rewards to the leaderboard.`
      );
    }
  };

  const buildShareText = (flyer: PromoFlyerRecord) => {
    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    const refTag = profile?.username ? `?ref=${encodeURIComponent(profile.username)}` : '';
    return `${flyer.title}\n\n${flyer.body}\n\n${flyer.ctaLabel || 'Learn Digital Skills'} at Intech Digital Academy: ${origin}${refTag}`;
  };

  const handleShareWhatsApp = (flyer: PromoFlyerRecord) => {
    const text = buildShareText(flyer);
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
    void handleRewardForFlyer(flyer, 'whatsapp');
  };

  const handleCopyFlyerInvite = async (flyer: PromoFlyerRecord) => {
    try {
      await navigator.clipboard.writeText(buildShareText(flyer));
      setCopiedFlyerId(flyer.flyerId);
      setTimeout(() => setCopiedFlyerId(null), 2000);
      void handleRewardForFlyer(flyer, 'copy');
    } catch {
      // Ignore clipboard failure
    }
  };

  const handleDownloadFlyerImage = async (flyer: PromoFlyerRecord) => {
    const canvas = exportCanvasRef.current;
    if (!canvas) return;
    setDownloadingFlyerId(flyer.flyerId);
    try {
      const pngUrl = await renderPromoFlyerPng(canvas, flyer);
      if (pngUrl) {
        const link = document.createElement('a');
        link.href = pngUrl;
        link.download = `intech-ad-${flyer.flyerId}.png`;
        link.click();
        void handleRewardForFlyer(flyer, 'download');
      }
    } finally {
      setDownloadingFlyerId(null);
    }
  };

  const displayName =
    profile?.displayName || firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'Student';

  return (
    <div className="space-y-8">
      <canvas ref={exportCanvasRef} className="hidden" />

      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span className="font-semibold text-emerald-600 dark:text-emerald-400 inline-flex items-center gap-1">
              <GraduationCap className="w-3.5 h-3.5" />
              Student Portal
            </span>
            <span aria-hidden="true">·</span>
            <span>{profile ? `@${profile.username}` : firebaseUser.email}</span>
            {studyMeta?.studyDuration && (
              <>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 font-semibold text-emerald-600 dark:text-emerald-400">
                  <Clock className="w-3.5 h-3.5" />
                  Study Duration: {studyMeta.studyDuration}
                </span>
              </>
            )}
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold font-display tracking-tight">
            Welcome back, {displayName}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Track your full progress, classes taken, test scores, and earn XP rewards when you share academy flyers.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onOpenModule('course01', COURSES_CATALOG[0].modules[0].id, null, null)}
          className="min-h-11 px-5 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs sm:text-sm hover:bg-emerald-400 transition-colors flex items-center gap-2"
        >
          <BookOpen className="w-4 h-4" />
          <span>Continue Studying</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Inline Setup Reminder if @username not claimed yet */}
      {!profile && (
        <div className="rounded-2xl border border-amber-500/40 bg-amber-500/10 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <UserCheck className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
            <div>
              <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100">
                Finish your @username setup to lock in cloud leaderboard &amp; reward sync
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                {firebaseUser.emailVerified
                  ? 'Pick your @username in 10 seconds so your XP and flyer rewards sync across devices.'
                  : 'Verify your email and pick your @username to sync all rewards to the leaderboard.'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onOpenAuth('signin')}
            className="min-h-10 px-4 py-2 rounded-xl bg-amber-500 text-slate-950 font-bold text-xs hover:bg-amber-400 transition-colors shrink-0"
          >
            Complete Profile
          </button>
        </div>
      )}

      {/* Reward Toast Banner */}
      {rewardBanner && (
        <div
          role="status"
          className="rounded-2xl border border-emerald-500/50 bg-emerald-500/15 px-5 py-3.5 text-xs sm:text-sm font-bold text-emerald-800 dark:text-emerald-200 flex items-center justify-between gap-3"
        >
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>{rewardBanner}</span>
          </div>
          <button
            type="button"
            onClick={() => setRewardBanner('')}
            className="text-xs underline underline-offset-2 shrink-0"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Top 4 KPI Summary Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-5 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Academy Progress</span>
            <BookOpen className="w-4 h-4 text-emerald-500" />
          </div>
          <p className="text-2xl font-extrabold font-display tabular-nums">
            {metrics.overallPct}%
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {metrics.classesTaken} of {allModulesCount} classes taken · {metrics.modulesPassed} passed
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-5 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Tests &amp; Avg Score</span>
            <Award className="w-4 h-4 text-emerald-500" />
          </div>
          <p className="text-2xl font-extrabold font-display tabular-nums">
            {metrics.avgScorePct !== null ? `${metrics.avgScorePct}%` : '—'}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {metrics.totalTests} test{metrics.totalTests === 1 ? '' : 's'} submitted
            {metrics.bestScorePct !== null ? ` · Best ${metrics.bestScorePct}%` : ''}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-5 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Total Academy XP</span>
            <Trophy className="w-4 h-4 text-emerald-500" />
          </div>
          <p className="text-2xl font-extrabold font-display tabular-nums text-emerald-600 dark:text-emerald-400">
            {totalXp.toLocaleString()} XP
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            From tests &amp; shared flyers
          </p>
        </div>

        <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/8 p-5 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-emerald-700 dark:text-emerald-300 font-semibold">
            <span>Share Rewards Earned</span>
            <Gift className="w-4 h-4 text-emerald-500" />
          </div>
          <p className="text-2xl font-extrabold font-display tabular-nums text-emerald-700 dark:text-emerald-300">
            +{metrics.rewardXpEarned} XP
          </p>
          <p className="text-xs text-slate-600 dark:text-slate-300 tabular-nums">
            {metrics.flyersSharedCount} / {flyers.length} flyers shared (+{FLYER_SHARE_REWARD_XP} XP each)
          </p>
        </div>
      </section>

      {/* Sub-Navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
        {[
          {
            id: 'progress',
            label: `Full Progress & Classes (${metrics.classesTaken}/${allModulesCount})`,
            icon: BookOpen,
          },
          {
            id: 'scores',
            label: `Tests & Scores (${attempts.length})`,
            icon: ClipboardCheck,
          },
          {
            id: 'flyers',
            label: `Ad Flyers & Rewards (${metrics.flyersSharedCount}/${flyers.length})`,
            icon: Megaphone,
          },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as PortalTab)}
              className={`min-h-10 px-4 py-2 rounded-xl text-xs font-bold transition-colors flex items-center gap-2 tabular-nums ${
                active
                  ? 'bg-emerald-500 text-slate-950'
                  : 'border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] text-slate-600 dark:text-slate-300 hover:border-emerald-500/50'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: FULL PROGRESS & CLASSES TAKEN */}
      {activeTab === 'progress' && (
        <div className="space-y-6">
          {cloudDrafts.length > 0 && (
            <section className="rounded-2xl border border-amber-500/40 bg-amber-500/10 p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-sm font-bold font-display flex items-center gap-2">
                  <PlayCircle className="w-4 h-4 text-amber-500" />
                  <span>Saved In-Progress Tests Ready to Resume ({cloudDrafts.length})</span>
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {cloudDrafts.map((draft) => {
                  const answeredCount = draft.answers.filter((a) => a >= 0).length;
                  const course = COURSES_CATALOG.find((c) => c.id === draft.courseId);
                  const mod = course?.modules.find((m) => m.id === draft.moduleId);
                  return (
                    <div
                      key={draft.draftId}
                      className="rounded-xl border border-amber-500/30 bg-white dark:bg-[#0B110F] p-4 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-bold truncate">
                          {mod ? `Mod ${mod.romanNumeral}: ${mod.title}` : draft.moduleId}
                        </p>
                        <p className="text-[11px] text-slate-500 tabular-nums">
                          {draft.setId === 'setA' ? 'Set A' : 'Set B'} ·{' '}
                          {draft.quizMode === 'exam' ? 'Graded Test' : 'Practice'} ·{' '}
                          {answeredCount}/{draft.answers.length} answered
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          onOpenModule(draft.courseId, draft.moduleId, draft.setId, draft.quizMode)
                        }
                        className="min-h-9 px-3 py-1.5 rounded-lg bg-emerald-500 text-slate-950 font-bold text-xs shrink-0 hover:bg-emerald-400"
                      >
                        Resume
                      </button>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {COURSES_CATALOG.map((course) => {
              const studiedInCourse = course.modules.filter(
                (m) => moduleProgressLookup.get(m.id)?.studied
              ).length;
              const passedInCourse = course.modules.filter(
                (m) => moduleProgressLookup.get(m.id)?.passed
              ).length;
              const coursePct = Math.round(
                (studiedInCourse / Math.max(1, course.modules.length)) * 100
              );

              return (
                <section
                  key={course.id}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-5 sm:p-6 space-y-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-emerald-600 dark:text-emerald-400">
                        {course.code}
                        {course.recommended ? ' · Recommended Starter' : ''}
                      </span>
                      <span className="font-mono text-slate-500 tabular-nums">
                        {studiedInCourse}/{course.modules.length} studied · {passedInCourse} passed
                      </span>
                    </div>
                    <h2 className="text-base sm:text-lg font-extrabold font-display leading-snug">
                      {course.title}
                    </h2>
                    <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div
                        style={{ width: `${coursePct}%` }}
                        className="h-full rounded-full bg-emerald-500 transition-all"
                      />
                    </div>
                  </div>

                  <div className="divide-y divide-slate-200 dark:divide-slate-800/80">
                    {course.modules.map((mod) => {
                      const stat = moduleProgressLookup.get(mod.id);
                      const isPassed = Boolean(stat?.passed);
                      const isStudied = Boolean(stat?.studied);

                      return (
                        <div
                          key={mod.id}
                          className="py-3 flex flex-wrap items-center justify-between gap-3 text-xs"
                        >
                          <div className="min-w-0 flex-1 space-y-0.5">
                            <p className="font-semibold text-slate-900 dark:text-slate-100 truncate">
                              Module {mod.romanNumeral}: {mod.title}
                            </p>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                              {isPassed ? (
                                <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                                  Passed ({stat?.bestPct}%)
                                </span>
                              ) : isStudied ? (
                                <span>
                                  Studied · Page {(stat?.pageIndex ?? 0) + 1}/{stat?.totalPages ?? mod.sections.length}
                                  {stat?.bestPct !== null && stat?.bestPct !== undefined
                                    ? ` · Best Score ${stat.bestPct}%`
                                    : ''}
                                </span>
                              ) : (
                                <span>Not started yet · {mod.sections.length} class pages</span>
                              )}
                            </p>
                          </div>

                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => onOpenModule(course.id, mod.id, null, null)}
                              className="min-h-9 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] font-semibold hover:border-emerald-500/60 transition-colors"
                            >
                              {isStudied ? 'Resume Class' : 'Open Class'}
                            </button>
                            <button
                              type="button"
                              onClick={() => onOpenModule(course.id, mod.id, 'setA', 'exam')}
                              className="min-h-9 px-3 py-1.5 rounded-lg bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-bold hover:bg-emerald-500/25 transition-colors"
                            >
                              Test
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: TESTS TAKEN & SCORES */}
      {activeTab === 'scores' && (
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base sm:text-lg font-extrabold font-display">
                Your Tests &amp; Practice History
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Every completed Graded Test and 50-question Practice session appears here.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-xs tabular-nums">
              <span>
                Submitted: <strong>{metrics.totalTests}</strong>
              </span>
              <span>
                Passed: <strong className="text-emerald-600 dark:text-emerald-400">{metrics.passedTestsCount}</strong>
              </span>
              <span>
                Avg: <strong>{metrics.avgScorePct !== null ? `${metrics.avgScorePct}%` : '—'}</strong>
              </span>
            </div>
          </div>

          {attempts.length === 0 ? (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] p-8 text-center space-y-3">
              <ClipboardCheck className="w-8 h-8 text-emerald-500 mx-auto" />
              <p className="text-sm font-bold">No completed tests recorded yet</p>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                Open any module, click Start Test or Practice, and submit your answers to see your scores and earn XP here.
              </p>
              <button
                type="button"
                onClick={() =>
                  onOpenModule('course01', COURSES_CATALOG[0].modules[0].id, 'setA', 'exam')
                }
                className="min-h-10 px-5 py-2 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs hover:bg-emerald-400"
              >
                Take Course 01 Module I Test
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                    <th className="py-3 pr-4 font-semibold">Course &amp; Module</th>
                    <th className="py-3 pr-4 font-semibold">Set · Mode</th>
                    <th className="py-3 pr-4 font-semibold">Score</th>
                    <th className="py-3 pr-4 font-semibold">Result</th>
                    <th className="py-3 pr-4 font-semibold">Date</th>
                    <th className="py-3 font-semibold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/80 dark:divide-slate-800/80">
                  {attempts.map((att) => {
                    const matchedCourse =
                      COURSES_CATALOG.find((c) => c.code === att.courseCode) ?? COURSES_CATALOG[0];
                    return (
                      <tr key={att.attemptId}>
                        <td className="py-3 pr-4">
                          <p className="font-bold text-slate-900 dark:text-slate-100">
                            {att.moduleTitle}
                          </p>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400">
                            {att.courseCode} · {att.courseTitle}
                          </p>
                        </td>
                        <td className="py-3 pr-4 whitespace-nowrap text-slate-600 dark:text-slate-300">
                          {att.setId === 'setA' ? 'Set A' : 'Set B'} ·{' '}
                          {att.mode === 'exam' ? 'Graded Test' : 'Practice'}
                        </td>
                        <td className="py-3 pr-4 font-bold font-mono tabular-nums whitespace-nowrap">
                          {att.score}/{att.total} ({att.percentage}%)
                        </td>
                        <td className="py-3 pr-4 whitespace-nowrap">
                          <span
                            className={`font-semibold ${
                              att.passed
                                ? 'text-emerald-600 dark:text-emerald-400'
                                : 'text-amber-600 dark:text-amber-400'
                            }`}
                          >
                            {att.passed ? 'Passed' : 'Needs Review'}
                          </span>
                        </td>
                        <td className="py-3 pr-4 text-slate-500 dark:text-slate-400 whitespace-nowrap tabular-nums">
                          {formatDateTimeShort(toMillis(att.submittedAt))}
                        </td>
                        <td className="py-3 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() =>
                              onOpenModule(matchedCourse.id, att.moduleId, att.setId, att.mode)
                            }
                            className="min-h-8 px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-800 font-semibold hover:border-emerald-500/60"
                          >
                            Retake
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}

      {/* TAB 3: IMAGE AD FLYERS & SHARE REWARDS */}
      {activeTab === 'flyers' && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1 max-w-2xl">
              <h2 className="text-base sm:text-lg font-extrabold font-display flex items-center gap-2">
                <Gift className="w-5 h-5 text-emerald-500" />
                <span>Share Academy Image Flyers &amp; Earn +{FLYER_SHARE_REWARD_XP} XP Each</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                Help friends discover practical digital skills. Every unique ad flyer you share on WhatsApp, copy with your invite link, or download as an image unlocks +{FLYER_SHARE_REWARD_XP} XP toward your rank.
              </p>
            </div>
            <div className="text-right tabular-nums shrink-0">
              <p className="text-xl font-extrabold font-display text-emerald-600 dark:text-emerald-400">
                {metrics.flyersSharedCount} / {flyers.length} Shared
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                +{metrics.rewardXpEarned} XP earned
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {flyers.map((flyer) => {
              const claimed = metrics.claimedFlyerIds.has(flyer.flyerId);
              const isCopied = copiedFlyerId === flyer.flyerId;
              const isDownloading = downloadingFlyerId === flyer.flyerId;

              return (
                <article
                  key={flyer.flyerId}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] overflow-hidden flex flex-col justify-between"
                >
                  {/* Visual Image Ad Poster Preview */}
                  <div className="relative aspect-square bg-slate-900 overflow-hidden">
                    <img
                      src={resolveFlyerImageSrc(flyer.imageUrl)}
                      alt={flyer.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-black/25" />

                    <div className="absolute top-3.5 left-4 right-4 flex items-center justify-between gap-2 text-[11px] font-bold">
                      <span className="text-emerald-400 truncate">
                        Intech Digital Academy · {flyer.kicker}
                      </span>
                      <span
                        className={`shrink-0 inline-flex items-center gap-1 ${
                          claimed ? 'text-emerald-300' : 'text-amber-300'
                        }`}
                      >
                        {claimed ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>+{FLYER_SHARE_REWARD_XP} XP</span>
                          </>
                        ) : (
                          <span>Earn +{FLYER_SHARE_REWARD_XP} XP</span>
                        )}
                      </span>
                    </div>

                    <div className="absolute bottom-4 left-4 right-4 space-y-2 text-white">
                      <h3 className="text-lg font-extrabold font-display leading-snug">
                        {flyer.title}
                      </h3>
                      <p className="text-xs text-slate-200 leading-relaxed line-clamp-3">
                        {flyer.body}
                      </p>
                      <p className="text-[11px] font-bold text-emerald-400 pt-1">
                        {flyer.ctaLabel || 'Enroll Now'} →
                      </p>
                    </div>
                  </div>

                  {/* Share Actions */}
                  <div className="p-4 space-y-2.5 bg-white dark:bg-[#0B110F]">
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => handleShareWhatsApp(flyer)}
                        className="min-h-10 px-3 py-2 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs hover:bg-emerald-400 transition-colors flex items-center justify-center gap-1.5"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>WhatsApp</span>
                      </button>

                      <button
                        type="button"
                        disabled={isDownloading}
                        onClick={() => void handleDownloadFlyerImage(flyer)}
                        className="min-h-10 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] font-bold text-xs hover:border-emerald-500/60 transition-colors flex items-center justify-center gap-1.5 disabled:opacity-50"
                      >
                        <Download className="w-3.5 h-3.5 text-emerald-500" />
                        <span>{isDownloading ? 'Saving...' : 'Save PNG'}</span>
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => void handleCopyFlyerInvite(flyer)}
                      className="w-full min-h-9 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:border-emerald-500/60 transition-colors flex items-center justify-center gap-1.5"
                    >
                      {isCopied ? (
                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      <span>{isCopied ? 'Invite Copied!' : 'Copy Ad & Personal Invite Link'}</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
