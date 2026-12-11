import type { ReactNode } from 'react';

interface GraphicPillar {
  id: string;
  title: string;
  caption: string;
  renderGraphic: () => ReactNode;
}

const PILLARS: GraphicPillar[] = [
  {
    id: 'instructors',
    title: '01. Instructors Who Actually Teach',
    caption:
      'Ask questions directly in class in Jos or Lagos—or on WhatsApp—whenever you get stuck, whether physical or online.',
    renderGraphic: () => (
      <svg
        viewBox="0 0 440 240"
        className="w-full h-full select-none"
        role="img"
        aria-label="Graphic diagram of direct student-to-instructor feedback in class and on WhatsApp"
      >
        <defs>
          <pattern id="grid-dots-green-1" width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.2" fill="rgba(14,124,77,0.18)" />
          </pattern>
        </defs>
        <rect width="440" height="240" fill="url(#grid-dots-green-1)" />

        <path d="M 155 82 C 205 82, 200 112, 232 112" fill="none" strokeWidth="2.5" stroke="#0E7C4D" />
        <path
          d="M 232 112 C 260 112, 255 154, 282 154"
          fill="none"
          strokeWidth="2.5"
          strokeDasharray="5 4"
          stroke="#EF7A4C"
        />

        <g transform="translate(24, 34)">
          <rect width="136" height="92" rx="14" strokeWidth="2" fill="#FFFFFF" stroke="#E8E8E8" />
          <text x="14" y="24" fill="#888888" className="text-[10px] font-bold">
            Student Question
          </text>
          <rect x="14" y="36" width="108" height="10" rx="4" fill="#E2F4EA" />
          <rect x="14" y="53" width="86" height="10" rx="4" fill="#E2F4EA" />
          <rect x="14" y="70" width="54" height="10" rx="4" fill="rgba(239,122,76,0.22)" />
        </g>

        <g transform="translate(186, 84)">
          <rect width="68" height="56" rx="14" fill="#0E7C4D" />
          <circle cx="34" cy="21" r="7" fill="#FFFFFF" />
          <path
            d="M 21 41 C 21 33, 47 33, 47 41"
            fill="none"
            strokeWidth="3"
            strokeLinecap="round"
            stroke="#FFFFFF"
          />
        </g>

        <g transform="translate(274, 108)">
          <rect width="142" height="102" rx="14" strokeWidth="2" fill="#FFFFFF" stroke="#0E7C4D" />
          <text x="14" y="24" fill="#0E7C4D" className="text-[10px] font-bold">
            Instructor Reply
          </text>
          <rect x="14" y="36" width="114" height="10" rx="4" fill="rgba(14,124,77,0.16)" />
          <rect x="14" y="53" width="92" height="10" rx="4" fill="#E2F4EA" />
          <rect x="14" y="72" width="52" height="18" rx="6" fill="#2A2A2A" />
          <text x="40" y="84" textAnchor="middle" fill="#FFFFFF" className="text-[9px] font-bold">
            Jos / Lagos
          </text>
          <rect x="72" y="72" width="56" height="18" rx="6" fill="#EF7A4C" />
          <text x="100" y="84" textAnchor="middle" fill="#FFFFFF" className="text-[9px] font-bold">
            WhatsApp
          </text>
        </g>

        <g transform="translate(36, 152)">
          <rect width="166" height="54" rx="12" strokeWidth="2" fill="#FFFFFF" stroke="#E8E8E8" />
          <path
            d="M 22 27 L 28 33 L 39 20"
            fill="none"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#0E7C4D"
          />
          <text x="50" y="24" fill="#2A2A2A" className="text-[11px] font-bold">
            Physical &amp; Online
          </text>
          <text x="50" y="39" fill="#888888" className="text-[10px] font-medium">
            Guided support every week
          </text>
        </g>
      </svg>
    ),
  },
  {
    id: 'labs',
    title: '02. Practice Coding, Formulas & Security Right Inside Every Lesson',
    caption:
      'Solve step-by-step HTML & CSS coding challenges with live visual previews, test live Excel formulas, spot cybersecurity threats, and build real projects inside the workspace.',
    renderGraphic: () => (
      <svg
        viewBox="0 0 440 240"
        className="w-full h-full select-none"
        role="img"
        aria-label="Graphic illustration of interactive Excel formulas, coding challenges, and cybersecurity checks"
      >
        <defs>
          <pattern id="grid-lines-green-2" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" strokeWidth="1" stroke="#E2F4EA" />
          </pattern>
        </defs>
        <rect width="440" height="240" fill="url(#grid-lines-green-2)" />

        <g transform="translate(24, 24)">
          <rect width="206" height="122" rx="14" strokeWidth="2" fill="#FFFFFF" stroke="#0E7C4D" />
          <rect x="14" y="14" width="178" height="22" rx="6" fill="rgba(14,124,77,0.12)" />
          <text x="22" y="29" fill="#0E7C4D" className="font-mono text-[10px] font-bold">
            fx =XLOOKUP(A2, B:B, C:C)
          </text>
          <rect x="14" y="46" width="54" height="18" rx="4" fill="#F4FBF7" />
          <rect x="74" y="46" width="56" height="18" rx="4" fill="#F4FBF7" />
          <rect x="136" y="46" width="56" height="18" rx="4" fill="#EF7A4C" />
          <rect x="14" y="70" width="54" height="18" rx="4" fill="#F4FBF7" />
          <rect x="74" y="70" width="56" height="18" rx="4" fill="#F4FBF7" />
          <rect x="136" y="70" width="56" height="18" rx="4" fill="#E2F4EA" />
          <rect x="14" y="94" width="120" height="14" rx="4" fill="#E2F4EA" />
          <text x="164" y="59" textAnchor="middle" fill="#FFFFFF" className="font-mono text-[10px] font-bold">
            ₦145k
          </text>
        </g>

        <g transform="translate(248, 24)">
          <rect width="168" height="108" rx="14" strokeWidth="2" fill="#FFFFFF" stroke="#E8E8E8" />
          <text x="14" y="24" fill="#2A2A2A" className="font-mono text-[10px] font-bold">
            &lt;section class=&quot;grid&quot;&gt;
          </text>
          <rect
            x="14"
            y="36"
            width="66"
            height="56"
            rx="8"
            fill="rgba(245,162,95,0.2)"
            stroke="#F5A25F"
            strokeWidth="1.5"
          />
          <rect x="88" y="36" width="66" height="25" rx="6" fill="#E2F4EA" />
          <rect x="88" y="67" width="66" height="25" rx="6" fill="rgba(16,185,129,0.25)" />
        </g>

        <g transform="translate(24, 160)">
          <rect width="392" height="56" rx="14" strokeWidth="2" fill="#1A1A1A" stroke="#3A3A3A" />
          <path
            d="M 32 16 L 44 21 V 30 C 44 37, 38.5 42.5, 32 45 C 25.5 42.5, 20 37, 20 30 V 21 L 32 16 Z"
            fill="#10B981"
          />
          <text x="58" y="26" fill="#FFFFFF" className="text-[11px] font-bold">
            4 Interactive Skill Labs Built In
          </text>
          <text x="58" y="41" fill="#6EE7B7" className="font-mono text-[10px]">
            Computers · Excel Formulas · Responsive Web · Cyber Lab
          </text>
          <rect x="316" y="16" width="62" height="24" rx="6" fill="#EF7A4C" />
          <text x="347" y="32" textAnchor="middle" fill="#FFFFFF" className="text-[10px] font-bold">
            Run Lab
          </text>
        </g>
      </svg>
    ),
  },
  {
    id: 'proof',
    title: '03. Work You Can Show Employers',
    caption:
      'Graduate with completed financial sheets, documents, responsive websites, and verified exam scores—not just theory.',
    renderGraphic: () => (
      <svg
        viewBox="0 0 440 240"
        className="w-full h-full select-none"
        role="img"
        aria-label="Graphic pipeline from lessons and tests to verified portfolio work and transcripts"
      >
        <defs>
          <pattern id="grid-dots-green-3" width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.2" fill="rgba(14,124,77,0.16)" />
          </pattern>
        </defs>
        <rect width="440" height="240" fill="url(#grid-dots-green-3)" />

        <path d="M 136 120 H 166" strokeWidth="2.5" strokeLinecap="round" stroke="#0E7C4D" />
        <path d="M 274 120 H 304" strokeWidth="2.5" strokeLinecap="round" stroke="#EF7A4C" />

        <g transform="translate(22, 46)">
          <rect width="116" height="148" rx="14" strokeWidth="2" fill="#FFFFFF" stroke="#E8E8E8" />
          <text x="14" y="26" fill="#888888" className="text-[10px] font-bold">
            01. Practice
          </text>
          <text x="14" y="50" fill="#0E7C4D" className="font-mono text-[16px] font-bold">
            2,500+
          </text>
          <text x="14" y="66" fill="#2A2A2A" className="text-[10px] font-semibold">
            Exam Questions
          </text>
          <rect x="14" y="84" width="88" height="12" rx="4" fill="#F4FBF7" />
          <rect x="14" y="102" width="70" height="12" rx="4" fill="#F4FBF7" />
          <rect x="14" y="120" width="80" height="12" rx="4" fill="rgba(14,124,77,0.18)" />
        </g>

        <g transform="translate(164, 34)">
          <rect width="112" height="172" rx="14" strokeWidth="2" fill="#FFFFFF" stroke="#0E7C4D" />
          <text x="14" y="26" fill="#0E7C4D" className="text-[10px] font-bold">
            02. Build Work
          </text>
          <rect x="14" y="42" width="84" height="32" rx="8" fill="rgba(14,124,77,0.1)" />
          <text x="22" y="62" fill="#2A2A2A" className="text-[10px] font-bold">
            Excel Model
          </text>
          <rect x="14" y="82" width="84" height="32" rx="8" fill="rgba(239,122,76,0.14)" />
          <text x="22" y="102" fill="#2A2A2A" className="text-[10px] font-bold">
            Word &amp; Deck
          </text>
          <rect x="14" y="122" width="84" height="32" rx="8" fill="rgba(16,185,129,0.2)" />
          <text x="22" y="142" fill="#2A2A2A" className="text-[10px] font-bold">
            Web &amp; AI Lab
          </text>
        </g>

        <g transform="translate(302, 46)">
          <rect width="116" height="148" rx="14" fill="#0E7C4D" />
          <text x="14" y="28" fill="#6EE7B7" className="text-[10px] font-bold">
            03. Employer Proof
          </text>
          <circle cx="58" cy="70" r="22" fill="#EF7A4C" />
          <path
            d="M 48 70 L 55 77 L 69 62"
            fill="none"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#FFFFFF"
          />
          <text x="58" y="112" textAnchor="middle" fill="#FFFFFF" className="text-[11px] font-bold">
            Verified Scores
          </text>
          <text x="58" y="128" textAnchor="middle" fill="#E6F7EF" className="text-[10px] font-semibold">
            &amp; Transcript
          </text>
        </g>
      </svg>
    ),
  },
  {
    id: 'progress',
    title: '04. Track Progress & Study Together',
    caption:
      'Watch your test scores climb across every module inside your student portal while learning alongside peers.',
    renderGraphic: () => (
      <svg
        viewBox="0 0 440 240"
        className="w-full h-full select-none"
        role="img"
        aria-label="Bar and trend chart illustrating rising exam scores from Module 1 to Module 4"
      >
        <rect width="440" height="240" fill="#F4FBF7" />

        <line x1="48" y1="54" x2="310" y2="54" strokeWidth="1" strokeDasharray="4 4" stroke="#CBD5E1" />
        <line x1="48" y1="98" x2="310" y2="98" strokeWidth="1" strokeDasharray="4 4" stroke="#CBD5E1" />
        <line x1="48" y1="142" x2="310" y2="142" strokeWidth="1" strokeDasharray="4 4" stroke="#CBD5E1" />
        <line x1="48" y1="186" x2="310" y2="186" strokeWidth="1.5" stroke="#94A3B8" />

        <text x="38" y="58" textAnchor="end" fill="#888888" className="font-mono text-[9px]">100%</text>
        <text x="38" y="102" textAnchor="end" fill="#888888" className="font-mono text-[9px]">75%</text>
        <text x="38" y="146" textAnchor="end" fill="#888888" className="font-mono text-[9px]">50%</text>

        <g>
          <rect x="64" y="128" width="40" height="58" rx="6" fill="#CBD5E1" />
          <text x="84" y="204" textAnchor="middle" fill="#64748B" className="font-mono text-[10px] font-bold">Mod I</text>

          <rect x="128" y="104" width="40" height="82" rx="6" fill="#6EE7B7" />
          <text x="148" y="204" textAnchor="middle" fill="#64748B" className="font-mono text-[10px] font-bold">Mod II</text>

          <rect x="192" y="78" width="40" height="108" rx="6" fill="#10B981" />
          <text x="212" y="204" textAnchor="middle" fill="#64748B" className="font-mono text-[10px] font-bold">Mod III</text>

          <rect x="256" y="48" width="40" height="138" rx="6" fill="#0E7C4D" />
          <text x="276" y="204" textAnchor="middle" fill="#0E7C4D" className="font-mono text-[10px] font-bold">Mod IV</text>
        </g>

        <polyline
          points="84,122 148,96 212,70 276,40"
          fill="none"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke="#2A2A2A"
        />
        <circle cx="84" cy="122" r="4.5" fill="#FFFFFF" stroke="#0E7C4D" strokeWidth="2.5" />
        <circle cx="148" cy="96" r="4.5" fill="#FFFFFF" stroke="#0E7C4D" strokeWidth="2.5" />
        <circle cx="212" cy="70" r="4.5" fill="#FFFFFF" stroke="#0E7C4D" strokeWidth="2.5" />
        <circle cx="276" cy="40" r="5" fill="#EF7A4C" stroke="#2A2A2A" strokeWidth="2.5" />

        <g transform="translate(324, 34)">
          <rect width="96" height="172" rx="14" strokeWidth="2" fill="#FFFFFF" stroke="#E8E8E8" />
          <text x="14" y="28" fill="#0E7C4D" className="text-[10px] font-bold">
            My Portal
          </text>
          <text x="14" y="54" fill="#2A2A2A" className="font-mono text-[16px] font-bold">
            Set A/B
          </text>
          <text x="14" y="70" fill="#888888" className="text-[9px] font-semibold">
            50 Qs per test
          </text>
          <line x1="14" y1="86" x2="82" y2="86" strokeWidth="1" stroke="#E8E8E8" />
          <text x="14" y="106" fill="#2A2A2A" className="text-[10px] font-bold">
            Study Peers
          </text>
          <circle cx="26" cy="134" r="12" fill="#0E7C4D" />
          <circle cx="46" cy="134" r="12" fill="#EF7A4C" />
          <circle cx="66" cy="134" r="12" fill="#10B981" />
          <text x="26" y="138" textAnchor="middle" fill="#FFFFFF" className="text-[9px] font-bold">AO</text>
          <text x="46" y="138" textAnchor="middle" fill="#FFFFFF" className="text-[9px] font-bold">CI</text>
          <text x="66" y="138" textAnchor="middle" fill="#FFFFFF" className="text-[9px] font-bold">+40</text>
        </g>
      </svg>
    ),
  },
];

export function WhyLearnSection() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-[var(--light-background-color)] border-t border-[var(--light-border-color)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="inline-block px-4 py-1.5 rounded-[var(--button-rounded-radius)] tint-sky-15 text-[var(--primary-color)] text-sm font-bold">
            How Our Method Works
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[var(--dark-text-color)]">
            Built for Real Learning, Not Just Watching Slides
          </h2>
          <p className="text-base sm:text-lg text-[var(--gray-text-color)]">
            See how Intech Digital Academy helps beginners and working professionals in Jos and Lagos move from basics to confident job readiness.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {PILLARS.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl border border-[var(--light-border-color)] bg-white dark:bg-[#0B110F] overflow-hidden shadow-sm hover:-translate-y-2 hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              <div className="aspect-[16/9] w-full bg-[#F4FBF7] overflow-hidden border-b border-[var(--light-border-color)]">
                {item.renderGraphic()}
              </div>
              <div className="p-6 space-y-2 flex-1">
                <h3 className="text-lg sm:text-xl font-bold font-heading text-[var(--dark-text-color)]">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base text-gray-600 dark:text-slate-300 leading-relaxed">
                  {item.caption}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
