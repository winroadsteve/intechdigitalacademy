import { COURSES_CATALOG, TOTAL_ACADEMY_MODULES, TOTAL_ACADEMY_QUESTIONS } from '../data/coursesCatalog';
import whyChooseClassroomImg from '../assets/images/why_choose_classroom_1796980030916.jpg';
import type { PageRoute } from '../lib/routes';

interface AboutUsPageProps {
  whatsappUrl: string;
  isSignedIn: boolean;
  onNavigate: (route: PageRoute) => void;
  onOpenAuth: (mode?: 'signin' | 'signup') => void;
}

export function AboutUsPage({
  whatsappUrl,
  isSignedIn,
  onNavigate,
  onOpenAuth,
}: AboutUsPageProps) {
  return (
    <div>
      {/* Header Banner */}
      <section className="hero-gradient-bg border-b border-[var(--light-border-color)] py-12 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 xl:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full tint-sky-15 text-[var(--primary-color)] text-sm font-bold">
              <i className="fa-solid fa-location-dot text-[var(--accent-color)]" aria-hidden="true" />
              <span>Jos, Plateau State &amp; Lagos, Nigeria</span>
            </span>
            <h1 className="text-3xl sm:text-5xl font-bold font-heading text-[var(--dark-text-color)] leading-tight">
              Practical Digital Training Built for Career Confidence
            </h1>
            <p className="text-base sm:text-lg text-gray-700 dark:text-slate-300 leading-relaxed">
              Intech Digital Academy trains students, job seekers, entrepreneurs, and corporate
              staff across Jos, Lagos, and online—focusing on real spreadsheets, clean documents,
              confident presentations, interactive coding challenges and web projects, cybersecurity,
              and practical AI skills.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('/admission')}
                className="btn-primary-cta px-7 py-3.5 text-base font-semibold shadow-md"
              >
                Apply for Admission
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/courses')}
                className="btn-secondary-cta px-7 py-3.5 text-base font-semibold"
              >
                Explore All {COURSES_CATALOG.length} Courses
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden shadow-xl border border-white dark:border-slate-700 bg-white dark:bg-[#0B110F]">
              <img
                src={whyChooseClassroomImg}
                alt="Instructor assisting a student at an Intech Digital Academy computer workstation"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission & Core Pillars */}
      <section className="py-14 sm:py-20 bg-[#FCFBF7] dark:bg-[#050807] transition-colors">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 xl:px-12 space-y-12">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-3xl font-bold font-heading text-[var(--dark-text-color)]">
              Why We Teach Differently
            </h2>
            <p className="text-base text-gray-600 dark:text-slate-300">
              Learning technology shouldn&apos;t feel rushed or abstract. Every lesson blends clear
              explanation, step-by-step interactive challenges and projects, and honest assessment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: 'fa-solid fa-compass',
                title: '01. Start Where You Need',
                copy: 'Pick Microsoft Excel, Word, PowerPoint, Computers, Cybersecurity, Web Coding, or AI training right away.',
              },
              {
                icon: 'fa-solid fa-clipboard-check',
                title: `02. ${TOTAL_ACADEMY_QUESTIONS.toLocaleString()}+ Questions`,
                copy: `Practice freely anytime or sit graded 50-question tests across all ${TOTAL_ACADEMY_MODULES} modules plus 4 hands-on labs.`,
              },
              {
                icon: 'fa-solid fa-headphones',
                title: '03. Challenges + Audio Guides',
                copy: 'Solve interactive coding and formula challenges in your browser with instant checks, plus audio-narrated 20-slide lessons.',
              },
              {
                icon: 'fa-solid fa-briefcase',
                title: '04. Real Portfolio Projects',
                copy: 'Graduate with working spreadsheets, polished documents, responsive websites, and verified scores inside your portal.',
              },
            ].map((pillar) => (
              <article
                key={pillar.title}
                className="rounded-2xl border border-[var(--light-border-color)] bg-[var(--light-background-color)] p-6 space-y-3"
              >
                <div className="w-12 h-12 rounded-xl bg-white dark:bg-[#0B110F] text-[var(--accent-color)] flex items-center justify-center text-xl shadow-sm">
                  <i className={pillar.icon} aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold font-heading text-[var(--dark-text-color)]">
                  {pillar.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-slate-300 leading-relaxed">{pillar.copy}</p>
              </article>
            ))}
          </div>

          <div className="rounded-2xl bg-[var(--primary-color)] text-white p-8 sm:p-10 flex flex-wrap items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <h3 className="text-2xl font-bold font-heading text-white">
                Join Our Peer Study &amp; Mentorship Community
              </h3>
              <p className="text-sm sm:text-base text-[#E6F7EF]">
                Whether you study at our Jos center, our Lagos center, or online, you get direct
                instructor feedback and fellow student accountability.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              {!isSignedIn && (
                <button
                  type="button"
                  onClick={() => onOpenAuth('signup')}
                  className="px-6 py-3 rounded-[var(--button-rounded-radius)] bg-white text-[var(--primary-color)] font-bold text-sm hover:bg-[#E6F7EF]"
                >
                  Create Student Account
                </button>
              )}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-[var(--button-rounded-radius)] tint-white-20 text-white font-bold text-sm inline-flex items-center gap-2 hover:opacity-90"
              >
                <i className="fa-brands fa-whatsapp" aria-hidden="true" />
                <span>Join WhatsApp Group</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
