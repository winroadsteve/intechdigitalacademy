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

// Module IV: Motion, Visual Effects, Accessibility, Core Web Vitals & Deployment — 80 Illustrated Slides (4.1 - 4.80)
export const RWD_MOD4_SLIDES: CourseModuleSection[] = [
  makeWebSlide({
    code: '4.1',
    title: 'CSS Visual Filters: blur(), grayscale(), brightness(), contrast() & saturate()',
    body: [
      'CSS **Filters (`filter: ...`)** apply real-time Photoshop-grade visual post-processing directly onto images, videos, and cards inside the browser GPU—eliminating the need to export multiple duplicate grayscale vs full-color JPEG assets!',
      'Chain multiple filter functions cleanly separated by spaces (`filter: grayscale(100%) contrast(1.1);`), and transition smoothly back to full vibrancy (`filter: none;`) on `:hover` for partner logo walls or locked course previews.',
    ],
    bullets: [
      'Partner Logo Strip: `filter: grayscale(100%) opacity(0.75);` harmonizes clashing colorful client logos cleanly until hovered.',
      'Dark-Mode Photo Softening: `filter: brightness(0.9) contrast(1.05);` prevents harsh bright white product photos from glaring at night.',
      'Background Dimming Blur: Combine `filter: blur(6px) brightness(0.65);` on hero backdrops (always add `transform: scale(1.05);` inside `overflow: hidden` so blurred edges don’t show soft white halos!).',
    ],
    notes:
      'Watch out for that blurred-edge halo bug! Whenever you apply `filter: blur(12px)` directly onto an edge-to-edge `<img>`, the browser blurs the transparent pixels just *outside* the image frame inward, leaving faded washed-out borders.\n\nScaling the blurred image slightly (`transform: scale(1.08)`) inside an `overflow: hidden` parent keeps all 4 edges razor clean!',
    visual: {
      kind: 'web-code',
      filename: 'css-filters.css',
      language: 'CSS3',
      codeLines: [
        '.partner-logo {',
        '  filter: grayscale(100%) opacity(0.7);',
        '  transition: filter 200ms ease;',
        '}',
        '.partner-logo:hover { filter: grayscale(0%) opacity(1); }',
        '.blurred-bg { filter: blur(12px) brightness(0.7); transform: scale(1.08); }',
      ],
      previewTitle: 'Single-Asset Visual Filters',
      previewLines: [
        'Partner logos harmonize in calm monochrome until hovered',
        'scale(1.08) trims soft outer edge halos on blurred backdrops',
      ],
      previewAccent: 'Chain space-separated CSS filter functions rather than uploading duplicate images.',
      caption: 'Figure 4.1: Dynamic grayscale, contrast, and edge-safe blur CSS3 filters.',
    },
  }),
  makeWebSlide({
    code: '4.2',
    title: 'Glassmorphism Done Right: backdrop-filter, Contrast Guards & Fallback Safety',
    body: [
      'Frosted sticky navigation bars, floating video player controls, and modern modals achieve depth cleanly via **`backdrop-filter: blur(14px) saturate(160%);`**—which blurs *whatever scrolls behind* the semi-transparent element rather than blurring the text inside it!',
      'Notice two crucial production rules: **1)** `backdrop-filter` is GPU-expensive—never stack 15 large glass cards scrolling simultaneously on budget Android phones! **2)** Always keep translucent fill opaque enough (`>= 0.78`) and guard via `@supports` so text contrast stays above `4.5:1` everywhere.',
    ],
    bullets: [
      'Readable Glass Formula: `background: rgba(255, 255, 255, 0.82); backdrop-filter: blur(12px); border: 1px solid rgba(255, 255, 255, 0.35);`.',
      'Dark Glass Formula: `background: rgba(13, 17, 23, 0.78); backdrop-filter: blur(14px); border: 1px solid rgba(255, 255, 255, 0.12);`.',
      'Reduce Transparency Respect: Inside `@media (prefers-reduced-transparency: reduce)`, fall back cleanly to crisp solid opaque surfaces!',
    ],
    notes:
      'Think about why **`@media (prefers-reduced-transparency: reduce)`** alongside `@supports (backdrop-filter: blur(12px))` elevates your craftsmanship: some users with visual processing or cognitive fatigue set OS *"Reduce transparency"* so busy text never bleeds subtly behind headers.\n\nProviding a high-opacity fallback serves everyone comfortably.',
    visual: {
      kind: 'web-code',
      filename: 'glassmorphism.css',
      language: 'CSS3',
      codeLines: [
        '.glass-bar {',
        '  background-color: rgba(255, 255, 255, 0.96);',
        '  border-bottom: 1px solid rgba(15, 23, 42, 0.08);',
        '}',
        '@supports (backdrop-filter: blur(12px)) {',
        '  .glass-bar { background-color: rgba(255, 255, 255, 0.80); backdrop-filter: blur(12px) saturate(150%); }',
        '}',
      ],
      previewTitle: 'High-Contrast Frosted Surface',
      previewLines: [
        '80% translucent backdrop keeps text > 7:1 contrast over busy photos',
        'Gracefully falls back to solid 96% opaque surface if unsupported',
      ],
      previewAccent: 'Limit backdrop-filter to 1-2 key overlays (header/modal) for smooth mobile FPS.',
      caption: 'Figure 4.2: Contrast-safe frosted glassmorphism with @supports fallback.',
    },
  }),
  makeWebSlide({
    code: '4.3',
    title: 'Creative Layer Blending: mix-blend-mode, background-blend-mode & Isolation',
    body: [
      'Ever noticed logos on white backgrounds showing ugly solid white rectangular stickers over tinted green cards—or high-fashion editorial headlines inverting color automatically wherever they cross bright photography? CSS **`mix-blend-mode`** brings Photoshop blend math (`multiply`, `screen`, `overlay`, `difference`) straight into the browser!',
      'Using **`mix-blend-mode: multiply;`** makes pure white `#FFFFFF` pixels vanish completely over light tinted backgrounds (instant transparent logo sticker removal!), while **`screen`** drops pure black `#000000` backgrounds cleanly on dark themes!',
    ],
    bullets: [
      '`mix-blend-mode: multiply;`: Strips white paper backgrounds cleanly off scanned signatures or logos on light surfaces.',
      '`mix-blend-mode: screen;`: Strips pitch-black backgrounds cleanly off glowing icons/sparkles on dark surfaces.',
      'Prevent Blending Through `<body>`: Wrap blended sections in **`isolation: isolate;`** so `mix-blend-mode` stops blending cleanly at its container boundary!',
    ],
    notes:
      'Think of a scanned black-ink student/instructor signature on white paper placed onto a subtle cream PDF certificate background (`#FAFCFB`): adding `mix-blend-mode: multiply;` turns the scanned white paper 100% invisible so the black ink looks signed directly onto the certificate!',
    visual: {
      kind: 'web-code',
      filename: 'blend-modes.css',
      language: 'CSS3',
      codeLines: [
        '.certificate-sheet { isolation: isolate; background: #FAFCFB; }',
        '/* White scanned paper disappears cleanly into cream parchment! */',
        '.signature-scan { mix-blend-mode: multiply; }',
        '/* Tint background photo cleanly in Intech Green duotone */',
        '.duotone-banner { background: url("/team.jpg") #1B5E20; background-blend-mode: luminosity; }',
      ],
      previewTitle: 'Seamless Blend Integration',
      previewLines: [
        'Scanned signature paper melts invisibly onto certificate surface',
        'isolation: isolate keeps blend effects safely scoped inside card',
      ],
      previewAccent: 'Use mix-blend-mode: multiply on light backgrounds and screen on dark backgrounds.',
      caption: 'Figure 4.3: Eliminating white logo boxes and styling duotone banners with blend modes.',
    },
  }),
  makeWebSlide({
    code: '4.4',
    title: 'Geometric Masking With CSS clip-path: polygon(), circle() & Diagonal Banners',
    body: [
      'Tired of boring identical rectangles? **`clip-path`** carves ANY element cleanly into custom polygons, circles, diagonal hero dividers, angled corner ribbons, or smooth reveal wipes—while preserving full responsive layout flow and zero blurry image edges!',
      'Define coordinates cleanly in percentages so shapes stay 100% responsive at every width: **`clip-path: polygon(0 0, 100% 0, 100% 88%, 0 100%);`** carves a crisp diagonal editorial bottom edge across an entire `<section>`!',
    ],
    bullets: [
      '4 Common Shapes: `polygon(x1 y1, x2 y2, ...)`, `circle(50% at center)`, `ellipse()`, and `inset(top right bottom left round 16px)`.',
      'Pure-CSS Reveal Animation: Transitioning `clip-path: inset(0 100% 0 0)` -> `inset(0 0 0 0)` creates sleek left-to-right image wipes on hover!',
      'Important Rule: Any `box-shadow` on a `clip-path` element gets chopped off by the clip—wrap a parent container with `filter: drop-shadow(...)` instead!',
    ],
    notes:
      'Remember that **`clip-path` chops off `box-shadow` AND clickable hit areas outside the polygon** cleanly! Whenever you want an angled polygon badge with a shadow around it, apply `filter: drop-shadow(...)` to a wrapper `<div>` directly around the clipped child.',
    visual: {
      kind: 'web-code',
      filename: 'clip-path-shapes.css',
      language: 'CSS3',
      codeLines: [
        '/* Crisp angled diagonal section bottom edge */',
        '.angled-hero {',
        '  background: linear-gradient(135deg, #1B5E20, #2E7D32);',
        '  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 4vw), 0 100%);',
        '  padding-bottom: calc(4rem + 4vw);',
        '}',
      ],
      previewTitle: 'Responsive Geometric Polygons',
      previewLines: [
        'Bottom edge slices cleanly diagonally across any viewport width',
        'calc(100% - 4vw) keeps slant angle smooth without cutting CTA text',
      ],
      previewAccent: 'Add extra bottom padding matching slant height so text never clips at the angle.',
      caption: 'Figure 4.4: Angled hero dividers and wipe reveals using CSS clip-path.',
    },
  }),
  makeWebSlide({
    code: '4.5',
    title: 'Soft Alpha Transparency Masks With CSS mask-image (Fade Edges & Logo Grids)',
    body: [
      'Where `clip-path` cuts hard razor-sharp vector edges, **`mask-image`** uses transparency gradients or PNG/SVG masks to create **silky smooth alpha fades**! Ever seen a horizontal scrolling logo marquee fade softly into transparency along its left and right screen edges—working cleanly over *any* gradient background?',
      'That’s **`mask-image: linear-gradient(to right, transparent, black 12%, black 88%, transparent);`**! Because CSS masks work on alpha opacity (`black` = visible, `transparent` = invisible), there’s zero ugly white gradient box breaking Dark Mode!',
    ],
    bullets: [
      'Scrolling Carousel Edge Fade: Softens overflowing left/right edges over dark, light, or photo backgrounds seamlessly!',
      'Bottom Text Fade Preview: `mask-image: linear-gradient(to bottom, black 60%, transparent 100%);` gently fades locked article previews smoothly.',
      'Colorizing Monochrome SVG Masks: Set `background: var(--accent-primary); mask: url(/icon.svg) no-repeat center / contain;` to paint any SVG icon dynamically with CSS gradients or tokens!',
    ],
    notes:
      'Notice how **`mask-image` beats old white fade overlays** (`linear-gradient(to left, white, transparent)`)! White overlays break the instant you switch to Dark Mode or place the carousel over a light-green surface.\n\nTrue alpha `mask-image` works transparently over *every* background color!',
    visual: {
      kind: 'web-code',
      filename: 'css-masks.css',
      language: 'CSS3',
      codeLines: [
        '/* Smooth left/right alpha fade works on ANY Light or Dark surface! */',
        '.marquee-viewport {',
        '  overflow: hidden;',
        '  mask-image: linear-gradient(to right, transparent, #000 10%, #000 90%, transparent);',
        '}',
      ],
      previewTitle: 'Theme-Universal Edge Fading',
      previewLines: [
        'Left and right edges dissolve softly without hardcoded background color',
        'Identical CSS works cleanly on White, Mint & Dark #0D1117 themes',
      ],
      previewAccent: 'Inside CSS masks, opaque black (#000) shows content and transparent hides it.',
      caption: 'Figure 4.5: Alpha gradient fades and dynamic SVG coloring with CSS mask-image.',
    },
  }),
  makeWebSlide({
    code: '4.6',
    title: 'Styling Custom Checkboxes, Radio Buttons & Toggle Switches Without Breaking A11y',
    body: [
      'When brand guidelines demand custom rounded checkboxes with animated SVG checkmarks or sleek iOS-style toggle switches beyond `accent-color`, modern CSS **`appearance: none;`** gives you 100% visual freedom **directly on the native `<input>` element**—with ZERO fragile fake `<div>` clones or lost `Tab` focus!',
      'Yes—you can style `<input type="checkbox">` directly using `appearance: none;`, fixed `1.25rem` box dimensions, `:checked` background fills, and a centered checkmark via `::after` or SVG mask!',
    ],
    bullets: [
      'Modern `appearance: none;` Advantage: Preserves native `Tab` order, `Space` toggle, `required` validation, and screen-reader announcements automatically!',
      'Custom Switch Thumb: Style `<input type="checkbox" role="switch" class="toggle">` with `::before` sliding thumb moving cleanly via `translateX` on `:checked`!',
      'Focus Ring Integrity: Never forget `.toggle:focus-visible { outline: 3px solid #66BB6A; outline-offset: 2px; }`.',
    ],
    notes:
      'Pause and appreciate how clean **`appearance: none;`** on native `<input type="checkbox">` really is! You don’t need `.sr-only` hacks or tricky sibling `label` selectors unless placing completely custom separate markup.\n\nJust check hit-target size (`>= 44×44px` clickable area via wrapping `<label>` padding!) so thumbs tap effortlessly.',
    visual: {
      kind: 'web-code',
      filename: 'custom-switch.css',
      language: 'CSS3',
      codeLines: [
        '.toggle-switch {',
        '  appearance: none; width: 2.75rem; height: 1.5rem; border-radius: 9999px;',
        '  background: #CBD5E1; position: relative; cursor: pointer; transition: background 180ms;',
        '}',
        '.toggle-switch::before {',
        '  content: ""; position: absolute; top: 3px; left: 3px; width: 1.125rem; aspect-ratio: 1;',
        '  border-radius: 50%; background: #FFF; transition: transform 180ms;',
        '}',
        '.toggle-switch:checked { background: #2E7D32; }',
        '.toggle-switch:checked::before { transform: translateX(1.25rem); }',
      ],
      previewTitle: 'Native Accessible Custom Switch',
      previewLines: [
        'Animated thumb glides smoothly on real <input type="checkbox">',
        'Keyboard Tab + Space & screen readers work natively out of the box',
      ],
      previewAccent: 'Use appearance: none on real <input> controls instead of replacing them with <div>s.',
      caption: 'Figure 4.6: Accessible custom toggle switches via appearance: none.',
    },
  }),
  makeWebSlide({
    code: '4.7',
    title: '2D CSS Transforms: translate, scale, rotate, skew & Individual Properties',
    body: [
      'CSS **Transforms** visually move, zoom, spin, or tilt elements inside **GPU compositing memory** without pushing surrounding layout siblings! Notice modern CSS3 now promotes individual properties (**`translate`**, **`scale`**, **`rotate`**) alongside combined `transform: translate(...) scale(...)`!',
      'Why do individual transform properties matter? Previously, putting `transform: translateY(-4px)` on `.card:hover` wiped out an existing `transform: rotate(2deg)` unless you repeated BOTH! Now `rotate: 2deg;` and `hover { translate: 0 -4px; }` **compose independently without overwriting each other**!',
    ],
    bullets: [
      '`translate: 0 -4px;` (or `transform: translateY(-4px)`): Percentages inside `translate()` refer to the **element’s OWN width/height**—not its parent’s!',
      '`scale: 1.03;`: Gentle zoom inside `overflow: hidden` card thumbnails without enlarging the card frame!',
      '`transform-origin: left center;`: Shifts the hinge pivot point (default is `center center`)—vital for animated menu bars and underline reveals!',
    ],
    notes:
      'Think about how often **`transform-origin`** makes animations look 10× more intentional: scaling a link hover underline `scaleX(0) -> scaleX(1)` with `transform-origin: left;` grows sleekly from left to right instead of expanding awkwardly outward from the middle!',
    visual: {
      kind: 'web-code',
      filename: 'transforms-2d.css',
      language: 'CSS3',
      codeLines: [
        '.nav-item::after {',
        '  content: ""; display: block; height: 2px; background: #2E7D32;',
        '  scale: 0 1; transform-origin: left center;',
        '  transition: scale 200ms ease;',
        '}',
        '.nav-item:hover::after { scale: 1 1; }',
        '.card-thumb:hover img { scale: 1.04; }',
      ],
      previewTitle: 'Independent GPU Transform Properties',
      previewLines: [
        'Underline sweeps left-to-right cleanly on hover via transform-origin',
        'Image zoom stays clipped tightly inside rounded thumbnail box',
      ],
      previewAccent: 'Use individual translate, scale, and rotate properties to compose hover states cleanly.',
      caption: 'Figure 4.7: 2D GPU transforms, individual properties, and transform-origin pivots.',
    },
  }),
  makeWebSlide({
    code: '4.8',
    title: '3D CSS Transforms: perspective, rotateX/Y, preserve-3d & Flashcard Flips',
    body: [
      'Adding **`perspective: 1000px;`** onto a parent container unlocks true 3D depth right in pure CSS! Rotations around **`rotateY(180deg)`** and **`rotateX(12deg)`** now recede realistically toward a vanishing point instead of looking flat.',
      'Build an interactive **3D Flashcard Flip** cleanly using 3 rules: `perspective: 1000px;` on the outer container, **`transform-style: preserve-3d;`** on the flipping inner card, and **`backface-visibility: hidden;`** on both `.front` and `.back` faces (with `.back` pre-rotated `rotateY(180deg)`)!',
    ],
    bullets: [
      '`perspective: 800px–1200px;`: Smaller values (`400px`) look dramatic/fisheye; `1000px` feels calm and natural.',
      'Accessibility Rule for Flip Cards: **Trigger flip on Click/Tap (`<button>` toggle + `aria-pressed`)—not ONLY hover**—and mark the hidden back side `inert` when unflipped so keyboard `Tab` doesn’t focus backward mirrored text!',
      '`backface-visibility: hidden;`: Hides the reverse mirror image cleanly halfway through the 180° turn.',
    ],
    notes:
      'Remember that critical flashcard accessibility detail! If both `.card-front` and `.card-back` contain clickable links or buttons inside a 3D flip card, **hide the inactive face cleanly with `visibility: hidden` (delayed halfway) or `inert`** when flipped away so screen readers never read both sides simultaneously!',
    visual: {
      kind: 'web-code',
      filename: 'flip-card-3d.css',
      language: 'CSS3',
      codeLines: [
        '.flashcard-stage { perspective: 1000px; }',
        '.flashcard-inner {',
        '  display: grid; transform-style: preserve-3d;',
        '  transition: transform 500ms cubic-bezier(0.2, 0.8, 0.2, 1);',
        '}',
        '.flashcard-inner[data-flipped="true"] { transform: rotateY(180deg); }',
        '.face { grid-area: 1 / 1; backface-visibility: hidden; }',
        '.face--back { transform: rotateY(180deg); }',
      ],
      previewTitle: 'Crisp 3D Perspective Flashcard',
      previewLines: [
        'Front & back stack cleanly in Grid Cell 1,1 with 1000px perspective',
        'Toggling data-flipped flips smoothly in 3D space on click or keyboard',
      ],
      previewAccent: 'Always pair perspective + preserve-3d + backface-visibility: hidden cleanly.',
      caption: 'Figure 4.8: Building interactive 3D flip cards using preserve-3d and perspective.',
    },
  }),
  makeWebSlide({
    code: '4.9',
    title: 'CSS Transitions Masterclass: Timing Functions (cubic-bezier), Delay & Anti-Patterns',
    body: [
      'A **CSS `transition`** smoothly interpolates property changes between two states (rest -> `:hover`, closed -> `[open]`). Syntax: `transition: property duration timing-function delay;`.',
      'Skip generic linear or sluggish `500ms` transitions! Crisp responsive UI micro-interactions run fast (**`150ms–220ms`**) using expressive **`cubic-bezier(0.2, 0.8, 0.2, 1)`** (snappy launch, gentle settle)—and **NEVER write `transition: all 0.3s;`**!',
    ],
    bullets: [
      'Why `transition: all` Is an Anti-Pattern: Suddenly flipping Dark Mode transitions every color/border sluggishly at mismatched speeds AND triggers unnecessary layout work on `width`/`font-size`!',
      'Explicit Property List: `transition: transform 180ms ease-out, background-color 150ms ease, border-color 150ms ease;`.',
      '`@starting-style`: Modern CSS rule defining the initial `opacity: 0; translate: 0 12px;` state so newly opened `<dialog>` and `[popover]` fade in smoothly straight from `display: none`!',
    ],
    notes:
      'Think of real physical motion: when you flick a light switch or press a piano key, action reacts *immediately* and settles smoothly—never taking half a second (`0.5s`)!\n\nKeep button/hover feedback crisp around `140ms–200ms`, and reserve `260ms–350ms` solely for larger modal drawers traveling longer screen distances.',
    visual: {
      kind: 'web-code',
      filename: 'transitions.css',
      language: 'CSS3',
      codeLines: [
        '.action-btn {',
        '  /* Explicit fast properties ONLY—never transition: all! */',
        '  transition: background-color 150ms ease, transform 160ms cubic-bezier(0.2, 0.8, 0.2, 1);',
        '}',
        '/* Modern fade-in straight from display: none on <dialog> / [popover]! */',
        'dialog[open] { opacity: 1; scale: 1; transition: opacity 200ms, scale 200ms, display 200ms allow-discrete; }',
        '@starting-style { dialog[open] { opacity: 0; scale: 0.96; } }',
      ],
      previewTitle: 'Snappy Physics & Display Transitions',
      previewLines: [
        'Fast 150ms button feedback feels instant and responsive',
        '@starting-style fades native <dialog> smoothly from hidden state',
      ],
      previewAccent: 'List specific properties cleanly inside transition instead of transition: all.',
      caption: 'Figure 4.9: Expressive cubic-bezier micro-interactions and @starting-style transitions.',
    },
  }),
  makeWebSlide({
    code: '4.10',
    title: 'CSS @keyframes Animations: Loops, Fill Modes, Pauses & Staggered Reveals',
    body: [
      'While `transition` bridges A -> B on state changes, **`@keyframes`** orchestrates multi-step choreographies, pulsing live status indicators, loading skeletons, and smooth entrance sequences automatically!',
      'Master **`animation-fill-mode: both;`** (holds `0%` frame cleanly *during* an `animation-delay` before starting, AND freezes at `100%` instead of snapping backward!) and **`animation-play-state: paused;`** on `:hover` for marquee strips.',
    ],
    bullets: [
      'Staggered Card Entrance: Pass `style="--i: 0"`, `--i: 1`, `--i: 2` on cards and write `animation-delay: calc(var(--i, 0) * 60ms);`—zero repetitive nth-child selectors!',
      'Live Pulse Dot: Subtle `scale(1) -> scale(1.6); opacity: 0.7 -> 0` ring draws eyes gently to *"Live Now"* cohorts.',
      'Accessibility Cap: Never flash rapidly (`> 3 flashes/sec` risks photosensitive seizures) and honor `prefers-reduced-motion`!',
    ],
    notes:
      'Always test an animated entrance with a long delay (`animation-delay: 400ms`) using `fill-mode: forwards` vs **`fill-mode: both`**! With `forwards` only, cards flash visibly at `opacity: 1` for 400ms, suddenly vanish to `0`, and then fade in!\n\n`both` locks `opacity: 0` quietly from frame zero through completion cleanly.',
    visual: {
      kind: 'web-code',
      filename: 'keyframes-stagger.css',
      language: 'CSS3',
      codeLines: [
        '@keyframes slideUpFade {',
        '  from { opacity: 0; translate: 0 14px; }',
        '  to   { opacity: 1; translate: 0 0; }',
        '}',
        '@media (prefers-reduced-motion: no-preference) {',
        '  .stagger-item { animation: slideUpFade 380ms cubic-bezier(0.2, 0.8, 0.2, 1) calc(var(--i, 0) * 65ms) both; }',
        '}',
      ],
      previewTitle: 'Zero-Jank Staggered Reveal',
      previewLines: [
        'Each card glides up smoothly 65ms after its neighbor',
        'Disabled gracefully when user requests reduced motion',
      ],
      previewAccent: 'Use animation-fill-mode: both whenever combining opacity entrances with animation-delay.',
      caption: 'Figure 4.10: Choreographing staggered entrances with @keyframes and fill-mode: both.',
    },
  }),
  makeWebSlide({
    code: '4.11',
    title: '60/120fps Motion Engineering: Composited Properties Only & will-change Caution',
    body: [
      'Why do some animated pages glide like silk on a `₦150,000` Android smartphone while others drop frames like a choppy slideshow? Because browsers only guarantee **60–120fps GPU speed** when animating **four Compositor-Only properties**: **`transform` (`translate/scale/rotate`)**, **`opacity`**, **`filter`**, and **`clip-path`**!',
      'Animating **`width`**, **`height`**, **`top`**, **`left`**, **`margin`**, or **`background-position`** forces Chrome to recalculate Layout & Paint on EVERY single frame (`60× per second`!), draining batteries and causing micro-stutters.',
    ],
    bullets: [
      'Progress Bar Pro Trick: Instead of animating `width: 0% -> 100%`, set `width: 100%; transform-origin: left;` and animate **`transform: scaleX(0.75)`** on GPU!',
      'Hover Shadow Pro Trick: Instead of animating heavy `box-shadow` directly, attach the lifted `box-shadow` onto `.card::after` at `opacity: 0;` and transition ONLY `opacity: 1;` on hover!',
      '`will-change: transform;` Caution: NEVER sprinkle `will-change` onto 100 cards permanently (bloats GPU VRAM and crashes mobile Safari tabs!).',
    ],
    notes:
      'Think of `will-change` like pre-hiring an ambulance outside your house permanently: useful *strictly* for the brief moment an interactive slider or drawer starts dragging, dangerous if permanently bolted onto 50 elements!\n\nStick cleanly to `transform` and `opacity` transitions and browsers already optimize 99% automatically.',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'GPU Compositor vs Expensive Layout Animation',
      outputBadge: '60/120 FPS',
      dialogFields: [
        { label: 'SAFE (GPU Composited)', value: 'transform (translate, scale, rotate), opacity, clip-path' },
        { label: 'COSTLY (Triggers Paint)', value: 'box-shadow, border-radius, background-color (fine sparingly)' },
        { label: 'EXPENSIVE (Triggers Reflow)', value: 'width, height, margin, padding, top, left, font-size' },
        { label: 'Progress Fill Fix', value: 'Animate scaleX() instead of width: 0% -> 100%!' },
      ],
      caption: 'Figure 4.11: Compositor-only GPU animations vs costly layout-thrashing properties.',
    },
  }),
  makeWebSlide({
    code: '4.12',
    title: 'Scroll-Driven Animations (animation-timeline) & Pure-CSS Reading Progress',
    body: [
      'Traditionally, drawing a sleek reading progress bar across the top of a blog post—or fading cards softly in as users scroll down—required attaching heavy JavaScript `scroll` event listeners and `IntersectionObserver` scripts.',
      'Modern CSS3 introduces **`animation-timeline: scroll()`** (links animation progress `0% -> 100%` directly to page scroll depth!) and **`view()`** (animates elements cleanly as they enter the viewport)—running completely off the main JS thread at buttery 120fps!',
    ],
    bullets: [
      '2-Line Reading Progress Bar: `.read-bar { transform-origin: left; animation: grow-x linear; animation-timeline: scroll(); }`!',
      'Progressive Guard Mandatory: Wrap inside `@supports (animation-timeline: view())` + `@media (prefers-reduced-motion: no-preference)` so older browsers still display full static content cleanly!',
      'Never Hide Initial Content Permanently: Only start scroll reveal at `opacity: 0` *inside* the `@supports` block!',
    ],
    notes:
      'That last progressive safety rule is vital: if a student sets `.card { opacity: 0; }` outside `@supports` and an older browser ignores `animation-timeline: view()`, **every card on the page remains completely invisible**!\n\nAlways place scroll-reveal CSS exclusively inside `@supports (animation-timeline: view()) and (prefers-reduced-motion: no-preference)`.',
    visual: {
      kind: 'web-code',
      filename: 'scroll-timeline.css',
      language: 'CSS3',
      codeLines: [
        '@keyframes growBar { from { scale: 0 1; } to { scale: 1 1; } }',
        '@supports (animation-timeline: scroll()) {',
        '  @media (prefers-reduced-motion: no-preference) {',
        '    .reading-progress {',
        '      position: fixed; top: 0; inset-inline: 0; height: 3px; background: #2E7D32;',
        '      transform-origin: left; animation: growBar linear both; animation-timeline: scroll();',
        '    }',
        '  }',
        '}',
      ],
      previewTitle: 'Zero-JS Reading Progress Bar',
      previewLines: [
        'Scale tracks vertical scroll smoothly at 120fps off JS main thread',
        'Safely skipped if browser lacks support or reduced-motion is active',
      ],
      previewAccent: 'Always guard scroll-driven animations inside @supports and prefers-reduced-motion.',
      caption: 'Figure 4.12: Pure-CSS 120fps reading progress bar via animation-timeline: scroll().',
    },
  }),
  makeWebSlide({
    code: '4.13',
    title: 'Motion Ethics: @media (prefers-reduced-motion: reduce) Accessibility Mandate',
    body: [
      'Bouncing cards, spinning 3D emblems, parallax zooms, and sliding carousels trigger genuine **vestibular nausea, migraines, and vertigo** for millions of users—which is why Windows, macOS, iOS, and Android include a system-wide **"Reduce Motion"** accessibility setting!',
      'Respecting **`@media (prefers-reduced-motion: reduce)`** isn’t optional nice-to-have polish—it is **WCAG 2.2 AA compliance (SC 2.3.3)**! Note *"Reduced Motion"* means **replacing spatial zooming/sliding with gentle static fades (`opacity`)**, NOT necessarily removing calm color transitions.',
    ],
    bullets: [
      'Opt-In Motion Strategy (Cleanest): Put sliding transforms & smooth scrolling inside **`@media (prefers-reduced-motion: no-preference)`** by default!',
      'Emergency Safety Net: Strip heavy animations cleanly (`animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important;`) when `reduce` is active.',
      'Test It Live in DevTools: Press `Ctrl+Shift+P` -> *"Emulate CSS prefers-reduced-motion: reduce"* inside Chrome Rendering tab!',
    ],
    notes:
      'Think of how thoughtful **`@media (prefers-reduced-motion: no-preference)`** is as an engineering pattern: instead of writing bouncy animations first and trying to undo 30 rules inside a `reduce` block later, wrap your spatial slide/zoom animations directly inside `no-preference` from minute one!',
    visual: {
      kind: 'web-code',
      filename: 'reduced-motion.css',
      language: 'CSS3',
      codeLines: [
        '@media (prefers-reduced-motion: reduce) {',
        '  *, *::before, *::after {',
        '    animation-duration: 0.01ms !important;',
        '    animation-iteration-count: 1 !important;',
        '    transition-duration: 0.01ms !important;',
        '    scroll-behavior: auto !important;',
        '  }',
        '}',
      ],
      previewTitle: 'Vestibular-Safe Motion Guardrail',
      previewLines: [
        'Immediately halts jarring parallax, slides & infinite loops',
        'Test live via Chrome DevTools Rendering -> prefers-reduced-motion',
      ],
      previewAccent: 'Use prefers-reduced-motion: no-preference to opt into spatial motion cleanly.',
      caption: 'Figure 4.13: Honoring system reduced-motion settings cleanly across animations.',
    },
  }),
  makeWebSlide({
    code: '4.14',
    title: 'Loading Skeletons & Shimmer States Without Layout Shift (CLS = 0)',
    body: [
      'When dashboards fetch dynamic student grades or course catalogs over 3G mobile data, blank white screens feel broken—yet generic spinning circles jumping onto real cards cause dizzying visual layout pops (**CLS**)!',
      'Build sleek **Skeleton Placeholders** matching exact card height and typography proportions (`aspect-ratio: 16/9`, rounded text bars) painted with a soft animated shimmer gradient (`linear-gradient`) over `var(--surface-muted)`—while keeping the animation gentle and honoring `prefers-reduced-motion`!',
    ],
    bullets: [
      'Match Real Dimensions: Size `.skeleton-card` identically to `.course-card` so swapping in real data produces **zero layout jump**!',
      'Screen-Reader Loading State: Wrap dynamic skeleton groups cleanly inside `aria-busy="true"` + an accessible hidden `role="status">Loading courses...` label.',
      'Gentle Contrast Pulse: Subtle `opacity: 0.6 <-> 1` pulse uses GPU compositor cleanly compared to heavy background-position sweeps!',
    ],
    notes:
      'Notice that performance win on skeletons: animating a pseudo-element shimmer using `transform: translateX(-100% -> 100%)` inside `overflow: hidden` runs 100% on the GPU compositor instead of triggering CPU Paint recalculations via `background-position`!',
    visual: {
      kind: 'web-code',
      filename: 'skeleton-shimmer.css',
      language: 'CSS3',
      codeLines: [
        '.skeleton-box { position: relative; overflow: hidden; background: #E2E8F0; border-radius: 0.5rem; }',
        '.skeleton-box::after {',
        '  content: ""; position: absolute; inset: 0;',
        '  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.55), transparent);',
        '  animation: shimmerSweep 1.4s infinite;',
        '}',
        '@keyframes shimmerSweep { from { translate: -100% 0; } to { translate: 100% 0; } }',
      ],
      previewTitle: 'GPU-Accelerated Loading Skeleton',
      previewLines: [
        'Zero-reflow translate sweep creates crisp loading feedback',
        'Prevents CLS layout shifts while API data loads',
      ],
      previewAccent: 'Match skeleton dimensions to loaded cards and set aria-busy="true" for assistive tech.',
      caption: 'Figure 4.14: Smooth GPU-composited loading skeletons with zero layout shift.',
    },
  }),
  makeWebSlide({
    code: '4.15',
    title: 'Pure-CSS Tooltips, Badges & Notification Micro-Indicators',
    body: [
      'Short clarification hints on toolbar icons (e.g., *"Copy Snippet"*, *"Toggle Dark Mode"*) can render cleanly via CSS `[data-tooltip]::after` + `:hover/:focus-visible`, paired with an accessible `aria-label` on the button itself!',
      'Keep CSS pseudo-tooltips strictly for **redundant visual labels** echoing an explicit `aria-label`—never hide critical multi-sentence warnings solely inside `:hover` tooltips (mobile touch users and low-vision screen magnifiers miss hover-only text!).',
    ],
    bullets: [
      'Keyboard Parity Rule: Always trigger CSS tooltips on BOTH `:hover` AND `:focus-visible` (`btn:is(:hover, :focus-visible)::after`)!',
      'Dismissible with `Escape`: For richer interactive tooltips, prefer native `[popover]` so keyboard users can dismiss without moving focus.',
      'Screen-Edge Safe: Avoid pseudo-tooltips near extreme left/right corners where text clips off screen.',
    ],
    notes:
      'Remember **WCAG 1.4.13 (Content on Hover or Focus)**: tooltips must remain visible while hovered, dismiss cleanly on `Escape`, and trigger cleanly for keyboard `:focus-visible` users—never mouse `:hover` alone!',
    visual: {
      kind: 'web-code',
      filename: 'css-tooltip.css',
      language: 'CSS3',
      codeLines: [
        '.icon-tip { position: relative; }',
        '.icon-tip::after {',
        '  content: attr(data-tip); position: absolute; bottom: calc(100% + 6px); left: 50%; translate: -50% 4px;',
        '  background: #0F172A; color: #FFF; font-size: 0.75rem; padding: 0.25rem 0.5rem; border-radius: 0.35rem;',
        '  white-space: nowrap; opacity: 0; pointer-events: none; transition: opacity 140ms, translate 140ms;',
        '}',
        '.icon-tip:is(:hover, :focus-visible)::after { opacity: 1; translate: -50% 0; }',
      ],
      previewTitle: 'Hover + Focus Keyboard Tooltip',
      previewLines: [
        'Appears smoothly for both mouse hover and keyboard Tab focus',
        'pointer-events: none prevents invisible box blocking clicks',
      ],
      previewAccent: 'Always pair :hover tooltips with :focus-visible and native aria-label.',
      caption: 'Figure 4.15: Accessible hover + focus-visible micro-tooltips in pure CSS.',
    },
  }),
  makeWebSlide({
    code: '4.16',
    title: 'Understanding Tailwind CSS Through Pure CSS3 Mastery',
    body: [
      'If you inspect real-world React, Next.js, or Vue repositories—including modern enterprise dashboards—you will frequently see **Tailwind CSS utility classes** (`className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6 rounded-2xl border"`). Now that you know genuine HTML5 & CSS3 deeply, Tailwind takes **10 minutes to master** because EVERY utility maps 1:1 to real CSS!',
      'Never memorize Tailwind blindly without knowing real CSS beneath it: when a `truncate` class (`overflow: hidden; text-overflow: ellipsis;`) refuses to work inside Flexbox, only real CSS mastery tells you to add **`min-w-0`** (`min-width: 0;`)!',
    ],
    bullets: [
      'Exact Mapping: `flex items-center justify-between gap-4` = `display: flex; align-items: center; justify-content: space-between; gap: 1rem;`!',
      'Responsive Prefixes = Mobile-First `@media`: `md:grid-cols-3` literally compiles `@media (width >= 48rem) { grid-template-columns: repeat(3, minmax(0, 1fr)); }`!',
      'CSS Cascade Layers Built In: Tailwind CSS v4 compiles natively on `@layer theme, base, components, utilities` + CSS variables!',
    ],
    notes:
      'Think of how empowering real CSS mastery makes framework development: whether a company writes Vanilla CSS Modules, BEM, Styled Components, or Tailwind CSS, **the underlying browser rules (Specificity, Box Model, `minmax(0, 1fr)`, `min-width: 0`, WCAG contrast) are 100% identical**!',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'Pure CSS3 <-> Tailwind CSS Exact 1:1 Mapping',
      outputBadge: 'Mental Bridge',
      dialogFields: [
        { label: 'grid-cols-3 gap-6', value: 'grid-template-columns: repeat(3, minmax(0,1fr)); gap: 1.5rem' },
        { label: 'min-w-0 truncate', value: 'min-width: 0; white-space: nowrap; text-overflow: ellipsis' },
        { label: 'md:flex-row', value: '@media (width >= 48rem) { flex-direction: row }' },
        { label: 'focus-visible:ring-2', value: ':focus-visible outline / box-shadow focus halo' },
      ],
      caption: 'Figure 4.16: Translating CSS3 engineering fundamentals directly into utility CSS.',
    },
  }),
  makeWebSlide({
    code: '4.17',
    title: 'Deep Accessibility Mastery (WCAG 2.2): The POUR Principles in Practice',
    body: [
      'Accessible web engineering ensures students, clients, and colleagues—including people using screen readers, voice dictation, keyboard switches, colorblind filters, or zoomed browsers—can use every feature independently. All WCAG standards anchor on four pillars (**POUR**):',
      '**1) Perceivable** (`alt`, contrast `4.5:1`, captions), **2) Operable** (100% keyboard navigable, skip links, `>=44px` taps, no time traps), **3) Understandable** (`lang`, clear `<label>`, descriptive errors), and **4) Robust** (valid semantic HTML + valid ARIA)!',
    ],
    bullets: [
      'Perceivable: Never hide meaning inside color-only cues or unlabeled SVG icons.',
      'Operable: Every mouse hover/click action MUST work smoothly via `Tab`, `Shift+Tab`, `Enter`, `Space`, and `Escape`!',
      'Understandable & Robust: Predictable navigation placement, honest error guidance (`"Include @ in email"`), clean DOM tags.',
    ],
    notes:
      'Realize this encouraging truth: roughly **80% of WCAG 2.2 AA compliance comes automatically for FREE** just from writing clean semantic Module I HTML (`<button>`, `<a href>`, `<label for>`, `<h1>–<h3>`) and Module II/III contrast + `rem` + `:focus-visible` CSS!\n\nAccessibility isn’t an extra late-stage chore—it’s simply good craft.',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'WCAG 2.2 POUR Engineering Pillars',
      outputBadge: 'WCAG 2.2 AA',
      dialogFields: [
        { label: 'P — Perceivable', value: '4.5:1 text contrast, crisp alt text, video captions' },
        { label: 'O — Operable', value: '100% keyboard Tab/Enter/Esc, 44px taps, reduced motion' },
        { label: 'U — Understandable', value: 'Explicit <label>, clear error fix hints, lang="en"' },
        { label: 'R — Robust', value: 'Valid nested HTML5 + accurate ARIA states' },
      ],
      caption: 'Figure 4.17: Applying WCAG 2.2 POUR engineering principles across HTML & CSS.',
    },
  }),
  makeWebSlide({
    code: '4.18',
    title: 'The 5 Rules of ARIA & Accessible Custom Widget Engineering',
    body: [
      'When native HTML elements (`<button>`, `<details>`, `<dialog>`) cannot solve a complex interactive widget (like a custom Tab Strip, Combobox autocomplete, or Toast banner), apply the W3C **5 Rules of ARIA**:',
      '**Rule 1**: Always prefer native HTML over ARIA (`<button>` beats `<div role="button">`). **Rule 2**: Don’t strip native semantics (`<h2 role="tab">` kills heading!). **Rule 3**: Every ARIA widget MUST implement full keyboard interactions (`ArrowLeft/Right` on tabs!). **Rule 4**: NEVER put `aria-hidden="true"` on focusable elements! **Rule 5**: Every interactive control MUST have an accessible name!',
    ],
    bullets: [
      'Accessible Name Sources: Visible text inside `<button>`, `<label for>`, `aria-label="Close"`, or `aria-labelledby="heading-id"`.',
      'Deadly Rule 4 Trap: `<button aria-hidden="true">` hides the button from screen readers *while still allowing Tab focus to land on an invisible mystery control*!',
      'Live Region Alerts: Use `role="status" aria-live="polite"` for saved toasts, and `role="alert"` (`assertive`) strictly for urgent inline form failure summaries.',
    ],
    notes:
      'Pause on Rule 2 (`<li role="tab"><button>Overview</button></li>`)—always put interactive ARIA roles on a clean button inside a list item rather than overwriting heading `<h2>` semantics directly!\n\nAnd remember Rule 5 on icon buttons (`×`, hamburger `☰`, search `🔍`): an unlabeled icon `<button>` reads aloud to blind users simply as *"Button. Unlabeled button."* Always supply `aria-label`!',
    visual: {
      kind: 'web-code',
      filename: 'accessible-tabs.html',
      language: 'HTML + ARIA',
      codeLines: [
        '<div role="tablist" aria-label="Course Sections">',
        '  <button type="button" role="tab" aria-selected="true" aria-controls="panel-1" id="tab-1">',
        '    Slides',
        '  </button>',
        '  <button type="button" role="tab" aria-selected="false" aria-controls="panel-2" id="tab-2" tabindex="-1">',
        '    Practice Lab',
        '  </button>',
        '</div>',
        '<section role="tabpanel" id="panel-1" aria-labelledby="tab-1">...</section>',
      ],
      previewTitle: 'WAI-ARIA Compliant Tab Pattern',
      previewLines: [
        'Active tab announces "Slides, tab, selected, 1 of 2"',
        'tabindex="-1" lets ArrowLeft/Right cycle tabs cleanly without clogging Tab key',
      ],
      previewAccent: 'Never place aria-hidden="true" on any focusable button, link, or input.',
      caption: 'Figure 4.18: Accessible ARIA tablist, tabpanel linking, and the 5 Rules of ARIA.',
    },
  }),
  makeWebSlide({
    code: '4.19',
    title: 'Keyboard-Only & Focus Trap Mechanics Inside Modals and Drawers',
    body: [
      'Test any site right now by unplugging your mouse for 2 minutes! Press `Tab` forward, `Shift+Tab` backward, `Enter`/`Space` to activate, and `Escape` to close overlays. Three fatal keyboard bugs ruin custom UIs constantly:',
      '**1) Lost Focus** (`outline: none` without `:focus-visible`), **2) Escaped Modal Focus** (pressing `Tab` inside an open custom modal lets focus wander behind the dimmed backdrop onto the hidden page!), and **3) Dropped Focus Return** (closing a modal leaves keyboard focus stranded back at `<body>`!).',
    ],
    bullets: [
      'Native `<dialog>.showModal()` Solves All 3: Browser automatically traps `Tab` inside the modal, marks background `inert`, handles `Escape`, AND restores focus to the trigger button on close!',
      'Custom Drawer Guard: Whenever a mobile slide drawer is closed, set **`inert`** on the closed drawer DOM node (`drawer.inert = !isOpen`).',
      'Error Summary Jump: When a long form fails validation, move `el.focus()` smoothly onto an accessible Error Summary (`tabindex="-1"`) at the top!',
    ],
    notes:
      'Remember that **`triggerButton.focus()` return rule** whenever building custom popovers or drawers without `<dialog>.showModal()`! Imagine tabbing 15 times down a catalog, opening a Details modal, pressing `Escape` to close—and finding your next `Tab` starts back at the top logo because focus vanished!\n\nSaving `lastFocusedEl` before opening and returning focus cleanly keeps keyboard flow seamless.',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'Modal & Drawer Keyboard Focus Lifecycle',
      outputBadge: 'Keyboard UX',
      dialogFields: [
        { label: '1. Before Open', value: 'Save trigger element reference; set background inert' },
        { label: '2. On Open', value: 'Move focus cleanly inside modal (first input or close btn)' },
        { label: '3. While Open', value: 'Loop Tab / Shift+Tab inside modal; Esc closes smoothly' },
        { label: '4. On Close', value: 'Remove background inert & return focus to original trigger' },
      ],
      caption: 'Figure 4.19: Managing modal focus trapping, inert subtrees, and focus return.',
    },
  }),
  makeWebSlide({
    code: '4.20',
    title: 'Auditing With Screen Readers, Lighthouse & Chrome DevTools Accessibility Tree',
    body: [
      'You do NOT need blind guesswork to test accessibility professionally! Start with three fast developer tools: **1) Unplug mouse for a 60-second Keyboard Test**, **2) Chrome DevTools Elements -> Accessibility Tab** (view exact computed Role, Name, and States!), and **3) Built-in OS Screen Readers** (NVDA on Windows, VoiceOver `Cmd+F5` on Mac, TalkBack on Android).',
      'Also treat **automated tools (Lighthouse / axe DevTools)** as a helpful floor (~30–40% of real accessibility bugs caught—like missing `alt`, contrast failures, missing `<label>`) rather than a complete proof!',
    ],
    bullets: [
      'DevTools Contrast + A11y Tree: Inspect every custom widget inside **Elements -> Accessibility** to verify its computed Accessible Name isn’t blank!',
      'Automated Audit blind spot: Automated scanners pass `<img src="chart.jpg" alt="photo">` even though `"photo"` is useless alt text—human review catches semantic clarity!',
      'Form Error Live Check: Trigger an empty submit—do screen readers immediately hear what went wrong?',
    ],
    notes:
      'Spend 10 minutes once listening to **VoiceOver** (Mac) or **NVDA** (free on Windows) navigate a page you built with your monitor brightness dimmed! You will immediately spot missing `<fieldset>` legends, unlabeled icon buttons, and confusing link labels (*"Read more"*) faster than any textbook could explain.',
    visual: {
      kind: 'web-browser',
      dialogTitle: '4-Step Practical Accessibility Audit',
      outputBadge: 'A11y Audit',
      dialogFields: [
        { label: '1. Keyboard Only (60s)', value: 'Tab through all links, forms, modals & Esc cleanly' },
        { label: '2. Axe / Lighthouse Scan', value: 'Fix 100% contrast, missing label & ARIA ID errors' },
        { label: '3. DevTools A11y Tree', value: 'Verify every icon button exposes clear Accessible Name' },
        { label: '4. 200% Zoom Check', value: 'Verify zero overlapping text or horizontal scroll' },
      ],
      caption: 'Figure 4.20: Four-step developer accessibility verification workflow.',
    },
  }),
  makeWebSlide({
    code: '4.21',
    title: 'Core Web Vitals Mastery: Understanding LCP, CLS & INP Simply',
    body: [
      'Google Search directly rewards fast, stable, responsive websites through three **Core Web Vitals** measured from *real visitor Chrome telemetry* (`CrUX`): **LCP**, **CLS**, and **INP**!',
      'Know all three targets cleanly: **LCP (Largest Contentful Paint <= `2.5s`)** measures how fast the main hero headline/photo renders; **CLS (Cumulative Layout Shift <= `0.1`)** measures jarring unexpected page jumps; **INP (Interaction to Next Paint <= `200ms`)** measures how snappily taps and clicks respond visually!',
    ],
    bullets: [
      'Fix Poor LCP (`> 2.5s`): Compress hero banners to **AVIF/WebP (`< 150KB`)**, NEVER lazy-load the hero image (`fetchpriority="high"`!), and preload critical CSS/fonts.',
      'Fix Poor CLS (`> 0.1`): Always put `width`/`height` (or CSS `aspect-ratio`) on every `<img>`/`<iframe>`, reserve banner heights, and use `font-display: swap` + matching fallbacks!',
      'Fix Poor INP (`> 200ms`): Avoid massive bloated JS work on clicks and keep DOM node counts lean (`< 1,500`) for snappy style recalculations.',
    ],
    notes:
      'Notice how directly HTML5 and CSS3 drive **LCP and CLS** without touching JavaScript!\n\nAdding `width`/`height` + `aspect-ratio` crushes CLS to `0.000`; removing `loading="lazy"` from above-the-fold hero images and serving crisp `<picture>` WebP/AVIF trims LCP dramatically!',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'Google Core Web Vitals Benchmarks',
      outputBadge: 'Good Targets',
      dialogFields: [
        { label: 'LCP (Loading Speed)', value: '<= 2.5s  (AVIF/WebP hero + fetchpriority="high")' },
        { label: 'CLS (Visual Stability)', value: '<= 0.10  (img width/height + aspect-ratio + font match)' },
        { label: 'INP (Click Snappiness)', value: '<= 200ms (Lean DOM + GPU CSS animations + slim JS)' },
        { label: 'Measure Real Data', value: 'Chrome Lighthouse + PageSpeed Insights (pagespeed.web.dev)' },
      ],
      caption: 'Figure 4.21: Engineering fast, stable pages hitting green Core Web Vitals.',
    },
  }),
  makeWebSlide({
    code: '4.22',
    title: 'Modern Image Compression & Next-Gen Formats: AVIF, WebP, SVG & PNG Guide',
    body: [
      'Uncompressed `4MB` smartphone photos uploaded directly into `<img>` silently kill mobile loading speed and waste visitors’ paid cellular data! Choosing the right image format and resizing dimensions down to actual display width shrinks image payloads by **80–95%** with zero visible loss.',
      'Use **`AVIF`** or **`WebP`** via `<picture>` for photographs (30–50% smaller than JPEG!), crisp **`SVG`** for logos/icons/diagrams, and **`PNG` (or WebP lossless)** strictly when sharp screenshots or alpha pixels need lossless edges.',
    ],
    bullets: [
      'Resize Before Export: A card displayed at `400px` wide (Retina `800px`) NEVER needs a `4000px` DSLR camera original!',
      '`<picture>` Progressive Stack: Serve `<source type="image/avif">` first, `<source type="image/webp">` second, and crisp `<img>` JPEG/PNG fallback third.',
      'Optimize SVGs via SVGO: Strip bloated Figma/Illustrator editor metadata comments before inline embedding.',
    ],
    notes:
      'Keep this exact visual quality benchmark in mind: a hero banner (`1200×675` WebP/AVIF at `78–82%` quality) usually compresses down cleanly to **`55KB–110KB`**, while a `400×225` course card thumbnail hits **`15KB–35KB`**!\n\nWhenever an `<img>` in DevTools Network panel crosses `300KB`, flag it immediately for re-export.',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'Modern Web Image Format Decision Table',
      outputBadge: 'Asset Opt',
      dialogFields: [
        { label: 'Logos, Icons, Diagrams', value: 'SVG (Infinitely sharp, tiny KB, CSS stylable)' },
        { label: 'Photos & Hero Banners', value: 'AVIF -> WebP -> JPEG fallback via <picture>' },
        { label: 'Sharp UI Screenshots', value: 'WebP Lossless / compressed PNG (crisp text edges)' },
        { label: 'Target Payload Budget', value: 'Thumbnails < 35 KB | Hero banners < 130 KB' },
      ],
      caption: 'Figure 4.22: Selecting SVG, AVIF, WebP, and JPEG cleanly for speed and clarity.',
    },
  }),
  makeWebSlide({
    code: '4.23',
    title: 'Technical SEO Engineering: Canonical URLs, robots.txt & sitemap.xml',
    body: [
      'Clean semantic HTML (`<h1>`, `<article>`, `alt`) helps crawlers understand *what* a page says; **Technical SEO hygiene** tells Google *which exact URL* to index cleanly without splitting ranking authority across duplicate URL variations (`http://`, `https://`, `www`, `?utm_source=fb`)!',
      'Every indexable page needs a **`<link rel="canonical" href="https://intech.org.ng/courses">`** tag, paired at the website root with **`/robots.txt`** (guiding crawler access) and **`/sitemap.xml`** (listing all clean public routes)!',
    ],
    bullets: [
      'Canonical Tag Prevents Duplicates: Ads adding `?fbclid=...` or `?utm_campaign=...` collapse cleanly onto ONE canonical URL in Google’s index.',
      '`<meta name="robots" content="noindex, nofollow">`: Keeps private admin panels, staging previews, and thank-you receipts out of public search results!',
      'Descriptive URL Slugs: `/courses/responsive-web-design` beats `/course?id=492&v=2` for both users and search clarity.',
    ],
    notes:
      'Think of a common launch disaster: forgetting `noindex` on a staging preview URL (`staging.example.com`)—so Google indexes your half-finished test site—OR accidentally leaving `Disallow: /` inside `robots.txt` after going live, wiping your entire business off Google Search!\n\nAlways verify `robots.txt` and `canonical` tags on launch day.',
    visual: {
      kind: 'web-code',
      filename: 'seo-technical.html',
      language: 'HTML + TXT',
      codeLines: [
        '<!-- Inside <head> of every public page -->',
        '<link rel="canonical" href="https://intech.org.ng/courses/web-design" />',
        '<meta name="description" content="Master HTML5 & CSS3 with 320 illustrated slides." />',
        '/* Root /robots.txt */',
        'User-agent: *',
        'Allow: /',
        'Sitemap: https://intech.org.ng/sitemap.xml',
      ],
      previewTitle: 'Clean Search Indexing Signals',
      previewLines: [
        'Ad UTM URLs consolidate ranking onto clean canonical page',
        'sitemap.xml accelerates discovery of new courses & articles',
      ],
      previewAccent: 'Always verify staging sites have noindex and live sites allow crawling cleanly.',
      caption: 'Figure 4.23: Canonical links, robots.txt, and sitemap.xml technical SEO setup.',
    },
  }),
  makeWebSlide({
    code: '4.24',
    title: 'Frontend Security Hygiene: SVG Sanitization, Safe CSS URLs & CSP Mindset',
    body: [
      'Even static HTML & CSS developers must guard against subtle web vulnerabilities! Did you know **uploaded `.svg` files can contain embedded executable `<script>` tags and `onload=` XSS handlers**—making raw user-uploaded SVGs dangerous if rendered inline without sanitization?',
      'Similarly, never paste untrusted user strings into inline `style="background: url(...)"`, always keep third-party links hardened with `rel="noopener noreferrer"`, and embrace **Content Security Policy (`CSP`)** headers locking which domains may run scripts or load frames!',
    ],
    bullets: [
      'User Avatar SVG Danger: Accept `.png`/`.jpg`/`.webp` uploads—or sanitize SVGs cleanly with DOMPurify/backend stripping and serve user uploads with `Content-Type` sandboxing!',
      'Never Construct CSS Strings from User Input: Unescaped strings inside `style="..."` can trigger CSS attribute exfiltration or style injection.',
      'SRI (`integrity="sha384-..."`) on CDN Links: Subresource Integrity verifies external CDN stylesheets/scripts haven’t been tampered with in transit!',
    ],
    notes:
      'Remember that golden rule whenever allowing students or clients to upload profile avatars: **never render unverified user `.svg` files inline inside your HTML page DOM!** Serving verified raster `.webp`/`.png` avatars cleanly eliminates SVG XSS risks immediately.',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'HTML & CSS Frontend Security Checklist',
      outputBadge: 'Secure By Default',
      dialogFields: [
        { label: 'User Avatar Uploads', value: 'Restrict to safe raster PNG/JPG/WebP (sanitize SVG)' },
        { label: 'External target="_blank"', value: 'Always pair rel="noopener noreferrer"' },
        { label: 'Untrusted User Text', value: 'Escape HTML entities—never inject raw innerHTML' },
        { label: 'CSP & SRI', value: 'Restrict script/style origins + verify CDN hashes' },
      ],
      caption: 'Figure 4.24: Essential frontend security habits for HTML5 and CSS3 engineers.',
    },
  }),
  makeWebSlide({
    code: '4.25',
    title: 'Debugging Advanced CSS in DevTools: Animations, Performance Flamegraphs & Emulation',
    body: [
      'Chrome DevTools hides powerful visual debuggers built specifically for Module IV craft! Open **DevTools -> More Tools -> Animations** to capture any UI hover/modal transition, slow it down to **`10%` or `25%` slow-motion**, scrub keyframes frame-by-frame, and inspect easing curves visually!',
      'Pair that with the **Rendering** tab to toggle instant **Dark/Light Mode emulation**, **Color-Vision Deficiency simulation** (Protanopia/Deuteranopia/Blurred Vision), **Layout Shift Regions** (`CLS` flashing blue boxes!), and **Reduced Motion**!',
    ],
    bullets: [
      'Animations Drawer (`10%` Speed): Scrub complex `@keyframes` and `@starting-style` transitions in ultra-slow motion to polish easing timing!',
      'Rendering -> Vision Deficiencies: Preview your Intech green dashboards through simulated colorblindness in 2 clicks!',
      'Rendering -> Layout Shift Regions: Highlights every box that jumped during load in bright blue so you crush `CLS` to zero!',
    ],
    notes:
      'Open Chrome DevTools -> press `Ctrl+Shift+P` (or `Cmd+Shift+P` on Mac) -> type **`Rendering`**! Every superpower on this slide sits right inside that one panel—testing vision deficiencies, print `@media print`, dark mode, reduced motion, and live FPS meters effortlessly.',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'Chrome DevTools Pro Polish Toolkit',
      outputBadge: 'Command Palette',
      dialogFields: [
        { label: 'Animations Drawer', value: 'Slow down motion to 10% & scrub cubic-bezier curves' },
        { label: 'Emulate Vision Deficiency', value: 'Verify UI clarity for colorblind & blurred vision' },
        { label: 'Layout Shift Regions', value: 'Flash any jumping CLS element bright blue on load' },
        { label: 'Lighthouse + Coverage', value: 'Audit unused CSS bytes, SEO, A11y & Core Web Vitals' },
      ],
      caption: 'Figure 4.25: Inspecting motion timing, CLS jumps, and colorblindness in DevTools.',
    },
  }),
  makeWebSlide({
    code: '4.26',
    title: 'Production Build Pipeline: Minification, Tree-Shaking, Hashing & HTTP Caching',
    body: [
      'Writing clean readable CSS with comments and spacing (`styles.css` = 120KB) is fantastic during development, yet shipping unminified development source to users wastes bandwidth! Running **`npm run build`** via Vite/esbuild compiles, bundles, minifies whitespace, tree-shakes unused utilities, and **content-hashes filenames** (`assets/index-8f3a9c.css`)!',
      'Why do content-hashed filenames (`-8f3a9c.css`) matter so much in production? Because they let CDNs cache CSS aggressively for **1 Full Year (`Cache-Control: max-age=31536000, immutable`)**—yet the second you edit one color and rebuild, the filename hash changes cleanly (`-9d21f0.css`) so users receive your update instantly with ZERO stale cache bugs!',
    ],
    bullets: [
      'HTML Caching Rule vs Assets: Keep `index.html` **`Cache-Control: no-cache`** (revalidates cleanly so browsers always discover the newest hashed `.css`/`.js` filenames!).',
      'Hashed `.css`/`.js`/`.woff2`: Cache aggressively (`immutable`) for instant repeat page visits.',
      'Brotli / Gzip Compression: Text assets (HTML, CSS, JS, SVG) shrink another 70–85% over HTTP!',
    ],
    notes:
      'Understanding that **`no-cache` on `index.html` + `1-year immutable` on hashed `/assets/*`** pairing stops the #1 post-launch headache where clients complain *"I refreshed the site and STILL see yesterday’s broken layout!"*',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'Production Build & HTTP Caching Strategy',
      outputBadge: 'npm run build',
      dialogFields: [
        { label: 'Minify & Compress', value: 'Strips comments/spaces + Brotli shrinks CSS ~80%' },
        { label: 'Content Hashing', value: 'style-8f3a9c.css guarantees instant cache busting' },
        { label: 'index.html Header', value: 'Cache-Control: no-cache (always fetches latest HTML)' },
        { label: '/assets/* Header', value: 'max-age=31536000, immutable (instant repeat loads)' },
      ],
      caption: 'Figure 4.26: Asset hashing, compression, and zero-stale HTTP caching rules.',
    },
  }),
  makeWebSlide({
    code: '4.27',
    title: 'Going Live: Static Cloud Hosting, Custom Domains, DNS (A/CNAME) & HTTPS/TLS',
    body: [
      'Building a gorgeous responsive site locally on `localhost:3000` only helps once students and customers can open it smoothly worldwide at **`https://intech.org.ng`**! Modern platforms (Cloudflare Pages, Vercel, Netlify, Firebase Hosting, Cloud Run) connect directly to Git and auto-deploy every push globally onto Edge CDNs in under 30 seconds.',
      'Wiring your custom domain requires just two clean **DNS Records** at your domain registrar: an **`A` record** (pointing root apex `intech.org.ng` -> IPv4 address) or **`CNAME` record** (pointing subdomain `academy.intech.org.ng` -> host target), plus automatic free **HTTPS/TLS certificates** via Let’s Encrypt!',
    ],
    bullets: [
      'Apex vs Subdomain Rule: Root domains (`intech.org.ng`) use **`A` / `ALIAS`** records; subdomains (`www.`, `bible.`, `academy.`) use **`CNAME`** records!',
      'HTTPS Mandatory: Unencrypted `http://` triggers scary browser *"Not Secure"* warnings and blocks modern features (clipboard, geolocation, service workers).',
      'SPA Fallback Routing: For single-page apps (`React`/`Vite`), ensure unknown clean routes rewrite to `index.html` (HTTP `200`) cleanly so page refreshes never 404!',
    ],
    notes:
      'Also configure **www -> root** (or root -> www) as a clean HTTP `301` redirect so search engines and analytics unify cleanly onto one canonical hostname!\n\nAnd keep a clean 404 page ready so mistyped links always guide visitors gracefully back home.',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'Custom Domain DNS & HTTPS Go-Live Map',
      outputBadge: 'Production DNS',
      dialogFields: [
        { label: 'Root Apex (intech.org.ng)', value: 'A Record -> Host IPv4 (or Cloudflare CNAME flatten)' },
        { label: 'Subdomain (bible.intech.org.ng)', value: 'CNAME Record -> Cloud host target hostname' },
        { label: 'SSL / TLS Lock', value: 'Auto-provisioned Let’s Encrypt HTTPS + 301 redirect' },
        { label: 'SPA Route Check', value: 'Test refreshing deep links (e.g. /courses/rwd) live!' },
      ],
      caption: 'Figure 4.27: Connecting custom domains, DNS A/CNAME records, and HTTPS TLS.',
    },
  }),
  makeWebSlide({
    code: '4.28',
    title: 'SVG Path Animation & Micro-Delights: stroke-dasharray Drawing Effects',
    body: [
      'Want an Intech green completion checkmark or custom brand logo outline to **draw itself cleanly stroke-by-stroke** right when a student passes a module exam? Pure CSS animates inline SVG vector paths smoothly using **`stroke-dasharray`** and **`stroke-dashoffset`**!',
      'Set `pathLength="100"` right on your SVG `<path>` element (saving you from measuring weird decimal pixel lengths!), then animate `stroke-dasharray: 100; stroke-dashoffset: 100 -> 0;` via `@keyframes`!',
    ],
    bullets: [
      '`pathLength="100"` Magic: Normalizes ANY complex curved SVG path cleanly to `0–100` units regardless of actual scale!',
      'Zero JS Libraries: Smooth 60fps vector drawing runs natively inside `<svg>` + 6 lines of CSS.',
      'Accessibility Guard: Wrap celebratory SVG draws inside `@media (prefers-reduced-motion: no-preference)`.',
    ],
    notes:
      'Think how gratifying that self-drawing checkmark (`pathLength="100"`) feels when a student passes their final exam or completes checkout! Even better, keep `stroke-linecap="round"` and `stroke-linejoin="round"` on the `<path>` for silky smooth rounded ends.',
    visual: {
      kind: 'web-code',
      filename: 'svg-draw.css',
      language: 'CSS + SVG',
      codeLines: [
        '/* On <path pathLength="100" stroke="#2E7D32" stroke-linecap="round" /> */',
        '.check-stroke { stroke-dasharray: 100; stroke-dashoffset: 100; }',
        '@media (prefers-reduced-motion: no-preference) {',
        '  .is-passed .check-stroke { animation: drawCheck 450ms ease-out forwards; }',
        '}',
        '@keyframes drawCheck { to { stroke-dashoffset: 0; } }',
      ],
      previewTitle: 'Normalized Self-Drawing Checkmark',
      previewLines: [
        'pathLength="100" eliminates measuring SVG curve pixels manually',
        'Draws cleanly in 450ms upon passing milestone',
      ],
      previewAccent: 'Put pathLength="100" on SVG <path> elements before animating stroke-dashoffset.',
      caption: 'Figure 4.28: Self-drawing completion checkmarks via normalized stroke-dashoffset.',
    },
  }),
  makeWebSlide({
    code: '4.29',
    title: 'CSS Color-Mix & Motion Lab: Interactive Card Halo & Gradient Border Glows',
    body: [
      'Modern SaaS dashboards elevate featured cards subtly with crisp gradient hairlines or ambient borders without cluttering layouts with heavy drop shadows. How do you paint a smooth **gradient border** alongside **`border-radius: 1rem`** (remember `border-image` ignores `border-radius`!)?',
      'Use the **Dual-Background Clip Trick**: paint `linear-gradient(...) padding-box, linear-gradient(135deg, #2E7D32, #66BB6A) border-box;` paired with `border: 2px solid transparent; border-radius: 1rem;`—producing pixel-sharp rounded gradient borders in 3 lines!',
    ],
    bullets: [
      'Why `border-image` Fails Radius: CSS `border-image` renders strictly square corners ignoring `border-radius` completely.',
      '`padding-box` + `border-box` Layering: Inner fill clips neatly inside `padding-box` while outer gradient fills the transparent `2px` `border-box` ring!',
      'Subtle Restraint: Save gradient rings strictly for 1 featured card or active selected option—never every single box on screen.',
    ],
    notes:
      'Look at how cleanly that `background: ... padding-box, ... border-box` rule avoids messy extra wrapper `<div>` padding hacks!\n\nJust keep `border: 1.5px solid transparent;` explicit so the outer `border-box` gradient has real pixels to paint through.',
    visual: {
      kind: 'web-code',
      filename: 'gradient-border.css',
      language: 'CSS3',
      codeLines: [
        '.featured-tier {',
        '  border: 2px solid transparent;',
        '  border-radius: 1rem;',
        '  background:',
        '    linear-gradient(#FFFFFF, #FFFFFF) padding-box,',
        '    linear-gradient(135deg, #1B5E20, #66BB6A) border-box;',
        '}',
      ],
      previewTitle: 'Rounded Gradient Border Ring',
      previewLines: [
        'Sharp rounded 1rem corners preserved alongside vibrant green border gradient',
        'Requires zero wrapper div hacks or extra DOM elements',
      ],
      previewAccent: 'Pair border: 2px solid transparent with padding-box + border-box layered backgrounds.',
      caption: 'Figure 4.29: Rounded gradient hairline borders using padding-box and border-box.',
    },
  }),
  makeWebSlide({
    code: '4.30',
    title: 'CSS Scroll-Margin, Overscroll Contain & Custom Smooth Drawer Transitions',
    body: [
      'Mobile navigation drawers and modal sidebars often suffer two subtle polish glitches: **1) Scroll Chaining** (scrolling past the bottom of an open sidebar accidentally scrolls the background homepage underneath!) and **2) Snap-Show Pop-Ins** when toggling `display: none -> flex`.',
      'Cure Scroll Chaining cleanly in 1 line with **`overscroll-behavior: contain;`** inside the scrollable drawer, and pair `@starting-style` + `transition-behavior: allow-discrete` for silky glide-in drawers!',
    ],
    bullets: [
      '`overscroll-behavior: contain;`: Stops inner scroll containers (sidebars, chat feeds, long modals) from pulling the outer `<body>` page or triggering unintended pull-to-refresh!',
      'Allow-Discrete Transitions: Unlocks transitioning `display` and `overlay` seamlessly alongside `translate`!',
      'Backdrop Fade Sync: Transition both `<dialog>` slide and `::backdrop` fade simultaneously.',
    ],
    notes:
      'Test `overscroll-behavior: contain` inside any scrollable dropdown list or sidebar on a trackpad or touchscreen right now! Without it, the instant your finger reaches the end of a long course menu, the background page lurches violently downward.',
    visual: {
      kind: 'web-code',
      filename: 'drawer-overscroll.css',
      language: 'CSS3',
      codeLines: [
        '.mobile-drawer {',
        '  overscroll-behavior: contain; /* Traps scroll safely inside open drawer */',
        '  translate: 0 0; opacity: 1;',
        '  transition: translate 240ms cubic-bezier(0.2, 0.8, 0.2, 1), opacity 200ms, display 240ms allow-discrete;',
        '}',
        '@starting-style { .mobile-drawer[open] { translate: -100% 0; opacity: 0; } }',
      ],
      previewTitle: 'App-Grade Slide Drawer Polish',
      previewLines: [
        'Background page stays completely steady when scrolling inside menu',
        'Glides smoothly from left edge natively upon opening',
      ],
      previewAccent: 'Always put overscroll-behavior: contain on scrollable sidebars, chats & modals.',
      caption: 'Figure 4.30: Stopping scroll chaining and animating native drawers smoothly.',
    },
  }),
  makeWebSlide({
    code: '4.31',
    title: 'Building Zero-JS Interactive Tabs & Carousels Safely With Radio/Anchor Patterns',
    body: [
      'Can you build clean interactive UI switches in pure HTML + CSS—and *when should you still let 10 lines of JavaScript handle ARIA state*? Knowing both answers separates thoughtful engineers from dogma!',
      'For **FAQ accordions**, use native `<details name="faq">`. For **dropdowns**, use native `[popover]`. For **complex Tablists** requiring `ArrowLeft`/`ArrowRight` roving focus and dynamic `aria-selected="true"`, keep styling 100% in CSS (`[aria-selected="true"]`, `[hidden]`) while letting a tiny 10-line JS helper toggle `aria-selected` cleanly!',
    ],
    bullets: [
      'CSS-First State Styling: Style components off semantic ARIA/HTML attributes (`[aria-selected="true"]`, `[aria-expanded="true"]`, `[hidden]`)—zero bloated `.is-active` duplicates!',
      'Don’t Abuse CSS Checkbox Hacks for Complex Navigation: Pure-CSS checkbox tabs break expected Tab/Arrow key accessibility for screen-reader users.',
      'Respect `[hidden]`: Pair `[hidden] { display: none !important; }` in CSS so toggling `panel.hidden = true` hides inactive tabpanels reliably!',
    ],
    notes:
      'Think of HTML, CSS, and JS as teammates sharing clean contracts: JS toggles semantic HTML attributes (`aria-selected`, `hidden`, `data-theme`), and CSS reads those exact attributes (`[aria-selected="true"]`) to animate and paint visual transitions!\n\nThat pattern keeps UI clean across Vanilla JS, React, and Next.js alike.',
    visual: {
      kind: 'web-code',
      filename: 'aria-state-contract.css',
      language: 'CSS3',
      codeLines: [
        '[role="tab"] { padding: 0.625rem 1rem; border-bottom: 2px solid transparent; }',
        '[role="tab"][aria-selected="true"] {',
        '  color: #1B5E20; font-weight: 700; border-bottom-color: #2E7D32;',
        '}',
        '[role="tabpanel"][hidden] { display: none !important; }',
      ],
      previewTitle: 'Semantic ARIA-Driven CSS Contract',
      previewLines: [
        'Single source of truth powers both visual active bar AND screen-reader state',
        'Zero redundant .tab--active classes drifting out of sync with ARIA',
      ],
      previewAccent: 'Style component states directly from aria-selected, aria-expanded, and hidden.',
      caption: 'Figure 4.31: Styling interactive components directly from semantic ARIA contracts.',
    },
  }),
  makeWebSlide({
    code: '4.32',
    title: 'CSS Performance Clinic: Identifying Heavy Paint Storms & Layer Explosions',
    body: [
      'Even clean-looking animations can silently overheat mobile CPUs if giant blurred shadows or SVG filters repaint across `1440px` every frame! Chrome DevTools -> **Rendering -> Paint Flashing** paints live neon green rectangles over EVERY DOM box chrome had to repaint during hover or scroll.',
      'Ideally, hovering a card or scrolling down your homepage should flash almost ZERO green paint boxes! When giant sections flash green continuously, isolate moving elements cleanly or swap expensive `box-shadow`/`blur` animations for `opacity`/`transform`!',
    ],
    bullets: [
      'Watch `position: fixed` + Blur Over Video: Blurring live scrolling video continuously eats heavy mobile GPU cycles.',
      'Beware 200+ Simultaneous Keyframes: Never run infinite `@keyframes` shimmer/pulse loops on 100 off-screen elements simultaneously—pause or scope to visible hero items!',
      'Layer Count Hygiene: Inspect DevTools **Layers** panel to confirm you haven’t spawned hundreds of giant overlapping GPU compositor textures.',
    ],
    notes:
      'Turn on **Paint Flashing** in Chrome DevTools Rendering tab on one of your favorite sites—and on your own project! Seeing silent repaints turn bright green reveals invisible CPU bottlenecks immediately.',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'CSS Paint & Compositor Optimization Guide',
      outputBadge: 'Smooth Render',
      dialogFields: [
        { label: 'Paint Flashing Check', value: 'Zero full-page green flashes during smooth scroll' },
        { label: 'Animated Box Shadow Fix', value: 'Fade opacity of pre-shadowed ::after pseudo-element' },
        { label: 'Infinite Loops Limit', value: 'Pause off-screen animations; cap heavy blur count' },
        { label: 'SVG Filter Caution', value: 'Avoid huge full-screen SVG turbulence/blur filters' },
      ],
      caption: 'Figure 4.32: Eliminating costly browser repaints using Paint Flashing audits.',
    },
  }),
  makeWebSlide({
    code: '4.33',
    title: 'Accessible Error Validation Feedback: Styling Invalid Forms With Dignity',
    body: [
      'Harsh bright-red input outlines lighting up *before a student finishes typing their email* feel stressful and hostile. Great UI validation waits politely using **`:user-invalid`** (standard CSS!) and pairs clean accessible colors with clear inline human guidance (`aria-describedby`)!',
      'Never rely solely on red color (`#DC2626`)—add an explicit alert icon and actionable error sentence right below the field (*"Enter a valid email like name@domain.com"*) so colorblind visitors spot exact fixes immediately!',
    ],
    bullets: [
      '`:user-invalid` vs `:invalid`: `:user-invalid` triggers ONLY after user interaction/submit—never flashing red on initial page load!',
      'Pair Icon + Message + Border: Combine `2px` border, small warning icon, and crisp `#B91C1C` text (`> 5.9:1` contrast on `#FEF2F2`)!',
      'High-Contrast Green Valid Check: Subtle `:user-valid` check feedback builds confidence cleanly on complex password forms.',
    ],
    notes:
      'Think about how much calmer forms feel with `:user-invalid` instead of `:invalid`: as soon as a user clicks into the Email box (`required`), `:invalid` would scream red immediately on character #1 (`"a"`).\n\n`:user-invalid` politely lets them type `amina@intech.org.ng` and tab away before checking!',
    visual: {
      kind: 'web-code',
      filename: 'dignified-validation.css',
      language: 'CSS3',
      codeLines: [
        '/* Waits politely until user finishes typing or submits! */',
        'input:user-invalid, input[aria-invalid="true"] {',
        '  border-color: #DC2626;',
        '  background-color: #FEF2F2;',
        '}',
        '.field-error { color: #B91C1C; font-size: 0.875rem; font-weight: 500; margin-top: 0.35rem; }',
      ],
      previewTitle: 'Polite Accessible Error States',
      previewLines: [
        'Zero premature red flashing while user is mid-keystroke',
        'Error sentence clears > 5.9:1 contrast alongside crisp icon',
      ],
      previewAccent: 'Always pair :user-invalid with visible helper text linked via aria-describedby.',
      caption: 'Figure 4.33: Polite high-contrast form error styling using :user-invalid.',
    },
  }),
  makeWebSlide({
    code: '4.34',
    title: 'Typography & Contrast Accessibility Lab: High-Contrast Mode (forced-colors)',
    body: [
      'Millions of Windows users rely on **Windows High Contrast Mode** (standardized in CSS as **`@media (forced-colors: active)`**), which strips decorative background colors and replaces palettes with strict system foreground/background colors!',
      'Notice a huge bug beginners trigger under `forced-colors`: styling invisible focus rings using `box-shadow` ONLY (which Windows High Contrast **strips out completely!**) or building custom dividers purely from `background-color` without `border`!',
    ],
    bullets: [
      'Use **`outline`** for Focus Rings (`outline: 2px solid transparent;` stays visible even in Forced Colors!)—never `box-shadow` alone without transparent outline fallback!',
      'Cards & Badges Need Real Borders: Adding `border: 1px solid transparent;` on custom dark/mint pills guarantees crisp outlines appear automatically in Forced Colors mode!',
      'SVG Icons: Use `fill: currentColor;` or `CanvasText` system colors so icons don’t turn black-on-black.',
    ],
    notes:
      'That **`outline: 2px solid transparent;`** + **`border: 1px solid transparent;`** habit takes literally zero visual pixels in normal Light/Dark Mode while saving badges, pills, and focus rings cleanly for Forced Colors users!\n\nTest it anytime inside Chrome DevTools Rendering -> **Emulate CSS media feature forced-colors**.',
    visual: {
      kind: 'web-code',
      filename: 'forced-colors-safe.css',
      language: 'CSS3',
      codeLines: [
        '.badge-pill {',
        '  background: #EDF7EE; color: #1B5E20;',
        '  /* Invisible in normal mode; snaps to crisp System Text border in High Contrast! */',
        '  border: 1px solid transparent;',
        '}',
        '.btn:focus-visible { outline: 3px solid #2E7D32; outline-offset: 2px; }',
      ],
      previewTitle: 'High-Contrast Mode Resilient UI',
      previewLines: [
        'Cards & pills keep crisp visual boundaries in Windows High Contrast',
        'Focus outlines never disappear when system colors strip box-shadows',
      ],
      previewAccent: 'Add 1px solid transparent borders to borderless surface pills and cards.',
      caption: 'Figure 4.34: Ensuring UI badges and focus rings survive @media (forced-colors: active).',
    },
  }),
  makeWebSlide({
    code: '4.35',
    title: 'Rich Card Micro-Interactions: Tactile Hover States Without Shifting Neighbors',
    body: [
      'Great UI hover effects whisper responsiveness without feeling jittery or distracting! When hovering a clickable course card or button, **avoid changing `font-weight: 400 -> 700`** (bolding widens letters and causes lines to wrap awkwardly!), **changing `padding`**, or **adding unreserved `border` widths**!',
      'Stick cleanly to tactile non-reflow transitions: smooth `border-color` sharpening, subtle `translateY(-3px)` lift (guarded inside `@media (hover: hover)`), gentle inner thumbnail `scale: 1.03`, and directional icon slide (`arrow { translate: 3px 0; }`)!',
    ],
    bullets: [
      'Hover Bold Trap: Never switch `font-weight: 500 -> 700` on nav links on hover! Reserve bold shifts for `text-shadow: 0 0 0.5px currentColor` or underline/color transitions.',
      'Micro-Arrow Nudge: `.btn:hover .arrow-icon { translate: 3px 0; }` makes CTAs feel eagerly interactive with 1 line of CSS!',
      'Active Tactile Click: `.btn:active { translate: 0 1px; }` gives instant mechanical button depression on click.',
    ],
    notes:
      'Hover across every navbar link and card on your own app watching closely for **micro-text jitter**! If neighboring links nudge 2 pixels right when hovering *"Courses"*, someone changed `font-weight` or added horizontal `padding` on hover.',
    visual: {
      kind: 'web-code',
      filename: 'tactile-hover.css',
      language: 'CSS3',
      codeLines: [
        '.course-card { transition: border-color 180ms ease, translate 200ms cubic-bezier(0.2, 0.8, 0.2, 1); }',
        '.course-card .arrow { transition: translate 180ms ease; }',
        '@media (hover: hover) {',
        '  .course-card:hover { border-color: #2E7D32; translate: 0 -3px; }',
        '  .course-card:hover .arrow { translate: 4px 0; }',
        '}',
      ],
      previewTitle: 'Jitter-Free Micro-Interactions',
      previewLines: [
        'Zero font-weight text jumps or neighbor layout shifts',
        'Crisp directional arrow nudge invites click organically',
      ],
      previewAccent: 'Never animate font-weight, border width, or padding on :hover.',
      caption: 'Figure 4.35: Crafting smooth jitter-free hover lifts and micro-arrow feedback.',
    },
  }),
  makeWebSlide({
    code: '4.36',
    title: 'Multi-Theme Architecture: Light, Dark & Brand Accent Variants With Zero Duplication',
    body: [
      'Imagine supporting an Intech Green Academy theme, a warm Scripture Study theme (`bible.intech.org.ng`), AND full Dark Mode across one shared component library! By referencing semantic CSS variables (`--bg-canvas`, `--bg-surface`, `--accent-primary`, `--accent-on-primary`), **one single stylesheet powers unlimited themes cleanly**!',
      'Notice the critical pair rule: whenever defining `--accent-primary`, ALWAYS pair it with **`--accent-on-primary`** (the exact foreground text color guaranteed `>= 4.5:1` contrast atop that accent!) so light-mint themes automatically switch button text dark `#0B240E` while deep-green themes keep `#FFFFFF`!',
    ],
    bullets: [
      'Token Pairing Discipline: `--surface-card` + `--ink-card`; `--accent-bg` + `--accent-fg`—never assume button text is always white!',
      'Zero Flash of Wrong Theme (`FOUC`): Put a tiny synchronous 5-line inline `<script>` inside `<head>` reading `localStorage.theme` BEFORE CSS paints `<body>` so Dark Mode users never get blinded by a white flash on refresh!',
      'Consistent Diagram Colors: Feed `--accent-primary` into SVG `stroke` & `fill` cleanly too!',
    ],
    notes:
      'Think of how often users refresh a dark-mode portal at midnight only to get blinded by a `200ms` bright white flash before React mounts! Putting a 4-line blocking `<script>` in `<head>` setting `document.documentElement.dataset.theme = ...` before first paint cures white theme flashes permanently.',
    visual: {
      kind: 'web-code',
      filename: 'multi-theme-pairs.css',
      language: 'CSS3',
      codeLines: [
        ':root {',
        '  --accent-bg: #2E7D32;',
        '  --accent-fg: #FFFFFF; /* 5.1:1 contrast guaranteed */',
        '}',
        ':root[data-theme="dark"] {',
        '  --accent-bg: #66BB6A;',
        '  --accent-fg: #08200B; /* Dark ink on light-mint dark-mode button = 9.4:1! */',
        '}',
        '.btn-brand { background: var(--accent-bg); color: var(--accent-fg); }',
      ],
      previewTitle: 'Guaranteed Contrast Token Pairs',
      previewLines: [
        'Light Mode pairs crisp #FFFFFF ink over deep #2E7D32 green',
        'Dark Mode pairs deep #08200B ink over luminous #66BB6A Intech green',
      ],
      previewAccent: 'Always define background and foreground contrast tokens in matched pairs.',
      caption: 'Figure 4.36: Contrast-paired CSS theming across Light, Dark, and multi-brand modes.',
    },
  }),
  makeWebSlide({
    code: '4.37',
    title: 'CSS Performance & Asset Preloading Case Study: Fixing a Slow Hero Page',
    body: [
      'Let us diagnose and rescue a sluggish real-world landing page failing Core Web Vitals (`LCP = 4.9s`, `CLS = 0.28`)! Look at the usual hidden culprits: **1)** `3.2MB` PNG hero banner tagged `loading="lazy"`, **2)** `@import` waterfall loading 6 Google Font weights inside CSS, **3)** un-dimensioned `<img src="logo.png">` shifting navbar height on load, and **4)** blocking `<script>` in `<head>`.',
      'Watch four clean surgical fixes drop `LCP` down to **`1.1s`** and `CLS` down to **`0.000`** in under 15 minutes!',
    ],
    bullets: [
      'Fix 1 (LCP): Re-export hero as `120KB` WebP/AVIF, drop `loading="lazy"`, add `fetchpriority="high"`, and preload hero image if injected via CSS!',
      'Fix 2 (Waterfalls): Replace CSS `@import` fonts with `<link rel="preconnect">` + 2 needed WOFF2 weights (`font-display: swap`).',
      'Fix 3 (CLS): Add explicit `width` + `height` attributes on every `<img>` and set `<script defer>`.',
    ],
    notes:
      'Run Chrome Lighthouse (**Analyze Page Load -> Mobile Throttling**) on every major project you finish! Seeing exact millisecond gains after converting a giant PNG hero into crisp WebP + `fetchpriority="high"` builds razor-sharp performance instincts.',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'Before -> After Web Vitals Rescue Case Study',
      outputBadge: '4.9s -> 1.1s LCP',
      dialogFields: [
        { label: 'Hero 3.2MB PNG (lazy)', value: '-> 98KB AVIF/WebP + fetchpriority="high" (-2.9s!)' },
        { label: 'CSS @import 6 Fonts', value: '-> <link rel="preconnect"> + 2 WOFF2 weights (-0.7s)' },
        { label: 'Missing img Dimensions', value: '-> Explicit width/height + aspect-ratio (CLS 0.28 -> 0.00)' },
        { label: 'Blocking <script> Head', value: '-> <script defer> unblocks HTML parser immediately' },
      ],
      caption: 'Figure 4.37: Rescuing slow LCP and high CLS with clean HTML5 & CSS3 fixes.',
    },
  }),
  makeWebSlide({
    code: '4.38',
    title: 'Complete Accessibility + Motion + SEO Pre-Flight Audit (20-Point Check)',
    body: [
      'Before launching any site into production—whether a local portfolio, startup SaaS product, or ad landing page (`intech.org.ng`)—walk systematically through this condensed **Production Pre-Flight Audit** spanning HTML5 Semantics, CSS3 Layout, Accessibility, Performance, and Technical SEO!',
      'Notice how every single check stems directly from Modules I–IV—nothing mysterious, nothing skipped.',
    ],
    bullets: [
      'HTML & SEO: Valid `<title>`, `<meta description>`, `og:*` absolute image, JSON-LD valid JSON, single `<h1>`, `canonical`, `robots.txt` allowing indexing.',
      'Layout & Mobile: Zero overflow `320px–1920px`, `>= 44px` tap targets, `>= 16px` form inputs, `sticky` verified on Safari/Chrome.',
      'A11y & Motion: `100%` keyboard Tab/Esc pass, `>= 4.5:1` contrast Light/Dark, `:focus-visible` rings, `prefers-reduced-motion` honored, `LCP <= 2.5s`, `CLS <= 0.1`.',
    ],
    notes:
      'Save this exact 3-part pre-flight checklist inside every repository’s `README.md` or Pull Request template! Teams that verify SEO, Accessibility, and Mobile Overflow before hitting Deploy catch 95% of costly customer bugs ahead of launch.',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'Production Release Pre-Flight Verification',
      outputBadge: '20-Point Gate',
      dialogFields: [
        { label: 'HTML5 + SEO Meta', value: 'Unique <title>, <main>, alt text, og:image, canonical' },
        { label: 'Responsive & Touch', value: '320px-1920px zero wobble, 44px taps, 16px inputs' },
        { label: 'A11y & Contrast', value: '4.5:1 AA contrast, Tab/Esc keyboard, reduced-motion' },
        { label: 'Performance & Build', value: 'AVIF/WebP hero, LCP <2.5s, CLS 0, HTTPS DNS live' },
      ],
      caption: 'Figure 4.38: Unified Production Pre-Flight Checklist across HTML5 & CSS3.',
    },
  }),
  makeWebSlide({
    code: '4.39',
    title: 'Advanced CSS Selectors & Visual Polish: Scrollbars, Carets, Markers & Highlights',
    body: [
      'Let us tour five subtle CSS3 micro-craft details that separate flagship apps from generic templates: **`accent-color`** matching form controls, **`caret-color`** matching the blinking text cursor, **`::target-text`** highlighting Chrome search-to-text links (`#:~:text=...`), **`::selection`**, and **`color-scheme`**!',
      'Notice **`::target-text`**: whenever someone clicks a Google Featured Snippet jumping straight to a paragraph on your page (`#:~:text=Grid`), Chrome highlights that phrase—styling `::target-text { background: #C8E6C9; color: #14532D; }` matches your Intech Green identity seamlessly!',
    ],
    bullets: [
      '`caret-color: #2E7D32;`: Turns the vertical typing I-beam crisp Intech green inside every `<input>` and `<textarea>`!',
      '`::selection { background: #C8E6C9; color: #14532D; }`: Keeps copy-paste text selection high-contrast and on-brand.',
      '`color-scheme: light dark;`: Ensures OS scrollbars and native `<select>` popups stay dark in Dark Mode.',
    ],
    notes:
      'Five tiny 1-line polish rules total under 150 bytes of CSS—yet every touch point (typing cursor, copy highlight, native checkboxes, dark scrollbars, and search snippet jumps) feels intentionally crafted from top to bottom!',
    visual: {
      kind: 'web-code',
      filename: 'micro-craft.css',
      language: 'CSS3',
      codeLines: [
        ':root { color-scheme: light dark; accent-color: #2E7D32; caret-color: #2E7D32; }',
        '::selection { background: #C8E6C9; color: #14532D; }',
        '::target-text { background: #DCFCE7; color: #14532D; }',
      ],
      previewTitle: 'Cohesive Micro-Craft Polish',
      previewLines: [
        'Typing caret, selection drag, checkboxes & search highlights match brand',
        'OS scrollbars adapt cleanly across Light & Dark preferences',
      ],
      previewAccent: 'Tiny 1-line browser polish tokens cost ~150 bytes and elevate perceived quality.',
      caption: 'Figure 4.39: Brand-cohesive caret-color, ::selection, ::target-text, and color-scheme.',
    },
  }),
  makeWebSlide({
    code: '4.40',
    title: 'CSS Math & Color Deep Tricks: Relative Color Syntax (from var(--brand))',
    body: [
      'Ever wished you could take ONE `--brand: #2E7D32;` token and compute a darker border (`Lightness - 12%`), a soft translucent shadow (`Alpha 18%`), or an elevated tint automatically in pure CSS without Sass `darken()`?',
      'Modern CSS3 **Relative Color Syntax** unlocks this natively: **`hsl(from var(--brand) h s calc(l - 12%))`** or **`oklch(from var(--brand) calc(l - 0.1) c h / 0.25)`** derives mathematically harmonious shades directly from ANY base color token!',
    ],
    bullets: [
      'Automatic Hover Shade: `background: oklch(from var(--brand) calc(l - 0.08) c h);` works dynamically on ANY custom user/brand color!',
      'Automatic Translucent Ring: `oklch(from var(--brand) l c h / 0.2)` creates matching focus halos effortlessly.',
      'Zero Sass Needed: Runs live in the browser even when `--brand` updates dynamically at runtime!',
    ],
    notes:
      'Think of how awesome Relative Color Syntax is for multi-tenant platforms or user-customizable themes: let a school or church pick ANY primary brand hex `--brand`, and CSS automatically computes accessible hover states, subtle borders, and focus halo alphas natively!',
    visual: {
      kind: 'web-code',
      filename: 'relative-colors.css',
      language: 'CSS3',
      codeLines: [
        ':root { --brand: #2E7D32; }',
        '.btn-dynamic {',
        '  background: var(--brand);',
        '  border: 1px solid oklch(from var(--brand) calc(l - 0.1) c h);',
        '}',
        '.btn-dynamic:hover { background: oklch(from var(--brand) calc(l - 0.08) c h); }',
      ],
      previewTitle: 'Live Color Shade Derivation',
      previewLines: [
        'Hover & border shades auto-calculate cleanly from one --brand hex',
        'Adapts dynamically even if --brand changes via JS theme picker',
      ],
      previewAccent: 'Use oklch(from var(--brand) ...) for perceptually consistent shade calculation.',
      caption: 'Figure 4.40: Dynamic color shade derivation with CSS Relative Color Syntax.',
    },
  }),
  makeWebSlide({
    code: '4.41',
    title: 'Accessible Charts & Data Visualizations Using Semantic HTML + SVG + CSS',
    body: [
      'Dashboards regularly display bar charts, completion gauges, and comparison metrics. Dropping an inaccessible `<canvas>` chart with zero screen-reader text hides crucial metrics from blind users! Combine **clean SVG shapes**, **CSS `tabular-nums` + animations**, and a **semantic `<figcaption>` or hidden `<table>` summary**.',
      'Better yet, simple horizontal bar charts build cleanly right out of semantic HTML `<ul>` / `<dl>` + CSS Grid tracks (`--val: 84%`)—staying 100% responsive, crisp at any zoom, and natively readable by screen readers!',
    ],
    bullets: [
      'CSS-Driven Bar List: `<li style="--pct: 84%"><span>Module I</span><span class="bar"></span><span>84%</span></li>` reads cleanly everywhere!',
      'SVG Accessibility: Always give standalone data `<svg role="img" aria-labelledby="chart-title">` + `<title id="chart-title">Pass Rate 84%</title>`.',
      'Never Rely Solely on Green/Red Bars: Print exact percentage values directly beside bars.',
    ],
    notes:
      'Look at how cleanly CSS Grid + `--pct` handles simple KPI bar charts without shipping a 250KB JavaScript charting library! Keep heavy chart libraries strictly for interactive zoomable scatter plots or financial time-series.',
    visual: {
      kind: 'web-code',
      filename: 'accessible-bars.css',
      language: 'CSS3',
      codeLines: [
        '.bar-row { display: grid; grid-template-columns: 7rem 1fr 3.5rem; align-items: center; gap: 0.75rem; }',
        '.bar-track { height: 0.65rem; background: #E2E8F0; border-radius: 999px; overflow: hidden; }',
        '.bar-fill {',
        '  height: 100%; width: var(--pct, 0%);',
        '  background: linear-gradient(90deg, #1B5E20, #66BB6A); border-radius: inherit;',
        '}',
      ],
      previewTitle: 'Lightweight Accessible Progress Bars',
      previewLines: [
        'Crisp Intech green progress bar driven by --pct custom property',
        'Visible labels & tabular percentages guarantee 100% clarity',
      ],
      previewAccent: 'Use simple HTML+CSS bars for dashboards; reserve heavy JS charts for complex analytics.',
      caption: 'Figure 4.41: Zero-dependency accessible KPI bar visualizations in HTML & CSS.',
    },
  }),
  makeWebSlide({
    code: '4.42',
    title: 'Building Crisp Code Blocks & Copy-Friendly Technical Documentation UI',
    body: [
      'Developer docs, tutorials, and coding academies display hundreds of HTML & CSS blocks. Poorly styled `<pre><code>` blocks either wrap ugly jagged lines mid-property or blow up mobile layouts horizontally!',
      'Format documentation blocks professionally: dark high-contrast slate `#0D1117` surface, **`overflow-x: auto;`**, crisp monospace font (`ui-monospace`, `Fira Code`, `JetBrains Mono`), **`font-size: 0.875rem; line-height: 1.65;`**, **`tab-size: 2;`**, and a top-right Copy button positioned cleanly without colliding with line 1!',
    ],
    bullets: [
      '`tab-size: 2;`: Prevents giant 8-space tabs from pushing code prematurely off mobile screens!',
      'Clear Copy Header Bar: Put filename (`styles.css`) + `"Copy"` `<button>` inside a small dedicated header strip *above* `<pre>` so the button never covers scrolled code!',
      'Live Region Copy Feedback: Announce `"Copied to clipboard"` cleanly via `aria-live="polite"`.',
    ],
    notes:
      'Notice that header-strip placement tip for the **"Copy Code"** button! Floating a Copy button `position: absolute; top: 8px; right: 8px;` directly over code lines often hides the end of Line 1 (`<header class="sticky-top">`)—placing a sleek 32px top bar above `<pre>` looks cleaner AND never obscures code.',
    visual: {
      kind: 'web-code',
      filename: 'code-viewer.css',
      language: 'CSS3',
      codeLines: [
        '.code-card { border-radius: 0.75rem; overflow: hidden; border: 1px solid #1E293B; background: #0D1117; }',
        '.code-card__head { display: flex; justify-content: space-between; align-items: center; padding: 0.5rem 1rem; background: #161B22; }',
        '.code-card pre { margin: 0; padding: 1rem; overflow-x: auto; tab-size: 2; font-size: 0.875rem; line-height: 1.65; color: #E2E8F0; }',
      ],
      previewTitle: 'Readable Mobile-Safe Code Card',
      previewLines: [
        'Copy button sits neatly inside header bar without overlapping code',
        'Horizontal scroll stays strictly inside <pre> on 320px phones',
      ],
      previewAccent: 'Set tab-size: 2 and overflow-x: auto on <pre> for compact readable code blocks.',
      caption: 'Figure 4.42: Production documentation code block architecture and Copy UX.',
    },
  }),
  makeWebSlide({
    code: '4.43',
    title: 'Interactive UI Polish: Smooth Accordions, Tab Indicators & Active Pill Sliders',
    body: [
      'Delightful micro-animations make web apps feel responsive and cohesive without feeling noisy. Combine three subtle UI finishes: **1)** Smooth `0fr -> 1fr` accordion height reveals, **2)** Rotating chevron icons (`details[open] .chev { rotate: 180deg; }`), and **3)** CSS View Transitions or sliding underline bars between active tabs!',
      'Keep every single motion fast (**`180ms–240ms`**), smooth (`cubic-bezier(0.2, 0.8, 0.2, 1)`), and completely optional (`prefers-reduced-motion: no-preference`).',
    ],
    bullets: [
      'Zero-Height-Jump Accordions: Rotate `.chev` smoothly (`transition: rotate 200ms ease`) alongside `grid-template-rows: 0fr -> 1fr`.',
      'Subtle Press Scale: `.btn:active { scale: 0.98; }` gives tactile physical feedback under thumbs and mouse clicks.',
      'Calm Timing Curve: Avoid cartoon elastic `bounce` curves in serious business, educational, and fintech interfaces.',
    ],
    notes:
      'Think of motion personality like body language: fintech, educational, and healthcare interfaces feel trustworthy when motion is **calm, decisive, and purposeful (`180ms` ease-out)**—save bouncy spring physics solely for playful games or consumer social confetti.',
    visual: {
      kind: 'web-code',
      filename: 'ui-micro-delight.css',
      language: 'CSS3',
      codeLines: [
        'details summary .chev { transition: rotate 200ms cubic-bezier(0.2, 0.8, 0.2, 1); }',
        'details[open] summary .chev { rotate: 180deg; }',
        '.btn:active { scale: 0.98; }',
      ],
      previewTitle: 'Calm Tactile Micro-Motion',
      previewLines: [
        'Chevron rotates smoothly 180deg without snapping',
        'Subtle 0.98 press scale confirms tap immediately',
      ],
      previewAccent: 'Match animation timing (~180ms ease-out) to calm, trustworthy product character.',
      caption: 'Figure 4.43: Tactile button presses and smooth accordion chevron rotation.',
    },
  }),
  makeWebSlide({
    code: '4.44',
    title: 'View Transitions API Overview: Seamless Page & State Morphs in Native CSS',
    body: [
      'Traditionally, morphing smoothly between a catalog grid and a detail page—or sliding an active filter pill cleanly from one tab to another—required heavy React Spring / Framer Motion animation wrappers! Modern browsers now ship the native **CSS View Transitions API**!',
      'Using **`document.startViewTransition(() => ...)`** (or cross-document `@view-transition { navigation: auto; }` across real multi-page `.html` links!), the browser snapshots old & new DOM states and cross-fades or morphs shared **`view-transition-name`** elements automatically!',
    ],
    bullets: [
      'Multi-Page Cross-Fades Without SPAs: Two lines of CSS (`@view-transition { navigation: auto; }`) give plain static HTML pages smooth native transitions!',
      'Shared Element Morphs: Assigning `view-transition-name: hero-card;` on matching elements animates position & size seamlessly across states!',
      'Zero Heavy JS Bundle: Built right into Chrome, Edge, and Safari—gracefully ignored as instant navigation on older engines.',
    ],
    notes:
      'Remember one strict constraint when naming View Transitions: **every visible `view-transition-name` on screen at one time MUST be globally unique!** Assigning the same `view-transition-name: card;` onto 10 cards simultaneously cancels the transition—give each card its own ID (`view-transition-name: card-01;`)!',
    visual: {
      kind: 'web-code',
      filename: 'view-transitions.css',
      language: 'CSS3',
      codeLines: [
        '/* Smooth native cross-fade across separate HTML page navigations! */',
        '@view-transition { navigation: auto; }',
        '::view-transition-old(root), ::view-transition-new(root) {',
        '  animation-duration: 220ms;',
        '}',
        '/* Unique hero morph across pages */',
        '.course-banner-hero { view-transition-name: active-course-hero; }',
      ],
      previewTitle: 'Native Multi-Page App Morphs',
      previewLines: [
        'Plain HTML pages cross-fade like native mobile apps automatically',
        'Shared hero banner smoothly glides into new layout position',
      ],
      previewAccent: 'Always guarantee every active view-transition-name is unique on screen.',
      caption: 'Figure 4.44: Smooth page transitions natively via CSS @view-transition.',
    },
  }),
  makeWebSlide({
    code: '4.45',
    title: 'Print & PDF Certificate Engineering: High-Resolution Layouts via HTML + CSS',
    body: [
      'Students love downloading verifiable completion certificates, tuition receipts, and course syllabi! While dynamic JS libraries can build PDFs programmatically, **HTML5 + `@media print` CSS** remains one of the sharpest ways to typeset clean documents for `Save as PDF`.',
      'Configure `@page { size: A4 landscape; margin: 0; }` for crisp edge-to-edge landscape certificates, lock **`print-color-adjust: exact;`** so Intech Green banners print richly instead of getting stripped white, and set crisp `rem`/`pt` typography!',
    ],
    bullets: [
      '`print-color-adjust: exact;` (plus `-webkit-print-color-adjust: exact;`): Mandatory so browsers preserve badge fills and brand stripes when printing!',
      '`@page { size: A4 landscape; }`: Hints default paper orientation automatically in Chrome print dialog!',
      'Prevent Multi-Page Bleed: Set `min-height: 100%; break-inside: avoid;` inside a dedicated print-ready frame.',
    ],
    notes:
      'Always test your printable certificate/invoice sheet by clicking Print -> *Save as PDF* AND unchecking/checking *"Background graphics"* in Chrome! Adding `print-color-adjust: exact` preserves critical Intech brand accents reliably across modern print engines.',
    visual: {
      kind: 'web-code',
      filename: 'certificate-print.css',
      language: 'CSS3',
      codeLines: [
        '@page { size: A4 landscape; margin: 1cm; }',
        '@media print {',
        '  .certificate-frame {',
        '    print-color-adjust: exact; -webkit-print-color-adjust: exact;',
        '    break-inside: avoid; border: 6px double #1B5E20; background: #FAFCFB;',
        '  }',
        '}',
      ],
      previewTitle: 'Print-Ready Verified Certificate',
      previewLines: [
        'Prints crisp A4 landscape with Intech Green double border preserved',
        'Zero clipped text across page boundaries',
      ],
      previewAccent: 'Always declare print-color-adjust: exact on colored print certificates & badges.',
      caption: 'Figure 4.45: Typesetting A4 landscape certificates cleanly with @page and @media print.',
    },
  }),
  makeWebSlide({
    code: '4.46',
    title: 'CSS Custom Cursors, Pointer Events & Drag/Interactive Affordance Polish',
    body: [
      'Small cursor and pointer CSS properties clarify *what is interactive* and *what ignores clicks*: use `cursor: pointer` on clickable buttons/labels, `cursor: grab` / `grabbing` on draggable sliders, and **`pointer-events: none;`** on decorative shimmer overlays or tooltips so clicks pass straight through cleanly to buttons underneath!',
      'Caution on `pointer-events: none;`: NEVER put `pointer-events: none` on a button expecting it to act "disabled"—keyboard `Tab` + `Enter` STILL fires disabled-looking buttons unless you use the real HTML **`disabled`** attribute!',
    ],
    bullets: [
      '`pointer-events: none;` Best Use: Decorative ambient radial glows (`::before`), confetti layers, or SVG watermarks sitting visually over interactive cards!',
      'Real `disabled` vs Fake Class: Always use `<button disabled>` (or `aria-disabled="true"` when keeping focusable with tooltip explanation).',
      'Label Pointer: `label:has(input[type="checkbox"]), label:has(input[type="radio"]) { cursor: pointer; }` signals entire row is clickable!',
    ],
    notes:
      'Think about how often decorative gradient orbs (`<div class="hero-glow">`) accidentally sit over top of a button with `z-index: 1`, swallowing user clicks silently! Adding **`pointer-events: none;`** onto ALL purely decorative overlays prevents invisible click-blocking bugs permanently.',
    visual: {
      kind: 'web-code',
      filename: 'pointer-affordance.css',
      language: 'CSS3',
      codeLines: [
        '/* Decorative overlays MUST let clicks pass straight through! */',
        '.ambient-glow, .card-watermark { pointer-events: none; }',
        '/* Whole radio/checkbox label clearly signals clickable cursor */',
        'label:has(> input:is([type="checkbox"], [type="radio"])) { cursor: pointer; }',
      ],
      previewTitle: 'Click-Through Safe Overlays',
      previewLines: [
        'Decorative glows never block buttons sitting beneath them',
        'Whole option labels indicate clickable pointer clearly',
      ],
      previewAccent: 'Always set pointer-events: none on purely decorative overlaid graphics.',
      caption: 'Figure 4.46: Preventing click-blocking decorative overlays with pointer-events: none.',
    },
  }),
  makeWebSlide({
    code: '4.47',
    title: 'Responsive Video Embeds, Custom Posters & Bandwidth-Smart Motion',
    body: [
      'Full-bleed looping hero background videos look dramatic—yet blindly dropping a `15MB` auto-playing `.mp4` kills mobile cellular data plans in seconds! Engineer motion media thoughtfully: keep looping background `<video>` tiny (`< 1.5MB`, stripped audio track, `autoplay muted loop playsinline`), provide a crisp `poster` JPEG/WebP, and **pause/swap to static poster under `prefers-reduced-motion` or `prefers-reduced-data`**!',
      'For YouTube course embeds (`<iframe>`), lazy-load via a crisp thumbnail preview card (**YouTube Facade Pattern**)—saving `~900KB` of YouTube scripts until the user actually clicks Play!',
    ],
    bullets: [
      'Mandatory Mobile Autoplay Trio: `autoplay muted loop playsinline` (`playsinline` stops iPhone Safari from hijacking video fullscreen!).',
      'YouTube Facade Win: Rendering a static thumbnail + Play button cuts `LCP` & `INP` massively across pages with 3+ videos.',
      'Consistent `16:9` Framing: `.video-box { width: 100%; aspect-ratio: 16 / 9; border-radius: 1rem; overflow: hidden; }`.',
    ],
    notes:
      'Remember that **`playsinline`** attribute! Without `playsinline`, muted background hero `<video autoplay loop>` refuses to auto-play silently on iOS or launches fullscreen players awkwardly.\n\nAnd never ship audio-on autoplay videos—modern browsers block unmuted autoplay immediately anyway.',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'Data-Smart Motion & Video Embedding Rules',
      outputBadge: 'Media Perf',
      dialogFields: [
        { label: 'Looping Hero Video', value: 'autoplay muted loop playsinline (< 1.5MB, no audio track)' },
        { label: 'Reduced Motion Guard', value: 'Show static poster or pause playback cleanly' },
        { label: 'YouTube Embeds', value: 'Lazy thumbnail Facade saves ~900KB per player on load' },
        { label: 'Container Framing', value: 'aspect-ratio: 16 / 9; width: 100%; object-fit: cover;' },
      ],
      caption: 'Figure 4.47: Bandwidth-conscious background videos and fast YouTube Facades.',
    },
  }),
  makeWebSlide({
    code: '4.48',
    title: 'Styling Interactive States cleanly: Drag-and-Drop, Dropzones & Focus-Within',
    body: [
      'File uploaders, multi-select filter groups, and search bars feel vastly clearer when the **entire parent wrapper** reacts dynamically to what’s happening inside! Using **`:focus-within`** and **`:has()`**, pure CSS paints sleek glowing rings around composite search inputs (`[🔍] [Search courses...] [Clear]`) seamlessly!',
      'For file dropzones (`<label class="dropzone">`), pair dashed Intech borders with `:hover`, `:focus-within` (when the hidden `<input type="file">` inside gets `Tab` focused!), and a clear `.is-dragover` border bloom!',
    ],
    bullets: [
      'Composite Search Bar: Put `border` and `:focus-within { border-color: #2E7D32; box-shadow: 0 0 0 3px rgba(46,125,50,0.18); }` on `.search-shell`, and strip inner input outline (`outline: none;` ONLY because `.search-shell` draws the visible focus halo cleanly!).',
      'Dropzone Focus Parity: Wrapping `<input type="file" class="sr-only">` inside `.dropzone:focus-within` highlights the dropbox cleanly for keyboard users!',
      'Clearable Search Icon: Show `[Clear]` button ONLY when input isn’t empty via `.search-shell:has(input:not(:placeholder-shown)) .clear-btn { display: inline-flex; }`!',
    ],
    notes:
      'Look at that **`.search-shell:has(input:not(:placeholder-shown))`** trick—using `placeholder=" "` (one single space) or normal placeholder text lets CSS detect *whether the user typed text inside the input* and reveal the `[Clear ×]` button or floating label cleanly with zero JS state!',
    visual: {
      kind: 'web-code',
      filename: 'composite-search.css',
      language: 'CSS3',
      codeLines: [
        '.search-shell {',
        '  display: flex; align-items: center; gap: 0.5rem;',
        '  border: 1.5px solid #CBD5E1; border-radius: 0.75rem; padding: 0.35rem 0.75rem;',
        '}',
        '.search-shell:focus-within { border-color: #2E7D32; outline: 2px solid #C8E6C9; }',
        '.search-shell .clear-btn { display: none; }',
        '.search-shell:has(input:not(:placeholder-shown)) .clear-btn { display: inline-flex; }',
      ],
      previewTitle: 'Smart Composite Search Wrapper',
      previewLines: [
        'Entire search pill glows Intech green when inner input receives focus',
        'Clear button automatically reveals only when query text exists',
      ],
      previewAccent: 'Only hide inner <input> outline when its parent :focus-within draws a clear halo.',
      caption: 'Figure 4.48: Composite input shells powered by :focus-within and :has().',
    },
  }),
  makeWebSlide({
    code: '4.49',
    title: 'Floating Labels Pattern Done Right (Using :placeholder-shown Cleanly)',
    body: [
      'Material Design popularized **Floating Labels**—where a field’s prompt rests neatly inside the input until clicked/filled, then glides smoothly up onto the top border! Many naive tutorials build floating labels using invalid missing `<label>` tags or buggy JS `onChange` checks.',
      'Build rock-solid accessible floating labels cleanly using real `<input placeholder=" ">` + `<label>` + **`:focus`** + **`:not(:placeholder-shown)`** (so filled inputs keep the label floated cleanly upward after losing focus!)—ensuring ZERO overlap ever!',
    ],
    bullets: [
      'Mandatory Single Space Placeholder: `<input placeholder=" " id="email">` keeps native browser placeholder hidden while unlocking CSS `:placeholder-shown` detection!',
      'DOM Order: Place `<input>` directly BEFORE `<label>` inside `.float-field` so CSS `input:focus + label, input:not(:placeholder-shown) + label` targets `<label>` cleanly!',
      'Opaque Label Notch: Give floated label `background: var(--bg-surface); padding-inline: 0.35rem;` so top border doesn’t slice behind words.',
    ],
    notes:
      'Think carefully about when to use standard **Top-Stacked Labels** (`<label>` always sitting cleanly above `<input>`) vs **Floating Labels**: for complex multi-field admissions forms and high-accessibility workflows, **clear static Top-Stacked Labels almost always convert faster and read clearer**!\n\nUse Floating Labels cleanly when tight vertical density matters—always paired with solid opacity and crisp contrast.',
    visual: {
      kind: 'web-code',
      filename: 'floating-label.css',
      language: 'CSS3',
      codeLines: [
        '.float-field { position: relative; }',
        '.float-field label { position: absolute; left: 0.875rem; top: 50%; translate: 0 -50%; transition: 160ms ease; pointer-events: none; }',
        '.float-field input:is(:focus, :not(:placeholder-shown)) + label {',
        '  top: 0; font-size: 0.75rem; color: #1B5E20; background: #FFFFFF; padding-inline: 0.3rem;',
        '}',
      ],
      previewTitle: 'Zero-JS Floating Field Label',
      previewLines: [
        'Label glides cleanly to top border on focus or whenever input holds value',
        'Real <label for> preserves 100% screen-reader association',
      ],
      previewAccent: 'Put placeholder=" " on <input> and keep <label> immediately after it in DOM.',
      caption: 'Figure 4.49: Pure-CSS accessible floating labels via :placeholder-shown.',
    },
  }),
  makeWebSlide({
    code: '4.50',
    title: 'CSS Custom Scroll Snap Galleries + Arrow Navigation Integration',
    body: [
      'In Module III we built mobile horizontal swipe rails (`scroll-snap-type: x mandatory`); now elevate them to polished desktop-ready **Hero Testimonial & Portfolio Carousels**! Remember mouse users on desktop Windows/Linux laptops struggle swiping horizontally unless they have crisp clickable **Prev / Next buttons** and subtle **active pagination dots**.',
      'Combine native CSS `scroll-snap` + `scroll-behavior: smooth;` with minimal JS (`track.scrollBy({ left: cardWidth, behavior: "smooth" })`)—getting buttery native swipe physics on phones AND crisp click navigation on desktop!',
    ],
    bullets: [
      'Keyboard Accessible Track: Give `.carousel` `aria-roledescription="carousel"`, clean Prev/Next `<button aria-label="Previous testimonial">`, and clear focusable controls!',
      'Hide Clunky Scrollbars Responsibly: When visible Prev/Next buttons exist alongside peeking cards (`82%`), hiding horizontal scrollbar bars (`scrollbar-width: none`) keeps UI sleek—ONLY if buttons remain usable!',
      'Smooth Snap Guard: Respect `prefers-reduced-motion` (`behavior: "auto"`).',
    ],
    notes:
      'Think how clean hybrid CSS `scroll-snap` + native `scrollBy()` is compared to installing a bulky 60KB legacy slider plugin: native touch momentum, crisp screen-reader links, zero cloned ghost DOM slides breaking IDs, and smooth desktop Prev/Next clicks in 15 lines total!',
    visual: {
      kind: 'web-code',
      filename: 'snap-carousel-pro.css',
      language: 'CSS3',
      codeLines: [
        '.testimonial-track {',
        '  display: grid; grid-auto-flow: column; grid-auto-columns: min(85%, 24rem); gap: 1.25rem;',
        '  overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none;',
        '}',
        '.testimonial-track > article { scroll-snap-align: start; }',
        '@media (prefers-reduced-motion: no-preference) { .testimonial-track { scroll-behavior: smooth; } }',
      ],
      previewTitle: 'Hybrid Native Swipe + Button Carousel',
      previewLines: [
        'Native touch physics on phones; button scrollBy() glides cleanly on desktop',
        'Zero external carousel library bundle or duplicate DOM slides',
      ],
      previewAccent: 'Pair hidden scrollbars ONLY alongside visible keyboard-accessible Prev/Next buttons.',
      caption: 'Figure 4.50: Production scroll-snap carousel combining touch physics & button controls.',
    },
  }),
  makeWebSlide({
    code: '4.51',
    title: 'Visual Hierarchy & Anti-Slop Design Judgment: What Separates Amateur vs Senior UI',
    body: [
      'Mastering HTML5 syntax and CSS3 properties gives you the tools—**Visual Design Judgment** turns tools into calm, credible products people trust with their money and education! Spot five visual habits that instantly signal amateur "AI-slop" templates vs disciplined senior frontend craft:',
      '1) **Zero Excessive Pill Spam**: Save rounded pill chips strictly for interactive filters/status tags—never wrap every label inside glowing pastel bubbles! 2) **Calm 60-30-10 Palette Discipline**: Let 90% of the canvas stay clean white/slate/charcoal so Intech Green CTAs pop unmistakably. 3) **Crisp Borders Over Heavy Shadows**. 4) **Generous Air & Consistent Alignment**. 5) **Honest Real Copy**!',
    ],
    bullets: [
      'Max 1 Primary CTA Per Viewport Band: Don’t paint 6 buttons bright green on one screen—demote secondary options to crisp outline/ghost!',
      'Consistent Border Radius Family: Pick one cohesive scale (`8px` inputs/buttons, `16px` cards, `20px` modals) across the whole app.',
      'Real Typography Contrast: Pair bold clear headings (`700/800`) with calm readable body ink (`#334155` light / `#CBD5E1` dark).',
    ],
    notes:
      'Next time you build a dashboard or landing page, zoom out to `75%` and squint slightly! Does your eye jump immediately to the main headline and ONE clear green primary CTA—or do 18 bright badges, glowing neon shadows, and clashing cards scream for attention equally?\n\nRestraint and clear focal hierarchy win every time.',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'Senior Visual Polish Audit Checklist',
      outputBadge: 'Craft Judgment',
      dialogFields: [
        { label: 'Palette Discipline', value: '60% calm canvas + 30% cards + 10% Intech green CTA' },
        { label: 'Zero Pill Clutter', value: 'Plain uppercase eyebrows & crisp tabular badges over blobs' },
        { label: 'Border vs Shadow', value: 'Crisp 1px structural borders + whisper-soft shadows' },
        { label: 'Focal Clarity', value: '1 dominant primary button per card/hero band' },
      ],
      caption: 'Figure 4.51: Disciplined visual hierarchy, restraint, and anti-clutter UI craft.',
    },
  }),
  makeWebSlide({
    code: '4.52',
    title: 'Responsive Icon & Illustration Alignment: Optical Sizing, Stroke Weights & Ratios',
    body: [
      'Notice why mismatched icon packs make polished UIs look slightly "off": mixing thin `1px`-stroke Feather arrows beside chunky filled FontAwesome locks creates jarring visual imbalance! Standardize one consistent vector icon set (`Lucide` / `Heroicons` at consistent `1.75–2px` stroke) scaled proportionally in **`em`** (`1.125em`).',
      'Also apply **Optical Alignment** whenever circular badges or Play triangles look mathematically centered yet visually skewed: nudging a Play `▶` triangle **`2px` right (`translateX(2px)`)** balances its wide left edge inside a circular button cleanly!',
    ],
    bullets: [
      'Consistent Icon Stroke: Never mix `1px` thin icons with chunky `3px` solid glyphs inside the same toolbar!',
      'Optical Play Triangle Center: Shift right-pointing Play icons `~8%` right inside circle avatars for true visual balance.',
      'SVG `vector-effect: non-scaling-stroke;`: Keeps stroke line thickness razor sharp even if an SVG diagram resizes across containers!',
    ],
    notes:
      'Try zooming into your SVG Play button (`▶`) inside a circle! Mathematically centering its bounding box puts the heavy flat left base closer to center and leaves empty space on the pointy right tip—moving it **`translateX(1.5px)`** fixes the illusion immediately!',
    visual: {
      kind: 'web-code',
      filename: 'optical-icons.css',
      language: 'CSS3',
      codeLines: [
        '.ui-icon { width: 1.125em; height: 1.125em; flex-shrink: 0; stroke-width: 2; }',
        '.play-circle svg { translate: 1.5px 0; } /* Optical center for right-pointing triangle! */',
        '.diagram-path { vector-effect: non-scaling-stroke; }',
      ],
      previewTitle: 'Optical Icon Harmony',
      previewLines: [
        'Consistent 2px stroke weight across every toolbar control',
        'Play triangle sits optically centered inside circular trigger',
      ],
      previewAccent: 'Use non-scaling-stroke on scalable SVG diagrams to keep hairlines crisp.',
      caption: 'Figure 4.52: Consistent SVG stroke harmony and optical triangle centering.',
    },
  }),
  makeWebSlide({
    code: '4.53',
    title: 'CSS Anchor Positioning & Popover Upgrade: Menus That Never Clip Off-Screen',
    body: [
      'Let us unite two cutting-edge HTML5 + CSS3 APIs we previewed earlier: **`[popover]`** (Top-Layer zero-JS light-dismiss panel) paired with **CSS Anchor Positioning (`anchor-name` / `position-anchor` / `position-try-fallbacks`)**!',
      'With CSS Anchor Positioning, a dropdown attached to a button near the bottom of the screen automatically flips upward (`flip-block`) cleanly if space below runs out—with **zero JavaScript bounding-box math**!',
    ],
    bullets: [
      '`anchor-name: --menu-btn;`: Registers any trigger button cleanly as a named anchor.',
      '`position-anchor: --menu-btn; top: anchor(bottom); left: anchor(left);`: Glues the `[popover]` directly beneath the trigger anywhere on screen!',
      '`position-try-fallbacks: flip-block, flip-inline;`: Automatically flips menus upward or leftward if touching viewport boundaries!',
    ],
    notes:
      'Think of how fragile old JavaScript dropdown menus used to be inside overflow-hidden tables or bottom rows! Combining HTML `[popover]` + CSS Anchor Positioning gives you native Top-Layer immunity AND automatic screen-edge flipping cleanly in CSS.',
    visual: {
      kind: 'web-code',
      filename: 'anchor-popover.css',
      language: 'CSS3',
      codeLines: [
        '.actions-trigger { anchor-name: --row-actions; }',
        '.actions-popover {',
        '  position: fixed; position-anchor: --row-actions;',
        '  top: calc(anchor(bottom) + 6px); justify-self: anchor-center;',
        '  position-try-fallbacks: flip-block, flip-inline;',
        '}',
      ],
      previewTitle: 'Self-Flipping Top-Layer Menu',
      previewLines: [
        'Tethers cleanly to trigger button even from inside overflow tables',
        'Automatically flips upward near bottom viewport edge',
      ],
      previewAccent: 'Combine native [popover] with position-try-fallbacks for unbreakable menus.',
      caption: 'Figure 4.53: Tethering Top-Layer popovers cleanly with CSS Anchor Positioning.',
    },
  }),
  makeWebSlide({
    code: '4.54',
    title: 'Interactive CSS Counters + State: Building Pure-CSS Step Wizards & Badges',
    body: [
      'Multi-step enrollment forms and onboarding wizards look much clearer when users see **Step 1 -> Step 2 (Active) -> Step 3** progress cleanly across the top! Combining semantic `<ol>` + CSS Counters + Flexbox `flex: 1` connector lines (`::after`) + `aria-current="step"` creates a sleek responsive stepper in ~25 lines of CSS.',
      'Even on narrow `360px` phones, keep numbers crisp inside `2rem` badges while collapsing verbose labels (`1 / 3`) cleanly below `480px` so steps never crowd vertically!',
    ],
    bullets: [
      'Semantic Progress Contract: Put `aria-current="step"` directly on the active `<li>` step so screen readers announce *"Step 2, Personal Info, current step"*!',
      'Completed Preceding Steps Selector: Highlight ALL steps *before* the active step green automatically via `.stepper li:has(~ li[aria-current="step"])`!',
      'Responsive Step Text: Keep step labels short (1–2 words: *"Account"*, *"Track"*, *"Confirm"*).',
    ],
    notes:
      'Look at that **`:has(~ li[aria-current="step"])`** sibling trick again! Normally CSS only styles elements *after* a marker (`~`). Wrapping `~` inside `:has()` lets you style every **completed previous step BEFORE the current active step** green automatically—without adding `.is-done` classes manually!',
    visual: {
      kind: 'web-code',
      filename: 'aria-stepper.css',
      language: 'CSS3',
      codeLines: [
        '.stepper { display: flex; align-items: center; gap: 0.75rem; counter-reset: step; }',
        '.stepper li { counter-increment: step; display: flex; align-items: center; gap: 0.5rem; }',
        '/* Style active step AND all preceding completed steps cleanly! */',
        '.stepper li[aria-current="step"],',
        '.stepper li:has(~ li[aria-current="step"]) { color: #1B5E20; font-weight: 700; }',
      ],
      previewTitle: 'Smart Stepper Progress',
      previewLines: [
        'All steps prior to aria-current="step" highlight completed automatically',
        'Accessible semantic <ol> announces step progress natively',
      ],
      previewAccent: 'Pair :has(~ [aria-current="step"]) to auto-style completed earlier steps.',
      caption: 'Figure 4.54: Semantic progress steppers driven by aria-current="step" and :has().',
    },
  }),
  makeWebSlide({
    code: '4.55',
    title: 'Internationalization & Localization CSS Polish: Fonts, Quotes & Number Safety',
    body: [
      'Global academies and SaaS platforms welcome learners from Nigeria, Kenya, UK, France, Brazil, and Saudi Arabia! Beyond logical properties (`margin-inline`, `inset-inline-start`), polish three quiet localization details: **longer translated buttons**, **locale quotation marks (`<q>`)**, and **non-breaking currency spaces**.',
      'German, Spanish, and French UI phrases typically run **25–40% longer** than English (*"Save"* -> *"Enregistrer"*!). Designing buttons with `min-width` + flexible wrapping instead of tight fixed `width: 90px` keeps localized UIs intact everywhere!',
    ],
    bullets: [
      'Flexible Button Widths: Never set fixed `width: 110px;` on text buttons—use `min-width: 6.5rem; width: fit-content; padding-inline: 1.25rem;`.',
      'Locale Quotes: `<q>` automatically switches from `"..."` in `lang="en"` to `« ... »` in `lang="fr"` and `„ ... “` in `lang="de"`!',
      'Multi-Script Font Fallback: Pair clean system fallbacks (`sans-serif`) so accented Igbo/Yoruba/French glyphs (`ẹ`, `ọ`, `ṣ`, `é`) never fall back to jarring mismatched Times New Roman boxes!',
    ],
    notes:
      'Test your webfont specifically with Yoruba/Igbo diacritics (**`ẹ`, `ọ`, `ṣ`, `á`, `à`, `ṅ`**) and Naira (**`₦`**) if serving Nigerian audiences! Many stylish decorative display fonts omit African Latin Extended-B glyphs (`ẹ`, `ọ`, `₦`), causing ugly mismatched system Arial letters mid-word.\n\n**Plus Jakarta Sans**, **Inter**, and **Noto Sans** handle `₦` and Yoruba/Igbo tone marks cleanly!',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'Localization & Diacritic Safety Checklist',
      outputBadge: 'Global Ready',
      dialogFields: [
        { label: 'Font Glyph Coverage', value: 'Test ₦, ẹ, ọ, ṣ, é, ü inside chosen WOFF2 font!' },
        { label: 'Button Flexibility', value: 'Use min-width + fit-content (survives +40% longer words)' },
        { label: 'HTML <q> Quotes', value: 'Auto-adapts quotation punctuation to <html lang>' },
        { label: 'Logical Layout', value: 'padding-inline, inset-inline, text-align: start' },
      ],
      caption: 'Figure 4.55: Font diacritic coverage, flexible buttons, and global localization polish.',
    },
  }),
  makeWebSlide({
    code: '4.56',
    title: 'CSS Performance & Architecture Audit: Refactoring Messy Legacy Stylesheets',
    body: [
      'Every developer eventually inherits a tangled 3,000-line `style.css` packed with `!important`, unused dead rules, duplicate hex codes, and brittle `#id .wrap > div` overrides. How do you refactor legacy CSS **safely without breaking live customer pages**?',
      'Follow a calm 4-stage **Strangler Fig Refactor**: **1)** Run Chrome Coverage to prune dead unused CSS; **2)** Extract repeated colors/fonts into `:root` tokens; **3)** Wrap legacy CSS inside **`@layer legacy`** so new clean components win effortlessly without `!important`; **4)** Migrate page-by-page!',
    ],
    bullets: [
      'Stage 1 — Coverage Audit: Identify 40–60% dead orphaned CSS safely using DevTools Coverage + codebase `grep`.',
      'Stage 2 — Layer Sandbox: `@import "legacy.css" layer(legacy);` instantly demotes old spaghetti below `@layer components`!',
      'Stage 3 — Token Consolidation: Replace 19 slight green shades (`#2d7a31`, `#2E7D32`, `#2a782f`) with one clean `--brand-primary`.',
    ],
    notes:
      'Think how painless `@layer legacy` makes real-world modernization! Instead of deleting `legacy.css` overnight and causing panic regressions, placing legacy rules in the lowest-priority `@layer legacy` lets every modern refactored component override cleanly with flat `(0, 1, 0)` classes.',
    visual: {
      kind: 'web-code',
      filename: 'strangler-refactor.css',
      language: 'CSS3',
      codeLines: [
        '/* Lowest layer = old legacy styles; highest = clean modern design system! */',
        '@layer legacy, reset, tokens, components, utilities;',
        '@import "old-theme.css" layer(legacy);',
        '@layer components {',
        '  /* Flat single-class rules cleanly beat #id rules trapped inside legacy! */',
        '  .new-card { background: var(--bg-surface); border-radius: 1rem; }',
        '}',
      ],
      previewTitle: 'Safe Zero-Downtime CSS Migration',
      previewLines: [
        'Legacy #id overrides inside @layer legacy stay subordinated cleanly',
        'Modern components migrate one section at a time safely',
      ],
      previewAccent: 'Use @layer legacy to tame old stylesheets without touching legacy HTML first.',
      caption: 'Figure 4.56: Refactoring legacy CSS safely via Cascade Layers.',
    },
  }),
  makeWebSlide({
    code: '4.57',
    title: 'HTML5 + CSS3 Master Architecture: End-to-End Component Design Checklist',
    body: [
      'Whenever building a brand-new reusable UI component (Accordion, Pricing Card, Modal, Navbar, Data Table, Form Input), walk through this rapid **5-Question Architecture Filter** before finishing:',
      '**1) Semantics**: Did I use the right native HTML5 element first? **2) Accessibility**: Does it work 100% via `Tab`/`Enter`/`Esc` with `>= 4.5:1` contrast & clear Accessible Name? **3) Responsiveness**: Does it thrive from `320px` -> `1920px` + `200%` zoom (or inside `@container`)? **4) Performance**: Zero reflow traps & fast assets? **5) Dark/Reduced Motion**: Clean in Dark Mode & `prefers-reduced-motion`?',
    ],
    bullets: [
      'Passes All 5 -> Ready for Production & Reuse Across Any Project.',
      'Fails Question 1/2 -> Refactor `<div onClick>` -> `<button>` / `<a href>` immediately before shipping!',
      'Fails Question 3 -> Add `min-width: 0`, `clamp()`, or `@container` queries cleanly.',
    ],
    notes:
      'Internalizing these five quick questions builds true engineering craftsmanship: over time, writing `<button type="button">`, adding `:focus-visible`, pairing `minmax(0, 1fr)`, and wrapping animations in `prefers-reduced-motion` becomes automatic reflex!',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'The 5-Gate Master Component Checklist',
      outputBadge: 'Production Grade',
      dialogFields: [
        { label: '1. Semantic HTML5', value: 'Right native tag (<button>, <a href>, <dialog>, <details>)' },
        { label: '2. Full Accessibility', value: 'Keyboard Tab/Esc, 4.5:1 contrast, ARIA state & name' },
        { label: '3. Elastic Responsiveness', value: '320px-1920px, 200% zoom, @container, min-width: 0' },
        { label: '4-5. Perf & User Prefs', value: 'GPU transform/opacity, Dark Mode & reduced-motion' },
      ],
      caption: 'Figure 4.57: Five-gate engineering checklist for production HTML5/CSS3 components.',
    },
  }),
  makeWebSlide({
    code: '4.58',
    title: 'Portfolio Capstone Spec 1: Responsive SaaS / Academy Landing Page',
    body: [
      'Now apply all 4 modules to real portfolio-grade builds! **Capstone Project 1** challenges you to build a complete, pixel-crisp **Tech Academy or SaaS Marketing Site** (`intech.org.ng` style) from pure HTML5 + CSS3 (with tiny optional toggle JS for mobile drawer & Dark Mode).',
      'Include: **1)** Skip link + sticky frosted `<header>` (`1fr auto 1fr`), **2)** Split hero (`1.1fr 0.9fr` + fluid `clamp()` H1 + `fetchpriority="high"` `<picture>`), **3)** Trust KPI strip (`2×2 -> 4×1`), **4)** `auto-fit` Course Gallery using `subgrid` aligned CTAs, **5)** Scroll-snap Testimonial Rail, **6)** Native `<details>` FAQ, and **7)** Complete OpenGraph/JSON-LD `<head>`!',
    ],
    bullets: [
      'Target Lighthouse Scores: `>= 95` Performance, `100` Accessibility, `100` Best Practices, `100` SEO.',
      'Responsive Verification: Capture & inspect screenshots at `375px` mobile, `768px` tablet, `1280px` Light, and `1280px` Dark Mode.',
      'Bonus Polish: Add `@media print` syllabus support and deploy live to custom HTTPS domain!',
    ],
    notes:
      'Think of what putting a verified **100/100 Lighthouse Accessibility & SEO** live deployed site into your portfolio signals to hiring managers or freelance clients: zero bloated templates, crystal-clear semantic HTML, responsive Subgrid cards, Dark Mode, and real speed!',
    visual: {
      kind: 'web-dom',
      rootLabel: 'Capstone 1: Production Academy Landing Page',
      nodes: [
        { tag: '<head> SEO + Tokens + Fonts', depth: 0, note: 'OG cards, JSON-LD Course, preconnect, Dark Mode init' },
        { tag: '<header> Sticky Frosted Bar', depth: 0, note: 'Skip link + 1fr auto 1fr Grid + mobile drawer' },
        { tag: '<main> 5 Structured Bands', depth: 0, note: 'Hero + 2x2 KPIs + Subgrid Courses + Snap Testimonials + FAQ' },
        { tag: '<footer> Brand + Legal Strip', depth: 0, note: '4-column responsive grid + <address>' },
      ],
      caption: 'Figure 4.58: Full-stack HTML5 + CSS3 architecture for Capstone Project 1.',
    },
  }),
  makeWebSlide({
    code: '4.59',
    title: 'Portfolio Capstone Spec 2: Accessible Dashboard & Verified Certificate Portal',
    body: [
      '**Capstone Project 2** shifts from marketing landing pages to stateful **Web Application UI Craft**: build a responsive **Student Analytics Dashboard & Printable Certificate Portal**!',
      'Architect: **1)** Full-viewport `100dvh` App Shell (`grid-template-rows: auto minmax(0, 1fr)`), **2)** Sticky collapsible left sidebar (`260px -> 72px` mini rail or mobile drawer), **3)** Sticky Freeze-Pane Student Ledger `<table>`, **4)** Pure-CSS Progress Rings (`conic-gradient` + `@property`) & Bar Meters, **5)** Native `<dialog>` Certificate Modal, and **6)** Print-ready A4 landscape `@media print` stylesheet!',
    ],
    bullets: [
      'Numeric Precision: Every metric, score, and date formatted cleanly via `font-variant-numeric: tabular-nums;`.',
      'Keyboard-First Workspace: Escape closes certificate modal & restores trigger focus cleanly; `scroll-padding-top` protects headers.',
      'Zero Horizontal App Wobble: `minmax(0, 1fr)` tracks keep long tables scrolling strictly inside `.table-scroll`.',
    ],
    notes:
      'Notice how complementary **Capstone 1 (Marketing Landing)** and **Capstone 2 (SaaS Dashboard + Print Certificate)** are together: showcasing both proves you can craft high-converting public websites AND complex everyday web application interfaces cleanly!',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'Capstone 2: Dashboard + Print Certificate Architecture',
      outputBadge: 'App Shell',
      dialogFields: [
        { label: 'App Workspace', value: '100dvh Grid + independent sidebar & main scroll' },
        { label: 'Data & Gauges', value: 'Conic progress donut + Freeze-Pane sticky table' },
        { label: 'Modals & Print', value: 'Native <dialog> + A4 landscape print-color-adjust' },
        { label: 'Multi-Theme Ready', value: 'Light + Dark tokens + Forced-Colors border safety' },
      ],
      caption: 'Figure 4.59: Architecture spec for Capstone 2 Dashboard & Certificate Portal.',
    },
  }),
  makeWebSlide({
    code: '4.60',
    title: 'Interactive CSS Animation Workshop: Polishing a Multi-State Notification Toast',
    body: [
      'Let us combine `@starting-style`, `popover="manual"`, `translate`, `opacity`, `prefers-reduced-motion`, and `aria-live="polite"` into one sleek **Production Notification Toast**!',
      'Notice the subtle UX craftsmanship: slide smoothly up from bottom-end (`translate: 0 16px -> 0 0`), pause auto-dismiss timers while hovered (`:hover`), maintain `>= 7:1` Dark/Light contrast, and give users an explicit `44×44px` Dismiss `×` button (`aria-label="Dismiss notification"`).',
    ],
    bullets: [
      'Top-Layer Immunity: Using `[popover="manual"]` prevents any modal or overflow container from covering your toast!',
      'Non-Intrusive Corner: `inset: auto 1.25rem 1.25rem auto;` pins cleanly bottom-right on desktop (`margin-inline: auto` bottom-center on small mobile!).',
      'Reduced-Motion Safe: Gently fades `opacity` only without jumping vertically when `prefers-reduced-motion: reduce` is enabled.',
    ],
    notes:
      'Never let critical error messages vanish automatically after 3 seconds before slow readers finish reading them! Keep success confirmations (`"Saved!"`) polite and brief, while letting error alerts remain visible until corrected or manually dismissed.',
    visual: {
      kind: 'web-code',
      filename: 'toast-popover.css',
      language: 'CSS3',
      codeLines: [
        '.toast[popover] {',
        '  position: fixed; inset: auto 1.25rem 1.25rem auto; margin: 0;',
        '  background: #0F172A; color: #F8FAFC; border-inline-start: 4px solid #66BB6A;',
        '  padding: 0.875rem 1rem; border-radius: 0.75rem;',
        '  opacity: 1; translate: 0 0; transition: opacity 200ms, translate 220ms ease-out;',
        '}',
        '@starting-style { .toast[popover]:popover-open { opacity: 0; translate: 0 14px; } }',
      ],
      previewTitle: 'Top-Layer Smooth Notification Toast',
      previewLines: [
        'Slides crisply into bottom-right corner above all z-index layers',
        'Crisp #66BB6A Intech stripe + high-contrast text',
      ],
      previewAccent: 'Use role="status" aria-live="polite" on toast containers for screen-reader alerts.',
      caption: 'Figure 4.60: Production notification toast using popover and @starting-style.',
    },
  }),
  makeWebSlide({
    code: '4.61',
    title: 'CSS Container Queries Advanced: Style Queries & Responsive Navigation Morphs',
    body: [
      'Beyond querying `width` inside `@container (width >= 440px)`, modern CSS introduces **Container Style Queries (`@container style(--variant: compact)`)**—allowing components inside a card or sidebar to adapt cleanly based on a single CSS custom property set by any ancestor!',
      'Imagine setting `--card-density: compact;` once on a `.sidebar` parent: every card, badge, and spacing rule nested anywhere inside `.sidebar` automatically tightens padding and switches to compact vertical layout via `@container style(--card-density: compact)`!',
    ],
    bullets: [
      'Automatic Context Adaptation: No need to pass `compact={true}` props down 6 levels of components!',
      'Always Keep Clean Fallbacks: Default component styles cover the standard layout first; style queries progressively compact or accent.',
      'Combines Cleanly With Size Queries: Width queries handle physical column fitting while Style queries handle thematic/density variations.',
    ],
    notes:
      'Think of Container Style Queries as **CSS-native Theme & Density Context**—just like React Context for styling, executed directly inside the browser’s CSS engine with zero JavaScript overhead!',
    visual: {
      kind: 'web-code',
      filename: 'style-queries.css',
      language: 'CSS3',
      codeLines: [
        '.sidebar { --density: compact; }',
        '.course-card { padding: 1.5rem; }',
        '@container style(--density: compact) {',
        '  .course-card { padding: 0.875rem; font-size: 0.9rem; }',
        '  .course-card__summary { display: none; }',
        '}',
      ],
      previewTitle: 'Context-Aware Card Density',
      previewLines: [
        'Setting --density: compact on sidebar compacts nested cards automatically',
        'Zero extra modifier classes needed across inner components',
      ],
      previewAccent: 'Ensure clean default styles work smoothly when style queries are progressively layered.',
      caption: 'Figure 4.61: Adapting component density automatically via Container Style Queries.',
    },
  }),
  makeWebSlide({
    code: '4.62',
    title: 'CSS Custom Properties + JavaScript Bridge: Interactive Dynamic UI Without Inline Bloat',
    body: [
      'Throughout Modules II–IV, notice the cleanest possible partnership between CSS3 and JavaScript: instead of JS calculating 15 messy inline pixels (`el.style.left = ...; el.style.backgroundColor = ...;`), **JS updates ONE semantic `data-*` attribute or `--var` CSS property** (`root.style.setProperty("--progress", pct + "%")`), and CSS orchestrates layout, gradients, transitions, and accessibility cleanly!',
      'Examples we’ve already seen: `--pct` driving `conic-gradient` progress donuts, `--i` driving staggered `@keyframes` entrances, and `data-theme="dark"` retheming hundreds of tokens in 1ms!',
    ],
    bullets: [
      'Spotlight Cursor Glow: Updating `--mx` and `--my` pointer coordinates drives a smooth `radial-gradient` hover spotlight in pure CSS!',
      'Scroll Scrubbing & Interactive Sliders: Range `<input>` writes `--zoom` or `--hue` -> CSS recalculates live preview seamlessly!',
      'Separation of Concerns Preserved: Styling rules stay safely inside `.css` files where media queries and Dark Mode belong.',
    ],
    notes:
      'Whenever you find yourself writing `element.style.paddingTop = ...` or complex styling logic inside JavaScript, pause and ask: **can JS simply toggle `data-state="open"` or update `--progress` while CSS handles 100% of the visual rendering?** Almost always yes!',
    visual: {
      kind: 'web-code',
      filename: 'css-js-bridge.css',
      language: 'CSS + JS',
      codeLines: [
        '/* JS sets ONLY: card.style.setProperty("--mx", e.offsetX + "px"); */',
        '.interactive-card {',
        '  background:',
        '    radial-gradient(240px circle at var(--mx, 50%) var(--my, 50%), rgba(102,187,106,0.14), transparent 70%),',
        '    var(--bg-surface);',
        '}',
      ],
      previewTitle: 'Clean JS-to-CSS Variable Contract',
      previewLines: [
        'Pointer spotlight tracks mouse smoothly via 2 CSS coordinate tokens',
        'Zero CSS layout logic hardcoded inside JavaScript files',
      ],
      previewAccent: 'Let JS toggle data-* states or set --var values while CSS owns visual design.',
      caption: 'Figure 4.62: Coordinating JS interactivity and CSS visuals via Custom Properties.',
    },
  }),
  makeWebSlide({
    code: '4.63',
    title: 'Mastering CSS @scope & Encapsulated Component Styles Without Build Tools',
    body: [
      'Ever written `.card .title { color: #1B5E20; }` only to accidentally turn a nested `.modal .title` inside that card green too?! Historically developers invented BEM or CSS Modules to avoid descendant leakage. Modern CSS adds **`@scope (.card) to (.nested-slot)`** (**Donut Scoping**)!',
      'With **`@scope`**, styles live cleanly *between* the upper root boundary (`.card`) and lower donut hole (`.nested-slot`), styling `.title` ONLY for the card itself without leaking into nested sub-widgets!',
    ],
    bullets: [
      'Upper + Lower Donut Boundary: `@scope (.article-card) to (.card-embed) { a { color: #2E7D32; } }` skips links inside embedded child cards cleanly!',
      'Closer Scope Wins Ties: In `@scope`, rules closer in DOM hierarchy to the element automatically win equal-specificity cascade ties!',
      'Inline Component `<style>`: Placing `@scope` inside a `<style>` directly inside a widget scopes styles automatically to its parent element!',
    ],
    notes:
      'Think of why `@scope` is dubbed **"Donut Scope"**: it paints the outer ring of the donut (`.card` wrapper) while punching a clean protective hole in the middle (`.nested-widget`), keeping complex nested UIs conflict-free!',
    visual: {
      kind: 'web-code',
      filename: 'donut-scope.css',
      language: 'CSS3',
      codeLines: [
        '/* Styles apply inside .lesson-card, STOPPING at any nested .embedded-quiz! */',
        '@scope (.lesson-card) to (.embedded-quiz) {',
        '  h3 { color: #1B5E20; }',
        '  p { line-height: 1.65; }',
        '}',
      ],
      previewTitle: 'Zero-Leak Donut Scoping',
      previewLines: [
        'h3 & p styles stay strictly inside .lesson-card shell',
        'Embedded widgets inside .embedded-quiz stay untouched cleanly',
      ],
      previewAccent: 'Use @scope (root) to (slot) to prevent parent CSS leaking into nested components.',
      caption: 'Figure 4.63: Native CSS @scope Donut Scoping preventing descendant leaks.',
    },
  }),
  makeWebSlide({
    code: '4.64',
    title: 'Responsive Typography + SVG Diagrams: Preserving Crisp Graphics Across Viewports',
    body: [
      'Diagrams, architectural flowcharts, and educational schematics often look razor sharp on `1280px` desktop monitors yet turn microscopic and unreadable (`5px` labels!) when scaled linearly inside an `<img>` down to a `320px` phone!',
      'Build **Responsive Educational Diagrams** using either: **1)** Separate mobile vs desktop `<picture>` crops (`media="(width < 640px)"`), or **2)** **HTML + CSS Flexbox/Grid Diagrams** (just like this Intech Academy’s `SlideVisualDiagram` system!) whose text automatically wraps & stays `>= 12px–14px` readable at EVERY screen size!',
    ],
    bullets: [
      'Never Shrink 1200px Flowchart PNGs to 320px: Text becomes microscopic pixels impossible to tap or read.',
      'CSS Diagram Advantage: Real DOM text stays crisp at 200% zoom, adapts automatically to Light & Dark Mode, and reads aloud cleanly to screen readers!',
      'Interactive SVG ViewBox: Keep inline SVG charts simple (`max 1–2 short labels`) or pair with HTML legend text outside SVG.',
    ],
    notes:
      'Notice why this course renders **HTML5/CSS3 interactive code editors, box models, DOM trees, and responsive matrices directly in live CSS** instead of static blurry PNG screenshots!\n\nEvery diagram stays crystal crisp on 4K monitors, wraps cleanly on `360px` phones, flips seamlessly into Dark Mode, and stays 100% readable by screen readers.',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'Why CSS Diagrams Outperform Static Flowchart PNGs',
      outputBadge: 'Crisp At Any Size',
      dialogFields: [
        { label: 'Text Readability', value: 'Stays >= 12-14px readable on 360px phones (no tiny shrink)' },
        { label: 'Dark Mode Parity', value: 'Adapts seamlessly via --surface & --accent tokens' },
        { label: 'Accessibility', value: 'Selectable, zoomable & spoken natively by screen readers' },
        { label: 'Payload Size', value: 'Zero extra network PNG requests (~100% instant render)' },
      ],
      caption: 'Figure 4.64: Engineering crisp, theme-aware responsive diagrams in HTML & CSS.',
    },
  }),
  makeWebSlide({
    code: '4.65',
    title: 'Cross-Browser Bug Clinic: Resolving Top 5 Real-World Safari, Chrome & Mobile Quirks',
    body: [
      'Even seasoned engineers hit subtle browser differences between Blink (Chrome/Edge), WebKit (iOS Safari), and Gecko (Firefox). Knowing these **5 Real-World Cross-Browser Quirks** saves hours of hair-pulling before launches:',
      '1) **iOS Auto-Zoom on Inputs `< 16px`** -> Keep inputs `>= 1rem` (`16px`). 2) **`100vh` Clipped Under Mobile Safari Bars** -> Use `100svh`/`100dvh`. 3) **Safari Strips `<ul>` Semantics on `list-style: none`** -> Add `role="list"`. 4) **Sticky Disabled by Ancestor `overflow: hidden`** -> Swap to `overflow: clip`. 5) **Button Default Type Inside `<form>` Is `submit`** -> Always write explicit `type="button"`!',
    ],
    bullets: [
      'Check Safari Date/Select Pickers: Always set explicit `color` & `background` or `color-scheme: light dark;` on `<select>`.',
      'Image Drag Ghosting: Add `draggable="false"` on draggable UI card thumbnails so mouse drag doesn’t trigger browser save-image ghost!',
      'Test iOS Keyboard Safe Scroll: Ensure sticky bottom bars don’t cover focused form inputs when virtual mobile keyboards slide open.',
    ],
    notes:
      'Keep these exact 5 fixes on a sticky note by your desk! Almost 80% of cross-browser QA tickets reported after a website launches come straight from one of those exact five quirks.',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'Top 5 Cross-Browser Quirks & Instant Fixes',
      outputBadge: 'Browser Clinic',
      dialogFields: [
        { label: '1. iOS Input Auto-Zoom', value: 'Set input, select, textarea { font-size: max(1rem, 16px); }' },
        { label: '2. Safari 100vh Cutoff', value: 'Use min-height: 100svh or 100dvh cleanly' },
        { label: '3. Safari list-style: none', value: 'Add role="list" on <ul role="list"> navigation lists' },
        { label: '4-5. Sticky Clip & Form Btn', value: 'Use overflow: clip + explicit <button type="button">' },
      ],
      caption: 'Figure 4.65: Instant remedies for the five most common cross-browser UI quirks.',
    },
  }),
  makeWebSlide({
    code: '4.66',
    title: 'Continuous Quality Automation: HTMLHint, Stylelint, Prettier & Lighthouse CI',
    body: [
      'Manual checklists work for solo prototypes—yet professional teams automate quality guards directly inside editors and Git pipelines! Add three lightweight tools taking 5 minutes to wire up:',
      '**Prettier** auto-formats consistent indentation and catches broken closing tags instantly; **Stylelint** flags invalid CSS properties, duplicate selectors, and low-specificity traps automatically; and **Lighthouse CI** blocks merges if Performance or Accessibility scores drop below `95`!',
    ],
    bullets: [
      'Format On Save (`Prettier`): Eliminates pointless code-review formatting debates across teams.',
      'Accessibility ESLint (`eslint-plugin-jsx-a11y`): Warns directly in VS Code red squiggles the second you forget `alt` on `<img>` or put `onClick` on a `<div>`!',
      'Automated Broken Link Checks: Verify zero `404` internal/external links or missing assets before deploy.',
    ],
    notes:
      'Installing **`eslint-plugin-jsx-a11y`** + **Stylelint** + **Prettier** inside VS Code turns your editor into a real-time senior mentor highlighting forgotten `<label>` links or misspelled CSS properties the millisecond you type them!',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'Automated Frontend Quality Guardrails',
      outputBadge: 'CI / DX',
      dialogFields: [
        { label: 'Prettier (Format)', value: 'Auto-formats indentation & spots unclosed tags' },
        { label: 'Stylelint (CSS Lint)', value: 'Catches invalid props, duplicates & high specificity' },
        { label: 'jsx-a11y / Axe CLI', value: 'Flags missing alt, labels & button semantics in IDE' },
        { label: 'Lighthouse CI', value: 'Asserts >=95 Perf/A11y/SEO on every pull request' },
      ],
      caption: 'Figure 4.66: Automating formatting, CSS linting, accessibility, and speed gates.',
    },
  }),
  makeWebSlide({
    code: '4.67',
    title: 'Design-to-Code Workflow: Translating Figma Specs Accurately Into Clean HTML & CSS',
    body: [
      'In real frontend jobs, designers hand you **Figma** mockups—not written HTML! Never copy raw bloated Figma Inspect CSS (`position: absolute; left: 412px; top: 829px;`!) directly into your project! Treat Figma strictly as visual **Tokens + Intent**: extract colors, font sizes, spacing gaps, and Auto-Layout frames.',
      'Spot Figma’s secret language immediately: every Figma **Auto-Layout** frame (`Horizontal` / `Vertical`, `Gap: 16`, `Padding: 24`, `Fill container`, `Hug contents`) maps 1:1 to **CSS Flexbox (`flex-direction`, `gap`, `padding`, `flex: 1`, `fit-content`)**!',
    ],
    bullets: [
      'Figma `Auto-Layout` -> CSS `display: flex` (or `grid`) with `gap`—NEVER copy `position: absolute` coordinates from Figma Inspect!',
      'Figma `Fill Container` -> CSS `width: 100%;` or `flex: 1;`; `Hug Contents` -> `width: fit-content;`.',
      'Check Mobile Frame Missing Cases: Designers often design only `1440px` + `375px`—YOU engineer smooth fluid `clamp()` & tablet `768px` transitions in between!',
    ],
    notes:
      'Think of that Figma translation rule as career gold: **Figma Inspect `top: 520px; left: 180px;` is a trap**! Read Figma’s Auto-Layout hierarchy tree (`Header` -> `Hero` -> `CardRow`), map it to clean Flexbox/Grid + design tokens, and inspect side-by-side at `1440px` and `375px`!',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'Translating Figma Auto-Layout to Clean CSS3',
      outputBadge: 'Figma -> CSS',
      dialogFields: [
        { label: 'Horizontal / Vertical Stack', value: 'display: flex; flex-direction: row | column; gap' },
        { label: 'Fill Container', value: 'width: 100%  or  flex: 1; min-width: 0;' },
        { label: 'Hug Contents', value: 'width: fit-content; (intrinsic sizing)' },
        { label: 'Figma Color / Text Styles', value: 'Extract straight into :root CSS Custom Properties' },
      ],
      caption: 'Figure 4.67: Mapping Figma Auto-Layout frames cleanly into Flexbox and Grid.',
    },
  }),
  makeWebSlide({
    code: '4.68',
    title: 'CSS Debugging Mastery: Live Rapid Triage When Everything Looks Broken',
    body: [
      'When a layout suddenly explodes right before a deadline, panicking and guessing random `margin: -20px` or `!important` wastes hours. Run a disciplined **4-Step 60-Second CSS Triage**:',
      '**Step 1**: Verify your stylesheet loaded (`Network -> 200 OK`) and check for unclosed `{` braces or `//` comments breaking rules below! **Step 2**: Select the broken node -> **Computed Tab** (confirm *actual* winning values & line numbers). **Step 3**: Toggle temporary **Red Outlines / Grid Overlays** to see true box edges. **Step 4**: Verify `box-sizing`, `min-width: 0`, and `overflow` ancestors!',
    ],
    bullets: [
      'Broken Brace Check: One missing `}` in `app.css` disables EVERY rule underneath it—check formatting immediately!',
      'Wrong Element Selected?: Often you styled `.card-wrapper` while DevTools shows `.card` inside it—walk 1–2 nodes up & down in Elements tree.',
      'Cache Illusion Check: Toggle *"Disable cache (while DevTools is open)"* in Network tab so stale files don’t trick you!',
    ],
    notes:
      'Keep **"Disable cache" checked whenever Chrome DevTools is open**! Every beginner has spent 20 minutes wondering why changing `#FFFFFF` to `#2E7D32` did nothing—only to realize Chrome was serving yesterday’s cached CSS file!',
    visual: {
      kind: 'web-browser',
      dialogTitle: '60-Second CSS Emergency Triage Protocol',
      outputBadge: 'Debug Flow',
      dialogFields: [
        { label: '1. Syntax & Network', value: 'Confirm 200 OK load, no // comments, matching { } braces' },
        { label: '2. Computed Trace', value: 'Inspect Computed tab arrows to find exact winning rule' },
        { label: '3. Box & Grid Overlays', value: 'Toggle [grid]/[flex] pills & * { outline: 1px solid red }' },
        { label: '4. Bypass Cache', value: 'Enable Network -> Disable Cache while DevTools is open' },
      ],
      caption: 'Figure 4.68: Systematic 60-second CSS triage workflow.',
    },
  }),
  makeWebSlide({
    code: '4.69',
    title: 'Real-World Responsive Ad Landing Page Pattern (High-Speed & High-Conversion)',
    body: [
      'When running paid Google or Meta ad campaigns (just like directing traffic cleanly to `intech.org.ng`!), **every 100 milliseconds of page delay and every pixel of mobile friction costs real ad budget**! Ad landing pages demand ruthless simplicity, zero distraction, instant `< 1.2s` mobile paint, and unmistakable clarity.',
      'Architect winning ad pages cleanly: **1)** Minimal sticky header (Logo + 1 Green CTA—drop distracting external footer/nav bloat!), **2)** Crystal-clear above-the-fold `<h1>` outcome + proof + CTA on `375px` phones, **3)** Clean `og:*` + JSON-LD, and **4)** Sub-`300KB` total initial asset weight!',
    ],
    bullets: [
      'Above-the-Fold Mobile Discipline: On a `375×667px` phone, ensure Eyebrow + `<h1>` + 2-line pitch + Primary Intech CTA fit visibly BEFORE scrolling!',
      'Zero Carousel Bloat: Replace heavy hero sliders (users rarely swipe Slide 2!) with one crisp focused hero + authentic testimonial strip.',
      'Frictionless Mobile Form: Big `44px+` inputs, WhatsApp/Tel `inputmode`, zero unrequested spam fields.',
    ],
    notes:
      'Think of paid traffic economics: over 85% of social/search ad clicks arrive on **mobile phones over cellular 3G/4G connections**! Keeping your landing page crisp, fast (`< 1.5s`), accessible, and single-focused directly multiplies conversion ROI.',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'High-Converting Mobile Ad Landing Page Architecture',
      outputBadge: 'Conversion UX',
      dialogFields: [
        { label: 'First Paint Budget', value: '< 1.2s LCP on 4G mobile (< 250KB total initial page)' },
        { label: 'Above-the-Fold 375px', value: 'Value H1 + Trust stat + Primary CTA visible immediately' },
        { label: 'Focused Navigation', value: 'Remove distracting multi-page nav clutter on ad funnels' },
        { label: 'Social Share + Canonical', value: 'Clean ?utm canonical tag + crisp 1200x630 OG card' },
      ],
      caption: 'Figure 4.69: Engineering ultra-fast, mobile-first conversion landing pages.',
    },
  }),
  makeWebSlide({
    code: '4.70',
    title: 'Interactive CSS Visual Lab: Combining Filters, Blend, Clip-Path & Motion Safely',
    body: [
      'When combining multiple visual effects (`clip-path`, `filter`, `backdrop-filter`, `transform`, `@keyframes`) inside one flagship hero card, watch how **layer ordering and containment** preserve crisp speed and accessibility!',
      'Put `isolation: isolate; position: relative; overflow: hidden; border-radius: 1.25rem;` on the card shell; keep background photo + `clip-path` + `scale` on an inner background layer; keep `pointer-events: none` ambient gradient scrims in the middle; and float crisp `> 7:1` white/green UI text cleanly on top!',
    ],
    bullets: [
      'Clean Layer Separation: Animating the inner `<img>` (`scale: 1.04`) inside an `overflow: hidden` media frame prevents jagged `border-radius` flicker in Safari!',
      'Contrast Never Compromised: Always test worst-case bright photo underneath text with an opaque-enough `linear-gradient` scrim.',
      'Reduced Motion Respect: Disable zoom animations cleanly under `prefers-reduced-motion: reduce`.',
    ],
    notes:
      'Remember that classic Safari rounded-corner hover flicker bug: whenever an image zooms with `transform: scale(1.05)` inside a rounded card, older WebKit occasionally flashes square corners briefly during animation—adding **`isolation: isolate;`** (or `clip-path: inset(0 round 1rem);`) locks rounded corners crisp through every frame!',
    visual: {
      kind: 'web-code',
      filename: 'flagship-effect-card.css',
      language: 'CSS3',
      codeLines: [
        '.flagship-card {',
        '  position: relative; isolation: isolate; overflow: hidden;',
        '  border-radius: 1.25rem; display: grid;',
        '}',
        '.flagship-card > * { grid-area: 1 / 1; }',
        '.flagship-card__bg { width: 100%; height: 100%; object-fit: cover; transition: scale 300ms ease; }',
        '@media (hover: hover) { .flagship-card:hover .flagship-card__bg { scale: 1.04; } }',
      ],
      previewTitle: 'Composite Flagship Hero Card',
      previewLines: [
        'Safari rounded corners stay crisp via isolation: isolate + overflow: hidden',
        'Grid 1 / 1 keeps text height driving card height safely',
      ],
      previewAccent: 'Always isolate image zoom animations inside a dedicated media wrapper.',
      caption: 'Figure 4.70: Combining Grid 1/1 layering, isolation, and smooth hover zoom cleanly.',
    },
  }),
  makeWebSlide({
    code: '4.71',
    title: 'Mastering CSS Logic & Conditionals: clamp(), min(), max(), @supports & :has() Synergy',
    body: [
      'Step back and marvel at how intelligent **Declarative Modern CSS3** has become! Previously, making cards resize seamlessly across sidebars, adapt columns automatically, color labels on required fields, hide empty banners, and animate accordions required **hundreds of lines of brittle JavaScript resize listeners**.',
      'Today, combining **`:has()`**, **`@container`**, **`clamp()`**, **`auto-fit`**, **`subgrid`**, **`0fr -> 1fr`**, and **`@supports`** lets your stylesheets express complete adaptive UI intelligence natively inside the browser engine!',
    ],
    bullets: [
      'Zero `window.addEventListener("resize")` Needed: `@container` and `clamp()` respond continuously at 60/120fps cleanly!',
      'Zero `getBoundingClientRect()` Accordion Math: `grid-template-rows: 0fr -> 1fr` handles unknown heights automatically.',
      'Zero JQuery/DOM Class Spaghetti: `:has()`, `:user-invalid`, and `[aria-selected]` react directly to true semantic state.',
    ],
    notes:
      'Think of what makes modern HTML5 & CSS3 mastery so rewarding: you ship **10× fewer bugs, 10× smaller bundles, and noticeably faster pages** simply because you let native browser engines do what they were engineered to do best!',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'Modern Declarative CSS Replaces Heavy JS UI Hacks',
      outputBadge: 'Native Power',
      dialogFields: [
        { label: 'Old JS Resize Listeners', value: 'Replaced by @container, clamp(), and auto-fit Grid' },
        { label: 'Old Accordion Pixel Math', value: 'Replaced by <details> + CSS Grid 0fr -> 1fr' },
        { label: 'Old Modal Trap Plugins', value: 'Replaced by native <dialog>.showModal() + [popover]' },
        { label: 'Old Scroll Spy Libraries', value: 'Replaced by position: sticky + animation-timeline' },
      ],
      caption: 'Figure 4.71: Native HTML5 & CSS3 eliminating fragile JavaScript layout libraries.',
    },
  }),
  makeWebSlide({
    code: '4.72',
    title: 'Complete Mastery Map Across All 4 Modules: HTML5 -> Core CSS -> Layouts -> Production',
    body: [
      'Across **320 illustrated slides**, you have built a complete, rock-solid mental model of the modern web platform from raw bytes over HTTPS down to custom-domain cloud deployment!',
      'Review how every module locks cleanly into the next: **Module I (HTML5)** constructs accessible semantic meaning, media, forms, and metadata; **Module II (CSS3 Core)** paints cascade layers, tokens, boxes, color, and editorial typography; **Module III (Layout)** orchestrates Normal Flow, Positioning, Flexbox, Grid, Subgrid, and Mobile-First `@container` responsiveness; **Module IV (Polish & Ship)** delivers motion, WCAG 2.2 accessibility, Web Vitals speed, security, and live hosting!',
    ],
    bullets: [
      'Module I (`1.1–1.80`): Semantic DOM, Forms, `<picture>`, Tables, `<dialog>`, `[popover]`, OpenGraph, JSON-LD.',
      'Module II (`2.1–2.80`): Specificity `(A,B,C)`, `@layer`, `:has()`, `border-box`, Logical Props, `rem/svh/clamp()`, OKLCH/Tokens, Typography.',
      'Module III (`3.1–3.80`): `sticky`/`isolation`, Flexbox + `min-width: 0`, Grid `minmax(0,1fr)`/`subgrid`, Mobile-First & `@container`.',
      'Module IV (`4.1–4.80`): Filters/Masks, GPU Transforms/Motion, `prefers-reduced-motion`, WCAG 2.2 ARIA, Core Web Vitals, Build & DNS.',
    ],
    notes:
      'Take a moment to appreciate how much ground you’ve genuinely covered! This isn’t a quick surface overview—every edge case covered (`min-width: 0`, `overflow: clip` for sticky, `:user-invalid`, `subgrid`, `forced-colors`, `svh/dvh`, `LCP/CLS`, `A/CNAME` DNS) reflects real senior production engineering.',
    visual: {
      kind: 'web-dom',
      rootLabel: '320-Slide Complete HTML5 & CSS3 Mastery Map',
      nodes: [
        { tag: 'Module I: Semantic HTML5 (1.1-1.80)', depth: 0, note: 'Landmarks, Forms, Media, Dialog/Popover, SEO Meta' },
        { tag: 'Module II: CSS3 Core & Tokens (2.1-2.80)', depth: 0, note: 'Cascade, Specificity, Box Model, OKLCH, Typography' },
        { tag: 'Module III: Layout & Responsive (3.1-3.80)', depth: 0, note: 'Flexbox, Grid, Subgrid, Sticky, @container, QA' },
        { tag: 'Module IV: Motion, A11y & Ship (4.1-4.80)', depth: 0, note: 'GPU Motion, WCAG 2.2, Web Vitals, Build & DNS' },
      ],
      caption: 'Figure 4.72: Complete 4-module curriculum synthesis across 320 illustrated slides.',
    },
  }),
  makeWebSlide({
    code: '4.73',
    title: 'High-Yield Syntax & Bug-Spotter Review: 10 Classic Interview & Exam Scenarios (Part 1)',
    body: [
      'Whether preparing for your **Intech Certification Exam**, technical interviews, or freelance client audits, walk sharply through these first **5 high-yield diagnostic scenarios**:',
      '1) **Why does `position: sticky` ignore `top: 0`?** Ancestor uses `overflow: hidden` (`overflow: clip` fixes!) or Flex/Grid child missing `align-self: start`. 2) **Why does `margin: auto` horizontally center a `<div max-width>` cleanly while vertical `margin-top` merges?** Vertical Margin Collapse! 3) **Why does `.grid` holding `<pre>` overflow horizontally?** Bare `1fr` = `minmax(auto, 1fr)`; switch to **`minmax(0, 1fr)`**! 4) **Why does `:is(#id, .card) p` beat `.main .card p`?** `:is()` adopts heaviest `#id` weight! 5) **Why does `white-space: nowrap; text-overflow: ellipsis` fail in Flexbox?** Add **`min-width: 0;`** on the flex child!',
    ],
    bullets: [
      'Scenario 1 Cure: `overflow: clip;` + `align-self: start;`!',
      'Scenario 3 & 5 Cure: `minmax(0, 1fr)` in Grid, `min-width: 0;` in Flex!',
      'Scenario 4 Cure: Swap `:is()` for zero-weight **`:where()`** when writing easily overridable base rules.',
    ],
    notes:
      'Pause on every single one of those 5 scenarios—each represents a real bug that stalls developers for hours until they recognize the underlying browser specification rule.',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'Rapid Diagnostic Drill: Scenarios 1-5',
      outputBadge: 'Exam Prep 1/2',
      dialogFields: [
        { label: 'Sticky Fails Silently', value: 'Ancestor overflow: hidden -> clip | add align-self: start' },
        { label: 'Grid <pre> Blowout', value: 'Use minmax(0, 1fr) instead of bare 1fr' },
        { label: 'Flex Ellipsis Fails', value: 'Add min-width: 0 on the shrinking flex child' },
        { label: 'Unexpected :is() Weight', value: ':is() takes heaviest arg; use :where() for 0 weight' },
      ],
      caption: 'Figure 4.73: High-yield CSS bug diagnostics (Scenarios 1-5).',
    },
  }),
  makeWebSlide({
    code: '4.74',
    title: 'High-Yield Syntax & Bug-Spotter Review: 10 Classic Interview & Exam Scenarios (Part 2)',
    body: [
      'Now master **Scenarios 6 through 10** covering HTML5 forms, media, motion performance, and accessibility:',
      '6) **Why did my phone auto-zoom when tapping an `<input>`?** `font-size` was below `16px` (`1rem`)! 7) **Why didn’t `<input>` data arrive on form submit?** Missing `name="..."` attribute (or `<form>` nested inside `<form>`)! 8) **Why did hero `<img loading="lazy">` drop my Lighthouse score?** Never lazy-load above-the-fold LCP hero images (`fetchpriority="high"` instead!). 9) **Why did hovering `.btn` shift neighbor text?** Changed `font-weight` or `border` width on hover! 10) **Why did `animation-delay` flash elements visible first?** Missing `animation-fill-mode: both;`!',
    ],
    bullets: [
      'Form Must-Haves: `name="..."` for submission, `for`/`id` matching `<label>`, `type="button"` on non-submit buttons inside forms.',
      'Performance Must-Haves: Explicit `width`/`height` on `<img>`, animate `transform`/`opacity` only, `<script defer>`.',
      'Motion & A11y Must-Haves: `:focus-visible` outlines, `4.5:1` contrast, `prefers-reduced-motion`, native `<button>`/`<dialog>`.',
    ],
    notes:
      'Reviewing both Part 1 (`4.73`) and Part 2 (`4.74`) right before taking the certification exam ensures instant recall across HTML5, CSS3, Layout, Performance, and Accessibility.',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'Rapid Diagnostic Drill: Scenarios 6-10',
      outputBadge: 'Exam Prep 2/2',
      dialogFields: [
        { label: 'iOS Tap Auto-Zoom', value: 'Keep form control font-size >= 16px (1rem)' },
        { label: 'Missing Form Field Data', value: 'Every input requires name="..." (and matching <label for>)' },
        { label: 'Slow Hero LCP Score', value: 'Remove loading="lazy" on hero; use fetchpriority="high"' },
        { label: 'Delayed Animation Flash', value: 'Use animation-fill-mode: both (not forwards alone)' },
      ],
      caption: 'Figure 4.74: High-yield HTML5, Motion, and Performance diagnostics (Scenarios 6-10).',
    },
  }),
  makeWebSlide({
    code: '4.75',
    title: 'Complete Production Stylesheet Blueprint: Modern CSS3 File Organization',
    body: [
      'How should your `.css` folder be organized cleanly on real multi-page projects or component libraries? Group logically into clear layers without creating 60 tiny fragmented files:',
      '1) **`tokens.css`** (Brand primitives, Light/Dark semantic tokens, fluid type & spacing scale). 2) **`base.css`** (Modern `@layer base` reset, `border-box`, `img` safety, `:focus-visible`, `scroll-padding-top`, `reduced-motion`). 3) **`layout.css`** (`.container`, `.stack`, `.cluster`, `.grid-ram`, `.app-shell`). 4) **`components.css`** (Buttons, Forms, Cards, Alerts, Tables, Modals). 5) **`print.css`** (`@media print` rules)!',
    ],
    bullets: [
      'Predictable Cascade Layer Header at Entry (`main.css`): `@layer base, layout, components, utilities;`.',
      'Zero Hidden Global Overrides: Every component reads semantic CSS variables rather than hardcoded hexes.',
      'Bundles Into 1 Minified File: Vite/PostCSS merges all `@import` modules cleanly at `npm run build` with zero runtime HTTP waterfall!',
    ],
    notes:
      'Keeping those 5 clean files (`tokens`, `base`, `layout`, `components`, `print`) inside `src/styles/` works beautifully from small 3-page business sites all the way up to large enterprise dashboards.',
    visual: {
      kind: 'web-dom',
      rootLabel: 'src/styles/ (Production CSS Architecture)',
      nodes: [
        { tag: 'main.css', depth: 0, note: '@layer base, layout, components, utilities; entry' },
        { tag: '01-tokens.css', depth: 1, note: ':root Light/Dark palette, fluid type & spacing' },
        { tag: '02-base.css', depth: 1, note: 'Modern reset, focus-visible, reduced-motion, scroll' },
        { tag: '03-layout.css', depth: 1, note: 'Container shell, Stack, Cluster, Grid RAM, App Shell' },
        { tag: '04-components.css', depth: 1, note: 'Buttons, Forms, Cards, Tables, Dialog/Toast' },
        { tag: '05-print.css', depth: 1, note: '@page + @media print rules & certificate layout' },
      ],
      caption: 'Figure 4.75: Clean modular stylesheet directory structure for production builds.',
    },
  }),
  makeWebSlide({
    code: '4.76',
    title: 'Practice Studio Synthesis: Connecting Slides Directly to the 20 Coding Challenges',
    body: [
      'Now take everything you have learned across all 320 slides straight into this course’s interactive **RWD Practice Studio**! Notice how the 20 live coding challenges and 5 milestone projects reinforce exact production skills in sequence:',
      'Challenges 1–5 cement **HTML5 Landmarks, Headings & Form Accessibility**; Challenges 6–10 test **Box Model, Selectors & Semantic Styling**; Challenges 11–15 build **Flexbox Navbars, CSS Grid Galleries & Responsive Breakpoints**; Challenges 16–20 polish **Transitions, Transforms, Dark Mode & Full Portfolio Layouts**!',
    ],
    bullets: [
      'Write Semantic Markup First: Pass every accessibility & landmark assertion cleanly before adding CSS.',
      'Resize Preview Continually: Drag your live output preview narrow (`360px`) and wide (`1024px`) during every lab.',
      'Experiment Boldly: Tweak `clamp()`, `minmax()`, and `grid-template-areas` live to observe real-time browser rendering!',
    ],
    notes:
      'Real coding mastery happens the moment you close notes, type `<section class="cards">` from memory, debug why a child blew past `1fr` (`minmax(0, 1fr)`!), and see your responsive grid snap gracefully into place.\n\nComplete all 20 challenges inside the Practice Lab to build true muscle memory!',
    visual: {
      kind: 'web-browser',
      dialogTitle: '320 Slides + 20 Coding Challenges Progression',
      outputBadge: 'Hands-On Lab',
      dialogFields: [
        { label: 'Challenges 1-5', value: 'HTML5 Document, Landmarks, Lists, Forms & Tables' },
        { label: 'Challenges 6-10', value: 'Selectors, Specificity, Box Model, Color & Typography' },
        { label: 'Challenges 11-15', value: 'Positioning, Flexbox Navs, CSS Grid & Breakpoints' },
        { label: 'Challenges 16-20', value: 'Transforms, Keyframes, A11y & Complete Projects' },
      ],
      caption: 'Figure 4.76: Mapping all 320 illustrated slides to the 20 interactive studio labs.',
    },
  }),
  makeWebSlide({
    code: '4.77',
    title: 'Post-HTML & CSS Career Roadmap: JavaScript, TypeScript, React & Tailwind',
    body: [
      'Mastering HTML5 and CSS3 completely gives you the highest-leverage foundation in software engineering! Every modern frontend stack—React, Next.js, Vue, Svelte, Astro, Angular, and Tailwind CSS—outputs **HTML5 DOM nodes styled by CSS3**!',
      'Notice your clear next stepping stones once you graduate from Responsive Web Design: **1) Modern JavaScript (`ES2024+`) & DOM/Fetch APIs**, **2) TypeScript** for rock-solid type safety, **3) React + Tailwind CSS** for interactive component apps, and **4) Full-Stack APIs & Databases**!',
    ],
    bullets: [
      'Unfair Advantage Over Bootcamp Shortcuts: Developers who rush straight into React without mastering CSS Grid, Specificity, and Semantic HTML spend years fighting broken layouts and inaccessible `<div>` clicks!',
      'Immediate Monetizable Skill: Right today—with HTML5 & CSS3 alone—you can design fast conversion landing pages, email templates, static business sites, and UI prototypes!',
      'Contribute Cleanly Anywhere: Every engineering team prizes teammates who actually understand CSS stacking contexts, Core Web Vitals, and WCAG accessibility.',
    ],
    notes:
      'Never underestimate how valuable deep HTML5 + CSS3 expertise is across global engineering teams! Dozens of developers know JavaScript syntax, yet remarkably few truly command CSS Grid Subgrid, Container Queries, GPU Compositing, and Screen-Reader Accessibility.',
    visual: {
      kind: 'web-dom',
      rootLabel: 'Your Modern Web Engineering Roadmap',
      nodes: [
        { tag: '1. Semantic HTML5 & CSS3 Mastery (COMPLETE)', depth: 0, note: '320 Slides + Accessibility + Responsive Grid' },
        { tag: '2. JavaScript & DOM State Logic', depth: 0, note: 'Events, Fetch API, Async/Await, Browser Storage' },
        { tag: '3. TypeScript + React + Tailwind CSS', depth: 0, note: 'Component Architecture & Design Systems' },
        { tag: '4. Full-Stack Apps & Production Ops', depth: 0, note: 'Auth, Databases, SEO, CI/CD & Cloud Hosting' },
      ],
      caption: 'Figure 4.77: Advancing confidently from HTML5 & CSS3 mastery into JavaScript & React.',
    },
  }),
  makeWebSlide({
    code: '4.78',
    title: 'Freelance & Client Delivery Standards: Documentation, Handoff & Browser Guarantees',
    body: [
      'Shipping client websites professionally involves more than writing valid HTML and CSS: deliver **clean commented codebases**, **compressed WebP assets**, **verified Lighthouse scores (`>= 95`)**, **working OpenGraph WhatsApp/LinkedIn preview links**, and **clear handoff instructions** showing clients where to update text or swap hero images!',
      'Always establish a crisp **Supported Browser Scope** (modern Chrome, Edge, Firefox, iOS Safari, Android Chrome) and supply live preview staging URLs before final DNS cutover.',
    ],
    bullets: [
      'Share Live Staging URL First: Verify OpenGraph thumbnails on WhatsApp before launching paid ads!',
      'Document Editable Tokens: Point future editors straight to `:root` in `tokens.css` for instant brand color updates.',
      'Zero Surprise Broken Forms: Test real submission delivery (email notification / database receipt) end-to-end on the live HTTPS domain!',
    ],
    notes:
      'Think of what makes freelance clients immediately refer friends to you: clicking their brand-new link on WhatsApp sees a crisp 1200×630 thumbnail card, tapping it opens on Android in ~1 second with zero horizontal wobble, Dark Mode looks clean, and submitting the contact form lands instantly!',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'Client Handoff & Go-Live Delivery Checklist',
      outputBadge: 'Client Ready',
      dialogFields: [
        { label: 'Live HTTPS Domain', value: 'Verified SSL lock + www redirect + custom 404 page' },
        { label: 'WhatsApp / Social Card', value: 'Tested 1200x630 og:image preview on real messenger' },
        { label: 'Real Form Test', value: 'Submitted live inquiry end-to-end after deployment' },
        { label: 'Lighthouse Report', value: 'Shared PDF/screenshot proving >=95 Speed, A11y & SEO' },
      ],
      caption: 'Figure 4.78: Professional client handoff standards and post-deploy verification.',
    },
  }),
  makeWebSlide({
    code: '4.79',
    title: 'Final Comprehensive Exam Prep: Rapid-Fire Concept Matrix Across Modules I–IV',
    body: [
      'Before taking your **Module IV Exam** and claiming your **Intech Verified PDF Completion Certificate**, run through this lightning final check across all four curriculum pillars!',
      'Confirm you can explain **why** behind every rule—not just memorize keywords: why `defer` beats raw `<script>`, why `minmax(0, 1fr)` beats `1fr`, why `transform`/`opacity` beat `width`/`top` in animations, and why `4.5:1` contrast + `<label for>` + `prefers-reduced-motion` keep the web inclusive for everyone.',
    ],
    bullets: [
      'HTML5 & Metadata: `<!DOCTYPE html>`, `lang`, `UTF-8`, `viewport` (never lock zoom!), landmarks, `<figure>`, `<picture>` vs `srcset`, `table[scope]`, `<dialog>`/`[popover]`.',
      'CSS3 Core: Specificity `(ID, Class, Element)`, `@layer`, `:is/:where/:has`, `border-box`, Margin Collapse, Logical Props, `rem/em/svh/ch`, `clamp()`, OKLCH/Tokens.',
      'Layout & RWD: `sticky` (`overflow: clip` + `align-self: start`), `isolation: isolate`, Flexbox (`flex: 1`, `min-width: 0`), Grid (`auto-fit`, `1/-1`, `areas`, `subgrid`), `@container`.',
      'Motion, A11y & Ship: `filter`/`backdrop-filter`/`clip-path`/`mask-image`, GPU motion, `prefers-reduced-motion`, WCAG 2.2 POUR, Core Web Vitals, `npm run build`, DNS & HTTPS.',
    ],
    notes:
      'If every single bullet above makes immediate crystal sense right now, you haven’t just passed a course—you have genuinely mastered **production HTML5 & CSS3 from fundamentals to senior responsive engineering**!',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'Final Certification Exam Synthesis Matrix',
      outputBadge: '319 / 320 Slides',
      dialogFields: [
        { label: 'Module I (HTML5)', value: 'Semantics, Forms, Media, Dialog/Popover, OpenGraph/JSON-LD' },
        { label: 'Module II (CSS3 Core)', value: 'Cascade, Specificity, Box Model, Units, OKLCH, Type Scale' },
        { label: 'Module III (Layouts)', value: 'Sticky/Z-index, Flexbox, Grid/Subgrid, Mobile-First, @container' },
        { label: 'Module IV (Ship)', value: 'Filters, 2D/3D GPU Motion, A11y POUR, Web Vitals & DNS' },
      ],
      caption: 'Figure 4.79: Comprehensive 4-Module mastery matrix ahead of final certification.',
    },
  }),
  makeWebSlide({
    code: '4.80',
    title: 'Graduation Milestone: Complete HTML5 & CSS3 Mastery Achieved (320/320 Slides)!',
    body: [
      'Huge congratulations on completing all **320 illustrated slides across Modules I–IV of Responsive Web Design & HTML5/CSS3 Mastery**! You have explored every corner of modern structural markup, cascading design systems, 1D/2D Flexbox & Grid architecture, Container Queries, GPU motion, WCAG accessibility, Core Web Vitals optimization, and cloud deployment.',
      'Head straight to your **Module IV Assessment** (aiming for `70%+` across all 4 modules!), finish any remaining challenges in the **RWD Practice Studio**, and download your official **Formatted PDF Completion Certificate** cleanly signed with your achievement!',
    ],
    bullets: [
      'Next Step 1: Pass the Module IV Certification Assessment (`50` curated questions covering Motion, A11y, Performance & Deployment).',
      'Next Step 2: Finish all 20 Practice Coding Challenges & 5 Capstone Projects inside the interactive RWD Lab.',
      'Next Step 3: Download your official **PDF Completion Certificate** and share your responsive projects live online!',
    ],
    notes:
      'Thank you for studying deeply with Intech Academy! Remember: mastery grows continuously every time you inspect a clean website in DevTools, fix a stubborn mobile overflow without hacks, and ship pages fast, accessible, and clear for every human being visiting them.\n\nGo ace Module IV and download your certificate!',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'Responsive Web Design — 320 Illustrated Slides Complete',
      outputBadge: '320 / 320 Mastery',
      dialogFields: [
        { label: 'HTML5 Engineering', value: '80 / 80 Slides Complete (Module I)' },
        { label: 'CSS3 Core & Styling', value: '80 / 80 Slides Complete (Module II)' },
        { label: 'Flexbox, Grid & RWD', value: '80 / 80 Slides Complete (Module III)' },
        { label: 'Motion, A11y & Production', value: '80 / 80 Slides Complete (Module IV)' },
      ],
      caption: 'Figure 4.80: Graduation milestone across all 320 illustrated HTML5 & CSS3 slides.',
    },
  }),
];
