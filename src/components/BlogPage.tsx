import { useState } from 'react';
import type { PageRoute } from '../lib/routes';
import type { DailySpark, SavedSparkState } from '../types/academy';

interface BlogArticle {
  id: string;
  category: 'Microsoft Excel' | 'MS Word & Office' | 'PowerPoint' | 'AI & Career' | 'Cybersecurity';
  readTime: string;
  title: string;
  excerpt: string;
  body: string[];
  actionCourseId: 'course06' | 'course05' | 'course04' | 'course07' | 'course08' | 'course09';
}

const ARTICLES: BlogArticle[] = [
  {
    id: 'excel-xlookup-jos-lagos',
    category: 'Microsoft Excel',
    readTime: '4 min read',
    title: '5 Excel Formulas Every Office & Finance Role in Nigeria Expects You to Know',
    excerpt:
      'From reconciling daily sales in Jos to preparing monthly Lagos branch reports, XLOOKUP, SUMIFS, and IFERROR save hours every week.',
    body: [
      'Most employers don’t expect advanced macros on day one—they expect clean, error-free sheets where figures reconcile automatically without manual copy-paste.',
      'Start with SUMIFS for multi-condition totals (such as branch + month), XLOOKUP for matching product IDs or staff records cleanly, and IFERROR to keep printed management tables readable.',
      'Combine these with PivotTables inside our Live Excel Formula Lab (Course 06) so you can turn raw sales rows into clear visual summaries in under five minutes.',
    ],
    actionCourseId: 'course06',
  },
  {
    id: 'word-corporate-formatting',
    category: 'MS Word & Office',
    readTime: '3 min read',
    title: 'Why Word Styles Beat Manual Font Tweaking for Proposals and Final-Year Reports',
    excerpt:
      'Stop pressing Enter ten times for page breaks. Learn how Heading Styles and Section Breaks keep long reports tidy.',
    body: [
      'Using Heading 1, Heading 2, and Body Styles lets you update your entire document’s typography in two clicks—and generates an automatic Table of Contents with accurate page numbers.',
      'When preparing client proposals, audit reports, or university projects, always use Ctrl+Enter for clean page breaks instead of empty blank lines.',
    ],
    actionCourseId: 'course05',
  },
  {
    id: 'ai-workplace-workflows',
    category: 'AI & Career',
    readTime: '5 min read',
    title: 'How to Use AI Tools Responsibly for Faster Reports, Presentations, and Websites',
    excerpt:
      'AI won’t replace people who understand their craft—it multiplies professionals who know how to prompt clearly and verify results.',
    body: [
      'Effective prompts include four clear ingredients: Role, Context, Constraints, and Output Format. Instead of asking vaguely for "a sales report," supply your table columns and decision goal.',
      'Always verify calculations in Excel and edit final tone so your documents sound authentically human and accurate.',
    ],
    actionCourseId: 'course04',
  },
  {
    id: 'cyber-hygiene-teams',
    category: 'Cybersecurity',
    readTime: '4 min read',
    title: 'Spotting Phishing Links & Securing Business Accounts in Seconds',
    excerpt:
      'One careless click on a fake banking or invoice email can lock out an entire team. Learn practical Security-101 checks.',
    body: [
      'Always inspect the root domain after @ in sender addresses and before the first single slash in any link—never judge solely by the display name.',
      'Enable app-based MFA on work emails, financial portals, and cloud drives, and test yourself with the 6 interactive scenarios inside our Cyber Defense Lab.',
    ],
    actionCourseId: 'course07',
  },
];

interface BlogPageProps {
  sparks: DailySpark[];
  savedSparksMap: Record<string, SavedSparkState>;
  isGeneratingSparks: boolean;
  sparkGenError: string;
  onGenerateFreshSparks: (topic: string) => Promise<void>;
  onToggleSparkSave: (spark: DailySpark) => void;
  onToggleSparkLike: (spark: DailySpark) => void;
  onShareSpark: (spark: DailySpark) => void;
  onOpenAllSparks: () => void;
  onOpenCourse: (courseId: 'course06' | 'course05' | 'course04' | 'course07' | 'course08' | 'course09') => void;
  onNavigate: (route: PageRoute) => void;
}

export function BlogPage({
  sparks,
  savedSparksMap,
  isGeneratingSparks,
  sparkGenError,
  onGenerateFreshSparks,
  onToggleSparkSave,
  onToggleSparkLike,
  onShareSpark,
  onOpenAllSparks,
  onOpenCourse,
  onNavigate,
}: BlogPageProps) {
  const [selectedArticle, setSelectedArticle] = useState<BlogArticle | null>(null);

  return (
    <div>
      {/* Header */}
      <section className="hero-gradient-bg border-b border-[var(--light-border-color)] py-12 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 xl:px-12">
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full tint-sky-15 text-[var(--primary-color)] text-sm font-bold">
              <i className="fa-solid fa-newspaper text-[var(--accent-color)]" aria-hidden="true" />
              <span>Career Guides &amp; Live Daily Sparks</span>
            </span>
            <h1 className="text-3xl sm:text-5xl font-bold font-heading text-[var(--dark-text-color)]">
              Intech Digital Skills Blog
            </h1>
            <p className="text-base sm:text-lg text-gray-700 dark:text-slate-300 leading-relaxed">
              Practical tutorials, Nigerian workplace productivity playbooks, and fresh AI-generated
              Daily Career Sparks you can bookmark and apply immediately.
            </p>
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-14 sm:py-20 bg-[#FAFDFA] dark:bg-[#050C07] transition-colors">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 xl:px-12 space-y-12 sm:space-y-14">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {ARTICLES.map((article) => (
              <article
                key={article.id}
                className="rounded-2xl border border-[var(--light-border-color)] bg-[var(--light-background-color)] p-7 flex flex-col justify-between gap-5 hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="px-3 py-1 rounded-[var(--button-rounded-radius)] bg-white dark:bg-[#0B110F] text-[var(--primary-color)] border border-[var(--light-border-color)]">
                      {article.category}
                    </span>
                    <span className="text-[var(--gray-text-color)]">{article.readTime}</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold font-heading text-[var(--dark-text-color)]">
                    {article.title}
                  </h2>
                  <p className="text-sm sm:text-base text-gray-600 dark:text-slate-300 leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedArticle(article)}
                    className="btn-primary-cta px-5 py-2.5 text-sm font-semibold"
                  >
                    Read Full Guide
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenCourse(article.actionCourseId)}
                    className="btn-secondary-cta px-4 py-2.5 text-sm font-semibold"
                  >
                    Open Related Course
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Live Daily Sparks Feed & Gemini Generator */}
          <div className="rounded-2xl border border-[var(--light-border-color)] bg-[var(--medium-background-color)] p-6 sm:p-10 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1 max-w-2xl">
                <h2 className="text-2xl sm:text-3xl font-bold font-heading text-[var(--dark-text-color)]">
                  Live Daily Career Sparks
                </h2>
                <p className="text-sm sm:text-base text-gray-700 dark:text-slate-300">
                  Quick actionable shortcuts across Excel, MS Word, PowerPoint, Cybersecurity, Web
                  Dev, and AI—generate fresh tips anytime.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  disabled={isGeneratingSparks}
                  onClick={() => void onGenerateFreshSparks('All')}
                  className="btn-primary-cta px-5 py-3 text-sm font-bold inline-flex items-center gap-2 disabled:opacity-60"
                >
                  <i className="fa-solid fa-wand-magic-sparkles" aria-hidden="true" />
                  <span>{isGeneratingSparks ? 'Generating Fresh Tips...' : 'Generate AI Tips'}</span>
                </button>
                <button
                  type="button"
                  onClick={onOpenAllSparks}
                  className="btn-secondary-cta px-5 py-3 text-sm font-bold"
                >
                  Open Full Sparks Feed
                </button>
              </div>
            </div>

            {sparkGenError && (
              <div className="rounded-[var(--button-rounded-radius)] bg-white dark:bg-[#0B110F] border border-[var(--accent-color)] px-4 py-3 text-sm font-semibold">
                {sparkGenError}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {sparks.slice(0, 6).map((spark) => {
                const isSaved = Boolean(savedSparksMap[spark.id]?.saved);
                const isLiked = Boolean(savedSparksMap[spark.id]?.liked);
                return (
                  <article
                    key={spark.id}
                    className="rounded-xl bg-white dark:bg-[#0B110F] border border-[var(--light-border-color)] p-5 flex flex-col justify-between gap-4 shadow-sm"
                  >
                    <div className="space-y-2">
                      <span className="inline-block text-xs font-bold text-[var(--primary-color)]">
                        {spark.topic}
                      </span>
                      <h3 className="text-base font-bold font-heading text-[var(--dark-text-color)]">
                        {spark.tipText}
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-600 dark:text-slate-300 line-clamp-3">
                        {spark.commentary}
                      </p>
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t border-[var(--light-border-color)] text-xs font-bold">
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => onToggleSparkLike(spark)}
                          className={
                            isLiked ? 'text-[var(--accent-color)]' : 'text-gray-500 dark:text-slate-400 hover:text-[var(--primary-color)]'
                          }
                        >
                          <i className="fa-solid fa-thumbs-up mr-1" aria-hidden="true" />
                          <span>{isLiked ? 'Upvoted' : 'Upvote'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onToggleSparkSave(spark)}
                          className={
                            isSaved ? 'text-[var(--primary-color)]' : 'text-gray-500 hover:text-[var(--primary-color)]'
                          }
                        >
                          <i className="fa-solid fa-bookmark mr-1" aria-hidden="true" />
                          <span>{isSaved ? 'Saved' : 'Save'}</span>
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => onShareSpark(spark)}
                        className="text-[var(--primary-color)] hover:underline"
                      >
                        Share
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="text-center">
            <button
              type="button"
              onClick={() => onNavigate('/admission')}
              className="btn-primary-cta px-8 py-4 text-base font-semibold shadow-md"
            >
              Ready to Join the Next Cohort? Claim Your Spot
            </button>
          </div>
        </div>
      </section>

      {/* Article Reader Modal */}
      {selectedArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={selectedArticle.title}
        >
          <div className="max-w-2xl w-full rounded-2xl bg-white dark:bg-[#0B110F] border border-[var(--light-border-color)] p-6 sm:p-8 shadow-2xl space-y-5 max-h-[88vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold text-[var(--primary-color)]">
                  {selectedArticle.category} &bull; {selectedArticle.readTime}
                </p>
                <h2 className="text-2xl font-bold font-heading text-[var(--dark-text-color)] mt-1">
                  {selectedArticle.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                aria-label="Close article"
                className="w-10 h-10 rounded-[var(--button-rounded-radius)] border border-[var(--light-border-color)] flex items-center justify-center shrink-0"
              >
                <i className="fa-solid fa-xmark" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-4 text-base text-gray-700 dark:text-slate-300 leading-relaxed">
              {selectedArticle.body.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="pt-4 border-t border-[var(--light-border-color)] flex flex-wrap justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                className="btn-secondary-cta px-5 py-2.5 text-sm font-semibold"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const id = selectedArticle.actionCourseId;
                  setSelectedArticle(null);
                  onOpenCourse(id);
                }}
                className="btn-primary-cta px-5 py-2.5 text-sm font-semibold"
              >
                Practice in Course Lab
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
