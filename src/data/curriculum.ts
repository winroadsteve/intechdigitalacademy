import type { LearningPlanConfig, LessonModule, TrackScope } from '../types/academy';

export const TRACK_OPTIONS: Array<{
  id: TrackScope;
  label: string;
  shortLabel: string;
  description: string;
}> = [
  {
    id: 'all',
    label: 'All-Access Mix',
    shortLabel: 'All Tracks',
    description: 'Balanced rotation across Web, AI Systems, UI/UX Design, and Cloud.',
  },
  {
    id: 'web',
    label: 'Web Development',
    shortLabel: 'Web Dev',
    description: 'Modern TypeScript, React architecture, semantic HTML, and web performance.',
  },
  {
    id: 'ai',
    label: 'AI & Prompt Engineering',
    shortLabel: 'AI & Prompts',
    description: 'Structured schemas, eval-driven prompting, agent loops, and voice/vision pipelines.',
  },
  {
    id: 'design',
    label: 'UI/UX & Product Design',
    shortLabel: 'UI/UX Design',
    description: 'Typography scale, color discipline, interaction speed, and accessibility.',
  },
  {
    id: 'cloud',
    label: 'Data & Cloud',
    shortLabel: 'Data & Cloud',
    description: 'Zero-trust Firestore rules, Node/Express APIs, caching, and production telemetry.',
  },
];

export const CURRICULUM_MODULES: LessonModule[] = [
  {
    id: 'mod-1',
    moduleNumber: 1,
    track: 'web',
    trackLabel: 'Web Development',
    title: 'Semantic HTML & Landmark Architecture',
    summary: 'Structure every interface with native landmarks, keyboard flow, and zero div-soup.',
    durationMinutes: 12,
    xpReward: 120,
    keyTakeaways: [
      'Use <header>, <nav>, <main>, <article>, and <footer> so screen readers jump directly to intent.',
      'Interactive actions belong on native <button> or <a> elements, never clickable <div> wrappers.',
      'Maintain a single <h1> per view and never skip heading hierarchy levels.',
    ],
    deepDive: [
      'Semantic markup is the highest-leverage accessibility and SEO upgrade in web engineering. Before writing a single utility class, map the page into clear document landmarks.',
      'When you rely on native <button> elements instead of div click handlers, the browser gives you Enter/Space activation, focusability, and disabled states for free.',
    ],
    codeExample: `<main aria-labelledby="quest-title">
  <header>
    <h1 id="quest-title">Today's Engineering Quest</h1>
  </header>
  <button type="button" aria-pressed={completed}>
    Mark Module Complete
  </button>
</main>`,
    practicePrompt: 'Audit one component in your current project and replace any clickable <div> with a native <button type="button">.',
    reflectionQuestion: 'Where did native HTML already solve a state you previously built with JavaScript?',
  },
  {
    id: 'mod-2',
    moduleNumber: 2,
    track: 'ai',
    trackLabel: 'AI & Prompt Engineering',
    title: 'Deterministic JSON Schemas with LLMs',
    summary: 'Eliminate brittle regex parsing by enforcing strict responseSchema contracts.',
    durationMinutes: 14,
    xpReward: 130,
    keyTakeaways: [
      'Always constrain structured generation with responseMimeType: "application/json" and an explicit schema.',
      'Describe field semantics inside schema descriptions rather than repeating formatting rules in prose.',
      'Validate and sanitize parsed JSON at the server boundary before returning it to clients.',
    ],
    deepDive: [
      'Prompting an LLM with "please return valid JSON" fails in production edge cases when markdown fences or commentary sneak in.',
      'By declaring a strict responseSchema with typed enums, arrays, and required properties, your API routes become predictable software components.',
    ],
    codeExample: `const response = await ai.models.generateContent({
  model: 'gemini-4-hydrogen',
  contents: prompt,
  config: {
    responseMimeType: 'application/json',
    responseSchema: {
      type: Type.OBJECT,
      properties: {
        topic: { type: Type.STRING },
        takeaway: { type: Type.STRING },
      },
      required: ['topic', 'takeaway'],
    },
  },
});`,
    practicePrompt: 'Design a 3-field JSON schema for summarizing any technical article into title, difficulty, and actionStep.',
    reflectionQuestion: 'Which fragile string-parsing step in your workflow could become a typed schema?',
  },
  {
    id: 'mod-3',
    moduleNumber: 3,
    track: 'design',
    trackLabel: 'UI/UX & Product Design',
    title: 'Typographic Scale & Optical Contrast',
    summary: 'Pair expressive display headings with readable prose and dark-mode optical compensation.',
    durationMinutes: 11,
    xpReward: 110,
    keyTakeaways: [
      'Limit every product to two font families (display + body) plus one monospace face for code and numerals.',
      'Apply tabular numerals (tabular-nums) on every metric, timer, and leaderboard column.',
      'Compensate light text on dark obsidian surfaces with generous line-height (1.55) and balanced wrapping.',
    ],
    deepDive: [
      'Visual hierarchy starts with size, weight, and spacing contrast—not decorative badges or borders. A clean 1.5x–2.5x jump between body and display titles guides the eye effortlessly.',
      'In dark sanctuaries (#050807), pure #FFFFFF glare causes halation; pairing #F1F5F9 primary ink with #94A3B8 secondary ink preserves effortless reading.',
    ],
    codeExample: `.metric-value {
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
  letter-spacing: -0.02em;
}`,
    practicePrompt: 'Inspect a dashboard table or streak counter and verify numbers align vertically using tabular-nums.',
    reflectionQuestion: 'How does spacing alone create hierarchy without adding extra borders?',
  },
  {
    id: 'mod-4',
    moduleNumber: 4,
    track: 'cloud',
    trackLabel: 'Data & Cloud',
    title: 'Zero-Trust Firestore Security Rules',
    summary: 'Enforce strict schema keys, PII isolation, and server timestamp integrity at the database gate.',
    durationMinutes: 16,
    xpReward: 150,
    keyTakeaways: [
      'Start every ruleset with a default-deny catch-all and explicitly allowlist fields via hasOnly().',
      'Isolate emails and private records from public leaderboards using split collections.',
      'Validate timestamps against request.time so clients can never backdate records.',
    ],
    deepDive: [
      'Client-side validation improves UX, but security lives exclusively in your database rules and server endpoints.',
      'Using standalone isValidEntity() helpers on both create and update blocks prevents partial-update gaps and shadow-field injection attacks.',
    ],
    codeExample: `function isValidComment(data) {
  return data.keys().hasAll(['uid', 'text', 'createdAt'])
    && data.keys().hasOnly(['uid', 'text', 'createdAt'])
    && data.uid == request.auth.uid
    && data.text is string && data.text.size() <= 600
    && data.createdAt == request.time;
}`,
    practicePrompt: 'List three fields in your current app that should be immutable after document creation.',
    reflectionQuestion: 'What happens if an attacker bypasses your React UI and sends a raw write payload?',
  },
  {
    id: 'mod-5',
    moduleNumber: 5,
    track: 'web',
    trackLabel: 'Web Development',
    title: 'TypeScript Discriminated Unions',
    summary: 'Make impossible UI states unrepresentable using tagged union types.',
    durationMinutes: 13,
    xpReward: 125,
    keyTakeaways: [
      'Replace boolean soup (isLoading, isError, data) with a single status-discriminated union.',
      'Use exhaustive switch checks so adding a new state triggers a compile-time reminder.',
      'Keep runtime narrowing crisp without unsafe type assertions (as any).',
    ],
    deepDive: [
      'Boolean flags scale exponentially: 3 booleans produce 8 combinations, most of which are invalid states like loading=true and error="Failed" simultaneously.',
      'A discriminated union guarantees TypeScript knows exact available properties inside every branch.',
    ],
    codeExample: `type AsyncQuestState<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'ready'; data: T }
  | { status: 'error'; message: string };`,
    practicePrompt: 'Refactor one multi-boolean async hook into a tagged AsyncQuestState union.',
    reflectionQuestion: 'Which bug in your past projects came from two mutually exclusive flags being true at once?',
  },
  {
    id: 'mod-6',
    moduleNumber: 6,
    track: 'ai',
    trackLabel: 'AI & Prompt Engineering',
    title: 'Eval-Driven Prompt Iteration',
    summary: 'Measure prompt changes against golden test cases instead of guessing by vibes.',
    durationMinutes: 15,
    xpReward: 140,
    keyTakeaways: [
      'Maintain a 10–20 example evaluation set covering edge cases and adversarial inputs.',
      'Separate system persona instructions from dynamic user payload context.',
      'Track latency, token efficiency, and format pass-rate across model versions.',
    ],
    deepDive: [
      'Changing one sentence in a system prompt often fixes case A while silently breaking cases B and C.',
      'Building a small automated eval harness turns prompt engineering into repeatable systems engineering.',
    ],
    codeExample: `const evalCases = [
  { input: 'Explain closures in 2 lines', maxWords: 45 },
  { input: 'Compare REST vs GraphQL', mustInclude: ['endpoint', 'schema'] },
];`,
    practicePrompt: 'Write 5 pass/fail assertions for an AI feature you plan to ship.',
    reflectionQuestion: 'How do you verify a prompt edit did not introduce regressions?',
  },
  {
    id: 'mod-7',
    moduleNumber: 7,
    track: 'design',
    trackLabel: 'UI/UX & Product Design',
    title: 'The 60-30-10 Color Discipline',
    summary: 'Reserve vibrant emerald accents exclusively for primary actions and real state changes.',
    durationMinutes: 10,
    xpReward: 110,
    keyTakeaways: [
      '60% neutral canvas, 30% structural surface/borders, and at most 10% accent color.',
      'Never communicate success or errors using hue alone—always pair with clear text or icons.',
      'Verify >= 4.5:1 contrast ratio across both obsidian dark mode and crisp daylight mode.',
    ],
    deepDive: [
      'When every card border, icon, and badge glows brightly, nothing stands out. Restraint creates focal clarity.',
      'In Intech Digital Academy, deep obsidian surfaces calm visual noise so emerald accents immediately signal interactive CTAs and completed milestones.',
    ],
    codeExample: `/* Primary CTA gets the 10% emerald budget */
.cta-primary {
  background-color: #10b981;
  color: #03150e;
  font-weight: 600;
}`,
    practicePrompt: 'Review a screen and count how many competing high-contrast accents appear simultaneously.',
    reflectionQuestion: 'What is the single dominant action on the view you are building?',
  },
  {
    id: 'mod-8',
    moduleNumber: 8,
    track: 'cloud',
    trackLabel: 'Data & Cloud',
    title: 'Server-Side API Proxy & Secret Hygiene',
    summary: 'Keep third-party credentials strictly on the Express server with clean rate and payload validation.',
    durationMinutes: 14,
    xpReward: 135,
    keyTakeaways: [
      'Never embed private API keys in browser bundles or Vite public env variables.',
      'Validate request payloads (types, length bounds, allowlisted enums) before calling upstream APIs.',
      'Return structured, actionable error messages so the UI can fall back gracefully.',
    ],
    deepDive: [
      'A clean Express proxy route acts as both a security perimeter and a resilience layer.',
      'When upstream TTS or LLM calls encounter transient timeouts, your server can fall back cleanly or signal client-side synthesis.',
    ],
    codeExample: `app.post('/api/sparks/generate', async (req, res) => {
  const count = Math.min(Math.max(Number(req.body?.count) || 3, 1), 6);
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  // ... validate and respond
});`,
    practicePrompt: 'Trace every external key in your project and confirm where it is read.',
    reflectionQuestion: 'How does input bounding on API routes protect your cloud budget?',
  },
  {
    id: 'mod-9',
    moduleNumber: 9,
    track: 'web',
    trackLabel: 'Web Development',
    title: 'CSS Grid, Subgrid & Container Fluidity',
    summary: 'Build responsive layouts that adapt to container width without brittle breakpoint hacks.',
    durationMinutes: 12,
    xpReward: 120,
    keyTakeaways: [
      'Use auto-fit and minmax() for fluid card grids that never leave awkward orphan columns.',
      'Keep equal-height split columns aligned with items-stretch and object-cover.',
      'Maintain container outer padding >= inner gap between children for clean visual grouping.',
    ],
    deepDive: [
      'Modern CSS Grid eliminates dozens of media queries when paired with intrinsic sizing primitives like clamp() and minmax().',
      'Always test layouts at both 375px mobile and 1440px desktop baselines to ensure zero horizontal overflow.',
    ],
    codeExample: `.quest-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.25rem;
}`,
    practicePrompt: 'Convert a fixed 3-column grid to an intrinsic auto-fit layout.',
    reflectionQuestion: 'What happens to your card proportions at 1024px tablet width?',
  },
  {
    id: 'mod-10',
    moduleNumber: 10,
    track: 'ai',
    trackLabel: 'AI & Prompt Engineering',
    title: 'Context Engineering & Deduplication',
    summary: 'Curate high-signal context windows and pass exclusion memory to prevent repetitive outputs.',
    durationMinutes: 13,
    xpReward: 130,
    keyTakeaways: [
      'More context is not always better—prune stale noise to sharpen model attention.',
      'Pass previously seen IDs or snippets as negative constraints when generating fresh feeds.',
      'Order instructions cleanly: role -> constraints -> exclusion memory -> task.',
    ],
    deepDive: [
      'Whether generating micro-learning Sparks or coding exercises, users immediately notice repetition.',
      'Passing a compact exclusion list of recent titles gives the generator clear creative boundaries.',
    ],
    codeExample: `const exclusionBlock = recentTips
  .slice(0, 20)
  .map((t) => '- ' + t)
  .join('\\n');`,
    practicePrompt: 'Add a recent-history exclusion parameter to a content generator endpoint.',
    reflectionQuestion: 'How much context in your prompt is actually necessary for the next token?',
  },
  {
    id: 'mod-11',
    moduleNumber: 11,
    track: 'design',
    trackLabel: 'UI/UX & Product Design',
    title: 'Interaction Latency & Compositor Motion',
    summary: 'Keep feedback under 200ms using GPU-composited transforms and zero-layout-thrash transitions.',
    durationMinutes: 11,
    xpReward: 115,
    keyTakeaways: [
      'Animate only transform, opacity, and filter—never width, height, or top/left.',
      'Acknowledge button clicks within 100–200ms using crisp tactile state feedback.',
      'Honor prefers-reduced-motion globally so sensitive users experience zero motion sickness.',
    ],
    deepDive: [
      'Perceived speed is often more important than raw network latency. Optimistic UI updates for bookmarks and checklists make an app feel instant.',
      'Compositor-only animations run smoothly at 60–120fps even on mid-range mobile devices.',
    ],
    codeExample: `.spark-card {
  transition: transform 180ms cubic-bezier(0.16, 1, 0.3, 1), opacity 180ms ease;
}
.spark-card:hover {
  transform: translateY(-2px);
}`,
    practicePrompt: 'Check your CSS transitions and remove any transition-all that animates layout geometry.',
    reflectionQuestion: 'Where can optimistic state make a user action feel instantaneous?',
  },
  {
    id: 'mod-12',
    moduleNumber: 12,
    track: 'cloud',
    trackLabel: 'Data & Cloud',
    title: 'Atomic Batches & Relational Integrity',
    summary: 'Keep counters, likes, and audit logs synchronized without race conditions.',
    durationMinutes: 15,
    xpReward: 145,
    keyTakeaways: [
      'Combine dependent Firestore writes (e.g., like record + likesCount) in a single writeBatch().',
      'Enforce atomicity in security rules using existsAfter() so partial writes fail.',
      'Design idempotent document IDs (e.g., moduleId_uid) to prevent duplicate entries.',
    ],
    deepDive: [
      'Without atomic batches, a network drop between two sequential writes leaves counters permanently out of sync.',
      'Deterministic composite IDs also make heartbeats and presence records clean and self-overwriting.',
    ],
    codeExample: `const batch = writeBatch(db);
batch.set(likeRef, { uid, commentId, createdAt: serverTimestamp() });
batch.update(commentRef, { likesCount: increment(1), updatedAt: serverTimestamp() });
await batch.commit();`,
    practicePrompt: 'Identify two mutations in your app that should succeed or fail together.',
    reflectionQuestion: 'How does deterministic ID design simplify upsert operations?',
  },
  {
    id: 'mod-13',
    moduleNumber: 13,
    track: 'web',
    trackLabel: 'Web Development',
    title: 'React State Boundaries & Effect Hygiene',
    summary: 'Derive values during render instead of syncing redundant state with useEffect.',
    durationMinutes: 14,
    xpReward: 130,
    keyTakeaways: [
      'If a value can be computed from props or existing state, compute it inline during render.',
      'Always clean up timers, audio elements, and Firestore listeners inside effect return functions.',
      'Memoize expensive transformations only when profiling reveals real bottlenecks.',
    ],
    deepDive: [
      'Most React bugs come from unnecessary useEffect chains trying to mirror one piece of state into another.',
      'Keeping a single source of truth for plan config and day progress makes streaks and progress bars 100% consistent.',
    ],
    codeExample: `// Derived cleanly during render — zero extra state needed
const completionPct = targetCount > 0
  ? Math.round((completedIndices.length / targetCount) * 100)
  : 0;`,
    practicePrompt: 'Eliminate one redundant useState + useEffect sync pair in a component.',
    reflectionQuestion: 'Which state in your component is actually derived data?',
  },
  {
    id: 'mod-14',
    moduleNumber: 14,
    track: 'ai',
    trackLabel: 'AI & Prompt Engineering',
    title: 'Voice Tutor Synthesis & Audio Fallback',
    summary: 'Design resilient multimodal speech pipelines with persona styling and client-side Web Speech fallback.',
    durationMinutes: 13,
    xpReward: 135,
    keyTakeaways: [
      'Keep TTS audio synthesis server-side and stream or return standard WAV blobs.',
      'Clean markdown symbols and code fences before sending lesson prose to speech models.',
      'Always provide play/pause/resume controls and browser synthesis fallback for offline resilience.',
    ],
    deepDive: [
      'Listening to a 2-minute lesson summary while commuting turns passive downtime into consistent streak momentum.',
      'By combining Gemini TTS voice personas with Web Speech fallback, learners always get uninterrupted audio guidance.',
    ],
    codeExample: `const audio = new Audio('data:audio/wav;base64,' + data.audioBase64);
await audio.play();`,
    practicePrompt: 'Sanitize a markdown lesson snippet into natural spoken prose.',
    reflectionQuestion: 'How do different mentor voice personas change learner retention?',
  },
  {
    id: 'mod-15',
    moduleNumber: 15,
    track: 'design',
    trackLabel: 'UI/UX & Product Design',
    title: 'Touch Ergonomics & Mobile Navigation',
    summary: 'Design thumb-friendly 44px+ targets and keep sticky overlays under 15% of mobile height.',
    durationMinutes: 11,
    xpReward: 115,
    keyTakeaways: [
      'Ensure all interactive buttons meet >= 40px desktop and >= 44px mobile touch minimums.',
      'Keep persistent top bars and bottom nav bars compact so content owns the viewport.',
      'Provide keyboard shortcuts (Cmd+K, Escape) alongside visible tap affordances.',
    ],
    deepDive: [
      'Mobile learners often complete their daily quest one-handed. Placing primary navigation at the bottom edge drastically reduces thumb strain.',
      'At the same time, capping sticky chrome preserves generous reading room for lessons and code.',
    ],
    codeExample: `<button className="min-h-11 min-w-11 px-4 py-2.5 rounded-xl">
  Continue Quest
</button>`,
    practicePrompt: 'Test your primary app flow on a 375px viewport using only thumb reach.',
    reflectionQuestion: 'Are any key actions hidden in hover-only states on touch devices?',
  },
  {
    id: 'mod-16',
    moduleNumber: 16,
    track: 'cloud',
    trackLabel: 'Data & Cloud',
    title: 'Real-Time Presence & Heartbeat Telemetry',
    summary: 'Show active co-learners using lightweight timestamped presence records and bounded queries.',
    durationMinutes: 13,
    xpReward: 130,
    keyTakeaways: [
      'Filter presence documents to a recent time window (e.g., last 5 minutes) on read.',
      'Clean up presence documents on unmount or module close when possible.',
      'Use composite IDs (moduleId_uid) so repeated heartbeats overwrite cleanly without bloat.',
    ],
    deepDive: [
      'Knowing 14 peers are actively studying the same module creates quiet accountability without distracting chat noise.',
      'Using composite document IDs keeps collection size bounded by active users rather than total heartbeat events.',
    ],
    codeExample: `const presenceId = moduleId + '_' + uid;
await setDoc(doc(db, 'lessonPresence', presenceId), {
  uid, moduleId, username, activeAt: serverTimestamp(),
});`,
    practicePrompt: 'Calculate the read/write cost of a 60-second heartbeat vs a 3-minute heartbeat.',
    reflectionQuestion: 'How does subtle social presence motivate solo learners?',
  },
  {
    id: 'mod-17',
    moduleNumber: 17,
    track: 'web',
    trackLabel: 'Web Development',
    title: 'HTML5 Canvas Export & Share Pipelines',
    summary: 'Render crisp downloadable PNG cards directly in the browser with zero server rendering overhead.',
    durationMinutes: 14,
    xpReward: 140,
    keyTakeaways: [
      'Scale canvas backing store by devicePixelRatio (or 2x fixed 1200x1200) for retina sharpness.',
      'Implement deterministic word-wrapping helpers for multi-line quotes on canvas.',
      'Combine PNG export with deep-linked URLs (?view=spark&spark=id) for effortless sharing.',
    ],
    deepDive: [
      'Client-side Canvas rendering lets learners customize backgrounds, accent palettes, and typographic layouts with instant preview and zero server cost.',
      'Pairing an exported image with a direct deep link drives high-intent visitors straight back to the exact insight.',
    ],
    codeExample: `const canvas = document.createElement('canvas');
canvas.width = 1080;
canvas.height = 1080;
const dataUrl = canvas.toDataURL('image/png');`,
    practicePrompt: 'Write a word-wrap helper that breaks long sentences cleanly inside a 920px canvas box.',
    reflectionQuestion: 'Why is a visual artifact plus direct URL stronger than sharing plain text alone?',
  },
  {
    id: 'mod-18',
    moduleNumber: 18,
    track: 'ai',
    trackLabel: 'AI & Prompt Engineering',
    title: 'Tool Calling & Hybrid Agent Loops',
    summary: 'Equip models with typed tool declarations while keeping deterministic control in application code.',
    durationMinutes: 15,
    xpReward: 145,
    keyTakeaways: [
      'Define clear, narrow function schemas so the model selects tools reliably.',
      'Validate every tool argument in application code before executing side effects.',
      'Cap maximum loop iterations to prevent runaway recursion.',
    ],
    deepDive: [
      'LLMs excel at intent routing and synthesis, while deterministic TypeScript functions excel at database writes, math, and API lookups.',
      'The best AI systems keep the boundary between reasoning and execution explicit and auditable.',
    ],
    codeExample: `const MAX_STEPS = 5;
for (let step = 0; step < MAX_STEPS; step++) {
  // Execute validated tool call and feed result back
}`,
    practicePrompt: 'Sketch a 2-tool workflow for a study assistant that searches curriculum and logs progress.',
    reflectionQuestion: 'Which decisions should remain deterministic code rather than model judgment?',
  },
  {
    id: 'mod-19',
    moduleNumber: 19,
    track: 'design',
    trackLabel: 'UI/UX & Product Design',
    title: 'Command Palettes & Keyboard Velocity',
    summary: 'Unify deep navigation, lesson search, and quick actions inside a Cmd+K modal.',
    durationMinutes: 11,
    xpReward: 115,
    keyTakeaways: [
      'Bind Cmd+K / Ctrl+K globally and trap focus cleanly inside the palette dialog.',
      'Support ArrowUp, ArrowDown, Enter, and Escape for zero-mouse operation.',
      'Group search results by intent: Modules, Sparks, Arcade Games, and Navigation.',
    ],
    deepDive: [
      'Power learners love jumping directly to a module or saved Spark without hunting through nested menus.',
      'A well-crafted Command Palette elevates an educational platform into a focused studio workspace.',
    ],
    codeExample: `useEffect(() => {
  const onKeyDown = (e: KeyboardEvent) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      setOpen((prev) => !prev);
    }
  };
  window.addEventListener('keydown', onKeyDown);
  return () => window.removeEventListener('keydown', onKeyDown);
}, []);`,
    practicePrompt: 'Add keyboard arrow navigation to a filtered list.',
    reflectionQuestion: 'Which 3 actions do learners repeat most often that belong in Cmd+K?',
  },
  {
    id: 'mod-20',
    moduleNumber: 20,
    track: 'cloud',
    trackLabel: 'Data & Cloud',
    title: 'Auth Flows, Verification & Session Windows',
    summary: 'Balance low-friction sign-in with verified email enforcement and unique handle claiming.',
    durationMinutes: 15,
    xpReward: 145,
    keyTakeaways: [
      'Mandate email_verified == true in Firestore security rules for privileged writes.',
      'Reserve unique @usernames in a dedicated lookup collection with exists() guards.',
      'Pair Firebase persistence with a 90-day sliding activity timestamp for returning learners.',
    ],
    deepDive: [
      'Checking username uniqueness against a top-level usernames/{handle} document guarantees atomic uniqueness without exposing a list of all user profiles.',
      'Supporting both Google one-tap popup and verified email/password gives every learner a reliable path in.',
    ],
    codeExample: `const normalized = rawHandle.toLowerCase().replace(/[^a-z0-9_]/g, '');
const handleRef = doc(db, 'usernames', normalized);
const snap = await getDoc(handleRef);
const isAvailable = !snap.exists();`,
    practicePrompt: 'Trace how username claiming prevents two learners from grabbing the same handle simultaneously.',
    reflectionQuestion: 'Why should username reservations live outside the private user profile document?',
  },
  {
    id: 'mod-21',
    moduleNumber: 21,
    track: 'web',
    trackLabel: 'Web Development',
    title: 'Web Audio API & Tactile Arcade Feedback',
    summary: 'Synthesize crisp, zero-asset sound cues for streaks, correct answers, and game combos.',
    durationMinutes: 12,
    xpReward: 120,
    keyTakeaways: [
      'Use AudioContext oscillators and gain envelopes for sub-millisecond game sound effects.',
      'Always initialize or resume AudioContext inside a user gesture handler.',
      'Provide a persistent mute toggle for learners studying in quiet spaces.',
    ],
    deepDive: [
      'Loading external MP3s for tiny UI chimes introduces network lag and decoding hiccups.',
      'Two sine/triangle oscillators with a 120ms exponential ramp produce warm, unmistakable feedback in 15 lines of TypeScript.',
    ],
    codeExample: `const ctx = new AudioContext();
const osc = ctx.createOscillator();
const gain = ctx.createGain();
osc.frequency.setValueAtTime(523.25, ctx.currentTime);
gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.14);`,
    practicePrompt: 'Synthesize a rising 2-note chime for completing a daily module.',
    reflectionQuestion: 'When does audio feedback delight versus distract?',
  },
  {
    id: 'mod-22',
    moduleNumber: 22,
    track: 'ai',
    trackLabel: 'AI & Prompt Engineering',
    title: 'Retrieval Grounding & Hallucination Guardrails',
    summary: 'Anchor model answers in verified curriculum sources and explicit uncertainty handling.',
    durationMinutes: 14,
    xpReward: 135,
    keyTakeaways: [
      'Feed retrieved source snippets directly into context with explicit citation requirements.',
      'Instruct the model to say "not covered in the provided source" rather than guessing.',
      'Use lower reasoning latency settings for fast UI interactions and deeper levels for architecture.',
    ],
    deepDive: [
      'Unbounded generation sounds confident even when fabricating APIs. Grounding binds the model to real documentation and verified lesson plans.',
      'Combining fast Flash/Hydrogen models with structured schemas unlocks snappy interactive study experiences.',
    ],
    codeExample: `// Ground prompt in exact module facts
const groundedPrompt = 'Using ONLY the takeaways below, craft a 2-sentence quiz hint:\\n' + takeaways.join('\\n');`,
    practicePrompt: 'Rewrite a generic Q&A prompt to require citations from the provided lesson excerpt.',
    reflectionQuestion: 'How do you measure truthfulness in an educational AI assistant?',
  },
  {
    id: 'mod-23',
    moduleNumber: 23,
    track: 'design',
    trackLabel: 'UI/UX & Product Design',
    title: 'Habit Loops & Ethical Gamification',
    summary: 'Use streaks, milestone badges, and cohort rolls to reinforce intrinsic mastery—not empty clicks.',
    durationMinutes: 12,
    xpReward: 125,
    keyTakeaways: [
      'Celebrate meaningful milestones (7, 30, 100 days) rather than noisy confetti on every click.',
      'Allow learners to customize their daily pace (1–12 modules/day) so streaks fit real life.',
      'Pair individual XP with shared cohort accountability and reflection prompts.',
    ],
    deepDive: [
      'Rigid one-size-fits-all schedules cause burnout and broken streaks. Giving learners pace sovereignty sustains multi-month habits.',
      'When learners share "Day 14 done ✅" with their cohort, social proof fuels tomorrow’s return.',
    ],
    codeExample: `export const MILESTONE_BADGES = [
  { days: 7, title: '7-Day Ignition', note: 'First full week of unbroken daily craft.' },
  { days: 30, title: '30-Day Builder', note: 'Monthly rhythm locked into muscle memory.' },
  { days: 100, title: '100-Day Sanctuary', note: 'Century mastery across the digital stack.' },
];`,
    practicePrompt: 'Pick a realistic daily module pace (e.g., 2 or 3 modules/day) that you can sustain for 30 days.',
    reflectionQuestion: 'What makes a learning streak motivating rather than stressful?',
  },
  {
    id: 'mod-24',
    moduleNumber: 24,
    track: 'cloud',
    trackLabel: 'Data & Cloud',
    title: 'Production Observability & Vite Build Hygiene',
    summary: 'Ship clean full-stack TypeScript builds with health checks, static asset copying, and zero-error linting.',
    durationMinutes: 15,
    xpReward: 150,
    keyTakeaways: [
      'Always run both TypeScript type-checking and Vite production bundling before deployment.',
      'Expose a lightweight /api/health endpoint for uptime monitors and container probes.',
      'Keep client-side error boundaries ready to surface structured diagnostics without crashing the tree.',
    ],
    deepDive: [
      'Shipping is a discipline: dev-mode success does not guarantee production static serving works until you verify dist/ resolution.',
      'An ErrorBoundary paired with structured Firestore error telemetry keeps debugging fast and user-facing states resilient.',
    ],
    codeExample: `app.get('/api/health', (_req, res) => {
  res.json({ ok: true, timestamp: new Date().toISOString() });
});`,
    practicePrompt: 'Run npm run lint and npm run build locally and inspect the generated dist/ directory.',
    reflectionQuestion: 'What is the fastest signal that your production server is healthy after deploy?',
  },
];

export function getModulesForTrack(trackScope: TrackScope): LessonModule[] {
  if (trackScope === 'all') return CURRICULUM_MODULES;
  return CURRICULUM_MODULES.filter((m) => m.track === trackScope);
}

export function getAssignedModulesForDay(
  plan: LearningPlanConfig,
  dayNumber: number
): LessonModule[] {
  const pool = getModulesForTrack(plan.trackScope);
  if (pool.length === 0) return [];
  const count = Math.min(Math.max(plan.lessonsPerDay, 1), 12);
  const startIdx = Math.max(0, (plan.startModule - 1) % pool.length);
  const offset = (startIdx + (Math.max(dayNumber, 1) - 1) * count) % pool.length;

  const assigned: LessonModule[] = [];
  for (let i = 0; i < count; i++) {
    assigned.push(pool[(offset + i) % pool.length]);
  }
  return assigned;
}

export function getShuffledPreviewModules(
  lessonsPerDay: number,
  trackScope: TrackScope,
  seed: number
): LessonModule[] {
  const pool = [...getModulesForTrack(trackScope)];
  // Deterministic Fisher-Yates shuffle based on seed
  let s = seed || 1;
  for (let i = pool.length - 1; i > 0; i--) {
    s = (s * 1664525 + 1013904223) % 4294967296;
    const j = s % (i + 1);
    const tmp = pool[i];
    pool[i] = pool[j];
    pool[j] = tmp;
  }
  return pool.slice(0, Math.min(Math.max(lessonsPerDay, 1), 12));
}

export function getDailyBriefingText(dayNumber: number, modules: LessonModule[]): {
  title: string;
  body: string;
} {
  const titles = modules.map((m) => m.title).join(', ');
  return {
    title: `Day ${dayNumber} Sanctuary Briefing`,
    body: `Welcome back to Intech Digital Academy for Day ${dayNumber}. Today's quest covers ${modules.length} focused module${modules.length === 1 ? '' : 's'}: ${titles}. Take one deep breath, eliminate distractions for the next twenty minutes, and focus on shipping understanding rather than rushing through checkboxes. Remember: consistency compounds faster than intensity. Let's build with clarity today.`,
  };
}
