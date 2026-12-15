import { useState } from 'react';
import { COURSES_CATALOG, TOTAL_ACADEMY_QUESTIONS } from '../data/coursesCatalog';
import {
  COURSE_PRICING,
  buildDefaultCoursePricingMap,
  formatNairaAmount,
} from '../data/coursePricing';
import { SyllabusPreviewModal } from './SyllabusPreviewModal';
import type { PageRoute } from '../lib/routes';
import type {
  CourseCatalogItem,
  CourseId,
  CoursePricingRuntimeItem,
  CourseTestSetId,
} from '../types/academy';

interface CoursesCatalogPageProps {
  isSignedIn: boolean;
  paidCourseIds?: Set<string>;
  coursePricingMap?: Record<CourseId, CoursePricingRuntimeItem>;
  onNavigate: (route: PageRoute, hash?: string) => void;
  onOpenCourseAt: (
    courseId: CourseCatalogItem['id'],
    moduleId?: string | null,
    setId?: CourseTestSetId | null,
    quizMode?: 'practice' | 'exam' | null,
    viewMode?:
      | 'study'
      | 'test'
      | 'rwd'
      | 'computers'
      | 'excel'
      | 'cyber'
      | 'ads'
      | 'video'
      | null
  ) => void;
  onOpenCheckout: (courseId: CourseId) => void;
}

const FLAGSHIP_DETAILS = [
  {
    anchor: 'excel',
    courseId: 'course06' as const,
    moduleId: 'course06-mod-1',
    labMode: 'excel' as const,
    labLabel: 'Launch Live Excel Formula Lab',
    badge: 'Popular · 64 Illustrated Slides & Live Lab',
    icon: 'fa-solid fa-table',
    tintClass: 'tint-accent-12 text-[var(--accent-color)]',
    title: 'Microsoft Excel & Data Analytics (64 Illustrated Slides)',
    summary:
      'Learn across 64 full illustrated slides with MS Excel screen diagrams, Instructor Notes, XLOOKUP, INDEX/MATCH, dynamic arrays, PivotTables, Power Query, and automated KPI summaries.',
    outcomes: [
      'Follow 64 step-by-step slides featuring visual Excel screen walkthroughs & notes',
      'Automate lookups and multi-condition summaries using SUMIFS, XLOOKUP & IF',
      'Build interactive PivotTables, Power Query workflows, and executive KPI dashboards',
    ],
    duration: '6 Weeks · Physical (Jos & Lagos) or Online',
    idealFor: 'Accountants, analysts, business owners, admin officers & NYSC graduates',
  },
  {
    anchor: 'ms-office',
    courseId: 'course05' as const,
    moduleId: 'course01-mod-3',
    badge: 'Popular · Includes 50 Illustrated MS Word Slides',
    icon: 'fa-solid fa-file-word',
    tintClass: 'tint-accent2-15 text-[var(--accent2-color)]',
    title: 'MS-Office Suite (50-Slide MS Word Track + Windows, Excel & PowerPoint)',
    summary:
      'Master everyday office productivity featuring a full 50-slide illustrated Microsoft Word module with visual Ribbon/Page diagrams and Instructor Notes, plus Windows 10/11, Excel essentials, and PowerPoint.',
    outcomes: [
      'Study 50 illustrated Microsoft Word slides from basics, Styles, Section Breaks & TOC to Mail Merge',
      'Manage cloud files, Tables, Headers/Footers, Track Changes & PDF exports cleanly',
      'Design clear PowerPoint presentations with consistent charts and presenter notes',
    ],
    duration: '4 Weeks · Physical (Jos & Lagos) or Online',
    idealFor: 'Office administrators, secretaries, students, coordinators & executives',
  },
  {
    anchor: 'cybersecurity',
    courseId: 'course07' as const,
    moduleId: 'course07-mod-1',
    labMode: 'cyber' as const,
    labLabel: 'Open Cyber Defense Lab',
    badge: 'Popular · Security-101 Open-Source Curriculum',
    icon: 'fa-solid fa-shield-halved',
    tintClass: 'tint-sky-15 text-[var(--primary-color)]',
    title: 'Cybersecurity Fundamentals (Security-101)',
    summary:
      'Build job-ready defense skills across the CIA Triad, Zero Trust architecture, identity & access management, network defense, phishing analysis, SecOps, and cloud security.',
    outcomes: [
      'Audit real phishing emails, suspicious links, and identity risks quickly',
      'Configure strong authentication, password hygiene, and least-privilege controls',
      'Understand SecOps incident triage, network layers, and data protection',
    ],
    duration: '6 Weeks · Interactive Labs & Scenarios',
    idealFor: 'IT beginners, career switchers, network technicians & operations staff',
  },
  {
    anchor: 'web-design',
    courseId: 'course02' as const,
    moduleId: 'course02-mod-1',
    labMode: 'rwd' as const,
    labLabel: 'Launch 20 Responsive Web Challenges',
    badge: 'Popular · 320 Illustrated Slides & Coding Lab',
    icon: 'fa-solid fa-code',
    tintClass: 'tint-primary-15 text-[var(--primary-color)]',
    title: 'Responsive Web Design (HTML5 & CSS3 · 320 Illustrated Slides)',
    summary:
      'Master complete HTML5 & CSS3 across 320 full illustrated slides (80 slides per module) with interactive DOM, Box Model, Cascade, Flexbox/Grid & Browser Preview diagrams plus detailed Instructor Notes—paired with 20 live split-screen coding challenges.',
    outcomes: [
      'Study 320 illustrated HTML5 & CSS3 slides covering Semantics, Forms, Cascade, Logical Box Model, Flexbox, Grid, @container, Motion, WCAG & Deployment',
      'Practice coding through 20 interactive step-by-step browser challenges with instant pass/fail DOM & CSS assertions',
      'Build accessible, high-CWV mobile-first web layouts ready for client sites and React/frontend tracks',
    ],
    duration: '6 Weeks · Physical (Jos & Lagos) or Interactive Coding Studio',
    idealFor: 'Aspiring web developers, UI builders, freelancers & career starters',
  },
  {
    anchor: 'google-ads',
    courseId: 'course08' as const,
    moduleId: 'course08-mod-1',
    labMode: 'ads' as const,
    labLabel: 'Launch Ads Campaign Studio (16 Projects)',
    badge: 'Best Seller · 110 Illustrated Slides & Campaign Lab',
    icon: 'fa-solid fa-bullseye',
    tintClass: 'tint-accent-12 text-[var(--accent-color)]',
    title: 'Google Ads Mastery (Including YouTube Ads · 110 Illustrated Slides)',
    summary:
      'Master Google Search, Auction Ad Rank, Quality Score, GTM & GA4 Enhanced Conversions, YouTube ABCD & Shorts video funnels, and Performance Max across 110 illustrated slides with Instructor Notes and 16 interactive campaign practice projects.',
    outcomes: [
      'Structure zero-waste Expert Mode Search STAGs with Presence-Only geo fencing & Negative Keywords',
      'Set up GTM/GA4 server-safe conversion tracking, tCPA/tROAS bidding & persuasive Responsive Search Ads',
      'Launch high-retention YouTube In-Stream & Shorts campaigns and build 16 hands-on projects in the live Ads Studio',
    ],
    duration: '6 Weeks · Physical (Jos & Lagos) or Live Ads Studio',
    idealFor: 'Business owners, media buyers, digital marketers, agencies & freelancers',
  },
  {
    anchor: 'video-editing',
    courseId: 'course09' as const,
    moduleId: 'course09-mod-1',
    labMode: 'video' as const,
    labLabel: 'Launch CapCut Video Studio (16 Projects)',
    badge: 'Best Seller · 110 Illustrated Slides & Video Studio',
    icon: 'fa-solid fa-clapperboard',
    tintClass: 'tint-sky-15 text-[var(--primary-color)]',
    title: 'Video Editing & CapCut Edit Mastery (110 Illustrated Slides)',
    summary:
      'Edit scroll-stopping YouTube videos, Reels, Shorts, and paid ads across 110 illustrated slides with timeline diagrams and Instructor Notes—paired with 16 interactive CapCut Studio editing projects.',
    outcomes: [
      'Execute tight A-Roll Radio Cuts, invisible J/L-Cuts, 60fps speed ramps, and purposeful B-Roll layering',
      'Mix broadcast-ready -14 LUFS voiceover loudness, Keyframe audio ducking, and TikTok/Reels Safe-Zone captions',
      'Apply proper Rec.709 color correction before LUTs, use Compound Masks & export crisp H.264 deliverables across 16 projects',
    ],
    duration: '6 Weeks · Physical (Jos & Lagos) or CapCut Practice Studio',
    idealFor: 'Content creators, social media managers, YouTubers, video editors & ad agencies',
  },
];

export function CoursesCatalogPage({
  isSignedIn,
  paidCourseIds,
  coursePricingMap,
  onNavigate,
  onOpenCourseAt,
  onOpenCheckout,
}: CoursesCatalogPageProps) {
  const pricingMap = coursePricingMap ?? buildDefaultCoursePricingMap();
  const [syllabusCourseId, setSyllabusCourseId] = useState<CourseCatalogItem['id'] | null>(null);
  const [syllabusAllowSwitch, setSyllabusAllowSwitch] = useState(false);

  const openSyllabusModal = (
    courseId: CourseCatalogItem['id'],
    allowSwitch = false
  ) => {
    setSyllabusCourseId(courseId);
    setSyllabusAllowSwitch(allowSwitch);
  };

  const scrollToAnchor = (anchorId: string) => {
    const el = document.getElementById(anchorId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div>
      {/* Page Hero */}
      <section className="hero-gradient-bg border-b border-[var(--light-border-color)] py-12 sm:py-18 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 xl:px-12 space-y-6">
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full tint-sky-15 text-[var(--primary-color)] text-sm font-bold">
              <i className="fa-solid fa-graduation-cap text-[var(--accent-color)]" aria-hidden="true" />
              <span>
                {COURSES_CATALOG.length} Interactive Courses &bull;{' '}
                {TOTAL_ACADEMY_QUESTIONS.toLocaleString()}+ Practice Questions
              </span>
            </span>
            <h1 className="text-3xl sm:text-5xl font-bold font-heading text-[var(--dark-text-color)] leading-tight">
              Practical Courses Designed for Real Workplace Results
            </h1>
            <p className="text-base sm:text-lg text-gray-700 dark:text-slate-300 leading-relaxed">
              Study any subject with illustrated lesson slides (including 320 slides in Responsive
              Web Design HTML5 &amp; CSS3, 110 slides each in Google &amp; YouTube Ads and CapCut
              Video Editing, 64 Excel slides, and 50 MS Word slides with Instructor Notes), audio
              guides, 50-question practice sets, and interactive labs.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {[
              { id: 'excel', label: 'Microsoft Excel' },
              { id: 'ms-office', label: 'MS-Office Suite' },
              { id: 'cybersecurity', label: 'Cybersecurity' },
              { id: 'web-design', label: 'Web Design' },
              { id: 'google-ads', label: 'Google & YouTube Ads' },
              { id: 'video-editing', label: 'CapCut Video Editing' },
              { id: 'all-tracks', label: `All ${COURSES_CATALOG.length} Courses` },
              { id: 'comparison', label: 'Comparison' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToAnchor(item.id)}
                className="btn-secondary-cta px-4 py-2 text-sm font-semibold"
              >
                {item.label}
              </button>
            ))}

            <button
              type="button"
              onClick={() => openSyllabusModal('course06', true)}
              className="btn-primary-cta px-4 py-2 text-sm font-bold inline-flex items-center gap-2 shadow-sm"
            >
              <i className="fa-solid fa-file-arrow-down" aria-hidden="true" />
              <span>Generate Printable Syllabus</span>
            </button>
          </div>
        </div>
      </section>

      {/* Flagship Courses Detailed Breakdown */}
      <section className="py-14 sm:py-20 bg-[#FAFDFA] dark:bg-[#050C07] transition-colors">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 xl:px-12 space-y-8 sm:space-y-10">
          {FLAGSHIP_DETAILS.map((item) => (
            <article
              key={item.anchor}
              id={item.anchor}
              className="scroll-mt-32 rounded-2xl border border-[var(--light-border-color)] bg-[var(--light-background-color)] p-5 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start"
            >
              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl ${item.tintClass}`}
                  >
                    <i className={item.icon} aria-hidden="true" />
                  </div>
                  <span className="px-3 py-1 rounded-[var(--button-rounded-radius)] bg-white dark:bg-[#0B110F] border border-[var(--light-border-color)] text-xs font-bold text-[var(--primary-color)]">
                    {item.badge}
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-bold font-heading text-[var(--dark-text-color)]">
                  {item.title}
                </h2>
                <p className="text-base text-gray-700 dark:text-slate-300 leading-relaxed">{item.summary}</p>

                <ul className="space-y-2.5 pt-1">
                  {item.outcomes.map((out) => (
                    <li key={out} className="flex items-start gap-2.5 text-sm sm:text-base text-gray-700 dark:text-slate-300">
                      <i
                        className="fa-solid fa-circle-check text-[var(--primary-color)] mt-1 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{out}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-5 rounded-xl bg-white dark:bg-[#0B110F] border border-[var(--light-border-color)] p-6 space-y-4 shadow-sm">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--light-border-color)]">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Course Tuition
                    </p>
                    <p className="text-2xl font-extrabold font-heading text-[var(--primary-color)] tabular-nums">
                      {(pricingMap[item.courseId] ?? COURSE_PRICING[item.courseId]).isFree
                        ? 'FREE'
                        : formatNairaAmount(
                            (pricingMap[item.courseId] ?? COURSE_PRICING[item.courseId])
                              .fullTuitionNaira
                          )}
                    </p>
                  </div>
                  {(pricingMap[item.courseId] ?? COURSE_PRICING[item.courseId]).isFree ? (
                    <span className="px-2.5 py-1 rounded bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-xs font-extrabold">
                      Open Access Free
                    </span>
                  ) : paidCourseIds?.has(item.courseId) ? (
                    <span className="px-2.5 py-1 rounded bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-xs font-extrabold">
                      Enrolled &middot; Paid
                    </span>
                  ) : (
                    <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
                      or{' '}
                      {formatNairaAmount(
                        Math.round(
                          (pricingMap[item.courseId] ?? COURSE_PRICING[item.courseId])
                            .fullTuitionNaira / 2
                        )
                      )}{' '}
                      (50% deposit)
                    </span>
                  )}
                </div>

                <div className="space-y-2 text-sm">
                  <div>
                    <p className="font-bold text-[var(--primary-color)]">Duration &amp; Format</p>
                    <p className="text-gray-600 dark:text-slate-400">{item.duration}</p>
                  </div>
                  <div>
                    <p className="font-bold text-[var(--primary-color)]">Ideal For</p>
                    <p className="text-gray-600 dark:text-slate-400">{item.idealFor}</p>
                  </div>
                </div>

                <div className="pt-2 space-y-2.5">
                  {!(pricingMap[item.courseId] ?? COURSE_PRICING[item.courseId]).isFree && (
                    <button
                      type="button"
                      onClick={() => onOpenCheckout(item.courseId)}
                      className="w-full px-5 py-3 rounded-[var(--button-rounded-radius)] bg-[#2E7D32] hover:bg-[#1B5E20] dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-slate-950 font-extrabold text-sm inline-flex items-center justify-center gap-2 shadow-sm transition-colors"
                    >
                      <i className="fa-solid fa-credit-card" aria-hidden="true" />
                      <span>
                        {paidCourseIds?.has(item.courseId)
                          ? 'Enrolled · View / Complete Payment'
                          : `Enroll & Pay ${formatNairaAmount(
                              (pricingMap[item.courseId] ?? COURSE_PRICING[item.courseId])
                                .fullTuitionNaira
                            )} (Paystack)`}
                      </span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => onOpenCourseAt(item.courseId, item.moduleId, null, null)}
                    className="w-full btn-primary-cta px-5 py-3 text-sm font-bold inline-flex items-center justify-center gap-2"
                  >
                    <i className="fa-solid fa-book-open" aria-hidden="true" />
                    <span>
                      {isSignedIn
                        ? 'Open Full Course Modules'
                        : item.courseId === 'course02'
                        ? 'Open 320 Illustrated Slides'
                        : item.courseId === 'course08' || item.courseId === 'course09'
                        ? 'Open 110 Illustrated Slides'
                        : item.courseId === 'course06'
                        ? 'Open 64 Illustrated Slides'
                        : item.courseId === 'course05'
                        ? 'Open 50-Slide MS Word Track'
                        : 'Start Illustrated Study Guide'}
                    </span>
                  </button>

                  {item.labMode && (
                    <button
                      type="button"
                      onClick={() =>
                        onOpenCourseAt(item.courseId, item.moduleId, null, null, item.labMode)
                      }
                      className="w-full px-5 py-3 rounded-[var(--button-rounded-radius)] tint-accent-12 text-[var(--accent-color)] font-bold text-sm hover:opacity-90 inline-flex items-center justify-center gap-2"
                    >
                      <i className="fa-solid fa-flask" aria-hidden="true" />
                      <span>{item.labLabel}</span>
                    </button>
                  )}

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenCourseAt(item.courseId, item.moduleId, 'setA', 'practice')}
                      className="btn-secondary-cta px-3 py-2.5 text-xs font-bold"
                    >
                      Practice Questions
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('/admission')}
                      className="px-3 py-2.5 rounded-[var(--button-rounded-radius)] border border-[var(--light-border-color)] text-xs font-bold text-[var(--dark-text-color)] hover:border-[var(--primary-color)] transition-colors"
                    >
                      Claim Physical Spot
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => openSyllabusModal(item.courseId, false)}
                    className="w-full px-4 py-2.5 rounded-[var(--button-rounded-radius)] border border-[var(--light-border-color)] text-xs font-bold text-[var(--primary-color)] hover:border-[var(--primary-color)] transition-colors inline-flex items-center justify-center gap-2"
                  >
                    <i className="fa-solid fa-print" aria-hidden="true" />
                    <span>Download / Print Course Syllabus</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Complete 7-Course Interactive Directory */}
      <section id="all-tracks" className="scroll-mt-32 py-14 sm:py-20 bg-[var(--light-background-color)] border-y border-[var(--light-border-color)]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 xl:px-12 space-y-10">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[var(--dark-text-color)]">
              All {COURSES_CATALOG.length} Interactive Academy Courses
            </h2>
            <p className="text-base text-gray-600 dark:text-slate-300">
              Select any course to enter its focused study workspace with illustrated slides,
              Instructor Notes, audio playback, step-by-step challenges &amp; projects, Set A/B
              exams, or download a printable curriculum syllabus.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {COURSES_CATALOG.map((course) => (
              <article
                key={course.id}
                className="rounded-2xl border border-[var(--light-border-color)] bg-white dark:bg-[#0B110F] p-6 flex flex-col justify-between gap-5 shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs font-bold">
                    <span className="text-[var(--primary-color)]">{course.code}</span>
                    <span className="font-mono text-[var(--gray-text-color)] tabular-nums">
                      {course.totalModules} Mod{course.totalModules > 1 ? 's' : ''} &bull;{' '}
                      {course.totalQuestions} Qs
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-xl font-bold font-heading text-[var(--dark-text-color)]">
                      {course.shortTitle}
                    </h3>
                  </div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-extrabold text-[#1B5E20] dark:text-emerald-400 font-mono tabular-nums">
                      {(pricingMap[course.id] ?? COURSE_PRICING[course.id]).isFree
                        ? 'Tuition: FREE'
                        : `Tuition: ${formatNairaAmount(
                            (pricingMap[course.id] ?? COURSE_PRICING[course.id]).fullTuitionNaira
                          )}`}
                    </span>
                    {paidCourseIds?.has(course.id) && (
                      <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-[11px] font-bold">
                        Paid
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-600 dark:text-slate-400 leading-relaxed">{course.audienceNote}</p>
                  {course.openSourceLicense && (
                    <p className="text-xs font-mono text-[var(--primary-color)]">
                      Open-Source Curriculum ({course.openSourceLicense})
                    </p>
                  )}
                </div>

                <div className="pt-4 border-t border-[var(--light-border-color)] space-y-2">
                  {!(pricingMap[course.id] ?? COURSE_PRICING[course.id]).isFree && (
                    <button
                      type="button"
                      onClick={() => onOpenCheckout(course.id)}
                      className="w-full py-2.5 px-4 rounded-[var(--button-rounded-radius)] bg-[#2E7D32] hover:bg-[#1B5E20] dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-slate-950 text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <i className="fa-solid fa-credit-card" aria-hidden="true" />
                      <span>
                        {paidCourseIds?.has(course.id)
                          ? 'Enrolled · Manage Payment'
                          : `Pay Tuition · ${formatNairaAmount(
                              (pricingMap[course.id] ?? COURSE_PRICING[course.id]).fullTuitionNaira
                            )}`}
                      </span>
                    </button>
                  )}

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenCourseAt(course.id, course.modules[0].id, null, null)}
                      className="btn-primary-cta px-4 py-2.5 text-xs font-bold"
                    >
                      {isSignedIn ? 'Study Course' : 'Open Class'}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onOpenCourseAt(course.id, course.modules[0].id, 'setA', 'practice')
                      }
                      className="btn-secondary-cta px-4 py-2.5 text-xs font-bold"
                    >
                      Practice Qs
                    </button>
                  </div>

                  {course.id === 'course01' && (
                    <button
                      type="button"
                      onClick={() =>
                        onOpenCourseAt('course01', course.modules[0].id, null, null, 'computers')
                      }
                      className="w-full py-2 px-3 rounded-[var(--button-rounded-radius)] tint-sky-15 text-[var(--primary-color)] text-xs font-bold"
                    >
                      16 Interactive Computer Steps
                    </button>
                  )}
                  {course.id === 'course02' && (
                    <button
                      type="button"
                      onClick={() =>
                        onOpenCourseAt('course02', course.modules[0].id, null, null, 'rwd')
                      }
                      className="w-full py-2 px-3 rounded-[var(--button-rounded-radius)] tint-sky-15 text-[var(--primary-color)] text-xs font-bold"
                    >
                      20 RWD Coding Challenges
                    </button>
                  )}
                  {course.id === 'course06' && (
                    <button
                      type="button"
                      onClick={() =>
                        onOpenCourseAt('course06', course.modules[0].id, null, null, 'excel')
                      }
                      className="w-full py-2 px-3 rounded-[var(--button-rounded-radius)] tint-accent-12 text-[var(--accent-color)] text-xs font-bold"
                    >
                      Live Excel Formula Lab
                    </button>
                  )}
                  {course.id === 'course07' && (
                    <button
                      type="button"
                      onClick={() =>
                        onOpenCourseAt('course07', course.modules[0].id, null, null, 'cyber')
                      }
                      className="w-full py-2 px-3 rounded-[var(--button-rounded-radius)] tint-primary-15 text-[var(--primary-color)] text-xs font-bold"
                    >
                      6 Cyber Defense Missions
                    </button>
                  )}
                  {course.id === 'course08' && (
                    <button
                      type="button"
                      onClick={() =>
                        onOpenCourseAt('course08', course.modules[0].id, null, null, 'ads')
                      }
                      className="w-full py-2 px-3 rounded-[var(--button-rounded-radius)] tint-accent-12 text-[var(--accent-color)] text-xs font-bold"
                    >
                      16 Google &amp; YouTube Ads Projects
                    </button>
                  )}
                  {course.id === 'course09' && (
                    <button
                      type="button"
                      onClick={() =>
                        onOpenCourseAt('course09', course.modules[0].id, null, null, 'video')
                      }
                      className="w-full py-2 px-3 rounded-[var(--button-rounded-radius)] tint-sky-15 text-[var(--primary-color)] text-xs font-bold"
                    >
                      16 CapCut Video Editing Projects
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => openSyllabusModal(course.id, false)}
                    className="w-full py-2 px-3 rounded-[var(--button-rounded-radius)] border border-[var(--light-border-color)] text-xs font-bold text-[var(--dark-text-color)] hover:border-[var(--primary-color)] hover:text-[var(--primary-color)] transition-colors inline-flex items-center justify-center gap-1.5"
                  >
                    <i className="fa-solid fa-file-arrow-down" aria-hidden="true" />
                    <span>Download / Print Syllabus</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Course Comparison Table */}
      <section id="comparison" className="scroll-mt-32 py-14 sm:py-20 bg-[#FAFDFA] dark:bg-[#050C07] transition-colors">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 xl:px-12 space-y-6">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold font-heading text-[var(--dark-text-color)]">
              Course Comparison at a Glance
            </h2>
            <p className="text-sm sm:text-base text-gray-600 dark:text-slate-300">
              Compare modules, practice bank size, interactive coding &amp; spreadsheet labs, and
              printable syllabi across all programs.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[var(--light-border-color)] bg-white dark:bg-[#0B110F] shadow-sm">
            <table className="w-full text-left border-collapse min-w-[720px]">
              <thead>
                <tr className="bg-[var(--light-background-color)] border-b border-[var(--light-border-color)] text-xs uppercase tracking-wider text-[var(--primary-color)] font-bold">
                  <th className="py-4 px-5">Program</th>
                  <th className="py-4 px-5">Modules</th>
                  <th className="py-4 px-5">Practice Bank</th>
                  <th className="py-4 px-5">Tuition (NGN)</th>
                  <th className="py-4 px-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--light-border-color)] text-sm">
                {COURSES_CATALOG.map((course) => (
                  <tr key={course.id} className="hover:bg-[var(--light-background-color)]">
                    <td className="py-4 px-5 font-bold text-[var(--dark-text-color)]">
                      {course.shortTitle}
                    </td>
                    <td className="py-4 px-5 text-gray-600 dark:text-slate-300">{course.totalModules} Modules</td>
                    <td className="py-4 px-5 font-mono text-gray-700 dark:text-slate-300">
                      {course.totalQuestions} Questions
                    </td>
                    <td className="py-4 px-5 font-mono font-bold text-[#1B5E20] dark:text-emerald-400 tabular-nums">
                      {(pricingMap[course.id] ?? COURSE_PRICING[course.id]).isFree
                        ? 'FREE'
                        : formatNairaAmount(
                            (pricingMap[course.id] ?? COURSE_PRICING[course.id]).fullTuitionNaira
                          )}
                    </td>
                    <td className="py-4 px-5 text-right">
                      <div className="inline-flex items-center justify-end gap-2">
                        {!(pricingMap[course.id] ?? COURSE_PRICING[course.id]).isFree && (
                          <button
                            type="button"
                            onClick={() => onOpenCheckout(course.id)}
                            className="px-3 py-1.5 rounded-[var(--button-rounded-radius)] bg-[#2E7D32] dark:bg-emerald-500 text-white dark:text-slate-950 text-xs font-bold hover:bg-[#1B5E20] dark:hover:bg-emerald-400"
                          >
                            {paidCourseIds?.has(course.id) ? 'Paid' : 'Pay Now'}
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => openSyllabusModal(course.id, false)}
                          className="px-3 py-1.5 rounded-[var(--button-rounded-radius)] border border-[var(--light-border-color)] text-xs font-bold text-[var(--dark-text-color)] hover:border-[var(--primary-color)]"
                        >
                          Syllabus
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenCourseAt(course.id, course.modules[0].id, null, null)}
                          className="btn-secondary-cta px-3.5 py-1.5 text-xs font-bold"
                        >
                          Open Course
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {syllabusCourseId && (
        <SyllabusPreviewModal
          initialCourseId={syllabusCourseId}
          allowCourseSwitch={syllabusAllowSwitch}
          onClose={() => setSyllabusCourseId(null)}
        />
      )}
    </div>
  );
}
