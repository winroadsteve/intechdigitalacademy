import type { CourseModuleData } from '../../types/academy';
import { MODULE_1_SET_A, MODULE_1_SET_B } from './module1Questions';
import { MODULE_2_SET_A, MODULE_2_SET_B } from './module2Questions';
import { MODULE_3_SET_A, MODULE_3_SET_B } from './module3Questions';
import { MODULE_4_SET_A, MODULE_4_SET_B } from './module4Questions';
import { MODULE_5_SET_A, MODULE_5_SET_B } from './module5Questions';

export const COURSE_01_INFO = {
  code: 'Course: 01',
  title: 'Introduction to Computer, Windows OS & MS-Office Software',
  subtitle:
    'Complete 5-module foundational curriculum with structured study notes, built-in audio playback, and two full 50-question assessment sets (Set A & Set B) per module.',
  totalModules: 5,
  questionsPerSet: 50,
  setsPerModule: 2,
  totalQuestions: 500,
};

export const COURSE_01_MODULES: CourseModuleData[] = [
  {
    id: 'course01-mod-1',
    romanNumeral: 'I',
    moduleNumber: 1,
    pageRef: 6,
    title: 'Basics of Computer',
    subtitle: 'Architecture, characteristics, I/O interaction, storage hierarchy, memory units & basic software tools.',
    learningObjectives: [
      'Define computer and explain the Input -> Process -> Output -> Storage cycle.',
      'State the key characteristics of a computer (speed, accuracy, diligence, versatility, storage, automation).',
      'Identify the basic components of a computer system (CPU, ALU, CU, Memory, Motherboard, Buses).',
      'Use and connect various input-output devices safely via standard ports and connectors.',
      'Explain computer storage and memory (Primary RAM/ROM/Cache vs Secondary HDD/SSD/Optical/USB).',
      'Define bits, bytes, and units of measure for computer memory and storage (KB, MB, GB, TB).',
      'Describe essential computer software tools used for official as well as personal purposes.',
    ],
    sections: [
      {
        code: '1.1',
        title: 'Learning Objectives',
        body: [
          'This opening module builds a solid mental model of how personal computers work from power-on to daily productivity. Mastering hardware fundamentals makes every higher-level application—Windows, Word, Excel, and PowerPoint—far easier to operate and troubleshoot.',
        ],
      },
      {
        code: '1.2',
        title: 'Introduction',
        body: [
          'Derived from the Latin word "computare" (to calculate or count), a computer is a programmable electronic machine that accepts raw data as input, processes it according to stored instructions, produces meaningful information as output, and preserves results for future reuse.',
          'Every task you perform—from typing an official memo to running payroll formulas—follows the IPO (Input -> Process -> Output) cycle backed by Storage.',
        ],
      },
      {
        code: '1.3',
        title: 'Basics of Computer',
        body: [
          'A complete computer system combines Hardware (physical electronic and mechanical parts you can touch) with Software (instructions and programs that tell hardware what to do).',
          'At the center of hardware sits the Central Processing Unit (CPU)—composed of the Arithmetic Logic Unit (ALU) for math and comparisons, the Control Unit (CU) for directing instruction flow, and high-speed Registers—mounted on the Motherboard.',
        ],
        bullets: [
          'Data vs. Information: Data represents raw, unorganized facts; Information is processed, structured data ready for decisions.',
          'Hardware Components: System unit, motherboard, CPU, RAM, power supply (SMPS), and peripheral devices.',
          'Software Layers: System software (Operating System, device drivers) and Application software (office suites, browsers).',
        ],
      },
      {
        code: '1.3.1',
        title: 'Characteristics of Computer',
        body: [
          'Computers outperform manual calculation across six core operational traits—while remembering the principle of GIGO (Garbage In, Garbage Out): a computer only executes what humans instruct it to do.',
        ],
        bullets: [
          'Speed: Executes millions to billions of instructions per second (MIPS / GHz).',
          'Accuracy: Produces consistently exact results when fed accurate input and bug-free instructions.',
          'Diligence: Works continuously without fatigue, boredom, or loss of concentration.',
          'Versatility: Switches seamlessly from writing documents to accounting, design, or communication.',
          'Storage Capacity: Retains vast archives of files instantly searchable whenever needed.',
          'No IQ / Zero Feelings: Possesses no independent emotion or judgment outside programmed logic.',
        ],
      },
      {
        code: '1.4',
        title: 'Interacting with Computer',
        body: [
          'Users communicate with a computer through Input Devices (translating human actions into binary signals) and receive feedback through Output Devices (translating binary results into human-readable visuals, print, or sound).',
        ],
        bullets: [
          'Common Input Devices: Keyboard, Mouse, Touchpad, Scanner, Microphone, Webcam, Barcode Reader, Joystick.',
          'Common Output Devices: Monitor (LCD/LED soft copy), Printer (Inkjet/Laser hard copy), Speakers, Headphones, Projector.',
        ],
      },
      {
        code: '1.4.1',
        title: 'Connecting Input-Output Devices',
        body: [
          'Modern computers connect peripherals via standardized ports or wireless radios. Matching each connector carefully without forcing pins protects both cables and motherboard ports.',
        ],
        table: {
          headers: ['Port / Interface', 'Typical Connected Devices', 'Key Characteristic'],
          rows: [
            ['USB (Type-A / Type-C)', 'Keyboard, mouse, flash drive, printer, external SSD', 'Hot-swappable universal plug-and-play'],
            ['HDMI / DisplayPort / VGA', 'Monitors, TVs, classroom projectors', 'HDMI carries HD video + audio; VGA carries analog video'],
            ['3.5 mm Audio Jack', 'Headphones, speakers, microphones', 'Green = Speaker/Line Out; Pink = Mic In'],
            ['RJ-45 Ethernet', 'Wired LAN / broadband router cable', 'Stable high-speed local network connection'],
            ['Bluetooth / Wi-Fi', 'Wireless keyboards, headsets, printers', 'Cable-free short-range / local radio link'],
          ],
        },
      },
      {
        code: '1.6',
        title: 'Use of Storage Devices',
        body: [
          'Computer storage is divided into Primary Memory (directly accessed by the CPU) and Secondary Storage (long-term non-volatile retention).',
        ],
        bullets: [
          'RAM (Random Access Memory): Fast volatile workspace holding active OS and open apps; clears when power turns off.',
          'ROM (Read-Only Memory): Non-volatile firmware (BIOS/UEFI) holding startup instructions.',
          'Cache Memory: Ultra-fast SRAM inside/beside the CPU buffering frequent instructions.',
          'Secondary Storage: SSD (Solid State Drive — fast flash storage), HDD (magnetic spinning platters), USB Flash Drives, SD Cards, and Optical Discs (CD/DVD).',
        ],
      },
      {
        code: '1.6.1',
        title: 'Units of Measure for Computer Memory and Storage',
        body: [
          'Digital computers operate on binary electricity (Off = 0, On = 1). Every letter, pixel, and number is encoded using combinations of Bits grouped into Bytes.',
        ],
        table: {
          headers: ['Unit', 'Equivalent Size', 'Practical Context'],
          rows: [
            ['1 Bit (b)', '0 or 1', 'Smallest binary unit of data'],
            ['1 Nibble', '4 Bits', 'Half a byte (one hex digit)'],
            ['1 Byte (B)', '8 Bits', 'Stores roughly 1 ASCII character (e.g., "A")'],
            ['1 Kilobyte (KB)', '1,024 Bytes', 'Short plain-text note or tiny icon'],
            ['1 Megabyte (MB)', '1,024 KB', 'High-res photo or short MP3 song (~3–5 MB)'],
            ['1 Gigabyte (GB)', '1,024 MB', 'RAM capacity (8–16 GB) or HD movie'],
            ['1 Terabyte (TB)', '1,024 GB', 'Modern laptop SSD / external backup drive'],
          ],
        },
      },
      {
        code: '1.7',
        title: 'Basic Use of Computer Tools',
        body: [
          'Beyond hardware, daily personal and official work relies on core software tools: Operating Systems (Windows), Office Productivity Suites (Word, Excel, PowerPoint), Web Browsers (Edge, Chrome), Email & Communication clients, File Archivers (ZIP), Antivirus utilities, and PDF readers.',
        ],
      },
      {
        code: '1.8',
        title: 'Let Us Sum Up',
        body: [
          'Computers turn raw data into useful information rapidly and accurately via the CPU, primary memory, secondary storage, and I/O peripherals. Understanding memory units (bits to terabytes) and safe device connections prepares you to navigate Windows OS and Office applications confidently.',
        ],
      },
    ],
    setA: MODULE_1_SET_A,
    setB: MODULE_1_SET_B,
  },
  {
    id: 'course01-mod-2',
    romanNumeral: 'II',
    moduleNumber: 2,
    pageRef: 17,
    title: 'Introduction to Windows Operating System',
    subtitle: 'OS versions, Control Panel, user accounts, file & folder management, ZIP compression, and Windows Accessories.',
    learningObjectives: [
      'Describe and use different versions and editions of the Windows operating system.',
      'Use Control Panel features of Windows to configure hardware, network, date/time, and display.',
      'Create and manage user accounts in Windows (Administrator vs Standard accounts).',
      'Perform file and folder operations: creating, copying, moving, renaming, deleting, and restoring from Recycle Bin.',
      'Apply file compression and decompression techniques (.zip archives) for efficient storage and sharing.',
      'Operate built-in Windows Accessories: WordPad, Notepad, Calculator, Paint, Games, and Windows Help.',
    ],
    sections: [
      {
        code: '2.1',
        title: 'Learning Objectives',
        body: [
          'An Operating System (OS) is the master software layer bridging hardware and user applications. Microsoft Windows provides a graphical desktop, File Explorer, security controls, and essential built-in tools.',
        ],
      },
      {
        code: '2.2',
        title: 'Introduction',
        body: [
          'Microsoft Windows evolved from early graphical shells (Windows 3.1, 95, XP) through Windows 7, Windows 8/8.1, Windows 10, and Windows 11. Each modern version centers on a Desktop, Icons, Start Menu, Taskbar, and Notification Area (System Tray).',
          'In Windows Explorer / File Explorer (Win + E), storage drives (such as C: for system files and D: for user data) organize files into hierarchical directories called folders.',
        ],
      },
      {
        code: '2.3',
        title: 'Control Panel',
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
        code: '2.4',
        title: 'Working with Windows',
        body: [
          'Clean file organization prevents lost work. Windows organizes files by name and extension (for example, .txt, .docx, .xlsx, .jpg) inside nested folders.',
        ],
        bullets: [
          '2.4.1 Creating Folders: Right-click empty area -> New -> Folder, or press Ctrl + Shift + N in File Explorer.',
          '2.4.2 Copying Files or Folders: Select item -> Ctrl + C (Copy) -> navigate to destination -> Ctrl + V (Paste). (Use Ctrl + X to Move/Cut.)',
          '2.4.3 Deleting & Restoring: Pressing Delete sends items to the Recycle Bin where they can be Restored; Shift + Delete bypasses the Recycle Bin permanently.',
          '2.4.4 Renaming Files or Folders: Select item -> press F2 (or right-click -> Rename), enter the new name, and press Enter while preserving the extension.',
        ],
      },
      {
        code: '2.5',
        title: 'File Compression and Decompression',
        body: [
          'File compression reduces file size and bundles multiple files or folders into a single portable `.zip` archive—ideal for emailing attachments or saving disk space.',
        ],
        bullets: [
          'Compress (Zip): Select files/folders -> Right-click -> Send to -> Compressed (zipped) folder.',
          'Decompress (Extract): Right-click the .zip archive -> Extract All -> pick destination folder and click Extract.',
        ],
      },
      {
        code: '2.6',
        title: 'Windows Accessories',
        body: [
          'Windows ships with lightweight built-in productivity and utility programs inside Start -> Windows Accessories.',
        ],
        table: {
          headers: ['Accessory', 'Default Format / Mode', 'Best Use Case'],
          rows: [
            ['2.6.1 WordPad', '.rtf / .docx', 'Basic formatted letters, bold/color text, embedded images'],
            ['2.6.2 Notepad', '.txt (Plain Text)', 'Quick unformatted notes, config scripts, HTML/batch edits'],
            ['2.6.3 Calculator', 'Standard / Scientific / Programmer', 'Arithmetic, unit conversion, binary/hex calculation'],
            ['2.6.4 Paint', '.png / .jpg / .bmp', 'Quick sketches, resizing, cropping screenshots'],
            ['2.6.5 Games', 'Built-in casual classics', 'Mouse control, strategic familiarity (Solitaire, Minesweeper)'],
            ['2.6.6 Help (F1)', 'Windows Help & Support', 'Searching built-in OS guides and troubleshooting steps'],
          ],
        },
      },
      {
        code: '2.7',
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
    romanNumeral: 'III',
    moduleNumber: 3,
    pageRef: 30,
    title: 'Word Processing Package (Microsoft Word)',
    subtitle: 'Document creation, text & paragraph styling, headers/footers, page setup, pictures, and tables.',
    learningObjectives: [
      'Work confidently with Microsoft Word, the standard office word processor.',
      'Create, save (.docx / .pdf), open existing documents, and exit MS Word safely.',
      'Identify the components of the MS Word document window (Title Bar, Ribbon, Ruler, Status Bar).',
      'Format text (font, size, bold, italic, underline, case, sub/superscript) and paragraphs (alignment, spacing, indents).',
      'Copy, cut, paste, and clone formatting across selections cleanly.',
      'Build bulleted and numbered lists, headers, footers, and dynamic page numbers.',
      'Configure Page Setup (margins, portrait/landscape orientation, paper size) and insert pictures, clip-art, and shapes.',
      'Create tables, add/delete rows & columns, and merge or split cells.',
    ],
    sections: [
      {
        code: '3.1',
        title: 'Learning Objectives & Word Processing Overview',
        body: [
          'A word processor replaces manual typewriters with flexible digital drafting—letting you compose, revise, format, spell-check, and print reports, letters, CVs, and proposals cleanly.',
          'Microsoft Word is the global office standard across Nigerian businesses, government agencies, banks, and universities. Mastering its core tools immediately raises the quality of every workplace document you produce.',
        ],
        bullets: [
          'Native Format (.docx): Editable Word Open XML format supporting tables, styles, headers, and comments.',
          'Export Format (.pdf): Fixed-layout document format ideal for emailing CVs and official forms so layout never shifts.',
        ],
      },
      {
        code: '3.2',
        title: 'Starting MS Word & Understanding Window Components',
        body: [
          'Launch Microsoft Word from Start -> Microsoft Office -> Microsoft Word, click the pinned taskbar icon, or press Win + R and type `winword` followed by Enter.',
          'Knowing the anatomy of the Word workspace helps you locate tools rapidly without hunting through menus.',
        ],
        table: {
          headers: ['Window Component', 'Location', 'Primary Role'],
          rows: [
            ['Title Bar & Quick Access Toolbar', 'Top edge', 'Shows document filename plus quick Save, Undo (Ctrl+Z), and Redo (Ctrl+Y)'],
            ['The Ribbon (Tabs & Groups)', 'Below Title Bar', 'Organizes commands under Home, Insert, Design, Layout, References, Review, View'],
            ['Horizontal & Vertical Rulers', 'Top & left of page', 'Displays margins, tab stops, and paragraph indentations (Ctrl+Shift+L / View -> Ruler)'],
            ['Document Canvas & Insertion Point', 'Center workspace', 'White typing area where the blinking vertical cursor inserts text'],
            ['Status Bar & Zoom Slider', 'Bottom edge', 'Shows active Page X of Y, Word Count, View mode, and Zoom percentage'],
          ],
        },
      },
      {
        code: '3.3',
        title: 'Creating, Saving, Opening & Closing Documents',
        body: [
          'Every new blank file opens with a temporary title such as Document1. Always save early and develop a keyboard habit of pressing Ctrl + S every few minutes—especially during unstable power.',
          'Use Save As (F12) whenever you need a separate copy, a new folder location, or a read-only PDF version for clients or hiring managers.',
        ],
        bullets: [
          'New Blank Document: File -> New -> Blank document, or press Ctrl + N.',
          'Save Updates: Ctrl + S updates the current `.docx` file immediately.',
          'Save As / Export PDF: Press F12 -> pick PDF in "Save as type" to create a clean uneditable handout.',
          'Open Existing File: Ctrl + O or File -> Open -> Browse or Recent Documents.',
          'Close Document vs Exit Word: Ctrl + W closes only the current document; Alt + F4 exits Word (prompting to save unsaved changes).',
        ],
      },
      {
        code: '3.4',
        title: 'Character Formatting, Font Styles & Find/Replace',
        body: [
          'Clear typography signals professionalism. Select text first (click and drag, double-click a word, or triple-click a paragraph), then format via the Home -> Font group.',
          'For long documents, manual scrolling wastes time. Use Ctrl + F (Navigation / Find) to locate words instantly and Ctrl + H (Replace) to swap misspelled names or outdated figures across dozens of pages in one click.',
        ],
        bullets: [
          'Font Family & Size: Body text typically uses Calibri, Aptos, Arial, or Times New Roman at 11–12 pt; headings step up to 14–18 pt.',
          'Emphasis Shortcuts: Ctrl + B (Bold), Ctrl + I (Italic), Ctrl + U (Underline).',
          'Scientific Notation: Subscript (Ctrl + =) for H₂O and Superscript (Ctrl + Shift + +) for 10² or 1st.',
          'Change Case (Shift + F3): Cycles cleanly between lowercase, UPPERCASE, and Capitalize Each Word; Clear All Formatting resets messy pasted text.',
        ],
      },
      {
        code: '3.5',
        title: 'Paragraph Alignment, Spacing & Clipboard Tools',
        body: [
          'Paragraph formatting controls how lines sit between the left and right margins. Apply paragraph settings from Home -> Paragraph without inserting empty Enter lines everywhere.',
          'The Clipboard holds cut or copied text temporarily so you can reorganize memos and reports cleanly without retyping.',
        ],
        table: {
          headers: ['Action / Control', 'Keyboard Shortcut / Menu', 'Best Practical Use'],
          rows: [
            ['Left / Center / Right / Justify', 'Ctrl+L / Ctrl+E / Ctrl+R / Ctrl+J', 'Left for letters; Center for titles; Justify for formal reports'],
            ['Line Spacing', 'Home -> Line & Paragraph Spacing', 'Use 1.15 or 1.5 for readable reports; Double (2.0) for academic drafts'],
            ['Cut / Copy / Paste', 'Ctrl+X / Ctrl+C / Ctrl+V', 'Move or duplicate selected text, images, or tables'],
            ['Format Painter', 'Home -> Clipboard -> Format Painter', 'Clone exact font + color styling from one heading to others (double-click to lock)'],
          ],
        },
      },
      {
        code: '3.6',
        title: 'Bulleted, Numbered & Multi-Level Lists',
        body: [
          'Lists break dense walls of text into scannable points for busy managers and readers. Always choose bullets for collections without fixed order and numbers for ranked items or step-by-step instructions.',
          'Nested sub-points turn an outline into a clear hierarchy: press Tab at the start of a list item to indent deeper, and Shift + Tab to promote it back up one level.',
        ],
        bullets: [
          'Bulleted Lists: Ideal for skills on a CV, meeting takeaways, or product features.',
          'Numbered Lists: Automatically renumber items if you insert or reorder steps—never type "1., 2., 3." manually inside long procedures.',
          'Exiting a List: Press Enter twice cleanly to stop numbering and return to normal body paragraphs.',
        ],
      },
      {
        code: '3.7',
        title: 'Headers, Footers, Page Setup & Illustrations',
        body: [
          'Headers (top margin) and Footers (bottom margin) repeat key identifiers—such as document titles, company names, confidentiality labels, and dynamic Page Numbers—across every page automatically. Check "Different First Page" when adding a clean cover sheet.',
          'Configure Page Setup on the Layout tab before printing: set paper size (A4 in Nigeria / Letter), Orientation (Portrait for memos, Landscape for wide tables), Margins (Normal 1" or Narrow 0.5"), and Manual Page Breaks (Ctrl + Enter) instead of pressing Enter repeatedly.',
        ],
        bullets: [
          'Insert -> Pictures / Shapes / Icons: Enhance proposals with logos, flow arrows, and callout boxes.',
          'Wrap Text (Square / Tight / Top and Bottom): Controls how paragraphs flow cleanly around inserted graphics.',
          'Proportional Resizing: Always drag corner handles (never side handles) so logos and photos never look stretched.',
        ],
      },
      {
        code: '3.8',
        title: 'Working with Tables, Merging/Splitting & Summary',
        body: [
          'Tables present invoices, schedules, and comparison figures cleanly using intersecting Rows (horizontal) and Columns (vertical) forming Cells. Insert one via Insert -> Table and drag or specify columns and rows.',
          'Once a table is selected, contextual Table Design and Table Layout tabs appear on the Ribbon. Pressing Tab inside the very last cell automatically appends a fresh row.',
        ],
        table: {
          headers: ['Table Operation', 'Ribbon Command / Shortcut', 'Outcome'],
          rows: [
            ['Navigate / Add Row', 'Tab key inside cells', 'Moves to next cell; adds a new row from bottom-right cell'],
            ['Insert Row or Column', 'Table Layout -> Rows & Columns', 'Insert Above, Below, Left, or Right without breaking alignment'],
            ['Merge Cells', 'Select adjacent cells -> Merge Cells', 'Combines cells into one spanning header cell'],
            ['Split Cells / Table', 'Select cell -> Split Cells', 'Divides one cell into sub-rows/columns, or splits table into two'],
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
    romanNumeral: 'IV',
    moduleNumber: 4,
    pageRef: 57,
    title: 'Spreadsheet Package (Microsoft Excel)',
    subtitle: 'Rows, columns, cell addressing, workbook management, cell merging, formulas, functions, and charts.',
    learningObjectives: [
      'Explain spreadsheet architecture and start MS Excel cleanly.',
      'Distinguish workbooks, worksheets, rows, columns, cells, and cell ranges (e.g., A1:C5).',
      'Create, save (.xlsx / .csv), rename tabs, and close workbooks safely.',
      'Enter, edit (F2), format, wrap, and AutoFill data using the Fill Handle.',
      'Merge & Center title cells and unmerge cleanly without breaking tabular data.',
      'Insert, delete, resize, and AutoFit rows and columns dynamically.',
      'Write arithmetic formulas starting with =, apply functions (SUM, AVERAGE, MIN, MAX, COUNT, IF), and build live Charts.',
    ],
    sections: [
      {
        code: '4.1',
        title: 'Learning Objectives & Why Spreadsheets Power Workplaces',
        body: [
          'Microsoft Excel is an electronic spreadsheet built to organize numbers, calculate totals automatically, manage payroll, track inventory, grade students, and uncover trends visually.',
          'Unlike static tables in Word, Excel recalculates every linked total the instant a single expense, price, or score changes—making Excel proficiency one of the highest-demand office skills globally.',
        ],
      },
      {
        code: '4.2',
        title: 'Starting MS Excel, Name Box & Formula Bar',
        body: [
          'Launch Microsoft Excel from Start -> Microsoft Office -> Microsoft Excel, or open Run (Win + R), type `excel`, and press Enter.',
          'Above the worksheet grid sit two essential inspection tools you will use constantly: the Name Box (left) and the Formula Bar (right).',
        ],
        bullets: [
          'Name Box: Displays the active cell address (e.g., D5) or lets you type an address and press Enter to jump straight there.',
          'Formula Bar: Shows the true underlying formula (e.g., `=B2*C2`) even when the cell itself displays the computed Naira result (e.g., ₦15,000).',
          'Ribbon & Sheet Tabs: Ribbon tabs group Home, Insert, Page Layout, Formulas, and Data commands; Sheet Tabs sit along the bottom-left.',
        ],
      },
      {
        code: '4.3',
        title: 'Workbooks, Worksheets, Rows, Columns & Cell Ranges',
        body: [
          'An Excel file saved as `.xlsx` is a Workbook containing one or more Worksheet tabs (Sheet1, Sheet2, or renamed tabs like "January_Sales").',
          'Each modern worksheet holds 16,384 lettered Columns (A through XFD) running vertically and 1,048,576 numbered Rows (1 through 1,048,576) running horizontally.',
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
        code: '4.4',
        title: 'Entering Data, Editing (F2), Wrapping & AutoFill',
        body: [
          'Excel recognizes data types automatically: plain text aligns Left by default, whereas valid numbers, currencies, and dates align Right. If a number is left-aligned, check for an accidental leading space or text format!',
          'Press F2 to edit an active cell in place without overwriting everything, press Esc to cancel accidental edits, and use Wrap Text so multi-word column headings wrap cleanly inside fixed widths.',
        ],
        bullets: [
          'Fill Handle: Drag the tiny green square at the bottom-right corner of a selected cell to copy formulas or continue sequences (`Jan, Feb, Mar...`, `1, 2, 3...`).',
          'Number Formatting: Apply Currency (₦ / $), Percentage (%), Comma thousands separators, and Decimal places from Home -> Number.',
          'Clear vs Delete: Pressing Delete clears cell content while keeping background color and borders intact; Home -> Clear -> Clear All resets everything.',
        ],
      },
      {
        code: '4.5',
        title: 'Merging Cells & Managing Rows and Columns',
        body: [
          'Home -> Merge & Center combines selected horizontal cells—such as A1:F1—into one centered banner title for a printable report. Reserve merging strictly for top title rows; keeping data rows unmerged ensures sorting and filtering work reliably.',
          'Right-clicking a row number inserts a new row Above; right-clicking a column letter inserts a new column to the Left.',
        ],
        bullets: [
          'Fixing `#######` Errors: When a column is too narrow to show a large number or date, Excel prints `#######`. Double-click the right border of the column header to AutoFit width instantly.',
          'Freeze Panes (View tab): Keep top header rows or left student-name columns locked visible while scrolling through hundreds of records.',
        ],
      },
      {
        code: '4.6',
        title: 'Formulas, Absolute References & Essential Functions',
        body: [
          'Every Excel formula or function must begin with an equals sign (`=`). Formulas evaluate mathematical precedence cleanly: Brackets `()`, Exponents `^`, Multiplication/Division `* /`, then Addition/Subtraction `+ -`.',
          'Always reference cell addresses (`=B2*C2`) instead of raw hard-coded numbers (`=500*12`) so totals update dynamically when quantities change. Use `$` (or press F4)—like `$B$1`—to lock a tax rate or exchange rate during AutoFill.',
        ],
        table: {
          headers: ['Function', 'Example Syntax', 'What It Computes'],
          rows: [
            ['SUM', '=SUM(B2:B10)', 'Adds all numbers in B2:B10 (Quick AutoSum shortcut: Alt + =)'],
            ['AVERAGE', '=AVERAGE(B2:B10)', 'Calculates arithmetic mean across numeric cells'],
            ['MIN / MAX', '=MIN(B2:B10) / =MAX(B2:B10)', 'Finds the lowest or highest figure in the range'],
            ['COUNT / COUNTA', '=COUNT(A1:A10) / =COUNTA(A1:A10)', 'COUNT counts numbers only; COUNTA counts all non-empty cells'],
            ['IF Conditional', '=IF(C2>=50, "Pass", "Fail")', 'Outputs one label when condition is True, another when False'],
          ],
        },
      },
      {
        code: '4.7',
        title: 'Building Charts & Summary Best Practices',
        body: [
          'Highlight clean headers alongside your numeric columns, open Insert -> Charts, and pick the chart matching your story: Column/Bar charts compare categories (sales by branch), Line charts show trends across months, and Pie charts display parts of a single 100% total.',
          'Keep formulas dynamic, label every column clearly, verify numbers before printing with Print Preview (Ctrl + P), and close workbooks cleanly with Ctrl + W.',
        ],
      },
    ],
    setA: MODULE_4_SET_A,
    setB: MODULE_4_SET_B,
  },
  {
    id: 'course01-mod-5',
    romanNumeral: 'V',
    moduleNumber: 5,
    pageRef: 71,
    title: 'Presentation Package (Microsoft PowerPoint)',
    subtitle: 'Slide deck creation, window views, themes, custom animations, transitions, and live slide-show delivery.',
    learningObjectives: [
      'Start MS PowerPoint and identify all key window components and presentation views.',
      'Create new presentations (blank or template), insert slides (Ctrl+M), choose layouts, and duplicate/reorder slides.',
      'Delete or hide slides cleanly without disrupting deck continuity.',
      'Apply Design Templates / Themes, Variants, Slide Sizes (16:9 / 4:3), and Slide Master elements.',
      'Configure Custom Animations (Entrance, Emphasis, Exit, Motion Paths) and Animation Pane timings.',
      'Apply Slide Transitions, durations, and Apply To All across a deck.',
      'Save (.pptx, .ppsx, .pdf), run live shows (F5 / Shift+F5 / B / W / Esc), close, and reopen decks.',
    ],
    sections: [
      {
        code: '5.1',
        title: 'Learning Objectives & Effective Visual Presentations',
        body: [
          'Microsoft PowerPoint turns reports, project pitches, training lessons, and business updates into clear visual Slides projected onto screens or shared online.',
          'Great slides never cram entire paragraphs onto a wall—they highlight crisp headlines, short bullet phrases, strong charts, and clean visual pacing while you explain the details aloud.',
        ],
      },
      {
        code: '5.2',
        title: 'Starting PowerPoint, Window Anatomy & Views',
        body: [
          'Launch PowerPoint via Start -> Microsoft Office -> Microsoft PowerPoint, or open Run (Win + R), type `powerpnt`, and press Enter.',
          'Normal View divides the workspace into three functional regions, while specialized views help you organize slides and deliver confidently.',
        ],
        table: {
          headers: ['View / Pane', 'Role in Workflow', 'When to Switch'],
          rows: [
            ['Slide Thumbnail Pane (Left)', 'Mini previews of slide order', 'Drag thumbnails up/down to reorder slides'],
            ['Slide Canvas (Center)', 'Main editing surface with Placeholders', 'Add titles, bullets, images, and charts'],
            ['Speaker Notes Pane (Bottom)', 'Private presenter talking points', 'Store scripts hidden from projector audience'],
            ['Slide Sorter View', 'Grid overview of every slide at once', 'Delete, duplicate, or rearrange large decks quickly'],
            ['Reading View / Slide Show', 'Full presentation playback', 'Inspect animations and timings cleanly'],
          ],
        },
      },
      {
        code: '5.3',
        title: 'Creating Decks, Choosing Layouts & Managing Slides',
        body: [
          'Press Ctrl + N to open a new presentation (`Presentation1`), and press Ctrl + M whenever you want to insert a new slide right after the active one.',
          'Use Home -> Layout to assign clean structured Placeholders (`Title Slide`, `Title and Content`, `Two Content`, `Comparison`, or `Blank`) rather than drawing misaligned floating text boxes.',
        ],
        bullets: [
          'Duplicate Slide (Ctrl + D): Clones a carefully styled slide in one keystroke so layouts stay consistent.',
          'Delete Slide: Click a thumbnail and press Delete (press Ctrl + Z immediately if deleted by mistake).',
          'Hide Slide: Right-click thumbnail -> Hide Slide to keep Q&A backup slides ready without showing them during the main talk.',
        ],
      },
      {
        code: '5.4',
        title: 'Design Themes, Slide Sizes & Slide Master',
        body: [
          'The Design tab provides coordinated Themes (matching fonts, colors, and backgrounds) plus Variants so slides look cohesive in seconds. Set Slide Size to Widescreen (16:9) for modern laptops and TVs.',
          'For branding efficiency, open View -> Slide Master: placing your company logo or footer date once on the top Master Slide applies it uniformly across every layout in the deck.',
        ],
      },
      {
        code: '5.5',
        title: 'Custom Animations & Animation Pane Controls',
        body: [
          'Animations move individual elements *on* a slide (such as bullets, icons, or chart bars) so audiences focus on one point at a time rather than reading ahead.',
          'Open the Animation Pane (Animations tab) to inspect exact order, duration, and whether effects trigger `On Click`, `With Previous`, or `After Previous`.',
        ],
        bullets: [
          'Entrance (Green): Introduces an object onto the slide (e.g., Fade, Appear, Fly In).',
          'Emphasis (Yellow): Highlights an object already visible (e.g., Pulse, Grow).',
          'Exit (Red) & Motion Paths: Removes an item or moves it along a defined route.',
        ],
      },
      {
        code: '5.6',
        title: 'Slide Transitions & Pacing Discipline',
        body: [
          'Whereas Animations affect objects inside a slide, Slide Transitions control the visual movement *between* one slide and the next (such as Fade, Push, Wipe, or Morph).',
          'Choose one subtle transition (like Fade or Push at 0.5–0.75s) and click "Apply To All" on the Transitions tab—overusing flashy spinning transitions distracts audiences from your message.',
        ],
      },
      {
        code: '5.7',
        title: 'Saving Decks & Running Live Slide Shows',
        body: [
          'Save editable presentations with Ctrl + S (`.pptx`). Export `.ppsx` (PowerPoint Show) when you want a file to launch straight into fullscreen playback, or export `.pdf` for clean email handouts. Close with Ctrl + W and open decks with Ctrl + O.',
        ],
        table: {
          headers: ['Live Show Shortcut', 'Action During Presentation'],
          rows: [
            ['F5 / Shift + F5', 'Start Slide Show from Slide 1 / Start from Current Slide'],
            ['Space / Enter / Right Arrow / Click', 'Advance to next animation step or next slide'],
            ['Left Arrow / Backspace / Page Up', 'Step back to previous animation or slide'],
            ['B / W', 'Pause with Black or White blank screen to focus audience attention on you'],
            ['[Slide #] + Enter', 'Jump directly to a specific slide (e.g., 7 + Enter) during Q&A'],
            ['Ctrl + P / Esc', 'Turn pointer into live Pen annotation / Exit Slide Show'],
          ],
        },
      },
    ],
    setA: MODULE_5_SET_A,
    setB: MODULE_5_SET_B,
  },
];
