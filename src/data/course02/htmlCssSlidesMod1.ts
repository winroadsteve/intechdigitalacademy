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

// Module I: Complete HTML5 Mastery — 80 Illustrated Slides (1.1 - 1.80)
export const RWD_MOD1_SLIDES: CourseModuleSection[] = [
  makeWebSlide({
    code: '1.1',
    title: 'The Three Pillars of Every Modern Website: HTML, CSS & JavaScript',
    body: [
      'Every page you open in Chrome, Safari, or Edge—whether a fintech banking dashboard in Lagos, an academy learning portal in Jos, or a global news platform—is assembled from three native browser languages working together cleanly.',
      '**HTML5** provides structural meaning (headings, paragraphs, forms, buttons, landmarks), **CSS3** paints the visual layout, colors, spacing, and responsive grids, and **JavaScript** handles interactive behavior and live network data.',
    ],
    bullets: [
      'HTML = Skeleton & Meaning: Defines what content IS (`<header>`, `<article>`, `<button>`).',
      'CSS = Visual Presentation: Controls how content LOOKS across mobile, tablet, and desktop screens.',
      'Separation of Concerns: Keep structure in `.html`, presentation in `.css`, and logic in `.js` for maintainable projects.',
    ],
    notes:
      'Think of building a house in Jos: HTML is the concrete pillars, walls, doors, and labeled rooms; CSS is the plastering, Intech green paint, tiling, lighting, and furniture layout; JavaScript is the running plumbing, electric switches, and smart gates. Never ask HTML tags like `<br>` or `<b>` to do CSS layout work!',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'Frontend Web Stack Architecture',
      outputBadge: '3 Core Layers',
      flowNodes: [
        { step: 'LAYER 01 · HTML5', title: 'Structure & Meaning', detail: 'Semantic tags, forms, tables, accessible landmarks, and media elements.' },
        { step: 'LAYER 02 · CSS3', title: 'Layout & Visual Craft', detail: 'Box model, Flexbox, CSS Grid, breakpoints, tokens, and smooth motion.' },
        { step: 'LAYER 03 · JS / DOM', title: 'Dynamic Behavior', detail: 'Listens to clicks, validates inputs, updates DOM state, and fetches APIs.' },
      ],
      caption: 'Figure 1.1: Separation of concerns across HTML5, CSS3, and JavaScript.',
    },
  }),
  makeWebSlide({
    code: '1.2',
    title: 'Client-Server Architecture: How Browsers Request Web Pages',
    body: [
      'When you tap a link or type `https://intech.org.ng` into your browser, your phone or laptop acts as the **Client**. It sends a structured request over fiber, Wi-Fi, or 4G networks to a remote computer called a **Web Server**.',
      'The server locates or generates the requested `index.html` document and streams raw text bytes back to your browser, which immediately parses the markup and asks for linked CSS stylesheets, fonts, and images.',
    ],
    bullets: [
      'Client: Chrome, Firefox, Safari, Edge, or any device rendering HTML/CSS visually.',
      'Server: Always-on machine hosting files, databases, and API endpoints (`Nginx`, `Node`, `Cloudflare`).',
      'Static vs Dynamic HTML: Static HTML ships pre-written `.html` files; dynamic apps assemble HTML on request.',
    ],
    notes:
      'Understanding the client-server round trip immediately explains why huge unoptimized images slow down mobile users in Nigeria. Every extra file in your HTML creates another network request over mobile data unless bundled, compressed, or lazy-loaded intelligently.',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'Browser Request-Response Round Trip',
      outputBadge: 'Client <-> Server',
      flowNodes: [
        { step: 'STEP 01 · REQUEST', title: 'Browser Sends GET /', detail: 'Requests the HTML page along with language and encoding headers.' },
        { step: 'STEP 02 · SERVER', title: 'Server Processes Route', detail: 'Reads index.html or builds response and attaches HTTP status 200 OK.' },
        { step: 'STEP 03 · RENDER', title: 'Browser Builds Page', detail: 'Parses HTML into DOM, downloads CSS/images, and paints pixels to screen.' },
      ],
      caption: 'Figure 1.2: How a browser requests and receives HTML from a web server.',
    },
  }),
  makeWebSlide({
    code: '1.3',
    title: 'DNS Resolution: Translating Domain Names to IP Addresses',
    body: [
      'Computers locate each other on the internet using numeric **IP addresses** (like `104.21.48.192` in IPv4 or long IPv6 hexadecimal strings), not human words. **DNS (Domain Name System)** acts as the internet’s global phonebook.',
      'Before any HTML bytes move, your browser checks local DNS cache, asks your ISP or `8.8.8.8`/`1.1.1.1` resolver, walks root and TLD nameservers (`.ng`, `.com`), and retrieves the server’s IP address.',
    ],
    bullets: [
      '`A` Record: Maps a root domain (`example.com`) directly to an IPv4 address.',
      '`CNAME` Record: Aliases a subdomain (`www.example.com`) to another hostname (`hosting.provider.com`).',
      'DNS Propagation: Updating DNS records takes minutes to hours globally due to `TTL` (Time To Live) caching.',
    ],
    notes:
      'Students often wonder why buying a `.com.ng` domain does not immediately show their website. You must configure the DNS `A` or `CNAME` records at your domain registrar to point to your web host IP before browsers can find your HTML files.',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'DNS Lookup Chain Before HTTP Transfer',
      outputBadge: 'DNS Phonebook',
      dialogFields: [
        { label: 'Human Typed URL', value: 'intech.org.ng' },
        { label: 'DNS Resolver Query', value: '1.1.1.1 / ISP Cache' },
        { label: 'A Record Target', value: '104.21.48.192 (IPv4)' },
        { label: 'CNAME Example', value: 'www -> apex-host.app' },
      ],
      caption: 'Figure 1.3: Translating readable domain names into routable server IP addresses.',
    },
  }),
  makeWebSlide({
    code: '1.4',
    title: 'URL Anatomy: Protocol, Hostname, Port, Path, Query & Hash',
    body: [
      'A **URL (Uniform Resource Locator)** is a precision address containing up to six distinct parts: `https://academy.intech.org.ng:443/courses?track=rwd#module-1`. Knowing every piece prevents broken relative links.',
      'The **Protocol** (`https://`) selects encrypted communication, the **Hostname** (`academy.intech.org.ng`) targets the server, the **Path** (`/courses`) chooses the resource, the **Query String** (`?track=rwd`) sends key-value parameters, and the **Fragment Hash** (`#module-1`) jumps locally to an element `id`.',
    ],
    bullets: [
      'Subdomain (`academy.`) routes to a specialized app without buying a second domain.',
      'Query Parameters (`?key=value&page=2`) drive search filters, UTM tracking, and pagination.',
      'Hash Fragments (`#pricing`) never get sent to the server—the browser scrolls directly to `<section id="pricing">`.',
    ],
    notes:
      'Watch closely when linking assets inside HTML: a query string changes server requests, while `#hash` links jump smoothly on the same page. Never include spaces or uppercase typos inside URL slugs because Linux production web servers are strictly case-sensitive!',
    visual: {
      kind: 'web-code',
      filename: 'url-anatomy.txt',
      language: 'HTML5',
      codeLines: [
        'https://  academy.intech.org.ng  /courses  ?view=rwd  #box-model',
        '  |               |                  |         |          |',
        'Protocol       Hostname            Path      Query    Fragment',
      ],
      previewTitle: 'Parsed Components',
      previewLines: [
        'Scheme: Encrypted HTTPS (Port 443)',
        'Route: /courses filtered by view=rwd',
        'Scroll Target: Element with id="box-model"',
      ],
      previewAccent: 'Linux servers treat /About.html and /about.html as DIFFERENT files!',
      caption: 'Figure 1.4: Dissecting every segment of a production URL.',
    },
  }),
  makeWebSlide({
    code: '1.5',
    title: 'HTTP vs HTTPS/TLS: Encryption, Padlocks & Mixed Content',
    body: [
      'Plain **HTTP** transmits HTML, form passwords, and cookies in readable cleartext—allowing public Wi-Fi eavesdroppers or middleboxes to read or inject ads into traffic. **HTTPS** wraps HTTP inside **TLS (Transport Layer Security)** encryption.',
      'When your site loads over `https://`, browsers block insecure `http://` scripts or stylesheets (**Mixed Content errors**) and display stark warnings on login forms.',
    ],
    bullets: [
      'TLS Encryption: Scrambles data between browser and server so third parties cannot spy or tamper.',
      'Authentication Certificate: Proves the server genuinely owns the domain (`Let’s Encrypt` provides free SSL).',
      'Always use `https://` for external fonts, APIs, and embeds to eliminate mixed-content blocks.',
    ],
    notes:
      'In modern frontend work, browser features like geolocation, camera/mic access, clipboard paste APIs, and service workers refuse to run on insecure `http://` domains (only `https://` or `http://localhost` are treated as Secure Contexts).',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'Transport Security Comparison',
      outputBadge: 'HTTPS Mandatory',
      dialogFields: [
        { label: 'http:// (Port 80)', value: 'Cleartext · Flagged Not Secure' },
        { label: 'https:// (Port 443)', value: 'TLS Encrypted · Verified Identity' },
        { label: 'Mixed Content Trap', value: 'https page loading http:// asset = Blocked' },
        { label: 'Local Dev Exception', value: 'http://localhost treated as Secure Context' },
      ],
      caption: 'Figure 1.5: Why HTTPS/TLS is mandatory for modern HTML/CSS web apps.',
    },
  }),
  makeWebSlide({
    code: '1.6',
    title: 'HTTP Status Codes Every Frontend Developer Must Diagnose',
    body: [
      'Whenever a browser requests a web page, stylesheet, font, or image, the server prefixes its reply with a 3-digit **HTTP Status Code**. Mastering these codes inside Browser DevTools solves 80% of missing-CSS or broken-image bugs in seconds.',
      'Codes starting with `2xx` mean success, `3xx` mean redirects or cache hits, `4xx` point to client/path errors, and `5xx` signal server crashes.',
    ],
    bullets: [
      '`200 OK` / `304 Not Modified`: Asset loaded cleanly (either fresh download or cached reuse).',
      '`301` / `302 Redirect`: Requested URL moved permanently or temporarily (`http` -> `https`).',
      '`404 Not Found`: Most common student error—wrong folder path in `<link href>` or `<img src>`.',
      '`403 Forbidden` / `500 Server Error`: Permission denied or backend runtime failure.',
    ],
    notes:
      'Whenever your CSS file refuses to apply styles to an HTML page, press `F12` -> open the **Network** tab -> refresh the page. If `styles.css` appears in red with `404 Not Found`, your HTML syntax is fine—your folder path is simply pointing to the wrong directory!',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'Chrome DevTools Network Status Codes',
      outputBadge: 'F12 Diagnostics',
      dialogFields: [
        { label: '200 OK', value: 'styles.css loaded cleanly' },
        { label: '301 Moved Permanently', value: 'HTTP auto-upgraded to HTTPS' },
        { label: '404 Not Found', value: 'Broken href or misspelled file path' },
        { label: '500 Internal Server Error', value: 'Backend script crash' },
      ],
      caption: 'Figure 1.6: Diagnosing HTML/CSS asset loading via HTTP status codes.',
    },
  }),
  makeWebSlide({
    code: '1.7',
    title: 'From Raw HTML Text to the Live Browser DOM Tree',
    body: [
      'Browsers do not display raw `<tags>` text; they tokenize bytes into characters, parse tags into JavaScript objects, and build a living parent-child upside-down tree called the **DOM (Document Object Model)**.',
      'Properly nesting tags (`<section><h2>Title</h2></section>`) keeps the DOM tree predictable so CSS selectors like `section > h2` and screen readers traverse content cleanly. Overlapping broken tags (`<b><i>text</b></i>`) force the browser into unpredictable error-recovery guessing.',
    ],
    bullets: [
      'Root Node: `<html>` sits at the top, splitting into `<head>` and `<body>`.',
      'Parent, Child & Sibling: Elements inside `<nav>` are its children; adjacent `<a>` links are siblings.',
      'Void (Self-Closing) Elements: `<img>`, `<meta>`, `<link>`, `<br>`, `<hr>`, `<input>` cannot wrap child content.',
    ],
    notes:
      'Open Chrome DevTools -> **Elements** panel on any live site: what you see there is NOT your raw source file—it is the live parsed DOM! Notice how browsers automatically insert `<tbody>` inside tables or fix unclosed `<p>` tags if you forget.',
    visual: {
      kind: 'web-dom',
      dialogTitle: 'Live Browser DOM Tree Hierarchy',
      outputBadge: 'Parent -> Child',
      webDomTree: [
        { tag: '<html>', role: 'Document root element', depth: 0 },
        { tag: '<head>', role: 'Metadata, title, stylesheet links (invisible)', depth: 1 },
        { tag: '<body>', role: 'Visible rendered viewport tree', depth: 1, highlight: true },
        { tag: '<main>', role: 'Primary page landmark child of body', depth: 2 },
        { tag: '<h1> + <p>', role: 'Sibling text elements inside main', depth: 3 },
      ],
      caption: 'Figure 1.7: How browsers convert HTML source text into a structured DOM tree.',
    },
  }),
  makeWebSlide({
    code: '1.8',
    title: 'Chrome/Edge DevTools: Your Real-Time HTML & CSS Inspection Lab',
    body: [
      'Professional frontend engineers do not guess why a button shifted left or a font stayed tiny—they inspect the live DOM and computed CSS rules inside **Browser DevTools** (`F12`, or `Ctrl+Shift+I` / `Cmd+Option+I`).',
      'Inside the **Elements** tab, you can click any node on screen, temporarily edit HTML text or CSS values live, check **Computed** final pixel values, and toggle mobile device emulation (`Ctrl+Shift+M`) without leaving the browser.',
    ],
    bullets: [
      'Elements Panel: Inspect HTML tree on left; toggle/edit Styles & Box Model on right.',
      'Computed Tab: Shows which CSS rule actually won specificity and final resolved `px` sizes.',
      'Device Toolbar: Simulate `375px` iPhone SE, `768px` tablet, and slow 3G mobile data.',
    ],
    notes:
      'Practice inspecting well-built websites every week! Right-click any navigation bar or grid card you admire -> click **Inspect** -> read how the author structured their semantic HTML tags, flexbox `gap`, padding, and media queries.',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'Browser DevTools Essential Panels',
      outputBadge: 'F12 / Ctrl+Shift+I',
      dialogFields: [
        { label: 'Elements -> Styles', value: 'View & live-test active CSS rules' },
        { label: 'Elements -> Computed', value: 'Trace winning specificity & px size' },
        { label: 'Device Mode (Ctrl+Shift+M)', value: 'Test 375px mobile & 768px tablet' },
        { label: 'Network Tab', value: 'Spot 404 assets & slow payload weights' },
      ],
      caption: 'Figure 1.8: Using DevTools to inspect DOM structure, CSS overrides, and mobile views.',
    },
  }),
  makeWebSlide({
    code: '1.9',
    title: '<!DOCTYPE html> & Preventing Legacy Browser Quirks Mode',
    body: [
      'The very first line of every modern web document must be `<!DOCTYPE html>`. Though it looks like a tag, it is actually a terse parser instruction telling browsers to render CSS using modern **Standards Mode**.',
      'Omitting `<!DOCTYPE html>`—or placing comments or blank text above it in older parsers—pushes browsers into **Quirks Mode**, mimicking 1990s Internet Explorer 5 box-sizing bugs that silently shatter modern Flexbox and Grid layouts.',
    ],
    bullets: [
      'Case-Insensitive: `<!DOCTYPE html>` is cleanest standard convention.',
      'Line 1 Strict Rule: Never put whitespace or HTML before the DOCTYPE declaration.',
      'HTML5 Simplicity: Unlike messy HTML4/XHTML URLs, HTML5 needs zero external DTD schema link.',
    ],
    notes:
      'If a CSS width or table centering mysteriously refuses to behave like every tutorial you read, check Line 1 of your HTML file immediately. Missing `<!DOCTYPE html>` triggers Quirks Mode even in brand-new browsers!',
    visual: {
      kind: 'web-code',
      filename: 'index.html',
      language: 'HTML5',
      codeLines: [
        '<!DOCTYPE html>',
        '<html lang="en">',
        '  <head>...</head>',
        '  <body>...</body>',
        '</html>',
      ],
      previewTitle: 'Browser Parsing Mode',
      previewLines: [
        'Mode: Standards Mode (Full CSS3 Box Model, Flexbox & Grid)',
        'Without Line 1: Triggers legacy Quirks Mode box bugs!',
      ],
      previewAccent: 'Tip: Type ! then Tab in VS Code (Emmet) to emit this skeleton instantly.',
      caption: 'Figure 1.9: Mandatory Line-1 <!DOCTYPE html> declaration enforcing Standards Mode.',
    },
  }),
  makeWebSlide({
    code: '1.10',
    title: 'The Root <html lang="en"> & Writing Direction dir Attribute',
    body: [
      'Immediately beneath the doctype opens `<html lang="en">`. Declaring an accurate IETF language tag (`en`, `fr`, `yo`, `ha`, `ig`, `ar`) tells screen readers which pronunciation voice pack to switch to and helps search engines index regional audiences accurately.',
      'For multilingual or right-to-left scripts like Arabic or Hebrew, pairing `lang="ar"` with `dir="rtl"` automatically flips inline text flow, form controls, and CSS Logical Properties seamlessly.',
    ],
    bullets: [
      '`lang="en"`: Essential WCAG accessibility requirement (Page Has Language).',
      'Sub-Tags: Use `<span lang="fr">bon appétit</span>` inline when quoting foreign phrases.',
      '`dir="ltr" | "rtl"`: Sets baseline reading flow across the entire document.',
    ],
    notes:
      'Automated accessibility audits like Google Lighthouse deduct points immediately if `<html>` lacks a `lang` attribute, because blind screen-reader users hear English read with a distorted French or German accent if their system locale differs.',
    visual: {
      kind: 'web-code',
      filename: 'lang-accessibility.html',
      language: 'HTML5',
      codeLines: [
        '<!DOCTYPE html>',
        '<html lang="en" dir="ltr">',
        '  <body>',
        '    <p>Welcome! <span lang="fr">Merci beaucoup</span>.</p>',
        '  </body>',
        '</html>',
      ],
      previewTitle: 'Assistive Technology Impact',
      previewLines: [
        'Page voice defaults to English',
        'Switches cleanly to French pronunciation for inline phrase',
      ],
      previewAccent: 'Lighthouse Accessibility Check: [html-has-lang] PASSED',
      caption: 'Figure 1.10: Setting document language and reading direction on <html>.',
    },
  }),
  makeWebSlide({
    code: '1.11',
    title: 'Character Encoding <meta charset="UTF-8"> & Special Symbols',
    body: [
      'Inside `<head>`, the very first element should be `<meta charset="UTF-8">`. UTF-8 is the universal Unicode character standard supporting English letters, Naira currency symbols (`₦`), math signs, accented Yoruba/Igbo characters (`ọ`, `ẹ`, `ṣ`, `ń`), and emojis cleanly.',
      'If omitted, browsers may guess legacy Windows-1252 or ASCII encodings, turning currency marks and accented names into garbled symbols (`â‚¦` instead of `₦`).',
    ],
    bullets: [
      'First `<head>` Tag: Place UTF-8 within the first 1,024 bytes so the parser never restarts.',
      'Saves File As UTF-8: Ensure your text editor (VS Code) also saves files with UTF-8 encoding.',
      'No Mojibake: Fixes broken quotes, Naira signs (`₦`), and international names across devices.',
    ],
    notes:
      'Have you ever seen `â€™` instead of an apostrophe `’` or `â‚¦` instead of `₦` on a badly coded site? That visual corruption (called mojibake) happens when a UTF-8 file is read without `<meta charset="UTF-8">` declared early in `<head>`.',
    visual: {
      kind: 'web-code',
      filename: 'head-charset.html',
      language: 'HTML5',
      codeLines: [
        '<head>',
        '  <meta charset="UTF-8" />',
        '  <title>Fee: ₦45,000 · Jos & Lagos</title>',
        '</head>',
      ],
      previewTitle: 'Encoding Result',
      previewLines: [
        'UTF-8 Enabled: Tuition: ₦45,000 — Lagos & Jos ✓',
        'Missing UTF-8: Tuition: â‚¦45,000 â€” Lagos ✗',
      ],
      previewAccent: 'Always declare <meta charset="UTF-8"> as the first line inside <head>.',
      caption: 'Figure 1.11: Preventing character corruption with UTF-8 encoding.',
    },
  }),
  makeWebSlide({
    code: '1.12',
    title: 'The Responsive <meta name="viewport"> Tag Explained',
    body: [
      'Without `<meta name="viewport" content="width=device-width, initial-scale=1.0">`, mobile Safari and Android Chrome pretend they are `980px`-wide desktop monitors and zoom your whole page out until text becomes unreadable tiny dots.',
      '`width=device-width` instructs mobile browsers to match CSS pixel width to the device’s logical screen width (such as `375px` or `412px`), while `initial-scale=1.0` sets an honest 1:1 baseline zoom.',
    ],
    bullets: [
      'Mandatory for Media Queries: `@media (max-width: 600px)` NEVER triggers cleanly without the viewport meta tag!',
      'Never Add `user-scalable=no`: Blocking pinch-to-zoom violates WCAG accessibility for low-vision readers.',
      'Avoid `maximum-scale=1.0`: Let users zoom comfortably whenever inspecting tiny details.',
    ],
    notes:
      'Think of `width=device-width` as telling your phone browser: "Stop shrinking desktop sites down into a postcard—give my responsive CSS the real mobile width so single-column cards stack comfortably!" Never disable user zoom.',
    visual: {
      kind: 'web-responsive',
      dialogTitle: 'Effect of <meta name="viewport"> on Mobile Screens',
      ruleSnippet: '<meta name="viewport" content="width=device-width, initial-scale=1.0">',
      breakpoints: [
        { name: 'Missing Viewport Tag', width: '980px fake width', cols: 'Zoomed-Out Tiny Text', layoutNote: 'Phone shrinks desktop layout; media queries fail' },
        { name: 'With device-width', width: '375px real width', cols: '1 Clean Column', layoutNote: 'Crisp readable 16px text & full-width buttons' },
        { name: 'Pinch Zoom Preserved', width: 'No user-scalable=no', cols: 'WCAG Accessible', layoutNote: 'Low-vision users zoom freely up to 500%' },
      ],
      caption: 'Figure 1.12: Why viewport metadata unlocks true responsive CSS layout.',
    },
  }),
  makeWebSlide({
    code: '1.13',
    title: 'Page <title>, Meta Descriptions & Browser Tab Identity',
    body: [
      'Every page needs a descriptive, unique `<title>` inside `<head>`. Users rely on it to identify open browser tabs and bookmarks, screen readers announce it first on arrival, and Google displays it as the clickable blue link in Search results.',
      'Pair it with `<meta name="description" content="...">` (`140–160` characters) to control the crisp summary snippet shown beneath your Google Search listing.',
    ],
    bullets: [
      'Format Pattern: `[Specific Page Topic] | [Brand Name]` (e.g., `Responsive Web Design | Intech Academy`).',
      'Unique Per Route: Avoid naming every page simply `Home` or `Untitled Document`.',
      'Length Sweet Spot: Keep `<title>` under ~60 characters so search engines do not clip the ending.',
    ],
    notes:
      'When someone opens 12 browser tabs while comparing training academies, a clear `<title>` starting with the page topic (`Courses — Intech Academy` instead of `Intech Digital Academy Ltd — Courses`) lets them recognize your tab in half a second!',
    visual: {
      kind: 'web-code',
      filename: 'seo-head.html',
      language: 'HTML5',
      codeLines: [
        '<title>Responsive Web Design Course | Intech Digital Academy</title>',
        '<meta name="description"',
        '  content="Master semantic HTML5, Flexbox, Grid & WCAG accessibility in Jos, Lagos & online." />',
      ],
      previewTitle: 'Browser Tab & Search Result',
      previewLines: [
        'Tab Label: Responsive Web Design Course | Intech...',
        'Search Snippet: Master semantic HTML5, Flexbox, Grid & WCAG accessibility...',
      ],
      previewAccent: 'Ideal length: Title <= 60 chars · Description 140-160 chars.',
      caption: 'Figure 1.13: Crafting effective <title> and meta descriptions inside <head>.',
    },
  }),
  makeWebSlide({
    code: '1.14',
    title: 'Favicons, Theme Colors & Web Manifest Links in <head>',
    body: [
      'The tiny logo next to your page title in browser tabs and bookmarks is a **favicon**, declared via `<link rel="icon">`. Modern sites provide a sharp vector `.svg` icon plus a fallback `.png` or `.ico` icon.',
      'Adding `<link rel="apple-touch-icon">` customizes how the site looks when saved to an iPhone Home Screen, while `<meta name="theme-color" content="#2E7D32">` tints mobile browser toolbars cleanly.',
    ],
    bullets: [
      'SVG Favicon: Scales crisp across high-DPI Retina screens and supports `@media (prefers-color-scheme: dark)`.',
      'PNG Fallback: Include `32x32` or `180x180` PNG for older browsers and iOS home screen pins.',
      'Relative vs Root Path: Use `/favicon.svg` so nested routes like `/courses/html` still resolve the icon.',
    ],
    notes:
      'Always start icon paths with a leading slash (`/favicon.svg`) rather than `./favicon.svg` on multi-page sites, so sub-pages never hunt inside `/courses/favicon.svg` and throw silent 404 console errors.',
    visual: {
      kind: 'web-code',
      filename: 'head-icons.html',
      language: 'HTML5',
      codeLines: [
        '<link rel="icon" type="image/svg+xml" href="/favicon.svg" />',
        '<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />',
        '<meta name="theme-color" content="#2E7D32" />',
      ],
      previewTitle: 'Browser Chrome Integration',
      previewLines: [
        'Crisp Intech vector logo renders on every browser tab',
        'Mobile address bar & iOS homescreen icon match #2E7D32 brand green',
      ],
      previewAccent: 'Root-leading / path avoids 404 errors on nested sub-routes.',
      caption: 'Figure 1.14: Configuring scalable SVG favicons and mobile theme colors.',
    },
  }),
  makeWebSlide({
    code: '1.15',
    title: 'Linking CSS Stylesheets & Preventing Render-Blocking Scripts',
    body: [
      'Connect external stylesheets in `<head>` using `<link rel="stylesheet" href="/styles.css">`. Placing CSS in `<head>` ensures the browser knows colors and layout before painting pixels, preventing unstyled flash glitches (FOUC).',
      'Conversely, traditional `<script src="app.js">` tags placed inside `<head>` freeze HTML parsing until downloaded. Always place `<script defer src="app.js">` in `<head>` or put scripts right before `</body>`.',
    ],
    bullets: [
      'Stylesheet Order Matters: Load third-party resets/fonts FIRST, then your custom `styles.css` last so your rules win ties.',
      '`defer` Attribute: Downloads JS in parallel during HTML parsing and executes safely in order after DOM is built.',
      '`type="module"`: Modern ES Modules automatically defer execution by default.',
    ],
    notes:
      'If a script without `defer` sits inside `<head>` and tries `document.querySelector(".btn")`, it returns `null` because `<body>` has not even been parsed yet! Using `<script defer>` fixes both page speed and null DOM bugs simultaneously.',
    visual: {
      kind: 'web-code',
      filename: 'head-assets.html',
      language: 'HTML5',
      codeLines: [
        '<head>',
        '  <link rel="stylesheet" href="/css/reset.css" />',
        '  <link rel="stylesheet" href="/css/main.css" />',
        '  <script src="/js/app.js" defer></script>',
        '</head>',
      ],
      previewTitle: 'Loading Order Guarantees',
      previewLines: [
        '1. reset.css normalizes browser defaults',
        '2. main.css overrides with brand styles',
        '3. app.js downloads non-blocking and runs after DOM ready',
      ],
      previewAccent: 'Never put blocking <script> tags in <head> without defer or type="module".',
      caption: 'Figure 1.15: Optimal stylesheet cascade order and non-blocking script loading.',
    },
  }),
  makeWebSlide({
    code: '1.16',
    title: 'HTML Entities, Escaping Reserved Characters & Whitespace Rules',
    body: [
      'Because browsers treat `<` and `>` as markup delimiters, typing raw `5 < 10` or showing HTML tag examples directly inside prose can confuse the parser. **HTML Entities** encode reserved or special glyphs safely.',
      'Also remember that HTML collapses multiple spaces, tabs, and line breaks inside text into a **single space**—use CSS padding/margin for spacing, and `&nbsp;` sparingly only to prevent awkward line wraps (like keeping `₦45,000` or `10 kg` together).',
    ],
    bullets: [
      '`&lt;` (`<`), `&gt;` (`>`), `&amp;` (`&`), `&quot;` (`"`): Essential when displaying code tutorials or escaping user input.',
      '`&copy;` (`©`), `&mdash;` (`—`), `&middot;` (`·`), `&nbsp;` (non-breaking space).',
      'Security Defense: Escaping `<` to `&lt;` stops XSS script injection inside comment boxes.',
    ],
    notes:
      'Never use strings of `&nbsp;&nbsp;&nbsp;&nbsp;` to indent paragraphs or center headings! That breaks horribly on smaller mobile widths. Keep HTML text clean and control indentation or alignment strictly with CSS.',
    visual: {
      kind: 'web-code',
      filename: 'entities.html',
      language: 'HTML5',
      codeLines: [
        '<p>Use &lt;main&gt; &amp; &lt;footer&gt; landmarks.</p>',
        '<p>&copy; 2027 Intech Academy &mdash; Lagos &amp; Jos</p>',
        '<p>Price: &#8358;45,000</p>',
      ],
      previewTitle: 'Browser Output',
      previewLines: [
        'Use <main> & <footer> landmarks.',
        '© 2027 Intech Academy — Lagos & Jos',
        'Price: ₦45,000',
      ],
      previewAccent: 'HTML collapses 10 spaces in code down to 1 single space visually.',
      caption: 'Figure 1.16: Rendering reserved characters safely using HTML entities.',
    },
  }),
  makeWebSlide({
    code: '1.17',
    title: 'HTML Comments & Maintainable Source Formatting',
    body: [
      'Write developer notes directly inside markup using `<!-- Your note here -->`. Browsers completely ignore comments during visual rendering, making them ideal for labeling major layout regions (`<!-- Primary Course Grid -->`) or temporarily hiding unfinished sections.',
      'Consistent 2-space indentation for every nested child element makes missing closing tags (`</div>`, `</section>`) instantly visible at a glance.',
    ],
    bullets: [
      'Syntax: Opens with `<!--`, closes with `-->`; never put `--` inside comment body text.',
      'Security Warning: HTML comments ARE still visible if anyone clicks **View Page Source**—never store passwords or admin secrets in HTML comments!',
      'Tooling: Enable **Format on Save (Prettier)** in VS Code to align tags cleanly every time.',
    ],
    notes:
      'Beginners often waste hours hunting a broken Flexbox layout only to discover one missing `</div>` closing tag threw off the entire parent-child structure. Consistent indentation + clicking a tag in VS Code to highlight its matching closing tag saves hours.',
    visual: {
      kind: 'web-code',
      filename: 'formatting.html',
      language: 'HTML5',
      codeLines: [
        '<!-- Hero Banner Section -->',
        '<section class="hero">',
        '  <div class="container">',
        '    <h1>Master HTML5 & CSS3</h1>',
        '  </div>',
        '</section>',
      ],
      previewTitle: 'Readability Inspection',
      previewLines: [
        '2-space indentation clarifies parent/child nesting',
        'Comments remain hidden in UI but visible in View Source',
      ],
      previewAccent: 'Never leave API keys or private notes inside HTML comments!',
      caption: 'Figure 1.17: Clean indentation and non-sensitive HTML comments.',
    },
  }),
  makeWebSlide({
    code: '1.18',
    title: 'Attributes, Boolean Flags & Custom data-* Attributes',
    body: [
      'HTML elements accept **attributes** inside their opening tag (`<a href="/courses" class="btn">`) to configure behavior. Values should always be wrapped consistently in double quotes (`"`).',
      'Some flags—called **boolean attributes** (`disabled`, `required`, `hidden`, `checked`, `controls`, `defer`)—are active simply by being present, regardless of value. Custom `data-*` attributes (`data-course-id="course02"`) attach clean metadata for CSS or JavaScript hooks.',
    ],
    bullets: [
      'Global Attributes: `id`, `class`, `title`, `lang`, `hidden`, `tabindex`, `aria-*`, `data-*` work on any HTML tag.',
      'Boolean Trap: Writing `disabled="false"` in HTML STILL disables the button because the attribute name exists!',
      '`id` Uniqueness Rule: Never reuse the exact same `id="card"` on multiple elements—use `class="card"`.',
    ],
    notes:
      'One classic beginner mistake is writing `<input disabled="false">` thinking it enables the field. Because HTML only checks whether `disabled` is present on the tag, omit the attribute completely to enable the control!',
    visual: {
      kind: 'web-code',
      filename: 'attributes.html',
      language: 'HTML5',
      codeLines: [
        '<button type="submit" class="btn" data-track="web">',
        '  Enroll Now',
        '</button>',
        '<input type="email" required autocomplete="email" />',
        '<!-- Trap: disabled="false" STILL disables the button! -->',
      ],
      previewTitle: 'Attribute Rules',
      previewLines: [
        'class -> Reusable across many elements',
        'id -> Strictly unique per page',
        'required -> Boolean flag (presence = true)',
      ],
      previewAccent: 'Boolean attributes turn ON whenever present in the opening tag.',
      caption: 'Figure 1.18: Standard, boolean, and custom data-* attribute conventions.',
    },
  }),
  makeWebSlide({
    code: '1.19',
    title: 'Why Semantic HTML Landmarks Beat Generic <div> Soup',
    body: [
      'Before HTML5, developers wrapped every banner, menu, sidebar, and footer in meaningless `<div id="header">`, `<div class="nav">`, and `<div id="footer">` boxes—a pattern known as **"div soup"**.',
      'Semantic HTML5 landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`) broadcast structural roles directly to screen readers (letting blind users jump straight to `<main>` with one keystroke), search engines, and browser Reader Modes.',
    ],
    bullets: [
      'Screen Reader Landmarks: VoiceOver and NVDA expose a Landmarks Menu listing `<nav>`, `<main>`, and `<footer>` instantly.',
      'Search SEO Signal: Google weighs keywords inside `<main>` and `<article>` more meaningfully than footer links.',
      'When to Use `<div>`: Strictly as a **last-resort styling wrapper** (for Flexbox/Grid containers) when no semantic meaning exists.',
    ],
    notes:
      'Does a `<main>` tag look visually different from a `<div>` by default? No—both are plain block containers visually! The difference is semantic meaning inside the browser accessibility tree and maintainability for every human engineer reading your file.',
    visual: {
      kind: 'web-dom',
      dialogTitle: 'Semantic HTML5 Page Wireframe vs Div Soup',
      outputBadge: 'Accessibility Tree',
      webDomTree: [
        { tag: '<header>', role: 'banner landmark · Site logo & utility bar', depth: 0 },
        { tag: '<nav aria-label="Main">', role: 'navigation landmark · Primary links', depth: 1 },
        { tag: '<main>', role: 'main landmark · Unique page content (1 per page)', depth: 0, highlight: true },
        { tag: '<article>', role: 'article · Standalone course card or post', depth: 1 },
        { tag: '<aside>', role: 'complementary · Related links or callout sidebar', depth: 1 },
        { tag: '<footer>', role: 'contentinfo landmark · Copyright & campuses', depth: 0 },
      ],
      caption: 'Figure 1.19: Mapping semantic HTML5 landmarks directly to accessibility roles.',
    },
  }),
  makeWebSlide({
    code: '1.20',
    title: '<header> & <nav>: Designing Clean Top-Level Page Landmarks',
    body: [
      'The `<header>` element wraps introductory content—typically a brand wordmark, primary navigation `<nav>`, or an article’s opening headline and author byline. Yes: `<header>` can appear both at the top of `<body>` and inside individual `<article>` cards!',
      'Reserve `<nav>` strictly for **major navigation link groups** (such as main site navigation, sidebar table of contents, or pagination)—not every isolated footer privacy link.',
    ],
    bullets: [
      'Banner Landmark Rule: `<header>` directly inside `<body>` acts as the global `banner` landmark; inside `<article>` it stays local.',
      'Multiple `<nav>` Landmarks: Label each with `aria-label` (`aria-label="Primary"` vs `aria-label="Breadcrumb"`) when two `<nav>` blocks exist.',
      'List Structure: Wrap menu links in `<nav><ul><li><a href="...">` so screen readers announce item counts ("Navigation, list of 5 items").',
    ],
    notes:
      'Wrapping navbar links in `<ul>` + `<li>` (styled horizontally with Flexbox + `list-style: none`) lets screen-reader users know upfront how many links sit inside the menu instead of hearing five links run together.',
    visual: {
      kind: 'web-code',
      filename: 'header-nav.html',
      language: 'HTML5',
      codeLines: [
        '<header class="site-header">',
        '  <a href="/" class="brand">Intech Academy</a>',
        '  <nav aria-label="Primary">',
        '    <ul class="nav-list">',
        '      <li><a href="/courses">Courses</a></li>',
        '      <li><a href="/admission">Admission</a></li>',
        '    </ul>',
        '  </nav>',
        '</header>',
      ],
      previewTitle: 'Accessibility Announcement',
      previewLines: [
        'Banner landmark -> Link: Intech Academy',
        'Primary Navigation landmark -> List (2 items): Courses, Admission',
      ],
      previewAccent: 'Always differentiate multiple <nav> elements with aria-label.',
      caption: 'Figure 1.20: Semantic <header> and <nav> menu markup.',
    },
  }),
  makeWebSlide({
    code: '1.21',
    title: '<main>, <section> & <article>: Choosing the Right Container',
    body: [
      'Developers frequently confuse `<section>`, `<article>`, and `<div>`. Use `<main>` around the **unique central content** of the page (excluding repeated headers, sidebars, and footers)—strictly **one visible `<main>`** per document.',
      'Choose `<article>` for **self-contained compositions** that still make total sense if syndicated independently in an RSS reader (blog posts, product cards, testimonials). Choose `<section>` for **thematic chapters** that logically need a heading (`<h2>`–`<h6>`).',
    ],
    bullets: [
      'Litmus Test for `<article>`: "Could I share or embed this single block on another site and it still makes complete sense?"',
      'Litmus Test for `<section>`: "Does this represent a distinct titled chapter of the page?" (Always place an `<h2>`–`<h6>` inside).',
      'Litmus Test for `<div>`: "Is this box purely for CSS layout/styling with no semantic theme?"',
    ],
    notes:
      'Think of a newspaper: the whole central news sheet is `<main>`; the Sports chapter is `<section>` (`<h2>Sports</h2>`); each individual match report that could be clipped out with scissors and mailed to a friend is an `<article>`!',
    visual: {
      kind: 'web-dom',
      dialogTitle: 'Semantic Decision Tree: <main> vs <section> vs <article>',
      outputBadge: 'Meaning First',
      webDomTree: [
        { tag: '<main id="content">', role: 'One unique central body area (target of Skip Link)', depth: 0, highlight: true },
        { tag: '<section aria-labelledby="pop-title">', role: 'Thematic chapter with <h2 id="pop-title">Popular Courses</h2>', depth: 1 },
        { tag: '<article>', role: 'Self-contained course card (title + summary + link)', depth: 2 },
        { tag: '<div class="grid-wrapper">', role: 'Pure CSS layout container (zero semantic weight)', depth: 2 },
      ],
      caption: 'Figure 1.21: Separating structural semantics from pure CSS layout wrappers.',
    },
  }),
  makeWebSlide({
    code: '1.22',
    title: '<aside> & <footer>: Complementary Context & Page Closures',
    body: [
      'The `<aside>` tag denotes content **tangentially related** to surrounding prose—such as a sidebar glossary, pull quote, table of contents, or promotional cohort box. Removing `<aside>` should still leave `<main>` completely understandable.',
      'The `<footer>` closes a page or `<article>` with copyright notices, campus addresses, secondary site links, or author bios.',
    ],
    bullets: [
      'Global Footer: When placed directly inside `<body>`, `<footer>` acts as the document `contentinfo` landmark.',
      'Article Footer: Can sit inside `<article>` holding publication date, tags, or share buttons.',
      'Avoid Overstuffing `<aside>`: Keep sidebars complementary rather than burying essential core actions.',
    ],
    notes:
      'When linking `aria-label` or structuring `<aside>`, remember: a navigation sidebar filled only with primary links belongs in `<nav>`, whereas a callout card listing "Jos & Lagos Campus Hours" beside an admissions form belongs in `<aside>`.',
    visual: {
      kind: 'web-code',
      filename: 'aside-footer.html',
      language: 'HTML5',
      codeLines: [
        '<div class="two-col">',
        '  <main><h1>Admissions Guide</h1>...</main>',
        '  <aside aria-label="Campus Hours">',
        '    <h2>Jos &amp; Lagos Centers</h2>',
        '    <p>Mon–Sat · 9:00 AM – 5:00 PM</p>',
        '  </aside>',
        '</div>',
        '<footer><p>&copy; 2027 Intech Digital Academy</p></footer>',
      ],
      previewTitle: 'Landmark Roles Exposed',
      previewLines: [
        'Main -> Admissions Guide',
        'Complementary (Campus Hours) -> Jos & Lagos Centers',
        'Contentinfo -> © 2027 Intech Digital Academy',
      ],
      previewAccent: 'Skip-to-content links jump right into <main> past headers and asides.',
      caption: 'Figure 1.22: Structuring complementary <aside> and global <footer> landmarks.',
    },
  }),
  makeWebSlide({
    code: '1.23',
    title: 'Heading Hierarchy (<h1> to <h6>) & Document Outline Discipline',
    body: [
      'HTML offers six heading levels from `<h1>` (most important) down to `<h6>`. Rather than visual font sizes, headings create a nested **Table of Contents outline** used by Google crawlers and screen-reader shortcuts (`H` key jumps heading-to-heading).',
      'Always begin a page with **one clear `<h1>`**, use `<h2>` for major sections, and `<h3>` for cards or sub-topics inside an `<h2>`—never skipping levels (`<h1>` straight to `<h4>`) simply because you wanted smaller text.',
    ],
    bullets: [
      'One `<h1>` Rule: Reserve `<h1>` for the page’s primary headline—never wrap the navbar logo in `<h1>` on sub-pages!',
      'Sequential Nesting: `h1 -> h2 -> h3` without gaps.',
      'Visual Size Independence: Control visual sizing via CSS (`font-size`), not by abusing `<h5>` for aesthetics.',
    ],
    notes:
      'Think of `<h1>–<h6>` like an outline in Microsoft Word: if a designer hands you a tiny `12px` uppercase section label above a large `48px` title, decide which element is actually the heading semantically, and style sizes cleanly with CSS classes!',
    visual: {
      kind: 'web-dom',
      dialogTitle: 'Valid Heading Outline Tree vs Broken Skipped Levels',
      outputBadge: '<h1> -> <h2> -> <h3>',
      webDomTree: [
        { tag: '<h1>', role: 'Responsive Web Design Mastery (Main Page Title)', depth: 0, highlight: true },
        { tag: '<h2>', role: 'Module I: Semantic HTML5 Foundations', depth: 1 },
        { tag: '<h3>', role: 'Hyperlinks & Navigation Patterns', depth: 2 },
        { tag: '<h3>', role: 'Accessible Data Tables', depth: 2 },
        { tag: '<h2>', role: 'Module II: CSS3 Box Model & Typography', depth: 1 },
      ],
      caption: 'Figure 1.23: Logical sequential heading hierarchy without skipped levels.',
    },
  }),
  makeWebSlide({
    code: '1.24',
    title: 'Paragraphs, Line Breaks (<br>) & Thematic Dividers (<hr>)',
    body: [
      'Wrap prose blocks in `<p>` elements. Browsers automatically give `<p>` clean top/bottom margins in their default stylesheet, making articles readable even before custom CSS loads.',
      'Reserve `<br>` strictly for **meaningful line breaks inside prose** (like mailing addresses or poetry lines)—never stack `<br><br><br>` to push buttons downward. Use `<hr>` strictly for a **thematic shift between topics**, not as a decorative border under a heading.',
    ],
    bullets: [
      'Spacing Rule: Use CSS `margin-bottom` or Flexbox/Grid `gap` for vertical space—never `<br><br>`.',
      '`<hr>` Meaning: Represents a scene break or topic transition; style visually with CSS `border-top`.',
      'Line Measure: Keep `<p>` lines comfortably around `60ch–75ch` width using CSS `max-width`.',
    ],
    notes:
      'Whenever screen readers encounter `<br>`, many pause awkwardly mid-sentence, and stacking `<br>` tags causes jarring layout gaps on narrow phones. Keep paragraphs semantic and handle vertical rhythm completely in CSS.',
    visual: {
      kind: 'web-code',
      filename: 'prose-breaks.html',
      language: 'HTML5',
      codeLines: [
        '<!-- GOOD: Postal address uses <br> genuinely -->',
        '<address>',
        '  Intech Digital Hub<br />',
        '  14 Ahmadu Bello Way, Jos',
        '</address>',
        '<!-- BAD: Never stack <br><br> for vertical margin! -->',
      ],
      previewTitle: 'Proper Usage Check',
      previewLines: [
        'Address lines break cleanly at street boundary',
        'Spacing between sections controlled via CSS margin/gap',
      ],
      previewAccent: '<hr> denotes a thematic topic shift, not a purely decorative rule.',
      caption: 'Figure 1.24: Proper use of <p>, <br>, and <hr> in HTML5 prose.',
    },
  }),
  makeWebSlide({
    code: '1.25',
    title: 'Inline Text Emphasis: <strong> vs <b> and <em> vs <i>',
    body: [
      'HTML5 draws a crisp distinction between **semantic meaning** and legacy visual formatting. While `<strong>` and `<b>` both render bold visually by default, `<strong>` conveys **urgent seriousness or importance** (`<strong>Warning:</strong> Irreversible action`).',
      'Similarly, `<em>` conveys **spoken stress emphasis** that alters sentence meaning (*I* said Tuesday, vs I said *Tuesday*), whereas `<i>` denotes foreign words, technical terms, or book titles in alternate voice.',
    ],
    bullets: [
      '`<strong>`: Important warnings, deadlines, key terms; `<b>`: Keywords or product names with zero extra urgency.',
      '`<em>`: Vocal stress emphasis affecting sentence nuance; `<i>`: Taxonomic names, ships, foreign idioms.',
      'Never use `<strong>` on entire headings just to make fonts heavier—style headings with CSS `font-weight: 700`.',
    ],
    notes:
      'Screen readers intentionally change vocal tone or pitch when reading `<em>` and `<strong>`, whereas `<b>` and `<i>` usually read with flat normal inflection. Picking the true semantic tag gives assistive users the author’s exact intended nuance!',
    visual: {
      kind: 'web-code',
      filename: 'text-emphasis.html',
      language: 'HTML5',
      codeLines: [
        '<p><strong>Deadline:</strong> Submit by Friday 5 PM.</p>',
        '<p>Make sure you <em>never</em> share API keys publicly.</p>',
        '<p>We say <i lang="fr">c&apos;est la vie</i> in design reviews.</p>',
      ],
      previewTitle: 'Screen Reader Tone',
      previewLines: [
        'Deadline: (High importance) Submit by Friday 5 PM.',
        'never (Stressed inflection) share API keys publicly.',
      ],
      previewAccent: 'Use CSS font-weight / font-style when styling purely for aesthetics.',
      caption: 'Figure 1.25: Semantic importance (<strong>, <em>) vs voice shifts (<b>, <i>).',
    },
  }),
  makeWebSlide({
    code: '1.26',
    title: 'Highlighting, Edits & Annotations: <mark>, <del>, <ins>, <small>',
    body: [
      'Rich editorial pages—like search results, pricing updates, and legal agreements—benefit from specialized inline HTML5 tags. `<mark>` highlights matching search terms cleanly in yellow/green, while `<del>` and `<ins>` track deleted vs newly inserted pricing or contract revisions.',
      '`<small>` is no longer just a font-shrinker: in HTML5 it semantically represents **side comments, fine print, and copyright disclaimers**.',
    ],
    bullets: [
      '`<mark>`: Highlights user-relevant text (e.g., matching search query words).',
      '`<del>` & `<ins>`: Strikethrough and underlined semantic document revisions (`datetime` attribute optional).',
      '`<sub>` & `<sup>`: Mathematical subscripts (`H<sub>2</sub>O`) and exponents/footnotes (`x<sup>2</sup>`).',
    ],
    notes:
      'When displaying discounted course fees like `₦60,000 -> ₦45,000`, using `<del>₦60,000</del> <ins>₦45,000</ins>` (paired with subtle screen-reader helper text) tells assistive tech which price was crossed out and which price is active!',
    visual: {
      kind: 'web-code',
      filename: 'editorial-tags.html',
      language: 'HTML5',
      codeLines: [
        '<p>Course fee: <del>₦60,000</del> <ins>₦45,000</ins></p>',
        '<p>Chemical formula: H<sub>2</sub>O · Area: m<sup>2</sup></p>',
        '<p>Matched keyword: <mark>Flexbox</mark> layout guide</p>',
        '<small>Terms apply to 2027 Jos &amp; Lagos cohorts.</small>',
      ],
      previewTitle: 'Rendered Semantic Semantics',
      previewLines: [
        'Price shows crossed old fee + clear new fee',
        'Water formula & square meter notation align properly',
      ],
      previewAccent: 'Semantic tags make search snippets, pricing diffs, and math crystal clear.',
      caption: 'Figure 1.26: Semantic annotations for edits, math, search highlights, and fine print.',
    },
  }),
  makeWebSlide({
    code: '1.27',
    title: 'Technical & Code Semantics: <code>, <pre>, <kbd> & <samp>',
    body: [
      'Technical documentation, blogs, and academies require distinct markup for computer instructions. Wrap inline tag/variable names in `<code>`, wrap user keyboard shortcuts in `<kbd>` (`<kbd>Ctrl</kbd>+<kbd>S</kbd>`), and wrap terminal output samples in `<samp>`.',
      'To preserve line breaks and whitespace indentation inside multi-line code blocks, nest `<code>` cleanly inside `<pre>` (`<pre><code>...</code></pre>`).',
    ],
    bullets: [
      '`<code>`: Inline or block source code (`display: grid;`).',
      '`<pre>`: Preformatted block preserving exact spaces and newlines (pair with `overflow-x: auto` in CSS!).',
      '`<kbd>`: Keyboard keys (`Ctrl + K`), voice commands, or menu input prompts.',
    ],
    notes:
      'CRITICAL CSS TIP: Multi-line `<pre><code>` blocks do NOT wrap long code lines automatically! Always add `overflow-x: auto;` on `<pre>` in your stylesheet so long code lines scroll cleanly inside their card instead of blowing out mobile screen width.',
    visual: {
      kind: 'web-code',
      filename: 'code-semantics.html',
      language: 'HTML5',
      codeLines: [
        '<p>Press <kbd>Ctrl</kbd> + <kbd>S</kbd> to save.</p>',
        '<pre><code>.card {',
        '  display: flex;',
        '}</code></pre>',
        '<p>Terminal prints: <samp>Build succeeded!</samp></p>',
      ],
      previewTitle: 'Developer Docs Styling',
      previewLines: [
        'Keyboard shortcuts look like physical keycaps',
        'Preformatted CSS keeps 2-space indentation intact',
      ],
      previewAccent: 'Always pair <pre> with overflow-x: auto in CSS to guard mobile width.',
      caption: 'Figure 1.27: Marking up code snippets, keyboard shortcuts, and terminal samples.',
    },
  }),
  makeWebSlide({
    code: '1.28',
    title: 'Quotations & Definitions: <blockquote>, <q>, <cite>, <abbr> & <dfn>',
    body: [
      'Use `<blockquote>` (with optional `cite="https://..."` URL) for standalone multi-line quotations and testimonials, and `<q>` for short inline quotes (browsers automatically wrap `<q>` in smart curly quotation marks!).',
      'Use `<cite>` strictly for the **title of a creative work** (book, specification, film), `<abbr title="Cascading Style Sheets">CSS</abbr>` for abbreviations with tooltip expansion, and `<dfn>` where a new term is first defined.',
    ],
    bullets: [
      '`<blockquote>` + `<footer>` or `<figcaption>` inside `<figure>`: Clean pattern for student testimonials.',
      '`<cite>`: Represents work title ("MDN Web Docs"), NOT a person’s name unless citing a work directly.',
      '`<abbr title="...">`: Gives beginners instant hover explanations on unfamiliar acronyms.',
    ],
    notes:
      'Combining `<figure><blockquote>...</blockquote><figcaption>— Amina Yusuf, Alumni</figcaption></figure>` is the official W3C gold-standard markup for attributed testimonials and client reviews.',
    visual: {
      kind: 'web-code',
      filename: 'quotes-abbr.html',
      language: 'HTML5',
      codeLines: [
        '<figure>',
        '  <blockquote>"Building 5 projects got me hired!"</blockquote>',
        '  <figcaption>&mdash; Amina Yusuf, Graduate</figcaption>',
        '</figure>',
        '<p>Master <abbr title="Cascading Style Sheets">CSS</abbr> today.</p>',
      ],
      previewTitle: 'Editorial Clarity',
      previewLines: [
        'Testimonial quote tied structurally to author caption',
        'Hovering "CSS" reveals full "Cascading Style Sheets" title',
      ],
      previewAccent: 'Wrap attributed quotes in <figure> + <blockquote> + <figcaption>.',
      caption: 'Figure 1.28: Structured blockquotes, citations, and accessible abbreviations.',
    },
  }),
  makeWebSlide({
    code: '1.29',
    title: 'Machine-Readable Dates & Contact Info: <time> and <address>',
    body: [
      'Humans read *"Next Cohort: Sept 14, 2027"* effortlessly, while search engines and calendar tools rely on standard **ISO-8601 dates** inside `<time datetime="2027-09-14">Sept 14, 2027</time>`.',
      'Similarly, `<address>` does not mark up every street on the internet—it strictly designates **contact information for the author or owner** of the surrounding `<article>` or `<body>` (email, phone, campus office).',
    ],
    bullets: [
      '`<time datetime="YYYY-MM-DD">`: Powers rich search snippets and event calendars accurately.',
      '`<time datetime="PT5M">`: Even expresses durations (`5 min read`) cleanly in ISO format!',
      '`<address>`: Can wrap `<a href="mailto:...">`, `<a href="tel:...">`, and physical campus coordinates.',
    ],
    notes:
      'Do not put a customer’s random shipping address inside `<address>`—reserve `<address>` specifically for contact details belonging to the document or article owner (like Intech Academy admissions in Jos and Lagos).',
    visual: {
      kind: 'web-code',
      filename: 'time-address.html',
      language: 'HTML5',
      codeLines: [
        '<p>Cohort starts <time datetime="2027-09-14">September 14, 2027</time>.</p>',
        '<address>',
        '  Admissions: <a href="mailto:hello@intech.org.ng">hello@intech.org.ng</a><br />',
        '  Jos &amp; Lagos Campuses',
        '</address>',
      ],
      previewTitle: 'Machine + Human Output',
      previewLines: [
        'Users read "September 14, 2027"; bots read ISO 2027-09-14',
        '<address> links contact owner directly in footer',
      ],
      previewAccent: 'Always match ISO YYYY-MM-DD inside datetime for global consistency.',
      caption: 'Figure 1.29: Exposing machine-readable timestamps and contact ownership.',
    },
  }),
  makeWebSlide({
    code: '1.30',
    title: 'Auditing Your Semantic Document Outline Like a Senior Engineer',
    body: [
      'Before writing a single line of CSS, professional developers test their raw `.html` page **without any stylesheet** (or inside a screen-reader landmarks viewer). If the unstyled page reads cleanly from top to bottom with obvious hierarchy, your HTML foundation is rock solid.',
      'Ask four questions: Is there one `<h1>`? Are headings nested sequentially? Do buttons `<button>` perform actions while links `<a>` navigate URLs? Are landmarks clearly separated?',
    ],
    bullets: [
      'Link vs Button Rule: **Links (`<a href>`) GO somewhere (URL/hash); Buttons (`<button>`) DO something (modal, submit, toggle)!**',
      'Never attach `onClick` to a `<div>` or `<span>` for interactive buttons—keyboard users cannot `Tab` to them or press `Enter`!',
      'Validate markup cleanly via the **W3C Markup Validator** to catch stray unclosed tags.',
    ],
    notes:
      'Repeat this rule until it is reflex: **"If it changes the URL or scrolls to a section, use `<a href>`. If it submits a form, opens a drawer, or toggles dark mode, use `<button type="button">`."** Never build clickable `<div>` buttons!',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'Semantic Audit Checklist Before Adding CSS',
      outputBadge: 'Link vs Button Rule',
      dialogFields: [
        { label: '<a href="/courses">', value: 'Navigation -> Always goes to a URL' },
        { label: '<button type="button">', value: 'Action -> Opens modal / toggles tab' },
        { label: '<div onclick="...">', value: 'ANTI-PATTERN -> Fails keyboard Tab!' },
        { label: 'Headings Check', value: 'Single <h1> -> sequential <h2> -> <h3>' },
      ],
      caption: 'Figure 1.30: Crucial HTML5 semantic quality checks before styling.',
    },
  }),
  makeWebSlide({
    code: '1.31',
    title: 'Hyperlinks (<a href>): Descriptive Labels & Target Mechanics',
    body: [
      'The anchor tag `<a href="destination">Label</a>` turns text, cards, or logos into navigable hyperlinks—the foundational power of the World Wide Web. Every link requires a valid `href` attribute to remain keyboard-focusable.',
      'Always write **descriptive link text** that makes sense out of context (`Download Excel Syllabus (PDF)` rather than `Click here` or `Read more`), because screen-reader users frequently browse a standalone list of every link on a page.',
    ],
    bullets: [
      'Keyboard Accessibility: Without `href`, `<a>` drops out of the `Tab` focus order entirely.',
      'Descriptive Text: Helps both screen readers and Google Search understand the destination page.',
      'Underline Cue: Keep underlines (or unmistakable focus/color+border affordance) on inline prose links.',
    ],
    notes:
      'Think about how annoying it is when a screen reader announces *"Link: click here. Link: click here. Link: learn more."* Always make the clickable text name the exact destination.',
    visual: {
      kind: 'web-code',
      filename: 'links.html',
      language: 'HTML5',
      codeLines: [
        '<!-- BAD: Ambiguous out of context -->',
        '<p>To enroll today, <a href="/admission">click here</a>.</p>',
        '<!-- GOOD: Self-explanatory anchor text -->',
        '<p><a href="/admission">Apply for 2027 Cohort Admission</a>.</p>',
      ],
      previewTitle: 'Screen Reader Links Menu',
      previewLines: [
        'Bad: "click here" (gives zero destination hint)',
        'Good: "Apply for 2027 Cohort Admission" (clear & searchable)',
      ],
      previewAccent: 'Descriptive link labels simultaneously boost WCAG compliance and SEO.',
      caption: 'Figure 1.31: Writing clear, accessible anchor link labels.',
    },
  }),
  makeWebSlide({
    code: '1.32',
    title: 'Absolute URLs vs Relative & Root-Relative File Paths',
    body: [
      'Linking to external websites requires full **Absolute URLs** including `https://` (`https://intech.org.ng`). Linking between your own files uses **Relative Paths** (`./about.html`, `../images/logo.png`) or **Root-Relative Paths** (`/courses/html.html`).',
      'Mastering `./` (current directory), `../` (one folder up), and `/` (site root) eliminates 90% of broken images and missing CSS stylesheets when moving projects from your laptop to live servers.',
    ],
    bullets: [
      '`href="styles.css"`: Looks inside the EXACT same folder as the current HTML file.',
      '`href="../styles.css"`: Steps UP one parent directory, then opens `styles.css`.',
      '`href="/css/styles.css"`: Starts cleanly from the domain root—safest on live servers (`http://localhost:3000/css/styles.css`).',
    ],
    notes:
      'Note one important quirk: root-relative paths (`/css/styles.css`) work brilliantly via a local dev server (`Vite`, `Live Server`, or `localhost`), whereas opening an `.html` file via `file://C:/Users/...` looks at your hard drive root! Always preview sites through a local dev server.',
    visual: {
      kind: 'web-code',
      filename: 'folder-paths.txt',
      language: 'HTML5',
      codeLines: [
        'project/',
        '  index.html          -> href="css/main.css"',
        '  css/main.css',
        '  pages/courses.html  -> href="../css/main.css"  (up 1 folder)',
        '  pages/courses.html  -> href="/css/main.css"    (from site root)',
      ],
      previewTitle: 'Path Resolution Check',
      previewLines: [
        'Same folder: filename.ext or ./filename.ext',
        'Parent folder: ../sibling/file.ext',
        'Server root: /folder/file.ext',
      ],
      previewAccent: 'Always preview HTML/CSS projects via Live Server or Vite, not double-clicking file://.',
      caption: 'Figure 1.32: Navigating folder trees accurately with relative and root paths.',
    },
  }),
  makeWebSlide({
    code: '1.33',
    title: 'External Links (noopener), Downloads & In-Page Hash Anchors',
    body: [
      'Adding `target="_blank"` opens an external link in a new browser tab. Whenever you use `target="_blank"`, **always pair it with `rel="noopener noreferrer"`** to protect visitors against reverse-tabnabbing security exploits and isolate process memory.',
      'For same-page jumps (like a "Back to Top" button or "Skip to Main Content" link), point `href="#main-content"` to an element with `id="main-content"`. Add `download="Syllabus.pdf"` when linking downloadable files.',
    ],
    bullets: [
      'Security Flag: `rel="noopener"` stops the newly opened external tab from reading `window.opener`.',
      'Skip Link Pattern: First element inside `<body>` -> `<a href="#main-content" class="skip-link">Skip to main content</a>`.',
      '`download` Attribute: Prompts file download for same-origin PDFs, CSVs, or certificates.',
    ],
    notes:
      'On long pages like documentation or course directories, pair `<a href="#pricing">` with CSS `html { scroll-behavior: smooth; }` AND `scroll-margin-top: 88px;` on the target `<section>` so sticky top navbars do not cover the heading when scrolling!',
    visual: {
      kind: 'web-code',
      filename: 'special-links.html',
      language: 'HTML5',
      codeLines: [
        '<!-- External safe tab -->',
        '<a href="https://intech.org.ng" target="_blank" rel="noopener noreferrer">',
        '  Visit Intech Main Site',
        '</a>',
        '<!-- Same-page jump + download -->',
        '<a href="#syllabus">Jump to Syllabus</a>',
        '<a href="/files/rwd.pdf" download="RWD-Syllabus.pdf">Download PDF</a>',
      ],
      previewTitle: 'Link Behaviors',
      previewLines: [
        'External URL -> Opens safely in isolated tab',
        '#syllabus -> Scrolls smoothly to id="syllabus"',
      ],
      previewAccent: 'Pair scroll targets with CSS scroll-margin-top under sticky headers.',
      caption: 'Figure 1.33: Secure external tabs, download triggers, and smooth anchor jumps.',
    },
  }),
  makeWebSlide({
    code: '1.34',
    title: 'Action Schemes: mailto:, tel: & Click-to-WhatsApp Links',
    body: [
      'Hyperlinks also trigger device apps directly when prefixed with specialized URI schemes. `tel:+2348035550192` opens the phone dialer on mobile smartphones cleanly with international country prefix intact.',
      '`mailto:admissions@intech.org.ng?subject=2027%20Admission` launches the default email client pre-filled with a clean subject line, while `https://wa.me/2348035550192` routes straight into WhatsApp.',
    ],
    bullets: [
      'International `tel:` Format: Always start with `+` and country code (`+234...`), avoiding spaces or brackets inside `href`.',
      'Visible Number Rule: Display the readable formatted phone text inside the link (`+234 803 555 0192`) for desktop users.',
      'URL-Encode Spaces: Inside `mailto:` query strings, replace spaces with `%20`.',
    ],
    notes:
      'Never wrap an entire multi-sentence paragraph inside `<a href="tel:...">`—keep phone and email links concise and clickable with generous mobile tap height (`min-height: 44px`).',
    visual: {
      kind: 'web-code',
      filename: 'contact-schemes.html',
      language: 'HTML5',
      codeLines: [
        '<a href="tel:+2348035550192">Call +234 803 555 0192</a>',
        '<a href="mailto:admissions@intech.org.ng?subject=Enrollment">',
        '  Email Admissions',
        '</a>',
      ],
      previewTitle: 'Device Native Integration',
      previewLines: [
        'Mobile tap on tel: opens phone keypad pre-filled',
        'Tap on mailto: opens email draft with Enrollment subject',
      ],
      previewAccent: 'Always include +countrycode in tel: href values.',
      caption: 'Figure 1.34: Triggering mobile calls and pre-filled emails cleanly via URI schemes.',
    },
  }),
  makeWebSlide({
    code: '1.35',
    title: 'Lists Mastery: <ul>, <ol> (start/reversed) & Nested Lists',
    body: [
      'Whenever items share a grouped relationship—feature checklists, multi-step recipes, or navigation menus—use semantic lists. Choose `<ul>` (**Unordered List**) when sequence does not alter meaning, and `<ol>` (**Ordered List**) for ranked leaderboards or numbered procedures.',
      'Valid HTML requires that **ONLY `<li>` elements** sit as direct children inside `<ul>` or `<ol>`. To create nested sub-lists, place the inner `<ul>` *inside* a parent `<li>`, never directly between `<li>` tags!',
    ],
    bullets: [
      'Direct Child Rule: Never write `<ul><h3>Title</h3><li>...</li></ul>`—put headings outside `<ul>`.',
      '`<ol>` Powers: Use `start="4"`, `reversed`, or `type="A" | "I"` for custom sequence numbering.',
      'Styling Lists: Use CSS `list-style: none; padding: 0;` for nav menus, or `::marker` to tint bullets Intech green.',
    ],
    notes:
      'Invalid list nesting (`<ul><ul><li>...</li></ul></ul>`) breaks accessibility announcements and fails W3C validation. Always nest sub-lists cleanly inside the owning `<li>` closing tag.',
    visual: {
      kind: 'web-code',
      filename: 'lists.html',
      language: 'HTML5',
      codeLines: [
        '<ol start="1">',
        '  <li>Write semantic HTML5',
        '    <ul>',
        '      <li>Use &lt;main&gt; &amp; &lt;section&gt;</li>',
        '    </ul>',
        '  </li>',
        '  <li>Style layout with CSS3</li>',
        '</ol>',
      ],
      previewTitle: 'Valid Nested List Output',
      previewLines: [
        '1. Write semantic HTML5',
        '    • Use <main> & <section>',
        '2. Style layout with CSS3',
      ],
      previewAccent: 'Inner <ul> sits INSIDE the parent <li> before </li> closes.',
      caption: 'Figure 1.35: Ordered, unordered, and properly nested HTML5 list structure.',
    },
  }),
  makeWebSlide({
    code: '1.36',
    title: 'Description Lists (<dl>, <dt>, <dd>) for Glossaries & Specs',
    body: [
      'Most beginners only learn `<ul>` and `<ol>` and overlook HTML’s third list tag: the **Description List (`<dl>`)**. It cleanly pairs a term (`<dt>`) with one or more definitions or values (`<dd>`).',
      '`<dl>` is ideal for FAQs, product technical specifications, metadata summaries, and developer glossaries where key-value relationships matter semantically.',
    ],
    bullets: [
      '`<dl>`: Outer description list wrapper.',
      '`<dt>`: Definition term or property name (`Campus Location`, `Bitrate`).',
      '`<dd>`: Definition detail (`Jos & Lagos`, `15 Mbps`). Multiple `<dd>` items can follow one `<dt>`.',
    ],
    notes:
      'For clean two-column alignment on desktop while stacking neatly on mobile, give `<dl>` `display: grid; grid-template-columns: auto 1fr;`—and wrap each `<dt>` + `<dd>` pair in a `<div>` (explicitly allowed inside `<dl>`!) when building card-grid specs.',
    visual: {
      kind: 'web-code',
      filename: 'description-list.html',
      language: 'HTML5',
      codeLines: [
        '<dl class="specs">',
        '  <div>',
        '    <dt>Course Track</dt>',
        '    <dd>Responsive Web Design (HTML5 &amp; CSS3)</dd>',
        '  </div>',
        '  <div>',
        '    <dt>Slides &amp; Labs</dt>',
        '    <dd>320 Illustrated Slides + 20 Coding Challenges</dd>',
        '  </div>',
        '</dl>',
      ],
      previewTitle: 'Key-Value Specification List',
      previewLines: [
        'Course Track: Responsive Web Design (HTML5 & CSS3)',
        'Slides & Labs: 320 Illustrated Slides + 20 Coding Challenges',
      ],
      previewAccent: 'Wrapping <dt>+<dd> pairs inside <div> is valid HTML5 for Grid styling!',
      caption: 'Figure 1.36: Key-value glossaries and FAQ specs using <dl>, <dt>, and <dd>.',
    },
  }),
  makeWebSlide({
    code: '1.37',
    title: 'Images in HTML (<img>), Alt Text Accessibility & Decorative Graphics',
    body: [
      'Every `<img>` requires `src` (the file URL) and `alt` (text alternative). Meaningful `alt` text ensures visually impaired visitors hear what the graphic communicates, helps search engines index images, and explains broken slots over flaky 3G networks.',
      'For **purely decorative** flourishes (background swooshes, spacing icons next to identical text), pass an **empty attribute `alt=""`**—never omit `alt` completely, or screen readers awkwardly read out the entire `.jpg` filename!',
    ],
    bullets: [
      'Informative Alt: Describe purpose concisely (`alt="Student inspecting CSS Flexbox grid in Jos lab"`).',
      'No "Image of" Prefix: Screen readers already announce *"Graphic"* or *"Image"* automatically.',
      'Decorative Rule: `alt=""` hides non-essential icons cleanly from assistive tech.',
    ],
    notes:
      'Test your `alt` writing skill with the telephone test: imagine describing the page over a phone call to a friend. What concise phrase communicates why that photo is sitting there? Write *that* phrase as your `alt` text.',
    visual: {
      kind: 'web-code',
      filename: 'images-alt.html',
      language: 'HTML5',
      codeLines: [
        '<!-- Informative photo -->',
        '<img src="/img/jos-lab.webp"',
        '  alt="Students coding responsive pages in Jos lab"',
        '  width="800" height="500" />',
        '<!-- Pure decorative divider -->',
        '<img src="/img/wave.svg" alt="" aria-hidden="true" />',
      ],
      previewTitle: 'Accessibility & Fallback',
      previewLines: [
        'Screen reader speaks: "Students coding responsive pages in Jos lab, graphic"',
        'Decorative wave stays completely silent',
      ],
      previewAccent: 'Never omit the alt attribute on <img>—use alt="" for decorative visuals.',
      caption: 'Figure 1.37: Informative vs decorative alt attribute patterns on <img>.',
    },
  }),
  makeWebSlide({
    code: '1.38',
    title: 'Zero Layout Shift: Image width, height, loading="lazy" & fetchpriority',
    body: [
      'Have you ever tried tapping a link on a slow webpage only for an image above it to suddenly finish downloading and push the button down beneath your thumb? That annoying glitch is **CLS (Cumulative Layout Shift)**.',
      'Adding intrinsic HTML `width` and `height` attributes lets browsers pre-calculate the exact aspect ratio box *before* the photo finishes downloading! Pair that with CSS `img { max-width: 100%; height: auto; }` so images still shrink fluidly on phones.',
    ],
    bullets: [
      'Above-the-Fold Hero: Omit `loading="lazy"` and add `fetchpriority="high"` so the hero paints instantly.',
      'Below-the-Fold Galleries: Add `loading="lazy"` + `decoding="async"` so phones save data until users scroll down.',
      'Aspect Ratio Reservation: `width="1200" height="800"` prevents page jumps even while responsive CSS scales it.',
    ],
    notes:
      'Never apply `loading="lazy"` to your main above-the-fold Hero banner! Lazy-loading delays your LCP (Largest Contentful Paint) score because the browser waits for layout calculation before even starting the hero download.',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'Image Performance & Layout Shift Protection',
      outputBadge: 'CLS = 0.00',
      dialogFields: [
        { label: 'Hero Image (Above Fold)', value: 'fetchpriority="high" (NO lazy!)' },
        { label: 'Below-Fold Thumbnails', value: 'loading="lazy" decoding="async"' },
        { label: 'HTML width & height', value: 'Reserves aspect box -> Zero CLS jump' },
        { label: 'Global CSS Partner', value: 'img { max-width: 100%; height: auto; }' },
      ],
      caption: 'Figure 1.38: Eliminating layout jumps and speeding up LCP hero rendering.',
    },
  }),
  makeWebSlide({
    code: '1.39',
    title: 'Responsive Images: srcset, sizes & Modern Formats via <picture>',
    body: [
      'Serving a massive `2400px` desktop hero photo (`900 KB`) to a `375px` mobile phone wastes user data and kills page speed. HTML5 solves this natively with `srcset` and `<picture>` without any JavaScript.',
      '`srcset` with width descriptors (`400w, 800w, 1600w`) + `sizes` hands the browser a menu of image sizes so a phone downloads the crisp `400px` version while a 4K laptop downloads `1600px`. `<picture>` goes further—serving ultra-light **AVIF / WebP** files with a universal JPEG fallback.',
    ],
    bullets: [
      '`<picture>` Order: Put `<source type="image/avif">` first, `image/webp` second, and mandatory `<img src=".jpg">` fallback last.',
      'Art Direction: `<source media="(min-width: 768px)" srcset="wide.jpg">` swaps crop shapes between portrait mobile and wide desktop.',
      'Resolution Switching: Use `1x, 2x` descriptors for fixed-size icons (`logo@2x.png 2x`).',
    ],
    notes:
      'Remember: `<picture>` itself renders nothing! It is simply a wrapper around `<source>` options and ONE mandatory `<img>` element at the bottom where `alt`, `class`, `width`, and `height` always live.',
    visual: {
      kind: 'web-code',
      filename: 'picture-srcset.html',
      language: 'HTML5',
      codeLines: [
        '<picture>',
        '  <source type="image/avif" srcset="/hero.avif" />',
        '  <source type="image/webp" srcset="/hero.webp" />',
        '  <img src="/hero-fallback.jpg"',
        '    srcset="/hero-480.jpg 480w, /hero-1200.jpg 1200w"',
        '    sizes="(max-width: 768px) 100vw, 50vw"',
        '    alt="Hero workspace" width="1200" height="800" />',
        '</picture>',
      ],
      previewTitle: 'Browser Format & Size Selection',
      previewLines: [
        'Modern Chrome picks light hero.avif (~38 KB vs 240 KB JPG)',
        '375px mobile downloads 480w file automatically',
      ],
      previewAccent: 'All styling classes and alt attributes go on the inner <img> tag.',
      caption: 'Figure 1.39: Serving next-gen AVIF/WebP and responsive widths natively with <picture>.',
    },
  }),
  makeWebSlide({
    code: '1.40',
    title: '<figure>, <figcaption> & Inline <svg> Vector Graphics',
    body: [
      'When an illustration, chart, photo, or code listing comes paired with an explanatory caption, wrap them inside `<figure>` + `<figcaption>`. This structurally ties the caption to its visual so screen readers understand their bond.',
      'For logos, UI icons, and geometric illustrations, **SVG (Scalable Vector Graphics)** stays razor-sharp at infinite zoom in tiny file sizes (`2 KB`). Embedding `<svg>` inline even lets CSS style vector strokes (`stroke="currentColor"`) dynamically on `:hover` or dark mode!',
    ],
    bullets: [
      '`<figure>`: Works for photos, diagrams, `<pre><code>` blocks, or `<blockquote>`s with captions.',
      'Inline `<svg>` Power: Supports CSS `fill`, `stroke`, and smooth hover transitions directly.',
      'Icon A11y: Add `aria-hidden="true"` to decorative icons paired next to button text; add `<title>` or `aria-label` on standalone SVG buttons.',
    ],
    notes:
      'Notice how `stroke="currentColor"` makes an inline `<svg>` automatically match whatever CSS text `color` the parent button uses—whether Intech green in light mode or crisp white on dark mode!',
    visual: {
      kind: 'web-code',
      filename: 'figure-svg.html',
      language: 'HTML5',
      codeLines: [
        '<figure class="diagram-card">',
        '  <svg viewBox="0 0 24 24" width="32" height="32" aria-hidden="true">',
        '    <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2" />',
        '  </svg>',
        '  <figcaption>Figure 1: Crisp vector scaling at any DPI.</figcaption>',
        '</figure>',
      ],
      previewTitle: 'Vector & Caption Bond',
      previewLines: [
        'SVG sharp on 1x monitors and 3x smartphones',
        '<figcaption> links directly to the vector visual',
      ],
      previewAccent: 'Use viewBox on <svg> so vector artwork scales proportionally via CSS.',
      caption: 'Figure 1.40: Pairing <figure>/<figcaption> and theme-aware inline <svg>.',
    },
  }),
  makeWebSlide({
    code: '1.41',
    title: 'Native Video & Audio: <video>, <audio>, <track> & <iframe> Sandboxing',
    body: [
      'HTML5 embeds media without plugins via `<video>` and `<audio>`. Supply multiple `<source>` codecs (`mp4` / `webm`), include `controls` for user playback, and attach `.vtt` subtitle tracks (`<track kind="captions">`) for silent mobile scrollers and deaf visitors.',
      'When embedding third-party players (YouTube, Google Maps) with `<iframe>`, always provide a descriptive `title="..."`, set `loading="lazy"`, and apply `sandbox` restrictions on untrusted external frames.',
    ],
    bullets: [
      'Autoplay Rule: Browsers block noisy video autoplay! Background looping videos MUST include `autoplay muted loop playsinline`.',
      '`poster="/thumb.jpg"`: Displays a crisp preview thumbnail before video playback begins.',
      '`<iframe title="...">`: Required for screen readers to announce what lives inside the frame.',
    ],
    notes:
      'On mobile iOS Safari, omitting `playsinline` forces looping hero background videos to hijack fullscreen mode! Always write `autoplay muted loop playsinline` for silent background loops.',
    visual: {
      kind: 'web-code',
      filename: 'media-embeds.html',
      language: 'HTML5',
      codeLines: [
        '<video controls preload="metadata" poster="/intro-cover.jpg" width="640" height="360">',
        '  <source src="/lesson.mp4" type="video/mp4" />',
        '  <track src="/captions-en.vtt" kind="captions" srclang="en" label="English" />',
        '</video>',
        '<iframe src="https://www.youtube.com/embed/..." title="Lesson Walkthrough" loading="lazy"></iframe>',
      ],
      previewTitle: 'Accessible Media Players',
      previewLines: [
        'Shows crisp poster frame + native accessible player controls',
        'Supports closed captions & responsive CSS aspect-ratio: 16 / 9',
      ],
      previewAccent: 'Pair iframes with CSS aspect-ratio: 16 / 9; width: 100%; for zero squishing.',
      caption: 'Figure 1.41: Native HTML5 <video> with captions and accessible <iframe> embeds.',
    },
  }),
  makeWebSlide({
    code: '1.42',
    title: 'Module I Checkpoint: Media & Navigation Best Practices',
    body: [
      'Before jumping into HTML tables and complete forms, solidify how links, lists, images, and media work together cleanly. Modern HTML prioritizes **meaning, speed, and zero-plugin accessibility** right out of the box.',
      'Test every image and link you create inside DevTools **Network** and **Lighthouse Accessibility** panels to verify zero 404 paths, proper `alt` descriptions, and zero layout shifts.',
    ],
    bullets: [
      'Links (`<a>`) navigate URLs; never hijack `<div>` elements or skip `href`.',
      'Always optimize images (`AVIF/WebP`, `width`/`height`, `loading="lazy"` below fold).',
      'Use `<ul>`/`<ol>`/`<dl>` properly—never place bare text or headings directly as `<ul>` children.',
    ],
    notes:
      'Pause and review any website you built earlier: can you replace any `<div>` navigation menus with `<nav><ul><li><a>`, add `width` and `height` onto images, and convert `<b>`/`<i>` icons into clean accessible markup? Doing this refactor builds senior habits fast!',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'Module I Mid-Point Engineering Audit',
      outputBadge: 'Checkpoint Passed',
      dialogFields: [
        { label: 'Semantic Landmarks', value: '<header>, <nav>, <main>, <footer>' },
        { label: 'External Safe Tabs', value: 'target="_blank" rel="noopener noreferrer"' },
        { label: 'Zero-CLS Images', value: 'width + height + max-width: 100%' },
        { label: 'Media Captions', value: '<track kind="captions"> + <iframe title>' },
      ],
      caption: 'Figure 1.42: Mid-module quality checklist for links, lists, and media.',
    },
  }),
  makeWebSlide({
    code: '1.43',
    title: 'Accessible Data Tables: <table>, <caption>, <thead>, <tbody> & <tfoot>',
    body: [
      'In the 1990s, developers misused `<table>` to build page columns. Today, **CSS Flexbox and Grid handle layout**; `<table>` is strictly reserved for **two-dimensional tabular data** such as pricing matrices, class schedules, invoices, and exam transcripts.',
      'Organize every data table into `<caption>` (the table’s accessible title), `<thead>` (column headers), `<tbody>` (main rows), and optional `<tfoot>` (totals/averages row).',
    ],
    bullets: [
      '`<caption>`: First child inside `<table>`—lets screen readers announce what the dataset represents immediately.',
      '`<thead>` / `<tbody>` / `<tfoot>`: Allows browsers to repeat column headers cleanly when printing multi-page invoices.',
      'Never use `<table>` for forms or page columns—screen readers announce row/column coordinates on every cell!',
    ],
    notes:
      'Think how confusing it is for a blind user if you use `<table>` for a two-column website layout: their screen reader keeps shouting *"Row 1, Column 2 of Sidebar"* on every single link!',
    visual: {
      kind: 'web-code',
      filename: 'data-table.html',
      language: 'HTML5',
      codeLines: [
        '<table>',
        '  <caption>2027 Cohort Tuition Schedule</caption>',
        '  <thead>',
        '    <tr><th scope="col">Course</th><th scope="col">Duration</th></tr>',
        '  </thead>',
        '  <tbody>',
        '    <tr><td>Web Foundations</td><td>6 Weeks</td></tr>',
        '  </tbody>',
        '</table>',
      ],
      previewTitle: 'Screen Reader Navigation',
      previewLines: [
        'Table: 2027 Cohort Tuition Schedule',
        'Row 1 -> Column Course: Web Foundations | Column Duration: 6 Weeks',
      ],
      previewAccent: 'Always pair <th> headers with scope="col" or scope="row".',
      caption: 'Figure 1.43: Full semantic anatomy of an accessible HTML5 data table.',
    },
  }),
  makeWebSlide({
    code: '1.44',
    title: 'Table Header Scope (col/row), Cell Merging (colspan/rowspan) & Mobile Scroll',
    body: [
      'Inside `<table>`, header cells use `<th>` (never bolded `<td>`), paired with `scope="col"` for column titles or `scope="row"` for left-hand row labels. When cells legitimately span multiple tracks, apply `colspan="2"` horizontally or `rowspan="2"` vertically.',
      'Because wide 6-column comparison tables break `375px` mobile viewports, **always wrap `<table>` inside `<div class="table-wrap">` with CSS `overflow-x: auto;`** so mobile visitors swipe cleanly across the table without breaking the entire page!',
    ],
    bullets: [
      '`scope="col" | "row"`: Links every `<td>` cell explicitly to its column/row header for assistive tech.',
      '`colspan` / `rowspan`: Merges cells cleanly in timetables or grouped summaries.',
      'Responsive Table Shield: `<div style="overflow-x: auto">` stops wide tables from causing horizontal page scroll.',
    ],
    notes:
      'Tabular figures rule: always apply `font-variant-numeric: tabular-nums; text-align: right;` in CSS to currency, score, and quantity `<td>` columns so decimals and digits line up vertically like a crisp Excel ledger!',
    visual: {
      kind: 'web-code',
      filename: 'table-wrap.html',
      language: 'HTML + CSS',
      codeLines: [
        '<div class="table-scroll" tabindex="0" role="region" aria-label="Schedule">',
        '  <table>',
        '    <tr><th scope="row">Module I</th><td colspan="2">HTML5 Semantics</td></tr>',
        '  </table>',
        '</div>',
        '/* CSS: .table-scroll { overflow-x: auto; max-width: 100%; } */',
      ],
      previewTitle: 'Mobile Safe Table',
      previewLines: [
        'Table scrolls smoothly horizontally inside its wrapper on 375px phones',
        'Keyboard users can scroll table cleanly thanks to tabindex="0"',
      ],
      previewAccent: 'Right-align numeric columns with CSS font-variant-numeric: tabular-nums.',
      caption: 'Figure 1.44: Scope attributes, cell spanning, and responsive scroll wrappers.',
    },
  }),
  makeWebSlide({
    code: '1.45',
    title: 'HTML5 Forms Architecture: <form>, action, method & enctype',
    body: [
      'Forms drive logins, search bars, admissions, checkouts, and feedback across the web. Every interactive submission block sits inside `<form action="/api/enroll" method="POST">`.',
      'Choose **`method="GET"`** for safe repeatable searches and filters (appends values to the URL query string `?q=css` so results are bookmarkable), and **`method="POST"`** for mutations, logins, and sensitive data (sends values inside the encrypted HTTP request body).',
    ],
    bullets: [
      '`GET` vs `POST`: NEVER submit passwords or payments via `GET` (they expose secrets right in browser history!).',
      '`enctype="multipart/form-data"`: Required whenever a form includes `<input type="file">` uploads.',
      'Submit Trigger: Every form ends with `<button type="submit">`—pressing `Enter` inside an input automatically triggers it!',
    ],
    notes:
      'Also know the three `<button>` types inside forms: `type="submit"` sends the form (WARNING: this is the default if you forget `type`!), `type="button"` does JavaScript-only actions safely without reloading the page, and `type="reset"` clears fields.',
    visual: {
      kind: 'web-code',
      filename: 'form-basics.html',
      language: 'HTML5',
      codeLines: [
        '<!-- Search filter uses GET -->',
        '<form action="/courses" method="GET">',
        '  <input type="search" name="q" />',
        '  <button type="submit">Search</button>',
        '</form>',
        '<!-- Account submission uses POST -->',
        '<form action="/api/apply" method="POST" enctype="multipart/form-data">',
        '  ... <button type="button" onclick="saveDraft()">Draft</button>',
        '</form>',
      ],
      previewTitle: 'Form Submission Mechanics',
      previewLines: [
        'Search emits /courses?q=flexbox (shareable URL)',
        'Apply sends encrypted POST body supporting file uploads',
      ],
      previewAccent: 'Always write type="button" on non-submit buttons inside a <form>!',
      caption: 'Figure 1.45: Comparing GET vs POST, enctype, and explicit button types.',
    },
  }),
  makeWebSlide({
    code: '1.46',
    title: 'Explicit <label for="..."> Binding, Placeholders & Helper Descriptions',
    body: [
      'Every single form field MUST have a visible **`<label for="id">`** matching the input’s **`id`** (`<label for="email">Work Email</label><input id="email">`). Never substitute a disappearing `placeholder` for a true `<label>`!',
      'Pairing `<label>` with `id` brings two huge wins: screen readers announce the exact prompt on focus, AND clicking/tapping the label text automatically focuses the input or toggles a checkbox—doubling mobile tap target size effortlessly.',
    ],
    bullets: [
      'Placeholder Trap: Disappears the instant typing starts, causing memory strain and low gray-on-white contrast.',
      'Hint Pattern: Use `placeholder="e.g. +234 803..."` strictly as a brief format example alongside a permanent `<label>`.',
      'Extra Context: Connect inline help text or error messages via `aria-describedby="email-hint"`.',
    ],
    notes:
      'Check if your `<label>` is wired properly right now: click directly on the label text *"Email Address"* in the browser. If the cursor jumps straight inside the box, your `for` and `id` match cleanly!',
    visual: {
      kind: 'web-code',
      filename: 'accessible-label.html',
      language: 'HTML5',
      codeLines: [
        '<div class="field">',
        '  <label for="student-email">Email Address</label>',
        '  <input id="student-email" name="email" type="email"',
        '    placeholder="amina@example.com"',
        '    aria-describedby="email-help" required />',
        '  <p id="email-help" class="hint">Used for your verified PDF certificate.</p>',
        '</div>',
      ],
      previewTitle: 'Accessible Field State',
      previewLines: [
        'Tapping "Email Address" focuses the input box',
        'Screen reader reads: "Email Address, edit text, required. Used for your verified PDF certificate."',
      ],
      previewAccent: 'Never replace visible <label> elements with disappearing placeholders.',
      caption: 'Figure 1.46: Linking <label>, input id, and aria-describedby helper hints.',
    },
  }),
  makeWebSlide({
    code: '1.47',
    title: 'Grouping Related Controls with <fieldset> and <legend>',
    body: [
      'When presenting a group of radio buttons ("Choose Study Campus: Jos / Lagos / Online") or multi-field sections ("Shipping Address"), wrap them in `<fieldset>` with a `<legend>` caption.',
      'Without `<fieldset>` and `<legend>`, a screen-reader user tabbing onto a radio button only hears *"Jos, radio button 1 of 3"* without ever knowing *what question* Jos answers!',
    ],
    bullets: [
      '`<legend>`: Must be the very first child inside `<fieldset>`—announces the group question automatically.',
      'Clean CSS Reset: Strip browsers’ ugly default `<fieldset>` groove border with `border: 0; padding: 0;` while keeping semantic value.',
      'Radio Name Rule: All radio buttons inside one mutually exclusive group MUST share the exact same `name="campus"`.',
    ],
    notes:
      'Note one sneaky CSS quirk: styling `<fieldset>` with `display: flex` or `grid` behaves weirdly in older browsers unless you leave `<fieldset>` as a normal block and put a `<div class="grid">` wrapper inside it beneath `<legend>`.',
    visual: {
      kind: 'web-code',
      filename: 'fieldset-legend.html',
      language: 'HTML5',
      codeLines: [
        '<fieldset>',
        '  <legend>Preferred Training Mode</legend>',
        '  <label><input type="radio" name="mode" value="jos" /> Jos Campus</label>',
        '  <label><input type="radio" name="mode" value="lagos" /> Lagos Campus</label>',
        '  <label><input type="radio" name="mode" value="online" /> Live Online</label>',
        '</fieldset>',
      ],
      previewTitle: 'Assistive Audio Context',
      previewLines: [
        'Screen reader speaks: "Preferred Training Mode, Jos Campus, radio button 1 of 3"',
        'Sharing name="mode" ensures only one choice can be active',
      ],
      previewAccent: 'Always wrap radio & checkbox groups inside <fieldset> + <legend>.',
      caption: 'Figure 1.47: Grouping radio choices semantically with <fieldset> and <legend>.',
    },
  }),
  makeWebSlide({
    code: '1.48',
    title: 'Textual HTML5 Input Types: email, password, url, tel & search',
    body: [
      'Modern HTML5 offers specialized `<input type="...">` controls that automatically swap mobile on-screen keyboards and run built-in pattern sanity checks with zero JavaScript.',
      '`type="email"` surfaces `@` and `.com` on phone keyboards; `type="tel"` opens the numeric phone pad; `type="url"` gives `.com` and `/`; `type="password"` masks characters cleanly; and `type="search"` adds a quick clear `×` button.',
    ],
    bullets: [
      '`name` Attribute: Every input MUST carry a `name` (e.g., `name="phone"`) or its value is completely omitted on form submission!',
      '`inputmode="numeric"`: Opens numeric 0–9 phone keypad for PINs or OTP codes without adding spinner arrows like `type="number"`.',
      '`autocomplete="email" | "tel" | "new-password"`: Enables instant browser password-manager autofill.',
    ],
    notes:
      'Pro tip for bank accounts, OTPs, and ZIP codes: **never use `type="number"`** because clicking scroll wheels accidentally changes the number and leading zeros (`0803...`) get stripped! Use `type="text" inputmode="numeric" pattern="[0-9]*"`.',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'Mobile Keyboard Switching by HTML5 Input Type',
      outputBadge: 'Smart UX',
      dialogFields: [
        { label: 'type="email"', value: 'Shows @ key + email syntax check' },
        { label: 'type="tel"', value: 'Opens 0-9 phone dialpad cleanly' },
        { label: 'type="text" inputmode="numeric"', value: 'Best for OTP/PIN (preserves leading 0!)' },
        { label: 'autocomplete="current-password"', value: 'Unlocks safe password-manager fill' },
      ],
      caption: 'Figure 1.48: Matching HTML5 input types & inputmode for effortless mobile typing.',
    },
  }),
  makeWebSlide({
    code: '1.49',
    title: 'Rich Inputs: number, range, date, time, color & file Uploads',
    body: [
      'Beyond plain text, HTML5 includes rich native widgets: `<input type="range">` for sliders, `type="date"` and `type="time"` for native calendars, `type="color"` for hex pickers, and `type="file"` for uploads.',
      'Enhance `<input type="file">` with `accept=".pdf,image/*"` to filter file dialogs cleanly, and `multiple` when users can attach several receipts or photos at once.',
    ],
    bullets: [
      '`min`, `max`, `step`: Clamp allowed ranges (`<input type="range" min="0" max="100" step="5">`).',
      'Date Format Value: `type="date"` always submits standardized `YYYY-MM-DD` strings regardless of local display.',
      'Color Picker: Returns lowercase 7-character hex string like `#2e7d32`.',
    ],
    notes:
      'When building interactive educational sliders or forms, display the live current numeric readout next to `<input type="range">` (for instance using `<output>`)—never leave users guessing what number a slider currently sits on!',
    visual: {
      kind: 'web-code',
      filename: 'rich-inputs.html',
      language: 'HTML5',
      codeLines: [
        '<label for="start">Start Date</label>',
        '<input id="start" name="start" type="date" min="2027-01-01" />',
        '<label for="budget">Weekly Budget ($)</label>',
        '<input id="budget" name="budget" type="range" min="10" max="500" step="10" />',
        '<label for="receipt">Upload Receipt (PDF/JPG)</label>',
        '<input id="receipt" name="receipt" type="file" accept=".pdf,image/*" />',
      ],
      previewTitle: 'Native OS Pickers',
      previewLines: [
        'Date input launches native iOS/Android calendar wheel',
        'File dialog restricts selection cleanly to PDF or images',
      ],
      previewAccent: 'Always validate uploaded file types & size again on your backend server!',
      caption: 'Figure 1.49: Native date, range slider, and filtered file upload inputs.',
    },
  }),
  makeWebSlide({
    code: '1.50',
    title: 'Checkboxes, Radios, Dropdowns (<select>/<optgroup>) & <datalist>',
    body: [
      'Use **radio buttons** (`type="radio"`) when picking **exactly 1** mutually exclusive option; use **checkboxes** (`type="checkbox"`) for **0, 1, or multiple** independent toggles. When options exceed ~6 items, switch cleanly to `<select>` grouped by `<optgroup label="...">`.',
      'For hybrid **type-to-filter autocomplete** where users can either pick a suggestion OR type their own custom entry, pair `<input list="cities">` with `<datalist id="cities">`.',
    ],
    bullets: [
      'Checkbox Values: Remember to include `value="css"` on checkboxes/radios—otherwise browsers submit generic `"on"`.',
      '`<textarea rows="4">`: Multi-line comments/bios; style with `resize: vertical;` in CSS so horizontal resizing never breaks cards.',
      '`<datalist>`: Instant native dropdown suggestions with zero JavaScript libraries!',
    ],
    notes:
      'Notice the crucial difference: `<select>` locks users strictly to the predefined options inside `<option>`, whereas `<input list="...">` + `<datalist>` shows matching autocomplete hints while still permitting free-form custom typing.',
    visual: {
      kind: 'web-code',
      filename: 'select-datalist.html',
      language: 'HTML5',
      codeLines: [
        '<label for="course">Choose Course</label>',
        '<select id="course" name="course">',
        '  <optgroup label="Best Sellers">',
        '    <option value="excel">Excel Mastery</option>',
        '    <option value="rwd">Responsive Web Design</option>',
        '  </optgroup>',
        '</select>',
        '<label for="city">Campus City</label>',
        '<input id="city" name="city" list="nigerian-cities" />',
        '<datalist id="nigerian-cities"><option value="Jos" /><option value="Lagos" /></datalist>',
      ],
      previewTitle: 'Structured Pickers',
      previewLines: [
        'Dropdown organizes tracks neatly under Best Sellers',
        'City input autocompletes Jos / Lagos while permitting other cities',
      ],
      previewAccent: 'Use CSS resize: vertical on <textarea> to prevent card blowout.',
      caption: 'Figure 1.50: Grouped <select> dropdowns and native <datalist> autocomplete.',
    },
  }),
  makeWebSlide({
    code: '1.51',
    title: 'Native Form Validation, Indicators (<progress>/<meter>) & Custom Errors',
    body: [
      'HTML5 performs instant client-side validation using `required`, `minlength`, `maxlength`, `min`, `max`, and RegEx `pattern` before firing a `submit` event. Style valid/invalid feedback cleanly using CSS `:user-invalid` (which waits until the user finishes typing before turning red!).',
      'Pair forms or dashboards with `<progress value="70" max="100">` for **completion tasks** (uploads, course progress) and `<meter min="0" max="100" low="40" high="80" optimum="90" value="85">` for **gauge measurements** (disk space, exam scores).',
    ],
    bullets: [
      '`:invalid` vs `:user-invalid`: `:user-invalid` avoids screaming red errors on empty fields the second a page loads!',
      'Security Golden Rule: **Client-side HTML validation is purely UX convenience—NEVER security!** Always re-validate on the server.',
      '`<output>`: Semantically announces live computed totals (e.g., cart subtotal or slider readout).',
    ],
    notes:
      'Remember the difference between `<progress>` and `<meter>`: a download climbing from `0% -> 100%` is `<progress>`, whereas a fuel tank or battery meter sitting statically at `35%` out of `100%` is `<meter>`.',
    visual: {
      kind: 'web-code',
      filename: 'validation-meters.html',
      language: 'HTML5',
      codeLines: [
        '<input type="text" name="handle" required minlength="3"',
        '  pattern="[a-z0-9_]+" title="Lowercase letters & numbers only" />',
        '<label for="xp-prog">Module Progress:</label>',
        '<progress id="xp-prog" value="65" max="100">65%</progress>',
        '<label for="score-gauge">Exam Benchmark:</label>',
        '<meter id="score-gauge" min="0" max="100" low="50" high="70" optimum="90" value="84">84%</meter>',
      ],
      previewTitle: 'Native Validation & Telemetry',
      previewLines: [
        'Pattern rejects uppercase/spaces instantly with hint',
        'Progress bar (65%) & optimum green Meter gauge (84%) render natively',
      ],
      previewAccent: 'Always mirror HTML validation rules securely inside your backend API.',
      caption: 'Figure 1.51: Native pattern validation, <progress>, and <meter> gauges.',
    },
  }),
  makeWebSlide({
    code: '1.52',
    title: 'Interactive Native HTML5 Components: <details>/<summary> & <dialog>',
    body: [
      'Modern HTML5 eliminates dozens of fragile JavaScript scripts with native interactive widgets. Wrapping an FAQ item inside `<details><summary>Question?</summary><p>Answer.</p></details>` creates a keyboard-accessible accordion with zero JS!',
      'Similarly, the native **`<dialog>`** element (`dialog.showModal()`) handles modal dialogs cleanly—automatically placing them on the **browser Top Layer** above every `z-index`, trapping background focus, rendering `::backdrop`, and closing cleanly when pressing `Escape`!',
    ],
    bullets: [
      '`<details open>`: Add the `open` boolean attribute to default an accordion item expanded; omit to collapse.',
      'Same `name` Grouping: Adding matching `name="faq"` across sibling `<details>` tags creates exclusive accordions natively!',
      '`<dialog>` Top Layer: Immune to `overflow: hidden` clipping or `z-index` wars.',
    ],
    notes:
      'Whenever you build an FAQ section, dropdown help note, or modal popup, ask first: can `<details>` or `<dialog>` solve 90% of keyboard focus and Escape behavior natively? Native HTML elements stay rock-solid even on slow devices.',
    visual: {
      kind: 'web-code',
      filename: 'interactive-native.html',
      language: 'HTML5',
      codeLines: [
        '<!-- Zero-JS Accessible FAQ Accordion -->',
        '<details name="academy-faq">',
        '  <summary>Do I get a PDF certificate?</summary>',
        '  <p>Yes, after scoring 70%+ across all module exams.</p>',
        '</details>',
        '<!-- Native Top-Layer Modal -->',
        '<dialog id="preview-modal">...<button>Close</button></dialog>',
      ],
      previewTitle: 'Built-In Browser Interactivity',
      previewLines: [
        'Keyboard Tab + Space/Enter toggles accordion natively',
        '<dialog> auto-renders ::backdrop & handles Esc close',
      ],
      previewAccent: 'Style the open disclosure arrow with summary::marker or CSS rotation!',
      caption: 'Figure 1.52: Building accessible accordions (<details>) and modals (<dialog>).',
    },
  }),
  makeWebSlide({
    code: '1.53',
    title: 'The Native HTML Popover API: popover, popovertarget & Light Dismiss',
    body: [
      'Creating tooltips, profile menus, and toast announcements traditionally required bulky third-party JavaScript libraries and fragile `z-index: 9999` layers. HTML5 now ships the **Native Popover API**: simply add `popover` to a hidden panel and link any trigger button with `popovertarget="menu-id"`.',
      'Clicking the button promotes the popover onto the browser’s **Top Layer** automatically—bypassing parent `overflow: hidden` traps—and clicking anywhere outside or pressing `Escape` dismisses it effortlessly with zero JavaScript.',
    ],
    bullets: [
      '`popover="auto"` (default): Automatically light-dismisses on outside click or `Escape`, and closes sibling auto-popovers cleanly.',
      '`popover="manual"`: Stays open until explicitly closed via button (`popovertargetaction="hide"`)—ideal for persistent notifications or cookies.',
      'Difference vs `<dialog>`: `<dialog>` blocks background interaction when opened with `.showModal()`; `popover` leaves the rest of the page clickable.',
    ],
    notes:
      'Think carefully about when to choose `<dialog>` vs `popover`: use `<dialog>.showModal()` for high-stakes confirmations ("Delete Account?", checkout confirmation) where background scrolling must pause.\n\nUse `popover` for dropdown navigation menus, quick-edit tooltips, and contextual help cards where users expect clicking outside the box to dismiss it cleanly.',
    visual: {
      kind: 'web-code',
      filename: 'native-popover.html',
      language: 'HTML5',
      codeLines: [
        '<button popovertarget="account-menu" popovertargetaction="toggle">',
        '  Account Options',
        '</button>',
        '<div id="account-menu" popover="auto">',
        '  <a href="/profile">My Profile</a>',
        '  <a href="/certificates">Certificates</a>',
        '</div>',
      ],
      previewTitle: 'Zero-JS Top-Layer Menu',
      previewLines: [
        'Clicking Account Options toggles #account-menu above all z-index layers',
        'Pressing Esc or tapping outside auto-dismisses the menu cleanly',
      ],
      previewAccent: 'Pair with CSS @starting-style later for silky smooth fade-in transitions!',
      caption: 'Figure 1.53: Zero-JavaScript dropdown menus with popover and popovertarget.',
    },
  }),
  makeWebSlide({
    code: '1.54',
    title: 'Keyboard Focus Control: tabindex (0, -1) & The inert Attribute',
    body: [
      'Not every user navigates with a mouse or touchscreen; keyboard-only visitors and assistive switch devices move sequentially using the `Tab` key. Native `<a href>`, `<button>`, `<input>`, `<select>`, and `<textarea>` elements are automatically focusable in DOM order.',
      'When you build custom interactive widgets or closed slide-out drawers, two HTML attributes preserve sanity: **`tabindex`** controls focusability, and **`inert`** freezes entire off-screen subtrees from clicks, keyboard `Tab`, and screen readers.',
    ],
    bullets: [
      '`tabindex="0"`: Inserts a non-interactive element (like a custom scrollable `<div>` table wrapper) into the natural DOM Tab sequence.',
      '`tabindex="-1"`: Makes an element focusable via JavaScript (`el.focus()`—great for moving focus to an error summary!) without cluttering `Tab` order.',
      'NEVER use `tabindex="1"` or positive integers: Positive tabindex hijacks natural document flow and creates disorienting keyboard jumps!',
    ],
    notes:
      'Imagine a mobile slide-out navigation drawer sitting hidden off-screen at `transform: translateX(-100%)`. Without `inert` on the closed drawer, pressing `Tab` sends invisible keyboard focus inside the hidden links!\n\nAdding `inert` cleanly disables clicks, text selection, `Tab` focus, and screen-reader announcements inside that drawer until it opens.',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'Keyboard Focus & Inert Rules',
      outputBadge: 'A11y Core',
      dialogFields: [
        { label: 'Natural Focusables', value: '<a href>, <button>, <input>, <select>, <summary>' },
        { label: 'tabindex="0"', value: 'Adds container cleanly to natural Tab flow' },
        { label: 'tabindex="-1"', value: 'Script-focusable target for skip links & modals' },
        { label: 'inert attribute', value: 'Blocks Tab, clicks, & screen readers inside closed panels' },
      ],
      caption: 'Figure 1.54: Managing keyboard tab navigation cleanly with tabindex and inert.',
    },
  }),
  makeWebSlide({
    code: '1.55',
    title: 'Web Components Foundations: <template> & <slot> Composition',
    body: [
      'Sometimes a web app needs to stamp out dozens of identical product cards or notification alerts dynamically without duplicating markup up front or forcing browsers to render hidden placeholders.',
      'HTML5’s **`<template>`** holds inert, unrendered HTML fragments in memory until JavaScript clones them cleanly with `template.content.cloneNode(true)`. When paired with Shadow DOM custom elements, **`<slot>`** creates named insertion zones where user content drops in seamlessly.',
    ],
    bullets: [
      'Zero Upfront Cost: Images or `<script>` tags inside `<template>` do NOT fetch network requests until cloned into the live DOM.',
      'Named Slots: `<slot name="title">Default Title</slot>` lets reusable HTML components accept flexible rich headings or buttons.',
      'Real-World Adoption: Major enterprise design systems and browser UI controls rely heavily on `<template>` and `<slot>`.',
    ],
    notes:
      'Think of `<template>` like an architect’s rubber stamp sitting inside a drawer: it takes zero paint on the blueprint until you pick it up and stamp rows into a list.\n\nUnlike `display: none` divs—which still download hidden `<img>` files and execute scripts immediately—`<template>` remains completely dormant until explicitly cloned.',
    visual: {
      kind: 'web-code',
      filename: 'template-slot.html',
      language: 'HTML5',
      codeLines: [
        '<template id="course-card-tpl">',
        '  <article class="course-card">',
        '    <h3><slot name="heading">Course Title</slot></h3>',
        '    <p class="summary"></p>',
        '  </article>',
        '</template>',
      ],
      previewTitle: 'Dormant DOM Stamp',
      previewLines: [
        'Browser parses <template> silently without painting pixels',
        'JS clones tpl.content.cloneNode(true) safely for each item',
      ],
      previewAccent: 'Images inside <template> do not trigger premature HTTP requests!',
      caption: 'Figure 1.55: Inert markup blueprints using <template> and <slot>.',
    },
  }),
  makeWebSlide({
    code: '1.56',
    title: 'Pixel Drawing vs Vector Markup: <canvas> vs <svg>',
    body: [
      'HTML5 supplies two specialized drawing engines: **`<svg>`** (Scalable Vector Graphics) and **`<canvas>`** (immediate-mode bitmap raster surface). Choosing the wrong one slows apps down or turns crisp diagrams blurry on Retina screens.',
      'Use **`<svg>`** for crisp logos, UI icons, charts with clickable tooltips, and responsive diagrams—every SVG shape lives inside the DOM and can be styled with CSS. Use **`<canvas>`** for 60fps 2D games, real-time particle physics, photo editors, and plotting 50,000+ financial candlesticks.',
    ],
    bullets: [
      'SVG Sharpness: Mathematical vectors scale infinitely from `16px` favicons to `4K` billboards with razor clarity.',
      'Canvas Speed: Paints raw pixels directly via JavaScript (`ctx.fillRect`) with minimal DOM overhead when thousands of objects animate.',
      'Canvas Accessibility Fallback: Always place descriptive fallback text or a summary table inside `<canvas>Score: 84%</canvas>`.',
    ],
    notes:
      'As a clean rule of thumb: if you have fewer than ~500 visual shapes or users need to click/hover/tab onto individual bars and icons, pick `<svg>` every single time.\n\nSwitch to `<canvas>` (or WebGL) only when frame-by-frame pixel manipulation or massive object counts make DOM nodes sluggish.',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'Choosing <svg> vs <canvas>',
      outputBadge: 'Graphics Engine',
      dialogFields: [
        { label: '<svg> Vector DOM', value: 'Logos, icons, UI charts (CSS stylable + accessible)' },
        { label: '<canvas> Raster Bitmap', value: '2D games, image filters, 10k+ live particles' },
        { label: 'Zoom Quality', value: 'SVG stays razor sharp | Canvas blurs unless DPR scaled' },
        { label: 'Event Listeners', value: 'SVG paths accept :hover & click | Canvas checks X/Y math' },
      ],
      caption: 'Figure 1.56: Engineering trade-offs between vector <svg> and raster <canvas>.',
    },
  }),
  makeWebSlide({
    code: '1.57',
    title: 'SVG Icon Architecture: Inline <symbol> & <use> Sprite Systems',
    body: [
      'Loading 40 separate `.svg` icon files triggers 40 individual network requests, while pasting raw `<path d="...">` spaghetti across 20 buttons balloons HTML file size. Professional UI engineering solves this cleanly using an **SVG Sprite**.',
      'Define each icon once inside a hidden `<svg hidden><symbol id="icon-check" viewBox="0 0 24 24">...</symbol></svg>` block (or external sprite), then instantiate it everywhere with `<svg aria-hidden="true"><use href="#icon-check" /></svg>`.',
    ],
    bullets: [
      '`currentColor` Magic: Setting `fill="currentColor"` or `stroke="currentColor"` lets icon color inherit CSS button text color automatically!',
      '`aria-hidden="true"`: Decorative icons paired beside readable text (`Save PDF`) must be hidden from screen readers so they do not read gibberish.',
      'Icon-Only Buttons: When a `<button>` holds only an SVG icon (`×`), add `aria-label="Close modal"` directly on `<button>`.',
    ],
    notes:
      'Look at how cleanly `currentColor` saves CSS work: when a green outline button turns white text on hover, any `<svg>` using `stroke="currentColor"` shifts from Intech green to crisp white in the exact same frame—zero duplicate icon files needed!',
    visual: {
      kind: 'web-code',
      filename: 'svg-sprite.html',
      language: 'HTML5',
      codeLines: [
        '<svg hidden aria-hidden="true">',
        '  <symbol id="icon-arrow" viewBox="0 0 24 24">',
        '    <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" stroke-width="2"/>',
        '  </symbol>',
        '</svg>',
        '<button type="button" class="btn-intech">',
        '  Continue <svg width="16" height="16" aria-hidden="true"><use href="#icon-arrow"/></svg>',
        '</button>',
      ],
      previewTitle: 'Reusable Vector Icons',
      previewLines: [
        'Single SVG definition re-stamped cleanly across 50 buttons',
        'stroke="currentColor" adapts automatically to Light & Dark themes',
      ],
      previewAccent: 'Always put aria-hidden="true" on decorative icons beside clear labels.',
      caption: 'Figure 1.57: Scalable SVG icon sprites with <symbol>, <use>, and currentColor.',
    },
  }),
  makeWebSlide({
    code: '1.58',
    title: 'Image Maps (<map>/<area>) & Accessible Graphic Alt Engineering',
    body: [
      'Occasionally a single detailed diagram—such as a campus floorplan, anatomical chart, or clickable map of Nigeria’s states—requires distinct clickable hotspots inside one image. HTML5 handles this natively with **`<map>`** and **`<area>`** polygons (`shape="rect" | "circle" | "poly"`).',
      'Even more crucial across everyday sites is mastering **when to write descriptive `alt` text vs empty `alt=""`**. Informative photos describe the content concisely (`alt="Students practicing Excel formulas in Jos lab"`), while purely decorative flourishes use `alt=""`.',
    ],
    bullets: [
      'Never Write "Image of...": Screen readers already announce *"Graphic"* or *"Image"*—jump straight to the meaning.',
      'Linked Logo Rule: Inside `<a href="/"><img src="logo.png" alt="Intech Academy Home"></a>`, `alt` describes the link destination.',
      'Image Map Precision: Always include a clear `alt` attribute on every `<area>` hotspot for keyboard and screen-reader navigation.',
    ],
    notes:
      'Keep `<area>` shapes strictly for genuine spatial hotspots (maps, mechanical blueprints). Never slice an entire webpage navbar or hero banner into one giant JPG with `<map>` hotspots—that 1999 habit ruins responsive mobile scaling and SEO.\n\nFor `alt` text quality, ask yourself: *"If this image fails to load over slow 3G mobile data, what exact text communicates its purpose?"*',
    visual: {
      kind: 'web-code',
      filename: 'alt-and-map.html',
      language: 'HTML5',
      codeLines: [
        '<!-- Informative photo -->',
        '<img src="jos-lab.jpg" alt="Cohort 12 trainees building responsive CSS grids" />',
        '<!-- Pure decorative divider -->',
        '<img src="sparkle-border.svg" alt="" aria-hidden="true" />',
        '<!-- Hotspots on floorplan -->',
        '<img src="campus-map.png" usemap="#campus" alt="Intech Training Center Map" />',
        '<map name="campus"><area shape="rect" coords="10,10,120,90" href="#lab-a" alt="Computer Lab A" /></map>',
      ],
      previewTitle: 'Alt Decision Matrix',
      previewLines: [
        'Informative -> concise meaningful alt text',
        'Decorative -> alt="" so assistive audio skips smoothly',
      ],
      previewAccent: 'Always keep the alt attribute present—never omit it completely!',
      caption: 'Figure 1.58: Writing precision alt descriptions and <map>/<area> hotspots.',
    },
  }),
  makeWebSlide({
    code: '1.59',
    title: 'Hidden Fields, Form Override Attributes & formnovalidate',
    body: [
      'Production HTML5 forms frequently juggle multi-button workflows—for example, a **Save Draft** button alongside a **Publish Course** button inside one single `<form>`, or carrying CSRF security tokens and record IDs invisibly.',
      'Instead of duplicating nested forms (which is illegal HTML!), use **`<input type="hidden">`** for non-user metadata and HTML5 button override attributes: **`formaction`**, **`formmethod`**, and **`formnovalidate`**.',
    ],
    bullets: [
      '`<input type="hidden" name="courseId" value="course02">`: Sends metadata cleanly on submit without rendering UI (note: users can still inspect it in DevTools—never store secrets!).',
      '`formaction="/drafts/save"`: Overrides `<form action>` specifically when that individual button is clicked.',
      '`formnovalidate`: Lets a *"Save Draft"* button skip `required` field errors while *"Submit Final"* enforces full validation.',
    ],
    notes:
      'Remember a strict HTML specification rule: **you must NEVER nest a `<form>` inside another `<form>`**! Browsers silently break inner forms and submit the wrong endpoint.\n\nWhenever you need a button placed outside `<form>` (like a header toolbar *"Save"* button), attach `id="profile-form"` to the form and `form="profile-form"` to the remote button!',
    visual: {
      kind: 'web-code',
      filename: 'form-overrides.html',
      language: 'HTML5',
      codeLines: [
        '<form id="article-form" action="/posts/publish" method="POST">',
        '  <input type="hidden" name="csrfToken" value="signed-token" />',
        '  <label for="post-title">Title</label>',
        '  <input id="post-title" name="title" required />',
        '  <button type="submit" formaction="/posts/draft" formnovalidate>Save Draft</button>',
        '  <button type="submit">Publish Live</button>',
        '</form>',
      ],
      previewTitle: 'Multi-Action Form',
      previewLines: [
        'Save Draft posts to /posts/draft even if Title is empty',
        'Publish Live enforces required validation & posts to /posts/publish',
      ],
      previewAccent: 'Never nest <form> tags inside each other; use form="id" or formaction.',
      caption: 'Figure 1.59: Hidden metadata and per-button overrides (formaction, formnovalidate).',
    },
  }),
  makeWebSlide({
    code: '1.60',
    title: 'Performance Resource Hints in <head>: preconnect, preload & prefetch',
    body: [
      'Speed starts inside `<head>` long before a single pixel paints. While HTML streams down from your server, **Resource Hints** tell the browser ahead of time which critical fonts, stylesheets, hero images, or external domains to warm up.',
      'Mastering **`preconnect`**, **`dns-prefetch`**, **`preload`**, and **`prefetch`** trims hundreds of milliseconds off Largest Contentful Paint (LCP)—especially for Nigerian and global visitors on 3G/4G mobile networks.',
    ],
    bullets: [
      '`<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>`: Opens DNS + TCP + TLS handshake early for critical third-party fonts/CDNs.',
      '`<link rel="preload" as="image" href="/hero.webp" fetchpriority="high">`: Downloads a guaranteed above-the-fold hero asset immediately at top priority.',
      '`<link rel="prefetch" href="/lesson-2.html">`: Quietly fetches assets the user will likely click next during browser idle time.',
    ],
    notes:
      'Do NOT overuse `preload`! Preloading 15 non-critical scripts starves your main hero image and CSS file of bandwidth.\n\nReserve `preload` strictly for 1–2 essential assets discovered late by CSS (such as a primary webfont or hero banner), and keep `preconnect` focused on your top 1–2 external origins.',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'Browser Priority Resource Hints',
      outputBadge: 'Speed Opt',
      dialogFields: [
        { label: 'rel="preconnect"', value: 'Early DNS + TLS handshake (~150ms saved)' },
        { label: 'rel="preload" as="font"', value: 'Immediate high-priority fetch for current page' },
        { label: 'fetchpriority="high"', value: 'Elevates main hero <img> ahead of below-fold icons' },
        { label: 'rel="prefetch"', value: 'Low-priority idle fetch for likely next route' },
      ],
      caption: 'Figure 1.60: Accelerating page loads directly in <head> using resource hints.',
    },
  }),
  makeWebSlide({
    code: '1.61',
    title: 'Social Sharing Rich Cards: OpenGraph (og:*) & Twitter Meta Tags',
    body: [
      'When someone shares your website link on WhatsApp, LinkedIn, X (Twitter), Slack, or Facebook, messaging apps scrape `<meta>` tags inside `<head>` to build a rich clickable preview card with headline, summary, and banner thumbnail.',
      'Without **OpenGraph (`og:*`)** metadata, your link drops into chat as a bare grey URL that nobody taps—hurting ad campaigns and organic referrals dramatically.',
    ],
    bullets: [
      'Essential 4 Tags: `og:title`, `og:description`, `og:image` (absolute `https://` URL, ideally `1200×630`px), and `og:type="website"`.',
      '`og:url`: Always point to the clean canonical URL (`https://intech.org.ng/courses`) without messy UTM tracking noise.',
      'Twitter/X Cards: Add `<meta name="twitter:card" content="summary_large_image">` for full-width preview banners.',
    ],
    notes:
      'Notice one strict engineering detail: **WhatsApp and LinkedIn scrapers do NOT run client-side JavaScript** and ignore relative paths like `src="/banner.png"` in `og:image`!\n\nAlways supply a full absolute HTTPS URL (`https://academy.intech.org.ng/og-banner.jpg`) and test links using Facebook Sharing Debugger or OpenGraph preview validators.',
    visual: {
      kind: 'web-code',
      filename: 'opengraph-meta.html',
      language: 'HTML5',
      codeLines: [
        '<link rel="canonical" href="https://intech.org.ng/rwd" />',
        '<meta property="og:type" content="website" />',
        '<meta property="og:title" content="Responsive Web Design Mastery | Intech" />',
        '<meta property="og:description" content="Master HTML5 & CSS3 with 320 illustrated slides." />',
        '<meta property="og:image" content="https://intech.org.ng/assets/rwd-og.jpg" />',
        '<meta name="twitter:card" content="summary_large_image" />',
      ],
      previewTitle: 'WhatsApp / LinkedIn Card Preview',
      previewLines: [
        '[1200x630 Banner Image Renders Above Title]',
        'Responsive Web Design Mastery | Intech — intech.org.ng',
      ],
      previewAccent: 'Always use absolute https:// URLs for og:image and canonical links!',
      caption: 'Figure 1.61: Social card engineering with OpenGraph and canonical metadata.',
    },
  }),
  makeWebSlide({
    code: '1.62',
    title: 'Structured Data SEO: Embedding Schema.org JSON-LD Safely',
    body: [
      'Search engines read your `<h1>` and `<p>` tags, yet structured data removes all guesswork. By placing a **`<script type="application/ld+json">`** block inside `<head>`, you hand Google machine-readable facts about your Course, Organization, FAQ, or Event.',
      'Google uses Schema.org JSON-LD to unlock **Rich Results**: star ratings, course tuition cards, interactive FAQ accordions, and sitelinks right on search result pages—boosting click-through rates without extra ad spend.',
    ],
    bullets: [
      'Zero Visual Impact: `<script type="application/ld+json">` never renders on screen and cannot execute arbitrary JS code.',
      'Truthfulness Rule: Every fact in JSON-LD (course title, price, rating) MUST match visible content on that same page.',
      'Common Schemas: `Organization`, `Course`, `Article`, `FAQPage`, `BreadcrumbList`, and `LocalBusiness`.',
    ],
    notes:
      'Think of semantic HTML (`<article>`, `<time>`, `<h1>`) as polite clear speech for search engines, while JSON-LD is handing them a stamped passport.\n\nAfter deploying any page with JSON-LD, verify zero syntax errors (like trailing commas inside JSON!) using Google’s Rich Results Test tool.',
    visual: {
      kind: 'web-code',
      filename: 'schema-jsonld.html',
      language: 'HTML + JSON-LD',
      codeLines: [
        '<script type="application/ld+json">',
        '{',
        '  "@context": "https://schema.org",',
        '  "@type": "Course",',
        '  "name": "Responsive Web Design Mastery",',
        '  "provider": { "@type": "Organization", "name": "Intech" }',
        '}',
        '</script>',
      ],
      previewTitle: 'Google Rich Snippet Data',
      previewLines: [
        'Search bot parses structured Course entity unambiguously',
        'Zero trailing commas allowed inside strict JSON-LD blocks',
      ],
      previewAccent: 'Mirror every JSON-LD claim visibly in your page body content.',
      caption: 'Figure 1.62: Providing machine-readable SEO context via Schema.org JSON-LD.',
    },
  }),
  makeWebSlide({
    code: '1.63',
    title: 'Microformats & Embedded Metadata: data-* Attributes & dataset',
    body: [
      'Sometimes UI elements need to store lightweight custom values directly in HTML—such as `data-course-id="course02"`, `data-theme="dark"`, or `data-price-ngn="45000"`—for clean CSS targeting or JavaScript lookups.',
      'HTML5 guarantees **`data-*`** attributes are 100% valid, future-proof, and cleanly accessible in CSS via `[data-status="passed"]` and in JavaScript via `element.dataset.courseId` (automatically converting kebab-case to camelCase!).',
    ],
    bullets: [
      'Clean Separation: Never hijack `class` names or `id` strings to stash database IDs—use `data-id="..."` instead.',
      'CSS State Styling: Style tabs, badges, and theme toggles cleanly with `[data-state="open"]` without inventing dozens of utility classes.',
      'Privacy Warning: Anything written in `data-*` attributes is public HTML—never place passwords or private user tokens there.',
    ],
    notes:
      'Notice the automatic camelCase conversion in JavaScript: `data-student-track="web"` in HTML becomes `el.dataset.studentTrack` in JS!\n\nPairing semantic `aria-expanded="true"` or `data-state="active"` with CSS attribute selectors gives you rock-solid, self-documenting state styling.',
    visual: {
      kind: 'web-code',
      filename: 'data-attributes.html',
      language: 'HTML + CSS',
      codeLines: [
        '<article class="module-card" data-module-id="mod-1" data-status="passed">',
        '  <h3>Module I: HTML5 Mastery</h3>',
        '  <span class="badge">Passed 92%</span>',
        '</article>',
        '/* CSS targets exact state attribute cleanly: */',
        '/* .module-card[data-status="passed"] { border-color: #2E7D32; } */',
      ],
      previewTitle: 'DOM State Mapping',
      previewLines: [
        'JS reads: card.dataset.moduleId -> "mod-1"',
        'CSS colors passed border crisp Intech Green automatically',
      ],
      previewAccent: 'Use data-* for clean custom state instead of overloaded CSS class strings.',
      caption: 'Figure 1.63: Storing structured element state with HTML5 data-* attributes.',
    },
  }),
  makeWebSlide({
    code: '1.64',
    title: 'Interactive Editing & I18n Attributes: contenteditable, spellcheck & dir',
    body: [
      'HTML5 includes built-in global attributes that power inline editors, translation protection, and multi-language directionality without external libraries.',
      'Set **`dir="rtl"`** on `<html>` (or individual spans via `<bdi>`) for Arabic or Hebrew text, **`translate="no"`** on brand names or code snippets so Google Translate never mangles *"Intech"* or `<header>`, and **`contenteditable="true"`** to turn text blocks into editable rich-text surfaces.',
    ],
    bullets: [
      '`lang="en"` + Inline `<span lang="yo">Ẹ káàbọ̀</span>`: Instructs screen readers to switch pronunciation accents accurately mid-sentence!',
      '`<bdi>` (Bidirectional Isolate): Safely embeds unpredictable usernames (`@ali_123`) inside mixed LTR/RTL sentences without scrambling punctuation.',
      '`spellcheck="false"`: Prevents red squiggly spellcheck underlines inside username, code, or license-key inputs.',
    ],
    notes:
      'If you ever build a coding tutorial site or brand dashboard, always put `class="notranslate" translate="no"` on `<code>` and `<pre>` elements!\n\nOtherwise browser auto-translation converts CSS properties like `background-color` into French or Yoruba words and breaks copy-pasted examples for students.',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'Global Internationalization & Editing Attributes',
      outputBadge: 'Global HTML5',
      dialogFields: [
        { label: 'dir="ltr" | "rtl" | "auto"', value: 'Controls text flow direction cleanly' },
        { label: '<bdi>User Name</bdi>', value: 'Isolates mixed-direction dynamic user strings' },
        { label: 'translate="no"', value: 'Protects brand logos & <code> blocks from translation' },
        { label: 'spellcheck="false"', value: 'Keeps technical code/handle inputs tidy' },
      ],
      caption: 'Figure 1.64: Language isolation, translation locks, and editing attributes.',
    },
  }),
  makeWebSlide({
    code: '1.65',
    title: 'Skip Links & Landmarks: Instant Keyboard Jumps Past Heavy Headers',
    body: [
      'Imagine visiting an online store or academy portal with 25 navigation links in the top header while navigating exclusively with the `Tab` key. Without a **Skip Link**, you would have to press `Tab` 25 exhausting times on every single page load just to reach the main article!',
      'Adding `<a href="#main-content" class="skip-link">Skip to main content</a>` as the **very first element inside `<body>`**, paired with `<main id="main-content" tabindex="-1">`, lets keyboard users jump straight past repetitive navigation in one keypress.',
    ],
    bullets: [
      'Visually Hidden Until Focused: Hide `.skip-link` cleanly off-canvas normally, then snap it visibly into the top-left corner on `:focus`!',
      'Landmark Roles: Screen-reader users press landmark shortcuts (`R` or `D`) to hop directly between `<nav>`, `<main>`, `<aside>`, and `<footer>`.',
      'Multiple `<nav>` Labeling: Whenever a page has both header & footer `<nav>`, distinguish them with `aria-label="Primary"` vs `aria-label="Footer"`.',
    ],
    notes:
      'Test your own Skip Link on every project before shipping: click the browser address bar, press `Tab` once, and check whether a crisp high-contrast **"Skip to main content"** button appears immediately at the top of the screen.\n\nPress `Enter`, then press `Tab` again—focus should move inside `<main>`, not jump back to the logo!',
    visual: {
      kind: 'web-code',
      filename: 'skip-link.html',
      language: 'HTML + CSS',
      codeLines: [
        '<body>',
        '  <a href="#main-content" class="skip-link">Skip to main content</a>',
        '  <header><nav aria-label="Primary">...</nav></header>',
        '  <main id="main-content" tabindex="-1">',
        '    <h1>Lesson Dashboard</h1>',
        '  </main>',
        '</body>',
      ],
      previewTitle: 'Keyboard First-Tab Experience',
      previewLines: [
        'Tab #1 reveals high-contrast green "Skip to main content" pill',
        'Enter bypasses 20+ header links straight into #main-content',
      ],
      previewAccent: 'Always place the Skip Link as the very first focusable element inside <body>.',
      caption: 'Figure 1.65: Accessible keyboard bypass architecture with Skip Links & landmarks.',
    },
  }),
  makeWebSlide({
    code: '1.66',
    title: 'Progressive Enhancement & Resilient <noscript> Fallbacks',
    body: [
      'Great frontend engineers build **from the bottom up** using **Progressive Enhancement**: Layer 1 is rock-solid semantic HTML (readable and navigable everywhere); Layer 2 is responsive CSS layout; Layer 3 enhances smoothly with JavaScript.',
      'If a commuter’s train drops into a tunnel halfway through loading a 400KB JS bundle—or corporate firewalls block scripts—clean semantic HTML links (`<a href>`), forms (`action/method`), and `<noscript>` notices keep critical journeys alive.',
    ],
    bullets: [
      'Links Navigate, Buttons Act: Never attach `onClick` route jumps to a `<div>`—use `<a href="/courses">` so middle-click and *Open in New Tab* always work!',
      'Form Resilience: Standard `<form method="POST">` still works reliably even before hydration finishes.',
      '`<noscript>`: Renders polite fallback instructions or basic CSS styles if JavaScript is unavailable.',
    ],
    notes:
      'Never follow the anti-pattern of building an empty `<div id="root"></div>` where every button is a `<div>` with click handlers.\n\nEven when working inside React or Next.js, rendering true semantic `<a href>`, `<button type="button">`, and `<main>` keeps accessibility, browser history, right-click copy link, and screen-reader shortcuts intact automatically!',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'Three Layers of Progressive Enhancement',
      outputBadge: 'Resilience',
      dialogFields: [
        { label: 'Layer 1: HTML5 Base', value: 'Core text, headings, <a href>, <form>, <details>' },
        { label: 'Layer 2: CSS3 Layout', value: 'Colors, typography, Flexbox/Grid, Dark Mode' },
        { label: 'Layer 3: JavaScript', value: 'Live filtering, async submits, dynamic state' },
        { label: 'Failure Mode', value: 'If JS stalls on slow 3G, HTML + CSS remain usable!' },
      ],
      caption: 'Figure 1.66: Engineering fault-tolerant web apps via Progressive Enhancement.',
    },
  }),
  makeWebSlide({
    code: '1.67',
    title: 'HTML Email Quirks vs Modern Web HTML5: Critical Differences',
    body: [
      'Every frontend developer eventually receives a ticket to build a transactional welcome email or newsletter—and quickly discovers that Gmail, Outlook desktop, and Apple Mail do NOT render modern web CSS Grid or Flexbox reliably!',
      'HTML emails still require conservative **nested `<table>` layout skeletons**, inline CSS (`style="..."`) on cells, fixed pixel widths (`max-width: 600px`), and crisp fallback attributes (`cellpadding="0" cellspacing="0" role="presentation"`).',
    ],
    bullets: [
      '`role="presentation"`: CRUCIAL when using layout tables in HTML emails so screen readers do not announce *"Row 1 Column 1"* on every paragraph!',
      'No SVGs in Gmail: Export email logos and badges as crisp 2× Retina `.png` or `.jpg` files hosted via HTTPS.',
      'Web vs Email Boundary: Keep `<table>` strictly for **tabular data** on real websites—use tables for layout **only** inside email templates.',
    ],
    notes:
      'Never confuse exam rules with email rules: in W3C modern web pages, using `<table>` for page layout is a classic anti-pattern.\n\nYet inside Outlook/Gmail HTML templates (which strip `<style>` tags or ignore CSS Grid), `role="presentation"` layout tables remain the practical industry bridge—often compiled cleanly using tools like MJML or React Email.',
    visual: {
      kind: 'web-code',
      filename: 'email-vs-web.html',
      language: 'HTML Email',
      codeLines: [
        '<!-- Email layout table MUST mark role="presentation" -->',
        '<table role="presentation" width="100%" cellpadding="0" cellspacing="0">',
        '  <tr>',
        '    <td align="center" style="padding:24px; background:#F6F8F7;">',
        '      <h1 style="margin:0; font-family:Arial,sans-serif;">Welcome to Intech!</h1>',
        '    </td>',
        '  </tr>',
        '</table>',
      ],
      previewTitle: 'Email Client Compatibility',
      previewLines: [
        'role="presentation" prevents screen readers reading layout table grid',
        'Inline styles survive Gmail/Outlook <head> CSS stripping',
      ],
      previewAccent: 'Never copy email <table> layouts back into normal modern websites!',
      caption: 'Figure 1.67: Separating modern website semantics from HTML email compatibility.',
    },
  }),
  makeWebSlide({
    code: '1.68',
    title: 'Interactive Widget Semantics Overview: ARIA Roles, States & Properties',
    body: [
      'Whenever native HTML5 already provides a solution (`<button>`, `<select>`, `<details>`, `<dialog>`), use it! However, rich web apps also build custom **Tabs**, **Comboboxes**, **Progress Steppers**, and **Live Toast Alerts** that have no direct native tag.',
      'In those cases, **ARIA (Accessible Rich Internet Applications)** supplies standardized attributes: **`role`** announces what the widget *is* (`role="tablist"`, `role="tab"`), **`aria-*` state** announces live status (`aria-selected="true"`, `aria-expanded="false"`), and **`aria-live="polite"`** reads dynamic updates aloud automatically.',
    ],
    bullets: [
      'First Rule of ARIA: **No ARIA is better than bad ARIA!** Native `<button>` beats `<div role="button">` every time.',
      '`aria-expanded="true|false"`: Required on hamburger menu triggers and custom dropdown toggles.',
      '`aria-current="page"`: Highlights the currently active page link in your navbar for screen readers (`Step 2` -> `aria-current="step"`).',
    ],
    notes:
      'Keep this vital secret in mind: adding `role="button"` to a `<div>` does NOT automatically give it `Enter`/`Space` keyboard activation or `Tab` focus! You still have to code all keyboard listeners yourself.\n\nThat is why native `<button type="button">`—with free keyboard triggers, disabled state, and form handling—always wins.',
    visual: {
      kind: 'web-code',
      filename: 'aria-nav-tabs.html',
      language: 'HTML5 + ARIA',
      codeLines: [
        '<nav aria-label="Main Menu">',
        '  <a href="/" aria-current="page">Home</a>',
        '  <a href="/courses">Courses</a>',
        '  <button type="button" aria-expanded="false" aria-controls="mobile-drawer">',
        '    Menu',
        '  </button>',
        '</nav>',
        '<div role="status" aria-live="polite">Saved progress!</div>',
      ],
      previewTitle: 'Live Assistive Announcements',
      previewLines: [
        'Active route announced as "Home, current page, link"',
        'Toast text inside aria-live="polite" reads smoothly without interrupting typing',
      ],
      previewAccent: 'Use native HTML elements first; add ARIA attributes to enrich state.',
      caption: 'Figure 1.68: Essential ARIA state attributes (aria-current, aria-expanded, aria-live).',
    },
  }),
  makeWebSlide({
    code: '1.69',
    title: 'HTML5 Content Models: Flow, Phrasing, Sectioning & Illegal Nesting Traps',
    body: [
      'Every HTML element follows strict **Content Model rules** specifying which parents may hold it and which children may sit inside it. Violating these rules triggers silent **browser auto-repair**—where Chrome rips your layout apart unexpectedly during parsing!',
      'Classic illegal traps include putting a block `<div>` or `<p>` inside a `<p>` (browsers immediately auto-close the outer `<p>`!), placing a `<button>` inside an `<a>` link, or nesting `<ul>` directly beside another `<ul>` instead of inside an `<li>`.',
    ],
    bullets: [
      'Illegal `<p>` Nesting: `<p>Intro <div>Box</div></p>` auto-closes early into `<p>Intro </p><div>Box</div><p></p>`!',
      'Zero Interactive Nesting: NEVER nest `<button>` inside `<a>`, or `<a>` inside `<button>`—screen readers and clicks collide.',
      'Valid `<a>` Wrapping: HTML5 permits `<a>` to wrap entire block `<article>` or `<div>` cards cleanly—so long as no clickable buttons sit inside!',
    ],
    notes:
      'Watch out for the `<ul>` child rule too: the ONLY valid direct children of `<ul>` or `<ol>` are `<li>` (plus `<script>`/`<template>`). Placing an `<h3>` directly inside `<ul>` is invalid HTML.\n\nIf you ever see mysterious empty `<p></p>` tags in Chrome DevTools Elements panel, you almost certainly nested a block tag inside `<p>` by mistake!',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'Common Illegal HTML Nesting Traps',
      outputBadge: 'Parser Rules',
      dialogFields: [
        { label: '<p><div>...</div></p>', value: 'INVALID: Forces premature </p> close + stray tag' },
        { label: '<a href="#"><button>...</button></a>', value: 'INVALID: Interactive inside interactive breaks focus' },
        { label: '<ul><h3>Title</h3><li>...</li></ul>', value: 'INVALID: Only <li> may be direct child of <ul>/<ol>' },
        { label: '<a><article><h3>Card</h3></article></a>', value: 'VALID in HTML5 (if no nested interactive tags!)' },
      ],
      caption: 'Figure 1.69: Preventing browser DOM auto-repair bugs by honoring HTML5 nesting rules.',
    },
  }),
  makeWebSlide({
    code: '1.70',
    title: 'Debugging Broken HTML DOM Trees in Chrome DevTools & W3C Validator',
    body: [
      'Unlike JavaScript—which crashes loudly with red console stack traces—HTML fails *silently*. Forgiving browsers guess where missing `</div>` or unclosed quotes belong, quietly pushing your sidebar underneath your footer!',
      'Master two instant diagnostic habits: inspect the live parsed **Elements** DOM tree inside DevTools (comparing it against your source file!) and paste suspect markup into the official **W3C Nu HTML Checker**.',
    ],
    bullets: [
      'Unclosed Quote Trap: Missing `"` on `<a href="home.html>Home</a>` swallows the entire rest of your HTML file inside the `href` string!',
      'Elements vs View Source: *View Page Source* shows raw text sent by the server; *DevTools Elements* shows the repaired live DOM tree.',
      'Prettier Auto-Indent: Sudden weird indentation jumps in VS Code / Prettier reveal mismatched closing tags in under 2 seconds!',
    ],
    notes:
      'Here is a classic 10-second debugging drill: whenever an entire section suddenly turns green, clickable, or vanishes completely, check the element *immediately above* it for a missing closing `"` quote or forgotten `/` in `</a>` or `</div>`.\n\nRunning the W3C Nu HTML Validator (`validator.w3.org`) once per major page catches 100% of broken structural markup cleanly.',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'HTML5 Diagnostics Workflow',
      outputBadge: 'Debug Loop',
      dialogFields: [
        { label: '1. Auto-Format Check', value: 'Broken Prettier indent pinpoints missing </div>' },
        { label: '2. View Source vs Elements', value: 'Diff reveals where browser auto-repaired DOM' },
        { label: '3. Search Unclosed Quotes', value: 'Check last working tag above vanished UI block' },
        { label: '4. W3C Nu Checker', value: 'Confirms zero invalid nesting, IDs, or ARIA errors' },
      ],
      caption: 'Figure 1.70: Diagnosing silent HTML parsing errors via DevTools and W3C validation.',
    },
  }),
  makeWebSlide({
    code: '1.71',
    title: 'HTML5 Blueprint Lab 1: Structuring a Full Landing Page Skeleton',
    body: [
      'Now let us assemble everything from Slides `1.1–1.70` into real-world architectures! Imagine building a modern SaaS or Academy homepage like `intech.org.ng`: it needs a brand navbar, hero banner, trust metrics strip, feature cards, FAQ accordion, and structured footer.',
      'Notice in the DOM blueprint below how **every single band** maps to an authentic HTML5 landmark or semantic container—avoiding anonymous `<div id="header">`, `<div class="nav">`, or heading level skips (`h1 -> h4`).',
    ],
    bullets: [
      'Top Band: `<header>` holding logo link + `<nav aria-label="Primary">` + primary CTA link.',
      'Middle Content inside `<main>`: Section 1 Hero (`<h1>`), Section 2 Curriculum Cards (`<article>` grid), Section 3 FAQ (`<details>`).',
      'Bottom Band: `<footer>` holding `<address>` campus info, `<nav aria-label="Footer">` links, and copyright `<small>`.',
    ],
    notes:
      'Study this tree carefully before writing a single line of CSS: notice how readable, logical, and scannable the page becomes even with CSS completely turned off!\n\nEvery `<h2>` starts a clean top-level homepage section (`Our Courses`, `Student Testimonials`, `Frequently Asked Questions`), and every card inside uses `<h3>` consistently.',
    visual: {
      kind: 'web-dom',
      rootLabel: '<body> (Landing Page Architecture)',
      nodes: [
        { tag: '<a class="skip-link">', depth: 0, note: 'First keyboard stop -> #main' },
        { tag: '<header>', depth: 0, note: 'Logo link + <nav aria-label="Primary">' },
        { tag: '<main id="main-content">', depth: 0, note: 'Unique primary landing content' },
        { tag: '<section aria-labelledby="hero-h1">', depth: 1, note: '<h1> Headline + Hero CTA + <picture>' },
        { tag: '<section aria-labelledby="tracks-h2">', depth: 1, note: '<h2> + multiple <article> course cards' },
        { tag: '<section aria-labelledby="faq-h2">', depth: 1, note: '<h2> + <details><summary> accordions' },
        { tag: '<footer>', depth: 0, note: '<address> + footer <nav> + <small> copyright' },
      ],
      caption: 'Figure 1.71: Complete semantic HTML5 DOM skeleton for a production landing page.',
    },
  }),
  makeWebSlide({
    code: '1.72',
    title: 'HTML5 Blueprint Lab 2: Multi-Section Admissions & Checkout Form',
    body: [
      'Forms convert visitors into enrolled students and paying customers. Poorly marked-up forms cause mobile keyboard friction, unreadable gray placeholders, lost autofill, and frustrated abandonment.',
      'Our blueprint pairs `<form method="POST">` with grouped `<fieldset>`/`<legend>` sections, explicit `<label for="...">` bindings, tuned mobile `inputmode`/`autocomplete` attributes, inline `aria-describedby` helper hints, and clear `<button type="submit">` actions.',
    ],
    bullets: [
      'Group Logically: Separate *"Personal Details"* (`<fieldset>`) from *"Track Selection"* (`<fieldset>`) for effortless scanning.',
      'Smart Keyboards: `type="email"` + `autocomplete="email"` and `type="tel"` + `autocomplete="tel"` cut typing errors in half.',
      'Error Accessibility: Link validation messages cleanly to each input using `aria-describedby` and `aria-invalid="true"` when invalid.',
    ],
    notes:
      'Before launching any registration form, complete the **Zero-Mouse Check**: click inside the first box, fill out the entire form using ONLY `Tab`, `Shift+Tab`, `Space`, arrow keys (on radios/select), and `Enter`.\n\nIf you never have to reach for a mouse once, your HTML5 form architecture is production-grade.',
    visual: {
      kind: 'web-code',
      filename: 'admissions-form-blueprint.html',
      language: 'HTML5',
      codeLines: [
        '<form action="/api/enroll" method="POST">',
        '  <fieldset>',
        '    <legend>1. Student Identity</legend>',
        '    <label for="full-name">Full Name (for Certificate)</label>',
        '    <input id="full-name" name="fullName" autocomplete="name" required />',
        '    <label for="phone">WhatsApp Phone</label>',
        '    <input id="phone" name="phone" type="tel" autocomplete="tel" required />',
        '  </fieldset>',
        '  <button type="submit">Complete Enrollment</button>',
        '</form>',
      ],
      previewTitle: 'Autofill + Keyboard Verified',
      previewLines: [
        'Browser password/contact autofill populates Name & Phone in 1 tap',
        'Screen reader announces "1. Student Identity" group cleanly',
      ],
      previewAccent: 'Always state WHY a field matters (e.g., "for Certificate") right in the label or hint.',
      caption: 'Figure 1.72: Production admissions form combining fieldset, labels, and autocomplete.',
    },
  }),
  makeWebSlide({
    code: '1.73',
    title: 'HTML5 Blueprint Lab 3: Technical Article & Documentation Page',
    body: [
      'Long-form blogs, tutorials, and academy handbooks demand immaculate typographic and semantic structure so readers can skim headings, copy clean code samples, inspect figures, and jump via a Table of Contents.',
      'Combine `<article>` for the main essay, `<header>` inside `<article>` for title + `<time>` metadata, `<nav aria-label="Table of Contents">` inside `<aside>`, `<figure>` + `<figcaption>` for diagrams, and `<pre><code>` for syntax blocks.',
    ],
    bullets: [
      'Multiple `<header>` Elements Are Valid: `<header>` inside `<article>` holds the article title, author byline, and publish `<time>`.',
      'Fragment Anchor Links: Pair `id="box-model"` on headings with `<a href="#box-model">` in the Table of Contents for instant section jumps.',
      '`<aside>` Sidebar: Holds the Table of Contents or *"Related Lessons"* beside the core `<article>`.',
    ],
    notes:
      'Remember why wrapping the essay in `<article>` inside `<main>` matters: browser **Reader Mode** (Safari, Firefox, Edge) hunts specifically for `<article>` + `<time>` + `<figure>` to extract distraction-free reading views cleanly—stripping ads and navbars automatically!',
    visual: {
      kind: 'web-dom',
      rootLabel: '<main> (Documentation Layout)',
      nodes: [
        { tag: '<aside aria-label="Table of Contents">', depth: 0, note: '<nav> list of #section anchor links' },
        { tag: '<article>', depth: 0, note: 'Self-contained lesson guide' },
        { tag: '<header>', depth: 1, note: '<h1> Title + Author + <time datetime>' },
        { tag: '<section id="box-model">', depth: 1, note: '<h2> + <p> + <figure><figcaption>' },
        { tag: '<section id="code-lab">', depth: 1, note: '<h2> + <pre><code> snippet + <aside> tip' },
        { tag: '<footer>', depth: 1, note: 'Author bio & next/previous lesson links' },
      ],
      caption: 'Figure 1.73: Semantic architecture of a technical tutorial & documentation page.',
    },
  }),
  makeWebSlide({
    code: '1.74',
    title: 'HTML5 Blueprint Lab 4: Accessible Financial Comparison & Pricing Matrix',
    body: [
      'Pricing comparison tables and cohort fee schedules look straightforward visually, yet frequently fail screen readers and 375px phones. Common failures include building tables out of CSS `<div>` grids, missing `<th>` scope, and squishing 5 columns onto mobile.',
      'Our blueprint anchors real tabular pricing inside `<figure>` + `<div class="table-scroll" tabindex="0">`, pairs `<caption>` with `<thead>`/`<tbody>`, sets `scope="col"` and `scope="row"`, and marks checkmark icons cleanly with screen-reader text (`Included` / `Not included`).',
    ],
    bullets: [
      'Screen-Reader Icon Clarity: Never use bare emoji `✅` or `❌` alone—pair a hidden span (`Included`) or clear visible text.',
      'Numeric Alignment: Wrap currency values (`₦45,000`) cleanly so CSS can apply `tabular-nums` alignment.',
      'Scrollable Container: `tabindex="0"` + `role="region"` + `aria-label` lets keyboard users scroll wide tables left/right using arrow keys.',
    ],
    notes:
      'Notice how clean this pattern stays across devices: screen readers traverse row-by-row hearing exact plan headers (*"Mentorship, Self-Paced: Not included, Pro Cohort: Included"*), while mobile users swipe horizontally without triggering horizontal page wobble!',
    visual: {
      kind: 'web-code',
      filename: 'pricing-table.html',
      language: 'HTML5',
      codeLines: [
        '<div class="table-scroll" tabindex="0" role="region" aria-label="Plan comparison">',
        '  <table>',
        '    <caption>2027 Web Mastery Plans</caption>',
        '    <thead>',
        '      <tr><th scope="col">Feature</th><th scope="col">Self-Paced</th><th scope="col">Pro Cohort</th></tr>',
        '    </thead>',
        '    <tbody>',
        '      <tr><th scope="row">320 Illustrated Slides</th><td>Included</td><td>Included</td></tr>',
        '      <tr><th scope="row">1-on-1 Code Review</th><td>No</td><td>Weekly</td></tr>',
        '    </tbody>',
        '  </table>',
        '</div>',
      ],
      previewTitle: 'Responsive Accessible Ledger',
      previewLines: [
        'Every cell clearly linked to both Feature row & Plan column',
        'Safe horizontal scroll inside wrapper on 375px screens',
      ],
      previewAccent: 'Real tabular comparison grids belong in semantic <table>—not nested <div> cards.',
      caption: 'Figure 1.74: Accessible pricing comparison matrix wrapped for mobile safety.',
    },
  }),
  makeWebSlide({
    code: '1.75',
    title: 'HTML5 Accessibility & Semantic Audit Checklist Before Adding CSS',
    body: [
      'Before writing a single line of CSS, elite frontend developers inspect their unstyled HTML page directly in the browser! When CSS is disabled, your HTML alone should read like a crystal-clear, well-organized outline.',
      'Walk through this 6-point pre-CSS sanity audit on every page: **Document Meta**, **Landmarks**, **Heading Hierarchy**, **Interactive Semantics**, **Media Alt Text**, and **Form Label Wiring**.',
    ],
    bullets: [
      '1. Meta & Charset: `<!DOCTYPE html>`, `lang="..."`, `UTF-8` first, `viewport` without `user-scalable=no`, descriptive `<title>`.',
      '2. Landmark & Heading Integrity: One `<main>`, zero skipped heading levels (`h1 -> h2 -> h3`), descriptive link text (no *"Click here"*).',
      '3. Form & Media Hygiene: Every input wired to `<label for>`, every `<img>` carries meaningful `alt` (or `alt=""` if decorative), `width`/`height` set.',
    ],
    notes:
      'Try this awesome exercise: open any website you admire, strip out all `<link rel="stylesheet">` tags in Chrome DevTools Elements panel, and observe how clean the raw HTML skeleton looks.\n\nWell-built sites (Wikipedia, GOV.UK, Stripe Docs) stay 100% readable and navigable even in raw HTML!',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'Pre-CSS Semantic HTML5 Audit Scoreboard',
      outputBadge: '6-Point Audit',
      dialogFields: [
        { label: 'Head & Viewport', value: 'PASS: UTF-8 + non-locking viewport + unique <title>' },
        { label: 'Landmarks & Skip Link', value: 'PASS: Skip link -> <main>, labeled <nav>, <footer>' },
        { label: 'Headings & Links', value: 'PASS: Single <h1>, logical h2/h3, clear link labels' },
        { label: 'Forms & Media', value: 'PASS: 100% <label for>, explicit alt, width/height' },
      ],
      caption: 'Figure 1.75: Pre-styling HTML5 quality audit checklist.',
    },
  }),
  makeWebSlide({
    code: '1.76',
    title: 'Performance HTML Hygiene: Lazy Media, Async Scripts & Clean DOM Size',
    body: [
      'Clean HTML directly determines how fast pages boot on mid-range Android devices. Two quiet performance killers in beginner markup are **render-blocking `<script>` tags in `<head>`** and **bloated 4,000-node "Div Soup" DOM trees**.',
      'Place `<script defer src="app.js">` cleanly in `<head>` (downloads in parallel and runs strictly in order after HTML finishes parsing!), add `loading="lazy"` to below-the-fold images, and replace redundant wrapper `<div>` stacks with direct CSS Grid/Flexbox children.',
    ],
    bullets: [
      '`<script defer>`: Downloads asynchronously while HTML parses, then executes safely before `DOMContentLoaded`—beats putting `<script>` at bottom of `<body>`.',
      '`<script async>`: Downloads & executes the instant it arrives (use ONLY for independent analytics scripts that never touch DOM order).',
      'DOM Budget: Aim to keep total DOM elements on a page under ~1,500 nodes for snappy CSS recalculations.',
    ],
    notes:
      'Keep the `<script>` attribute trio crystal clear for both production engineering and certification exams:\n\n• **Normal `<script>`** -> stops HTML parser dead until download + execution finish (slow!).\n• **`async`** -> downloads in parallel, pauses HTML parsing mid-stream when ready (order NOT guaranteed!).\n• **`defer`** -> downloads in parallel, waits cleanly until full HTML finishes parsing, runs in exact tag order (best default for app scripts!).',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'Script Loading: Standard vs async vs defer',
      outputBadge: 'Parser Timeline',
      dialogFields: [
        { label: 'Plain <script>', value: 'Blocks HTML parsing during fetch AND execution' },
        { label: '<script async>', value: 'Fetches parallel, interrupts HTML parse asap (unordered)' },
        { label: '<script defer>', value: 'Fetches parallel, executes ordered after HTML done!' },
        { label: 'Target DOM Budget', value: '< 1,500 nodes + loading="lazy" below fold' },
      ],
      caption: 'Figure 1.76: Comparing <script>, async, and defer in the HTML parser.',
    },
  }),
  makeWebSlide({
    code: '1.77',
    title: 'Security Hygiene in HTML5: rel="noopener", XSS Mindset & Safe Links',
    body: [
      'Security starts right in HTML attributes. Whenever you open an external untrusted website in a new tab with `target="_blank"`, older browsers allowed the opened site to hijack `window.opener` and redirect your original tab to a phishing page!',
      'Always pair `target="_blank"` with **`rel="noopener noreferrer"`** (modern browsers default `noopener` now, yet writing it explicitly shields every user). Also treat all user-typed text (`<script>` payloads) as plain text—NEVER inject raw user strings directly as live HTML.',
    ],
    bullets: [
      '`rel="noopener"`: Cuts `window.opener` access so external tabs cannot manipulate your application tab.',
      '`rel="noreferrer"`: Prevents leaking sensitive internal URL query tokens via the HTTP `Referer` header.',
      'External Link Clarity: Visually signal or write `(opens in new tab)` so keyboard/screen-reader users are never surprised when Back button stops working.',
    ],
    notes:
      'Think about why XSS (Cross-Site Scripting) happens: if a student types `<img src=x onerror=alert(1)>` as their profile bio and your app pastes it raw into HTML instead of escaping `<` to `&lt;`, the browser treats their bio as executable code!\n\nModern frameworks escape text bindings automatically, and keeping `rel="noopener noreferrer"` on third-party links protects outbound traffic cleanly.',
    visual: {
      kind: 'web-code',
      filename: 'secure-links.html',
      language: 'HTML5',
      codeLines: [
        '<!-- Safe external link -->',
        '<a href="https://validator.w3.org/"',
        '   target="_blank"',
        '   rel="noopener noreferrer">',
        '  W3C Validator (opens in new tab)',
        '</a>',
        '<!-- Escaped user content renders harmlessly as plain text -->',
        '<p>Comment: &lt;script&gt; blocked safely</p>',
      ],
      previewTitle: 'Safe Outbound Navigation',
      previewLines: [
        'External site receives zero window.opener handle or referrer path',
        'User informed clearly that link opens in a new tab',
      ],
      previewAccent: 'Always pair target="_blank" with rel="noopener noreferrer" and clear hint.',
      caption: 'Figure 1.77: Hardening external links and output escaping in HTML5.',
    },
  }),
  makeWebSlide({
    code: '1.78',
    title: 'HTML5 Entities & Unicode Symbols Reference for Clean Copy',
    body: [
      'Because characters like `<`, `>`, and `&` carry special structural meaning in HTML syntax, writing them raw inside text risks breaking tags. HTML provides named **Character Entities** alongside full UTF-8 Unicode emojis and punctuation.',
      'While modern `UTF-8` lets you type `₦`, `€`, `—`, and curly quotes directly inside `.html` files, escaping `<` (`&lt;`), `>` (`&gt;`), `&` (`&amp;`), and non-breaking spaces (`&nbsp;`) remains vital when documenting code or keeping units glued together (`100&nbsp;px`).',
    ],
    bullets: [
      'Essential 5 Escapes: `&lt;` (`<`), `&gt;` (`>`), `&amp;` (`&`), `&quot;` (`"`), and `&copy;` (`©`).',
      '`&nbsp;` (Non-Breaking Space): Prevents ugly line wraps right between `₦` and `45,000` or `Module` and `I`—never spam `&nbsp;` for margin padding!',
      '`&mdash;` (`—`) & `&ndash;` (`–`): Crisp editorial dashes for dates (`2024–2027`) and parenthetical asides.',
    ],
    notes:
      'Watch out for a common beginner trap: spamming `&nbsp;&nbsp;&nbsp;&nbsp;` five times to indent paragraphs or push buttons apart!\n\nOn desktop it looks shifted, yet on narrow mobile phones it wraps randomly into jagged staircases. Use `&nbsp;` solely to glue two words together on one line, and use CSS `margin`/`gap` for spacing.',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'Essential HTML5 Character Entities',
      outputBadge: 'UTF-8 + Escapes',
      dialogFields: [
        { label: '&lt;  and  &gt;', value: 'Renders literal < and > inside code docs' },
        { label: '&amp;', value: 'Literal ampersand (&) in HTML text & URLs' },
        { label: '&nbsp;', value: 'Non-breaking glue space (e.g., Step&nbsp;1)' },
        { label: '&copy;  /  &mdash;  /  &#8358;', value: 'Copyright ©, Em-dash —, Naira ₦' },
      ],
      caption: 'Figure 1.78: Escaping reserved characters and typography symbols cleanly.',
    },
  }),
  makeWebSlide({
    code: '1.79',
    title: 'Quick-Reference Cheat Sheet: Every Core HTML5 Element by Category',
    body: [
      'Before moving into CSS3 mastery in Module II, consolidate your mental map of the HTML5 element toolkit. Rather than memorizing random tag names, group every tag by its **functional job** inside the document.',
      'Mastery means instinctively picking `<button>` over `<div>`, `<figure>` over generic boxes around captioned charts, `<dl>` over faked bold-colon pairs, and `<dialog>` over fragile custom modal wrappers.',
    ],
    bullets: [
      'Document & Head: `<!DOCTYPE html>`, `<html>`, `<head>`, `<meta>`, `<title>`, `<link>`, `<script defer>`, `<body>`.',
      'Landmarks & Flow: `<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<aside>`, `<footer>`, `<h1>–<h6>`, `<p>`, `<ul>/<ol>/<dl>`.',
      'Media, Tables & Interactive: `<picture>`, `<img>`, `<figure>`, `<svg>`, `<table>/<thead>/<tbody>/<th>`, `<form>/<fieldset>/<label>/<input>`, `<details>`, `<dialog>`.',
    ],
    notes:
      'Notice how remarkably compact HTML5 mastery really is: roughly ~45 high-value semantic tags cover 99% of every modern website, SaaS portal, e-commerce checkout, and government service on the internet!\n\nSpend five minutes building one clean page using zero `<div>` tags first—you will immediately see how expressive native HTML5 truly is.',
    visual: {
      kind: 'web-dom',
      rootLabel: 'HTML5 Mastery Taxonomy',
      nodes: [
        { tag: 'Metadata & Document Shell', depth: 0, note: 'DOCTYPE, head, charset, viewport, OG, JSON-LD' },
        { tag: 'Landmarks & Heading Outline', depth: 0, note: 'header, nav, main, article, section, aside, footer, h1-h6' },
        { tag: 'Text, Lists & Data Tables', depth: 0, note: 'p, blockquote, code, ul/ol/dl, table/thead/th[scope]' },
        { tag: 'Responsive Media & Vectors', depth: 0, note: 'picture, img[srcset/sizes], video, audio, svg symbol' },
        { tag: 'Forms & Native Interactive UI', depth: 0, note: 'form, fieldset, label, inputs, details, dialog, popover' },
      ],
      caption: 'Figure 1.79: Complete category map of production HTML5 elements.',
    },
  }),
  makeWebSlide({
    code: '1.80',
    title: 'Module I Review & Certification Exam Readiness (HTML5 Mastery)',
    body: [
      'Congratulations on completing all **80 slides of Module I: Complete HTML5 Mastery**! You have progressed far beyond basic tags—covering HTTP/DOM rendering, strict accessibility (`<label>`, `scope`, `skip-link`, `aria-live`), responsive media (`srcset`, `<picture>`, SVG sprites), native widgets (`<details>`, `<dialog>`, `popover`), and technical SEO (`og:*`, JSON-LD).',
      'In **Module II**, we bring CSS3 styling, selectors, the Cascade, Specificity, Box Model precision, modern color tokens, and responsive typography to life on top of this rock-solid semantic foundation.',
    ],
    bullets: [
      'Key Exam Focus 1: Distinguish `<section>` vs `<article>` vs `<div>`, `<button>` vs `<a>`, and `<progress>` vs `<meter>`.',
      'Key Exam Focus 2: Form essentials—`GET` vs `POST`, `enctype="multipart/form-data"`, matching `<label for>` + `id`, `<fieldset>`/`<legend>`.',
      'Key Exam Focus 3: Image optimization (`srcset` + `sizes` vs `<picture>`), `<script defer>` vs `async`, and `rel="noopener noreferrer"`.',
    ],
    notes:
      'Before taking the Module I Assessment, test yourself mentally on these five classic questions:\n\n1) Why must `width` and `height` always sit on `<img>` even when CSS resizes it? (To prevent CLS layout jumps!)\n2) Why should `<meta name="viewport">` NEVER disable `user-scalable`? (Low-vision accessibility!)\n3) What happens if you omit `name` on an `<input>`? (Its value is dropped completely on submit!)\n\nOnce those click effortlessly, open the Module I Exam and score cleanly!',
    visual: {
      kind: 'web-browser',
      dialogTitle: 'Module I Mastery Checkpoint Complete',
      outputBadge: '80 / 80 Slides',
      dialogFields: [
        { label: 'Core Structure', value: 'Document, Landmarks, Outline, Text & Links (1.1-1.30)' },
        { label: 'Media & Data', value: 'Lists, Responsive Pictures, Video & Tables (1.31-1.44)' },
        { label: 'Forms & Widgets', value: 'Validation, Details, Dialog, Popover & A11y (1.45-1.60)' },
        { label: 'SEO & Production', value: 'OpenGraph, JSON-LD, Security & Blueprints (1.61-1.80)' },
      ],
      caption: 'Figure 1.80: Module I HTML5 Mastery summary & exam readiness.',
    },
  }),
];

