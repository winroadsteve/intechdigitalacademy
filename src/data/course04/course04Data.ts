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
          'Employers and freelance clients increasingly value professionals who pair solid computer fundamentals with practical AI fluency. Knowing how to draft clear reports, write complex Excel formulas, prototype user interfaces, and verify accuracy turns hours of repetitive work into minutes.',
          'AI does not replace domain judgment—it multiplies the productivity of anyone who sets clear standards and checks every deliverable.',
        ],
      },
      {
        code: '1.2',
        title: 'How Modern LLMs & Multimodal AI Work',
        body: [
          'Large Language Models (LLMs) generate replies by predicting the next most likely token inside a prompt’s context window. Modern multimodal models can inspect UI screenshots, PDFs, audio lectures, and short videos alongside text.',
          'Because models predict probable patterns rather than querying an always-verified database, they can invent plausible-sounding mistakes ("hallucinations") unless grounded with real source material.',
        ],
        table: {
          headers: ['Core Term', 'Plain Meaning', 'Practical Impact'],
          rows: [
            ['Token', 'Small text unit (~3/4 of a word)', 'Drives prompt limits and response budgets'],
            ['Context Window', 'Active memory for current prompt + files', 'Lets you analyze long docs & code together'],
            ['Multimodal', 'Understands text, images, PDF, audio, video', 'Lets you debug UI screenshots & voice memos'],
            ['Hallucination', 'Plausible but false invented claim', 'Always verify stats, prices, URLs, and code'],
          ],
        },
      },
      {
        code: '1.3',
        title: 'Structured Prompting: Role, Context & Constraints',
        body: [
          'Vague one-line prompts produce generic answers. Strong prompts organize four clear blocks: Role (perspective), Context & Goal (audience and deliverable), Output Constraints (length cap, format, banned buzzwords), and Delimiters (`---` or XML tags) separating instructions from raw pasted text.',
          'For complex reports or apps, chain prompts step-by-step: outline first, inspect, refine, then generate the final draft.',
        ],
      },
      {
        code: '1.4',
        title: 'Few-Shot Examples & Iterative Refinement',
        body: [
          'Providing 2–3 concrete input-to-output examples ("Few-Shot Prompting") teaches the model your exact tone, JSON keys, or table columns far better than writing paragraphs of abstract adjectives.',
          'When a reply misses the mark, tell the model specifically what to keep and what to fix rather than starting over blindly.',
        ],
      },
      {
        code: '1.5',
        title: 'AI for CVs, Interviews, Excel & Workplace Memos',
        body: [
          'Accelerate career mobility honestly: paste a job posting alongside your real experience to highlight matching achievements, rehearse behavioral and technical mock interviews aloud, convert messy meeting transcripts into Decisions + Action Owners tables, and ask AI to write `SUMIFS`, `XLOOKUP`, or `IF` formulas.',
          'Crucial Spreadsheet Rule: Let AI generate deterministic Excel formulas or scripts—never rely on chat text for mental math across large financial tables.',
        ],
      },
      {
        code: '1.6',
        title: 'Fact-Checking, Privacy & Responsible AI Use',
        body: [
          'Never paste passwords, private API keys, bank details, unredacted customer IDs, or confidential contracts into unapproved prompts. Mask sensitive client names before debugging logs or analyzing records.',
          'Keep human review over every resume claim, invoice figure, and code diff before publishing under your name.',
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
        title: 'Learning Objectives & The Google AI Studio Lab',
        body: [
          'Google AI Studio gives students, freelancers, and engineers a direct browser workspace to test Gemini models, compare speed vs reasoning depth, inspect token counts, and export clean `@google/genai` TypeScript or Python code.',
          'Iterating in AI Studio first verifies prompt reliability in minutes before touching production files.',
        ],
      },
      {
        code: '2.2',
        title: 'System Instructions & Temperature Control',
        body: [
          'Place persistent assistant voice, grading rubrics, and safety boundaries inside System Instructions rather than repeating rules in every user turn.',
          'Set Temperature low (`0.0–0.3`) when generating JSON data, classifications, or code bug fixes; raise it (`0.7–1.0`) when brainstorming names, hooks, or marketing angles.',
        ],
        table: {
          headers: ['AI Studio Setting', 'Purpose', 'When to Adjust'],
          rows: [
            ['System Instruction', 'Sets persistent role & guardrails', 'Always use for app voice & scope boundaries'],
            ['Temperature', 'Controls determinism vs creativity', 'Low (0.1) for JSON/code; higher (0.8) for ideas'],
            ['Response Schema', 'Enforces exact JSON keys & types', 'Required when React/TS parses model output'],
            ['Grounding / Search', 'Consults live web facts', 'Enable for current events or live references'],
          ],
        },
      },
      {
        code: '2.3',
        title: 'Structured JSON Outputs & Typed Schemas',
        body: [
          'Asking for JSON in plain prose often fails with markdown fences or missing fields. Configuring `responseMimeType: "application/json"` together with a typed `responseSchema` (complete with concise field descriptions) guarantees predictable structured payloads for cards, quizzes, and dashboards.',
        ],
      },
      {
        code: '2.4',
        title: 'Multimodal Workflows: Screenshots, PDFs & Codebases',
        body: [
          'Drop UI screenshots, photographed notebook sketches, PDF syllabi, or lecture recordings straight into AI Studio alongside clear instructions.',
        ],
        bullets: [
          'Sketch-to-Layout: Upload a paper wireframe and ask for clean responsive HTML/Tailwind sections.',
          'Visual Contrast QA: Share a dark-mode screenshot and request specific readability improvements.',
          'Document Grounding: Instruct the model to quote exact figures from the uploaded PDF and answer "Not Stated" if absent.',
        ],
      },
      {
        code: '2.5',
        title: 'Production Architecture & API Key Security',
        body: [
          'When exporting an AI Studio prototype into a deployed web app, store `GEMINI_API_KEY` exclusively on the Express/Node backend (`process.env`) and call it through `/api/*` endpoints.',
          'Never place secret keys in client React `VITE_` variables or commit `.env` files to Git repositories—document variable names cleanly in `.env.example`.',
        ],
      },
      {
        code: '2.6',
        title: 'Testing Edge Cases & Graceful Error States',
        body: [
          'Test prompts against 5–10 realistic edge cases: empty fields, long inputs, repeated clicks, and duplicate-prevention hints. Wrap API calls and `JSON.parse()` in `try/catch/finally`, disable buttons while requests execute, and display clear retry banners on network hiccups.',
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
        title: 'Learning Objectives & Separating Craft from Templates',
        body: [
          'AI assistants can scaffold React and Tailwind pages in seconds—yet generic unedited outputs often look identical, suffer dead buttons, or overwhelm readers with buzzword paragraphs.',
          'Applying disciplined layout pacing, sharp human copywriting, working persistence, and mobile testing turns generated drafts into client-ready sites you can charge for or showcase to employers.',
        ],
      },
      {
        code: '3.2',
        title: 'Writing Focused Site Briefs & Page Rhythm',
        body: [
          'Before prompting a layout, define four items: Target Visitor, Single Primary Action, Visual Mood/Palette (light vs dark surface tokens), and Section Order (Value Hero -> Core Offer/Curriculum -> Proof -> Clear CTA -> Quiet Footer).',
          'Each vertical band should serve one clear job rather than repeating identical stacked feature grids.',
        ],
      },
      {
        code: '3.3',
        title: 'Sharp Human Copywriting vs AI Slop',
        body: [
          'Eliminate hollow filler like "supercharge, unleash, revolutionize, empower" and fake testimonials. Speak plainly to concrete user outcomes—starting with zero tech background, saving test progress safely, and preparing for real jobs.',
          'Keep CTA button labels crisp and single-line (`Start Learning`, `Explore Curriculum`, `Resume Test`).',
        ],
      },
      {
        code: '3.4',
        title: 'Visual Hierarchy, Zero-Clutter UI & Media Rules',
        body: [
          'Keep headers to a single clean row (Brand -> 4–5 nav links -> 1 primary CTA). Follow the 60-30-10 color budget, pair two intentional typefaces at most, format numbers with `tabular-nums`, and avoid decorative pill clutter.',
        ],
        table: {
          headers: ['Design Check', 'What to Avoid', 'What to Ship'],
          rows: [
            ['Top Bar', 'Multi-row headers + system status badges', '1 clean row: Brand · Nav links · Primary CTA'],
            ['Metadata', 'Colored pill sandwiches around every line', 'Quiet unboxed text separated by `·`'],
            ['Media & Photos', 'Broken URLs or stretched crops', 'Verified/generated assets with scrims behind overlay text'],
            ['Mobile UX', 'Horizontal scroll or tiny nav links', 'Zero overflow, >=44px buttons, >=16px inputs'],
          ],
        },
      },
      {
        code: '3.5',
        title: 'Interactive QA, Persistence & Build Checks',
        body: [
          'Click every link, dropdown, filter, modal close/Escape shortcut, and Light/Dark switch manually. Wire forms and progress trackers to real backend or Firestore persistence instead of `console.log` stubs.',
          'Run `tsc --noEmit` and `npm run lint` to eliminate hidden missing imports or type errors before shipping.',
        ],
      },
      {
        code: '3.6',
        title: 'SEO Metadata, WhatsApp Previews & Live Launch',
        body: [
          'Configure matching `<title>`, `<meta name="description">`, `og:title`, `og:description`, and `og:image` tags so your website renders clean preview cards when shared on WhatsApp, LinkedIn, or X. Run `npm run build`, serve over HTTPS, and whitelist your live domain in Firebase Auth.',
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
        title: 'Learning Objectives & Why Video Multiplies Career Reach',
        body: [
          'Short 30–90 second walkthroughs explain a website, spreadsheet dashboard, or AI tool infinitely faster than text paragraphs. Combining AI scripting, crisp visuals, and real screen captures makes your portfolio stand out immediately to recruiters and freelance clients.',
        ],
      },
      {
        code: '4.2',
        title: '3-Second Hooks & Natural Narration Pacing',
        body: [
          'Skip slow intros like "Hello guys welcome back to my channel." Open in the first 3 seconds with a clear pain point, a measurable result, or a dramatic before-and-after.',
          'Budget roughly 130–150 spoken words per minute (about 65–75 words for a 30-second clip) so voiceovers sound confident and unhurried.',
        ],
      },
      {
        code: '4.3',
        title: 'Two-Column Storyboarding Before Rendering',
        body: [
          'Always map each scene inside a 4-column Storyboard (`Timing | Spoken Narration | Visual Shot / Screen Capture | On-Screen Text`) before generating video or recording audio. Planning on paper prevents mismatched clips and wasted generation credits.',
        ],
      },
      {
        code: '4.4',
        title: 'Consistent AI Clips, Keyframes & Screen Captures',
        body: [
          'Keep multi-scene AI prompts cohesive by locking palette, lighting ("warm desk lamp, clean studio backdrop"), and one gentle camera move ("slow dolly-in"). Better yet, generate a crisp still keyframe first and animate subtly—and overlay real 125%-zoomed browser recordings whenever showing app UI text.',
        ],
        table: {
          headers: ['Delivery Format', 'Aspect & Resolution', 'Safe-Zone & Audio Rule'],
          rows: [
            ['YouTube / Web Embed', '16:9 · 1920x1080 MP4 (H.264)', 'Compress cleanly (4–8 Mbps); end with clear next-step card'],
            ['Reels / Shorts / TikTok', '9:16 · 1080x1920 MP4', 'Keep captions centered inside safe margins away from UI icons'],
            ['Voice + Music Mix', 'AAC Audio · -6dB voice peaks', 'Duck music (-18 to -24dB) cleanly underneath narration'],
            ['Closed Captions', 'Burned-in phrases or `.srt`', 'High-contrast legibility for sound-off mobile scrollers'],
          ],
        },
      },
      {
        code: '4.5',
        title: 'Editing Rhythm, Captions & Mobile Audio Checks',
        body: [
          'Trim dead pauses tightly (J-cuts and L-cuts keep dialogue flowing), switch visual framing or UI zooms every 3–5 seconds, place large high-contrast captions inside mobile safe zones, and test final exports on regular phone speakers before posting.',
        ],
      },
      {
        code: '4.6',
        title: 'Portfolio App Walkthroughs & Media Ethics',
        body: [
          'Record a focused 60-second demo for every serious website or tool you ship using a clean browser profile (with personal tabs, emails, and API keys hidden). Never clone real voices or faces without written consent, use properly licensed music, and archive source scripts and `.srt` captions alongside exports.',
        ],
      },
    ],
    setA: C4_MODULE_4_SET_A,
    setB: C4_MODULE_4_SET_B,
  },
];
