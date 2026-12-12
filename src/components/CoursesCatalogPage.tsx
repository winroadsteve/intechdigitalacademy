import { useState } from 'react';
import { COURSES_CATALOG, TOTAL_ACADEMY_QUESTIONS } from '../data/coursesCatalog';
import { SyllabusPreviewModal } from './SyllabusPreviewModal';
import type { PageRoute } from '../lib/routes';
import type { CourseCatalogItem, CourseTestSetId } from '../types/academy';

interface CoursesCatalogPageProps {
  isSignedIn: boolean;
  onNavigate: (route: PageRoute, hash?: string) => void;
  onOpenCourseAt: (
    courseId: CourseCatalogItem['id'],
    moduleId?: string | null,
    setId?: CourseTestSetId | null,
    quizMode?: 'practice' | 'exam' | null,
    viewMode?: 'study' | 'test' | 'rwd' | 'computers' | 'excel' | 'cyber' | null
  ) => void;
}

const FLAGSHIP_DETAILS = [
  {
    anchor: 'excel',
    courseId: 'course06' as const,
    moduleId: 'course06-mod-1',
    labMode: 'excel' as const,
    labLabel: 'Launch Live Excel Formula Lab',
    badge: 'Popular · MIT Open-Source Curriculum',
    icon: 'fa-solid fa-table',
    tintClass: 'tint-accent-12 text-[var(--accent-color)]',
    title: 'Microsoft Excel & Data Analytics',
    summary:
      'Go from spreadsheet fundamentals to clean workplace reporting with XLOOKUP, INDEX/MATCH, dynamic arrays, PivotTables, Power Query, and automated KPI summaries.',
    outcomes: [
      'Clean raw sales, inventory, and payroll sheets without manual errors',
      'Automate lookups and multi-condition summaries using SUMIFS, XLOOKUP & IF',
      'Build interactive PivotTables and executive summary dashboards',
    ],
    duration: '6 Weeks · Physical (Jos & Lagos) or Online',
    idealFor: 'Accountants, analysts, business owners, admin officers & NYSC graduates',
  },
  {
    anchor: 'ms-office',
    courseId: 'course05' as const,
    moduleId: 'course05-mod-1',
    badge: 'Popular · Workplace Productivity Suite',
    icon: 'fa-solid fa-file-word',
    tintClass: 'tint-accent2-15 text-[var(--accent2-color)]',
    title: 'MS-Office Suite (Windows, Word, Excel & PowerPoint)',
    summary:
      'Master everyday office productivity across Windows 10/11 file management, polished Microsoft Word corporate formatting, everyday spreadsheets, and persuasive PowerPoint decks.',
    outcomes: [
      'Format reports, proposals, CVs, and official letters cleanly using Word Styles',
      'Manage cloud files, Mail Merge campaigns, and team document reviews',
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
    badge: 'Popular · Interactive Challenges & Live Preview',
    icon: 'fa-solid fa-code',
    tintClass: 'tint-primary-15 text-[var(--primary-color)]',
    title: 'Responsive Web Design (HTML5 & CSS3)',
    summary:
      'Practice coding step by step right in your browser. Write real HTML5 and CSS3 inside a live split-screen coding studio, run instant automated checks on every line, and build complete responsive projects for phones, tablets, and desktops.',
    outcomes: [
      'Practice coding through 20 interactive step-by-step challenges with instant pass/fail tests',
      'See every HTML & CSS edit render live side-by-side while mastering Box Model, Flexbox & Grid',
      'Build responsive, accessible web projects ready to show clients and employers',
    ],
    duration: '6 Weeks · Interactive Browser Coding Studio',
    idealFor: 'Aspiring web developers, UI builders, freelancers & career starters',
  },
];

export function CoursesCatalogPage({
  isSignedIn,
  onNavigate,
  onOpenCourseAt,
}: CoursesCatalogPageProps) {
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
              Study any subject with 20-slide lessons, audio guides, 50-question practice sets, and
              interactive browser coding &amp; spreadsheet challenges where you build real projects
              step by step—or join our physical mentorship classes in Jos and Lagos.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {[
              { id: 'excel', label: 'Microsoft Excel' },
              { id: 'ms-office', label: 'MS-Office Suite' },
              { id: 'cybersecurity', label: 'Cybersecurity Fundamentals' },
              { id: 'web-design', label: 'Responsive Web Design' },
              { id: 'all-tracks', label: 'All 7 Interactive Courses' },
              { id: 'comparison', label: 'Course Comparison' },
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
      <section className="py-14 sm:py-20 bg-[#FCFBF7] dark:bg-[#050807] transition-colors">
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
                  <button
                    type="button"
                    onClick={() => onOpenCourseAt(item.courseId, item.moduleId, null, null)}
                    className="w-full btn-primary-cta px-5 py-3 text-sm font-bold inline-flex items-center justify-center gap-2"
                  >
                    <i className="fa-solid fa-book-open" aria-hidden="true" />
                    <span>{isSignedIn ? 'Open Full Course Modules' : 'Start 20-Slide Study Guide'}</span>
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
              Select any course to enter its focused study workspace with 20-slide lessons, audio
              playback, step-by-step coding challenges &amp; projects, Set A/B exams, or download a
              printable curriculum syllabus.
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
                  <h3 className="text-xl font-bold font-heading text-[var(--dark-text-color)]">
                    {course.shortTitle}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-slate-400 leading-relaxed">{course.audienceNote}</p>
                  {course.openSourceLicense && (
                    <p className="text-xs font-mono text-[var(--primary-color)]">
                      Open-Source Curriculum ({course.openSourceLicense})
                    </p>
                  )}
                </div>

                <div className="pt-4 border-t border-[var(--light-border-color)] space-y-2">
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
      <section id="comparison" className="scroll-mt-32 py-14 sm:py-20 bg-[#FCFBF7] dark:bg-[#050807] transition-colors">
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
                  <th className="py-4 px-5">Format</th>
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
                    <td className="py-4 px-5 text-gray-600 dark:text-slate-400">
                      Jos, Lagos &amp; Online Self-Paced
                    </td>
                    <td className="py-4 px-5 text-right">
                      <div className="inline-flex items-center justify-end gap-2">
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
