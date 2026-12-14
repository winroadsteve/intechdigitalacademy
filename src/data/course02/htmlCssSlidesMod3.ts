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

// Module III: Positioning, Flexbox, CSS Grid & Responsive Architecture — 80 Illustrated Slides (3.1 - 3.80)
export const RWD_MOD3_SLIDES: CourseModuleSection[] = [
  makeWebSlide({
    code: '3.1',
    title: 'Normal Document Flow: Block vs Inline vs Inline-Block Formatting',
    body: [
      'Before arranging cards with Flexbox or Grid, understand CSS’s default engine: **Normal Document Flow**. Without any layout overrides, every HTML element obeys one of two fundamental flow personalities: **Block** (`<p>`, `<section>`, `<div>`, `<h1>`) or **Inline** (`<a>`, `<span>`, `<strong>`, `<em>`).',
      'Block boxes start on a new line and stretch across `100%` of available parent width; Inline boxes sit side-by-side inside text lines—yet ignore `width`, `height`, and vertical `margin-top/bottom`! Switching an inline badge or nav button to **`display: inline-block`** keeps it side-by-side *while unlocking* padding, width, and height.',
    ],
    bullets: [
      'Block Defaults: Respects `width`, `height`, `margin`, `padding`, and stacks vertically top-to-bottom.',
      'Inline Defaults: Flows horizontally along baselines; ignores `width`/`height` and overlaps vertical `padding` across neighbor lines!',
      '`display: flow-root;`: Creates a clean Block Formatting Context (`BFC`) trapping internal floats and child margins inside the parent cleanly.',
    ],
    notes:
      'Think of Normal Flow as your built-in responsive safety net! On a `320px` smartwatch or narrow mobile phone, plain semantic HTML inside Normal Flow already stacks cleanly top-to-bottom with zero overlap.\n\nOnly activate Flexbox or Grid when elements genuinely need side-by-side rows, split alignments, or multi-column tracks.',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'CSS Display Behavior Comparison',
      outputBadge: 'Normal Flow',
      dialogFields: [
        { label: 'display: block', value: 'Full width, new line, honors width/height/all margins' },
        { label: 'display: inline', value: 'Flows inline, ignores width/height & top/bottom margin' },
        { label: 'display: inline-block', value: 'Flows inline AND honors width/height/padding cleanly' },
        { label: 'display: flow-root', value: 'Modern clearfix BFC locking inner floats & margins' },
      ],
      caption: 'Figure 3.1: Comparing block, inline, inline-block, and flow-root formatting.',
    },
  }),
  makeWebSlide({
    code: '3.2',
    title: 'Hiding Elements Properly: display: none vs visibility: hidden vs opacity: 0 vs .sr-only',
    body: [
      'Beginners frequently treat `display: none`, `visibility: hidden`, and `opacity: 0` as identical invisibility switches—yet each behaves radically differently for **layout space**, **mouse clicks**, **animations**, and **screen readers**!',
      'Choosing the wrong hiding technique can leave invisible ghost buttons trapping user clicks or erase accessible labels completely for blind visitors.',
    ],
    bullets: [
      '`display: none;`: Removes element completely from layout (zero space!) AND hides it from screen readers & Tab order; cannot smoothly transition `opacity` cleanly without `@starting-style`.',
      '`visibility: hidden;`: Invisible and unclickable, STILL reserves empty physical layout space, hidden from screen readers.',
      '`opacity: 0;`: Transparent and transitionable, YET still occupies space, steals mouse clicks (unless `pointer-events: none;`), AND remains keyboard-focusable! Use `.sr-only` for screen-reader-only text.',
    ],
    notes:
      'Keep this exact 4-row decision chart memorized forever! Whenever hiding a closed mobile menu completely, pair `display: none` or `inert` so keyboard `Tab` cannot enter off-screen links.\n\nWhenever hiding text visually *while keeping it spoken aloud* for screen readers (e.g., an icon-only button or skip link), ALWAYS use the standard `.sr-only` clip pattern—never `display: none`!',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'Four Ways to Hide UI Elements in CSS',
      outputBadge: 'Visibility Matrix',
      dialogFields: [
        { label: 'display: none', value: '0px layout space | Unclickable | Hidden from Screen Readers' },
        { label: 'visibility: hidden', value: 'Keeps empty space | Unclickable | Hidden from Screen Readers' },
        { label: 'opacity: 0', value: 'Keeps space | Still clickable! | Still read by Screen Readers' },
        { label: '.sr-only (clip-path)', value: '1px visual box | Screen Readers STILL read it cleanly!' },
      ],
      caption: 'Figure 3.2: Layout, click, and accessibility impact of CSS hiding methods.',
    },
  }),
  makeWebSlide({
    code: '3.3',
    title: 'CSS Position Foundations: static vs relative Offsets & Containing Blocks',
    body: [
      'Every element defaults to **`position: static`**, ignoring `top`, `right`, `bottom`, `left`, and `z-index`. Switching an element to **`position: relative`** leaves its **original box footprint intact** in normal flow while allowing micro-nudges via `top`/`left` (`inset`).',
      'More importantly, `position: relative` serves a second architectural job: acting as the **anchoring coordinate frame ("Containing Block")** for any `position: absolute` notification badge or icon placed inside it!',
    ],
    bullets: [
      'Flow Space Preserved: Nudging a `relative` box down `10px` does NOT pull neighboring elements upward behind it—leaving its original slot intact.',
      'Zero-Offset Anchor: Writing `.icon-btn { position: relative; }` with zero `top/left` offsets simply anchors child badges cleanly inside that button!',
      'Modern `inset` Shorthand: Write `inset: 0;` instead of four lines (`top: 0; right: 0; bottom: 0; left: 0;`)!',
    ],
    notes:
      'Think of `position: relative` like standing up slightly off your assigned chair in a theater: visually you shifted a few inches left, yet nobody else is allowed to sit in your empty chair!\n\nEven better: use `transform: translate(...)` instead of `position: relative; top: 10px` whenever animating subtle hover lifts so the GPU handles motion cleanly.',
    visual: {
      kind: 'web-code',
      filename: 'position-relative.css',
      language: 'CSS3',
      codeLines: [
        '/* Anchor frame for child notification badge */',
        '.notif-btn { position: relative; display: inline-flex; }',
        '/* Nudge badge into top-right corner of button cleanly */',
        '.notif-badge {',
        '  position: absolute;',
        '  inset-block-start: -6px;',
        '  inset-inline-end: -6px;',
        '}',
      ],
      previewTitle: 'Anchored Notification Badge',
      previewLines: [
        '.notif-btn stays inside normal navbar Flexbox flow',
        'Badge locks cleanly to button top-right corner across all screens',
      ],
      previewAccent: 'Always put position: relative on the parent wrapper before positioning badges absolute.',
      caption: 'Figure 3.3: Using position: relative as an anchoring coordinate frame.',
    },
  }),
  makeWebSlide({
    code: '3.4',
    title: 'CSS position: absolute — Removing Elements From Flow & Anchoring Overlays',
    body: [
      'Setting **`position: absolute`** pulls an element **completely out of normal flow** (occupying `0px` space so neighbors slide together as if it never existed) and pins it relative to its **nearest positioned ancestor** (any parent with `relative`, `absolute`, `fixed`, or `sticky`—never `static`!).',
      'If NO ancestor is positioned, the element flies wildly all the way out to the document viewport (`<html>`)! That explains 90% of floating `"HOT"` badges jumping randomly to the top-right corner of your screen.',
    ],
    bullets: [
      'Full Overlay Stretch: `.overlay { position: absolute; inset: 0; }` stretches edge-to-edge across its `position: relative` parent card!',
      'Badge Pinning: Pair `top: 0.75rem; right: 0.75rem;` (or logical `inset-inline-end`) on card *"Best Seller"* ribbons.',
      'Warning — NEVER Build Whole Page Layouts with `absolute`! Overlapping text boxes shatter on smaller phones or zoomed fonts; reserve `absolute` solely for badges, dropdowns, and card overlays.',
    ],
    notes:
      'Notice one more modern trick: centering an unknown-size modal or Play icon cleanly over a video thumbnail!\n\nPair `position: absolute; inset: 0; margin: auto; width: fit-content; height: fit-content;`—OR even simpler in Module III, skip `absolute` entirely and stack both thumbnail + Play icon inside a single **CSS Grid cell (`grid-area: 1 / 1`)**!',
    visual: {
      kind: 'web-code',
      filename: 'absolute-overlay.css',
      language: 'CSS3',
      codeLines: [
        '.video-card { position: relative; overflow: hidden; border-radius: 1rem; }',
        '.video-card__scrim {',
        '  position: absolute;',
        '  inset: 0; /* Replaces top:0; right:0; bottom:0; left:0; */',
        '  background: linear-gradient(to top, rgba(0,0,0,0.72), transparent);',
        '}',
      ],
      previewTitle: 'Full-Bleed Card Gradient Scrim',
      previewLines: [
        'Dark gradient hugs video bottom cleanly without distorting layout',
        'Forgetting position: relative on .video-card leaks scrim onto whole page!',
      ],
      previewAccent: 'Use inset: 0 shorthand for crisp edge-to-edge absolute overlays.',
      caption: 'Figure 3.4: Anchoring full-bleed overlays cleanly with position: absolute and inset.',
    },
  }),
  makeWebSlide({
    code: '3.5',
    title: 'Fixed vs Sticky Positioning (And Fixing the Parent overflow: hidden Trap!)',
    body: [
      'Pinned navigation headers, floating *"Back to Top"* buttons, and persistent table of contents sidebars rely on **`position: fixed`** or **`position: sticky`**. Know their sharp difference: **`fixed`** rips the element out of flow and glues it permanently to the **browser viewport**; **`sticky`** stays smoothly inside normal flow *until* scroll reaches its threshold (`top: 1rem`), then sticks **only while its parent container remains in view**!',
      'Why does `position: sticky` mysteriously fail 80% of the time? Check every ancestor up to `<body>`! If ANY ancestor uses **`overflow: hidden`** or **`overflow: auto`**, sticky breaks completely! Swap ancestor `overflow: hidden` for **`overflow: clip`** to keep rounded clipping *without* breaking sticky!',
    ],
    bullets: [
      'Fixed Header Offset: Because `fixed` elements leave normal flow (`0px` height), add matching `padding-top` to `<main>` so page titles aren’t buried underneath!',
      'Sticky Header Advantage: Keeps natural navbar height automatically—no overlapping content at page top!',
      '`overflow: clip;` Fix: Visually clips horizontal overflow cleanly while preserving `position: sticky` inside ancestors!',
    ],
    notes:
      'Remember two conditions required for `position: sticky` to stick:\n\n1) You MUST specify at least one inset offset (`top: 0;` or `top: 1.5rem;`)—`position: sticky;` alone does nothing!\n2) NO ancestor may have `overflow: hidden` (use `overflow: clip;` instead!), AND inside Flexbox/Grid ensure the sticky sidebar isn’t stretched to full `100%` height (`align-self: start;`).',
    visual: {
      kind: 'web-code',
      filename: 'sticky-sidebar.css',
      language: 'CSS3',
      codeLines: [
        '/* Clip page overflow WITHOUT breaking sticky sidebars! */',
        '.page-layout { overflow-x: clip; display: grid; grid-template-columns: 260px 1fr; }',
        '.docs-sidebar {',
        '  position: sticky;',
        '  top: 5rem;',
        '  align-self: start; /* CRUCIAL in Flex/Grid so sidebar can travel! */',
        '}',
      ],
      previewTitle: 'Rock-Solid Sticky Sidebar',
      previewLines: [
        'Sidebar scrolls normally, then locks neatly 5rem from viewport top',
        'overflow-x: clip + align-self: start prevent common sticky failures',
      ],
      previewAccent: 'Always pair position: sticky inside Flex/Grid with align-self: start.',
      caption: 'Figure 3.5: Solving the sticky positioning overflow trap and align-self rule.',
    },
  }),
  makeWebSlide({
    code: '3.6',
    title: 'Mastering z-index, Stacking Contexts & isolation: isolate',
    body: [
      'Setting `z-index: 999999;` on a dropdown only to watch it STILL slide underneath a faint card badge baffles nearly every developer eventually! Why? Because **`z-index` is NOT global across the whole document**—it only competes inside its local **Stacking Context**!',
      'New isolated Stacking Contexts get created silently whenever a parent sets **`position` + `z-index`**, **`opacity < 1`**, **`transform`**, **`filter`**, **`backdrop-filter`**, or **`isolation: isolate;`**. Children inside a `z-index: 1` parent can NEVER rise above a `z-index: 2` sibling—even with `z-index: 99999`!',
    ],
    bullets: [
      '`isolation: isolate;`: Cleanly creates a brand-new local stacking context on a card/header with zero `opacity`/`transform` hacks—keeping negative `z-index: -1` decorative `::before` backgrounds safely trapped inside that card!',
      'Disciplined Z-Scale Tokens: Define `--z-sticky: 20; --z-dropdown: 40; --z-modal: 60; --z-toast: 80;` in `:root`—never random `9999` arms races!',
      'Top Layer `<dialog>` & `[popover]`: Browser Top Layer elements always sit above EVERY `z-index` automatically.',
    ],
    notes:
      'Think of Stacking Contexts like numbered folders: Folder #1 holds Pages `1` through `99999`, while Folder #2 sits directly on top of Folder #1 holding Page `1`. Page `99999` inside Folder #1 STILL sits behind Folder #2!\n\nUsing **`isolation: isolate`** on components keeps decorative z-indexes tidy and prevents negative backgrounds from disappearing behind `<body>`.',
    visual: {
      kind: 'web-code',
      filename: 'stacking-isolate.css',
      language: 'CSS3',
      codeLines: [
        ':root { --z-nav: 20; --z-popover: 40; --z-modal: 60; }',
        '.hero-card {',
        '  position: relative;',
        '  isolation: isolate; /* Traps decorative z-index:-1 glow safely inside card! */',
        '}',
        '.hero-card__glow { position: absolute; inset: 0; z-index: -1; }',
      ],
      previewTitle: 'Contained Stacking Contexts',
      previewLines: [
        'Negative z-index glow renders above card fill yet behind text',
        'Standardized z-tokens stop 999999 z-index battles forever',
      ],
      previewAccent: 'Use isolation: isolate to create clean local z-index sandboxes.',
      caption: 'Figure 3.6: Taming z-index stacking contexts using isolation: isolate and tokens.',
    },
  }),
  makeWebSlide({
    code: '3.7',
    title: 'CSS Overflow Control, Scroll Snap Carousels & Multi-Column Flow',
    body: [
      'When content exceeds a container’s boundary, **`overflow`** chooses how to react: `visible` (default spill), `hidden` (clips + locks scroll), **`clip`** (clips cleanly *without* disabling `sticky`!), or **`auto`** (shows clean scrollbars ONLY when needed).',
      'For horizontal mobile card carousels or slide decks, CSS **`scroll-snap-type: x mandatory;`** paired with **`scroll-snap-align: start;`** creates native touch-physics snapping with zero JavaScript carousel libraries! Meanwhile, **`columns: 2 18rem;`** flows long glossaries or links into balanced newspaper columns automatically.',
    ],
    bullets: [
      '`overflow-x: auto; overscroll-behavior: contain;`: Stops horizontal carousel or sidebar scrolling from accidentally bouncing the whole outer page when reaching the end!',
      'Scroll Snap Padding: Add `scroll-padding-inline: 1rem;` on the scroll container so snapped cards align neatly with page gutters.',
      'Multi-Column Cards: Pair `columns: 20rem;` with `break-inside: avoid;` on children so glossary cards never split mid-box between columns.',
    ],
    notes:
      'Think twice before writing `overflow: hidden;` globally on `<body>` or `<main>` just to patch a layout bug! `overflow: hidden` hides the symptom while breaking screen-reader scroll offsets and `position: sticky`.\n\nFind and fix the real overflowing element width—or use `overflow-x: clip;` responsibly.',
    visual: {
      kind: 'web-code',
      filename: 'scroll-snap.css',
      language: 'CSS3',
      codeLines: [
        '.carousel-track {',
        '  display: flex; gap: 1rem;',
        '  overflow-x: auto;',
        '  scroll-snap-type: x mandatory;',
        '  scroll-padding-inline: 1rem;',
        '  overscroll-behavior-x: contain;',
        '}',
        '.carousel-slide { flex: 0 0 85%; scroll-snap-align: start; }',
      ],
      previewTitle: 'Smooth Touch Scroll-Snap Carousel',
      previewLines: [
        'Swipe snaps cleanly card-by-card with native 60fps phone inertia',
        'Zero external carousel JavaScript bundle required',
      ],
      previewAccent: 'Pair scroll-snap-type with overscroll-behavior: contain for clean mobile UX.',
      caption: 'Figure 3.7: Native horizontal scroll-snap carousels and safe overflow clipping.',
    },
  }),
  makeWebSlide({
    code: '3.8',
    title: '1D Flexbox Mastery: Flex Container, Flex Items & Main vs Cross Axes',
    body: [
      '**CSS Flexbox (`display: flex;`)** revolutionized web layout by solving one-dimensional alignment effortlessly along a **row** or **column**. Unlike floating hacks of the past, setting `display: flex;` on a parent automatically turns its direct children into **Flex Items** that stretch equal height, align cleanly, and distribute space dynamically.',
      'Always anchor your mental model on **two perpendicular axes**: the **Main Axis** (direction items flow—horizontal `row` by default) and the **Cross Axis** (perpendicular—vertical when `row`). When you flip `flex-direction: column;`, those two axes **rotate 90 degrees**!',
    ],
    bullets: [
      'Direct Children Only: `display: flex` affects ONLY immediate children—grandkids inside cards still use Normal Flow unless styled separately!',
      'Main Axis Control -> `justify-content`: Distributes extra space along the direction items travel.',
      'Cross Axis Control -> `align-items`: Aligns items perpendicularly across the track height/width.',
    ],
    notes:
      'Memorizing **Axes Rotate with `flex-direction`** removes 90% of Flexbox confusion forever!\n\nIn `flex-direction: row`, `justify-content: center` centers **horizontally** and `align-items: center` centers **vertically**. Switch to `flex-direction: column`, and instantly `justify-content: center` centers **vertically** while `align-items: center` centers **horizontally**!',
    visual: {
      kind: 'web-flexgrid',
      mode: 'flex',
      containerRule: 'display: flex; flex-direction: row; justify-content: space-between; align-items: center; gap: 1rem;',
      items: [
        { label: 'Brand Logo', note: 'Main start (auto)' },
        { label: 'Nav Links', note: 'Cross centered' },
        { label: 'Enroll CTA', note: 'Main end (auto)' },
      ],
      caption: 'Figure 3.8: Flex container axes and immediate child alignment in 1D Flexbox.',
    },
  }),
  makeWebSlide({
    code: '3.9',
    title: 'Flex Direction & Wrapping: row, column, flex-wrap & flex-flow',
    body: [
      'Flexbox defaults to `flex-direction: row; flex-wrap: nowrap;`—meaning if 8 feature badges sit inside a `360px` phone row, Flexbox tries stubbornly to cram all 8 onto one line until they squish or overflow!',
      'Adding **`flex-wrap: wrap;`** lets items flow cleanly onto additional rows whenever space runs short, paired cleanly with **`gap: 0.75rem 1rem;`** (row-gap / column-gap) so wrapped rows breathe effortlessly.',
    ],
    bullets: [
      '`flex-direction: column;` on mobile -> `row;` at `768px`: Classic responsive stack-to-row pattern!',
      'Warning on `row-reverse` / `column-reverse`: Reversing visual order does NOT change keyboard `Tab` or screen-reader DOM order—avoid reversing interactive forms/links!',
      '`flex-flow: row wrap;`: Crisp shorthand combining `flex-direction` and `flex-wrap`.',
    ],
    notes:
      'Always test wrapping tag lists, footer link bars, and button groups at `320px` width! Adding `flex-wrap: wrap; gap: 0.75rem;` lets multi-button hero CTAs (*"Start Free Lesson"* + *"Download Syllabus PDF"*) sit cleanly side-by-side on desktop and stack nicely without colliding on phones.',
    visual: {
      kind: 'web-code',
      filename: 'flex-wrap-cta.css',
      language: 'CSS3',
      codeLines: [
        '.cta-group {',
        '  display: flex;',
        '  flex-wrap: wrap; /* Stacks cleanly on narrow phones automatically! */',
        '  align-items: center;',
        '  gap: 0.75rem 1rem;',
        '}',
        '.filter-chips { display: flex; flex-flow: row wrap; gap: 0.5rem; }',
      ],
      previewTitle: 'Self-Wrapping Action Rows',
      previewLines: [
        'Primary + Secondary CTAs sit side-by-side when space allows',
        'Wrap gracefully with exact 0.75rem vertical gap on 320px phones',
      ],
      previewAccent: 'Avoid row-reverse on interactive navigation where Tab order must match sight.',
      caption: 'Figure 3.9: Graceful wrapping with flex-wrap and multi-axis gap spacing.',
    },
  }),
  makeWebSlide({
    code: '3.10',
    title: 'Main Axis Distribution: justify-content (space-between, evenly, safe center)',
    body: [
      'When flex items occupy less width than their container, **`justify-content`** controls how leftover empty space gets distributed along the **Main Axis**.',
      'Master every option accurately: `flex-start`, `center`, `flex-end`, **`space-between`** (first & last flush to outer edges—ideal for navbar logo vs CTA!), **`space-around`** (half-gaps on outer edges), and **`space-evenly`** (mathematically equal gaps including outer edges!).',
    ],
    bullets: [
      '`gap` + `justify-content`: Still keep `gap: 1rem;` even with `space-between` so items never kiss when shrinking toward wrapping!',
      '`justify-content: safe center;`: Genius safety keyword—if a tall/wide child overflows its centered container, `safe center` prevents the top/left edge from clipping off-screen out of scroll reach!',
      'Splitting One Item Far Right: Keep `justify-content: flex-start` and apply **`margin-inline-start: auto;`** onto just the last navbar item!',
    ],
    notes:
      'That **`margin-inline-start: auto;`** trick inside Flexbox is pure magic! Suppose your `<nav>` has `[Logo] [Courses] [Pricing] ... [Login] [Sign Up]`.\n\nIf you used `space-between`, every link spreads awkwardly apart; instead put `gap: 1.5rem;` normally and put `margin-inline-start: auto;` ONLY on `[Login]`—pushing `[Login] [Sign Up]` cleanly to the right edge while `[Courses] [Pricing]` stay nicely grouped beside `[Logo]`!',
    visual: {
      kind: 'web-flexgrid',
      mode: 'flex',
      containerRule: 'display: flex; align-items: center; gap: 1.25rem; (.login { margin-inline-start: auto; })',
      items: [
        { label: 'Logo', note: 'Start group' },
        { label: 'Courses', note: '1.25rem gap' },
        { label: 'Login (auto)', note: 'margin-inline-start: auto' },
        { label: 'Enroll', note: 'End group' },
      ],
      caption: 'Figure 3.10: Grouping split navbar links using auto margins and justify-content.',
    },
  }),
  makeWebSlide({
    code: '3.11',
    title: 'Cross Axis Alignment: align-items vs align-content vs align-self',
    body: [
      'Confusing `align-items` with `align-content` trips up even intermediate CSS developers! Here is the crystal-clear rule: **`align-items`** aligns individual items within *their single row*; **`align-content`** packs **multiple wrapped rows** together as a whole when `flex-wrap: wrap` creates 2+ lines!',
      'Need just **one single child** inside a stretched row to break rank (e.g., aligning an avatar to the `flex-start` top while title stays `center`)? Override it cleanly on the child using **`align-self`**!',
    ],
    bullets: [
      '`align-items: stretch;` (default!): Automatically forces unequal-text side-by-side cards to share **identical height**!',
      '`align-items: baseline;`: Aligns bottom ink lines of mismatched font sizes (e.g., huge `36px` price beside tiny `14px` `"/ month"` text!).',
      '`align-content` Inactive Without Wrap: `align-content` has ZERO effect on single-line (`nowrap`) flex containers!',
    ],
    notes:
      'Notice how **`align-items: baseline`** creates instant typography harmony on pricing numbers (`₦45,000 / cohort`) and form button rows!\n\nWhere `align-items: center` floats `/ cohort` awkwardly mid-air, `baseline` sits both `₦45,000` and `/ cohort` onto the exact same reading baseline.',
    visual: {
      kind: 'web-code',
      filename: 'cross-axis-align.css',
      language: 'CSS3',
      codeLines: [
        '/* Align mismatched price + unit text onto shared reading ink line */',
        '.price-row { display: flex; align-items: baseline; gap: 0.35rem; }',
        '/* Override single child inside stretched container */',
        '.feature-card__badge { align-self: flex-start; }',
      ],
      previewTitle: 'Baseline & Single-Item Overrides',
      previewLines: [
        'Large currency figure & small /month unit share crisp optical baseline',
        'Card badge hugs text tightly via align-self: flex-start without stretching',
      ],
      previewAccent: 'align-items defaults to stretch—watch badges inside flex columns stretching full width!',
      caption: 'Figure 3.11: Mastering align-items: baseline, align-self, and multi-line align-content.',
    },
  }),
  makeWebSlide({
    code: '3.12',
    title: 'Flex Item Sizing Math: flex-grow, flex-shrink, flex-basis & flex Shorthand',
    body: [
      'Flexbox’s superpower sits inside three item properties combined into **`flex: grow shrink basis`** (`flex: 0 1 auto` by default): **`flex-basis`** sets the ideal starting size before space distribution, **`flex-grow`** claims remaining positive room, and **`flex-shrink`** absorbs negative squeeze room when space runs tight!',
      'Memorize the key difference between **`flex: 1`** (`flex: 1 1 0%`) and **`flex: auto`** (`flex: 1 1 auto`): `flex: 1` zeroes out content width so 3 columns divide space into **3 mathematically equal thirds**; `flex: auto` adds leftover space on top of each item’s text width (yielding wider pills for longer labels)!',
    ],
    bullets: [
      '`flex: 1;` (`1 1 0%`): Equal-width responsive columns or fluid `input` filling leftover bar space beside a fixed Submit button!',
      '`flex: none;` (`0 0 auto`): Locks logos, icons, and fixed sidebars cleanly so they NEVER stretch or crush.',
      '`flex-shrink: 0;`: Mandatory defense on `<svg>` icons and avatars beside long text so narrow screens never squash circles into ovals!',
    ],
    notes:
      'Test this classic pattern: a `[Search Input] [Search Button]` row! Give the wrapper `display: flex; gap: 0.5rem;`, put **`flex: 1`** on `<input>`, and **`flex-shrink: 0`** on `<button>`.\n\nNo matter whether the viewport is `320px` or `1200px`, the button stays crisp around its text while the search box fluidly fills 100% of remaining space!',
    visual: {
      kind: 'web-flexgrid',
      mode: 'flex',
      containerRule: 'display: flex; gap: 0.5rem; (Input gets flex: 1 | Icon & Btn get flex-shrink: 0)',
      items: [
        { label: 'Icon (0)', note: 'flex: none (24px fixed)' },
        { label: 'Search Input (flex: 1)', note: 'Grows & shrinks fluidly' },
        { label: 'Search Button (0)', note: 'flex-shrink: 0' },
      ],
      caption: 'Figure 3.12: Combining flex: 1 and flex-shrink: 0 for fluid input toolbars.',
    },
  }),
  makeWebSlide({
    code: '3.13',
    title: 'The Classic Flexbox Blowout Bug: Why min-width: 0 Fixes Text Truncation',
    body: [
      'Every frontend engineer hits this baffling bug once: you place a card with a long filename or `text-overflow: ellipsis;` title inside a `flex: 1` column—and instead of truncating neatly, the flex item **explodes right past the edge of the screen**!',
      'Why? Because CSS sets **`min-width: auto`** on Flex (and Grid!) children by default—refusing to shrink smaller than the longest unbreakable word or `nowrap` text inside! Adding **`min-width: 0;`** on the flex child immediately permits clean shrinking and truncation.',
    ],
    bullets: [
      'Symptom: `white-space: nowrap; text-overflow: ellipsis; overflow: hidden;` completely fails inside a Flex/Grid child.',
      'Root Cause: Flex item’s implicit `min-width: auto` overrides `flex-shrink: 1`!',
      '1-Line Fix: Declare **`min-width: 0;`** directly on the `.flex-item` (and `min-height: 0;` for vertical overflow containers)!',
    ],
    notes:
      'Remember this exact 2-word cure (`min-width: 0;`)—it works identically on **both Flexbox AND CSS Grid (`minmax(0, 1fr)`)** children!\n\nWhenever a scrollable chat box, code `<pre>` snippet, or truncated filename pushes a layout wider than the screen, inspect the flex/grid parent chain and apply `min-width: 0;`.',
    visual: {
      kind: 'web-code',
      filename: 'flex-min-width-fix.css',
      language: 'CSS3',
      codeLines: [
        '.message-row { display: flex; align-items: center; gap: 0.75rem; }',
        '.message-body {',
        '  flex: 1;',
        '  min-width: 0; /* CRUCIAL: unlocks shrinking & ellipsis below content width! */',
        '}',
        '.message-preview { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }',
      ],
      previewTitle: 'Clean Ellipsis Inside Flex',
      previewLines: [
        'Without min-width: 0 -> row bursts horizontally off 375px phone',
        'With min-width: 0 -> filename truncates smoothly with ...',
      ],
      previewAccent: 'Flex/Grid children default to min-width: auto—add min-width: 0 to allow shrink.',
      caption: 'Figure 3.13: Solving Flexbox horizontal blowout & ellipsis failure via min-width: 0.',
    },
  }),
  makeWebSlide({
    code: '3.14',
    title: 'Flexbox Layout Blueprints: Centering, Sticky Footer, Media Object & Equal CTAs',
    body: [
      'Four everyday UI patterns take less than 5 lines each in Flexbox—eliminating ancient float and table-cell hacks forever: **True 2-Axis Centering**, **Sticky Bottom Footer** (even on short 2-line pages!), **Media Object** (Avatar + Text + Action), and **Bottom-Pinned Card Buttons**.',
      'Notice the **Bottom-Pinned Card CTA** trick: when three cards sit side-by-side in a row (`align-items: stretch` default), make each `.card` itself a `flex-direction: column;` container and apply **`margin-top: auto;`** onto `.card__footer`—snapping all three buttons into perfect horizontal alignment!',
    ],
    bullets: [
      'Sticky Footer Shell: `body { min-height: 100svh; display: flex; flex-direction: column; }` + `main { flex: 1; }` pins `<footer>` to bottom cleanly!',
      'True Centering Hero: `display: flex; flex-direction: column; justify-content: center; align-items: center;` (or `display: grid; place-items: center;`).',
      'Equal-Card Button Alignment: `.card { display: flex; flex-direction: column; } .card__cta { margin-top: auto; }`.',
    ],
    notes:
      'Notice how **`body { min-height: 100svh; display: flex; flex-direction: column; }` + `main { flex: 1; }`** outperforms `position: fixed` footers! On short login pages the footer sits cleanly at the bottom edge of the screen; on long 5,000px articles it sits naturally at the bottom without covering reading text!',
    visual: {
      kind: 'web-code',
      filename: 'flex-blueprints.css',
      language: 'CSS3',
      codeLines: [
        '/* 1. Sticky Footer Page Shell */',
        'body { min-height: 100svh; display: flex; flex-direction: column; }',
        'main { flex: 1; }',
        '/* 2. Equal-Height Cards with Bottom-Aligned CTA */',
        '.card { display: flex; flex-direction: column; gap: 0.75rem; }',
        '.card__btn { margin-top: auto; align-self: flex-start; }',
      ],
      previewTitle: 'Aligned Production Cards & Footer',
      previewLines: [
        'Footer rests cleanly at viewport bottom even on sparse pages',
        'Card buttons align neatly horizontally regardless of paragraph length',
      ],
      previewAccent: 'Combine display: flex + flex-direction: column + margin-top: auto on card actions.',
      caption: 'Figure 3.14: Essential Flexbox page shell and bottom-aligned card CTA patterns.',
    },
  }),
  makeWebSlide({
    code: '3.15',
    title: 'Flexbox order Property vs Accessibility: Visual vs DOM Tab Sequence',
    body: [
      'Flexbox includes an `order: <integer>` property (`0` default) allowing visual reordering—for example placing an image left (`order: -1`) even if its `<h2>` sits first in HTML.',
      'Handle `order` with extreme caution! While CSS visually moves items left or right, **`order` NEVER updates the HTML DOM order used by keyboard `Tab` navigation or screen readers!** Reordering interactive buttons visually causes confusing jumps where `Tab` skips backwards across the screen.',
    ],
    bullets: [
      'Safe Use: Swapping purely decorative images or non-interactive summary badges between mobile & desktop layouts.',
      'Unsafe Trap: Moving form inputs, submit buttons, or primary navbar links out of reading order with `order`!',
      'Preferred Habit: Write HTML in logical mobile reading order first, and limit `order` strictly to non-interactive visual polish.',
    ],
    notes:
      'Think of WCAG Success Criterion **1.3.2 (Meaningful Sequence)** and **2.4.3 (Focus Order)**: if a keyboard user presses `Tab` through a pricing grid and focus jumps Card 3 -> Card 1 -> Card 2 because someone scrambled cards with `order`, the page fails accessibility compliance.\n\nKeep HTML order clean and meaningful first!',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'CSS Flexbox order Accessibility Boundary',
      outputBadge: 'WCAG 2.4.3',
      dialogFields: [
        { label: 'DOM / Screen Reader / Tab', value: 'Follows HTML source order top-to-bottom strictly' },
        { label: 'CSS order / row-reverse', value: 'Changes VISUAL paint order only (splits Tab flow!)' },
        { label: 'Safe Non-Interactive Use', value: 'Swapping decorative photo above/below article text' },
        { label: 'Forbidden Interactive Use', value: 'Reordering buttons, form fields, or checkout links' },
      ],
      caption: 'Figure 3.15: Avoiding keyboard focus order breaks when using Flexbox order.',
    },
  }),
  makeWebSlide({
    code: '3.16',
    title: '2D CSS Grid Mastery: When to Pick CSS Grid Over Flexbox',
    body: [
      'Beginners constantly wonder: *"Should I build this layout with Flexbox or CSS Grid?"* Here is the crystal-clear engineering distinction: **Flexbox is 1-Dimensional (content-driven)** along a single axis (items push & wrap based on their own sizes); **CSS Grid (`display: grid;`) is 2-Dimensional (layout-driven)** aligning rows AND columns cleanly from the parent down!',
      'Even better—they aren’t rivals! Elite interfaces use **CSS Grid for macro page regions, dashboards, and uniform multi-column card galleries**, while using **Flexbox inside individual cards, navbars, and button groups**.',
    ],
    bullets: [
      'Pick CSS Grid When: You want strict column alignment across multiple rows (`3 columns` desktop -> `2` tablet -> `1` mobile), bento dashboards, or stacked overlays.',
      'Pick Flexbox When: Items sit in one flexible strip (`navbar`, `tag chips`, `icon + label`, `card vertical stack`).',
      'Equal-Width Card Gallery: CSS Grid guarantees orphaned cards on the last row match column width cleanly—unlike `flex-grow` which stretches a lonely last card 100% wide!',
    ],
    notes:
      'Look at that classic orphaned-card bug: imagine 5 course cards in a 3-column Flexbox gallery (`flex-wrap: wrap` + `flex: 1 1 300px`). Row 1 holds 3 crisp cards; Row 2 holds 2 bloated giant 50%-wide cards!\n\nSwitching the parent gallery to **`display: grid; grid-template-columns: repeat(auto-fit, minmax(18rem, 1fr));`** snaps all 5 cards into crisp uniform columns effortlessly!',
    visual: {
      kind: 'web-flexgrid',
      mode: 'grid',
      containerRule: 'display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1.25rem;',
      items: [
        { label: 'Card 01', note: 'Row 1 / Col 1' },
        { label: 'Card 02', note: 'Row 1 / Col 2' },
        { label: 'Card 03', note: 'Row 1 / Col 3' },
        { label: 'Card 04', note: 'Row 2 / Col 1 (Exact width!)' },
      ],
      caption: 'Figure 3.16: Strict 2D column alignment in CSS Grid vs 1D Flexbox.',
    },
  }),
  makeWebSlide({
    code: '3.17',
    title: 'Defining Grid Tracks: fr Units, repeat(), minmax(0, 1fr) & Gap Spacing',
    body: [
      'CSS Grid introduces the **`fr` (Fractional Space)** unit—dividing **remaining available space** cleanly *after* fixed tracks and `gap` have been subtracted! Notice why `grid-template-columns: 33.3% 33.3% 33.3%; gap: 1rem;` overflows horizontally (`100% + 2rem`!), whereas **`repeat(3, 1fr); gap: 1rem;`** fits with mathematical perfection!',
      'Pro stability secret: remember **`1fr` actually means `minmax(auto, 1fr)`** under the hood! If an unbreakable `<pre>` code block sits inside column 2, `1fr` expands beyond one-third! Writing **`minmax(0, 1fr)`** locks every column strictly equal!',
    ],
    bullets: [
      '`repeat(3, minmax(0, 1fr))`: Industry-standard formula for 3 bulletproof equal columns immune to long text/code blowout.',
      'Mixed Fixed + Fluid Tracks: `grid-template-columns: 16rem minmax(0, 1fr);` builds a crisp 256px sidebar + fluid main workspace!',
      '`gap: 1.5rem;` (or `row-gap` / `column-gap`): Spaces tracks cleanly with zero outer edge margins needed.',
    ],
    notes:
      'Repeat **`minmax(0, 1fr)`** three times until it becomes second nature! Whenever you build a split layout holding a wide code snippet or table, plain `1fr` lets that `<pre>` force the track wider than `100%`—while `minmax(0, 1fr)` locks the track cleanly and lets `pre { overflow-x: auto; }` handle scrolling inside!',
    visual: {
      kind: 'web-code',
      filename: 'grid-tracks.css',
      language: 'CSS3',
      codeLines: [
        '/* Bulletproof 3-column grid immune to code/URL overflow */',
        '.three-col { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1.5rem; }',
        '/* Dashboard shell: fixed sidebar + fluid main area */',
        '.app-shell {',
        '  display: grid;',
        '  grid-template-columns: 17rem minmax(0, 1fr);',
        '  gap: 2rem;',
        '}',
      ],
      previewTitle: 'Fractional Grid Geometry',
      previewLines: [
        '1fr subtracts gap automatically—zero 100% + gap horizontal scroll',
        'minmax(0, 1fr) prevents wide children from inflating column widths',
      ],
      previewAccent: 'Always prefer repeat(N, minmax(0, 1fr)) over bare repeat(N, 1fr).',
      caption: 'Figure 3.17: Engineering overflow-safe fractional Grid tracks with minmax(0, 1fr).',
    },
  }),
  makeWebSlide({
    code: '3.18',
    title: 'Zero-Breakpoint Responsive Grids: auto-fit vs auto-fill & Mobile Clamp',
    body: [
      'Why write three repetitive `@media` queries switching `1 col -> 2 cols -> 3 cols -> 4 cols` when CSS Grid can reflow card columns automatically in ONE single line? Meet **`repeat(auto-fit, minmax(min(100%, 18rem), 1fr))`**!',
      'Notice two crucial details: **`min(100%, 18rem)`** guarantees that even on an ultra-tiny `260px` smartwatch (`< 288px`), cards shrink cleanly to `100%` instead of overflowing! And know **`auto-fit` vs `auto-fill`**: `auto-fit` collapses empty phantom tracks so 2 cards stretch nicely across the row; `auto-fill` leaves empty reserved track slots on the right.',
    ],
    bullets: [
      'RAM Pattern (Repeat, Auto, Minmax): `grid-template-columns: repeat(auto-fit, minmax(min(100%, 18rem), 1fr));`.',
      'Pick `auto-fit` When: You have 2–3 cards that should comfortably fill available row width cleanly.',
      'Pick `auto-fill` When: You want strict uniform card sizing (e.g., 2 cards in a 4-column shop look half-row width instead of ultra-wide!).',
    ],
    notes:
      'Check that `min(100%, 18rem)` guard again! If you only wrote `minmax(20rem, 1fr)` (`320px` min) and someone opens your site inside a narrow split-screen Android window (`290px`), `320px` bursts past `290px`!\n\nWrapping the floor in `min(100%, 18rem)` makes the RAM pattern 100% overflow-proof down to any viewport width.',
    visual: {
      kind: 'web-code',
      filename: 'ram-responsive-grid.css',
      language: 'CSS3',
      codeLines: [
        '/* Responsive Auto-Reflow Grid with zero media queries! */',
        '.course-gallery {',
        '  display: grid;',
        '  grid-template-columns: repeat(auto-fit, minmax(min(100%, 18rem), 1fr));',
        '  gap: 1.5rem;',
        '}',
      ],
      previewTitle: 'Intrinsic Responsive Columns',
      previewLines: [
        '1280px desktop -> 3 to 4 crisp columns automatically',
        '320px phone -> shrinks safely to 1 column via min(100%, 18rem)',
      ],
      previewAccent: 'Use auto-fit to expand sparse items; use auto-fill to preserve strict track width.',
      caption: 'Figure 3.18: Zero-media-query responsive card grids using RAM + min(100%, 18rem).',
    },
  }),
  makeWebSlide({
    code: '3.19',
    title: 'Explicit vs Implicit Grid, grid-auto-rows & Bento Masonry (dense)',
    body: [
      'Tracks declared explicitly via `grid-template-columns` and `grid-template-rows` form your **Explicit Grid**. Whenever extra items spill past those declared rows (e.g., loading 20 dynamic search results), Grid automatically generates **Implicit Rows** controlled by **`grid-auto-rows`** (such as `grid-auto-rows: minmax(10rem, auto);`)!',
      'When building modern asymmetric **Bento Dashboards** where some cards span `2 columns` (`grid-column: span 2`), smaller cards sometimes leave awkward white gaps earlier in the grid. Adding **`grid-auto-flow: dense;`** backfills smaller cards cleanly into empty holes!',
    ],
    bullets: [
      '`grid-auto-rows: 1fr;`: Forces ALL dynamically appended rows to share uniform equal height!',
      'Bento Span Utilities: `.span-2 { grid-column: span 2; } .tall-2 { grid-row: span 2; }` (active above tablet breakpoints!).',
      'Accessibility Guard on `dense`: Save `grid-auto-flow: dense` for photo galleries/dashboards where strict visual reading sequence isn’t critical.',
    ],
    notes:
      'Think of `grid-auto-rows: minmax(12rem, auto);` on bento grids: empty/short cards stay at least `12rem` tall harmoniously, while cards holding extra bullets expand comfortably taller without ever clipping text!',
    visual: {
      kind: 'web-code',
      filename: 'bento-grid.css',
      language: 'CSS3',
      codeLines: [
        '.bento {',
        '  display: grid;',
        '  grid-template-columns: repeat(auto-fit, minmax(min(100%, 15rem), 1fr));',
        '  grid-auto-rows: minmax(10rem, auto);',
        '  grid-auto-flow: dense;',
        '  gap: 1rem;',
        '}',
        '@media (width >= 768px) { .bento__hero { grid-column: span 2; grid-row: span 2; } }',
      ],
      previewTitle: 'Asymmetric Bento Layout',
      previewLines: [
        'Featured card spans 2x2 cleanly while smaller cards pack tightly',
        'Auto-rows expand smoothly without cutting off long card copy',
      ],
      previewAccent: 'Only apply multi-column spans inside media queries where >=2 columns exist!',
      caption: 'Figure 3.19: Implicit grid tracks and dense Bento dashboard packing.',
    },
  }),
  makeWebSlide({
    code: '3.20',
    title: 'Grid Line Numbers, Spans & Negative -1 Full-Width Breakthroughs',
    body: [
      'CSS Grid numbers every vertical and horizontal **Grid Line** starting at `1` from the start edge—AND counts backwards from the end edge starting at **`-1`**, `-2`, `-3`! That means `grid-column: 1 / -1;` stretches a header, alert banner, or full-bleed photo across **100% of all columns regardless of how many columns exist**!',
      'Using **`span 2`** (`grid-column: span 2;`) lets cards span multiple tracks relative to wherever they currently sit without hardcoding rigid start line numbers.',
    ],
    bullets: [
      '4 Columns = 5 Vertical Lines: Columns live *between* lines `1–2`, `2–3`, `3–4`, `4–5` (where line `5` equals `-1`!).',
      'Full-Bleed Editorial Trick: Give `<article>` a 3-column grid `1fr min(65ch, 100%) 1fr`; text sits in center `2 / 3` while hero photos break wide via `1 / -1`!',
      '`grid-area: rowStart / colStart / rowEnd / colEnd;`: Crisp 4-value placement shorthand.',
    ],
    notes:
      'That **Full-Bleed Editorial Article Grid** (`grid-template-columns: 1fr min(65ch, calc(100% - 2rem)) 1fr;`) is one of the smartest CSS patterns ever invented!\n\nSet `.prose > * { grid-column: 2; }` so paragraphs stay crisp `65ch` wide, then give `.wide-diagram { grid-column: 1 / -1; }` so charts and banners effortlessly break full screen width with zero negative margin hacks!',
    visual: {
      kind: 'web-code',
      filename: 'fullbleed-grid.css',
      language: 'CSS3',
      codeLines: [
        '.editorial-grid {',
        '  display: grid;',
        '  grid-template-columns: 1fr min(65ch, calc(100% - 2rem)) 1fr;',
        '}',
        '.editorial-grid > * { grid-column: 2; }',
        '.editorial-grid > .full-bleed { grid-column: 1 / -1; width: 100%; }',
      ],
      previewTitle: 'Magazine Full-Bleed Breakout',
      previewLines: [
        'Prose paragraphs stay centered cleanly at optimal 65ch width',
        'Diagrams & banners span 1 / -1 across 100% screen width effortlessly',
      ],
      previewAccent: 'grid-column: 1 / -1 always spans the complete explicit grid width.',
      caption: 'Figure 3.20: Full-bleed editorial layouts using Grid line numbers and 1 / -1.',
    },
  }),
  makeWebSlide({
    code: '3.21',
    title: 'Visual Layout Blueprints with Named grid-template-areas',
    body: [
      'Rather than squinting at numeric line indices like `grid-column: 2 / 4; grid-row: 1 / 3;`, **`grid-template-areas`** lets you draw an ASCII-art map of your entire application right inside CSS!',
      'Name regions (`header`, `nav`, `main`, `aside`, `footer`) and assign children (`grid-area: header;`). Rearranging an entire tablet vs desktop shell inside a `@media` query becomes editing four readable lines of text—zero HTML changes!',
    ],
    bullets: [
      'Strict Rectangle Rule: Every named area MUST form a contiguous single rectangle (no L-shapes or split islands!).',
      'Empty Cell Placeholder: Use a period **`.`** (e.g., `". main ."`) to leave intentional blank breathing tracks cleanly.',
      'Instant Mobile Stack: Default `grid-template-areas: "header" "main" "aside" "footer";` -> swap to 2-column matrix at `900px`!',
    ],
    notes:
      'Think about how cleanly `grid-template-areas` documents your layout for teammates! Anyone opening `layout.css` instantly reads the entire visual wireframe in 1 second—and remember you can use `"..."` or `.` for empty slots cleanly.',
    visual: {
      kind: 'web-code',
      filename: 'template-areas.css',
      language: 'CSS3',
      codeLines: [
        '.portal-shell {',
        '  display: grid; gap: 1.5rem;',
        '  grid-template-areas: "header" "main" "sidebar" "footer";',
        '}',
        '@media (width >= 900px) {',
        '  .portal-shell {',
        '    grid-template-columns: 16rem minmax(0, 1fr);',
        '    grid-template-areas: "header header" "sidebar main" "footer footer";',
        '  }',
        '}',
        '.portal-nav { grid-area: sidebar; } .portal-main { grid-area: main; }',
      ],
      previewTitle: 'Self-Documenting Page Wireframe',
      previewLines: [
        'Mobile stacks Header -> Main -> Sidebar -> Footer in priority order',
        'Desktop snaps cleanly into 2-column Sidebar + Main layout',
      ],
      previewAccent: 'Ensure every named grid-template-area forms a continuous solid rectangle.',
      caption: 'Figure 3.21: Responsive page shells driven by ASCII grid-template-areas.',
    },
  }),
  makeWebSlide({
    code: '3.22',
    title: 'Grid Alignment: justify-items, align-items, place-items & place-content',
    body: [
      'While Flexbox relies on `justify-content` and `align-items`, **CSS Grid unlocks BOTH horizontal (`justify-*`) and vertical (`align-*`) alignment on individual items AND entire track groups**!',
      'Memorize two crisp shorthands combining vertical + horizontal (`<align> <justify>`): **`place-items: center;`** centers child content horizontally + vertically inside every grid cell (`display: grid; place-items: center;` is the shortest true centering trick in CSS!), while **`place-content: center;`** centers the entire grid track block inside a large container.',
    ],
    bullets: [
      '`*-items` (`justify-items` / `align-items` / `place-items`): Positions children *inside* their individual Grid cells.',
      '`*-content` (`justify-content` / `align-content` / `place-content`): Moves the entire Grid track matrix when tracks are smaller than the container.',
      '`place-self: end center;`: Overrides vertical/horizontal placement on ONE single grid item.',
    ],
    notes:
      'Look at the two-line replacement for every clunky old modal/spinner centering hack: **`display: grid; place-items: center;`**!\n\nZero `position: absolute`, zero `top: 50%; transform: translate(-50%, -50%)`, and zero blurry subpixel offsets.',
    visual: {
      kind: 'web-code',
      filename: 'grid-place.css',
      language: 'CSS3',
      codeLines: [
        '/* Shortest, cleanest 2-axis centering in CSS */',
        '.empty-state { min-height: 20rem; display: grid; place-items: center; text-align: center; }',
        '/* Align card badge to top-end corner of its cell without absolute! */',
        '.cell-badge { place-self: start end; }',
      ],
      previewTitle: 'Two-Axis Grid Placement',
      previewLines: [
        'Empty-state illustration centers dead-on inside any box height',
        'Badges snap cleanly to cell corners without leaving flow',
      ],
      previewAccent: 'place-items shorthand order is ALWAYS vertical (align) first, horizontal (justify) second.',
      caption: 'Figure 3.22: Precision 2D alignment with place-items, place-content, and place-self.',
    },
  }),
  makeWebSlide({
    code: '3.23',
    title: 'Stacking Overlapping Elements Inside the Same Grid Cell (Zero position: absolute!)',
    body: [
      'Traditionally, placing text captions, gradient scrims, or play buttons atop a hero photograph required `position: relative` + `position: absolute`—which rips the text *out* of normal flow so taller headlines accidentally bleed outside short background containers!',
      'CSS Grid solves this gracefully: assign BOTH the background `<img>` AND the foreground `.hero-content` onto **`grid-area: 1 / 1;`** inside a single Grid cell! Both layers overlap cleanly while the container **automatically grows taller** if text wraps across 5 lines on phones!',
    ],
    bullets: [
      'Intrinsic Auto-Height Safety: Unlike `position: absolute`, Grid stacking respects the tallest child’s height—zero clipped hero headlines!',
      'Order of Paint: Elements appearing later in HTML paint on top (or adjust cleanly via `z-index` without leaving Grid flow!).',
      'Positioning Overlays: Add `place-self: end start; padding: 1.5rem;` onto the caption block to rest comfortably at bottom-left!',
    ],
    notes:
      'Once you try **`grid-area: 1 / 1` layering** on hero banners and video cards, you will rarely reach for `position: absolute` hero overlays again!\n\nOn `320px` screens when a Nigerian cohort banner headline wraps onto 4 lines, the background scrim and photo expand automatically alongside it with zero clipping.',
    visual: {
      kind: 'web-code',
      filename: 'grid-stack-layer.css',
      language: 'CSS3',
      codeLines: [
        '.hero-stack { display: grid; border-radius: 1rem; overflow: hidden; }',
        '.hero-stack > * { grid-area: 1 / 1; } /* All children share Cell 1,1! */',
        '.hero-stack img { width: 100%; height: 100%; object-fit: cover; }',
        '.hero-stack .caption {',
        '  z-index: 1; place-self: end start; padding: 1.75rem; color: #FFFFFF;',
        '}',
      ],
      previewTitle: 'Flow-Safe Layered Hero Card',
      previewLines: [
        'Photo fills card height smoothly behind bottom-left white caption',
        'Long wrapped mobile headlines push container height cleanly',
      ],
      previewAccent: 'Assign grid-area: 1 / 1 to stack layers cleanly while preserving layout flow height.',
      caption: 'Figure 3.23: Layering images, scrims, and captions safely inside one Grid cell.',
    },
  }),
  makeWebSlide({
    code: '3.24',
    title: 'CSS subgrid: Aligning Card Titles, Bodies & Footers Across Sibling Cards!',
    body: [
      'Here is CSS Grid’s newest crown jewel: suppose you have 3 pricing cards side-by-side in a row. Card 1’s title wraps onto **2 lines**, while Card 2’s title fits on **1 line**. Without Subgrid, Card 2’s price and description float higher than Card 1’s—breaking horizontal visual rhythm across the row!',
      'Declaring **`grid-template-rows: subgrid; grid-row: span 3;`** on each inner `.card` lets nested card sections **snap directly onto the parent gallery’s shared row tracks**, aligning EVERY title, description, and CTA horizontally across all sibling cards!',
    ],
    bullets: [
      'Subgrid Axis Independence: Cards can inherit parent **rows** (`grid-template-rows: subgrid;`) while keeping their own internal vertical flow!',
      'Span Match Rule: If a card contains 3 internal rows (`header`, `body`, `footer`), set `grid-row: span 3;` on `.card` inside the outer gallery.',
      'Graceful Fallback: Cards naturally stack cleanly in single-column mobile view even on older browsers.',
    ],
    notes:
      'Think of why `subgrid` solves something Flexbox `margin-top: auto` could NEVER solve alone: `margin-top: auto` aligns only the *bottom button* across cards, whereas **`subgrid` aligns titles, subtitles, feature lists, AND bottom buttons across every row track simultaneously**!',
    visual: {
      kind: 'web-code',
      filename: 'card-subgrid.css',
      language: 'CSS3',
      codeLines: [
        '.pricing-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1.5rem; }',
        '.pricing-card {',
        '  display: grid;',
        '  grid-row: span 3; /* Title + Feature List + Price CTA */',
        '  grid-template-rows: subgrid; /* Aligns rows identically across all 3 cards! */',
        '  gap: 0.75rem;',
        '}',
      ],
      previewTitle: 'Cross-Card Horizontal Alignment',
      previewLines: [
        '2-line title on Card 1 pushes Card 2 & 3 feature rows down evenly',
        'All pricing figures & buttons snap onto shared horizontal rails',
      ],
      previewAccent: 'Use grid-template-rows: subgrid + grid-row: span N for uniform multi-part cards.',
      caption: 'Figure 3.24: Synchronizing internal card rows across siblings with CSS subgrid.',
    },
  }),
  makeWebSlide({
    code: '3.25',
    title: 'Mobile-First Architecture: Why min-width Always Beats Desktop-First max-width',
    body: [
      'Responsive Web Design isn’t shrinking a desktop site down like an accordion—it means designing the **calm, focused single-column mobile experience FIRST** as base CSS, then progressively layering multi-column enhancements upward using **`min-width`** media queries!',
      'Why does **Mobile-First (`min-width`)** produce dramatically cleaner CSS than Desktop-First (`max-width`)? Because base single-column styles require almost NO overrides—whereas Desktop-First forces you to write 3-column grids, floats, and giant padding first and then write endless `max-width` rules undoing all of them back to `1fr`!',
    ],
    bullets: [
      'Low-Bandwidth Mobile Win: Mobile devices parse clean linear CSS naturally without processing and immediately discarding desktop-only grid math.',
      'Typical Breakpoint Ladder (Content-Driven): Base (`0px+` mobile) -> `40rem` (`640px` large phone/sm) -> `48rem` (`768px` tablet) -> `64rem` (`1024px` laptop) -> `80rem` (`1280px` desktop).',
      'Use `rem`/`em` or Standard `px` Breakpoints Consistently: Content-driven breakpoints add columns *exactly where cards start feeling too wide*—not chasing arbitrary iPhone models!',
    ],
    notes:
      'Let’s squash a persistent misconception: breakpoints (`640px`, `768px`, `1024px`, `1280px`) are NOT meant to memorize this year’s iPhone Pro Max pixel width! Devices launch at new widths every September.\n\nInstead, resize your browser slowly from `320px` upward and add a `min-width` breakpoint *whenever your layout starts looking stretched or cramped*.',
    visual: {
      kind: 'web-responsive',
      breakpoints: [
        { name: 'Base (Mobile-First)', minWidth: '0px+', cols: '1 col', layoutSummary: 'Single column, 1rem gutters, 44px tap nav, stacked CTAs' },
        { name: 'Tablet (md)', minWidth: '768px+', cols: '2 cols', layoutSummary: '2-col grids, horizontal navbar links, side-by-side forms' },
        { name: 'Desktop (lg/xl)', minWidth: '1024px+', cols: '3-4 cols', layoutSummary: 'Max-width 72rem shell, sticky sidebars, 3-4 col card grids' },
      ],
      caption: 'Figure 3.25: Progressive Mobile-First enhancement ladder using min-width breakpoints.',
    },
  }),
  makeWebSlide({
    code: '3.26',
    title: 'Modern Media Queries: Range Syntax (width >= 768px) & Interaction Queries',
    body: [
      'Modern CSS3 Level 4 replaces clumsy `min-width` / `max-width` colons with intuitive mathematical **Media Query Range Syntax**: write **`@media (width >= 768px)`** or **`@media (640px <= width < 1024px)`** cleanly—eliminating off-by-1px overlaps (`767.98px`) forever!',
      'Even more valuable for touch vs desktop UX: query actual hardware capabilities using **`@media (hover: hover) and (pointer: fine)`** so hover tooltips and preview popups activate ONLY on real mouse cursors—never getting "stuck" on tapped phone screens!',
    ],
    bullets: [
      'Stuck Mobile Hover Fix: Wrapping `.card:hover` scale animations inside `@media (hover: hover)` prevents Android/iOS taps from requiring two taps (one to trigger hover, one to follow the link)!',
      'Touch Target Boost: `@media (pointer: coarse) { button { min-height: 48px; } }` enlarges controls automatically on touchscreens!',
      'Zero Off-by-One Bugs: `(width < 768px)` and `(width >= 768px)` divide cleanly at `768px` with zero overlap gap.',
    ],
    notes:
      'Think about how annoying sticky `:hover` overlays feel on mobile phones: you tap a gallery photo expecting to open it, and instead a dark `:hover` caption slides up and blocks the tap! Guarding hover-revealed overlays with `@media (hover: hover)` solves that cleanly.',
    visual: {
      kind: 'web-code',
      filename: 'modern-media-queries.css',
      language: 'CSS3',
      codeLines: [
        '/* Clean Media Query Level 4 Range Syntax */',
        '@media (width >= 768px) {',
        '  .split-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }',
        '}',
        '/* Apply hover lift ONLY on fine mouse pointers—never sticky touch traps */',
        '@media (hover: hover) and (pointer: fine) {',
        '  .course-card:hover { transform: translateY(-4px); }',
        '}',
      ],
      previewTitle: 'Hardware-Aware Responsiveness',
      previewLines: [
        'Range syntax eliminates 767.98px boundary hacks',
        'Touch users never suffer stuck mobile hover animations',
      ],
      previewAccent: 'Guard hover-only UI reveals inside @media (hover: hover).',
      caption: 'Figure 3.26: Media Query Range syntax and mouse vs touch capability queries.',
    },
  }),
  makeWebSlide({
    code: '3.27',
    title: 'CSS Container Queries (@container): Components That Adapt to Their Slot!',
    body: [
      'Traditional `@media` queries have one massive blind spot: they only know the **full browser window width**, NOT how wide a component’s parent sidebar or grid slot actually is! Dropping a `.course-card` into a `1200px` desktop page’s narrow `280px` sidebar triggers desktop horizontal layout inside a tiny `280px` box—crushing everything!',
      '**CSS Container Queries (`@container`)** solve component portability forever: mark the wrapper with **`container-type: inline-size;`**, then query **`@container (width >= 420px)`** right on the card! Now the *exact same component* renders vertically in a narrow sidebar and horizontally inside a wide main feed!',
    ],
    bullets: [
      '`container-type: inline-size;`: Always declare on a **parent wrapper** around the component you intend to style (a container cannot query itself!).',
      'Named Containers: `container: sidebar / inline-size;` lets children target `@container sidebar (width >= 300px)` unambiguously.',
      'Container Query Units (`cqi`): `font-size: clamp(1rem, 4cqi, 1.5rem);` scales card headings proportional to their *card container width*!',
    ],
    notes:
      'Notice the #1 beginner mistake with `@container`: trying to write `.card { container-type: inline-size; } @container (width > 400px) { .card { ... } }`! A container can ONLY style its **descendants**—so put `container-type: inline-size` on `.card-wrapper` (or `.card`) and style `.card__inner` inside `@container`!\n\nContainer queries are already supported across 93%+ browsers globally (`Baseline`).',
    visual: {
      kind: 'web-code',
      filename: 'container-queries.css',
      language: 'CSS3',
      codeLines: [
        '.card-slot { container-type: inline-size; container-name: cardbox; }',
        '.course-card { display: grid; gap: 1rem; }',
        '/* Morphs to horizontal card ONLY when its OWN slot >= 440px! */',
        '@container cardbox (width >= 440px) {',
        '  .course-card { grid-template-columns: 180px minmax(0, 1fr); align-items: center; }',
        '}',
      ],
      previewTitle: 'Truly Portable Component Design',
      previewLines: [
        'Same .course-card in 280px sidebar -> stacks cleanly vertically',
        'Same .course-card in 600px feed -> morphs smoothly into horizontal row',
      ],
      previewAccent: 'Put container-type: inline-size on the parent slot, then style child elements inside @container.',
      caption: 'Figure 3.27: Portable self-adapting UI components with @container queries.',
    },
  }),
  makeWebSlide({
    code: '3.28',
    title: 'Mobile Spacing, Responsive Margins & Touch-Target Ergonomics (>= 44px)',
    body: [
      'A responsive layout still feels frustrating on phones if edge margins suffocate content (`0px` against screen bezel!) or if tiny `24px` pagination buttons cause constant mis-taps! Maintain disciplined mobile padding (**`1rem` / `16px` minimum side margin**, growing via `clamp(1rem, 4vw, 2.5rem)` on desktop).',
      'Honor WCAG 2.2 & Apple/Android human interface standards on every interactive control: **minimum `44×44px` touch target area** and at least **`8px` spacing** between neighboring clickable chips or icons.',
    ],
    bullets: [
      'Invisible Hit-Area Expansion: Keep small `20px` close `×` icons visually compact while giving `<button>` `min-width: 44px; min-height: 44px; display: grid; place-items: center;`!',
      'Fluid Page Gutters: `.container { width: min(100% - clamp(2rem, 6vw, 5rem), 75rem); margin-inline: auto; }` gives crisp 16px mobile edges and generous 40px+ desktop breathability!',
      'Vertical Spacing Scaling: Reduce giant desktop `6rem` section vertical padding to `3rem` on mobile so users don’t swipe past empty whitespace.',
    ],
    notes:
      'Think of thumb reach on modern smartphones! Tiny cramped links stacked 2px apart in a mobile footer (`Terms` / `Privacy` / `Support`) force users to zoom in awkwardly just to tap cleanly.\n\nGiving every mobile footer link `padding-block: 0.625rem` (`~44px` row height) keeps visual layout tidy while eliminating mis-taps.',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'Mobile Touch & Margin Ergonomic Standards',
      outputBadge: 'Mobile UX',
      dialogFields: [
        { label: 'Side Container Gutters', value: 'Minimum 16px (1rem) mobile -> 32-48px desktop' },
        { label: 'Button / Link Hit Box', value: 'Minimum 44px × 44px (WCAG AAA / Apple HIG)' },
        { label: 'Adjacent Control Gap', value: 'At least 8px (0.5rem) separating tap targets' },
        { label: 'Form Input Font Size', value: '>= 16px (1rem) preventing iOS auto-zoom' },
      ],
      caption: 'Figure 3.28: Responsive container gutters and 44px mobile touch ergonomics.',
    },
  }),
  makeWebSlide({
    code: '3.29',
    title: 'Responsive Navigation Patterns: Split Desktop Bar to Mobile Slide Drawer',
    body: [
      'Headers break on `375px` phones faster than any other section! Fitting a logo, 5 navigation links, a theme toggle, and two CTA buttons across `375px` causes ugly wrapping or overlapping.',
      'Build a single semantic `<header>` containing `<nav>`: on mobile (`< 768px`), collapse links cleanly behind a `<button aria-expanded="false">` drawer (or native `[popover]` mobile menu); at `@media (width >= 768px)`, hide the hamburger button (`display: none`) and reveal inline horizontal Flexbox links!',
    ],
    bullets: [
      'One `<nav>` Single Source of Truth: Never duplicate links into separate HTML `.mobile-nav` and `.desktop-nav` blocks—style ONE list responsively!',
      'Focus & Escape Handling: When mobile drawer opens, lock background scroll (`body:has(...)`) and let `Escape` close & return focus to the menu button!',
      'Priority-Plus Pattern: Keep the single highest-value CTA button (*"Enroll"*) visible beside the hamburger icon on mobile so conversions stay 1 click away.',
    ],
    notes:
      'Inspect every sticky navbar you ship at `375px`, `480px`, `768px`, and `1024px`: watch especially the tricky `768px–900px` tablet zone where desktop links *just* switched horizontal and occasionally collide with a long logo!\n\nAdjust your navbar breakpoint (`860px` or `1024px`) right before links begin wrapping awkwardly.',
    visual: {
      kind: 'web-code',
      filename: 'responsive-navbar.css',
      language: 'CSS3',
      codeLines: [
        '.site-header { position: sticky; top: 0; z-index: 30; background: var(--surface); }',
        '.nav-inner { display: flex; align-items: center; justify-content: space-between; min-height: 4rem; }',
        '.nav-links { display: none; gap: 1.5rem; }',
        '@media (width >= 860px) {',
        '  .menu-toggle { display: none; }',
        '  .nav-links { display: flex; align-items: center; }',
        '}',
      ],
      previewTitle: 'Breakpoint-Clean Responsive Navbar',
      previewLines: [
        'Phones (< 860px) show crisp Logo + Primary CTA + 44px Menu button',
        'Laptops (>= 860px) reveal full horizontal nav cleanly in one row',
      ],
      previewAccent: 'Pick the navbar breakpoint based on actual link count width rather than fixed 768px.',
      caption: 'Figure 3.29: Transitioning seamlessly from mobile drawer trigger to desktop navbar.',
    },
  }),
  makeWebSlide({
    code: '3.30',
    title: 'Responsive Data Tables: Horizontal Wrapper vs Mobile Stacked Data-Labels',
    body: [
      'Wide 6-column comparison or financial tables inevitably overflow `375px` viewports. Choose between two rock-solid responsive patterns depending on data density: **Pattern A (Scrollable Wrapper)** for dense numeric ledgers where cross-column scanning matters, and **Pattern B (Stacked Cards with `data-label`)** for key-value record lists!',
      'In Pattern B, CSS switches `table, thead, tbody, th, td, tr` to `display: block` below `640px`, hides `thead` visually (`.sr-only`—not `display: none`!), and pulls each column name via `td::before { content: attr(data-label); font-weight: 700; }`!',
    ],
    bullets: [
      'Pattern A (`overflow-x: auto`): Best for tuition fee matrices, scoreboards, and Excel-style spreadsheets.',
      'Pattern B (Card Stack): Ideal for student directories, order history, and account invoice rows on mobile.',
      'Subtle Scroll Hint Shadow: Add subtle inset right-edge scroll gradients in CSS (`scroll-timeline` or background-attachment shadows) so mobile users *notice* a wide table can scroll horizontally!',
    ],
    notes:
      'Remember why Pattern B hides `thead` with `.sr-only` positioning rather than `display: none`: preserving `thead` in the accessibility tree lets mobile screen-reader users retain table context cleanly.\n\nAnd keep `overflow-x: auto` strictly on `.table-scroll`, NEVER letting raw `<table>` push `<body>` wide!',
    visual: {
      kind: 'web-code',
      filename: 'responsive-table-cards.css',
      language: 'CSS3',
      codeLines: [
        '@media (width < 640px) {',
        '  .stack-table thead { position: absolute; width: 1px; height: 1px; overflow: hidden; }',
        '  .stack-table, .stack-table tbody, .stack-table tr, .stack-table td { display: block; }',
        '  .stack-table td { display: flex; justify-content: space-between; gap: 1rem; }',
        '  .stack-table td::before { content: attr(data-label); font-weight: 700; }',
        '}',
      ],
      previewTitle: 'Self-Stacking Mobile Table Cards',
      previewLines: [
        'Each desktop row turns cleanly into a labeled key-value card on phones',
        'Zero horizontal scrolling required for invoices or student lists',
      ],
      previewAccent: 'Use overflow-x: auto for dense numeric comparisons; stack cards for record lists.',
      caption: 'Figure 3.30: Responsive data tables via data-label card stacking.',
    },
  }),
  makeWebSlide({
    code: '3.31',
    title: 'Auditing & Fixing Horizontal Mobile Overflow (The Dreaded Horizontal Scrollbar)',
    body: [
      'One of the clearest giveaways of amateur CSS is opening a website on an Android phone and discovering the page slides awkwardly sideways revealing an ugly blank white strip along the right edge!',
      'Instead of lazily slapping `body { overflow-x: hidden; }` (which masks bugs and breaks `position: sticky`), systematically hunt down the offending element using a 1-line DevTools CSS outline drill—almost always caused by a fixed `px` width, `100vw`, wide `<pre>`, or missing `min-width: 0`!',
    ],
    bullets: [
      '60-Second DevTools Overflow Finder: Run `* { outline: 1px solid rgba(255, 0, 0, 0.35); }` temporarily in DevTools Styles—the rogue overflowing element sticks right past the red body frame!',
      'Top 5 Culprits: `width: 100vw` (scrollbar bug!), fixed `width: 500px`, Flex/Grid missing `min-width: 0`, unwrapped URLs missing `overflow-wrap: anywhere`, and `transform: translateX()` inside unclipped sections.',
      'Safe Section Clip: Put `overflow-x: clip;` strictly on decorative hero banners holding oversized SVG orbs.',
    ],
    notes:
      'Practice running that `* { outline: 1px solid red; }` trick once in DevTools Console (`document.querySelectorAll("*").forEach(el => { if (el.getBoundingClientRect().right > window.innerWidth) console.log(el); })`)!\n\nFixing the root overflowing element cleanly makes `sticky` headers, swipe gestures, and mobile pinch-zoom work flawlessly.',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'Horizontal Overflow Root-Cause Checklist',
      outputBadge: 'Zero Wobble',
      dialogFields: [
        { label: 'Culprit #1: 100vw', value: 'Replace width: 100vw with width: 100%' },
        { label: 'Culprit #2: Flex/Grid Blowout', value: 'Add min-width: 0 & minmax(0, 1fr)' },
        { label: 'Culprit #3: Long Code / URLs', value: 'pre { overflow-x: auto } & overflow-wrap: anywhere' },
        { label: 'Diagnostic Console Tip', value: 'Check el.getBoundingClientRect().right > innerWidth' },
      ],
      caption: 'Figure 3.31: Eliminating mobile horizontal overflow bugs systematically.',
    },
  }),
  makeWebSlide({
    code: '3.32',
    title: 'Centering Anything in CSS: 5 Complete Patterns Ranked by Use Case',
    body: [
      '*"How do I center a div?"* is a classic web meme solely because beginners memorize random hacks without knowing which axis or context they sit in! Master these **five clean modern centering patterns** and never struggle again.',
      'From inline text (`text-align: center`) and page shells (`margin-inline: auto`) to hero sections (`display: grid; place-items: center`) and bottom-center floating banners (`inset-inline: 0; margin-inline: auto;`), each has a crisp one-line answer.',
    ],
    bullets: [
      '1. Center Text Inside Box: `text-align: center;` (centers inline text/buttons cleanly).',
      '2. Center Fixed/Max-Width Block Horizontally: `max-width: 70rem; margin-inline: auto;` (classic `.container`!).',
      '3. Center 1 Child Dead-Center Both Axes: `display: grid; place-items: center;` (best for empty states, icons, spinners!).',
      '4. Center Multi-Item Stacked Content: `display: flex; flex-direction: column; align-items: center; justify-content: center;`.',
      '5. Center Fixed/Absolute Element: `position: fixed; inset: 0; margin: auto; width: fit-content; height: fit-content;`.',
    ],
    notes:
      'Look at Pattern #5 (`inset: 0; margin: auto; width: fit-content; height: fit-content;`)! Remember how old tutorials wrote `top: 50%; left: 50%; transform: translate(-50%, -50%)`, which blurred crisp borders on odd pixel dimensions? Combining `inset: 0` with `margin: auto` centers modals cleanly on exact whole pixels!',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'The Definitive 5-Pattern Centering Cheat Sheet',
      outputBadge: 'Centering',
      dialogFields: [
        { label: 'Inline Text / Buttons', value: 'text-align: center' },
        { label: 'Block Shell Horizontally', value: 'max-width: 72rem; margin-inline: auto' },
        { label: 'Single Item X + Y', value: 'display: grid; place-items: center' },
        { label: 'Absolute/Fixed Dialog', value: 'inset: 0; margin: auto; width: fit-content; height: fit-content' },
      ],
      caption: 'Figure 3.32: Five crisp modern CSS centering techniques ranked by scenario.',
    },
  }),
  makeWebSlide({
    code: '3.33',
    title: 'Flexbox Layout Lab 1: Multi-Tier Responsive Site Header & Action Bar',
    body: [
      'Now let us assemble complete production layouts! A real academy or SaaS header includes brand mark + badge on the left, centered primary navigation links, and right-aligned utility controls (Search button, Dark Mode toggle, Primary CTA)—collapsing gracefully down to `320px` phones.',
      'Combine `display: flex; align-items: center; gap: 1rem;`, `margin-inline: auto` on the centered links (or CSS Grid `1fr auto 1fr` when true viewport-dead-center nav links are desired!), and `flex-shrink: 0` on the brand logo.',
    ],
    bullets: [
      'True Center Trick (`1fr auto 1fr`): In Flexbox, uneven left vs right side widths shift `space-between` center links slightly off-center—CSS Grid `grid-template-columns: 1fr auto 1fr;` keeps center nav **mathematically dead-center**!',
      'No Wrapped Logo Text: Add `white-space: nowrap;` on short brand logo text + `flex-shrink: 0;` on `<svg>`.',
      'Backdrop Blur Polish: Sticky frosted header separates content cleanly on scroll.',
    ],
    notes:
      'Spot that pro-level header detail: **`grid-template-columns: 1fr auto 1fr` vs `justify-content: space-between`**! If the left logo is `180px` wide and the right CTA group is `260px` wide, Flexbox `space-between` pushes the middle nav links `40px` left of dead-center.\n\nGrid `1fr auto 1fr` (with right column `justify-self: end`) guarantees mathematically centered nav links!',
    visual: {
      kind: 'web-code',
      filename: 'pro-header.css',
      language: 'CSS3',
      codeLines: [
        '.header-bar {',
        '  display: grid;',
        '  grid-template-columns: 1fr auto 1fr;',
        '  align-items: center;',
        '  gap: 1rem; min-height: 4.25rem;',
        '}',
        '.header-actions { justify-self: end; display: flex; align-items: center; gap: 0.75rem; }',
      ],
      previewTitle: 'Mathematically Centered Desktop Header',
      previewLines: [
        'Center <nav> sits dead-center regardless of asymmetric Logo vs CTA widths',
        'Right-hand buttons cluster cleanly via nested Flexbox gap',
      ],
      previewAccent: 'Pair outer 1fr auto 1fr Grid symmetry with inner Flexbox clusters.',
      caption: 'Figure 3.33: Combining CSS Grid symmetry and Flexbox inside production headers.',
    },
  }),
  makeWebSlide({
    code: '3.34',
    title: 'Flexbox Layout Lab 2: Multi-Column Structured Footer & Mobile Accordion Grid',
    body: [
      'Production footers hold brand mission + address, 2–3 link columns (Courses, Resources, Support), and a bottom legal/copyright bar. On mobile (`375px`), stacking all 4 columns cleanly into 1–2 tidy rows prevents scrolling through endless thin single-link lines.',
      'Build the upper footer with **`grid-template-columns: repeat(auto-fit, minmax(min(100%, 13rem), 1fr))`**, widen the brand summary column slightly at desktop (`1.6fr 1fr 1fr 1fr`), and use Flexbox **`justify-content: space-between; flex-wrap: wrap;`** for the bottom copyright strip!',
    ],
    bullets: [
      'Bottom Legal Strip: `display: flex; flex-wrap: wrap; justify-content: space-between; gap: 1rem;` sits side-by-side on desktop and stacks cleanly on phones!',
      'Generous Link Tap Area: Give footer links `display: inline-block; padding-block: 0.35rem;` so mobile thumbs tap effortlessly.',
      'Subtle Top Hairline: `border-top: 1px solid var(--border-subtle);` separates `<footer>` cleanly from `<main>`.',
    ],
    notes:
      'Keep footer contrast high in both Light and Dark Mode! Pale gray footer text on pale gray surfaces is one of the top WCAG accessibility errors across the web—verify `>= 4.5:1` contrast on every copyright and address line.',
    visual: {
      kind: 'web-code',
      filename: 'responsive-footer.css',
      language: 'CSS3',
      codeLines: [
        '.footer-grid {',
        '  display: grid; gap: 2rem;',
        '  grid-template-columns: repeat(auto-fit, minmax(min(100%, 12rem), 1fr));',
        '}',
        '@media (width >= 960px) {',
        '  .footer-grid { grid-template-columns: 1.8fr 1fr 1fr 1fr; }',
        '}',
        '.footer-legal { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 1rem; }',
      ],
      previewTitle: 'Adaptive Brand + Links Footer',
      previewLines: [
        'Reflows smoothly across 1, 2, or 4 columns with generous vertical rhythm',
        'Brand column receives extra 1.8fr room on wide screens',
      ],
      previewAccent: 'Always allow the bottom legal bar to flex-wrap cleanly on narrow phones.',
      caption: 'Figure 3.34: Engineering responsive multi-column footers and legal strips.',
    },
  }),
  makeWebSlide({
    code: '3.35',
    title: 'CSS Grid Lab 3: Asymmetric Feature Split Hero & Mobile Order Priority',
    body: [
      'Modern landing heroes frequently present headline + value proposition + CTA buttons on one side and a crisp mockup diagram or student showcase photo on the other. How do you size both halves proportionally without squishing the illustration on tablets?',
      'Start mobile-first as a single stacked column (headline & CTA FIRST above the fold!), then switch at `900px` to **`grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr); align-items: center; gap: clamp(2rem, 5vw, 4rem);`**!',
    ],
    bullets: [
      'Mobile Priority First: Keep `<h1>` and *"Enroll Now"* CTA first in HTML so mobile visitors see the core pitch immediately without scrolling past a giant hero photo!',
      'Fluid Gap Scaling: `gap: clamp(2rem, 5vw, 4rem)` adds generous air on large monitors without bloating tablets.',
      'Optional Visual Flip (`order` Safely): If placing illustration left on desktop, toggle `order: -1` ONLY on the non-interactive visual `<figure>`.',
    ],
    notes:
      'Avoid trapping a hero section inside rigid `height: 600px;`! Let **`min-height: min(85svh, 46rem)`** + comfortable `padding-block: clamp(3rem, 8vw, 6rem)` keep headlines comfortably centered above the fold while expanding smoothly if copy wraps.',
    visual: {
      kind: 'web-flexgrid',
      mode: 'grid',
      containerRule: '@media (width >= 900px) { grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr); align-items: center; }',
      items: [
        { label: 'Hero Pitch + CTAs (1.1fr)', note: '1st in HTML DOM (Mobile Above Fold)' },
        { label: 'Visual Mockup Diagram (0.9fr)', note: 'Aligns cleanly beside pitch at 900px+' },
      ],
      caption: 'Figure 3.35: Asymmetric 1.1fr / 0.9fr landing hero with mobile-first CTA priority.',
    },
  }),
  makeWebSlide({
    code: '3.36',
    title: 'CSS Grid Lab 4: Full-Height SaaS App Workspace (Fixed Sidebar + Scrollable Main)',
    body: [
      'Course workspaces (like this very Intech Academy lesson viewer!), analytics dashboards, and documentation portals use an **App Shell Layout**: a crisp top utility bar, a fixed-width navigation sidebar (`280px`) scrolling independently if tall, and a fluid main content pane.',
      'The secret to independent scrolling panels without double page scrollbars? Set **`height: 100dvh; display: grid; grid-template-rows: auto minmax(0, 1fr);`** on the root app shell and **`min-height: 0; overflow-y: auto;`** inside the inner sidebar & workspace panes!',
    ],
    bullets: [
      '`minmax(0, 1fr)` on Rows Too: Just like `min-width: 0` fixes horizontal flex overflow, `minmax(0, 1fr)` on `grid-template-rows` lets vertical scroll panes scroll inside `100dvh` cleanly!',
      'Mobile Drawer Collapse: Below `1024px`, drop the `280px` sidebar column (`grid-template-columns: 1fr`) and slide the syllabus out as an accessible `<dialog>` or drawer.',
      'Independent Scrollbars: Sidebar stays anchored at top while students scroll long lesson notes smoothly.',
    ],
    notes:
      'Remember **`minmax(0, 1fr)` vertically** whenever building full-screen `100dvh` dashboards! Without `0` floor on the row track, tall workspace content pushes the whole `100dvh` shell taller instead of scrolling cleanly inside `<main>`.',
    visual: {
      kind: 'web-code',
      filename: 'workspace-appshell.css',
      language: 'CSS3',
      codeLines: [
        '.app-workspace {',
        '  height: 100dvh;',
        '  display: grid;',
        '  grid-template-rows: auto minmax(0, 1fr);',
        '}',
        '@media (width >= 1024px) {',
        '  .workspace-body { display: grid; grid-template-columns: 18rem minmax(0, 1fr); min-height: 0; }',
        '  .sidebar-scroll, .main-scroll { overflow-y: auto; }',
        '}',
      ],
      previewTitle: 'Independent Workspace Scroll Panes',
      previewLines: [
        'Header stays pinned cleanly without sticky overlap quirks',
        'Sidebar & Slide Canvas scroll independently inside 100dvh',
      ],
      previewAccent: 'Use minmax(0, 1fr) on grid rows + min-height: 0 for inner scrollable panes.',
      caption: 'Figure 3.36: Full-viewport SaaS App Shell with independent scrollable panes.',
    },
  }),
  makeWebSlide({
    code: '3.37',
    title: 'Multi-Step Responsive Form Layout: 1-Column Mobile -> Paired 2-Column Fields',
    body: [
      'Forms convert far better when short related fields (*First Name + Last Name*, *City + State*) sit cleanly side-by-side on desktop (`2-column` grid) while immediately collapsing into tall full-width `1-column` inputs on mobile phones (`375px`)!',
      'Using CSS Grid (`grid-template-columns: 1fr;` -> `repeat(2, minmax(0, 1fr))` at `640px`), give long fields (`Email Address`, `Home Address`, `Submit`) **`grid-column: 1 / -1;`** so they span comfortably across the full form width!',
    ],
    bullets: [
      'Single-Column Mobile Rule: NEVER squeeze two side-by-side `<input>` boxes onto a `375px` phone—names truncate immediately!',
      '`1 / -1` Full-Span Fields: Easily mix 1-column full-width fields and 2-column paired fields inside one single `<form>` grid!',
      'Optimal Form Width: Cap multi-field forms cleanly (`max-width: 42rem`) so eyes don’t scan awkwardly across giant 1200px wide inputs.',
    ],
    notes:
      'Think carefully before putting 2 completely unrelated sections side-by-side (`Shipping` left, `Billing` right): UX eye-tracking studies consistently show **single-flow top-to-bottom column forms** yield higher completion rates and fewer skipped inputs!',
    visual: {
      kind: 'web-code',
      filename: 'responsive-form-grid.css',
      language: 'CSS3',
      codeLines: [
        '.form-grid { display: grid; gap: 1.25rem; max-width: 40rem; }',
        '@media (width >= 640px) {',
        '  .form-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }',
        '  .field--full { grid-column: 1 / -1; }',
        '}',
      ],
      previewTitle: 'Clean Paired Desktop Inputs',
      previewLines: [
        'Mobile stacks First/Last/Email cleanly at 100% tap width',
        'Tablet+ pairs First/Last neatly while Email & Submit span 1 / -1',
      ],
      previewAccent: 'Cap form max-width around 36-42rem for fast visual scanning.',
      caption: 'Figure 3.37: Responsive 1-to-2 column form grids with 1 / -1 full-span fields.',
    },
  }),
  makeWebSlide({
    code: '3.38',
    title: 'Responsive Split-Screen & Sidebar-Content Pattern Without Media Queries (Flex Basis Trick)',
    body: [
      'Want a clean sidebar + main panel layout (or 50/50 split) that **automatically wraps into a 1-column stack** the exact instant the main panel gets narrower than `60%`—with **zero `@media` queries**? Meet Heydon Pickering’s famous **"Holy Albatross / Sidebar"** Flex pattern!',
      'Pair `display: flex; flex-wrap: wrap; gap: 1.5rem;` with `flex-basis: 18rem; flex-grow: 1;` on the sidebar and **`flex-basis: 0; flex-grow: 999; min-inline-size: 55%;`** on the main panel!',
    ],
    bullets: [
      'How the Math Works: When container width is wide (`1000px`), `55%` (`550px`) + `18rem` (`288px`) fit side-by-side cleanly, and `flex-grow: 999` gives main panel nearly all extra width!',
      'When Narrow (`450px`): `55%` + `288px` exceeds `450px`, forcing `flex-wrap` to wrap them cleanly at `100%` stacked width!',
      'Zero Viewport Guesswork: Works cleanly even inside narrow modals or split dashboards!',
    ],
    notes:
      'Think of this pattern alongside `@container` queries as part of your **Intrinsic Web Design** toolkit: layouts respond intelligently to *actual available space* rather than arbitrary device screen presets.',
    visual: {
      kind: 'web-code',
      filename: 'intrinsic-sidebar.css',
      language: 'CSS3',
      codeLines: [
        '.with-sidebar { display: flex; flex-wrap: wrap; gap: 1.5rem; }',
        '.with-sidebar > aside { flex-basis: 16rem; flex-grow: 1; }',
        '.with-sidebar > main {',
        '  flex-basis: 0;',
        '  flex-grow: 999;',
        '  min-inline-size: 55%; /* Triggers instant wrap when squeezed! */',
        '}',
      ],
      previewTitle: 'Intrinsic Space-Aware Sidebar',
      previewLines: [
        'Wide container -> 16rem sidebar beside dominant main workspace',
        'Tight container -> collapses cleanly into full-width stack with zero @media',
      ],
      previewAccent: 'Combine flex-grow: 999 with min-inline-size percentage for query-free wrapping.',
      caption: 'Figure 3.38: Intrinsic responsive Sidebar layout without media queries.',
    },
  }),
  makeWebSlide({
    code: '3.39',
    title: 'Grid & Flexbox DevTools Overlays: Visually Inspecting Tracks, Gaps & Line Numbers',
    body: [
      'Never trace Grid line numbers or invisible Flexbox `gap` issues in your head! Chrome, Edge, and Firefox DevTools feature dedicated interactive **Grid** and **Flex** inspector badges right next to elements in the DOM Elements tree.',
      'Clicking the **`grid`** pill badge overlays luminous dashed track outlines, shaded `gap` hatching, exact pixel vs `fr` track dimensions, `grid-template-areas` names, and positive/negative line numbers directly on top of your live page!',
    ],
    bullets: [
      'Layout Panel Tab: Open Chrome DevTools -> **Layout** pane to toggle multiple Grid & Flexbox overlays simultaneously in color-coded layers.',
      'Track Size Overlay: Instantly reveals when an unexpected child pushes a `1fr` track wider than its neighbors!',
      'Flexbox Alignment Debugger: DevTools Styles pane even displays tiny visual alignment icons beside `justify-content` and `align-items` so you can click-preview options live!',
    ],
    notes:
      'Make opening the **Layout -> Grid/Flexbox** overlay your automatic habit whenever a card fails to align! Seeing dashed track lines painted directly across the screen spots missing `grid-column: span 2` or stray implicit tracks in 3 seconds flat.',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'Chrome DevTools Grid & Flexbox Inspector',
      outputBadge: 'Visual Overlay',
      dialogFields: [
        { label: 'DOM [grid] / [flex] Pill', value: 'Click badge in Elements panel to toggle dashed tracks' },
        { label: 'Line Numbers Toggle', value: 'Displays 1, 2, 3 & negative -1, -2 line guides live' },
        { label: 'Area Names Toggle', value: 'Overlays named header / sidebar / main regions' },
        { label: 'Styles Icon Editor', value: 'Visual click-picker beside display: flex / grid' },
      ],
      caption: 'Figure 3.39: Inspecting live tracks, gaps, and areas with DevTools Grid/Flex overlays.',
    },
  }),
  makeWebSlide({
    code: '3.40',
    title: 'Responsive Typography & Layout Pairing: Synchronizing Type Scale With Columns',
    body: [
      'Great responsive design treats **Layout + Typography** as one unified system. On a `375px` phone (1 column), a giant `60px` desktop `<h1>` breaks single long words like *"Certificates"* mid-word! Conversely, keeping tiny `14px` text inside wide `1120px` bands looks sparse.',
      'Pair fluid `clamp()` headings with responsive Grid tracks, keep editorial text columns near **`55ch–70ch`**, and ensure card typography adapts gracefully inside narrow `@container` sidebars!',
    ],
    bullets: [
      'Avoid Wide 100%-Width Text Blocks: Never let paragraphs stretch wider than `75ch` across full-width desktop banners—eyes lose their place jumping back to the left!',
      'Scale H1 Safely Down to `320px`: Test long words (*"Responsive"*, *"Architecture"*, *"Documentation"*) at `320px` so `clamp()` minimum (`1.75rem–2rem`) fits on one line cleanly.',
      'Consistent Baseline Grid: Match section `gap` (`1.5rem -> 3rem`) proportionally with `clamp()`.',
    ],
    notes:
      'Try the **Long Word Mobile Stress Test** on every hero headline: resize Chrome DevTools Responsive Mode down to `320px` wide (classic compact phone width) and check if any bold `<h1>` word overflows horizontally off the screen!\n\nAdjusting `clamp()` floor slightly (`1.85rem` instead of `2.5rem`) fixes cramped mobile headlines cleanly.',
    visual: {
      kind: 'web-responsive',
      breakpoints: [
        { name: 'Compact Phone (320px)', minWidth: '320px', cols: '1 col', layoutSummary: 'h1 28-32px, p 16px, 16px side gutters, 100% buttons' },
        { name: 'Tablet (768px)', minWidth: '768px', cols: '2 cols', layoutSummary: 'h1 40px, 24px grid gaps, paired card rows' },
        { name: 'Desktop (1280px)', minWidth: '1280px', cols: '3-4 cols', layoutSummary: 'h1 52px, max-w 65ch prose, 32-48px shell padding' },
      ],
      caption: 'Figure 3.40: Harmonizing fluid typographic scale across responsive grid columns.',
    },
  }),
  makeWebSlide({
    code: '3.41',
    title: 'Mastering CSS Grid Masonry & Dense Image Galleries (aspect-ratio + span)',
    body: [
      'Photography portfolios, student showcase walls, and creative design galleries look dynamic when landscape (`16:9`), square (`1:1`), and portrait (`3:4`) shots interleave gracefully without stretched crops or jagged gaps!',
      'Until native CSS Grid Masonry (`grid-template-rows: masonry`) reaches full cross-browser Baseline, build rock-solid responsive editorial galleries cleanly using **Grid `auto-fill` + explicit `aspect-ratio` modifiers + `grid-auto-flow: dense;`**!',
    ],
    bullets: [
      'Wide Feature Tile: `.tile--wide { grid-column: span 2; aspect-ratio: 16 / 9; }` (applied above `@media (width >= 640px)`).',
      'Clean Image Fill: Inside tiles, always apply `width: 100%; height: 100%; object-fit: cover;` so photos hug tile edges seamlessly.',
      'Quick Vertical Columns Alternative: For pure Pinterest-style uneven heights flowing top-to-bottom, use CSS Multi-Column (`columns: 16rem; column-gap: 1rem;`) + `break-inside: avoid`!',
    ],
    notes:
      'Compare those two approaches cleanly: if reading **left-to-right row order** matters (e.g., Step 1, Step 2, Step 3...), use **CSS Grid + `dense`**; if purely visual masonry with arbitrary heights flowing top-to-bottom per column works fine, **`columns: 16rem`** gives true zero-gap masonry in 3 lines of CSS!',
    visual: {
      kind: 'web-code',
      filename: 'editorial-gallery.css',
      language: 'CSS3',
      codeLines: [
        '.photo-wall { columns: 16rem; column-gap: 1rem; }',
        '.photo-wall figure {',
        '  break-inside: avoid; /* Never slice a caption from its photo! */',
        '  margin-bottom: 1rem;',
        '}',
      ],
      previewTitle: '3-Line True Masonry Column Wall',
      previewLines: [
        'Mixed portrait & landscape photos pack tightly with zero vertical gaps',
        'Responsive columns adjust automatically from 1 -> 2 -> 3 -> 4 tracks',
      ],
      previewAccent: 'Always pair CSS multi-column cards with break-inside: avoid.',
      caption: 'Figure 3.41: Creating responsive image galleries with Grid dense and multi-column masonry.',
    },
  }),
  makeWebSlide({
    code: '3.42',
    title: 'Grid & Flexbox Real-World Case Study: Sticky Dual-Panel Checkout Screen',
    body: [
      'E-commerce and academy checkout flows fail frequently on mobile when Order Summaries hide awkwardly above payment inputs or push Pay buttons far off screen. Let us design an effortless **Responsive Checkout Layout**!',
      'On mobile (`< 960px`), show a clean collapsible `<details>` Order Summary at top followed immediately by payment inputs; on desktop (`>= 960px`), split into **`minmax(0, 1.3fr) minmax(20rem, 0.7fr)`** with **`position: sticky; top: 5.5rem; align-self: start;`** on the right-hand Order Summary card!',
    ],
    bullets: [
      'Desktop Sticky Receipt: Right-hand Order Summary travels smoothly beside long billing forms as users scroll down!',
      'Mobile Fast Path: Compact `<details>` summary keeps "Complete Payment" reachable cleanly without scrolling past 10 cart line items.',
      'Zero Floating Z-Index Bugs: `align-self: start` inside Grid ensures the sticky summary tracks correctly.',
    ],
    notes:
      'Remember our golden sticky rule inside Grid/Flexbox from Slide `3.5`: every direct child of a Grid defaults to `align-self: stretch` (stretching to 100% of the tall row height—which stops `position: sticky` dead because it has nowhere left to travel!).\n\nAdding **`align-self: start`** to `.checkout-summary` is what unlocks smooth sticky tracking!',
    visual: {
      kind: 'web-code',
      filename: 'checkout-layout.css',
      language: 'CSS3',
      codeLines: [
        '.checkout-layout { display: grid; gap: 2rem; }',
        '@media (width >= 960px) {',
        '  .checkout-layout { grid-template-columns: minmax(0, 1.35fr) minmax(20rem, 0.65fr); }',
        '  .checkout-summary { position: sticky; top: 5.5rem; align-self: start; }',
        '}',
      ],
      previewTitle: 'Sticky Summary Checkout Split',
      previewLines: [
        'Left form scrolls comfortably while Order Summary pins smoothly on right',
        'Mobile stacks cleanly in single priority flow',
      ],
      previewAccent: 'Never forget align-self: start when making a CSS Grid child sticky!',
      caption: 'Figure 3.42: Engineering a responsive sticky dual-column checkout layout.',
    },
  }),
  makeWebSlide({
    code: '3.43',
    title: 'Handling Dynamic Viewport Chrome, Safe-Area Insets & Notches (env())',
    body: [
      'Modern edge-to-edge smartphones feature camera notches, Dynamic Islands, and bottom home indicator swipe bars. When building sticky bottom mobile action bars (`"Enroll Now"` pinned at bottom of phones) or full-bleed PWAs, elements can collide right under the iPhone home bar!',
      'Guard fixed/sticky edge toolbars cleanly using CSS environment variables **`env(safe-area-inset-bottom)`** (requires `viewport-fit=cover` in `<meta name="viewport">`) paired with **`max(1rem, env(safe-area-inset-bottom))`** so normal phones keep `16px` padding while notched phones clear hardware insets safely!',
    ],
    bullets: [
      'Bottom Mobile Bar: `padding-bottom: max(0.75rem, env(safe-area-inset-bottom));` prevents buttons from getting swallowed by home gesture bars.',
      'Side Landscape Safe Areas: Use `padding-inline: max(1rem, env(safe-area-inset-left));` so rotated phones don’t tuck text inside camera cutouts.',
      'Dynamic Height: Pair with `100dvh` or `100svh` for full-screen drawers.',
    ],
    notes:
      'Using **`max(1rem, env(safe-area-inset-bottom))`** is way cleaner than raw `env(...)` alone because on desktop laptops and standard Android phones where `safe-area-inset-bottom` equals `0px`, `max()` guarantees you still preserve comfortable `1rem` (`16px`) bottom breathing room!',
    visual: {
      kind: 'web-code',
      filename: 'safe-area-mobile.css',
      language: 'CSS3',
      codeLines: [
        '/* Sticky mobile bottom CTA clearing iOS home indicator safely */',
        '.mobile-sticky-cta {',
        '  position: sticky; bottom: 0;',
        '  padding: 0.75rem 1rem max(0.75rem, env(safe-area-inset-bottom));',
        '  background: var(--bg-surface); border-top: 1px solid #D9E2DC;',
        '}',
      ],
      previewTitle: 'Notch & Gesture Bar Safe UI',
      previewLines: [
        'Button stays 100% clear above iPhone/Android bottom gesture line',
        'Desktop & un-notched phones preserve clean 0.75rem bottom padding',
      ],
      previewAccent: 'Wrap env(safe-area-inset-*) inside max() to guarantee minimum baseline padding.',
      caption: 'Figure 3.43: Respecting mobile notches and gesture bars using env() and max().',
    },
  }),
  makeWebSlide({
    code: '3.44',
    title: 'Split-Hero, Card Grid & Asymmetric Editorial Grid Blueprints Side-by-Side',
    body: [
      'Let us zoom out and organize every responsive layout problem you will ever face into **five canonical CSS Grid/Flex archetypes**: **1) The Stack** (vertical spacing), **2) The Cluster** (wrapping tags/buttons), **3) The Split Bar** (header/toolbars), **4) The RAM Auto Grid** (cards), and **5) The Sidebar + Main Frame**.',
      'Mastering these five modular layout primitives means you can assemble *any* startup landing page, Bible reading platform, or enterprise SaaS portal in minutes without copy-pasting heavy grid frameworks!',
    ],
    bullets: [
      '`.stack`: `display: flex; flex-direction: column; gap: var(--space);`.',
      '`.cluster`: `display: flex; flex-wrap: wrap; align-items: center; gap: 0.75rem;`.',
      '`.grid-ram`: `display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 18rem), 1fr)); gap: 1.5rem;`.',
    ],
    notes:
      'Every time you study a gorgeous website mockup, mentally label each section using these five primitives! You will realize complex pages aren’t built from 50 magical tricks—they simply compose `.stack`, `.cluster`, `.split`, `.grid-ram`, and `.sidebar` inside clean containers.',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'The 5 Universal Responsive Layout Primitives',
      outputBadge: 'Layout Toolkit',
      dialogFields: [
        { label: '1. .stack (Vertical)', value: 'flex-direction: column + consistent gap rhythm' },
        { label: '2. .cluster (Inline Wrap)', value: 'display: flex; flex-wrap: wrap; gap (tags, CTAs)' },
        { label: '3. .split (Spread Row)', value: 'justify-content: space-between (navs, footers)' },
        { label: '4. .grid-ram & .sidebar', value: 'auto-fit minmax() cards + 2-col app frames' },
      ],
      caption: 'Figure 3.44: Five composable layout primitives powering modern responsive UIs.',
    },
  }),
  makeWebSlide({
    code: '3.45',
    title: 'CSS Logical Alignment & Direction Flipping Across Global Languages',
    body: [
      'Because CSS Flexbox (`flex-start` / `flex-end`) and CSS Grid (`start` / `end` + `margin-inline-start`) already follow **Writing-Mode Logical Axes**, properly engineered layouts automatically mirror gracefully into Right-to-Left (`dir="rtl"`) scripts!',
      'Notice the tiny difference: older Flexbox keywords `flex-start` / `flex-end` respect flex direction, whereas modern universal keywords **`start`** and **`end`** work cleanly across *both* Grid and Flexbox.',
    ],
    bullets: [
      'Prefer `margin-inline-start: auto;` over `margin-left: auto;` in split navbars so RTL languages push actions cleanly left!',
      'Prefer `inset-inline-end: 1rem;` over `right: 1rem;` on close buttons & floating notification badges!',
      'Flip Directional Icons Carefully: Directional back/next arrows flip via `[dir="rtl"] .icon-arrow { transform: scaleX(-1); }`, while checkmarks and clocks never flip!',
    ],
    notes:
      'Think of how effortless global readiness becomes once logical CSS habits settle into muscle memory: writing `padding-inline`, `margin-block`, `inset-inline-end`, and `text-align: start` takes the exact same keystrokes as physical names while scaling effortlessly worldwide.',
    visual: {
      kind: 'web-code',
      filename: 'rtl-ready-layout.css',
      language: 'CSS3',
      codeLines: [
        '.modal-close-btn {',
        '  position: absolute;',
        '  inset-block-start: 1rem;',
        '  inset-inline-end: 1rem; /* Top-right in LTR, top-left in RTL automatically! */',
        '}',
        '.nav-actions { margin-inline-start: auto; }',
      ],
      previewTitle: 'Zero-Rewrite Global Mirroring',
      previewLines: [
        'Close button & nav action groups mirror cleanly on dir="rtl"',
        'Same keystrokes as physical CSS with universal layout safety',
      ],
      previewAccent: 'Use inset-inline-start/end and margin-inline-start/end for all directional pins.',
      caption: 'Figure 3.45: Direction-aware positioning and spacing for multi-language sites.',
    },
  }),
  makeWebSlide({
    code: '3.46',
    title: 'Advanced Grid Alignment Lab: Dashboard KPI Strip & Mixed Span Cards',
    body: [
      'Analytics and student progress dashboards combine crisp 4-up **KPI Metric Tiles** across the top with wider chart/activity panels underneath. On mobile (`375px`), KPI tiles stack cleanly in **2×2 pairs** (`repeat(2, minmax(0, 1fr))`—never wasting 4 tall empty rows!) before expanding to **4×1** on desktop!',
      'Remember to keep KPI numbers formatted with `font-variant-numeric: tabular-nums;`, compact `1rem` internal padding on phones, and crisp `clamp()` values so large figures (`320`, `94%`) never wrap mid-digit.',
    ],
    bullets: [
      'Smart 2×2 Mobile KPI Grid: Compact metric badges look super tidy 2-up on `360px+` phones (`repeat(2, 1fr)` -> `repeat(4, 1fr)` at `768px`)!',
      'Minimum Width Check: At `320px`, 2 columns have ~`130px` each—keep labels concise (*"Pass Score"*, *"Slides Done"*) so words don’t overflow.',
      'Panel Row Underneath: `grid-template-columns: 1fr` mobile -> `2fr 1fr` desktop gives main chart wide clarity beside compact activity feed.',
    ],
    notes:
      'Check why `2×2` mobile KPI strips dramatically outperform stacking 4 single-column KPI cards on phones: users immediately see all 4 headline metrics *above the fold* on one screen without endless thumb scrolling!',
    visual: {
      kind: 'web-code',
      filename: 'kpi-dashboard-grid.css',
      language: 'CSS3',
      codeLines: [
        '.kpi-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.75rem; }',
        '@media (width >= 768px) {',
        '  .kpi-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 1.25rem; }',
        '}',
        '.kpi-value { font-size: clamp(1.35rem, 2.5vw, 2rem); font-variant-numeric: tabular-nums; }',
      ],
      previewTitle: 'Compact Above-the-Fold KPIs',
      previewLines: [
        'Phones render crisp 2x2 metric grid immediately visible above fold',
        'Tablets & desktops snap smoothly into unified 4-across metric bar',
      ],
      previewAccent: 'Use 2-column mobile KPI strips for crisp metrics while keeping multi-sentence cards 1-column.',
      caption: 'Figure 3.46: Responsive 2×2-to-4×1 KPI dashboard grid architecture.',
    },
  }),
  makeWebSlide({
    code: '3.47',
    title: 'Flexbox & Grid Edge Cases: Empty Space, Stretched Images & Odd Item Counts',
    body: [
      'Three sneaky visual glitches catch developers right after shipping Flexbox/Grid cards: **1) Stretched avatars** inside `align-items: stretch` containers, **2) Crushed narrow sidebars** missing `flex-shrink: 0`, and **3) Ugly 1-pixel borders doubling up** between adjacent grid cells!',
      'Know the exact clean fixes: give card avatars `align-self: flex-start; flex-shrink: 0;`, keep sidebars locked with Grid track widths (`16rem minmax(0, 1fr)`), and draw tiled cell hairlines cleanly with **`background-color: #D9E2DC; gap: 1px;`** on the Grid container!',
    ],
    bullets: [
      '1px Hairline Grid Secret: Give `.feature-matrix` `background: #D9E2DC; gap: 1px;` and give inner cells `background: #FFFFFF;`—zero double 2px inner borders and crisp edges automatically!',
      'Vertical Stretch Avatar Bug: In horizontal Flex row, `<img>` stretches tall vertically if sibling text wraps 5 lines! Fix: `align-self: flex-start;` (or `center`).',
      'Missing Gap Fallback: Never add `margin-right: 16px` alongside CSS `gap`—let `gap` handle 100% of gutter spacing cleanly.',
    ],
    notes:
      'That **`gap: 1px` Hairline Grid** trick is pure designer wizardry! Trying to draw clean `1px` inner grid dividers across 3×2 responsive bento cards using `border-right` and `border-bottom` breaks constantly when cards wrap to 2 or 1 columns—while `gap: 1px` over a border-colored grid container works flawlessly at EVERY column count!',
    visual: {
      kind: 'web-code',
      filename: 'hairline-matrix.css',
      language: 'CSS3',
      codeLines: [
        '/* Perfect 1px inner grid borders at ANY column count! */',
        '.matrix-grid {',
        '  display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 15rem), 1fr));',
        '  gap: 1px; background-color: #D9E2DC; border: 1px solid #D9E2DC;',
        '}',
        '.matrix-cell { background-color: #FFFFFF; padding: 1.5rem; }',
      ],
      previewTitle: 'Zero-Double-Border Hairline Matrix',
      previewLines: [
        'Crisp 1px divider lines between cells regardless of 1, 2, or 3 columns',
        'Zero fragile :nth-child border-right/border-bottom overrides needed',
      ],
      previewAccent: 'Use gap: 1px over a border-tinted grid background for clean bento borders.',
      caption: 'Figure 3.47: Crisp responsive 1px matrix dividers and avatar stretch fixes.',
    },
  }),
  makeWebSlide({
    code: '3.48',
    title: 'Responsive Split-Screen Media & Alternating Feature Bands (Zig-Zag Pattern)',
    body: [
      'Product and course landing pages commonly alternate Feature Row 1 (**Text Left / Screenshot Right**) with Feature Row 2 (**Screenshot Left / Text Right**). Beginners often hardcode reversed HTML on Row 2—which looks awful when mobile stacks both rows into `[Text][Image]`, then `[Image][Text]` weirdly!',
      'Keep **EVERY row identical in HTML** (`[Text Copy]` first, `[Visual Figure]` second!) so mobile ALWAYS stacks uniformly `[Copy] -> [Image]`, then use `@media (width >= 900px) { .feature-row--flip .feature-media { order: -1; } }` (or CSS `direction` / Grid column `1` vs `2`)!',
    ],
    bullets: [
      'Consistent Mobile Rhythm: Mobile readers always read feature explanation first, then inspect its diagram immediately underneath.',
      'Zero Screen-Reader Scramble: `order: -1` touches ONLY the non-interactive visual `<figure>`, preserving clean heading/copy sequence!',
      'Even Vertical Spacing: Pair alternating rows cleanly with generous `gap: clamp(3rem, 7vw, 6rem)` inside the parent `.features-stack`.',
    ],
    notes:
      'Think how obvious that mobile stack mistake looks on poorly coded sites: Row 1 shows Headline -> Photo; Row 2 suddenly shows Photo -> Headline -> Headline -> Photo! Keeping uniform HTML order across every alternating row fixes mobile scanning immediately.',
    visual: {
      kind: 'web-code',
      filename: 'zigzag-features.css',
      language: 'CSS3',
      codeLines: [
        '.feature-row { display: grid; gap: 2rem; align-items: center; }',
        '@media (width >= 900px) {',
        '  .feature-row { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 4rem; }',
        '  /* Keep HTML copy->visual identical on mobile; flip visual left cleanly on desktop */',
        '  .feature-row:nth-child(even) .feature-visual { order: -1; }',
        '}',
      ],
      previewTitle: 'Alternating Desktop / Uniform Mobile',
      previewLines: [
        'Mobile stacks uniformly: Copy -> Illustration on every single row',
        'Desktop alternates visually automatically via :nth-child(even)',
      ],
      previewAccent: 'Maintain identical semantic HTML order across zig-zag rows for clean mobile stacking.',
      caption: 'Figure 3.48: Responsive alternating zig-zag sections preserving mobile flow.',
    },
  }),
  makeWebSlide({
    code: '3.49',
    title: 'Responsive Banner, Hero & Full-Viewport Section Height Discipline',
    body: [
      'Avoid slapping fixed `height: 100vh;` or `height: 600px;` onto hero banners! When real translated headlines, extra announcement pills, or zoomed browser fonts (`150%`) land inside a fixed-height hero, the CTA button drops straight out the bottom border behind the next section!',
      'Use **`min-height: min(82svh, 44rem);`** on desktop heroes—paired with generous `padding-block: clamp(3.5rem, 8vw, 6rem)`—while on mobile (`< 768px`) letting height stay completely natural (`min-height: auto`) so users immediately glimpse social proof right below the fold!',
    ],
    bullets: [
      'Above-the-Fold Signal: Let a sliver of the next trust strip or metric row peek cleanly near bottom of desktop viewports to invite scrolling!',
      'Vertical Centering Safely: `display: grid; align-content: center;` centers hero text nicely without locking fixed height.',
      'Zero Text Overlap: Never float absolute badges over hero headlines—keep everything inside Flow or Grid.',
    ],
    notes:
      'Test your hero section at **Chrome `200%` Page Zoom** (`Ctrl +`) right now! If your hero headline overlaps the navbar or pushes `"Enroll Now"` underneath the next white section, you used a rigid `height` instead of `min-height` + `padding-block`!',
    visual: {
      kind: 'web-code',
      filename: 'hero-height.css',
      language: 'CSS3',
      codeLines: [
        '.hero-section {',
        '  display: grid; align-content: center;',
        '  padding-block: clamp(3.5rem, 8vw, 6rem);',
        '  /* Expands taller gracefully if zoomed or multi-line! */',
        '  min-height: min(82svh, 44rem);',
        '}',
      ],
      previewTitle: 'Zoom-Proof Fluid Hero',
      previewLines: [
        'Never clips CTA buttons at 200% browser zoom or small laptops',
        'Respects mobile URL bar via svh unit cleanly',
      ],
      previewAccent: 'Always choose min-height + padding-block over fixed height on text sections.',
      caption: 'Figure 3.49: Zoom-proof hero height discipline with min-height and svh.',
    },
  }),
  makeWebSlide({
    code: '3.50',
    title: 'Responsive Images + CSS Integration: Art Direction, Ratios & Lazy Loading',
    body: [
      'Module I introduced `<picture>`, `srcset`, and `sizes`, while Module II introduced `aspect-ratio` and `object-fit`. Bringing them together in responsive layouts delivers fast 100/100 Lighthouse performance on 3G phones AND crisp 2× graphics on 4K monitors!',
      'Ensure HTML `<img width height>` reserves layout space, CSS declares `width: 100%; height: auto; aspect-ratio: ...; object-fit: cover;`, and **`sizes`** reflects your actual CSS Grid column breakpoints accurately (e.g., `(width >= 1024px) 33vw, (width >= 640px) 50vw, 100vw`)!',
    ],
    bullets: [
      'Match `sizes` to CSS Breakpoints: If a card spans `33%` on desktop and `100%` on mobile, tell `sizes` so mobile doesn’t wastefully download desktop thumbnails!',
      'Never Upscale Low-Res Thumbnails: Ensure `w` descriptors cover `2×` Retina on largest card width (~`800px` for `400px` cards).',
      'Above-the-Fold Rule: Put `fetchpriority="high"` (NO `loading="lazy"`!) on your main hero banner image so LCP fires instantaneously!',
    ],
    notes:
      'Think twice before setting `loading="lazy"` on EVERY image globally—including your top hero logo or hero banner!\n\nLazy-loading above-the-fold hero images delays Largest Contentful Paint by 300–600ms while waiting for layout checks to finish. Keep hero imagery eager + `fetchpriority="high"`, and lazy-load only below-the-fold card galleries.',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'HTML + CSS Responsive Media Synergy',
      outputBadge: 'LCP + Zero CLS',
      dialogFields: [
        { label: 'Hero Image Attributes', value: 'fetchpriority="high", NO loading="lazy", width/height' },
        { label: 'Gallery Images', value: 'loading="lazy", decoding="async", srcset + sizes' },
        { label: 'CSS Card Framing', value: 'width: 100%; aspect-ratio: 16/9; object-fit: cover;' },
        { label: 'sizes Match Check', value: 'Mirror exact @media grid column widths in sizes attr' },
      ],
      caption: 'Figure 3.50: Coordinating HTML srcset/sizes with CSS Grid breakpoints.',
    },
  }),
  makeWebSlide({
    code: '3.51',
    title: 'Modal Dialog & Slide-Out Drawer Responsive Geometry Across Breakpoints',
    body: [
      'Overlays behave completely differently on a `375px` thumb-driven phone vs a `1440px` mouse-driven desktop! A narrow centered `400px` modal looks tidy on desktop, yet feels awkward floating far away from mobile thumbs—while huge `900px` modals overflow tiny phones.',
      'Build adaptive `<dialog>` modals cleanly: `width: min(calc(100% - 2rem), 36rem); max-height: 88dvh; overflow-y: auto;`, OR transform mobile `<dialog>` into a clean **bottom sheet** (`margin-top: auto; width: 100%; border-radius: 1.25rem 1.25rem 0 0;`) on `< 640px` screens!',
    ],
    bullets: [
      'Sticky Modal Header/Footer: Make the inner modal body scroll smoothly (`display: grid; grid-template-rows: auto minmax(0, 1fr) auto;`) so the Close `×` and primary Save buttons never scroll out of view!',
      'Safe Mobile Margin: Always keep `calc(100% - 2rem)` breathing room (or flush bottom-sheet edge) rather than rigid `width: 500px;`.',
      'Backdrop Scroll Lock: `body:has(dialog[open]) { overflow: hidden; }` locks background page clean.',
    ],
    notes:
      'Inspect that **Mobile Bottom Sheet vs Desktop Centered Modal** upgrade: on smartphones, thumb reach sits naturally at the bottom third of the display—sliding a course filter or confirmation `<dialog>` up as a bottom sheet on `< 640px` feels completely native like an iOS/Android app!',
    visual: {
      kind: 'web-code',
      filename: 'adaptive-dialog.css',
      language: 'CSS3',
      codeLines: [
        '.app-dialog {',
        '  width: 100%; max-width: 100%; margin: auto 0 0 0; /* Mobile Bottom Sheet! */',
        '  max-height: 88dvh; border-radius: 1.25rem 1.25rem 0 0;',
        '  display: grid; grid-template-rows: auto minmax(0, 1fr) auto;',
        '}',
        '@media (width >= 640px) {',
        '  .app-dialog { width: min(calc(100% - 2rem), 36rem); margin: auto; border-radius: 1rem; }',
        '}',
      ],
      previewTitle: 'Thumb-Friendly Adaptive Modals',
      previewLines: [
        'Phones receive full-width bottom sheet within easy thumb reach',
        'Tablets & desktops display crisp centered 36rem dialog card',
      ],
      previewAccent: 'Use grid-template-rows: auto minmax(0, 1fr) auto inside tall dialogs so headers stay fixed.',
      caption: 'Figure 3.51: Morphing modals from mobile bottom sheets to centered desktop dialogs.',
    },
  }),
  makeWebSlide({
    code: '3.52',
    title: 'Responsive Pricing Table Comparison Matrix: Best Practices & Highlighted Tier',
    body: [
      'SaaS and Academy pricing pages typically present 3 plans (`Starter`, `Pro Cohort — Best Seller`, `Enterprise`) side-by-side. Make the recommended middle tier subtly elevated (`border: 2px solid #2E7D32`, subtle `#F0FDF4` header wash, crisp `"Most Popular"` badge) without inflating it so tall that neighbor prices shift wildly out of line!',
      'Combine `grid-template-columns: 1fr` (mobile—stacking recommended plan FIRST via `order: -1` if helpful, or clear badge!) expanding at `900px` into **`repeat(3, minmax(0, 1fr))`** + **`subgrid`** so every plan’s *"Choose Plan"* button snaps cleanly along the same horizontal bottom rail!',
    ],
    bullets: [
      'Equal-Aligned Price Figures: Using `subgrid` ensures prices, billing notes, and CTA buttons line up across all 3 columns even if Plan B lists an extra feature line!',
      'Clear Visual Anchor: Highlight the recommended tier via border contrast + badge—avoid screaming neon gradients.',
      'Feature Checkmark Lists: Use `display: flex; align-items: start; gap: 0.5rem;` with `flex-shrink: 0` green check SVG icons.',
    ],
    notes:
      'Think carefully about **mobile tier order** on a 3-card pricing section: on desktop, putting the featured plan in the center (`[Starter] [PRO] [Team]`) works visually; on mobile when stacked vertically, verify the visitor immediately understands which plan is recommended without scrolling past two less relevant cards first!',
    visual: {
      kind: 'web-flexgrid',
      mode: 'grid',
      containerRule: 'grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1.5rem; (Cards use subgrid rows)',
      items: [
        { label: 'Starter Plan', note: 'Standard 1px border' },
        { label: 'Pro Cohort ★', note: '2px #2E7D32 Intech highlight' },
        { label: 'Team Cohort', note: 'Aligned row CTAs via subgrid' },
      ],
      caption: 'Figure 3.52: Subgrid-aligned 3-tier pricing cards with clean visual hierarchy.',
    },
  }),
  makeWebSlide({
    code: '3.53',
    title: 'Multi-Breakpoint Testing Matrix: 320px, 375px, 768px, 1024px & 1440px',
    body: [
      'Never call a page "responsive" after testing only your `1440px` MacBook and one `390px` iPhone preset! Edge bugs love hiding in the **in-between zones**: tiny `320px` Android screens, cramped `640px` two-column transitions, `768px` tablet landscape bars, and giant `1920px` ultrawide monitors!',
      'Run a disciplined **5-Stop Viewport Sweep** before shipping any component—plus **200% Browser Zoom** (`Ctrl+`)—checking zero horizontal scroll, readable `>= 16px` text, `>= 44px` tap targets, and clean image framing at every stop.',
    ],
    bullets: [
      '1. `320px` (Compact Phone): Long words/URLs wrap cleanly? Buttons fit on screen? Zero horizontal bar?',
      '2. `375px–430px` (Standard Phone): Mobile navbar drawer opens/closes cleanly? Touch targets spaced `>= 8px`?',
      '3. `768px–900px` (Tablet Danger Zone!): Desktop nav doesn’t wrap onto 2 awkward lines? Sidebar doesn’t squeeze main text below `45ch`?',
      '4. `1280px–1920px` (Wide Monitors): Max-width shell (`72–80rem`) centers gracefully without lines stretching 180 characters wide!',
    ],
    notes:
      'Drag the right handle of Chrome DevTools **Responsive Mode** slowly from `1440px` all the way down to `320px`! Watching your layout morph continuously across *every pixel width* catches awkward in-between collisions (`812px`, `680px`, `490px`) that preset phone buttons completely miss!',
    visual: {
      kind: 'web-responsive',
      breakpoints: [
        { name: '320px Stress Test', minWidth: '320px', cols: '1 col', layoutSummary: 'No word/URL overflow, compact padding, stacked CTAs' },
        { name: '768px Tablet Seam', minWidth: '768px', cols: '2 cols', layoutSummary: 'Navbar links intact, cards comfortable 50/50 split' },
        { name: '1440px+ Ultrawide', minWidth: '1440px', cols: '3-4 cols', layoutSummary: 'Max-width 75rem centered shell prevents stretched text' },
      ],
      caption: 'Figure 3.53: Five-stop continuous responsive sweep and 200% zoom verification.',
    },
  }),
  makeWebSlide({
    code: '3.54',
    title: 'Sticky Floating Action Bars, Skip Nav & Scroll-Driven Header Shrink Patterns',
    body: [
      'Dashboards, e-commerce product pages, and interactive lesson viewers often combine a sticky top bar with subtle contextual toolbars—for example keeping `"Save Changes"` visible while scrolling a long settings form, or pinning slide navigation (`Prev / Next`) comfortably!',
      'Using **`position: sticky; bottom: 1rem;`** inside `<form>` keeps action bars glued smoothly *only while the form stays in view*, snapping back cleanly into its footer slot once the user reaches the bottom!',
    ],
    bullets: [
      '`position: sticky; bottom: 1rem;` beats `position: fixed; bottom: 0;`: It travels along while editing inside the form, then docks naturally inside the form’s bottom margin without ever overlapping the site `<footer>`!',
      'Scroll Shadow Reveal: Pair frosted glass `backdrop-filter: blur(10px)` + `1px` hairline border so scrolling content glides cleanly behind sticky toolbars.',
      'Zero Over-Sticky Clutter: Never glue *both* a huge top banner AND huge bottom banner simultaneously on `375px` phones—leave >=75% of mobile viewport clear for reading!',
    ],
    notes:
      'Look at how much calmer **`position: sticky; bottom: 1rem;`** behaves compared to `position: fixed`: fixed banners block content awkwardly even after a user scrolled completely past the form to read FAQs or footer links, whereas `sticky` releases automatically the moment its parent container ends!',
    visual: {
      kind: 'web-code',
      filename: 'sticky-toolbar.css',
      language: 'CSS3',
      codeLines: [
        '.settings-form__actions {',
        '  position: sticky; bottom: 1rem; z-index: 20;',
        '  display: flex; justify-content: flex-end; gap: 0.75rem;',
        '  padding: 0.875rem 1.25rem; border-radius: 0.875rem;',
        '  background: rgba(255, 255, 255, 0.9); backdrop-filter: blur(10px);',
        '  border: 1px solid #D9E2DC;',
        '}',
      ],
      previewTitle: 'Context-Scoped Sticky Save Bar',
      previewLines: [
        'Floats conveniently while editing long settings fields',
        'Docks gracefully inside bottom of form before reaching page footer',
      ],
      previewAccent: 'Leave >= 75% of mobile viewport height uncluttered by sticky bars.',
      caption: 'Figure 3.54: Contextual sticky bottom action bars scoped inside long forms.',
    },
  }),
  makeWebSlide({
    code: '3.55',
    title: 'CSS Scroll Snap Storytelling & Full-Width Horizontal Mobile Card Rails',
    body: [
      'On desktop, showing 4 testimonial or certificate cards in a `4-column` grid works effortlessly. Yet stacking 8 testimonial cards vertically on a `375px` smartphone forces visitors to scroll forever just to reach the enrollment form underneath!',
      'Solve mobile bloat cleanly using a **Responsive Hybrid Grid-to-Carousel**: below `768px`, render cards as a horizontal **`scroll-snap-type: x mandatory`** swipe rail showing **1.15 cards** (so the peeking second card hints *"Swipe right!"*); at `@media (width >= 768px)`, expand cleanly into a normal multi-column Grid!',
    ],
    bullets: [
      '`flex: 0 0 82%` (or `grid-auto-columns: 82%; grid-auto-flow: column;`): Deliberately shows ~18% of the next card peeking from the right edge so touch users know immediately it scrolls sideways!',
      'Arrow Controls for Mouse/Keyboard: Whenever shipping a horizontal snap rail on desktop, provide accessible `<button>Next</button>` controls too—mouse-wheel users struggle scrolling sideways cleanly!',
      'Clean Switch at Tablet: Switch `grid-auto-flow: row` + `grid-template-columns: repeat(3, 1fr)` at `768px`.',
    ],
    notes:
      'Think about that **`82%` peeking card cue**: setting cards to `100%` width inside a hidden-scrollbar horizontal rail traps mobile users into thinking there is only 1 item! Leaving 15–20% of Card #2 visible on the right edge acts as a zero-word visual affordance.',
    visual: {
      kind: 'web-code',
      filename: 'hybrid-swipe-grid.css',
      language: 'CSS3',
      codeLines: [
        '.testimonial-rail {',
        '  display: grid; gap: 1rem;',
        '  grid-auto-flow: column; grid-auto-columns: 82%;',
        '  overflow-x: auto; scroll-snap-type: x mandatory;',
        '}',
        '.testimonial-rail > * { scroll-snap-align: start; }',
        '@media (width >= 768px) {',
        '  .testimonial-rail { grid-auto-flow: row; grid-template-columns: repeat(3, minmax(0, 1fr)); }',
        '}',
      ],
      previewTitle: 'Mobile Swipe Rail -> Desktop Grid',
      previewLines: [
        'Mobile shows Card 1 + 18% peek of Card 2 without long vertical scroll',
        'Tablet & desktop automatically unpack into crisp 3-column Grid',
      ],
      previewAccent: 'Size mobile rail cards at 80-85% so the next card peeks visibly as a swipe cue.',
      caption: 'Figure 3.55: Hybrid mobile scroll-snap rail morphing into a desktop CSS Grid.',
    },
  }),
  makeWebSlide({
    code: '3.56',
    title: 'Aspect-Ratio Card Shells, Masonry Cards & Overflow-Safe Nested Flex/Grid',
    body: [
      'Mixing Flexbox and Grid carelessly inside nested components creates subtle width collapse bugs: for instance, placing a `.card-grid` inside a `display: flex` container without `width: 100%` shrinks a multi-column grid down to narrow intrinsic text width!',
      'Master nesting rules cleanly: whenever a CSS Grid lives *inside* a Flexbox column (`flex-direction: column`), `align-items: stretch` keeps it `100%` wide; inside a `row` Flex parent, add `flex: 1; min-width: 0;`!',
    ],
    bullets: [
      'Nesting Rule 1: Flex container (`row`) holding Grid child -> put **`flex: 1; min-width: 0;`** on the Grid child!',
      'Nesting Rule 2: Grid container holding Flex child with truncated text -> put **`min-width: 0;`** on the Flex child AND on its inner text wrapper!',
      'Clean Card Media Header: Keep `overflow: hidden` on `.card` only if no focus ring or tooltip extends outside; otherwise clip only `.card__img-wrap`!',
    ],
    notes:
      'Watch out for that last subtle `overflow: hidden` focus-ring trap! If you put `overflow: hidden` on `.card` and a link inside `.card` spans full width with `:focus-visible { outline-offset: 2px; }`, the card’s `overflow: hidden` chops off the crisp green focus halo!\n\nPutting `overflow: hidden; border-radius: inherit;` on the inner `.card__media` wrapper preserves rounded image tops while letting focus rings glow cleanly!',
    visual: {
      kind: 'web-code',
      filename: 'nested-flex-grid.css',
      language: 'CSS3',
      codeLines: [
        '/* Clip ONLY the image wrapper—never chop card focus rings! */',
        '.card { border-radius: 1rem; display: flex; flex-direction: column; }',
        '.card__media { border-radius: 0.75rem; overflow: hidden; aspect-ratio: 16 / 9; }',
        '/* Inner grid child inside row flex needs flex:1 + min-width:0 */',
        '.workspace-row { display: flex; gap: 1.5rem; }',
        '.workspace-row > .sub-grid { flex: 1; min-width: 0; display: grid; }',
      ],
      previewTitle: 'Safe Deep Layout Nesting',
      previewLines: [
        'Card media rounds cleanly without clipping outer keyboard outlines',
        'Nested Grid tracks expand properly inside horizontal Flex parents',
      ],
      previewAccent: 'Clip media wrappers rather than entire interactive cards to protect focus halos.',
      caption: 'Figure 3.56: Nesting Flexbox and Grid safely without clipping focus outlines.',
    },
  }),
  makeWebSlide({
    code: '3.57',
    title: 'CSS Grid Named Lines & Complex Magazine Editorial Grids',
    body: [
      'Beyond numeric lines (`1 / -1`) and `grid-template-areas`, CSS Grid allows naming individual grid lines inside square brackets: **`grid-template-columns: [full-start] 1fr [content-start] min(65ch, 100%) [content-end] 1fr [full-end];`**!',
      'Pairing named `-start` and `-end` line pairs magically exposes an implicit area (`grid-column: content;` or `grid-column: full;`), allowing rich editorial essays to drop **Wide Charts (`popout`)**, **Full-Bleed Banners (`full`)**, and **Margin Sidenotes** effortlessly cleanly!',
    ],
    bullets: [
      'Bracket Naming Syntax: Wrap custom line names inside `[name]` between track sizes.',
      'Implicit Area Magic: Naming `[wide-start]` and `[wide-end]` automatically creates `grid-column: wide;`!',
      'Zero Nested Container Divs: Drop 3 widths (`content`, `popout`, `full`) as direct siblings inside one flat `<article>` grid!',
    ],
    notes:
      'Think about how clean HTML documentation pages look with this named-line editorial grid: zero `<div class="container">` nested wrappers splitting up `<article>`—just clean `<p>`, `<h2>`, `<figure class="popout">`, and `<section class="full">` flowing gracefully down one parent Grid!',
    visual: {
      kind: 'web-code',
      filename: 'named-grid-lines.css',
      language: 'CSS3',
      codeLines: [
        '.doc-article {',
        '  display: grid;',
        '  grid-template-columns:',
        '    [full-start] minmax(1rem, 1fr)',
        '    [popout-start] minmax(0, 4rem)',
        '    [content-start] min(65ch, 100% - 2rem) [content-end]',
        '    minmax(0, 4rem) [popout-end]',
        '    minmax(1rem, 1fr) [full-end];',
        '}',
        '.doc-article > * { grid-column: content; }',
        '.doc-article > figure.wide { grid-column: popout; }',
      ],
      previewTitle: 'Flat Multi-Width Editorial Grid',
      previewLines: [
        'Body text hugs crisp 65ch center track automatically',
        'Diagrams pop cleanly wider into popout or full columns',
      ],
      previewAccent: 'Pair [name-start] and [name-end] brackets to unlock flat editorial breakouts.',
      caption: 'Figure 3.57: Named Grid Lines powering multi-width magazine and docs layouts.',
    },
  }),
  makeWebSlide({
    code: '3.58',
    title: 'Responsive Split-Screen Dashboards & Collapsible Sidebars via Grid Transitions',
    body: [
      'Ever noticed how clean workspace sidebars smoothly slide shut when clicking a **"Collapse Sidebar"** toggle button? You might think animating column width requires JavaScript pixel math—yet modern CSS Grid animates **`grid-template-columns: 16rem 1fr;` -> `4.5rem 1fr;`** directly using `transition: grid-template-columns 220ms ease;`!',
      'Even better, animating **`grid-template-rows: 0fr;` -> `1fr;`** unlocks pure-CSS **smooth height-auto accordion reveals** without knowing an accordion panel’s exact pixel height!',
    ],
    bullets: [
      'Pure-CSS Accordion Height Reveal: `.accordion-panel { display: grid; grid-template-rows: 0fr; transition: grid-template-rows 240ms ease; } .accordion[open] .accordion-panel { grid-template-rows: 1fr; }` (with inner `div { overflow: hidden; min-height: 0; }`)!',
      'Zero Arbitrary `max-height: 999px` Lag: `0fr -> 1fr` animates cleanly to the *exact* real content height with crisp timing!',
      'Sidebar Mini-Rail: Shrink desktop sidebar smoothly from `16rem` -> `4.5rem` cleanly while hiding text labels.',
    ],
    notes:
      'That **`grid-template-rows: 0fr -> 1fr`** accordion trick ended 15 years of broken `max-height: 500px` CSS hacks! Old `max-height: 999px` hacks delayed closing animations awkwardly for half a second while shrinking invisible space from `999px` down to `140px`.\n\nGrid `0fr -> 1fr` hugs exact height smoothly every time!',
    visual: {
      kind: 'web-code',
      filename: 'grid-accordion-anim.css',
      language: 'CSS3',
      codeLines: [
        '/* Smooth unknown-height accordion animation using CSS Grid 0fr -> 1fr! */',
        '.panel-wrap {',
        '  display: grid;',
        '  grid-template-rows: 0fr;',
        '  transition: grid-template-rows 240ms cubic-bezier(0.2, 0.8, 0.2, 1);',
        '}',
        '.panel-wrap[data-open="true"] { grid-template-rows: 1fr; }',
        '.panel-inner { overflow: hidden; min-height: 0; }',
      ],
      previewTitle: 'Exact-Height Grid Accordions',
      previewLines: [
        'Expands smoothly from 0px to exact intrinsic text height',
        'No laggy max-height: 999px animation timing delay',
      ],
      previewAccent: 'Put overflow: hidden + min-height: 0 on the single inner child of 0fr -> 1fr.',
      caption: 'Figure 3.58: Smooth intrinsic-height accordion transitions using CSS Grid 0fr -> 1fr.',
    },
  }),
  makeWebSlide({
    code: '3.59',
    title: 'Grid & Flexbox Printing & Page-Break Safety Inside Multi-Column Cards',
    body: [
      'Responsive Grid layouts look brilliant on screens, yet printing a 3-column CSS Grid onto vertical A4 paper often slices cards awkwardly down the middle across pages or clips wide tracks off the right margin!',
      'Inside **`@media print`**, simplify multi-column sidebars cleanly back to **`display: block`** (or `grid-template-columns: 1fr`!), apply **`break-inside: avoid;`** on every card and table row, and ensure interactive scroll boxes expand fully (`overflow: visible; height: auto;`).',
    ],
    bullets: [
      'Expand Scroll Areas in Print: `.sidebar-scroll, .main-scroll { overflow: visible !important; height: auto !important; }` ensures multi-page content doesn’t chop off at page 1!',
      'Prevent Sliced Cards: `.course-card, figure, tr { break-inside: avoid; }`.',
      'Simplify Print Grids: Keep dense 3-up badges intact if compact, or collapse wide 2-column app shells back to clean single flow.',
    ],
    notes:
      'Think of a student trying to print an entire course syllabus from Chrome (`Ctrl+P`) on a workspace using `height: 100dvh; overflow-y: auto;`! Without resetting `height: auto; overflow: visible;` inside `@media print`, Chrome prints ONLY the top `100dvh` slice visible on Page 1 and omits lessons 15–80!',
    visual: {
      kind: 'web-code',
      filename: 'print-layout-reset.css',
      language: 'CSS3',
      codeLines: [
        '@media print {',
        '  .app-workspace, .workspace-body, .main-scroll {',
        '    display: block !important; height: auto !important; overflow: visible !important;',
        '  }',
        '  .course-card, table tr, figure { break-inside: avoid; }',
        '}',
      ],
      previewTitle: 'Complete Multi-Page Printouts',
      previewLines: [
        '100dvh dashboard workspaces unpack cleanly across multiple A4 pages',
        'Zero cards sliced cleanly in half across page breaks',
      ],
      previewAccent: 'Always reset 100dvh overflow panes back to block + height: auto in @media print.',
      caption: 'Figure 3.59: Unpacking full-viewport Grid apps safely inside @media print.',
    },
  }),
  makeWebSlide({
    code: '3.60',
    title: 'Responsive Design Tokens in Action: Adapting Layout Scale by Viewport',
    body: [
      'Instead of repeating `@media (width >= 768px)` inside 35 different component CSS classes to tweak `padding`, `gap`, or section margin, centralize **Responsive Layout Tokens** directly inside `:root`!',
      'Update `--container-pad`, `--section-space`, and `--card-pad` once inside `:root` at `768px` and `1024px`. Every hero, footer, modal, and grid referencing `var(--section-space)` adapts across the entire product harmoniously in one stroke!',
    ],
    bullets: [
      'Zero Scattered Breakpoints: Keep spacing tokens centralized at the top of `tokens.css` rather than duplicated in 40 places.',
      'Uniform Visual Rhythm: Every card and band maintains consistent proportional air across phones, tablets, and desktops.',
      'Pairs Smoothly with `@container`: Local component slots can override `--card-pad: 1rem` inside narrow sidebars!',
    ],
    notes:
      'Look how clean your stylesheets stay when **Tokens carry spacing proportions** and **Media/Container Queries swap track counts**: instead of 200 lines of responsive spacing overrides, 10 lines on `:root` upgrade every screen cleanly.',
    visual: {
      kind: 'web-code',
      filename: 'responsive-tokens.css',
      language: 'CSS3',
      codeLines: [
        ':root { --gutter: 1rem; --section-y: 3rem; --card-pad: 1.125rem; }',
        '@media (width >= 768px) {',
        '  :root { --gutter: 2rem; --section-y: 4.5rem; --card-pad: 1.5rem; }',
        '}',
        '@media (width >= 1200px) { :root { --section-y: 6rem; } }',
        '.band { padding-block: var(--section-y); padding-inline: var(--gutter); }',
      ],
      previewTitle: 'Centralized Responsive Rhythm',
      previewLines: [
        'All section bands & cards breathe proportionally across devices',
        'Single edit tunes layout air globally without hunting files',
      ],
      previewAccent: 'Drive responsive spacing changes via :root tokens rather than per-class overrides.',
      caption: 'Figure 3.60: Scaling spacing and gutters globally via Responsive CSS Tokens.',
    },
  }),
  makeWebSlide({
    code: '3.61',
    title: 'Handling Dynamic Content Stress Tests: Empty, Huge, Missing Images & Slow Fonts',
    body: [
      'Mockups always assume every user’s name is *"Ada Obi"*, every course card displays 3 neat words, and every photo loads cleanly in `16:9`. Real users break mockups with *"Oluwasegunfunmi Adebayo-Kolawole"*, 1-line vs 6-line descriptions, broken thumbnails, and 0 results!',
      'Build **Stress-Tested Defensive Layouts**: add `min-width: 0` + `overflow-wrap: anywhere` on names, `line-clamp` or `subgrid` across sibling cards, subtle `#E8F5E9` placeholder background behind `<img>`, and friendly empty-state grids!',
    ],
    bullets: [
      'Name Overflow Stress: Test 40-character names inside header profile pills (`max-width: 14ch; overflow: hidden; text-overflow: ellipsis;` or clean wrap).',
      'Missing Image Fallback: Give `<img class="thumb">` a calm soft surface `background: #E2E8F0;` so broken thumbnails still preserve `16:9` card symmetry cleanly.',
      '1-Item Grid Guard: Check how an `auto-fit` gallery looks when search filters down to just **1 matching course** (hint: consider `auto-fill` or `max-width: 28rem` so 1 card doesn’t stretch 1200px wide!).',
    ],
    notes:
      'Think about that **1-Result Search Filter Bug**: imagine a clean 3-column `.course-gallery` using `repeat(auto-fit, minmax(18rem, 1fr))`. A student searches *"CapCut"*, leaving ONLY 1 matching card—and `auto-fit` stretches that single card into a comical `1100px`-wide pancake!\n\nSwitching to **`auto-fill`** (or capping `.card { max-width: 26rem; }`) keeps single search results crisp!',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'Production Layout Stress-Test Scenarios',
      outputBadge: 'Edge Cases',
      dialogFields: [
        { label: '40-Char Long Username', value: 'Protected by min-width: 0 + ellipsis or wrap' },
        { label: '1 Matching Search Card', value: 'auto-fill prevents 1200px giant pancake card' },
        { label: 'Broken / Slow Image', value: 'aspect-ratio + surface bg holds symmetry cleanly' },
        { label: 'Zero Results State', value: 'Friendly centered grid message + clear reset CTA' },
      ],
      caption: 'Figure 3.61: Stress-testing responsive layouts against real-world messy content.',
    },
  }),
  makeWebSlide({
    code: '3.62',
    title: 'Responsive Typography + Fluid Containers Deep Lab: Utopia Fluid Scale Concept',
    body: [
      'Notice how modern design engineering pairs **linear CSS interpolation (`clamp()`)** not only on `font-size`, but also on **grid gaps, container padding, and hero spacing**—creating silky breakpointless fluidity between `375px` and `1280px`!',
      'At `375px`, `--space-section` smoothly evaluates to `48px`; at `800px` tablet it smoothly hits `72px`; and at `1280px+` desktop it caps at `96px`—zero abrupt `16px` jumps when resizing windows!',
    ],
    bullets: [
      'Consistent Linear Slope: `clamp(minRem, interceptRem + slopeVw, maxRem)` interpolates fluidly between any two viewport anchors!',
      'Zero Layout Snapping: Users dragging split-pane browser windows watch gaps & headings breathe naturally.',
      'Keep Breakpoints for Structural Shifts: Reserve `@media` / `@container` strictly for **topological switches** (`1 col -> 2 cols`, `drawer -> bar`)!',
    ],
    notes:
      'Notice how dividing **Fluidity (`clamp()` for spacing/type)** from **Topology (`@media` / `@container` for column switches)** shrinks responsive CSS file sizes dramatically!\n\nYou might only write 3–4 structural `@media` breakpoints in an entire project while everything scales fluidly in between.',
    visual: {
      kind: 'web-code',
      filename: 'fluid-rhythm.css',
      language: 'CSS3',
      codeLines: [
        ':root {',
        '  /* Scales smoothly from 375px -> 1280px with zero @media rules */',
        '  --gap-fluid: clamp(1rem, 0.5rem + 2vw, 2.25rem);',
        '  --pad-section: clamp(3rem, 1.5rem + 5vw, 6rem);',
        '}',
        '/* Media query ONLY switches grid topology (1 -> 3 columns) */',
        '@media (width >= 900px) { .bento { grid-template-columns: repeat(3, minmax(0, 1fr)); } }',
      ],
      previewTitle: 'Fluid Scale + Structural Queries',
      previewLines: [
        'Gaps & section padding scale linearly pixel-by-pixel',
        'Breakpoints stay cleanly focused on column topology shifts',
      ],
      previewAccent: 'Use clamp() for fluid spacing/type; reserve @media/@container for structure switches.',
      caption: 'Figure 3.62: Combining fluid clamp() rhythm with structural breakpoints.',
    },
  }),
  makeWebSlide({
    code: '3.63',
    title: 'Flexbox Alignment Edge Cases: Baseline Misalignments, Shrink Wrapping & Gap',
    body: [
      'Even experienced developers hit subtle Flexbox snags: an `<svg>` star icon slightly higher than text beside it, a `justify-content: space-between` row colliding when titles run long, or multi-line wrapped flex buttons sitting unevenly.',
      'Spot three crisp polish rules: use `align-items: center;` + tiny `transform: translateY(-0.5px)` if optically needed on caps, NEVER use `space-between` *without* a fallback `gap: 1rem;`, and align wrapped multi-line buttons cleanly with `justify-content: flex-start`.',
    ],
    bullets: [
      'Always Pair `space-between` + `gap`: Without `gap`, two long titles inside `space-between` kiss edge-to-edge with `0px` gap on medium screens!',
      'Icon Optical Centering: Keep inline icons inside fixed `1.25em` viewBoxes so `align-items: center` hits exact center.',
      'Full-Width Mobile Stack Buttons: On mobile (`< 480px`), setting `.cta-group > * { flex: 1 1 100%; }` stretches both buttons into bold full-width mobile tap bars!',
    ],
    notes:
      'Look at that full-width mobile CTA stack rule (`flex: 1 1 100%` on `< 480px`)—tapping clean full-width primary buttons with your thumb on a bus beats hunting small centered half-width buttons!',
    visual: {
      kind: 'web-code',
      filename: 'flex-edge-polish.css',
      language: 'CSS3',
      codeLines: [
        '.split-meta { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0.75rem 1.25rem; }',
        '@media (width < 480px) {',
        '  .hero-ctas > .btn { flex: 1 1 100%; justify-content: center; }',
        '}',
      ],
      previewTitle: 'Collision-Free Split Rows & CTAs',
      previewLines: [
        'Minimum 1.25rem gap prevents wrapped labels from ever touching',
        'Buttons expand cleanly to 100% tap bars on sub-480px phones',
      ],
      previewAccent: 'Always declare gap alongside justify-content: space-between.',
      caption: 'Figure 3.63: Safeguarding split Flexbox rows and mobile full-width CTA stacking.',
    },
  }),
  makeWebSlide({
    code: '3.64',
    title: 'CSS Positioning Deep Case Study: Dropdown Menus, Tooltips & Anchor Positioning',
    body: [
      'Building custom floating dropdowns and directional tooltips anchored to trigger buttons used to require heavy Popper.js / Floating UI JavaScript calculating scroll offsets! First master classic **`position: relative` wrapper + `position: absolute` menu (`top: calc(100% + 6px); inset-inline-end: 0;`)**, then glimpse modern **CSS Anchor Positioning (`anchor-name` / `position-anchor`)**!',
      'Remember two essential rules for anchored menus: add **`min-width: 12rem; max-width: calc(100vw - 2rem);`** so mobile menus never poke off the left/right screen edge, and prefer native `[popover]` for Top-Layer overflow safety!',
    ],
    bullets: [
      'Classic Menu Anchor: `.dropdown { position: relative; } .menu { position: absolute; top: calc(100% + 0.5rem); inset-inline-end: 0; }`.',
      'Clipped Overflow Warning: If a parent table or card has `overflow: hidden`, an `absolute` dropdown menu inside it gets chopped in half! Native `[popover]` solves that cleanly on the Top Layer.',
      'Modern Anchor Positioning: `anchor-name: --trigger;` + `position-anchor: --trigger; top: anchor(bottom);` connects any popover anywhere in DOM cleanly!',
    ],
    notes:
      'Think twice before putting an `absolute` dropdown menu inside an `overflow-x: auto` table wrapper! Because `overflow: auto` clips descendants visually, half the menu vanishes silently.\n\nMoving action menus onto the Top Layer via native `[popover]` or portals solves that clipping trap completely.',
    visual: {
      kind: 'web-code',
      filename: 'dropdown-anchor.css',
      language: 'CSS3',
      codeLines: [
        '.menu-anchor { position: relative; display: inline-block; }',
        '.menu-panel {',
        '  position: absolute; top: calc(100% + 0.5rem); inset-inline-end: 0;',
        '  min-width: 13rem; max-width: calc(100vw - 2rem); z-index: 40;',
        '  background: var(--bg-surface); border: 1px solid #D9E2DC; border-radius: 0.75rem;',
        '}',
      ],
      previewTitle: 'Screen-Safe Anchored Dropdown',
      previewLines: [
        'Sits cleanly 0.5rem below trigger aligned to end edge',
        'Use native [popover] if parent uses overflow: hidden/auto',
      ],
      previewAccent: 'Guard dropdown widths with max-width: calc(100vw - 2rem) on mobile.',
      caption: 'Figure 3.64: Anchoring dropdown panels cleanly without clipping or screen bleed.',
    },
  }),
  makeWebSlide({
    code: '3.65',
    title: 'CSS Layout Performance: Avoiding Reflow Thrashing & Excessive Nesting',
    body: [
      'Every time CSS geometry properties (`width`, `height`, `top`, `left`, `margin`, `padding`) change dynamically during hover or scrolling, the browser runs expensive **Layout (Reflow)** recalculations down the DOM tree—causing choppy jank on budget mobile phones!',
      'Keep layouts buttery smooth (`60/120fps`): use **`transform: translate()` / `scale()`** instead of animating `top/left/margin`, minimize redundant nested wrapper `<div>`s with direct Grid children, and add **`content-visibility: auto;`** on long off-screen article sections!',
    ],
    bullets: [
      '`content-visibility: auto; contain-intrinsic-size: 0 500px;`: Instructs the browser to **skip rendering off-screen sections** far down a 300-slide syllabus until the user scrolls near them—cutting initial render cost up to 7×!',
      'Reserve `height` / `width` Transitions Sparingly: Prefer Grid `0fr -> 1fr` or `transform: scale()` + `opacity`.',
      'Flat DOM Wins: Fewer nested wrappers = dramatically faster Grid/Flex geometry passes.',
    ],
    notes:
      'Look at **`content-visibility: auto;`**—on massive documentation pages or 50-lesson curriculum lists, pairing `content-visibility: auto` with an estimated `contain-intrinsic-size` boosts mobile scroll responsiveness immediately with 2 lines of pure CSS!',
    visual: {
      kind: 'web-code',
      filename: 'layout-perf.css',
      language: 'CSS3',
      codeLines: [
        '/* Skip layout/paint for far off-screen sections until scrolled near! */',
        '.long-curriculum-section {',
        '  content-visibility: auto;',
        '  contain-intrinsic-size: auto 480px;',
        '}',
        '/* GPU-composited hover lift (zero Layout reflow!) */',
        '.card { transition: transform 180ms ease; }',
        '.card:hover { transform: translateY(-3px); }',
      ],
      previewTitle: '60fps GPU-Friendly Layout',
      previewLines: [
        'content-visibility: auto defers off-screen section layout costs',
        'translateY(-3px) hovers without disturbing neighbor geometry',
      ],
      previewAccent: 'Animate transform instead of top/margin-top during hover interactions.',
      caption: 'Figure 3.65: Accelerating page render and hover performance with content-visibility and transform.',
    },
  }),
  makeWebSlide({
    code: '3.66',
    title: 'Complete Page Architecture Walkthrough: Responsive Academy Catalog Page',
    body: [
      'Let us stitch Module I HTML + Module II Tokens + Module III Layout together by wiring a complete **Intech Academy Course Catalog Page** from `<header>` down to `<footer>`! Notice how every band applies the cleanest right-sized tool:',
      '1) **Sticky Header**: `1fr auto 1fr` Grid + Flexbox cluster. 2) **Hero Strip**: Fluid `clamp()` headline + wrapped CTAs. 3) **Filter + Course Grid**: `auto-fill` RAM Grid where every card uses **`@container`**, **`aspect-ratio: 16/9`**, **`min-width: 0`**, and **`margin-top: auto`** CTAs. 4) **Footer**: Responsive 4-column Grid!',
    ],
    bullets: [
      'Zero Horizontal Scroll Guaranteed: Verified at `320px`, `375px`, `768px`, `1024px`, and `1440px`.',
      'Self-Adapting Cards: Cards inside narrow featured sidebars collapse smoothly via `@container`.',
      'Clean Print Ready: Workspace hides interactive filters cleanly inside `@media print`.',
    ],
    notes:
      'Trace every single CSS line in this cohesive catalog architecture: notice there isn’t a single `float`, a single `!important`, a single magic pixel hack like `margin-left: -37px`, or a single unguarded `100vw` anywhere!\n\nClean modern CSS reads cleanly top-to-bottom like clear engineering blueprints.',
    visual: {
      kind: 'web-dom',
      rootLabel: 'Responsive Course Catalog Architecture',
      nodes: [
        { tag: '<header class="sticky-nav">', depth: 0, note: 'Grid 1fr auto 1fr + Flexbox CTA cluster' },
        { tag: '<section class="hero-band">', depth: 0, note: 'clamp() headline + wrapping .cluster CTAs' },
        { tag: '<section class="catalog-shell">', depth: 0, note: 'repeat(auto-fill, minmax(min(100%, 19rem), 1fr))' },
        { tag: '<article class="course-card">', depth: 1, note: 'Flex column + 16:9 media + margin-top: auto CTA' },
        { tag: '<footer class="footer-grid">', depth: 0, note: 'Responsive 4-col grid + flex-wrap legal bar' },
      ],
      caption: 'Figure 3.66: End-to-end responsive architecture of a production Course Catalog.',
    },
  }),
  makeWebSlide({
    code: '3.67',
    title: 'Container Style Queries & Modern Has-Driven Layout Switching (:has())',
    body: [
      'Earlier we used `:has()` to highlight required form labels; now watch how **`:has()` upgrades responsive layouts dynamically**! Want a 2-column page grid that automatically widens back to 1 full-width centered column whenever the optional `<aside>` sidebar is hidden or absent? Just write one CSS rule!',
      '`.page-body:has(> aside) { grid-template-columns: minmax(0, 1fr) 18rem; }` switches effortlessly between 1-column centered reading and 2-column sidebar layout based purely on live HTML presence—zero `.has-sidebar` body class toggles needed!',
    ],
    bullets: [
      'Dynamic Grid Switch: `.toolbar:has(.bulk-actions)` rearranges toolbar alignment automatically when checkboxes are selected!',
      'Quantity Queries with `:has()`: `.grid:has(> :nth-child(4))` changes column count dynamically when 4+ cards exist vs 2–3 cards!',
      'Zero Redundant JS Classes: Layout adapts declaratively to real DOM state.',
    ],
    notes:
      'Think of how cleanly **Quantity Queries** (`.cards:has(> :nth-child(4))`) solve awkward 4-item rows in 3-column layouts: if a section has 3 items, it renders 3 crisp columns; the instant an editor adds a 4th item, CSS switches cleanly to `2×2` or `4` columns automatically!',
    visual: {
      kind: 'web-code',
      filename: 'has-layout-switch.css',
      language: 'CSS3',
      codeLines: [
        '.article-shell { display: grid; gap: 2rem; }',
        '/* Automatically split into Main + Aside ONLY when <aside> exists! */',
        '@media (width >= 960px) {',
        '  .article-shell:has(> aside) {',
        '    grid-template-columns: minmax(0, 1fr) 18rem;',
        '  }',
        '}',
      ],
      previewTitle: 'DOM-Aware Conditional Grid',
      previewLines: [
        'Pages without <aside> center comfortably in 1 column automatically',
        'Pages including <aside> split cleanly into Main + 18rem Sidebar',
      ],
      previewAccent: 'Pair :has(> aside) with CSS Grid to eliminate manual .with-sidebar classes.',
      caption: 'Figure 3.67: Conditional responsive Grid switching powered by :has().',
    },
  }),
  makeWebSlide({
    code: '3.68',
    title: 'CSS Layout Pitfalls Review: Legacy Float/Table Hacks vs Modern Grid/Flex',
    body: [
      'When auditing older client codebases or maintaining legacy templates, you will occasionally run into 2012 layout relics: `float: left; width: 33.3%;` with `.clearfix::after`, `display: table-cell; vertical-align: middle;`, or inline-block `font-size: 0` whitespace hacks!',
      'Understand what those old hacks were trying to do so you can refactor them cleanly in seconds into readable **Flexbox** or **CSS Grid**—while keeping CSS `float: left;` strictly for its ONE still-valid original purpose: **wrapping editorial article text gracefully around a small inset photo**!',
    ],
    bullets: [
      'Refactor `float` Navbars -> `display: flex; align-items: center; gap: 1rem;` (deletes 20 lines of clearfix CSS!).',
      'Refactor `float` 3-Col Cards -> `display: grid; grid-template-columns: repeat(auto-fit, ...)` (gives instant equal heights!).',
      'Sole Valid `float` Today: Inset pull-photo inside a long `<article>` paragraph (`float: inline-start; margin-inline-end: 1.5rem; shape-outside: circle();`)—cleanly cleared at section end via `display: flow-root`!',
    ],
    notes:
      'Knowing CSS history protects you during real-world freelance upgrades! Whenever a legacy site breaks on mobile because someone floated 3 divs (`width: 33.33%`), deleting `float` and swapping the parent to `display: grid` + `gap` solves responsiveness and equal-height bugs in under 60 seconds.',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'Modernizing Legacy CSS Layout Hacks',
      outputBadge: 'Refactor Map',
      dialogFields: [
        { label: 'float: left + .clearfix nav', value: 'Replace with display: flex; align-items: center; gap' },
        { label: 'display: table-cell center', value: 'Replace with display: grid; place-items: center' },
        { label: 'Negative margin grids', value: 'Replace with CSS Grid gap (no negative margins!)' },
        { label: 'Genuine Article Text Wrap', value: 'Keep float: inline-start + flow-root parent cleanly' },
      ],
      caption: 'Figure 3.68: Refactoring legacy float and table hacks to modern Flexbox/Grid.',
    },
  }),
  makeWebSlide({
    code: '3.69',
    title: 'Sticky Table Headers + Fixed First Columns in Horizontal Mobile Scroll Tables',
    body: [
      'For ultra-dense student gradebooks or pricing comparisons scrolling horizontally on phones, users often lose track of *which student or feature row* they are reading once Column 1 scrolls off-screen left!',
      'Combine horizontal table scrolling with **`position: sticky; inset-inline-start: 0;`** on `tbody th[scope="row"]` (with a crisp solid `background` matching the row so scrolling numbers pass cleanly *behind* Column 1!)—giving Excel-style **Freeze Panes** right in pure CSS!',
    ],
    bullets: [
      'Mandatory Solid Background: A sticky `<th>` MUST carry an explicit opaque `background: #FFFFFF` (or matching zebra color `#F8FAF9`), otherwise scrolled numbers overlap visibly underneath!',
      'Corner Cell Z-Index: The top-left intersecting `thead th:first-child` sits above BOTH `thead` and `tbody th` (`z-index: 3;`).',
      'Crisp Scroll Divider Shadow: Add a subtle `box-shadow: inset -1px 0 0 #E2E8F0;` on sticky first-column cells so the frozen seam stays crisp.',
    ],
    notes:
      'Think how awesome Excel-style Freeze Panes feel inside a mobile financial ledger! Remember NOT to put `overflow: hidden` anywhere inside the table—keep `overflow-x: auto` strictly on `.table-scroll` so both `top: 0` sticky headers and `inset-inline-start: 0` sticky columns freeze cleanly!',
    visual: {
      kind: 'web-code',
      filename: 'freeze-panes-table.css',
      language: 'CSS3',
      codeLines: [
        '.table-scroll { overflow: auto; max-height: 26rem; }',
        'thead th { position: sticky; top: 0; z-index: 2; background: #1B5E20; color: #FFF; }',
        'tbody th[scope="row"] {',
        '  position: sticky; inset-inline-start: 0; z-index: 1;',
        '  background: #FFFFFF; box-shadow: inset -1px 0 0 #E2E8F0;',
        '}',
        'thead th:first-child { inset-inline-start: 0; z-index: 3; }',
      ],
      previewTitle: 'Pure-CSS Excel Freeze Panes',
      previewLines: [
        'Header row stays pinned vertically while Row labels freeze horizontally',
        'Top-left corner cell sits neatly at z-index: 3 above both planes',
      ],
      previewAccent: 'Always assign solid background colors to sticky table cells so text never bleeds through.',
      caption: 'Figure 3.69: Two-axis Freeze Panes for dense responsive data tables.',
    },
  }),
  makeWebSlide({
    code: '3.70',
    title: 'Responsive Split-Screen Layout Lab: Building a Clean Two-Column Reading Portal',
    body: [
      'Suppose you are styling a Scripture study app (`bible.intech.org.ng`) or interactive textbook reader: desktop users want a crisp Chapter Selector sidebar on the left, comfortable `65ch` reading text in the center, and quick cross-reference notes on the right—while mobile users want clutter-free distraction-free reading!',
      'Using **Grid `240px minmax(0, 1fr) 260px`**, center-track `margin-inline: auto`, sticky side rails (`align-self: start`), and progressive collapse (`1 col` -> `2 col` -> `3 col`), one clean HTML layout serves every reader comfortably.',
    ],
    bullets: [
      'Distraction-Free Mobile Priority: Put `<article>` reading pane FIRST in HTML; collapse chapter list & footnotes into top/bottom drawers on phones.',
      'Readable Line Measure Always: Even on wide screens with sidebars hidden, `.reader-prose { max-width: 65ch; margin-inline: auto; }` keeps reading calm.',
      'Crisp Focus Contrast: Preserve `>= 7:1` AAA ink contrast (`#0F172A` on `#FAFCFB` / `#E2E8F0` on `#0D1117`) for multi-hour reading comfort.',
    ],
    notes:
      'Notice the subtle warm-white reading surface (`#FAFCFB` or `#FBFDFB` instead of harsh `#FFFFFF` glare) paired with generous `line-height: 1.75` and `max-width: 65ch`—details like these make study portals comfortable even late at night!',
    visual: {
      kind: 'web-code',
      filename: 'reader-portal.css',
      language: 'CSS3',
      codeLines: [
        '.study-shell { display: grid; gap: 2rem; }',
        '.reader-prose { max-width: 65ch; margin-inline: auto; line-height: 1.75; }',
        '@media (width >= 1100px) {',
        '  .study-shell { grid-template-columns: 15rem minmax(0, 1fr) 16rem; }',
        '  .study-rail { position: sticky; top: 5rem; align-self: start; }',
        '}',
      ],
      previewTitle: 'Three-Pane Editorial Study Reader',
      previewLines: [
        'Prose stays balanced at 65ch regardless of sidebar collapse state',
        'Desktop pins Chapter index left & Study notes right seamlessly',
      ],
      previewAccent: 'Keep main reading <article> first in HTML so mobile focuses straight on text.',
      caption: 'Figure 3.70: Progressive 1-to-3 column responsive study reader architecture.',
    },
  }),
  makeWebSlide({
    code: '3.71',
    title: 'Flexbox & Grid Alignment Quick-Reference: Every Property Mapped by Axis',
    body: [
      'Quickly distinguish every alignment property across Flexbox and CSS Grid without second-guessing **`justify-*`** vs **`align-*`** vs **`place-*`**! Remember one permanent anchor word: **J**ustify always runs along the horizontal/inline row (or Flex Main Axis), while **A**lign runs perpendicular vertically (or Flex Cross Axis).',
      'Similarly, suffix **`-content`** positions **tracks/rows** as a group; suffix **`-items`** positions **all children** inside their slots; suffix **`-self`** overrides **one individual child**.',
    ],
    bullets: [
      'Grid Full Toolkit: Supports ALL 6 properties (`justify-content`, `align-content`, `justify-items`, `align-items`, `justify-self`, `align-self`) plus `place-*` shorthands!',
      'Flexbox Exception: Flexbox has NO `justify-items` or `justify-self` on its Main Axis—use `margin-inline-start: auto;` instead!',
      'Quick Shortcut Check: `place-items: center;` = vertical + horizontal centering inside Grid cells.',
    ],
    notes:
      'Keep that Flexbox exception sharp for exams and daily coding: trying to write `justify-self: flex-end;` inside a horizontal Flexbox navbar does **NOTHING**! On Flexbox Main Axis, use **`margin-left: auto;` / `margin-inline-start: auto;`** to push individual children cleanly to the far end.',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'Flexbox vs CSS Grid Alignment Matrix',
      outputBadge: 'Alignment Map',
      dialogFields: [
        { label: 'Flex Main Axis', value: 'justify-content (container) | margin-inline: auto (item!)' },
        { label: 'Flex Cross Axis', value: 'align-items / align-self | align-content (multi-wrap only)' },
        { label: 'Grid Inline (Row X)', value: 'justify-content | justify-items | justify-self' },
        { label: 'Grid Block (Col Y)', value: 'align-content | align-items | align-self (or place-*)' },
      ],
      caption: 'Figure 3.71: Complete axis and target mapping for Flexbox and Grid alignment.',
    },
  }),
  makeWebSlide({
    code: '3.72',
    title: 'CSS Grid Aspect-Ratio & Subgrid Mastery Drill: Portfolio Case Cards',
    body: [
      'Portfolio showcase cards typically mix a `16:9` project screenshot, crisp title, short 2-line tech stack tag cluster (`HTML5`, `CSS Grid`, `@container`), and `"View Live"` link. Let us combine Grid, Subgrid, Flexbox Cluster, and `aspect-ratio` into one indestructible gallery!',
      'Even when Project A uses 1 line of tags and Project B wraps onto 2 lines of tags, **Subgrid** aligns every card’s image, title, tag list, and link cleanly across each row!',
    ],
    bullets: [
      'Tag Cluster Inside Subgrid: `.tags { display: flex; flex-wrap: wrap; gap: 0.4rem; align-self: start; }` keeps chips neat without stretching vertically.',
      'Clickable Card Pattern Without Nesting: Stretch card `<a>` over the whole card cleanly via `.card { position: relative; } .card-link::after { content: ""; position: absolute; inset: 0; }`!',
      'Secondary Link Safety: Give secondary GitHub buttons `position: relative; z-index: 1;` so they sit clickable *above* the stretched card overlay!',
    ],
    notes:
      'Look at that **Stretched Link (`::after { inset: 0 }`)** card pattern! Instead of illegally wrapping an entire multi-button card inside `<a href="...">` (invalid HTML!) or hijacking `onClick` on `<div>` (breaks right-click *Open in New Tab*!), keeping one real semantic `<a class="card-link">` on the heading and stretching its `::after` makes the **whole card clickable cleanly**!',
    visual: {
      kind: 'web-code',
      filename: 'clickable-subgrid-card.css',
      language: 'CSS3',
      codeLines: [
        '.portfolio-card { position: relative; display: grid; grid-row: span 4; grid-template-rows: subgrid; }',
        '.portfolio-card__link::after { content: ""; position: absolute; inset: 0; }',
        '/* Secondary link sits clickable above stretched card overlay */',
        '.portfolio-card__repo { position: relative; z-index: 1; }',
      ],
      previewTitle: 'Accessible Whole-Card Click Target',
      previewLines: [
        'Clicking anywhere on card navigates cleanly via real <a href>',
        'Secondary GitHub repo button stays independently clickable above it',
      ],
      previewAccent: 'Use the ::after { inset: 0 } stretched-link pattern instead of div onClick.',
      caption: 'Figure 3.72: Whole-card accessible links paired with CSS subgrid alignment.',
    },
  }),
  makeWebSlide({
    code: '3.73',
    title: 'Handling Vertical Viewport Centering Safely on Short Landscape Phones',
    body: [
      'Open any centered login card on a smartphone rotated horizontally into **Landscape Mode** (`667×375px`!), or a small Netbook window (`540px` tall): suddenly `height: 100vh; display: grid; place-items: center; overflow: hidden;` chops off the logo at the top AND hides the Submit button off the bottom!',
      'Always build full-page centered auth views using **`min-height: 100svh; display: grid; place-items: center; padding: 1.5rem 1rem;`** (or `margin: auto` inside a Flexbox column wrapper!)—NEVER `overflow: hidden` and NEVER rigid `height: 100vh`!',
    ],
    bullets: [
      'Safe Center Scroll: Pair `display: flex; flex-direction: column; min-height: 100svh; padding: 1.5rem 1rem;` with **`margin: auto;`** on `.auth-card`!',
      'Why `flex + margin: auto` Beats `justify-content: center`: If `.auth-card` ever grows taller than the screen, `justify-content: center` clips the top edge above scroll reach, whereas **`margin: auto` collapses cleanly to `0`** so scrolling starts cleanly from the very top!',
      'Test Rotated Landscape View: Always verify mobile landscape height (`~375px`) before launching login/signup screens.',
    ],
    notes:
      'That **`flex + margin: auto` overflow safety** tip is a classic senior engineer secret! Whenever an oversized modal or login card sits inside `justify-content: center; align-items: center;`, browsers can scroll *down* past the bottom yet physically block scrolling *up* past top-edge negative center overflow!\n\nReplacing `justify-content: center` with **`margin: auto`** on the centered card (or `safe center`) guarantees 100% scrollable access.',
    visual: {
      kind: 'web-code',
      filename: 'safe-auth-center.css',
      language: 'CSS3',
      codeLines: [
        '.auth-page {',
        '  min-height: 100svh;',
        '  display: flex; flex-direction: column;',
        '  padding: 1.5rem 1rem;',
        '}',
        '.auth-card {',
        '  width: 100%; max-width: 26rem;',
        '  margin: auto; /* Centers on tall screens, scrolls safely on short landscape! */',
        '}',
      ],
      previewTitle: 'Landscape-Safe Centered Auth Card',
      previewLines: [
        'Centers dead-on across tall laptops & upright phones',
        'Never clips top title out of scroll reach on 375px landscape screens',
      ],
      previewAccent: 'Prefer margin: auto inside a flex container (or safe center) for centered cards.',
      caption: 'Figure 3.73: Overflow-safe centering across tall desktops and short landscape screens.',
    },
  }),
  makeWebSlide({
    code: '3.74',
    title: 'CSS Layout Refactoring Drill: Fixing 4 Broken Responsive Snippets',
    body: [
      'Test your spatial diagnostic instincts on four common broken responsive snippets pulled straight from real student projects! Each bug looks fine on a `1280px` laptop and explodes quietly on `375px` phones or tablets.',
      'Spot the broken property first, understand *why* the layout engine broke, and lock in the clean 1-line fix!',
    ],
    bullets: [
      'Snippet A: `.grid { display: grid; grid-template-columns: repeat(3, 1fr); }` on mobile -> Breaks 3 narrow columns on phones! Fix: Mobile-first `1fr` + `auto-fit`/`@media`!',
      'Snippet B: `.sidebar { position: sticky; top: 4rem; }` inside `<main style="overflow: hidden">` -> Sticky never sticks! Fix: `overflow: clip;` + `align-self: start;`!',
      'Snippet C: `.hero { width: 100vw; padding: 2rem; }` -> Horizontal scrollbar appears on Windows! Fix: `width: 100%;`!',
      'Snippet D: `.title { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }` inside Flexbox -> Refuses to shrink! Fix: `min-width: 0;` on flex child!',
    ],
    notes:
      'If you spotted all four root causes within 3 seconds each, your Flexbox, Grid, Positioning, and Responsive instincts are officially battle-ready!',
    visual: {
      kind: 'web-browser',
      dialogTitle: '4-Way Responsive Layout Bug Clinic',
      outputBadge: 'Bug Clinic',
      dialogFields: [
        { label: 'Broken: repeat(3, 1fr) base', value: 'Fix: Base 1fr or repeat(auto-fit, minmax(min(100%, 18rem), 1fr))' },
        { label: 'Broken: sticky + overflow: hidden', value: 'Fix: Ancestor overflow: clip + sticky align-self: start' },
        { label: 'Broken: width: 100vw', value: 'Fix: width: 100% (avoids desktop scrollbar overflow)' },
        { label: 'Broken: flex ellipsis blowout', value: 'Fix: min-width: 0 on the flex/grid item wrapper' },
      ],
      caption: 'Figure 3.74: Diagnosing and resolving four classic responsive layout bugs.',
    },
  }),
  makeWebSlide({
    code: '3.75',
    title: 'Sticky vs Fixed Headers, Anchor Links & Safe Scroll Padding Synthesis',
    body: [
      'Before moving to Motion & Polish in Module IV, unify your vertical scrolling architecture completely! Whenever your page uses a `72px` (`4.5rem`) sticky top header, **three vertical scrolling behaviors must stay synchronized** so anchors, keyboard focus, and modals never hide underneath the header!',
      'Set **`scroll-padding-top: 5.5rem;`** directly on **`html`** (protects EVERY `#anchor` link AND keyboard `Tab` auto-scroll on focus!) paired cleanly with `scrollbar-gutter: stable;` and `body:has(dialog[open]) { overflow: hidden; }`.',
    ],
    bullets: [
      'Global `html { scroll-padding-top: 5.5rem; }` beats putting `scroll-margin-top` on 50 individual headings—and automatically keeps focused buttons visible below sticky headers!',
      'Sticky Header Z-Order: Assign `--z-header: 30` cleanly above content (`0`) and below dropdowns (`40`) & modals (`60`).',
      'Respect Reduced Motion: Wrap smooth scrolling inside `@media (prefers-reduced-motion: no-preference)`.',
    ],
    notes:
      'Think of how thoughtful **`html { scroll-padding-top: 5.5rem; }`** is for keyboard `Shift+Tab` backward navigation too! Without `scroll-padding-top`, pressing `Shift+Tab` scrolls upward only just enough to slide a focused link *right behind your sticky top navbar*—making focus completely invisible!\n\nAdding `scroll-padding-top` to `html` fixes anchor jumps AND backward keyboard focus scrolling in one line.',
    visual: {
      kind: 'web-code',
      filename: 'scroll-architecture.css',
      language: 'CSS3',
      codeLines: [
        'html {',
        '  scroll-padding-top: 5.5rem; /* Protects anchors AND Shift+Tab focus! */',
        '  scrollbar-gutter: stable;',
        '}',
        '@media (prefers-reduced-motion: no-preference) { html { scroll-behavior: smooth; } }',
        '.site-header { position: sticky; top: 0; z-index: 30; }',
      ],
      previewTitle: 'Unified Sticky Scroll Architecture',
      previewLines: [
        'Anchors & keyboard Shift+Tab stop cleanly below sticky navbar',
        'Zero horizontal page jump across route transitions',
      ],
      previewAccent: 'Put scroll-padding-top on html whenever your site has a sticky/fixed header.',
      caption: 'Figure 3.75: Synchronizing sticky headers, scroll-padding-top, and keyboard focus.',
    },
  }),
  makeWebSlide({
    code: '3.76',
    title: 'CSS Layout Architecture Lab: Planning Breakpoints From Wireframe to Code',
    body: [
      'Before typing CSS on any new client project or portfolio assignment, spend 5 minutes sketching **Mobile (`375px`)** and **Desktop (`1280px`)** side-by-side and marking **Grid vs Flex vs Container Query** right on the wireframe!',
      'Check four decisions up front: **1)** What is the primary `max-width` reading shell (`72rem`–`80rem`)? **2)** Which sections use zero-breakpoint `auto-fit` vs asymmetric Grid areas? **3)** What is the exact HTML source order so mobile reads logically without `order`? **4)** Which cards belong in `@container` slots?',
    ],
    bullets: [
      'Wireframe Top-Down -> Code Mobile-First: Design visual intent on desktop if helpful, yet write CSS starting from `0px` mobile upward!',
      'Keep Breakpoint Count Low: 2–3 clean structural breakpoints + fluid `clamp()` + `auto-fit` cover 95% of interfaces.',
      'Re-Verify After Real Copy: Swap dummy *"Lorem ipsum"* out early—real Nigerian/global names and longer headlines reveal layout flaws fast.',
    ],
    notes:
      'Think of this 5-minute blueprint habit like checking structural columns before pouring concrete: mapping HTML landmarks and Grid/Flex roles up front prevents rewriting nested `<div>` wrappers halfway through styling.',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'Pre-Code Responsive Layout Blueprint Checklist',
      outputBadge: 'Plan First',
      dialogFields: [
        { label: '1. Mobile Source Order', value: 'HTML reads logically top-to-bottom at 375px unstyled' },
        { label: '2. Macro Shell', value: 'Header (1fr auto 1fr) + Main + Sticky Footer / Sidebar' },
        { label: '3. Cards & Catalogs', value: 'RAM auto-fit/fill Grid + subgrid rows + @container cards' },
        { label: '4. Overflow Guards', value: 'min-width: 0, minmax(0, 1fr), width: 100%, 44px taps' },
      ],
      caption: 'Figure 3.76: Five-minute pre-code wireframe-to-CSS Grid/Flexbox planning.',
    },
  }),
  makeWebSlide({
    code: '3.77',
    title: 'Responsive Web Design Practice Lab: Multi-Section SaaS Landing Shell',
    body: [
      'Put your Module III mastery into immediate practice inside the interactive **RWD Practice Studio**! Build a responsive Intech Academy landing shell uniting: **1)** Sticky frosted `<header>` with `1fr auto 1fr` alignment, **2)** Hero Grid (`1.1fr 0.9fr` desktop -> stacked mobile CTA first), **3)** `auto-fit` Course Gallery using `min(100%, 18rem)` and equal-height bottom CTAs, and **4)** Dual-column sticky FAQ/Overview band.',
      'Test your build relentlessly across `320px`, `375px`, `768px`, and `1280px` using DevTools Grid/Flexbox overlays!',
    ],
    bullets: [
      'Verify Zero Horizontal Scroll at `320px` and `200%` Zoom.',
      'Verify Bottom Card Buttons Align Across Every Row (`subgrid` or `margin-top: auto`).',
      'Verify Interactive Hover Animations Only Fire on Fine Mouse Pointers (`@media (hover: hover)`).',
    ],
    notes:
      'Remember: reading CSS passively feels easy—writing `grid-template-columns: repeat(auto-fit, minmax(min(100%, 18rem), 1fr))` and watching 4 cards snap cleanly from 1 column to 2 to 4 as you drag your preview window builds lasting engineering intuition!',
    visual: {
      kind: 'web-code',
      filename: 'saas-landing-lab.css',
      language: 'CSS3',
      codeLines: [
        '.page-wrap { width: min(100% - 2rem, 75rem); margin-inline: auto; }',
        '.hero-grid { display: grid; gap: 2rem; align-items: center; }',
        '@media (width >= 900px) { .hero-grid { grid-template-columns: 1.1fr 0.9fr; } }',
        '.cards-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 18rem), 1fr)); gap: 1.5rem; }',
      ],
      previewTitle: 'Module III Capstone Architecture',
      previewLines: [
        'Clean 12-line foundation handles mobile through 4K seamlessly',
        'Zero external layout frameworks or Bootstrap bloat needed',
      ],
      previewAccent: 'Inspect with DevTools Grid overlay across 320px, 768px & 1280px.',
      caption: 'Figure 3.77: Module III Capstone responsive SaaS landing layout lab.',
    },
  }),
  makeWebSlide({
    code: '3.78',
    title: 'CSS Layout Mastery Quick-Reference Cheat Sheet (Position + Flex + Grid)',
    body: [
      'Keep this single-slide spatial cheat sheet beside you whenever engineering layouts: **Normal Flow** first, **Flexbox** for 1D strips/cards, **CSS Grid** for 2D tracks/dashboards/subgrid, **Container Queries** for portable components, and **`sticky`/`inset`/`isolation`** for precise overlays.',
      'Mastery isn’t memorizing obscure property edge cases—it is choosing the simplest native CSS mechanism that stays resilient under weird real-world content!',
    ],
    bullets: [
      'Positioning: `relative` anchors children; `absolute` + `inset: 0` overlays; `sticky` needs `top` + `align-self: start` + `overflow: clip` on ancestors!',
      'Flexbox: `flex: 1` fills evenly; `flex-shrink: 0` protects icons; `min-width: 0` fixes truncation; `margin-inline-start: auto` splits navs.',
      'CSS Grid: `repeat(auto-fit, minmax(min(100%, 18rem), 1fr))`, `minmax(0, 1fr)`, `grid-area: 1/1` layering, `subgrid` row sync, `@container`.',
    ],
    notes:
      'Review any slide in Module III where `align-items` vs `align-content`, `auto-fit` vs `auto-fill`, or `z-index` stacking contexts still pauses you for a second.\n\nEverything in Module IV—animations, glassmorphism, dark mode polish, WCAG compliance, Core Web Vitals, and live deployment—sits right on top of this responsive layout foundation!',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'Module III Layout Engineering Cheat Sheet',
      outputBadge: 'Spatial Mastery',
      dialogFields: [
        { label: '1D Strips & Cards', value: 'Flexbox (gap, wrap, flex: 1, min-width: 0, margin-top: auto)' },
        { label: '2D Pages & Galleries', value: 'Grid (minmax(0, 1fr), auto-fit/fill, areas, subgrid)' },
        { label: 'Anchors & Overlays', value: 'relative/absolute inset, sticky (overflow: clip), isolation' },
        { label: 'Responsive Queries', value: 'Mobile-first (width >= X), (hover: hover), @container' },
      ],
      caption: 'Figure 3.78: Unified reference guide for Positioning, Flexbox, Grid, and Responsive Queries.',
    },
  }),
  makeWebSlide({
    code: '3.79',
    title: 'Responsive Debugging Checklist Before Shipping Any Layout to Production',
    body: [
      'Before merging pull requests or declaring a landing page finished, run this brisk **6-Check Responsive QA Gate** inside DevTools. Catching one sticky-hover bug or one `100vw` overflow scroll before launch preserves client polish and conversion rates immediately!',
      'Verify every single item across both Light and Dark themes—and on at least one real mobile phone browser alongside desktop DevTools.',
    ],
    bullets: [
      '1. Zero horizontal page scroll across `320px -> 1920px` + `200%` zoom.',
      '2. Every sticky sidebar & sticky table header actually sticks (no ancestor `overflow: hidden` traps!).',
      '3. Interactive tap targets `>= 44×44px`, input font sizes `>= 16px`, and hover effects guarded by `@media (hover: hover)`.',
      '4. Real long names/URLs & 1-item filter states tested cleanly with zero overlapping text.',
    ],
    notes:
      'Turning this 4-step sweep into a 90-second pre-launch ritual turns decent CSS developers into the reliable senior frontend engineer every product team trusts!',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'Pre-Launch Responsive QA Gate',
      outputBadge: 'QA Verified',
      dialogFields: [
        { label: '320px-1920px + 200% Zoom', value: 'Zero horizontal scrollbar or clipped hero CTAs' },
        { label: 'Sticky & Z-Index Stack', value: 'Sticky panels pin smoothly; modals stay on Top Layer' },
        { label: 'Mobile Ergonomics', value: '44px touch targets, 16px inputs, safe-area inset checks' },
        { label: 'Edge Stress Tests', value: 'Long URLs wrap, single cards stay proportional' },
      ],
      caption: 'Figure 3.79: Final pre-production responsive layout quality gate.',
    },
  }),
  makeWebSlide({
    code: '3.80',
    title: 'Module III Review & Certification Exam Readiness (Flexbox, Grid & RWD)',
    body: [
      'Congratulations on mastering all **80 slides of Module III (240 cumulative slides!)**! You now command Normal Flow, hiding modes (`display: none` vs `visibility` vs `.sr-only`), Positioning & Stacking Contexts (`isolation: isolate`), complete 1D Flexbox, complete 2D CSS Grid (`subgrid`, `minmax(0, 1fr)`, `auto-fit`), and Mobile-First + Container-Query architecture!',
      'In our final **Module IV**, we elevate your craft to senior production mastery: **CSS Filters & Clip-Paths, 2D/3D Transforms, GPU Transitions & `@keyframes` Motion, `prefers-reduced-motion`, Deep WCAG 2.2 Accessibility, Core Web Vitals (`LCP`/`CLS`/`INP`), Technical SEO, DevTools Diagnostics, and Custom Domain + Cloud Deployment!**',
    ],
    bullets: [
      'Key Exam Focus 1: Flexbox main vs cross axis, `flex: 1` vs `flex: auto`, `min-width: 0` truncation fix, and `order` vs DOM Tab order.',
      'Key Exam Focus 2: CSS Grid `fr` math, `auto-fit` vs `auto-fill`, `grid-column: 1 / -1`, `grid-template-areas`, and `subgrid`.',
      'Key Exam Focus 3: Mobile-first `min-width`, `@container`, `position: sticky` + `overflow: clip`, `z-index` stacking contexts, and hiding techniques.',
    ],
    notes:
      'Test yourself cleanly before opening the Module III Assessment:\n\n1) Why does `grid-template-columns: repeat(3, 1fr); gap: 1rem;` fit `100%` cleanly while `repeat(3, 33.3%)` overflows? (`1fr` distributes space *after* subtracting `gap`!)\n2) Why does `position: sticky` stop working if an ancestor sets `overflow: hidden`? (Scroll container clipping traps sticky—swap to `overflow: clip`!)\n3) What must wrap `.card` for `@container` to query its width? (`container-type: inline-size` on the parent wrapper!)\n\nProceed to Module III Exam and see you in Module IV!',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'Module III Mastery Checkpoint Complete',
      outputBadge: '240 / 320 Slides',
      dialogFields: [
        { label: 'Flow & Positioning', value: 'Hiding modes, relative/absolute, sticky, isolation (3.1-3.7)' },
        { label: '1D Flexbox Mastery', value: 'Axes, wrap, flex: 1, min-width: 0, layouts (3.8-3.15)' },
        { label: '2D CSS Grid Mastery', value: 'minmax(0,1fr), auto-fit/fill, areas, stack, subgrid (3.16-3.24)' },
        { label: 'Responsive Engineering', value: 'Mobile-first, @container, navs, tables, QA (3.25-3.80)' },
      ],
      caption: 'Figure 3.80: Module III Flexbox, Grid & Responsive Architecture exam readiness.',
    },
  }),
];
