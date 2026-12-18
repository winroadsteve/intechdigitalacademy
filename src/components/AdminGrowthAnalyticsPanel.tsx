import { useMemo, useState } from 'react';
import {
  Activity,
  ArrowUpRight,
  BarChart3,
  Check,
  Clock,
  Copy,
  CreditCard,
  Download,
  Globe,
  Link2,
  MapPin,
  Monitor,
  Smartphone,
  Tablet,
  Target,
  TrendingUp,
  UserCheck,
  Users,
} from 'lucide-react';
import { COURSES_CATALOG } from '../data/coursesCatalog';
import { formatNairaAmount } from '../data/coursePricing';
import type {
  CourseId,
  CoursePricingRuntimeItem,
  PaystackPaymentRecord,
  SiteVisitRecord,
  StudentStudyMetaRecord,
  TestAttemptRecord,
  TrafficChannel,
  TrafficDevice,
  TrafficEventType,
  TrafficLogRecord,
} from '../types/academy';

export type AnalyticsRangeKey = '7d' | '14d' | '30d' | '90d';
type ChartSeriesMode = 'traffic' | 'funnel' | 'revenue';

const DAY_MS = 24 * 60 * 60 * 1000;

export interface AnalyticsStudentSummary {
  uid: string;
  displayName: string;
  username: string;
  joinedAtMs: number;
  lastActiveAtMs: number;
  activeTrack: string;
  currentCourseCode: string;
  currentModuleTitle: string;
  amountPaidNaira: number;
}

export interface AnalyticsInquirySummary {
  id: string;
  referenceId: string;
  type: 'admission' | 'contact';
  fullName: string;
  campus: string;
  course: string;
  schedule: string;
  createdAt: string;
}

interface AdminGrowthAnalyticsPanelProps {
  mode: 'overview' | 'traffic';
  loading: boolean;
  nowMs: number;
  trafficLogs: TrafficLogRecord[];
  legacyVisits: SiteVisitRecord[];
  students: AnalyticsStudentSummary[];
  attempts: TestAttemptRecord[];
  inquiries: AnalyticsInquirySummary[];
  paystackTransactions: PaystackPaymentRecord[];
  studyMetaByUid: Record<string, StudentStudyMetaRecord>;
  coursePricingMap: Record<CourseId, CoursePricingRuntimeItem>;
  studentLookupByUid: Map<string, { displayName: string; username: string }>;
  onOpenStudentsTab?: () => void;
  onOpenPaystackTab?: () => void;
  onOpenInquiriesTab?: () => void;
}

interface DailyMetricBucket {
  dayKey: string;
  label: string;
  weekday: string;
  uniqueVisitors: number;
  returningVisitors: number;
  newVisitors: number;
  authVisitors: number;
  guestVisitors: number;
  pageViews: number;
  courseOpens: number;
  checkoutClicks: number;
  leads: number;
  signups: number;
  paidOrders: number;
  revenueNaira: number;
  tests: number;
  testsPassed: number;
}

const CHANNEL_LABELS: Record<TrafficChannel, string> = {
  direct: 'Direct / Typed Link',
  whatsapp: 'WhatsApp',
  google: 'Google Search',
  instagram: 'Instagram',
  facebook: 'Facebook',
  youtube: 'YouTube',
  x: 'X (Twitter)',
  linkedin: 'LinkedIn',
  utm: 'UTM Campaign',
  referral: 'Other Referral',
};

const EVENT_LABELS: Record<TrafficEventType, string> = {
  page_view: 'Page View',
  course_open: 'Opened Course',
  checkout_open: 'Clicked Enroll / Pay',
  inquiry_submit: 'Sent Inquiry',
  signup_complete: 'New Sign-Up',
};

const WEEKDAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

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
    if (typeof maybeTs.toMillis === 'function') return maybeTs.toMillis();
    if (typeof maybeTs.seconds === 'number') return maybeTs.seconds * 1000;
  }
  return 0;
}

function toDayKey(ms: number): string {
  const d = new Date(ms);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function formatDayShort(dayKey: string): { label: string; weekday: string } {
  const [yStr, mStr, dStr] = dayKey.split('-');
  const dt = new Date(Number(yStr), Number(mStr) - 1, Number(dStr), 12, 0, 0);
  return {
    label: new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' }).format(dt),
    weekday: WEEKDAY_NAMES[dt.getDay()] || '',
  };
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
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
  }).format(new Date(ms));
}

function escapeCsvCell(value: string | number): string {
  const str = String(value ?? '');
  if (/[",\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function resolveCourseLabel(courseId: string): string {
  if (!courseId) return '';
  const match = COURSES_CATALOG.find((c) => c.id === courseId || c.code.toLowerCase() === courseId.toLowerCase());
  return match ? `${match.code} · ${match.shortTitle}` : courseId;
}

export function AdminGrowthAnalyticsPanel({
  mode,
  loading,
  nowMs,
  trafficLogs,
  legacyVisits,
  students,
  attempts,
  inquiries,
  paystackTransactions,
  studyMetaByUid,
  coursePricingMap,
  studentLookupByUid,
  onOpenStudentsTab,
  onOpenPaystackTab,
  onOpenInquiriesTab,
}: AdminGrowthAnalyticsPanelProps) {
  const [range, setRange] = useState<AnalyticsRangeKey>('14d');
  const [chartSeries, setChartSeries] = useState<ChartSeriesMode>('traffic');
  const [inspectedDayKey, setInspectedDayKey] = useState<string>('');
  const [showAllDays, setShowAllDays] = useState(false);

  // UTM Link Builder State (shown in traffic mode)
  const [utmRoute, setUtmRoute] = useState('/courses');
  const [utmSourceInput, setUtmSourceInput] = useState('whatsapp');
  const [utmCampaignInput, setUtmCampaignInput] = useState('2027-cohort');
  const [utmCopied, setUtmCopied] = useState(false);

  const rangeDaysCount = range === '7d' ? 7 : range === '14d' ? 14 : range === '30d' ? 30 : 90;

  const computed = useMemo(() => {
    const todayKey = toDayKey(nowMs);
    const yesterdayKey = toDayKey(nowMs - DAY_MS);

    const orderedKeys: string[] = [];
    for (let offset = rangeDaysCount - 1; offset >= 0; offset--) {
      orderedKeys.push(toDayKey(nowMs - offset * DAY_MS));
    }
    const keySet = new Set(orderedKeys);
    const earliestDayKey = orderedKeys[0];

    interface MutableBucket {
      dayKey: string;
      visitorIds: Set<string>;
      returningVisitorIds: Set<string>;
      newVisitorIds: Set<string>;
      authVisitorIds: Set<string>;
      guestVisitorIds: Set<string>;
      trafficLogPageViews: number;
      legacyVisitorIds: Set<string>;
      legacyPageViews: number;
      courseOpens: number;
      checkoutClicks: number;
      loggedInquiries: number;
      apiInquiries: number;
      loggedSignups: number;
      accountSignups: number;
      paidOrders: number;
      revenueNaira: number;
      tests: number;
      testsPassed: number;
    }

    const bucketMap = new Map<string, MutableBucket>();
    for (const k of orderedKeys) {
      bucketMap.set(k, {
        dayKey: k,
        visitorIds: new Set(),
        returningVisitorIds: new Set(),
        newVisitorIds: new Set(),
        authVisitorIds: new Set(),
        guestVisitorIds: new Set(),
        trafficLogPageViews: 0,
        legacyVisitorIds: new Set(),
        legacyPageViews: 0,
        courseOpens: 0,
        checkoutClicks: 0,
        loggedInquiries: 0,
        apiInquiries: 0,
        loggedSignups: 0,
        accountSignups: 0,
        paidOrders: 0,
        revenueNaira: 0,
        tests: 0,
        testsPassed: 0,
      });
    }

    // Cross-range aggregates
    const rangeUniqueVisitorIds = new Set<string>();
    const rangeReturningVisitorIds = new Set<string>();
    const rangeGuestVisitorIds = new Set<string>();
    const rangeAuthVisitorIds = new Set<string>();

    const channelMap = new Map<
      TrafficChannel,
      { visitorIds: Set<string>; views: number; courseOpens: number; conversions: number }
    >();
    const campaignMap = new Map<
      string,
      { source: string; campaign: string; visitorIds: Set<string>; conversions: number }
    >();
    const deviceVisitorSets: Record<TrafficDevice, Set<string>> = {
      mobile: new Set(),
      tablet: new Set(),
      desktop: new Set(),
    };
    const routeStatsMap = new Map<string, { path: string; visitorIds: Set<string>; views: number }>();
    const courseFunnelMap = new Map<
      string,
      { opens: number; checkouts: number; paidOrders: number; revenueNaira: number }
    >();
    for (const c of COURSES_CATALOG) {
      courseFunnelMap.set(c.id, { opens: 0, checkouts: 0, paidOrders: 0, revenueNaira: 0 });
    }

    const hourCounts = new Array<number>(24).fill(0);
    const weekdayVisitors = Array.from({ length: 7 }, () => new Set<string>());

    let totalRangeCourseOpens = 0;
    let totalRangeCheckoutClicks = 0;
    const rangeOpenerVisitorIds = new Set<string>();
    const rangeIntentVisitorIds = new Set<string>();

    const cleanTrafficLogs = trafficLogs.filter((l) => !l.path?.startsWith('/admin'));

    for (const log of cleanTrafficLogs) {
      const ms = toMillis(log.createdAt);
      const dk = log.dayKey && /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(log.dayKey)
        ? log.dayKey
        : ms
          ? toDayKey(ms)
          : '';
      if (!dk || !keySet.has(dk)) continue;
      const bucket = bucketMap.get(dk);
      if (!bucket) continue;

      const visId = log.visitorId || log.sessionId || log.logId;

      if (log.eventType === 'page_view') {
        bucket.visitorIds.add(visId);
        bucket.trafficLogPageViews += 1;
        if (log.isReturning) {
          bucket.returningVisitorIds.add(visId);
          rangeReturningVisitorIds.add(visId);
        } else {
          bucket.newVisitorIds.add(visId);
        }
        if (log.isAuthenticated) {
          bucket.authVisitorIds.add(visId);
          rangeAuthVisitorIds.add(visId);
        } else {
          bucket.guestVisitorIds.add(visId);
          rangeGuestVisitorIds.add(visId);
        }

        rangeUniqueVisitorIds.add(visId);

        const dev: TrafficDevice =
          log.device === 'mobile' || log.device === 'tablet' ? log.device : 'desktop';
        deviceVisitorSets[dev].add(visId);

        const routeKey = log.path || '/';
        const routeCur = routeStatsMap.get(routeKey) ?? {
          path: routeKey,
          visitorIds: new Set<string>(),
          views: 0,
        };
        routeCur.visitorIds.add(visId);
        routeCur.views += 1;
        routeStatsMap.set(routeKey, routeCur);

        if (ms > 0) {
          const dt = new Date(ms);
          hourCounts[dt.getHours()] += 1;
          weekdayVisitors[dt.getDay()].add(`${dk}_${visId}`);
        }
      } else if (log.eventType === 'course_open') {
        bucket.courseOpens += 1;
        totalRangeCourseOpens += 1;
        rangeOpenerVisitorIds.add(visId);
        if (log.courseId) {
          const cf = courseFunnelMap.get(log.courseId);
          if (cf) cf.opens += 1;
        }
      } else if (log.eventType === 'checkout_open') {
        bucket.checkoutClicks += 1;
        totalRangeCheckoutClicks += 1;
        rangeIntentVisitorIds.add(visId);
        if (log.courseId) {
          const cf = courseFunnelMap.get(log.courseId);
          if (cf) cf.checkouts += 1;
        }
      } else if (log.eventType === 'inquiry_submit') {
        bucket.loggedInquiries += 1;
        rangeIntentVisitorIds.add(visId);
      } else if (log.eventType === 'signup_complete') {
        bucket.loggedSignups += 1;
      }

      // Channel attribution across all trafficLogs in range
      const ch: TrafficChannel = log.channel || 'direct';
      const chCur = channelMap.get(ch) ?? {
        visitorIds: new Set<string>(),
        views: 0,
        courseOpens: 0,
        conversions: 0,
      };
      chCur.visitorIds.add(visId);
      if (log.eventType === 'page_view') chCur.views += 1;
      if (log.eventType === 'course_open') chCur.courseOpens += 1;
      if (
        log.eventType === 'checkout_open' ||
        log.eventType === 'inquiry_submit' ||
        log.eventType === 'signup_complete'
      ) {
        chCur.conversions += 1;
      }
      channelMap.set(ch, chCur);

      if (log.utmCampaign || (log.utmSource && log.channel === 'utm')) {
        const campKey = `${log.utmSource || ch}::${log.utmCampaign || '(none)'}`;
        const campCur = campaignMap.get(campKey) ?? {
          source: log.utmSource || ch,
          campaign: log.utmCampaign || '(tagged source)',
          visitorIds: new Set<string>(),
          conversions: 0,
        };
        campCur.visitorIds.add(visId);
        if (
          log.eventType === 'checkout_open' ||
          log.eventType === 'inquiry_submit' ||
          log.eventType === 'signup_complete'
        ) {
          campCur.conversions += 1;
        }
        campaignMap.set(campKey, campCur);
      }
    }

    // Legacy siteVisits backfill (only adds unique people/views on days where trafficLogs hasn't recorded page_views)
    for (const v of legacyVisits) {
      if (v.path === '/admin') continue;
      const ms = toMillis(v.visitedAt);
      if (!ms) continue;
      const dk = toDayKey(ms);
      if (!keySet.has(dk)) continue;
      const bucket = bucketMap.get(dk);
      if (!bucket) continue;

      bucket.legacyVisitorIds.add(v.uid);
      bucket.legacyPageViews += 1;

      if (bucket.trafficLogPageViews === 0) {
        rangeUniqueVisitorIds.add(`uid_${v.uid}`);
        rangeAuthVisitorIds.add(`uid_${v.uid}`);
        const routeKey = v.path || '/';
        const routeCur = routeStatsMap.get(routeKey) ?? {
          path: routeKey,
          visitorIds: new Set<string>(),
          views: 0,
        };
        routeCur.visitorIds.add(`uid_${v.uid}`);
        routeCur.views += 1;
        routeStatsMap.set(routeKey, routeCur);

        const dt = new Date(ms);
        hourCounts[dt.getHours()] += 1;
        weekdayVisitors[dt.getDay()].add(`${dk}_uid_${v.uid}`);
      }
    }

    // Student signups per day
    let rangeSignups = 0;
    for (const s of students) {
      if (!s.joinedAtMs) continue;
      const dk = toDayKey(s.joinedAtMs);
      if (!keySet.has(dk)) continue;
      const bucket = bucketMap.get(dk);
      if (bucket) {
        bucket.accountSignups += 1;
        rangeSignups += 1;
      }
    }

    // Test attempts per day + per course
    let rangeTests = 0;
    const courseTestStats = new Map<string, { attempts: number; passed: number; sumPct: number }>();
    for (const att of attempts) {
      const courseMatch = COURSES_CATALOG.find(
        (c) => c.code === att.courseCode || c.title === att.courseTitle
      );
      const ms = toMillis(att.submittedAt);
      const dk = ms ? toDayKey(ms) : '';
      if (dk && keySet.has(dk)) {
        const bucket = bucketMap.get(dk);
        if (bucket) {
          bucket.tests += 1;
          if (att.passed) bucket.testsPassed += 1;
          rangeTests += 1;
        }
        if (courseMatch) {
          const cur = courseTestStats.get(courseMatch.id) ?? {
            attempts: 0,
            passed: 0,
            sumPct: 0,
          };
          cur.attempts += 1;
          if (att.passed) cur.passed += 1;
          cur.sumPct += att.percentage;
          courseTestStats.set(courseMatch.id, cur);
        }
      }
    }

    // Inquiries per day + campus demand
    const campusDemandMap = new Map<string, { campus: string; inquiries: number; paidOrders: number; revenueNaira: number }>();
    const bumpCampus = (rawCampus: string, kind: 'inquiry' | 'paid', amount = 0) => {
      const norm = rawCampus.trim().toLowerCase();
      let label = 'Online Live';
      if (norm.includes('jos')) label = 'Jos Center';
      else if (norm.includes('lagos')) label = 'Lagos Center';
      else if (norm.includes('online') || !norm) label = 'Online Live';
      else label = rawCampus.trim();

      const cur = campusDemandMap.get(label) ?? {
        campus: label,
        inquiries: 0,
        paidOrders: 0,
        revenueNaira: 0,
      };
      if (kind === 'inquiry') cur.inquiries += 1;
      else {
        cur.paidOrders += 1;
        cur.revenueNaira += amount;
      }
      campusDemandMap.set(label, cur);
    };

    for (const inq of inquiries) {
      const ms = toMillis(inq.createdAt);
      const dk = ms ? toDayKey(ms) : '';
      if (dk && keySet.has(dk)) {
        const bucket = bucketMap.get(dk);
        if (bucket) bucket.apiInquiries += 1;
        bumpCampus(inq.campus || 'Online Live', 'inquiry');
      }
    }

    // Paystack transactions + manual verified receipts
    const seenReceiptNumbers = new Set<string>();
    let rangePaidOrders = 0;
    let rangeRevenueNaira = 0;

    for (const tx of paystackTransactions) {
      if (tx.status !== 'success') continue;
      if (tx.receiptNumber) seenReceiptNumbers.add(tx.receiptNumber);
      const ms = toMillis(tx.paidAt);
      const dk = ms ? toDayKey(ms) : '';
      if (!dk || !keySet.has(dk)) continue;
      const bucket = bucketMap.get(dk);
      if (bucket) {
        bucket.paidOrders += 1;
        bucket.revenueNaira += tx.amountNaira || 0;
      }
      rangePaidOrders += 1;
      rangeRevenueNaira += tx.amountNaira || 0;

      const cf = courseFunnelMap.get(tx.courseId);
      if (cf) {
        cf.paidOrders += 1;
        cf.revenueNaira += tx.amountNaira || 0;
      }
      bumpCampus(tx.studyMode || 'online', 'paid', tx.amountNaira || 0);
    }

    // Merge manual offline/bank receipts recorded in StudentStudyMeta if they fall within date range
    for (const meta of Object.values(studyMetaByUid)) {
      if (!meta || (meta.amountPaidNaira ?? 0) <= 0) continue;
      if (meta.receiptNumber && seenReceiptNumbers.has(meta.receiptNumber)) continue;
      const dk =
        meta.paymentDate && /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(meta.paymentDate)
          ? meta.paymentDate
          : toDayKey(toMillis(meta.updatedAt));
      if (!dk || !keySet.has(dk)) continue;
      const bucket = bucketMap.get(dk);
      if (bucket) {
        bucket.paidOrders += 1;
        bucket.revenueNaira += meta.amountPaidNaira;
      }
      rangePaidOrders += 1;
      rangeRevenueNaira += meta.amountPaidNaira;

      const matchedCourse = COURSES_CATALOG.find(
        (c) =>
          meta.paymentCourse?.includes(c.code) ||
          meta.paymentCourse?.toLowerCase().includes(c.shortTitle.toLowerCase())
      );
      if (matchedCourse) {
        const cf = courseFunnelMap.get(matchedCourse.id);
        if (cf) {
          cf.paidOrders += 1;
          cf.revenueNaira += meta.amountPaidNaira;
        }
      }
    }

    // Materialize immutable dailyBuckets array (oldest -> newest)
    const dailyBuckets: DailyMetricBucket[] = orderedKeys.map((dk) => {
      const b = bucketMap.get(dk)!;
      const hasTrafficLogs = b.trafficLogPageViews > 0;
      const uniqueVisitors = hasTrafficLogs ? b.visitorIds.size : b.legacyVisitorIds.size;
      const pageViews = hasTrafficLogs ? b.trafficLogPageViews : b.legacyPageViews;
      const returningVisitors = hasTrafficLogs ? b.returningVisitorIds.size : 0;
      const newVisitors = hasTrafficLogs
        ? b.newVisitorIds.size
        : Math.max(0, uniqueVisitors - returningVisitors);
      const authVisitors = hasTrafficLogs ? b.authVisitorIds.size : b.legacyVisitorIds.size;
      const guestVisitors = hasTrafficLogs ? b.guestVisitorIds.size : 0;
      const leads = Math.max(b.apiInquiries, b.loggedInquiries);
      const signups = Math.max(b.accountSignups, b.loggedSignups);
      const { label, weekday } = formatDayShort(dk);

      return {
        dayKey: dk,
        label,
        weekday,
        uniqueVisitors,
        returningVisitors,
        newVisitors,
        authVisitors,
        guestVisitors,
        pageViews,
        courseOpens: b.courseOpens,
        checkoutClicks: b.checkoutClicks,
        leads,
        signups,
        paidOrders: b.paidOrders,
        revenueNaira: b.revenueNaira,
        tests: b.tests,
        testsPassed: b.testsPassed,
      };
    });

    const todayBucket = dailyBuckets.find((d) => d.dayKey === todayKey) ?? dailyBuckets[dailyBuckets.length - 1];
    const yesterdayBucket = dailyBuckets.find((d) => d.dayKey === yesterdayKey) ?? null;

    const sumDailyVisitors = dailyBuckets.reduce((acc, d) => acc + d.uniqueVisitors, 0);
    const totalPageViews = dailyBuckets.reduce((acc, d) => acc + d.pageViews, 0);
    const totalLeads = dailyBuckets.reduce((acc, d) => acc + d.leads, 0);
    const avgVisitorsPerDay = Math.round((sumDailyVisitors / Math.max(1, dailyBuckets.length)) * 10) / 10;

    const peakDayBucket = dailyBuckets.reduce<DailyMetricBucket | null>(
      (best, cur) => (!best || cur.uniqueVisitors > best.uniqueVisitors ? cur : best),
      null
    );

    const uniqueReturningCount = rangeReturningVisitorIds.size;
    const totalTrackedPeopleInRange = rangeUniqueVisitorIds.size;
    const returningPct =
      totalTrackedPeopleInRange > 0
        ? Math.round((uniqueReturningCount / totalTrackedPeopleInRange) * 100)
        : 0;
    const guestCount = rangeGuestVisitorIds.size;
    const authCount = rangeAuthVisitorIds.size;
    const guestPct =
      guestCount + authCount > 0 ? Math.round((guestCount / (guestCount + authCount)) * 100) : 0;

    const channels = Array.from(channelMap.entries())
      .map(([channel, stats]) => ({
        channel,
        label: CHANNEL_LABELS[channel] || channel,
        visitors: stats.visitorIds.size,
        views: stats.views,
        courseOpens: stats.courseOpens,
        conversions: stats.conversions,
        sharePct:
          totalTrackedPeopleInRange > 0
            ? Math.round((stats.visitorIds.size / totalTrackedPeopleInRange) * 100)
            : 0,
      }))
      .sort((a, b) => b.visitors - a.visitors || b.views - a.views);

    const campaigns = Array.from(campaignMap.values())
      .map((c) => ({
        source: c.source,
        campaign: c.campaign,
        visitors: c.visitorIds.size,
        conversions: c.conversions,
      }))
      .sort((a, b) => b.visitors - a.visitors)
      .slice(0, 8);

    const totalDeviceUsers =
      deviceVisitorSets.mobile.size +
      deviceVisitorSets.tablet.size +
      deviceVisitorSets.desktop.size;
    const devices = (['mobile', 'desktop', 'tablet'] as TrafficDevice[]).map((dev) => ({
      device: dev,
      label: dev === 'mobile' ? 'Mobile Phone' : dev === 'tablet' ? 'Tablet' : 'Desktop / Laptop',
      count: deviceVisitorSets[dev].size,
      pct:
        totalDeviceUsers > 0
          ? Math.round((deviceVisitorSets[dev].size / totalDeviceUsers) * 100)
          : 0,
    }));

    const routeTotalViews = Array.from(routeStatsMap.values()).reduce((acc, r) => acc + r.views, 0);
    const routes = Array.from(routeStatsMap.values())
      .map((r) => ({
        path: r.path,
        visitors: r.visitorIds.size,
        views: r.views,
        sharePct: routeTotalViews > 0 ? Math.round((r.views / routeTotalViews) * 100) : 0,
      }))
      .sort((a, b) => b.visitors - a.visitors || b.views - a.views);

    const maxHourCount = Math.max(1, ...hourCounts);
    let peakHourIdx = 0;
    for (let h = 1; h < 24; h++) {
      if (hourCounts[h] > hourCounts[peakHourIdx]) peakHourIdx = h;
    }
    const formatHour12 = (h: number) => {
      const period = h >= 12 ? 'PM' : 'AM';
      const h12 = h % 12 === 0 ? 12 : h % 12;
      return `${h12} ${period}`;
    };

    const bestWeekday = weekdayVisitors.reduce<{ idx: number; count: number }>(
      (best, set, idx) => (set.size > best.count ? { idx, count: set.size } : best),
      { idx: 0, count: 0 }
    );

    const campusDemand = Array.from(campusDemandMap.values()).sort(
      (a, b) => b.paidOrders + b.inquiries - (a.paidOrders + a.inquiries)
    );

    const courseMatrix = COURSES_CATALOG.map((c) => {
      const cf = courseFunnelMap.get(c.id) ?? {
        opens: 0,
        checkouts: 0,
        paidOrders: 0,
        revenueNaira: 0,
      };
      const ts = courseTestStats.get(c.id);
      const pricing = coursePricingMap[c.id];
      return {
        id: c.id,
        code: c.code,
        shortTitle: c.shortTitle,
        isFree: pricing?.isFree ?? false,
        tuitionNaira: pricing?.fullTuitionNaira ?? 0,
        opens: cf.opens,
        checkouts: cf.checkouts,
        paidOrders: cf.paidOrders,
        revenueNaira: cf.revenueNaira,
        testsTaken: ts?.attempts ?? 0,
        avgScorePct: ts && ts.attempts > 0 ? Math.round(ts.sumPct / ts.attempts) : null,
        passRatePct: ts && ts.attempts > 0 ? Math.round((ts.passed / ts.attempts) * 100) : null,
      };
    });

    // Combined latest visitor feed (trafficLogs + legacy fallback if no trafficLogs)
    const recentFeed =
      cleanTrafficLogs.length > 0
        ? cleanTrafficLogs.slice(0, 45).map((l) => ({
            id: l.logId,
            timeMs: toMillis(l.createdAt),
            eventLabel: EVENT_LABELS[l.eventType] || l.eventType,
            eventType: l.eventType,
            path: l.path,
            courseLabel: resolveCourseLabel(l.courseId),
            channel: CHANNEL_LABELS[l.channel] || l.channel,
            device: l.device,
            isReturning: l.isReturning,
            isAuthenticated: l.isAuthenticated,
          }))
        : legacyVisits.slice(0, 45).map((v) => {
            const who = studentLookupByUid.get(v.uid);
            return {
              id: v.visitId,
              timeMs: toMillis(v.visitedAt),
              eventLabel: 'Signed-In View',
              eventType: 'page_view' as TrafficEventType,
              path: v.path,
              courseLabel: who ? `${who.displayName}${who.username ? ` (@${who.username})` : ''}` : '',
              channel: 'Signed-In Session',
              device: 'desktop' as TrafficDevice,
              isReturning: true,
              isAuthenticated: true,
            };
          });

    // Conversion funnel numbers
    const funnelVisitors = Math.max(totalTrackedPeopleInRange, rangeSignups);
    const funnelOpeners = rangeOpenerVisitorIds.size;
    const funnelIntent = Math.max(rangeIntentVisitorIds.size, totalLeads);
    const funnelSignups = rangeSignups;
    const funnelPaid = rangePaidOrders;

    let funnelBottleneck =
      'Visitors are arriving cleanly. Keep sharing direct course & WhatsApp cohort links to grow daily volume.';
    if (funnelVisitors === 0) {
      funnelBottleneck =
        'No tracked public visitors in this window yet — open the site in a public tab or share your UTM link below to start capturing live traffic.';
    } else if (funnelOpeners === 0) {
      funnelBottleneck =
        'Visitors viewed landing pages without opening a course curriculum. Feature a prominent "Start Free Lesson" or "Enroll Now" button above the fold.';
    } else if (funnelIntent === 0 && funnelSignups === 0) {
      funnelBottleneck = `${funnelOpeners} visitor(s) explored courses, but none opened checkout or applied yet — consider adding WhatsApp follow-up or clarifying installment plans.`;
    } else if (totalRangeCheckoutClicks > 0 && funnelPaid === 0) {
      funnelBottleneck = `${totalRangeCheckoutClicks} checkout click(s) recorded with 0 completed Paystack payments — check Paystack Live/Test keys or follow up with leads on WhatsApp.`;
    } else if (funnelPaid > 0) {
      const convPct = ((funnelPaid / Math.max(1, funnelVisitors)) * 100).toFixed(1);
      funnelBottleneck = `${funnelPaid} verified enrollment(s) (${formatNairaAmount(rangeRevenueNaira)}) closed from ${funnelVisitors} unique visitors (${convPct}% end-to-end conversion).`;
    }

    return {
      todayKey,
      earliestDayKey,
      dailyBuckets,
      todayBucket,
      yesterdayBucket,
      sumDailyVisitors,
      totalTrackedPeopleInRange,
      totalPageViews,
      avgVisitorsPerDay,
      peakDayBucket,
      returningPct,
      guestPct,
      totalLeads,
      rangeSignups,
      totalRangeCourseOpens,
      totalRangeCheckoutClicks,
      rangePaidOrders,
      rangeRevenueNaira,
      rangeTests,
      channels,
      campaigns,
      devices,
      routes,
      hourCounts,
      maxHourCount,
      peakHourLabel: `${formatHour12(peakHourIdx)} – ${formatHour12((peakHourIdx + 1) % 24)}`,
      peakHourVisits: hourCounts[peakHourIdx],
      bestWeekdayLabel:
        bestWeekday.count > 0 ? `${WEEKDAY_NAMES[bestWeekday.idx]} (${bestWeekday.count} visits)` : '—',
      campusDemand,
      courseMatrix,
      recentFeed,
      funnel: {
        visitors: funnelVisitors,
        openers: funnelOpeners,
        intent: funnelIntent,
        signups: funnelSignups,
        paid: funnelPaid,
        bottleneck: funnelBottleneck,
      },
    };
  }, [
    nowMs,
    rangeDaysCount,
    trafficLogs,
    legacyVisits,
    students,
    attempts,
    inquiries,
    paystackTransactions,
    studyMetaByUid,
    coursePricingMap,
    studentLookupByUid,
  ]);

  const activeDay = useMemo(() => {
    if (inspectedDayKey) {
      const found = computed.dailyBuckets.find((d) => d.dayKey === inspectedDayKey);
      if (found) return found;
    }
    return computed.todayBucket;
  }, [inspectedDayKey, computed.dailyBuckets, computed.todayBucket]);

  const maxChartPrimary = useMemo(() => {
    if (chartSeries === 'traffic') {
      return Math.max(1, ...computed.dailyBuckets.map((d) => Math.max(d.uniqueVisitors, d.pageViews)));
    }
    if (chartSeries === 'funnel') {
      return Math.max(
        1,
        ...computed.dailyBuckets.map((d) => Math.max(d.courseOpens, d.checkoutClicks + d.leads, d.signups))
      );
    }
    return Math.max(1, ...computed.dailyBuckets.map((d) => d.revenueNaira));
  }, [chartSeries, computed.dailyBuckets]);

  const maxChartSecondary = useMemo(() => {
    if (chartSeries === 'revenue') {
      return Math.max(1, ...computed.dailyBuckets.map((d) => d.tests));
    }
    return maxChartPrimary;
  }, [chartSeries, computed.dailyBuckets, maxChartPrimary]);

  const dailyRowsNewestFirst = useMemo(() => {
    const rev = [...computed.dailyBuckets].reverse();
    if (showAllDays || rev.length <= 14) return rev;
    return rev.slice(0, 14);
  }, [computed.dailyBuckets, showAllDays]);

  const handleExportDailyCsv = () => {
    const headers = [
      'Date',
      'Weekday',
      'Unique People (Day)',
      'Returning Visitors',
      'New Visitors',
      'Guest Visitors',
      'Signed-In Visitors',
      'Page Views',
      'Course Opens',
      'Checkout Clicks',
      'Inquiries / Leads',
      'New Sign-Ups',
      'Paid Orders',
      'Revenue (NGN)',
      'Tests Taken',
      'Tests Passed',
    ];
    const rows = [...computed.dailyBuckets].reverse().map((d) => [
      d.dayKey,
      d.weekday,
      d.uniqueVisitors,
      d.returningVisitors,
      d.newVisitors,
      d.guestVisitors,
      d.authVisitors,
      d.pageViews,
      d.courseOpens,
      d.checkoutClicks,
      d.leads,
      d.signups,
      d.paidOrders,
      d.revenueNaira,
      d.tests,
      d.testsPassed,
    ]);
    const csv = [headers, ...rows]
      .map((line) => line.map((c) => escapeCsvCell(c)).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `intech-daily-analytics-${range}-${computed.todayKey}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const generatedUtmUrl = useMemo(() => {
    const origin =
      typeof window !== 'undefined' && window.location?.origin
        ? window.location.origin
        : 'https://academy.intech.ng';
    const cleanSource = utmSourceInput.trim().toLowerCase().replace(/[^a-z0-9_-]/g, '') || 'whatsapp';
    const cleanCamp = utmCampaignInput.trim().toLowerCase().replace(/[^a-z0-9_-]/g, '-') || 'cohort';
    return `${origin}${utmRoute}?utm_source=${encodeURIComponent(cleanSource)}&utm_campaign=${encodeURIComponent(cleanCamp)}`;
  }, [utmRoute, utmSourceInput, utmCampaignInput]);

  const handleCopyUtmLink = async () => {
    try {
      await navigator.clipboard.writeText(generatedUtmUrl);
      setUtmCopied(true);
      setTimeout(() => setUtmCopied(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  const todayDeltaFromYesterday = computed.yesterdayBucket
    ? computed.todayBucket.uniqueVisitors - computed.yesterdayBucket.uniqueVisitors
    : null;

  return (
    <div className="space-y-6">
      {/* Control Toolbar: Range Selector + CSV Export */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-bold font-display flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-emerald-500" />
            <span>
              {mode === 'overview'
                ? 'Daily Visitors & Academy Growth Intelligence'
                : 'Visitor Sources, Devices, Peak Hours & Live Feed'}
            </span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Tracks every anonymous visitor and signed-in student per calendar day across pages, courses, checkouts, and inquiries.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] p-1">
            {(
              [
                { id: '7d', label: '7D' },
                { id: '14d', label: '14D' },
                { id: '30d', label: '30D' },
                { id: '90d', label: '90D' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setRange(opt.id);
                  setShowAllDays(false);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold tabular-nums transition-colors ${
                  range === opt.id
                    ? 'bg-emerald-500 text-slate-950'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleExportDailyCsv}
            className="min-h-9 px-3.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] text-xs font-semibold hover:border-emerald-500/60 transition-colors flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5 text-emerald-500" />
            <span>Export Daily CSV</span>
          </button>
        </div>
      </section>

      {/* Daily Velocity Summary Strip */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-5 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Visitors Today</span>
            <Users className="w-4 h-4 text-emerald-500" />
          </div>
          <p className="text-2xl font-bold font-display tabular-nums">
            {loading ? '—' : computed.todayBucket.uniqueVisitors.toLocaleString()}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {computed.todayBucket.pageViews.toLocaleString()} views today
            {todayDeltaFromYesterday !== null && (
              <>
                {' · '}
                <span
                  className={
                    todayDeltaFromYesterday >= 0
                      ? 'text-emerald-600 dark:text-emerald-400 font-semibold'
                      : 'text-amber-600 dark:text-amber-400 font-semibold'
                  }
                >
                  {todayDeltaFromYesterday >= 0
                    ? `+${todayDeltaFromYesterday}`
                    : todayDeltaFromYesterday}{' '}
                  vs yesterday
                </span>
              </>
            )}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-5 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Avg Visitors / Day ({range.toUpperCase()})</span>
            <Activity className="w-4 h-4 text-emerald-500" />
          </div>
          <p className="text-2xl font-bold font-display tabular-nums">
            {loading ? '—' : computed.avgVisitorsPerDay.toLocaleString()}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            Peak: {computed.peakDayBucket ? `${computed.peakDayBucket.label} (${computed.peakDayBucket.uniqueVisitors})` : '—'}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-5 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Unique People ({range.toUpperCase()})</span>
            <UserCheck className="w-4 h-4 text-emerald-500" />
          </div>
          <p className="text-2xl font-bold font-display tabular-nums">
            {loading ? '—' : computed.totalTrackedPeopleInRange.toLocaleString()}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {computed.returningPct}% returning · {computed.guestPct}% public guests
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-5 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Growth Actions ({range.toUpperCase()})</span>
            <TrendingUp className="w-4 h-4 text-emerald-500" />
          </div>
          <p className="text-2xl font-bold font-display tabular-nums">
            {loading ? '—' : formatNairaAmount(computed.rangeRevenueNaira)}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {computed.rangePaidOrders} paid · {computed.totalLeads} leads · {computed.rangeSignups} sign-ups
          </p>
        </div>
      </section>

      {/* Interactive Daily Trend Chart */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <h3 className="text-base font-bold font-display">
              Daily Visitor &amp; Conversion Trend ({rangeDaysCount} Days)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
              {activeDay.label} ({activeDay.weekday}): {activeDay.uniqueVisitors} people ·{' '}
              {activeDay.pageViews} views · {activeDay.courseOpens} course opens ·{' '}
              {activeDay.checkoutClicks} checkouts · {activeDay.leads} leads ·{' '}
              {activeDay.signups} sign-ups · {formatNairaAmount(activeDay.revenueNaira)}
            </p>
          </div>

          <div className="inline-flex rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] p-1">
            {(
              [
                { id: 'traffic', label: 'People & Views' },
                { id: 'funnel', label: 'Course & Lead Funnel' },
                { id: 'revenue', label: 'Revenue & Tests' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setChartSeries(opt.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  chartSeries === opt.id
                    ? 'bg-emerald-500 text-slate-950'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 dark:text-slate-400">
          {chartSeries === 'traffic' && (
            <>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500 inline-block" />
                Unique People / Day
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-sky-500 inline-block" />
                Total Page Views
              </span>
            </>
          )}
          {chartSeries === 'funnel' && (
            <>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-amber-500 inline-block" />
                Course Opens
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-purple-500 inline-block" />
                Checkouts + Inquiries
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-sky-500 inline-block" />
                New Sign-Ups
              </span>
            </>
          )}
          {chartSeries === 'revenue' && (
            <>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500 inline-block" />
                Verified Revenue (NGN)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-sky-500 inline-block" />
                Tests Submitted
              </span>
            </>
          )}
        </div>

        {/* Flex Bar Chart supporting 7, 14, 30, and 90 days cleanly */}
        <div className="flex items-end gap-1 h-44 pt-3 border-b border-slate-200 dark:border-slate-800 pb-2">
          {computed.dailyBuckets.map((day) => {
            const isSelected = activeDay.dayKey === day.dayKey;
            let barAHeight = 4;
            let barBHeight = 4;
            let barCHeight = 0;

            if (chartSeries === 'traffic') {
              barAHeight =
                day.uniqueVisitors > 0
                  ? Math.max(10, Math.round((day.uniqueVisitors / maxChartPrimary) * 100))
                  : 4;
              barBHeight =
                day.pageViews > 0
                  ? Math.max(10, Math.round((day.pageViews / maxChartPrimary) * 100))
                  : 4;
            } else if (chartSeries === 'funnel') {
              barAHeight =
                day.courseOpens > 0
                  ? Math.max(10, Math.round((day.courseOpens / maxChartPrimary) * 100))
                  : 4;
              const intentCount = day.checkoutClicks + day.leads;
              barBHeight =
                intentCount > 0
                  ? Math.max(10, Math.round((intentCount / maxChartPrimary) * 100))
                  : 4;
              barCHeight =
                day.signups > 0
                  ? Math.max(10, Math.round((day.signups / maxChartPrimary) * 100))
                  : 4;
            } else {
              barAHeight =
                day.revenueNaira > 0
                  ? Math.max(10, Math.round((day.revenueNaira / maxChartPrimary) * 100))
                  : 4;
              barBHeight =
                day.tests > 0
                  ? Math.max(10, Math.round((day.tests / maxChartSecondary) * 100))
                  : 4;
            }

            return (
              <button
                key={day.dayKey}
                type="button"
                onMouseEnter={() => setInspectedDayKey(day.dayKey)}
                onClick={() => setInspectedDayKey(day.dayKey)}
                title={`${day.label}: ${day.uniqueVisitors} people, ${day.pageViews} views, ${day.signups} sign-ups, ${formatNairaAmount(day.revenueNaira)}`}
                className={`flex-1 min-w-0 h-full flex items-end justify-center gap-0.5 rounded-t px-0.5 transition-colors ${
                  isSelected
                    ? 'bg-emerald-500/10'
                    : 'hover:bg-slate-100 dark:hover:bg-slate-800/40'
                }`}
              >
                <span
                  style={{ height: `${barAHeight}%` }}
                  className={`flex-1 max-w-[12px] rounded-t transition-all ${
                    chartSeries === 'funnel'
                      ? day.courseOpens > 0
                        ? 'bg-amber-500'
                        : 'bg-slate-200 dark:bg-slate-800'
                      : chartSeries === 'revenue'
                        ? day.revenueNaira > 0
                          ? 'bg-emerald-500'
                          : 'bg-slate-200 dark:bg-slate-800'
                        : day.uniqueVisitors > 0
                          ? 'bg-emerald-500'
                          : 'bg-slate-200 dark:bg-slate-800'
                  }`}
                />
                <span
                  style={{ height: `${barBHeight}%` }}
                  className={`flex-1 max-w-[12px] rounded-t transition-all ${
                    chartSeries === 'funnel'
                      ? day.checkoutClicks + day.leads > 0
                        ? 'bg-purple-500'
                        : 'bg-slate-200 dark:bg-slate-800/70'
                      : day.pageViews > 0 || day.tests > 0
                        ? 'bg-sky-500'
                        : 'bg-slate-200 dark:bg-slate-800/70'
                  }`}
                />
                {chartSeries === 'funnel' && (
                  <span
                    style={{ height: `${barCHeight}%` }}
                    className={`flex-1 max-w-[12px] rounded-t transition-all ${
                      day.signups > 0
                        ? 'bg-sky-500'
                        : 'bg-slate-200 dark:bg-slate-800/50'
                    }`}
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
          <span>{computed.dailyBuckets[0]?.label}</span>
          {computed.dailyBuckets.length >= 3 && (
            <span>
              {computed.dailyBuckets[Math.floor(computed.dailyBuckets.length / 2)]?.label}
            </span>
          )}
          <span>Today ({computed.todayBucket.label})</span>
        </div>
      </section>

      {/* OVERVIEW MODE SPECIFIC SECTIONS: Conversion Funnel + Day-by-Day Table + Course Matrix */}
      {mode === 'overview' && (
        <>
          {/* 5-Stage Conversion Funnel */}
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-bold font-display flex items-center gap-2">
                  <Target className="w-4 h-4 text-emerald-500" />
                  <span>Visitor-to-Student Conversion Funnel ({range.toUpperCase()})</span>
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Where visitors convert or drop off across discovery, course exploration, inquiry/checkout, sign-up, and verified tuition payment.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 text-xs">
                {onOpenInquiriesTab && (
                  <button
                    type="button"
                    onClick={onOpenInquiriesTab}
                    className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-emerald-500/60 font-semibold flex items-center gap-1"
                  >
                    <span>Leads ({computed.totalLeads})</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                )}
                {onOpenPaystackTab && (
                  <button
                    type="button"
                    onClick={onOpenPaystackTab}
                    className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-emerald-500/60 font-semibold flex items-center gap-1"
                  >
                    <span>Payments ({computed.rangePaidOrders})</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {[
                {
                  step: '01 · Visitors',
                  count: computed.funnel.visitors,
                  sub: `${computed.totalPageViews.toLocaleString()} page views`,
                  rateLabel: '100% top of funnel',
                  barPct: computed.funnel.visitors > 0 ? 100 : 0,
                  accent: 'bg-emerald-500',
                },
                {
                  step: '02 · Opened Course',
                  count: computed.funnel.openers,
                  sub: `${computed.totalRangeCourseOpens} total opens`,
                  rateLabel:
                    computed.funnel.visitors > 0
                      ? `${Math.round((computed.funnel.openers / computed.funnel.visitors) * 100)}% of visitors`
                      : '—',
                  barPct:
                    computed.funnel.visitors > 0
                      ? Math.min(100, Math.round((computed.funnel.openers / computed.funnel.visitors) * 100))
                      : 0,
                  accent: 'bg-amber-500',
                },
                {
                  step: '03 · Checkout / Lead',
                  count: computed.funnel.intent,
                  sub: `${computed.totalRangeCheckoutClicks} checkouts · ${computed.totalLeads} leads`,
                  rateLabel:
                    computed.funnel.visitors > 0
                      ? `${Math.round((computed.funnel.intent / computed.funnel.visitors) * 100)}% of visitors`
                      : '—',
                  barPct:
                    computed.funnel.visitors > 0
                      ? Math.min(100, Math.round((computed.funnel.intent / computed.funnel.visitors) * 100))
                      : 0,
                  accent: 'bg-purple-500',
                },
                {
                  step: '04 · Student Sign-Up',
                  count: computed.funnel.signups,
                  sub: 'Accounts created',
                  rateLabel:
                    computed.funnel.visitors > 0
                      ? `${Math.round((computed.funnel.signups / computed.funnel.visitors) * 100)}% of visitors`
                      : '—',
                  barPct:
                    computed.funnel.visitors > 0
                      ? Math.min(100, Math.round((computed.funnel.signups / computed.funnel.visitors) * 100))
                      : 0,
                  accent: 'bg-sky-500',
                },
                {
                  step: '05 · Paid Enrollment',
                  count: computed.funnel.paid,
                  sub: formatNairaAmount(computed.rangeRevenueNaira),
                  rateLabel:
                    computed.funnel.visitors > 0
                      ? `${((computed.funnel.paid / computed.funnel.visitors) * 100).toFixed(1)}% visitor conv.`
                      : '—',
                  barPct:
                    computed.funnel.visitors > 0
                      ? Math.min(100, Math.round((computed.funnel.paid / computed.funnel.visitors) * 100))
                      : 0,
                  accent: 'bg-emerald-600',
                },
              ].map((stage) => (
                <div
                  key={stage.step}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] p-4 space-y-2"
                >
                  <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    {stage.step}
                  </p>
                  <p className="text-xl font-bold font-display tabular-nums">
                    {stage.count.toLocaleString()}
                  </p>
                  <div className="h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                    <div
                      style={{ width: `${Math.max(stage.count > 0 ? 6 : 0, stage.barPct)}%` }}
                      className={`h-full rounded-full ${stage.accent}`}
                    />
                  </div>
                  <p className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 tabular-nums">
                    {stage.rateLabel}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                    {stage.sub}
                  </p>
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 px-4 py-3 text-xs text-slate-700 dark:text-slate-200">
              <span className="font-semibold text-emerald-700 dark:text-emerald-300">
                Growth Diagnosis:{' '}
              </span>
              {computed.funnel.bottleneck}
            </div>
          </section>

          {/* Day-by-Day Visitor & Growth Breakdown Table */}
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-bold font-display">
                  Day-by-Day Visitor &amp; Growth Log
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Exact daily headcount, returning share, course interest, leads, sign-ups, and verified tuition revenue.
                </p>
              </div>
              {computed.dailyBuckets.length > 14 && (
                <button
                  type="button"
                  onClick={() => setShowAllDays((v) => !v)}
                  className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 text-xs font-semibold hover:border-emerald-500/60"
                >
                  {showAllDays
                    ? 'Show Latest 14 Days'
                    : `Show All ${computed.dailyBuckets.length} Days`}
                </button>
              )}
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                    <th className="py-2.5 pr-3 text-left font-semibold">Date</th>
                    <th className="py-2.5 px-2.5 text-right font-semibold">People</th>
                    <th className="py-2.5 px-2.5 text-right font-semibold">Views</th>
                    <th className="py-2.5 px-2.5 text-right font-semibold">Returning</th>
                    <th className="py-2.5 px-2.5 text-right font-semibold">Course Opens</th>
                    <th className="py-2.5 px-2.5 text-right font-semibold">Checkouts</th>
                    <th className="py-2.5 px-2.5 text-right font-semibold">Leads</th>
                    <th className="py-2.5 px-2.5 text-right font-semibold">Sign-Ups</th>
                    <th className="py-2.5 px-2.5 text-right font-semibold">Paid / Revenue</th>
                    <th className="py-2.5 pl-2.5 text-right font-semibold">Tests</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/80 dark:divide-slate-800/70">
                  {dailyRowsNewestFirst.map((d) => {
                    const isToday = d.dayKey === computed.todayKey;
                    const retPct =
                      d.uniqueVisitors > 0
                        ? Math.round((d.returningVisitors / d.uniqueVisitors) * 100)
                        : 0;
                    return (
                      <tr
                        key={d.dayKey}
                        className={
                          isToday
                            ? 'bg-emerald-500/5 font-semibold'
                            : 'hover:bg-slate-50 dark:hover:bg-[#080D0B]'
                        }
                      >
                        <td className="py-2.5 pr-3 whitespace-nowrap text-slate-900 dark:text-slate-100">
                          <span className="font-mono">{d.dayKey}</span>
                          <span className="text-slate-400 mx-1.5">·</span>
                          <span className="text-slate-500 dark:text-slate-400">
                            {isToday ? 'Today' : d.weekday}
                          </span>
                        </td>
                        <td className="py-2.5 px-2.5 text-right font-mono tabular-nums text-emerald-700 dark:text-emerald-400 font-bold">
                          {d.uniqueVisitors}
                        </td>
                        <td className="py-2.5 px-2.5 text-right font-mono tabular-nums text-slate-700 dark:text-slate-300">
                          {d.pageViews}
                        </td>
                        <td className="py-2.5 px-2.5 text-right font-mono tabular-nums text-slate-500 dark:text-slate-400">
                          {d.uniqueVisitors > 0 ? `${d.returningVisitors} (${retPct}%)` : '0'}
                        </td>
                        <td className="py-2.5 px-2.5 text-right font-mono tabular-nums text-slate-700 dark:text-slate-300">
                          {d.courseOpens}
                        </td>
                        <td className="py-2.5 px-2.5 text-right font-mono tabular-nums text-slate-700 dark:text-slate-300">
                          {d.checkoutClicks}
                        </td>
                        <td className="py-2.5 px-2.5 text-right font-mono tabular-nums text-slate-700 dark:text-slate-300">
                          {d.leads}
                        </td>
                        <td className="py-2.5 px-2.5 text-right font-mono tabular-nums text-sky-600 dark:text-sky-400">
                          {d.signups}
                        </td>
                        <td className="py-2.5 px-2.5 text-right font-mono tabular-nums text-slate-900 dark:text-slate-100">
                          {d.paidOrders > 0
                            ? `${d.paidOrders} · ${formatNairaAmount(d.revenueNaira)}`
                            : '0'}
                        </td>
                        <td className="py-2.5 pl-2.5 text-right font-mono tabular-nums text-slate-600 dark:text-slate-400">
                          {d.tests}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>

          {/* All 9 Courses Demand, Checkout Intent & Revenue Matrix */}
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-bold font-display flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-emerald-500" />
                  <span>Course Demand, Checkouts &amp; Revenue Matrix ({range.toUpperCase()})</span>
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Spot high-demand courses where visitors click Enroll but need follow-up, alongside live test outcomes.
                </p>
              </div>
              {onOpenStudentsTab && (
                <button
                  type="button"
                  onClick={onOpenStudentsTab}
                  className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 text-xs font-semibold hover:border-emerald-500/60"
                >
                  Open Student Directory ({students.length})
                </button>
              )}
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                    <th className="py-2.5 pr-3 text-left font-semibold">Course</th>
                    <th className="py-2.5 px-2.5 text-right font-semibold">Tuition</th>
                    <th className="py-2.5 px-2.5 text-right font-semibold">Opens</th>
                    <th className="py-2.5 px-2.5 text-right font-semibold">Checkouts</th>
                    <th className="py-2.5 px-2.5 text-right font-semibold">Paid Orders</th>
                    <th className="py-2.5 px-2.5 text-right font-semibold">Revenue</th>
                    <th className="py-2.5 pl-2.5 text-right font-semibold">Tests / Pass Rate</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/80 dark:divide-slate-800/70">
                  {computed.courseMatrix.map((row) => (
                    <tr
                      key={row.id}
                      className="hover:bg-slate-50 dark:hover:bg-[#080D0B]"
                    >
                      <td className="py-2.5 pr-3 text-slate-900 dark:text-slate-100">
                        <span className="font-mono text-slate-500 dark:text-slate-400 mr-1.5">
                          {row.code}
                        </span>
                        <span className="font-semibold">{row.shortTitle}</span>
                      </td>
                      <td className="py-2.5 px-2.5 text-right font-mono tabular-nums text-slate-600 dark:text-slate-300">
                        {row.isFree ? 'Free' : formatNairaAmount(row.tuitionNaira)}
                      </td>
                      <td className="py-2.5 px-2.5 text-right font-mono tabular-nums">
                        {row.opens}
                      </td>
                      <td className="py-2.5 px-2.5 text-right font-mono tabular-nums">
                        {row.checkouts}
                      </td>
                      <td className="py-2.5 px-2.5 text-right font-mono tabular-nums font-semibold text-emerald-700 dark:text-emerald-400">
                        {row.paidOrders}
                      </td>
                      <td className="py-2.5 px-2.5 text-right font-mono tabular-nums font-semibold">
                        {row.revenueNaira > 0 ? formatNairaAmount(row.revenueNaira) : '—'}
                      </td>
                      <td className="py-2.5 pl-2.5 text-right font-mono tabular-nums text-slate-600 dark:text-slate-400">
                        {row.testsTaken > 0
                          ? `${row.testsTaken} · ${row.passRatePct}% pass (${row.avgScorePct}% avg)`
                          : '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}

      {/* TRAFFIC MODE SPECIFIC SECTIONS: Channels, Devices, Peak Hours, Campus Demand, Top Pages, UTM Builder, Feed */}
      {mode === 'traffic' && (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Acquisition Channels & UTM Campaigns */}
            <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold font-display flex items-center gap-2">
                  <Globe className="w-4 h-4 text-emerald-500" />
                  <span>Where Visitors Come From</span>
                </h3>
                <span className="text-xs text-slate-500 tabular-nums">
                  {computed.totalTrackedPeopleInRange.toLocaleString()} people
                </span>
              </div>

              {computed.channels.length === 0 ? (
                <p className="text-sm text-slate-500 py-8 text-center">
                  Referrer and UTM source breakdown populates automatically as visitors browse the academy.
                </p>
              ) : (
                <div className="space-y-3">
                  {computed.channels.map((ch) => (
                    <div key={ch.channel} className="space-y-1">
                      <div className="flex items-center justify-between text-xs gap-3 tabular-nums">
                        <span className="font-semibold text-slate-800 dark:text-slate-200">
                          {ch.label}
                        </span>
                        <span className="text-slate-500 dark:text-slate-400">
                          {ch.visitors} people ({ch.sharePct}%) · {ch.conversions} conversions
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                        <div
                          style={{ width: `${Math.max(4, ch.sharePct)}%` }}
                          className="h-full rounded-full bg-emerald-500"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {computed.campaigns.length > 0 && (
                <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2">
                  <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                    Active UTM Campaigns
                  </p>
                  <div className="divide-y divide-slate-200 dark:divide-slate-800/70">
                    {computed.campaigns.map((camp) => (
                      <div
                        key={`${camp.source}_${camp.campaign}`}
                        className="py-2 flex items-center justify-between text-xs tabular-nums"
                      >
                        <span className="font-mono text-slate-700 dark:text-slate-200 truncate">
                          {camp.source} / {camp.campaign}
                        </span>
                        <span className="text-slate-500 dark:text-slate-400 shrink-0">
                          {camp.visitors} people · {camp.conversions} conv.
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </section>

            {/* Devices, Peak Hours & Campus Demand */}
            <div className="space-y-6">
              <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold font-display">
                    Device Split &amp; Audience Type
                  </h3>
                  <span className="text-xs text-slate-500 tabular-nums">
                    {computed.returningPct}% returning · {computed.guestPct}% guest
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  {computed.devices.map((dev) => {
                    const Icon =
                      dev.device === 'mobile'
                        ? Smartphone
                        : dev.device === 'tablet'
                          ? Tablet
                          : Monitor;
                    return (
                      <div
                        key={dev.device}
                        className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] p-3.5 space-y-1.5"
                      >
                        <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
                          <span className="text-[11px] font-medium">{dev.label}</span>
                          <Icon className="w-3.5 h-3.5 text-emerald-500" />
                        </div>
                        <p className="text-lg font-bold font-display tabular-nums">
                          {dev.pct}%
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                          {dev.count} people
                        </p>
                      </div>
                    );
                  })}
                </div>
              </section>

              <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base font-bold font-display flex items-center gap-2">
                    <Clock className="w-4 h-4 text-emerald-500" />
                    <span>Peak Visiting Hours</span>
                  </h3>
                  <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    Peak: <strong className="text-slate-800 dark:text-slate-200">{computed.peakHourLabel}</strong> · Best Day: <strong className="text-slate-800 dark:text-slate-200">{computed.bestWeekdayLabel}</strong>
                  </span>
                </div>

                <div className="flex items-end gap-1 h-24 pt-2 border-b border-slate-200 dark:border-slate-800 pb-1.5">
                  {computed.hourCounts.map((count, hour) => {
                    const hPct =
                      count > 0 ? Math.max(12, Math.round((count / computed.maxHourCount) * 100)) : 4;
                    return (
                      <div
                        key={hour}
                        title={`${String(hour).padStart(2, '0')}:00 — ${count} views`}
                        className="flex-1 h-full flex items-end"
                      >
                        <div
                          style={{ height: `${hPct}%` }}
                          className={`w-full rounded-t ${
                            count > 0 ? 'bg-emerald-500' : 'bg-slate-200 dark:bg-slate-800'
                          }`}
                        />
                      </div>
                    );
                  })}
                </div>
                <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
                  <span>12 AM</span>
                  <span>6 AM</span>
                  <span>12 PM</span>
                  <span>6 PM</span>
                  <span>11 PM</span>
                </div>
              </section>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Top Pages + Campus Demand */}
            <div className="space-y-6">
              <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold font-display">
                    Most Visited Pages
                  </h3>
                  <span className="text-xs text-slate-500 tabular-nums">
                    {computed.totalPageViews.toLocaleString()} views
                  </span>
                </div>

                {computed.routes.length === 0 ? (
                  <p className="text-sm text-slate-500 py-6 text-center">
                    Route traffic appears as public guests and students browse pages.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {computed.routes.slice(0, 10).map((route) => (
                      <div key={route.path} className="space-y-1">
                        <div className="flex items-center justify-between text-xs tabular-nums">
                          <span className="font-mono font-semibold text-slate-800 dark:text-slate-200">
                            {route.path}
                          </span>
                          <span className="text-slate-500 dark:text-slate-400">
                            {route.visitors} people · {route.views} views ({route.sharePct}%)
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
                  <h3 className="text-base font-bold font-display flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-emerald-500" />
                    <span>Campus &amp; Mode Demand ({range.toUpperCase()})</span>
                  </h3>
                  <span className="text-xs text-slate-500">Jos · Lagos · Online</span>
                </div>

                {computed.campusDemand.length === 0 ? (
                  <p className="text-sm text-slate-500 py-4 text-center">
                    Campus breakdown updates from admission inquiries and Paystack checkouts.
                  </p>
                ) : (
                  <div className="divide-y divide-slate-200 dark:divide-slate-800/70">
                    {computed.campusDemand.map((item) => (
                      <div
                        key={item.campus}
                        className="py-2.5 flex items-center justify-between text-xs tabular-nums"
                      >
                        <span className="font-semibold text-slate-800 dark:text-slate-200">
                          {item.campus}
                        </span>
                        <span className="text-slate-500 dark:text-slate-400">
                          {item.inquiries} inquiries · {item.paidOrders} paid ({formatNairaAmount(item.revenueNaira)})
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            </div>

            {/* UTM Campaign Link Builder + Live Activity Log */}
            <div className="space-y-6">
              <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-6 space-y-4">
                <div>
                  <h3 className="text-base font-bold font-display flex items-center gap-2">
                    <Link2 className="w-4 h-4 text-emerald-500" />
                    <span>Trackable Campaign Link Builder</span>
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Create a tagged link before posting on WhatsApp status, Instagram bio, or flyers so admin analytics attributes every visitor accurately.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="space-y-1">
                    <label className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      Landing Page
                    </label>
                    <select
                      value={utmRoute}
                      onChange={(e) => setUtmRoute(e.target.value)}
                      className="w-full min-h-10 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] px-3 text-xs"
                    >
                      <option value="/">/ (Home)</option>
                      <option value="/courses">/courses</option>
                      <option value="/admission">/admission</option>
                      <option value="/blog">/blog</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      Channel Source
                    </label>
                    <select
                      value={utmSourceInput}
                      onChange={(e) => setUtmSourceInput(e.target.value)}
                      className="w-full min-h-10 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] px-3 text-xs"
                    >
                      <option value="whatsapp">WhatsApp</option>
                      <option value="instagram">Instagram</option>
                      <option value="facebook">Facebook</option>
                      <option value="youtube">YouTube</option>
                      <option value="google">Google Ads</option>
                      <option value="x">X (Twitter)</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      Campaign Name
                    </label>
                    <input
                      type="text"
                      maxLength={40}
                      value={utmCampaignInput}
                      onChange={(e) => setUtmCampaignInput(e.target.value)}
                      placeholder="2027-cohort"
                      className="w-full min-h-10 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] px-3 text-xs font-mono"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080D0B] p-2.5">
                  <code className="flex-1 min-w-0 text-[11px] font-mono text-slate-700 dark:text-slate-300 truncate">
                    {generatedUtmUrl}
                  </code>
                  <button
                    type="button"
                    onClick={handleCopyUtmLink}
                    className="px-3 py-1.5 rounded-lg bg-emerald-500 text-slate-950 font-semibold text-xs hover:bg-emerald-400 flex items-center gap-1.5 shrink-0"
                  >
                    {utmCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{utmCopied ? 'Copied' : 'Copy Link'}</span>
                  </button>
                </div>
              </section>

              <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold font-display">
                    Recent Visitor Activity Feed
                  </h3>
                  <span className="text-xs text-slate-500 tabular-nums">
                    Latest {computed.recentFeed.length}
                  </span>
                </div>

                {computed.recentFeed.length === 0 ? (
                  <p className="text-sm text-slate-500 py-8 text-center">
                    Live visitor activity appears as guests and students explore the site.
                  </p>
                ) : (
                  <div className="divide-y divide-slate-200 dark:divide-slate-800/80 max-h-80 overflow-y-auto">
                    {computed.recentFeed.map((ev) => (
                      <div
                        key={ev.id}
                        className="py-2.5 flex items-center justify-between gap-3 text-xs"
                      >
                        <div className="min-w-0 space-y-0.5">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="font-semibold text-slate-900 dark:text-slate-100">
                              {ev.eventLabel}
                            </span>
                            <span className="text-slate-400">·</span>
                            <span className="font-mono text-slate-700 dark:text-slate-300">
                              {ev.path}
                            </span>
                            {ev.courseLabel && (
                              <>
                                <span className="text-slate-400">·</span>
                                <span className="text-emerald-700 dark:text-emerald-400 font-medium truncate">
                                  {ev.courseLabel}
                                </span>
                              </>
                            )}
                          </div>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400">
                            {ev.channel} · {ev.device} · {ev.isAuthenticated ? 'Signed-in' : 'Public Guest'} ·{' '}
                            {ev.isReturning ? 'Returning' : 'New'}
                          </p>
                        </div>
                        <span className="text-slate-400 tabular-nums shrink-0 font-mono">
                          {formatRelativeTime(ev.timeMs, nowMs)}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
