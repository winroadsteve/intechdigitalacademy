import { useEffect, useState } from 'react';
import {
  Award,
  Bookmark,
  CheckCircle2,
  LogOut,
  Mail,
  MessageCircle,
  Shield,
  ShieldCheck,
  Trophy,
  UserCheck,
  X,
} from 'lucide-react';
import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  where,
  writeBatch,
} from 'firebase/firestore';
import {
  auth,
  clearSessionWindow,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
  touchSessionWindow,
} from '../lib/firebase';
import type { PublicStreak, SavedSparkState, UserProfile } from '../types/academy';

interface AuthProfileModalProps {
  firebaseUser: User | null;
  profile: UserProfile | null;
  isAdmin?: boolean;
  onOpenAdmin?: () => void;
  savedSparks: SavedSparkState[];
  localStreak: number;
  localBestStreak: number;
  localCompletedDays: number[];
  localXp: number;
  onProfileUpdated: (profile: UserProfile) => void;
  onClose: () => void;
}

const MILESTONES = [
  {
    days: 7,
    title: '7-Day Ignition',
    description: 'Completed 7 full days of daily tech mastery.',
  },
  {
    days: 30,
    title: '30-Day Builder',
    description: 'Sustained a 30-day deliberate practice streak.',
  },
  {
    days: 100,
    title: '100-Day Sanctuary',
    description: 'Achieved 100 days of unbroken digital craft.',
  },
];

export function AuthProfileModal({
  firebaseUser,
  profile,
  isAdmin = false,
  onOpenAdmin,
  savedSparks,
  localStreak,
  localBestStreak,
  localCompletedDays,
  localXp,
  onProfileUpdated,
  onClose,
}: AuthProfileModalProps) {
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayNameInput, setDisplayNameInput] = useState('');
  const [usernameInput, setUsernameInput] = useState('');
  const [usernameStatus, setUsernameStatus] = useState<'idle' | 'checking' | 'available' | 'taken' | 'invalid'>('idle');
  const [authError, setAuthError] = useState('');
  const [authNotice, setAuthNotice] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const [activeSection, setActiveSection] = useState<'profile' | 'badges' | 'leaderboard' | 'saved'>('profile');
  const [leaderboard, setLeaderboard] = useState<PublicStreak[]>([]);

  useEffect(() => {
    const q = query(
      collection(db, 'publicStreaks'),
      where('xp', '>=', 0),
      orderBy('xp', 'desc'),
      limit(20)
    );
    const unsub = onSnapshot(
      q,
      (snap) => {
        const list: PublicStreak[] = [];
        snap.forEach((docSnap) => {
          list.push(docSnap.data() as PublicStreak);
        });
        setLeaderboard(list);
      },
      (error) => {
        try {
          handleFirestoreError(error, OperationType.LIST, 'publicStreaks');
        } catch {
          // Keep modal usable
        }
      }
    );
    return () => unsub();
  }, []);

  const normalizeUsername = (raw: string) =>
    raw.toLowerCase().replace(/[^a-z0-9_]/g, '').slice(0, 24);

  const checkUsernameAvailability = async (raw: string) => {
    const clean = normalizeUsername(raw);
    setUsernameInput(clean);
    if (!/^[a-z0-9_]{3,24}$/.test(clean)) {
      setUsernameStatus(clean.length === 0 ? 'idle' : 'invalid');
      return;
    }
    setUsernameStatus('checking');
    try {
      const snap = await getDoc(doc(db, 'usernames', clean));
      setUsernameStatus(snap.exists() ? 'taken' : 'available');
    } catch {
      setUsernameStatus('idle');
    }
  };

  const handleGoogleSignIn = async () => {
    setAuthError('');
    setAuthNotice('');
    setSubmitting(true);
    try {
      await signInWithPopup(auth, googleProvider);
      touchSessionWindow();
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Google Sign-In failed.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthNotice('');
    setSubmitting(true);
    try {
      if (authMode === 'signup') {
        const cleanHandle = normalizeUsername(usernameInput);
        if (cleanHandle && !/^[a-z0-9_]{3,24}$/.test(cleanHandle)) {
          setAuthError('Username must be 3-24 lowercase letters, numbers, or underscores.');
          setSubmitting(false);
          return;
        }
        const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
        touchSessionWindow();
        await sendEmailVerification(cred.user);
        setAuthNotice(
          'Account created! Please check your inbox and click the verification link before syncing cloud progress.'
        );
      } else {
        const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
        touchSessionWindow();
        if (!cred.user.emailVerified) {
          setAuthNotice('Your email is not verified yet. Check your inbox or click Resend Verification below.');
        }
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Authentication failed.';
      if (msg.includes('operation-not-allowed')) {
        setAuthError(
          'Email/Password sign-in is not enabled in the Firebase Console yet. Use Google Sign-In below or enable Email/Password under Authentication > Sign-in method.'
        );
      } else {
        setAuthError(msg);
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleResendVerification = async () => {
    if (!firebaseUser) return;
    try {
      await sendEmailVerification(firebaseUser);
      setAuthNotice('Verification email sent! Refresh after clicking the link.');
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Could not resend verification email.');
    }
  };

  const handleClaimUsernameAndCreateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!firebaseUser) return;
    if (!firebaseUser.emailVerified) {
      setAuthError('Please verify your email first before claiming your @username.');
      return;
    }

    const cleanHandle = normalizeUsername(usernameInput);
    if (!/^[a-z0-9_]{3,24}$/.test(cleanHandle)) {
      setAuthError('Choose a handle with 3-24 lowercase letters, numbers, or underscores.');
      return;
    }

    setSubmitting(true);
    setAuthError('');
    try {
      const handleRef = doc(db, 'usernames', cleanHandle);
      const handleSnap = await getDoc(handleRef);
      if (handleSnap.exists() && handleSnap.data()?.uid !== firebaseUser.uid) {
        setAuthError(`@${cleanHandle} is already taken. Try another handle.`);
        setSubmitting(false);
        return;
      }

      const displayName =
        displayNameInput.trim() || firebaseUser.displayName || cleanHandle;
      const newProfile: UserProfile = {
        uid: firebaseUser.uid,
        username: cleanHandle,
        displayName: displayName.slice(0, 80),
        email: (firebaseUser.email || '').slice(0, 160),
        completedDayNumbers: localCompletedDays,
        currentStreak: localStreak,
        bestStreak: localBestStreak,
        totalModulesCompleted: localCompletedDays.length * 3,
        xp: localXp,
        lessonsPerDay: 3,
        trackScope: 'all',
        startModule: 1,
        planStartDate: new Date().toISOString().slice(0, 10),
        learningGoals: 'Build real full-stack & AI skills with unbroken daily cadence.',
      };

      const batch = writeBatch(db);
      if (!handleSnap.exists()) {
        batch.set(handleRef, {
          uid: firebaseUser.uid,
          username: cleanHandle,
          createdAt: serverTimestamp(),
        });
      }
      batch.set(doc(db, 'users', firebaseUser.uid), {
        ...newProfile,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      batch.set(doc(db, 'publicStreaks', firebaseUser.uid), {
        uid: firebaseUser.uid,
        username: cleanHandle,
        displayName: newProfile.displayName,
        currentStreak: newProfile.currentStreak,
        bestStreak: newProfile.bestStreak,
        totalModulesCompleted: newProfile.totalModulesCompleted,
        xp: newProfile.xp,
        trackScope: newProfile.trackScope,
        updatedAt: serverTimestamp(),
      });
      await batch.commit();
      touchSessionWindow();
      onProfileUpdated(newProfile);
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `users/${firebaseUser.uid}`);
    } finally {
      setSubmitting(false);
    }
  };

  const handleSignOut = async () => {
    clearSessionWindow();
    await signOut(auth);
  };

  const activeStreak = profile ? profile.bestStreak : localBestStreak;
  const completedCount = profile ? profile.completedDayNumbers.length : localCompletedDays.length;
  const activeDayDisplay = Math.max(completedCount, localStreak, 1);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Learner Account and Badges"
    >
      <div className="max-w-3xl w-full rounded-2xl border border-slate-200 dark:border-emerald-950/80 bg-white dark:bg-[#0B110F] text-slate-900 dark:text-slate-100 shadow-2xl max-h-[92vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800/80">
          <div>
            <h2 className="text-lg font-bold font-display">
              {profile ? `@${profile.username}` : 'Learner Sanctuary Account'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {firebaseUser
                ? '90-day active session · Cloud-synced progress & badges'
                : 'Sign in to claim your @username, sync Sparks, and join the Cohort Leaderboard'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close profile modal"
            className="min-h-10 min-w-10 rounded-lg border border-slate-200 dark:border-slate-800 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-900"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Section Tabs */}
        <div className="px-6 py-2.5 border-b border-slate-200 dark:border-slate-800/80 bg-slate-50 dark:bg-[#080D0B] flex flex-wrap gap-1.5">
          {[
            { id: 'profile', label: 'Account' },
            { id: 'badges', label: 'Milestone Badges' },
            { id: 'leaderboard', label: 'Leaderboard' },
            { id: 'saved', label: `Saved Sparks (${savedSparks.length})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveSection(tab.id as typeof activeSection)}
              className={`min-h-9 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                activeSection === tab.id
                  ? 'bg-emerald-500 text-slate-950'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          {isAdmin && onOpenAdmin && (
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Shield className="w-5 h-5 text-emerald-500 shrink-0" />
                <div>
                  <p className="text-xs font-bold text-slate-900 dark:text-slate-100">
                    Administrator Verified ({firebaseUser?.email})
                  </p>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300">
                    Access live student roster, test scores, course activity, and growth analytics.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onOpenAdmin}
                className="min-h-10 px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 text-xs font-semibold hover:bg-emerald-400 transition-colors"
              >
                Open Admin Dashboard
              </button>
            </div>
          )}

          {activeSection === 'profile' && (
            <>
              {!firebaseUser ? (
                <div className="space-y-5">
                  <button
                    type="button"
                    disabled={submitting}
                    onClick={handleGoogleSignIn}
                    className="w-full min-h-11 px-4 py-3 rounded-xl bg-emerald-500 text-slate-950 font-semibold text-sm hover:bg-emerald-400 transition-colors flex items-center justify-center gap-2"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>Continue with Google (Recommended)</span>
                  </button>

                  <div className="relative flex items-center justify-center text-xs text-slate-400">
                    <span className="h-px bg-slate-200 dark:bg-slate-800 flex-1" />
                    <span className="px-3">or use Email &amp; Password</span>
                    <span className="h-px bg-slate-200 dark:bg-slate-800 flex-1" />
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setAuthMode('signin')}
                      className={`flex-1 min-h-10 rounded-xl text-xs font-semibold border ${
                        authMode === 'signin'
                          ? 'border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                          : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      Sign In
                    </button>
                    <button
                      type="button"
                      onClick={() => setAuthMode('signup')}
                      className={`flex-1 min-h-10 rounded-xl text-xs font-semibold border ${
                        authMode === 'signup'
                          ? 'border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                          : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      Create Account
                    </button>
                  </div>

                  <form onSubmit={handleEmailAuth} className="space-y-3">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email address"
                      className="w-full min-h-11 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] px-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                    <input
                      type="password"
                      required
                      minLength={6}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Password (min 6 characters)"
                      className="w-full min-h-11 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] px-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full min-h-11 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-900 dark:bg-[#0F1815] text-white font-semibold text-sm hover:bg-slate-800 transition-colors"
                    >
                      {authMode === 'signin' ? 'Sign In with Email' : 'Create Verified Account'}
                    </button>
                  </form>
                </div>
              ) : !firebaseUser.emailVerified ? (
                <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-5 space-y-3">
                  <div className="flex items-center gap-2 text-amber-800 dark:text-amber-200 font-semibold text-sm">
                    <Mail className="w-4 h-4" />
                    <span>Verify your email ({firebaseUser.email})</span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    Click the verification link sent to your inbox, then reload or click check status.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={handleResendVerification}
                      className="min-h-10 px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 text-xs font-semibold"
                    >
                      Resend Verification Email
                    </button>
                    <button
                      type="button"
                      onClick={() => firebaseUser.reload()}
                      className="min-h-10 px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-medium"
                    >
                      I Verified — Refresh
                    </button>
                    <button
                      type="button"
                      onClick={handleSignOut}
                      className="min-h-10 px-4 py-2 rounded-xl text-xs text-slate-500"
                    >
                      Sign Out
                    </button>
                  </div>
                </div>
              ) : !profile ? (
                <form onSubmit={handleClaimUsernameAndCreateProfile} className="space-y-4">
                  <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-4 text-xs text-emerald-800 dark:text-emerald-200">
                    Signed in as <strong>{firebaseUser.email}</strong>. Claim your unique @username to activate cloud sync and cohort check-ins.
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                      Display Name
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={80}
                      value={displayNameInput}
                      onChange={(e) => setDisplayNameInput(e.target.value)}
                      placeholder={firebaseUser.displayName || 'Adaeze Okafor'}
                      className="w-full min-h-11 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] px-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                      Unique @username (lowercase letters, numbers, underscore)
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={24}
                      value={usernameInput}
                      onChange={(e) => void checkUsernameAvailability(e.target.value)}
                      placeholder="adaeze_builds"
                      className="w-full min-h-11 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] px-3.5 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                    {usernameStatus === 'available' && (
                      <p className="text-xs text-emerald-600 dark:text-emerald-400">
                        @{usernameInput} is available
                      </p>
                    )}
                    {usernameStatus === 'taken' && (
                      <p className="text-xs text-rose-500">@{usernameInput} is already claimed</p>
                    )}
                    {usernameStatus === 'invalid' && (
                      <p className="text-xs text-amber-500">Use 3-24 characters (a-z, 0-9, _)</p>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="button"
                      onClick={handleSignOut}
                      className="min-h-10 px-4 py-2 rounded-xl text-xs text-slate-500 hover:text-slate-800"
                    >
                      Sign Out
                    </button>
                    <button
                      type="submit"
                      disabled={submitting || usernameStatus === 'taken'}
                      className="min-h-11 px-5 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-semibold text-sm hover:bg-emerald-400 flex items-center gap-2 disabled:opacity-60"
                    >
                      <UserCheck className="w-4 h-4" />
                      <span>Claim Handle &amp; Sync</span>
                    </button>
                  </div>
                </form>
              ) : (
                <div className="space-y-5">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {[
                      { label: 'Current Streak', value: `${profile.currentStreak}d` },
                      { label: 'Best Streak', value: `${profile.bestStreak}d` },
                      { label: 'Days Completed', value: `${profile.completedDayNumbers.length}` },
                      { label: 'Total XP', value: profile.xp.toLocaleString() },
                    ].map((stat) => (
                      <div
                        key={stat.label}
                        className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] p-4"
                      >
                        <p className="text-xs text-slate-500 dark:text-slate-400">{stat.label}</p>
                        <p className="text-xl font-bold font-display tabular-nums mt-1">
                          {stat.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold">{profile.displayName}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        @{profile.username} · {profile.lessonsPerDay} modules/day · Track: {profile.trackScope}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleSignOut}
                      className="min-h-10 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-semibold flex items-center gap-1.5 hover:bg-slate-100 dark:hover:bg-slate-900"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              )}

              {authError && (
                <p className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-xs text-rose-700 dark:text-rose-300">
                  {authError}
                </p>
              )}
              {authNotice && (
                <p className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-700 dark:text-emerald-300">
                  {authNotice}
                </p>
              )}
            </>
          )}

          {activeSection === 'badges' && (
            <div className="space-y-5">
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    Share Your Daily Milestone
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    Celebrate progress with your accountability cohort on WhatsApp
                  </p>
                </div>
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(
                    `Day ${activeDayDisplay} done ✅ — building daily digital skills on Intech Digital Academy!`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-10 px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 text-xs font-semibold flex items-center gap-1.5"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Share &quot;Day {activeDayDisplay} done ✅&quot;</span>
                </a>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {MILESTONES.map((badge) => {
                  const unlocked = activeStreak >= badge.days || completedCount >= badge.days;
                  return (
                    <div
                      key={badge.days}
                      className={`rounded-2xl border p-5 space-y-2.5 ${
                        unlocked
                          ? 'border-emerald-500/60 bg-emerald-500/10'
                          : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] opacity-75'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <Award
                          className={`w-6 h-6 ${
                            unlocked ? 'text-emerald-500' : 'text-slate-400'
                          }`}
                        />
                        <span className="text-xs font-semibold tabular-nums">
                          {unlocked ? 'Unlocked' : `${Math.min(activeStreak, badge.days)}/${badge.days}d`}
                        </span>
                      </div>
                      <h3 className="text-base font-bold font-display">{badge.title}</h3>
                      <p className="text-xs text-slate-600 dark:text-slate-400">
                        {badge.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeSection === 'leaderboard' && (
            <div className="space-y-3">
              {leaderboard.length === 0 ? (
                <p className="text-sm text-slate-500 py-8 text-center">
                  No cloud streak entries yet — claim your @username to take the #1 spot.
                </p>
              ) : (
                <div className="divide-y divide-slate-200 dark:divide-slate-800/80 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
                  {leaderboard.map((entry, idx) => (
                    <div
                      key={entry.uid}
                      className="flex items-center justify-between gap-4 px-4 py-3 bg-white dark:bg-[#080D0B]"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-6 text-xs font-mono font-bold text-emerald-500 tabular-nums">
                          #{idx + 1}
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold truncate">
                            {entry.displayName}{' '}
                            <span className="text-xs font-normal text-slate-500">
                              @{entry.username}
                            </span>
                          </p>
                          <p className="text-xs text-slate-500 tabular-nums">
                            {entry.currentStreak}d streak · {entry.totalModulesCompleted} modules
                          </p>
                        </div>
                      </div>
                      <span className="text-sm font-bold font-mono text-emerald-600 dark:text-emerald-400 tabular-nums shrink-0 flex items-center gap-1">
                        <Trophy className="w-3.5 h-3.5" />
                        {entry.xp.toLocaleString()} XP
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeSection === 'saved' && (
            <div className="space-y-3">
              {savedSparks.length === 0 ? (
                <p className="text-sm text-slate-500 py-8 text-center">
                  No saved Sparks yet. Click Quick-Save on any Spark card to store it here.
                </p>
              ) : (
                savedSparks.map((s) => (
                  <div
                    key={s.sparkId}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] p-4 space-y-2"
                  >
                    <div className="flex items-center gap-2 text-xs text-emerald-600 dark:text-emerald-400 font-semibold">
                      <Bookmark className="w-3.5 h-3.5 fill-current" />
                      <span>{s.topic}</span>
                      <span className="text-slate-400">·</span>
                      <span className="text-slate-500 font-normal">{s.reference}</span>
                    </div>
                    <p className="text-sm font-semibold">{s.tipText}</p>
                    {s.note && (
                      <p className="text-xs text-slate-600 dark:text-slate-300 rounded-lg bg-white dark:bg-[#0B110F] p-2.5 border border-slate-200 dark:border-slate-800">
                        Note: {s.note}
                      </p>
                    )}
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
