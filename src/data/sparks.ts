import type { DailySpark } from '../types/academy';

export const CURATED_SPARKS: DailySpark[] = [
  {
    id: 'spark-ai-studio-schema',
    topic: 'AI & Video',
    tipText: 'Set System Instructions + JSON Response Schema in Google AI Studio so app outputs never break your UI.',
    reference: 'Course 04 · Google AI Studio Workflows',
    commentary:
      'When building study tools, calculators, or client sites with Gemini, combining low temperature (0.1–0.2) with a typed responseSchema turns unpredictable chat paragraphs into reliable, parseable data.',
    codeSnippet: `responseMimeType: "application/json"\ntemperature: 0.2 // Consistent structure`,
  },
  {
    id: 'spark-ai-video-hook',
    topic: 'AI & Video',
    tipText: 'Hook viewers in the first 3 seconds with a real problem or before/after demo—never open with a slow greeting.',
    reference: 'Course 04 · AI Video Creation',
    commentary:
      'Most social and hiring-manager viewers scroll away during long intros. Budget 130–150 words per minute, place captions inside mobile safe zones, and overlay crisp screen captures for software walkthroughs.',
  },
  {
    id: 'spark-ctrl-s-nepa',
    topic: 'MS Word',
    tipText: 'Press Ctrl + S after every key paragraph—power drops and battery shutoffs wait for nobody.',
    reference: 'Document Safety Habit (Workplace Standard)',
    commentary:
      'Whether typing an office report, project thesis, or client proposal, relying solely on AutoRecover risks losing minutes of edits. Build a muscle reflex to tap Ctrl + S before stepping away from your desk.',
    codeSnippet: `Ctrl + S   → Save immediately\nCtrl + Z   → Undo last edit\nF12        → Save As (create PDF or backup copy)`,
  },
  {
    id: 'spark-excel-sumif',
    topic: 'MS Excel',
    tipText: 'Use SUM and formatted currency columns so your business or office ledger balances automatically.',
    reference: 'Spreadsheet Accounting Accuracy',
    commentary:
      'Tallying daily sales or budgets on a phone calculator invites silent mistakes. Writing =SUM(B2:B31) updates totals the instant any unit price or quantity changes.',
    codeSnippet: `=SUM(B2:B20)          // Total column sales\n=AVERAGE(C2:C20)      // Average daily expense\n=IF(D2>=70,"Pass","Retake")`,
  },
  {
    id: 'spark-windows-shortcuts',
    topic: 'Windows OS',
    tipText: 'Master Win + D, Win + E, and Alt + Tab to move like a pro without reaching for the mouse.',
    reference: 'Windows Productivity Shortcuts',
    commentary:
      'Hiring managers and remote teams spot desktop fluency fast. Opening File Explorer with Win + E and switching open apps with Alt + Tab saves hours across every workweek.',
    codeSnippet: `Win + E    → Open File Explorer\nWin + D    → Show / Hide Desktop\nAlt + Tab  → Switch open apps fast\nWin + L    → Lock screen when leaving desk`,
  },
  {
    id: 'spark-computer-storage-units',
    topic: 'Computer Basics',
    tipText: 'Know the difference between RAM (your desk space) and SSD/HDD (your filing cabinet).',
    reference: 'Module I · Memory & Storage',
    commentary:
      'When choosing a work laptop, 8–16 GB RAM keeps browser tabs, AI Studio, and Excel sheets responsive, while an NVMe SSD boots Windows and opens apps in seconds.',
    codeSnippet: `8 Bits = 1 Byte | 1,024 Bytes = 1 KB\n1,024 KB = 1 MB | 1,024 MB = 1 GB`,
  },
  {
    id: 'spark-word-pdf-export',
    topic: 'MS Word',
    tipText: 'Always export your CV and official proposals as PDF before attaching them to emails or portals.',
    reference: 'Job Application Best Practice',
    commentary:
      'Sending a raw .docx file often shifts margins and fonts on a recruiter’s phone. Saving as PDF via File → Export or F12 locks your layout cleanly on every screen.',
  },
  {
    id: 'spark-ppt-rule-of-6',
    topic: 'PowerPoint',
    tipText: 'Keep each PowerPoint slide to one clear idea with short bullets—never paste full paragraphs.',
    reference: 'Effective Slide Design (Module V)',
    commentary:
      'Whether presenting a quarterly review or pitching a freelance client, audiences absorb slides faster when bullets stay concise with clean contrast and 24pt+ body type.',
  },
  {
    id: 'spark-windows-zip-files',
    topic: 'Windows OS',
    tipText: 'Compress large project folders into a .zip archive before emailing to cut upload size and time.',
    reference: 'File Compression & Bandwidth Efficiency',
    commentary:
      'Right-click any folder in Windows → Compress to ZIP file (or Send to → Compressed folder). It bundles dozens of assets into one compact file for clean client delivery.',
  },
  {
    id: 'spark-career-nysc-office',
    topic: 'Digital Career',
    tipText: 'Pairing solid MS Excel and Word formatting with AI prompting sets early-career applicants apart fast.',
    reference: 'Workplace Hiring Advantage',
    commentary:
      'Many graduates apply with titles but struggle on practical Excel assessments or client briefs. Combining clean Office execution with AI drafting and careful verification makes you immediately valuable.',
  },
  {
    id: 'spark-ai-website-qa',
    topic: 'AI & Video',
    tipText: 'Never publish an AI-built website until you test every button, mobile viewport, and TypeScript build.',
    reference: 'Course 04 · AI Website Quality Check',
    commentary:
      'AI can generate sections quickly, yet broken click handlers, horizontal mobile overflow, or dummy console.log forms hurt trust immediately. Run tsc and inspect 375px screens before deploying.',
  },
  {
    id: 'spark-excel-freeze-panes',
    topic: 'MS Excel',
    tipText: 'Use View → Freeze Top Row so column headers stay locked while scrolling large datasets.',
    reference: 'Spreadsheet Navigation',
    commentary:
      'Scrolling past row 100 without frozen headers makes it easy to enter numbers in the wrong column. Freezing the top row keeps labels anchored at all times.',
  },
  {
    id: 'spark-word-styles',
    topic: 'MS Word',
    tipText: 'Use built-in Heading 1 and Heading 2 styles instead of manual bolding to generate an instant Table of Contents.',
    reference: 'Academic & Official Document Formatting',
    commentary:
      'Long project reports and proposals become effortless to reorganize when styled cleanly. References → Table of Contents builds and updates page numbers in one click.',
  },
  {
    id: 'spark-career-folder-naming',
    topic: 'Digital Career',
    tipText: 'Name deliverable files cleanly with dates (e.g., 2026-12-Client-Proposal.pdf), never "Final_v2_REAL".',
    reference: 'Professional File Organization',
    commentary:
      'Clear folder hierarchies and descriptive file names make team collaboration, portfolio reviews, and remote client handoffs seamless.',
  },
  {
    id: 'spark-web-border-box',
    topic: 'HTML & CSS',
    tipText: 'Always add box-sizing: border-box and semantic landmarks before writing responsive CSS.',
    reference: 'Course 02 · Modern Layout Stability',
    commentary:
      'Setting box-sizing: border-box prevents padding and borders from overflowing mobile card widths, while <header>, <main>, and <nav> keep sites accessible.',
    codeSnippet: `*, *::before, *::after { box-sizing: border-box; }\n.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); }`,
  },
  {
    id: 'spark-js-strict-const',
    topic: 'JavaScript & React',
    tipText: 'Default to const, compare with ===, and always check response.ok after calling fetch().',
    reference: 'Course 03 · Bug-Free JavaScript Habits',
    commentary:
      'Remember that fetch() does not throw on 404 or 500 HTTP responses—only on network failures. Checking response.ok and using textContent instead of innerHTML keeps web apps reliable and secure.',
    codeSnippet: `const res = await fetch('/api/health');\nif (!res.ok) throw new Error(\`HTTP \${res.status}\`);\nconst data = await res.json();`,
  },
  {
    id: 'spark-react-keys-state',
    topic: 'JavaScript & React',
    tipText: 'Never mutate React state arrays in place—create fresh copies and give mapped lists stable IDs.',
    reference: 'Course 03 · React State & Rendering',
    commentary:
      'React compares object references to decide when to re-render. Using spread syntax ([...items, next]) and unique item.id keys avoids subtle UI bugs.',
  },
  {
    id: 'spark-excel-xlookup-analytics',
    topic: 'Excel Analytics',
    tipText: 'Upgrade from VLOOKUP to XLOOKUP so column insertions never break reports and exact match works by default.',
    reference: 'Course 06 · MIT Excel Mastery & Analytics',
    commentary:
      'Classic VLOOKUP breaks silently if you omit FALSE or insert a column. XLOOKUP searches left or right, defaults to Exact Match, and handles missing values natively in argument 4.',
    codeSnippet: `=XLOOKUP(G2, A2:A50, D2:D50, "Not Found")`,
  },
  {
    id: 'spark-cyber-zero-trust-mfa',
    topic: 'Cybersecurity',
    tipText: 'Enable phishing-resistant MFA and Never trust 0.0.0.0/0 public SSH/RDP ports on cloud servers.',
    reference: 'Course 07 · Security-101 (CC0 1.0)',
    commentary:
      'Most real-world breaches exploit stolen credentials or exposed admin ports. Locking down ports 22/3389 behind VPN/bastion hosts and enabling passkey/TOTP MFA blocks automated takeovers fast.',
  },
];
