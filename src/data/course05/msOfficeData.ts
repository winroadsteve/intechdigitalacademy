import type { CourseModuleData } from '../../types/academy';
import { MODULE_2_SET_A, MODULE_2_SET_B } from '../course01/module2Questions';
import { MODULE_3_SET_A, MODULE_3_SET_B } from '../course01/module3Questions';
import { MODULE_4_SET_A, MODULE_4_SET_B } from '../course01/module4Questions';
import { MODULE_5_SET_A, MODULE_5_SET_B } from '../course01/module5Questions';

export const COURSE_05_INFO = {
  code: 'Best Seller · Office',
  title: 'Windows OS & Microsoft Office Productivity Suite',
  subtitle:
    'Complete 4-module workplace suite covering Windows OS, Microsoft Word, Excel Spreadsheet Essentials, and PowerPoint with built-in audio and 400 exam questions.',
  totalModules: 4,
  questionsPerSet: 50,
  setsPerModule: 2,
  totalQuestions: 400,
};

export const COURSE_05_MODULES: CourseModuleData[] = [
  {
    id: 'course01-mod-2',
    romanNumeral: 'I',
    moduleNumber: 1,
    pageRef: 17,
    title: 'Introduction to Windows Operating System',
    subtitle: 'OS versions, Control Panel, user accounts, file & folder management, ZIP compression, and Windows Accessories.',
    learningObjectives: [
      'Describe and use different versions and editions of the Windows operating system.',
      'Use Control Panel features of Windows to configure hardware, network, date/time, and display.',
      'Create and manage user accounts in Windows (Administrator vs Standard accounts).',
      'Perform file and folder operations: creating, copying, moving, renaming, deleting, and restoring from Recycle Bin.',
      'Apply file compression and decompression techniques (.zip archives) for efficient storage and sharing.',
      'Operate built-in Windows Accessories: WordPad, Notepad, Calculator, Paint, and Windows Help.',
    ],
    sections: [
      {
        code: '1.1',
        title: 'Learning Objectives',
        body: [
          'An Operating System (OS) is the master software layer bridging hardware and user applications. Microsoft Windows provides a graphical desktop, File Explorer, security controls, and essential built-in tools.',
        ],
      },
      {
        code: '1.2',
        title: 'Introduction to Windows Desktop & File Explorer',
        body: [
          'Microsoft Windows evolved from early graphical shells (Windows 3.1, 95, XP) through Windows 7, Windows 8/8.1, Windows 10, and Windows 11. Each modern version centers on a Desktop, Icons, Start Menu, Taskbar, and Notification Area (System Tray).',
          'In Windows Explorer / File Explorer (Win + E), storage drives (such as C: for system files and D: for user data) organize files into hierarchical directories called folders.',
        ],
      },
      {
        code: '1.3',
        title: 'Control Panel & System Settings',
        body: [
          'The Windows Control Panel (alongside the modern Settings app) serves as the administrative hub for customizing system behavior, hardware, and accounts.',
        ],
        bullets: [
          'System & Security: Check Windows edition, Firewall, Backup, and Power Options.',
          'User Accounts: Create Standard or Administrator accounts, set passwords, and adjust account types.',
          'Appearance & Personalization: Configure themes, screen resolution, taskbar behavior, and fonts.',
          'Programs & Features: Uninstall or repair installed desktop applications cleanly.',
          'Clock, Language, Region & Devices and Printers: Set timezone, keyboard layout, mouse pointer speed, and default printers.',
        ],
      },
      {
        code: '1.4',
        title: 'Working with Files & Folders',
        body: [
          'Clean file organization prevents lost work. Windows organizes files by name and extension (for example, .txt, .docx, .xlsx, .jpg) inside nested folders.',
        ],
        bullets: [
          'Creating Folders: Right-click empty area -> New -> Folder, or press Ctrl + Shift + N in File Explorer.',
          'Copying & Moving: Select item -> Ctrl + C (Copy) or Ctrl + X (Cut) -> navigate to destination -> Ctrl + V (Paste).',
          'Deleting & Restoring: Pressing Delete sends items to the Recycle Bin where they can be Restored; Shift + Delete bypasses the Recycle Bin permanently.',
          'Renaming: Select item -> press F2 (or right-click -> Rename), enter the new name, and press Enter while preserving the extension.',
        ],
      },
      {
        code: '1.5',
        title: 'File Compression and Decompression (.zip)',
        body: [
          'File compression reduces file size and bundles multiple files or folders into a single portable `.zip` archive—ideal for emailing attachments or saving disk space.',
        ],
        bullets: [
          'Compress (Zip): Select files/folders -> Right-click -> Send to -> Compressed (zipped) folder.',
          'Decompress (Extract): Right-click the .zip archive -> Extract All -> pick destination folder and click Extract.',
        ],
      },
      {
        code: '1.6',
        title: 'Windows Accessories',
        body: [
          'Windows ships with lightweight built-in productivity and utility programs inside Start -> Windows Accessories.',
        ],
        table: {
          headers: ['Accessory', 'Default Format / Mode', 'Best Use Case'],
          rows: [
            ['WordPad', '.rtf / .docx', 'Basic formatted letters, bold/color text, embedded images'],
            ['Notepad', '.txt (Plain Text)', 'Quick unformatted notes, config scripts, HTML/batch edits'],
            ['Calculator', 'Standard / Scientific / Programmer', 'Arithmetic, unit conversion, binary/hex calculation'],
            ['Paint', '.png / .jpg / .bmp', 'Quick sketches, resizing, cropping screenshots'],
            ['Help (F1)', 'Windows Help & Support', 'Searching built-in OS guides and troubleshooting steps'],
          ],
        },
      },
      {
        code: '1.7',
        title: 'Let Us Sum Up',
        body: [
          'Navigating Windows comfortably means managing accounts and settings via Control Panel, organizing folders without losing files (knowing Delete vs Shift + Delete), bundling attachments with ZIP compression, and choosing the right built-in accessory for quick tasks.',
        ],
      },
    ],
    setA: MODULE_2_SET_A,
    setB: MODULE_2_SET_B,
  },
  {
    id: 'course01-mod-3',
    romanNumeral: 'II',
    moduleNumber: 2,
    pageRef: 30,
    title: 'Word Processing Package (Microsoft Word)',
    subtitle: 'Document creation, text & paragraph styling, headers/footers, page setup, pictures, and tables.',
    learningObjectives: [
      'Work confidently with Microsoft Word, the standard office word processor.',
      'Create, save (.docx / .pdf), open existing documents, and exit MS Word safely.',
      'Identify the components of the MS Word document window (Title Bar, Ribbon, Ruler, Status Bar).',
      'Format text and paragraphs (alignment, spacing, indents, Format Painter).',
      'Build bulleted and numbered lists, headers, footers, and dynamic page numbers.',
      'Configure Page Setup (margins, portrait/landscape orientation, paper size) and insert pictures and shapes.',
      'Create tables, add/delete rows & columns, and merge or split cells.',
    ],
    sections: [
      {
        code: '2.1',
        title: 'Word Processing Overview (.docx vs .pdf)',
        body: [
          'A word processor replaces manual typewriters with flexible digital drafting—letting you compose, revise, format, spell-check, and print reports, letters, CVs, and proposals cleanly.',
          'Microsoft Word is the global office standard across businesses, government agencies, banks, and universities. Mastering its core tools immediately raises the quality of every workplace document you produce.',
        ],
        bullets: [
          'Native Format (.docx): Editable Word Open XML format supporting tables, styles, headers, and comments.',
          'Export Format (.pdf): Fixed-layout document format ideal for emailing CVs and official forms so layout never shifts.',
        ],
      },
      {
        code: '2.2',
        title: 'Starting MS Word & Understanding Window Components',
        body: [
          'Launch Microsoft Word from Start -> Microsoft Word, click the pinned taskbar icon, or press Win + R and type `winword` followed by Enter.',
          'Knowing the anatomy of the Word workspace helps you locate tools rapidly without hunting through menus.',
        ],
        table: {
          headers: ['Window Component', 'Location', 'Primary Role'],
          rows: [
            ['Title Bar & Quick Access Toolbar', 'Top edge', 'Shows document filename plus quick Save, Undo (Ctrl+Z), and Redo (Ctrl+Y)'],
            ['The Ribbon (Tabs & Groups)', 'Below Title Bar', 'Organizes commands under Home, Insert, Design, Layout, References, Review, View'],
            ['Horizontal & Vertical Rulers', 'Top & left of page', 'Displays margins, tab stops, and paragraph indentations'],
            ['Document Canvas & Insertion Point', 'Center workspace', 'White typing area where the blinking vertical cursor inserts text'],
            ['Status Bar & Zoom Slider', 'Bottom edge', 'Shows active Page X of Y, Word Count, View mode, and Zoom percentage'],
          ],
        },
      },
      {
        code: '2.3',
        title: 'Creating, Saving, Opening & Closing Documents',
        body: [
          'Every new blank file opens with a temporary title such as Document1. Always save early and develop a keyboard habit of pressing Ctrl + S every few minutes.',
          'Use Save As (F12) whenever you need a separate copy, a new folder location, or a read-only PDF version for clients or hiring managers.',
        ],
        bullets: [
          'New Blank Document: File -> New -> Blank document, or press Ctrl + N.',
          'Save Updates: Ctrl + S updates the current `.docx` file immediately.',
          'Save As / Export PDF: Press F12 -> pick PDF in "Save as type" to create a clean uneditable handout.',
          'Open Existing File: Ctrl + O or File -> Open -> Browse or Recent Documents.',
          'Close Document vs Exit Word: Ctrl + W closes only the current document; Alt + F4 exits Word.',
        ],
      },
      {
        code: '2.4',
        title: 'Character Formatting, Font Styles & Find/Replace',
        body: [
          'Clear typography signals professionalism. Select text first (click and drag, double-click a word, or triple-click a paragraph), then format via the Home -> Font group.',
          'Use Ctrl + F (Find) to locate words instantly and Ctrl + H (Replace) to swap names or figures across dozens of pages in one click.',
        ],
        bullets: [
          'Font Family & Size: Body text typically uses Calibri, Aptos, Arial, or Times New Roman at 11–12 pt; headings step up to 14–18 pt.',
          'Emphasis Shortcuts: Ctrl + B (Bold), Ctrl + I (Italic), Ctrl + U (Underline).',
          'Scientific Notation: Subscript (Ctrl + =) for H2O and Superscript (Ctrl + Shift + +) for 10^2 or 1st.',
          'Change Case (Shift + F3): Cycles cleanly between lowercase, UPPERCASE, and Capitalize Each Word.',
        ],
      },
      {
        code: '2.5',
        title: 'Paragraph Alignment, Spacing & Clipboard Tools',
        body: [
          'Paragraph formatting controls how lines sit between the left and right margins. Apply paragraph settings from Home -> Paragraph without inserting empty Enter lines everywhere.',
        ],
        table: {
          headers: ['Action / Control', 'Keyboard Shortcut / Menu', 'Best Practical Use'],
          rows: [
            ['Left / Center / Right / Justify', 'Ctrl+L / Ctrl+E / Ctrl+R / Ctrl+J', 'Left for letters; Center for titles; Justify for formal reports'],
            ['Line Spacing', 'Home -> Line & Paragraph Spacing', 'Use 1.15 or 1.5 for readable reports; Double (2.0) for academic drafts'],
            ['Cut / Copy / Paste', 'Ctrl+X / Ctrl+C / Ctrl+V', 'Move or duplicate selected text, images, or tables'],
            ['Format Painter', 'Home -> Clipboard -> Format Painter', 'Clone exact font + color styling from one heading to others'],
          ],
        },
      },
      {
        code: '2.6',
        title: 'Bulleted, Numbered & Multi-Level Lists',
        body: [
          'Lists break dense walls of text into scannable points. Choose bullets for unordered collections and numbers for ranked items or step-by-step instructions.',
          'Press Tab at the start of a list item to indent deeper, and Shift + Tab to promote it back up one level.',
        ],
      },
      {
        code: '2.7',
        title: 'Headers, Footers, Page Setup & Illustrations',
        body: [
          'Headers (top margin) and Footers (bottom margin) repeat key identifiers—such as document titles, company names, and dynamic Page Numbers—across every page automatically.',
          'Configure Page Setup on the Layout tab before printing: set paper size (A4 / Letter), Orientation (Portrait or Landscape), Margins, and Manual Page Breaks (Ctrl + Enter).',
        ],
        bullets: [
          'Insert -> Pictures / Shapes / Icons: Enhance proposals with logos, flow arrows, and callout boxes.',
          'Wrap Text (Square / Tight / Top and Bottom): Controls how paragraphs flow cleanly around inserted graphics.',
          'Proportional Resizing: Always drag corner handles so logos and photos never look stretched.',
        ],
      },
      {
        code: '2.8',
        title: 'Working with Tables, Merging/Splitting & Summary',
        body: [
          'Tables present invoices, schedules, and comparison figures cleanly using intersecting Rows (horizontal) and Columns (vertical) forming Cells.',
        ],
        table: {
          headers: ['Table Operation', 'Ribbon Command / Shortcut', 'Outcome'],
          rows: [
            ['Navigate / Add Row', 'Tab key inside cells', 'Moves to next cell; adds a new row from bottom-right cell'],
            ['Insert Row or Column', 'Table Layout -> Rows & Columns', 'Insert Above, Below, Left, or Right cleanly'],
            ['Merge Cells', 'Select adjacent cells -> Merge Cells', 'Combines cells into one spanning header cell'],
            ['Split Cells / Table', 'Select cell -> Split Cells', 'Divides one cell into sub-rows/columns'],
            ['Delete Rows/Columns', 'Table Layout -> Delete', 'Removes unwanted rows, columns, or entire table cleanly'],
          ],
        },
      },
    ],
    setA: MODULE_3_SET_A,
    setB: MODULE_3_SET_B,
  },
  {
    id: 'course01-mod-4',
    romanNumeral: 'III',
    moduleNumber: 3,
    pageRef: 57,
    title: 'Spreadsheet Basics (Microsoft Excel Essentials)',
    subtitle: 'Rows, columns, cell addressing, workbook management, merging cells, everyday formulas, and starter charts.',
    learningObjectives: [
      'Explain spreadsheet architecture and start MS Excel cleanly.',
      'Distinguish workbooks, worksheets, rows, columns, cells, and cell ranges (e.g., A1:C5).',
      'Create, save (.xlsx / .csv), rename tabs, and close workbooks safely.',
      'Enter, edit (F2), format, wrap, and AutoFill data using the Fill Handle.',
      'Write everyday formulas starting with =, apply SUM, AVERAGE, MIN, MAX, COUNT, IF, and build live Charts.',
    ],
    sections: [
      {
        code: '3.1',
        title: 'Why Spreadsheets Power Workplaces',
        body: [
          'Microsoft Excel is an electronic spreadsheet built to organize numbers, calculate totals automatically, manage payroll, track inventory, and uncover trends visually.',
          'Once you finish this MS-Office overview module, check out our dedicated Excel Mastery & Data Analytics course for deeper XLOOKUP, PivotTables, Power Query, and interactive formula labs.',
        ],
      },
      {
        code: '3.2',
        title: 'Starting MS Excel, Name Box & Formula Bar',
        body: [
          'Launch Microsoft Excel from Start -> Microsoft Excel, or open Run (Win + R), type `excel`, and press Enter.',
        ],
        bullets: [
          'Name Box: Displays the active cell address (e.g., D5) or lets you type an address and press Enter to jump straight there.',
          'Formula Bar: Shows the true underlying formula (e.g., `=B2*C2`) even when the cell displays a formatted Naira amount.',
          'Ribbon & Sheet Tabs: Ribbon tabs group Home, Insert, Page Layout, Formulas, and Data commands; Sheet Tabs sit along the bottom-left.',
        ],
      },
      {
        code: '3.3',
        title: 'Workbooks, Worksheets, Rows, Columns & Cell Ranges',
        body: [
          'An Excel file saved as `.xlsx` is a Workbook containing one or more Worksheet tabs (Sheet1, Sheet2). Each modern worksheet holds 16,384 Columns (A to XFD) and 1,048,576 Rows.',
        ],
        table: {
          headers: ['Concept', 'Notation / Limit', 'Practical Example'],
          rows: [
            ['Workbook vs Worksheet', '.xlsx file vs inner tabs', '1 Sales_2026 Workbook holding Q1, Q2, Q3 Worksheet tabs'],
            ['Cell Address', 'Column Letter + Row Number', 'B4 (Column B intersecting Row 4)'],
            ['Cell Range', 'TopLeft:BottomRight', 'B2:D10 (rectangular block of 27 cells)'],
            ['Save / Save As / New', 'Ctrl+S / F12 / Ctrl+N', 'Save `.xlsx` natively or export `.csv` for raw data'],
          ],
        },
      },
      {
        code: '3.4',
        title: 'Entering Data, Editing (F2), Wrapping & AutoFill',
        body: [
          'Plain text aligns Left by default, whereas valid numbers, currencies, and dates align Right. Press F2 to edit an active cell in place without overwriting everything.',
        ],
        bullets: [
          'Fill Handle: Drag the tiny green square at the bottom-right corner of a selected cell to copy formulas or continue sequences.',
          'Number Formatting: Apply Currency (₦ / $), Percentage (%), Comma thousands separators, and Decimal places from Home -> Number.',
          'Fixing ####### Errors: Double-click the right border of a narrow column header to AutoFit width instantly.',
        ],
      },
      {
        code: '3.5',
        title: 'Essential Formulas & Building Charts',
        body: [
          'Every Excel formula begins with `=`. Always reference cell addresses (`=B2*C2`) instead of raw hard-coded numbers so totals recalculate automatically.',
        ],
        table: {
          headers: ['Function', 'Example Syntax', 'What It Computes'],
          rows: [
            ['SUM', '=SUM(B2:B10)', 'Adds all numbers in B2:B10 (Quick AutoSum shortcut: Alt + =)'],
            ['AVERAGE', '=AVERAGE(B2:B10)', 'Calculates arithmetic mean across numeric cells'],
            ['MIN / MAX', '=MIN(B2:B10) / =MAX(B2:B10)', 'Finds the lowest or highest figure in the range'],
            ['COUNT / COUNTA', '=COUNT(A1:A10) / =COUNTA(A1:A10)', 'COUNT counts numbers only; COUNTA counts all non-empty cells'],
            ['IF Conditional', '=IF(C2>=50, "Pass", "Fail")', 'Outputs one label when True, another when False'],
          ],
        },
      },
    ],
    setA: MODULE_4_SET_A,
    setB: MODULE_4_SET_B,
  },
  {
    id: 'course01-mod-5',
    romanNumeral: 'IV',
    moduleNumber: 4,
    pageRef: 71,
    title: 'Presentation Package (Microsoft PowerPoint)',
    subtitle: 'Slide deck creation, window views, themes, custom animations, transitions, and live slide-show delivery.',
    learningObjectives: [
      'Start MS PowerPoint and identify all key window components and presentation views.',
      'Create new presentations, insert slides (Ctrl+M), choose layouts, and duplicate/reorder slides.',
      'Apply Design Templates / Themes, Slide Sizes (16:9 / 4:3), and Slide Master elements.',
      'Configure Custom Animations and Slide Transitions cleanly across a deck.',
      'Save (.pptx, .ppsx, .pdf) and run live shows (F5 / Shift+F5 / B / W / Esc).',
    ],
    sections: [
      {
        code: '4.1',
        title: 'Effective Visual Presentations',
        body: [
          'Microsoft PowerPoint turns reports, project pitches, training lessons, and business updates into clear visual Slides projected onto screens or shared online.',
          'Great slides never cram entire paragraphs onto a wall—they highlight crisp headlines, short bullet phrases, strong charts, and clean visual pacing while you explain details aloud.',
        ],
      },
      {
        code: '4.2',
        title: 'PowerPoint Window Anatomy & Views',
        body: [
          'Launch PowerPoint via Start -> Microsoft PowerPoint, or open Run (Win + R), type `powerpnt`, and press Enter.',
        ],
        table: {
          headers: ['View / Pane', 'Role in Workflow', 'When to Switch'],
          rows: [
            ['Slide Thumbnail Pane (Left)', 'Mini previews of slide order', 'Drag thumbnails up/down to reorder slides'],
            ['Slide Canvas (Center)', 'Main editing surface with Placeholders', 'Add titles, bullets, images, and charts'],
            ['Speaker Notes Pane (Bottom)', 'Private presenter talking points', 'Store scripts hidden from projector audience'],
            ['Slide Sorter View', 'Grid overview of every slide at once', 'Delete, duplicate, or rearrange large decks quickly'],
            ['Slide Show', 'Full presentation playback', 'Deliver live talks with animations and timings'],
          ],
        },
      },
      {
        code: '4.3',
        title: 'Decks, Layouts, Themes & Slide Master',
        body: [
          'Press Ctrl + N to open a new presentation, and Ctrl + M to insert a new slide. Open View -> Slide Master so a logo or footer placed once appears uniformly across every layout.',
        ],
      },
      {
        code: '4.4',
        title: 'Animations, Transitions & Live Slide Show Shortcuts',
        body: [
          'Animations move individual objects on a slide, while Slide Transitions control movement between slides. Keep one subtle transition across the whole deck.',
        ],
        table: {
          headers: ['Live Show Shortcut', 'Action During Presentation'],
          rows: [
            ['F5 / Shift + F5', 'Start Slide Show from Slide 1 / Start from Current Slide'],
            ['Space / Enter / Right Arrow', 'Advance to next animation step or next slide'],
            ['B / W', 'Pause with Black or White blank screen to focus attention on speaker'],
            ['Ctrl + P / Esc', 'Turn pointer into live Pen annotation / Exit Slide Show'],
          ],
        },
      },
    ],
    setA: MODULE_5_SET_A,
    setB: MODULE_5_SET_B,
  },
];
