import { useEffect, useState } from 'react';
import { BarChart3, CheckCircle2, Save, Shield } from 'lucide-react';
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
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import type { AppConfig, SiteVisitRecord } from '../types/academy';

interface AdminPortalViewProps {
  config: AppConfig;
  isAdmin: boolean;
  onConfigSaved: (next: AppConfig) => void;
}

export function AdminPortalView({
  config,
  isAdmin,
  onConfigSaved,
}: AdminPortalViewProps) {
  const [announcement, setAnnouncement] = useState(config.announcement);
  const [whatsappUrl, setWhatsappUrl] = useState(config.whatsappUrl);
  const [cohortBannerTitle, setCohortBannerTitle] = useState(config.cohortBannerTitle);
  const [cohortBannerSubtitle, setCohortBannerSubtitle] = useState(config.cohortBannerSubtitle);
  const [activeLearnersBaseline, setActiveLearnersBaseline] = useState(
    config.activeLearnersBaseline
  );
  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState('');
  const [visits, setVisits] = useState<SiteVisitRecord[]>([]);

  useEffect(() => {
    setAnnouncement(config.announcement);
    setWhatsappUrl(config.whatsappUrl);
    setCohortBannerTitle(config.cohortBannerTitle);
    setCohortBannerSubtitle(config.cohortBannerSubtitle);
    setActiveLearnersBaseline(config.activeLearnersBaseline);
  }, [config]);

  useEffect(() => {
    if (!isAdmin) return;
    const q = query(
      collection(db, 'siteVisits'),
      orderBy('visitedAt', 'desc'),
      limit(25)
    );
    const unsub = onSnapshot(
      q,
      (snap) => {
        const list: SiteVisitRecord[] = [];
        snap.forEach((docSnap) => {
          list.push(docSnap.data() as SiteVisitRecord);
        });
        setVisits(list);
      },
      (err) => {
        try {
          handleFirestoreError(err, OperationType.LIST, 'siteVisits');
        } catch {
          // Ignore non-fatal admin analytics failure
        }
      }
    );
    return () => unsub();
  }, [isAdmin]);

  if (!isAdmin) {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-8 text-center space-y-2">
        <Shield className="w-8 h-8 text-slate-400 mx-auto" />
        <h2 className="text-lg font-bold font-display">Admin Access Required</h2>
        <p className="text-sm text-slate-500">
          Sign in with an authorized verified academy administrator account to manage config and analytics.
        </p>
      </div>
    );
  }

  const handleSave = async (e: React.FormEvent) => {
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

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold font-display">
          Academy Admin Control
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Configure live cohort announcements, WhatsApp community URL, and inspect visitor analytics.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <form
          onSubmit={handleSave}
          className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-6 space-y-4"
        >
          <h2 className="text-base font-bold font-display">Live Academy Configuration</h2>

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

        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold font-display flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-emerald-500" />
              <span>Recent Authenticated Visits</span>
            </h2>
            <span className="text-xs text-slate-500 tabular-nums">{visits.length} logged</span>
          </div>

          {visits.length === 0 ? (
            <p className="text-sm text-slate-500 py-8 text-center">
              Visitor logs appear as signed-in learners navigate the sanctuary.
            </p>
          ) : (
            <div className="divide-y divide-slate-200 dark:divide-slate-800/80 max-h-96 overflow-y-auto">
              {visits.map((v) => (
                <div key={v.visitId} className="py-2.5 flex items-center justify-between text-xs">
                  <span className="font-mono text-slate-700 dark:text-slate-300">{v.path}</span>
                  <span className="text-slate-500 truncate max-w-[140px]">{v.uid}</span>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
