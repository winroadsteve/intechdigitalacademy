import type { CourseModuleData } from '../../types/academy';
import { C2_MODULE_1_SET_A, C2_MODULE_1_SET_B } from './module1Questions';
import { C2_MODULE_2_SET_A, C2_MODULE_2_SET_B } from './module2Questions';
import { C2_MODULE_3_SET_A, C2_MODULE_3_SET_B } from './module3Questions';
import { C2_MODULE_4_SET_A, C2_MODULE_4_SET_B } from './module4Questions';

export const COURSE_02_INFO = {
  code: 'Course: 02',
  title: 'Frontend Web Foundations: HTML5, CSS3 & Responsive UI',
  subtitle:
    'Web Development Track Part 1 — 320 illustrated HTML5 & CSS3 slides with Instructor Notes, visual Box Model/Flexbox/Grid diagrams, WCAG accessibility, and 20 interactive coding challenges.',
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
          'Every website—from a Lagos fintech dashboard to a portfolio page—runs on three native browser languages: HTML for structure and meaning, CSS for visual layout and styling, and JavaScript for interactive logic.',
          'Before writing tags, understanding how a URL resolves through DNS to an HTTPS server helps you diagnose broken links, status codes, and local builds quickly.',
        ],
      },
      {
        code: '1.2',
        title: 'HTTP/HTTPS, DNS & Client-Server Basics',
        body: [
          'When you type a domain name, DNS translates that readable address into the hosting server’s numeric IP address. Your browser (the client) sends an HTTP GET request over encrypted TLS (HTTPS), and the server responds with a status code plus the HTML file.',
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
        title: 'HTML5 Document Skeleton & Head Metadata',
        body: [
          'Every valid HTML5 file opens with `<!DOCTYPE html>` to trigger standards mode, wraps the page in `<html lang="en">`, and separates `<head>` metadata from visible `<body>` content.',
          'Inside `<head>`, always include `<meta charset="UTF-8">`, `<meta name="viewport" content="width=device-width, initial-scale=1.0">`, a unique `<title>`, and stylesheet `<link>` tags.',
        ],
        bullets: [
          'Heading Hierarchy: Place one main `<h1>` per page, followed sequentially by `<h2>` and `<h3>`—never jump from `<h1>` to `<h4>` just for smaller font size.',
          'Text Semantics: Use `<strong>` for serious importance, `<em>` for spoken stress emphasis, and `<!-- comments -->` for developer notes.',
        ],
      },
      {
        code: '1.4',
        title: 'Semantic Landmarks vs Generic Div Containers',
        body: [
          'Screen readers, keyboard tools, and search crawlers depend on semantic landmark tags to navigate pages quickly. Replacing generic `<div>` blocks with `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, and `<footer>` immediately improves accessibility and SEO.',
          'Use `<main>` once per page around the primary content, and `<article>` for self-contained posts, course cards, or product listings.',
        ],
      },
      {
        code: '1.5',
        title: 'Hyperlinks, Navigation & Structured Lists',
        body: [
          'The anchor element `<a href="...">` connects pages across the web. Keep link text descriptive ("View Course Syllabus" instead of "Click here") so users know where a link leads.',
        ],
        bullets: [
          'External Tabs: Pair `target="_blank"` with `rel="noopener noreferrer"` for security and performance.',
          'Utility Schemes: Use `mailto:hello@example.com` for email links and `tel:+2348000000000` for tap-to-call numbers.',
          'Semantic Lists: Use `<ul>` for unordered bullets, `<ol>` for ordered procedures, and `<dl>/<dt>/<dd>` for key-value glossaries; place only `<li>` directly inside `<ul>` or `<ol>`.',
        ],
      },
      {
        code: '1.6',
        title: 'Responsive Images, Alt Text & Media Attributes',
        body: [
          'Images must always specify `src` and descriptive `alt` text explaining the visual message if the image fails to load on slow mobile data—or `alt=""` for purely decorative graphics.',
          'Set explicit `width` and `height` attributes plus `loading="lazy"` on below-the-fold images so browsers reserve space before download and avoid jarring layout jumps.',
        ],
      },
      {
        code: '1.7',
        title: 'Accessible HTML Data Tables & Module Summary',
        body: [
          'Reserve `<table>` strictly for two-dimensional tabular data (pricing sheets, timetables, exam results)—never for page layout. Wrap header rows inside `<thead>` using `<th scope="col">` and data rows inside `<tbody>` using `<td>`.',
          'Adding `<caption>` names the dataset cleanly for screen-reader users before they explore individual rows and columns.',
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
        title: 'Learning Objectives & How CSS Transforms Structure',
        body: [
          'CSS (Cascading Style Sheets) turns bare HTML into a crisp, trustworthy interface. Linking an external `.css` file lets dozens of pages share unified spacing, brand colors, and typography without duplicating rules.',
          'Understanding specificity and the box model eliminates guesswork when layouts misbehave.',
        ],
      },
      {
        code: '2.2',
        title: 'Selectors, Pseudo-Classes & Combinators',
        body: [
          'Style primarily with reusable `.class` selectors instead of rigid `#id` selectors so components remain easy to override and compose. Group related rules cleanly with descendant (`nav a`), direct child (`ul > li`), and adjacent sibling (`h2 + p`) combinators.',
        ],
        bullets: [
          'Interactive States: Style `:hover`, `:active`, `:disabled`, and `:focus-visible` consistently on buttons and inputs.',
          'Keyboard Visibility: Never strip focus outlines with `outline: none` unless you supply a high-contrast visible focus ring.',
        ],
      },
      {
        code: '2.3',
        title: 'The Cascade, Inheritance & Specificity Rules',
        body: [
          'When two CSS rules conflict on one element, browsers pick the winner by Origin/Importance, Specificity score (`ID` beats `Class/Pseudo-class/Attribute`, which beats `Element`), and finally source order (later line wins on a tie).',
          'Text properties like `color` and `font-family` inherit down from parent containers to children, whereas layout properties like `border`, `padding`, and `margin` do not inherit.',
        ],
      },
      {
        code: '2.4',
        title: 'The CSS Box Model & box-sizing: border-box',
        body: [
          'Every rendered HTML element forms four nested layers from inside out: Content -> Padding -> Border -> Margin. By default (`content-box`), adding padding expands total element width and breaks grids.',
          'Adding `*, *::before, *::after { box-sizing: border-box; }` at the top of your stylesheet ensures declared widths already include padding and borders.',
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
        code: '2.5',
        title: 'Design Tokens, Color Contrast & Typography',
        body: [
          'Declare reusable theme values inside `:root` custom properties (such as `--brand-green: #10b981;`) and consume them with `var(--brand-green)`. Define font sizes in `rem` so user browser zoom settings scale cleanly.',
          'Maintain at least 4.5:1 contrast ratio for regular body text (3:1 for large display headings) across Light and Dark surfaces, set `line-height` to `1.5–1.7`, and use `font-variant-numeric: tabular-nums` inside scorecards.',
        ],
      },
      {
        code: '2.6',
        title: 'Positioning, Overflow, Z-Index & Smooth Motion',
        body: [
          'Elements default to `position: static`. Pair `position: relative` on a card container with `position: absolute` on a corner badge so coordinates stay anchored inside the card. Use `position: sticky; top: 0` for headers and `position: fixed` for modals.',
          'Keep animations smooth at 60fps by transitioning `transform` and `opacity` instead of layout widths, and honor `@media (prefers-reduced-motion: reduce)` for accessibility.',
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
          'Most learners and customers visit websites first on smartphones, while recruiters and office staff open the same sites on laptops and wide monitors. Modern responsive CSS lets one clean codebase adapt gracefully to every viewport width.',
        ],
      },
      {
        code: '3.2',
        title: 'Mobile-First Breakpoints & Viewport Meta',
        body: [
          'Without `<meta name="viewport" content="width=device-width, initial-scale=1.0">`, phones shrink desktop sites down into tiny unreadable text. Write clean single-column mobile styles as your default CSS, then layer `@media (min-width: 768px)` and `@media (min-width: 1024px)` rules upward.',
        ],
        table: {
          headers: ['Breakpoint Tier', 'Typical Width', 'Layout Shift'],
          rows: [
            ['Base (Mobile)', '360px – 639px', 'Single column, stacked controls, full-width CTAs'],
            ['Tablet (sm / md)', '640px – 1023px', '2-column card grids, expanded horizontal tabs'],
            ['Desktop (lg / xl)', '1024px+', '3–4 column grids, side-by-side workspace + navigator'],
          ],
        },
      },
      {
        code: '3.3',
        title: 'Flexbox Core Concepts (Main & Cross Axes)',
        body: [
          'Setting `display: flex` turns children into flex items flowing along a single Main Axis (`row` horizontally or `column` vertically). Use `justify-content` along the main axis, `align-items` across the perpendicular cross axis, and `gap` instead of awkward margins.',
          'Always apply `flex-wrap: wrap` on toolbars and `min-width: 0` on shrinking flex text containers so long titles wrap instead of pushing off screen.',
        ],
      },
      {
        code: '3.4',
        title: 'Flex Sizing: flex-grow, flex-shrink & Equal Cards',
        body: [
          'Control how leftover space distributes using `flex: 1` (grows evenly) or `shrink-0` on fixed icons and badges so logos never squash on narrow phones.',
          'Inside vertical card layouts, setting `margin-top: auto` on the footer button aligns every card’s bottom CTA cleanly along one horizontal baseline regardless of text length.',
        ],
      },
      {
        code: '3.5',
        title: 'CSS Grid (2-Dimensional Rows & Columns)',
        body: [
          'While Flexbox shines for 1D rows like navbars, CSS Grid excels at 2D page sections and card grids. Define proportional tracks with `fr` units (`grid-template-columns: 2fr 1fr`) and span featured hero blocks cleanly with `grid-column: span 2`.',
          'For zero-media-query responsive grids, combine `repeat(auto-fit, minmax(260px, 1fr))`—or use `minmax(0, 1fr)` so wide `<pre>` or `<table>` children never break track widths.',
        ],
      },
      {
        code: '3.6',
        title: 'Responsive Media & Thumb-Friendly Mobile Polish',
        body: [
          'Prevent horizontal scrolling across phones with `img, video { max-width: 100%; height: auto; }`, wrap wide tables in `overflow-x: auto`, keep mobile form inputs at least `16px` font-size to avoid automatic browser zoom, and enforce `>= 44x44px` tap targets on every mobile button.',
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
        title: 'Learning Objectives & Shipping Production Sites',
        body: [
          'Great interfaces only succeed in the real world when visitors can submit forms cleanly, keyboard and screen-reader users access every control, shared links render clear previews on WhatsApp and LinkedIn, and sites serve fast over encrypted HTTPS.',
        ],
      },
      {
        code: '4.2',
        title: 'Accessible HTML5 Forms & Input Semantics',
        body: [
          'Pair every input with a visible `<label for="...">`—never rely exclusively on placeholder text, which disappears as soon as typing begins. Pick semantic types (`email`, `password`, `date`, `url`, `search`) plus `inputmode="numeric"` for phone or PIN fields.',
          'Always distinguish client-side validation (`required`, `minLength`, inline error alerts for UX speed) from server-side validation (mandatory for security).',
        ],
      },
      {
        code: '4.3',
        title: 'WCAG POUR Principles & Keyboard Navigation',
        body: [
          'Web accessibility rests on four WCAG pillars: Perceivable, Operable, Understandable, and Robust (POUR). Every interactive feature—menus, tabs, modals—must operate cleanly via Tab, Shift+Tab, Enter, Space, and Escape without keyboard traps.',
          'Never convey pass/fail or validation state by color alone: pair color with clear icons or text labels.',
        ],
      },
      {
        code: '4.4',
        title: 'Responsible ARIA Attributes',
        body: [
          'Follow the First Rule of ARIA: use native HTML (`<button>`, `<a>`, `<select>`) first because they ship with built-in keyboard behavior. Add ARIA attributes only where native tags fall short.',
        ],
        table: {
          headers: ['ARIA Attribute', 'Use Case', 'Expected Behavior'],
          rows: [
            ['aria-label', 'Icon-only buttons (e.g., Close X)', 'Gives screen readers an accessible button name'],
            ['aria-expanded', 'Dropdowns & accordions', 'Toggles true/false to report open state'],
            ['aria-pressed', 'Stateful toggle buttons', 'Reports active toggle state (e.g., Upvote)'],
            ['aria-live="polite"', 'Auto-save & form toast notices', 'Announces dynamic updates without interrupting'],
          ],
        },
      },
      {
        code: '4.5',
        title: 'SEO Metadata, OpenGraph Cards & Web Vitals',
        body: [
          'Configure unique `<title>`, `<meta name="description">`, and OpenGraph tags (`og:title`, `og:description`, `og:image`) so links display rich titles and previews when pasted into WhatsApp or LinkedIn.',
          'Improve Core Web Vitals—LCP (Largest Contentful Paint), INP (Interaction to Next Paint), and CLS (Cumulative Layout Shift)—by compressing photos into WebP/AVIF and reserving image dimensions.',
        ],
      },
      {
        code: '4.6',
        title: 'Domains, DNS, HTTPS & Production Builds',
        body: [
          'Custom domains (`.ng`, `.com.ng`, `.com`) map via DNS `A` records (IPv4) or `CNAME` aliases (domain pointers) to hosting servers secured by TLS/SSL certificates (`https://`).',
          'Before deploying, run `npm run build` to bundle minified assets into `dist/`, verify zero broken routes or console errors, and keep private keys out of frontend bundles.',
        ],
      },
    ],
    setA: C2_MODULE_4_SET_A,
    setB: C2_MODULE_4_SET_B,
  },
];
