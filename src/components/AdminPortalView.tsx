import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Activity,
  Award,
  BarChart3,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Copy,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  GraduationCap,
  Megaphone,
  MessageCircle,
  Minus,
  PlaySquare,
  Plus,
  RefreshCw,
  Save,
  Search,
  Shield,
  Trash2,
  TrendingDown,
  TrendingUp,
  Users,
} from 'lucide-react';
import {
  collection,
  doc,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore';
import {
  ADMIN_EMAIL,
  db,
  handleFirestoreError,
  OperationType,
} from '../lib/firebase';
import { COURSES_CATALOG } from '../data/coursesCatalog';
import {
  DEFAULT_PROMO_FLYERS,
  FLYER_IMAGE_OPTIONS,
  FLYER_THEMES,
  renderPromoFlyerPng,
  resolveFlyerImageSrc,
} from '../data/promoFlyers';
import {
  removeModuleVideo,
  removePromoFlyer,
  saveModuleVideo,
  savePromoFlyer,
  seedDefaultPromoFlyers,
  subscribeModuleVideos,
  subscribePromoFlyers,
  toYouTubeEmbedUrl,
} from '../lib/studentTracking';
import type {
  AppConfig,
  CourseCatalogItem,
  FlyerTheme,
  ModuleVideoRecord,
  PromoFlyerRecord,
  PublicStreak,
  SiteVisitRecord,
  StudentActivityRecord,
  TestAttemptRecord,
  TrackScope,
  UserProfile,
} from '../types/academy';

interface AdminPortalViewProps {
  config: AppConfig;
  isAdmin: boolean;
  adminEmail: string | null;
  adminUid: string | null;
  onConfigSaved: (next: AppConfig) => void;
}

type AdminSectionTab = 'overview' | 'students' | 'scores' | 'videos' | 'flyers' | 'traffic';
type StudentFilter = 'all' | 'new7d' | 'active7d' | 'tested';

interface MergedStudentRow {
  uid: string;
  displayName: string;
  username: string;
  email: string;
  activeTrack: TrackScope;
  currentCourseCode: string;
  currentCourseTitle: string;
  currentModuleTitle: string;
  enrolledCourses: string[];
  xp: number;
  currentStreak: number;
  bestStreak: number;
  totalModulesCompleted: number;
  joinedAtMs: number;
  lastActiveAtMs: number;
  attempts: TestAttemptRecord[];
  testsCount: number;
  avgScorePct: number | null;
  latestScorePct: number | null;
  latestTestTitle: string;
}

const DAY_MS = 24 * 60 * 60 * 1000;

const TRACK_LABELS: Record<TrackScope, string> = {
  all: 'All-Access Mix',
  web: 'Web Engineering',
  ai: 'AI & Prompt Systems',
  design: 'UI/UX & Product',
  cloud: 'Data & Cloud',
};

function toMillis(value: unknown): number {
  if (!value) return 0;
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (value instanceof Date) return value.getTime();
  if (typeof value === 'string') {
    const parsed = Date.parse(value);
    return Number.isFinite(parsed) ? parsed : 0;
  }
  if (typeof value === 'object') {
    const maybeTs = value as { toMillis?: () => number; seconds?: number };
    if (typeof maybeTs.toMillis === 'function') {
      return maybeTs.toMillis();
    }
    if (typeof maybeTs.seconds === 'number') {
      return maybeTs.seconds * 1000;
    }
  }
  return 0;
}

function formatDateShort(ms: number): string {
  if (!ms) return '—';
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(ms));
}

function formatDateTimeShort(ms: number): string {
  if (!ms) return '—';
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(ms));
}

function formatRelativeTime(ms: number, nowMs: number): string {
  if (!ms) return '—';
  const diff = Math.max(0, nowMs - ms);
  const mins = Math.floor(diff / 60000);
  if (mins < 2) return 'Just now';
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 14) return `${days}d ago`;
  return formatDateShort(ms);
}

function toDayKey(ms: number): string {
  const d = new Date(ms);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function computeDelta(current: number, previous: number): {
  label: string;
  pct: number | null;
  direction: 'up' | 'down' | 'flat';
} {
  if (previous === 0 && current === 0) {
    return { label: '0 vs prior 7d', pct: 0, direction: 'flat' };
  }
  if (previous === 0 && current > 0) {
    return { label: `+${current} new vs 0 prior 7d`, pct: 100, direction: 'up' };
  }
  const pct = Math.round(((current - previous) / previous) * 100);
  if (pct > 0) {
    return { label: `+${pct}% vs prior 7d`, pct, direction: 'up' };
  }
  if (pct < 0) {
    return { label: `${pct}% vs prior 7d`, pct, direction: 'down' };
  }
  return { label: '0% vs prior 7d', pct: 0, direction: 'flat' };
}

function escapeCsvCell(value: string | number): string {
  const str = String(value ?? '');
  if (/[",\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function AdminPortalView({
  config,
  isAdmin,
  adminEmail,
  adminUid,
  onConfigSaved,
}: AdminPortalViewProps) {
  const isAuthorizedAdmin =
    isAdmin &&
    Boolean(adminEmail) &&
    adminEmail!.toLowerCase() === ADMIN_EMAIL.toLowerCase();

  const [sectionTab, setSectionTab] = useState<AdminSectionTab>('overview');
  const [usersList, setUsersList] = useState<UserProfile[]>([]);
  const [activitiesList, setActivitiesList] = useState<StudentActivityRecord[]>([]);
  const [streaksList, setStreaksList] = useState<Array<PublicStreak & { updatedAt?: unknown }>>([]);
  const [attemptsList, setAttemptsList] = useState<TestAttemptRecord[]>([]);
  const [visitsList, setVisitsList] = useState<SiteVisitRecord[]>([]);
  const [listenerErrors, setListenerErrors] = useState<string[]>([]);
  const [loadingData, setLoadingData] = useState(true);

  const [studentSearch, setStudentSearch] = useState('');
  const [studentFilter, setStudentFilter] = useState<StudentFilter>('all');
  const [expandedUid, setExpandedUid] = useState<string | null>(null);

  const [scoreSearch, setScoreSearch] = useState('');
  const [moduleFilter, setModuleFilter] = useState<string>('all');
  const [setFilter, setSetFilter] = useState<'all' | 'setA' | 'setB'>('all');
  const [modeFilter, setModeFilter] = useState<'all' | 'exam' | 'practice'>('all');
  const [outcomeFilter, setOutcomeFilter] = useState<'all' | 'passed' | 'review'>('all');

  const [announcement, setAnnouncement] = useState(config.announcement);
  const [whatsappUrl, setWhatsappUrl] = useState(config.whatsappUrl);
  const [cohortBannerTitle, setCohortBannerTitle] = useState(config.cohortBannerTitle);
  const [cohortBannerSubtitle, setCohortBannerSubtitle] = useState(config.cohortBannerSubtitle);
  const [activeLearnersBaseline, setActiveLearnersBaseline] = useState(
    config.activeLearnersBaseline
  );
  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState('');

  // Class Videos (YouTube) Manager State
  const [moduleVideos, setModuleVideos] = useState<Record<string, ModuleVideoRecord>>({});
  const [videoCourseId, setVideoCourseId] = useState<CourseCatalogItem['id']>('course01');
  const [videoModuleId, setVideoModuleId] = useState<string>('course01-mod-1');
  const [videoUrlInput, setVideoUrlInput] = useState('');
  const [videoTitleInput, setVideoTitleInput] = useState('');
  const [videoSaving, setVideoSaving] = useState(false);
  const [videoNotice, setVideoNotice] = useState('');
  const [videoError, setVideoError] = useState('');

  // Promotions & Flyers Manager State
  const [promoFlyers, setPromoFlyers] = useState<PromoFlyerRecord[]>(DEFAULT_PROMO_FLYERS);
  const [selectedFlyerId, setSelectedFlyerId] = useState<string>(DEFAULT_PROMO_FLYERS[0].flyerId);
  const [flyerKicker, setFlyerKicker] = useState<string>(DEFAULT_PROMO_FLYERS[0].kicker);
  const [flyerTitle, setFlyerTitle] = useState<string>(DEFAULT_PROMO_FLYERS[0].title);
  const [flyerBody, setFlyerBody] = useState<string>(DEFAULT_PROMO_FLYERS[0].body);
  const [flyerCtaLabel, setFlyerCtaLabel] = useState<string>(DEFAULT_PROMO_FLYERS[0].ctaLabel);
  const [flyerImageUrl, setFlyerImageUrl] = useState<string>(DEFAULT_PROMO_FLYERS[0].imageUrl);
  const [flyerTheme, setFlyerTheme] = useState<FlyerTheme>(DEFAULT_PROMO_FLYERS[0].theme);
  const [flyerPublished, setFlyerPublished] = useState<boolean>(DEFAULT_PROMO_FLYERS[0].isPublished);
  const [flyerSortOrder, setFlyerSortOrder] = useState<number>(DEFAULT_PROMO_FLYERS[0].sortOrder);
  const [flyerSaving, setFlyerSaving] = useState(false);
  const [flyerNotice, setFlyerNotice] = useState('');
  const [flyerError, setFlyerError] = useState('');
  const [flyerCopied, setFlyerCopied] = useState(false);
  const [flyerPreviewUrl, setFlyerPreviewUrl] = useState('');
  const flyerCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const autoSeedAttemptedRef = useRef(false);

  useEffect(() => {
    setAnnouncement(config.announcement);
    setWhatsappUrl(config.whatsappUrl);
    setCohortBannerTitle(config.cohortBannerTitle);
    setCohortBannerSubtitle(config.cohortBannerSubtitle);
    setActiveLearnersBaseline(config.activeLearnersBaseline);
  }, [config]);

  useEffect(() => {
    if (!isAuthorizedAdmin) return;
    setLoadingData(true);
    setListenerErrors([]);

    let usersLoaded = false;
    let activityLoaded = false;
    let streaksLoaded = false;
    let attemptsLoaded = false;
    let visitsLoaded = false;
    const checkDone = () => {
      if (usersLoaded && activityLoaded && streaksLoaded && attemptsLoaded && visitsLoaded) {
        setLoadingData(false);
      }
    };

    const recordError = (label: string, err: unknown) => {
      const msg = err instanceof Error ? err.message : String(err);
      setListenerErrors((prev) => {
        const entry = `${label}: ${msg}`;
        return prev.includes(entry) ? prev : [...prev, entry];
      });
    };

    const unsubUsers = onSnapshot(
      query(collection(db, 'users'), limit(500)),
      (snap) => {
        const rows: UserProfile[] = [];
        snap.forEach((docSnap) => rows.push(docSnap.data() as UserProfile));
        setUsersList(rows);
        usersLoaded = true;
        checkDone();
      },
      (err) => {
        usersLoaded = true;
        checkDone();
        recordError('users', err);
      }
    );

    const unsubActivity = onSnapshot(
      query(collection(db, 'studentActivity'), limit(500)),
      (snap) => {
        const rows: StudentActivityRecord[] = [];
        snap.forEach((docSnap) => rows.push(docSnap.data() as StudentActivityRecord));
        setActivitiesList(rows);
        activityLoaded = true;
        checkDone();
      },
      (err) => {
        activityLoaded = true;
        checkDone();
        recordError('studentActivity', err);
      }
    );

    const unsubStreaks = onSnapshot(
      query(collection(db, 'publicStreaks'), orderBy('xp', 'desc'), limit(500)),
      (snap) => {
        const rows: Array<PublicStreak & { updatedAt?: unknown }> = [];
        snap.forEach((docSnap) =>
          rows.push(docSnap.data() as PublicStreak & { updatedAt?: unknown })
        );
        setStreaksList(rows);
        streaksLoaded = true;
        checkDone();
      },
      (err) => {
        streaksLoaded = true;
        checkDone();
        recordError('publicStreaks', err);
      }
    );

    const unsubAttempts = onSnapshot(
      query(collection(db, 'testAttempts'), orderBy('submittedAt', 'desc'), limit(500)),
      (snap) => {
        const rows: TestAttemptRecord[] = [];
        snap.forEach((docSnap) => rows.push(docSnap.data() as TestAttemptRecord));
        setAttemptsList(rows);
        attemptsLoaded = true;
        checkDone();
      },
      (err) => {
        attemptsLoaded = true;
        checkDone();
        recordError('testAttempts', err);
      }
    );

    const unsubVisits = onSnapshot(
      query(collection(db, 'siteVisits'), orderBy('visitedAt', 'desc'), limit(500)),
      (snap) => {
        const rows: SiteVisitRecord[] = [];
        snap.forEach((docSnap) => rows.push(docSnap.data() as SiteVisitRecord));
        setVisitsList(rows);
        visitsLoaded = true;
        checkDone();
      },
      (err) => {
        visitsLoaded = true;
        checkDone();
        recordError('siteVisits', err);
      }
    );

    const unsubModuleVideos = subscribeModuleVideos(
      (videosMap) => {
        setModuleVideos(videosMap);
      },
      (err) => {
        recordError('moduleVideos', err);
      }
    );

    const unsubPromoFlyers = subscribePromoFlyers(
      true,
      (cloudFlyers) => {
        if (cloudFlyers.length > 0) {
          setPromoFlyers(cloudFlyers);
          return;
        }
        if (adminUid && !autoSeedAttemptedRef.current) {
          autoSeedAttemptedRef.current = true;
          let wasCleared = false;
          try {
            wasCleared = localStorage.getItem('intech_flyers_manual_clear_v1') === '1';
          } catch {
            // Ignore storage errors
          }
          if (!wasCleared) {
            void seedDefaultPromoFlyers(DEFAULT_PROMO_FLYERS, adminUid).catch((err) => {
              recordError('promoFlyers', err);
            });
          }
        }
      },
      (err) => {
        recordError('promoFlyers', err);
      }
    );

    return () => {
      unsubUsers();
      unsubActivity();
      unsubStreaks();
      unsubAttempts();
      unsubVisits();
      unsubModuleVideos();
      unsubPromoFlyers();
    };
  }, [isAuthorizedAdmin, adminUid]);

  useEffect(() => {
    const canvas = flyerCanvasRef.current;
    if (!canvas) return;
    let cancelled = false;
    void renderPromoFlyerPng(canvas, {
      kicker: flyerKicker,
      title: flyerTitle,
      body: flyerBody,
      ctaLabel: flyerCtaLabel,
      imageUrl: flyerImageUrl,
      theme: flyerTheme,
    }).then((dataUrl) => {
      if (!cancelled && dataUrl) {
        setFlyerPreviewUrl(dataUrl);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [flyerKicker, flyerTitle, flyerBody, flyerCtaLabel, flyerImageUrl, flyerTheme, sectionTab]);

  const nowMs = Date.now();
  const sevenDaysAgoMs = nowMs - 7 * DAY_MS;
  const fourteenDaysAgoMs = nowMs - 14 * DAY_MS;

  const isExcludedAdminRecord = (uid?: string | null, email?: string | null) => {
    if (adminUid && uid === adminUid) return true;
    if (email && email.toLowerCase() === ADMIN_EMAIL.toLowerCase()) return true;
    return false;
  };

  const studentAttempts = useMemo(
    () =>
      attemptsList.filter(
        (a) => !isExcludedAdminRecord(a.uid, a.studentEmail)
      ),
    [attemptsList, adminUid]
  );

  const studentVisits = useMemo(
    () =>
      visitsList.filter(
        (v) => v.uid !== adminUid && v.path !== '/admin'
      ),
    [visitsList, adminUid]
  );

  const mergedStudents = useMemo<MergedStudentRow[]>(() => {
    const map = new Map<string, MergedStudentRow>();

    const attemptsByUid = new Map<string, TestAttemptRecord[]>();
    for (const att of studentAttempts) {
      const list = attemptsByUid.get(att.uid) ?? [];
      list.push(att);
      attemptsByUid.set(att.uid, list);
    }

    for (const u of usersList) {
      if (isExcludedAdminRecord(u.uid, u.email)) continue;
      const joinedMs = toMillis(u.createdAt);
      const updatedMs = toMillis(u.updatedAt);
      map.set(u.uid, {
        uid: u.uid,
        displayName: u.displayName || u.username || u.email || 'Student',
        username: u.username || '',
        email: u.email || '',
        activeTrack: u.trackScope || 'all',
        currentCourseCode: 'COURSE 01',
        currentCourseTitle: 'Introduction to Computer, Windows OS & MS-Office Software',
        currentModuleTitle: 'Module I: Basic of Computer',
        enrolledCourses: ['COURSE 01: Introduction to Computer, Windows OS & MS-Office Software'],
        xp: u.xp || 0,
        currentStreak: u.currentStreak || 0,
        bestStreak: u.bestStreak || 0,
        totalModulesCompleted: u.totalModulesCompleted || 0,
        joinedAtMs: joinedMs,
        lastActiveAtMs: updatedMs || joinedMs,
        attempts: [],
        testsCount: 0,
        avgScorePct: null,
        latestScorePct: null,
        latestTestTitle: '',
      });
    }

    for (const act of activitiesList) {
      if (isExcludedAdminRecord(act.uid, act.email)) continue;
      const existing = map.get(act.uid);
      const actCreatedMs = toMillis(act.createdAt);
      const actLastMs = toMillis(act.lastActiveAt);

      if (existing) {
        existing.displayName = act.displayName || existing.displayName;
        existing.email = act.email || existing.email;
        existing.username = act.username || existing.username;
        existing.activeTrack = act.activeTrack || existing.activeTrack;
        existing.currentCourseCode = act.currentCourseCode || existing.currentCourseCode;
        existing.currentCourseTitle = act.currentCourseTitle || existing.currentCourseTitle;
        existing.currentModuleTitle = act.currentModuleTitle || existing.currentModuleTitle;
        if (Array.isArray(act.enrolledCourses) && act.enrolledCourses.length > 0) {
          existing.enrolledCourses = act.enrolledCourses;
        }
        existing.joinedAtMs =
          existing.joinedAtMs && actCreatedMs
            ? Math.min(existing.joinedAtMs, actCreatedMs)
            : existing.joinedAtMs || actCreatedMs;
        existing.lastActiveAtMs = Math.max(existing.lastActiveAtMs, actLastMs);
        existing.testsCount = Math.max(existing.testsCount, act.testsCompletedCount || 0);
        if (act.latestTestTitle) {
          existing.latestScorePct = act.latestTestScorePct;
          existing.latestTestTitle = act.latestTestTitle;
        }
      } else {
        map.set(act.uid, {
          uid: act.uid,
          displayName: act.displayName || act.email || 'Student',
          username: act.username || '',
          email: act.email || '',
          activeTrack: act.activeTrack || 'all',
          currentCourseCode: act.currentCourseCode || 'COURSE 01',
          currentCourseTitle:
            act.currentCourseTitle ||
            'Introduction to Computer, Windows OS & MS-Office Software',
          currentModuleTitle: act.currentModuleTitle || 'Module I: Basic of Computer',
          enrolledCourses:
            Array.isArray(act.enrolledCourses) && act.enrolledCourses.length > 0
              ? act.enrolledCourses
              : ['COURSE 01: Introduction to Computer, Windows OS & MS-Office Software'],
          xp: 0,
          currentStreak: 0,
          bestStreak: 0,
          totalModulesCompleted: 0,
          joinedAtMs: actCreatedMs,
          lastActiveAtMs: actLastMs || actCreatedMs,
          attempts: [],
          testsCount: act.testsCompletedCount || 0,
          avgScorePct: null,
          latestScorePct: act.latestTestTitle ? act.latestTestScorePct : null,
          latestTestTitle: act.latestTestTitle || '',
        });
      }
    }

    for (const streak of streaksList) {
      if (isExcludedAdminRecord(streak.uid, null)) continue;
      const existing = map.get(streak.uid);
      const streakUpdatedMs = toMillis(streak.updatedAt);
      if (existing) {
        existing.username = existing.username || streak.username || '';
        existing.displayName = existing.displayName || streak.displayName || 'Student';
        existing.xp = Math.max(existing.xp, streak.xp || 0);
        existing.currentStreak = Math.max(existing.currentStreak, streak.currentStreak || 0);
        existing.bestStreak = Math.max(existing.bestStreak, streak.bestStreak || 0);
        existing.totalModulesCompleted = Math.max(
          existing.totalModulesCompleted,
          streak.totalModulesCompleted || 0
        );
        existing.lastActiveAtMs = Math.max(existing.lastActiveAtMs, streakUpdatedMs);
      } else {
        map.set(streak.uid, {
          uid: streak.uid,
          displayName: streak.displayName || streak.username || 'Student',
          username: streak.username || '',
          email: '',
          activeTrack: streak.trackScope || 'all',
          currentCourseCode: 'COURSE 01',
          currentCourseTitle: 'Introduction to Computer, Windows OS & MS-Office Software',
          currentModuleTitle: 'Module I: Basic of Computer',
          enrolledCourses: ['COURSE 01: Introduction to Computer, Windows OS & MS-Office Software'],
          xp: streak.xp || 0,
          currentStreak: streak.currentStreak || 0,
          bestStreak: streak.bestStreak || 0,
          totalModulesCompleted: streak.totalModulesCompleted || 0,
          joinedAtMs: streakUpdatedMs,
          lastActiveAtMs: streakUpdatedMs,
          attempts: [],
          testsCount: 0,
          avgScorePct: null,
          latestScorePct: null,
          latestTestTitle: '',
        });
      }
    }

    for (const [uid, uidAttempts] of attemptsByUid.entries()) {
      const sorted = [...uidAttempts].sort(
        (a, b) => toMillis(b.submittedAt) - toMillis(a.submittedAt)
      );
      const avg = Math.round(
        sorted.reduce((sum, item) => sum + item.percentage, 0) / sorted.length
      );
      const latest = sorted[0];
      const latestMs = toMillis(latest?.submittedAt);
      const existing = map.get(uid);

      if (existing) {
        existing.attempts = sorted;
        existing.testsCount = Math.max(existing.testsCount, sorted.length);
        existing.avgScorePct = avg;
        existing.latestScorePct = latest?.percentage ?? existing.latestScorePct;
        existing.latestTestTitle = latest
          ? `${latest.moduleTitle} (${latest.setId === 'setA' ? 'Set A' : 'Set B'})`
          : existing.latestTestTitle;
        existing.lastActiveAtMs = Math.max(existing.lastActiveAtMs, latestMs);
      } else if (latest) {
        map.set(uid, {
          uid,
          displayName: latest.studentName || 'Student',
          username: latest.username || '',
          email: latest.studentEmail || '',
          activeTrack: 'all',
          currentCourseCode: latest.courseCode,
          currentCourseTitle: latest.courseTitle,
          currentModuleTitle: latest.moduleTitle,
          enrolledCourses: [`${latest.courseCode}: ${latest.courseTitle}`],
          xp: 0,
          currentStreak: 0,
          bestStreak: 0,
          totalModulesCompleted: 0,
          joinedAtMs: latestMs,
          lastActiveAtMs: latestMs,
          attempts: sorted,
          testsCount: sorted.length,
          avgScorePct: avg,
          latestScorePct: latest.percentage,
          latestTestTitle: `${latest.moduleTitle} (${latest.setId === 'setA' ? 'Set A' : 'Set B'})`,
        });
      }
    }

    // Fallback for any signed-in student who visited before profile/activity synced
    const visitsByUid = new Map<string, { firstMs: number; lastMs: number }>();
    for (const visit of studentVisits) {
      if (!visit.uid || isExcludedAdminRecord(visit.uid, null)) continue;
      const ms = toMillis(visit.visitedAt);
      const prev = visitsByUid.get(visit.uid);
      if (!prev) {
        visitsByUid.set(visit.uid, { firstMs: ms, lastMs: ms });
      } else {
        visitsByUid.set(visit.uid, {
          firstMs: prev.firstMs && ms ? Math.min(prev.firstMs, ms) : prev.firstMs || ms,
          lastMs: Math.max(prev.lastMs, ms),
        });
      }
    }
    for (const [uid, times] of visitsByUid.entries()) {
      if (map.has(uid)) continue;
      map.set(uid, {
        uid,
        displayName: `Signed-In Learner (${uid.slice(0, 6)})`,
        username: '',
        email: 'Pending profile setup',
        activeTrack: 'all',
        currentCourseCode: 'COURSE 01',
        currentCourseTitle: 'Introduction to Computer, Windows OS & MS-Office Software',
        currentModuleTitle: 'Module I: Basic of Computer',
        enrolledCourses: ['COURSE 01: Introduction to Computer, Windows OS & MS-Office Software'],
        xp: 0,
        currentStreak: 0,
        bestStreak: 0,
        totalModulesCompleted: 0,
        joinedAtMs: times.firstMs,
        lastActiveAtMs: times.lastMs || times.firstMs,
        attempts: [],
        testsCount: 0,
        avgScorePct: null,
        latestScorePct: null,
        latestTestTitle: '',
      });
    }

    return Array.from(map.values()).sort(
      (a, b) => b.lastActiveAtMs - a.lastActiveAtMs || b.joinedAtMs - a.joinedAtMs
    );
  }, [usersList, activitiesList, streaksList, studentAttempts, studentVisits, adminUid]);

  const studentLookupByUid = useMemo(() => {
    const map = new Map<string, MergedStudentRow>();
    for (const s of mergedStudents) map.set(s.uid, s);
    return map;
  }, [mergedStudents]);

  const analytics = useMemo(() => {
    const signups7d = mergedStudents.filter(
      (s) => s.joinedAtMs >= sevenDaysAgoMs
    ).length;
    const signupsPrev7d = mergedStudents.filter(
      (s) => s.joinedAtMs >= fourteenDaysAgoMs && s.joinedAtMs < sevenDaysAgoMs
    ).length;

    const active7d = mergedStudents.filter(
      (s) => s.lastActiveAtMs >= sevenDaysAgoMs
    ).length;
    const activePrev7d = mergedStudents.filter(
      (s) => s.lastActiveAtMs >= fourteenDaysAgoMs && s.lastActiveAtMs < sevenDaysAgoMs
    ).length;

    const visits7d = studentVisits.filter(
      (v) => toMillis(v.visitedAt) >= sevenDaysAgoMs
    ).length;
    const visitsPrev7d = studentVisits.filter((v) => {
      const ms = toMillis(v.visitedAt);
      return ms >= fourteenDaysAgoMs && ms < sevenDaysAgoMs;
    }).length;

    const tests7d = studentAttempts.filter(
      (a) => toMillis(a.submittedAt) >= sevenDaysAgoMs
    ).length;
    const testsPrev7d = studentAttempts.filter((a) => {
      const ms = toMillis(a.submittedAt);
      return ms >= fourteenDaysAgoMs && ms < sevenDaysAgoMs;
    }).length;

    const avgTestScore =
      studentAttempts.length > 0
        ? Math.round(
            studentAttempts.reduce((acc, a) => acc + a.percentage, 0) /
              studentAttempts.length
          )
        : 0;
    const passRate =
      studentAttempts.length > 0
        ? Math.round(
            (studentAttempts.filter((a) => a.passed).length /
              studentAttempts.length) *
              100
          )
        : 0;

    const signupDelta = computeDelta(signups7d, signupsPrev7d);
    const visitDelta = computeDelta(visits7d, visitsPrev7d);
    const activeDelta = computeDelta(active7d, activePrev7d);
    const testDelta = computeDelta(tests7d, testsPrev7d);

    let verdict: 'growing' | 'steady' | 'declining' | 'baseline' = 'baseline';
    let verdictHeadline = 'Establishing Early Cohort Baseline';
    let verdictDetail =
      'As more learners sign in, study courses, and submit tests over the next 7–14 days, week-over-week growth trends will sharpen here.';

    const hasPriorActivity =
      signupsPrev7d > 0 || visitsPrev7d > 0 || testsPrev7d > 0 || activePrev7d > 0;
    const hasCurrentActivity =
      signups7d > 0 || visits7d > 0 || tests7d > 0 || active7d > 0;

    if (hasCurrentActivity || hasPriorActivity) {
      const scoreSignals = [
        signups7d - signupsPrev7d,
        visits7d - visitsPrev7d,
        active7d - activePrev7d,
        tests7d - testsPrev7d,
      ];
      const positiveSignals = scoreSignals.filter((d) => d > 0).length;
      const negativeSignals = scoreSignals.filter((d) => d < 0).length;

      if (!hasPriorActivity && hasCurrentActivity) {
        verdict = 'growing';
        verdictHeadline = `Academy Is Growing — ${signups7d} New Sign-Up${signups7d === 1 ? '' : 's'} & ${visits7d} Visits This Week`;
        verdictDetail = `First 7-day active cycle recorded ${active7d} active learner${active7d === 1 ? '' : 's'} and ${tests7d} submitted test${tests7d === 1 ? '' : 's'}.`;
      } else if (positiveSignals > negativeSignals) {
        verdict = 'growing';
        verdictHeadline = `Growing Week-over-Week (${signupDelta.label} Sign-Ups · ${visitDelta.label} Traffic)`;
        verdictDetail = `${signups7d} new student${signups7d === 1 ? '' : 's'} joined and ${active7d} learner${active7d === 1 ? '' : 's'} engaged in the last 7 days, up from ${signupsPrev7d} sign-ups and ${activePrev7d} active learners in the prior 7 days.`;
      } else if (negativeSignals > positiveSignals) {
        verdict = 'declining';
        verdictHeadline = `Traffic or Sign-Ups Slowed This Week (${visitDelta.label})`;
        verdictDetail = `${signups7d} new sign-ups vs ${signupsPrev7d} prior week, and ${visits7d} visits vs ${visitsPrev7d} prior week. Consider posting a fresh WhatsApp cohort announcement.`;
      } else {
        verdict = 'steady';
        verdictHeadline = 'Steady Pace Week-over-Week';
        verdictDetail = `Engagement held steady across the last 7 days with ${signups7d} new sign-ups, ${visits7d} student visits, and ${tests7d} tests submitted.`;
      }
    }

    const dailyBuckets: Array<{
      key: string;
      label: string;
      visits: number;
      signups: number;
      tests: number;
    }> = [];
    const bucketIndexByKey = new Map<string, number>();

    for (let offset = 13; offset >= 0; offset--) {
      const d = new Date(nowMs - offset * DAY_MS);
      const key = toDayKey(d.getTime());
      const label = new Intl.DateTimeFormat('en-US', {
        month: 'short',
        day: 'numeric',
      }).format(d);
      bucketIndexByKey.set(key, dailyBuckets.length);
      dailyBuckets.push({ key, label, visits: 0, signups: 0, tests: 0 });
    }

    for (const v of studentVisits) {
      const ms = toMillis(v.visitedAt);
      if (!ms) continue;
      const idx = bucketIndexByKey.get(toDayKey(ms));
      if (idx !== undefined) dailyBuckets[idx].visits += 1;
    }

    for (const s of mergedStudents) {
      if (!s.joinedAtMs) continue;
      const idx = bucketIndexByKey.get(toDayKey(s.joinedAtMs));
      if (idx !== undefined) dailyBuckets[idx].signups += 1;
    }

    for (const a of studentAttempts) {
      const ms = toMillis(a.submittedAt);
      if (!ms) continue;
      const idx = bucketIndexByKey.get(toDayKey(ms));
      if (idx !== undefined) dailyBuckets[idx].tests += 1;
    }

    const maxDailyVisits = Math.max(1, ...dailyBuckets.map((b) => b.visits));
    const maxDailySignups = Math.max(1, ...dailyBuckets.map((b) => b.signups));

    const courseCounts = new Map<string, number>();
    for (const s of mergedStudents) {
      const label =
        s.currentCourseCode && s.currentCourseCode !== 'QUEST'
          ? `${s.currentCourseCode} — ${s.currentModuleTitle}`
          : `Daily Quest · ${TRACK_LABELS[s.activeTrack]}`;
      courseCounts.set(label, (courseCounts.get(label) ?? 0) + 1);
    }
    const activeCoursesBreakdown = Array.from(courseCounts.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);

    const moduleStatsMap = new Map<
      string,
      { moduleTitle: string; attempts: number; passed: number; sumPct: number }
    >();
    for (const a of studentAttempts) {
      const cur = moduleStatsMap.get(a.moduleTitle) ?? {
        moduleTitle: a.moduleTitle,
        attempts: 0,
        passed: 0,
        sumPct: 0,
      };
      cur.attempts += 1;
      if (a.passed) cur.passed += 1;
      cur.sumPct += a.percentage;
      moduleStatsMap.set(a.moduleTitle, cur);
    }
    const modulePerformance = Array.from(moduleStatsMap.values()).map((m) => ({
      moduleTitle: m.moduleTitle,
      attempts: m.attempts,
      avgPct: Math.round(m.sumPct / m.attempts),
      passRate: Math.round((m.passed / m.attempts) * 100),
    }));

    const routeMap = new Map<string, number>();
    for (const v of studentVisits) {
      const route = v.path || '/home';
      routeMap.set(route, (routeMap.get(route) ?? 0) + 1);
    }
    const totalTrackedVisits = studentVisits.length;
    const routeBreakdown = Array.from(routeMap.entries())
      .map(([path, count]) => ({
        path,
        count,
        sharePct: totalTrackedVisits > 0 ? Math.round((count / totalTrackedVisits) * 100) : 0,
      }))
      .sort((a, b) => b.count - a.count);

    return {
      signups7d,
      signupsPrev7d,
      active7d,
      activePrev7d,
      visits7d,
      visitsPrev7d,
      tests7d,
      testsPrev7d,
      avgTestScore,
      passRate,
      signupDelta,
      visitDelta,
      activeDelta,
      testDelta,
      verdict,
      verdictHeadline,
      verdictDetail,
      dailyBuckets,
      maxDailyVisits,
      maxDailySignups,
      activeCoursesBreakdown,
      modulePerformance,
      routeBreakdown,
      totalTrackedVisits,
    };
  }, [mergedStudents, studentVisits, studentAttempts, nowMs, sevenDaysAgoMs, fourteenDaysAgoMs]);

  const filteredStudents = useMemo(() => {
    const q = studentSearch.trim().toLowerCase();
    return mergedStudents.filter((s) => {
      if (studentFilter === 'new7d' && s.joinedAtMs < sevenDaysAgoMs) return false;
      if (studentFilter === 'active7d' && s.lastActiveAtMs < sevenDaysAgoMs) return false;
      if (studentFilter === 'tested' && s.testsCount === 0) return false;
      if (!q) return true;
      const haystack = `${s.displayName} ${s.username} ${s.email} ${s.currentCourseTitle} ${s.currentModuleTitle} ${TRACK_LABELS[s.activeTrack]}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [mergedStudents, studentSearch, studentFilter, sevenDaysAgoMs]);

  const moduleFilterOptions = useMemo(() => {
    const set = new Set<string>();
    for (const a of studentAttempts) {
      if (a.moduleTitle) set.add(a.moduleTitle);
    }
    return Array.from(set).sort();
  }, [studentAttempts]);

  const filteredAttempts = useMemo(() => {
    const q = scoreSearch.trim().toLowerCase();
    return studentAttempts.filter((a) => {
      if (moduleFilter !== 'all' && a.moduleTitle !== moduleFilter) return false;
      if (setFilter !== 'all' && a.setId !== setFilter) return false;
      if (modeFilter !== 'all' && a.mode !== modeFilter) return false;
      if (outcomeFilter === 'passed' && !a.passed) return false;
      if (outcomeFilter === 'review' && a.passed) return false;
      if (!q) return true;
      const haystack = `${a.studentName} ${a.studentEmail} ${a.username} ${a.moduleTitle} ${a.courseTitle}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [studentAttempts, scoreSearch, moduleFilter, setFilter, modeFilter, outcomeFilter]);

  if (!isAuthorizedAdmin) {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-8 text-center space-y-2">
        <Shield className="w-8 h-8 text-slate-400 mx-auto" />
        <h2 className="text-lg font-bold font-display">Restricted Admin Portal</h2>
        <p className="text-sm text-slate-500">
          This dashboard is exclusively available to the verified academy administrator account.
        </p>
      </div>
    );
  }

  const handleExportCsv = () => {
    const headers = [
      'Student Name',
      'Username',
      'Email',
      'Joined Date',
      'Active Track',
      'Current Course',
      'Current Module',
      'Enrolled Courses',
      'Tests Completed',
      'Latest Score %',
      'Average Score %',
      'Current Streak',
      'XP',
      'Last Active',
    ];
    const rows = mergedStudents.map((s) => [
      s.displayName,
      s.username ? `@${s.username}` : 'Pending',
      s.email,
      formatDateShort(s.joinedAtMs),
      TRACK_LABELS[s.activeTrack],
      s.currentCourseTitle,
      s.currentModuleTitle,
      s.enrolledCourses.join('; '),
      s.testsCount,
      s.latestScorePct !== null ? `${s.latestScorePct}%` : '—',
      s.avgScorePct !== null ? `${s.avgScorePct}%` : '—',
      `${s.currentStreak}d`,
      s.xp,
      formatDateTimeShort(s.lastActiveAtMs),
    ]);
    const csv = [headers, ...rows]
      .map((r) => r.map(escapeCsvCell).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `intech-academy-students-${toDayKey(nowMs)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleSaveConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSavedNotice('');
    const nextConfig: AppConfig = {
      announcement: announcement.trim().slice(0, 300),
      whatsappUrl: whatsappUrl.trim().slice(0, 300) || 'https://chat.whatsapp.com/',
      cohortBannerTitle: cohortBannerTitle.trim().slice(0, 120),
      cohortBannerSubtitle: cohortBannerSubtitle.trim().slice(0, 240),
      activeLearnersBaseline: Math.max(0, Math.min(Number(activeLearnersBaseline) || 0, 1000000)),
    };

    try {
      await setDoc(doc(db, 'appConfig', 'main'), {
        ...nextConfig,
        updatedAt: serverTimestamp(),
      });
      onConfigSaved(nextConfig);
      setSavedNotice('Academy configuration published to Firestore.');
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, 'appConfig/main');
    } finally {
      setSaving(false);
    }
  };

  const selectedVideoCourse =
    COURSES_CATALOG.find((c) => c.id === videoCourseId) ?? COURSES_CATALOG[0];
  const selectedVideoModule =
    selectedVideoCourse.modules.find((m) => m.id === videoModuleId) ??
    selectedVideoCourse.modules[0];

  const handleSelectVideoModule = (courseId: CourseCatalogItem['id'], moduleId: string) => {
    setVideoCourseId(courseId);
    setVideoModuleId(moduleId);
    const existingVideo = moduleVideos[moduleId];
    setVideoUrlInput(existingVideo?.youtubeUrl ?? '');
    setVideoTitleInput(existingVideo?.videoTitle ?? '');
    setVideoNotice('');
    setVideoError('');
  };

  const handleSaveClassVideo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminUid) return;
    setVideoSaving(true);
    setVideoNotice('');
    setVideoError('');
    try {
      await saveModuleVideo({
        courseId: selectedVideoCourse.id,
        moduleId: selectedVideoModule.id,
        youtubeUrl: videoUrlInput,
        videoTitle: videoTitleInput || `${selectedVideoModule.title} — Video Lesson`,
        adminUid,
      });
      setVideoNotice(
        `Saved YouTube video for ${selectedVideoCourse.code} · Module ${selectedVideoModule.romanNumeral}.`
      );
    } catch (err) {
      setVideoError(err instanceof Error ? err.message : 'Failed to save class video.');
    } finally {
      setVideoSaving(false);
    }
  };

  const handleDeleteClassVideo = async (moduleId: string) => {
    setVideoSaving(true);
    setVideoNotice('');
    setVideoError('');
    try {
      await removeModuleVideo(moduleId);
      if (moduleId === videoModuleId) {
        setVideoUrlInput('');
        setVideoTitleInput('');
      }
      setVideoNotice('Class video removed.');
    } catch (err) {
      setVideoError(err instanceof Error ? err.message : 'Failed to remove class video.');
    } finally {
      setVideoSaving(false);
    }
  };

  const liveVideoPreviewUrl = toYouTubeEmbedUrl(videoUrlInput);
  const postedVideosCount = Object.keys(moduleVideos).length;

  const handleSelectFlyer = (flyer: PromoFlyerRecord) => {
    setSelectedFlyerId(flyer.flyerId);
    setFlyerKicker(flyer.kicker);
    setFlyerTitle(flyer.title);
    setFlyerBody(flyer.body);
    setFlyerCtaLabel(flyer.ctaLabel);
    setFlyerImageUrl(flyer.imageUrl || 'flyer-2027');
    setFlyerTheme(flyer.theme);
    setFlyerPublished(flyer.isPublished);
    setFlyerSortOrder(flyer.sortOrder);
    setFlyerNotice('');
    setFlyerError('');
  };

  const handleCreateNewFlyer = () => {
    const newId = `flyer-${Date.now()}`;
    setSelectedFlyerId(newId);
    setFlyerKicker('2027 Cohort');
    setFlyerTitle('Level Up Your Digital Career');
    setFlyerBody('Hands-on practical training in Computer Apps, Web Development, Data & AI Studio.');
    setFlyerCtaLabel('Enroll Now');
    setFlyerImageUrl('flyer-2027');
    setFlyerTheme('obsidian');
    setFlyerPublished(true);
    setFlyerSortOrder(promoFlyers.length + 1);
    setFlyerNotice('');
    setFlyerError('');
  };

  const handleSaveFlyer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminUid) return;
    setFlyerSaving(true);
    setFlyerNotice('');
    setFlyerError('');
    try {
      await savePromoFlyer({
        flyerId: selectedFlyerId,
        kicker: flyerKicker,
        title: flyerTitle,
        body: flyerBody,
        ctaLabel: flyerCtaLabel,
        imageUrl: flyerImageUrl,
        theme: flyerTheme,
        isPublished: flyerPublished,
        sortOrder: flyerSortOrder,
        adminUid,
      });
      setFlyerNotice(`Saved "${flyerTitle.trim()}" to Firestore.`);
    } catch (err) {
      setFlyerError(err instanceof Error ? err.message : 'Failed to save promotion flyer.');
    } finally {
      setFlyerSaving(false);
    }
  };

  const handleRestoreDefaultFlyers = async () => {
    if (!adminUid) return;
    setFlyerSaving(true);
    setFlyerNotice('');
    setFlyerError('');
    try {
      try {
        localStorage.removeItem('intech_flyers_manual_clear_v1');
      } catch {
        // Ignore storage error
      }
      await seedDefaultPromoFlyers(DEFAULT_PROMO_FLYERS, adminUid);
      handleSelectFlyer(DEFAULT_PROMO_FLYERS[0]);
      setFlyerNotice('Synced all 8 2027 promotions & flyers to Firestore.');
    } catch (err) {
      setFlyerError(err instanceof Error ? err.message : 'Failed to sync default flyers.');
    } finally {
      setFlyerSaving(false);
    }
  };

  const handleDeleteFlyer = async (flyerId: string) => {
    setFlyerSaving(true);
    setFlyerNotice('');
    setFlyerError('');
    try {
      await removePromoFlyer(flyerId);
      const remaining = promoFlyers.filter((f) => f.flyerId !== flyerId);
      if (remaining.length === 0) {
        try {
          localStorage.setItem('intech_flyers_manual_clear_v1', '1');
        } catch {
          // Ignore
        }
        setPromoFlyers([]);
        handleCreateNewFlyer();
      } else if (selectedFlyerId === flyerId) {
        handleSelectFlyer(remaining[0]);
      }
      setFlyerNotice('Flyer deleted.');
    } catch (err) {
      setFlyerError(err instanceof Error ? err.message : 'Failed to delete flyer.');
    } finally {
      setFlyerSaving(false);
    }
  };

  const handleDownloadFlyerPng = () => {
    if (!flyerPreviewUrl) return;
    const link = document.createElement('a');
    link.href = flyerPreviewUrl;
    link.download = `intech-${selectedFlyerId}.png`;
    link.click();
  };

  const formattedFlyerCopy = `${flyerTitle.trim()}\n\n${flyerBody.trim()}\n\n${
    flyerCtaLabel ? `${flyerCtaLabel.trim()} · ` : ''
  }Intech Digital Academy${
    typeof window !== 'undefined' ? ` — ${window.location.origin}` : ''
  }`;

  const handleCopyFlyerText = async () => {
    try {
      await navigator.clipboard.writeText(formattedFlyerCopy);
      setFlyerCopied(true);
      setTimeout(() => setFlyerCopied(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  const publishedFlyersCount = promoFlyers.filter((f) => f.isPublished).length;

  return (
    <div className="space-y-8">
      {/* Header & Controls */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span className="font-semibold text-emerald-600 dark:text-emerald-400 inline-flex items-center gap-1">
              <Shield className="w-3.5 h-3.5" />
              Admin Console
            </span>
            <span aria-hidden="true">·</span>
            <span>{adminEmail}</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold font-display">
            Academy Growth, Students &amp; Test Analytics
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Live roster of enrolled students, test performance, class YouTube videos, sign-up velocity, and traffic insights.
          </p>
        </div>

        <button
          type="button"
          onClick={handleExportCsv}
          disabled={mergedStudents.length === 0}
          className="min-h-10 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] text-xs font-semibold hover:border-emerald-500/60 transition-colors flex items-center gap-2 disabled:opacity-50"
        >
          <Download className="w-3.5 h-3.5 text-emerald-500" />
          <span>Export Student Roster (CSV)</span>
        </button>
      </div>

      {/* Listener Diagnostics Banner (if any Firestore collection failed) */}
      {listenerErrors.length > 0 && (
        <div
          role="alert"
          className="rounded-xl border border-amber-500/50 bg-amber-500/10 p-4 text-xs text-amber-800 dark:text-amber-200 flex items-start gap-2.5"
        >
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-500" />
          <div className="space-y-1">
            <p className="font-bold">Some student records could not load:</p>
            <ul className="list-disc pl-4 space-y-0.5">
              {listenerErrors.map((errText) => (
                <li key={errText}>{errText}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Sub-navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
        {[
          { id: 'overview', label: 'Overview & Growth', icon: TrendingUp },
          {
            id: 'students',
            label: `Students & Courses (${mergedStudents.length})`,
            icon: Users,
          },
          {
            id: 'scores',
            label: `Test Scores (${studentAttempts.length})`,
            icon: Award,
          },
          {
            id: 'videos',
            label: `Class Videos (${postedVideosCount})`,
            icon: PlaySquare,
          },
          {
            id: 'flyers',
            label: `Promotions & Flyers (${promoFlyers.length})`,
            icon: Megaphone,
          },
          { id: 'traffic', label: 'Traffic & Config', icon: BarChart3 },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = sectionTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSectionTab(tab.id as AdminSectionTab)}
              className={`min-h-10 px-4 py-2 rounded-xl text-xs font-semibold transition-colors flex items-center gap-2 tabular-nums ${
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

      {/* Top 4 KPI Summary Strip */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-5 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Total Students</span>
            <Users className="w-4 h-4 text-emerald-500" />
          </div>
          <p className="text-2xl font-bold font-display tabular-nums">
            {loadingData ? '—' : mergedStudents.length.toLocaleString()}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
              +{analytics.signups7d}
            </span>{' '}
            new in 7d · {analytics.signupDelta.label}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-5 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Traffic Visits (7d)</span>
            <Activity className="w-4 h-4 text-emerald-500" />
          </div>
          <p className="text-2xl font-bold font-display tabular-nums">
            {loadingData ? '—' : analytics.visits7d.toLocaleString()}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {analytics.visitDelta.label} · {analytics.totalTrackedVisits.toLocaleString()} total
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-5 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Active Learners (7d)</span>
            <BookOpen className="w-4 h-4 text-emerald-500" />
          </div>
          <p className="text-2xl font-bold font-display tabular-nums">
            {loadingData ? '—' : analytics.active7d.toLocaleString()}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {analytics.activeDelta.label}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-5 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Tests Completed</span>
            <GraduationCap className="w-4 h-4 text-emerald-500" />
          </div>
          <p className="text-2xl font-bold font-display tabular-nums">
            {loadingData ? '—' : studentAttempts.length.toLocaleString()}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            Avg {analytics.avgTestScore}% · {analytics.passRate}% pass rate
          </p>
        </div>
      </section>

      {/* TAB 1: OVERVIEW & GROWTH */}
      {sectionTab === 'overview' && (
        <div className="space-y-6">
          {/* Growth Verdict Banner */}
          <section
            className={`rounded-2xl border p-6 flex flex-wrap items-start justify-between gap-5 ${
              analytics.verdict === 'growing'
                ? 'border-emerald-500/50 bg-emerald-500/10'
                : analytics.verdict === 'declining'
                ? 'border-amber-500/50 bg-amber-500/10'
                : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F]'
            }`}
          >
            <div className="flex items-start gap-3.5 max-w-3xl">
              <div className="w-10 h-10 rounded-xl bg-white/80 dark:bg-[#080D0B] border border-slate-200 dark:border-slate-800 flex items-center justify-center shrink-0">
                {analytics.verdict === 'growing' ? (
                  <TrendingUp className="w-5 h-5 text-emerald-500" />
                ) : analytics.verdict === 'declining' ? (
                  <TrendingDown className="w-5 h-5 text-amber-500" />
                ) : (
                  <Minus className="w-5 h-5 text-slate-400" />
                )}
              </div>
              <div className="space-y-1">
                <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                  Growth Verdict (Last 7 Days vs Prior 7 Days)
                </p>
                <h2 className="text-lg md:text-xl font-bold font-display">
                  {analytics.verdictHeadline}
                </h2>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {analytics.verdictDetail}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full lg:w-auto">
              {[
                { label: 'Sign-ups', cur: analytics.signups7d, prev: analytics.signupsPrev7d },
                { label: 'Visits', cur: analytics.visits7d, prev: analytics.visitsPrev7d },
                { label: 'Active', cur: analytics.active7d, prev: analytics.activePrev7d },
                { label: 'Tests', cur: analytics.tests7d, prev: analytics.testsPrev7d },
              ].map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white/80 dark:bg-[#080D0B] px-3.5 py-2.5 text-xs tabular-nums"
                >
                  <p className="text-slate-500 dark:text-slate-400">{m.label}</p>
                  <p className="font-bold text-sm mt-0.5">
                    {m.cur}{' '}
                    <span className="font-normal text-slate-400">vs {m.prev}</span>
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 14-Day Traffic & Sign-ups Chart */}
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-bold font-display">
                  14-Day Student Traffic &amp; New Sign-Ups
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Daily learner visits compared against new sign-ups over the past two weeks.
                </p>
              </div>
              <div className="flex items-center gap-4 text-xs text-slate-600 dark:text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500 inline-block" />
                  Visits
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-sky-500 inline-block" />
                  New Sign-Ups
                </span>
              </div>
            </div>

            <div className="grid grid-cols-14 gap-1.5 sm:gap-2 items-end h-44 pt-4 border-b border-slate-200 dark:border-slate-800 pb-2">
              {analytics.dailyBuckets.map((day) => {
                const visitHeight =
                  day.visits > 0
                    ? Math.max(10, Math.round((day.visits / analytics.maxDailyVisits) * 100))
                    : 4;
                const signupHeight =
                  day.signups > 0
                    ? Math.max(12, Math.round((day.signups / analytics.maxDailySignups) * 100))
                    : 4;
                return (
                  <div
                    key={day.key}
                    title={`${day.label}: ${day.visits} visits, ${day.signups} sign-ups, ${day.tests} tests`}
                    className="flex flex-col items-center justify-end h-full gap-1 group"
                  >
                    <div className="w-full flex items-end justify-center gap-0.5 flex-1">
                      <div
                        style={{ height: `${visitHeight}%` }}
                        className={`w-1/2 max-w-[14px] rounded-t transition-all ${
                          day.visits > 0
                            ? 'bg-emerald-500'
                            : 'bg-slate-200 dark:bg-slate-800'
                        }`}
                      />
                      <div
                        style={{ height: `${signupHeight}%` }}
                        className={`w-1/2 max-w-[14px] rounded-t transition-all ${
                          day.signups > 0
                            ? 'bg-sky-500'
                            : 'bg-slate-200 dark:bg-slate-800/70'
                        }`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="grid grid-cols-7 sm:grid-cols-14 gap-1 text-[10px] text-slate-500 dark:text-slate-400 text-center tabular-nums">
              {analytics.dailyBuckets.map((day, idx) => (
                <span key={day.key} className={idx % 2 === 1 ? 'hidden sm:inline' : ''}>
                  {day.label}
                </span>
              ))}
            </div>
          </section>

          {/* Courses Currently Taken + Course 01 Module Pass Rates */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold font-display">
                  Courses &amp; Modules Presently Taken
                </h2>
                <span className="text-xs text-slate-500 tabular-nums">
                  {mergedStudents.length} learners
                </span>
              </div>

              {analytics.activeCoursesBreakdown.length === 0 ? (
                <p className="text-sm text-slate-500 py-8 text-center">
                  Active course enrollments appear as students sign in and open lessons.
                </p>
              ) : (
                <div className="space-y-3">
                  {analytics.activeCoursesBreakdown.map((item) => {
                    const pct = Math.max(
                      6,
                      Math.round((item.count / Math.max(1, mergedStudents.length)) * 100)
                    );
                    return (
                      <div key={item.name} className="space-y-1">
                        <div className="flex items-center justify-between text-xs gap-3">
                          <span className="font-medium text-slate-700 dark:text-slate-200 truncate">
                            {item.name}
                          </span>
                          <span className="text-slate-500 dark:text-slate-400 tabular-nums shrink-0">
                            {item.count} student{item.count === 1 ? '' : 's'}
                          </span>
                        </div>
                        <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                          <div
                            style={{ width: `${pct}%` }}
                            className="h-full rounded-full bg-emerald-500"
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>

            <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold font-display">
                  Module Test Performance
                </h2>
                <span className="text-xs text-slate-500 tabular-nums">
                  {studentAttempts.length} submissions
                </span>
              </div>

              {analytics.modulePerformance.length === 0 ? (
                <p className="text-sm text-slate-500 py-8 text-center">
                  Module averages and pass rates appear after students submit tests.
                </p>
              ) : (
                <div className="divide-y divide-slate-200 dark:divide-slate-800/80">
                  {analytics.modulePerformance.map((mod) => (
                    <div
                      key={mod.moduleTitle}
                      className="py-3 flex items-center justify-between gap-4 text-xs"
                    >
                      <div className="min-w-0">
                        <p className="font-semibold text-slate-900 dark:text-slate-100 truncate">
                          {mod.moduleTitle}
                        </p>
                        <p className="text-slate-500 dark:text-slate-400 tabular-nums">
                          {mod.attempts} attempt{mod.attempts === 1 ? '' : 's'}
                        </p>
                      </div>
                      <div className="text-right shrink-0 tabular-nums">
                        <p className="font-bold text-emerald-600 dark:text-emerald-400">
                          {mod.avgPct}% avg
                        </p>
                        <p className="text-slate-500 dark:text-slate-400">
                          {mod.passRate}% pass rate
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>

          {/* Recent Signed-Up Students Preview */}
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-bold font-display">
                  Recent Signed-Up Students
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Every learner who signed up with Google or Email appears here automatically.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSectionTab('students')}
                className="min-h-9 px-3.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 text-xs font-semibold hover:border-emerald-500/60 transition-colors"
              >
                View all ({mergedStudents.length})
              </button>
            </div>

            {mergedStudents.length === 0 ? (
              <p className="text-sm text-slate-500 py-6 text-center">
                No signed-up students recorded yet.
              </p>
            ) : (
              <div className="divide-y divide-slate-200 dark:divide-slate-800/80">
                {mergedStudents.slice(0, 6).map((s) => (
                  <div
                    key={s.uid}
                    className="py-3 flex flex-wrap items-center justify-between gap-3 text-xs"
                  >
                    <div className="min-w-0">
                      <p className="font-semibold text-slate-900 dark:text-slate-100 truncate">
                        {s.displayName}{' '}
                        <span className="font-normal text-slate-500 dark:text-slate-400">
                          {s.username ? `(@${s.username})` : ''}
                        </span>
                      </p>
                      <p className="text-slate-500 dark:text-slate-400 truncate">
                        {s.email || 'No email'} · {s.currentCourseCode} ({s.currentModuleTitle})
                      </p>
                    </div>
                    <div className="text-right tabular-nums shrink-0">
                      <p className="font-semibold text-emerald-600 dark:text-emerald-400">
                        {s.latestScorePct !== null ? `${s.latestScorePct}% latest` : 'Joined'}
                      </p>
                      <p className="text-slate-400">
                        {formatRelativeTime(s.lastActiveAtMs || s.joinedAtMs, nowMs)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      )}

      {/* TAB 2: ALL STUDENTS & COURSES */}
      {sectionTab === 'students' && (
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="relative flex-1 min-w-[240px] max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={studentSearch}
                onChange={(e) => setStudentSearch(e.target.value)}
                placeholder="Search student name, email, @username, or course..."
                className="w-full min-h-10 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] pl-9 pr-3.5 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              {[
                { id: 'all', label: 'All Students' },
                { id: 'new7d', label: 'New (7d)' },
                { id: 'active7d', label: 'Active (7d)' },
                { id: 'tested', label: 'With Test Scores' },
              ].map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setStudentFilter(f.id as StudentFilter)}
                  className={`min-h-9 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    studentFilter === f.id
                      ? 'bg-emerald-500 text-slate-950'
                      : 'border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-emerald-500/50'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {filteredStudents.length === 0 ? (
            <p className="text-sm text-slate-500 py-10 text-center">
              {mergedStudents.length === 0
                ? 'No signed-in students recorded yet. Students appear automatically when they sign in, browse courses, or submit tests.'
                : 'No students match your current search or filter.'}
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                    <th className="py-3 pr-4 font-semibold">Student</th>
                    <th className="py-3 pr-4 font-semibold">Joined</th>
                    <th className="py-3 pr-4 font-semibold">Presently Taking</th>
                    <th className="py-3 pr-4 font-semibold">Track · Streak</th>
                    <th className="py-3 pr-4 font-semibold">Tests &amp; Scores</th>
                    <th className="py-3 font-semibold text-right">Last Active</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/80 dark:divide-slate-800/80">
                  {filteredStudents.map((student) => {
                    const isExpanded = expandedUid === student.uid;
                    return (
                      <Fragment key={student.uid}>
                        <tr
                          onClick={() =>
                            setExpandedUid((prev) =>
                              prev === student.uid ? null : student.uid
                            )
                          }
                          className="cursor-pointer hover:bg-slate-50 dark:hover:bg-[#080D0B]/80 transition-colors"
                        >
                          <td className="py-3.5 pr-4 align-top">
                            <div className="flex items-start gap-2">
                              {isExpanded ? (
                                <ChevronDown className="w-3.5 h-3.5 text-emerald-500 mt-0.5 shrink-0" />
                              ) : (
                                <ChevronRight className="w-3.5 h-3.5 text-slate-400 mt-0.5 shrink-0" />
                              )}
                              <div>
                                <p className="font-semibold text-slate-900 dark:text-slate-100">
                                  {student.displayName}
                                </p>
                                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                                  {student.username ? `@${student.username}` : 'Handle pending'} ·{' '}
                                  {student.email || 'No email'}
                                </p>
                              </div>
                            </div>
                          </td>
                          <td className="py-3.5 pr-4 align-top tabular-nums text-slate-600 dark:text-slate-300 whitespace-nowrap">
                            {formatDateShort(student.joinedAtMs)}
                          </td>
                          <td className="py-3.5 pr-4 align-top">
                            <p className="font-semibold text-slate-800 dark:text-slate-200">
                              {student.currentCourseTitle}
                            </p>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400">
                              {student.currentModuleTitle}
                            </p>
                          </td>
                          <td className="py-3.5 pr-4 align-top tabular-nums">
                            <p className="text-slate-700 dark:text-slate-300">
                              {TRACK_LABELS[student.activeTrack]}
                            </p>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400">
                              {student.currentStreak}d streak · {student.xp.toLocaleString()} XP
                            </p>
                          </td>
                          <td className="py-3.5 pr-4 align-top tabular-nums">
                            {student.testsCount > 0 ? (
                              <>
                                <p className="font-semibold text-emerald-600 dark:text-emerald-400">
                                  {student.latestScorePct !== null
                                    ? `${student.latestScorePct}% latest`
                                    : `${student.testsCount} taken`}
                                  {student.avgScorePct !== null &&
                                    ` · ${student.avgScorePct}% avg`}
                                </p>
                                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                                  {student.testsCount} attempt{student.testsCount === 1 ? '' : 's'}
                                </p>
                              </>
                            ) : (
                              <span className="text-slate-400">No tests yet</span>
                            )}
                          </td>
                          <td className="py-3.5 align-top text-right tabular-nums text-slate-500 dark:text-slate-400 whitespace-nowrap">
                            {formatRelativeTime(student.lastActiveAtMs, nowMs)}
                          </td>
                        </tr>

                        {isExpanded && (
                          <tr
                            key={`${student.uid}-details`}
                            className="bg-slate-50/70 dark:bg-[#080D0B]"
                          >
                            <td colSpan={6} className="p-4 space-y-3">
                              <div className="flex flex-wrap items-center gap-4 text-xs">
                                <span className="font-semibold text-slate-700 dark:text-slate-200">
                                  Enrolled Courses:
                                </span>
                                <span className="text-slate-600 dark:text-slate-400">
                                  {student.enrolledCourses.join(' · ')}
                                </span>
                              </div>

                              {student.attempts.length === 0 ? (
                                <p className="text-xs text-slate-500">
                                  This student has not submitted any module tests yet.
                                </p>
                              ) : (
                                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] divide-y divide-slate-200/80 dark:divide-slate-800/80">
                                  {student.attempts.map((att) => (
                                    <div
                                      key={att.attemptId}
                                      className="px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs tabular-nums"
                                    >
                                      <div>
                                        <span className="font-semibold text-slate-800 dark:text-slate-200">
                                          {att.moduleTitle}
                                        </span>{' '}
                                        <span className="text-slate-500">
                                          · {att.setId === 'setA' ? 'Set A' : 'Set B'} ·{' '}
                                          {att.mode === 'exam' ? 'Graded Test' : 'Practice'}
                                        </span>
                                      </div>
                                      <div className="flex items-center gap-3">
                                        <span
                                          className={`font-semibold ${
                                            att.passed
                                              ? 'text-emerald-600 dark:text-emerald-400'
                                              : 'text-amber-600 dark:text-amber-400'
                                          }`}
                                        >
                                          {att.score}/{att.total} ({att.percentage}%) ·{' '}
                                          {att.passed ? 'Passed' : 'Needs Review'}
                                        </span>
                                        <span className="text-slate-400">
                                          {formatDateTimeShort(toMillis(att.submittedAt))}
                                        </span>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </td>
                          </tr>
                        )}
                      </Fragment>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}

      {/* TAB 3: TEST SCORES LOG */}
      {sectionTab === 'scores' && (
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            <div className="relative lg:col-span-2">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={scoreSearch}
                onChange={(e) => setScoreSearch(e.target.value)}
                placeholder="Search student or module..."
                className="w-full min-h-10 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] pl-9 pr-3.5 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <select
              value={moduleFilter}
              onChange={(e) => setModuleFilter(e.target.value)}
              aria-label="Filter by module"
              className="min-h-10 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] px-3 text-xs"
            >
              <option value="all">All Modules</option>
              {moduleFilterOptions.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>

            <select
              value={`${setFilter}:${modeFilter}`}
              onChange={(e) => {
                const [nextSet, nextMode] = e.target.value.split(':') as [
                  'all' | 'setA' | 'setB',
                  'all' | 'exam' | 'practice'
                ];
                setSetFilter(nextSet);
                setModeFilter(nextMode);
              }}
              aria-label="Filter by set and mode"
              className="min-h-10 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] px-3 text-xs"
            >
              <option value="all:all">All Sets &amp; Modes</option>
              <option value="all:exam">Graded Tests Only</option>
              <option value="all:practice">Practice Runs Only</option>
              <option value="setA:all">Set A Only</option>
              <option value="setB:all">Set B Only</option>
            </select>

            <select
              value={outcomeFilter}
              onChange={(e) =>
                setOutcomeFilter(e.target.value as 'all' | 'passed' | 'review')
              }
              aria-label="Filter by outcome"
              className="min-h-10 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] px-3 text-xs"
            >
              <option value="all">All Outcomes</option>
              <option value="passed">Passed (&gt;= 70%)</option>
              <option value="review">Needs Review (&lt; 70%)</option>
            </select>
          </div>

          {filteredAttempts.length === 0 ? (
            <p className="text-sm text-slate-500 py-10 text-center">
              {studentAttempts.length === 0
                ? 'No test submissions recorded yet. Graded tests and completed 50-question practice sets appear here automatically.'
                : 'No test attempts match the selected filters.'}
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                    <th className="py-3 pr-4 font-semibold">Student</th>
                    <th className="py-3 pr-4 font-semibold">Course &amp; Module</th>
                    <th className="py-3 pr-4 font-semibold">Set · Mode</th>
                    <th className="py-3 pr-4 font-semibold">Score</th>
                    <th className="py-3 pr-4 font-semibold">Status</th>
                    <th className="py-3 font-semibold text-right">Submitted</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/80 dark:divide-slate-800/80">
                  {filteredAttempts.map((att) => (
                    <tr key={att.attemptId}>
                      <td className="py-3 pr-4">
                        <p className="font-semibold text-slate-900 dark:text-slate-100">
                          {att.studentName}
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                          {att.username ? `@${att.username}` : att.studentEmail || att.uid}
                        </p>
                      </td>
                      <td className="py-3 pr-4">
                        <p className="font-medium text-slate-800 dark:text-slate-200">
                          {att.moduleTitle}
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                          {att.courseCode} · {att.courseTitle}
                        </p>
                      </td>
                      <td className="py-3 pr-4 text-slate-600 dark:text-slate-300 whitespace-nowrap">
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
                      <td className="py-3 text-right tabular-nums text-slate-500 dark:text-slate-400 whitespace-nowrap">
                        {formatDateTimeShort(toMillis(att.submittedAt))}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}

      {/* TAB 4: CLASS VIDEOS (YOUTUBE LINKS PER MODULE) */}
      {sectionTab === 'videos' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <form
            onSubmit={handleSaveClassVideo}
            className="lg:col-span-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-6 space-y-4"
          >
            <div className="space-y-1">
              <h2 className="text-base font-bold font-display flex items-center gap-2">
                <PlaySquare className="w-4 h-4 text-emerald-500" />
                <span>Attach YouTube Video to a Class Module</span>
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Paste any YouTube video URL (`youtube.com/watch?v=...`, `youtu.be/...`, or Shorts). Signed-in students see the embedded video inside that class automatically.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Course
                </label>
                <select
                  value={selectedVideoCourse.id}
                  onChange={(e) => {
                    const nextCourse =
                      COURSES_CATALOG.find((c) => c.id === e.target.value) ?? COURSES_CATALOG[0];
                    handleSelectVideoModule(nextCourse.id, nextCourse.modules[0].id);
                  }}
                  className="w-full min-h-11 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] px-3 text-xs font-semibold"
                >
                  {COURSES_CATALOG.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.code} · {c.shortTitle}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Module
                </label>
                <select
                  value={selectedVideoModule.id}
                  onChange={(e) =>
                    handleSelectVideoModule(selectedVideoCourse.id, e.target.value)
                  }
                  className="w-full min-h-11 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] px-3 text-xs font-semibold"
                >
                  {selectedVideoCourse.modules.map((m) => (
                    <option key={m.id} value={m.id}>
                      Module {m.romanNumeral} · {m.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                YouTube Video Link
              </label>
              <input
                type="url"
                required
                maxLength={300}
                value={videoUrlInput}
                onChange={(e) => setVideoUrlInput(e.target.value)}
                placeholder="https://www.youtube.com/watch?v=..."
                className="w-full min-h-11 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] px-3.5 text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Class Video Title (optional)
              </label>
              <input
                type="text"
                maxLength={140}
                value={videoTitleInput}
                onChange={(e) => setVideoTitleInput(e.target.value)}
                placeholder={`${selectedVideoModule.title} — Video Lesson`}
                className="w-full min-h-11 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] px-3.5 text-sm"
              />
            </div>

            {liveVideoPreviewUrl && (
              <div className="space-y-1.5">
                <p className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                  Live Video Preview
                </p>
                <div className="aspect-video w-full rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-black">
                  <iframe
                    src={liveVideoPreviewUrl}
                    title="YouTube video preview"
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                </div>
              </div>
            )}

            {videoError && (
              <p className="text-xs text-rose-500 font-semibold">{videoError}</p>
            )}
            {videoNotice && (
              <p className="text-xs text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5 font-semibold">
                <CheckCircle2 className="w-4 h-4" />
                <span>{videoNotice}</span>
              </p>
            )}

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="submit"
                disabled={videoSaving}
                className="min-h-11 px-5 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-sm hover:bg-emerald-400 flex items-center gap-2 disabled:opacity-60"
              >
                <Save className="w-4 h-4" />
                <span>{videoSaving ? 'Saving...' : 'Save Class Video'}</span>
              </button>

              {moduleVideos[selectedVideoModule.id] && (
                <button
                  type="button"
                  disabled={videoSaving}
                  onClick={() => handleDeleteClassVideo(selectedVideoModule.id)}
                  className="min-h-11 px-4 py-2.5 rounded-xl border border-rose-500/40 bg-rose-500/10 text-rose-600 dark:text-rose-300 font-semibold text-xs hover:bg-rose-500/20 flex items-center gap-1.5"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Remove Video</span>
                </button>
              )}
            </div>
          </form>

          <section className="lg:col-span-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold font-display">
                All Modules Video Status
              </h2>
              <span className="text-xs text-slate-500 tabular-nums">
                {postedVideosCount} linked
              </span>
            </div>

            <div className="divide-y divide-slate-200 dark:divide-slate-800/80 max-h-[540px] overflow-y-auto">
              {COURSES_CATALOG.flatMap((course) =>
                course.modules.map((mod) => {
                  const posted = moduleVideos[mod.id];
                  const isEditing = mod.id === selectedVideoModule.id;
                  return (
                    <div
                      key={mod.id}
                      className={`py-3 px-2 rounded-lg flex flex-wrap items-center justify-between gap-3 text-xs ${
                        isEditing ? 'bg-emerald-500/5' : ''
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold text-slate-900 dark:text-slate-100 truncate">
                          {course.code} · Mod {mod.romanNumeral}: {mod.title}
                        </p>
                        {posted ? (
                          <p className="text-[11px] text-emerald-600 dark:text-emerald-400 truncate">
                            {posted.videoTitle || posted.youtubeUrl}
                          </p>
                        ) : (
                          <p className="text-[11px] text-slate-400">
                            No YouTube link posted yet
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {posted && (
                          <a
                            href={posted.youtubeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open YouTube video for ${mod.title}`}
                            className="min-h-9 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-emerald-500/60 inline-flex items-center gap-1"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={() => handleSelectVideoModule(course.id, mod.id)}
                          className="min-h-9 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] font-semibold hover:border-emerald-500/60 transition-colors"
                        >
                          {posted ? 'Edit Link' : 'Add Link'}
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </section>
        </div>
      )}

      {/* TAB 5: PROMOTIONS & FLYERS CMS */}
      {sectionTab === 'flyers' && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-5 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <h2 className="text-base font-bold font-display flex items-center gap-2">
                <Megaphone className="w-4 h-4 text-emerald-500" />
                <span>2027 Promotions &amp; Social Media Flyers</span>
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Manage campaign copy stored in Firestore ({publishedFlyersCount} live on site), edit text anytime, or export crisp 1080×1080 PNG flyers for WhatsApp and social media.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={flyerSaving}
                onClick={handleRestoreDefaultFlyers}
                className="min-h-10 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] text-xs font-semibold hover:border-emerald-500/60 transition-colors flex items-center gap-1.5 disabled:opacity-50"
              >
                <RefreshCw className="w-3.5 h-3.5 text-emerald-500" />
                <span>Sync 2027 Flyers to Cloud</span>
              </button>

              <button
                type="button"
                onClick={handleCreateNewFlyer}
                className="min-h-10 px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 text-xs font-bold hover:bg-emerald-400 transition-colors flex items-center gap-1.5"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>New Flyer</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Column: Campaign Flyers Roster */}
            <section className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold font-display">
                  Saved Campaigns ({promoFlyers.length})
                </h3>
                <span className="text-[11px] text-slate-500 tabular-nums">
                  {publishedFlyersCount} published
                </span>
              </div>

              {promoFlyers.length === 0 ? (
                <p className="text-xs text-slate-500 py-8 text-center">
                  No flyers yet. Click &quot;Sync 2027 Flyers to Cloud&quot; or &quot;New Flyer&quot;.
                </p>
              ) : (
                <div className="divide-y divide-slate-200 dark:divide-slate-800/80 max-h-[640px] overflow-y-auto">
                  {promoFlyers.map((flyer) => {
                    const isSelected = flyer.flyerId === selectedFlyerId;
                    return (
                      <button
                        key={flyer.flyerId}
                        type="button"
                        onClick={() => handleSelectFlyer(flyer)}
                        className={`w-full text-left py-3 px-3 rounded-xl transition-colors flex items-start gap-3 ${
                          isSelected
                            ? 'bg-emerald-500/10 border border-emerald-500/40'
                            : 'hover:bg-slate-50 dark:hover:bg-slate-900/50'
                        }`}
                      >
                        <img
                          src={resolveFlyerImageSrc(flyer.imageUrl)}
                          alt={flyer.title}
                          className="w-12 h-12 rounded-lg object-cover shrink-0 border border-slate-200 dark:border-slate-800"
                        />
                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="flex items-center justify-between gap-2 text-[11px]">
                            <span className="font-semibold text-emerald-600 dark:text-emerald-400 truncate">
                              {flyer.kicker || 'Campaign'}
                            </span>
                            <span
                              className={`inline-flex items-center gap-1 font-semibold shrink-0 ${
                                flyer.isPublished
                                  ? 'text-emerald-600 dark:text-emerald-400'
                                  : 'text-slate-400'
                              }`}
                            >
                              {flyer.isPublished ? (
                                <>
                                  <Eye className="w-3 h-3" />
                                  <span>Live</span>
                                </>
                              ) : (
                                <>
                                  <EyeOff className="w-3 h-3" />
                                  <span>Draft</span>
                                </>
                              )}
                            </span>
                          </div>
                          <p className="text-sm font-bold text-slate-900 dark:text-slate-100 leading-snug truncate">
                            {flyer.title}
                          </p>
                          <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                            {flyer.body}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </section>

            {/* Right Column: Live Canvas Flyer Preview + Editor */}
            <div className="lg:col-span-7 space-y-6">
              <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-5 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-sm font-bold font-display">
                    Live Flyer Preview (1080 × 1080 PNG)
                  </h3>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={handleDownloadFlyerPng}
                      disabled={!flyerPreviewUrl}
                      className="min-h-10 px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs hover:bg-emerald-400 transition-colors flex items-center gap-1.5 disabled:opacity-50"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download PNG</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleCopyFlyerText}
                      className="min-h-10 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] text-xs font-semibold hover:border-emerald-500/60 transition-colors flex items-center gap-1.5"
                    >
                      {flyerCopied ? (
                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      <span>{flyerCopied ? 'Copied' : 'Copy Copy'}</span>
                    </button>

                    <a
                      href={`https://wa.me/?text=${encodeURIComponent(formattedFlyerCopy)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-10 px-3.5 py-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-xs font-semibold hover:bg-emerald-500/20 transition-colors inline-flex items-center gap-1.5"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>

                <canvas ref={flyerCanvasRef} className="hidden" />
                <div className="max-w-md mx-auto">
                  {flyerPreviewUrl ? (
                    <img
                      src={flyerPreviewUrl}
                      alt={`Flyer preview for ${flyerTitle}`}
                      className="w-full aspect-square rounded-xl border border-slate-200 dark:border-slate-800 object-cover shadow-lg"
                    />
                  ) : (
                    <div className="w-full aspect-square rounded-xl bg-slate-100 dark:bg-slate-900 flex items-center justify-center text-xs text-slate-500">
                      Rendering flyer preview...
                    </div>
                  )}
                </div>
              </section>

              <form
                onSubmit={handleSaveFlyer}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-5 sm:p-6 space-y-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-sm font-bold font-display">Edit Flyer Copy &amp; Style</h3>
                  <label className="inline-flex items-center gap-2 text-xs font-semibold cursor-pointer">
                    <input
                      type="checkbox"
                      checked={flyerPublished}
                      onChange={(e) => setFlyerPublished(e.target.checked)}
                      className="w-4 h-4 accent-emerald-500 rounded"
                    />
                    <span>Publish on Academy Site</span>
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Kicker Label
                    </label>
                    <input
                      type="text"
                      maxLength={80}
                      value={flyerKicker}
                      onChange={(e) => setFlyerKicker(e.target.value)}
                      placeholder="2027 Enrollment"
                      className="w-full min-h-11 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] px-3.5 text-sm"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Visual Theme
                    </label>
                    <select
                      value={flyerTheme}
                      onChange={(e) => setFlyerTheme(e.target.value as FlyerTheme)}
                      className="w-full min-h-11 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] px-3 text-sm font-medium"
                    >
                      {FLYER_THEMES.map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Flyer Artwork Image
                  </label>
                  <select
                    value={flyerImageUrl}
                    onChange={(e) => setFlyerImageUrl(e.target.value)}
                    className="w-full min-h-11 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] px-3 text-sm font-medium"
                  >
                    {FLYER_IMAGE_OPTIONS.map((opt) => (
                      <option key={opt.key} value={opt.key}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Flyer Headline
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={120}
                    value={flyerTitle}
                    onChange={(e) => setFlyerTitle(e.target.value)}
                    className="w-full min-h-11 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] px-3.5 text-sm"
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                    <label className="font-semibold">Flyer Body Copy</label>
                    <span className="tabular-nums">{flyerBody.length}/2500</span>
                  </div>
                  <textarea
                    rows={8}
                    required
                    maxLength={2500}
                    value={flyerBody}
                    onChange={(e) => setFlyerBody(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] p-3.5 text-sm leading-relaxed"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Call-to-Action Footer Label
                    </label>
                    <input
                      type="text"
                      maxLength={60}
                      value={flyerCtaLabel}
                      onChange={(e) => setFlyerCtaLabel(e.target.value)}
                      placeholder="Start Learning"
                      className="w-full min-h-11 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] px-3.5 text-sm"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Display Order
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={1000}
                      value={flyerSortOrder}
                      onChange={(e) => setFlyerSortOrder(Number(e.target.value))}
                      className="w-full min-h-11 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] px-3.5 text-sm tabular-nums"
                    />
                  </div>
                </div>

                {flyerError && (
                  <p className="text-xs text-rose-500 font-semibold">{flyerError}</p>
                )}
                {flyerNotice && (
                  <p className="text-xs text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5 font-semibold">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{flyerNotice}</span>
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <button
                    type="submit"
                    disabled={flyerSaving}
                    className="min-h-11 px-5 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-sm hover:bg-emerald-400 flex items-center gap-2 disabled:opacity-60"
                  >
                    <Save className="w-4 h-4" />
                    <span>{flyerSaving ? 'Saving...' : 'Save Flyer to Cloud'}</span>
                  </button>

                  {promoFlyers.some((f) => f.flyerId === selectedFlyerId) && (
                    <button
                      type="button"
                      disabled={flyerSaving}
                      onClick={() => handleDeleteFlyer(selectedFlyerId)}
                      className="min-h-11 px-4 py-2.5 rounded-xl border border-rose-500/40 bg-rose-500/10 text-rose-600 dark:text-rose-300 font-semibold text-xs hover:bg-rose-500/20 flex items-center gap-1.5"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete Flyer</span>
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* TAB 6: TRAFFIC & LIVE CONFIG */}
      {sectionTab === 'traffic' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-6">
            <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold font-display">
                  Traffic by Section
                </h2>
                <span className="text-xs text-slate-500 tabular-nums">
                  {analytics.totalTrackedVisits.toLocaleString()} student visits
                </span>
              </div>

              {analytics.routeBreakdown.length === 0 ? (
                <p className="text-sm text-slate-500 py-6 text-center">
                  Route breakdown appears as signed-in learners browse the academy.
                </p>
              ) : (
                <div className="space-y-3">
                  {analytics.routeBreakdown.map((route) => (
                    <div key={route.path} className="space-y-1">
                      <div className="flex items-center justify-between text-xs tabular-nums">
                        <span className="font-mono font-semibold text-slate-800 dark:text-slate-200">
                          {route.path}
                        </span>
                        <span className="text-slate-500 dark:text-slate-400">
                          {route.count} ({route.sharePct}%)
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                        <div
                          style={{ width: `${Math.max(4, route.sharePct)}%` }}
                          className="h-full rounded-full bg-emerald-500"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>

            <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold font-display flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-emerald-500" />
                  <span>Recent Authenticated Visits</span>
                </h2>
                <span className="text-xs text-slate-500 tabular-nums">
                  Latest {Math.min(40, studentVisits.length)}
                </span>
              </div>

              {studentVisits.length === 0 ? (
                <p className="text-sm text-slate-500 py-8 text-center">
                  Visitor logs appear as signed-in learners navigate the academy.
                </p>
              ) : (
                <div className="divide-y divide-slate-200 dark:divide-slate-800/80 max-h-80 overflow-y-auto">
                  {studentVisits.slice(0, 40).map((v) => {
                    const who = studentLookupByUid.get(v.uid);
                    return (
                      <div
                        key={v.visitId}
                        className="py-2.5 flex items-center justify-between gap-3 text-xs"
                      >
                        <div className="min-w-0">
                          <span className="font-mono font-semibold text-slate-700 dark:text-slate-200">
                            {v.path}
                          </span>
                          <span className="text-slate-400 mx-1.5">·</span>
                          <span className="text-slate-500 dark:text-slate-400 truncate">
                            {who
                              ? `${who.displayName}${who.username ? ` (@${who.username})` : ''}`
                              : v.uid.slice(0, 10)}
                          </span>
                        </div>
                        <span className="text-slate-400 tabular-nums shrink-0">
                          {formatRelativeTime(toMillis(v.visitedAt), nowMs)}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          </div>

          <form
            onSubmit={handleSaveConfig}
            className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-6 space-y-4 h-fit"
          >
            <h2 className="text-base font-bold font-display">
              Live Academy Configuration
            </h2>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Top Announcement Banner
              </label>
              <input
                type="text"
                maxLength={300}
                value={announcement}
                onChange={(e) => setAnnouncement(e.target.value)}
                className="w-full min-h-11 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] px-3.5 text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Official WhatsApp Community Invite URL
              </label>
              <input
                type="url"
                maxLength={300}
                value={whatsappUrl}
                onChange={(e) => setWhatsappUrl(e.target.value)}
                className="w-full min-h-11 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] px-3.5 text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Cohort Spotlight Title
              </label>
              <input
                type="text"
                maxLength={120}
                value={cohortBannerTitle}
                onChange={(e) => setCohortBannerTitle(e.target.value)}
                className="w-full min-h-11 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] px-3.5 text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Cohort Spotlight Subtitle
              </label>
              <textarea
                rows={2}
                maxLength={240}
                value={cohortBannerSubtitle}
                onChange={(e) => setCohortBannerSubtitle(e.target.value)}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] p-3 text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Active Learners Baseline
              </label>
              <input
                type="number"
                min={0}
                max={1000000}
                value={activeLearnersBaseline}
                onChange={(e) => setActiveLearnersBaseline(Number(e.target.value))}
                className="w-full min-h-11 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] px-3.5 text-sm tabular-nums"
              />
            </div>

            {savedNotice && (
              <p className="text-xs text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                <span>{savedNotice}</span>
              </p>
            )}

            <button
              type="submit"
              disabled={saving}
              className="min-h-11 px-5 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-semibold text-sm hover:bg-emerald-400 flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              <span>{saving ? 'Saving...' : 'Publish Config'}</span>
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
