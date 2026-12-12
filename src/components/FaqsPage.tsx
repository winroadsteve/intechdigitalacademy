import { useState } from 'react';
import type { PageRoute } from '../lib/routes';

interface FaqItem {
  id: string;
  category: 'Admissions & Fees' | 'Courses & Labs' | 'Campuses & Schedules' | 'Certificates';
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Courses & Labs',
    question: 'Do I need any previous computer experience before enrolling?',
    answer:
      'No prior technical background is required for our foundation tracks. Beginners can start cleanly with Computers & Digital Foundations or MS-Office, where instructors guide you step by step from turning on a workstation to building full documents and spreadsheets.',
  },
  {
    id: 'faq-2',
    category: 'Campuses & Schedules',
    question: 'Where are your physical training centers located, and can I learn online?',
    answer:
      'We operate physical training centers in Jos (Plateau State) and Ikeja, Lagos, alongside live and self-paced online access through our Student Portal. You can attend physical practicals or complete interactive modules and 50-question tests online.',
  },
  {
    id: 'faq-3',
    category: 'Courses & Labs',
    question: 'What courses are currently included at Intech Digital Academy?',
    answer:
      'You can train across Microsoft Excel & Data Analytics (including our Live Formula Lab), Microsoft Word, PowerPoint, AI Training & Google AI Studio, Computers (16-step hands-on lab), Cybersecurity Security-101, HTML/CSS Responsive Web Design (20 interactive coding challenges), and JavaScript/React.',
  },
  {
    id: 'faq-4',
    category: 'Admissions & Fees',
    question: 'Can I pay tuition in installments?',
    answer:
      'Yes. We offer flexible installment options so working professionals, NYSC members, and students can spread fees across their training duration. Submit your preferred course on the Admission page and our coordinator will send the exact schedule.',
  },
  {
    id: 'faq-5',
    category: 'Campuses & Schedules',
    question: 'Do I need to own a personal laptop to attend classes in Jos or Lagos?',
    answer:
      'No. Both physical centers provide workstation computers for hands-on lab sessions during scheduled class hours. If you own a laptop, you are also welcome to bring it so instructors can help configure your software.',
  },
  {
    id: 'faq-6',
    category: 'Certificates',
    question: 'How are certificates and verified exam scores issued?',
    answer:
      'Students complete practical labs and sit module assessments (Set A & Set B, 50 questions per module) tracked directly inside their Student Portal. Upon meeting attendance and project benchmarks, you receive an official certificate and verified score record.',
  },
  {
    id: 'faq-7',
    category: 'Admissions & Fees',
    question: 'How do I receive an official payment receipt?',
    answer:
      'Once your admission payment is confirmed by an administrator, your official Naira receipt (with unique receipt ID) becomes viewable and printable directly inside My Portal under Receipts & Profile.',
  },
];

interface FaqsPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function FaqsPage({ onNavigate }: FaqsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | FaqItem['category']>('All');
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({ 'faq-1': true });

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const visibleFaqs =
    selectedCategory === 'All'
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <div>
      <section className="hero-gradient-bg border-b border-[var(--light-border-color)] py-12 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 xl:px-12">
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full tint-sky-15 text-[var(--primary-color)] text-sm font-bold">
              <i className="fa-solid fa-circle-question text-[var(--accent-color)]" aria-hidden="true" />
              <span>Quick Answers</span>
            </span>
            <h1 className="text-3xl sm:text-5xl font-bold font-heading text-[var(--dark-text-color)]">
              Frequently Asked Questions
            </h1>
            <p className="text-base sm:text-lg text-gray-700 dark:text-slate-300 leading-relaxed">
              Everything you need to know about schedules, Jos and Lagos campuses, online learning,
              fees, and certificates.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-[#FAFDFA] dark:bg-[#050C07] transition-colors">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 lg:px-10 space-y-8">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            {(
              [
                'All',
                'Admissions & Fees',
                'Courses & Labs',
                'Campuses & Schedules',
                'Certificates',
              ] as const
            ).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-[var(--button-rounded-radius)] text-sm font-semibold transition-colors ${
                  selectedCategory === cat
                    ? 'bg-[var(--primary-color)] text-[var(--primary-button-text-color)]'
                    : 'bg-[var(--secondary-button-bg-color)] text-[var(--primary-color)] hover:bg-[var(--secondary-button-hover-bg-color)]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Accordion */}
          <div data-landingsite-faq="true" className="space-y-4">
            {visibleFaqs.map((item) => {
              const isOpen = Boolean(openIds[item.id]);
              return (
                <div
                  key={item.id}
                  data-landingsite-faq-item="true"
                  className="rounded-xl border border-[var(--light-border-color)] bg-[var(--light-background-color)] overflow-hidden"
                >
                  <button
                    type="button"
                    data-landingsite-faq-question="true"
                    aria-expanded={isOpen}
                    onClick={() => toggleItem(item.id)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 font-bold font-heading text-base sm:text-lg text-[var(--dark-text-color)] hover:opacity-90 transition-opacity"
                  >
                    <span>{item.question}</span>
                    <i
                      className={`fa-solid fa-chevron-down text-sm text-[var(--primary-color)] transition-transform duration-200 shrink-0 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <div
                    data-landingsite-faq-answer="true"
                    className={`${
                      isOpen ? 'block' : 'hidden'
                    } px-6 pb-5 text-sm sm:text-base text-gray-700 dark:text-slate-300 leading-relaxed bg-white dark:bg-[#0B110F] border-t border-[var(--light-border-color)] pt-4`}
                  >
                    {item.answer}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="rounded-2xl bg-[var(--medium-background-color)] p-8 text-center space-y-4">
            <h2 className="text-2xl font-bold font-heading text-[var(--dark-text-color)]">
              Still Have a Question?
            </h2>
            <p className="text-sm sm:text-base text-gray-700 dark:text-slate-300">
              Talk directly with our Jos or Lagos admissions desk or apply to reserve your seat.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('/contact-us')}
                className="btn-primary-cta px-6 py-3 text-sm font-bold"
              >
                Contact Support
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/admission')}
                className="btn-secondary-cta px-6 py-3 text-sm font-bold"
              >
                Claim Your Spot
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
