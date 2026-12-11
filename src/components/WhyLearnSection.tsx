import type { ReactNode } from 'react';

interface GraphicPillar {
  id: string;
  title: string;
  caption: string;
  graphicLabel: string;
  renderGraphic: () => ReactNode;
}

const PILLARS: GraphicPillar[] = [
  {
    id: 'instructors',
    title: '01. Instructors Who Actually Teach',
    caption:
      'Ask questions directly in class or on WhatsApp whenever you get stuck—whether you attend physically or online.',
    graphicLabel:
      'Diagram showing a student question routed directly to classroom and WhatsApp instructors for clear step-by-step feedback',
    renderGraphic: () => (
      <svg
        viewBox="0 0 440 240"
        className="w-full h-full select-none"
        role="img"
        aria-label="Graphic diagram of direct student-to-instructor feedback in class and on WhatsApp"
      >
        <defs>
          <pattern id="grid-dots-1" width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.2" className="fill-slate-300 dark:fill-slate-800" />
          </pattern>
        </defs>
        <rect width="440" height="240" fill="url(#grid-dots-1)" />

        {/* Connection paths */}
        <path
          d="M 155 82 C 205 82, 200 112, 232 112"
          fill="none"
          strokeWidth="2.5"
          className="stroke-emerald-500"
        />
        <path
          d="M 232 112 C 260 112, 255 154, 282 154"
          fill="none"
          strokeWidth="2.5"
          strokeDasharray="5 4"
          className="stroke-amber-500"
        />

        {/* Student Question Node */}
        <g transform="translate(24, 34)">
          <rect
            width="136"
            height="92"
            rx="14"
            strokeWidth="2"
            className="fill-white dark:fill-[#0B110F] stroke-slate-300 dark:stroke-slate-700"
          />
          <text
            x="14"
            y="24"
            className="fill-slate-500 dark:fill-slate-400 text-[10px] font-bold"
          >
            Student Question
          </text>
          <rect
            x="14"
            y="36"
            width="108"
            height="10"
            rx="4"
            className="fill-slate-200 dark:fill-slate-800"
          />
          <rect
            x="14"
            y="53"
            width="86"
            height="10"
            rx="4"
            className="fill-slate-200 dark:fill-slate-800"
          />
          <rect
            x="14"
            y="70"
            width="54"
            height="10"
            rx="4"
            className="fill-emerald-500/25"
          />
        </g>

        {/* Center Mentor Hub Node */}
        <g transform="translate(186, 84)">
          <rect
            width="68"
            height="56"
            rx="14"
            className="fill-emerald-500"
          />
          <circle cx="34" cy="21" r="7" className="fill-slate-950" />
          <path
            d="M 21 41 C 21 33, 47 33, 47 41"
            fill="none"
            strokeWidth="3"
            strokeLinecap="round"
            className="stroke-slate-950"
          />
        </g>

        {/* Instructor Feedback Card */}
        <g transform="translate(274, 108)">
          <rect
            width="142"
            height="102"
            rx="14"
            strokeWidth="2"
            className="fill-white dark:fill-[#0B110F] stroke-emerald-500"
          />
          <text
            x="14"
            y="24"
            className="fill-emerald-700 dark:fill-emerald-400 text-[10px] font-extrabold"
          >
            Instructor Reply
          </text>
          <rect
            x="14"
            y="36"
            width="114"
            height="10"
            rx="4"
            className="fill-emerald-500/20"
          />
          <rect
            x="14"
            y="53"
            width="92"
            height="10"
            rx="4"
            className="fill-slate-200 dark:fill-slate-800"
          />
          {/* Channels footer */}
          <rect
            x="14"
            y="72"
            width="52"
            height="18"
            rx="6"
            className="fill-slate-900 dark:fill-slate-100"
          />
          <text
            x="40"
            y="84"
            textAnchor="middle"
            className="fill-white dark:fill-slate-950 text-[9px] font-bold"
          >
            In Class
          </text>
          <rect
            x="72"
            y="72"
            width="56"
            height="18"
            rx="6"
            className="fill-emerald-500"
          />
          <text
            x="100"
            y="84"
            textAnchor="middle"
            className="fill-slate-950 text-[9px] font-bold"
          >
            WhatsApp
          </text>
        </g>

        {/* Quick-solve node */}
        <g transform="translate(36, 152)">
          <rect
            width="156"
            height="54"
            rx="12"
            strokeWidth="2"
            className="fill-white dark:fill-[#0B110F] stroke-slate-300 dark:stroke-slate-700"
          />
          <path
            d="M 22 27 L 28 33 L 39 20"
            fill="none"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="stroke-emerald-500"
          />
          <text
            x="50"
            y="24"
            className="fill-slate-900 dark:fill-white text-[11px] font-extrabold"
          >
            Physical &amp; Online
          </text>
          <text
            x="50"
            y="39"
            className="fill-slate-500 dark:fill-slate-400 text-[10px] font-medium"
          >
            Direct help every week
          </text>
        </g>
      </svg>
    ),
  },
  {
    id: 'labs',
    title: '02. Practice Right Inside Every Lesson',
    caption:
      'Test real Excel formulas, spot cybersecurity risks, and write live HTML and CSS directly in your browser.',
    graphicLabel:
      'Diagram of interactive Excel formula grid, HTML and CSS layout blocks, and security inspection shield',
    renderGraphic: () => (
      <svg
        viewBox="0 0 440 240"
        className="w-full h-full select-none"
        role="img"
        aria-label="Graphic illustration of interactive Excel formulas, web coding blocks, and cybersecurity checks"
      >
        <defs>
          <pattern id="grid-lines-2" width="24" height="24" patternUnits="userSpaceOnUse">
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              strokeWidth="1"
              className="stroke-slate-200/80 dark:stroke-slate-800/80"
            />
          </pattern>
        </defs>
        <rect width="440" height="240" fill="url(#grid-lines-2)" />

        {/* Excel Formula Card */}
        <g transform="translate(24, 24)">
          <rect
            width="206"
            height="122"
            rx="14"
            strokeWidth="2"
            className="fill-white dark:fill-[#0B110F] stroke-emerald-500"
          />
          <rect x="14" y="14" width="178" height="22" rx="6" className="fill-emerald-500/15" />
          <text
            x="22"
            y="29"
            className="fill-emerald-800 dark:fill-emerald-300 font-mono text-[10px] font-bold"
          >
            fx =XLOOKUP(A2, B:B, C:C)
          </text>
          {/* Spreadsheet cells */}
          <rect x="14" y="46" width="54" height="18" rx="4" className="fill-slate-100 dark:fill-slate-800" />
          <rect x="74" y="46" width="56" height="18" rx="4" className="fill-slate-100 dark:fill-slate-800" />
          <rect x="136" y="46" width="56" height="18" rx="4" className="fill-emerald-500" />
          <rect x="14" y="70" width="54" height="18" rx="4" className="fill-slate-100 dark:fill-slate-800" />
          <rect x="74" y="70" width="56" height="18" rx="4" className="fill-slate-100 dark:fill-slate-800" />
          <rect x="136" y="70" width="56" height="18" rx="4" className="fill-slate-200 dark:fill-slate-700" />
          <rect x="14" y="94" width="120" height="14" rx="4" className="fill-slate-200 dark:fill-slate-800" />
          <text
            x="164"
            y="59"
            textAnchor="middle"
            className="fill-slate-950 font-mono text-[10px] font-extrabold"
          >
            ₦145k
          </text>
        </g>

        {/* Responsive Code Card */}
        <g transform="translate(248, 24)">
          <rect
            width="168"
            height="108"
            rx="14"
            strokeWidth="2"
            className="fill-white dark:fill-[#0B110F] stroke-slate-300 dark:stroke-slate-700"
          />
          <text
            x="14"
            y="24"
            className="fill-slate-900 dark:fill-white font-mono text-[10px] font-extrabold"
          >
            &lt;section class=&quot;grid&quot;&gt;
          </text>
          {/* Wireframe columns */}
          <rect x="14" y="36" width="66" height="56" rx="8" className="fill-amber-400/25 stroke-amber-500" strokeWidth="1.5" />
          <rect x="88" y="36" width="66" height="25" rx="6" className="fill-slate-200 dark:fill-slate-800" />
          <rect x="88" y="67" width="66" height="25" rx="6" className="fill-emerald-500/25" />
        </g>

        {/* Cybersecurity Lab Bar */}
        <g transform="translate(24, 160)">
          <rect
            width="392"
            height="56"
            rx="14"
            strokeWidth="2"
            className="fill-slate-950 dark:fill-slate-900 stroke-slate-800"
          />
          <path
            d="M 32 16 L 44 21 V 30 C 44 37, 38.5 42.5, 32 45 C 25.5 42.5, 20 37, 20 30 V 21 L 32 16 Z"
            className="fill-emerald-500"
          />
          <text
            x="58"
            y="26"
            className="fill-white text-[11px] font-extrabold"
          >
            Cyber Defense &amp; Phishing Lab
          </text>
          <text
            x="58"
            y="41"
            className="fill-slate-400 font-mono text-[10px]"
          >
            4 Interactive Labs · Computers · Excel · Web · Security
          </text>
          <rect x="316" y="16" width="62" height="24" rx="8" className="fill-emerald-500" />
          <text
            x="347"
            y="32"
            textAnchor="middle"
            className="fill-slate-950 text-[10px] font-extrabold"
          >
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
      'Graduate with completed spreadsheets, responsive web pages, and verified exam records—not just an attendance paper.',
    graphicLabel:
      'Diagram showing coursework transformed into finished spreadsheets, responsive sites, and verified exam records',
    renderGraphic: () => (
      <svg
        viewBox="0 0 440 240"
        className="w-full h-full select-none"
        role="img"
        aria-label="Graphic pipeline from lessons and tests to verified portfolio work and transcripts"
      >
        <defs>
          <pattern id="grid-dots-3" width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.2" className="fill-slate-300 dark:fill-slate-800" />
          </pattern>
        </defs>
        <rect width="440" height="240" fill="url(#grid-dots-3)" />

        {/* Step Arrows */}
        <path
          d="M 136 120 H 166"
          strokeWidth="2.5"
          strokeLinecap="round"
          className="stroke-emerald-500"
        />
        <path
          d="M 274 120 H 304"
          strokeWidth="2.5"
          strokeLinecap="round"
          className="stroke-emerald-500"
        />

        {/* Stage 1: Study & Practice */}
        <g transform="translate(22, 46)">
          <rect
            width="116"
            height="148"
            rx="14"
            strokeWidth="2"
            className="fill-white dark:fill-[#0B110F] stroke-slate-300 dark:stroke-slate-700"
          />
          <text
            x="14"
            y="26"
            className="fill-slate-500 dark:fill-slate-400 text-[10px] font-bold"
          >
            01. Practice
          </text>
          <text
            x="14"
            y="50"
            className="fill-slate-950 dark:fill-white font-mono text-[16px] font-extrabold"
          >
            2,500
          </text>
          <text
            x="14"
            y="66"
            className="fill-slate-600 dark:fill-slate-300 text-[10px] font-semibold"
          >
            Exam Questions
          </text>
          <rect x="14" y="84" width="88" height="12" rx="4" className="fill-slate-100 dark:fill-slate-800" />
          <rect x="14" y="102" width="70" height="12" rx="4" className="fill-slate-100 dark:fill-slate-800" />
          <rect x="14" y="120" width="80" height="12" rx="4" className="fill-emerald-500/20" />
        </g>

        {/* Stage 2: Build Projects */}
        <g transform="translate(164, 34)">
          <rect
            width="112"
            height="172"
            rx="14"
            strokeWidth="2"
            className="fill-white dark:fill-[#0B110F] stroke-emerald-500"
          />
          <text
            x="14"
            y="26"
            className="fill-emerald-700 dark:fill-emerald-400 text-[10px] font-extrabold"
          >
            02. Build Work
          </text>
          <rect x="14" y="42" width="84" height="32" rx="8" className="fill-emerald-500/15" />
          <text x="22" y="62" className="fill-slate-900 dark:fill-white text-[10px] font-bold">
            Excel Model
          </text>
          <rect x="14" y="82" width="84" height="32" rx="8" className="fill-amber-400/20" />
          <text x="22" y="102" className="fill-slate-900 dark:fill-white text-[10px] font-bold">
            Web Page
          </text>
          <rect x="14" y="122" width="84" height="32" rx="8" className="fill-slate-100 dark:fill-slate-800" />
          <text x="22" y="142" className="fill-slate-900 dark:fill-white text-[10px] font-bold">
            Security Audit
          </text>
        </g>

        {/* Stage 3: Verified Proof */}
        <g transform="translate(302, 46)">
          <rect
            width="116"
            height="148"
            rx="14"
            className="fill-slate-950 dark:fill-emerald-500"
          />
          <text
            x="14"
            y="28"
            className="fill-emerald-400 dark:fill-slate-950 text-[10px] font-extrabold"
          >
            03. Employer Proof
          </text>
          <circle cx="58" cy="70" r="22" className="fill-emerald-500 dark:fill-slate-950" />
          <path
            d="M 48 70 L 55 77 L 69 62"
            fill="none"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="stroke-slate-950 dark:stroke-emerald-400"
          />
          <text
            x="58"
            y="112"
            textAnchor="middle"
            className="fill-white dark:fill-slate-950 text-[11px] font-extrabold"
          >
            Verified Scores
          </text>
          <text
            x="58"
            y="128"
            textAnchor="middle"
            className="fill-slate-300 dark:fill-slate-900 text-[10px] font-semibold"
          >
            &amp; Student Record
          </text>
        </g>
      </svg>
    ),
  },
  {
    id: 'progress',
    title: '04. Track Progress & Study Together',
    caption:
      'See your test scores grow across every module and stay motivated alongside fellow students.',
    graphicLabel:
      'Chart showing test accuracy rising across Modules I through IV with peer cohort study indicators',
    renderGraphic: () => (
      <svg
        viewBox="0 0 440 240"
        className="w-full h-full select-none"
        role="img"
        aria-label="Bar and trend chart illustrating rising exam scores from Module 1 to Module 4"
      >
        <rect width="440" height="240" className="fill-slate-50 dark:fill-[#080D0B]" />

        {/* Horizontal chart guide lines */}
        <line x1="48" y1="54" x2="310" y2="54" strokeWidth="1" strokeDasharray="4 4" className="stroke-slate-300 dark:stroke-slate-800" />
        <line x1="48" y1="98" x2="310" y2="98" strokeWidth="1" strokeDasharray="4 4" className="stroke-slate-300 dark:stroke-slate-800" />
        <line x1="48" y1="142" x2="310" y2="142" strokeWidth="1" strokeDasharray="4 4" className="stroke-slate-300 dark:stroke-slate-800" />
        <line x1="48" y1="186" x2="310" y2="186" strokeWidth="1.5" className="stroke-slate-300 dark:stroke-slate-700" />

        {/* Axis labels */}
        <text x="38" y="58" textAnchor="end" className="fill-slate-400 font-mono text-[9px]">100%</text>
        <text x="38" y="102" textAnchor="end" className="fill-slate-400 font-mono text-[9px]">75%</text>
        <text x="38" y="146" textAnchor="end" className="fill-slate-400 font-mono text-[9px]">50%</text>

        {/* Progress Bars */}
        <g>
          <rect x="64" y="128" width="40" height="58" rx="6" className="fill-slate-300 dark:fill-slate-700" />
          <text x="84" y="204" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 font-mono text-[10px] font-bold">Mod I</text>

          <rect x="128" y="104" width="40" height="82" rx="6" className="fill-emerald-500/45" />
          <text x="148" y="204" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 font-mono text-[10px] font-bold">Mod II</text>

          <rect x="192" y="78" width="40" height="108" rx="6" className="fill-emerald-500/75" />
          <text x="212" y="204" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 font-mono text-[10px] font-bold">Mod III</text>

          <rect x="256" y="48" width="40" height="138" rx="6" className="fill-emerald-500" />
          <text x="276" y="204" textAnchor="middle" className="fill-slate-900 dark:fill-white font-mono text-[10px] font-extrabold">Mod IV</text>
        </g>

        {/* Growth Trend Polyline */}
        <polyline
          points="84,122 148,96 212,70 276,40"
          fill="none"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="stroke-slate-950 dark:stroke-white"
        />
        <circle cx="84" cy="122" r="4.5" className="fill-white stroke-slate-950 dark:stroke-emerald-400" strokeWidth="2.5" />
        <circle cx="148" cy="96" r="4.5" className="fill-white stroke-slate-950 dark:stroke-emerald-400" strokeWidth="2.5" />
        <circle cx="212" cy="70" r="4.5" className="fill-white stroke-slate-950 dark:stroke-emerald-400" strokeWidth="2.5" />
        <circle cx="276" cy="40" r="5" className="fill-amber-400 stroke-slate-950" strokeWidth="2.5" />

        {/* Right Side Cohort Summary */}
        <g transform="translate(324, 34)">
          <rect
            width="96"
            height="172"
            rx="14"
            strokeWidth="2"
            className="fill-white dark:fill-[#0B110F] stroke-slate-200 dark:stroke-slate-800"
          />
          <text x="14" y="28" className="fill-emerald-700 dark:fill-emerald-400 text-[10px] font-extrabold">
            My Portal
          </text>
          <text x="14" y="54" className="fill-slate-950 dark:fill-white font-mono text-[16px] font-extrabold">
            Set A/B
          </text>
          <text x="14" y="70" className="fill-slate-500 dark:fill-slate-400 text-[9px] font-semibold">
            50 Qs per test
          </text>
          <line x1="14" y1="86" x2="82" y2="86" strokeWidth="1" className="stroke-slate-200 dark:stroke-slate-800" />
          <text x="14" y="106" className="fill-slate-700 dark:fill-slate-300 text-[10px] font-bold">
            Study Peers
          </text>
          {/* Overlapping geometric initials */}
          <circle cx="26" cy="134" r="12" className="fill-emerald-500" />
          <circle cx="46" cy="134" r="12" className="fill-amber-400" />
          <circle cx="66" cy="134" r="12" className="fill-slate-900 dark:fill-slate-200" />
          <text x="26" y="138" textAnchor="middle" className="fill-slate-950 text-[9px] font-extrabold">AO</text>
          <text x="46" y="138" textAnchor="middle" className="fill-slate-950 text-[9px] font-extrabold">CI</text>
          <text x="66" y="138" textAnchor="middle" className="fill-white dark:fill-slate-950 text-[9px] font-extrabold">+40</text>
        </g>
      </svg>
    ),
  },
];

export function WhyLearnSection() {
  return (
    <section className="space-y-5">
      <div className="space-y-1 max-w-2xl">
        <p className="text-xs font-extrabold text-emerald-700 dark:text-emerald-400">
          Why Learn With Us
        </p>
        <h2 className="text-2xl sm:text-3xl font-extrabold font-display tracking-tight">
          Built for real learning, not just watching slides
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          How our classes help beginners and working professionals move from basic theory to everyday job skill.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {PILLARS.map((item) => (
          <article
            key={item.id}
            className="rounded-2xl border-2 border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] overflow-hidden shadow-sm flex flex-col"
          >
            <div className="aspect-[16/9] w-full bg-slate-50 dark:bg-[#080D0B] overflow-hidden border-b border-slate-200 dark:border-slate-800">
              {item.renderGraphic()}
            </div>
            <div className="p-5 sm:p-6 space-y-2 flex-1">
              <h3 className="text-base sm:text-lg font-extrabold font-display text-slate-950 dark:text-white">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {item.caption}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
