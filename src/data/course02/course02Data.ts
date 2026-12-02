import type { CourseModuleData } from '../../types/academy';
import { C2_MODULE_1_SET_A, C2_MODULE_1_SET_B } from './module1Questions';
import { C2_MODULE_2_SET_A, C2_MODULE_2_SET_B } from './module2Questions';
import { C2_MODULE_3_SET_A, C2_MODULE_3_SET_B } from './module3Questions';
import { C2_MODULE_4_SET_A, C2_MODULE_4_SET_B } from './module4Questions';

export const COURSE_02_INFO = {
  code: 'Course: 02',
  title: 'Frontend Web Foundations: HTML5, CSS3 & Responsive UI',
  subtitle:
    'Web Development Track Part 1 — Build semantic HTML5 pages, style modern layouts with CSS Flexbox & Grid, and deploy accessible mobile-first websites.',
  totalModules: 4,
  questionsPerSet: 50,
  setsPerModule: 2,
  totalQuestions: 400,
};

export const COURSE_02_MODULES: CourseModuleData[] = [
  {
    id: 'course02-mod-1',
    romanNumeral: 'I',
    moduleNumber: 1,
    pageRef: 1,
    title: 'How the Web Works & Semantic HTML5',
    subtitle: 'HTTP/HTTPS, DNS, document anatomy, semantic landmarks, hyperlinks, media, and structured data tables.',
    learningObjectives: [
      'Explain how browsers, DNS, and HTTP/HTTPS servers exchange web pages.',
      'Build a valid HTML5 document skeleton with <!DOCTYPE html>, <head>, UTF-8, and viewport metadata.',
      'Use semantic landmarks (<header>, <nav>, <main>, <article>, <aside>, <footer>) instead of nested <div> soup.',
      'Create accessible links, lists, responsive images, and semantic data tables.',
    ],
    sections: [
      {
        code: '1.1',
        title: 'Learning Objectives & Web Foundations',
        body: [
          'Every website—from a Lagos fintech dashboard to a portfolio page—runs on three native browser languages: HTML for structure, CSS for visual presentation, and JavaScript for interactivity.',
          'Before writing tags, understanding how a URL resolves through DNS to an HTTPS server helps you debug broken paths, status codes, and local testing confidently.',
        ],
      },
      {
        code: '1.2',
        title: 'HTTP/HTTPS, DNS & Client-Server Basics',
        body: [
          'When you type a web address, DNS translates the human domain name (such as intechacademy.ng) into the server’s IP address. Your browser (client) sends an HTTP GET request over encrypted TLS (HTTPS), and the server replies with a status code (200 OK, 404 Not Found, or 500 Server Error) and the HTML document.',
        ],
        table: {
          headers: ['Status Code', 'Meaning', 'Common Web Scenario'],
          rows: [
            ['200 OK', 'Success', 'Page or API payload returned normally'],
            ['301 / 302', 'Redirect', 'HTTP automatically forwarded to HTTPS'],
            ['404 Not Found', 'Missing Resource', 'Broken href link or mistyped image path'],
            ['500', 'Server Error', 'Backend crash or misconfigured route'],
          ],
        },
      },
      {
        code: '1.3',
        title: 'HTML5 Document Skeleton & Text Semantics',
        body: [
          'Every HTML5 file starts with <!DOCTYPE html> to activate standards mode, followed by <html lang="en">, <head> (metadata, <meta charset="UTF-8">, viewport tag, <title>, stylesheet <link>), and <body> (visible content).',
          'Use one primary <h1> followed sequentially by <h2> and <h3> headings, <p> for paragraphs, <strong> for important emphasis, <em> for stress emphasis, and <!-- comment --> for notes.',
        ],
      },
      {
        code: '1.4',
        title: 'Semantic Landmarks, Links, Lists & Media',
        body: [
          'Semantic elements (<header>, <nav>, <main>, <section>, <article>, <aside>, <footer>) tell screen readers and search engines what each region means.',
        ],
        bullets: [
          'Anchors (<a href="...">): use target="_blank" paired with rel="noopener noreferrer" for external tabs; mailto: for email and tel: for phone links.',
          'Lists: <ul> for unordered bullets, <ol> for ordered steps, <dl>/<dt>/<dd> for glossary terms; keep only <li> directly inside <ul>/<ol>.',
          'Images: always provide src and meaningful alt text (or alt="" for purely decorative graphics) plus loading="lazy" to save mobile data.',
        ],
      },
      {
        code: '1.5',
        title: 'Accessible HTML Data Tables',
        body: [
          'Reserve <table> strictly for tabular data (prices, schedules, scorecards)—never for page layout. Wrap header rows in <thead> with <th scope="col"> and data rows in <tbody> with <td>. Use colspan or rowspan only when merging table cells cleanly.',
        ],
      },
    ],
    setA: C2_MODULE_1_SET_A,
    setB: C2_MODULE_1_SET_B,
  },
  {
    id: 'course02-mod-2',
    romanNumeral: 'II',
    moduleNumber: 2,
    pageRef: 18,
    title: 'CSS3 Styling, Box Model & Typography',
    subtitle: 'Selectors, cascade & specificity, border-box sizing, rem units, color contrast, and positioning.',
    learningObjectives: [
      'Target elements cleanly using element, class, ID, combinator, and pseudo-class selectors.',
      'Calculate and control element sizes accurately with box-sizing: border-box, padding, border, and margin.',
      'Build readable, high-contrast typography using rem units, line-height, and WCAG AA contrast ratios.',
      'Position sticky headers, absolute badges, and modals safely with z-index and compositor transitions.',
    ],
    sections: [
      {
        code: '2.1',
        title: 'Learning Objectives & Visual Polish',
        body: [
          'CSS (Cascading Style Sheets) turns raw HTML structure into a crisp, trustworthy user interface. Understanding why rules override one another and how boxes measure width eliminates 90% of CSS frustration.',
        ],
      },
      {
        code: '2.2',
        title: 'Selectors, Cascade & Specificity',
        body: [
          'External .css files keep styles reusable across pages. When multiple rules target the same element, browsers resolve conflicts by importance, specificity (ID > Class/Attribute/Pseudo-class > Element), and source order.',
          'Interactive states like :hover, :focus-visible, :disabled, and :checked keep controls responsive—never remove :focus-visible outlines without an equally clear focus indicator.',
        ],
      },
      {
        code: '2.3',
        title: 'The CSS Box Model & border-box',
        body: [
          'Every element renders as four nested boxes from inside out: Content -> Padding -> Border -> Margin. Setting *, *::before, *::after { box-sizing: border-box; } ensures width includes padding and border so cards never unexpectedly expand.',
        ],
        table: {
          headers: ['Box Layer', 'Purpose', 'Shorthand Example'],
          rows: [
            ['Content', 'Text, image, or child area', 'width: 100%; max-width: 1200px;'],
            ['Padding', 'Inner cushion inside border', 'padding: 16px 24px;'],
            ['Border', 'Hairline frame around padding', 'border: 1px solid #cbd5e1;'],
            ['Margin', 'Outer space between neighbors', 'margin: 0 auto;'],
          ],
        },
      },
      {
        code: '2.4',
        title: 'Color Contrast, CSS Variables & Typography',
        body: [
          'Define reusable theme tokens in :root (e.g., --brand: #10b981) and reference them via var(--brand). Use rem for font sizes so text respects browser accessibility zoom, unitless line-height (1.5–1.7) for breathing room, and tabular-nums in score tables.',
          'Maintain at least 4.5:1 contrast for body text (3:1 for large display headings) across both Light Mode and Dark Mode.',
        ],
      },
      {
        code: '2.5',
        title: 'Positioning, Overflow & Smooth Transitions',
        body: [
          'Elements default to position: static. Use position: relative on a parent card to anchor a position: absolute badge inside it, position: sticky; top: 0 for sticky headers, and position: fixed for modals or mobile bottom navigation bars.',
          'Animate transform and opacity for smooth 60fps feedback while respecting @media (prefers-reduced-motion: reduce).',
        ],
      },
    ],
    setA: C2_MODULE_2_SET_A,
    setB: C2_MODULE_2_SET_B,
  },
  {
    id: 'course02-mod-3',
    romanNumeral: 'III',
    moduleNumber: 3,
    pageRef: 36,
    title: 'Flexbox, CSS Grid & Responsive Design',
    subtitle: 'Mobile-first breakpoints, 1D Flexbox alignment, 2D CSS Grid layouts, and thumb-friendly mobile navigation.',
    learningObjectives: [
      'Architect mobile-first stylesheets that scale seamlessly from 375px phones to 1440px desktops.',
      'Align navigation bars, buttons, and equal-height cards cleanly using Flexbox and gap.',
      'Build responsive multi-column grids with CSS Grid, fr units, minmax(), and auto-fit.',
      'Eliminate horizontal mobile overflow and enforce >=44px touch targets on phones.',
    ],
    sections: [
      {
        code: '3.1',
        title: 'Learning Objectives & Multi-Device Reality',
        body: [
          'In Nigeria, the majority of learners and customers browse first on smartphones—yet corporate offices, schools, and admin dashboards run on laptops and wide monitors. Modern CSS Flexbox and Grid make one codebase adapt gracefully to every screen.',
        ],
      },
      {
        code: '3.2',
        title: 'Mobile-First Breakpoints & Viewport Meta',
        body: [
          'Always include <meta name="viewport" content="width=device-width, initial-scale=1.0"> so phones measure real CSS pixels. Write clean single-column mobile styles as your base, then layer min-width breakpoints (sm: 640px, md: 768px, lg: 1024px) as space expands.',
        ],
      },
      {
        code: '3.3',
        title: 'Flexbox (1-Dimensional Alignment)',
        body: [
          'Flexbox arranges items along a single main axis (row or column). Use justify-content along the main axis, align-items across the cross axis, flex-wrap: wrap so buttons wrap gracefully on phones, gap for clean spacing, and min-width: 0 on shrinking text containers.',
        ],
      },
      {
        code: '3.4',
        title: 'CSS Grid (2-Dimensional Layouts)',
        body: [
          'CSS Grid controls rows and columns simultaneously. Use grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)) for automatic responsive card grids, minmax(0, 1fr) to prevent wide tables from stretching tracks, and grid-column: span N for featured hero blocks.',
        ],
      },
      {
        code: '3.5',
        title: 'Responsive Media & Thumb-Friendly Mobile UI',
        body: [
          'Apply max-width: 100%; height: auto on images, wrap wide data tables in overflow-x: auto, use >=16px font size on mobile inputs to prevent iOS auto-zoom, and keep mobile touch targets at least 44x44px inside comfortable bottom thumb zones.',
        ],
      },
    ],
    setA: C2_MODULE_3_SET_A,
    setB: C2_MODULE_3_SET_B,
  },
  {
    id: 'course02-mod-4',
    romanNumeral: 'IV',
    moduleNumber: 4,
    pageRef: 54,
    title: 'Forms, Accessibility, SEO & Deployment',
    subtitle: 'Accessible HTML5 forms, WCAG & ARIA fundamentals, OpenGraph previews, Lighthouse optimization, and live hosting.',
    learningObjectives: [
      'Build accessible, validated HTML5 forms with proper <label>, input types, and inline errors.',
      'Apply WCAG AA POUR principles, keyboard navigation, and essential ARIA attributes responsibly.',
      'Optimize page speed, WhatsApp/OpenGraph link previews, and semantic SEO metadata.',
      'Understand domains (.ng / .com), DNS records (A / CNAME), HTTPS/TLS, and static/Vite production builds.',
    ],
    sections: [
      {
        code: '4.1',
        title: 'Learning Objectives & Shipping to the World',
        body: [
          'A clean interface only works in production when users can sign up without confusion, screen-reader and keyboard visitors can navigate every control, links share cleanly on WhatsApp, and files deploy securely over HTTPS.',
        ],
      },
      {
        code: '4.2',
        title: 'HTML5 Forms & Native Validation',
        body: [
          'Every form input needs an explicit <label for="..."> (never rely solely on placeholder text). Choose accurate input types (email, password, date, search, file) and inputmode="numeric" for mobile number pads. Remember: client validation improves UX, while server validation enforces security.',
        ],
      },
      {
        code: '4.3',
        title: 'Web Accessibility (WCAG & ARIA Basics)',
        body: [
          'Follow the First Rule of ARIA: prefer native <button>, <a>, and <select> elements first. Add aria-label to icon-only buttons, aria-expanded on collapsible triggers, aria-pressed on toggle buttons, aria-live="polite" on dynamic alerts, and never communicate state by color alone.',
        ],
      },
      {
        code: '4.4',
        title: 'SEO Metadata & Web Performance',
        body: [
          'Set a unique <title>, <meta name="description">, and OpenGraph tags (og:title, og:description, og:image) so shared links show rich previews on WhatsApp and social platforms. Optimize Core Web Vitals (LCP, INP, CLS) by compressing images (WebP/AVIF) and lazy-loading offscreen assets.',
        ],
      },
      {
        code: '4.5',
        title: 'Domains, DNS, Security & Production Builds',
        body: [
          'Domains (.ng, .com.ng, .com) map via DNS A and CNAME records to hosting servers protected by SSL/TLS (HTTPS). Run npm run build to generate minified, cache-busted production assets in dist/, and keep private API keys out of client bundles and public Git repositories.',
        ],
      },
    ],
    setA: C2_MODULE_4_SET_A,
    setB: C2_MODULE_4_SET_B,
  },
];
