import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { db } from './firebase';
import type {
  TrafficChannel,
  TrafficDevice,
  TrafficEventType,
} from '../types/academy';

const VISITOR_ID_KEY = 'intech_visitor_id_v1';
const FIRST_VISIT_DAY_KEY = 'intech_first_visit_day_v1';
const SESSION_ID_KEY = 'intech_session_id_v1';
const ATTRIBUTION_SESSION_KEY = 'intech_session_attribution_v1';
const DEDUPE_PREFIX = 'intech_tlog_dedupe_v1_';

interface SessionAttribution {
  channel: TrafficChannel;
  utmSource: string;
  utmCampaign: string;
}

export function getLocalDayKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function randomToken(len: number): string {
  const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
  let out = '';
  for (let i = 0; i < len; i++) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

function sanitizeId(raw: string, fallbackPrefix: string, maxLen = 64): string {
  const cleaned = raw.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, maxLen);
  return cleaned.length >= 4 ? cleaned : `${fallbackPrefix}_${randomToken(10)}`;
}

export function getOrCreateVisitorIdentity(todayKey: string): {
  visitorId: string;
  sessionId: string;
  isReturning: boolean;
} {
  let visitorId = `vis_${randomToken(12)}`;
  let sessionId = `ses_${randomToken(12)}`;
  let isReturning = false;

  try {
    const existingVis = localStorage.getItem(VISITOR_ID_KEY);
    if (existingVis && /^[a-zA-Z0-9_-]{4,80}$/.test(existingVis)) {
      visitorId = existingVis;
    } else {
      localStorage.setItem(VISITOR_ID_KEY, visitorId);
    }

    const firstDay = localStorage.getItem(FIRST_VISIT_DAY_KEY);
    if (firstDay && /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(firstDay)) {
      isReturning = firstDay < todayKey;
    } else {
      localStorage.setItem(FIRST_VISIT_DAY_KEY, todayKey);
    }
  } catch {
    // Fallback to ephemeral IDs when storage is unavailable
  }

  try {
    const existingSes = sessionStorage.getItem(SESSION_ID_KEY);
    if (existingSes && /^[a-zA-Z0-9_-]{4,80}$/.test(existingSes)) {
      sessionId = existingSes;
    } else {
      sessionStorage.setItem(SESSION_ID_KEY, sessionId);
    }
  } catch {
    // Ignore sessionStorage errors
  }

  return {
    visitorId: sanitizeId(visitorId, 'vis', 80),
    sessionId: sanitizeId(sessionId, 'ses', 80),
    isReturning,
  };
}

function detectDeviceType(): TrafficDevice {
  if (typeof window === 'undefined') return 'desktop';
  const width = window.innerWidth || 1280;
  const ua = (typeof navigator !== 'undefined' ? navigator.userAgent : '').toLowerCase();
  if (/ipad|tablet|playbook|silk|(android(?!.*mobi))/i.test(ua) || (width >= 640 && width < 1024 && /touch/i.test(ua))) {
    return 'tablet';
  }
  if (/mobi|iphone|ipod|android.*mobile|opera mini|iemobile/i.test(ua) || width < 640) {
    return 'mobile';
  }
  if (width < 1024) {
    return 'tablet';
  }
  return 'desktop';
}

function classifySourceName(rawSource: string): TrafficChannel | null {
  const s = rawSource.trim().toLowerCase();
  if (!s) return null;
  if (s.includes('whatsapp') || s === 'wa' || s.includes('wa.me')) return 'whatsapp';
  if (s.includes('google') || s === 'gsearch') return 'google';
  if (s.includes('instagram') || s === 'ig') return 'instagram';
  if (s.includes('facebook') || s === 'fb' || s.includes('fbclid')) return 'facebook';
  if (s.includes('youtube') || s === 'yt' || s.includes('youtu.be')) return 'youtube';
  if (s === 'x' || s.includes('twitter') || s === 't.co' || s.includes('x.com')) return 'x';
  if (s.includes('linkedin') || s === 'lnkd') return 'linkedin';
  return null;
}

function getOrCaptureAttribution(): SessionAttribution {
  try {
    const cached = sessionStorage.getItem(ATTRIBUTION_SESSION_KEY);
    if (cached) {
      const parsed = JSON.parse(cached) as Partial<SessionAttribution>;
      if (parsed.channel) {
        return {
          channel: parsed.channel,
          utmSource: (parsed.utmSource || '').slice(0, 60),
          utmCampaign: (parsed.utmCampaign || '').slice(0, 80),
        };
      }
    }
  } catch {
    // Ignore parse error
  }

  let channel: TrafficChannel = 'direct';
  let utmSource = '';
  let utmCampaign = '';

  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    const rawUtmSource = (params.get('utm_source') || params.get('ref') || '').trim().slice(0, 60);
    const rawUtmCampaign = (params.get('utm_campaign') || '').trim().slice(0, 80);
    const hasFbclid = params.has('fbclid');
    const hasGclid = params.has('gclid');

    utmSource = rawUtmSource;
    utmCampaign = rawUtmCampaign;

    const fromUtm = classifySourceName(rawUtmSource);
    if (fromUtm) {
      channel = fromUtm;
    } else if (rawUtmSource || rawUtmCampaign) {
      channel = 'utm';
    } else if (hasFbclid) {
      channel = 'facebook';
      utmSource = utmSource || 'facebook';
    } else if (hasGclid) {
      channel = 'google';
      utmSource = utmSource || 'google';
    } else if (typeof document !== 'undefined' && document.referrer) {
      try {
        const refUrl = new URL(document.referrer);
        if (refUrl.origin !== window.location.origin) {
          const refHost = refUrl.hostname.toLowerCase();
          const classifiedRef = classifySourceName(refHost);
          channel = classifiedRef ?? 'referral';
          if (!utmSource) {
            utmSource = refHost.replace(/^www\./, '').slice(0, 60);
          }
        }
      } catch {
        // Ignore malformed referrer URLs
      }
    }
  }

  const result: SessionAttribution = { channel, utmSource, utmCampaign };
  try {
    sessionStorage.setItem(ATTRIBUTION_SESSION_KEY, JSON.stringify(result));
  } catch {
    // Ignore storage error
  }
  return result;
}

export async function trackTrafficEvent(params: {
  eventType: TrafficEventType;
  path: string;
  courseId?: string;
  isAuthenticated?: boolean;
  skip?: boolean;
}): Promise<void> {
  if (params.skip) return;
  if (typeof window === 'undefined') return;
  const cleanPath = (params.path || '/').trim().slice(0, 120) || '/';
  if (cleanPath.startsWith('/admin')) return;

  const ua = typeof navigator !== 'undefined' ? navigator.userAgent : '';
  if (/bot|crawler|spider|headlesschrome|lighthouse/i.test(ua)) return;

  const todayKey = getLocalDayKey();
  const { visitorId, sessionId, isReturning } = getOrCreateVisitorIdentity(todayKey);
  const cleanCourseId = (params.courseId || '').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 40);

  // Deduplicate page views and course opens per day+session to keep counts accurate and quota-friendly
  if (params.eventType === 'page_view' || params.eventType === 'course_open') {
    const dedupeToken =
      params.eventType === 'page_view'
        ? `${todayKey}_${sessionId}_pv_${cleanPath}`
        : `${todayKey}_${sessionId}_co_${cleanCourseId || 'catalog'}`;
    try {
      if (sessionStorage.getItem(`${DEDUPE_PREFIX}${dedupeToken}`) === '1') {
        return;
      }
      sessionStorage.setItem(`${DEDUPE_PREFIX}${dedupeToken}`, '1');
    } catch {
      // Proceed if sessionStorage is blocked
    }
  }

  const { channel, utmSource, utmCampaign } = getOrCaptureAttribution();
  const device = detectDeviceType();
  const logId = `tl_${Date.now()}_${randomToken(6)}_${visitorId.slice(-6)}`.slice(0, 128);

  try {
    await setDoc(doc(db, 'trafficLogs', logId), {
      logId,
      visitorId,
      sessionId,
      dayKey: todayKey,
      eventType: params.eventType,
      path: cleanPath,
      courseId: cleanCourseId,
      channel,
      utmSource,
      utmCampaign,
      device,
      isReturning,
      isAuthenticated: Boolean(params.isAuthenticated),
      createdAt: serverTimestamp(),
    });
  } catch {
    // Non-fatal analytics write
  }
}
