import type { RwdClassModule } from '../../types/rwdLab';

const SAMPLE_HERO_SVG =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 280'><rect width='640' height='280' rx='16' fill='%23064e3b'/><circle cx='520' cy='90' r='58' fill='%2310b981' opacity='0.35'/><rect x='36' y='56' width='260' height='24' rx='6' fill='%2334d399'/><rect x='36' y='96' width='360' height='14' rx='4' fill='%23a7f3d0' opacity='0.75'/><rect x='36' y='124' width='300' height='14' rx='4' fill='%23a7f3d0' opacity='0.55'/><rect x='36' y='168' width='120' height='36' rx='8' fill='%23f8fafc'/></svg>";

export const RWD_STAGE_3_AND_4: RwdClassModule[] = [
  {
    id: 'rwd-class-11',
    number: 11,
    stage: 3,
    stageTitle: 'Pseudo-Selectors, Responsive Piano, Grid & Docs',
    kind: 'workshop',
    title: 'CSS Pseudo-Selectors: Financial Balance Sheet',
    shortTitle: 'Balance Sheet Tables',
    conceptSummary:
      'Style semantic financial tables with sticky year headers, :nth-of-type() row banding, tr.total highlights, and tabular alignment.',
    estimatedMinutes: 25,
    steps: [
      {
        id: 'c11-s1',
        stepNumber: 1,
        title: 'Sticky Years Header & Alternating Table Rows',
        instruction:
          'Give #years position: sticky and top: 0 so year headers stay pinned when scrolling. Style tr.data:nth-of-type(even) with a subtle alternating background and tr.total with double bottom border.',
        hint: 'Use #years { position: sticky; top: 0; } and tr.total { border-bottom: 4px double #0f172a; font-weight: bold; }.',
        focusFile: 'css',
        starterHtml: `<section>
  <h1>Intech Labs · Balance Sheet</h1>
  <div id="years" aria-hidden="true">
    <span class="year">2025</span>
    <span class="year">2026</span>
    <span class="year">2027</span>
  </div>
  <table>
    <caption>Assets</caption>
    <thead>
      <tr><td></td><th>2025</th><th>2026</th><th>2027</th></tr>
    </thead>
    <tbody>
      <tr class="data"><th>Cash</th><td>₦450k</td><td>₦680k</td><td>₦920k</td></tr>
      <tr class="data"><th>Checking</th><td>₦180k</td><td>₦240k</td><td>₦310k</td></tr>
      <tr class="total"><th>Total Assets</th><td>₦630k</td><td>₦920k</td><td>₦1.23M</td></tr>
    </tbody>
  </table>
</section>`,
        starterCss: `body { font-family: system-ui, sans-serif; padding: 24px; background: #f8fafc; color: #0f172a; }
section { max-width: 640px; margin: 0 auto; background: #fff; border: 2px solid #cbd5e1; border-radius: 12px; padding: 20px; }
#years {
  display: flex;
  justify-content: flex-end;
  gap: 24px;
  background: #0f172a;
  color: #fff;
  padding: 10px 14px;
  font-weight: 700;
  /* Make #years sticky at top: 0 */
  
}
table { width: 100%; border-collapse: collapse; margin-top: 16px; }
caption { text-align: left; font-size: 18px; font-weight: 800; color: #059669; margin-bottom: 8px; }
th, td { padding: 8px 10px; text-align: right; }
th { text-align: left; }
tr.data:nth-of-type(even) {
  /* Add soft alternating row background */
  
}
tr.total {
  /* Add bold weight and double bottom border */
  
}`,
        checks: [
          {
            id: 'c11-s1-1',
            description: 'Set #years to position: sticky',
            rule: { type: 'css-rule', selectorPattern: '#years', property: 'position', valuePattern: 'sticky' },
          },
          {
            id: 'c11-s1-2',
            description: 'Style tr.data:nth-of-type(even) with background color',
            rule: { type: 'css-rule', selectorPattern: 'tr\\.data:nth-of-type\\(even\\)', property: 'background', valuePattern: '.+' },
          },
          {
            id: 'c11-s1-3',
            description: 'Style tr.total with double border-bottom',
            rule: { type: 'css-rule', selectorPattern: 'tr\\.total', property: 'border-bottom', valuePattern: 'double' },
          },
        ],
        xpReward: 25,
      },
    ],
  },
  {
    id: 'rwd-class-12',
    number: 12,
    stage: 3,
    stageTitle: 'Pseudo-Selectors, Responsive Piano, Grid & Docs',
    kind: 'workshop',
    title: 'Intermediate CSS Shapes: Geometric Robot Badge',
    shortTitle: 'CSS Robot Art',
    conceptSummary:
      'Construct pure-CSS vector illustrations with relative/absolute positioning, circular border-radius, and transform rotation.',
    estimatedMinutes: 20,
    steps: [
      {
        id: 'c12-s1',
        stepNumber: 1,
        title: 'Position Ears, Eyes & Angled Whisker Accents',
        instruction:
          'Give .robot-head position: relative and border-radius. Position .eye-left and .eye-right inside the head using position: absolute, and rotate .antenna-left using transform: rotate(-25deg).',
        hint: 'Parent container needs position: relative so absolute children align inside it.',
        focusFile: 'css',
        starterHtml: `<div class="robot-head">
  <div class="antenna-left"></div>
  <div class="eye eye-left"></div>
  <div class="eye eye-right"></div>
  <div class="visor"></div>
</div>`,
        starterCss: `body { background: #0f172a; display: flex; justify-content: center; padding: 60px 20px; }
.robot-head {
  width: 220px;
  height: 180px;
  background: linear-gradient(#94a3b8, #64748b);
  border: 3px solid #020617;
  /* Set position: relative and border-radius */
  
}
.eye {
  width: 34px;
  height: 34px;
  background: #10b981;
  border-radius: 50%;
  border: 3px solid #020617;
  /* Use position: absolute */
  
}
.eye-left { top: 54px; left: 42px; }
.eye-right { top: 54px; right: 42px; }
.visor {
  position: absolute;
  bottom: 30px;
  left: 50px;
  width: 120px;
  height: 22px;
  border-radius: 12px;
  background: #020617;
}
.antenna-left {
  position: absolute;
  top: -36px;
  left: 34px;
  width: 10px;
  height: 40px;
  background: #34d399;
  border-radius: 6px;
  /* Rotate with transform: rotate(-25deg) */
  
}`,
        checks: [
          {
            id: 'c12-s1-1',
            description: 'Set .robot-head position: relative',
            rule: { type: 'css-rule', selectorPattern: '\\.robot-head', property: 'position', valuePattern: 'relative' },
          },
          {
            id: 'c12-s1-2',
            description: 'Position .eye elements absolutely',
            rule: { type: 'css-rule', selectorPattern: '\\.eye', property: 'position', valuePattern: 'absolute' },
          },
          {
            id: 'c12-s1-3',
            description: 'Round .robot-head corners with border-radius',
            rule: { type: 'css-rule', selectorPattern: '\\.robot-head', property: 'border-radius', valuePattern: '.+' },
          },
          {
            id: 'c12-s1-4',
            description: 'Rotate .antenna-left using transform',
            rule: { type: 'css-rule', selectorPattern: '\\.antenna-left', property: 'transform', valuePattern: 'rotate' },
          },
        ],
        xpReward: 25,
      },
    ],
  },
  {
    id: 'rwd-class-13',
    number: 13,
    stage: 3,
    stageTitle: 'Pseudo-Selectors, Responsive Piano, Grid & Docs',
    kind: 'workshop',
    title: 'Responsive Media Queries: Synthesizer Keys',
    shortTitle: 'Responsive Piano',
    conceptSummary:
      'Combine CSS ::after pseudo-elements for sharp black piano keys with @media (max-width: 768px) breakpoints for small viewports.',
    estimatedMinutes: 25,
    steps: [
      {
        id: 'c13-s1',
        stepNumber: 1,
        title: 'Pseudo-Element Keys & Mobile Breakpoint',
        instruction:
          'Complete .key.black--key::after with content: "" and background-color: #0f172a, then add @media (max-width: 768px) to shrink #piano width to 340px.',
        hint: 'Pseudo-elements always need content: "" to render visibly.',
        focusFile: 'css',
        starterHtml: `<div id="piano">
  <div class="keys">
    <div class="key"></div>
    <div class="key black--key"></div>
    <div class="key black--key"></div>
    <div class="key"></div>
    <div class="key black--key"></div>
    <div class="key black--key"></div>
    <div class="key black--key"></div>
  </div>
</div>`,
        starterCss: `* { box-sizing: border-box; }
body { margin: 0; padding: 30px 12px; background: #e2e8f0; }
#piano {
  background-color: #064e3b;
  width: 640px;
  height: 240px;
  margin: 0 auto;
  padding: 64px 20px 20px;
  border-radius: 12px;
}
.keys {
  background: #020617;
  height: 156px;
  padding: 2px;
  display: flex;
  gap: 2px;
}
.key {
  background: #ffffff;
  position: relative;
  flex: 1;
  height: 100%;
  border-radius: 0 0 4px 4px;
}
.key.black--key::after {
  position: absolute;
  left: -14px;
  width: 28px;
  height: 92px;
  border-radius: 0 0 4px 4px;
  z-index: 2;
  /* Add content: "" and dark background-color */
  
}

/* Add @media (max-width: 768px) shrinking #piano width to 340px */
`,
        checks: [
          {
            id: 'c13-s1-1',
            description: 'Include content: "" on .key.black--key::after',
            rule: { type: 'css-rule', selectorPattern: 'black--key::after', property: 'content', valuePattern: '["\']{2}' },
          },
          {
            id: 'c13-s1-2',
            description: 'Style black key background-color on ::after',
            rule: { type: 'css-rule', selectorPattern: 'black--key::after', property: 'background-color', valuePattern: '.+' },
          },
          {
            id: 'c13-s1-3',
            description: 'Add @media (max-width: 768px) adjusting #piano width',
            rule: { type: 'css-media-rule', mediaQueryPattern: 'max-width\\s*:\\s*768px', bodyPattern: '#piano' },
          },
        ],
        xpReward: 30,
      },
    ],
  },
  {
    id: 'rwd-class-14',
    number: 14,
    stage: 3,
    stageTitle: 'Pseudo-Selectors, Responsive Piano, Grid & Docs',
    kind: 'certification-project',
    title: 'Certification Project III: Technical Documentation Hub',
    shortTitle: 'Project III · Tech Docs',
    conceptSummary:
      'Build a multi-section Technical Documentation Hub with fixed sidebar navigation on desktop and responsive stacking on mobile.',
    estimatedMinutes: 45,
    steps: [
      {
        id: 'c14-p1',
        stepNumber: 1,
        title: 'Complete All 6 Technical Docs Requirements',
        instruction:
          'Complete #navbar with a <header> and 5 .nav-link anchors matching 5 .main-section articles inside #main-doc. Include <code> examples and an @media query for smaller viewports.',
        hint: 'Add 2 more .main-section elements (and matching .nav-link links) so you have at least 5 total sections and 5 <code> elements.',
        focusFile: 'html',
        starterHtml: `<nav id="navbar">
  <header>CSS Layout Docs</header>
  <a class="nav-link" href="#Box_Model">Box Model</a>
  <a class="nav-link" href="#Flexbox_Layout">Flexbox Layout</a>
  <a class="nav-link" href="#CSS_Grid">CSS Grid</a>
  <!-- Add 2 more .nav-link anchors matching your sections below -->
  
</nav>

<main id="main-doc">
  <section class="main-section" id="Box_Model">
    <header>Box Model</header>
    <p>Every element renders as content, padding, border, and margin.</p>
    <code>box-sizing: border-box;</code>
  </section>
  <section class="main-section" id="Flexbox_Layout">
    <header>Flexbox Layout</header>
    <p>One-dimensional alignment along main and cross axes.</p>
    <code>display: flex; gap: 1rem;</code>
  </section>
  <section class="main-section" id="CSS_Grid">
    <header>CSS Grid</header>
    <p>Two-dimensional rows and columns using track templates.</p>
    <code>grid-template-columns: repeat(3, 1fr);</code>
  </section>
  <!-- Add 2 more .main-section blocks with <header>, <p>, and <code> -->
  
</main>`,
        starterCss: `body { margin: 0; font-family: system-ui, sans-serif; background: #f8fafc; color: #0f172a; }
#navbar {
  position: fixed;
  top: 0;
  left: 0;
  width: 220px;
  height: 100vh;
  background: #0f172a;
  color: #fff;
  padding: 16px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
#navbar header { font-size: 18px; font-weight: 800; color: #34d399; margin-bottom: 8px; }
.nav-link { color: #cbd5e1; text-decoration: none; font-size: 14px; padding: 6px 0; border-bottom: 1px solid #1e293b; }
#main-doc { margin-left: 220px; padding: 24px; }
.main-section { margin-bottom: 24px; background: #fff; padding: 18px; border-radius: 10px; border: 1px solid #e2e8f0; }
.main-section header { font-size: 20px; font-weight: 800; margin-bottom: 8px; }
code { display: block; background: #0f172a; color: #34d399; padding: 10px; border-radius: 6px; margin-top: 8px; font-family: monospace; }

@media (max-width: 720px) {
  #navbar { position: static; width: 100%; height: auto; }
  #main-doc { margin-left: 0; }
}`,
        checks: [
          {
            id: 'c14-1',
            description: 'Include <nav id="navbar"> with <header>',
            rule: { type: 'selector-exists', selector: 'nav#navbar header' },
          },
          {
            id: 'c14-2',
            description: 'Include <main id="main-doc">',
            rule: { type: 'selector-exists', selector: 'main#main-doc' },
          },
          {
            id: 'c14-3',
            description: 'Create at least 5 .main-section blocks inside #main-doc',
            rule: { type: 'selector-exists', selector: '#main-doc .main-section', minCount: 5 },
          },
          {
            id: 'c14-4',
            description: 'Create at least 5 .nav-link links inside #navbar',
            rule: { type: 'selector-exists', selector: '#navbar .nav-link', minCount: 5 },
          },
          {
            id: 'c14-5',
            description: 'Include at least 5 <code> snippets across sections',
            rule: { type: 'selector-exists', selector: '#main-doc code', minCount: 5 },
          },
          {
            id: 'c14-6',
            description: 'Include responsive @media query for mobile nav stacking',
            rule: { type: 'css-media-rule', mediaQueryPattern: 'max-width', bodyPattern: '#navbar' },
          },
        ],
        xpReward: 80,
      },
    ],
  },
  {
    id: 'rwd-class-15',
    number: 15,
    stage: 3,
    stageTitle: 'Pseudo-Selectors, Responsive Piano, Grid & Docs',
    kind: 'workshop',
    title: 'CSS Custom Properties: Day/Night City Skyline',
    shortTitle: 'City Skyline Variables',
    conceptSummary:
      'Use :root CSS custom properties (--variables) and repeating gradients to dynamically theme an architectural skyline across screen sizes.',
    estimatedMinutes: 25,
    steps: [
      {
        id: 'c15-s1',
        stepNumber: 1,
        title: 'Define :root Variables & Night Mode Breakpoint',
        instruction:
          'Define --building-color1 and --window-color1 in :root, apply var(--building-color1) to .bb1, and override those variables inside @media (max-width: 1000px) so resizing shifts day into night.',
        hint: 'Inside @media (max-width: 1000px) { :root { --building-color1: #0f172a; --window-color1: #34d399; } }',
        focusFile: 'css',
        starterHtml: `<div class="sky">
  <div class="buildings">
    <div class="bb1">
      <div class="bb1a"></div>
      <div class="bb1b"></div>
    </div>
    <div class="bb2"></div>
  </div>
</div>`,
        starterCss: `:root {
  /* Define --building-color1 and --window-color1 */
  --building-color1: #334155;
  --window-color1: #fde68a;
}
body { margin: 0; }
.sky {
  width: 100%;
  height: 320px;
  background: radial-gradient(circle at 20% 25%, #fef08a, #38bdf8 60%);
  display: flex;
  align-items: flex-end;
  justify-content: center;
}
.buildings { display: flex; align-items: flex-end; gap: 18px; width: 320px; height: 240px; }
.bb1 {
  width: 45%;
  height: 90%;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.bb1a { width: 70%; height: 22%; /* Use var(--building-color1) */ background-color: #334155; }
.bb1b {
  width: 100%;
  height: 78%;
  background: repeating-linear-gradient(var(--building-color1) 0%, var(--building-color1) 12%, var(--window-color1) 12%, var(--window-color1) 20%);
}
.bb2 { width: 45%; height: 70%; background: var(--building-color1); }

/* Override :root colors in @media (max-width: 1000px) */
`,
        checks: [
          {
            id: 'c15-s1-1',
            description: 'Declare --building-color1 in :root',
            rule: { type: 'css-contains', pattern: '--building-color1\\s*:', isRegex: true },
          },
          {
            id: 'c15-s1-2',
            description: 'Reference var(--building-color1) in .bb1a or .bb1b',
            rule: { type: 'css-contains', pattern: 'var\\(--building-color1\\)', isRegex: true },
          },
          {
            id: 'c15-s1-3',
            description: 'Override CSS custom properties inside @media (max-width: 1000px)',
            rule: { type: 'css-media-rule', mediaQueryPattern: 'max-width\\s*:\\s*1000px', bodyPattern: '--building-color1' },
          },
        ],
        xpReward: 30,
      },
    ],
  },
  {
    id: 'rwd-class-16',
    number: 16,
    stage: 3,
    stageTitle: 'Pseudo-Selectors, Responsive Piano, Grid & Docs',
    kind: 'workshop',
    title: 'CSS Grid: Editorial Digital Magazine',
    shortTitle: 'Magazine CSS Grid',
    conceptSummary:
      'Architect multi-column editorial layouts using grid-template-columns, minmax(), and full-bleed grid-column: 1 / -1 spanning.',
    estimatedMinutes: 25,
    steps: [
      {
        id: 'c16-s1',
        stepNumber: 1,
        title: 'Editorial Grid Columns & Full-Span Hero',
        instruction:
          'Configure main with display: grid and grid-template-columns: minmax(1rem, 1fr) minmax(min-content, 58rem) minmax(1rem, 1fr), and make .hero span all columns using grid-column: 1 / -1.',
        hint: 'Use grid-column: 1 / -1; inside .hero.',
        focusFile: 'css',
        starterHtml: `<main>
  <section class="hero">
    <h1 class="hero-title">THE MODERN WEB DISPATCH</h1>
    <p class="hero-subtitle">How CSS Grid transforms responsive publishing layouts</p>
  </section>
  <article class="story">
    <p class="first-paragraph">CSS Grid introduces true two-dimensional control for articles, pull quotes, and balanced sidebars without fragile floats.</p>
    <blockquote>“Great layout lets readers scan without friction.”</blockquote>
  </article>
</main>`,
        starterCss: `body { margin: 0; font-family: Georgia, serif; background: #0f172a; color: #f8fafc; }
main {
  row-gap: 24px;
  /* Set display: grid and 3-track grid-template-columns */
  
}
.hero {
  background: linear-gradient(135deg, #065f46, #0f172a);
  padding: 36px 24px;
  text-align: center;
  /* Span full grid width using 1 / -1 */
  
}
.story { grid-column: 2 / 3; padding: 0 16px 32px; line-height: 1.7; }
blockquote { border-top: 1px solid #34d399; border-bottom: 1px solid #34d399; padding: 14px 0; font-size: 20px; color: #34d399; margin: 20px 0; }`,
        checks: [
          {
            id: 'c16-s1-1',
            description: 'Set main display: grid',
            rule: { type: 'css-rule', selectorPattern: '^main$', property: 'display', valuePattern: 'grid' },
          },
          {
            id: 'c16-s1-2',
            description: 'Define grid-template-columns using minmax',
            rule: { type: 'css-rule', selectorPattern: '^main$', property: 'grid-template-columns', valuePattern: 'minmax' },
          },
          {
            id: 'c16-s1-3',
            description: 'Span .hero across all columns with grid-column: 1 / -1',
            rule: { type: 'css-rule', selectorPattern: '\\.hero', property: 'grid-column', valuePattern: '1\\s*/\\s*-1' },
          },
        ],
        xpReward: 30,
      },
    ],
  },
  {
    id: 'rwd-class-17',
    number: 17,
    stage: 4,
    stageTitle: 'Landing Page, Keyframe Animation, Transforms & Portfolio',
    kind: 'certification-project',
    title: 'Certification Project IV: SaaS Product Landing Page',
    shortTitle: 'Project IV · Landing Page',
    conceptSummary:
      'Design a complete responsive Product Landing Page with fixed header, email signup form, pricing tiers using Flexbox, and mobile breakpoints.',
    estimatedMinutes: 45,
    steps: [
      {
        id: 'c17-p1',
        stepNumber: 1,
        title: 'Complete All 6 Landing Page Requirements',
        instruction:
          'Complete the landing page with #header (containing #header-img and sticky/fixed #nav-bar with 3 .nav-link anchors), #form containing #email & #submit, a #pricing flex container, and an @media rule.',
        hint: 'Keep #header fixed or sticky at top: 0 and ensure at least 3 .nav-link elements link to #features, #demo, and #pricing.',
        focusFile: 'html',
        starterHtml: `<header id="header">
  <img id="header-img" src="${SAMPLE_HERO_SVG}" alt="Intech Cloud Studio mark" />
  <nav id="nav-bar">
    <a class="nav-link" href="#features">Features</a>
    <a class="nav-link" href="#demo">Showcase</a>
    <a class="nav-link" href="#pricing">Pricing</a>
  </nav>
</header>

<main>
  <section class="hero">
    <h1>Ship Websites Twice as Fast</h1>
    <form id="form" action="#subscribed">
      <!-- Add email input#email (required) and submit input/button #submit -->
      
    </form>
  </section>

  <section id="features">
    <h2>Built for Modern Teams</h2>
    <p>Clean CSS Grid templates, accessible components, and fast static builds.</p>
  </section>

  <section id="demo">
    <h2>Interactive Showcase</h2>
    <div id="video" aria-label="Product demo frame">Responsive Live Preview Engine</div>
  </section>

  <section id="pricing" class="pricing-grid">
    <div class="tier"><h3>Starter</h3><p>₦0 / mo</p></div>
    <div class="tier"><h3>Pro Cohort</h3><p>₦15,000 / mo</p></div>
  </section>
</main>`,
        starterCss: `* { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; background: #0f172a; color: #f8fafc; }
#header {
  position: sticky;
  top: 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 24px;
  background: #020617;
  border-bottom: 1px solid #1e293b;
}
#header-img { width: 84px; height: 36px; object-fit: cover; border-radius: 6px; }
#nav-bar { display: flex; gap: 18px; }
.nav-link { color: #34d399; text-decoration: none; font-weight: 700; font-size: 14px; }
main { max-width: 880px; margin: 0 auto; padding: 28px 20px; }
.hero { text-align: center; padding: 28px 0; }
#form { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; margin-top: 16px; }
#email { padding: 10px 14px; border-radius: 8px; border: 1px solid #334155; background: #1e293b; color: #fff; min-width: 240px; }
#submit { padding: 10px 20px; border-radius: 8px; border: 0; background: #10b981; color: #022c22; font-weight: 800; cursor: pointer; }
#video { background: #1e293b; padding: 36px; border-radius: 12px; text-align: center; border: 1px solid #334155; }
.pricing-grid { display: flex; gap: 16px; margin-top: 24px; }
.tier { flex: 1; background: #1e293b; padding: 20px; border-radius: 12px; border: 1px solid #334155; }

@media (max-width: 640px) {
  #header { flex-direction: column; gap: 10px; }
  .pricing-grid { flex-direction: column; }
}`,
        checks: [
          {
            id: 'c17-1',
            description: 'Include #header with #header-img and #nav-bar',
            rule: { type: 'selector-exists', selector: '#header #header-img' },
          },
          {
            id: 'c17-2',
            description: 'Include at least 3 .nav-link items in #nav-bar',
            rule: { type: 'selector-exists', selector: '#nav-bar .nav-link', minCount: 3 },
          },
          {
            id: 'c17-3',
            description: 'Include #form with #email (type="email") and #submit',
            rule: { type: 'selector-exists', selector: '#form input#email[type="email"]' },
          },
          {
            id: 'c17-4',
            description: 'Include submit control #submit inside #form',
            rule: { type: 'selector-exists', selector: '#form #submit' },
          },
          {
            id: 'c17-5',
            description: 'Use Flexbox on .pricing-grid and sticky/fixed on #header',
            rule: { type: 'css-rule', selectorPattern: '\\.pricing-grid', property: 'display', valuePattern: 'flex' },
          },
          {
            id: 'c17-6',
            description: 'Include responsive @media rule in styles.css',
            rule: { type: 'css-media-rule', mediaQueryPattern: 'max-width', bodyPattern: 'flex-direction' },
          },
        ],
        xpReward: 80,
      },
    ],
  },
  {
    id: 'rwd-class-18',
    number: 18,
    stage: 4,
    stageTitle: 'Landing Page, Keyframe Animation, Transforms & Portfolio',
    kind: 'workshop',
    title: 'CSS Keyframe Animation: Rotating Ferris Wheel',
    shortTitle: 'Keyframe Ferris Wheel',
    conceptSummary:
      'Animate continuous circular motion using @keyframes, transform: rotate(360deg), and linear infinite timing curves.',
    estimatedMinutes: 20,
    steps: [
      {
        id: 'c18-s1',
        stepNumber: 1,
        title: 'Define @keyframes wheel & Attach Animation',
        instruction:
          'Create @keyframes wheel animating from transform: rotate(0deg) to transform: rotate(360deg), then bind animation: wheel 10s linear infinite on .wheel.',
        hint: 'Add animation-name / shorthand animation: wheel 10s linear infinite; inside .wheel.',
        focusFile: 'css',
        starterHtml: `<div class="wheel">
  <span class="line"></span>
  <span class="line"></span>
  <span class="line"></span>
  <div class="cabin"></div>
  <div class="cabin"></div>
  <div class="cabin"></div>
  <div class="cabin"></div>
</div>`,
        starterCss: `body { display: flex; justify-content: center; padding: 60px 20px; background: #0f172a; }
.wheel {
  border: 3px solid #34d399;
  border-radius: 50%;
  position: relative;
  height: 220px;
  width: 220px;
  /* Attach wheel 10s linear infinite animation */
  
}
.line { background-color: #94a3b8; width: 50%; height: 2px; position: absolute; top: 50%; left: 50%; transform-origin: 0% 0%; }
.line:nth-of-type(2) { transform: rotate(60deg); }
.line:nth-of-type(3) { transform: rotate(120deg); }
.cabin { background-color: #f59e0b; width: 22%; height: 22%; position: absolute; border: 2px solid #020617; border-radius: 4px; }
.cabin:nth-of-type(1) { right: -11%; top: 39%; }
.cabin:nth-of-type(2) { left: -11%; top: 39%; }
.cabin:nth-of-type(3) { left: 39%; top: -11%; }
.cabin:nth-of-type(4) { left: 39%; bottom: -11%; }

/* Define @keyframes wheel below */
`,
        checks: [
          {
            id: 'c18-s1-1',
            description: 'Apply infinite linear animation to .wheel',
            rule: { type: 'css-rule', selectorPattern: '\\.wheel', property: 'animation', valuePattern: 'wheel' },
          },
          {
            id: 'c18-s1-2',
            description: 'Declare @keyframes wheel with rotate(360deg)',
            rule: { type: 'css-contains', pattern: '@keyframes\\s+wheel[\\s\\S]*360deg', isRegex: true },
          },
        ],
        xpReward: 25,
      },
    ],
  },
  {
    id: 'rwd-class-19',
    number: 19,
    stage: 4,
    stageTitle: 'Landing Page, Keyframe Animation, Transforms & Portfolio',
    kind: 'workshop',
    title: 'CSS Transforms & Transitions: Animated Mascot',
    shortTitle: 'Transforms Mascot',
    conceptSummary:
      'Combine CSS variables, z-index layering, transform-origin pivots, and interactive :hover transition scaling.',
    estimatedMinutes: 20,
    steps: [
      {
        id: 'c19-s1',
        stepNumber: 1,
        title: 'Transform-Origin Pivot & Hover Interaction',
        instruction:
          'Set transition: transform 0.8s ease-in-out on .mascot and scale(1.15) on .mascot:hover. On .arm-left, set transform-origin: top right and transform: rotate(25deg).',
        hint: 'Add transition and :hover transform rules so hovering smoothly scales the mascot.',
        focusFile: 'css',
        starterHtml: `<div class="mascot">
  <div class="head">
    <div class="eye left"></div>
    <div class="eye right"></div>
    <div class="beak"></div>
  </div>
  <div class="body">
    <div class="arm arm-left"></div>
    <div class="arm arm-right"></div>
  </div>
</div>`,
        starterCss: `:root { --mascot-shell: #334155; --mascot-accent: #f59e0b; }
body { display: flex; justify-content: center; padding: 60px 20px; background: linear-gradient(180deg, #0ea5e9, #e0f2fe); }
.mascot {
  width: 220px;
  height: 220px;
  position: relative;
  cursor: pointer;
  /* Add smooth transform transition */
  
}
.mascot:hover {
  /* Scale mascot up on hover */
  
}
.head { width: 110px; height: 96px; background: var(--mascot-shell); border-radius: 50%; margin: 0 auto; position: relative; z-index: 2; }
.eye { width: 14px; height: 14px; background: #fff; border-radius: 50%; position: absolute; top: 38px; }
.eye.left { left: 26px; }
.eye.right { right: 26px; }
.beak { width: 28px; height: 16px; background: var(--mascot-accent); border-radius: 50%; position: absolute; bottom: 22px; left: 41px; }
.body { width: 130px; height: 120px; background: var(--mascot-shell); border-radius: 50%; margin: -24px auto 0; position: relative; }
.arm { width: 58px; height: 28px; background: var(--mascot-shell); border-radius: 50%; position: absolute; top: 24px; }
.arm-left {
  left: -34px;
  /* Set transform-origin and rotate */
  
}
.arm-right { right: -34px; transform: rotate(-25deg); }`,
        checks: [
          {
            id: 'c19-s1-1',
            description: 'Add transition on .mascot',
            rule: { type: 'css-rule', selectorPattern: '^\\.mascot$', property: 'transition', valuePattern: 'transform' },
          },
          {
            id: 'c19-s1-2',
            description: 'Add transform: scale(...) on .mascot:hover',
            rule: { type: 'css-rule', selectorPattern: '\\.mascot:hover', property: 'transform', valuePattern: 'scale' },
          },
          {
            id: 'c19-s1-3',
            description: 'Set transform-origin and rotate on .arm-left',
            rule: { type: 'css-rule', selectorPattern: '\\.arm-left', property: 'transform-origin', valuePattern: '.+' },
          },
        ],
        xpReward: 25,
      },
    ],
  },
  {
    id: 'rwd-class-20',
    number: 20,
    stage: 4,
    stageTitle: 'Landing Page, Keyframe Animation, Transforms & Portfolio',
    kind: 'certification-project',
    title: 'Certification Project V: Developer Portfolio Page',
    shortTitle: 'Project V · Portfolio',
    conceptSummary:
      'Build your flagship Responsive Developer Portfolio combining fixed navigation, full-height welcome hero, CSS Grid project tiles, external profile link, and mobile media queries.',
    estimatedMinutes: 50,
    steps: [
      {
        id: 'c20-p1',
        stepNumber: 1,
        title: 'Complete All 6 Developer Portfolio Requirements',
        instruction:
          'Complete #navbar (fixed at top: 0), #welcome-section (min-height: 100vh) containing an <h1>, #projects with at least 2 .project-tile cards linking to live items, #profile-link with target="_blank", and a responsive @media query.',
        hint: 'Add a second .project-tile inside #projects and an <a id="profile-link" href="https://github.com" target="_blank">.',
        focusFile: 'html',
        starterHtml: `<nav id="navbar">
  <a href="#welcome-section">About</a>
  <a href="#projects">Projects</a>
  <a href="#contact">Contact</a>
</nav>

<section id="welcome-section">
  <h1>Hello, I am an Intech Web Developer</h1>
  <p>Building accessible, responsive web interfaces with HTML5 &amp; CSS3.</p>
</section>

<section id="projects">
  <h2>Selected Responsive Web Projects</h2>
  <div class="projects-grid">
    <article class="project-tile">
      <h3>Campus Survey Form</h3>
      <p>Validated HTML5 form with responsive flex spacing.</p>
      <a href="#welcome-section">View Case Study</a>
    </article>
    <!-- Add at least 1 more .project-tile card below -->
    
  </div>
</section>

<footer id="contact">
  <h2>Connect</h2>
  <!-- Add external a#profile-link with target="_blank" -->
  
</footer>`,
        starterCss: `* { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; background: #020617; color: #f8fafc; }
#navbar {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  display: flex;
  justify-content: flex-end;
  gap: 20px;
  padding: 16px 28px;
  background: #064e3b;
  z-index: 10;
}
#navbar a { color: #f8fafc; text-decoration: none; font-weight: 700; }
#welcome-section {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  padding: 80px 24px 40px;
  background: radial-gradient(circle at top, #065f46, #020617 70%);
}
#projects { padding: 56px 24px; max-width: 960px; margin: 0 auto; }
.projects-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 18px; margin-top: 20px; }
.project-tile { background: #0f172a; border: 1px solid #1e293b; border-radius: 12px; padding: 20px; }
.project-tile a { color: #34d399; font-weight: 700; text-decoration: none; }
footer { text-align: center; padding: 40px 24px; border-top: 1px solid #1e293b; }
#profile-link { color: #34d399; font-weight: 800; }

@media (max-width: 640px) {
  #navbar { justify-content: center; }
  .projects-grid { grid-template-columns: 1fr; }
}`,
        checks: [
          {
            id: 'c20-1',
            description: 'Keep #navbar fixed at top: 0',
            rule: { type: 'css-rule', selectorPattern: '#navbar', property: 'position', valuePattern: 'fixed' },
          },
          {
            id: 'c20-2',
            description: 'Include #welcome-section with an <h1> heading',
            rule: { type: 'selector-text', selector: '#welcome-section h1', minLength: 5 },
          },
          {
            id: 'c20-3',
            description: 'Set #welcome-section height/min-height to 100vh',
            rule: { type: 'css-rule', selectorPattern: '#welcome-section', property: 'min-height|height', valuePattern: '100vh' },
          },
          {
            id: 'c20-4',
            description: 'Include at least 2 .project-tile cards inside #projects',
            rule: { type: 'selector-exists', selector: '#projects .project-tile', minCount: 2 },
          },
          {
            id: 'c20-5',
            description: 'Include external a#profile-link with target="_blank"',
            rule: { type: 'selector-attr', selector: 'a#profile-link', attr: 'target', expected: '_blank' },
          },
          {
            id: 'c20-6',
            description: 'Include @media query adapting .projects-grid for mobile',
            rule: { type: 'css-media-rule', mediaQueryPattern: 'max-width', bodyPattern: 'projects-grid' },
          },
        ],
        xpReward: 100,
      },
    ],
  },
];
