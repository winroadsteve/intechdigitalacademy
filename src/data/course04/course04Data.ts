import type { CourseModuleData } from '../../types/academy';
import { C4_MODULE_1_SET_A, C4_MODULE_1_SET_B } from './module1Questions';
import { C4_MODULE_2_SET_A, C4_MODULE_2_SET_B } from './module2Questions';
import { C4_MODULE_3_SET_A, C4_MODULE_3_SET_B } from './module3Questions';
import { C4_MODULE_4_SET_A, C4_MODULE_4_SET_B } from './module4Questions';

export const COURSE_04_INFO = {
  code: 'Course: 04',
  title: 'Practical AI Mastery: Google AI Studio, Websites & Video Creation',
  subtitle:
    'Career-ready AI workflows — master structured prompting, prototype apps in Google AI Studio, launch polished websites with AI, and produce compelling explainer & social videos.',
  totalModules: 4,
  questionsPerSet: 50,
  setsPerModule: 2,
  totalQuestions: 400,
};

export const COURSE_04_MODULES: CourseModuleData[] = [
  {
    id: 'course04-mod-1',
    romanNumeral: 'I',
    moduleNumber: 1,
    pageRef: 1,
    title: 'AI Fundamentals, Prompting & Job Productivity',
    subtitle:
      'How LLMs work, structured prompting, resumes & interview prep, spreadsheet formulas, and fact-checking.',
    learningObjectives: [
      'Explain tokens, context windows, multimodal AI, and why hallucinations occur.',
      'Write structured prompts using Role, Context, Format Constraints, and Few-Shot examples.',
      'Accelerate job searches, CVs, interview practice, reports, and spreadsheet tasks ethically.',
      'Protect sensitive personal or client data and verify every critical figure before shipping.',
    ],
    sections: [
      {
        code: '1.1',
        title: 'Learning Objectives & Why AI Skills Win Jobs',
        body: [
          'Employers and clients increasingly look for people who combine solid computer fundamentals with practical AI fluency. Knowing how to draft cleaner reports, debug Excel formulas, prototype interfaces, and verify outputs turns hours of manual work into minutes.',
          'AI does not replace human judgment—it multiplies the output of anyone who brings clear goals, domain standards, and careful review.',
        ],
      },
      {
        code: '1.2',
        title: 'How Modern LLMs & Multimodal AI Work',
        body: [
          'Large Language Models (LLMs) generate text by predicting the next most probable token inside a prompt’s context window. Modern multimodal models also read screenshots, PDFs, spreadsheets, audio, and video natively.',
          'Because models predict likely patterns rather than querying a verified database by default, they can occasionally produce confident-sounding mistakes ("hallucinations") unless grounded with real context.',
        ],
        table: {
          headers: ['Core Term', 'Plain Meaning', 'Practical Impact'],
          rows: [
            ['Token', 'Small text unit (~3/4 of a word)', 'Drives prompt limits and response budgets'],
            ['Context Window', 'Active memory for current prompt + files', 'Lets you analyze long docs/code together'],
            ['Multimodal', 'Understands text, images, PDF, audio, video', 'Lets you debug UI screenshots & lecture audio'],
            ['Hallucination', 'Plausible but false invented claim', 'Always verify stats, prices, URLs, and code'],
          ],
        },
      },
      {
        code: '1.3',
        title: 'Structured Prompting: Role, Context, Constraints & Examples',
        body: [
          'Strong prompts replace guesswork with four clear blocks: Role (who the AI acts as), Context & Task (who reads it and what goal matters), Output Constraints (exact format, word cap, banned buzzwords), and Few-Shot Examples showing the exact style you want.',
          'Break multi-step tasks into prompt chains—outline first, review, then expand—and separate instructions from pasted raw text using clear delimiters (`---` or XML tags).',
        ],
      },
      {
        code: '1.4',
        title: 'AI for CVs, Interviews, Spreadsheets & Workplace Reports',
        body: [
          'Use AI to tailor your CV bullets to real job descriptions (without fabricating experience), run tough mock interview Q&As aloud, turn messy meeting transcripts into Decisions + Action Owners tables, and generate or troubleshoot Excel formulas (`SUMIFS`, `XLOOKUP`, `IF`).',
          'Never trust an LLM for large mental arithmetic—let AI help write deterministic spreadsheet formulas or code while Excel calculates the exact numbers.',
        ],
      },
      {
        code: '1.5',
        title: 'Fact-Checking, Privacy & Responsible AI Use',
        body: [
          'Never paste passwords, private API keys, bank PINs, customer PII, or confidential contracts into unapproved chats. Anonymize customer names and sensitive IDs before analyzing logs.',
          'Keep a human-in-the-loop review on every resume, proposal, financial figure, and code change published under your name.',
        ],
      },
    ],
    setA: C4_MODULE_1_SET_A,
    setB: C4_MODULE_1_SET_B,
  },
  {
    id: 'course04-mod-2',
    romanNumeral: 'II',
    moduleNumber: 2,
    pageRef: 19,
    title: 'Google AI Studio & Multimodal App Building',
    subtitle:
      'System instructions, temperature, structured JSON schemas, multimodal inputs, and secure API integration.',
    learningObjectives: [
      'Prototype, compare, and refine prompts cleanly inside Google AI Studio before coding.',
      'Control behavior reliably using System Instructions, Temperature, and JSON Response Schemas.',
      'Combine text with screenshots, PDFs, audio, and multi-file code inside one prompt.',
      'Move prototypes into real web apps safely by keeping API keys on the server behind `/api/*` routes.',
    ],
    sections: [
      {
        code: '2.1',
        title: 'Learning Objectives & Getting Started in Google AI Studio',
        body: [
          'Google AI Studio gives learners, creators, and developers a fast browser lab to test Gemini models on real problems, inspect token usage, export ready-to-run TypeScript/Python SDK snippets, and build full interactive web prototypes.',
          'Testing prompts visually in AI Studio first lets you lock consistent quality before writing integration code.',
        ],
      },
      {
        code: '2.2',
        title: 'System Instructions, Temperature & Structured JSON Outputs',
        body: [
          'Put persistent tone, scope guardrails, and output rules in System Instructions rather than repeating them in every message. Lower Temperature (`0.0–0.3`) for deterministic classification, extraction, and coding; raise it (`0.7–1.0`) for creative brainstorming.',
          'Use `responseMimeType: "application/json"` paired with a typed `responseSchema` (including field descriptions) whenever your app renders AI results into cards, tables, or quizzes.',
        ],
        table: {
          headers: ['AI Studio Setting', 'Purpose', 'When to Adjust'],
          rows: [
            ['System Instruction', 'Sets persistent role & guardrails', 'Always use for app voice & scope rules'],
            ['Temperature', 'Controls creativity vs determinism', 'Low (0.1) for JSON/code; higher (0.8) for ideas'],
            ['Response Schema', 'Enforces exact JSON keys & types', 'Required when code parses model output'],
            ['Grounding / Search', 'Consults live web facts', 'Enable for current events or live documentation'],
          ],
        },
      },
      {
        code: '2.3',
        title: 'Working with Images, PDFs, Code & Long Context',
        body: [
          'Drop UI screenshots, whiteboard wireframes, multi-page PDFs, or audio recordings directly into AI Studio alongside your questions. Visual inspection lets Gemini spot layout spacing bugs, low text contrast, or policy clauses in seconds.',
        ],
        bullets: [
          'Sketch-to-UI: Photograph a rough wireframe and prompt for responsive HTML/Tailwind sections.',
          'Bug Diagnosis: Share the failing stack trace + exact component code rather than vague summaries.',
          'Long-Document QA: Ask the model to quote exact figures and reply "Not Stated" if missing from the PDF.',
        ],
      },
      {
        code: '2.4',
        title: 'From Prototype to Production: App Building & API Key Safety',
        body: [
          'When turning an AI Studio build into a real web application, keep `GEMINI_API_KEY` strictly on the backend server (`process.env`) and proxy browser requests through `/api/*` Express routes using the `@google/genai` SDK.',
          'Never expose private keys in React client bundles or commit `.env` files to GitHub—document variable names cleanly in `.env.example`.',
        ],
      },
      {
        code: '2.5',
        title: 'Testing Edge Cases, Error States & Prompt Iteration',
        body: [
          'Evaluate prompt updates against 5–10 realistic test cases—including empty input, long strings, and duplicate-avoidance context (`excludeSnippets`).',
          'Wrap network/JSON parsing in `try/catch/finally`, disable buttons while requests run, and show helpful retry messages so your app never crashes if an upstream API is busy.',
        ],
      },
    ],
    setA: C4_MODULE_2_SET_A,
    setB: C4_MODULE_2_SET_B,
  },
  {
    id: 'course04-mod-3',
    romanNumeral: 'III',
    moduleNumber: 3,
    pageRef: 37,
    title: 'Creating & Launching Complete Websites with AI',
    subtitle:
      'Briefs, outcome-driven copy, intentional UI craft, responsive QA, SEO metadata, and live deployment.',
    learningObjectives: [
      'Write clear site briefs covering audience, conversion goal, page flow, and visual direction.',
      'Replace generic AI template clichés and hype words with clear, credible human copy.',
      'Audit AI-built websites for working handlers, Light/Dark contrast, mobile tap targets, and clean TypeScript builds.',
      'Configure OpenGraph link previews, domains, HTTPS, and production builds (`npm run build`).',
    ],
    sections: [
      {
        code: '3.1',
        title: 'Learning Objectives & AI-Assisted Web Craft',
        body: [
          'AI tools can scaffold a complete website layout in minutes—but what separates portfolio-worthy, client-ready websites from forgettable templates is human judgment: clear copy, intentional layout pacing, zero dead buttons, and crisp mobile responsiveness.',
        ],
      },
      {
        code: '3.2',
        title: 'Writing Clear Site Briefs, Copy & Page Rhythm',
        body: [
          'Structure persuasive sites cleanly: Value Proposition Hero -> Core Capabilities/Curriculum -> Concrete Career or Business Proof -> Clear Next Step -> Quiet Footer.',
          'Ban generic buzzwords ("supercharge, unleash, elevate"). Speak directly to real reader goals—getting hired, building client work, and shipping projects reliably—with single-line outcome CTAs like "Explore Courses" or "Schedule Consultation".',
        ],
      },
      {
        code: '3.3',
        title: 'Clean UI Hierarchy, Zero-Clutter Design & Real Assets',
        body: [
          'Keep navigation to one clean 3-zone top row (Brand wordmark, 4–5 single-line nav links, 1 primary CTA). Follow the 60-30-10 color budget, pair at most two intentional fonts, use `tabular-nums` for metrics, and replace cluttered card-in-card borders or pill sandwiches with clean whitespace and hairline dividers.',
          'Use verified/generated local image assets with `referrerPolicy="no-referrer"`, descriptive `alt` text, and contrast scrims behind overlaid hero text.',
        ],
        table: {
          headers: ['Design Check', 'What to Avoid', 'What to Ship'],
          rows: [
            ['Top Bar', 'Multi-row headers + status pills', '1 clean row: Brand · 4–5 links · 1 CTA'],
            ['Metadata', 'Static colored pill sandwiches', 'Quiet unboxed text with `·` separators'],
            ['Copy', 'Vague hype & "Lorem ipsum"', 'Concrete outcomes & real verified facts'],
            ['Mobile UX', 'Horizontal scroll or tiny links', 'Zero overflow, >=44px buttons, >=16px inputs'],
          ],
        },
      },
      {
        code: '3.4',
        title: 'Interactive QA, Bug Fixing & Real Persistence',
        body: [
          'Test every single button, modal close/Escape handler, search bar, and Light/Dark theme switch manually. Replace dummy `console.log` form handlers with real validation and backend/Firestore persistence.',
          'Run `tsc --noEmit` and `npm run lint` to catch hidden broken imports or TypeScript mismatches before shipping.',
        ],
      },
      {
        code: '3.5',
        title: 'SEO Metadata, Domains & Production Deployment',
        body: [
          'Set accurate `<title>`, `<meta name="description">`, `og:title`, `og:description`, and `og:image` tags so links preview cleanly on WhatsApp, LinkedIn, and Google. Run `npm run build`, connect your custom domain over HTTPS, and authorize production domains in Firebase Auth.',
        ],
      },
    ],
    setA: C4_MODULE_3_SET_A,
    setB: C4_MODULE_3_SET_B,
  },
  {
    id: 'course04-mod-4',
    romanNumeral: 'IV',
    moduleNumber: 4,
    pageRef: 55,
    title: 'AI Video Creation, Scripting & Visual Storytelling',
    subtitle:
      'High-retention hooks, storyboards, consistent AI visuals & voiceovers, captions, aspect ratios, and demos.',
    learningObjectives: [
      'Plan tight video scripts (130–150 wpm) with 3-second hooks and two-column storyboards.',
      'Craft consistent AI scene prompts using Subject, Lighting, Camera Motion, and Keyframe anchors.',
      'Edit engaging product demos and social reels with clean voice-over-music audio balance, safe-zone captions, and 16:9 / 9:16 exports.',
      'Create job-winning software walkthrough videos and uphold ethical voice/likeness standards.',
    ],
    sections: [
      {
        code: '4.1',
        title: 'Learning Objectives & Why Video Multiplies Tech Careers',
        body: [
          'Whether pitching a freelance website, demoing a React app to a hiring manager, or launching digital products on social media, crisp 30–90 second videos explain value far faster than walls of text.',
          'Course 04’s final module ties your computer, web, and AI skills together into complete visual storytelling.',
        ],
      },
      {
        code: '4.2',
        title: 'Scripting Hooks, Pacing & Two-Column Storyboards',
        body: [
          'Skip slow greetings—open in the first 3 seconds with a relatable problem, a before/after contrast, or a measurable win. Budget ~130–150 words per minute so narration breathes naturally.',
          'Map each line in a Storyboard table (`Timing | Spoken Narration | Visual Shot / Screen Capture | On-Screen Text`) before generating a single clip.',
        ],
      },
      {
        code: '4.3',
        title: 'Generating Consistent Clips, Voiceovers & Screen Captures',
        body: [
          'Anchor multi-scene AI video prompts with consistent palette, lighting ("warm desk lamp, matte slate studio"), and one simple camera move (e.g., "slow gentle dolly-in"). Better still, generate or capture a crisp keyframe image first, then animate subtly—and overlay real 125%-zoomed screen captures instead of garbled AI UI text.',
          'Write voiceover scripts with clean conversational punctuation and phonetic spelling where needed.',
        ],
        table: {
          headers: ['Delivery Format', 'Aspect & Resolution', 'Safe-Zone & Audio Rule'],
          rows: [
            ['YouTube / Web Embed', '16:9 · 1920x1080 MP4 (H.264)', 'Compress cleanly (4–8 Mbps); clear CTA card'],
            ['Reels / Shorts / TikTok', '9:16 · 1080x1920 MP4', 'Keep captions centered away from UI edge icons'],
            ['Voice + Music Mix', 'AAC Audio · -6dB voice peaks', 'Duck music (-18 to -24dB) clearly under speech'],
            ['Closed Captions', 'Burned-in phrases or `.srt`', 'High contrast backing for muted viewers'],
          ],
        },
      },
      {
        code: '4.4',
        title: 'Editing Rhythm, Captions, Safe Zones & Exports',
        body: [
          'Trim awkward pauses tightly, refresh visual interest every 3–5 seconds with B-roll or UI zooms, keep high-contrast captions inside mobile safe zones, and verify playback on real phone speakers before final export.',
        ],
      },
      {
        code: '4.5',
        title: 'Job-Winning Portfolio Walkthroughs & Media Ethics',
        body: [
          'Record a clean 60-second walkthrough of every major website or AI app you build—always in a clean demo browser profile with private keys and tabs hidden. Never clone real people’s voices or likenesses without explicit consent, license background music properly, and archive source scripts + `.srt` files cleanly.',
        ],
      },
    ],
    setA: C4_MODULE_4_SET_A,
    setB: C4_MODULE_4_SET_B,
  },
];
