import type { DailySpark } from '../types/academy';

export const CURATED_SPARKS: DailySpark[] = [
  {
    id: 'spark-ctrl-s-nepa',
    topic: 'MS Word',
    tipText: 'Press Ctrl + S after every paragraph—power cuts wait for nobody.',
    reference: 'Document Safety Habit (Nigeria Office Standard)',
    commentary:
      'Whether typing an NYSC report, project thesis, or client invoice, relying only on AutoRecover risks losing minutes of work when NEPA takes light or battery drops. Build a reflex to tap Ctrl + S before stepping away.',
    codeSnippet: `Ctrl + S   → Save immediately\nCtrl + Z   → Undo last edit\nF12        → Save As (create PDF or backup copy)`,
  },
  {
    id: 'spark-excel-sumif',
    topic: 'MS Excel',
    tipText: 'Use SUM and formatted Naira currency columns so your business records balance automatically.',
    reference: 'Spreadsheet Accounting Accuracy',
    commentary:
      'Calculating daily shop sales or office expenses with a phone calculator invites silent mistakes. Writing =SUM(B2:B31) updates totals instantly whenever a price or quantity changes.',
    codeSnippet: `=SUM(B2:B20)          // Total sales in Naira\n=AVERAGE(C2:C20)      // Average daily expense\n=IF(D2>=70,"Pass","Retake")`,
  },
  {
    id: 'spark-windows-shortcuts',
    topic: 'Windows OS',
    tipText: 'Master Win + D, Win + E, and Alt + Tab to move like a pro without touching the mouse.',
    reference: 'Windows Productivity Shortcuts',
    commentary:
      'Employers in Lagos, Abuja, and remote teams notice speed immediately. Opening File Explorer with Win + E and switching windows with Alt + Tab saves hours across every workweek.',
    codeSnippet: `Win + E    → Open File Explorer\nWin + D    → Show / Hide Desktop\nAlt + Tab  → Switch open apps fast\nWin + L    → Lock screen when leaving desk`,
  },
  {
    id: 'spark-computer-storage-units',
    topic: 'Computer Basics',
    tipText: 'Know the difference between RAM (your desk space) and SSD/HDD (your filing cabinet).',
    reference: 'Module I · Memory & Storage',
    commentary:
      'When buying a laptop in Computer Village or online, 8 GB RAM keeps multiple Chrome tabs and Excel workbooks smooth, while a 256 GB+ SSD makes Windows boot in seconds instead of minutes.',
    codeSnippet: `8 Bits = 1 Byte | 1,024 Bytes = 1 KB\n1,024 KB = 1 MB | 1,024 MB = 1 GB`,
  },
  {
    id: 'spark-word-pdf-export',
    topic: 'MS Word',
    tipText: 'Always export your CV and official letters as PDF before sending on WhatsApp or email.',
    reference: 'Nigerian Job Application Best Practice',
    commentary:
      'Sending a raw .docx file often shifts margins and fonts on an HR manager’s phone. Saving as PDF via File → Export or F12 locks your layout cleanly on every screen.',
  },
  {
    id: 'spark-ppt-rule-of-6',
    topic: 'PowerPoint',
    tipText: 'Keep each PowerPoint slide to one clear idea with short bullets—never paste full paragraphs.',
    reference: 'Effective Slide Design (Module V)',
    commentary:
      'Whether defending your final-year project or pitching a business plan, audiences read slides faster when each bullet stays under 8 words and uses high-contrast fonts (24pt or larger).',
  },
  {
    id: 'spark-windows-zip-files',
    topic: 'Windows OS',
    tipText: 'Compress large folders into a .zip archive before emailing or uploading to save mobile data.',
    reference: 'File Compression & Data Efficiency',
    commentary:
      'Right-click any folder in Windows → Send to → Compressed (zipped) folder (or Compress to ZIP file in Windows 11). It bundles multiple documents into one smaller file that uploads faster on MTN/Airtel data.',
  },
  {
    id: 'spark-career-nysc-office',
    topic: 'Digital Career',
    tipText: 'Practical MS Excel, Word formatting, and clean email etiquette set fresh graduates apart fast.',
    reference: 'Workplace Readiness Across Nigeria',
    commentary:
      'Thousands of graduates hold degrees without hands-on MS-Office fluency. Being the corps member or intern who can clean an Excel sheet, mail-merge letters, and present clear slides opens doors quickly.',
  },
  {
    id: 'spark-computer-surge',
    topic: 'Computer Basics',
    tipText: 'Always plug desktop PCs and monitors through a UPS or voltage stabilizer—never direct wall power.',
    reference: 'Hardware Care & Longevity',
    commentary:
      'Sudden voltage spikes and brownouts damage power supply units and corrupt unsaved files. A basic UPS gives you 10–15 minutes to save your work and run a proper Windows Shut Down.',
  },
  {
    id: 'spark-excel-freeze-panes',
    topic: 'MS Excel',
    tipText: 'Use View → Freeze Top Row so column headers never disappear as your student or sales list grows.',
    reference: 'Spreadsheet Navigation',
    commentary:
      'Scrolling down 200 rows without frozen headers makes it easy to type amounts into the wrong column. Freezing the top row keeps your column labels visible at all times.',
  },
  {
    id: 'spark-word-styles',
    topic: 'MS Word',
    tipText: 'Use built-in Heading 1 and Heading 2 styles instead of manually bolding titles—get an automatic Table of Contents.',
    reference: 'Academic & Official Document Formatting',
    commentary:
      'Final-year projects and official proposals become effortless to navigate when styled properly. One click on References → Table of Contents builds and updates page numbers automatically.',
  },
  {
    id: 'spark-career-folder-naming',
    topic: 'Digital Career',
    tipText: 'Name important files clearly with dates (e.g., 2026-12-Invoice-Lagos.pdf), never "Document1(final)2".',
    reference: 'Professional File Organization',
    commentary:
      'Clean folder hierarchies (Documents/2026/Invoices) and descriptive filenames save time during audits, scholarship applications, and client handoffs.',
  },
  {
    id: 'spark-web-border-box',
    topic: 'HTML & CSS',
    tipText: 'Always add box-sizing: border-box and semantic landmarks before writing responsive CSS.',
    reference: 'Course 02 · Modern Layout Stability',
    commentary:
      'Setting box-sizing: border-box stops padding and borders from unexpectedly breaking card widths on mobile phones, while <header>, <main>, and <nav> keep websites accessible.',
    codeSnippet: `*, *::before, *::after { box-sizing: border-box; }\n.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); }`,
  },
  {
    id: 'spark-js-strict-const',
    topic: 'JavaScript & React',
    tipText: 'Default to const, compare with ===, and always check response.ok after calling fetch().',
    reference: 'Course 03 · Bug-Free JavaScript Habits',
    commentary:
      'Remember that fetch() does not throw on 404 or 500 HTTP responses—only on network failure. Checking response.ok and using textContent instead of innerHTML keeps Nigerian web apps resilient and safe.',
    codeSnippet: `const res = await fetch('/api/health');\nif (!res.ok) throw new Error(\`HTTP \${res.status}\`);\nconst data = await res.json();`,
  },
  {
    id: 'spark-react-keys-state',
    topic: 'JavaScript & React',
    tipText: 'Never mutate React state arrays in place—create fresh copies and give mapped lists stable IDs.',
    reference: 'Course 03 · React State & Rendering',
    commentary:
      'React compares object references to decide when to re-render. Using spread syntax ([...items, next]) and unique item.id keys prevents stale UI glitches when filtering or updating lists.',
  },
];
