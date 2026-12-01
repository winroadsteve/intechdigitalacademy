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
    'Complete 5-module foundational curriculum with structured study notes, Zipphora audio narration, and two full 50-question assessment sets (Set A & Set B) per module.',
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
        code: '3.1 – 3.4',
        title: 'Introduction, Starting Word & Window Components',
        body: [
          'Microsoft Word lets you draft, format, proofread, and print professional documents. Launch it from Start -> Microsoft Office -> Microsoft Word or by running `winword` in Win + R.',
          'Key Window Parts: Title Bar (filename), Quick Access Toolbar (Save/Undo/Redo), Ribbon (Tabs like Home, Insert, Layout grouped logically), Horizontal & Vertical Rulers (margins/indents), Blinking Insertion Point, Scroll Bars, and Status Bar (page count, word count, View buttons, Zoom Slider).',
        ],
      },
      {
        code: '3.5 – 3.7',
        title: 'Creating, Saving & Opening Documents',
        body: [
          'Every new blank document starts with temporary name Document1 until saved. Save early and often using Ctrl + S (or F12 for Save As to pick a new folder, name, or export format such as `.pdf` or legacy `.doc`).',
        ],
        bullets: [
          'New Document: Ctrl + N (Blank or from Template).',
          'Save / Save As: Ctrl + S saves updates; F12 saves a separate copy (.docx default).',
          'Open Existing: Ctrl + O or File -> Open -> Recent Documents.',
        ],
      },
      {
        code: '3.8 – 3.11',
        title: 'Text, Paragraph, Clipboard & Lists',
        body: [
          'Use Home -> Font to format typefaces, point sizes, colors, Subscript (H₂O), Superscript (x²), Change Case (Aa), and Clear Formatting. Use Ctrl + F (Find) and Ctrl + H (Replace) to update terms across long documents.',
          'Paragraph controls organize structure via alignment (Left Ctrl+L, Center Ctrl+E, Right Ctrl+R, Justify Ctrl+J), line spacing (1.15 / 1.5 / Double), indentations, Borders, and Shading. Format Painter clones styling across selections.',
        ],
        bullets: [
          'Cut / Copy / Paste: Ctrl + X (move), Ctrl + C (duplicate), Ctrl + V (paste).',
          'Bulleted Lists: Ideal for unordered collections; Numbered Lists: Ideal for ranked or sequential steps.',
          'Multi-level Lists: Press Tab to indent deeper, Shift + Tab to outdent back.',
        ],
      },
      {
        code: '3.12 – 3.14',
        title: 'Headers, Footers, Page Setup & Illustrations',
        body: [
          'Insert -> Header & Footer places repeating titles, dates, and dynamic Page Numbers inside the top and bottom page margins (with "Different First Page" available for cover pages).',
          'Page Setup (Layout tab) controls Margins, Orientation (Portrait vs Landscape), Paper Size (A4 / Letter), Columns, and Manual Page Breaks (Ctrl + Enter). Insert -> Pictures, Clip Art, and Shapes enrich pages—use Wrap Text (Square, Tight) and corner handles to position and resize proportionally.',
        ],
      },
      {
        code: '3.15 – 3.17',
        title: 'Tables, Merging/Splitting, Exiting & Summary',
        body: [
          'Tables organize structured information into intersecting rows and columns (cells). Press Tab in the bottom-right cell to append a new row automatically, or use Table Tools -> Layout to Insert Above/Below/Left/Right.',
        ],
        table: {
          headers: ['Action', 'Menu / Shortcut', 'Outcome'],
          rows: [
            ['Add Row/Column', 'Table Tools -> Layout -> Rows & Columns', 'Inserts above, below, left, or right'],
            ['Merge Cells', 'Select adjacent cells -> Merge Cells', 'Combines multiple cells into one spanning cell'],
            ['Split Cells', 'Select cell -> Split Cells', 'Divides one cell into multiple rows/columns'],
            ['Close Doc vs Exit', 'Ctrl + W (Close) / Alt + F4 (Exit)', 'Prompts to save unsaved edits first'],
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
        code: '4.1 – 4.3',
        title: 'Introduction & Starting MS Excel',
        body: [
          'Microsoft Excel is an electronic spreadsheet application built for budgets, payroll, gradebooks, inventory, and financial analysis. Launch it via Start -> Microsoft Office -> Microsoft Excel or by typing `excel` in Win + R.',
          'Two vital bars sit above the worksheet grid: the Name Box (showing the active cell address like B4) and the Formula Bar (revealing the underlying formula inside a selected cell).',
        ],
      },
      {
        code: '4.4 – 4.5',
        title: 'Row, Column, Cell & Workbook Lifecycle',
        body: [
          'Each `.xlsx` Workbook holds multiple Worksheet tabs (Sheet1, Sheet2). Every sheet is a grid of 16,384 vertical Columns (A to XFD) and 1,048,576 horizontal Rows (1 to 1,048,576).',
          'A Cell is the intersection of a column and row (e.g., C10). Rectangular blocks are written with a colon (A1:D12). Save with Ctrl + S, Save As with F12, new workbook with Ctrl + N, and close active workbook with Ctrl + W.',
        ],
      },
      {
        code: '4.6 – 4.8',
        title: 'Working with Cells, Merging & Rows/Columns',
        body: [
          'By default, text aligns Left while numbers align Right. Press F2 to edit a cell in place, Esc to cancel, Wrap Text to fit long labels, and drag the bottom-right Fill Handle to AutoFill months, numbers, or formulas.',
        ],
        bullets: [
          'Merge & Center (4.7): Combines selected title cells (e.g., A1:E1) into one centered header cell; keep data rows unmerged for clean sorting.',
          'Rows & Columns (4.8): Inserting a row adds above; inserting a column adds to the left. Double-click column borders to AutoFit width and eliminate `#######`.',
        ],
      },
      {
        code: '4.9 – 4.10',
        title: 'Working with Formulas, Functions & Charts',
        body: [
          'Every formula starts with `=` and follows operator precedence (`^`, `* /`, `+ -`). Use `$A$1` (or F4) for absolute references that stay locked when copied.',
        ],
        table: {
          headers: ['Function / Feature', 'Example Syntax', 'Purpose'],
          rows: [
            ['SUM', '=SUM(B2:B10)', 'Adds all numeric values in range B2:B10 (AutoSum: Alt + =)'],
            ['AVERAGE', '=AVERAGE(B2:B10)', 'Calculates arithmetic mean of numeric cells'],
            ['MIN / MAX', '=MIN(B2:B10) / =MAX(B2:B10)', 'Finds smallest / largest value in range'],
            ['COUNT / COUNTA', '=COUNT(A1:A10)', 'COUNT counts numbers; COUNTA counts all non-empty cells'],
            ['IF Logic', '=IF(B2>=50, "Pass", "Fail")', 'Returns one result if true, another if false'],
            ['Charts (Insert tab)', 'Column, Bar, Line, Pie', 'Pie = % shares of 100%; Line = trends over time; Column = category comparison'],
          ],
        },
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
        code: '5.1 – 5.4',
        title: 'Introduction, Starting PowerPoint & Window Components',
        body: [
          'Microsoft PowerPoint turns ideas, charts, and media into engaging visual slides. Launch it via Start -> Microsoft Office -> Microsoft PowerPoint or `powerpnt` in Win + R.',
          'Normal View combines three regions: Left Slide/Outline Thumbnail Pane, Center Slide Canvas (with dashed Placeholders), and Bottom Notes Pane for private speaker talking points. Switch to Slide Sorter View to reorganize decks at a glance.',
        ],
      },
      {
        code: '5.5 – 5.7',
        title: 'Creating Presentations, Inserting & Deleting Slides',
        body: [
          'Press Ctrl + N for a new deck (Presentation1) and Ctrl + M to insert a new slide. Choose structured layouts under Home -> Layout (Title Slide, Title and Content, Two Content, Comparison, Blank).',
          'Duplicate slides quickly with Ctrl + D, drag thumbnails to reorder, press Delete on a selected thumbnail to remove a slide (Ctrl + Z to undo), or choose Hide Slide to skip backup slides during a show.',
        ],
      },
      {
        code: '5.8 – 5.10',
        title: 'Design Templates, Custom Animations & Transitions',
        body: [
          'The Design tab applies unified Themes, Variants, Background Styles, and Slide Size (Widescreen 16:9 or Standard 4:3). Use View -> Slide Master to place logos or footers consistently on every slide.',
        ],
        bullets: [
          'Custom Animations (5.9): Animate individual slide objects with Entrance, Emphasis, Exit, or Motion Paths; manage order and On Click / With Previous / After Previous triggers in the Animation Pane.',
          'Slide Transitions (5.10): Control visual movement between slides (Fade, Push, Wipe, Morph), Duration, and "Apply To All".',
        ],
      },
      {
        code: '5.11 – 5.15',
        title: 'Saving, Running, Closing, Opening & Summary',
        body: [
          'Save editable presentations with Ctrl + S (`.pptx`), export self-starting shows (`.ppsx`) or universal `.pdf` handouts, open existing decks with Ctrl + O, close a deck with Ctrl + W, and exit PowerPoint with Alt + F4.',
        ],
        table: {
          headers: ['Slide Show Shortcut', 'Action During Presentation'],
          rows: [
            ['F5 / Shift + F5', 'Start Slide Show from Slide 1 / Start from Current Slide'],
            ['Space / Enter / Click / Right Arrow', 'Advance to next animation or next slide'],
            ['Left Arrow / Backspace / Page Up', 'Return to previous animation or slide'],
            ['B / W', 'Pause with a temporary Black / White screen (press again to resume)'],
            ['[Number] + Enter', 'Jump directly to slide number (e.g., 8 + Enter)'],
            ['Ctrl + P / Esc', 'Activate live Pen annotation / Exit Slide Show back to editor'],
          ],
        },
      },
    ],
    setA: MODULE_5_SET_A,
    setB: MODULE_5_SET_B,
  },
];
