import type { CourseModuleSection } from '../../types/academy';

export const MS_WORD_50_SLIDES: CourseModuleSection[] = [
  {
    code: '2.1',
    title: 'Word Processing Overview & File Formats (.docx vs .pdf vs .txt)',
    body: [
      'A **word processor** replaces manual typewriters with flexible digital drafting—allowing you to write, edit, spell-check, style, insert tables/images, and print official documents cleanly.',
      'Microsoft Word is the global business and academic standard. Knowing when to keep an editable **`.docx`** file versus exporting a fixed **`.pdf`** prevents layout disasters when emailing CVs and reports.',
    ],
    bullets: [
      '`.docx` (Word Document): Native editable file holding styles, tables, margins, headers, and comments.',
      '`.pdf` (Portable Document Format): Locks fonts and margins permanently—ideal for job CVs and signed letters so layout never shifts on someone else’s phone!',
      '`.txt` (Plain Text): Strips ALL bolding, fonts, colors, and tables.',
    ],
    notes:
      'Never email your CV as an editable `.docx` file to a hiring manager unless they specifically ask for Word format! Different computers have different fonts installed—sending `.docx` can push your 1-page CV awkwardly onto 2 pages on their laptop. Always export **`F12 -> PDF`** so every employer sees your exact intended design.',
    visual: {
      kind: 'word-workspace',
      ribbonTab: 'File',
      ribbonButtons: ['New Blank (.docx)', 'Save (Ctrl+S)', 'Save As PDF (F12)', 'Print (Ctrl+P)'],
      docTitle: 'Curriculum_Vitae_2025.docx — Word',
      docLayoutNote: 'Editable Draft (.docx)  ->  Export Fixed Final Copy (.pdf)',
      docLines: [
        'CHIDI OKEKE — Administrative & Data Analyst',
        'Jos, Plateau State  |  chidi.okeke@example.ng  |  +234 803 000 0000',
        'CAREER SUMMARY: Detail-driven operations specialist experienced in Microsoft Word corporate reporting, Mail Merge workflows, and Excel financial tracking.',
      ],
      calloutBadges: [
        { num: '1', label: 'Draft in .docx', detail: 'Keep editable .docx as your private master copy for future updates' },
        { num: '2', label: 'Share as .pdf', detail: 'Locks fonts, tables & margins so nothing shifts on client phones' },
      ],
      caption: 'Figure 2.1: Drafting an executive CV inside Microsoft Word before exporting a layout-locked PDF.',
    },
  },
  {
    code: '2.2',
    title: 'Starting Microsoft Word Safely & Launching from Windows Run',
    body: [
      'You can open Microsoft Word in three fast ways on any Windows computer: click the **Start Menu -> Word**, click the **blue "W" Taskbar pin**, or press **`Win + R`**, type **`winword`**, and press `Enter`.',
      'Upon opening, Word greets you with the **Start Screen**, displaying Blank Document, professionally pre-styled templates, and a **Recent Documents** list.',
    ],
    bullets: [
      'Keyboard Launch (`Win + R` -> `winword`): Opens Word in 1 second on almost any Windows office PC.',
      'Pin to Taskbar: Right-click Word on Start -> `Pin to taskbar` for single-click access every morning.',
      'AutoRecover Protection: Word silently saves temporary drafts every 10 minutes in case power trips!',
    ],
    notes:
      'If a public exam or office test asks: *"What is the executable Run command for Microsoft Word?"*, remember it is **`winword`** (not "msword" and not "word.exe")! Just press **`Windows Key + R`**, type **`winword`**, and hit Enter.',
    visual: {
      kind: 'word-dialog',
      ribbonTab: 'Home',
      ribbonButtons: ['Start -> Word', 'Win + R -> winword', 'Blank Document', 'Recent Files'],
      docTitle: 'Run Launcher & Word Start Screen',
      dialogTitle: 'Windows Run Command -> Launch MS Word',
      dialogFields: [
        { label: 'Step 1: Press Shortcut', value: 'Windows Key + R' },
        { label: 'Step 2: Open Program Name', value: 'winword', checked: true },
        { label: 'Step 3: Landing Screen', value: 'Blank Document / Recent Drafts' },
        { label: 'Save-Safety Feature', value: 'AutoRecover every 10 mins (Ctrl+S saves now)' },
      ],
      calloutBadges: [
        { num: '1', label: 'winword Command', detail: 'Official Run executable name tested in IT fundamentals exams' },
        { num: '2', label: 'Start Screen Bypass', detail: 'Press Enter right after launch to jump into a blank page' },
      ],
      caption: 'Figure 2.2: Launching Microsoft Word rapidly via Windows Run (winword) into the Start Workspace.',
    },
  },
  {
    code: '2.3',
    title: 'Full Anatomy of the MS Word Document Window',
    body: [
      'Knowing every bar around your typing sheet eliminates confusion during live work. From top to bottom, Word consists of five primary screen areas framing your white A4 typing page.',
      'Look at the Title Bar at the top (showing filename), Quick Access Toolbar on the top-left, Ribbon beneath it, Rulers along the page edges, and Status Bar across the bottom.',
    ],
    bullets: [
      'Title Bar: Shows document filename (`Document1` until saved) plus Search box and Window Minimize/Close buttons.',
      'Quick Access Toolbar (QAT): Always-visible icons for Save, Undo (`Ctrl+Z`), and Redo (`Ctrl+Y`).',
      'Ribbon: Organizes tools into Tabs (`Home`, `Insert`, `Layout`, etc.) and Groups (`Font`, `Paragraph`).',
      'Status Bar (Bottom): Live `Page X of Y`, live `Word Count`, language proofing status, Views, and Zoom Slider.',
    ],
    notes:
      'Look at the bottom-left **Status Bar** next time an application requires a *"maximum 500-word essay"*: you don’t need a separate word counter! Highlight a single paragraph and the Status Bar immediately reads **`42 of 318 words`** cleanly in real time.',
    visual: {
      kind: 'word-workspace',
      ribbonTab: 'Home',
      ribbonButtons: ['Paste', 'Calibri 11', 'B / I / U', 'Align Left', 'Styles: Normal'],
      docTitle: 'Quarterly_Brief.docx — Word',
      docLayoutNote: 'TITLE BAR (Top) -> RIBBON -> RULER -> A4 CANVAS -> STATUS BAR (Bottom)',
      docLines: [
        'Blinking Insertion Point ( | ) shows where typed characters appear.',
        'Horizontal Ruler at top controls Left Margin, Indents, and Tab Stops cleanly.',
        'Status Bar along bottom edge tracks active Page, Word Count, and Zoom level.',
      ],
      calloutBadges: [
        { num: '1', label: 'Title Bar & QAT', detail: 'Displays active filename plus 1-click Save, Undo & Redo' },
        { num: '2', label: 'Horizontal Ruler', detail: 'Measures inches/cm and shows exact left/right margins' },
        { num: '3', label: 'Status Bar', detail: 'Bottom strip showing Page count, Word count & Zoom slider' },
      ],
      caption: 'Figure 2.3: Annotated MS Word window showing Title Bar, Ribbon, Ruler, Page Canvas, and Status Bar.',
    },
  },
  {
    code: '2.4',
    title: 'Customizing Quick Access Toolbar & Showing Hidden Rulers (`View -> Ruler`)',
    body: [
      'On many fresh Word installations, the **Horizontal & Vertical Rulers** start hidden! Turn them on immediately via **`View -> Show -> check Ruler`** so you always see exact margins and paragraph indents.',
      'Use the tiny dropdown arrow next to the **Quick Access Toolbar (QAT)** at the top-left to pin your most-used commands—like **`New`**, **`Print Preview`**, or **`Speak`**—so they stay clickable from *any* Ribbon tab.',
    ],
    bullets: [
      'Turn On Ruler: `View` tab -> check **`Ruler`** box (essential before adjusting tabs or CVs!).',
      'Pin Any Button to QAT: Right-click ANY command anywhere on the Ribbon -> click **`Add to Quick Access Toolbar`**.',
      'Collapse Ribbon (`Ctrl + F1`): Hides bulky toolbars temporarily while reading long documents; press `Ctrl + F1` again to restore.',
    ],
    notes:
      'Turning on **`View -> Ruler`** is the very first setup check a trained Word user performs on an unfamiliar PC. Without the Ruler visible, dragging indents or fixing misaligned resume bullet points turns into frustrating guesswork.',
    visual: {
      kind: 'word-ribbon',
      ribbonTab: 'View',
      ribbonButtons: ['Check: Ruler ✓', 'Gridlines', 'Navigation Pane ✓', 'Print Layout', '100% Zoom'],
      docTitle: 'Workspace_Preferences.docx — Word',
      docLayoutNote: 'View -> Ruler ENABLED  |  Navigation Pane Ready',
      docLines: [
        'Ruler enabled at top and left edges of the white page.',
        'Drag bottom-right Zoom Slider or hold Ctrl + Mouse Wheel to zoom comfortably to 100%–120%.',
      ],
      calloutBadges: [
        { num: '1', label: 'View -> Ruler', detail: 'Reveals top and left margin guides + tab/indent markers' },
        { num: '2', label: 'Ctrl + F1 Toggle', detail: 'Pins or collapses the full Ribbon when screen space is tight' },
      ],
      caption: 'Figure 2.4: View Ribbon tab highlighting the Ruler and Navigation Pane checkboxes.',
    },
  },
  {
    code: '2.5',
    title: 'Ribbon Map: Finding Commands Across Tabs & Dialog Box Launchers',
    body: [
      'Beginners waste time hunting randomly when they don’t know *which* Ribbon tab holds which tool. Each Word tab has a distinct job:',
      '`Home` = text & paragraph styling; `Insert` = putting objects *into* the page; `Design` = document-wide colors/watermarks; `Layout` = margins, paper size & columns; `References` = Table of Contents & footnotes; `Review` = Spellcheck & Track Changes!',
    ],
    bullets: [
      '`Home`: Clipboard, Font, Paragraph alignment/bullets, Styles, Find & Replace.',
      '`Insert`: Cover Page, Tables, Pictures, Shapes, Headers, Footers, Page Numbers.',
      '`Layout`: Margins, Orientation (`Portrait/Landscape`), Size (`A4/Letter`), Breaks, Columns.',
      'Dialog Launcher Arrow (`↘`): Tiny bottom-right icon inside Font & Paragraph groups opens full advanced windows!',
    ],
    notes:
      'Think in plain verbs to locate commands in half a second: want to **put something new** onto the page (Table, Picture, Page Number, Header)? Go to **`Insert`**. Want to control **how the paper itself is shaped** (Margins, Landscape, 2 Columns)? Go to **`Layout`**. Want to **check or edit wording**? Go to **`Review`**!',
    visual: {
      kind: 'word-ribbon',
      ribbonTab: 'Layout',
      ribbonButtons: ['Margins', 'Orientation', 'Size (A4)', 'Columns', 'Breaks (Section / Page)', 'Indent / Spacing'],
      docTitle: 'Tab_Role_Reference.docx — Word',
      docLayoutNote: 'Home (Style) | Insert (Objects) | Layout (Page Geometry) | Review (Proofing)',
      docLines: [
        'LAYOUT TAB governs physical sheet setup: Margins, Portrait/Landscape, Paper Size, Multi-Column flow, and Section Breaks.',
        'INSERT TAB adds non-text elements: Cover Pages, Pictures, SmartArt, Tables, Headers/Footers, and Page Numbers.',
      ],
      calloutBadges: [
        { num: '1', label: 'Insert vs Layout', detail: 'Insert puts items ON the page; Layout shapes the page itself' },
        { num: '2', label: 'Group Launchers (↘)', detail: 'Tiny corner arrow opens hidden Font & Paragraph spacing dialogs' },
      ],
      caption: 'Figure 2.5: Logical organization of MS Word Ribbon tabs with focus on page Layout commands.',
    },
  },
  {
    code: '2.6',
    title: 'Document Views (`Print Layout` vs `Read Mode` vs `Web Layout`) & Zoom Controls',
    body: [
      'Notice the tiny icons beside the bottom-right Zoom Slider (or under `View -> Views`). Choosing the right view helps whether you are **formatting for print** or **proofreading comfortably**.',
      'Always compose and format reports in **`Print Layout`**—it shows exact A4 page edges, margins, headers, footers, and page breaks just as they will print!',
    ],
    bullets: [
      '`Print Layout` (Recommended Default): Shows realistic white paper pages, margins, and headers/footers.',
      '`Read Mode`: Splits text cleanly into comfortable side-by-side book screens for distraction-free reviewing.',
      '`Web Layout`: Hides page breaks to preview wide full-screen flow (often confuses beginners into thinking pages vanished!).',
      '`One Page / Page Width` Zoom: Click `View -> Page Width` to make text comfortably large across your entire monitor.',
    ],
    notes:
      'Did your page margins, headers, and bottom edges suddenly disappear leaving one endless wide screen? You accidentally clicked **Web Layout** or **Draft View** on the bottom-right Status Bar! Click the center **Print Layout** icon immediately to bring back your crisp white A4 pages.',
    visual: {
      kind: 'word-ribbon',
      ribbonTab: 'View',
      ribbonButtons: ['Read Mode', 'Print Layout (Active)', 'Web Layout', 'Zoom: Page Width', 'Multiple Pages'],
      docTitle: 'Reading_Views_Check.docx — Word',
      docLayoutNote: 'ALWAYS keep PRINT LAYOUT active when formatting resumes, letters & print reports',
      docLines: [
        'Print Layout matches exported PDF and physical A4 printouts 1-to-1.',
        'Hold Ctrl + Scroll Mouse Wheel upward/downward anytime for instant smooth zoom adjustment.',
      ],
      calloutBadges: [
        { num: '1', label: 'Print Layout = WYSIWYG', detail: 'What You See Is What Prints—shows headers, footers & breaks' },
        { num: '2', label: 'Missing Headers Fix', detail: 'Switch out of Web Layout back into Print Layout immediately' },
      ],
      caption: 'Figure 2.6: View controls comparing Print Layout, Read Mode, Web Layout, and Page Width zoom.',
    },
  },
  {
    code: '2.7',
    title: 'Creating Documents (`Ctrl+N`), Official Templates & Saving Early (`Ctrl+S`)',
    body: [
      'Every new blank file opens temporarily as **`Document1`** (unsaved in RAM memory only!). Never type two pages before naming and saving your file—if power goes out or your laptop restarts, unsaved RAM drafts risk loss.',
      'Press **`Ctrl + S`** within your first 30 seconds, pick an organized folder (like `Documents/Intech_Projects`), give it a descriptive name (`2025-Q1-Sales-Proposal.docx`), and tap **`Ctrl + S`** automatically after every paragraph!',
    ],
    bullets: [
      '`Ctrl + N`: Creates a brand-new blank document immediately.',
      '`Ctrl + S`: Saves updates quickly to the open file.',
      'Clean Naming Habit: Avoid `Doc1`, `New2`, or `asdf`! Include project + date (`CV_Amina_Musa_2025.docx`).',
      'Built-In Templates (`File -> New`): Browse pre-formatted Resumes, Invoices, Flyers & Academic Reports.',
    ],
    notes:
      'Think of `Ctrl + S` like blinking—make it pure muscle memory! Even if AutoSave is off because you are working offline without OneDrive, pressing **`Ctrl + S`** takes 0.1 seconds and guarantees you never lose hours of careful writing.',
    visual: {
      kind: 'word-dialog',
      ribbonTab: 'File',
      ribbonButtons: ['File -> New', 'Ctrl + S (Save)', 'Browse Folder', 'Templates'],
      docTitle: 'Document1 (Unsaved) -> Proposal_Draft_2025.docx',
      dialogTitle: 'Save This File Early (Ctrl + S)',
      dialogFields: [
        { label: 'File Name', value: 'Proposal_Jos_Branch_2025.docx' },
        { label: 'Destination Folder', value: 'Documents / Intech Workbooks', checked: true },
        { label: 'Save as type', value: 'Word Document (*.docx)' },
        { label: 'Quick Habit', value: 'Press Ctrl + S every 2–3 minutes!', checked: true },
      ],
      calloutBadges: [
        { num: '1', label: 'Descriptive Names', detail: 'Always replace "Document1" with real searchable filenames' },
        { num: '2', label: 'Ctrl + N vs Ctrl + S', detail: 'Ctrl + N starts fresh file; Ctrl + S saves active changes' },
      ],
      caption: 'Figure 2.7: Saving early into organized project folders using Word’s Save dialog.',
    },
  },
  {
    code: '2.8',
    title: '`Save As (F12)`, Clean File Versioning & Exporting Locked PDFs',
    body: [
      'Need to update last month’s official memo **without accidentally overwriting** last month’s copy? Use **`Save As` (`F12` key)** to save a brand-new filename or format!',
      'Pressing **`F12`** bypasses slow cloud-folder menus and opens the classic Windows Save As box instantaneously—making **`Save as type -> PDF (*.pdf)`** effortless in two clicks.',
    ],
    bullets: [
      '`Ctrl + S` vs `F12` (`Save As`): `Ctrl + S` overwrites the current file; `F12` lets you pick a new name, folder, or `.pdf` format safely.',
      'Smart File Versioning: Save milestones cleanly as `_v1`, `_v2`, `_FINAL` instead of `"Final_FINAL_revised2.docx"`.',
      'PDF Export Bonus: Word PDF exports keep clickable Table of Contents links and crisp vector text!',
    ],
    notes:
      'Every time you are about to share a polished CV, invoice, or report outside your team, press **`F12`** -> change **Save as type** to **`PDF (*.pdf)`**. PDFs preserve 100% of your margins and tables on Android phones, iPhones, Macs, and print cafés!',
    visual: {
      kind: 'word-dialog',
      ribbonTab: 'File',
      ribbonButtons: ['Save As (F12)', 'Format: Word (.docx)', 'Export: PDF (*.pdf)', 'Version Control'],
      docTitle: 'Save As Dialog (F12 Shortcut)',
      dialogTitle: 'Save As (F12) — New Version or PDF Export',
      dialogFields: [
        { label: 'Original Master File', value: 'Client_Proposal_v1.docx (Preserved Safe)' },
        { label: 'New Export File Name', value: 'Client_Proposal_FINAL.pdf' },
        { label: 'Save as type', value: 'PDF (*.pdf)', checked: true },
        { label: 'Open file after publishing', value: 'Checked (Verify PDF layout immediately)', checked: true },
      ],
      calloutBadges: [
        { num: '1', label: 'F12 Instant Shortcut', detail: 'Opens classic Save As explorer dialog faster than menus' },
        { num: '2', label: 'Always Preview PDF', detail: 'Check exported PDF before emailing to confirm zero stray pages' },
      ],
      caption: 'Figure 2.8: Using F12 Save As to branch versions safely and export read-only PDFs.',
    },
  },
  {
    code: '2.9',
    title: 'Opening Documents (`Ctrl+O`), Closing Current Tab (`Ctrl+W`) vs Exiting (`Alt+F4`)',
    body: [
      'Working across multiple memos? Open existing files fast with **`Ctrl + O`**, or pin frequently needed templates inside `File -> Open -> Recent` using the pushpin icon!',
      'Understand the difference between closing **ONLY ONE file** vs closing the **ENTIRE Word program**: **`Ctrl + W`** closes just the active document cleanly while keeping Word ready; **`Alt + F4`** exits Word altogether.',
    ],
    bullets: [
      '`Ctrl + O`: Opens File Explorer / Recent Documents chooser.',
      '`Ctrl + W` (Close Document): Closes active tab safely (asks to save unsaved changes first).',
      '`Alt + F4` (Exit Application): Shuts down Word completely.',
      'Switch Open Docs (`Ctrl + F6` or Taskbar): Flip rapidly between two open Word windows side by side.',
    ],
    notes:
      'Using **`Ctrl + W`** instead of clicking the big red top-right **X** keeps Word open and responsive when switching cleanly from one completed document to the next file.',
    visual: {
      kind: 'word-dialog',
      ribbonTab: 'File',
      ribbonButtons: ['Open (Ctrl+O)', 'Pin Recent Doc', 'Close File (Ctrl+W)', 'Exit Word (Alt+F4)'],
      docTitle: 'Document Lifecycle Controls',
      dialogTitle: 'Safe Document Closing vs Full Program Exit',
      dialogFields: [
        { label: 'Open Existing File', value: 'Ctrl + O  (Pin templates in Recent list)' },
        { label: 'Close ONLY Active Document', value: 'Ctrl + W  (Word stays open)', checked: true },
        { label: 'Exit Entire MS Word App', value: 'Alt + F4  (Closes all windows)' },
        { label: 'Unsaved Prompt Safety', value: 'Always click SAVE (never "Don\'t Save" blindly!)' },
      ],
      calloutBadges: [
        { num: '1', label: 'Pin Weekly Templates', detail: 'Hover filename in File->Open and click Pushpin icon' },
        { num: '2', label: 'Ctrl + W = Clean Tab Close', detail: 'Avoids waiting for Word to cold-restart next minute' },
      ],
      caption: 'Figure 2.9: Shortcuts for opening, pinning, closing individual documents, and exiting Word.',
    },
  },
  {
    code: '2.10',
    title: 'Typing Mechanics, Automatic Word Wrap & When NOT to Press `Enter`',
    body: [
      'The biggest beginner mistake coming from manual typewriters is hitting **`Enter` at the end of every screen line**! In Microsoft Word, **Word Wrap** automatically flows text neatly down to the next line when hitting the right margin.',
      'Press **`Enter`** **ONLY** when genuinely starting a **brand-new paragraph** or bullet item! Why? Because if you widen margins or resize font from `11pt` to `14pt` later, manual `Enter` breaks leave ragged broken short lines everywhere!',
    ],
    bullets: [
      'Insertion Point (`|`): Vertical blinking line where characters insert; use `Backspace` to delete LEFT, `Delete` key to erase RIGHT!',
      'Soft Line Break (`Shift + Enter`): Moves to next line inside the SAME paragraph (great for multi-line postal addresses without extra gap!).',
      'Never Press Enter Twice for Gaps: Use `Layout -> Paragraph Spacing After` instead of empty blank lines!',
    ],
    notes:
      'Think of **`Enter`** as "Finish This Whole Paragraph" and **`Shift + Enter`** as "Wrap This Address Line Inside the Same Paragraph." Remembering **`Backspace` (deletes Left) vs `Delete` (deletes Right)** also doubles your editing speed immediately.',
    visual: {
      kind: 'word-page',
      ribbonTab: 'Home',
      ribbonButtons: ['Word Wrap Automatic', 'Enter = New Paragraph', 'Shift+Enter = Soft Break'],
      docTitle: 'Clean_Typing_Flow.docx — Word',
      docLayoutNote: 'Let Word Wrap flow sentences naturally -> Press Enter ONLY at paragraph ends',
      docLines: [
        'Correct Paragraph Flow:',
        'Notice how this sentence reaches the right margin and wraps seamlessly onto the second line on its own without pressing Enter. When we change font size later, every line adjusts cleanly!',
        'Postal Address (using Shift+Enter): Intech Digital Academy ↵  Jos, Plateau State ↵  Nigeria.',
      ],
      calloutBadges: [
        { num: '1', label: 'Zero End-of-Line Enters', detail: 'Word Wrap handles line endings dynamically across margins' },
        { num: '2', label: 'Backspace vs Delete', detail: 'Backspace erases left of cursor; Delete pulls/erases right' },
      ],
      caption: 'Figure 2.10: Proper continuous paragraph wrapping versus Shift+Enter soft line breaks.',
    },
  },
  {
    code: '2.11',
    title: 'Revealing Hidden Formatting Marks (`¶` Show/Hide) to Diagnose Weird Gaps',
    body: [
      'Ever had a stubborn empty page at the end of your CV that refuses to delete—or uneven word spacing across a sentence? Click the **`¶` (Show/Hide Formatting Marks)** button in `Home -> Paragraph` (`Ctrl + Shift + 8`)!',
      'Word instantly paints invisible characters on screen (which NEVER print on paper!): **dots `·`** = Spaces, **arrows `→`** = Tabs, **`¶`** = Enter Paragraph Breaks, and **dotted bars** = Manual Page Breaks.',
    ],
    bullets: [
      'Shortcut: **`Ctrl + *`** (`Ctrl + Shift + 8`) toggles formatting symbols on/off in one tap.',
      'Spot Double Spaces: Two tiny blue dots (`··`) reveal accidental double spaces cleanly.',
      'Delete Blank Trailing Pages: Turn on `¶`, highlight leftover `¶¶¶` or `---Page Break---` at the bottom of your document, and press `Backspace`!',
    ],
    notes:
      'Clicking **`¶` (Show/Hide)** feels like putting on X-ray glasses! Every single mystery in MS Word—mysterious blank Page 2, uneven alignment, stubborn header gaps—becomes immediately visible and trivial to delete.',
    visual: {
      kind: 'word-page',
      ribbonTab: 'Home',
      ribbonButtons: ['¶ Show/Hide (Ctrl+Shift+8)', 'Dot = Space (·)', 'Arrow = Tab (→)', 'Pillcrow = Enter (¶)'],
      docTitle: 'Formatting_Marks_XRay.docx — Word',
      docLayoutNote: 'Show/Hide (¶) ACTIVE — Non-Printing X-Ray Symbols Visible',
      docLines: [
        'Dear·Hiring·Manager,¶',
        'Thank·you·for·reviewing·my·application.··←(Extra·dot·=·Double·space!)¶',
        'Item→→→₦45,000¶',
        '··········Page Break··········  (Click & press Delete to remove unwanted empty page!)',
      ],
      calloutBadges: [
        { num: '1', label: 'Never Prints on Paper', detail: 'Blue dots and ¶ marks appear on screen strictly to help edit' },
        { num: '2', label: 'Kill Blank Page 2', detail: 'Turn on ¶, highlight Page Break or empty ¶ lines -> Backspace' },
      ],
      caption: 'Figure 2.11: Show/Hide (¶) revealing spaces, tabs, paragraph breaks, and stubborn page breaks.',
    },
  },
  {
    code: '2.12',
    title: 'High-Speed Text Selection: Double-Click, Triple-Click, Margin & `Ctrl + A`',
    body: [
      'In Word, you **select FIRST, format SECOND**. Instead of clumsily dragging your mouse past the end of lines, master precision click selections:',
      '**Double-click** selects ONE word; **Triple-click** selects an ENTIRE paragraph; clicking once in the **left white margin** highlights a full line!',
    ],
    bullets: [
      'Double-Click Inside Word: Highlights the entire word + trailing space cleanly.',
      'Triple-Click Anywhere in Paragraph: Selects the whole paragraph instantaneously.',
      'Left Margin Single Click / Drag: Highlights full horizontal lines cleanly from margin to margin.',
      '`Ctrl + A` (Select All): Highlights the entire document body (excluding headers/footers) for global font updates!',
      'Precision Extend (`Shift + Click` or `Ctrl + Shift + Arrow`): Click start -> scroll down -> hold `Shift` and click end to select 5 pages accurately!',
    ],
    notes:
      'Never waste effort fighting a drifting mouse cursor across 6 pages! Click gently before your first word, scroll cleanly down to page 6, **hold `Shift`**, and click after the final period—all 6 pages highlight flawlessly in one click.',
    visual: {
      kind: 'word-page',
      ribbonTab: 'Home',
      ribbonButtons: ['2x Click = Word', '3x Click = Paragraph', 'Margin Click = Line', 'Ctrl + A = Whole Doc'],
      docTitle: 'Precision_Selection_Drills.docx — Word',
      docLayoutNote: 'RULE: Select Text First -> Apply Font, Color or Alignment Second',
      docLines: [
        '[DOUBLE-CLICK selects a single word cleanly]',
        '[TRIPLE-CLICK selects an entire multi-line paragraph in one fast burst without dragging past margins.]',
        '[SHIFT + CLICK selects from cursor point down to any distant end point across 20+ pages accurately.]',
      ],
      calloutBadges: [
        { num: '1', label: 'Left Margin Strip', detail: 'Hover left blank edge until arrow tilts right -> click full lines' },
        { num: '2', label: 'Shift + Click Bridge', detail: 'Fastest accurate selection across multi-page reports' },
      ],
      caption: 'Figure 2.12: Precision selection targets eliminating shaky mouse-drag mistakes.',
    },
  },
  {
    code: '2.13',
    title: 'Undo (`Ctrl+Z`), Redo (`Ctrl+Y`) & Word’s Multi-Step Safety Net',
    body: [
      'Accidentally deleted three key paragraphs or messed up a table layout? Relax—don’t start retyping! Microsoft Word remembers up to **hundreds of recent editing actions**.',
      'Press **`Ctrl + Z` (Undo)** immediately to step backward safely, and **`Ctrl + Y` (Redo)** if you stepped one click too far back.',
    ],
    bullets: [
      '`Ctrl + Z` (Undo): Reverses typing, formatting, table deletes, and bad pastes safely.',
      '`Ctrl + Y` (Redo / Repeat Action): Re-applies your last formatting change onto the next heading in one tap!',
      'Multi-Step Dropdown: Click tiny arrow beside QAT Undo icon to revert 10 edits together cleanly.',
    ],
    notes:
      'Here’s an underrated superpower of **`Ctrl + Y` ("Repeat Last Action")**: suppose you selected Heading 1 and changed its color to Intech Green + 14pt bold. Now scroll to the next heading, highlight it, and tap **`F4`** or **`Ctrl + Y`**—Word repeats the color/formatting action cleanly!',
    visual: {
      kind: 'word-ribbon',
      ribbonTab: 'Home',
      ribbonButtons: ['Undo (Ctrl+Z)', 'Redo / Repeat (Ctrl+Y)', 'Undo History Stack (Top-Left QAT)'],
      docTitle: 'Undo_Redo_Safety.docx — Word',
      docLayoutNote: 'Top-Left Quick Access Toolbar holds Undo History + Repeat Trigger',
      docLines: [
        'Action 1: Deleted Table by mistake -> Press Ctrl+Z -> Table restored!',
        'Action 2: Applied Bold + Intech Green to "Section 1" -> Select "Section 2" -> Press Ctrl+Y / F4 to repeat!',
      ],
      calloutBadges: [
        { num: '1', label: 'Instant Rescue (Ctrl+Z)', detail: 'Keep tapping Ctrl+Z until document returns safely to good state' },
        { num: '2', label: 'Save Warning', detail: 'Note: Undo stack clears if you close and reopen the document' },
      ],
      caption: 'Figure 2.13: Quick Access Toolbar Undo/Redo stack protecting work against accidental edits.',
    },
  },
  {
    code: '2.14',
    title: 'Clipboard Mastery: Cut (`Ctrl+X`), Copy (`Ctrl+C`), Paste (`Ctrl+V`) & Clipboard History',
    body: [
      'Reordering sections doesn’t require retyping sentences! **`Cut (Ctrl + X)`** removes selected text to relocate it elsewhere; **`Copy (Ctrl + C)`** leaves the original intact and places a duplicate in memory.',
      'Want to copy **three separate quotes** from a research doc before pasting them one by one? Click the tiny corner arrow inside `Home -> Clipboard` (or press **`Windows Key + V`**) to open Multi-Item Clipboard History!',
    ],
    bullets: [
      '`Ctrl + X` (Cut): Moves selected text, images, or table rows out to Clipboard.',
      '`Ctrl + C` (Copy): Duplicates selected item safely without deleting source.',
      '`Ctrl + V` (Paste): Inserts most recent Clipboard item at blinking cursor (`|`).',
      '`Win + V` (Windows Clipboard History): Pick from your last 20 copied snippets anytime!',
    ],
    notes:
      'Need to move just one word inside a sentence quickly without keyboard shortcuts? Highlight the word cleanly and **drag it with your mouse** straight to the new spot—a gray vertical drop-marker guides exact placement!',
    visual: {
      kind: 'word-ribbon',
      ribbonTab: 'Home',
      ribbonButtons: ['Cut (Ctrl+X)', 'Copy (Ctrl+C)', 'Paste (Ctrl+V)', 'Clipboard Task Pane (24 Items)', 'Win+V History'],
      docTitle: 'Clipboard_Relocation.docx — Word',
      docLayoutNote: 'Home -> Clipboard Group Corner Arrow Opens 24-Slot Clipboard Pane',
      docLines: [
        'CUT (Ctrl+X) -> Removes source paragraph & drops it neatly in new section.',
        'COPY (Ctrl+C) -> Clones company header cleanly across memos.',
        'CLIPBOARD PANE -> Click any of your last 24 copied phrases to re-paste cleanly!',
      ],
      calloutBadges: [
        { num: '1', label: 'Multi-Paste Efficiency', detail: 'Open Clipboard pane when collecting quotes from 4 reports' },
        { num: '2', label: 'Cut Doesn’t Vanish', detail: 'Ctrl+X holds text safely in Clipboard until pasted (Ctrl+V)' },
      ],
      caption: 'Figure 2.14: Word’s Home Clipboard group supporting multi-slot pasting and Win+V history.',
    },
  },
  {
    code: '2.15',
    title: 'Pasting Cleanly from Websites & Emails (`Keep Text Only` Paste Options)',
    body: [
      'Copied a paragraph from a website or ChatGPT/email and hit regular `Ctrl + V`—suddenly your white Word document turns gray-shaded with giant purple fonts? That happens because normal Paste brings hidden web HTML styles along!',
      'Right after pasting, click the tiny floating **`Ctrl` Clipboard Paste Options box** (or right-click before pasting) and pick **`Keep Text Only (A)`**!',
    ],
    bullets: [
      '`Keep Source Formatting (K)`: Preserves original web colors, links & font sizes (often messy!).',
      '`Merge Formatting (M)`: Keeps bold/italics while converting font & size to match your current paragraph.',
      '`Keep Text Only (A)`: Strips ALL web junk, dark backgrounds & giant fonts so text adapts 100% cleanly to your Word document!',
    ],
    notes:
      'You can even set **`Keep Text Only`** as Word’s permanent default for pasting from websites! Go to **`File -> Options -> Advanced -> Cut, copy, and paste -> Pasting from other programs -> Keep Text Only`**—and messy website paste formatting disappears forever!',
    visual: {
      kind: 'word-dialog',
      ribbonTab: 'Home',
      ribbonButtons: ['Paste Dropdown', 'Keep Source Formatting', 'Merge Formatting', 'Keep Text Only (A)'],
      docTitle: 'Clean_Web_Paste.docx — Word',
      dialogTitle: 'Paste Options (Ctrl) — Removing Web Background & Giant Fonts',
      dialogFields: [
        { label: 'Option 1: Keep Source (K)', value: 'Keeps gray web background & links' },
        { label: 'Option 2: Merge Formatting (M)', value: 'Matches doc font, keeps bold/italic' },
        { label: 'Option 3: Keep Text Only (A)', value: '100% Clean Text Adopting Your Font!', checked: true },
        { label: 'Permanent Pro Fix', value: 'File -> Options -> Advanced -> Default = Keep Text Only' },
      ],
      calloutBadges: [
        { num: '1', label: 'Keep Text Only (A)', detail: 'Strips gray highlights, giant web fonts & weird tables cleanly' },
        { num: '2', label: 'Right-Click -> A Icon', detail: 'Fastest clean paste directly from mouse context menu' },
      ],
      caption: 'Figure 2.15: Choosing Keep Text Only (A) to eliminate imported web backgrounds and broken styles.',
    },
  },
  {
    code: '2.16',
    title: 'Fast Long-Document Navigation (`Ctrl+Home`, `Ctrl+End`, `Ctrl+F` Find)',
    body: [
      'Scrolling page-by-page through a 35-page manual wastes valuable time. Keyboard document jumps take you cleanly across dozens of pages instantaneously.',
      'Press **`Ctrl + F` (Find)** to open the left-hand **Navigation Sidebar**, type any keyword, and click instant highlighted search matches across the entire file!',
    ],
    bullets: [
      '`Ctrl + Home`: Teleports straight to Line 1 of Page 1.',
      '`Ctrl + End`: Teleports straight to the very end of the final page.',
      '`Ctrl + G` (Go To): Type `14` -> Enter to jump directly to **Page 14**!',
      '`Ctrl + F` (Find): Highlights every occurrence yellow and shows snippet previews on the left panel.',
    ],
    notes:
      'Always use **`Ctrl + F`** before submitting a draft whenever you’re unsure whether a client’s name or project code was misspelled anywhere across 40 pages—Word scans all 40 pages in 0.05 seconds!',
    visual: {
      kind: 'word-dialog',
      ribbonTab: 'Home',
      ribbonButtons: ['Find (Ctrl+F)', 'Go To Page (Ctrl+G)', 'Navigation Pane Results'],
      docTitle: 'Long_Report_Search.docx — Word',
      dialogTitle: 'Navigation Search (Ctrl + F) & Quick Page Jumps',
      dialogFields: [
        { label: 'Search Phrase (Ctrl + F)', value: '"Plateau State"  (Found 14 matches)' },
        { label: 'Jump to Top of File', value: 'Ctrl + Home (Page 1, Line 1)' },
        { label: 'Jump to End of File', value: 'Ctrl + End (Bottom of last page)' },
        { label: 'Jump to Exact Page (Ctrl + G)', value: 'Go to Page #14 instantly', checked: true },
      ],
      calloutBadges: [
        { num: '1', label: 'Instant Yellow Highlights', detail: 'Ctrl+F reveals every occurrence context in left pane' },
        { num: '2', label: 'Ctrl+G Page Hop', detail: 'Skips mouse-wheel scrolling across long policy manuals' },
      ],
      caption: 'Figure 2.16: Rapid searching and page-jumping controls inside multi-page Word files.',
    },
  },
  {
    code: '2.17',
    title: 'Find & Replace (`Ctrl+H`): Bulk Corrections, Whole Words & Formatting Swaps',
    body: [
      'Need to update `"2024"` to `"2025"` across a 60-page handbook—or fix `"Mr. Ade"` to `"Dr. Ade"` in 48 places without missing one? Press **`Ctrl + H` (Find & Replace)**!',
      'Be smart before clicking **`Replace All`**: click **`More >>`** -> check **`Find whole words only`** if replacing short words like `"cat"` so `"education"` doesn’t become `"edudogion"`!',
    ],
    bullets: [
      '`Replace` vs `Replace All`: Test 1–2 matches with `Find Next -> Replace` before running `Replace All`.',
      'Clean Double Spaces Shortcut: Find `"  "` (2 spaces) -> Replace with `" "` (1 space) until `0 replacements` remain!',
      'Remove Empty Double Paragraphs: Click `More >> Special -> Paragraph Mark (^p)` -> Replace `^p^p` with `^p` cleanly!',
    ],
    notes:
      'Think twice before running bare **`Replace All`** on short words! Replacing `"in"` with `"at"` without checking **`Find whole words only`** ruins `"within"` -> `"withat"` and `"print"` -> `"prat"`. Always test the first swap carefully or check `Find whole words only`!',
    visual: {
      kind: 'word-dialog',
      ribbonTab: 'Home',
      ribbonButtons: ['Replace (Ctrl+H)', 'Match Case', 'Find Whole Words Only', 'Special -> ^p'],
      docTitle: 'Annual_Policy_Handbook.docx — Word',
      dialogTitle: 'Find and Replace (Ctrl + H)',
      dialogFields: [
        { label: 'Find what:', value: '2024 Academic Calendar' },
        { label: 'Replace with:', value: '2025 Academic Calendar' },
        { label: 'Find whole words only', value: 'Enabled (Prevents partial-word bugs)', checked: true },
        { label: 'Double-Space Cleaner Tip', value: 'Find "  " -> Replace " " -> Replace All' },
      ],
      calloutBadges: [
        { num: '1', label: 'Safer Bulk Edits', detail: 'Always test Find Next once before clicking Replace All' },
        { num: '2', label: '^p Paragraph Cleaner', detail: 'Strip accidental blank lines across whole imported essays cleanly' },
      ],
      caption: 'Figure 2.17: Using Find & Replace (Ctrl+H) safely with Whole Words validation.',
    },
  },
  {
    code: '2.18',
    title: 'Readable Fonts & Size Hierarchy (`Aptos`, `Calibri`, `Times New Roman`)',
    body: [
      'Font choice communicates tone immediately before someone reads a single sentence. Select clean modern sans-serif fonts (**`Aptos`**, **`Calibri`**, **`Arial`**, **`Segoe UI`**) for corporate reports, CVs, and manuals, or classic serif (**`Times New Roman`**, **`Georgia`**) for legal briefs and academic theses.',
      'Maintain a clear two-level size hierarchy: **Body Text `11pt`–`12pt`**, **Section Headings `14pt`–`16pt`**, and **Document Title `20pt`–`24pt`**.',
    ],
    bullets: [
      'Two-Font Rule: Stick to **one or maximum two fonts** per document—never mix four noisy display fonts on one page!',
      'Avoid Decorative Script Fonts: Fonts like Comic Sans, Brush Script, or Curlz look unprofessional on official workplace documents.',
      'Set Default Font Permanently: `Home -> Font Launcher (↘) -> Pick Font & Size -> Set As Default` saves your clinic/company standard!',
    ],
    notes:
      'Notice how classic university guidelines specify **`Times New Roman, 12pt`**, while corporate recruiters strongly prefer clean modern **`Calibri 11pt`** or **`Arial 10.5pt–11pt`** because crisp sans-serif text scans faster both on screens and printed paper.',
    visual: {
      kind: 'word-page',
      ribbonTab: 'Home',
      ribbonButtons: ['Font: Calibri / Aptos', 'Size: 11 pt Body', '16 pt Headings', 'Font Color'],
      docTitle: 'Typography_Hierarchy_Sample.docx — Word',
      docLayoutNote: 'Max 2 Fonts Per Doc · Title (22pt) -> Heading (14pt) -> Body (11pt)',
      docLines: [
        'ANNUAL OPERATIONS REVIEW (22pt Bold Heading)',
        '1. Regional Branch Growth (14pt Bold Subheading)',
        'Consistent 11pt body text makes dense operational summaries calm and effortless to read across both A4 paper and laptop monitors.',
      ],
      calloutBadges: [
        { num: '1', label: '3-Tier Size Scale', detail: '22pt Title · 14pt Headings · 11pt Body establishes clear hierarchy' },
        { num: '2', label: 'Limit Font Variety', detail: 'Never mix 3+ distracting typefaces inside one letter or CV' },
      ],
      caption: 'Figure 2.18: Clean corporate typography pairing clear heading scales with calm 11pt body copy.',
    },
  },
  {
    code: '2.19',
    title: 'Character Emphasis: Bold (`Ctrl+B`), Italic (`Ctrl+I`), Underline (`Ctrl+U`) & Highlight',
    body: [
      'Formatting draws a busy reader’s eyes to key numbers, dates, and action deadlines. Apply emphasis selectively—if an entire paragraph is bold and underlined, **nothing stands out**!',
      'Keep **Underline (`Ctrl + U`)** reserved sparingly (websites use underlines for hyperlinks, so excessive underlining in digital PDFs looks confusing!). Prefer **Bold** or subtle **Font Color** instead.',
    ],
    bullets: [
      '`Ctrl + B` (Bold): Ideal for headings, key deliverables, totals, and warning keywords.',
      '`Ctrl + I` (Italic): Ideal for book/report titles, emphasis words, foreign terms, and figure captions.',
      '`Ctrl + U` (Underline): Use lightly on paper forms or signature lines—avoid underlining long paragraphs.',
      'Text Highlight Color: Marks review items yellow on internal drafts (clear before client PDF export!).',
    ],
    notes:
      'Remember the rule **"Less Is Stronger"**: bold only the 3–5 word key takeaway inside a long bullet point (`Deadline: Friday 4:00 PM`) rather than bolding the entire 3-sentence paragraph.',
    visual: {
      kind: 'word-ribbon',
      ribbonTab: 'Home',
      ribbonButtons: ['B (Ctrl+B)', 'I (Ctrl+I)', 'U (Ctrl+U)', 'ab Text Highlight', 'A Font Color'],
      docTitle: 'Emphasis_Best_Practices.docx — Word',
      docLayoutNote: 'Home -> Font Group Keyboard Shortcuts',
      docLines: [
        'BOLD (Ctrl+B): Use for section titles, deadlines, and key total amounts.',
        'ITALIC (Ctrl+I): Use cleanly for publication names, captions, and gentle emphasis.',
        'UNDERLINE (Ctrl+U): Keep sparse—readers expect blue underlines to be clickable links!',
      ],
      calloutBadges: [
        { num: '1', label: 'Ctrl+B / Ctrl+I / Ctrl+U', detail: 'Toggle on or off cleanly while typing or after selecting text' },
        { num: '2', label: 'Reserve Color', detail: 'Use 1 dark brand green/navy accent rather than rainbow text' },
      ],
      caption: 'Figure 2.19: Font Group emphasis shortcuts and clean visual restraint rules.',
    },
  },
  {
    code: '2.20',
    title: 'Subscript (`H₂O`), Superscript (`m² / 1st`) & Clear All Formatting',
    body: [
      'Typing science papers, land measurements (`500 m²`), footnotes (`1st`, `21st`), or math exponents requires lowering or lifting characters cleanly—using **Subscript** and **Superscript** in `Home -> Font`!',
      'And when pasted text looks completely broken with mixed fonts, click **`Clear All Formatting`** (the "A with pink/green eraser" icon, **`Ctrl + Spacebar`**) to reset text straight back to clean defaults in one click!',
    ],
    bullets: [
      'Subscript (`Ctrl + =`): Drops characters cleanly below the baseline—`H₂O`, `CO₂`, `log₁₀`.',
      'Superscript (`Ctrl + Shift + +`): Lifts characters above the baseline—`1st`, `2nd`, `10²`, `x³`, `450 m²`.',
      'Clear All Formatting (`Ctrl + Spacebar`): Strips all messy fonts, bolding, sizes & colors cleanly without deleting words!',
    ],
    notes:
      'Note how Word helps with ordinals automatically: when you type **`1st`** followed by Spacebar, Word auto-superscripts `"st"` (`1ˢᵗ`). If you need subscript/superscript mid-word (`H2O`), highlight ONLY the `2` and tap **`Ctrl + =`**!',
    visual: {
      kind: 'word-ribbon',
      ribbonTab: 'Home',
      ribbonButtons: ['x₂ Subscript (Ctrl+=)', 'x² Superscript (Ctrl+Shift++)', 'A🧹 Clear All Formatting'],
      docTitle: 'Scientific_&_Cleanup_Tools.docx — Word',
      docLayoutNote: 'Select ONLY the digit to lower/raise (e.g., highlight "2" inside H2O)',
      docLines: [
        'Chemistry Formula: Water (H₂O) & Carbon Dioxide (CO₂) using Subscript (Ctrl + =).',
        'Property Measurement: Land Plot Area = 650 m² | Date: 21ˢᵗ May using Superscript.',
        'Messy Paste Rescue: Highlight garbled paragraph -> click Clear All Formatting (Ctrl+Spacebar)!',
      ],
      calloutBadges: [
        { num: '1', label: 'Toggle Off After Digit', detail: 'Press shortcut again after typing H2 so "O" stays normal height' },
        { num: '2', label: 'Reset Broken Formatting', detail: 'Clear All Formatting wipes hidden font bugs instantly' },
      ],
      caption: 'Figure 2.20: Applying Subscript, Superscript, and Clear All Formatting tools.',
    },
  },
  {
    code: '2.21',
    title: 'Change Case (`Shift + F3`): Fixing Accidental CAPS LOCK Without Retyping',
    body: [
      'Looked up at your monitor only to discover **`CAPS LOCK`** was on for an entire paragraph (`THIS SECTION COVERS...`)? **Never delete and retype it!**',
      'Highlight the text and press **`Shift + F3`** repeatedly (or click `Home -> Aa Change Case`) to cycle instantly through **`UPPERCASE`**, **`lowercase`**, and **`Capitalize Each Word`** / **`Sentence case`**!',
    ],
    bullets: [
      '`Sentence case`: Capitalizes only the first letter after each period cleanly.',
      '`lowercase`: Turns shouted headers completely lowercase.',
      '`UPPERCASE`: Ideal for letterheads, banner headings, and short labels.',
      '`Capitalize Each Word`: Great for Document Titles, Names, and Street Addresses (`Jos Plateau State`).',
    ],
    notes:
      'Watch one minor quirk with **`Sentence case`**: it converts acronyms like `NNPC` or `IT` into `Nnpc` or `It`, so quickly verify acronyms after running `Sentence case` across long paragraphs!',
    visual: {
      kind: 'word-ribbon',
      ribbonTab: 'Home',
      ribbonButtons: ['Aa Change Case (Shift+F3)', 'Sentence case.', 'lowercase', 'UPPERCASE', 'Capitalize Each Word'],
      docTitle: 'Case_Converter_Tool.docx — Word',
      docLayoutNote: 'Select Text -> Press Shift + F3 to cycle Sentence / UPPER / lower case instantly',
      docLines: [
        'Accidental Caps: ANNUAL REPORT OVERVIEW FOR LAGOS BRANCH',
        '1st Tap (Shift+F3): annual report overview for lagos branch',
        '2nd Tap (Shift+F3): Annual Report Overview For Lagos Branch (Fixed in 1 Second!)',
      ],
      calloutBadges: [
        { num: '1', label: 'Zero Retyping Required', detail: 'Fixes accidental Caps Lock across 10 pages in 2 keystrokes' },
        { num: '2', label: 'Aa Toolbar Menu', detail: 'Gives all 5 options including tOGGLE cASE in one dropdown' },
      ],
      caption: 'Figure 2.21: Instant capitalization switching via Word’s Change Case (Shift+F3) command.',
    },
  },
  {
    code: '2.22',
    title: 'Format Painter (`Home -> Clipboard`): Clone Exact Styling Across Headings in 1 Click',
    body: [
      'Styled `"Section 1: Overview"` nicely in **14pt Bold Intech Green**, and now you have nine more section titles that need the exact same style? Use the **Format Painter** paintbrush icon!',
      'Click inside your styled heading -> click **`Format Painter` ONCE** to paint ONE target heading; **DOUBLE-CLICK `Format Painter`** to keep the brush locked on across **10 headings in a row**!',
    ],
    bullets: [
      'Single-Click Brush: Paints formatting once and turns off automatically.',
      'Double-Click Brush: Locks Format Painter ON until you press **`Esc`** or click the brush button again!',
      'Keyboard Equivalent: Highlight source -> **`Ctrl + Shift + C`** (Copy Format) -> highlight destination -> **`Ctrl + Shift + V`** (Paste Format)!',
    ],
    notes:
      'Memorize **`Ctrl + Shift + C`** / **`Ctrl + Shift + V`** (Copy & Paste Formatting)! Unlike regular Copy/Paste (which copies words), adding **`Shift`** copies ONLY the font, size, color, and alignment—making multi-page styling super fast without touching the mouse.',
    visual: {
      kind: 'word-ribbon',
      ribbonTab: 'Home',
      ribbonButtons: ['🖌 Format Painter (1x Click)', '🖌 Double-Click = Multi-Apply', 'Ctrl+Shift+C / V'],
      docTitle: 'Format_Painter_Demo.docx — Word',
      docLayoutNote: 'Double-Click Paintbrush -> Swipe across 10 headings -> Press Esc to stop',
      docLines: [
        '1. EXECUTIVE SUMMARY  [Source: 14pt Bold Green -> Click inside & Double-Click Format Painter]',
        '2. FINANCIAL FORECAST  [Swiped with active brush -> Instantly turns 14pt Bold Green!]',
        '3. STAFF TIMELINE  [Swiped with active brush -> Instantly turns 14pt Bold Green!]',
      ],
      calloutBadges: [
        { num: '1', label: 'Cursor Changes to Brush', detail: 'Little paintbrush icon beside I-beam means Painter is active' },
        { num: '2', label: 'Esc Cancels Lock', detail: 'Hit Esc after painting final heading so body text stays untouched' },
      ],
      caption: 'Figure 2.22: Cloning multi-attribute heading styling rapidly using locked Format Painter.',
    },
  },
  {
    code: '2.23',
    title: 'Paragraph Alignment (`Left`, `Center`, `Right` & `Justify`)',
    body: [
      'Paragraph alignment dictates how lines anchor between your left and right margins. Notice you do NOT even need to select the whole paragraph—just **click anywhere inside a paragraph** and tap its alignment icon!',
      'Know when each alignment fits best so reports never look haphazardly centered.',
    ],
    bullets: [
      'Left Align (`Ctrl + L`): Best for letters, CVs, narrow columns & normal reading (easy natural left edge for eyes!).',
      'Center Align (`Ctrl + E`): Strictly for Titles, Cover Pages, Quotes & Headings—NEVER center entire 8-line body paragraphs!',
      'Right Align (`Ctrl + R`): Great for letterhead Dates, Reference numbers, and right-aligned number columns inside tables.',
      'Justify (`Ctrl + J`): Aligns both left AND right margins flush like books/newspapers—ideal for wide formal dissertations & contracts!',
    ],
    notes:
      'Watch out for **`Justify (Ctrl + J)`** inside narrow 2-column newsletters or short mobile lines: forcing short 4-word lines to touch both walls creates ugly wide **"rivers of white space"** between words! Use Left Align in narrow columns and reserve Justify strictly for full-width pages.',
    visual: {
      kind: 'word-page',
      ribbonTab: 'Home',
      ribbonButtons: ['Left (Ctrl+L)', 'Center (Ctrl+E)', 'Right (Ctrl+R)', 'Justify (Ctrl+J)'],
      docTitle: 'Business_Letter_Alignment.docx — Word',
      docAlignment: 'justify',
      docLayoutNote: 'Title: Center (Ctrl+E)  |  Date: Right (Ctrl+R)  |  Body: Left or Justify',
      docLines: [
        'OFFICIAL SERVICE PROPOSAL  [Center: Ctrl+E]',
        'Ref: IDA/2025/041 · 15th May 2025  [Right: Ctrl+R]',
        'Body Paragraphs use Left (Ctrl+L) or crisp Justified (Ctrl+J) margins so both left and right text edges look clean, balanced, and structured across full A4 pages.',
      ],
      calloutBadges: [
        { num: '1', label: 'Paragraph-Level Action', detail: 'Applies cleanly to the entire active paragraph without highlighting' },
        { num: '2', label: 'Why Ctrl+E = Center', detail: 'Ctrl+C is reserved for Copy, so Word uses E ("Even") for Center!' },
      ],
      caption: 'Figure 2.23: Choosing Left, Center, Right, and Justified alignment appropriately in a business letter.',
    },
  },
  {
    code: '2.24',
    title: 'Line Spacing (`1.15`, `1.5`, `2.0`) & Paragraph Spacing Before/After',
    body: [
      'Pressed **`Enter` twice** after every paragraph to add breathing room? That breaks layout whenever a page break moves! Instead, let Word add automatic **Spacing After Paragraph (`6pt` or `8pt`)** via `Layout -> Spacing` or `Home -> Line and Paragraph Spacing`.',
      'Understand the two separate spacing dials: **Line Spacing** controls vertical air *between lines inside the same paragraph*; **Space After** controls the gap *between separate paragraphs*!',
    ],
    bullets: [
      '`1.15` Line Spacing + `8pt` After: Word’s clean modern business default—airy without wasting paper.',
      '`1.5` Line Spacing: Popular crisp readability standard for management proposals and training manuals.',
      '`Double (2.0)`: Mandatory standard for many academic essays & manuscripts needing handwritten grading notes.',
      'Keyboard Shortcuts: `Ctrl + 1` (Single 1.0), `Ctrl + 5` (1.5 spacing), `Ctrl + 2` (Double 2.0 spacing)!',
    ],
    notes:
      'When making a compact **1-page CV** and notice unwanted giant empty space below bullet points, highlight the whole document (`Ctrl + A`) -> click `Home -> Line Spacing -> Remove Space After Paragraph` (or shrink `After` from `8pt` to `2pt–4pt`)—instantly pulling stray lines back onto Page 1!',
    visual: {
      kind: 'word-dialog',
      ribbonTab: 'Layout',
      ribbonButtons: ['Line Spacing (Ctrl+5 = 1.5)', 'Space Before (0 pt)', 'Space After (8 pt)', 'Don’t add space same style'],
      docTitle: 'Paragraph_Spacing_Setup.docx — Word',
      dialogTitle: 'Paragraph Dialog -> Indents and Spacing',
      dialogFields: [
        { label: 'Spacing -> Before:', value: '0 pt  (or 12 pt above headings)' },
        { label: 'Spacing -> After:', value: '8 pt  (Replaces empty Enter lines!)', checked: true },
        { label: 'Line spacing:', value: 'Multiple at 1.15  (or 1.5 Lines)' },
        { label: 'Same-style list option:', value: 'Checked for tight compact bullet lists', checked: true },
      ],
      calloutBadges: [
        { num: '1', label: 'No Empty Enter Lines', detail: 'Space After adds precise 6–8pt gap automatically on Enter' },
        { num: '2', label: 'Ctrl+1 / Ctrl+5 / Ctrl+2', detail: 'Switch line heights instantaneously without menus' },
      ],
      caption: 'Figure 2.24: Configuring Paragraph Space After and Line Spacing for airy readable layouts.',
    },
  },
  {
    code: '2.25',
    title: 'Mastering Ruler Indents: `First-Line`, `Hanging Indent` & Left/Right Handles',
    body: [
      'Look closely at the left side of your top **Horizontal Ruler** (`View -> Ruler`): you’ll see an hourglass stack made of **three tiny shapes**: Top Triangle (`First-Line Indent`), Bottom Triangle (`Hanging Indent`), and Bottom Square (`Left Indent` moving both together!).',
      'Dragging **`Hanging Indent`** keeps the first line anchored at the left margin (`0"`) while shifting lines 2, 3, and 4 cleanly inward (`0.5"`)—the secret behind crisp Bibliographies, APA References, and numbered policy clauses!',
    ],
    bullets: [
      'First-Line Indent (`Ctrl + Tab` or Top Triangle): Indents ONLY line 1 of an essay/story paragraph cleanly (`0.5"`).',
      'Hanging Indent (`Ctrl + T`! Note: NOT Ctrl+T like Excel!): Pulls line 1 left and indents wrapped continuation lines cleanly.',
      'Increase / Decrease Whole Indent (`Ctrl + M` / `Ctrl + Shift + M`): Shifts entire paragraph inward like a clean block quote.',
    ],
    notes:
      'Never press `Enter` + `Spacebar` 5 times to line up wrapped reference lines (`Okafor, 2024...`)! Any edit upstream ruins it immediately. Click the bibliography paragraph and press **`Ctrl + T` (Hanging Indent)** once—every continuation line snaps cleanly under `0.5"` forever!',
    visual: {
      kind: 'word-page',
      ribbonTab: 'Home',
      ribbonButtons: ['Top ▲ First-Line Indent', 'Bottom ▼ Hanging Indent (Ctrl+T)', 'Box ■ Whole Left Indent'],
      docTitle: 'Ruler_Indents_Guide.docx — Word',
      docLayoutNote: 'Ruler Markers:  ▼ First-Line  |  ▲ Hanging Indent  |  ■ Left Indent',
      docLines: [
        'FIRST-LINE INDENT (Esssays/Novels):',
        '     Only this very first line begins half an inch inward while line two returns cleanly all the way back to the left margin.',
        'HANGING INDENT (References / APA / Clauses):',
        'Adeyemi, T. (2025). Practical Spreadsheet Governance in Nigerian SMEs.',
        '     Intech Press: Second and third lines tuck neatly inward 0.5 inches!',
      ],
      calloutBadges: [
        { num: '1', label: 'Ctrl + T = Hanging', detail: 'In Word, Ctrl+T applies Hanging Indent automatically' },
        { num: '2', label: 'Grab Exact Shape', detail: 'Drag bottom rectangle (■) carefully when moving whole indent' },
      ],
      caption: 'Figure 2.25: Contrasting First-Line Indents vs Hanging Indents controlled via Ruler triangles.',
    },
  },
  {
    code: '2.26',
    title: 'Precision Alignment Using `Tab Stops` & `Dot Leaders (......)` (Never Spacebar!)',
    body: [
      'Trying to line up two columns (`Course Name` on the left, `₦45,000` flush right) using 30 spacebar taps ALWAYS ends crooked because `"i"` is narrower than `"W"`!',
      'Professional typists use **Tab Stops**: click the tiny **Tab Alignment L-selector** at the far top-left corner of the Ruler, pick **`Right Tab (˩)`**, click at **`6.2"`** on the Ruler, press `Tab` once, and watch every Naira price snap razor-sharp straight down the right edge!',
    ],
    bullets: [
      'Left Tab (`∟`): Aligns text from the left edge onward.',
      'Right Tab (`˩`): Snaps prices, page numbers, or dates flush against the right edge cleanly.',
      'Decimal Tab (`⊥.`): Aligns mixed decimals (`₦1,250.50` / `₦85.00`) strictly by their decimal dot!',
      'Dot Leaders (`Home -> Paragraph Launcher -> Tabs...`): Fills empty tab gap automatically with crisp `.......` lines for Price Menus & Forms!',
    ],
    notes:
      'Think of every invoice, wedding program, or restaurant menu with clean dots (`Jollof Rice ............... ₦4,500`): NEVER type 30 periods by hand! Double-click your Right Tab stop on the Ruler, select **`Leader: 2 .....`**, hit **Set -> OK**, and one tap of the **`Tab`** key draws perfectly aligned dots automatically!',
    visual: {
      kind: 'word-page',
      ribbonTab: 'Home',
      ribbonButtons: ['Right Tab Stop (˩ @ 6")', 'Decimal Tab (⊥.)', 'Tab Leader: 2 .....'],
      docTitle: 'Tab_Stops_&_Dot_Leaders.docx — Word',
      docLayoutNote: 'Left Text  +  1 Tab Key (→)  +  Right Tab Stop w/ Dot Leader (.....)',
      docLines: [
        'EXCEL MASTERY & DATA ANALYTICS ............................. ₦45,000.00',
        'MS-OFFICE PRODUCTIVITY SUITE ............................... ₦35,000.00',
        'CYBERSECURITY FUNDAMENTALS ................................. ₦55,000.00',
        'RESPONSIVE WEB DESIGN STUDIO ............................... ₦50,000.00',
      ],
      calloutBadges: [
        { num: '1', label: 'Razor-Sharp Right Edge', detail: 'Every price aligns cleanly to the millimeter using 1 Tab press' },
        { num: '2', label: 'Zero Manual Periods', detail: 'Dot Leader setting expands/shrinks dots automatically if titles change' },
      ],
      caption: 'Figure 2.26: Perfectly aligned pricing schedule built with Right Tab Stops and Dot Leaders.',
    },
  },
  {
    code: '2.27',
    title: 'Bulleted, Numbered & Multi-Level Outlines (`Tab` & `Shift+Tab`)',
    body: [
      'Walls of prose exhaust readers. Use **Bullets** (`•`) whenever order doesn’t matter (features, ingredients, skills), and **Numbers** (`1, 2, 3`) whenever sequence or rank matters (step-by-step SOPs, numbered exam clauses)!',
      'Typing **`*` + Space** or **`1.` + Space** starts lists automatically. Need sub-items (`1a`, `1b` or nested circles) underneath item 1? Press **`Tab`** at the start of the bullet line to indent one level deeper, and **`Shift + Tab`** to promote back up!',
    ],
    bullets: [
      'Pause Bullets Inside a Step (`Shift + Enter`): Adds an un-bulleted explanation line right beneath step `2.` without jumping to `3.`!',
      'Restart / Continue Numbering: Right-click `1.` on a second list -> choose `Continue Numbering` or `Restart at 1`.',
      'Custom Multi-Level Legal Style (`1.`, `1.1`, `1.1.1`): Pick `Home -> Multilevel List -> 1 / 1.1 / 1.1.1` for policy manuals!',
    ],
    notes:
      'Pro tip for SOP writers: when Step 2 needs a quick warning note underneath without counting as Step 3, hold **`Shift` + `Enter`** instead of bare `Enter`, or press **`Backspace`** once to strip the `3.` cleanly while keeping indentation aligned!',
    visual: {
      kind: 'word-page',
      ribbonTab: 'Home',
      ribbonButtons: ['Bullets (Ctrl+Shift+L)', 'Numbering (1. 2. 3.)', 'Multilevel List (1.1)', 'Tab = Demote / Shift+Tab = Promote'],
      docTitle: 'Multi_Level_Outline.docx — Word',
      docLayoutNote: 'Press Tab at start of item to nest sub-level; press Shift+Tab to step back left',
      docLines: [
        '1. Staff Onboarding Checklist',
        '     1.1 Collect Laptop & Office Access Badge',
        '     1.2 Configure Company Email & 2FA Verification',
        '2. First-Week Intech Digital Academy Modules',
        '     • Complete Microsoft Word & Excel Diagnostic Sets',
      ],
      calloutBadges: [
        { num: '1', label: 'Bullets vs Numbers', detail: 'Numbers = strict order/steps; Bullets = unordered collections' },
        { num: '2', label: 'Tab / Shift+Tab', detail: 'Switches outline depth instantaneously without dragging rulers' },
      ],
      caption: 'Figure 2.27: Structured multi-level numbered list nesting sub-steps cleanly with Tab.',
    },
  },
  {
    code: '2.28',
    title: 'Paragraph Borders, Background Shading & Notice Callout Boxes',
    body: [
      'Want an important policy notice or executive takeaway box to stand out calmly—without drawing clumsy floating rectangle shapes that slide around when text moves? Apply **Paragraph Borders & Shading** directly to the paragraph itself!',
      'Highlight your notice paragraph -> open `Home -> Borders dropdown -> Borders and Shading` -> choose **Box**, pick an **Intech Green (`1.5 pt`) border**, add subtle **Shading (`#E8F5E9`)**, and move seamlessly with the text forever!',
    ],
    bullets: [
      'Horizontal Section Divider Line: Type `---` (three hyphens) and press `Enter`—Word draws a crisp full-width divider line automatically!',
      'Callout Box Over Floating Shape: Paragraph borders flow cleanly across page edits and never overlap body sentences!',
      'Inner Padding (`Options...`): Inside Borders & Shading, set `Top/Bottom/Left/Right` padding to `6pt–8pt` so text breathes inside the box.',
    ],
    notes:
      'Because Paragraph Borders live **inside the text stream**, adding two lines above your callout box shifts the entire green callout box down smoothly with zero layout cleanup—whereas floating `Insert -> Shape` rectangles frequently get stranded behind paragraphs!',
    visual: {
      kind: 'word-page',
      ribbonTab: 'Home',
      ribbonButtons: ['Borders -> Borders and Shading', 'Box Outline (1.5pt)', 'Fill Shading (#E8F5E9)', 'Internal Padding 6pt'],
      docTitle: 'Callout_Notice_Design.docx — Word',
      docLayoutNote: 'Paragraph Box Border + Light Green Shading flows smoothly inside normal text',
      docLines: [
        '[GREEN BORDERED NOTICE BOX — PADDING 8pt]: IMPORTANT DEADLINE — Submit signed onboarding forms before 4:00 PM Friday via HR Portal.',
        'Paragraph text below continues seamlessly—if lines get added above, the bordered notice moves cleanly without drifting off alignment.',
      ],
      calloutBadges: [
        { num: '1', label: 'Flows With Document', detail: 'Never detaches or covers adjacent lines like loose shapes' },
        { num: '2', label: 'Quick Divider Trick', detail: 'Type --- + Enter for crisp full-margin horizontal divider rule' },
      ],
      caption: 'Figure 2.28: Inline Paragraph Borders & Shading creating clean, reflow-safe executive callouts.',
    },
  },
  {
    code: '2.29',
    title: 'Pagination Guardrails: `Keep with Next`, `Keep Lines Together` & `Widow/Orphan Control`',
    body: [
      'Ever noticed an ugly orphaned **Heading 1** sitting all alone at the very bottom line of Page 3 while its actual paragraph starts over at the top of Page 4? Never insert random empty `Enter` lines to push it—because future edits will shift that gap into mid-page!',
      'Open **`Paragraph Launcher (↘) -> Line and Page Breaks`** and check **`Keep with next`** on ALL heading styles so every heading moves cleanly together with its first paragraph!',
    ],
    bullets: [
      '`Widow/Orphan control` (Keep Checked): Stops single orphan lines from sitting isolated at top/bottom of pages.',
      '`Keep with next`: Forces every Heading (`Section 2`) to stay attached to the opening paragraph right underneath it!',
      '`Keep lines together`: Ensures short signatures or 4-line address blocks NEVER split awkwardly across two pages!',
      '`Page break before`: Starts major Chapter Headings cleanly on a fresh top page automatically!',
    ],
    notes:
      'Think about how **Keep with next** saves hours during revisions: if someone edits Page 1 and pushes your document down 4 lines, headings configured with `Keep with next` automatically jump gracefully onto the next page *holding hands* with their opening paragraph!',
    visual: {
      kind: 'word-dialog',
      ribbonTab: 'Home',
      ribbonButtons: ['Paragraph Launcher (↘)', 'Line and Page Breaks Tab', 'Keep with Next ✓'],
      docTitle: 'Smart_Pagination_Rules.docx — Word',
      dialogTitle: 'Paragraph -> Line and Page Breaks',
      dialogFields: [
        { label: 'Widow/Orphan control', value: 'Blocks lone 1-line splits at page edges', checked: true },
        { label: 'Keep with next (For Headings!)', value: 'Locks Heading onto next paragraph', checked: true },
        { label: 'Keep lines together', value: 'Prevents splitting signature block across pages', checked: true },
        { label: 'Page break before (Chapters)', value: 'Auto-starts Chapter 2 on clean fresh page', checked: false },
      ],
      calloutBadges: [
        { num: '1', label: 'Never Press Blank Enters', detail: 'Enters break when upstream edits shift page lengths' },
        { num: '2', label: 'Built Into Heading Styles', detail: 'Heading 1 & 2 turn Keep with Next on by default!' },
      ],
      caption: 'Figure 2.29: Line and Page Breaks pagination settings preventing orphaned headings at page bottoms.',
    },
  },
  {
    code: '2.30',
    title: 'Using Built-In `Styles` (`Heading 1`, `Heading 2`, `Normal`) — Word’s Secret Superpower',
    body: [
      'Most self-taught Word users manually highlight headings and click **Bold + 16pt + Green** one by one. That looks okay on 2 pages—until a 25-page report needs a **Table of Contents**, **Navigation Outline**, or global color tweak!',
      'Always tag section titles using **`Home -> Styles -> Heading 1`** and sub-sections with **`Heading 2`**. Styles unlock Word’s Navigation Pane, automatic Table of Contents, and 1-click rebranding!',
    ],
    bullets: [
      'Shortcuts: `Ctrl + Alt + 1` (`Heading 1`), `Ctrl + Alt + 2` (`Heading 2`), `Ctrl + Shift + N` (`Normal` body)!',
      'Don’t Like Default Blue `Heading 1`?: Style ONE heading cleanly (`16pt Bold Intech Green`), right-click `Heading 1` in Ribbon -> **`Update Heading 1 to Match Selection`**!',
      'Consistent Cleanliness: Guarantees every chapter across 50 pages shares identical spacing and typography.',
    ],
    notes:
      'Learning **`Update Heading 1 to Match Selection`** completely changes how fast you write long documents! Format just ONE heading the exact size, font, green color, and `Keep with next` you want, right-click `Heading 1`, and click `Update Heading 1 to Match Selection`—every heading in the entire 50-page report updates in 0.2 seconds!',
    visual: {
      kind: 'word-ribbon',
      ribbonTab: 'Home',
      ribbonButtons: ['Normal (Ctrl+Shift+N)', 'Heading 1 (Ctrl+Alt+1)', 'Heading 2 (Ctrl+Alt+2)', 'Update Heading 1 to Match Selection'],
      docTitle: 'Styles_Engine_Workflow.docx — Word',
      docLayoutNote: 'Tag Headings with Styles -> Unlocks Navigation Pane + Auto Table of Contents',
      docLines: [
        '1. CHAPTER ONE: DIGITAL OPERATIONS  [Tagged: Heading 1]',
        '1.1 Weekly Reporting Standards  [Tagged: Heading 2]',
        'Every body paragraph stays cleanly tagged "Normal" so global spacing edits take one single click.',
      ],
      calloutBadges: [
        { num: '1', label: 'Ctrl+Alt+1 / 2 / 3', detail: 'Tag Headings cleanly straight from your keyboard' },
        { num: '2', label: 'No Styles = No Auto TOC', detail: 'Table of Contents relies 100% on Heading 1/2/3 tags' },
      ],
      caption: 'Figure 2.30: Applying Home Styles (Heading 1, Heading 2, Normal) for global consistency and TOC generation.',
    },
  },
  {
    code: '2.31',
    title: 'Document `Design` Tab: Coordinated Themes, Brand Color Palettes & Style Sets',
    body: [
      'Once your document uses real **Styles** (`Heading 1`, `Heading 2`, `Title`), open the **`Design`** tab to restyle an entire 40-page proposal cleanly in seconds!',
      'Click **`Design -> Colors`** to switch the whole report from default blue into an executive **Green** or **Slate** palette—or test crisp **Style Sets** (Minimalist, Black & White Numbered, Shaded) across every heading at once.',
    ],
    bullets: [
      'Themes (`Design -> Themes`): Bundles matched Font Pairings, Color Palettes & Line Effects together.',
      'Colors Dropdown -> `Customize Colors`: Type exact **Intech Green (`#2E7D32`)** hex code once so charts, SmartArt, and Headings match your logo cleanly!',
      'Paragraph Spacing Preset (`Design -> Paragraph Spacing`): Adjust Compact / Open / Double spacing globally.',
    ],
    notes:
      'Whenever you prepare a document for a client company, always type their primary brand hex color under **`Design -> Colors -> Customize Colors`**! Then every Table header, SmartArt diagram, Shape, and Heading automatically uses their authentic brand colors cleanly.',
    visual: {
      kind: 'word-ribbon',
      ribbonTab: 'Design',
      ribbonButtons: ['Themes', 'Document Formatting Style Sets', 'Colors -> Customize (Intech Green #2E7D32)', 'Fonts', 'Paragraph Spacing'],
      docTitle: 'Branded_Theme_Config.docx — Word',
      docLayoutNote: 'One Theme Color Edit Restyles Headings, Tables, Charts & Callouts Together',
      docLines: [
        'Active Palette: Intech Brand Green (#2E7D32 / #1B5E20 / #E8F5E9)',
        'Design Tab applies consistent color harmony across all Heading Styles, SmartArt graphics, and Table headers simultaneously.',
      ],
      calloutBadges: [
        { num: '1', label: 'Requires Styles First', detail: 'Manually colored text ignores Design Theme switches' },
        { num: '2', label: 'Set As Default Option', detail: 'Lock your Intech company theme cleanly for all future docs' },
      ],
      caption: 'Figure 2.31: Using the Design tab to rebrand styled reports globally with custom color palettes.',
    },
  },
  {
    code: '2.32',
    title: 'Using the `Navigation Pane` to Reorganize 30-Page Reports in One Drag',
    body: [
      'Open **`View -> Navigation Pane`** (`Ctrl + F` -> **`Headings`** tab) on a document properly tagged with `Heading 1` and `Heading 2`. You get a crisp clickable outline down the left screen edge!',
      'Even more magical: **drag an entire Heading section UP or DOWN inside the Navigation Pane**, and Word cleanly moves all 5 pages of paragraphs, tables, and images inside that section along with it!',
    ],
    bullets: [
      'Jump Zero Scrolling: Click any Heading in the Navigation sidebar to jump instantly to Page 18.',
      'Drag-to-Reorder Chapters: Move `"Conclusion"` above `"Appendix"` safely without messy multi-page Cut & Paste!',
      'Right-Click Section -> `Promote` / `Demote` or `Print Heading and Content`.',
    ],
    notes:
      'Think how terrifying Cut & Paste (`Ctrl+X` across 6 pages) feels right before a deadline! Dragging a chapter inside **`View -> Navigation Pane`** relocates all child sub-headings, images, and tables cleanly in one safe step—and `Ctrl+Z` reverses it cleanly if needed.',
    visual: {
      kind: 'word-page',
      ribbonTab: 'View',
      ribbonButtons: ['Check Navigation Pane ✓', 'Headings Outline Tab', 'Drag Heading to Reorder Pages'],
      docTitle: 'Navigation_Outline_Power.docx — Word',
      docLayoutNote: 'LEFT SIDEBAR: Clickable Headings Map  |  MAIN CANVAS: Live Multi-Page Document',
      docLines: [
        'HEADINGS OUTLINE SIDEBAR:',
        '  ▸ 1. Introduction (Page 1)',
        '  ▾ 2. Methodology & Tools (Page 4)  <-- Click or drag to reorder whole chapter!',
        '       2.1 Data Collection Workflow',
        '       2.2 Quality Controls',
      ],
      calloutBadges: [
        { num: '1', label: 'Drag Whole Sections', detail: 'Relocates multi-page chapters safely without Ctrl+X risk' },
        { num: '2', label: 'Instant Structural Audit', detail: 'Spot missing sections or skipped Heading numbers immediately' },
      ],
      caption: 'Figure 2.32: Navigating and reordering multi-page chapters effortlessly via the Navigation Pane.',
    },
  },
  {
    code: '2.33',
    title: 'Generating an Automatic Clickable Table of Contents (`References -> TOC`)',
    body: [
      'Never—ever—type a Table of Contents manually (`1. Overview ....... Page 3`)! The moment you insert one paragraph on Page 2, every manual page number breaks.',
      'If your headings use **`Heading 1 / 2 / 3` Styles**, place your cursor on Page 1 -> **`References -> Table of Contents -> Automatic Table 1`**. Word builds a razor-sharp clickable TOC in 1 second!',
    ],
    bullets: [
      '1-Click Refresh (`F9` or Update Table): Before saving final PDF, click **`Update Table -> Update entire table`** to sync new headings and shifted page numbers!',
      'Ctrl + Click Jump: Clicking any line in the PDF/Word TOC leaps directly to that section.',
      'Custom Levels (`Custom Table of Contents...`): Show 2 levels (`Heading 1 & 2`) or 3 levels (`Heading 1–3`) cleanly.',
    ],
    notes:
      'Make **"Update Field (`Update Table -> Update entire table`)"** a mandatory step right before exporting your final PDF! Even experienced users occasionally add a paragraph on Page 4 and forget to refresh their Table of Contents on Page 1.',
    visual: {
      kind: 'word-page',
      ribbonTab: 'References',
      ribbonButtons: ['Table of Contents', 'Automatic Table 1', 'Update Table (Entire Table)', 'Add Text Level'],
      docTitle: 'Automatic_TOC_Preview.docx — Word',
      docLayoutNote: 'Generated Automatically From Heading 1 & Heading 2 Styles (1-Click Refresh!)',
      docLines: [
        'TABLE OF CONTENTS',
        '1. Executive Summary ......................................................... 2',
        '2. Market Operations & Staffing .............................................. 4',
        '   2.1 Jos & Lagos Regional Expansion ........................................ 5',
        '3. Financial Outlook 2025–2026 ............................................... 9',
      ],
      calloutBadges: [
        { num: '1', label: 'Auto Dot Leaders & Page #', detail: 'Never type dots or guess page numbers by hand again' },
        { num: '2', label: 'Always Click Update Table', detail: 'Choose "Update entire table" right before final PDF save' },
      ],
      caption: 'Figure 2.33: Clickable automatic Table of Contents synchronized to document Heading Styles.',
    },
  },
  {
    code: '2.34',
    title: 'Page Setup Basics: Margins, Paper Size (`A4` vs `Letter`) & Gutter Binding',
    body: [
      'Before printing or exporting in Nigeria and globally, confirm your paper matches local printers! U.S. Word installations often default to **Letter (`8.5" x 11"`)**, whereas Nigerian/UK offices print on slightly taller, narrower **A4 (`210mm x 297mm`)** sheets.',
      'Configure paper and margins cleanly via **`Layout -> Size -> A4`** and **`Layout -> Margins`** (`Normal = 1"`, `Narrow = 0.5"` for tight 1-page CVs).',
    ],
    bullets: [
      'Normal Margins (`1"` / `2.54 cm` all around): Clean, balanced room for business letters and reports.',
      'Narrow Margins (`0.5"` / `1.27 cm`): Frees extra width when fitting detailed tables or fitting a CV neatly onto 1 page.',
      'Gutter Margin (`Custom Margins -> Gutter: 0.3"`): Adds extra inside margin exclusively for **spiral binding** or stapled booklets so words don’t vanish into the spine!',
    ],
    notes:
      'Did a print shop ever slice off the bottom footer line of your nicely typed report? That’s almost always a **Letter vs A4 mismatch**! Always switch **`Layout -> Size -> A4`** before designing any print handout in Nigeria.',
    visual: {
      kind: 'word-dialog',
      ribbonTab: 'Layout',
      ribbonButtons: ['Margins -> Normal (1")', 'Narrow (0.5")', 'Size -> A4 (210x297mm)', 'Custom Margins'],
      docTitle: 'Page_Setup_Configuration.docx — Word',
      dialogTitle: 'Page Setup -> Margins & Paper Size (A4)',
      dialogFields: [
        { label: 'Paper Size (Nigeria/UK Standard)', value: 'A4 (210 mm x 297 mm)', checked: true },
        { label: 'Normal Margins (Letters/Reports)', value: 'Top 1" · Bottom 1" · Left 1" · Right 1"' },
        { label: 'Narrow Margins (Compact CVs)', value: '0.5" all sides (+20% space on Page 1)' },
        { label: 'Gutter (For Spiral Binding)', value: '0.3" Left Spine Buffer' },
      ],
      calloutBadges: [
        { num: '1', label: 'Check A4 Before Styling', detail: 'Changing Letter -> A4 later shifts page breaks slightly' },
        { num: '2', label: 'Never Go Below 0.4"', detail: 'Home/office printers cannot ink within ~0.25" of paper edges' },
      ],
      caption: 'Figure 2.34: Page Setup configuration matching A4 printer standards and binding gutter buffers.',
    },
  },
  {
    code: '2.35',
    title: 'Page Orientation (`Portrait` vs `Landscape`) & Clean Manual Page Breaks (`Ctrl+Enter`)',
    body: [
      'Need to start **Section 2** cleanly at the top of a brand-new page? Never tap `Enter` 18 times to push text down—one added sentence on Page 1 will shove all 18 blank `Enters` onto the middle of Page 2!',
      'Press **`Ctrl + Enter`** (`Insert -> Page Break`) instead! A **Manual Page Break** forces everything after it straight onto the top of the next page cleanly regardless of edits above.',
    ],
    bullets: [
      'Portrait (`Tall`): Standard vertical page for letters, contracts, CVs & manuals.',
      'Landscape (`Wide`): Sideways horizontal page ideal for wide tables, certificates & Gantt timelines.',
      'Insert Page Break (`Ctrl + Enter`): Clean invisible marker shown under `¶` as `---Page Break---`.',
    ],
    notes:
      'Think of tapping `Enter` 15 times to reach Page 2 like stacking wobbly boxes—the moment you add 2 lines on Page 1, Page 2 starts halfway down the paper! Using **`Ctrl + Enter`** locks Chapter 2 cleanly at Line 1 of the next page forever.',
    visual: {
      kind: 'word-page',
      ribbonTab: 'Insert',
      ribbonButtons: ['Page Break (Ctrl+Enter)', 'Layout -> Orientation', 'Portrait (Vertical)', 'Landscape (Wide)'],
      docTitle: 'Clean_Page_Breaks.docx — Word',
      docLayoutNote: 'End of Page 1 -> Ctrl + Enter (Page Break) -> Top of Page 2',
      docLines: [
        'Conclusion of Executive Overview on Page 1.',
        '························ Page Break (Ctrl + Enter) ························',
        'APPENDIX A: REGIONAL BUDGET BREAKDOWN  [Always stays cleanly at top line of Page 2!]',
      ],
      calloutBadges: [
        { num: '1', label: 'Ctrl + Enter Guarantee', detail: 'Next chapter ALWAYS begins cleanly on Line 1 of fresh page' },
        { num: '2', label: 'Portrait vs Landscape', detail: 'Portrait = tall letters/CVs; Landscape = wide spreadsheets/charts' },
      ],
      caption: 'Figure 2.35: Enforcing crisp top-of-page chapter starts via Ctrl+Enter Manual Page Breaks.',
    },
  },
  {
    code: '2.36',
    title: '`Section Breaks (Next Page)` — Mixing Portrait & Landscape Pages in One File!',
    body: [
      'Clicked `Layout -> Orientation -> Landscape` for Page 4’s wide financial table and watched **every single page** turn sideways? That happened because you didn’t add **Section Breaks** first!',
      'A **Section Break (`Layout -> Breaks -> Section Breaks -> Next Page`)** divides one Word file into independent formatting zones—letting Page 1–3 stay Portrait, Page 4 sit **Landscape**, and Page 5 return cleanly to Portrait!',
    ],
    bullets: [
      'Step 1: Place cursor at end of Page 3 -> `Layout -> Breaks -> Section Break (Next Page)`.',
      'Step 2: Place cursor at end of Page 4 -> `Layout -> Breaks -> Section Break (Next Page)`.',
      'Step 3: Click inside Page 4 (now isolated in Section 2!) -> **`Layout -> Orientation -> Landscape`**!',
      'Quick Shortcut Alternative: Highlight Page 4 table -> `Margins -> Custom Margins -> Landscape -> Apply to: Selected text` (Word inserts both Section Breaks automatically!).',
    ],
    notes:
      'Knowing that **`Apply to: Selected text`** trick inside `Custom Margins` saves you from inserting two Section Breaks manually! Highlight your wide table first -> open `Page Setup -> Landscape -> Apply to: Selected text` -> click OK, and Word wraps clean Section Breaks neatly above AND below that page!',
    visual: {
      kind: 'word-page',
      ribbonTab: 'Layout',
      ribbonButtons: ['Breaks -> Next Page (Section Break)', 'Orientation: Landscape (This Section)', 'Status Bar: Section 2'],
      docTitle: 'Mixed_Orientation_Report.docx — Word',
      docLayoutNote: 'Section 1 (Portrait)  ->  Section 2 (LANDSCAPE Wide Table)  ->  Section 3 (Portrait)',
      docLines: [
        'PAGE 3 (Section 1 · Portrait): Narrative financial commentary flows vertically.',
        '══════════ Section Break (Next Page) ══════════',
        'PAGE 4 (Section 2 · LANDSCAPE): Wide 12-Month Branch Budget Table fits comfortably sideways!',
        '══════════ Section Break (Next Page) ══════════',
        'PAGE 5 (Section 3 · Portrait): Final recommendations & sign-off resume vertically.',
      ],
      calloutBadges: [
        { num: '1', label: 'Section vs Page Break', detail: 'Page Break jumps pages; Section Break isolates Margins/Orientation/Columns' },
        { num: '2', label: 'Turn On Status Section', detail: 'Right-click bottom Status Bar -> check "Section" to see Sec 1 / 2 / 3!' },
      ],
      caption: 'Figure 2.36: Wrapping a single wide Landscape table inside Section 2 of a Portrait report.',
    },
  },
  {
    code: '2.37',
    title: 'Multi-Column Newsletters & Brochures (`Layout -> Columns` + Column Breaks)',
    body: [
      'Church bulletins, flyers, and academy newsletters look sleek when laid out in **2 or 3 Columns** rather than full-width lines. Select ONLY the body text you want split -> **`Layout -> Columns -> Two / Three`**!',
      'Notice the Word magic: when you highlight *only* the body paragraphs below a wide full-span banner title before choosing `Two Columns`, Word automatically inserts **Continuous Section Breaks** above and below so your main Headline stays wide across the top!',
    ],
    bullets: [
      'Line Between Columns: Open `Columns -> More Columns -> check Line between` for crisp editorial divider lines.',
      'Force Move to Column 2 (`Ctrl + Shift + Enter`): Inserts a **`Column Break`** (`Layout -> Breaks -> Column`) cleanly!',
      'Balance Bottom Columns: Insert a `Continuous Section Break` after 2-column text so Left and Right columns finish at equal heights!',
    ],
    notes:
      'Think twice before using a **Table** to mimic 2-column newsletter paragraphs—if Column 1 grows too long inside a table, it stays stranded on the left instead of flowing automatically into Column 2! Real **`Layout -> Columns`** wraps text smoothly from bottom-left up into top-right automatically.',
    visual: {
      kind: 'word-page',
      ribbonTab: 'Layout',
      ribbonButtons: ['Columns -> Two', 'More Columns -> Line Between', 'Breaks -> Column Break (Ctrl+Shift+Enter)'],
      docTitle: 'Intech_Monthly_Newsletter.docx — Word',
      docLayoutNote: 'Full-Width Masthead Banner (Sec 1) + 2-Column Editorial Flow (Sec 2)',
      docLines: [
        'INTECH ACADEMY NEWSLETTER — FULL-WIDTH MASTHEAD BANNER',
        '══════════ Section Break (Continuous) ══════════',
        '[COL 1] New Cohort Opening in Jos & Lagos: Registration opens Monday for practical Excel, MS-Office & Cyber labs.  |  [COL 2] Student Spotlight: Over 500 learners trained across hands-on practical assessment tracks.',
      ],
      calloutBadges: [
        { num: '1', label: 'Continuous Section Break', detail: 'Lets Headline span full width above 2-column paragraphs' },
        { num: '2', label: 'Ctrl+Shift+Enter', detail: 'Pushes remaining text neatly to top of right-hand Column 2' },
      ],
      caption: 'Figure 2.37: Two-column newsletter design combining a full-width masthead with flowing columns.',
    },
  },
  {
    code: '2.38',
    title: 'Headers, Footers (`Insert -> Header/Footer`) & `Different First Page` Rule',
    body: [
      '**Headers** (top margin zone) and **Footers** (bottom margin zone) repeat company logos, document titles, confidentiality tags, and page numbers across every sheet automatically!',
      'Double-click inside the very top white margin (or go to `Insert -> Header / Footer`) to open the green/blue **`Header & Footer`** tab. For formal reports and cover letters, ALWAYS check **`Different First Page`** so your cover page stays sleek and blank without `"Page 1"` cluttering the title!',
    ],
    bullets: [
      'Edit vs Exit: Double-click top/bottom margin to enter Header/Footer; double-click middle page (or hit `Esc`) to return to body text!',
      '3-Zone Tab Alignment Inside Headers: Word builds Center + Right Tab Stops into Headers automatically—type Left Title -> `Tab` -> Center -> `Tab` -> Right Date!',
      '`Different Odd & Even Pages`: Supports printed double-sided books where page numbers sit on outside corners.',
    ],
    notes:
      'Notice how body text turns slightly faded gray whenever you double-click into a **Header** or **Footer**—nothing broke! Word grays out the main page intentionally to show you are currently editing the top/bottom margin layer. Double-click back onto the main page (or tap **`Esc`**) to exit Header mode cleanly.',
    visual: {
      kind: 'word-page',
      ribbonTab: 'Header & Footer',
      ribbonButtons: ['Header', 'Footer', 'Different First Page ✓', 'Page Number', 'Close Header and Footer (Esc)'],
      docTitle: 'Header_&_Footer_Zone.docx — Word',
      docLayoutNote: 'HEADER ZONE (Repeats Top)  |  DIFFERENT FIRST PAGE = Hides Cover Clutter',
      docLines: [
        '--- HEADER: Intech Digital Academy  →  Annual Curriculum Guide (2025) ---',
        '[Main Document Body — dimmed slightly while editing Header/Footer layer]',
        '--- FOOTER: Confidential · Jos & Lagos  →  Page 2 of 14 ---',
      ],
      calloutBadges: [
        { num: '1', label: 'Different First Page', detail: 'Keeps Cover Page clean while Pages 2–14 display Headers/Footers' },
        { num: '2', label: 'Esc Exits Layer Fast', detail: 'Tap Escape or double-click body text to resume typing' },
      ],
      caption: 'Figure 2.38: Active Header & Footer margin zones with Different First Page checked for cover sheets.',
    },
  },
  {
    code: '2.39',
    title: 'Dynamic Page Numbers (`Page X of Y`) & `Link to Previous` Across Sections',
    body: [
      'Never type `"Page 1"`, `"Page 2"` by hand inside footers—typing static numbers repeats `"Page 1"` on EVERY page! Use **`Insert -> Page Number -> Bottom of Page -> Bold Numbers / Page X of Y`** so Word calculates every page automatically.',
      'Formatting a thesis where Front Matter uses Roman numerals (`i, ii, iii`) and Chapter 1 restarts at Arabic **`1`**? After adding a `Section Break (Next Page)`, click into Chapter 1’s Footer -> **turn OFF `Link to Previous`** FIRST, then `Page Number -> Format Page Numbers -> Start at: 1`!',
    ],
    bullets: [
      'Quick Shortcut (`Alt + Shift + P`): Inserts the dynamic active Page Number field directly at your Header/Footer cursor!',
      '`Link to Previous` Warning: By default, Section 2’s footer copies Section 1! ALWAYS click `Link to Previous` OFF before changing Chapter 1 numbering!',
      'Current Position (`Page X of Y`): Lets you mix `"Intech Policy Manual | Page 3 of 12"` neatly on one footer line!',
    ],
    notes:
      'Understanding **`Link to Previous`** solves 95% of university thesis formatting headaches! Always remember the 2-step sequence inside Section 2’s Footer: **1) Uncheck `Link to Previous`**, **2) Then format/restart numbering at `1`**. If you skip Step 1, restarting Section 2 accidentally overwrites Section 1 too!',
    visual: {
      kind: 'word-page',
      ribbonTab: 'Header & Footer',
      ribbonButtons: ['Page Number -> Bottom of Page', 'Page X of Y', 'Format Page Numbers (i, ii vs 1, 2)', 'Uncheck Link to Previous'],
      docTitle: 'Dynamic_Pagination_Sections.docx — Word',
      docLayoutNote: 'Sec 1 (Preface): i, ii, iii  ->  Unlink Link to Previous  ->  Sec 2 (Ch 1): Page 1 of 10',
      docLines: [
        'Section 1 Footer (Abstract / TOC):  "Page ii" (Roman Numerals)',
        '══════════ Section Break (Next Page) ══════════',
        'Section 2 Footer [Link to Previous: OFF]:  "Chapter 1 · Intech Report  |  Page 1 of 10"',
      ],
      calloutBadges: [
        { num: '1', label: 'Uncheck Link First!', detail: 'Breaks connection to Preface footer before restarting at 1' },
        { num: '2', label: 'Alt + Shift + P', detail: 'Drops live dynamic Page Number field straight at cursor' },
      ],
      caption: 'Figure 2.39: Independent Roman-to-Arabic dynamic Page X of Y numbering across Section Breaks.',
    },
  },
  {
    code: '2.40',
    title: 'Built-In Cover Pages, Watermarks (`DRAFT` / `CONFIDENTIAL`) & Page Borders',
    body: [
      'Need a striking front cover in 5 seconds? Go to **`Insert -> Cover Page`**—Word inserts an editable cover before Page 1 AND automatically turns on **`Different First Page`** so headers/page numbers stay hidden on your cover!',
      'Handling sensitive contracts or unfinished drafts? Stamp **`Design -> Watermark -> DRAFT / CONFIDENTIAL`** (or upload a faded company logo watermark!) quietly across the page background.',
    ],
    bullets: [
      'Cover Page (`Insert -> Cover Page`): Keeps Page 1 clean and automatically preserves Page 1 numbering starting on your content page.',
      'Text or Image Watermark (`Design -> Watermark -> Custom Watermark`): Faded `"CONFIDENTIAL"` or `"COPY"` diagonal background text.',
      'Page Borders (`Design -> Page Borders`): Adds single hairline boxes or formal certificate frames (`Art` borders) around flyers & invites!',
    ],
    notes:
      'Keep Page Borders strictly for **certificates, event flyers, and cover pages**—avoid wrapping boring rectangular borders around 20-page corporate reports because it visually cramps every page.',
    visual: {
      kind: 'word-page',
      ribbonTab: 'Design',
      ribbonButtons: ['Insert -> Cover Page', 'Design -> Watermark (DRAFT)', 'Page Color', 'Page Borders'],
      docTitle: 'Draft_Contract_Watermark.docx — Word',
      docLayoutNote: 'Background Watermark lives inside Header Layer -> Never interferes with typing',
      docLines: [
        '[DIAGONAL FADED BACKGROUND STAMP: C O N F I D E N T I A L — D R A F T]',
        'SERVICE LEVEL AGREEMENT — BETWEEN INTECH DIGITAL ACADEMY & CLIENT',
        'Foreground contract clauses print razor-sharp black right over top of the light faded watermark.',
      ],
      calloutBadges: [
        { num: '1', label: 'Remove Watermark Cleanly', detail: 'Design -> Watermark -> Remove Watermark deletes from all pages' },
        { num: '2', label: 'Page Border Margin', detail: 'Click Options -> Measure from: Text if printers clip outer edges' },
      ],
      caption: 'Figure 2.40: Background Confidential/Draft Watermark paired with clean foreground contract copy.',
    },
  },
  {
    code: '2.41',
    title: 'Inserting Pictures, Corner-Handle Resizing, Cropping & File Compression',
    body: [
      'Enhance manuals, IDs, and product catalogs using **`Insert -> Pictures -> This Device`**. The golden rule when resizing logos or staff portraits: **ALWAYS drag ONLY one of the four CORNER circles**!',
      'Dragging the top, bottom, left, or right middle handle **stretches and squashes** faces and brand logos unprofessionally! Also use **`Picture Format -> Crop`** to trim messy background edges cleanly.',
    ],
    bullets: [
      'Corner Resize Only: Keeps original aspect ratio locked so logos and portraits look crisp.',
      'Crop & Aspect Ratio (`Picture Format -> Crop -> Crop to Shape`): Frame portraits cleanly inside circles or rounded cards!',
      'Compress Pictures (`Picture Format -> Compress Pictures`): Shrinks bloated 25 MB phone-camera documents down to email-friendly 1.5 MB PDFs!',
    ],
    notes:
      'Always run **`Compress Pictures -> E-mail (96 ppi) or Web (150 ppi)`** with **"Apply only to this picture" UNCHECKED** before emailing a document loaded with phone photos! It keeps photos sharp on screens while cutting email attachment size by 85%.',
    visual: {
      kind: 'word-page',
      ribbonTab: 'Picture Format',
      ribbonButtons: ['Insert -> Pictures', 'Corner Resize Lock', 'Crop / Crop to Shape', 'Compress Pictures (Email 96 ppi)'],
      docTitle: 'Visual_Product_Catalog.docx — Word',
      docLayoutNote: 'Drag CORNER Circles Only (Never Top/Side Handles) to Preserve Aspect Ratio',
      docLines: [
        '[ ⭕──────────────⭕ ]   <- Drag CORNER circles diagonally to resize proportionally',
        '[   INTECH LOGO     ]      Dragging Side/Top handles squashes text & faces!',
        '[ ⭕──────────────⭕ ]   Tip: Picture Format -> Crop removes unwanted photo borders cleanly.',
      ],
      calloutBadges: [
        { num: '1', label: '4 Corner Handles Rule', detail: 'Locks width/height ratio so faces & logos never distort' },
        { num: '2', label: 'Compress Before Email', detail: 'Prevents 25MB Gmail attachment rejections on photo reports' },
      ],
      caption: 'Figure 2.41: Picture Format corner-handle resizing and compression workflow.',
    },
  },
  {
    code: '2.42',
    title: '`Wrap Text` Mastery (`In Line` vs `Square` vs `Tight` vs `Behind Text`)',
    body: [
      'Inserted a logo onto Page 1 and suddenly tried dragging it—only to watch it **refuse to move** and push 10 sentences awkwardly downward? Every newly inserted picture starts locked as **`In Line with Text`** (behaving like one giant clumsy typed letter!).',
      'Click the image -> click the tiny floating **`Layout Options`** arch icon (or **`Picture Format -> Wrap Text`**) and switch to **`Square`** or **`Tight`** so text flows naturally around it and you can drag it smoothly anywhere!',
    ],
    bullets: [
      '`In Line with Text` (Default): Best inside neat table cells or standalone figure screenshots on their own line.',
      '`Square`: Wraps body paragraphs neatly around a clean rectangular border beside the photo (great for headshots & logos!).',
      '`Tight`: Hugs irregular PNG cutout shapes closely.',
      '`Behind Text` / `In Front of Text`: Ideal for placing digital signatures cleanly ON TOP of signature lines without shifting text!',
    ],
    notes:
      'Using **`In Front of Text`** (or `Behind Text`) for a **scanned handwritten signature PNG** is a game-changer: your signature floats smoothly right over your `"Lead Instructor"` line without knocking down the entire footer block!',
    visual: {
      kind: 'word-page',
      ribbonTab: 'Picture Format',
      ribbonButtons: ['Wrap Text -> Square', 'Wrap Text -> Tight', 'Wrap Text -> Behind / In Front', 'Fix Position on Page'],
      docTitle: 'Image_Text_Wrapping.docx — Word',
      docLayoutNote: 'Switch From "In Line with Text" -> "Square" to Drag Freely + Wrap Paragraphs',
      docLines: [
        '[ PHOTO:  Wrap=Square ]  With Square wrapping enabled, body paragraphs flow smoothly beside the portrait instead of leaving giant white empty gaps on the right margin.',
        '[ PNG SIGNATURE: Wrap=In Front ]  Floats cleanly over "Authorized Signature ____________" without shifting lines!',
      ],
      calloutBadges: [
        { num: '1', label: 'Why Images Won’t Drag', detail: 'Default "In Line" acts like a huge letter—pick Square to unlock' },
        { num: '2', label: 'Signature Stamp Tip', detail: 'Use In Front of Text for transparent PNG signatures cleanly' },
      ],
      caption: 'Figure 2.42: Text wrapping modes transforming rigid inline images into clean floating layouts.',
    },
  },
  {
    code: '2.43',
    title: 'Shapes, Text Boxes, SmartArt Org Charts & Grouping Objects (`Group`)',
    body: [
      'Diagrams communicate processes 3x faster than paragraphs. Use **`Insert -> Shapes`** for callout arrows and banners, **`Insert -> Text Box`** for sidebars, and **`Insert -> SmartArt`** for instant Org Charts, Timelines, and Cycles!',
      'Drawing a flowchart made of 4 boxes + 3 arrows? Hold **`Ctrl`** and click each shape -> right-click -> **`Group -> Group`** so all 7 pieces lock into **one solid unit** that moves and resizes together cleanly!',
    ],
    bullets: [
      'SmartArt Graphic (`Insert -> SmartArt -> Hierarchy / Process`): Builds crisp organization trees without manually drawing boxes.',
      'Hold `Shift` While Drawing Shapes: Draws **perfect circles, squares, and razor-straight horizontal/vertical arrows**!',
      'Always `Group` Diagrams: Prevents individual arrows drifting off when lines shift above!',
    ],
    notes:
      'Think how painful it is when a 5-box flowchart breaks across a page edit leaving 2 arrows orphaned on the wrong line! Grouping (`Shape Format -> Group`) locks boxes and connectors into one unified diagram block.',
    visual: {
      kind: 'word-page',
      ribbonTab: 'Shape Format',
      ribbonButtons: ['Insert -> SmartArt', 'Shapes (Hold Shift = Straight)', 'Ctrl+Click -> Group', 'Bring Forward / Send Back'],
      docTitle: 'Org_Chart_&_Flow.docx — Word',
      docLayoutNote: 'SmartArt Process / Org Chart  +  Grouped Shapes Move Safely as One Unit',
      docLines: [
        '[ Step 1: Draft in Word ]  ───▶  [ Step 2: Review & Style ]  ───▶  [ Step 3: Export PDF ]',
        'Hold SHIFT while dragging Line/Arrow shapes to snap cleanly horizontal/vertical at 0° or 90°.',
        'Hold CTRL + Click all shapes -> Shape Format -> Group -> Lock entire flowchart together!',
      ],
      calloutBadges: [
        { num: '1', label: 'Shift = Straight Arrows', detail: 'Eliminates crooked jagged lines across workflow diagrams' },
        { num: '2', label: 'SmartArt Speed', detail: 'Type bullet points in SmartArt Text Pane -> boxes resize live!' },
      ],
      caption: 'Figure 2.43: Creating aligned workflow visuals with SmartArt, Shift-snapped shapes, and Grouping.',
    },
  },
  {
    code: '2.44',
    title: 'Creating Tables (`Insert -> Table`), Navigating (`Tab`) & Styling Headers',
    body: [
      'Invoices, timetables, pricing grids, and comparison specs belong inside genuine **Word Tables** (`Insert -> Table`), NEVER lined up manually with spacebars! Tables intersect horizontal **Rows** and vertical **Columns** into tidy **Cells**.',
      'Inside a table, use the **`Tab` key** (NOT `Enter`—`Enter` just makes the current cell taller!) to jump cleanly to the next cell. Pressing **`Tab`** inside the very last bottom-right cell **adds a fresh new row automatically**!',
    ],
    bullets: [
      'Fast Grid Picker: `Insert -> Table` -> drag e.g. `4 x 5 Table`, OR choose `Insert Table...` for 10+ columns.',
      '`Tab` vs `Shift + Tab`: `Tab` steps forward cleanly; `Shift + Tab` backs up to previous cell.',
      'Built-In Design (`Table Design` tab): Check **`Header Row`** + pick crisp alternating `Banded Rows` in one click!',
    ],
    notes:
      'Remember two tiny rules that confuse beginners inside Word tables: **`Tab` moves to the next cell** (and creates a new row at the end!), whereas **`Enter` adds a second line inside the SAME cell**. If you need a literal Tab stop inside a table cell, press **`Ctrl + Tab`**!',
    visual: {
      kind: 'word-table',
      ribbonTab: 'Table Design',
      ribbonButtons: ['Insert -> Table', 'Header Row ✓', 'Banded Rows ✓', 'Shading', 'Borders'],
      docTitle: 'Client_Service_Invoice.docx — Word',
      docLayoutNote: 'Press TAB to step cell-by-cell -> TAB on bottom-right cell inserts new row!',
      gridHeaders: ['Service Item', 'Qty', 'Unit Fee', 'Amount'],
      gridRows: [
        ['Office Network Setup', '1', '₦120,000', '₦120,000'],
        ['Staff Word & Excel Training', '5', '₦35,000', '₦175,000'],
        ['Support Retainer (Press Tab in last cell +row)', '1', '₦45,000', '₦45,000'],
      ],
      calloutBadges: [
        { num: '1', label: 'Tab vs Enter', detail: 'Tab advances cells / adds rows; Enter creates multi-line cell text' },
        { num: '2', label: 'Table Design Tab', detail: 'Appears automatically ONLY when cursor clicks inside a table' },
      ],
      caption: 'Figure 2.44: Structured MS Word table utilizing Table Design Header Row and Banded Rows.',
    },
  },
  {
    code: '2.45',
    title: 'Modifying Tables: Insert Rows/Columns, `Merge Cells`, `Split Cells` & `AutoFit`',
    body: [
      'Real documents evolve: half an hour after building an invoice table, you need an extra Discount row, a unified spanning title banner across Row 1, or two neat sub-columns inside one cell.',
      'Click inside any cell to reveal **`Table Layout`** tab (`Rows & Columns` + `Merge` groups), or hover the outside edge of a grid line and click the tiny **`(+)` circle** to insert a row/column instantaneously!',
    ],
    bullets: [
      'Merge Cells: Select 4 cells in Row 1 -> `Table Layout -> Merge Cells` -> builds one clean full-width table title banner!',
      'Split Cells: Click 1 cell -> `Table Layout -> Split Cells` -> divide into 2 columns or 2 rows internally.',
      'Split Table (`Ctrl + Shift + Enter`): Slices one giant table neatly into two independent tables cleanly!',
      'Delete Rows vs Pressing `Delete` Key: Pressing keyboard `Delete` clears ONLY the text words! To delete actual boxes, click `Table Layout -> Delete -> Delete Rows / Columns` (or press **`Backspace`** on a selected row!).',
    ],
    notes:
      'Why doesn’t pressing the keyboard **`Delete`** button remove a whole selected table row? Because Word protects cell structure by treating `Delete` as `"Clear text inside cells"`! To physically **remove selected rows or columns**, press **`Backspace`** or use **`Table Layout -> Delete`**.',
    visual: {
      kind: 'word-table',
      ribbonTab: 'Table Layout',
      ribbonButtons: ['Insert Above / Below', 'Merge Cells', 'Split Cells', 'AutoFit Window', 'Delete Row (Backspace)'],
      docTitle: 'Merged_&_Split_Table.docx — Word',
      docLayoutNote: 'Row 1 Merged Across Columns  |  Ctrl+Shift+Enter Splits Table Cleanly',
      gridHeaders: ['MERGED TITLE: Q2 INTECH TRAINING FEE SCHEDULE (4 Columns Merged)', '—', '—', '—'],
      gridRows: [
        ['Track', 'Duration', 'Split: Jos Fee', 'Split: Lagos Fee'],
        ['Excel Mastery', '6 Weeks', '₦45,000', '₦55,000'],
        ['MS-Office Suite', '4 Weeks', '₦35,000', '₦45,000'],
      ],
      calloutBadges: [
        { num: '1', label: 'Backspace Deletes Rows', detail: 'Keyboard Delete empties words; Backspace deletes selected cells' },
        { num: '2', label: 'AutoFit Window', detail: 'Distributes squeezed imported tables evenly across margins' },
      ],
      caption: 'Figure 2.45: Combining Merge Cells headers and Split column sub-pricing inside Table Layout.',
    },
  },
  {
    code: '2.46',
    title: 'Multi-Page Tables: `Repeat Header Rows` & Built-In Table Math (`=SUM(ABOVE)`)',
    body: [
      'When a 60-row attendance or inventory table flows onto Page 2 and Page 3, readers forget which column is which! Click inside Row 1 -> **`Table Layout -> Repeat Header Rows`**. Word automatically reprints your column headings at the top of Page 2, 3, and 4!',
      'Also: did you know Word tables support instant totals without opening Excel? Click an empty total cell -> **`Table Layout -> Formula -> =SUM(ABOVE)`**!',
    ],
    bullets: [
      '`Repeat Header Rows`: Must be applied to the top row(s) of the table (only repeats across automatic page breaks, not manual split tables!).',
      'Disable Row Splits (`Table Properties -> Row -> uncheck Allow row to break across pages`): Stops one employee’s record slicing awkwardly across two printed sheets!',
      'Table Formulas (`=SUM(ABOVE)` / `=SUM(LEFT)`): Press **`F9`** on the total cell whenever numbers above change to refresh the sum!',
    ],
    notes:
      'Two quick tips on Word Table Math (`=SUM(ABOVE)`): unlike Excel, **Word formulas do NOT recalculate automatically** when you edit a price above! Whenever you revise a figure, click the total cell and press **`F9`** (or select whole doc `Ctrl+A -> F9`) to refresh all totals cleanly.',
    visual: {
      kind: 'word-table',
      ribbonTab: 'Table Layout',
      ribbonButtons: ['Repeat Header Rows ✓', 'Allow Row Split: OFF', 'Formula: =SUM(ABOVE)', 'F9 Refresh Total'],
      docTitle: 'MultiPage_Inventory_Table.docx — Word',
      docLayoutNote: 'Row 1 Repeats Automatically on Pages 2–3  |  F9 Refreshes =SUM(ABOVE)',
      gridHeaders: ['Stock Item (Repeats All Pages)', 'Qty', 'Unit Value', 'Line Total (₦)'],
      gridRows: [
        ['Dell Latitude Laptops', '6', '420,000', '2,520,000'],
        ['Projector Screens', '3', '85,000', '255,000'],
        ['GRAND TOTAL (Table Layout -> Formula):', '—', '—', '=SUM(ABOVE)  [2,775,000]'],
      ],
      calloutBadges: [
        { num: '1', label: 'Repeat Header Rows', detail: 'Keeps long tables clear on pages 2, 3 & 4 without copy-paste' },
        { num: '2', label: 'Press F9 After Edits', detail: 'Refreshes =SUM(ABOVE) totals before saving final PDF' },
      ],
      caption: 'Figure 2.46: Multi-page Word table combining Repeat Header Rows with built-in =SUM(ABOVE) formula.',
    },
  },
  {
    code: '2.47',
    title: 'Proofing Perfection: Spelling & Grammar (`F7`), Custom Dictionary & `Thesaurus`',
    body: [
      'A single typo in an executive proposal or job application (`"experinced"` or `"teh"`) undercuts hours of hard work. Word flags probable typos in **Red wavy underlines** and grammar/clarity slips in **Blue underlines** (neither ever prints on paper!).',
      'Run a full top-to-bottom check before finishing using **`Review -> Spelling & Grammar / Editor` (`F7`)**—and press **`Shift + F7`** on any word to open the built-in **Thesaurus** for sharper professional vocabulary!',
    ],
    bullets: [
      'Red Underline (Spelling): Right-click word to pick fix—or click **`Add to Dictionary`** for valid Nigerian names/acronyms (`Plateau`, `Fintech`).',
      'Blue Double-Underline (Grammar / Conciseness): Catches doubled words (`the the`), passive voice, and punctuation gaps.',
      'Check Language Setting (`Status Bar bottom -> English (UK / Nigeria)`): Prevents Word from flagging `"organisation"` or `"colour"` wrong under US dictionaries!',
    ],
    notes:
      'Remember **`F7`** vs **`Shift + F7`**: **`F7`** runs Spell & Grammar Check across the whole page, while **`Shift + F7`** pops open **Thesaurus** synonyms when you’ve written `"very good"` four times in one cover letter!',
    visual: {
      kind: 'word-dialog',
      ribbonTab: 'Review',
      ribbonButtons: ['Editor / Spelling (F7)', 'Thesaurus (Shift+F7)', 'Word Count (Ctrl+Shift+G)', 'Language: English (UK)'],
      docTitle: 'Proofing_&_Vocabulary_Review.docx — Word',
      dialogTitle: 'Review -> Spelling, Grammar & Dictionary Check (F7)',
      dialogFields: [
        { label: 'Flagged Word (Red Squiggle)', value: '"recieve"  -> Suggest: "receive"', checked: true },
        { label: 'Grammar Slip (Blue Line)', value: '"team are ready" -> Suggest: "team is ready"', checked: true },
        { label: 'Valid Local Names ("Jos / Plateau")', value: 'Right-click -> Add to Dictionary' },
        { label: 'Repetitive Word Upgrade', value: 'Select "good" -> Shift+F7 -> "exceptional"' },
      ],
      calloutBadges: [
        { num: '1', label: 'Squiggles Never Print', detail: 'Red/blue lines exist only on screen during editing' },
        { num: '2', label: 'Proofread Manually Too!', detail: 'Spellcheck won’t catch real words used wrong ("form" vs "from")' },
      ],
      caption: 'Figure 2.47: Review proofing engine catching spelling, grammar, and repeated vocabulary.',
    },
  },
  {
    code: '2.48',
    title: 'Team Collaboration: `New Comment` & Auditing Revisions with `Track Changes`',
    body: [
      'When two coworkers or a supervisor review a shared contract, emailing edited copies back and forth creates total confusion (*"Wait, what did you change in Clause 4?!"*).',
      'Turn on **`Review -> Track Changes` (`Ctrl + Shift + E`)** BEFORE editing! Word marks every insertion with colored underlines and every deletion in strikethrough so the author can click **`Accept`** or **`Reject`** cleanly one by one!',
    ],
    bullets: [
      'Track Changes (`Ctrl + Shift + E`): Logs WHO changed WHAT and WHEN cleanly inside margin markup!',
      'New Comment (`Ctrl + Alt + M`): Leaves margin discussion notes (`"Please verify Q2 Naira figure"`) without altering body text.',
      'Resolve / Delete Comments: Right-click resolved comments -> `Delete Comment` before saving final external PDF!',
      'Final Cleanup (`Accept All Changes and Stop Tracking`): NEVER send a client PDF with `"All Markup"` redlines still showing!',
    ],
    notes:
      'Critical client-safety habit before exporting final contracts to PDF: switch **`Display for Review`** to **`All Markup`** temporarily to verify **ZERO hidden unaccepted Track Changes or draft comments** remain lurking inside the document—then click `Accept -> Accept All Changes and Stop Tracking`!',
    visual: {
      kind: 'word-dialog',
      ribbonTab: 'Review',
      ribbonButtons: ['Track Changes (Ctrl+Shift+E)', 'New Comment (Ctrl+Alt+M)', 'Display: All Markup', 'Accept & Move to Next', 'Reject'],
      docTitle: 'Reviewed_Contract_Redlines.docx — Word',
      dialogTitle: 'Track Changes & Margin Comments Review Panel',
      dialogFields: [
        { label: 'Inserted Text (Underlined)', value: '"Deliver within [7 -> 10] business days"' },
        { label: 'Deleted Text (Strikethrough)', value: '~~optional surcharge~~  (Logged by Amina)' },
        { label: 'Margin Comment Bubble', value: '"Confirmed legal SLA approval — proceed"' },
        { label: 'Before Final Client PDF', value: 'Accept All Changes + Stop Tracking + Delete Comments!', checked: true },
      ],
      calloutBadges: [
        { num: '1', label: 'Non-Destructive Audits', detail: 'Original clauses stay visible until explicitly Accepted/Rejected' },
        { num: '2', label: 'Stop Tracking at End', detail: 'Prevents future small typos turning red again automatically' },
      ],
      caption: 'Figure 2.48: Collaborative Track Changes redlining, Comment threads, and final clean-acceptance workflow.',
    },
  },
  {
    code: '2.49',
    title: 'Mail Merge Magic: Sending 100 Personalized Offer Letters from One Excel Sheet',
    body: [
      'Need to prepare **100 individualized admission letters, payroll slips, or certificates** with each person’s unique Name, Track, and Score? Typing 100 letters manually wastes an entire weekend!',
      'Word’s **`Mailings -> Start Mail Merge -> Step-by-Step Mail Merge Wizard`** connects ONE clean Word template directly to an **Excel contact spreadsheet**—populating `«First_Name»`, `«Course»`, and `«Fee»` fields into 100 crisp individual letters in 3 seconds!',
    ],
    bullets: [
      'Step 1 (Main Document): Type ONE letter cleanly in Word leaving spots for custom details.',
      'Step 2 (`Select Recipients -> Use an Existing List`): Browse and pick your clean Excel `.xlsx` table (`Header Row on Row 1`).',
      'Step 3 (`Insert Merge Field`): Drop `«Student_Name»` and `«Program»` tags inline in bold!',
      'Step 4 (`Preview Results` -> `Finish & Merge -> Edit Individual Documents`): Always inspect 2–3 records before exporting/printing all 100!',
    ],
    notes:
      'Think about how huge **Mail Merge** is in HR, schools, churches, and admin offices: combine **Excel** (storing 200 students’ Names, Scores, and Certificate IDs) with **Word** (`Mailings -> Insert Merge Field`) and produce 200 clean personalized letters or name badges in literally **under 60 seconds**!',
    visual: {
      kind: 'word-dialog',
      ribbonTab: 'Mailings',
      ribbonButtons: ['Start Mail Merge -> Letters', 'Select Recipients (.xlsx)', 'Insert Merge Field', 'Preview Results', 'Finish & Merge'],
      docTitle: 'Admission_Letter_Merge.docx — Word',
      dialogTitle: 'Mailings -> Dynamic Merge Field Template Preview',
      dialogFields: [
        { label: 'Recipient Data Source', value: 'Cohort_2025_Students.xlsx (100 Rows)', checked: true },
        { label: 'Salutation Field Tag', value: 'Dear «Full_Name»,' },
        { label: 'Body Personalized Tags', value: 'Welcome to «Course_Name» starting «Start_Date».' },
        { label: 'Final Output Action', value: 'Finish & Merge -> Print / Export All 100 PDFs!', checked: true },
      ],
      calloutBadges: [
        { num: '1', label: 'Excel Row 1 = Headers', detail: 'Keep clean single-row headers in Excel so field names appear neatly' },
        { num: '2', label: 'Preview Toggle First', detail: 'Check longest & shortest names using << Prev / Next >> arrows' },
      ],
      caption: 'Figure 2.49: Mailings ribbon connecting an Excel student roster to dynamic Word template merge fields.',
    },
  },
  {
    code: '2.50',
    title: 'Final Document QA Checklist, Print Preview (`Ctrl+P`) & Assessment Readiness',
    body: [
      'Congratulations! You have completed all **50 illustrated Microsoft Word slides**—from window basics, clean typing, and `¶` formatting marks through Styles, Section Breaks, Headers/Footers, Tables, Mail Merge, and Track Changes.',
      'Before printing or exporting your final PDF—or launching your **Module II Word Processing Exam**—run through this **5-Point Final Polish Audit**!',
    ],
    bullets: [
      '1. Toggle `¶` Show/Hide On: Verify zero stray blank trailing pages or accidental `··` double spaces remain.',
      '2. Update All Dynamic Fields (`Ctrl + A` -> press **`F9`**): Refreshes Table of Contents page numbers & table `=SUM()` formulas cleanly!',
      '3. Run `Review -> Proofing (F7)` + Clear Review Markups: Accept/stop Track Changes and delete internal Comments.',
      '4. Inspect Print Preview (`Ctrl + P`): Flip quickly through thumbnail pages to ensure Headings aren’t stranded at page bottoms (`Keep with next`).',
      '5. Export Clean Copy (`F12 -> PDF`) and keep `.docx` archived—now test yourself on **Set A & Set B (50 Qs)** below!',
    ],
    notes:
      'Memorize **`Ctrl + A` then `F9`** as your final finishing ritual on long Word reports! In two keystrokes, Word updates every Page Number field, Table of Contents page reference, and Table formula (`=SUM(ABOVE)`) simultaneously right before you press **`F12 -> PDF`**!',
    visual: {
      kind: 'word-dialog',
      ribbonTab: 'File',
      ribbonButtons: ['¶ X-Ray Check', 'Ctrl+A -> F9 Update TOC', 'F7 Proofing', 'Ctrl+P Print Preview', 'F12 -> Export PDF'],
      docTitle: 'Final_Publication_Checklist.docx — Word',
      dialogTitle: '5-Point Pre-Delivery & Certification Polish Audit',
      dialogFields: [
        { label: '1. Show/Hide (¶) Cleanup', value: 'Zero trailing empty pages or double spaces', checked: true },
        { label: '2. Refresh Fields (Ctrl+A -> F9)', value: 'Table of Contents + Table =SUM() Updated', checked: true },
        { label: '3. Proofing & Review Cleanup', value: 'F7 complete; zero leftover Track Changes', checked: true },
        { label: '4. Ctrl+P Full Page Scan + F12 PDF', value: 'Verified clean on A4; PDF copy exported!', checked: true },
      ],
      calloutBadges: [
        { num: '1', label: '50 Slides Complete!', detail: 'Full workplace & exam MS Word foundation mastered' },
        { num: '2', label: 'Set A / B Next', detail: 'Aim for 70% (35/50) or higher to earn Academy XP & Certificate!' },
      ],
      caption: 'Figure 2.50: Final quality verification workflow prior to client PDF delivery or module assessment.',
    },
  },
];
