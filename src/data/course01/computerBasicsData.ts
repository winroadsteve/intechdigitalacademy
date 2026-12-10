import type { ComputerBasicsBlock } from '../../types/computerBasicsLab';

export const COMPUTER_BASICS_BLOCKS: ComputerBasicsBlock[] = [
  {
    id: 'cb-block-1',
    number: 1,
    kind: 'Theory',
    title: 'Understanding Computer, Internet, and Tooling Basics',
    description:
      'Learn hardware essentials, keyboard & pointing ergonomics, Internet Service Providers, secure login habits, and core developer tools.',
    steps: [
      {
        id: 'cb-step-01',
        stepNumber: 1,
        blockId: 'cb-block-1',
        kind: 'Theory',
        title: 'What Are the Basic Parts of a Computer?',
        readingMinutes: 4,
        intro:
          'Every desktop or laptop computer balances four core hardware roles: processing, short-term working memory, long-term storage, and input/output communication.',
        paragraphs: [
          'Inside the system case, the Motherboard links every component together. The Central Processing Unit (CPU) acts as the engine executing math and logic instructions billions of times per second, while Random Access Memory (RAM) holds open programs and active documents for instant access—clearing out whenever the machine powers down.',
          'Permanent files—your operating system, photos, spreadsheets, and code—live on Non-Volatile Storage such as a fast Solid-State Drive (SSD) or magnetic Hard Disk Drive (HDD). Input devices (keyboard, mouse, microphone, webcam) send your commands in, while Output devices (monitor, speakers, printer) display results back.',
        ],
        keyTakeaways: [
          'CPU: Executes instructions and coordinates system components.',
          'RAM: Fast, temporary workspace cleared on power-off.',
          'SSD / HDD: Long-term storage that preserves files without power.',
          'Motherboard & PSU: Connects parts and regulates safe electrical power.',
        ],
        comparisonTable: {
          headers: ['Component', 'Role', 'Keeps Data Without Power?'],
          rows: [
            ['CPU', 'Processes calculations and app logic', 'No (active registers only)'],
            ['RAM', 'Holds open apps and active files', 'No (volatile memory)'],
            ['SSD / HDD', 'Stores OS, apps, and user documents', 'Yes (non-volatile)'],
            ['Monitor / Speakers', 'Presents visual & audio output', 'N/A (output peripheral)'],
          ],
        },
        checkQuestions: [
          {
            id: 'cb-q-01',
            prompt:
              'Which hardware component temporarily holds your open applications and loses its contents when the computer powers off?',
            options: [
              'Solid-State Drive (SSD)',
              'Random Access Memory (RAM)',
              'Power Supply Unit (PSU)',
              'HDMI Display Cable',
            ],
            correctIndex: 1,
            explanation:
              'RAM is volatile working memory designed for rapid read/write speed while programs run; long-term files live on an SSD or HDD.',
          },
        ],
        xpReward: 15,
      },
      {
        id: 'cb-step-02',
        stepNumber: 2,
        blockId: 'cb-block-1',
        kind: 'Theory',
        title:
          'How Can You Effectively Work With Your Keyboard, Mouse, and Other Pointing Devices?',
        readingMinutes: 4,
        intro:
          'Combining touch-typing habits, clean mouse/trackpad gestures, and essential keyboard shortcuts dramatically increases daily work speed and reduces wrist strain.',
        paragraphs: [
          'On a standard QWERTY keyboard, home-row keys (F and J often feature small raised bumps) guide finger placement without looking down. Learning modifier keys—Ctrl (or Command on macOS), Alt/Option, Shift, and Tab—lets you copy, undo, switch open apps, and jump between form fields in milliseconds.',
          'Pointing devices include optical mice, laptop touchpads, trackballs, and styluses. Right-clicking opens context menus tailored to whatever you selected, while double-clicking opens files or highlights words. Keep elbows near 90 degrees and wrists neutral to avoid repetitive strain.',
        ],
        keyTakeaways: [
          'Ctrl+C / Ctrl+V / Ctrl+X: Copy, Paste, and Cut selected items.',
          'Ctrl+Z / Ctrl+Y: Undo a mistake or Redo the reversed action.',
          'Alt+Tab (Cmd+Tab on Mac): Switch between running windows instantly.',
          'Two-finger trackpad tap or mouse right-click opens contextual actions.',
        ],
        comparisonTable: {
          headers: ['Shortcut (Windows / Linux)', 'Action', 'Use Case'],
          rows: [
            ['Ctrl + C / Ctrl + V', 'Copy / Paste', 'Duplicate text, files, or code blocks'],
            ['Ctrl + Z', 'Undo', 'Recover immediately after accidental edits'],
            ['Ctrl + F', 'Find in page', 'Locate a keyword inside docs or browsers'],
            ['Ctrl + S', 'Save file', 'Protect edits before power loss'],
          ],
        },
        checkQuestions: [
          {
            id: 'cb-q-02',
            prompt:
              'What happens when you press Ctrl + Z (or Command + Z on macOS) immediately after accidentally deleting a paragraph?',
            options: [
              'It permanently closes the open application',
              'It zooms the screen to 200%',
              'It undoes the last edit and restores the deleted text',
              'It prints the current document',
            ],
            correctIndex: 2,
            explanation:
              'Ctrl + Z / Command + Z triggers Undo, reversing your most recent editing or file operation.',
          },
        ],
        xpReward: 15,
      },
      {
        id: 'cb-step-03',
        stepNumber: 3,
        blockId: 'cb-block-1',
        kind: 'Theory',
        title: 'What Are the Different Types of Internet Service Providers?',
        readingMinutes: 4,
        intro:
          'Internet Service Providers (ISPs) bridge your home, school, or office network to the global Internet using distinct physical and wireless infrastructure.',
        paragraphs: [
          'Common broadband ISPs deliver service through Fiber-Optic cables (using pulses of light for the fastest symmetrical speeds and lowest latency), Cable coaxial lines (shared neighborhood bandwidth), or legacy DSL over copper telephone lines.',
          'Where wired lines are unavailable or mobility matters, Mobile / Cellular ISPs (4G LTE and 5G hotspots), Fixed Wireless towers, and Low-Earth-Orbit (LEO) or geostationary Satellite providers keep remote teams online—though weather, signal obstructions, and latency vary across technologies.',
        ],
        keyTakeaways: [
          'Fiber-Optic: Fastest, lowest latency, ideal for video calls, cloud backups, and dev teams.',
          'Cable: High download speeds over TV coaxial cables; speeds can dip during peak evening hours.',
          '4G/5G Mobile & Fixed Wireless: Flexible coverage anywhere cellular towers reach.',
          'Satellite: Covers rural/remote areas without ground cables; higher latency on traditional orbits.',
        ],
        comparisonTable: {
          headers: ['ISP Connection Type', 'Medium', 'Best Fit'],
          rows: [
            ['Fiber (FTTH)', 'Glass optical fibers', 'Offices, studios, streaming & coding'],
            ['Cable Broadband', 'Coaxial copper lines', 'Urban residential broadband'],
            ['DSL', 'Copper phone wires', 'Basic browsing where fiber is absent'],
            ['4G / 5G Cellular', 'Radio towers', 'Mobile work & hotspot backup'],
            ['Satellite', 'Orbital relays', 'Rural & maritime locations'],
          ],
        },
        checkQuestions: [
          {
            id: 'cb-q-03',
            prompt:
              'Which type of Internet connection transmits data as pulses of light for the fastest symmetrical speeds and lowest latency?',
            options: [
              'Dial-up modem',
              'Fiber-optic broadband',
              'Copper DSL phone line',
              'Geostationary satellite',
            ],
            correctIndex: 1,
            explanation:
              'Fiber-optic ISPs send data via light pulses through glass strands, offering superior throughput and minimal lag.',
          },
        ],
        xpReward: 15,
      },
      {
        id: 'cb-step-04',
        stepNumber: 4,
        blockId: 'cb-block-1',
        kind: 'Theory',
        title: 'What Are Safe Ways to Sign Into Your Computer?',
        readingMinutes: 4,
        intro:
          'Protecting your operating system account keeps personal documents, browser sessions, and saved passwords safe even if a device is shared or misplaced.',
        paragraphs: [
          'Avoid leaving a workstation password-free or sharing an Administrator account across multiple users. Use a strong passphrase (12+ unique characters combining unrelated words) or a device-bound hardware PIN (such as Windows Hello PIN or biometric fingerprint/face scan) backed by a recovery key.',
          'Whenever you step away from a shared desk—even for two minutes—lock your screen (Windows + L on Windows, Control + Command + Q on macOS). Turn on Multi-Factor Authentication (MFA) for cloud accounts so a leaked password alone cannot grant entry.',
        ],
        keyTakeaways: [
          'Prefer long, unique passphrases managed inside a reputable password manager.',
          'Use Multi-Factor Authentication (authenticator app or security key) over SMS alone.',
          'Lock your workstation manually with Win + L (or Ctrl + Cmd + Q) whenever leaving your desk.',
          'Never write your login password on a sticky note attached to the monitor.',
        ],
        checkQuestions: [
          {
            id: 'cb-q-04',
            prompt:
              'Which habit provides the strongest protection when signing into a shared office or academy computer?',
            options: [
              'Leave the administrator account signed in without a password for faster startup',
              'Use the same short 6-character password across every website and workstation',
              'Sign in with a personal standard user account, strong unique passphrase, MFA, and lock the screen when stepping away',
              'Tape the password underneath the keyboard for convenience',
            ],
            correctIndex: 2,
            explanation:
              'Dedicated accounts, strong unique passphrases, Multi-Factor Authentication, and locking the screen protect both local files and cloud sessions.',
          },
        ],
        xpReward: 15,
      },
      {
        id: 'cb-step-05',
        stepNumber: 5,
        blockId: 'cb-block-1',
        kind: 'Theory',
        title: 'What Are the Different Types of Tools Professional Developers Use?',
        readingMinutes: 4,
        intro:
          'Modern software and web professionals rely on an interconnected toolkit—not just a single app—to write, inspect, version, and ship reliable work.',
        paragraphs: [
          'Core coding happens inside a Code Editor or IDE (such as VS Code) offering syntax highlighting, autocomplete, and extensions. Alongside the editor, the Command-Line Terminal lets developers run build scripts, install packages, and navigate directories quickly without clicking through menus.',
          'Version Control tools (Git paired with GitHub or GitLab) track every edit across teams so mistakes can always be rolled back. Meanwhile, Browser Developer Tools (F12 / Inspect) let you debug HTML layout, CSS rules, network requests, and JavaScript console errors in real time.',
        ],
        keyTakeaways: [
          'Code Editor / IDE: Writes and formats source code cleanly (VS Code, JetBrains).',
          'Terminal / Shell: Executes commands, Git workflows, and local servers.',
          'Version Control (Git): Tracks change history and merges team contributions safely.',
          'Browser DevTools: Inspects live DOM elements, responsive viewports, and network calls.',
        ],
        comparisonTable: {
          headers: ['Tool Category', 'Examples', 'Primary Purpose'],
          rows: [
            ['Code Editor / IDE', 'VS Code, WebStorm', 'Writing & refactoring code'],
            ['Terminal / CLI', 'PowerShell, Bash, Zsh', 'Automation, packages & scripts'],
            ['Version Control', 'Git, GitHub', 'Change history & team collaboration'],
            ['Browser DevTools', 'Chrome / Firefox Inspector', 'Testing responsive CSS & API requests'],
          ],
        },
        checkQuestions: [
          {
            id: 'cb-q-05',
            prompt:
              'Which developer tool lets a team record every change to a project over time and collaborate without overwriting each other’s code?',
            options: [
              'Screen magnifier',
              'Version Control (Git)',
              'Spreadsheet print preview',
              'BIOS firmware clock',
            ],
            correctIndex: 1,
            explanation:
              'Version control systems like Git snapshot commits, support branching, and safely merge edits across teammates.',
          },
        ],
        xpReward: 15,
      },
    ],
  },
  {
    id: 'cb-block-2',
    number: 2,
    kind: 'Theory',
    title: 'Working with File Systems',
    description:
      'Organize folders cleanly, read file extensions, navigate absolute & relative paths, and protect files with reliable backups.',
    steps: [
      {
        id: 'cb-step-06',
        stepNumber: 6,
        blockId: 'cb-block-2',
        kind: 'Theory',
        title: 'How Do Files, Folders, and Directory Trees Work?',
        readingMinutes: 4,
        intro:
          'An operating system stores digital work inside a hierarchical tree of Directories (Folders) containing individual Files.',
        paragraphs: [
          'Instead of dumping hundreds of downloads onto the Desktop, well-organized computer users group projects inside dedicated parent folders—such as Documents/IntechProjects/Module1—creating a predictable tree structure.',
          'File Explorer (Windows) and Finder (macOS) provide visual views of this tree, letting you sort by Name, Date Modified, File Type, or Size, pin frequent folders to Quick Access, and preview documents without opening heavy apps.',
        ],
        keyTakeaways: [
          'Parent vs. Child Folder: A folder placed inside another folder is a subfolder (child directory).',
          'Keep project files grouped cleanly inside descriptive lowercase or CamelCase folder names.',
          'Avoid storing permanent work exclusively inside the Downloads or Desktop folders.',
        ],
        checkQuestions: [
          {
            id: 'cb-q-06',
            prompt:
              'Why is storing all work on the Desktop or inside Downloads discouraged as your files grow?',
            options: [
              'Files on the Desktop cannot contain spaces in their names',
              'It slows visual scanning, mixes temporary downloads with important projects, and makes backups harder',
              'Operating systems delete Desktop files every midnight automatically',
              'Desktop folders cannot hold PDF or spreadsheet files',
            ],
            correctIndex: 1,
            explanation:
              'A structured folder hierarchy under Documents or dedicated project directories keeps files searchable and easy to back up.',
          },
        ],
        xpReward: 15,
      },
      {
        id: 'cb-step-07',
        stepNumber: 7,
        blockId: 'cb-block-2',
        kind: 'Theory',
        title: 'What Are File Extensions and Common File Formats?',
        readingMinutes: 4,
        intro:
          'A file extension—the short suffix after the final dot in a filename—tells your operating system what type of data the file holds and which application should open it.',
        paragraphs: [
          'Turning on "File name extensions" inside File Explorer protects you from accidental mistakes and security risks (such as spotting a deceptive invoice.pdf.exe executable masquerading as a document).',
          'Everyday office formats include .docx (Word), .xlsx (Excel), .pptx (PowerPoint), .csv (comma-separated data), and .pdf (portable fixed layout). Web and developer files use .html, .css, .js, .json, .svg, .png, and .webp.',
        ],
        keyTakeaways: [
          'Never blindly rename an image.png to image.jpg—changing text after the dot does not convert internal file encoding.',
          'Text-based formats (.csv, .html, .css, .json) can be inspected in any plain code editor.',
          'Enable visible file extensions in File Explorer to avoid opening disguised executables.',
        ],
        comparisonTable: {
          headers: ['Extension', 'Format Category', 'Typical App / Role'],
          rows: [
            ['.pdf', 'Fixed document', 'Printable receipts, reports, resumes'],
            ['.xlsx / .csv', 'Tabular spreadsheet / data', 'MS Excel, analytics & imports'],
            ['.html / .css', 'Web source files', 'Browsers & web code editors'],
            ['.png / .svg', 'Raster / vector image', 'Screenshots, logos & crisp UI icons'],
            ['.zip', 'Compressed archive', 'Bundling folders for smaller upload'],
          ],
        },
        checkQuestions: [
          {
            id: 'cb-q-07',
            prompt:
              'What happens if you manually rename "report.xlsx" to "report.pdf" in File Explorer?',
            options: [
              'The spreadsheet automatically converts into a valid formatted PDF',
              'Only the filename label changes while the internal Excel binary structure breaks or fails to open properly in a PDF reader',
              'The file shrinks by 80% automatically',
              'Excel uploads the file to the cloud',
            ],
            correctIndex: 1,
            explanation:
              'Renaming an extension changes the label only—proper conversion requires Export / Save As inside the application.',
          },
        ],
        xpReward: 15,
      },
      {
        id: 'cb-step-08',
        stepNumber: 8,
        blockId: 'cb-block-2',
        kind: 'Theory',
        title: 'How Do You Safely Create, Rename, Move, and Delete Files?',
        readingMinutes: 4,
        intro:
          'Mastering Copy vs. Move, single-step renaming, and Recycle Bin safety prevents accidental data loss during busy project deadlines.',
        paragraphs: [
          'Dragging a file within the same drive usually Moves it (relocating the original), whereas dragging across two different drives (like C:\\ to a USB flash drive) Copies it, leaving the original intact. Using Ctrl+C (Copy) vs. Ctrl+X (Cut) makes your intent explicit every time.',
          'Pressing F2 on Windows (or Return on macOS) highlights a filename for instant renaming without touching the extension. Standard Delete sends items to the Recycle Bin / Trash where they can still be restored; Shift+Delete bypasses the bin permanently—so pause before using it.',
        ],
        keyTakeaways: [
          'F2 (Windows) / Enter (macOS): Quick inline rename without changing extension.',
          'Ctrl+X then Ctrl+V moves files cleanly; Ctrl+C then Ctrl+V duplicates them.',
          'Avoid Shift+Delete unless you are 100% certain a file will never be needed again.',
        ],
        checkQuestions: [
          {
            id: 'cb-q-08',
            prompt:
              'Which action moves a selected file to a new folder cleanly without leaving a duplicate copy behind?',
            options: [
              'Press Ctrl + C, then Ctrl + V in the destination folder',
              'Press Ctrl + X (Cut), then Ctrl + V (Paste) in the destination folder',
              'Press F2, then Escape',
              'Press Shift + Delete',
            ],
            correctIndex: 1,
            explanation:
              'Ctrl + X cuts (marks for move) and Ctrl + V completes the relocation without keeping a duplicate.',
          },
        ],
        xpReward: 15,
      },
      {
        id: 'cb-step-09',
        stepNumber: 9,
        blockId: 'cb-block-2',
        kind: 'Theory',
        title: 'What Are Absolute vs. Relative Paths and Root Directories?',
        readingMinutes: 4,
        intro:
          'Understanding exact directory paths prevents broken images, missing spreadsheets, and "File Not Found" errors in both office tools and web code.',
        paragraphs: [
          'Every storage volume begins at a Root Directory: on Windows that looks like C:\\, while on macOS and Linux the filesystem root is simply /. An Absolute Path spells out the full route starting all the way from the root (e.g., C:\\Users\\Ada\\Projects\\index.html or /Users/ada/projects/index.html).',
          'A Relative Path starts from your current working folder: images/logo.png looks inside a subfolder named images, while ../styles.css steps up one parent directory using ../. Web projects rely heavily on relative paths so sites still work when uploaded to any server!',
        ],
        keyTakeaways: [
          'Absolute Path: Complete address from root (C:\\... or /...). Breaks if moved to another PC.',
          'Relative Path: Address relative to the active file (./ or ../folder/file). Portable everywhere.',
          'Forward slashes (/) are standard in URLs, macOS, Linux, and HTML/CSS links.',
        ],
        checkQuestions: [
          {
            id: 'cb-q-09',
            prompt:
              'Inside a web project, what does "../assets/banner.png" tell the browser to do?',
            options: [
              'Search the root of the C: drive directly',
              'Move up one parent directory, enter the assets folder, and load banner.png',
              'Download the image from an external search engine',
              'Delete the assets folder after loading',
            ],
            correctIndex: 1,
            explanation:
              'The double-dot segment "../" navigates up one level to the parent folder before looking inside assets/.',
          },
        ],
        xpReward: 15,
      },
      {
        id: 'cb-step-10',
        stepNumber: 10,
        blockId: 'cb-block-2',
        kind: 'Theory',
        title: 'How Do File Backups, Cloud Sync, and Archives (.zip) Protect Your Work?',
        readingMinutes: 4,
        intro:
          'Hardware drives fail unexpectedly and files get overwritten—smart backups and .zip packaging safeguard months of effort.',
        paragraphs: [
          'Follow the classic 3-2-1 Backup Rule for critical files: keep 3 copies of important data, on 2 different storage types (for instance, your laptop SSD plus an external drive), with at least 1 copy stored off-site in cloud storage (such as Google Drive, OneDrive, or Git repositories).',
          'When emailing or submitting multi-file projects, compress the folder into a single .zip archive. Compression keeps subfolders and relative paths intact while shrinking total file size for faster uploads.',
        ],
        keyTakeaways: [
          '3-2-1 Rule: 3 total copies, 2 media types, 1 off-site/cloud location.',
          'Cloud version history lets you recover yesterday’s spreadsheet even after accidental edits.',
          'Right-click -> Compress to ZIP file packages whole folders neatly for sharing.',
        ],
        checkQuestions: [
          {
            id: 'cb-q-10',
            prompt: 'Why is packaging a multi-file website folder as a .zip file useful before submitting or emailing it?',
            options: [
              'It removes all CSS formatting automatically',
              'It bundles multiple files and subfolders into one compressed file while preserving directory structure',
              'It converts HTML files into spreadsheets',
              'It encrypts the computer’s operating system',
            ],
            correctIndex: 1,
            explanation:
              'A .zip archive preserves internal subfolders and relative links inside one compact downloadable file.',
          },
        ],
        xpReward: 15,
      },
    ],
  },
  {
    id: 'cb-block-3',
    number: 3,
    kind: 'Theory',
    title: 'Browsing the Web Effectively',
    description:
      'Navigate tabs, URLs, HTTPS security indicators, focused search queries, and privacy controls like cache, cookies, and private mode.',
    steps: [
      {
        id: 'cb-step-11',
        stepNumber: 11,
        blockId: 'cb-block-3',
        kind: 'Theory',
        title: 'How Do Web Browsers, Tabs, Bookmarks, and URLs Work?',
        readingMinutes: 4,
        intro:
          'Modern browsers are your primary workspace for research, cloud tools, and web testing—knowing URL anatomy and tab shortcuts saves hours every week.',
        paragraphs: [
          'Every web address (URL) follows a clear anatomy: the Protocol (https://), the Domain Name (example.org), an optional Path (/courses/web), and optional Query Parameters (?view=rwd). Clicking the Omnibox/Address Bar lets you either type a full URL or run a search.',
          'Essential browser shortcuts: Ctrl+T opens a new tab, Ctrl+W closes the active tab, Ctrl+Shift+T immediately reopens the last accidentally closed tab, and Ctrl+D bookmarks useful reference docs into tidy folders.',
        ],
        keyTakeaways: [
          'Ctrl+T / Ctrl+W: Open and close browser tabs quickly.',
          'Ctrl+Shift+T: Rescue an accidentally closed tab in one second.',
          'Inspect the domain right before the first single "/" to verify which site you are visiting.',
        ],
        checkQuestions: [
          {
            id: 'cb-q-11',
            prompt:
              'You accidentally closed an important research tab in your browser. Which shortcut immediately brings it back?',
            options: [
              'Ctrl + Shift + T (or Cmd + Shift + T on Mac)',
              'Ctrl + A',
              'Alt + F4',
              'Ctrl + P',
            ],
            correctIndex: 0,
            explanation:
              'Ctrl + Shift + T (Cmd + Shift + T on macOS) reopens your most recently closed browser tab with its history intact.',
          },
        ],
        xpReward: 15,
      },
      {
        id: 'cb-step-12',
        stepNumber: 12,
        blockId: 'cb-block-3',
        kind: 'Theory',
        title: 'What Is the Difference Between HTTP, HTTPS, and Safe Links?',
        readingMinutes: 4,
        intro:
          'Spot encrypted connections and phishing lookalike domains before typing passwords, card details, or personal records.',
        paragraphs: [
          'Plain HTTP transfers data across public networks in readable text, meaning routers on shared Wi-Fi could intercept traffic. HTTPS wraps HTTP inside TLS encryption, verifying the server’s cryptographic certificate and keeping form data confidential.',
          'However, HTTPS alone only proves a connection is encrypted—not that the site owner is trustworthy! Phishing pages also use HTTPS on lookalike domains (such as paypa1-support.example instead of paypal.com). Always inspect the true base domain before signing in.',
        ],
        keyTakeaways: [
          'Never enter credentials or payment info on an HTTP page flagged "Not Secure".',
          'Inspect spelling in the primary domain right before the first forward slash (/).',
          'Hover over emailed links to inspect the real destination URL before clicking.',
        ],
        checkQuestions: [
          {
            id: 'cb-q-12',
            prompt: 'Does seeing "https://" in the address bar guarantee that a website is legitimate and safe from scams?',
            options: [
              'Yes, scam websites can never obtain TLS certificates',
              'No—HTTPS encrypts traffic in transit, so you must still verify the exact domain name to spot lookalike phishing sites',
              'Yes, HTTPS automatically scans every file for viruses',
              'Only on mobile phones, not laptops',
            ],
            correctIndex: 1,
            explanation:
              'HTTPS protects transit encryption, but phishing sites also get free certificates—always verify the authentic domain name.',
          },
        ],
        xpReward: 15,
      },
      {
        id: 'cb-step-13',
        stepNumber: 13,
        blockId: 'cb-block-3',
        kind: 'Theory',
        title: 'How Do Search Operators and Credible Sources Speed Up Research?',
        readingMinutes: 4,
        intro:
          'Targeted search operators turn vague ten-page searches into instant primary documentation answers.',
        paragraphs: [
          'Instead of typing full conversational questions when researching technical topics, combine exact keywords with search operators: wrap phrases in quotes ("css grid template"), restrict to trusted docs with site: (site:developer.mozilla.org flexbox), or exclude noisy terms with a minus sign (-pinterest).',
          'Evaluate every result critically: check publication date (vital in fast-moving software and AI), verify whether an article cites official documentation, and cross-check claims across two independent reputable sources.',
        ],
        keyTakeaways: [
          '"exact phrase": Forces matching that exact sequence of words.',
          'site:domain.org: Searches exclusively inside official docs or reputable domains.',
          '-word: Excludes unwanted topics from search results.',
        ],
        checkQuestions: [
          {
            id: 'cb-q-13',
            prompt:
              'Which Google/search query format restricts results strictly to official MDN Web Docs pages about flexbox?',
            options: [
              'flexbox #mdn',
              'site:developer.mozilla.org flexbox',
              'from:mdn/flexbox',
              'http://flexbox-mdn',
            ],
            correctIndex: 1,
            explanation:
              'The site: operator narrows search results specifically to the chosen domain (developer.mozilla.org).',
          },
        ],
        xpReward: 15,
      },
      {
        id: 'cb-step-14',
        stepNumber: 14,
        blockId: 'cb-block-3',
        kind: 'Theory',
        title: 'How Do Cache, Cookies, Extensions, and Private Windows Affect Privacy?',
        readingMinutes: 4,
        intro:
          'Understand what your browser saves locally so you can fix stale page layouts, safeguard shared sessions, and trim risky extensions.',
        paragraphs: [
          'Browser Cache stores copies of images and stylesheets locally so familiar sites load fast on repeat visits; performing a Hard Refresh (Ctrl+Shift+R) fetches fresh assets when debugging CSS updates. Cookies store tiny session tokens keeping you signed in or remembering cart preferences.',
          'Incognito / Private windows stop saving browsing history, cookies, and form entries locally once you close all private windows—handy on shared lab PCs, though your ISP and workplace router still see which domains you visit. Install only trusted extensions with minimal permissions.',
        ],
        keyTakeaways: [
          'Cache = Local speed copy of assets (use Ctrl+Shift+R to bypass stale CSS).',
          'Cookies = Small site-specific tokens storing login state and preferences.',
          'Private / Incognito clears local history & cookies on close—not network invisibility.',
        ],
        checkQuestions: [
          {
            id: 'cb-q-14',
            prompt:
              'What is the main benefit of opening an Incognito / Private window when briefly checking email on a shared campus computer?',
            options: [
              'It prevents your ISP from seeing any network requests',
              'It prevents the browser from saving your cookies, login session, and history on that PC after the private window closes',
              'It doubles your Internet download speed',
              'It blocks all hardware keyboard input',
            ],
            correctIndex: 1,
            explanation:
              'Private mode discards local cookies, history, and session tokens when closed, protecting shared-PC logins (while still recommending you sign out explicitly).',
          },
        ],
        xpReward: 15,
      },
    ],
  },
  {
    id: 'cb-block-4',
    number: 4,
    kind: 'Review',
    title: 'Computer Basics Review',
    description:
      'Consolidate hardware, shortcuts, ISPs, account security, developer tools, file systems, and effective web browsing before taking the Quiz.',
    steps: [
      {
        id: 'cb-step-15',
        stepNumber: 15,
        blockId: 'cb-block-4',
        kind: 'Review',
        title: 'Computer Basics Comprehensive Review',
        readingMinutes: 5,
        intro:
          'Review every foundational pillar you covered across Steps 1–14 before starting the graded Computer Basics Quiz.',
        paragraphs: [
          '1) Hardware & Input: The CPU executes instructions using fast volatile RAM for active apps and non-volatile SSD/HDD drives for permanent storage. Touch-typing plus Ctrl+C/V/X/Z and Alt+Tab accelerate every daily workflow.',
          '2) Connectivity, Security & Tooling: Fiber-optic ISPs lead in speed and low latency. Protect accounts with unique passphrases, MFA, and Win+L screen locks. Modern builders pair Code Editors, Terminals, Git Version Control, and Browser DevTools.',
          '3) File Systems & Smart Web Browsing: Organize hierarchical folders, enable visible file extensions, prefer portable relative paths (../) inside web projects, apply the 3-2-1 backup rule with .zip archives, verify HTTPS base domains, use site: search operators, and clear stale cache with Ctrl+Shift+R.',
        ],
        keyTakeaways: [
          'Volatile RAM clears at power-off; SSD/HDD keeps data permanently.',
          'Relative paths (../folder/file) keep web projects portable across computers.',
          '3-2-1 Backup Rule + MFA + Win+L lock keep personal and client work resilient.',
          'HTTPS encrypts transit; domain inspection catches phishing lookalikes.',
        ],
        checkQuestions: [
          {
            id: 'cb-q-15',
            prompt:
              'Which combination pairs a safe local file habit with a smart web debugging habit?',
            options: [
              'Disabling file extensions and typing passwords on HTTP pages',
              'Keeping 3-2-1 backups with clear folders, and using Ctrl+Shift+R + Browser DevTools when CSS updates look cached',
              'Saving everything to Downloads and sharing one password across teammates',
              'Using Shift+Delete before every save',
            ],
            correctIndex: 1,
            explanation:
              'Reliable backups, organized directories, hard-refresh cache clearing, and DevTools inspection prevent the most common beginner bottlenecks.',
          },
        ],
        xpReward: 25,
      },
    ],
  },
  {
    id: 'cb-block-5',
    number: 5,
    kind: 'Quiz',
    title: 'Computer Basics Quiz',
    description:
      'Complete the 8-question Computer Basics mastery assessment (70% or higher required to mark this final step Passed).',
    steps: [
      {
        id: 'cb-step-16',
        stepNumber: 16,
        blockId: 'cb-block-5',
        kind: 'Quiz',
        title: 'Computer Basics Mastery Quiz',
        readingMinutes: 6,
        intro:
          'Answer all 8 questions covering hardware, peripherals, ISPs, account safety, developer tools, file systems, and browsing. Score at least 6/8 (75%) to pass Step 16.',
        paragraphs: [
          'Select one answer per question below. Just like your official academy exams, answers and explanations unlock as soon as you click Submit Quiz.',
        ],
        keyTakeaways: [
          'Passing threshold: 6 out of 8 correct (75%).',
          'You can review explanations and retake anytime until you pass.',
        ],
        checkQuestions: [
          {
            id: 'cb-quiz-1',
            prompt: 'Which component holds permanent files like photos and operating systems even after you shut down?',
            options: ['CPU Cache', 'RAM', 'SSD / HDD Storage', 'Monitor'],
            correctIndex: 2,
            explanation: 'SSD and HDD drives are non-volatile storage that retain files without power.',
          },
          {
            id: 'cb-quiz-2',
            prompt: 'Which keyboard shortcut locks a Windows computer screen before you step away from your desk?',
            options: ['Ctrl + L', 'Windows + L', 'Ctrl + Shift + T', 'Alt + F4'],
            correctIndex: 1,
            explanation: 'Pressing Windows + L locks the current session immediately.',
          },
          {
            id: 'cb-quiz-3',
            prompt: 'Which ISP technology uses glass fibers and light pulses for the lowest latency?',
            options: ['DSL', 'Cable coaxial', 'Fiber-optic broadband', 'Dial-up'],
            correctIndex: 2,
            explanation: 'Fiber-optic lines transmit data via light pulses at ultra-low latency.',
          },
          {
            id: 'cb-quiz-4',
            prompt: 'Which tool tracks source code commit history and lets multiple developers merge work safely?',
            options: ['Git Version Control', 'Paint', 'Disk Defragmenter', 'Screensaver'],
            correctIndex: 0,
            explanation: 'Git records versioned snapshots and coordinates collaborative merges.',
          },
          {
            id: 'cb-quiz-5',
            prompt: 'In the path "../images/hero.png", what does the leading "../" mean?',
            options: [
              'Start from the top-level root drive',
              'Move up one parent directory from the current file',
              'Open an external website',
              'Convert PNG to JPEG',
            ],
            correctIndex: 1,
            explanation: '"../" steps up one folder level in a relative path.',
          },
          {
            id: 'cb-quiz-6',
            prompt: 'In the 3-2-1 backup strategy, what does the "1" stand for?',
            options: [
              '1 password shared by everyone',
              'At least 1 copy stored off-site (e.g., encrypted cloud storage)',
              'Only 1 copy saved on the Desktop',
              '1 backup per year',
            ],
            correctIndex: 1,
            explanation: 'Keeping 1 off-site copy protects your data against local fire, theft, or drive damage.',
          },
          {
            id: 'cb-quiz-7',
            prompt: 'Which search syntax limits results strictly to docs.python.org?',
            options: [
              'only:docs.python.org',
              'site:docs.python.org',
              'url=docs.python.org',
              '@docs.python.org',
            ],
            correctIndex: 1,
            explanation: 'The site: operator filters search hits to that exact domain.',
          },
          {
            id: 'cb-quiz-8',
            prompt: 'Why should you still check the spelled domain name on an HTTPS webpage?',
            options: [
              'HTTPS only works on desktop computers',
              'Phishing sites can also obtain HTTPS certificates on lookalike domains',
              'HTTPS disables browser bookmarks',
              'HTTPS deletes local cookies automatically',
            ],
            correctIndex: 1,
            explanation: 'HTTPS encrypts transit traffic, not domain authenticity—always verify the exact domain name.',
          },
        ],
        xpReward: 60,
      },
    ],
  },
];

export const TOTAL_COMPUTER_BASICS_STEPS = COMPUTER_BASICS_BLOCKS.reduce(
  (sum, blk) => sum + blk.steps.length,
  0
);
