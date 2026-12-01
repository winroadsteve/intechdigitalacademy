import type { DailySpark } from '../types/academy';

export const CURATED_SPARKS: DailySpark[] = [
  {
    id: 'spark-ts-narrowing',
    topic: 'Frontend',
    tipText: 'Model async UI states as a discriminated union rather than three separate booleans.',
    reference: 'TypeScript Type-Level Design',
    commentary:
      'Independent flags like isLoading, isError, and data create impossible combinations that leak into UI glitches. A single status union guarantees the compiler checks every branch.',
    codeSnippet: `type State<T> = { status: 'loading' } | { status: 'ready'; data: T } | { status: 'error'; msg: string };`,
  },
  {
    id: 'spark-ai-schema',
    topic: 'AI Systems',
    tipText: 'Never ask an LLM nicely for JSON when you can enforce a typed responseSchema.',
    reference: 'Structured Generation Contract',
    commentary:
      'Prose instructions fail silently under edge-case prompts. Passing a strict Type.OBJECT schema turns model output into a predictable API contract.',
    codeSnippet: `config: { responseMimeType: 'application/json', responseSchema: { type: Type.OBJECT, ... } }`,
  },
  {
    id: 'spark-design-whitespace',
    topic: 'Design',
    tipText: 'If two sections look cramped, increase outer whitespace before adding a border.',
    reference: 'Spatial Grouping Law',
    commentary:
      'Nested bordered boxes create visual fatigue. Letting generous margins and hairline dividers breathe makes dense technical interfaces feel effortless.',
  },
  {
    id: 'spark-cloud-timestamp',
    topic: 'Cloud',
    tipText: 'Validate createdAt and updatedAt against request.time in security rules—never trust client clocks.',
    reference: 'Zero-Trust Temporal Integrity',
    commentary:
      'A tampered browser clock can backdate leaderboards or bypass rate windows. Enforcing serverTimestamp() at the Firestore rule layer closes the loophole permanently.',
    codeSnippet: `allow create: if request.resource.data.createdAt == request.time;`,
  },
  {
    id: 'spark-career-proof',
    topic: 'Career',
    tipText: 'Ship small, inspectable artifacts weekly; a live URL beats ten unread certificates.',
    reference: 'Builder Portfolio Principle',
    commentary:
      'Hiring teams evaluate how you structure real systems, handle edge cases, and communicate trade-offs. Document one shipped micro-project every Friday.',
  },
  {
    id: 'spark-prod-20min',
    topic: 'Productivity',
    tipText: 'Protect the first 25 minutes of your study block with notifications off and one open tab.',
    reference: 'Deep Work Context Switching Cost',
    commentary:
      'Every context switch imposes up to 15 minutes of attention residue. Completing one focused module cleanly beats skimming five tabs half-asleep.',
  },
  {
    id: 'spark-a11y-button',
    topic: 'Frontend',
    tipText: 'A clickable <div> is broken for keyboard and screen-reader users until you rebuild what <button> gives free.',
    reference: 'WAI-ARIA Authoring Practices',
    commentary:
      'Native buttons handle Tab order, Enter/Space activation, and focus rings automatically across every browser and assistive tool.',
  },
  {
    id: 'spark-ai-evals',
    topic: 'AI Systems',
    tipText: 'Keep a 12-case golden eval suite before tweaking your system prompt.',
    reference: 'Eval-Driven Engineering',
    commentary:
      'Prompt edits often fix one edge case while quietly regressing two others. Testing against a fixed benchmark keeps quality moving monotonically upward.',
  },
  {
    id: 'spark-design-tabular',
    topic: 'Design',
    tipText: 'Always apply font-variant-numeric: tabular-nums to timers, prices, and streak tables.',
    reference: 'Data Typography Standard',
    commentary:
      'Proportional digits jitter horizontally every second as a countdown ticks. Tabular figures lock every digit into uniform width for calm readability.',
    codeSnippet: `.countdown { font-variant-numeric: tabular-nums; }`,
  },
  {
    id: 'spark-cloud-split-pii',
    topic: 'Cloud',
    tipText: 'Split private PII (email, phone) into owner-only documents separate from public leaderboards.',
    reference: 'Firestore PII Isolation Pattern',
    commentary:
      'Even if a public streak board only displays usernames in the UI, querying a collection containing emails exposes PII at the network layer.',
  },
  {
    id: 'spark-career-readme',
    topic: 'Career',
    tipText: 'Start every project README with what problem it solves, architecture choices, and how to run it in 3 commands.',
    reference: 'Engineering Communication',
    commentary:
      'Clear technical writing signals senior judgment. Reviewers decide whether to explore your code within the first 20 seconds of reading.',
  },
  {
    id: 'spark-prod-recall',
    topic: 'Productivity',
    tipText: 'Close the lesson and write three takeaways from memory before moving to the next module.',
    reference: 'Active Recall Effect',
    commentary:
      'Passive rereading creates an illusion of competence. Retrieving concepts without looking strengthens long-term retention dramatically.',
  },
  {
    id: 'spark-frontend-compositor',
    topic: 'Frontend',
    tipText: 'Animate transform and opacity exclusively; animating width or margin forces layout recalculation.',
    reference: 'Browser Rendering Pipeline',
    commentary:
      'Sticking to compositor-only properties keeps interactions locked at 60fps on mobile devices without jank or battery drain.',
  },
  {
    id: 'spark-ai-exclude',
    topic: 'AI Systems',
    tipText: 'Pass recently generated items as an explicit exclusion list to keep micro-lesson feeds fresh.',
    reference: 'Deduplicated Generation Pattern',
    commentary:
      'Without negative memory, models gravitate toward the same 5 popular clichés. Explicit exclusions force exploration of deeper concepts.',
  },
  {
    id: 'spark-design-hue',
    topic: 'Design',
    tipText: 'Never rely on red or green color alone to convey status—always pair with text or an icon.',
    reference: 'WCAG 1.4.1 Use of Color',
    commentary:
      'Roughly 8% of men experience color vision deficiency. Pairing semantic color with crisp icons and labels makes status unmistakable for everyone.',
  },
  {
    id: 'spark-cloud-batch',
    topic: 'Cloud',
    tipText: 'Use atomic writeBatch() operations whenever two Firestore documents must update together.',
    reference: 'Distributed Consistency',
    commentary:
      'If a network drop interrupts sequential writes, counters drift permanently. Batched writes commit all-or-nothing.',
  },
  {
    id: 'spark-career-questions',
    topic: 'Career',
    tipText: 'Ask "What constraint shaped this architecture?" during code reviews instead of only spotting syntax nits.',
    reference: 'Staff-Level Code Review',
    commentary:
      'Understanding latency, budget, and team constraints elevates your reviews from stylistic preferences to high-impact engineering mentorship.',
  },
  {
    id: 'spark-prod-pace',
    topic: 'Productivity',
    tipText: 'Pick a sustainable daily pace (2–3 modules) you can keep on busy days—intensity fades, cadence stays.',
    reference: 'Sustainable Cadence Rule',
    commentary:
      'A 12-module sprint once a fortnight builds less mastery than 2 focused modules every morning for 60 straight days.',
  },
];
