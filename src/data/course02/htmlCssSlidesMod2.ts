import type { CourseModuleSection, SlideVisualSpec } from '../../types/academy';

interface WebSlideInput {
  code: string;
  title: string;
  body: string[];
  bullets: string[];
  notes: string;
  visual: SlideVisualSpec;
}

function makeWebSlide(input: WebSlideInput): CourseModuleSection {
  return {
    code: input.code,
    title: input.title,
    body: input.body,
    bullets: input.bullets,
    notes: input.notes,
    visual: input.visual,
  };
}

// Module II: Complete CSS3 Core, Cascade, Box Model, Color & Typography — 80 Illustrated Slides (2.1 - 2.80)
export const RWD_MOD2_SLIDES: CourseModuleSection[] = [
  makeWebSlide({
    code: '2.1',
    title: 'CSS3 Philosophy: Separating Visual Presentation from HTML Semantics',
    body: [
      'Now that Module I equipped you with rock-solid HTML5 document structure, **CSS3 (Cascading Style Sheets)** controls every visual choice: colors, spacing, typography, dark mode, responsive grids, hover states, and smooth motion.',
      'One clean CSS stylesheet linked across 50 HTML pages lets you retheme an entire company brand—changing fonts, button radii, and Intech green tokens—in a single edit without touching HTML markup.',
    ],
    bullets: [
      'Zero Styling Tags: Never resurrect retired HTML tags like `<font>`, `<center>`, or `bgcolor`—CSS handles 100% of presentation.',
      'Adaptive Output: One HTML source renders seamlessly on `360px` phones, `1440px` monitors, dark mode, and printed PDFs.',
      'Rule Syntax: `selector { property: value; }` targets DOM nodes and paints declared traits.',
    ],
    notes:
      'Think of CSS as your visual design contract across devices. Beginners often duplicate HTML elements ("one mobile navbar and one hidden desktop navbar") because they feel unsure how to restyle one clean `<nav>` with CSS.\n\nMastering CSS lets a single clean semantic `<nav>` morph smoothly from a mobile drawer into a crisp horizontal desktop bar!',
    visual: {
      kind: 'web-code',
      filename: 'styles.css',
      language: 'CSS3',
      codeLines: [
        '/* Rule = Selector + Declaration Block */',
        '.btn-primary {',
        '  background-color: #2E7D32;',
        '  color: #FFFFFF;',
        '  padding: 0.75rem 1.25rem;',
        '  border-radius: 0.5rem;',
        '}',
      ],
      previewTitle: 'Styled Semantic Button',
      previewLines: [
        'One .btn-primary class styles 40 buttons consistently',
        'Single hex update rebrands the entire web app instantly',
      ],
      previewAccent: 'Always keep presentation inside CSS and meaning inside HTML.',
      caption: 'Figure 2.1: Anatomy of a CSS3 rule set controlling button presentation.',
    },
  }),
  makeWebSlide({
    code: '2.2',
    title: 'Three Ways to Load CSS: External <link>, Embedded <style> & Inline style=""',
    body: [
      'Browsers read CSS from three locations: **External Stylesheets** (`<link rel="stylesheet" href="styles.css">`), **Internal Embedded Blocks** (`<style>...</style>` inside `<head>`), and **Inline Element Attributes** (`<p style="color: green">`).',
      'For real websites and apps, **External Stylesheets** win 99% of the time: the browser downloads `styles.css` once, caches it across every subsequent page visit, and keeps markup clean.',
    ],
    bullets: [
      'External `<link rel="stylesheet">`: Best for caching, team collaboration, compression (`gzip`/`brotli`), and clean separation.',
      'Internal `<style>`: Useful strictly for tiny single-file demos or Critical Above-the-Fold CSS inlined by SSR build tools.',
      'Inline `style="..."`: Highest specificity trap (`1,0,0,0`), zero reuse, impossible `:hover`/`@media` rules—reserve ONLY for dynamic JS coordinates (`style="--progress: 72%"`).',
    ],
    notes:
      'Never scatter `style="margin-top: 12px; color: #333"` across 100 HTML paragraphs! Six months later when your client switches to Dark Mode, inline styles ignore media queries and break dark surfaces completely.\n\nKeep inline style attributes strictly for dynamic runtime variables like progress bar widths or coordinates.',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'CSS Attachment Strategies Compared',
      outputBadge: 'Best Practice',
      dialogFields: [
        { label: '<link rel="stylesheet">', value: 'WINNER: Browser-cached, multi-page, clean HTML' },
        { label: '<style> in <head>', value: 'Good only for Critical CSS or standalone demos' },
        { label: 'style="color: red"', value: 'AVOID: Overrides classes, breaks dark mode & reuse' },
        { label: 'Dynamic --var inline', value: 'VALID: style="--pct: 80%" read cleanly by CSS' },
      ],
      caption: 'Figure 2.2: Comparing external, embedded, and inline CSS loading paths.',
    },
  }),
  makeWebSlide({
    code: '2.3',
    title: 'Why CSS @import Hurts Performance (And Better Alternatives)',
    body: [
      'CSS offers an `@import url("typography.css");` rule allowing one `.css` file to pull in another stylesheet. While convenient during quick experiments, `@import` inside CSS creates a **sequential waterfall delay**!',
      'Because the browser cannot discover `typography.css` until it finishes downloading, parsing, and scanning `main.css`, page rendering pauses repeatedly for extra network round-trips.',
    ],
    bullets: [
      'Parallel `<link>` Wins: Putting two `<link rel="stylesheet">` tags inside `<head>` downloads both files simultaneously in parallel!',
      'Fonts Trap: Pasting Google Fonts `@import` inside your CSS file is noticeably slower than putting Google’s `<link>` inside HTML `<head>`.',
      'Modern Bundlers: Vite, Next.js, and PostCSS bundle `@import` files together into ONE minified `.css` payload at build time—zero waterfall in production!',
    ],
    notes:
      'Check DevTools Network Waterfall chart whenever a site feels sluggish on mobile data: if `fonts.css` starts downloading *after* `app.css` completes instead of right alongside HTML, an `@import` inside CSS is usually the culprit!\n\nEither link fonts directly in HTML `<head>` or let Vite bundle local partials cleanly.',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'Network Waterfall: <link> vs CSS @import',
      outputBadge: 'Speed Impact',
      dialogFields: [
        { label: 'Two <link> tags in HTML', value: 'Fetch File A + File B simultaneously (~1 round-trip)' },
        { label: '@import inside CSS', value: 'Fetch File A -> Parse -> THEN fetch File B (~2x wait!)' },
        { label: 'Vite / Build Bundler', value: 'Merges modular CSS partials at compile time (1 file)' },
        { label: 'Font Rule', value: 'Always load external font CSS via <link> in <head>' },
      ],
      caption: 'Figure 2.3: Eliminating CSS network waterfalls caused by runtime @import.',
    },
  }),
  makeWebSlide({
    code: '2.4',
    title: 'The Critical Rendering Path: How DOM + CSSOM Become Live Pixels',
    body: [
      'To debug stubborn layout bugs or flash-of-unstyled-content (`FOUC`), understand how browsers paint CSS. First the parser converts HTML into the **DOM Tree**, while the CSS parser simultaneously builds the **CSSOM (CSS Object Model)**.',
      'Next, Chrome merges both trees into the **Render Tree** (skipping invisible `display: none` or `<head>` nodes), computes exact geometry during **Layout (Reflow)**, paints colors/shadows (**Paint**), and blends GPU layers (**Composite**).',
    ],
    bullets: [
      'Render-Blocking CSS: Browsers deliberately pause rendering until CSSOM finishes building—preventing jarring unstyled flashes.',
      'Layout Triggers (Costly): Changing `width`, `height`, `margin`, or `font-size` forces the browser to recalculate neighbor geometry!',
      'Composite-Only Properties (60/120fps): Animating `transform` and `opacity` skips Layout & Paint completely—running silky smooth on the GPU!',
    ],
    notes:
      'Memorizing **DOM + CSSOM -> Render Tree -> Layout -> Paint -> Composite** explains almost every performance secret in web engineering.\n\nNotice why `display: none` nodes never enter the Render Tree at all, whereas `visibility: hidden` nodes stay inside Layout reserving empty space silently!',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'Browser Critical Rendering Pipeline',
      outputBadge: 'Render Engine',
      dialogFields: [
        { label: '1. DOM + CSSOM', value: 'Parse HTML nodes & CSS rule cascades in parallel' },
        { label: '2. Render Tree', value: 'Keep only visible nodes + matched computed styles' },
        { label: '3. Layout (Reflow)', value: 'Calculate exact box X, Y, width & height geometry' },
        { label: '4. Paint -> Composite', value: 'Rasterize pixels & blend GPU transform/opacity layers' },
      ],
      caption: 'Figure 2.4: Five browser stages transforming HTML & CSS into pixels.',
    },
  }),
  makeWebSlide({
    code: '2.5',
    title: 'CSS Syntax Deep Dive: Rulesets, Comments, Custom Rules & Error Recovery',
    body: [
      'CSS syntax is refreshingly forgiving—yet silently drops anything it cannot parse! Every declaration inside `{ ... }` consists of `property: value;` terminated cleanly with a semicolon (`;`).',
      'Unlike JavaScript—which throws a fatal SyntaxError on typos—if Chrome encounters an unknown property (`colr: green;`) or syntax mistake, it simply **ignores that invalid line** and keeps parsing the very next rule.',
    ],
    bullets: [
      'Comments Syntax: CSS uses ONLY `/* comment */`—never write `// double slash` comments in plain `.css` files (they break the next line!).',
      'Trailing Semicolons: Always end the final declaration with `;` so adding new lines later never creates missing-semicolon bugs.',
      'Case Sensitivity: CSS properties (`background-color`) are case-insensitive; HTML `class` and `id` selectors ARE case-sensitive (`.Card` != `.card`).',
    ],
    notes:
      'Watch out for that classic `// comment` bug! Developers migrating from JavaScript frequently write `// hero colors` at the top of a `.css` file.\n\nIn vanilla CSS, `//` is NOT a valid comment delimiter—it corrupts the selector immediately underneath it until the next `}` brace!',
    visual: {
      kind: 'web-code',
      filename: 'syntax-hygiene.css',
      language: 'CSS3',
      codeLines: [
        '/* Valid multi-line or single-line CSS comment */',
        '.hero-banner {',
        '  background-color: #1B5E20;',
        '  colr: red; /* Invalid property name -> silently ignored */',
        '  color: #FFFFFF;',
        '}',
      ],
      previewTitle: 'Graceful Browser Parsing',
      previewLines: [
        'Browser drops misspelled colr: red without crashing page',
        'color: #FFFFFF still applies cleanly underneath',
      ],
      previewAccent: 'Never use // comments in standard CSS; use /* ... */ exclusively.',
      caption: 'Figure 2.5: Clean CSS comment syntax and graceful declaration error recovery.',
    },
  }),
  makeWebSlide({
    code: '2.6',
    title: 'Core CSS Selectors: Universal (*), Type (p), Class (.btn) & ID (#hero)',
    body: [
      'Before painting styles, CSS must pinpoint which DOM elements receive them. Four foundational selectors cover everyday UI styling: the **Universal (`*`)**, **Element/Type (`h1`, `p`)**, **Class (`.card`)**, and **ID (`#main-nav`)** selectors.',
      'Industry design systems rely 95% on **reusable `.class` selectors** paired with clean semantic element defaults—keeping specificity flat and predictable.',
    ],
    bullets: [
      'Universal `*`: Matches every element—ideal once at top of stylesheet for `*, *::before, *::after { box-sizing: border-box; }`.',
      'Type (`h2`, `a`): Sets clean baseline typography across raw semantic HTML elements without needing extra class names everywhere.',
      'Class (`.badge`) vs ID (`#footer`): Use `.class` for reusable styles across many items; reserve `id="..."` strictly for `<label for>`, `#anchor` links, and JS hooks—avoid styling via `#id`!',
    ],
    notes:
      'Why do senior engineers avoid styling `#header` or `#sidebar` with ID selectors?\n\nBecause `#id` carries massive specificity weight (`100` points vs `10` for `.class`), making clean overrides painful later! Keep `id` attributes for HTML accessibility & anchors, and attach CSS rules cleanly to `.classes`.',
    visual: {
      kind: 'web-code',
      filename: 'core-selectors.css',
      language: 'CSS3',
      codeLines: [
        '/* Baseline Box Model across everything */',
        '*, *::before, *::after { box-sizing: border-box; }',
        '/* Element baseline */',
        'body { font-family: system-ui, sans-serif; line-height: 1.6; }',
        '/* Reusable component class */',
        '.card { border: 1px solid #D9E2DC; border-radius: 12px; }',
        '/* Grouping selector shares declarations cleanly */',
        'h1, h2, h3 { letter-spacing: -0.02em; }',
      ],
      previewTitle: 'Clean Base + Class Architecture',
      previewLines: [
        'Every element inherits consistent border-box sizing',
        'Reusable .card styles apply anywhere without specificity bloat',
      ],
      previewAccent: 'Style components with .classes rather than rigid #id selectors.',
      caption: 'Figure 2.6: Universal, element, class, and comma-grouped selectors.',
    },
  }),
  makeWebSlide({
    code: '2.7',
    title: 'Precision Targeting with CSS Attribute Selectors ([attr], ^=, $=, *=)',
    body: [
      'Instead of cluttering HTML with redundant helper classes like `class="external-link pdf-link required-input"`, CSS **Attribute Selectors** match attributes that already exist natively in HTML5!',
      'Using square brackets `[...]`, you can style disabled buttons (`[disabled]`), external HTTPS links (`[href^="https"]`), downloadable PDFs (`[href$=".pdf"]`), or component states (`[aria-expanded="true"]`).',
    ],
    bullets: [
      '`[attr]`: Matches presence regardless of value (`input[required]`, `img[alt=""]` debug highlight!).',
      '`^=` (Starts With) & `$=` (Ends With): `a[href^="mailto:"]` styles email links; `a[href$=".pdf"]` adds a crisp PDF badge.',
      '`*=` (Contains Substring) & `i` Flag: `a[href*="youtube" i]` matches case-insensitively anywhere inside the attribute value.',
    ],
    notes:
      'Try this awesome accessibility debugging trick in DevTools or a dev stylesheet: `img:not([alt]) { outline: 4px solid red; }`!\n\nAny image missing an `alt` attribute immediately lights up with a thick red outline across your entire preview screen.',
    visual: {
      kind: 'web-code',
      filename: 'attribute-selectors.css',
      language: 'CSS3',
      codeLines: [
        '/* Match exact state value */',
        'button[aria-expanded="true"] { background-color: #E8F5E9; }',
        '/* Starts with https:// (external outbound link) */',
        'a[href^="https://"]::after { content: " ↗"; }',
        '/* Ends with .pdf (case-insensitive i flag) */',
        'a[href$=".pdf" i]::before { content: "[PDF] "; font-weight: 700; }',
      ],
      previewTitle: 'Smart Attribute Matching',
      previewLines: [
        'Syllabus.pdf automatically displays [PDF] prefix',
        'External https:// links show crisp ↗ indicator automatically',
      ],
      previewAccent: 'Leverage native aria-*, data-*, and href attributes before adding extra classes.',
      caption: 'Figure 2.7: Pattern-matching HTML attributes directly in CSS3.',
    },
  }),
  makeWebSlide({
    code: '2.8',
    title: 'CSS Combinators: Descendant ( ), Child (>), Next-Sibling (+) & General (~)',
    body: [
      'Combinators express structural relationships *between* elements inside the DOM tree. Mastering the four CSS combinators lets you style nested navigation, card dividers, and form label highlights without sprinkling fragile utility classes on every tag.',
      'Know the critical distinction between **Descendant (`A B`)**—which matches `B` at *any* depth inside `A`—and **Direct Child (`A > B`)**, which matches ONLY immediate children one level deep.',
    ],
    bullets: [
      'Descendant (`nav a`): Matches every `<a>` inside `<nav>`, including deeply nested dropdown sub-links.',
      'Direct Child (`ul.menu > li`): Targets ONLY top-level menu items without accidentally restyling nested sub-lists.',
      'Next-Sibling (`h2 + p`) & Subsequent-Sibling (`h2 ~ p`): `+` targets the single `p` immediately following `h2`; `~` matches all following `p` siblings under the same parent.',
    ],
    notes:
      'Check out one of the cleanest typography patterns in CSS powered by the `+` next-sibling combinator (nicknamed the *"Lobotomized Owl"* or stack spacing): `.prose > * + * { margin-top: 1.25rem; }`!\n\nThat single rule adds top margin to every child *except* the very first one—eliminating awkward extra top space inside cards forever.',
    visual: {
      kind: 'web-dom',
      rootLabel: 'CSS Combinator Relationships',
      nodes: [
        { tag: '.card  p   (Descendant Space)', depth: 0, note: 'Matches ALL <p> anywhere inside .card' },
        { tag: '.card > p  (Direct Child >)', depth: 0, note: 'Matches ONLY <p> immediately inside .card' },
        { tag: 'h2 + p     (Next Sibling +)', depth: 0, note: 'Matches ONLY the 1st <p> right after <h2>' },
        { tag: 'h2 ~ p     (Subsequent ~)', depth: 0, note: 'Matches EVERY <p> sibling after <h2>' },
      ],
      caption: 'Figure 2.8: Structural targeting using all four CSS3 combinators.',
    },
  }),
  makeWebSlide({
    code: '2.9',
    title: 'Structural Pseudo-Classes: :first-child, :nth-child(An+B) & :nth-of-type',
    body: [
      'Structural pseudo-classes style items dynamically based on their exact numerical position among siblings—such as striping zebra rows in a ledger table, removing borders on the last menu link, or coloring every 3rd grid card.',
      'Understanding **`:nth-child(2n+1)` vs `:nth-of-type(2n+1)`** prevents a notorious beginner headache when headings and paragraphs mix under the same parent container.',
    ],
    bullets: [
      '`:first-child` / `:last-child` / `:only-child`: Targets first, last, or sole element inside its parent cleanly.',
      '`:nth-child(odd)` / `:nth-child(3n)`: Counts ALL sibling elements (`1`-indexed!). Add `of .item` (`:nth-child(2 of .visible)`) in modern CSS to filter hidden nodes!',
      '`:nth-of-type(even)`: Counts ONLY siblings sharing the same HTML tag (`p:nth-of-type(2)` skips `<h2>` siblings cleanly).',
    ],
    notes:
      'Let’s solve the classic `:nth-child` puzzle once and for all: suppose `<section>` contains `<h2>Title</h2>`, `<p>One</p>`, and `<p>Two</p>`.\n\nWriting `p:first-child` matches **NOTHING**—because the 1st child of `<section>` is `<h2>`, not `<p>`! Writing `p:first-of-type` matches `<p>One</p>` reliably every time.',
    visual: {
      kind: 'web-code',
      filename: 'structural-nth.css',
      language: 'CSS3',
      codeLines: [
        '/* Zebra-stripe table data rows cleanly */',
        'tbody tr:nth-child(even) { background-color: #F4F7F5; }',
        '/* Remove bottom divider on final list row */',
        '.menu-list li:last-child { border-bottom: none; }',
        '/* Highlight 1st paragraph regardless of <h2> above it */',
        'article p:first-of-type { font-size: 1.125rem; font-weight: 500; }',
      ],
      previewTitle: 'Zero-Class Positional Rules',
      previewLines: [
        'Even rows get subtle green-tinted zebra wash automatically',
        'Lead paragraph scales up cleanly without extra .lead class',
      ],
      previewAccent: ':nth-child counts ALL sibling tags; :nth-of-type filters by tag name.',
      caption: 'Figure 2.9: Dynamic positional styling with :nth-child and :nth-of-type.',
    },
  }),
  makeWebSlide({
    code: '2.10',
    title: 'Modern Functional Pseudo-Classes: :is(), :where(), :not() & :has()',
    body: [
      'Modern CSS3 gained four extraordinary functional selectors that slash repetitive CSS rules in half and unlock things previously impossible without JavaScript—most notably **`:has()`**, the long-awaited **"Parent Selector"**!',
      'Notice the vital specificity difference between **`:is()`** (takes the highest specificity inside its argument list) and **`:where()`** (always **`0` specificity**, ideal for easily overridable CSS resets!).',
    ],
    bullets: [
      '`:is(h1, h2, h3) a`: Matches links inside headings cleanly—replacing 3 repetitive comma selectors (`h1 a, h2 a, h3 a`).',
      '`:where(.btn, button)`: Always contributes ZERO specificity so component overrides win effortlessly!',
      '`:has(img)` Parent Selector: `.card:has(img)` styles a card differently *only if* it contains an image (`form:has(:invalid)` highlights whole form sections!).',
    ],
    notes:
      'Think about how revolutionary `:has()` truly is: before `:has()`, CSS could *only* look downwards from parent to child or forwards to next siblings.\n\nNow with `:has()`, you can style a `<label>` green when its `<input>` is `:checked`, highlight a `tr:has(input:checked)` table row, or add padding to `<header>` only when a banner sits inside—all with pure CSS!',
    visual: {
      kind: 'web-code',
      filename: 'modern-selectors.css',
      language: 'CSS3',
      codeLines: [
        '/* Compact multi-parent grouping */',
        ':is(section, article) :is(h2, h3) { color: #1B5E20; }',
        '/* Zero-specificity clean reset */',
        ':where(ul, ol)[class] { list-style: none; padding: 0; }',
        '/* Parent Selector: switch card grid when an image exists */',
        '.card:has(img) { grid-template-columns: 120px 1fr; }',
      ],
      previewTitle: 'Modern Selector Superpowers',
      previewLines: [
        '.card automatically adds 120px thumbnail column when <img> is present',
        ':where() rules never fight downstream custom classes',
      ],
      previewAccent: 'Use :where() for low-weight resets and :has() for parent-aware styling.',
      caption: 'Figure 2.10: :is(), :where(), :not(), and the :has() parent selector.',
    },
  }),
  makeWebSlide({
    code: '2.11',
    title: 'Interactive & Form State Pseudo-Classes: :hover, :focus-visible, :checked & :user-invalid',
    body: [
      'Interactive controls communicate immediately when hovered, pressed, keyboard-focused, checked, or invalid. Mastering the exact **LVHA order** (`:link`, `:visited`, `:hover`, `:active`) and preferring **`:focus-visible`** over `:focus` eliminates jarring outline bugs.',
      'Why `:focus-visible`? Mouse users hate ugly square outlines blinking around every clicked button, while keyboard `Tab` users *critically rely* on crisp focus rings to see where they are. `:focus-visible` shows the ring automatically for keyboard navigation and hides it on ordinary mouse clicks!',
    ],
    bullets: [
      'NEVER write `outline: none;` without replacing focus styles—removing focus rings strands keyboard users completely!',
      '`:focus-within`: Lights up an entire `<form>` search wrapper border when the `<input>` inside receives focus.',
      '`:user-invalid` vs `:invalid`: Waits gracefully until a user types and leaves a field before showing red error borders.',
    ],
    notes:
      'Remember the acronym **LoVe HAte** (`:link` -> `:visited` -> `:hover` -> `:focus-visible` -> `:active`) when styling anchor tags in the same specificity block!\n\nIf you put `:hover` *above* `:visited`, visited links stop changing color on hover because `:visited` appears later in cascade order.',
    visual: {
      kind: 'web-code',
      filename: 'interactive-states.css',
      language: 'CSS3',
      codeLines: [
        '.btn-intech:hover { background-color: #1B5E20; }',
        '.btn-intech:active { transform: translateY(1px); }',
        '/* High-contrast green ring for keyboard Tab users ONLY */',
        '.btn-intech:focus-visible { outline: 3px solid #66BB6A; outline-offset: 2px; }',
        '/* Input error shows ONLY after user interaction */',
        'input:user-invalid { border-color: #DC2626; }',
      ],
      previewTitle: 'Keyboard + Mouse Parity',
      previewLines: [
        'Mouse click triggers subtle 1px press without ugly box flash',
        'Keyboard Tab draws crisp 3px Intech-green focus halo cleanly',
      ],
      previewAccent: 'Always pair :focus-visible with outline-offset: 2px for crisp contrast.',
      caption: 'Figure 2.11: Interactive state styling with :focus-visible and :user-invalid.',
    },
  }),
  makeWebSlide({
    code: '2.12',
    title: 'CSS Pseudo-Elements: ::before, ::after, ::marker, ::selection & ::placeholder',
    body: [
      'While pseudo-classes (`:hover`, single colon) select an existing element’s *state*, **Pseudo-Elements (`::before`, double colon)** inject virtual sub-elements or target partial text slices without polluting your HTML with empty `<span>` tags!',
      'Remember the golden rule for `::before` and `::after`: **they will NOT render at all unless you declare `content: "";`** (even an empty string!). Also notice replaced elements like `<img>` or `<input>` have no inner DOM slot for `::before`.',
    ],
    bullets: [
      '`::before` / `::after`: Great for decorative quotation marks, ribbon accents, or custom bullet badges (`content: "";`).',
      '`::marker`: Directly colors or sizes bullet dots (`li::marker { color: #2E7D32; }`) and `<summary>` disclosure arrows!',
      '`::selection`: Styles highlighted copy-paste text (`::selection { background: #C8E6C9; color: #1B5E20; }`).',
    ],
    notes:
      'Think twice before placing meaningful text inside `content: "New!";` on `::before`: older screen readers and browser page translators sometimes skip CSS pseudo-content!\n\nKeep real words inside HTML (`<span class="badge">New</span>`), and save `::before`/`::after` purely for decorative lines, icons, and geometric accents.',
    visual: {
      kind: 'web-code',
      filename: 'pseudo-elements.css',
      language: 'CSS3',
      codeLines: [
        '/* Always declare content:"" for ::before / ::after */',
        '.quote-card::before {',
        '  content: "“";',
        '  font-size: 2.5rem;',
        '  color: #2E7D32;',
        '}',
        'li::marker { color: #2E7D32; font-weight: 700; }',
        '::selection { background-color: #2E7D32; color: #FFFFFF; }',
      ],
      previewTitle: 'Virtual Styling Surfaces',
      previewLines: [
        'Quotation mark & green bullet markers appear with zero extra HTML tags',
        'Highlighted drag selection matches Intech green brand identity',
      ],
      previewAccent: 'Replaced elements (<img>, <video>, <input>) cannot generate ::before/::after.',
      caption: 'Figure 2.12: Decorative and typographic styling via CSS3 pseudo-elements.',
    },
  }),
  makeWebSlide({
    code: '2.13',
    title: 'How the CSS Cascade Actually Decides Winners: Origin, Layers & Order',
    body: [
      'When two CSS rules target the exact same element (`color: red;` vs `color: green;`), the browser never guesses randomly—it executes a deterministic 5-step sorting algorithm called **The Cascade**.',
      'Order of precedence from highest priority down: **1) Origin & `!important`**, **2) Inline `style=""`**, **3) `@layer` Cascade Layers**, **4) Selector Specificity**, and **5) Source Order** (later rule in stylesheet wins ties!).',
    ],
    bullets: [
      'Three Origins: User-Agent (browser defaults like blue underlined `<a>`), User styles, and Author styles (your CSS!).',
      'Tie-Breaker Source Order: If `.btn` sets `background: gray;` on line 10 and `.btn-green` (same `0,1,0` specificity!) sets `background: #2E7D32;` on line 40, line 40 ALWAYS wins—regardless of class name order in HTML!',
      'HTML `class="btn-green btn"` Order Does NOT Matter: Only the CSS file order decides ties!',
    ],
    notes:
      'Bust this #1 CSS myth right now: beginners often think writing `<button class="btn-green btn">` vs `<button class="btn btn-green">` changes which style wins.\n\nFalse! Inside the HTML `class="..."` attribute, order means ZERO. Only the order rules are written inside your `.css` files (and their specificity) matters!',
    visual: {
      kind: 'web-cascade',
      rules: [
        { selector: '1. Inline style="color: ..."', specificity: '1,0,0,0', wins: false, detail: 'Avoid for static styling' },
        { selector: '2. #id selector', specificity: '1,0,0', wins: false, detail: 'Heavy specificity weight' },
        { selector: '3. .btn-green (Line 45 CSS)', specificity: '0,1,0', wins: true, detail: 'Equal score -> later line wins!' },
        { selector: '4. .btn (Line 12 CSS)', specificity: '0,1,0', wins: false, detail: 'Overridden by line 45' },
        { selector: '5. button (Type)', specificity: '0,0,1', wins: false, detail: 'Lowest author specificity' },
      ],
      caption: 'Figure 2.13: Resolving competing rules via Specificity and CSS Source Order.',
    },
  }),
  makeWebSlide({
    code: '2.14',
    title: 'Mastering the CSS Specificity Calculator: (ID, Class/Attr/Pseudo, Element)',
    body: [
      'Every CSS selector earns a 3-column score tuple **`(A, B, C)`**: **`A`** counts `#id` selectors; **`B`** counts `.classes`, `[attributes]`, and `:pseudo-classes`; **`C`** counts `element` types and `::pseudo-elements`.',
      'Notice a critical math rule: columns NEVER carry over! A selector with 12 `.classes` `(0, 12, 0)` STILL loses to a single `#id` `(1, 0, 0)` because `1` in column `A` beats `0` in column `A`!',
    ],
    bullets: [
      '`*` & Combinators (`>`, `+`, `~`, space) & `:where(...)`: Add **`(0, 0, 0)`** ZERO specificity!',
      '`.nav > ul li a.active`: 2 classes (`.nav`, `.active`) + 3 elements (`ul`, `li`, `a`) = **`(0, 2, 3)`**.',
      '`#hero .card:hover::before`: 1 ID (`#hero`) + 2 class-level (`.card`, `:hover`) + 1 pseudo-element (`::before`) = **`(1, 2, 1)`**.',
    ],
    notes:
      'Hover over any selector inside VS Code or Chrome DevTools Styles pane and VS Code displays the exact `(A, B, C)` specificity tooltip right above it!\n\nKeep your project selectors healthy by keeping nearly all component rules around `(0, 1, 0)` or `(0, 2, 0)`—never climbing into `#app .page div.wrap ul li a` selector wars.',
    visual: {
      kind: 'web-cascade',
      rules: [
        { selector: '#main-nav .link.active', specificity: '(1, 2, 0)', wins: true, detail: '1 ID beats unlimited classes' },
        { selector: 'header nav ul li a.link', specificity: '(0, 1, 5)', wins: false, detail: '0 IDs, 1 Class, 5 Elements' },
        { selector: ':where(#main-nav) .link', specificity: '(0, 1, 0)', wins: false, detail: ':where() strips #id weight to 0!' },
        { selector: '* (Universal)', specificity: '(0, 0, 0)', wins: false, detail: 'Baseline fallback weight' },
      ],
      caption: 'Figure 2.14: Reading (ID, Class, Element) specificity columns without carry-over.',
    },
  }),
  makeWebSlide({
    code: '2.15',
    title: 'CSS Inheritance & Control Keywords: inherit, initial, unset & revert',
    body: [
      'Notice how setting `font-family` and `color` once on `<body>` magically styles every `<p>`, `<li>`, and `<span>` inside—yet setting `border: 1px solid green` on `<body>` does NOT put borders around every paragraph! Why?',
      'CSS properties divide into **Inherited properties** (typography, `color`, `line-height`, `cursor`, `visibility`) and **Non-Inherited properties** (box model: `margin`, `padding`, `border`, `background`, `width`).',
    ],
    bullets: [
      '`inherit`: Forces *any* property (even `border` or `button { font: inherit; }`!) to copy its parent’s computed value—note browsers disable font inheritance on `<button>` and `<input>` by default!',
      '`initial`: Resets a property strictly back to the W3C spec initial default (`color: black`, `display: inline`), ignoring browser defaults!',
      '`revert`: Cleanly rolls a property back to the browser’s native User-Agent styling (restoring `<dialog>` or `<ul>` defaults cleanly!).',
    ],
    notes:
      'Put `button, input, select, textarea { font: inherit; color: inherit; }` inside EVERY CSS reset you write!\n\nBy default, browsers set tiny `13.33px Arial` inside `<button>` and `<input>` instead of inheriting your `<body>` font—that single rule fixes inconsistent button typography across your whole site immediately.',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'CSS Inheritance & Keyword Reset Matrix',
      outputBadge: 'Cascade Control',
      dialogFields: [
        { label: 'Naturally Inherited', value: 'color, font-*, line-height, text-align, cursor' },
        { label: 'Form Control Quirk', value: '<button> & <input> need font: inherit; explicitly!' },
        { label: 'value: revert', value: 'Restores browser User-Agent default cleanly' },
        { label: 'value: unset', value: 'Acts as inherit (if inherited) or initial (if not)' },
      ],
      caption: 'Figure 2.15: Inherited vs box properties and explicit reset keywords.',
    },
  }),
  makeWebSlide({
    code: '2.16',
    title: 'The !important Escape Hatch & Modern @layer Cascade Architecture',
    body: [
      'Slapping **`!important`** onto declarations to force an override is the fast track to unmaintainable CSS spaghetti: once one rule uses `!important`, the next developer must write a higher-specificity `!important` to beat it!',
      'Modern CSS3 introduces **`@layer`** (**Cascade Layers**), letting teams declare an explicit architectural stack (`@layer reset, base, components, utilities;`). Rules inside `utilities` beat `components` cleanly **even if `components` has higher specificity**!',
    ],
    bullets: [
      'When `!important` IS Justified: Strictly inside single-purpose accessibility utilities (`.sr-only`, `[hidden] { display: none !important; }`).',
      'Tailwind CSS v4 Under the Hood: Organizes Preflight (`@layer base`), UI classes (`@layer components`), and utilities (`@layer utilities`) using `@layer`!',
      'Layered Overrides: Wrapping a messy third-party plugin stylesheet inside `@import "plugin.css" layer(vendor);` guarantees your base styles override it effortlessly!',
    ],
    notes:
      'Think of `@layer` like floors in an office tower: an employee standing on Floor 4 (`@layer utilities`) ALWAYS stands higher than someone on Floor 2 (`@layer components`), regardless of how high they jump (specificity `#id` vs `.class`).\n\nJust beware one detail: **unlayered** CSS outside any `@layer` beats ALL layered rules automatically!',
    visual: {
      kind: 'web-code',
      filename: 'cascade-layers.css',
      language: 'CSS3',
      codeLines: [
        '/* Declare layer priority from lowest -> highest */',
        '@layer reset, base, components, utilities;',
        '@layer components {',
        '  #hero .card-btn { background: #1B5E20; } /* Higher specificity */',
        '}',
        '@layer utilities {',
        '  .bg-mint { background: #66BB6A; } /* STILL WINS because utilities > components! */',
        '}',
      ],
      previewTitle: 'Zero !important Overrides',
      previewLines: [
        '.bg-mint inside utilities cleanly beats #hero .card-btn inside components',
        'Specificity wars eliminated permanently across large teams',
      ],
      previewAccent: 'Reserve !important strictly for [hidden] or accessibility overrides.',
      caption: 'Figure 2.16: Eliminating !important wars with CSS3 @layer Cascade Layers.',
    },
  }),
  makeWebSlide({
    code: '2.17',
    title: 'Anatomy of the CSS Box Model: Content, Padding, Border & Margin',
    body: [
      'Every single element rendered by a browser—headings, buttons, images, cards, spans—is enclosed inside a rectangular **CSS Box** made of four concentric rings from inside out: **Content**, **Padding**, **Border**, and **Margin**.',
      'Visualizing these four layers accurately is the single biggest threshold between guessing CSS spacing and engineering pixel-precise responsive interfaces.',
    ],
    bullets: [
      'Content: The inner text, image, or nested children (`width` & `height`). Background colors paint underneath Content + Padding.',
      'Padding: Cushion space *inside* the border (clickable button surface & background color expand with padding!).',
      'Border & Margin: `border` wraps padding visibly; `margin` creates invisible transparent breathing room *outside* the border separating neighbors.',
    ],
    notes:
      'Open Chrome DevTools -> **Computed** tab on any button or card to inspect the live interactive 4-ring Box Model diagram in real time!\n\nNotice a practical rule: **backgrounds cover Content + Padding**, NEVER Margin. And if you make a button easier to tap on mobile, increase **Padding** (clickable!), NOT Margin!',
    visual: {
      kind: 'web-boxmodel',
      contentLabel: '320px × 48px',
      padding: '12px 24px',
      border: '2px solid #1B5E20',
      margin: '20px auto',
      boxSizing: 'border-box',
      caption: 'Figure 2.17: The four concentric layers of every CSS Box Model element.',
    },
  }),
  makeWebSlide({
    code: '2.18',
    title: 'box-sizing: content-box vs border-box (Why Every Project Resets It)',
    body: [
      'By legacy 1996 W3C default, CSS applies **`box-sizing: content-box`**: if you declare `width: 300px; padding: 20px; border: 2px solid;`, the rendered box silently swells to **`344px` wide** (`300 + 40 + 4`), shattering two-column `50%` layouts immediately!',
      'Switching to **`box-sizing: border-box`** makes `width: 300px` represent the **total outer box width** including padding and border—making `50% + 50%` columns fit with mathematical certainty.',
    ],
    bullets: [
      'Universal Safe Reset: `*, *::before, *::after { box-sizing: border-box; }` at line 1 of every stylesheet.',
      '`content-box` Math: Total width = `width + left/right padding + left/right border` (overflows grids fast!).',
      '`border-box` Math: Total width = declared `width`; padding & borders shrink inner content space automatically inward.',
    ],
    notes:
      'Think of buying a 60-inch television frame for a 60-inch wall space: `content-box` builds a 60-inch screen and THEN bolts a 4-inch wooden border onto the outside so it no longer fits through the door!\n\n`border-box` locks the outer frame cleanly at 60 inches and trims inward.',
    visual: {
      kind: 'web-boxmodel',
      contentLabel: 'Inner shrinks cleanly (256px)',
      padding: '20px',
      border: '2px solid #2E7D32',
      margin: '0 (Total Box = Exact 300px)',
      boxSizing: 'border-box',
      caption: 'Figure 2.18: border-box locks total width cleanly at 300px regardless of padding.',
    },
  }),
  makeWebSlide({
    code: '2.19',
    title: 'Margin Shorthands, Auto Centering & Vertical Margin Collapse Traps',
    body: [
      'Margin controls space *outside* an element’s border. Learn clock-face shorthands cleanly: **1 value** (`margin: 16px` = all 4), **2 values** (`16px 24px` = top/bottom, left/right), **4 values** (`10px 20px 30px 40px` = Top, Right, Bottom, Left — **TRouBLe**!).',
      'Watch out for CSS’s famous quirk: **Vertical Margin Collapse**. When two stacked block elements touch (`<h2 margin-bottom: 24px>` above `<p margin-top: 16px>`), their margins do NOT add to `40px`—the larger margin (`24px`) **collapses** and swallows the smaller one!',
    ],
    bullets: [
      '`margin-inline: auto;`: Horizontally centers any block element with a constrained `max-width` (`container { max-width: 1120px; margin-inline: auto; }`).',
      'Flex/Grid Immunity: Vertical margins inside `display: flex` or `display: grid` NEVER collapse—using parent `gap` is cleaner anyway!',
      'Negative Margins (`margin-top: -24px`): Pulls an overlapping badge upward cleanly without breaking flow, though `transform` is often safer.',
    ],
    notes:
      'Remember **Parent-Child Margin Collapse** too—it stumps beginners every week! If a `<div class="hero">` has zero padding/border and its first `<h1>` has `margin-top: 40px`, that top margin leaks straight *outside* `.hero`, pushing the entire dark background banner down `40px` from the top of the screen!\n\nFix it cleanly by giving `.hero` `padding-block: 40px;` or `display: flow-root;`.',
    visual: {
      kind: 'web-code',
      filename: 'margins-collapse.css',
      language: 'CSS3',
      codeLines: [
        '/* TRouBLe = Top Right Bottom Left */',
        '.section { margin: 48px 0 32px 0; }',
        '/* Modern container centering */',
        '.container { width: min(100% - 2rem, 72rem); margin-inline: auto; }',
        '/* Prefer Flex/Grid gap instead of colliding child margins */',
        '.stack { display: flex; flex-direction: column; gap: 1.5rem; }',
      ],
      previewTitle: 'Predictable Vertical Rhythm',
      previewLines: [
        'Container stays centered cleanly with 1rem mobile gutters',
        'Stack items separate by exact 1.5rem gap with zero margin collapse',
      ],
      previewAccent: 'Use CSS Flex/Grid gap for vertical rhythm instead of wrestling margin collapse.',
      caption: 'Figure 2.19: Clock-face margin shorthands, auto centering, and gap vs margin collapse.',
    },
  }),
  makeWebSlide({
    code: '2.20',
    title: 'Borders, border-radius (Cards, Pills, Circles) & outline vs border',
    body: [
      'Borders frame cards, highlight active inputs, and sculpt crisp geometric shapes with **`border-radius`**. Notice how `border-radius: 9999px` crafts smooth horizontal capsule pills at any height, while `border-radius: 50%` turns a square (`aspect-ratio: 1`) into a perfect circle avatar.',
      'Crucially, understand **`border` vs `outline`**: `border` takes up physical layout space inside the box (adding `border: 2px` on `:hover` causes ugly `4px` button jitter!), whereas **`outline`** draws purely *outside* the box taking ZERO layout space!',
    ],
    bullets: [
      'Zero-Jitter Hover Highlight: Either reserve `border: 2px solid transparent;` at rest or use `outline` / `box-shadow` so boxes never jump on hover!',
      'Focus Ring Superpower: `outline: 2px solid #2E7D32; outline-offset: 3px;` floats cleanly outside rounded pill borders!',
      'Individual Corners: `border-radius: 16px 16px 0 0;` rounds ONLY the top corners of a card header or thumbnail image.',
    ],
    notes:
      'Think about optical harmony on nested rounded boxes: if an outer card uses `border-radius: 20px` and `padding: 8px`, the inner card should use `border-radius: 12px` (`outerRadius - padding`)!\n\nMatching exact concentric radii (`20px - 8px = 12px`) makes UI surfaces look hand-crafted instead of awkwardly pinched at corners.',
    visual: {
      kind: 'web-code',
      filename: 'borders-radius.css',
      language: 'CSS3',
      codeLines: [
        '.avatar { width: 56px; aspect-ratio: 1; border-radius: 50%; object-fit: cover; }',
        '.cta-pill { border-radius: 9999px; border: 2px solid transparent; }',
        '.cta-pill:focus-visible {',
        '  outline: 3px solid #66BB6A;',
        '  outline-offset: 3px; /* Zero layout shift! */',
        '}',
      ],
      previewTitle: 'Concentric Geometric Polish',
      previewLines: [
        'aspect-ratio: 1 + 50% produces exact circular avatar',
        'outline-offset floats focus halo cleanly around pill radius',
      ],
      previewAccent: 'Reserve border: 2px solid transparent at rest to prevent hover layout jitter.',
      caption: 'Figure 2.20: Crafting pills, circles, and jitter-free focus outlines.',
    },
  }),
  makeWebSlide({
    code: '2.21',
    title: 'Multi-Layered Elevation: box-shadow, inset Glows & Subtle Hairline Rings',
    body: [
      'Flat white cards on white backgrounds blend together invisibly, while heavy single-layer black `0 10px 30px rgba(0,0,0,0.4)` shadows look muddy and dated. Professional UI craft blends **a crisp `1px` hairline ring with soft layered ambient shadows**.',
      'Syntax order: `box-shadow: [inset] offset-x offset-y blur-radius spread-radius color;`. Comma-separating two shadows creates realistic physical depth—a tight contact shadow directly underneath plus a wide diffused glow.',
    ],
    bullets: [
      'Inset Inner Highlight: `box-shadow: inset 0 1px 0 rgba(255,255,255,0.2);` gives primary Intech green buttons a crisp top bevel!',
      'Zero-Spread Crisp Border Ring: `box-shadow: 0 0 0 3px rgba(46,125,50,0.25);` draws smooth focus/active halos around inputs with zero reflow.',
      'Performance Tip: Never animate `box-shadow` directly on 60 cards during scroll—fade `opacity` on a `::after` pseudo-element instead!',
    ],
    notes:
      'In Dark Mode, dark shadows disappear against `#0D1117` surfaces! Instead of cranking black shadow opacity up, use a subtle top border or `1px` bright hairline (`border: 1px solid rgba(255,255,255,0.10)`) to show elevation cleanly.',
    visual: {
      kind: 'web-code',
      filename: 'elevation-shadows.css',
      language: 'CSS3',
      codeLines: [
        '.elevated-card {',
        '  background: #FFFFFF;',
        '  border: 1px solid rgba(27, 94, 32, 0.12);',
        '  box-shadow:',
        '    0 1px 2px rgba(15, 23, 42, 0.05),',
        '    0 10px 24px -6px rgba(27, 94, 32, 0.10);',
        '}',
      ],
      previewTitle: 'Two-Layer Tactile Elevation',
      previewLines: [
        'Tight 1px contact shadow grounds card cleanly on surface',
        'Soft negative-spread ambient glow avoids muddy grey halos',
      ],
      previewAccent: 'Combine 1px subtle border + two light shadow layers for crisp depth.',
      caption: 'Figure 2.21: Engineering subtle modern UI elevation with layered box-shadows.',
    },
  }),
  makeWebSlide({
    code: '2.22',
    title: 'CSS Logical Properties: inline-size, margin-inline & padding-block',
    body: [
      'Physical directions like `margin-left`, `padding-right`, and `width` assume text always flows horizontally Left-to-Right (LTR). When an international site switches to Arabic (`dir="rtl"`) or vertical Japanese script, hardcoded `margin-left` lands on the wrong side!',
      'Modern CSS3 solves this effortlessly using **Flow-Relative Logical Properties**: replace Left/Right with **`inline-start` / `inline-end`** (`margin-inline`, `padding-inline`, `inline-size`), and Top/Bottom with **`block-start` / `block-end`** (`margin-block`, `padding-block`).',
    ],
    bullets: [
      '`margin-inline: auto;` centers horizontally cleanly—AND never accidentally overwrites vertical `margin-top`/`margin-bottom` like `margin: 0 auto` does!',
      '`padding-block: 4rem;` sets crisp top & bottom section breathing room in one property!',
      '`inset-inline-start: 0;` replaces `left: 0;` so icons & badges flip sides automatically in RTL mode.',
    ],
    notes:
      'Even if your project stays 100% English forever, **`margin-inline: auto;`** and **`padding-block: 3rem;`** are vastly cleaner shorthands than `margin-left/margin-right`!\n\nBecause `padding-block` leaves left/right padding completely untouched, responsive tweaks never clobber horizontal gutters.',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'Physical vs Logical CSS Properties',
      outputBadge: 'Modern CSS3',
      dialogFields: [
        { label: 'margin-left / right', value: 'Replace with margin-inline: 1rem (or auto)' },
        { label: 'padding-top / bottom', value: 'Replace with padding-block: 3rem' },
        { label: 'width / max-width', value: 'Logical equivalents: inline-size / max-inline-size' },
        { label: 'border-left: 4px solid', value: 'Replace with border-inline-start: 4px solid' },
      ],
      caption: 'Figure 2.22: Flow-relative Logical Properties for cleaner shorthands & global RTL.',
    },
  }),
  makeWebSlide({
    code: '2.23',
    title: 'Sizing Properties Deep Dive: width, min-width, max-width & fit-content',
    body: [
      'Setting rigid `width: 900px;` on a layout container guarantees broken horizontal scrolling on every `375px` smartphone! Responsive CSS almost never hardcodes fixed widths on major containers.',
      'Instead, pair **`width: 100%; max-width: 1120px;`** (fluid down to any phone, capped cleanly on ultrawide monitors!), and leverage intrinsic keywords **`min-content`**, **`max-content`**, and **`fit-content`** to wrap badges and buttons snugly around text.',
    ],
    bullets: [
      '`max-width: 65ch;`: Caps paragraph column width to 65 characters wide—scientifically optimal line length for effortless reading!',
      '`width: fit-content;`: Shrink-wraps an element cleanly to its label up to the parent width without spilling off small screens.',
      '`min-height: 100dvh;` vs `height: 100vh;`: Always use `min-height` on hero banners so extra text expands taller instead of overflowing!',
    ],
    notes:
      'Watch out for setting fixed `height: 240px;` on feature cards! The moment an editor adds one extra sentence—or German translation runs 30% longer—the text crashes right out the bottom border!\n\nLet height stay **`auto`** (intrinsic) or set `min-height` paired with CSS Grid `1fr` equal card heights.',
    visual: {
      kind: 'web-code',
      filename: 'intrinsic-sizing.css',
      language: 'CSS3',
      codeLines: [
        '/* Fluid container: fills mobile, caps cleanly at 1120px */',
        '.page-shell { width: 100%; max-width: 1120px; margin-inline: auto; }',
        '/* Optimal readable editorial measure */',
        '.article-body p { max-width: 65ch; }',
        '/* Pill hugs text tightly without breaking narrow screens */',
        '.pill-badge { width: fit-content; max-width: 100%; }',
      ],
      previewTitle: 'Zero Horizontal Overflow',
      previewLines: [
        'Container shrinks gracefully from 1120px down to 320px phones',
        'Paragraph lines never stretch unreadably across 27-inch screens',
      ],
      previewAccent: 'Never put fixed px widths or fixed px heights on text containers!',
      caption: 'Figure 2.23: Responsive width constraints, ch line limits, and fit-content.',
    },
  }),
  makeWebSlide({
    code: '2.24',
    title: 'Absolute vs Relative Units: px, %, em & rem Explained Clearly',
    body: [
      'Choosing CSS units wisely decides whether your layout respects a user’s browser zoom preferences. **`px`** is fixed and rigid; **`%`** computes relative to the parent element; **`em`** multiplies against the *current element’s own font-size*; and **`rem`** (**Root EM**) multiplies strictly against the root `<html>` font-size (default **`16px`**)!',
      'Why does **`rem`** dominate modern web typography? Setting `font-size: 16px` overrides visually-impaired users who set Chrome’s default browser font to `24px`, whereas `1rem` automatically scales cleanly up to `24px`!',
    ],
    bullets: [
      'Root `1rem = 16px` (default): `1.5rem` = `24px`, `0.875rem` = `14px`, `2.5rem` = `40px`.',
      'Beware Nested `em` Compounding: Two nested `<ul>` tags each styled `font-size: 0.8em` shrink to `0.64em`, then `0.512em`—use `rem` for font sizes and save `em` strictly for padding/margins proportional to a button’s own text size!',
      'Border Rule: Hairline borders (`border: 1px solid`) and `outline` stay cleanly in `px` so lines remain razor crisp.',
    ],
    notes:
      'Think of `rem` vs `em` with one clear mental rule: **`rem` for typography & global spacing; `em` inside buttons/icons so a large button automatically scales its internal padding proportionally!**\n\nAlso remember: if you declare `font-size: 62.5%` on `html`, remember `1rem` drops to `10px` everywhere—sticking to standard `16px` (`1rem`) matches modern design tokens cleanly.',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'CSS Length Units Decision Guide',
      outputBadge: 'Units System',
      dialogFields: [
        { label: 'rem (Root EM)', value: 'BEST for font sizes, gaps & padding (respects user zoom)' },
        { label: 'em (Local EM)', value: 'Best for proportional button padding (0.6em 1.2em)' },
        { label: 'px (Pixels)', value: 'Crisp 1px/2px borders, hairline rings & shadow offsets' },
        { label: '% (Percent)', value: 'Parent-relative fluid widths (e.g., width: 100%)' },
      ],
      caption: 'Figure 2.24: Choosing rem, em, px, and % accurately across UI layers.',
    },
  }),
  makeWebSlide({
    code: '2.25',
    title: 'Viewport Units Evolved: vw, vh vs Mobile-Safe svh, dvh & lvh',
    body: [
      'Viewport units measure against the screen itself: **`100vw`** equals `100%` of viewport width and **`100vh`** equals `100%` of viewport height. Yet two classic traps catch beginners on real smartphones every day!',
      'Trap 1: On Windows/Linux desktop browsers with a visible scrollbar, **`100vw` includes the scrollbar width**, creating annoying horizontal wiggle! Trap 2: On mobile Safari/Chrome, as the address bar slides open and closed, `100vh` cuts off the bottom CTA button! Use **`100%`** for width and **`100svh`** / **`100dvh`** for mobile height.',
    ],
    bullets: [
      '`svh` (Small Viewport Height): Height when mobile browser address bar is fully expanded (best for `min-height: 100svh` hero sections!).',
      '`dvh` (Dynamic Viewport Height): Updates smoothly as toolbars slide away while scrolling.',
      '`lvh` (Large Viewport Height): Full height with toolbars retracted. Avoid `width: 100vw`—prefer `width: 100%`!',
    ],
    notes:
      'Always test full-screen hero banners on a real iPhone or Android browser instead of just resizing desktop Chrome!\n\nOn desktop Chrome there is no shrinking URL bar—so `100vh` looks fine on your laptop yet chops off *"Enroll Now"* underneath Safari’s bottom toolbar on phones unless you switch to `min-height: 100svh` or `100dvh`.',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'Mobile Viewport Height Units (vh vs svh/dvh)',
      outputBadge: 'Mobile Fix',
      dialogFields: [
        { label: '100vh (Legacy)', value: 'Overflows beneath mobile Safari/Chrome address bars' },
        { label: '100svh (Small)', value: 'SAFEST for hero banners: fits cleanly with bars open' },
        { label: '100dvh (Dynamic)', value: 'Adapts live as browser chrome slides away' },
        { label: 'width: 100vw Trap', value: 'Causes horizontal scroll when vertical scrollbar appears!' },
      ],
      caption: 'Figure 2.25: Solving mobile toolbar clipping with svh/dvh and avoiding 100vw overflow.',
    },
  }),
  makeWebSlide({
    code: '2.26',
    title: 'CSS Math Functions: calc(), min(), max() & Fluid clamp()',
    body: [
      'CSS can perform live mixed-unit algebra right in the browser! **`calc(100% - 2rem)`** subtracts fixed margins from fluid percentages seamlessly—remembering always to place **spaces around `+` and `-`** (`100% - 2rem`, NEVER `100%-2rem`!).',
      'Even cleaner, **`clamp(MIN, PREFERRED, MAX)`** lets headings and section padding scale smoothly pixel-by-pixel between mobile (`375px`) and desktop (`1280px`) with **zero `@media` queries**!',
    ],
    bullets: [
      '`min(92%, 1120px)`: Replaces two lines (`width: 92%; max-width: 1120px;`) with one crisp responsive container rule!',
      '`clamp(1.75rem, 1.2rem + 2.5vw, 3.25rem)`: Guarantees `<h1>` never shrinks below `28px` on phones or balloons above `52px` on 4K TVs!',
      'Zoom Accessibility Rule: NEVER put bare `vw` alone inside `clamp()` (`clamp(1.5rem, 4vw, 3rem)`)—add a `rem` base (`1rem + 2.5vw`) so browser text zoom still scales!',
    ],
    notes:
      'Notice why that `rem + vw` trick matters legally for WCAG accessibility: if you set `font-size: 4vw`, pressing `Ctrl +` (zoom in) in Chrome barely enlarges the text because `4vw` tracks viewport width rather than root `rem`!\n\nCombining `clamp(1.5rem, 1rem + 2.5vw, 3rem)` preserves smooth fluid scaling AND respects `Ctrl +` zoom.',
    visual: {
      kind: 'web-code',
      filename: 'css-math-clamp.css',
      language: 'CSS3',
      codeLines: [
        '/* Fluid container with safe mobile side gutters */',
        '.wrap { width: min(100% - 2rem, 70rem); margin-inline: auto; }',
        '/* Fluid Hero Headline: 28px mobile -> scales -> 52px desktop */',
        'h1 { font-size: clamp(1.75rem, 1rem + 3vw, 3.25rem); }',
        '/* Sticky navbar offset calculation */',
        '.hero { min-height: calc(100svh - 4.5rem); }',
      ],
      previewTitle: 'Zero-Breakpoint Fluid Math',
      previewLines: [
        '375px screen -> h1 computes cleanly to 28px minimum',
        '1440px screen -> h1 caps cleanly at 52px maximum',
      ],
      previewAccent: 'Always leave whitespace around + and - operators inside calc().',
      caption: 'Figure 2.26: Dynamic mixed-unit sizing with calc(), min(), and fluid clamp().',
    },
  }),
  makeWebSlide({
    code: '2.27',
    title: 'Color Formats Masterclass: HEX, RGB/RGBA, HSL & Modern OKLCH',
    body: [
      'CSS colors shape visual hierarchy and accessibility. Beginners memorize `#2E7D32` (**HEX**), yet working in **HSL (`hsl(123 46% 34%)`)** or perceptual **OKLCH (`oklch(51% 0.14 145)`)** unlocks effortless UI palettes without squinting at cryptic hexadecimal digits!',
      'In HSL, Hue (`0–360°`) sets color family (Green ~`123°–145°`), Saturation (`0–100%`) sets richness, and Lightness (`0–100%`) dials dark-to-light brightness—meaning creating a hover shade only requires dropping Lightness by `8%`!',
    ],
    bullets: [
      'Space-Separated Modern Syntax: `rgb(46 125 50 / 0.15)` and `hsl(123 46% 34% / 50%)` unify opacity cleanly with `/`!',
      '8-Digit HEX Alpha: `#2E7D3226` encodes 15% green tint right inside HEX cleanly.',
      'Why OKLCH Wins Modern UI: Unlike HSL—where `50%` yellow looks blindingly brighter than `50%` blue—OKLCH ensures equal perceived brightness across every hue!',
    ],
    notes:
      'Notice how fast generating brand variants becomes once you switch to HSL or OKLCH: pick Intech Green (`hsl(123 46% 34%)`), keep the exact same Hue `123`, nudge Lightness to `95%` for subtle tint badges, `24%` for dark hover states, and `90%` saturation-low for dark-mode text!',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'CSS Color Models: Intech Green Compared',
      outputBadge: 'Color Theory',
      dialogFields: [
        { label: 'HEX (#2E7D32)', value: 'Compact 6-digit RGB hex + optional 2-digit alpha' },
        { label: 'RGB (46 125 50 / 0.9)', value: 'Red/Green/Blue hardware channels (0-255)' },
        { label: 'HSL (123 46% 34%)', value: 'Human-friendly Hue, Saturation, Lightness' },
        { label: 'OKLCH (51% 0.14 145)', value: 'Perceptually uniform brightness + wide P3 gamut' },
      ],
      caption: 'Figure 2.27: Comparing HEX, RGB, HSL, and modern OKLCH color spaces.',
    },
  }),
  makeWebSlide({
    code: '2.28',
    title: 'CSS Custom Properties (--tokens), Fallback Values & Runtime Theming',
    body: [
      'CSS **Custom Properties** (CSS Variables like `--brand-green: #2E7D32;`) store semantic design tokens once at `:root` and reuse them across hundreds of rules with **`var(--brand-green, #1B5E20)`**.',
      'Unlike Sass/SCSS `$variables`—which freeze at compile time—CSS custom properties stay **live inside the browser DOM**! Flipping `data-theme="dark"` on `<html>` swaps `--bg-surface` and `--text-main` across every card on the page in 1 millisecond.',
    ],
    bullets: [
      'Semantic Naming Rule: Name tokens by *purpose* (`--surface-card`, `--accent-primary`)—not raw values (`--green-500`)—so dark mode swaps stay coherent!',
      'Safe Fallbacks: `var(--btn-radius, 0.5rem)` provides an automatic backup if the variable isn’t defined.',
      'Scoped Component Overrides: Redefine `--btn-bg: #1B5E20;` locally inside `.hero` without writing extra selector specificity!',
    ],
    notes:
      'Notice how clean Dark Mode becomes with `:root` tokens: instead of duplicating `.card` styles inside `@media (prefers-color-scheme: dark)` 50 times, you ONLY update 8 `--surface-*` and `--text-*` variables inside `:root[data-theme="dark"]`!\n\nEvery card, button, modal, and diagram reading `var(--surface-card)` switches instantaneously.',
    visual: {
      kind: 'web-code',
      filename: 'tokens.css',
      language: 'CSS3',
      codeLines: [
        ':root {',
        '  --brand-primary: #2E7D32;',
        '  --surface-page: #F6F8F7;',
        '  --text-main: #0F172A;',
        '}',
        ':root[data-theme="dark"] {',
        '  --surface-page: #0D1117;',
        '  --text-main: #F1F5F9;',
        '}',
        'body { background: var(--surface-page); color: var(--text-main); }',
      ],
      previewTitle: 'Single-Switch Light/Dark Architecture',
      previewLines: [
        'Toggling data-theme="dark" rethemes entire app in 1 CSS block',
        'Components stay untouched because they reference semantic tokens',
      ],
      previewAccent: 'Store colors, spacing, radii, and shadows in :root semantic CSS variables.',
      caption: 'Figure 2.28: Dynamic design tokens and instant Dark Mode via CSS Custom Properties.',
    },
  }),
  makeWebSlide({
    code: '2.29',
    title: 'Modern CSS Color Manipulation: currentColor, color-mix() & light-dark()',
    body: [
      'Modern CSS3 eliminates maintaining 25 hardcoded tint hex codes for every brand color! Using **`color-mix(in oklch, var(--brand) 15%, transparent)`**, the browser computes subtle translucent surfaces dynamically from your single `--brand` token.',
      'Similarly, **`currentColor`** passes an element’s active text `color` automatically into borders, underlines, and inline SVG strokes, while **`light-dark(lightVal, darkVal)`** pairs light and dark values side-by-side cleanly.',
    ],
    bullets: [
      '`currentColor` Magic: `.chip { color: #2E7D32; border: 1px solid currentColor; }` updates border & icon automatically!',
      '`color-mix()`: Mix any two colors cleanly (`color-mix(in srgb, #2E7D32 85%, black)` creates instant hover shades!).',
      '`color-scheme: light dark;`: Tells the browser to adapt native scrollbars, `<select>` menus, and form checkboxes cleanly to Dark Mode!',
    ],
    notes:
      'Don’t forget `color-scheme: light dark;` on `:root`! Many sites style a dark background yet leave bright white harsh scrollbars and blinding white native date-picker popups—one line of `color-scheme` aligns OS browser controls cleanly.',
    visual: {
      kind: 'web-code',
      filename: 'modern-color-fn.css',
      language: 'CSS3',
      codeLines: [
        ':root { color-scheme: light dark; }',
        '.status-badge {',
        '  color: #1B5E20;',
        '  border: 1px solid currentColor;',
        '  background: color-mix(in srgb, currentColor 12%, transparent);',
        '}',
      ],
      previewTitle: 'Derived Tints From One Color',
      previewLines: [
        'Badge automatically blends 12% translucent green wash behind border',
        'Changing color: #B45309 switches text, border & fill at once',
      ],
      previewAccent: 'Pair color-mix() + currentColor to generate instant semantic alert badges.',
      caption: 'Figure 2.29: Dynamic tint generation using currentColor and color-mix().',
    },
  }),
  makeWebSlide({
    code: '2.30',
    title: 'Backgrounds, Layering, cover/contain, Gradients & Clip-Text Effects',
    body: [
      'CSS `background` packs tremendous visual power: solid fills, multi-stop **linear/radial/conic gradients**, hero backdrop photos (`background-size: cover; background-position: center;`), and dark scrim overlays stacked cleanly in comma-separated layers!',
      'Notice the comma order: the **FIRST layer listed paints ON TOP** (`linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.7)), url(hero.jpg)`), ensuring crisp readable white hero headlines over busy photographs!',
    ],
    bullets: [
      '`cover` vs `contain`: `cover` fills the box edge-to-edge (cropping excess edges); `contain` fits the entire image inside (zero crop, may letterbox).',
      'Hero Readability Scrim: ALWAYS layer a dark translucent gradient on top of hero photos before placing white text!',
      '`background-clip: text; color: transparent;`: Paints lush green gradients cleanly inside large display `<h1>` typography!',
    ],
    notes:
      'Avoid `background-attachment: fixed;` (parallax) on mobile Safari/Android—mobile browsers either disable it for battery performance or stutter horribly during touch scrolling!\n\nAlso remember: informative photos belong in semantic HTML `<img alt="...">`, while purely decorative textures belong in CSS `background-image`.',
    visual: {
      kind: 'web-code',
      filename: 'backgrounds-gradients.css',
      language: 'CSS3',
      codeLines: [
        '.hero-photo {',
        '  background-image:',
        '    linear-gradient(135deg, rgba(13, 40, 24, 0.82), rgba(46, 125, 50, 0.55)),',
        '    url("/images/campus.webp");',
        '  background-size: cover;',
        '  background-position: center;',
        '}',
      ],
      previewTitle: 'Layered Hero Scrim',
      previewLines: [
        'Gradient layer #1 sits ABOVE photo layer #2 cleanly',
        'White hero text maintains > 7:1 contrast over bright photos',
      ],
      previewAccent: 'Comma-listed backgrounds stack top-to-bottom; first listed renders on top.',
      caption: 'Figure 2.30: Multi-layer background scrims, sizing, and gradient fills.',
    },
  }),
  makeWebSlide({
    code: '2.31',
    title: 'Responsive Media Framing: object-fit, object-position & aspect-ratio',
    body: [
      'In Module I we rendered crisp `<img src>` photos; now CSS keeps those images proportional across wildly different card shapes without squishing faces! Putting `width: 100%; height: 220px;` alone stretches photos horribly unless paired with **`object-fit: cover`**.',
      'Even better: instead of hardcoding `height: 220px`, declare **`aspect-ratio: 16 / 9; width: 100%; object-fit: cover; object-position: top;`** so video thumbnails and portrait headshots scale fluidly while keeping faces centered!',
    ],
    bullets: [
      '`object-fit: cover;`: Crops edges neatly inside `aspect-ratio` containers—zero stretched portraits!',
      '`object-position: 50% 20%;`: Prevents cropping off the top of instructors’ heads in square/landscape avatar frames.',
      '`aspect-ratio: 16 / 9;` (or `4 / 3`, `1 / 1`): Reserves exact responsive geometry BEFORE images finish loading—eliminating layout shift!',
    ],
    notes:
      'For product photos inside an e-commerce store where users MUST see the entire shoe or laptop without cropping off edges, swap `object-fit: cover` for **`object-fit: contain`** on a subtle `#F8FAF9` card backdrop!\n\nUse `cover` for lifestyle/editorial photos and `contain` for strict product shots or brand logos.',
    visual: {
      kind: 'web-code',
      filename: 'media-framing.css',
      language: 'CSS3',
      codeLines: [
        '.instructor-avatar {',
        '  width: 100%;',
        '  aspect-ratio: 1 / 1;',
        '  object-fit: cover;',
        '  object-position: center 20%; /* Keeps head in frame! */',
        '  border-radius: 0.75rem;',
        '}',
      ],
      previewTitle: 'Zero-Distortion Media Cards',
      previewLines: [
        'Square frame locks 1:1 ratio cleanly across mobile & desktop',
        'object-position shifts focus upward to protect portrait faces',
      ],
      previewAccent: 'Pair aspect-ratio + object-fit: cover to banish squished images forever.',
      caption: 'Figure 2.31: Framing photos cleanly with aspect-ratio, object-fit, and object-position.',
    },
  }),
  makeWebSlide({
    code: '2.32',
    title: 'CSS Typography Foundations: System Stacks, @font-face & Variable Fonts',
    body: [
      'Great typography does 80% of the heavy lifting in visual design. Start every project by picking either a zero-latency **System UI stack** (`system-ui, -apple-system, sans-serif`) or 1–2 paired **Webfonts** loaded cleanly via `@font-face` (`woff2` format) and **`font-display: swap`**.',
      'Better yet, modern **Variable Fonts** bundle an entire weight spectrum (`100–900`) into **one compact `.woff2` file** instead of downloading 6 separate Bold/Medium/Light files!',
    ],
    bullets: [
      '`font-display: swap;`: Displays fallback system text immediately so visitors read instantly instead of staring at invisible blank text (`FOIT`) on 3G data!',
      'Fallback Stack Discipline: ALWAYS end `font-family` with a generic family keyword (`sans-serif`, `serif`, `monospace`).',
      'Quote Multi-Word Names: Wrap names containing spaces in quotes (`"Plus Jakarta Sans", system-ui, sans-serif`).',
    ],
    notes:
      'Keep your page fast by sticking strictly to **WOFF2** font files (supported by 98%+ browsers with tight Brotli compression—skip bloated `.ttf` or `.eot` legacy files) and limiting webfont families to **at most 2** (e.g., Display Heading + UI Sans or Monospace)!',
    visual: {
      kind: 'web-code',
      filename: 'typography-load.css',
      language: 'CSS3',
      codeLines: [
        '@font-face {',
        '  font-family: "Plus Jakarta Sans";',
        '  src: url("/fonts/jakarta-variable.woff2") format("woff2");',
        '  font-weight: 400 800;',
        '  font-display: swap;',
        '}',
        'body { font-family: "Plus Jakarta Sans", system-ui, -apple-system, sans-serif; }',
      ],
      previewTitle: 'Zero-Blank Text Boot',
      previewLines: [
        'font-display: swap shows instant text on first paint',
        'Single variable WOFF2 serves weights 400 through 800 smoothly',
      ],
      previewAccent: 'Always include font-display: swap and a system fallback stack.',
      caption: 'Figure 2.32: Loading variable WOFF2 webfonts reliably with @font-face and swap.',
    },
  }),
  makeWebSlide({
    code: '2.33',
    title: 'Precision Reading Rhythm: line-height, letter-spacing & Typographic Measure',
    body: [
      'Selecting a handsome font fails immediately if text lines collide vertically or stretch 140 characters wide across a monitor. Master the three rhythm dials: **unitless `line-height`**, **`letter-spacing`**, and **measure (`max-width: 65ch`)**.',
      'Crucially, **ALWAYS write `line-height` unitless** (`line-height: 1.6;`—NEVER `1.6rem` or `24px`!). Unitless values scale proportionally whenever child headings or quotes change size; fixed units crush `36px` headings onto `24px` line boxes!',
    ],
    bullets: [
      'Body Copy Rule: `1rem` (`16px`), unitless `line-height: 1.5` to `1.65`, and comfortable `max-width: 60ch–70ch`.',
      'Display Headings Rule: Tighter `line-height: 1.1` to `1.2` and slightly negative tracking (`letter-spacing: -0.025em;`) keep bold headlines compact.',
      'Uppercase Eyebrows/Labels: Add positive tracking (`letter-spacing: 0.08em; text-transform: uppercase; font-size: 0.75rem;`) so small caps breathe!',
    ],
    notes:
      'Think of why tight tracking helps huge headings while positive tracking helps tiny uppercase tags: human eyes naturally expect tighter gaps between massive `48px` letters and wider air between tiny `11px` all-caps letters!\n\nBalancing these three proportions transforms amateur text into editorial magazine quality.',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'Editorial Typography Proportions',
      outputBadge: 'Type Scale',
      dialogFields: [
        { label: 'Hero Headings (h1-h2)', value: 'line-height: 1.15 | letter-spacing: -0.025em' },
        { label: 'Body Paragraphs', value: 'font-size: >=1rem | line-height: 1.6 | max-width: 65ch' },
        { label: 'Uppercase Labels', value: 'font-size: 0.75rem | letter-spacing: 0.08em' },
        { label: 'Unitless Rule', value: 'Always line-height: 1.6 (never fixed px/rem!)' },
      ],
      caption: 'Figure 2.33: Tuning line-height, tracking, and measure across hierarchy tiers.',
    },
  }),
  makeWebSlide({
    code: '2.34',
    title: 'Modern CSS Text Polish: text-wrap: balance, line-clamp, tabular-nums & Contrast',
    body: [
      'Modern CSS3 adds four tiny properties that immediately elevate visual polish: **`text-wrap: balance;`** stops awkward single-word "orphans" dangling alone on the last line of headings, and **`font-variant-numeric: tabular-nums;`** aligns prices, timers, and table numbers cleanly in vertical columns!',
      'Meanwhile, always verify **WCAG Contrast Ratios** between text and surface: at least **`4.5:1`** for normal body copy (`AA`), and **`3:1`** for bold large headings (`>= 24px`) and UI borders!',
    ],
    bullets: [
      '`text-wrap: balance;` (headings) & `text-wrap: pretty;` (paragraphs): Evenly distributes line lengths automatically.',
      'Multi-Line Card Truncation: `-webkit-line-clamp: 3; display: -webkit-box; -webkit-box-orient: vertical; overflow: hidden;` trims uniform card summaries cleanly.',
      '`overflow-wrap: anywhere;` / `word-break: break-word;`: Prevents long unspaced URLs (`https://...`) from shattering mobile cards horizontally!',
    ],
    notes:
      'Pay special attention to `tabular-nums` whenever displaying course slide counters (`01 / 80`), live timers, or `₦45,000` invoice tables! Without `tabular-nums`, `1` is narrower than `8`, causing countdown clocks to jiggle sideways left-to-right every single second.\n\nAnd keep Chrome DevTools **Color Picker Contrast Checker** open on muted caption text to verify `>= 4.5:1` AA compliance!',
    visual: {
      kind: 'web-code',
      filename: 'modern-type-polish.css',
      language: 'CSS3',
      codeLines: [
        'h1, h2, h3 { text-wrap: balance; }',
        'p { text-wrap: pretty; overflow-wrap: anywhere; }',
        '.price-cell, .timer { font-variant-numeric: tabular-nums; }',
        '.card-excerpt {',
        '  display: -webkit-box;',
        '  -webkit-line-clamp: 2;',
        '  -webkit-box-orient: vertical;',
        '  overflow: hidden;',
        '}',
      ],
      previewTitle: 'Crisp Typographic Finishes',
      previewLines: [
        'Headings wrap evenly across lines without lonely orphan words',
        'Prices & timers align vertically cleanly with tabular-nums',
      ],
      previewAccent: 'Verify normal text achieves >= 4.5:1 contrast against its surface (WCAG AA).',
      caption: 'Figure 2.34: text-wrap balance, tabular-nums, line clamping, and contrast rules.',
    },
  }),
  makeWebSlide({
    code: '2.35',
    title: 'CSS Resets vs Preflight: Building a Clean Modern Cross-Browser Baseline',
    body: [
      'Every browser ships its own quirky User-Agent stylesheet (`margin: 8px` on `<body>`, huge list padding, inconsistent button borders, `display: inline` on `<img>`). Starting without a **Modern CSS Reset** leaves subtle spacing bugs across Chrome, Safari, and Firefox.',
      'Rather than heavy 2005 resets that wipe useful defaults brutally, modern CSS uses a sleek ~30-line baseline: `border-box`, zero default body margin, responsive `img { display: block; max-width: 100%; }`, inherited form fonts, and balanced headings.',
    ],
    bullets: [
      '`img, picture, video, svg { display: block; max-width: 100%; }`: Eliminates the infamous `4px` mysterious whitespace gap underneath inline `<img>` elements!',
      '`body { min-height: 100svh; line-height: 1.5; -webkit-font-smoothing: antialiased; }`: Crisp typography & full-height layout.',
      '`input, button, textarea, select { font: inherit; }`: Forces form widgets to match your page typography effortlessly.',
    ],
    notes:
      'Have you ever placed an `<img>` inside a border card and noticed a weird `4px` gap right underneath the image? That happens because `<img>` defaults to `display: inline`, leaving space below for lowercase letter descenders (`g`, `y`, `p`)!\n\nAdding `img { display: block; }` inside your reset removes that mysterious gap forever.',
    visual: {
      kind: 'web-code',
      filename: 'modern-reset.css',
      language: 'CSS3',
      codeLines: [
        '*, *::before, *::after { box-sizing: border-box; }',
        '* { margin: 0; }',
        'body { line-height: 1.6; min-height: 100svh; }',
        'img, picture, video, canvas, svg { display: block; max-width: 100%; }',
        'input, button, textarea, select { font: inherit; }',
        'p, h1, h2, h3, h4 { overflow-wrap: break-word; }',
      ],
      previewTitle: 'Production Modern Reset',
      previewLines: [
        'Eliminates inline <img> descender gaps & browser margin quirks',
        'Forces crisp inherited typography on buttons and inputs',
      ],
      previewAccent: 'Wrap resets inside @layer base { ... } so component styles override cleanly.',
      caption: 'Figure 2.35: Minimal, production-ready Modern CSS3 Reset baseline.',
    },
  }),
  makeWebSlide({
    code: '2.36',
    title: 'Exact CSS Specificity Drill: Solving Real Selector Collisions',
    body: [
      'Knowing specificity formulas conceptually is good—tracing tricky real-world collisions in 5 seconds makes you unstoppable in production and exams! Compare selectors column-by-column strictly from left (`A: IDs`) to right (`C: Elements`).',
      'Watch closely when **`:not(...)`**, **`:is(...)`**, and **`:has(...)`** appear: unlike `:where(...)` (always `0`), `:not()`, `:is()`, and `:has()` adopt the **highest specificity among their inside arguments**!',
    ],
    bullets: [
      'Example A: `#nav li a` -> `(1, 0, 2)` BEATS `.header .nav .menu .item .link` -> `(0, 5, 0)`!',
      'Example B: `ul#list > li.active` -> `(1, 1, 2)` vs `ul#list > li:not(.muted)` -> ALSO `(1, 1, 2)` (so later rule in CSS wins!).',
      'Example C: `.card:is(#featured, .promo)` takes `#featured`’s weight -> `(1, 1, 0)` even when matching `.promo`!',
    ],
    notes:
      'Practice spotting that `:is()` specificity surprise! Writing `:is(#sidebar, .card) a` elevates *every* `.card a` match to `(1, 0, 1)` because `#sidebar` sits inside the `:is()` list.\n\nSwap `:is()` for `:where()` whenever you intentionally want zero added weight!',
    visual: {
      kind: 'web-cascade',
      rules: [
        { selector: '.card:is(#hero, .promo) h3', specificity: '(1, 1, 1)', wins: true, detail: ':is() adopts heaviest arg #hero!' },
        { selector: 'main section .card.promo h3', specificity: '(0, 2, 3)', wins: false, detail: '0 IDs loses to (1,1,1)' },
        { selector: ':where(#hero, .promo) h3', specificity: '(0, 0, 1)', wins: false, detail: ':where() strips weight to 0' },
      ],
      caption: 'Figure 2.36: Tracing specificity weights across :is(), :where(), and :not().',
    },
  }),
  makeWebSlide({
    code: '2.37',
    title: 'Deep Dive: CSS Counters (counter-reset / counter-increment) for Auto-Numbering',
    body: [
      'Legal terms, multi-step academy syllabi, and printed manuals often require crisp hierarchical numbering like **`1.1`**, **`1.2`**, **`2.1`**—or stylized circled step numbers—without hardcoding numbers manually in HTML every time you reorder a section!',
      'CSS **Counters** solve this natively in three lines: initialize on the parent (`counter-reset: step;`), increment per item (`counter-increment: step;`), and display via `::before { content: counter(step); }`!',
    ],
    bullets: [
      'Nested Hierarchical Numbering: `counters(section, ".")` renders `1`, `1.1`, `1.2`, `2.1` automatically across nested lists!',
      'Zero Re-Numbering Maintenance: Insert a new lesson at position 2 and every subsequent slide renumbers itself instantaneously.',
      'Accessibility Note: Purely visual counters belong to decorative steps; keep critical numbered lists inside semantic `<ol>`.',
    ],
    notes:
      'Notice the singular vs plural distinction: **`counter(name)`** prints one flat counter (`1, 2, 3`), whereas **`counters(name, ".")`** joins all nested counters of that same name separated by dots (`1.1`, `1.2.1`)—making technical documentation outlines effortless!',
    visual: {
      kind: 'web-code',
      filename: 'css-counters.css',
      language: 'CSS3',
      codeLines: [
        '.syllabus-steps { counter-reset: module-step; }',
        '.syllabus-step { counter-increment: module-step; }',
        '.syllabus-step::before {',
        '  content: "Step " counter(module-step, decimal-leading-zero);',
        '  color: #2E7D32;',
        '  font-weight: 700;',
        '}',
      ],
      previewTitle: 'Automatic Step Numbering',
      previewLines: [
        'Renders Step 01, Step 02, Step 03 automatically',
        'Reordering HTML cards updates step badges with zero edits',
      ],
      previewAccent: 'Use decimal-leading-zero inside counter() for crisp 01, 02 formatting.',
      caption: 'Figure 2.37: Auto-generating formatted step labels with CSS Counters.',
    },
  }),
  makeWebSlide({
    code: '2.38',
    title: 'Styling Ordered & Unordered Lists Cleanly: list-style & ::marker',
    body: [
      'Lists power navigation menus, feature checklists, and step guides. Know how to strip bullet styles safely on navigation (`list-style: none; padding-inline-start: 0;`)—and how to style crisp Intech-green custom markers on real editorial lists!',
      'Watch out for a subtle screen-reader quirk in **VoiceOver on Safari**: setting `list-style: none` removes list semantics in Safari’s accessibility tree! Fix this cleanly with **`role="list"`** on `<ul class="nav-list">` whenever you suppress markers.',
    ],
    bullets: [
      '`list-style-position: outside;` (default) aligns wrapped lines cleanly beneath text rather than crashing under the bullet!',
      '`li::marker`: Style color, size, or custom emoji/symbol (`content: "✓ "; color: #2E7D32;`) cleanly without broken floats!',
      'Horizontal Nav Reset: Combine `list-style: none; padding: 0; margin: 0;` + `display: flex; gap: 1.5rem;`.',
    ],
    notes:
      'Remember that clean Safari fix: `<ul role="list" class="clean-list">` gives you the best of both worlds—visual freedom without bullet dots AND preserved *"List, 5 items"* orientation for blind VoiceOver users on iPhone and Mac!',
    visual: {
      kind: 'web-code',
      filename: 'list-styling.css',
      language: 'CSS3',
      codeLines: [
        '/* Editorial checkmark list using ::marker */',
        '.feature-list li::marker {',
        '  content: "✓  ";',
        '  color: #2E7D32;',
        '  font-weight: 800;',
        '}',
        '.feature-list li + li { margin-top: 0.5rem; }',
      ],
      previewTitle: 'Clean Aligned Checklists',
      previewLines: [
        'Green ✓ marker aligns cleanly outside wrapped multi-line bullets',
        'Zero floating icon hacks or span spacing bugs',
      ],
      previewAccent: 'Add role="list" on <ul> when hiding markers via list-style: none for Safari a11y.',
      caption: 'Figure 2.38: Customizing list bullets with ::marker and Safari list preservation.',
    },
  }),
  makeWebSlide({
    code: '2.39',
    title: 'Styling Accessible HTML5 Data Tables: border-collapse, Zebra Stripes & Sticky Headers',
    body: [
      'Default HTML `<table>` markup looks cramped and boxy until CSS brings clarity. Start every data table with **`border-collapse: collapse; width: 100%;`**, generous cell padding (`0.75rem 1rem`), subtle horizontal borders (`border-bottom`), and `text-align: left` on text vs `right` + `tabular-nums` on numbers.',
      'For tall multi-row spreadsheets or student scoreboards, adding **`position: sticky; top: 0;`** directly onto `thead th` pins column headers cleanly while scrolling!',
    ],
    bullets: [
      '`border-collapse: collapse;` vs `separate`: `collapse` merges neighboring borders cleanly into crisp 1px hairlines (`separate` requires `border-spacing` for rounded outer corners!).',
      '`tbody tr:hover`: Highlights the hovered row cleanly (`#E8F5E9`) so wide rows are effortless to trace across!',
      '`caption-side: bottom;` (or `top`): Positions the accessible `<caption>` cleanly above or below the table.',
    ],
    notes:
      'Want rounded corners around your entire styled `<table>`? Notice a classic CSS catch: **`border-radius` does NOT work on `<table>` when `border-collapse: collapse` is active!**\n\nPut `border-radius` + `overflow: hidden` onto the outer `.table-scroll` wrapper div instead—looks crisp and preserves `border-collapse: collapse`!',
    visual: {
      kind: 'web-code',
      filename: 'table-theme.css',
      language: 'CSS3',
      codeLines: [
        '.data-table { width: 100%; border-collapse: collapse; }',
        '.data-table th, .data-table td { padding: 0.75rem 1rem; border-bottom: 1px solid #E2E8F0; }',
        '.data-table thead th { position: sticky; top: 0; background: #1B5E20; color: #FFFFFF; }',
        '.data-table tbody tr:nth-child(even) { background: #F8FAF9; }',
        '.data-table td.num { text-align: right; font-variant-numeric: tabular-nums; }',
      ],
      previewTitle: 'Ledger-Grade Data Table',
      previewLines: [
        'Sticky green header stays pinned while scanning 50+ student rows',
        'Numeric tuition & scores align cleanly down the decimal point',
      ],
      previewAccent: 'Put border-radius on the outer .table-scroll wrapper rather than collapsed <table>.',
      caption: 'Figure 2.39: Styling high-readability responsive tables with sticky headers.',
    },
  }),
  makeWebSlide({
    code: '2.40',
    title: 'Styling Forms Cleanly: Inputs, Focus Rings, accent-color & Disabled States',
    body: [
      'Ugly mismatched browser defaults hurt user trust on signup and checkout forms. Cleanly unify `<input>`, `<select>`, and `<textarea>` with consistent height (`min-height: 44px` for mobile thumbs!), `border-radius`, crisp borders, and clear `:focus-visible` green halos.',
      'And forget building fragile fake checkbox `<div>` hacks for simple toggles: **`accent-color: #2E7D32;`** automatically recolors native checkboxes, radio buttons, range sliders, and `<progress>` bars to Intech Green in ONE line!',
    ],
    bullets: [
      '`min-height: 44px;` + `font-size: max(1rem, 16px);`: Prevents frustrating iOS Safari auto-zoom when tapping inside form fields!',
      '`accent-color`: Recolors native controls instantaneously while preserving 100% keyboard & screen-reader behavior.',
      '`::placeholder`: Keep contrast readable (`>= 4.5:1` if important) and `caret-color: #2E7D32;` matches cursor blink to brand color!',
    ],
    notes:
      'Remember that **`16px` mobile input rule** forever! On iPhones/iPads, tapping any `<input>` or `<select>` styled with `14px` or `12px` font forces iOS Safari to zoom the entire webpage inward violently—forcing users to pinch back out!\n\nKeeping inputs at `1rem` (`16px`) eliminates iOS zoom completely.',
    visual: {
      kind: 'web-code',
      filename: 'forms-polish.css',
      language: 'CSS3',
      codeLines: [
        ':root { accent-color: #2E7D32; }',
        'input, select, textarea {',
        '  width: 100%; min-height: 44px;',
        '  font-size: 1rem; /* Stops iOS auto-zoom! */',
        '  padding: 0.625rem 0.875rem;',
        '  border: 1px solid #CBD5E1; border-radius: 0.5rem;',
        '  caret-color: #2E7D32;',
        '}',
        'input:focus-visible { outline: 2px solid #2E7D32; border-color: #2E7D32; }',
      ],
      previewTitle: 'Mobile-Friendly Native Forms',
      previewLines: [
        '44px tap height + 16px font stops iPhone zoom jumps',
        'accent-color brands checkboxes, radios & sliders instantly',
      ],
      previewAccent: 'Always keep form input font-size >= 16px (1rem) to avoid iOS viewport zoom.',
      caption: 'Figure 2.40: Production form styling with accent-color and 16px mobile safety.',
    },
  }),
  makeWebSlide({
    code: '2.41',
    title: 'Button System Engineering: Primary, Secondary, Ghost & Interactive Feedback',
    body: [
      'Buttons drive every conversion on a page. A coherent **Button Hierarchy** clearly signals one primary action (solid `#2E7D32`), secondary options (clean outline), and subtle ghost links—all sharing consistent alignment (`inline-flex; align-items: center; gap: 0.5rem;`).',
      'Always include `cursor: pointer;` on buttons (many browsers show an arrow cursor by default on `<button>`!), `user-select: none;`, and disabled styling (`:disabled { opacity: 0.55; cursor: not-allowed; }`).',
    ],
    bullets: [
      'Base `.btn` + Modifier `.btn--primary`: Share layout/padding in `.btn`, swap only colors in `.btn--primary` vs `.btn--outline`.',
      'Minimum Tap Target: Keep buttons at least **`44px` tall** (`min-height: 2.75rem`) on touch devices.',
      'Text Wrapping Safety: Allow `white-space: normal; text-align: center;` on narrow mobile screens instead of `white-space: nowrap` overflowing!',
    ],
    notes:
      'Think about alignment when pairing an SVG icon beside button text: wrapping `<button>` in `display: inline-flex; align-items: center; justify-content: center; gap: 0.5rem;` centers icon + label on a crisp optical baseline effortlessly!\n\nAnd remember to set `flex-shrink: 0` on the `<svg>` icon so long button labels on narrow phones never squish the icon into a flat oval.',
    visual: {
      kind: 'web-code',
      filename: 'buttons.css',
      language: 'CSS3',
      codeLines: [
        '.btn {',
        '  display: inline-flex; align-items: center; justify-content: center; gap: 0.5rem;',
        '  min-height: 44px; padding: 0.625rem 1.25rem;',
        '  border-radius: 0.625rem; font-weight: 600; cursor: pointer;',
        '  border: 1.5px solid transparent; transition: background-color 150ms, transform 100ms;',
        '}',
        '.btn--primary { background: #2E7D32; color: #FFFFFF; }',
        '.btn--primary:hover { background: #1B5E20; }',
      ],
      previewTitle: 'Accessible Action Hierarchy',
      previewLines: [
        'Primary CTA stands out boldly in solid Intech Green',
        '44px tap target + crisp inline-flex icon alignment',
      ],
      previewAccent: 'Share geometry in .btn base class and vary colors cleanly in modifiers.',
      caption: 'Figure 2.41: Engineering a scalable multi-variant CSS3 button system.',
    },
  }),
  makeWebSlide({
    code: '2.42',
    title: 'Multi-Stop & Conic Gradients: Building Live Progress Rings & Ambient Glows',
    body: [
      'Beyond soft diagonal hero washes, CSS supports three gradient engines: **`linear-gradient()`** (straight lines), **`radial-gradient()`** (circular spotlights & ambient orbs), and **`conic-gradient()`** (sweeping clockwise around a center clock face!).',
      'Combining **`conic-gradient(#2E7D32 calc(var(--pct) * 1%), #E2E8F0 0)`** with a centered inner circle masks out a **pure-CSS circular progress donut ring** in 6 lines with zero SVG path math!',
    ],
    bullets: [
      'Hard Color Stops: Placing two stops at the same percentage (`#2E7D32 50%, #F1F5F9 50%`) draws razor-sharp striped progress bars or diagonal dividers!',
      'Conic Progress Ring: Ideal for student completion percentages (`75%`) driven by one `--pct` CSS variable.',
      'Smooth Ambient Glow: `radial-gradient(circle at 80% 20%, rgba(102,187,106,0.18), transparent 60%)` adds clean depth behind hero cards.',
    ],
    notes:
      'Notice a small color-blending detail in `linear-gradient`: fading from `#2E7D32` to `transparent` actually fades toward `rgba(0,0,0,0)` (muddy dark grey midpoints!).\n\nIn modern CSS, write `linear-gradient(in oklch, #2E7D32, transparent)` or match RGB transparency (`rgba(46,125,50,0)`) so mid-tones stay vivid and clean!',
    visual: {
      kind: 'web-code',
      filename: 'gradients-advanced.css',
      language: 'CSS3',
      codeLines: [
        '/* Pure-CSS Donut Progress Ring driven by --pct (0-100) */',
        '.progress-ring {',
        '  width: 96px; aspect-ratio: 1; border-radius: 50%;',
        '  background: conic-gradient(#2E7D32 calc(var(--pct, 75) * 1%), #E2E8F0 0);',
        '  display: grid; place-items: center;',
        '}',
        '.progress-ring::after {',
        '  content: attr(data-label); width: 76%; aspect-ratio: 1;',
        '  border-radius: 50%; background: #FFFFFF; display: grid; place-items: center;',
        '}',
      ],
      previewTitle: 'Conic Progress Gauge',
      previewLines: [
        'Sweeps 75% Intech green clockwise from 12-o-clock',
        'Inner ::after cap punches clean donut hole displaying "75%"',
      ],
      previewAccent: 'Use conic-gradient for pie charts, color wheels, and progress rings.',
      caption: 'Figure 2.42: Creating progress rings and ambient gradients in pure CSS3.',
    },
  }),
  makeWebSlide({
    code: '2.43',
    title: 'Padding Deep Dive: Inner Breathing Room, Clickable Surface & Optical Alignment',
    body: [
      'Where `margin` pushes neighbors away outside a box, **`padding`** cushions text and controls comfortably *inside* the box’s borders and background fill. Generous inner card padding (`1.25rem` to `2rem`) immediately separates clean SaaS interfaces from cramped 2008 templates.',
      'Notice **Optical Asymmetric Button Padding**: rectangular horizontal buttons almost always look balanced when **horizontal `padding-inline` is ~2× vertical `padding-block`** (`padding: 0.65rem 1.35rem;`)!',
    ],
    bullets: [
      'Card Breathing Room: Never let body text touch a card border closer than `1rem` (`16px`) on mobile or `1.5rem` (`24px`) on desktop.',
      'No Negative Padding: Unlike `margin: -12px`, `padding` can NEVER be negative—negative values are silently ignored by CSS.',
      'Clickable Cushion: Putting padding on an `<a>` link *inside* a navbar (`nav a { padding: 0.75rem 1rem; }`) instead of its `<li>` parent dramatically enlarges the clickable hit zone!',
    ],
    notes:
      'Inspect any navbar item you build: hover your mouse slightly above or to the left of a link word. Does the cursor turn into a hand (`pointer`) cleanly across the whole pill box, or ONLY directly on top of the letters?\n\nPutting `padding` directly on the `<a>` element makes navigation effortless for mouse and mobile thumb users!',
    visual: {
      kind: 'web-boxmodel',
      contentLabel: 'Nav Link Text',
      padding: '12px 20px (100% Clickable!)',
      border: '1px solid #C8E6C9',
      margin: '4px (Non-clickable gap)',
      boxSizing: 'border-box',
      caption: 'Figure 2.43: Expanding interactive hit targets safely using link padding.',
    },
  }),
  makeWebSlide({
    code: '2.44',
    title: 'CSS Border Styles, Individual Sides, Logical Borders & border-image',
    body: [
      'Borders do far more than outline gray boxes. Styling **one logical edge** (`border-inline-start: 4px solid #2E7D32;`) creates clean editorial pull-quotes, active sidebar indicators, and mentor callout banners in one single line.',
      'Explore all border styles (`solid`, `dashed`, `dotted`, `double`), and notice **`border-color: transparent`** tricks that keep layout sizes identical across active and inactive tab borders.',
    ],
    bullets: [
      'Callout Accent Stripe: `border-inline-start: 4px solid #2E7D32; background: #F0FDF4; padding: 1rem 1.25rem;` flips cleanly in RTL too!',
      'Active Navigation Tab: `border-block-end: 2px solid transparent;` at rest -> `border-block-end-color: #2E7D32;` when active!',
      'Dashed Dropzones: `border: 2px dashed #94A3B8;` visually signals drag-and-drop upload targets intuitively.',
    ],
    notes:
      'Think about active tab underlines: beginners often add `border-bottom: 2px solid green` *only* on `.tab.active`, which bumps the active tab `2px` higher than inactive neighbors!\n\nAlways declare `border-bottom: 2px solid transparent` on `.tab` base rules and change ONLY `border-bottom-color` on `.active`.',
    visual: {
      kind: 'web-code',
      filename: 'logical-borders.css',
      language: 'CSS3',
      codeLines: [
        '.mentor-callout {',
        '  border-inline-start: 4px solid #2E7D32;',
        '  background-color: #F0FDF4;',
        '  padding: 1rem 1.25rem;',
        '  border-radius: 0 0.5rem 0.5rem 0;',
        '}',
        '.tab { border-block-end: 2px solid transparent; }',
        '.tab[aria-selected="true"] { border-block-end-color: #2E7D32; }',
      ],
      previewTitle: 'Crisp Accent Stripes & Tabs',
      previewLines: [
        '4px green inline-start accent frames Instructor Notes cleanly',
        'Tab underlines switch color with zero 2px vertical jump',
      ],
      previewAccent: 'Use transparent borders at rest whenever active states toggle borders.',
      caption: 'Figure 2.44: Logical accent borders and jitter-free tab underlines.',
    },
  }),
  makeWebSlide({
    code: '2.45',
    title: 'CSS Shadows & SVG Filter Drop-Shadows: Knowing drop-shadow() vs box-shadow',
    body: [
      'Ever tried adding a `box-shadow` onto a transparent `.png` logo or a jagged `<svg>` star—only to get an ugly rectangular shadow around the invisible bounding box? That is why CSS offers **`filter: drop-shadow(...)`**!',
      '**`box-shadow`** always traces the rectangular CSS box (respecting `border-radius`), whereas **`filter: drop-shadow(0 8px 16px rgba(0,0,0,0.2))`** traces the **actual non-transparent pixel alpha outline**—even around irregular speech bubbles with pointer triangles!',
    ],
    bullets: [
      '`box-shadow`: Supports `spread-radius` and `inset` (use on cards, buttons, inputs, modals).',
      '`filter: drop-shadow()`: NO spread radius and NO `inset`—hugs irregular SVGs, transparent PNG cutouts, and `clip-path` polygons tightly!',
      'Tooltip Arrow Win: Putting `drop-shadow` on a popover container with a `::before` arrow triangle creates one seamless shadow around both body AND triangle!',
    ],
    notes:
      'Think of a speech-bubble tooltip or cut-out transparent PNG instructor photo: `box-shadow` draws a dead square behind the PNG canvas, while `filter: drop-shadow(...)` wraps snugly around the person’s shoulders and head!',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'box-shadow vs filter: drop-shadow()',
      outputBadge: 'Shadow Shape',
      dialogFields: [
        { label: 'box-shadow', value: 'Traces rectangle (+ border-radius), supports inset & spread' },
        { label: 'filter: drop-shadow()', value: 'Traces alpha pixels (PNG cutouts, SVG paths, tooltips)' },
        { label: 'Card & Button Choice', value: 'box-shadow (faster, supports hairline spread)' },
        { label: 'Cutout / Badge Choice', value: 'filter: drop-shadow() hugs true silhouette cleanly' },
      ],
      caption: 'Figure 2.45: Selecting box-shadow vs filter: drop-shadow() for cards and cutouts.',
    },
  }),
  makeWebSlide({
    code: '2.46',
    title: 'CSS Units in Action: Building a Cohesive Spacing & Type Scale (4px / 8px Grid)',
    body: [
      'Randomly guessing `padding: 13px`, `margin: 19px`, and `gap: 27px` leaves layouts looking subtly off-balance. Great design systems follow a disciplined **4px / 8px Modular Spacing Scale** expressed cleanly in **`rem`**.',
      'Defining `--space-1` (`0.25rem` = 4px) through `--space-12` (`3rem` = 48px) inside `:root` ensures buttons, cards, section gaps, and grid gutters align harmoniously across every screen.',
    ],
    bullets: [
      'Micro Tight (`4px–8px`): `0.25rem` / `0.5rem` between icon + text, label + input.',
      'Component (`12px–24px`): `0.75rem` / `1rem` / `1.5rem` inside cards, modals, and grid gaps.',
      'Macro Layout (`48px–96px`): `3rem` / `4rem` / `6rem` between major homepage landing bands.',
    ],
    notes:
      'Notice how fast frontend collaboration becomes once your spacing tokens are standardized: instead of debating `17px` vs `22px`, every card picks `--space-6` (`24px`) and every section band uses `--space-16` (`64px`) automatically!',
    visual: {
      kind: 'web-code',
      filename: 'spacing-scale.css',
      language: 'CSS3',
      codeLines: [
        ':root {',
        '  --space-2: 0.5rem;   /* 8px  */',
        '  --space-4: 1rem;     /* 16px */',
        '  --space-6: 1.5rem;   /* 24px */',
        '  --space-8: 2rem;     /* 32px */',
        '  --space-16: 4rem;    /* 64px */',
        '}',
        '.course-grid { display: grid; gap: var(--space-6); padding-block: var(--space-16); }',
      ],
      previewTitle: 'Harmonious 8px Rhythm',
      previewLines: [
        'Every padding, gap & band aligns cleanly on multiples of 8px',
        'Scales smoothly if user increases root browser font size',
      ],
      previewAccent: 'Restrict padding/margin choices to a clean 4px/8px rem scale.',
      caption: 'Figure 2.46: Standardizing layout spacing using a modular rem token scale.',
    },
  }),
  makeWebSlide({
    code: '2.47',
    title: 'Dynamic Line Units: ch, ex, cap & lh (Line-Height Units)',
    body: [
      'Beyond `rem` and `%`, CSS3 offers ultra-precise typographic units tied directly to font metrics: **`ch`** (width of the `"0"` glyph), **`cap`** (height of capital letters), and the new **`lh`** (**Line Height unit**)!',
      'Ever needed to align a small bullet icon or checkbox perfectly vertically beside the **first line** of a multi-line paragraph? `margin-top: calc((1lh - 16px) / 2);` centers a `16px` icon mathematically on line #1 automatically!',
    ],
    bullets: [
      '`max-width: 65ch;`: Ideal column width for paragraphs regardless of whether the font size is `16px` or `19px`!',
      '`min-height: 5lh;`: Makes a `<textarea>` visibly fit exactly 5 lines of text cleanly!',
      '`padding-block: 0.75lh;`: Creates editorial paragraph spacing strictly proportional to line height.',
    ],
    notes:
      'Notice how **`ch`** also shines on monospace OTP codes or verification IDs: an input holding a 6-digit code (`123456`) given `width: 9ch; letter-spacing: 0.25ch;` sizes itself dynamically around those 6 digits cleanly regardless of font!',
    visual: {
      kind: 'web-code',
      filename: 'typographic-units.css',
      language: 'CSS3',
      codeLines: [
        '.essay-copy p { max-width: 65ch; line-height: 1.65; }',
        '.notes-area { min-height: 5lh; } /* Fits 5 lines cleanly */',
        '.check-item svg {',
        '  margin-top: calc((1lh - 1rem) / 2); /* Optical center on line 1! */',
        '}',
      ],
      previewTitle: 'Font-Metric Precision',
      previewLines: [
        'Paragraph measure caps cleanly at ~65 characters',
        '16px check icon aligns optically with first line of wrapped text',
      ],
      previewAccent: 'Use ch for readable line widths and lh for line-aligned icon spacing.',
      caption: 'Figure 2.47: Typographic precision using ch and lh CSS units.',
    },
  }),
  makeWebSlide({
    code: '2.48',
    title: 'CSS Custom Properties Advanced Patterns: Theme Scoping & Dynamic Calculations',
    body: [
      'CSS variables aren’t just static `:root` color aliases—they are **cascade-inherited, runtime-computable registers**! Define base variables once inside a component (`.card { --pad: 1.25rem; padding: var(--pad); }`), then vary ONLY `--pad: 2rem;` on `.card--lg` without rewriting CSS rules!',
      'Even cooler: store bare hue numbers (`--hue: 145;`) and build an entire harmonious monochrome or semantic palette dynamically via `hsl(var(--hue) 48% 34%)`!',
    ],
    bullets: [
      'Zero Property Repetition: Override `--btn-bg` and `--btn-fg` per variant instead of redeclaring `background`, `border`, and `color` across 8 modifiers.',
      'Responsive Token Swap: Inside `@media (width >= 768px) { :root { --gutter: 2rem; } }` updates spacing globally in 1 line!',
      '`@property --pct { syntax: "<number>"; ... }`: Registers typed CSS variables so browsers can even **animate gradients** smoothly!',
    ],
    notes:
      'Think of `@property` as TypeScript for CSS Custom Properties: normally browsers treat `--pct` as an opaque string so transitions snap instead of animating.\n\nDeclaring `@property --pct { syntax: "<percentage>"; inherits: false; initial-value: 0%; }` unlocks smooth animated conic-gradient progress rings in pure CSS!',
    visual: {
      kind: 'web-code',
      filename: 'dynamic-tokens.css',
      language: 'CSS3',
      codeLines: [
        ':root { --gutter: 1rem; }',
        '@media (width >= 768px) { :root { --gutter: 2.5rem; } }',
        '.panel { padding: var(--panel-pad, var(--gutter)); }',
        '.panel--hero { --panel-pad: 3.5rem; }',
      ],
      previewTitle: 'Scoped Variable Overrides',
      previewLines: [
        'Global --gutter expands automatically at 768px',
        '.panel--hero overrides locally via single --panel-pad token',
      ],
      previewAccent: 'Drive responsive spacing changes by updating :root CSS tokens at breakpoints.',
      caption: 'Figure 2.48: Responsive token updates and local component variable overrides.',
    },
  }),
  makeWebSlide({
    code: '2.49',
    title: 'Color Accessibility Deep Dive: WCAG AA/AAA Contrast & Colorblind Safety',
    body: [
      'Roughly 1 in 12 men and 1 in 200 women experience color-vision deficiency (often confusing bright red vs bright green). Gorgeous Intech green UI stays inclusive when contrast ratios pass **WCAG 2.2 AA** AND status cues never rely on color alone!',
      'Notice a common pitfall with medium bright greens like `#66BB6A`: white `#FFFFFF` text on `#66BB6A` yields only **`2.4:1` contrast (FAIL!)**—save `#66BB6A` for Dark Mode text/accents and use deep **`#2E7D32` (`5.1:1`)** or **`#1B5E20` (`7.9:1`)** behind white text!',
    ],
    bullets: [
      'WCAG AA Standards: **`4.5:1`** minimum for normal body text (`< 18px`), **`3.0:1`** minimum for large bold headings (`>= 18.67px bold` or `24px`) and active UI borders/icons.',
      'WCAG AAA Gold Standard: **`7.0:1`** for long-form reading comfort.',
      'Never Color Alone: Pair error red borders with an explicit icon + descriptive message (`Enter a valid email`); never write *"Required fields are green"*.',
    ],
    notes:
      'Inspect that `#66BB6A` vs `#2E7D32` contrast lesson carefully! Many students pick bright pastel green buttons with crisp white text because it looks cheerful on their MacBook display, yet on sunny outdoor Android phones in Lagos it washes out completely.\n\nDeep `#2E7D32` (`5.1:1`) and `#1B5E20` (`7.9:1`) give Intech UI rich vibrant green identity AND rock-solid readability.',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'Intech Green WCAG Contrast Verification',
      outputBadge: 'WCAG 2.2 AA/AAA',
      dialogFields: [
        { label: '#FFFFFF on #1B5E20', value: '7.9 : 1  — PASS (AAA Gold Standard!)' },
        { label: '#FFFFFF on #2E7D32', value: '5.1 : 1  — PASS (AA Body & Button Safe!)' },
        { label: '#FFFFFF on #66BB6A', value: '2.4 : 1  — FAIL! Use dark text or Dark Mode only' },
        { label: '#66BB6A on #0D1117', value: '8.7 : 1  — PASS (Crisp Dark Mode Accent!)' },
      ],
      caption: 'Figure 2.49: Validating Intech Green contrast ratios across Light and Dark surfaces.',
    },
  }),
  makeWebSlide({
    code: '2.50',
    title: 'Webfont Performance Mastery: Subsetting, Preloading & Fallback Size Matching',
    body: [
      'Downloading bloated 600KB multi-language font files delays text rendering on 3G networks and triggers ugly layout jumps (**CLS — Cumulative Layout Shift**) when the webfont swaps in wider than fallback Arial!',
      'Elite font engineering solves both problems cleanly: subset fonts strictly to needed characters (`latin`), preload your single primary UI `.woff2`, and tune **`size-adjust`** inside a custom `@font-face` fallback so fallback text occupies exact matching line height!',
    ],
    bullets: [
      'Avoid Loading Unused Weights: Don’t pull Google Fonts weights `100,200,300,400,500,600,700,800,900` if your CSS only uses `400, 600, 700`!',
      '`font-synthesis: none;`: Prevents browsers from generating ugly "faux-bold" smeared outlines if a Bold font weight file wasn’t loaded.',
      'Self-Hosting `.woff2` Win: Hosting local `/fonts/*.woff2` on your own domain eliminates external `fonts.googleapis.com` + `fonts.gstatic.com` DNS delays!',
    ],
    notes:
      'Always verify your **Network -> Font** tab in Chrome DevTools after styling headings! Check how many KB of fonts actually downloaded and make sure zero unused italic or thin weights snuck into `<head>`.',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'Webfont Speed & CLS Checklist',
      outputBadge: 'Zero CLS',
      dialogFields: [
        { label: 'Format Choice', value: 'WOFF2 only (98% support, smallest payload)' },
        { label: 'Weight Discipline', value: 'Load only weights used (or 1 Variable WOFF2)' },
        { label: 'Rendering Strategy', value: 'font-display: swap + <link rel="preload">' },
        { label: 'Layout Shift Guard', value: 'size-adjust fallback matches x-height & width' },
      ],
      caption: 'Figure 2.50: Optimizing webfont speed and preventing swap layout shift.',
    },
  }),
  makeWebSlide({
    code: '2.51',
    title: 'Rich Editorial Typography: Drop Caps (::first-letter), Quotes & Hang Punctuation',
    body: [
      'Long-form blogs, Bible reading portals (`bible.intech.org.ng`), and documentation hubs thrive on refined typographic polish. CSS handles magazine drop caps with **`p::first-letter`**, lead styling with **`::first-line`**, and editorial quote styling cleanly.',
      'Notice the CSS **`quotes`** property paired with `<q>` or `blockquote::before` (`open-quote` / `close-quote`), ensuring nested quotations automatically switch from double `“` to single `‘` curls!',
    ],
    bullets: [
      '`initial-letter: 3;`: Modern single-line CSS drop cap that drops the opening letter cleanly across 3 text lines without buggy floats!',
      '`hanging-punctuation: first;`: Lets opening quotation marks hang slightly outside the left margin so body text edges align razor straight.',
      'Blockquote Border Styling: Pair `blockquote` with `border-inline-start: 4px solid #2E7D32; padding-inline-start: 1.25rem; font-style: italic;`.',
    ],
    notes:
      'Think of how cleanly semantic HTML + CSS work together on reading portals: clean `<p>` and `<blockquote>` elements carry zero inline styles, while one subtle `.editorial-intro > p:first-of-type::first-letter` rule paints crisp Intech green drop-cap elegance across every chapter!',
    visual: {
      kind: 'web-code',
      filename: 'editorial-type.css',
      language: 'CSS3',
      codeLines: [
        '.chapter-body > p:first-of-type::first-letter {',
        '  color: #1B5E20;',
        '  font-weight: 800;',
        '  initial-letter: 3; /* Drops cleanly 3 lines in modern Safari/Chrome! */',
        '  margin-inline-end: 0.5rem;',
        '}',
        'blockquote { border-inline-start: 4px solid #2E7D32; padding-inline-start: 1.25rem; }',
      ],
      previewTitle: 'Magazine Reading Polish',
      previewLines: [
        'Opening chapter letter drops cleanly 3 lines in deep Intech Green',
        'Scripture or mentor quotes align crisply with accent bar',
      ],
      previewAccent: 'Use initial-letter or clean ::first-letter for modern drop caps.',
      caption: 'Figure 2.51: Editorial drop caps (::first-letter / initial-letter) and blockquotes.',
    },
  }),
  makeWebSlide({
    code: '2.52',
    title: 'Handling Long Text, Code Blocks & Horizontal Text Overflow Safely',
    body: [
      'Nothing breaks a sleek 3-column mobile card grid faster than one unbroken 65-character URL (`https://api.example.com/v2/...`), long email address, or wide `<pre><code>` snippet forcing the entire page wider than `375px`!',
      'Protect every text container using **`overflow-wrap: anywhere;`** (allows long unspaced URLs to wrap neatly without breaking ordinary words), and put **`overflow-x: auto;`** directly on `<pre>` code blocks!',
    ],
    bullets: [
      '`overflow-wrap: anywhere;` vs `word-break: break-all;`: `anywhere` breaks ONLY if an unbroken word exceeds the container; `break-all` awkwardly slices normal English words mid-syllable!',
      '`hyphens: auto;` (requires `lang="en"` on `<html>`!): Adds clean dictionary hyphens when narrow columns wrap long words.',
      '`white-space: nowrap; text-overflow: ellipsis; overflow: hidden;`: Single-line pill/breadcrumb truncation cleanly with `...`.',
    ],
    notes:
      'Test your cards with the **German/URL Stress Test**: paste `Superlongunbrokenverificationurlfortestingmobileoverflow` inside a card title and inside a code `<pre>` block on a `360px` phone!\n\nIf zero horizontal scrollbar appears on `<body>`, your text-overflow defenses work!',
    visual: {
      kind: 'web-code',
      filename: 'text-overflow-safety.css',
      language: 'CSS3',
      codeLines: [
        '/* Break ONLY unspaced long URLs or tokens—keep normal words intact */',
        '.card-title, .comment-text { overflow-wrap: anywhere; }',
        '/* Scroll wide code snippets cleanly inside <pre> */',
        'pre { overflow-x: auto; padding: 1rem; border-radius: 0.5rem; max-width: 100%; }',
        '/* Single-line ellipsis pill */',
        '.breadcrumb-item { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }',
      ],
      previewTitle: 'Mobile Overflow Immunity',
      previewLines: [
        'Long API URLs wrap cleanly inside 320px cards',
        'Code snippets scroll horizontally inside their own dark <pre> card',
      ],
      previewAccent: 'Prefer overflow-wrap: anywhere over aggressive word-break: break-all.',
      caption: 'Figure 2.52: Preventing long URLs and code snippets from breaking mobile layouts.',
    },
  }),
  makeWebSlide({
    code: '2.53',
    title: 'CSS Scrollbars, Selection & System Cursor Polish',
    body: [
      'Small native browser polish communicates thoughtful engineering. Style interactive buttons (`cursor: pointer;`), disabled buttons (`cursor: not-allowed;`), text selection highlights (`::selection`), and clean slim scrollbars using standardized CSS **`scrollbar-width`** and **`scrollbar-color`**!',
      'Also declare **`scrollbar-gutter: stable;`** on scrollable containers (or `html`) so pages switching between short and tall content never shift `15px` sideways when the OS scrollbar blinks on and off!',
    ],
    bullets: [
      '`scrollbar-width: thin;` + `scrollbar-color: #2E7D32 transparent;`: Clean cross-browser CSS scrollbar theming (no ugly `-webkit-scrollbar` bloat required!).',
      '`scrollbar-gutter: stable;`: Reserves clean space for scrollbars so centered navbars never twitch horizontally between routes.',
      '`user-select: none;`: Keep text selectable on articles (`auto`); apply `none` ONLY on interactive UI controls like slider thumbs or calculator keys.',
    ],
    notes:
      'Think of how annoying it feels when clicking between Home (long page -> scrollbar visible) and Login (short page -> no scrollbar) causes the centered top logo to jump `8px` right!\n\nOne line of **`html { scrollbar-gutter: stable; }`** cures that subtle horizontal navbar jump cleanly.',
    visual: {
      kind: 'web-code',
      filename: 'browser-polish.css',
      language: 'CSS3',
      codeLines: [
        'html { scrollbar-gutter: stable; scrollbar-color: #2E7D32 transparent; scrollbar-width: thin; }',
        '::selection { background: #C8E6C9; color: #1B5E20; }',
        'button:disabled { opacity: 0.5; cursor: not-allowed; }',
      ],
      previewTitle: 'Steady Route Transitions',
      previewLines: [
        'Navbar stays rock-steady horizontally across short and long pages',
        'Thin Intech-green scrollbar matches app theme cleanly',
      ],
      previewAccent: 'Never disable text selection (user-select: none) on body articles or docs!',
      caption: 'Figure 2.53: Standard CSS scrollbar styling, scrollbar-gutter, and cursor polish.',
    },
  }),
  makeWebSlide({
    code: '2.54',
    title: 'Image & SVG Styling Secrets: Crisp Icons, Aspect Containers & SVG Fills',
    body: [
      'Because inline `<svg>` icons live directly inside the HTML DOM, CSS rules can target their inner strokes, fills, and sizes cleanly! Style icons dynamically with `fill: currentColor;`, smooth hover strokes, and exact responsive dimensions (`width: 1.25em; height: 1.25em;`).',
      'Watch out for **stretched SVG ratios** or **blurry PNG badges**: always set `flex-shrink: 0;` on icons sitting beside text inside flex rows, and match PNG intrinsic resolution (`2×`) for crisp Retina screens.',
    ],
    bullets: [
      'Icon Sizing in `em`: Setting `width: 1.125em; height: 1.125em;` makes icons scale automatically with heading or button font sizes!',
      '`flex-shrink: 0;`: Protects checkmarks and arrows from squishing when a neighboring label wraps on `320px` screens.',
      'Coloring Brand SVGs: Target paths explicitly (`.logo-mark path { fill: var(--brand-light-green); }`) without exporting multiple duplicate icon files!',
    ],
    notes:
      'Check why inline `<svg>` beats `<img src="icon.svg">` whenever you need Dark Mode or hover recoloring: `<img src="icon.svg">` acts like a sealed picture box—external page CSS *cannot* reach inside it to change `#1B5E20` to `#66BB6A`!\n\nInline `<svg>` (or `<use href="#icon">`) inherits CSS `currentColor` instantaneously.',
    visual: {
      kind: 'web-code',
      filename: 'svg-styling.css',
      language: 'CSS3',
      codeLines: [
        '.icon {',
        '  width: 1.15em; height: 1.15em;',
        '  flex-shrink: 0;',
        '  fill: none; stroke: currentColor; stroke-width: 2;',
        '}',
        '.intech-brand-mark { color: #66BB6A; } /* Light Intech Green! */',
      ],
      previewTitle: 'Theme-Adaptive Vector Icons',
      previewLines: [
        'Icons scale cleanly with parent font size via em units',
        'flex-shrink: 0 prevents narrow flex wrap distortion',
      ],
      previewAccent: 'Use inline <svg> with currentColor whenever icons adapt to hover or Dark Mode.',
      caption: 'Figure 2.54: Styling responsive SVG icons cleanly with em sizing and currentColor.',
    },
  }),
  makeWebSlide({
    code: '2.55',
    title: 'Replaced Elements Behavior: Why img, video & iframe Ignore Some CSS Rules',
    body: [
      'Ever wondered why `::before` never appears on `<img>`, or why setting `height: auto` on `<img>` scales proportionally whereas on a `<div>` it collapses to `0`? Because `<img>`, `<video>`, `<canvas>`, and `<iframe>` are **Replaced Elements**!',
      'Their content comes from an external binary asset rather than inner DOM children—giving them **intrinsic dimensions and aspect ratios** that CSS calculates dynamically.',
    ],
    bullets: [
      'Responsive Image Golden Rule: `img { display: block; max-width: 100%; height: auto; }` preserves intrinsic photo ratio across every screen!',
      'Warning on Fixed-Height Override: If HTML sets `width="800" height="450"` for CLS safety, CSS `height: auto` MUST accompany `max-width: 100%`—otherwise narrow screens squash width while keeping height `450px`!',
      'Iframe Aspect Wrapper: Always style embedded YouTube `<iframe class="yt-frame">` with `width: 100%; aspect-ratio: 16 / 9; border: 0;`.',
    ],
    notes:
      'Check every stylesheet right now for that famous `img { max-width: 100%; }` bug! If your HTML `<img width="1200" height="600">` lacks `height: auto;` in CSS, on a `360px` phone the width shrinks to `360px` while height stays stuck at `600px`—stretching faces into tall skinny towers!\n\nAlways write `img { display: block; max-width: 100%; height: auto; }`.',
    visual: {
      kind: 'web-code',
      filename: 'replaced-elements.css',
      language: 'CSS3',
      codeLines: [
        '/* Golden responsive image reset */',
        'img { display: block; max-width: 100%; height: auto; }',
        '/* Clean 16:9 YouTube or Vimeo embed with zero padding hacks */',
        '.video-embed { width: 100%; aspect-ratio: 16 / 9; border: 0; border-radius: 0.75rem; }',
      ],
      previewTitle: 'Proportional Replaced Media',
      previewLines: [
        'height: auto scales height proportionally alongside max-width: 100%',
        'Video iframe keeps razor-clean 16:9 box automatically',
      ],
      previewAccent: 'Never write max-width: 100% on HTML-dimensioned <img> without height: auto.',
      caption: 'Figure 2.55: Respecting intrinsic ratios on replaced elements (img, iframe).',
    },
  }),
  makeWebSlide({
    code: '2.56',
    title: 'Writing Modes, Vertical Text & Bi-Directional CSS Flow (writing-mode)',
    body: [
      'CSS supports rotated editorial sidebars, vertical spine labels on book cards, and East Asian vertical layouts natively via **`writing-mode`** (`horizontal-tb`, `vertical-rl`, `vertical-lr`) without fragile `transform: rotate(-90deg)` layout bugs!',
      'Why does `writing-mode: vertical-rl` beat `rotate(-90deg)`? Because CSS `rotate()` rotates pixels visually while leaving the underlying box footprint horizontal—crashing into adjacent headings! `writing-mode` flips the **real layout box** cleanly.',
    ],
    bullets: [
      '`writing-mode: vertical-rl;`: Flows vertical spine text (`"MODULE 02"`) cleanly alongside cards with accurate box dimensions.',
      'Logical Synergy: Every `padding-inline`, `margin-block`, and Flexbox main axis automatically adapts when `writing-mode` changes!',
      '`text-orientation: upright;`: Stacks letters vertically cleanly when building narrow column spine tags.',
    ],
    notes:
      'Think of sidebar chapter tabs or magazine edge dates ("2027 EDITION"): using `writing-mode: vertical-rl; transform: rotate(180deg);` preserves true box height & width so Flexbox `gap` spaces neighboring elements cleanly without manual pixel nudging.',
    visual: {
      kind: 'web-code',
      filename: 'writing-modes.css',
      language: 'CSS3',
      codeLines: [
        '.spine-tag {',
        '  writing-mode: vertical-rl;',
        '  transform: rotate(180deg);',
        '  padding-inline: 0.75rem;',
        '  font-weight: 700; letter-spacing: 0.1em;',
        '  color: #2E7D32;',
        '}',
      ],
      previewTitle: 'True Vertical Flow Box',
      previewLines: [
        'Sidebar badge flows vertically with accurate Grid/Flex layout footprint',
        'No overlapping absolute-positioning collisions',
      ],
      previewAccent: 'Prefer writing-mode over raw rotate() for vertical editorial labels.',
      caption: 'Figure 2.56: Vertical editorial spine labels via CSS writing-mode.',
    },
  }),
  makeWebSlide({
    code: '2.57',
    title: 'Debugging CSS Cascade & Computed Values in Chrome DevTools Like a Pro',
    body: [
      'Never guess why a CSS rule failed to apply by randomly adding `!important`! Chrome/Firefox **DevTools Styles & Computed Panels** hand you X-ray vision into every CSS calculation in 3 seconds.',
      'Look specifically for three instant clues: **1) Strikethrough rules** (overridden by higher specificity or later source order), **2) Yellow warning triangle** (typo or invalid property value), and **3) Computed Tab arrows** (click any final computed pixel value to jump straight to the exact CSS file & line that set it!).',
    ],
    bullets: [
      'Force Element State (`:hov` button): Toggle `:hover`, `:focus-visible`, `:active`, and `:visited` manually so you can inspect hover styles live!',
      'Computed Tab Truth: Shows resolved `rem -> px` math, actual rendered font family (verifies whether your webfont loaded or fell back to Arial!), and Box Model measurements.',
      'Toggle Checkboxes: Click checkboxes beside declarations to test visual fixes non-destructively before editing code.',
    ],
    notes:
      'Master one priceless DevTools check right now: click the **Computed** tab -> scroll to the very bottom **Rendered Fonts** section!\n\nIf you see *"Arial — Local file"* instead of *"Plus Jakarta Sans — Network resource"*, your `@font-face` path or font name has a bug even if `font-family` looks valid in Styles!',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'Chrome DevTools CSS X-Ray Diagnostic Guide',
      outputBadge: 'DevTools Pro',
      dialogFields: [
        { label: 'Strikethrough Line', value: 'Rule valid, beaten by higher specificity or later rule' },
        { label: 'Warning Triangle ⚠', value: 'Syntax typo or invalid value (e.g. colr / missing unit)' },
        { label: 'Greyed-Out Property', value: 'Inactive in context (e.g. align-items without flex/grid!)' },
        { label: 'Computed -> Rendered Fonts', value: 'Proves exact active font binary loaded by browser' },
      ],
      caption: 'Figure 2.57: Diagnosing overridden, invalid, and inactive CSS declarations in DevTools.',
    },
  }),
  makeWebSlide({
    code: '2.58',
    title: 'Building a Complete CSS3 Design Token Architecture From Scratch',
    body: [
      'Before coding layout cards and buttons, seasoned frontend engineers wire a three-tier **Design Token System**: **1) Brand Primitives** (raw color hexes & type scales), **2) Semantic Tokens** (`--bg-canvas`, `--fg-muted`, `--border-subtle`), and **3) Component Tokens** (`--btn-radius`, `--card-shadow`).',
      'Why separate Primitives from Semantic tokens? Because `--green-700` stays `#1B5E20` forever, whereas `--accent-action` can adapt cleanly between `#2E7D32` in Light Mode and `#66BB6A` in Dark Mode without hunting through component CSS!',
    ],
    bullets: [
      '60-30-10 Palette Discipline: 60% neutral canvas (`--bg-canvas`), 30% elevated card/panel surfaces (`--bg-surface`), 10% Intech green action accents (`--accent-primary`).',
      'Consistent Border Radius Scale: `--radius-sm` (`6px`), `--radius-md` (`12px`), `--radius-lg` (`20px`), `--radius-pill` (`9999px`).',
      'Single Source of Truth: Every button, badge, diagram, and modal consumes `--accent-primary` cleanly.',
    ],
    notes:
      'Think of Design Tokens like electrical wiring standards in a skyscraper: you don’t splice raw copper wires individually to every ceiling lamp; you route standardized sockets (`--surface-card`, `--text-secondary`) so swapping the power transformer (`data-theme="dark"`) illuminates every room uniformly!',
    visual: {
      kind: 'web-code',
      filename: 'design-system-tokens.css',
      language: 'CSS3',
      codeLines: [
        ':root {',
        '  /* 1. Brand Primitives */',
        '  --intech-green-600: #2E7D32; --intech-green-800: #1B5E20;',
        '  /* 2. Semantic Light Tokens */',
        '  --bg-canvas: #F6F8F7; --bg-surface: #FFFFFF;',
        '  --fg-primary: #0F172A; --accent-action: var(--intech-green-600);',
        '}',
        ':root[data-theme="dark"] {',
        '  --bg-canvas: #0B110E; --bg-surface: #121B16;',
        '  --fg-primary: #F1F5F9; --accent-action: #66BB6A;',
        '}',
      ],
      previewTitle: 'Two-Tier Semantic Architecture',
      previewLines: [
        '60% calm canvas + 30% crisp cards + 10% Intech green focus',
        'Dark mode switches semantic roles cleanly with high contrast',
      ],
      previewAccent: 'Reference semantic tokens (--bg-surface) in components—never raw hex codes.',
      caption: 'Figure 2.58: Structuring Primitive and Semantic CSS3 Design Tokens.',
    },
  }),
  makeWebSlide({
    code: '2.59',
    title: 'CSS3 Styling Lab 1: Crafting an Intech Course Card Component',
    body: [
      'Let us apply Box Model precision, typography hierarchy, `aspect-ratio`, shadows, and semantic tokens to engineer a production **Course Catalog Card**! Notice how clean the CSS stays when combining balanced padding, concise line-clamped excerpt, tabular badge figures, and tactile hover feedback.',
      'Avoid the beginner trap of stretching a `box-shadow` transition across the card body poorly—pair a subtle border shift with smooth hover elevation on the entire `.course-card`.',
    ],
    bullets: [
      'Media Cap: Thumbnail locks `aspect-ratio: 16 / 9; object-fit: cover;` so mixed image heights align uniformly across rows!',
      'Title & Meta Hierarchy: Card eyebrow (`0.75rem`, uppercase tracked), crisp `h3` (`1.125rem`, `text-wrap: balance`), muted `2-line` summary.',
      'Action Footer: Pushes CTA cleanly to bottom of card later via Flexbox `margin-top: auto;` so every button aligns horizontally across cards!',
    ],
    notes:
      'Observe the spacing harmony inside this card: outer padding `1.25rem` (`20px`), internal gaps `0.75rem` (`12px`), `1px` subtle border, and `16px` outer corner radius!\n\nEven before writing complex Grid rules, a single well-crafted card component looks investor-ready.',
    visual: {
      kind: 'web-code',
      filename: 'course-card.css',
      language: 'CSS3',
      codeLines: [
        '.course-card {',
        '  background: var(--bg-surface);',
        '  border: 1px solid #D9E2DC; border-radius: 1rem;',
        '  overflow: hidden; padding: 1.25rem;',
        '  transition: border-color 180ms ease, box-shadow 180ms ease;',
        '}',
        '.course-card:hover { border-color: #2E7D32; box-shadow: 0 12px 24px -10px rgba(27,94,32,0.18); }',
        '.course-card__eyebrow { font-size: 0.75rem; font-weight: 700; letter-spacing: 0.08em; color: #2E7D32; }',
      ],
      previewTitle: 'Production Course Card Styling',
      previewLines: [
        'Clean Intech hairline border sharpens on hover without jitter',
        'Uppercase tracked eyebrow + balanced title create instant scannability',
      ],
      previewAccent: 'Keep card radius rounded outward and match inner padding cleanly.',
      caption: 'Figure 2.59: Styling a cohesive, high-contrast Intech Course Card.',
    },
  }),
  makeWebSlide({
    code: '2.60',
    title: 'CSS3 Styling Lab 2: Designing Crisp Callouts, Alerts & Status Badges',
    body: [
      'Dashboards and academies rely on clear status feedback: **Passed**, **In Progress**, **Warning**, and **Instructor Note** callouts. Keep badges crisp and sharp (subtle `4px–8px` radius, **zero excessive floating pills** everywhere!) and ensure every status badge maintains `>= 4.5:1` text contrast.',
      'By powering `.alert` variants via two local CSS tokens (`--alert-fg` and `--alert-bg`), creating Success, Warning, Info, and Danger callouts takes 12 clean lines total!',
    ],
    bullets: [
      'Token-Driven Variants: Base `.alert` uses `var(--alert-fg)` for border/text and `color-mix()` for its subtle wash.',
      'Accessibility Pair: Always pair subtle background tint with a solid `4px` `border-inline-start` stripe AND an explicit icon/heading.',
      'Tabular Counts: Apply `font-variant-numeric: tabular-nums;` inside score badges (`92%`, `320 Slides`) for razor alignment.',
    ],
    notes:
      'Avoid low-contrast pastel badges like pale mint text on pale mint fill! Pairing deep `#1B5E20` text (`> 7:1` contrast) over soft `#EDF7EE` background tint reads cleanly even under harsh sunlight.',
    visual: {
      kind: 'web-code',
      filename: 'badges-alerts.css',
      language: 'CSS3',
      codeLines: [
        '.callout {',
        '  --tone: #2E7D32;',
        '  color: #143D17;',
        '  border-inline-start: 4px solid var(--tone);',
        '  background: color-mix(in srgb, var(--tone) 9%, #FFFFFF);',
        '  padding: 1rem 1.25rem; border-radius: 0.5rem;',
        '}',
        '.callout--warn { --tone: #D97706; color: #78350F; }',
      ],
      previewTitle: 'Token-Powered Status Callouts',
      previewLines: [
        'Success & Warning callouts share 100% layout CSS, swapping only --tone',
        'High-contrast dark ink ensures > 7:1 readability on light tint',
      ],
      previewAccent: 'Override a single --tone CSS token instead of duplicating border/background properties.',
      caption: 'Figure 2.60: Engineering multi-tone alerts and callouts with CSS variables.',
    },
  }),
  makeWebSlide({
    code: '2.61',
    title: 'Attribute-Driven Styling Without JS: CSS :checked Switch & Accordion Patterns',
    body: [
      'Before reaching for JavaScript state libraries, notice how CSS combinators (`+`, `~`) + HTML pseudo-classes (`:checked`, `:open`, `:target`) unlock crisp UI toggles natively!',
      'Using `<details open>` + `details[open] summary::after { transform: rotate(180deg); }` rotates chevron arrows cleanly on expand, while `<input type="checkbox" class="sr-only"> + label` paints custom accessible toggle switches!',
    ],
    bullets: [
      '`details[open] > summary`: Styles active expanded accordions in pure CSS (`border-color: #2E7D32; background: #F0FDF4;`).',
      '`:checked + label`: Never hide the checkbox with `display: none;` (which kills keyboard `Tab` focus!)—use visually-hidden `.sr-only` so `Tab` + `Space` still toggle it!',
      'Focus Ring Forward: Style `.switch-input:focus-visible + .switch-track` so keyboard focus highlights the visual switch cleanly!',
    ],
    notes:
      'Repeat that warning loudly: **NEVER use `display: none;` on a custom checkbox’s `<input>`!** Setting `display: none` completely deletes it from the keyboard `Tab` order and screen-reader tree.\n\nUse the `.sr-only` visually-hidden technique so the real native input stays clickable and keyboard-focusable underneath!',
    visual: {
      kind: 'web-code',
      filename: 'native-switches.css',
      language: 'CSS3',
      codeLines: [
        '/* Rotate disclosure chevron automatically when <details> opens */',
        'details[open] > summary .chevron { transform: rotate(180deg); }',
        '/* Custom accessible toggle pill driven by hidden native checkbox */',
        '.toggle-input:focus-visible + .toggle-ui { outline: 3px solid #66BB6A; }',
        '.toggle-input:checked + .toggle-ui { background-color: #2E7D32; }',
      ],
      previewTitle: 'Zero-JS Accessible Toggles',
      previewLines: [
        'Keyboard Tab + Space toggles switch & fires crisp green focus halo',
        'Accordion icon rotates smoothly when browser toggles [open]',
      ],
      previewAccent: 'Keep custom checkbox <input> accessible via .sr-only—never display: none.',
      caption: 'Figure 2.61: Native state-driven accordion chevrons and accessible toggle styling.',
    },
  }),
  makeWebSlide({
    code: '2.62',
    title: 'CSS :target Pseudo-Class & Fragment Anchor Highlighting (:target & scroll-margin)',
    body: [
      'When a user clicks a Table of Contents link (`<a href="#section-3">`) or opens an article share link (`page.html#slide-12`), the browser scrolls smoothly to `#section-3`—and activates CSS **`:target`** on that matching ID!',
      'Pairing `:target` with subtle background flash or border accent helps readers spot the exact anchored paragraph immediately, while **`scroll-margin-top: 5rem;`** prevents fixed sticky navbars from hiding the heading underneath!',
    ],
    bullets: [
      '`scroll-margin-top`: Essential on EVERY `#id` heading (`h2[id], h3[id] { scroll-margin-top: 5rem; }`) whenever your site has a sticky top header!',
      '`:target` Highlight: `section:target { background-color: #F0FDF4; border-inline-start: 4px solid #2E7D32; }`.',
      '`html { scroll-behavior: smooth; }`: Smoothly glides anchor jumps—always wrap inside `@media (prefers-reduced-motion: no-preference)`!',
    ],
    notes:
      'Test any anchor link on a site with a sticky top header right now: does clicking *"Jump to Pricing"* hide the `<h2>Pricing</h2>` headline behind the fixed header bar? One single global rule **`[id] { scroll-margin-top: 5.5rem; }`** fixes every anchor jump across your entire site!',
    visual: {
      kind: 'web-code',
      filename: 'anchor-target.css',
      language: 'CSS3',
      codeLines: [
        '@media (prefers-reduced-motion: no-preference) {',
        '  html { scroll-behavior: smooth; }',
        '}',
        '/* Keep anchored headings clearly visible below sticky 72px header */',
        '[id] { scroll-margin-top: 5.5rem; }',
        'section:target { outline: 2px solid #66BB6A; outline-offset: 6px; }',
      ],
      previewTitle: 'Clean Fragment Navigation',
      previewLines: [
        'Anchor jump lands cleanly 5.5rem below sticky header bar',
        'Targeted section glows subtly in Intech Green automatically',
      ],
      previewAccent: 'Always pair sticky headers with [id] { scroll-margin-top: ... }.',
      caption: 'Figure 2.62: Polishing anchor jumps with scroll-margin-top and :target.',
    },
  }),
  makeWebSlide({
    code: '2.63',
    title: 'CSS :empty, :has() Conditional Layouts & Defensive Data-State Styling',
    body: [
      'Real databases and CMS dashboards occasionally return empty notification containers (`<ul class="alerts"></ul>`) or single-column missing thumbnails. Defensive CSS handles missing content gracefully without leaving weird empty padded white boxes on screen!',
      'Use **`:empty`** to collapse unused alert banners completely (`padding: 0; display: none;`), and **`:has()`** to show an *"All caught up!"* empty state automatically when `.list:not(:has(li))` has zero items!',
    ],
    bullets: [
      '`:empty` Whitespace Trap: `<div class="banner"> </div>` (even one space or newline!) is NOT `:empty`! Render zero whitespace inside tags for `:empty` to match.',
      'Smart Empty State: `.empty-notice { display: none; } .inbox:not(:has(.msg)) .empty-notice { display: block; }`!',
      'Required Asterisk Automation: `.field:has(:required) label::after { content: " *"; color: #DC2626; }` marks required labels automatically from HTML!',
    ],
    notes:
      'That `:has(:required)` form label trick is pure engineering joy! Instead of manually adding `<span class="red">*</span>` inside 25 labels and forgetting half of them, CSS inspects each `.field`, spots `required` or `[aria-invalid="true"]`, and renders stars and red borders automatically.',
    visual: {
      kind: 'web-code',
      filename: 'defensive-css.css',
      language: 'CSS3',
      codeLines: [
        '/* Hide unused notification wrapper cleanly */',
        '.toast-slot:empty { display: none; }',
        '/* Auto-append red required star onto labels wrapping required inputs */',
        '.field:has(:required) > label::after {',
        '  content: " *";',
        '  color: #DC2626;',
        '}',
      ],
      previewTitle: 'Self-Cleaning UI States',
      previewLines: [
        'Empty alert slot vanishes with zero empty padding gap',
        'Required inputs automatically trigger clean red asterisk on label',
      ],
      previewAccent: 'Remember whitespace/newlines inside HTML prevent :empty from matching.',
      caption: 'Figure 2.63: Defensive CSS patterns using :empty and :has(:required).',
    },
  }),
  makeWebSlide({
    code: '2.64',
    title: 'Styling Native Modals (<dialog>::backdrop) & Top-Layer Popovers cleanly',
    body: [
      'In Module I you built native `<dialog>` modals and `[popover]` menus. CSS gives you total visual command over both the modal card AND the dimmed glass overlay behind it via the **`::backdrop`** pseudo-element!',
      'Notice one strict rule about `::backdrop`: **`::backdrop` sits in an isolated Top-Layer tree—it does NOT inherit CSS variables from `body` or `.wrapper`!** Define backdrop colors using `:root` tokens or direct color values.',
    ],
    bullets: [
      'Frosted Backdrop: `dialog::backdrop { background: rgba(15, 23, 42, 0.55); backdrop-filter: blur(4px); }`.',
      'Scroll Lock When Modal Open: `body:has(dialog[open]) { overflow: hidden; }` locks background page scrolling automatically with zero JS!',
      'Smooth Popover Exit/Entry: Modern `@starting-style` + `transition-behavior: allow-discrete;` animates `display: none -> block` modals silky smoothly!',
    ],
    notes:
      'Look at `body:has(dialog[open]) { overflow: hidden; }`! Previously developers had to write custom React `useEffect` hooks adding `.modal-open` classes to `<body>` to freeze background scroll.\n\nWith `:has(dialog[open])`, native CSS locks background scroll the instant `.showModal()` opens and unlocks it cleanly on `Escape`!',
    visual: {
      kind: 'web-code',
      filename: 'dialog-styling.css',
      language: 'CSS3',
      codeLines: [
        'dialog {',
        '  margin: auto; max-width: min(92vw, 32rem);',
        '  border: 1px solid #D9E2DC; border-radius: 1rem; padding: 1.5rem;',
        '}',
        'dialog::backdrop {',
        '  background: rgba(11, 17, 14, 0.58);',
        '  backdrop-filter: blur(4px);',
        '}',
        'body:has(dialog[open]) { overflow: hidden; }',
      ],
      previewTitle: 'Native Modal + Blur Scrim',
      previewLines: [
        'Centered cleanly on Top Layer above every z-index element',
        'Background scroll pauses automatically while modal stays open',
      ],
      previewAccent: 'Put backdrop tokens on :root since ::backdrop does not inherit from <body>.',
      caption: 'Figure 2.64: Styling native <dialog>, ::backdrop, and scroll-locking via :has().',
    },
  }),
  makeWebSlide({
    code: '2.65',
    title: 'CSS Print Stylesheets (@media print): Making Certificates & Syllabi Printable',
    body: [
      'Students regularly print tuition invoices, syllabus outlines, and completion certificates—or save them as clean PDFs (`Ctrl+P`). Without a **`@media print`** stylesheet, websites waste black ink printing dark navbars, floating chat buttons, and crushed sidebars!',
      'Adding a clean 20-line `@media print` section hides interactive clutter (`nav`, `footer`, `.no-print`), switches dark mode cleanly to black-on-white paper, sets physical margins via `@page`, and prevents splitting cards mid-page (`break-inside: avoid;`).',
    ],
    bullets: [
      'Hide Clutter: `@media print { header, footer, .sidebar, button { display: none !important; } }`.',
      'Protect Cards/Tables: `break-inside: avoid;` stops headings or certificate blocks from slicing cleanly in half across two paper pages!',
      'Print Color Graphics: `print-color-adjust: exact;` tells browsers not to strip Intech green header badges when printing certificates!',
    ],
    notes:
      'Test your own pages right now by pressing `Ctrl+P` (or `Cmd+P`) -> *Save as PDF* preview! You will immediately spot huge hero backgrounds spilling awkwardly across page 1 and 2.\n\nA 15-line `@media print` block makes every student handout look like a custom-typeset PDF.',
    visual: {
      kind: 'web-code',
      filename: 'print.css',
      language: 'CSS3',
      codeLines: [
        '@page { margin: 1.5cm; }',
        '@media print {',
        '  body { background: #FFFFFF !important; color: #000000 !important; }',
        '  header, nav, .no-print { display: none !important; }',
        '  .certificate-card { break-inside: avoid; print-color-adjust: exact; }',
        '  a[href^="http"]::after { content: " (" attr(href) ")"; font-size: 0.85em; }',
        '}',
      ],
      previewTitle: 'Ink-Friendly Clean Printout',
      previewLines: [
        'Navbars & buttons vanish cleanly on paper & PDF prints',
        'External links automatically display full URLs in brackets',
      ],
      previewAccent: 'Use break-inside: avoid on figures, tables, and headings in @media print.',
      caption: 'Figure 2.65: Crafting clean printable documents and PDFs with @media print.',
    },
  }),
  makeWebSlide({
    code: '2.66',
    title: 'Dark Mode Engineering: prefers-color-scheme, Theme Tokens & Contrast Rules',
    body: [
      'Supporting **Dark Mode** is more than inverting `#FFFFFF -> #000000`! Pure `#000000` pitch-black cards with `#FFFFFF` blinding text trigger uncomfortable visual halation for readers with astigmatism.',
      'Craft calm, layered dark surfaces instead: deep charcoal-slate or pine-ink base (`#0B110E`), slightly lighter elevated cards (`#131D18`) paired with `1px` bright hairline borders (`rgba(255,255,255,0.10)`), and off-white `#E8EEF2` body ink.',
    ],
    bullets: [
      'System Auto-Detect + Manual Override: Honor `@media (prefers-color-scheme: dark)` initially, while letting user toggles set `[data-theme="dark" | "light"]` cleanly!',
      'Desaturate Accents Slightly: Deep `#1B5E20` text disappears on dark cards—swap to vibrant **Light Intech Green `#66BB6A`** (`8.7:1` contrast!) for text/icons on dark backgrounds.',
      'Soften Harsh Photos: `img { filter: brightness(0.92); }` in dark mode stops stark white screenshots from glaring in dark rooms!',
    ],
    notes:
      'Think of Dark Mode elevation backwards from Light Mode: in Light Mode, higher surfaces add *drop shadows*; in Dark Mode, higher surfaces (`modal` > `card` > `canvas`) get subtly **lighter** in charcoal luminance (`#0B110E` -> `#121C16` -> `#1A2720`) so layers separate cleanly without heavy shadows!',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'Intech Dark Mode Surface & Contrast Map',
      outputBadge: 'Dark Mode Pro',
      dialogFields: [
        { label: 'Canvas -> Card -> Popover', value: '#0B110E -> #121C16 -> #1B2821 (subtle lift)' },
        { label: 'Body Ink vs Muted', value: '#F1F5F9 (16:1)  |  #94A3B8 (6.4:1)' },
        { label: 'Light Intech Green Accent', value: '#66BB6A on #0B110E yields 8.7:1 contrast!' },
        { label: 'Border Replacement', value: '1px solid rgba(255, 255, 255, 0.10) hairline' },
      ],
      caption: 'Figure 2.66: Engineering layered dark surfaces and WCAG-safe Dark Mode accents.',
    },
  }),
  makeWebSlide({
    code: '2.67',
    title: 'CSS Methodologies & Naming Discipline: BEM vs Component Scopes vs Utility CSS',
    body: [
      'As stylesheets grow past 500 lines, chaotic class names like `.left-box2`, `.greenText`, and `.title-new-final` cause constant regressions. Three proven organization systems keep CSS scalable across big teams: **BEM**, **CSS Modules**, and **Utility-First (Tailwind CSS)**.',
      '**BEM (Block__Element--Modifier)** keeps CSS specificity completely flat (`(0, 1, 0)`) by writing descriptive standalone classes: `.card`, `.card__title`, `.card--featured`—never nesting `.card .inner .title`!',
    ],
    bullets: [
      'BEM Example: Block = `.pricing-card`, Element = `.pricing-card__price`, Modifier = `.pricing-card--popular`.',
      'CSS Modules (`Card.module.css`): Automatically hashes class names at build time so `.title` in `Card` never collides with `.title` in `Modal`!',
      'Utility-First (Tailwind CSS): Composes atomic single-purpose utilities (`px-5 py-3 rounded-xl bg-emerald-700`) mapped cleanly to design tokens.',
    ],
    notes:
      'Remember why BEM forbids deep nested selectors like `.nav .list .item .link`: if someone moves `.link` slightly outside `.item` during a redesign, all its CSS silently vanishes!\n\nFlat single-class BEM (`.nav__link`) works anywhere inside the component with predictable `(0, 1, 0)` specificity.',
    visual: {
      kind: 'web-code',
      filename: 'bem-pattern.css',
      language: 'CSS3 (BEM)',
      codeLines: [
        '/* Block: standalone reusable component */',
        '.course-card { border: 1px solid #D9E2DC; padding: 1.5rem; }',
        '/* Element: internal child tied to block */',
        '.course-card__title { font-size: 1.25rem; font-weight: 700; }',
        '/* Modifier: visual state or size variation */',
        '.course-card--featured { border-color: #2E7D32; background: #F0FDF4; }',
      ],
      previewTitle: 'Flat 0,1,0 Specificity',
      previewLines: [
        'Zero nested selector chains; effortless overrides everywhere',
        'Self-documenting HTML immediately shows component boundaries',
      ],
      previewAccent: 'Pick one consistent naming convention (BEM, Modules, or Utilities) per codebase.',
      caption: 'Figure 2.67: Flat, maintainable component naming using BEM methodology.',
    },
  }),
  makeWebSlide({
    code: '2.68',
    title: 'Native CSS Nesting (&): Cleaner Stylesheets Without Preprocessors',
    body: [
      'For over a decade, frontend developers needed Sass/SCSS compilers just to nest hover states and child elements cleanly inside a parent rule. Today **Native CSS Nesting (`&`)** works right inside modern browsers with zero build step!',
      'Using **`&`** references the parent selector explicitly: write `&:hover`, `& > h3`, or even media queries (`@media (width >= 768px) { ... }`) nested directly inside `.course-card { ... }`!',
    ],
    bullets: [
      'Explicit `&` Reference: `.btn { background: #2E7D32; &:hover { background: #1B5E20; } }` compiles directly in Chrome/Safari/Firefox!',
      'Inline Responsive Nesting: Keeping a component’s `@media` or `@container` rule nested inside its own class block keeps responsive edits together in one place!',
      'Specificity Note: Under the hood, native nesting wraps the outer selector like `:is(...)`—so `.card, #hero { & p { ... } }` takes `#hero`’s specificity!',
    ],
    notes:
      'Keep native CSS nesting shallow—**maximum 2 to 3 levels deep**!\n\nJust because CSS now lets you nest 6 levels deep does NOT mean you should: deep `.page { .grid { .card { .body { p { span { ... } } } } } }` traps create high specificity and brittle DOM coupling just like legacy Sass.',
    visual: {
      kind: 'web-code',
      filename: 'native-nesting.css',
      language: 'CSS3',
      codeLines: [
        '.nav-link {',
        '  color: var(--fg-primary);',
        '  padding: 0.5rem 0.75rem;',
        '  &:hover { color: #2E7D32; }',
        '  &[aria-current="page"] { font-weight: 700; border-bottom: 2px solid #2E7D32; }',
        '  @media (width >= 768px) { padding: 0.75rem 1rem; }',
        '}',
      ],
      previewTitle: 'Self-Contained Native Nesting',
      previewLines: [
        'Hover, active aria-current & desktop media live inside one block',
        'Runs natively in browsers without Sass or preprocessor setup',
      ],
      previewAccent: 'Limit native CSS nesting to 2-3 levels maximum for flat specificity.',
      caption: 'Figure 2.68: Native CSS3 Nesting (&) for co-located states and breakpoints.',
    },
  }),
  makeWebSlide({
    code: '2.69',
    title: 'Feature Queries (@supports): Progressive CSS Without Browser Breaks',
    body: [
      'Every month CSS ships exciting capabilities (`oklch()`, `subgrid`, `@container`, `text-wrap: balance`). How do you embrace modern CSS features boldly without leaving older browsers broken?',
      'Wrap progressive enhancements inside **`@supports (property: value)`**! Provide a clean, universal baseline first, then enhance inside `@supports`—remembering browsers silently ignore properties they don’t recognize anyway, while `@supports` groups multi-property upgrades safely together!',
    ],
    bullets: [
      'Selector Feature Test: `@supports selector(:has(*)) { ... }` checks whether a browser understands modern selectors cleanly!',
      'Combined Checks: `@supports (display: grid) and (grid-template-columns: subgrid) { ... }` unlocks multi-property upgrades as one atomic unit.',
      'Not Check: `@supports not (backdrop-filter: blur(8px)) { ... }` provides an opaque background fallback cleanly when blur isn’t supported.',
    ],
    notes:
      'Think of sticky glassmorphic navbars (`backdrop-filter: blur(12px)`): on a browser without blur support, `rgba(255,255,255,0.65)` looks too faint and unreadable over text!\n\nInside `@supports (backdrop-filter: blur(12px))`, raise translucency with blur; outside it, keep crisp solid `#FFFFFF` fallback.',
    visual: {
      kind: 'web-code',
      filename: 'supports-fallback.css',
      language: 'CSS3',
      codeLines: [
        '/* Universal readable baseline */',
        '.sticky-nav { background-color: rgba(255, 255, 255, 0.96); }',
        '/* Progressive frosted glass ONLY when blur is supported */',
        '@supports (backdrop-filter: blur(12px)) {',
        '  .sticky-nav {',
        '    background-color: rgba(255, 255, 255, 0.78);',
        '    backdrop-filter: blur(12px);',
        '  }',
        '}',
      ],
      previewTitle: 'Resilient Frosted Header',
      previewLines: [
        'Modern browsers display crisp frosted glass translucency',
        'Older browsers keep high-contrast 96% opaque readable header',
      ],
      previewAccent: 'Use @supports to bundle multi-property visual upgrades cleanly.',
      caption: 'Figure 2.69: Progressive enhancement safeguards using @supports feature queries.',
    },
  }),
  makeWebSlide({
    code: '2.70',
    title: 'CSS Performance & Critical CSS: Keeping First Paint Instant',
    body: [
      'Every external `.css` file listed in `<head>` is **render-blocking**: the browser refuses to draw a single pixel until CSS downloads and builds the CSSOM. Sending a 400KB bloated CSS bundle stalls mobile loads noticeably.',
      'Keep CSS blazing fast by: **1) Pruning unused framework CSS** (Vite/Tailwind tree-shakes unused utilities automatically to ~8KB gzip!), **2) Simplifying complex descendant selectors**, and **3) Inlining tiny Critical Above-the-Fold CSS** cleanly when needed.',
    ],
    bullets: [
      'Right-to-Left Selector Matching: Browsers read `.nav ul li a` **right-to-left** (`a` -> inside `li` -> inside `ul` -> inside `.nav`)! Flat classes like `.nav-link` match instantly.',
      'Coverage Panel Audit: Open Chrome DevTools -> **Coverage** tab to see exact % of unused dead CSS bytes on any page!',
      'Avoid Expensive Global `*` Paint Rules: Never apply heavy `box-shadow` or `filter: blur()` via universal `*`.',
    ],
    notes:
      'That right-to-left browser CSS matching secret surprises almost everyone! If you write `section div span`, the browser grabs EVERY `<span>` on the entire page first, then walks upward checking ancestors.\n\nWriting `.meta-tag` touches ONLY elements carrying `.meta-tag` directly.',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'CSS Performance Audit Benchmarks',
      outputBadge: 'Fast Render',
      dialogFields: [
        { label: 'Production CSS Size', value: 'Target < 20 KB gzipped via tree-shaking/minification' },
        { label: 'Selector Matching', value: 'Browsers evaluate selectors right-to-left (.btn beats div ul a)' },
        { label: 'Unused Bytes Audit', value: 'Chrome DevTools Coverage panel flags dead legacy CSS' },
        { label: 'Critical CSS', value: 'Hero/Header rules available immediately; defer non-critical' },
      ],
      caption: 'Figure 2.70: Optimizing CSS payload size, selector speed, and First Contentful Paint.',
    },
  }),
  makeWebSlide({
    code: '2.71',
    title: 'Typography Scale Lab: Designing a Modular Desktop + Mobile Hierarchy',
    body: [
      'Choosing random font sizes (`13px`, `17px`, `22px`, `29px`, `41px`) makes interfaces feel disjointed. Design a clean **Modular Type Scale** (e.g., Major Third `1.25` ratio or Minor Third `1.2` on mobile stepping up on desktop via `clamp()`).',
      'Limit every application strictly to **5–6 disciplined text roles**: Display `h1`, Section `h2`, Card `h3`, Body `p`, Small UI `14px`, and Eyebrow `12px`—giving users instant scannability at a glance.',
    ],
    bullets: [
      'Display `h1`: `clamp(2rem, 1.4rem + 2.5vw, 3.25rem)` (`32px -> 52px`), weight `800`, `line-height: 1.1`.',
      'Section `h2`: `clamp(1.5rem, 1.2rem + 1.2vw, 2.125rem)` (`24px -> 34px`), weight `700`, `line-height: 1.2`.',
      'Body `p`: `1rem` (`16px`) minimum for comfortable mobile & desktop reading (`line-height: 1.6`).',
    ],
    notes:
      'Remember a cardinal readability rule: **never set paragraph body copy below `15px–16px` (`0.9375rem–1rem`)**, and never let tiny caption labels drop below `12px` (`0.75rem`)!\n\nPairing bold condensed display sizes (`700/800`) with calm readable `400` body weight establishes clear visual hierarchy instantly.',
    visual: {
      kind: 'web-code',
      filename: 'type-scale.css',
      language: 'CSS3',
      codeLines: [
        ':root {',
        '  --text-xs: 0.75rem;   /* 12px uppercase eyebrows */',
        '  --text-sm: 0.875rem;  /* 14px UI controls & captions */',
        '  --text-base: 1rem;    /* 16px comfortable body reading */',
        '  --text-h3: 1.25rem;   /* 20px card & modal headings */',
        '  --text-h2: clamp(1.5rem, 1.2rem + 1.2vw, 2.25rem);',
        '  --text-h1: clamp(2rem, 1.4rem + 2.5vw, 3.25rem);',
        '}',
      ],
      previewTitle: '6-Tier Disciplined Type Scale',
      previewLines: [
        'Mobile phones display crisp legible 32px hero -> 16px body',
        'Desktop monitors expand hero cleanly to 52px via fluid clamp()',
      ],
      previewAccent: 'Restrict typography across the whole project to 5-6 named scale tokens.',
      caption: 'Figure 2.71: Building a fluid 6-tier Modular Type Scale with clamp() tokens.',
    },
  }),
  makeWebSlide({
    code: '2.72',
    title: 'Styling Tooltips, Quotations, Code Snippets & Inline Keyboard Tags (<kbd>)',
    body: [
      'Educational academies and SaaS documentation hubs shine when technical inline elements (`<code>`, `<pre>`, `<kbd>`, `<mark>`) receive thoughtful styling! Plain monospace `<code>` blends poorly without soft pill backgrounds and crisp borders.',
      'Style inline `<code>` cleanly with a subtle green-tinted chip (`font-size: 0.875em`—note `em` matches parent heading sizes!), and give `<kbd>` shortcuts tactile physical keycaps with a crisp bottom `2px` border shadow!',
    ],
    bullets: [
      '`font-size: 0.875em` on `<code>`: Makes monospace characters visually match adjacent sans-serif capital height!',
      'Tactile `<kbd>`: `border: 1px solid #CBD5E1; border-bottom-width: 2px; border-radius: 4px; padding: 0.1em 0.4em;` creates instant keyboard keycaps!',
      '`<mark>` Highlight: Soft mint/amber marker pen (`background: #DCFCE7; color: #14532D; padding: 0 0.25em; border-radius: 3px;`).',
    ],
    notes:
      'Look at why `0.875em` (NOT `0.875rem`!) matters on `<code>`: when `<code>` appears inside a `28px` `<h2>` heading (`How <code>&lt;dialog&gt;</code> Works`), `0.875rem` shrinks down to tiny `14px`, whereas `0.875em` scales gracefully to `24.5px` right alongside the heading!',
    visual: {
      kind: 'web-code',
      filename: 'docs-inline-polish.css',
      language: 'CSS3',
      codeLines: [
        'code:not(pre code) {',
        '  font-family: ui-monospace, SFMono-Regular, monospace;',
        '  font-size: 0.875em; padding: 0.15em 0.4em;',
        '  background: #EDF7EE; color: #1B5E20; border-radius: 0.25rem;',
        '}',
        'kbd { font-size: 0.82em; padding: 0.15em 0.45em; border: 1px solid #94A3B8; border-bottom-width: 2px; border-radius: 0.3rem; }',
      ],
      previewTitle: 'Technical Docs Inline Polish',
      previewLines: [
        'Inline <code> adapts proportionally inside both h2 and p via em',
        '<kbd>Ctrl</kbd> renders as a crisp physical keyboard keycap',
      ],
      previewAccent: 'Use :not(pre code) so inline code pills never restyle multi-line <pre> blocks.',
      caption: 'Figure 2.72: Styling inline <code>, <kbd> keycaps, and highlighted <mark> text.',
    },
  }),
  makeWebSlide({
    code: '2.73',
    title: 'CSS Counters & Borders Lab: Designing a Timeline Component Without Images',
    body: [
      'Visual timelines—for course roadmaps, order tracking, or project milestones—look impressive yet take zero SVG graphics when engineered cleanly with CSS Borders, Pseudo-elements (`::before`), and Counters!',
      'Give the vertical `<ol class="timeline">` a subtle `border-inline-start: 2px solid #C8E6C9`, position crisp green circular counter badges directly onto that vertical rail via each `<li>::before`, and keep semantic `<ol>` markup 100% accessible.',
    ],
    bullets: [
      'Clean Semantic HTML: Just an `<ol>` list with `<h3>` and `<p>` inside each `<li>`—screen readers read step sequence automatically!',
      'Zero Overlapping Text: Give `.timeline-item` generous `padding-inline-start: 2rem` so badge circles sit cleanly on the border line.',
      'Completed vs Active Step: Change ONLY `--dot-bg` on `.timeline-item--done` using CSS variable scoping!',
    ],
    notes:
      'Think about how reusable this pure-CSS pattern is: whether displaying *"4 Steps to Graduate"* or *"Order Shipped -> Out for Delivery -> Delivered"*, zero external image assets load, Dark Mode recolors automatically, and mobile screens wrap multi-line descriptions cleanly beside the vertical line.',
    visual: {
      kind: 'web-code',
      filename: 'css-timeline.css',
      language: 'CSS3',
      codeLines: [
        '.timeline { list-style: none; border-inline-start: 2px solid #C8E6C9; padding-inline-start: 1.75rem; counter-reset: step; }',
        '.timeline li { position: relative; counter-increment: step; padding-bottom: 1.5rem; }',
        '.timeline li::before {',
        '  content: counter(step); position: absolute; inset-inline-start: -2.6rem; top: 0;',
        '  width: 1.6rem; aspect-ratio: 1; border-radius: 50%; background: #2E7D32; color: #FFF;',
        '  display: grid; place-items: center; font-size: 0.75rem; font-weight: 700;',
        '}',
      ],
      previewTitle: 'Pure-CSS Vertical Roadmap',
      previewLines: [
        'Green circular step badges sit centered over the vertical timeline line',
        'Semantic <ol> stays 100% accessible to assistive tools',
      ],
      previewAccent: 'Use position: relative on <li> + inset-inline-start on ::before for clean badges.',
      caption: 'Figure 2.73: Pure-CSS vertical roadmap timeline using counters and borders.',
    },
  }),
  makeWebSlide({
    code: '2.74',
    title: 'Box Model & Margin Debugging Drills: Fixing 5 Common Beginner Spacing Bugs',
    body: [
      'Before moving into Flexbox and Grid layouts in Module III, sharpen your eye by recognizing five classic Box Model bugs beginners encounter daily—and their exact one-line CSS fixes!',
      'From disappearing `padding` on inline `<a>` spans to mysterious horizontal overflow caused by `100% + padding`, every bug has a clear mechanical root cause.',
    ],
    bullets: [
      'Bug 1 — Inline `padding-block` Overlap: `<span style="padding: 20px">` overlaps text lines above/below! Fix: set `display: inline-block;` or `inline-flex;`.',
      'Bug 2 — Top Margin Pushing Whole Header Down: Child `h1 { margin-top: 32px }` leaks outside parent banner! Fix: add `padding-top` or `display: flow-root;` on parent.',
      'Bug 3 — `width: 100%; padding: 20px;` Overflows Screen: Missing `box-sizing: border-box;`!',
    ],
    notes:
      'Look at Bug 1 again—it catches people styling inline tags every single week! Because standard `display: inline` elements (`<span>`, raw `<a>`) completely ignore `width`/`height` and bleed vertical `padding`/`margin-top` over lines above without pushing neighbors away, switching inline pills/buttons to **`display: inline-block`** or **`inline-flex`** solves it cleanly!',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'Top 5 Beginner Box Model Bugs & Fixes',
      outputBadge: 'Debug Drills',
      dialogFields: [
        { label: '1. Inline badge ignores height', value: 'Fix: Set display: inline-flex or inline-block' },
        { label: '2. 100% width + padding spills', value: 'Fix: Universal box-sizing: border-box reset' },
        { label: '3. Child margin pushes banner', value: 'Fix: Use parent padding or display: flow-root' },
        { label: '4. 4px gap under card <img>', value: 'Fix: Set img { display: block; }' },
      ],
      caption: 'Figure 2.74: Rapid diagnosis and resolution of classic CSS Box Model bugs.',
    },
  }),
  makeWebSlide({
    code: '2.75',
    title: 'CSS Cascade & Specificity Mastery Audit: Keeping Codebases Maintainable',
    body: [
      'Great CSS isn’t just making a mockup look right today—it’s writing stylesheets where a teammate six months later can restyle a button in 10 seconds without breaking three unrelated pages!',
      'Adopt four engineering guardrails across every project: **1) Flat `(0, 1, 0)` component classes**, **2) Zero `!important` hacks**, **3) Tokens over raw hexes**, and **4) Co-located component files or clean `@layer` stacks**.',
    ],
    bullets: [
      'Specificity Graph Shape: Plot your CSS file’s specificity from top to bottom—healthy stylesheets look like an upward gentle ramp (Resets `0,0,0` -> Elements `0,0,1` -> Components `0,1,0` -> Utilities)!',
      'Delete Unused Overrides: Whenever adding a new rule, ask if you can edit the conflicting source rule cleanly instead of piling another override on top.',
      'Semantic States Over Classes: Prefer `[aria-expanded="true"]` and `:disabled` directly over redundant `.is-open` / `.is-disabled` clones.',
    ],
    notes:
      'Think of a messy CSS codebase like repainting a wall 12 times because nobody cleaned off peeling paint underneath. Whenever Chrome DevTools shows 6 strikethrough overrides piled atop one element, refactor cleanly back to one clear class or `@layer`!',
    visual: {
      kind: 'web-cascade',
      rules: [
        { selector: '@layer reset (*)', specificity: '(0, 0, 0)', wins: false, detail: 'Flat foundation baseline' },
        { selector: '@layer base (h1, p, a)', specificity: '(0, 0, 1)', wins: false, detail: 'Semantic defaults' },
        { selector: '@layer components (.card)', specificity: '(0, 1, 0)', wins: false, detail: 'Flat reusable blocks' },
        { selector: '@layer utilities (.mt-4)', specificity: '(0, 1, 0)', wins: true, detail: 'Final atomic tweaks win cleanly' },
      ],
      caption: 'Figure 2.75: Healthy Specificity Pyramid organized by Cascade Layers.',
    },
  }),
  makeWebSlide({
    code: '2.76',
    title: 'Full Style Sheet Walkthrough: Assembling a Real Base + Theme Stylesheet',
    body: [
      'Let us stitch Slides `2.1–2.75` together into the exact clean folder structure of a real website’s CSS foundation: **Tokens (`:root`)** -> **Modern Reset (`@layer base`)** -> **Typography Scale** -> **Buttons, Forms & Cards (`@layer components`)**.',
      'Notice how readable, logical, and calm this architecture stays: zero `#id` overrides, zero `!important`, full Dark Mode readiness, mobile `16px` input safety, and WCAG AA verified Intech Green colors!',
    ],
    bullets: [
      'Load Order Matters: Always import `tokens.css` -> `reset.css` -> `typography.css` -> `components.css` cleanly.',
      'Self-Checking Tokens: Using `var(--accent-primary)` everywhere ensures brand tweaks propagate globally.',
      'Ready for Layout: Once this base sheet loads, dropping Flexbox/Grid containers in Module III snaps everything together cleanly!',
    ],
    notes:
      'Bookmark this exact starter template for every brand-new HTML/CSS project you launch! Having clean `:root` tokens, `border-box`, `img { display: block; max-width: 100%; height: auto; }`, inherited form fonts, and accessible focus rings wired on minute 1 eliminates 80% of early CSS friction.',
    visual: {
      kind: 'web-code',
      filename: 'app-base.css',
      language: 'CSS3',
      codeLines: [
        '@layer base, components, utilities;',
        ':root { --brand: #2E7D32; --surface: #FFFFFF; --ink: #0F172A; }',
        '@layer base {',
        '  *, *::before, *::after { box-sizing: border-box; }',
        '  body { margin: 0; font: 1rem/1.6 system-ui, sans-serif; color: var(--ink); }',
        '  img { display: block; max-width: 100%; height: auto; }',
        '  :focus-visible { outline: 3px solid #66BB6A; outline-offset: 2px; }',
        '}',
      ],
      previewTitle: 'Production CSS Foundation',
      previewLines: [
        'Clean @layer hierarchy prevents specificity conflicts',
        'Mobile-safe images, accessible focus rings & crisp defaults',
      ],
      previewAccent: 'Every component in Modules III & IV builds cleanly atop this exact foundation.',
      caption: 'Figure 2.76: Unified production CSS3 starter foundation.',
    },
  }),
  makeWebSlide({
    code: '2.77',
    title: 'Cross-Browser CSS Compatibility: CanIUse, Vendor Prefixes & Autoprefixer',
    body: [
      'A sleek UI feature tested only in desktop Chrome can break quietly on iPhone Safari or older Android WebViews if experimental CSS properties aren’t checked. Before shipping brand-new CSS properties, verify real-world browser share on **caniuse.com** or MDN Baseline badges!',
      'Modern browsers dropped nearly all `-webkit-` and `-moz-` prefixes—today only a handful of properties (`-webkit-line-clamp`, `-webkit-backdrop-filter` for older Safari) still benefit, handled automatically at build time by **Autoprefixer / Lightning CSS**.',
    ],
    bullets: [
      'Baseline Widely Available: Green MDN Baseline badges mean a CSS feature works cleanly across Chrome, Edge, Firefox, and Safari for 30+ months!',
      'iPhone Safari Reality Check: Remember ALL browsers on iOS (Chrome iOS, Edge iOS) run Apple WebKit underneath—test iOS Safari specifically!',
      'Autoprefixer Rule: Never type `-webkit-border-radius` or `-moz-box-shadow` manually in 2027—those prefixes expired a decade ago!',
    ],
    notes:
      'That iPhone iOS rule catches Windows/Android developers off guard constantly: running Chrome on an iPhone does NOT use Google’s Blink engine—Apple requires WebKit underneath!\n\nAlways verify `backdrop-filter`, `svh/dvh`, and sticky positioning on Safari/WebKit via responsive testing or real iPhones.',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'Cross-Browser Compatibility Workflow',
      outputBadge: 'Baseline Check',
      dialogFields: [
        { label: '1. Check MDN / CanIUse', value: 'Verify Baseline Widely Available before relying on feature' },
        { label: '2. Wrap Progressive UI', value: 'Use @supports(...) + readable baseline fallback' },
        { label: '3. Build Auto-Prefixing', value: 'Vite / LightningCSS adds needed -webkit- automatically' },
        { label: '4. Test Safari/WebKit', value: 'Catch iOS font zoom, vh quirks & backdrop-filter early' },
      ],
      caption: 'Figure 2.77: Checking MDN Baseline support and automated CSS prefixing.',
    },
  }),
  makeWebSlide({
    code: '2.78',
    title: 'CSS Selectors & Units Cheat Sheet: High-Yield Reference Guide',
    body: [
      'Keep this single-glance mental index handy whenever styling new interfaces: **Selectors** target elements accurately without heavy IDs; **Units** honor user accessibility while scaling fluidly; **Tokens** keep color and rhythm unified.',
      'Notice how clean modern CSS3 feels compared to old 2010 hacks: zero `float` clearfixes, zero pixel-locked fonts, zero guessing dark mode hexes across 40 files!',
    ],
    bullets: [
      'Top 5 Power Selectors: `.class`, `[data-state="..."]`, `> ` direct child, `:is()/:where()`, and `:has()` parent selector.',
      'Top 5 Units: `rem` (type/spacing), `em` (button padding/icons), `px` (borders), `svh`/`dvh` (viewport height), `ch` (paragraph width).',
      'Top 5 Box Rules: `border-box`, `margin-inline: auto`, `padding-block`, `aspect-ratio` + `object-fit`, `outline-offset`.',
    ],
    notes:
      'Review any single slide where a selector or unit still feels fuzzy before moving on to Module III! Mastery of **Specificity `(A, B, C)`**, **`border-box`**, **`rem` vs `em`**, and **Logical Properties** forms the bedrock of responsive Flexbox and Grid engineering.',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'Module II Quick-Reference Index',
      outputBadge: 'Cheat Sheet',
      dialogFields: [
        { label: 'Selectors & Cascade', value: 'Specificity (ID, Class, Element), @layer, :is/:where/:has' },
        { label: 'Box Model & Logical', value: 'border-box, margin collapse, inline/block properties' },
        { label: 'Units & Math', value: 'rem, em, svh/dvh, ch, calc(), min(), fluid clamp()' },
        { label: 'Color & Typography', value: 'Tokens, OKLCH/HSL, color-mix, WCAG 4.5:1, tabular-nums' },
      ],
      caption: 'Figure 2.78: Unified Module II CSS3 reference across selectors, boxes, and tokens.',
    },
  }),
  makeWebSlide({
    code: '2.79',
    title: 'Practice Challenge Blueprint: Styling a Complete Multi-Theme Profile Page',
    body: [
      'Before locking in Module II, challenge yourself in the **RWD Practice Studio** (or your local editor) to style a complete **Student Profile & Certificate Verification Card** using zero layout positioning frameworks yet—just pure Box Model, Typography, Color Tokens, and Interactive States!',
      'Implement: **1)** `:root` semantic Light/Dark tokens, **2)** `box-sizing: border-box` reset, **3)** fluid `clamp()` heading, **4)** circular `aspect-ratio: 1; object-fit: cover;` avatar, **5)** `tabular-nums` score badge, and **6)** crisp `:focus-visible` buttons.',
    ],
    bullets: [
      'Verify Zero `margin-top` Collapse Bugs: Add generous card `padding: 1.5rem` cleanly.',
      'Verify Keyboard Focus: Tab cleanly onto every link/button and confirm high-contrast `#66BB6A`/`#2E7D32` focus rings appear.',
      'Verify Contrast: Inspect foreground vs background ratios (`>= 4.5:1`) in DevTools Color Picker!',
    ],
    notes:
      'Hands-on muscle memory beats passive reading 10-to-1! Even building a single crisp profile card—tuning `padding`, testing `:hover` vs `:focus-visible`, and flipping `data-theme="dark"`—solidifies every concept from Slides `2.1–2.78`.',
    visual: {
      kind: 'web-code',
      filename: 'profile-challenge.css',
      language: 'CSS3',
      codeLines: [
        '.profile-card {',
        '  max-width: 34rem; margin-inline: auto; padding: 1.75rem;',
        '  background: var(--bg-surface); border: 1px solid #D9E2DC; border-radius: 1.25rem;',
        '}',
        '.profile-card__avatar { width: 5rem; aspect-ratio: 1; border-radius: 50%; object-fit: cover; }',
        '.profile-card__score { font-variant-numeric: tabular-nums; font-weight: 800; color: #2E7D32; }',
      ],
      previewTitle: 'Module II Capstone Styling Goal',
      previewLines: [
        'Centered card fits 320px phones cleanly without horizontal scroll',
        'Crisp circular avatar, tabular exam badge & accessible buttons',
      ],
      previewAccent: 'Test both Light Mode & Dark Mode plus keyboard Tab focus before moving on!',
      caption: 'Figure 2.79: Module II practical styling challenge blueprint.',
    },
  }),
  makeWebSlide({
    code: '2.80',
    title: 'Module II Review & Certification Exam Readiness (CSS3 Core & Styling)',
    body: [
      'Congratulations on completing **80 deep CSS3 Core slides (160 slides cumulative!)**! You now command the full CSSOM pipeline, specificity mathematics `(A, B, C)`, Cascade Layers (`@layer`), `border-box` geometry, fluid `clamp()` scales, OKLCH/HSL/token theming, WCAG contrast safety, and crisp editorial typography.',
      'In **Module III**, we unlock full spatial mastery: **CSS Display, Positioning (`sticky`, `fixed`, `absolute`), Stacking Contexts (`z-index`), complete 1D Flexbox, complete 2D CSS Grid (`subgrid`, `auto-fit`), and Mobile-First + Container-Query Responsive Architecture!**',
    ],
    bullets: [
      'Key Exam Focus 1: Specificity scoring (`#id` beats 100 `.classes`), `:where()` = `0` weight, `:is()`/`not()` = heaviest argument, later source order breaks ties.',
      'Key Exam Focus 2: `border-box` vs `content-box`, vertical margin collapse rules, `outline` vs `border` layout impact, `em` vs `rem` vs `svh`/`dvh`.',
      'Key Exam Focus 3: WCAG AA contrast (`4.5:1` body, `3:1` large/UI), unitless `line-height`, `16px` mobile input zoom protection, and `aspect-ratio` + `object-fit`.',
    ],
    notes:
      'Quick 3-question self-test before attempting the Module II Exam:\n\n1) If `.card` (`0,1,0`) is on line 10 and `.featured` (`0,1,0`) is on line 50, which wins regardless of `<div class="featured card">` HTML order? (`.featured` on line 50!)\n2) Why does `img` sometimes show a `4px` gap underneath inside a card? (Inline descender baseline—fix with `display: block;`!)\n3) Which unit respects user zoom best for font-size while avoiding nested compounding? (`rem`!)\n\nGreat work—open Module III when ready to master layouts!',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'Module II Mastery Checkpoint Complete',
      outputBadge: '160 / 320 Slides',
      dialogFields: [
        { label: 'Selectors & Cascade', value: 'Combinators, :is/:where/:has, Specificity & @layer (2.1-2.16)' },
        { label: 'Box & Sizing Units', value: 'border-box, Logical props, rem/svh/ch, clamp() (2.17-2.26)' },
        { label: 'Color & Media Framing', value: 'HSL/OKLCH, Tokens, color-mix, aspect-ratio & object-fit (2.27-2.45)' },
        { label: 'Typography & Polish', value: 'Variable WOFF2, WCAG 4.5:1, Dark Mode, Print & BEM (2.46-2.80)' },
      ],
      caption: 'Figure 2.80: Module II CSS3 Core mastery summary & exam readiness.',
    },
  }),
];
