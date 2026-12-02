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
          'JavaScript powers interactive web applications across browsers and Node.js servers. While HTML structures content and CSS styles layouts, JavaScript computes totals, validates Nigerian phone/form inputs, fetches live data, and responds to every tap.',
          'Mastering variables, types, conditionals, loops, functions, and data collections gives you the mental model needed for every modern web framework.',
        ],
      },
      {
        code: '1.2',
        title: 'Variables (let, const) & Data Types',
        body: [
          'Prefer const by default for values that should not be reassigned, and use let when a counter or state value changes over time. Avoid legacy var because function scoping and hoisting cause subtle bugs.',
          'JavaScript has seven primitive types (string, number, boolean, undefined, null, symbol, bigint) plus reference types (objects, arrays, functions). Use typeof to inspect primitives and Array.isArray() to distinguish arrays from plain objects.',
        ],
        table: {
          headers: ['Keyword / Type', 'Scope / Category', 'Recommended Use'],
          rows: [
            ['const', 'Block-scoped binding', 'Default choice for constants, functions, object refs'],
            ['let', 'Block-scoped variable', 'Loop counters or variables that genuinely reassign'],
            ['=== vs ==', 'Strict vs Loose equality', 'Always use === to avoid implicit coercion bugs'],
            ['Template Literal', 'Backticks `Hello ${name}`', 'Clean string interpolation & multiline text'],
          ],
        },
      },
      {
        code: '1.3',
        title: 'Operators, Conditionals & Loops',
        body: [
          'Control program decisions with if / else if / else, switch statements for discrete cases, and the ternary operator (condition ? a : b) for concise values. Remember falsy values in JS: false, 0, "", null, undefined, and NaN.',
          'Iterate reliably with for...of over arrays, for...in or Object.entries() over object keys, and while loops when waiting on changing conditions.',
        ],
      },
      {
        code: '1.4',
        title: 'Functions, Scope & Arrow Syntax',
        body: [
          'Functions package reusable logic with parameters and return values. Functions without a return statement implicitly return undefined.',
          'Arrow functions ((a, b) => a + b) provide concise syntax and lexical this binding—making them ideal for array callbacks and React event handlers.',
        ],
      },
      {
        code: '1.5',
        title: 'Arrays, Objects & Modern ES6+ Patterns',
        body: [
          'Transform data declaratively without mutating original state: .map() transforms every item, .filter() selects matching items, .find() returns the first match, and .reduce() accumulates totals (such as summing cart items in Naira).',
        ],
        bullets: [
          'Destructuring: const { name, score } = student; and const [first, ...rest] = items; extract values cleanly.',
          'Spread & Rest (...): copy arrays/objects immutably ([...items, newItem]) or collect variable function arguments.',
          'Optional chaining (?.) & nullish coalescing (??): safely read nested values like user?.profile?.name ?? "Guest".',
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
        title: 'Learning Objectives & The Living Page',
        body: [
          'When a browser loads HTML, it parses tags into an in-memory object tree called the Document Object Model (DOM). JavaScript uses the document and window globals to read user actions, update text or classes immediately, and keep interfaces alive without full page reloads.',
        ],
      },
      {
        code: '2.2',
        title: 'The Document Object Model (DOM) & Browser Environment',
        body: [
          'Place <script type="module" src="..."> or defer scripts so HTML parsing finishes before querying DOM nodes. Understand the difference between window (browser tab, timers, location, localStorage) and document (the parsed page tree).',
          'Use document.addEventListener("DOMContentLoaded", ...) when scripts execute before the body finishes loading.',
        ],
      },
      {
        code: '2.3',
        title: 'Selecting, Creating & Updating Elements Safely',
        body: [
          'Use document.querySelector(".btn") for a single match and document.querySelectorAll(".card") for a static NodeList.',
          'Always prefer element.textContent over innerHTML when displaying user-entered strings so malicious <script> or HTML tags are treated as harmless plain text.',
        ],
        table: {
          headers: ['DOM API', 'Behavior', 'Safety / Usage Note'],
          rows: [
            ['element.textContent', 'Sets plain text safely', 'Prevents HTML injection / XSS vulnerabilities'],
            ['element.classList', 'add / remove / toggle classes', 'Clean CSS state toggles without wiping classes'],
            ['document.createElement', 'Builds new node in memory', 'Append with parent.append(...) after configuring'],
            ['element.dataset.id', 'Reads data-id="..." attribute', 'Ideal for attaching IDs to list buttons'],
          ],
        },
      },
      {
        code: '2.4',
        title: 'Event Listeners, Delegation & Forms',
        body: [
          'Attach handlers with element.addEventListener("click", handler) rather than inline HTML onclick attributes. Inside a <form> submit listener, call event.preventDefault() to prevent the browser from refreshing the page.',
          'Event bubbling lets a single parent container listen for clicks across dozens of dynamic list items using event.target.closest("button")—known as event delegation.',
        ],
      },
      {
        code: '2.5',
        title: 'LocalStorage & Client-Side Persistence',
        body: [
          'localStorage stores key-value string pairs across browser restarts (such as Dark Mode preference or saved bookmarks). Always wrap JSON.parse/localStorage calls in try/catch and serialize objects with JSON.stringify().',
          'Never store passwords, secret API tokens, or sensitive unencrypted credentials in localStorage.',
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
          'Modern websites rarely ship static data alone—they communicate with servers and cloud databases to verify logins, save exam scores, load live tips, and process forms. Because network calls take time on mobile networks across Nigeria, JavaScript executes them asynchronously without freezing the screen.',
        ],
      },
      {
        code: '3.2',
        title: 'JSON, REST APIs & HTTP Status Codes',
        body: [
          'JSON (JavaScript Object Notation) uses double-quoted keys, strings, numbers, booleans, arrays, objects, and null—without trailing commas or functions. Convert objects with JSON.stringify() and parse responses with JSON.parse() or response.json().',
          'REST endpoints pair resource URLs with HTTP verbs: GET (read), POST (create), PATCH/PUT (update), and DELETE (remove).',
        ],
        table: {
          headers: ['HTTP Code Range', 'Meaning', 'Action in Frontend Code'],
          rows: [
            ['200–299 (e.g. 200, 201)', 'Success (response.ok === true)', 'Parse response.json() and render UI'],
            ['400 / 422', 'Bad Request / Validation Error', 'Show clear field feedback to user'],
            ['401 / 403', 'Unauthorized / Forbidden', 'Prompt sign-in or restrict admin action'],
            ['404 / 500–503', 'Not Found / Server Error', 'Show friendly retry banner instead of crashing'],
          ],
        },
      },
      {
        code: '3.3',
        title: 'Promises, async/await & fetch() Error Handling',
        body: [
          'fetch() returns a Promise that resolves to a Response object—even on 404 or 500 HTTP errors! It only rejects on network failure (like lost internet connection). Always check if (!response.ok) throw new Error(...) before parsing JSON.',
          'Use async functions with await and try { ... } catch (err) { ... } finally { ... } so loading spinners always stop even when requests fail.',
        ],
      },
      {
        code: '3.4',
        title: 'Loading, Empty & Error UI States',
        body: [
          'Design every data-fetching view with four deliberate states: Loading (spinner/skeleton), Empty (helpful message when 0 items match), Error (plain-language cause + Retry button), and Ready.',
          'Disable submit buttons while requests are in flight to prevent double-billing or duplicate database records on slow mobile connections.',
        ],
      },
      {
        code: '3.5',
        title: 'Web Security Basics: XSS, API Keys & Input Validation',
        body: [
          'Never embed private secret keys (Gemini keys, payment secret keys, DB credentials) in frontend browser code—proxy protected calls through backend /api/* routes.',
          'Sanitize or escape untrusted HTML, validate URLs against javascript: protocols, and always re-validate permissions and user roles on the server.',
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
        title: 'Learning Objectives & Component Architecture',
        body: [
          'React organizes complex interfaces into reusable, self-contained components. Instead of manually tracking dozens of DOM queries, you declare what the screen should look like for the current state, and React efficiently updates only what changed.',
        ],
      },
      {
        code: '4.2',
        title: 'Components, JSX & Props',
        body: [
          'React component names must start with a Capital letter (e.g., CourseCard). JSX uses className instead of class, camelCase attributes like onClick and ariaLabel, and curly braces {} to embed JavaScript expressions.',
          'Props flow downward from parent to child components and are read-only—never mutate a prop directly inside a child.',
        ],
      },
      {
        code: '4.3',
        title: 'Managing State & Effects (useState, useEffect, useRef)',
        body: [
          'useState holds reactive component state; always update arrays and objects immutably using spread syntax ([...prev, item]) or functional updaters (setCount((c) => c + 1)).',
          'useEffect synchronizes external systems (subscriptions, event listeners, timers, fetches) and returns a cleanup function to avoid memory leaks. Always obey the Rules of Hooks: call hooks at the top level, never conditionally inside if/loops.',
        ],
        table: {
          headers: ['React Hook', 'Purpose', 'Key Rule'],
          rows: [
            ['useState(init)', 'Reactive local UI state', 'Never mutate arrays/objects in place'],
            ['useEffect(fn, deps)', 'External sync & cleanup', 'Specify accurate dependency array; clean up listeners'],
            ['useMemo / useCallback', 'Memoize heavy values / callbacks', 'Use intentionally for stable references or heavy lists'],
            ['useRef(null)', 'Mutable ref or DOM element handle', 'Updating .current does not trigger a re-render'],
          ],
        },
      },
      {
        code: '4.4',
        title: 'Lists, Keys & Conditional Rendering',
        body: [
          'When mapping arrays with .map(), give each top-level element a stable, unique key prop (such as item.id)—avoid array indices when items can be reordered, filtered, or deleted.',
          'Remember that {count && <Badge />} renders the number 0 if count is 0! Prefer explicit boolean checks like {count > 0 && <Badge />} or ternary expressions.',
        ],
      },
      {
        code: '4.5',
        title: 'Git Version Control, Vite Builds & Deployment',
        body: [
          'Use Git (git status, git add, git commit -m "...", git branch, git push) to track milestones safely and collaborate cleanly. Keep .env secrets and node_modules listed in .gitignore.',
          'TypeScript catches prop mismatches and typos before runtime, while npm run build bundles optimized static assets ready to deploy over HTTPS.',
        ],
      },
    ],
    setA: C3_MODULE_4_SET_A,
    setB: C3_MODULE_4_SET_B,
  },
];
