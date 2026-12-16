import { useState } from 'react';
import {
  COURSES_CATALOG,
  TOTAL_ACADEMY_QUESTIONS,
} from '../data/coursesCatalog';
import { COURSE_PRICING, buildDefaultCoursePricingMap, formatNairaAmount } from '../data/coursePricing';
import heroStudentSkillsImg from '../assets/images/hero_student_skills_1796980031388.jpg';
import whyChooseClassroomImg from '../assets/images/why_choose_classroom_1796980030916.jpg';
import { WhyLearnSection } from './WhyLearnSection';
import type { PageRoute } from '../lib/routes';
import type {
  AppConfig,
  CourseCatalogItem,
  CourseId,
  CoursePricingRuntimeItem,
  CourseTestSetId,
  DailySpark,
  SavedSparkState,
  TestimonialRecord,
} from '../types/academy';

interface UpcomingCourseItem {
  id: string;
  title: string;
  trackLabel: string;
  summary: string;
  etaLabel: string;
  baseVotes: number;
}

const UPCOMING_COURSES: UpcomingCourseItem[] = [
  {
    id: 'upcoming-sql',
    title: 'SQL & Relational Databases',
    trackLabel: 'Data Engineering Track',
    summary:
      'Query PostgreSQL and real business tables with JOINs, aggregations, window functions, and schema design.',
    etaLabel: 'Coming Next · 2027',
    baseVotes: 94,
  },
  {
    id: 'upcoming-powerbi',
    title: 'Power BI Executive Dashboards',
    trackLabel: 'Business Intelligence Track',
    summary:
      'Connect live datasets, model DAX measures, and publish interactive KPI and revenue dashboards.',
    etaLabel: 'In Production · 2027',
    baseVotes: 81,
  },
  {
    id: 'upcoming-python',
    title: 'Python Programming & Automation',
    trackLabel: 'Software & Data Track',
    summary:
      'Automate Excel workflows, clean structured spreadsheets, and build backend APIs step by step.',
    etaLabel: 'In Production · 2027',
    baseVotes: 112,
  },
  {
    id: 'upcoming-design',
    title: 'Graphic Design & Content Creation',
    trackLabel: 'Creative Digital Media',
    summary:
      'Design high-converting flyers, brand kits, social carousels, and clean short-form media.',
    etaLabel: 'Planned · 2027',
    baseVotes: 67,
  },
];

interface HomePageViewProps {
  appConfig: AppConfig;
  featuredSpark: DailySpark;
  savedSparksMap: Record<string, SavedSparkState>;
  publishedTestimonials: TestimonialRecord[];
  isSignedIn: boolean;
  isAdmin: boolean;
  upcomingVotes: Record<string, boolean>;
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
  onToggleSparkSave: (spark: DailySpark) => void;
  onToggleSparkLike: (spark: DailySpark) => void;
  onOpenAllSparks: () => void;
  onShareSpark: (spark: DailySpark) => void;
  onOpenAuth: (mode?: 'signin' | 'signup') => void;
  onOpenStudentTestimonialEditor: () => void;
  onVoteUpcoming: (id: string) => void;
}

export function HomePageView({
  appConfig,
  featuredSpark,
  savedSparksMap,
  publishedTestimonials,
  isSignedIn,
  isAdmin,
  upcomingVotes,
  paidCourseIds,
  coursePricingMap,
  onNavigate,
  onOpenCourseAt,
  onOpenCheckout,
  onToggleSparkSave,
  onToggleSparkLike,
  onOpenAllSparks,
  onShareSpark,
  onOpenAuth,
  onOpenStudentTestimonialEditor,
  onVoteUpcoming,
}: HomePageViewProps) {
  const [showAllTracks, setShowAllTracks] = useState(false);
  const pricingMap = coursePricingMap ?? buildDefaultCoursePricingMap();
  const getLivePricing = (id: CourseId) => pricingMap[id] ?? COURSE_PRICING[id];
  const isCourseFree = (id: CourseId) => Boolean(pricingMap[id]?.isFree);
  const formatFeaturedBadge = (id: CourseId) => {
    const p = getLivePricing(id);
    if (isCourseFree(id)) return 'FREE · Open';
    if (paidCourseIds?.has(id)) return 'Paid · Enrolled';
    return formatNairaAmount(p.fullTuitionNaira);
  };
  const formatFeaturedPrimaryCta = (id: CourseId) => {
    const p = getLivePricing(id);
    if (isCourseFree(id)) return 'Start Free Course';
    if (paidCourseIds?.has(id)) return 'Open Paid Course';
    return `Enroll & Pay ${formatNairaAmount(p.fullTuitionNaira)}`;
  };

  const featuredLiked = Boolean(savedSparksMap[featuredSpark.id]?.liked);
  const featuredSaved = Boolean(savedSparksMap[featuredSpark.id]?.saved);

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden hero-gradient-bg pt-10 pb-20 sm:pt-16 sm:pb-28 lg:pt-24 lg:pb-32">
        <div className="absolute inset-0 bg-dot-grid pointer-events-none" aria-hidden="true" />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 xl:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 xl:gap-16 items-center">
            {/* Left Content */}
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full tint-sky-15 text-[var(--primary-color)] text-sm font-semibold">
                <i className="fa-solid fa-location-dot text-[var(--accent-color)]" aria-hidden="true" />
                <span>Premier Computer Training in Jos &amp; Lagos</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading text-[var(--dark-text-color)] leading-[1.12] tracking-tight">
                Master Essential{' '}
                <span className="text-[var(--primary-color)]">Digital Skills</span> for Today&apos;s
                World
              </h1>

              <p className="text-base sm:text-lg text-gray-700 dark:text-slate-300 leading-relaxed max-w-xl">
                Transform your career with hands-on training in Excel, Microsoft Office,
                Cybersecurity, AI, and Web Development. Practice coding step by step with
                interactive browser challenges and real projects—taught by experienced instructors
                in Jos, Lagos, and online.
              </p>

              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-4 pt-2">
                <a
                  href="/admission"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/admission');
                  }}
                  className="group btn-primary-cta px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-xl inline-flex items-center justify-center gap-3"
                >
                  <span>Claim Your Spot</span>
                  <i
                    className="fa-solid fa-arrow-right transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href="/courses"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/courses');
                  }}
                  className="btn-secondary-cta px-8 py-4 text-lg font-semibold inline-flex items-center justify-center gap-2"
                >
                  <span>Explore Courses</span>
                </a>
              </div>

              <p className="text-sm text-gray-600 dark:text-slate-400 font-medium flex items-center gap-2 pt-1">
                <i className="fa-solid fa-circle-check text-[var(--accent-color)]" aria-hidden="true" />
                <span>Flexible schedules &bull; Interactive coding challenges &bull; Expert instructors</span>
              </p>
            </div>

            {/* Right Visual */}
            <div className="relative">
              {/* Blurred decorative blobs */}
              <div
                aria-hidden="true"
                className="absolute -top-8 -right-8 w-56 h-56 rounded-full blur-3xl opacity-20 pointer-events-none"
                style={{ backgroundColor: 'var(--accent-color)' }}
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-8 -left-8 w-64 h-64 rounded-full blur-3xl opacity-25 pointer-events-none"
                style={{ backgroundColor: 'var(--accent3-color)' }}
              />

              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white dark:border-slate-700 bg-white dark:bg-[#0B110F] group">
                <img
                  src={heroStudentSkillsImg}
                  alt="Nigerian student practicing Excel analytics and AI workflows on a laptop at Intech Digital Academy"
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Floating Stat Card 1: Top Right (bounded safely inside column) */}
              <div className="hidden sm:flex items-center gap-3 absolute top-3 right-3 lg:-top-4 lg:right-2 bg-white/95 dark:bg-[#0B110F]/95 backdrop-blur rounded-xl shadow-lg border border-[var(--light-border-color)] px-4 py-3">
                <div className="w-11 h-11 rounded-xl tint-accent-12 flex items-center justify-center text-[var(--accent-color)] text-lg">
                  <i className="fa-solid fa-users" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-base font-bold font-heading text-[var(--dark-text-color)] leading-tight">
                    500+ Students Trained
                  </p>
                  <p className="text-xs text-[var(--gray-text-color)]">Jos, Lagos &amp; Online</p>
                </div>
              </div>

              {/* Floating Stat Card 2: Bottom Left (bounded safely inside column) */}
              <div className="hidden sm:flex items-center gap-3 absolute bottom-3 left-3 lg:-bottom-4 lg:left-2 bg-white/95 dark:bg-[#0B110F]/95 backdrop-blur rounded-xl shadow-lg border border-[var(--light-border-color)] px-4 py-3">
                <div className="w-11 h-11 rounded-xl tint-accent2-15 flex items-center justify-center text-[var(--accent2-color)] text-lg">
                  <i className="fa-solid fa-graduation-cap" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-base font-bold font-heading text-[var(--dark-text-color)] leading-tight">
                    {COURSES_CATALOG.length} Expert Courses
                  </p>
                  <p className="text-xs text-[var(--gray-text-color)]">
                    {TOTAL_ACADEMY_QUESTIONS.toLocaleString()}+ Practice Questions
                  </p>
                </div>
              </div>

              {/* Mobile Compact Stat Cards */}
              <div className="grid grid-cols-2 gap-3 mt-4 sm:hidden">
                <div className="rounded-xl bg-white dark:bg-[#0B110F] border border-[var(--light-border-color)] p-3.5 flex items-center gap-2.5 shadow-sm">
                  <div className="w-9 h-9 rounded-lg tint-accent-12 flex items-center justify-center text-[var(--accent-color)] text-sm shrink-0">
                    <i className="fa-solid fa-users" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold font-heading text-[var(--dark-text-color)] leading-tight">
                      500+ Trained
                    </p>
                    <p className="text-[11px] text-[var(--gray-text-color)] truncate">Jos &amp; Lagos</p>
                  </div>
                </div>
                <div className="rounded-xl bg-white dark:bg-[#0B110F] border border-[var(--light-border-color)] p-3.5 flex items-center gap-2.5 shadow-sm">
                  <div className="w-9 h-9 rounded-lg tint-accent2-15 flex items-center justify-center text-[var(--accent2-color)] text-sm shrink-0">
                    <i className="fa-solid fa-graduation-cap" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold font-heading text-[var(--dark-text-color)] leading-tight">
                      {COURSES_CATALOG.length} Courses
                    </p>
                    <p className="text-[11px] text-[var(--gray-text-color)] truncate">
                      {TOTAL_ACADEMY_QUESTIONS.toLocaleString()}+ Qs
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Wave Divider pointing cleanly into Popular Courses */}
        <div className="absolute bottom-0 left-0 right-0 overflow-hidden leading-none pointer-events-none">
          <svg
            viewBox="0 0 1440 90"
            preserveAspectRatio="none"
            className="w-full h-12 sm:h-16 block"
            aria-hidden="true"
          >
            <path
              className="fill-[#FAFDFA] dark:fill-[#050C07] transition-colors"
              d="M0,90 C360,15 1080,15 1440,90 L1440,90 L0,90 Z"
            />
          </svg>
        </div>
      </section>

      {/* 2. OUR POPULAR COURSES */}
      <section className="py-14 sm:py-20 lg:py-24 bg-[#FAFDFA] dark:bg-[#050C07] transition-colors">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 xl:px-12 space-y-10 sm:space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-[var(--dark-text-color)]">
              Our Popular Courses
            </h2>
            <p className="text-base sm:text-lg text-[var(--gray-text-color)]">
              Hands-on training programs designed to give you job-ready skills in the most
              in-demand technologies
            </p>
          </div>

          {/* 6 Flagship & Best Seller Course Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-7">
            {/* Card 1: Microsoft Excel */}
            <article className="group rounded-2xl border border-[var(--light-border-color)] bg-white dark:bg-[#0B110F] p-5 sm:p-7 flex flex-col justify-between gap-6 shadow-sm hover:-translate-y-2 hover:shadow-xl transition-all duration-300">
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="w-16 h-16 rounded-2xl tint-accent-12 text-[var(--accent-color)] flex items-center justify-center text-2xl transition-transform duration-300 group-hover:scale-110">
                    <i className="fa-solid fa-table" aria-hidden="true" />
                  </div>
                  <span className="px-2.5 py-1 rounded text-xs font-extrabold font-mono tabular-nums bg-[#E8F5E9] dark:bg-emerald-950/60 text-[#1B5E20] dark:text-emerald-300">
                    {formatFeaturedBadge('course06')}
                  </span>
                </div>
                <h3 className="text-xl font-bold font-heading text-[var(--dark-text-color)]">
                  Microsoft Excel
                </h3>
                <p className="text-sm sm:text-base text-gray-600 dark:text-slate-300 leading-relaxed">
                  64 illustrated slides with MS Excel screen guides, Instructor Notes, formulas,
                  PivotTables, Power Query &amp; a live Formula Lab
                </p>
              </div>
              <div className="space-y-3 pt-2">
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      isCourseFree('course06') || paidCourseIds?.has('course06')
                        ? onOpenCourseAt('course06', 'course06-mod-1', null, null, 'study')
                        : onOpenCheckout('course06')
                    }
                    className="flex-1 min-w-[160px] px-4 py-2.5 rounded-[var(--button-rounded-radius)] bg-[#2E7D32] hover:bg-[#1B5E20] dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-slate-950 text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 transition-colors shadow-sm"
                  >
                    <i
                      className={`fa-solid ${
                        isCourseFree('course06') || paidCourseIds?.has('course06')
                          ? 'fa-play'
                          : 'fa-credit-card'
                      } text-xs`}
                      aria-hidden="true"
                    />
                    <span>{formatFeaturedPrimaryCta('course06')}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('/courses', '#excel')}
                    className="btn-secondary-cta px-3.5 py-2.5 text-xs font-bold inline-flex items-center justify-center gap-1.5"
                  >
                    <span>View Syllabus</span>
                    <i className="fa-solid fa-arrow-right text-[11px]" aria-hidden="true" />
                  </button>
                </div>
                <div className="flex flex-wrap gap-x-4 gap-y-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenCourseAt('course06', 'course06-mod-1', null, null, 'study')
                    }
                    className="text-xs font-bold text-[var(--primary-color)] hover:underline inline-flex items-center gap-1"
                  >
                    <i className="fa-solid fa-book-open text-[10px]" aria-hidden="true" />
                    <span>64 Illustrated Slides</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenCourseAt('course06', 'course06-mod-1', null, null, 'excel')
                    }
                    className="text-xs font-bold text-[var(--accent-color)] hover:underline inline-flex items-center gap-1"
                  >
                    <i className="fa-solid fa-play text-[10px]" aria-hidden="true" />
                    <span>Formula Lab</span>
                  </button>
                </div>
              </div>
            </article>

            {/* Card 2: MS-Office Suite */}
            <article className="group rounded-2xl border border-[var(--light-border-color)] bg-white dark:bg-[#0B110F] p-5 sm:p-7 flex flex-col justify-between gap-6 shadow-sm hover:-translate-y-2 hover:shadow-xl transition-all duration-300">
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="w-16 h-16 rounded-2xl tint-accent2-15 text-[var(--accent2-color)] flex items-center justify-center text-2xl transition-transform duration-300 group-hover:scale-110">
                    <i className="fa-solid fa-file-word" aria-hidden="true" />
                  </div>
                  <span className="px-2.5 py-1 rounded text-xs font-extrabold font-mono tabular-nums bg-[#E8F5E9] dark:bg-emerald-950/60 text-[#1B5E20] dark:text-emerald-300">
                    {formatFeaturedBadge('course05')}
                  </span>
                </div>
                <h3 className="text-xl font-bold font-heading text-[var(--dark-text-color)]">
                  MS-Office Suite
                </h3>
                <p className="text-sm sm:text-base text-gray-600 dark:text-slate-300 leading-relaxed">
                  Includes a full 50-slide illustrated Microsoft Word course with Instructor Notes,
                  plus Windows 10/11, Excel Basics &amp; PowerPoint
                </p>
              </div>
              <div className="space-y-3 pt-2">
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      isCourseFree('course05') || paidCourseIds?.has('course05')
                        ? onOpenCourseAt('course05', 'course01-mod-3', null, null, 'study')
                        : onOpenCheckout('course05')
                    }
                    className="flex-1 min-w-[160px] px-4 py-2.5 rounded-[var(--button-rounded-radius)] bg-[#2E7D32] hover:bg-[#1B5E20] dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-slate-950 text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 transition-colors shadow-sm"
                  >
                    <i
                      className={`fa-solid ${
                        isCourseFree('course05') || paidCourseIds?.has('course05')
                          ? 'fa-play'
                          : 'fa-credit-card'
                      } text-xs`}
                      aria-hidden="true"
                    />
                    <span>{formatFeaturedPrimaryCta('course05')}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('/courses', '#ms-office')}
                    className="btn-secondary-cta px-3.5 py-2.5 text-xs font-bold inline-flex items-center justify-center gap-1.5"
                  >
                    <span>View Syllabus</span>
                    <i className="fa-solid fa-arrow-right text-[11px]" aria-hidden="true" />
                  </button>
                </div>
                <div className="flex flex-wrap gap-x-4 gap-y-1.5">
                  <button
                    type="button"
                    onClick={() => onOpenCourseAt('course05', 'course01-mod-3', null, null, 'study')}
                    className="text-xs font-bold text-[var(--accent2-color)] hover:underline inline-flex items-center gap-1"
                  >
                    <i className="fa-solid fa-book-open text-[10px]" aria-hidden="true" />
                    <span>MS Word (50 Slides)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenCourseAt('course05', 'course01-mod-2', null, null, 'study')}
                    className="text-xs font-bold text-[var(--primary-color)] hover:underline inline-flex items-center gap-1"
                  >
                    <span>All Office Modules</span>
                  </button>
                </div>
              </div>
            </article>

            {/* Card 3: Cybersecurity Fundamentals */}
            <article className="group rounded-2xl border border-[var(--light-border-color)] bg-white dark:bg-[#0B110F] p-5 sm:p-7 flex flex-col justify-between gap-6 shadow-sm hover:-translate-y-2 hover:shadow-xl transition-all duration-300">
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="w-16 h-16 rounded-2xl tint-sky-15 text-[var(--primary-color)] flex items-center justify-center text-2xl transition-transform duration-300 group-hover:scale-110">
                    <i className="fa-solid fa-shield-halved" aria-hidden="true" />
                  </div>
                  <span className="px-2.5 py-1 rounded text-xs font-extrabold font-mono tabular-nums bg-[#E8F5E9] dark:bg-emerald-950/60 text-[#1B5E20] dark:text-emerald-300">
                    {formatFeaturedBadge('course07')}
                  </span>
                </div>
                <h3 className="text-xl font-bold font-heading text-[var(--dark-text-color)]">
                  Cybersecurity Fundamentals
                </h3>
                <p className="text-sm sm:text-base text-gray-600 dark:text-slate-300 leading-relaxed">
                  Learn the CIA Triad, Zero Trust, network defense, phishing detection, and cloud
                  security workflows
                </p>
              </div>
              <div className="space-y-3 pt-2">
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      isCourseFree('course07') || paidCourseIds?.has('course07')
                        ? onOpenCourseAt('course07', 'course07-mod-1', null, null, 'cyber')
                        : onOpenCheckout('course07')
                    }
                    className="flex-1 min-w-[160px] px-4 py-2.5 rounded-[var(--button-rounded-radius)] bg-[#2E7D32] hover:bg-[#1B5E20] dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-slate-950 text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 transition-colors shadow-sm"
                  >
                    <i
                      className={`fa-solid ${
                        isCourseFree('course07') || paidCourseIds?.has('course07')
                          ? 'fa-play'
                          : 'fa-credit-card'
                      } text-xs`}
                      aria-hidden="true"
                    />
                    <span>{formatFeaturedPrimaryCta('course07')}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('/courses', '#cybersecurity')}
                    className="btn-secondary-cta px-3.5 py-2.5 text-xs font-bold inline-flex items-center justify-center gap-1.5"
                  >
                    <span>View Syllabus</span>
                    <i className="fa-solid fa-arrow-right text-[11px]" aria-hidden="true" />
                  </button>
                </div>
                <div className="flex flex-wrap gap-x-4 gap-y-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenCourseAt('course07', 'course07-mod-1', null, null, 'cyber')
                    }
                    className="text-xs font-bold text-[var(--primary-color)] hover:underline inline-flex items-center gap-1"
                  >
                    <i className="fa-solid fa-shield text-[10px]" aria-hidden="true" />
                    <span>Open Cyber Defense Lab</span>
                  </button>
                </div>
              </div>
            </article>

            {/* Card 4: Responsive Web Design (Featured Gradient Card) */}
            <article className="group relative overflow-hidden rounded-2xl cta-gradient-bg text-white p-5 sm:p-7 flex flex-col justify-between gap-6 shadow-md hover:-translate-y-2 hover:shadow-xl transition-all duration-300">
              {/* Soft top-right decorative circle */}
              <div
                aria-hidden="true"
                className="absolute -top-10 -right-10 w-36 h-36 rounded-full tint-white-10 pointer-events-none"
              />

              <div className="relative z-10 space-y-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="w-16 h-16 rounded-full tint-white-20 text-white flex items-center justify-center text-2xl transition-transform duration-300 group-hover:scale-110">
                    <i className="fa-solid fa-code" aria-hidden="true" />
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span
                      className="px-2.5 py-1 rounded text-xs font-bold uppercase tracking-wide text-white"
                      style={{ backgroundColor: 'var(--accent-color)' }}
                    >
                      POPULAR
                    </span>
                    <span className="px-2.5 py-0.5 rounded text-xs font-extrabold font-mono tabular-nums bg-white/20 text-white">
                      {formatFeaturedBadge('course02')}
                    </span>
                  </div>
                </div>
                <h3 className="text-xl font-bold font-heading text-white">
                  Responsive Web Design
                </h3>
                <p className="text-sm sm:text-base text-white leading-relaxed opacity-95">
                  320 illustrated HTML5 &amp; CSS3 slides with Instructor Notes + 20 interactive
                  coding challenges, live split-screen previews, Box Model, Flexbox &amp; Grid
                </p>
              </div>
              <div className="relative z-10 space-y-3 pt-2">
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      isCourseFree('course02') || paidCourseIds?.has('course02')
                        ? onOpenCourseAt('course02', 'course02-mod-1', null, null, 'study')
                        : onOpenCheckout('course02')
                    }
                    className="flex-1 min-w-[160px] px-4 py-2.5 rounded-[var(--button-rounded-radius)] bg-white text-[#1B5E20] hover:bg-[#E8F5E9] text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 transition-colors shadow-sm"
                  >
                    <i
                      className={`fa-solid ${
                        isCourseFree('course02') || paidCourseIds?.has('course02')
                          ? 'fa-play'
                          : 'fa-credit-card'
                      } text-xs`}
                      aria-hidden="true"
                    />
                    <span>{formatFeaturedPrimaryCta('course02')}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('/courses', '#web-design')}
                    className="px-3.5 py-2.5 rounded-[var(--button-rounded-radius)] tint-white-20 text-white hover:opacity-90 text-xs font-bold inline-flex items-center justify-center gap-1.5"
                  >
                    <span>View Syllabus</span>
                    <i className="fa-solid fa-arrow-right text-[11px]" aria-hidden="true" />
                  </button>
                </div>
                <div className="flex flex-wrap gap-x-4 gap-y-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenCourseAt('course02', 'course02-mod-1', null, null, 'study')
                    }
                    className="text-xs font-bold text-white hover:underline inline-flex items-center gap-1"
                  >
                    <i className="fa-solid fa-book-open text-[10px]" aria-hidden="true" />
                    <span>320 Illustrated Slides</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenCourseAt('course02', 'course02-mod-1', null, null, 'rwd')
                    }
                    className="text-xs font-bold text-[#E6F7EF] hover:underline inline-flex items-center gap-1"
                  >
                    <i className="fa-solid fa-laptop-code text-[10px]" aria-hidden="true" />
                    <span>20 Coding Challenges</span>
                  </button>
                </div>
              </div>
            </article>

            {/* Card 5: Google Ads Mastery (incl. YouTube) — Best Seller */}
            <article className="group rounded-2xl border border-[var(--light-border-color)] bg-white dark:bg-[#0B110F] p-5 sm:p-7 flex flex-col justify-between gap-6 shadow-sm hover:-translate-y-2 hover:shadow-xl transition-all duration-300">
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="w-16 h-16 rounded-2xl tint-accent-12 text-[var(--accent-color)] flex items-center justify-center text-2xl transition-transform duration-300 group-hover:scale-110">
                    <i className="fa-solid fa-bullseye" aria-hidden="true" />
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className="px-2.5 py-1 rounded text-[11px] font-bold uppercase tracking-wide tint-accent-12 text-[var(--accent-color)]">
                      Best Seller
                    </span>
                    <span className="px-2.5 py-0.5 rounded text-xs font-extrabold font-mono tabular-nums bg-[#E8F5E9] dark:bg-emerald-950/60 text-[#1B5E20] dark:text-emerald-300">
                      {formatFeaturedBadge('course08')}
                    </span>
                  </div>
                </div>
                <h3 className="text-xl font-bold font-heading text-[var(--dark-text-color)]">
                  Google Ads Mastery (Incl. YouTube)
                </h3>
                <p className="text-sm sm:text-base text-gray-600 dark:text-slate-300 leading-relaxed">
                  110 illustrated slides with Instructor Notes + 16 live campaign projects across
                  Google Search, GTM/GA4 Conversions, YouTube ABCD &amp; Shorts funnels, and PMax
                </p>
              </div>
              <div className="space-y-3 pt-2">
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      isCourseFree('course08') || paidCourseIds?.has('course08')
                        ? onOpenCourseAt('course08', 'course08-mod-1', null, null, 'study')
                        : onOpenCheckout('course08')
                    }
                    className="flex-1 min-w-[160px] px-4 py-2.5 rounded-[var(--button-rounded-radius)] bg-[#2E7D32] hover:bg-[#1B5E20] dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-slate-950 text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 transition-colors shadow-sm"
                  >
                    <i
                      className={`fa-solid ${
                        isCourseFree('course08') || paidCourseIds?.has('course08')
                          ? 'fa-play'
                          : 'fa-credit-card'
                      } text-xs`}
                      aria-hidden="true"
                    />
                    <span>{formatFeaturedPrimaryCta('course08')}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('/courses', '#google-ads')}
                    className="btn-secondary-cta px-3.5 py-2.5 text-xs font-bold inline-flex items-center justify-center gap-1.5"
                  >
                    <span>View Syllabus</span>
                    <i className="fa-solid fa-arrow-right text-[11px]" aria-hidden="true" />
                  </button>
                </div>
                <div className="flex flex-wrap gap-x-4 gap-y-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenCourseAt('course08', 'course08-mod-1', null, null, 'study')
                    }
                    className="text-xs font-bold text-[var(--primary-color)] hover:underline inline-flex items-center gap-1"
                  >
                    <i className="fa-solid fa-book-open text-[10px]" aria-hidden="true" />
                    <span>110 Illustrated Slides</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenCourseAt('course08', 'course08-mod-1', null, null, 'ads')
                    }
                    className="text-xs font-bold text-[var(--accent-color)] hover:underline inline-flex items-center gap-1"
                  >
                    <i className="fa-solid fa-play text-[10px]" aria-hidden="true" />
                    <span>16 Ads Projects</span>
                  </button>
                </div>
              </div>
            </article>

            {/* Card 6: Video Editing & CapCut Edit — Best Seller */}
            <article className="group rounded-2xl border border-[var(--light-border-color)] bg-white dark:bg-[#0B110F] p-5 sm:p-7 flex flex-col justify-between gap-6 shadow-sm hover:-translate-y-2 hover:shadow-xl transition-all duration-300">
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="w-16 h-16 rounded-2xl tint-sky-15 text-[var(--primary-color)] flex items-center justify-center text-2xl transition-transform duration-300 group-hover:scale-110">
                    <i className="fa-solid fa-clapperboard" aria-hidden="true" />
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className="px-2.5 py-1 rounded text-[11px] font-bold uppercase tracking-wide tint-primary-15 text-[var(--primary-color)]">
                      Best Seller
                    </span>
                    <span className="px-2.5 py-0.5 rounded text-xs font-extrabold font-mono tabular-nums bg-[#E8F5E9] dark:bg-emerald-950/60 text-[#1B5E20] dark:text-emerald-300">
                      {formatFeaturedBadge('course09')}
                    </span>
                  </div>
                </div>
                <h3 className="text-xl font-bold font-heading text-[var(--dark-text-color)]">
                  Video Editing &amp; CapCut Edit
                </h3>
                <p className="text-sm sm:text-base text-gray-600 dark:text-slate-300 leading-relaxed">
                  110 illustrated slides with timeline visuals + 16 interactive CapCut Studio
                  projects covering J-Cuts, -14 LUFS sound, Safe-Zone captions &amp; Rec.709 grading
                </p>
              </div>
              <div className="space-y-3 pt-2">
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      isCourseFree('course09') || paidCourseIds?.has('course09')
                        ? onOpenCourseAt('course09', 'course09-mod-1', null, null, 'study')
                        : onOpenCheckout('course09')
                    }
                    className="flex-1 min-w-[160px] px-4 py-2.5 rounded-[var(--button-rounded-radius)] bg-[#2E7D32] hover:bg-[#1B5E20] dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-slate-950 text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 transition-colors shadow-sm"
                  >
                    <i
                      className={`fa-solid ${
                        isCourseFree('course09') || paidCourseIds?.has('course09')
                          ? 'fa-play'
                          : 'fa-credit-card'
                      } text-xs`}
                      aria-hidden="true"
                    />
                    <span>{formatFeaturedPrimaryCta('course09')}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('/courses', '#video-editing')}
                    className="btn-secondary-cta px-3.5 py-2.5 text-xs font-bold inline-flex items-center justify-center gap-1.5"
                  >
                    <span>View Syllabus</span>
                    <i className="fa-solid fa-arrow-right text-[11px]" aria-hidden="true" />
                  </button>
                </div>
                <div className="flex flex-wrap gap-x-4 gap-y-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenCourseAt('course09', 'course09-mod-1', null, null, 'study')
                    }
                    className="text-xs font-bold text-[var(--primary-color)] hover:underline inline-flex items-center gap-1"
                  >
                    <i className="fa-solid fa-book-open text-[10px]" aria-hidden="true" />
                    <span>110 Illustrated Slides</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenCourseAt('course09', 'course09-mod-1', null, null, 'video')
                    }
                    className="text-xs font-bold text-[var(--accent-color)] hover:underline inline-flex items-center gap-1"
                  >
                    <i className="fa-solid fa-scissors text-[10px]" aria-hidden="true" />
                    <span>16 CapCut Projects</span>
                  </button>
                </div>
              </div>
            </article>
          </div>

          {/* Interactive Access to All Academy Courses & Upcoming Voter */}
          <div className="rounded-2xl border border-[var(--light-border-color)] bg-[var(--light-background-color)] p-5 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold font-heading text-[var(--dark-text-color)]">
                  Explore All {COURSES_CATALOG.length} Interactive Tracks &amp; 6 Practical Labs
                </h3>
                <p className="text-sm text-gray-600 dark:text-slate-300">
                  Computers, MS-Office, Excel Mastery, Cybersecurity, Google &amp; YouTube Ads,
                  CapCut Video Editing, Web Coding Challenges, JavaScript/React, and AI Studio—with{' '}
                  {TOTAL_ACADEMY_QUESTIONS.toLocaleString()}+ practice questions.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowAllTracks((prev) => !prev)}
                className="btn-secondary-cta px-5 py-2.5 text-sm font-semibold inline-flex items-center gap-2"
              >
                <span>
                  {showAllTracks
                    ? 'Show Compact View'
                    : `Show Full ${COURSES_CATALOG.length}-Course Studio`}
                </span>
                <i
                  className={`fa-solid ${showAllTracks ? 'fa-chevron-up' : 'fa-chevron-down'} text-xs`}
                  aria-hidden="true"
                />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {(showAllTracks ? COURSES_CATALOG : COURSES_CATALOG.slice(0, 4)).map((course) => (
                <div
                  key={course.id}
                  className="rounded-xl border border-[var(--light-border-color)] bg-white dark:bg-[#0B110F] p-5 flex flex-col justify-between gap-4 hover:shadow-md transition-shadow"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-bold text-[var(--primary-color)]">
                      <span>{course.code}</span>
                      <span className="font-mono text-[var(--gray-text-color)]">
                        {course.totalQuestions} Qs
                      </span>
                    </div>
                    <h4 className="text-base font-bold font-heading text-[var(--dark-text-color)]">
                      {course.shortTitle}
                    </h4>
                    <p className="text-xs font-bold text-[#1B5E20] dark:text-emerald-400 font-mono tabular-nums">
                      {pricingMap[course.id]?.isFree
                        ? 'FREE · Open Access'
                        : formatNairaAmount(
                            pricingMap[course.id]?.fullTuitionNaira ??
                              COURSE_PRICING[course.id].fullTuitionNaira
                          )}
                      {paidCourseIds?.has(course.id) ? ' · Paid' : ''}
                    </p>
                    <p className="text-xs text-gray-600 dark:text-slate-400 line-clamp-2">{course.audienceNote}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenCourseAt(course.id, course.modules[0].id, null, null)}
                      className="flex-1 btn-primary-cta px-3 py-2 text-xs font-bold"
                    >
                      {isSignedIn ? 'Study' : 'Open Guide'}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onOpenCourseAt(course.id, course.modules[0].id, 'setA', 'practice')
                      }
                      className="btn-secondary-cta px-3 py-2 text-xs font-bold"
                    >
                      Practice
                    </button>
                    {!pricingMap[course.id]?.isFree && (
                      <button
                        type="button"
                        onClick={() => onOpenCheckout(course.id)}
                        className="w-full py-1.5 px-3 rounded-[var(--button-rounded-radius)] bg-[#2E7D32] hover:bg-[#1B5E20] dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-slate-950 text-xs font-bold transition-colors"
                      >
                        {paidCourseIds?.has(course.id)
                          ? 'Enrolled · View Payment'
                          : `Pay ${formatNairaAmount(
                              pricingMap[course.id]?.fullTuitionNaira ??
                                COURSE_PRICING[course.id].fullTuitionNaira
                            )} (Paystack)`}
                      </button>
                    )}
                    {course.id === 'course01' && (
                      <button
                        type="button"
                        onClick={() =>
                          onOpenCourseAt('course01', course.modules[0].id, null, null, 'computers')
                        }
                        className="w-full py-1.5 px-3 rounded-[var(--button-rounded-radius)] tint-sky-15 text-[var(--primary-color)] text-xs font-bold hover:opacity-90"
                      >
                        16-Step Computer Basics Lab
                      </button>
                    )}
                    {course.id === 'course02' && (
                      <button
                        type="button"
                        onClick={() =>
                          onOpenCourseAt('course02', course.modules[0].id, null, null, 'rwd')
                        }
                        className="w-full py-1.5 px-3 rounded-[var(--button-rounded-radius)] tint-sky-15 text-[var(--primary-color)] text-xs font-bold hover:opacity-90"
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
                        className="w-full py-1.5 px-3 rounded-[var(--button-rounded-radius)] tint-accent-12 text-[var(--accent-color)] text-xs font-bold hover:opacity-90"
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
                        className="w-full py-1.5 px-3 rounded-[var(--button-rounded-radius)] tint-primary-15 text-[var(--primary-color)] text-xs font-bold hover:opacity-90"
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
                        className="w-full py-1.5 px-3 rounded-[var(--button-rounded-radius)] tint-accent-12 text-[var(--accent-color)] text-xs font-bold hover:opacity-90"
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
                        className="w-full py-1.5 px-3 rounded-[var(--button-rounded-radius)] tint-sky-15 text-[var(--primary-color)] text-xs font-bold hover:opacity-90"
                      >
                        16 CapCut Video Editing Projects
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Upcoming Courses Coming Soon Voter */}
            <div className="pt-4 border-t border-[var(--light-border-color)] space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-bold text-[var(--primary-color)] flex items-center gap-2">
                  <i className="fa-solid fa-rocket text-[var(--accent-color)]" aria-hidden="true" />
                  <span>More courses coming soon — vote on which class launches next:</span>
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {UPCOMING_COURSES.map((item) => {
                  const voted = Boolean(upcomingVotes[item.id]);
                  const votes = item.baseVotes + (voted ? 1 : 0);
                  return (
                    <div
                      key={item.id}
                      className="rounded-xl border border-[var(--light-border-color)] bg-white dark:bg-[#0B110F] p-4 flex flex-col justify-between gap-3"
                    >
                      <div>
                        <p className="text-[11px] font-bold text-[var(--primary-color)]">
                          {item.etaLabel}
                        </p>
                        <h4 className="text-sm font-bold font-heading text-[var(--dark-text-color)]">
                          {item.title}
                        </h4>
                        <p className="text-xs text-gray-600 dark:text-slate-400 mt-1 line-clamp-2">{item.summary}</p>
                      </div>
                      <button
                        type="button"
                        aria-pressed={voted}
                        onClick={() => onVoteUpcoming(item.id)}
                        className={`w-full py-2 px-3 rounded-[var(--button-rounded-radius)] text-xs font-bold flex items-center justify-between transition-colors ${
                          voted
                            ? 'bg-[var(--primary-color)] text-[var(--primary-button-text-color)]'
                            : 'bg-[var(--secondary-button-bg-color)] text-[var(--secondary-button-text-color)] hover:bg-[var(--secondary-button-hover-bg-color)]'
                        }`}
                      >
                        <span className="inline-flex items-center gap-1.5">
                          <i className="fa-solid fa-thumbs-up" aria-hidden="true" />
                          <span>{voted ? 'Voted' : 'Vote Next'}</span>
                        </span>
                        <span className="font-mono tabular-nums">{votes}</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="text-center">
            <a
              href="/courses"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/courses');
              }}
              className="btn-primary-cta inline-flex items-center gap-2 px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-xl"
            >
              <span>View All Courses</span>
              <i className="fa-solid fa-arrow-right text-sm" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE US */}
      <section className="py-14 sm:py-20 lg:py-24 bg-[var(--light-background-color)]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 xl:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 xl:gap-16 items-center">
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-xl border border-[var(--light-border-color)] bg-white dark:bg-[#0B110F]">
                <img
                  src={whyChooseClassroomImg}
                  alt="Intech Digital Academy instructor mentoring students hands-on with Excel spreadsheets"
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-4 sm:right-4 bg-white dark:bg-[#0B110F] rounded-xl shadow-lg border border-[var(--light-border-color)] px-5 py-3.5 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full tint-primary-15 text-[var(--primary-color)] flex items-center justify-center">
                  <i className="fa-solid fa-award" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-bold font-heading text-[var(--dark-text-color)]">
                    Practical Career Focus
                  </p>
                  <p className="text-xs text-[var(--gray-text-color)]">
                    Real workplace exercises every class
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <span className="inline-block px-3.5 py-1 rounded-[var(--button-rounded-radius)] tint-sky-15 text-[var(--primary-color)] text-sm font-bold">
                  Why Choose Intech Digital Academy
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[var(--dark-text-color)]">
                  Practical Training Built Around Nigerian Workplace Realities
                </h2>
                <p className="text-base text-gray-600 dark:text-slate-300 leading-relaxed">
                  We go beyond memorizing definitions—every learner writes code, checks Excel
                  formulas, and builds real deliverables across office suites, analytics,
                  cybersecurity, web development, and AI workflows.
                </p>
              </div>

              <div className="space-y-5">
                {[
                  {
                    icon: 'fa-solid fa-laptop-code',
                    title: 'Hands-On Work, Coding Challenges & Projects',
                    copy: 'Solve step-by-step interactive coding challenges with live visual previews, practice Excel spreadsheets, and ship real portfolio projects.',
                  },
                  {
                    icon: 'fa-solid fa-building',
                    title: 'Jos & Lagos Physical Centers + Online',
                    copy: 'Learn in person at our welcoming Jos or Lagos training rooms or join structured online sessions.',
                  },
                  {
                    icon: 'fa-solid fa-chalkboard-user',
                    title: 'Patient, Accessible Instructors',
                    copy: 'Get direct feedback from instructors who teach clearly at a comfortable pace for complete beginners and upskilling staff.',
                  },
                  {
                    icon: 'fa-solid fa-certificate',
                    title: 'Verified Assessments & Real Proof',
                    copy: 'Complete 50-question Set A/B module tests and track verified progress inside your personal Student Portal.',
                  },
                ].map((feature) => (
                  <div key={feature.title} className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-white dark:bg-[#0B110F] border border-[var(--light-border-color)] shadow-sm text-[var(--accent-color)] flex items-center justify-center text-lg shrink-0">
                      <i className={feature.icon} aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold font-heading text-[var(--dark-text-color)]">
                        {feature.title}
                      </h3>
                      <p className="text-sm sm:text-base text-gray-600 dark:text-slate-300 leading-relaxed">
                        {feature.copy}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. HOW IT WORKS */}
      <section className="py-14 sm:py-20 lg:py-24 bg-[#FAFDFA] dark:bg-[#050C07] transition-colors">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 xl:px-12 space-y-10 sm:space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[var(--dark-text-color)]">
              How Your Training Works
            </h2>
            <p className="text-base sm:text-lg text-[var(--gray-text-color)]">
              A clear, steady path from day one to confident workplace capability
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                step: '01',
                icon: 'fa-solid fa-compass',
                title: 'Pick Your Track & Schedule',
                copy: 'Choose Microsoft Excel, Word, PowerPoint, Computers, Cybersecurity, Web Dev, or AI in Jos, Lagos, or online.',
              },
              {
                step: '02',
                icon: 'fa-solid fa-keyboard',
                title: 'Solve Challenges & Build Projects',
                copy: 'Work through 20-slide modules with audio narration, interactive coding challenges with live browser checks, live spreadsheets, and direct instructor help.',
              },
              {
                step: '03',
                icon: 'fa-solid fa-trophy',
                title: 'Pass Exams & Launch Forward',
                copy: 'Complete Set A/B module tests, showcase verified portfolio projects, and earn your Intech Digital Academy completion record.',
              },
            ].map((item) => (
              <article
                key={item.step}
                className="rounded-2xl border border-[var(--light-border-color)] bg-[var(--light-background-color)] p-6 sm:p-8 space-y-4 hover:-translate-y-2 hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-bold font-heading text-[var(--primary-color)] opacity-40">
                    {item.step}
                  </span>
                  <div className="w-12 h-12 rounded-xl bg-white dark:bg-[#0B110F] text-[var(--accent-color)] flex items-center justify-center text-xl shadow-sm">
                    <i className={item.icon} aria-hidden="true" />
                  </div>
                </div>
                <h3 className="text-xl font-bold font-heading text-[var(--dark-text-color)]">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base text-gray-600 dark:text-slate-300 leading-relaxed">{item.copy}</p>
              </article>
            ))}
          </div>

          <div className="text-center">
            <a
              href="/admission"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/admission');
              }}
              className="btn-primary-cta inline-flex items-center gap-2 px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-xl"
            >
              <span>Start Your Application</span>
              <i className="fa-solid fa-arrow-right text-sm" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* 5. DAILY SPARKS & WHATSAPP COHORT SECTION */}
      <section className="py-14 sm:py-20 bg-[var(--medium-background-color)]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 xl:px-12 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          <article className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#0B110F] border border-[var(--light-border-color)] p-5 sm:p-8 flex flex-col justify-between gap-6 shadow-sm">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-[var(--button-rounded-radius)] tint-accent-12 text-[var(--accent-color)] text-xs font-bold">
                  <i className="fa-solid fa-bolt" aria-hidden="true" />
                  <span>Daily Career Spark &bull; {featuredSpark.topic}</span>
                </span>
                <button
                  type="button"
                  onClick={() => onToggleSparkSave(featuredSpark)}
                  className="text-xs font-bold text-[var(--primary-color)] hover:underline inline-flex items-center gap-1.5"
                >
                  <i
                    className={`${featuredSaved ? 'fa-solid' : 'fa-regular'} fa-bookmark`}
                    aria-hidden="true"
                  />
                  <span>{featuredSaved ? 'Saved' : 'Save Tip'}</span>
                </button>
              </div>

              <h2 className="text-2xl font-bold font-heading text-[var(--dark-text-color)]">
                {featuredSpark.tipText}
              </h2>
              <p className="text-sm sm:text-base text-gray-600 dark:text-slate-300 leading-relaxed">
                {featuredSpark.commentary}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onToggleSparkLike(featuredSpark)}
                className={`px-4 py-2.5 rounded-[var(--button-rounded-radius)] text-sm font-semibold border transition-colors inline-flex items-center gap-2 ${
                  featuredLiked
                    ? 'bg-[var(--primary-color)] text-[var(--primary-button-text-color)] border-[var(--primary-color)]'
                    : 'bg-[var(--light-background-color)] text-[var(--dark-text-color)] border-[var(--light-border-color)] hover:border-[var(--primary-color)]'
                }`}
              >
                <i className="fa-solid fa-thumbs-up" aria-hidden="true" />
                <span>{featuredLiked ? 'Upvoted' : 'Upvote'}</span>
              </button>

              <button
                type="button"
                onClick={onOpenAllSparks}
                className="btn-primary-cta px-5 py-2.5 text-sm font-semibold inline-flex items-center gap-2"
              >
                <i className="fa-solid fa-wand-magic-sparkles" aria-hidden="true" />
                <span>Explore &amp; Generate AI Sparks</span>
              </button>

              <button
                type="button"
                onClick={() => onShareSpark(featuredSpark)}
                className="btn-secondary-cta px-4 py-2.5 text-sm font-semibold inline-flex items-center gap-2"
              >
                <i className="fa-solid fa-share-nodes" aria-hidden="true" />
                <span>Share</span>
              </button>
            </div>
          </article>

          <article className="lg:col-span-5 rounded-2xl cta-gradient-bg text-white p-6 sm:p-8 flex flex-col justify-between gap-6 shadow-md">
            <div className="space-y-3">
              <span className="inline-block px-3 py-1 rounded-[var(--button-rounded-radius)] tint-white-20 text-xs font-bold">
                Cohort &amp; Study Support
              </span>
              <h2 className="text-2xl font-bold font-heading text-white">
                {appConfig.cohortBannerTitle}
              </h2>
              <p className="text-sm sm:text-base text-[#E6F7EF] leading-relaxed">
                {appConfig.cohortBannerSubtitle}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={appConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-[var(--button-rounded-radius)] bg-white text-[#1B5E20] font-bold text-sm hover:bg-[#E8F5E9] transition-colors inline-flex items-center gap-2"
              >
                <i className="fa-brands fa-whatsapp text-base" aria-hidden="true" />
                <span>Join WhatsApp Group</span>
              </a>
              <a
                href="/blog"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/blog');
                }}
                className="px-5 py-3 rounded-[var(--button-rounded-radius)] tint-white-20 text-white font-semibold text-sm hover:opacity-90 transition-opacity inline-flex items-center gap-2"
              >
                <span>Read Career Guides</span>
                <i className="fa-solid fa-arrow-right text-xs" aria-hidden="true" />
              </a>
            </div>
          </article>
        </div>
      </section>

      {/* 6. VERIFIED STUDENT TESTIMONIALS */}
      <section className="py-14 sm:py-20 lg:py-24 bg-[#FAFDFA] dark:bg-[#050C07] transition-colors">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 xl:px-12 space-y-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <span className="inline-block px-3.5 py-1 rounded-[var(--button-rounded-radius)] tint-accent-12 text-[var(--accent-color)] text-sm font-bold">
                Verified Student Voices
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[var(--dark-text-color)]">
                Student Stories &amp; Testimonials
              </h2>
              <p className="text-base text-[var(--gray-text-color)]">
                Written directly by real students from their verified Intech Digital Academy
                accounts.
              </p>
            </div>

            {isSignedIn && !isAdmin ? (
              <button
                type="button"
                onClick={onOpenStudentTestimonialEditor}
                className="btn-primary-cta px-5 py-3 text-sm font-semibold inline-flex items-center gap-2"
              >
                <i className="fa-solid fa-pen-to-square" aria-hidden="true" />
                <span>Write Your Testimonial</span>
              </button>
            ) : !isSignedIn ? (
              <button
                type="button"
                onClick={() => onOpenAuth('signin')}
                className="btn-secondary-cta px-5 py-3 text-sm font-semibold inline-flex items-center gap-2"
              >
                <i className="fa-regular fa-comment-dots" aria-hidden="true" />
                <span>Sign In to Share Yours</span>
              </button>
            ) : null}
          </div>

          {publishedTestimonials.length === 0 ? (
            <div className="rounded-2xl border border-[var(--light-border-color)] bg-[var(--light-background-color)] p-8 flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1 max-w-xl">
                <h3 className="text-lg font-bold font-heading text-[var(--dark-text-color)]">
                  Be the first student to publish your verified review
                </h3>
                <p className="text-sm text-gray-600 dark:text-slate-300">
                  Sign in to your student account and open My Portal to write a testimonial linked
                  to your verified profile and course record.
                </p>
              </div>
              {isSignedIn && !isAdmin ? (
                <button
                  type="button"
                  onClick={onOpenStudentTestimonialEditor}
                  className="btn-primary-cta px-5 py-2.5 text-sm font-semibold"
                >
                  Open Testimonial Editor
                </button>
              ) : !isSignedIn ? (
                <button
                  type="button"
                  onClick={() => onOpenAuth('signin')}
                  className="btn-primary-cta px-5 py-2.5 text-sm font-semibold"
                >
                  Sign In
                </button>
              ) : null}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {publishedTestimonials.slice(0, 9).map((t) => {
                const initials =
                  t.studentName
                    .split(/\s+/)
                    .filter(Boolean)
                    .slice(0, 2)
                    .map((p) => p[0]?.toUpperCase() ?? '')
                    .join('') || 'S';

                return (
                  <article
                    key={t.uid}
                    className="rounded-2xl border border-[var(--light-border-color)] bg-white dark:bg-[#0B110F] p-6 flex flex-col justify-between gap-4 shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl border border-[var(--light-border-color)] tint-primary-15 overflow-hidden shrink-0 flex items-center justify-center">
                          {t.passportPhotoUrl ? (
                            <img
                              src={t.passportPhotoUrl}
                              alt={`${t.studentName} portrait`}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <span className="text-sm font-bold font-heading text-[var(--primary-color)]">
                              {initials}
                            </span>
                          )}
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-base font-bold font-heading text-[var(--dark-text-color)] truncate">
                            {t.studentName}
                          </h3>
                          <p className="text-xs text-[var(--gray-text-color)] truncate">
                            {t.courseLabel}
                            {t.studyDuration ? ` · ${t.studyDuration}` : ''}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-1" aria-label={`Rated ${t.rating} out of 5`}>
                        {[1, 2, 3, 4, 5].map((star) => (
                          <i
                            key={star}
                            className={`fa-solid fa-star text-xs ${
                              star <= t.rating ? 'text-[var(--accent2-color)]' : 'text-gray-200 dark:text-slate-700'
                            }`}
                            aria-hidden="true"
                          />
                        ))}
                      </div>

                      <p className="text-sm text-gray-700 dark:text-slate-300 leading-relaxed">
                        &ldquo;{t.quote}&rdquo;
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* 7. WHY LEARN WITH US (GRAPHIC REPRESENTATION BELOW TESTIMONIALS) */}
      <WhyLearnSection />

      {/* 8. FINAL CTA BANNER */}
      <section className="relative overflow-hidden cta-gradient-bg py-14 sm:py-20 text-white">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-dot-grid opacity-25 pointer-events-none"
        />
        <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 lg:px-10 text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-white">
            Ready to Build Career-Ready Digital Skills?
          </h2>
          <p className="text-base sm:text-lg text-[#E6F7EF] max-w-2xl mx-auto leading-relaxed">
            Join our next physical cohort in Jos or Lagos—or start practicing online right away with
            expert instruction and real projects.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-2">
            <a
              href="/admission"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/admission');
              }}
              className="w-full sm:w-auto px-8 py-4 rounded-[var(--button-rounded-radius)] bg-white text-[#1B5E20] font-bold text-lg shadow-lg hover:bg-[#E8F5E9] hover:-translate-y-1 transition-all inline-flex items-center justify-center gap-2"
            >
              <span>Claim Your Spot</span>
              <i className="fa-solid fa-arrow-right text-sm" aria-hidden="true" />
            </a>
            <a
              href="/courses"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/courses');
              }}
              className="w-full sm:w-auto px-8 py-4 rounded-[var(--button-rounded-radius)] tint-white-20 text-white font-semibold text-lg hover:opacity-90 transition-opacity inline-flex items-center justify-center"
            >
              Browse All {COURSES_CATALOG.length} Courses
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
