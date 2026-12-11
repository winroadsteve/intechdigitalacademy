import type { CourseModuleData } from '../../types/academy';
import { C3_MODULE_1_SET_A, C3_MODULE_1_SET_B } from './module1Questions';
import { C3_MODULE_2_SET_A, C3_MODULE_2_SET_B } from './module2Questions';
import { C3_MODULE_3_SET_A, C3_MODULE_3_SET_B } from './module3Questions';
import { C3_MODULE_4_SET_A, C3_MODULE_4_SET_B } from './module4Questions';

export const COURSE_03_INFO = {
  code: 'Course: 03',
  title: 'Interactive Web Development: JavaScript, DOM, APIs & React',
  subtitle:
    'Web Development Track Part 2 — Master JavaScript programming logic, interactive browser DOM events, async REST APIs, and modern React components.',
  totalModules: 4,
  questionsPerSet: 50,
  setsPerModule: 2,
  totalQuestions: 400,
};

export const COURSE_03_MODULES: CourseModuleData[] = [
  {
    id: 'course03-mod-1',
    romanNumeral: 'I',
    moduleNumber: 1,
    pageRef: 1,
    title: 'JavaScript Fundamentals & Logic',
    subtitle:
      'Variables (let/const), primitive data types, operators, control flow, functions, arrays, and objects.',
    learningObjectives: [
      'Declare immutable bindings with const and block-scoped variables with let safely.',
      'Use strict equality (===), logical operators, conditionals, and loops without type-coercion bugs.',
      'Write clean reusable functions, arrow syntax, closures, and default parameters.',
      'Transform real application lists and records with Array map, filter, reduce, and destructuring.',
    ],
    sections: [
      {
        code: '1.1',
        title: 'Learning Objectives & Programming Foundations',
        body: [
          'JavaScript powers interactive web applications across browsers and Node.js servers. While HTML provides structure and CSS controls appearance, JavaScript calculates totals, validates phone and email inputs, saves progress, and reacts to user clicks.',
          'Building strong core habits with variables, equality, loops, functions, and data collections accelerates every framework you learn afterward.',
        ],
      },
      {
        code: '1.2',
        title: 'Variables (let, const) & Primitive Types',
        body: [
          'Always prefer `const` by default for values that will not be reassigned, and switch to `let` only when counters or mutable state change. Avoid legacy `var` because function-level hoisting creates hard-to-spot bugs.',
          'JavaScript includes seven primitive types (`string`, `number`, `boolean`, `undefined`, `null`, `symbol`, `bigint`) alongside reference types (`object`, `array`, `function`). Use `Array.isArray()` to distinguish arrays from plain objects accurately.',
        ],
        table: {
          headers: ['Keyword / Syntax', 'Scope / Behavior', 'Recommended Use'],
          rows: [
            ['const', 'Block-scoped binding', 'Default choice for constants, functions, object refs'],
            ['let', 'Block-scoped variable', 'Counters or values reassigned in a loop/branch'],
            ['=== vs ==', 'Strict vs Loose equality', 'Always use === to avoid implicit coercion surprises'],
            ['Template Literal', 'Backticks `Hi ${name}`', 'Clean string interpolation & multiline formatting'],
          ],
        },
      },
      {
        code: '1.3',
        title: 'Operators, Conditionals & Loops',
        body: [
          'Direct application flow using `if / else if / else`, `switch` statements for discrete labels, and concise ternaries (`score >= 70 ? "Pass" : "Review"`). Keep track of JS falsy values: `false`, `0`, `""`, `null`, `undefined`, and `NaN`.',
          'Iterate arrays cleanly with `for...of`, inspect object entries with `Object.entries()`, and use `while` loops for state-driven iteration with safe exit conditions.',
        ],
      },
      {
        code: '1.4',
        title: 'Functions, Scope, Closures & Arrow Syntax',
        body: [
          'Functions package repeatable logic behind clear parameters and `return` outputs. Any function that exits without `return` automatically resolves to `undefined`.',
          'Arrow functions (`(price, qty) => price * qty`) stay concise and preserve lexical `this`, making them ideal for event callbacks and array pipelines.',
        ],
        bullets: [
          'Default Parameters: `function greet(name = "Learner") { ... }` handles missing arguments gracefully.',
          'Closures: Inner functions retain access to outer variables even after the outer function finishes executing.',
        ],
      },
      {
        code: '1.5',
        title: 'Transforming Arrays Declaratively (map, filter, reduce)',
        body: [
          'Modern JavaScript favors non-mutating array methods that return new transformed results without altering the original list—critical for predictable React state.',
        ],
        bullets: [
          '`.map()`: Transforms every element 1-for-1 (e.g., mapping course objects into UI card titles).',
          '`.filter()`: Keeps only items passing a boolean test (e.g., passed tests >= 70%).',
          '`.find()` & `.some()`: Returns the first matching item, or checks if any item matches.',
          '`.reduce()`: Accumulates lists down to one summary total (such as summing Naira invoice lines).',
        ],
      },
      {
        code: '1.6',
        title: 'Objects, Destructuring, Spread & Safe Chaining',
        body: [
          'Extract properties cleanly with destructuring (`const { name, score } = student;`), duplicate or extend arrays and objects immutably with spread syntax (`[...items, newItem]`), and guard optional nested values cleanly.',
          'Use optional chaining (`user?.profile?.name`) paired with nullish coalescing (`?? "Guest"`) so missing fields never throw runtime TypeErrors.',
        ],
      },
    ],
    setA: C3_MODULE_1_SET_A,
    setB: C3_MODULE_1_SET_B,
  },
  {
    id: 'course03-mod-2',
    romanNumeral: 'II',
    moduleNumber: 2,
    pageRef: 19,
    title: 'DOM Manipulation & Browser Events',
    subtitle:
      'Document Object Model tree, querySelector, safe textContent updates, event delegation, forms, and localStorage.',
    learningObjectives: [
      'Navigate the browser DOM tree and select elements accurately with querySelector and querySelectorAll.',
      'Create, update, and remove DOM nodes safely using textContent instead of untrusted innerHTML.',
      'Handle clicks, keyboard input, and form submissions cleanly using addEventListener and event delegation.',
      'Persist user preferences and offline drafts in localStorage using JSON serialization.',
    ],
    sections: [
      {
        code: '2.1',
        title: 'Learning Objectives & The Living Web Page',
        body: [
          'When a browser downloads HTML, it builds an in-memory node hierarchy called the Document Object Model (DOM). JavaScript hooks into this live tree to toggle themes, update exam counters, filter search rows, and save drafts without reloading the page.',
        ],
      },
      {
        code: '2.2',
        title: 'Window, Document & Script Loading Order',
        body: [
          'Understand the split between `window` (the browser tab, timers, URL `location`, and `localStorage`) and `document` (the parsed HTML DOM tree).',
          'Load JavaScript using `<script type="module" src="app.js">` or the `defer` attribute so the browser parses the entire HTML structure before scripts try querying buttons or containers.',
        ],
      },
      {
        code: '2.3',
        title: 'Querying, Creating & Updating Elements Safely',
        body: [
          'Select a single element with `document.querySelector(".btn")` and all matching nodes with `document.querySelectorAll(".card")`. Update styling cleanly via `element.classList.toggle("active")` instead of manually string-splicing CSS classes.',
          'Always render user-supplied text with `element.textContent` rather than `innerHTML` so `<script>` strings never execute.',
        ],
        table: {
          headers: ['DOM API', 'Behavior', 'Security / Usage Note'],
          rows: [
            ['element.textContent', 'Sets plain text safely', 'Prevents HTML injection / XSS vulnerabilities'],
            ['element.classList', 'add / remove / toggle classes', 'Clean CSS state toggles without wiping classes'],
            ['document.createElement', 'Builds new node in memory', 'Configure text/attributes then append once'],
            ['element.dataset.id', 'Reads data-id="..." attribute', 'Cleanly links DOM buttons to record IDs'],
          ],
        },
      },
      {
        code: '2.4',
        title: 'Event Listeners, Bubbling & Event Delegation',
        body: [
          'Attach handlers with `button.addEventListener("click", handler)` instead of mixing JavaScript inside HTML `onclick` attributes.',
          'Because click events bubble upward through parent elements, attaching a single listener on a parent `<ul>` or table using `event.target.closest("button")` (event delegation) handles hundreds of dynamic items cleanly.',
        ],
      },
      {
        code: '2.5',
        title: 'Intercepting Forms & Keyboard Events',
        body: [
          'Attach `submit` listeners to `<form>` elements rather than clicking individual submit buttons so pressing Enter works automatically. Always invoke `event.preventDefault()` first to stop browsers from reloading the tab before JavaScript validates or saves data.',
          'Listen to `keydown` for Escape-to-close modal behavior so keyboard users stay in control.',
        ],
      },
      {
        code: '2.6',
        title: 'LocalStorage & Resilient Browser Persistence',
        body: [
          '`localStorage` persists string key-value pairs across refreshes and power outages—ideal for saving Light/Dark mode preferences or in-progress quiz selections.',
          'Always wrap `JSON.stringify` and `JSON.parse` calls inside `try/catch` in case storage is full or corrupted, and never store passwords or secret API tokens in `localStorage`.',
        ],
      },
    ],
    setA: C3_MODULE_2_SET_A,
    setB: C3_MODULE_2_SET_B,
  },
  {
    id: 'course03-mod-3',
    romanNumeral: 'III',
    moduleNumber: 3,
    pageRef: 37,
    title: 'Fetch API, JSON & Asynchronous JavaScript',
    subtitle:
      'REST APIs, JSON parsing, Promises, async/await, resilient loading/error UI, and web security fundamentals.',
    learningObjectives: [
      'Serialize and parse JSON payloads and interpret HTTP methods (GET, POST, PUT/PATCH, DELETE) and status codes.',
      'Write readable asynchronous workflows using Promises, async/await, try/catch, and Promise.all.',
      'Check response.ok explicitly when calling fetch() and handle offline or slow-network states cleanly.',
      'Protect web applications against XSS, exposed private API keys, and missing server-side validation.',
    ],
    sections: [
      {
        code: '3.1',
        title: 'Learning Objectives & Connected Web Apps',
        body: [
          'Real production apps talk continuously with cloud databases and APIs—syncing student profiles, fetching live dashboards, and posting form submissions. Executing network calls asynchronously keeps scrolling and button clicks responsive even on slower mobile networks.',
        ],
      },
      {
        code: '3.2',
        title: 'JSON Data Interchange & Serialization',
        body: [
          'JSON (JavaScript Object Notation) is the universal text format connecting frontends and backends. Remember its strict rules: keys must use double quotes (`"score": 48`), strings use double quotes, no trailing commas are allowed, and functions/undefined are omitted.',
          'Convert JS objects into transport strings with `JSON.stringify(payload)` and convert server replies back into JS values with `await response.json()`.',
        ],
      },
      {
        code: '3.3',
        title: 'REST Endpoints, HTTP Methods & Status Codes',
        body: [
          'REST APIs combine clean resource URLs (e.g., `/api/courses`) with standard HTTP verbs: `GET` (fetch data), `POST` (create new record), `PATCH`/`PUT` (update record), and `DELETE` (remove record).',
        ],
        table: {
          headers: ['HTTP Code Range', 'Meaning', 'Action in Frontend Code'],
          rows: [
            ['200–299 (e.g. 200, 201)', 'Success (response.ok === true)', 'Parse response.json() and render UI'],
            ['400 / 422', 'Bad Request / Validation Error', 'Show clear inline feedback on invalid fields'],
            ['401 / 403', 'Unauthorized / Forbidden', 'Prompt sign-in or block privileged action'],
            ['404 / 500–503', 'Not Found / Server Error', 'Display friendly retry option instead of crashing'],
          ],
        },
      },
      {
        code: '3.4',
        title: 'Promises, async/await & Checking response.ok',
        body: [
          'A `Promise` represents an eventual value (`pending`, `fulfilled`, or `rejected`). Modern `async / await` syntax reads top-to-bottom like synchronous code while staying non-blocking.',
          'Critical `fetch()` rule: `fetch()` only rejects on total network drop—HTTP 404 or 500 still resolves normally! Always guard with `if (!res.ok) throw new Error(...)` before parsing JSON, and use `Promise.all([...])` when loading independent endpoints concurrently.',
        ],
      },
      {
        code: '3.5',
        title: 'Designing Loading, Empty & Error UI States',
        body: [
          'Never leave users staring at a blank screen during API calls. Implement four explicit states for every view: Loading (skeleton/indicator), Empty (clear next-step message), Error (human explanation + Retry action), and Ready.',
          'Disable submit buttons while requests are in flight (`disabled={isSubmitting}`) so double-taps on slow mobile links never create duplicate records.',
        ],
      },
      {
        code: '3.6',
        title: 'Web Security: Protecting API Keys, XSS & Authorization',
        body: [
          'Any secret shipped inside browser React code is publicly inspectable via DevTools. Keep database credentials, Stripe secrets, and Gemini API keys strictly inside backend environment variables (`process.env`) behind `/api/*` server routes.',
          'Always re-check user identity, role permissions, and payload validation on the server—client checks alone can be bypassed.',
        ],
      },
    ],
    setA: C3_MODULE_3_SET_A,
    setB: C3_MODULE_3_SET_B,
  },
  {
    id: 'course03-mod-4',
    romanNumeral: 'IV',
    moduleNumber: 4,
    pageRef: 55,
    title: 'Modern React Components, State & Git',
    subtitle:
      'Reusable JSX components, props, useState/useEffect/useRef hooks, lists & keys, Git workflows, and Vite deployment.',
    learningObjectives: [
      'Compose modular React functional components using JSX expressions and read-only props.',
      'Manage interactive UI state, controlled inputs, effects, and DOM refs safely with Hooks.',
      'Render dynamic lists with stable unique keys and clean conditional UI states.',
      'Track project history with Git/GitHub and build optimized production apps with Vite.',
    ],
    sections: [
      {
        code: '4.1',
        title: 'Learning Objectives & Component Thinking',
        body: [
          'React breaks rich interfaces into small, composable UI building blocks. Instead of imperatively mutating dozens of DOM selectors by hand, you describe how the interface should look for any given state—and React calculates minimal updates cleanly.',
        ],
      },
      {
        code: '4.2',
        title: 'JSX Syntax & Read-Only Props',
        body: [
          'React components always begin with a Capital letter (`CourseCard`, not `courseCard`). Inside JSX, write `className` instead of `class`, camelCase handlers like `onClick`, and curly braces `{}` to inject JavaScript expressions.',
          'Props pass data downward from parent to child components and must remain strictly read-only—never reassign or mutate a prop inside a child.',
        ],
      },
      {
        code: '4.3',
        title: 'State & Lifecycle Hooks (useState, useEffect, useRef)',
        body: [
          '`useState` stores reactive component values. Always update arrays and objects immutably (`setItems((prev) => [...prev, nextItem])`) so React detects state changes accurately.',
          '`useEffect` synchronizes external systems (timers, event listeners, Firestore subscriptions) and returns a cleanup function. Follow the Rules of Hooks: call hooks exclusively at the top level of components, never inside `if` statements or loops.',
        ],
        table: {
          headers: ['React Hook', 'Purpose', 'Key Discipline'],
          rows: [
            ['useState(init)', 'Reactive UI state', 'Never mutate arrays/objects in place; use spread/map'],
            ['useEffect(fn, deps)', 'External sync & cleanup', 'Provide exact dependency array & clean up listeners'],
            ['useMemo / useCallback', 'Cache heavy computation/callbacks', 'Keep references stable across re-renders'],
            ['useRef(null)', 'Persistent ref or DOM handle', 'Changing .current does not trigger re-renders'],
          ],
        },
      },
      {
        code: '4.4',
        title: 'Lists, Stable Keys & Safe Conditional Rendering',
        body: [
          'When rendering arrays via `.map()`, assign a unique, stable `key={item.id}` on the outermost returned element so React preserves input focus and state when lists reorder or filter—avoid array index keys on mutable lists.',
          'Remember that `{count && <Badge />}` prints `0` on screen when `count === 0`! Write `{count > 0 && <Badge />}` or explicit ternaries instead.',
        ],
      },
      {
        code: '4.5',
        title: 'Controlled Inputs & Lifting State Up',
        body: [
          'Tie form inputs directly to React state (`value={email}` + `onChange={(e) => setEmail(e.target.value)}`) so validation, character limits, and reset logic stay in one predictable source of truth.',
          'When two sibling components need the same active selection (like a module picker and a question panel), lift that state up to their closest common parent.',
        ],
      },
      {
        code: '4.6',
        title: 'TypeScript Safety, Git Workflows & Vite Builds',
        body: [
          'Pair React with TypeScript interfaces to catch missing props or typos before deployment. Track milestones cleanly in Git (`git status`, `git add`, `git commit -m "..."`, `git push`) with `.env` and `node_modules` excluded in `.gitignore`.',
          'Run `npm run build` via Vite to verify compilation (`tsc`) and output fast, cache-busted static bundles ready for production hosting.',
        ],
      },
    ],
    setA: C3_MODULE_4_SET_A,
    setB: C3_MODULE_4_SET_B,
  },
];
