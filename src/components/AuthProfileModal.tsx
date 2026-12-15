import { useEffect, useState } from 'react';
import {
  Bookmark,
  LogOut,
  Mail,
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
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import {
  ADMIN_EMAIL,
  auth,
  clearSessionWindow,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
  touchSessionWindow,
} from '../lib/firebase';
import { syncStudentActivity } from '../lib/studentTracking';
import type { PublicStreak, SavedSparkState, UserProfile } from '../types/academy';

interface AuthProfileModalProps {
  firebaseUser: User | null;
  profile: UserProfile | null;
  isAdmin?: boolean;
  initialMode?: 'signin' | 'signup';
  authPrefill?: { email?: string; name?: string; note?: string } | null;
  onOpenAdmin?: () => void;
  onOpenStudentPortal?: () => void;
  onAuthRefresh?: () => Promise<void> | void;
  savedSparks: SavedSparkState[];
  localXp: number;
  onProfileUpdated: (profile: UserProfile) => void;
  onClose: () => void;
}

export function AuthProfileModal({
  firebaseUser,
  profile,
  isAdmin = false,
  initialMode = 'signin',
  authPrefill = null,
  onOpenAdmin,
  onOpenStudentPortal,
  onAuthRefresh,
  savedSparks,
  localXp,
  onProfileUpdated,
  onClose,
}: AuthProfileModalProps) {
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>(initialMode);
  const [email, setEmail] = useState(authPrefill?.email ?? '');
  const [password, setPassword] = useState('');
  const [displayNameInput, setDisplayNameInput] = useState(authPrefill?.name ?? '');
  const [usernameInput, setUsernameInput] = useState('');
  const [usernameStatus, setUsernameStatus] = useState<'idle' | 'checking' | 'available' | 'taken' | 'invalid'>('idle');
  const [authError, setAuthError] = useState('');
  const [authNotice, setAuthNotice] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const [activeSection, setActiveSection] = useState<'profile' | 'leaderboard' | 'saved'>('profile');
  const [leaderboard, setLeaderboard] = useState<PublicStreak[]>([]);

  useEffect(() => {
    setAuthMode(initialMode);
  }, [initialMode]);

  useEffect(() => {
    if (!authPrefill) return;
    if (authPrefill.email) {
      setEmail(authPrefill.email);
    }
    if (authPrefill.name) {
      setDisplayNameInput((prev) => prev || authPrefill.name || '');
    }
  }, [authPrefill]);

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
      const cred = await signInWithPopup(auth, googleProvider);
      touchSessionWindow();
      if ((cred.user.email || '').toLowerCase() !== ADMIN_EMAIL.toLowerCase()) {
        await syncStudentActivity(cred.user, null, 'all');
      }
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
        if ((cred.user.email || '').toLowerCase() !== ADMIN_EMAIL.toLowerCase()) {
          await syncStudentActivity(cred.user, null, 'all');
        }
        await sendEmailVerification(cred.user);
        setAuthNotice(
          'Account created! Please check your email inbox and click the verification link before saving your @username or taking graded tests.'
        );
      } else {
        const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
        touchSessionWindow();
        if ((cred.user.email || '').toLowerCase() !== ADMIN_EMAIL.toLowerCase()) {
          await syncStudentActivity(cred.user, null, 'all');
        }
        if (!cred.user.emailVerified) {
          setAuthNotice('Your email is not verified yet. Check your inbox or click Resend Verification below.');
        }
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Authentication failed.';
      if (msg.includes('operation-not-allowed')) {
        setAuthError(
          'Email/Password sign-in is not enabled yet. Please click "Continue with Google" above.'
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
    const currentUser = auth.currentUser ?? firebaseUser;
    if (!currentUser) return;

    const cleanHandle = normalizeUsername(usernameInput);
    if (!/^[a-z0-9_]{3,24}$/.test(cleanHandle)) {
      setAuthError('Choose a handle with 3-24 lowercase letters, numbers, or underscores.');
      return;
    }

    setSubmitting(true);
    setAuthError('');
    try {
      // Ensure Firebase ID token has the freshest email_verified claim before Firestore writes
      try {
        await currentUser.reload();
        await currentUser.getIdToken(true);
      } catch {
        // Proceed with current session state if network reload is momentarily unavailable
      }

      if (!currentUser.emailVerified) {
        setAuthError(
          'Your email is not verified yet. Please click the verification link in your email inbox, tap "I Verified — Refresh", and try again.'
        );
        setSubmitting(false);
        return;
      }

      const handleRef = doc(db, 'usernames', cleanHandle);
      const handleSnap = await getDoc(handleRef);
      if (handleSnap.exists() && handleSnap.data()?.uid !== currentUser.uid) {
        setAuthError(`@${cleanHandle} is already taken. Try another handle.`);
        setSubmitting(false);
        return;
      }

      const safeDisplayName = (
        displayNameInput.trim() ||
        currentUser.displayName ||
        cleanHandle
      )
        .trim()
        .slice(0, 80) || cleanHandle;
      const safeEmail = (
        currentUser.email?.trim() || `${currentUser.uid.slice(0, 8)}@student.academy`
      ).slice(0, 160);
      const safeXp = Math.max(0, Math.min(1000000, Math.round(Number(localXp) || 0)));

      const userRef = doc(db, 'users', currentUser.uid);
      const existingUserSnap = await getDoc(userRef);

      let finalProfile: UserProfile;

      if (!existingUserSnap.exists()) {
        const newProfile: UserProfile = {
          uid: currentUser.uid,
          username: cleanHandle,
          displayName: safeDisplayName,
          email: safeEmail,
          completedDayNumbers: [],
          currentStreak: 0,
          bestStreak: 0,
          totalModulesCompleted: 0,
          xp: safeXp,
          lessonsPerDay: 1,
          trackScope: 'all',
          startModule: 1,
          planStartDate: new Date().toISOString().slice(0, 10),
          learningGoals:
            'Master Course 01 (Computer & MS-Office), Web Development (02–03), and Practical AI (04).',
        };

        const batch = writeBatch(db);
        if (!handleSnap.exists()) {
          batch.set(handleRef, {
            uid: currentUser.uid,
            username: cleanHandle,
            createdAt: serverTimestamp(),
          });
        }
        batch.set(userRef, {
          ...newProfile,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        await batch.commit();
        finalProfile = newProfile;
      } else {
        const existingData = existingUserSnap.data() as UserProfile;
        if (!handleSnap.exists()) {
          await setDoc(handleRef, {
            uid: currentUser.uid,
            username: cleanHandle,
            createdAt: serverTimestamp(),
          });
        }
        const mergedXp = Math.max(
          0,
          Math.min(1000000, Math.round(Math.max(existingData.xp || 0, safeXp)))
        );
        await updateDoc(userRef, {
          username: cleanHandle,
          displayName: safeDisplayName,
          xp: mergedXp,
          updatedAt: serverTimestamp(),
        });
        finalProfile = {
          ...existingData,
          username: cleanHandle,
          displayName: safeDisplayName,
          xp: mergedXp,
        };
      }

      // Sync public leaderboard after users/{uid} exists so exists()/existsAfter() always pass
      try {
        const streakRef = doc(db, 'publicStreaks', currentUser.uid);
        const streakSnap = await getDoc(streakRef);
        if (!streakSnap.exists()) {
          await setDoc(streakRef, {
            uid: currentUser.uid,
            username: finalProfile.username,
            displayName: finalProfile.displayName,
            currentStreak: finalProfile.currentStreak || 0,
            bestStreak: finalProfile.bestStreak || 0,
            totalModulesCompleted: finalProfile.totalModulesCompleted || 0,
            xp: finalProfile.xp,
            trackScope: finalProfile.trackScope || 'all',
            updatedAt: serverTimestamp(),
          });
        } else {
          await updateDoc(streakRef, {
            username: finalProfile.username,
            displayName: finalProfile.displayName,
            currentStreak: finalProfile.currentStreak || 0,
            bestStreak: finalProfile.bestStreak || 0,
            totalModulesCompleted: finalProfile.totalModulesCompleted || 0,
            xp: finalProfile.xp,
            trackScope: finalProfile.trackScope || 'all',
            updatedAt: serverTimestamp(),
          });
        }
      } catch (streakErr) {
        console.warn('Public streak sync skipped after profile save:', streakErr);
      }

      touchSessionWindow();
      onProfileUpdated(finalProfile);
    } catch (err) {
      const rawMsg = err instanceof Error ? err.message : '';
      if (rawMsg.toLowerCase().includes('permission')) {
        setAuthError(
          !currentUser.emailVerified
            ? 'Please verify your email address first via the link sent to your inbox, click "I Verified — Refresh", and save again.'
            : 'Missing or insufficient permissions while saving your profile. Please tap "Sign Out" and sign back in (or refresh the page), then try again.'
        );
      } else {
        setAuthError(
          rawMsg || 'Could not save your student profile. Please try again.'
        );
      }
      try {
        handleFirestoreError(err, OperationType.WRITE, `users/${currentUser.uid}`);
      } catch {
        // Error surfaced cleanly in modal banner
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleSignOut = async () => {
    clearSessionWindow();
    await signOut(auth);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Learner Account"
    >
      <div className="max-w-2xl w-full rounded-2xl border-2 border-slate-200 dark:border-emerald-900/70 bg-white dark:bg-[#0B110F] text-slate-900 dark:text-slate-100 shadow-2xl max-h-[92vh] flex flex-col overflow-hidden">
        <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-slate-200 dark:border-slate-800/80">
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold font-display">
              {profile ? `@${profile.username}` : 'Student Account'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {firebaseUser
                ? 'Signed in · Your course lessons & graded test scores sync automatically'
                : 'Sign up or sign in to start full courses and take graded tests'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close profile modal"
            className="min-h-11 min-w-11 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-900"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-4 sm:px-6 py-2.5 border-b border-slate-200 dark:border-slate-800/80 bg-slate-50 dark:bg-[#080D0B] flex flex-wrap gap-1.5">
          {[
            { id: 'profile', label: 'Account' },
            { id: 'leaderboard', label: 'Top Learners' },
            { id: 'saved', label: `Saved Tips (${savedSparks.length})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveSection(tab.id as typeof activeSection)}
              className={`min-h-10 px-3.5 py-2 rounded-xl text-xs font-bold transition-colors ${
                activeSection === tab.id
                  ? 'bg-emerald-500 text-slate-950'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="p-4 sm:p-6 overflow-y-auto space-y-6">
          {isAdmin && onOpenAdmin && (
            <div className="rounded-xl border border-emerald-500/50 bg-emerald-500/10 p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Shield className="w-5 h-5 text-emerald-500 shrink-0" />
                <div>
                  <p className="text-xs font-bold text-slate-900 dark:text-slate-100">
                    Administrator Verified ({firebaseUser?.email})
                  </p>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300">
                    View all students, test scores across Courses 01–04, promotions &amp; flyers, and growth analytics.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onOpenAdmin}
                className="w-full sm:w-auto min-h-11 px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 text-xs font-bold hover:bg-emerald-400 transition-colors"
              >
                Open Admin Dashboard
              </button>
            </div>
          )}

          {!isAdmin && firebaseUser && onOpenStudentPortal && (
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold text-slate-900 dark:text-slate-100">
                  Student Progress, Test Scores &amp; Flyer Rewards
                </p>
                <p className="text-[11px] text-slate-600 dark:text-slate-300">
                  See classes taken, test scores, and share image flyers to earn XP rewards.
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenStudentPortal}
                className="w-full sm:w-auto min-h-11 px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 text-xs font-bold hover:bg-emerald-400 transition-colors"
              >
                Open My Portal
              </button>
            </div>
          )}

          {activeSection === 'profile' && (
            <>
              {!firebaseUser ? (
                <div className="space-y-5">
                  {authPrefill?.note && (
                    <div className="rounded-xl border border-emerald-500/50 bg-emerald-500/12 p-4 space-y-1 text-xs text-emerald-900 dark:text-emerald-200">
                      <p className="font-extrabold text-emerald-800 dark:text-emerald-300">
                        Payment Verified · Unlock Your Course
                      </p>
                      <p className="leading-relaxed">{authPrefill.note}</p>
                    </div>
                  )}

                  <button
                    type="button"
                    disabled={submitting}
                    onClick={handleGoogleSignIn}
                    className="w-full min-h-12 px-4 py-3 rounded-xl bg-emerald-500 text-slate-950 font-extrabold text-sm hover:bg-emerald-400 transition-colors flex items-center justify-center gap-2"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>Continue with Google (Fastest)</span>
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
                      className={`flex-1 min-h-11 rounded-xl text-xs font-bold border ${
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
                      className={`flex-1 min-h-11 rounded-xl text-xs font-bold border ${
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
                      className="w-full min-h-12 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] px-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                    <input
                      type="password"
                      required
                      minLength={6}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Password (min 6 characters)"
                      className="w-full min-h-12 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] px-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full min-h-12 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-900 dark:bg-[#0F1815] text-white font-bold text-sm hover:bg-slate-800 transition-colors"
                    >
                      {authMode === 'signin' ? 'Sign In with Email' : 'Create Student Account'}
                    </button>
                  </form>
                </div>
              ) : !firebaseUser.emailVerified ? (
                <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-5 space-y-3">
                  <div className="flex items-center gap-2 text-amber-800 dark:text-amber-200 font-bold text-sm">
                    <Mail className="w-4 h-4" />
                    <span>Verify your email ({firebaseUser.email})</span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    Click the verification link sent to your inbox, then tap Refresh below.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={handleResendVerification}
                      className="min-h-11 px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 text-xs font-bold"
                    >
                      Resend Verification Email
                    </button>
                    <button
                      type="button"
                      disabled={submitting}
                      onClick={async () => {
                        setSubmitting(true);
                        setAuthError('');
                        try {
                          await firebaseUser.reload();
                          await firebaseUser.getIdToken(true);
                          await onAuthRefresh?.();
                          if (auth.currentUser?.emailVerified) {
                            setAuthNotice('Email verified! Finish setting your @username below.');
                          } else {
                            setAuthNotice('Still waiting for email verification. Check your inbox or spam folder.');
                          }
                        } catch (err) {
                          setAuthError(
                            err instanceof Error ? err.message : 'Unable to refresh verification status.'
                          );
                        } finally {
                          setSubmitting(false);
                        }
                      }}
                      className="min-h-11 px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold"
                    >
                      I Verified — Refresh
                    </button>
                    <button
                      type="button"
                      onClick={handleSignOut}
                      className="min-h-11 px-4 py-2 rounded-xl text-xs text-slate-500"
                    >
                      Sign Out
                    </button>
                  </div>
                </div>
              ) : !profile ? (
                <form onSubmit={handleClaimUsernameAndCreateProfile} className="space-y-4">
                  <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-xs text-emerald-800 dark:text-emerald-200">
                    Signed in as <strong>{firebaseUser.email}</strong>. Pick your student name and @username to save your lessons &amp; test scores.
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-600 dark:text-slate-400">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={80}
                      value={displayNameInput}
                      onChange={(e) => setDisplayNameInput(e.target.value)}
                      placeholder={firebaseUser.displayName || 'Chidinma Okafor'}
                      className="w-full min-h-12 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] px-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-600 dark:text-slate-400">
                      Unique @username (lowercase letters, numbers, underscore)
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={24}
                      value={usernameInput}
                      onChange={(e) => void checkUsernameAvailability(e.target.value)}
                      placeholder="amaka_dev"
                      className="w-full min-h-12 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] px-3.5 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                    {usernameStatus === 'available' && (
                      <p className="text-xs text-emerald-600 dark:text-emerald-400">
                        @{usernameInput} is available
                      </p>
                    )}
                    {usernameStatus === 'taken' && (
                      <p className="text-xs text-red-600 dark:text-red-400">@{usernameInput} is already claimed</p>
                    )}
                    {usernameStatus === 'invalid' && (
                      <p className="text-xs text-amber-500">Use 3-24 characters (a-z, 0-9, _)</p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <button
                      type="button"
                      onClick={handleSignOut}
                      className="min-h-11 px-4 py-2 rounded-xl text-xs font-semibold text-slate-500 hover:text-slate-800"
                    >
                      Sign Out
                    </button>
                    <button
                      type="submit"
                      disabled={submitting || usernameStatus === 'taken'}
                      className="min-h-12 px-5 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-sm hover:bg-emerald-400 flex items-center gap-2 disabled:opacity-60"
                    >
                      <UserCheck className="w-4 h-4" />
                      <span>Save Student Profile</span>
                    </button>
                  </div>
                </form>
              ) : (
                <div className="space-y-5">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] p-4">
                      <p className="text-xs text-slate-500 dark:text-slate-400">Academy Path</p>
                      <p className="text-base font-extrabold font-display mt-1">
                        Courses 01–04 · Office, Web &amp; AI
                      </p>
                    </div>
                    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] p-4">
                      <p className="text-xs text-slate-500 dark:text-slate-400">Academy XP</p>
                      <p className="text-xl font-extrabold font-display tabular-nums text-emerald-600 dark:text-emerald-400 mt-1">
                        {profile.xp.toLocaleString()} XP
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-bold">{profile.displayName}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        @{profile.username} · {profile.email}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleSignOut}
                      className="min-h-11 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-bold flex items-center gap-1.5 hover:bg-slate-100 dark:hover:bg-slate-900"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              )}

              {authError && (
                <p className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs text-red-700 dark:text-red-300">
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

          {activeSection === 'leaderboard' && (
            <div className="space-y-3">
              {leaderboard.length === 0 ? (
                <p className="text-sm text-slate-500 py-8 text-center">
                  No student XP entries yet — sign in and take a module test to lead the board.
                </p>
              ) : (
                <div className="divide-y divide-slate-200 dark:divide-slate-800/80 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
                  {leaderboard.map((entry, idx) => (
                    <div
                      key={entry.uid}
                      className="flex items-center justify-between gap-4 px-4 py-3.5 bg-white dark:bg-[#080D0B]"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-6 text-xs font-mono font-bold text-emerald-500 tabular-nums">
                          #{idx + 1}
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-bold truncate">
                            {entry.displayName}{' '}
                            <span className="text-xs font-normal text-slate-500">
                              @{entry.username}
                            </span>
                          </p>
                          <p className="text-xs text-slate-500">
                            Academy Student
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
                  No saved Daily Sparks yet. Tap Quick-Save on any tip to keep it here.
                </p>
              ) : (
                savedSparks.map((s) => (
                  <div
                    key={s.sparkId}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] p-4 space-y-2"
                  >
                    <div className="flex items-center gap-2 text-xs text-emerald-600 dark:text-emerald-400 font-bold">
                      <Bookmark className="w-3.5 h-3.5 fill-current" />
                      <span>{s.topic}</span>
                      <span className="text-slate-400">·</span>
                      <span className="text-slate-500 font-normal">{s.reference}</span>
                    </div>
                    <p className="text-sm font-bold">{s.tipText}</p>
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
