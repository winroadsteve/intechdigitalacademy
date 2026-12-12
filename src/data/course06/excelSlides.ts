import type { CourseModuleSection } from '../../types/academy';

export const EXCEL_MODULE_SLIDES: Record<string, CourseModuleSection[]> = {
  'course06-mod-1': [
    {
      code: '1.1',
      title: 'The Excel Workspace, File Formats (.xlsx vs .csv) & Window Anatomy',
      body: [
        'Microsoft Excel is a spreadsheet application designed to store, calculate, clean, and visualize structured data across businesses, banks, and schools. One Excel **Workbook** (`.xlsx`) contains one or more tabbed **Worksheets** inside a single file.',
        'Understanding the four key zones at the top and bottom of the screen—Title Bar, Ribbon, Formula Bar, and Sheet Tabs—lets beginners find every command quickly.',
      ],
      bullets: [
        'Workbook (`.xlsx`): Saves formulas, colors, charts, PivotTables, and multiple sheet tabs.',
        'Comma-Separated Values (`.csv`): Plain text table storing raw values only—formulas and formatting disappear on reopen!',
        'Quick Access Toolbar: Pin `Save`, `Undo (Ctrl+Z)`, and `Print Preview` at the very top-left.',
      ],
      notes:
        'Many beginners type a whole budget into a `.csv` file, format it nicely with green headers and `=SUM()` formulas, click Save, and get shocked the next morning when all formulas turn into dead numbers. Always choose **Excel Workbook (.xlsx)** when working on live business models, and keep `.csv` strictly for exporting raw tables between accounting/web apps.',
      visual: {
        kind: 'excel-workspace',
        ribbonTab: 'Home',
        ribbonButtons: ['Paste Special', 'Calibri 11pt', 'B / I / U', '₦ Currency', 'Conditional Formatting'],
        activeCell: 'D2',
        formulaBar: '=B2*C2',
        outputBadge: 'Active Cell: D2 · Evaluated = ₦74,000',
        gridHeaders: ['Item', 'Qty', 'Unit Price', 'Line Total'],
        gridRows: [
          ['Item', 'Qty', 'Unit Price', 'Line Total'],
          ['Printer Toner', '4', '18,500', '=B2*C2'],
          ['A4 Paper Box', '5', '12,000', '=B3*C3'],
        ],
        calloutBadges: [
          { num: '1', label: 'Name Box (D2)', detail: 'Shows active cell address or jumps anywhere fast' },
          { num: '2', label: 'Formula Bar (fx)', detail: 'Displays underlying formula even when cell shows value' },
          { num: '3', label: 'Sheet Tabs (Bottom)', detail: 'Switch between Sales_Data and Summary_KPI sheets' },
        ],
        caption: 'Figure 1.1: Full Microsoft Excel interface showing Name Box, Formula Bar, active cell selector, and Sheet Tabs.',
      },
    },
    {
      code: '1.2',
      title: 'Worksheet Grid Anatomy: Columns, Rows, Cells & Ranges',
      body: [
        'Every modern `.xlsx` worksheet contains **1,048,576 rows** (numbered top-to-bottom) and **16,384 columns** (labeled `A` through `XFD` left-to-right). Every single box on the grid is a **Cell** named by Column Letter + Row Number, such as `C5`.',
        'When a group of adjacent cells forms a rectangle—for example from `B2` down to `D8`—Excel writes it as a **Cell Range** separated by a colon (`B2:D8`).',
      ],
      bullets: [
        'Single Cell Address: Always Column first, Row second (e.g., `B4`, never `4B`).',
        'Contiguous Range (`B2:B10`): Includes every cell from `B2` down to `B10`.',
        'Non-Adjacent Selection: Hold `Ctrl` while dragging or clicking separate columns (`A2:A10, D2:D10`).',
      ],
      notes:
        'A tiny alignment clue catches 80% of beginner spreadsheet mistakes before they happen: by default, Excel aligns **Text to the LEFT** and valid **Numbers & Dates to the RIGHT**. Whenever you see an invoice price or date sitting against the left wall of a cell, Excel thinks it is text—meaning `=SUM()` will ignore it until you fix it!',
      visual: {
        kind: 'excel-grid',
        ribbonTab: 'Home',
        activeCell: 'B3',
        formulaBar: '12500',
        outputBadge: 'Numbers align RIGHT · Text aligns LEFT',
        gridHeaders: ['Staff Name', 'Base Salary', 'Bonus', 'Date Joined'],
        gridRows: [
          ['Staff Name', 'Base Salary', 'Bonus', 'Date Joined'],
          ['Chidi Okeke', '185,000', '25,000', '12-Jan-2025'],
          ['Amina Musa', '210,000', '30,000', '03-Mar-2025'],
        ],
        calloutBadges: [
          { num: '1', label: 'Left-Aligned Text', detail: 'Names stay left-aligned automatically' },
          { num: '2', label: 'Right-Aligned Numbers', detail: 'True numeric salaries sit right-aligned ready for math' },
          { num: '3', label: 'Green Active Border', detail: 'Thick green outline shows where typing lands next' },
        ],
        caption: 'Figure 1.2: Active cell B3 inside a clean table where text aligns left and numeric values align right.',
      },
    },
    {
      code: '1.3',
      title: 'Mastering the Ribbon: Tabs, Command Groups & Keyboard Tips',
      body: [
        'Instead of old hidden drop-downs, Excel organizes tools into **Ribbon Tabs** (`Home`, `Insert`, `Page Layout`, `Formulas`, `Data`, `Review`, `View`). Inside each tab, related buttons sit inside named **Groups** such as Font, Alignment, and Number.',
        'Notice the tiny diagonal arrow in the bottom-right corner of groups—called the **Dialog Box Launcher**. Clicking it opens full advanced formatting windows like `Ctrl + 1`.',
      ],
      bullets: [
        '`Home` Tab: Fonts, borders, number formats, Fill Color, and `AutoSum`.',
        '`Insert` Tab: Tables, PivotTables, Charts, Sparklines, and Icons.',
        '`Data` Tab: Sort, Filter, Remove Duplicates, Data Validation, and Power Query (`Get Data`).',
        'Press `Alt` once to reveal keyboard letter badges (**KeyTips**) across the entire Ribbon without touching your mouse.',
      ],
      notes:
        'If your Ribbon suddenly disappears and leaves only the tab names (`Home`, `Insert`, `Data`), you probably double-clicked a tab by mistake! Simply double-click any tab name again—or press `Ctrl + F1`—to pin the full Ribbon back open permanently.',
      visual: {
        kind: 'excel-ribbon',
        ribbonTab: 'Data',
        ribbonButtons: ['Get Data (Power Query)', 'Refresh All', 'Sort A-Z / Z-A', 'Filter', 'Text to Columns', 'Remove Duplicates', 'Data Validation'],
        activeCell: 'A1',
        formulaBar: 'Branch_Code',
        outputBadge: 'Press Ctrl + F1 to collapse or pin Ribbon',
        gridHeaders: ['Branch_Code', 'City', 'Staff Count', 'Monthly Sales'],
        gridRows: [
          ['Branch_Code', 'City', 'Staff Count', 'Monthly Sales'],
          ['JOS-01', 'Jos', '14', '3,450,000'],
          ['LOS-02', 'Lagos', '22', '8,920,000'],
        ],
        calloutBadges: [
          { num: '1', label: 'Active Tab Highlight', detail: 'Data tab gathers Sort, Filter, Validation & Power Query' },
          { num: '2', label: 'Text to Columns', detail: 'Splits full names or CSV strings cleanly into columns' },
          { num: '3', label: 'Remove Duplicates', detail: 'Deletes repeated invoice or customer IDs in two clicks' },
        ],
        caption: 'Figure 1.3: Data Ribbon tab housing Excel’s data cleaning, sorting, filtering, and validation toolkit.',
      },
    },
    {
      code: '1.4',
      title: 'High-Speed Navigation: Ctrl+Arrow, Name Box & Instant Selection',
      body: [
        'Scrolling down 15,000 rows with a mouse wheel wastes minutes every hour and often stops at the wrong row. Analysts navigate large sheets instantaneously with directional jumps.',
        'Hold `Ctrl` and tap any Arrow key (`Up`, `Down`, `Left`, `Right`) to teleport straight to the last non-blank cell in that block. Add `Shift` (`Ctrl + Shift + Arrow`) to select that entire span in one keystroke.',
      ],
      bullets: [
        '`Ctrl + Home`: Jumps immediately back to cell `A1` from anywhere on the sheet.',
        '`Ctrl + End`: Jumps to the bottom-right corner of the active used area.',
        '`Ctrl + A` (once): Highlights the contiguous data table cleanly; press twice to select the whole sheet.',
        'Name Box Shortcut: Click top-left Name Box -> type `A1:D500` -> press `Enter` to select 500 rows instantly!',
      ],
      notes:
        'Try typing `E500` directly into the Name Box and hitting `Enter`. Excel moves straight to row 500 without a single mouse scroll! Combine this with `Ctrl + Up` and you always verify whether there are stray hidden rows or accidental blank gaps breaking your `=SUM()` ranges.',
      visual: {
        kind: 'excel-grid',
        ribbonTab: 'Home',
        activeCell: 'C4',
        formulaBar: '=SUM(C2:C4)',
        outputBadge: 'Ctrl + Shift + ↓ selects C2 down to C4',
        gridHeaders: ['Invoice ID', 'Client', 'Amount (₦)', 'Paid?'],
        gridRows: [
          ['Invoice ID', 'Client', 'Amount (₦)', 'Paid?'],
          ['INV-101', 'Zuma Logistics', '240,000', 'Yes'],
          ['INV-102', 'Plateau Foods', '175,000', 'Yes'],
          ['INV-103', 'Kano Traders', '310,000', 'Pending'],
        ],
        calloutBadges: [
          { num: '1', label: 'Ctrl + Down Arrow', detail: 'Leaps to bottom row of contiguous block (Row 4)' },
          { num: '2', label: 'Ctrl + Shift + Down', detail: 'Highlights entire data column for rapid formatting/formulas' },
          { num: '3', label: 'Name Box Jump', detail: 'Type range e.g. C2:C500 -> Enter to select without scrolling' },
        ],
        caption: 'Figure 1.4: Instant keyboard navigation and range selection across an invoice dataset.',
      },
    },
    {
      code: '1.5',
      title: 'Cell Editing (F2), Line Breaks (Alt+Enter) & Formula Audit (Ctrl+~)',
      body: [
        'If you click a cell containing text or a formula and start typing immediately, Excel overwrites the entire cell. To edit inside an existing cell without erasing it, press **`F2`** (or double-click the cell).',
        'Need multi-line column headers like "Monthly Sales (₦)" stacked cleanly inside one cell? Press **`Alt + Enter`** while typing to insert a clean line break inside the cell.',
      ],
      bullets: [
        '`F2` (Edit Mode): Places cursor at the end and lights up referenced cells in matching colors!',
        '`Esc` Key: Cancels accidental typing inside a cell and restores the original value safely.',
        '`Ctrl + Enter`: Fills ALL selected cells simultaneously with the exact value or formula you just typed.',
        '`Ctrl + ~` (Tilde / Grave Accent): Reveals every formula across the entire sheet at once.',
      ],
      notes:
        'Always remember the **`Esc`** lifesaver! Beginners often accidentally click another cell while writing a formula, turning `=SUM(B2:B5)` into `=SUM(B2:B5+Z99`. Instead of panicking or clicking randomly (which makes it worse), hit `Esc` once to walk away cleanly, then press `F2` to restart.',
      visual: {
        kind: 'excel-grid',
        ribbonTab: 'Formulas',
        ribbonButtons: ['Show Formulas (Ctrl+~)', 'Trace Precedents', 'Evaluate Formula', 'Error Checking'],
        activeCell: 'D2',
        formulaBar: '=B2*C2  [Editing with F2]',
        outputBadge: 'Ctrl + ~ toggles Formula View',
        gridHeaders: ['Product', 'Units', 'Unit Cost', 'Subtotal'],
        gridRows: [
          ['Product', 'Units', 'Unit Cost', 'Subtotal'],
          ['Office Chair', '3', '45000', '=B2*C2'],
          ['Standing Desk', '2', '95000', '=B3*C3'],
        ],
        calloutBadges: [
          { num: '1', label: 'F2 Edit Mode', detail: 'Highlights B2 and C2 in colors so you verify references visually' },
          { num: '2', label: 'Alt + Enter', detail: 'Stacks long header titles onto 2 tidy lines inside one cell' },
          { num: '3', label: 'Ctrl + Enter', detail: 'Applies your formula to every highlighted row in one step' },
        ],
        caption: 'Figure 1.5: Formula View showing live formulas in column D instead of evaluated outputs.',
      },
    },
    {
      code: '1.6',
      title: 'The Fill Handle (+), AutoFill Series & Flash Fill (Ctrl+E)',
      body: [
        'Look closely at the bottom-right corner of the active green cell outline—that tiny solid square is the **Fill Handle**. Double-clicking it automatically copies a formula down hundreds of rows alongside neighboring data!',
        'When Excel detects a text pattern—like splitting `"Chidi Okeke"` into `"Chidi"`—press **`Ctrl + E` (Flash Fill)** on the second cell to let Excel finish the entire column in milliseconds.',
      ],
      bullets: [
        'Smart Sequences: Type `Jan`, drag the Fill Handle down -> Excel fills `Feb, Mar, Apr...` automatically.',
        'Number Patterns: Select `1` and `2` together, then drag -> increments `3, 4, 5` (dragging `1` alone repeats `1`).',
        'Double-Click Fill Handle: Automatically stops cleanly at the last populated row of the adjacent column.',
        'Flash Fill (`Ctrl + E`): Extracts first names, initials, or reformats phone numbers without formulas.',
      ],
      notes:
        'Be careful with **Flash Fill (`Ctrl + E`)** versus formulas: Flash Fill produces static plain text values, NOT live formulas. If the source name in Column A changes tomorrow, a Flash-Filled Column B will NOT update automatically—use `=TEXTBEFORE()` or `=LEFT()` when you need dynamic recalculation.',
      visual: {
        kind: 'excel-grid',
        ribbonTab: 'Data',
        ribbonButtons: ['Flash Fill (Ctrl+E)', 'Fill Down (Ctrl+D)', 'Series', 'AutoFill Options'],
        activeCell: 'B2',
        formulaBar: 'Chidi  [Example for Flash Fill Ctrl+E]',
        outputBadge: 'Flash Fill extracts First Names in 1 click',
        gridHeaders: ['Full Name', 'First Name', 'Email Handle', 'Month'],
        gridRows: [
          ['Full Name', 'First Name', 'Email Handle', 'Month'],
          ['Chidi Okeke', 'Chidi', 'chidi@intech.org.ng', 'Jan'],
          ['Amina Musa', 'Amina (Ctrl+E)', 'amina@intech.org.ng', 'Feb'],
          ['Tunde Adeyemi', 'Tunde (Ctrl+E)', 'tunde@intech.org.ng', 'Mar'],
        ],
        calloutBadges: [
          { num: '1', label: 'Fill Handle Square', detail: 'Drag or double-click bottom-right dot to fill formulas down' },
          { num: '2', label: 'Flash Fill (Ctrl+E)', detail: 'Detects your example in B2 and repeats pattern for entire column' },
          { num: '3', label: 'AutoFill Series', detail: 'Automatically continues Jan -> Feb -> Mar sequences' },
        ],
        caption: 'Figure 1.6: Combining Fill Handle series extension and Ctrl+E Flash Fill extraction.',
      },
    },
    {
      code: '1.7',
      title: 'Golden Rules of Spreadsheet Design: 3-Layer Workbook Hygiene',
      body: [
        'Clean structure determines whether a workbook works reliably six months later or breaks into `#REF!` errors. Financial analysts divide every model into three clear zones: **1) Inputs & Raw Data**, **2) Calculations**, and **3) Outputs / Dashboards**.',
        'Never bury changing rates—like `7.5%` VAT, commission percentages, or exchange rates—inside dozens of individual formulas. Place each assumption once in its own clearly labeled cell and reference it with `$`.',
      ],
      bullets: [
        'One Header Row Only: Keep column titles on a single neat row—avoid stacked double headers above data.',
        'Zero Empty Separator Rows: Blank rows inside a table trick `AutoFilter` and `PivotTables` into stopping early.',
        'Professional Color Standard: Blue font (`#1D4ED8`) = hardcoded assumption; Black font = formula on same sheet; Green font = link from another sheet.',
      ],
      notes:
        'Imagine your boss says: "VAT just changed from 7.5% to 10%, update our 400-row sales sheet before 2 PM." If you typed `*0.075` inside 400 rows, you have to edit 400 formulas and pray you didn’t miss one. If you placed `7.5%` in ONE blue assumption cell `B2`, one keystroke updates all 400 rows accurately in two seconds!',
      visual: {
        kind: 'excel-flow',
        ribbonTab: 'Home',
        flowNodes: [
          {
            step: 'LAYER 1 · BLUE INPUTS',
            title: 'Raw Data & Assumptions',
            detail: 'Contiguous clean rows + one-time tax/FX cells (Blue font = editable inputs).',
          },
          {
            step: 'LAYER 2 · BLACK FORMULAS',
            title: 'Calculations & Logic',
            detail: 'Dynamic SUMIFS, XLOOKUP, IF & date rules linking only to Layer 1 cells.',
          },
          {
            step: 'LAYER 3 · GREEN LINKS / KPIs',
            title: 'Summary & Dashboards',
            detail: 'Executive cards, PivotTables, charts & clean print-ready management reports.',
          },
        ],
        calloutBadges: [
          { num: '1', label: 'Never Hardcode Rates', detail: 'Keep 7.5% VAT or FX rates in dedicated assumption cells' },
          { num: '2', label: 'No Blank Table Rows', detail: 'Blank rows break Ctrl+A, Sorting, and PivotTable detection' },
          { num: '3', label: 'One Fact Per Cell', detail: 'Keep "15000" separate from "NGN" so Excel can calculate' },
        ],
        caption: 'Figure 1.7: The 3-layer financial modeling architecture used by top spreadsheet professionals.',
      },
    },
    {
      code: '1.8',
      title: 'Why Merge & Center Breaks Models — Use "Center Across Selection"',
      body: [
        'Beginners love clicking **Merge & Center** to center a report banner across columns `A1:E1`—until they try selecting column `B` alone and Excel forces all five columns `A:E` into the selection, breaking sorting, copying, and formulas!',
        'Instead, highlight `A1:E1`, press **`Ctrl + 1`** -> **Alignment** -> **Horizontal** -> choose **`Center Across Selection`**. It looks 100% identical visually while leaving every individual cell intact.',
      ],
      bullets: [
        'Why Merge & Center Hurts: Breaks column sorting, disrupts `Ctrl + Shift + Down`, and causes `#VALUE!` in range formulas.',
        'Where `Center Across Selection` Wins: Visually centers headers cleanly across `A1:E1` with zero side effects.',
        'Rule of Thumb: Only ever merge cells on decorative cover banners outside data tables—never inside tables.',
      ],
      notes:
        'Using **Center Across Selection** instead of Merge & Center is one of the fastest ways to tell a trained Excel analyst from a self-taught beginner. Even better: add it to your Quick Access Toolbar so it takes one click just like Merge & Center.',
      visual: {
        kind: 'excel-dialog',
        ribbonTab: 'Home',
        ribbonButtons: ['Ctrl + 1 (Format Cells)', 'Alignment Tab', 'Center Across Selection'],
        dialogTitle: 'Format Cells -> Alignment (Replace Merge & Center)',
        dialogFields: [
          { label: 'Selected Title Range', value: 'A1:E1 ("Q3 Branch Sales")' },
          { label: 'Horizontal Alignment', value: 'Center Across Selection', checked: true },
          { label: 'Vertical Alignment', value: 'Center' },
          { label: 'Merge cells checkbox', value: 'UNCHECKED (Keep Columns Independent)', checked: false },
        ],
        calloutBadges: [
          { num: '1', label: 'Identical Visual Center', detail: 'Title centers cleanly across A1:E1 over your table' },
          { num: '2', label: 'Column Selection Safe', detail: 'Clicking Column B highlights ONLY Column B cleanly' },
        ],
        caption: 'Figure 1.8: Format Cells Alignment settings using Center Across Selection instead of Merge & Center.',
      },
    },
    {
      code: '1.9',
      title: 'Paste Special Mastery (`Ctrl+Alt+V`): Values, Transpose & Rescue Math',
      body: [
        'Standard `Ctrl + V` copies everything—raw formulas, colors, borders, and column breaks. **`Ctrl + Alt + V` (Paste Special)** lets you choose *exactly* what lands in the destination cells.',
        'Need to turn horizontal monthly column headers (`Jan, Feb, Mar`) into a vertical column? Use **Paste Special -> Transpose** cleanly in two seconds.',
      ],
      bullets: [
        'Paste Values (`Alt -> E -> S -> V`): Freezes formula answers into static numbers so deleting helper columns will not create `#REF!`.',
        'Paste Formats: Copies borders, currency, and colors without overwriting numbers or formulas.',
        'Paste Column Widths: Clones exact column spacing from a finished sheet onto a new template.',
        'Multiply by `1` Trick: Copy a blank or `1` cell -> select left-aligned "text numbers" -> Paste Special -> Multiply -> rescues them into real numbers!',
      ],
      notes:
        'The **Paste Special -> Multiply by 1** rescue trick saves hours when exporting bank statements or government portals where numbers download as stubborn text with invisible spaces. Copy any cell containing `1`, highlight the broken numeric column, press `Ctrl + Alt + V`, pick **Multiply**, and watch every text-number instantly snap right-aligned!',
      visual: {
        kind: 'excel-dialog',
        ribbonTab: 'Home',
        ribbonButtons: ['Copy (Ctrl+C)', 'Paste Special (Ctrl+Alt+V)', 'Values (123)', 'Transpose'],
        dialogTitle: 'Paste Special (Ctrl + Alt + V)',
        dialogFields: [
          { label: 'Values (123)', value: 'Paste static results without formulas', checked: true },
          { label: 'Formats', value: 'Clone colors, borders & currency only', checked: false },
          { label: 'Operation: Multiply', value: 'Coerces text numbers x 1 into real math', checked: false },
          { label: 'Transpose', value: 'Flips rows into columns (horizontal <-> vertical)', checked: true },
        ],
        calloutBadges: [
          { num: '1', label: 'Values vs All', detail: 'Values strips =formulas so deleted source tabs never break totals' },
          { num: '2', label: 'Transpose Flip', detail: 'Rotates horizontal month labels into a clean vertical list' },
        ],
        caption: 'Figure 1.9: Paste Special modal highlighting Values, Operations (Multiply), and Transpose.',
      },
    },
    {
      code: '1.10',
      title: 'Number Formatting vs True Underlying Values (₦ Currency, % & Decimals)',
      body: [
        'Formatting changes how a cell **looks**, never what is **stored** underneath. If a cell contains `0.154` formatted to zero decimal percentage (`15%`), Excel still multiplies using the exact `0.154` behind the scenes!',
        'Understand the difference between **Currency** (puts the `₦` or `$` symbol snugly next to the digits) and **Accounting** (pins the `₦` cleanly to the far-left wall of the cell and renders zero as `-`).',
      ],
      bullets: [
        '`Ctrl + Shift + 1`: Standard Comma number (`1,250.00`).',
        '`Ctrl + Shift + 5`: Percentage format (`0.18` -> `18%`).',
        '`Ctrl + Shift + ~`: Reverts back to `General` raw value.',
        'Watch Out for `###`: If a column turns into `#####`, your number is fine—the column is just too narrow! Double-click the right border of the column letter to AutoFit.',
      ],
      notes:
        'Never type the `₦` symbol or commas manually when typing prices if your keyboard regional currency isn’t set—or type `15000` cleanly as a pure number first, then apply **₦ Naira Currency format**. Also remember: typing `15` and clicking `%` afterward gives **`1500%`**, not `15%`! Either type `0.15` first or type `15%` directly.',
      visual: {
        kind: 'excel-grid',
        ribbonTab: 'Home',
        ribbonButtons: ['Accounting (₦)', 'Percent (%)', 'Comma (,)', 'Increase/Decrease Decimal'],
        activeCell: 'C2',
        formulaBar: '1250000',
        outputBadge: 'Stored: 1250000 · Displayed: ₦1,250,000.00',
        gridHeaders: ['Raw Stored Value', 'Currency Style', 'Accounting Style', 'Percent (0.075)'],
        gridRows: [
          ['Raw Stored Value', 'Currency Style', 'Accounting Style', 'Percent (0.075)'],
          ['1250000', '₦1,250,000.00', '₦   1,250,000.00', '7.5%'],
          ['0', '₦0.00', '₦   -', '0.0%'],
        ],
        calloutBadges: [
          { num: '1', label: 'Formula Bar Shows Truth', detail: 'Formula bar always reveals raw stored number (1250000)' },
          { num: '2', label: 'Zero as Dash (-)', detail: 'Accounting format keeps columns tidy by showing zeros as dashes' },
        ],
        caption: 'Figure 1.10: Comparing raw stored values with Currency, Accounting, and Percentage formatting.',
      },
    },
    {
      code: '1.11',
      title: 'Custom Number Formats (`Ctrl+1`): Scaling Millions, Colors & Text Tags',
      body: [
        'Need revenue of `1,250,000` to display concisely on a dashboard card as **`₦1.25M`** while remaining fully addable inside `=SUM()`? Custom Number Formatting handles this cleanly!',
        'Every custom format follows up to four semicolon sections in strict order: **`Positive ; Negative ; Zero ; Text`**.',
      ],
      bullets: [
        'Thousands / Millions Scaling: One trailing comma divides display by 1,000 (`#,##0,"K"`); two trailing commas divide display by 1,000,000 (`0.00,,"M"`).',
        'Accounting Red Negatives: `#,##0.00;[Red](#,##0.00);"-"` wraps negative variances in red parentheses and renders zero cleanly as `-`.',
        'Phone / ID Leading Zeros: Use `000000` to keep `00412` as five digits instead of `412`.',
        'Auto-Unit Labels: Format weights as `0.0" kg"` so you can type `25` and still sum the column mathematically!',
      ],
      notes:
        'A classic rookie mistake is typing `"25 kg"` directly into a cell. The moment letters enter a cell, Excel treats it as plain text—and `=SUM()` returns `0`! Using the custom format **`0" kg"`** lets you type pure `25`, see `25 kg` neatly on screen, and still add every row effortlessly.',
      visual: {
        kind: 'excel-dialog',
        ribbonTab: 'Home',
        ribbonButtons: ['Ctrl + 1', 'Number Tab', 'Category: Custom'],
        dialogTitle: 'Format Cells -> Number -> Custom',
        dialogFields: [
          { label: 'Sample Value in Cell', value: '1250000  (Real Stored Number)' },
          { label: 'Custom Type Code', value: '₦0.00,,"M";[Red](₦0.00,,"M");"-"' },
          { label: 'Visual Display on Sheet', value: '₦1.25M  (Fully Math-Ready!)' },
          { label: 'Unit Auto-Label Code', value: '#,##0" units" -> shows 450 units' },
        ],
        calloutBadges: [
          { num: '1', label: 'Two Commas (,,)', detail: 'Scales display by 1,000,000 without changing real value' },
          { num: '2', label: '4-Section Pattern', detail: 'Positive ; Negative ; Zero ; Text separated by semicolons' },
        ],
        caption: 'Figure 1.11: Custom Number Format syntax creating scalable million displays and safe unit labels.',
      },
    },
    {
      code: '1.12',
      title: 'How Excel Stores Dates & Times as Serial Numbers',
      body: [
        'Dates in Excel are not text—they are **Sequential Whole Numbers** counting forward from **Day 1 = January 1, 1900** (for example, `45658` equals `January 1, 2025`).',
        'Times are **Decimal Fractions of a 24-hour day**: Noon (`12:00 PM`) equals **`0.5`**, `6:00 AM` equals `0.25`, and `6:00 PM` equals `0.75`. Because dates and times are numbers, you can subtract two dates (`=Due_Date - Today`) directly to find overdue days!',
      ],
      bullets: [
        'Ctrl + `;` (Semicolon): Stamps today’s static date in one keystroke.',
        'Ctrl + Shift + `;`: Stamps the current static clock time.',
        'Total Hours Paid: Multiply time difference by `24`: `=(Clock_Out - Clock_In) * 24` and format as General!',
        'Custom Date Masks: Format as `ddd, dd-mmm-yyyy` to show `"Wed, 15-Jan-2025"` while staying sortable chronologically.',
      ],
      notes:
        'If you subtract two clock times (`17:00 - 09:00`) and Excel shows **`08:00`**, you cannot multiply `08:00` directly by `₦2,000/hour` without converting! Underneath, `08:00` is stored as **`0.3333`** of a day. Always multiply `(End - Start) * 24 * Hourly_Rate` so Excel converts `0.3333 * 24 = 8.0 hours` accurately!',
      visual: {
        kind: 'excel-flow',
        ribbonTab: 'Home',
        flowNodes: [
          {
            step: 'DAY 1 = JAN 1, 1900',
            title: 'Whole Number Serials',
            detail: '45658 = Jan 1, 2025. Subtracting Date2 - Date1 directly gives exact elapsed days.',
          },
          {
            step: 'FRACTION OF 24 HRS',
            title: 'Time Stored as Decimals',
            detail: '6:00 AM = 0.25 · 12:00 PM = 0.50 · 6:00 PM = 0.75 · Multiply by 24 for decimal hours.',
          },
          {
            step: 'SAFE DISPLAY MASK',
            title: 'dd-mmm-yyyy Clarity',
            detail: 'Displays "15-Jan-2025" cleanly to avoid US (mm/dd) vs Nigeria (dd/mm) confusion!',
          },
        ],
        calloutBadges: [
          { num: '1', label: 'Regional Ambiguity Fix', detail: 'Use 04-Jul vs 07-Apr (dd-mmm) so dates are never misread' },
          { num: '2', label: 'Payroll Formula Rule', detail: '=(TimeOut - TimeIn) * 24 * Rate calculates shift wages' },
        ],
        caption: 'Figure 1.12: Excel’s numeric serial engine behind calendar dates and shift duration math.',
      },
    },
    {
      code: '1.13',
      title: 'Conditional Formatting: Duplicate Flags, Data Bars & Color Rules',
      body: [
        'Instead of manually coloring high expenses or scanning 500 rows for repeated invoice numbers, let **Conditional Formatting** (`Home -> Conditional Formatting`) paint cells dynamically whenever values cross rules you define.',
        'Whenever a number updates or a duplicate invoice ID gets pasted in, formatting reacts live in real time.',
      ],
      bullets: [
        'Highlight Duplicates: `Conditional Formatting -> Highlight Cells Rules -> Duplicate Values` flags repeated IDs, staff emails, or double payments instantly.',
        'Data Bars: Draws clean horizontal progress bars right inside numeric revenue cells for rapid visual comparison.',
        'Icon Sets & Color Scales: Apply green/amber/red traffic lights to inventory stock levels.',
        'Manage Rules: Always check `Conditional Formatting -> Manage Rules` when inheriting a workbook to remove conflicting overlapping rules.',
      ],
      notes:
        'Before turning in any expense report or customer list, always run **Highlight Cells Rules -> Duplicate Values** on your Invoice ID or Account Number column. It takes 3 seconds and prevents duplicate payouts—the single most common spreadsheet audit error.',
      visual: {
        kind: 'excel-grid',
        ribbonTab: 'Home',
        ribbonButtons: ['Conditional Formatting', 'Highlight Cells Rules', 'Duplicate Values', 'Data Bars', 'Manage Rules'],
        activeCell: 'A3',
        formulaBar: 'INV-1042',
        outputBadge: 'Auto-Flags Duplicate Invoice IDs + Thresholds',
        gridHeaders: ['Invoice ID', 'Vendor', 'Amount (₦)', 'Status'],
        gridRows: [
          ['Invoice ID', 'Vendor', 'Amount (₦)', 'Status'],
          ['INV-1042', 'Apex Tech', '450,000', 'Paid'],
          ['INV-1042', 'Apex Tech (DUP!)', '450,000', 'Flagged'],
          ['INV-1045', 'Mainland Supply', '180,000', 'Paid'],
        ],
        calloutBadges: [
          { num: '1', label: 'Duplicate Detection', detail: 'Both copies of INV-1042 glow red immediately on entry' },
          { num: '2', label: 'Zero Manual Coloring', detail: 'Rules automatically clear once the duplicate ID is fixed' },
        ],
        caption: 'Figure 1.13: Dynamic Conditional Formatting flagging repeated Invoice IDs in real time.',
      },
    },
    {
      code: '1.14',
      title: 'Row-Level Conditional Formatting with Locked Column Formula (`=$D2="Overdue"`)',
      body: [
        'Highlighting just the single cell saying `"Overdue"` helps—but highlighting the **entire row** from Column A to Column D makes missed payments impossible to overlook.',
        'To light up a whole row based on Column D, select the data rows `A2:D10`, create a **New Rule -> Use a formula**, and lock ONLY the column letter: **`=$D2="Overdue"`**.',
      ],
      bullets: [
        'Lock Column Only (`$D2`): Means every cell across columns A, B, C, and D checks Column D on its *own* row!',
        'Why `$D$2` Fails: Locking both `D` and `2` freezes every row to check only `D2`, painting either everything or nothing!',
        'Applies To Range (`=$A$2:$D$50`): Must start on the exact same starting row (`2`) as the formula (`$D2`)!',
      ],
      notes:
        'Always verify two numbers match when writing formula-based conditional formatting: if your selection starts at **Row 2** (`A2:D50`), your formula MUST reference **Row 2** (`=$D2="Overdue"`). If your selection starts on Row 1 (`A1:D50`) while the formula points to `$D2`, every highlight shifts off by one row!',
      visual: {
        kind: 'excel-grid',
        ribbonTab: 'Home',
        ribbonButtons: ['New Rule', 'Use a formula', 'Applies to: =$A$2:$D$4'],
        activeCell: 'D3',
        formulaBar: 'Rule Formula: =$D2="Overdue"',
        outputBadge: 'Row 3 highlights across A3:D3 automatically',
        gridHeaders: ['Invoice', 'Client', 'Amount', 'Payment Status'],
        gridRows: [
          ['Invoice', 'Client', 'Amount', 'Payment Status'],
          ['INV-201', 'Delta Mart', '120,000', 'Cleared'],
          ['INV-202', 'Kano Motors', '580,000', 'Overdue'],
          ['INV-203', 'Abuja Solar', '215,000', 'Cleared'],
        ],
        calloutBadges: [
          { num: '1', label: 'Column Locked ($D2)', detail: 'Keeps checking Column D across Columns A, B, C, and D' },
          { num: '2', label: 'Row Unlocked ($D2)', detail: 'Updates dynamically from row 2 -> 3 -> 4 down the table' },
        ],
        caption: 'Figure 1.14: Formula-driven Conditional Formatting highlighting entire invoice rows marked Overdue.',
      },
    },
    {
      code: '1.15',
      title: 'Freeze Panes (`B3`), Split View & Smart Sheet Protection',
      body: [
        'Nothing slows down reviewing a 300-row table faster than losing sight of column titles every time you scroll down. Use **`View -> Freeze Panes`** to pin top headers AND left ID columns simultaneously.',
        'Excel freezes **everything ABOVE and LEFT** of your active cell! So clicking `B3` and choosing `Freeze Panes` locks **Rows 1–2 AND Column A** together.',
      ],
      bullets: [
        'Freeze Top Row Only: `View -> Freeze Panes -> Freeze Top Row`.',
        'Multi-Axis Lock: Click cell `B3` -> freezes rows `1–2` + column `A` while scrolling both down and sideways.',
        'Protect Sheet Correctly: Because every cell defaults to `Locked`, first highlight editable blue inputs -> `Ctrl + 1 -> Protection -> Uncheck Locked` -> THEN run `Review -> Protect Sheet`.',
      ],
      notes:
        'A classic mistake happens when sharing templates: people turn on **Protect Sheet** immediately—locking out their coworkers from typing in *any* cell! Always **unlock only the input cells first**, then turn on sheet protection so teammates can enter figures freely without deleting your formulas.',
      visual: {
        kind: 'excel-dialog',
        ribbonTab: 'Review',
        ribbonButtons: ['View -> Freeze Panes', 'Freeze Top Row', 'Review -> Protect Sheet', 'Unlock Input Cells'],
        dialogTitle: 'Sheet Protection & Multi-Axis Freeze Checklist',
        dialogFields: [
          { label: 'Active Cell for Freeze Panes', value: 'Cell B3 (Locks Rows 1-2 & Col A)', checked: true },
          { label: 'Input Cells Locked Property', value: 'Ctrl+1 -> Protection -> Uncheck Locked', checked: true },
          { label: 'Formula Cells Locked Property', value: 'Keep Locked & Optional Hidden', checked: true },
          { label: 'Review -> Protect Sheet', value: 'Select unlocked cells allowed', checked: true },
        ],
        calloutBadges: [
          { num: '1', label: 'Above & Left Rule', detail: 'Freeze Panes pins everything strictly above and left of active cell' },
          { num: '2', label: '2-Step Protection', detail: 'Unlock blue inputs first, then activate Protect Sheet' },
        ],
        caption: 'Figure 1.15: Configuring B3 multi-axis Freeze Panes and safe editable input zones before Sheet Protection.',
      },
    },
    {
      code: '1.16',
      title: 'Page Layout, Print Titles, Fit-to-Page & Exporting Clean PDFs',
      body: [
        'Many great spreadsheets look messy when printed—cutting the final column onto page 2 by itself or printing 8 pages with column headers only on page 1!',
        'Configure **`Page Layout -> Print Titles`** to repeat header row `1` at the top of every printed page, set Orientation (`Landscape` for wide reports), and force **Width: 1 Page · Height: Automatic**.',
      ],
      bullets: [
        'Print Area: Highlight exact summary range -> `Page Layout -> Print Area -> Set Print Area`.',
        'Repeat Headers: `Print Titles -> Rows to repeat at top: $1:$1` repeats column headings on every page.',
        'Width: 1 Page · Height: Automatic: Prevents single stray columns spilling onto separate sheets while keeping multi-page height readable.',
        'Page Break Preview (`View -> Page Break Preview`): Drag blue dashed page break lines cleanly between sections before exporting PDF (`F12 -> PDF`).',
      ],
      notes:
        'Never shrink a 600-row table onto `"Fit Sheet on One Page"`—that turns fonts microscopic and unreadable! Always set **Width = 1 Page** and **Height = Automatic**, paired with **Rows to repeat at top = `$1:$1`**. That single setup gives crisp, executive-ready PDFs every time.',
      visual: {
        kind: 'excel-dialog',
        ribbonTab: 'Page Layout',
        ribbonButtons: ['Orientation: Landscape', 'Print Area', 'Print Titles', 'Scale to Fit: Width 1 Page'],
        dialogTitle: 'Page Setup -> Print Readiness Settings',
        dialogFields: [
          { label: 'Page Orientation', value: 'Landscape (Wide Tables)', checked: true },
          { label: 'Scale to Fit Width / Height', value: 'Width: 1 Page  |  Height: Automatic', checked: true },
          { label: 'Rows to repeat at top', value: '$1:$1 (Headers on all pages)', checked: true },
          { label: 'Export Format (F12)', value: 'PDF (*.pdf) — Selected Print Area' },
        ],
        calloutBadges: [
          { num: '1', label: 'Width 1 · Height Auto', detail: 'Keeps all columns together while flowing rows across pages neatly' },
          { num: '2', label: 'Print Titles ($1:$1)', detail: 'Ensures pages 2, 3, and 4 never show nameless number columns' },
        ],
        caption: 'Figure 1.16: Clean Page Setup settings eliminating split columns and nameless printed pages.',
      },
    },
  ],

  'course06-mod-2': [
    {
      code: '2.1',
      title: 'Formula Anatomy (`=`), Operator Precedence (BODMAS) & Live Recalculation',
      body: [
        'Every calculation in Excel starts with an equals sign **`=`**. Without `=`, Excel treats `B2+C2` as plain descriptive text rather than running math.',
        'Excel obeys strict mathematical order (**BODMAS/PEMDAS**): **Brackets `()` -> Exponents `^` -> Multiplication/Division `* /` -> Addition/Subtraction `+ -`**.',
      ],
      bullets: [
        'Arithmetic Operators: `+` (add), `-` (subtract), `*` (multiply), `/` (divide), `^` (power/exponent).',
        'Comparison Operators: `=`, `<>` (not equal), `>`, `<`, `>=`, `<=` (return `TRUE` or `FALSE`).',
        'Text Join Operator (`&`): `=A2&" "&B2` joins First and Last names cleanly with a space.',
        'Brackets Fix Order Errors: For % growth, ALWAYS wrap `(New - Old) / Old` in parentheses!',
      ],
      notes:
        'Look carefully at why parentheses matter: `=B2-C2/C2` divides `C2/C2` (`1`) FIRST and subtracts it from `B2`—completely wrong! Wrapping the numerator in brackets **`=(B2-C2)/C2`** forces subtraction before division so you get accurate % growth every time.',
      visual: {
        kind: 'excel-grid',
        ribbonTab: 'Formulas',
        activeCell: 'D2',
        formulaBar: '=(C2-B2)/B2',
        outputBadge: 'Growth % = +25.0% (Brackets Essential!)',
        gridHeaders: ['Month', 'Target (B)', 'Actual (C)', '% Variance'],
        gridRows: [
          ['Month', 'Target (B)', 'Actual (C)', '% Variance'],
          ['January', '200,000', '250,000', '=(C2-B2)/B2'],
          ['February', '250,000', '225,000', '=(C3-B3)/B3'],
        ],
        calloutBadges: [
          { num: '1', label: 'Brackets First', detail: 'Computes (250,000 - 200,000) = 50,000 before dividing' },
          { num: '2', label: 'Comparison <>', detail: 'Use <> in Excel formulas for "not equal to" checks' },
        ],
        caption: 'Figure 2.1: Using brackets in percentage variance formulas to enforce BODMAS precedence.',
      },
    },
    {
      code: '2.2',
      title: 'Relative References (`B2*C2`): Why Copying Formulas Shifts Down Automatically',
      body: [
        'When you type **`=B2*C2`** in cell `D2` and copy it down to `D3`, Excel doesn’t memorize `"B2 and C2"`—it remembers **"multiply the cell 2 columns left by the cell 1 column left"**.',
        'This smart default is a **Relative Reference**. It lets one formula fill thousands of invoice lines cleanly without rewriting each row by hand.',
      ],
      bullets: [
        'Copying Down 1 Row: `B2*C2` becomes `B3*C3`, then `B4*C4`.',
        'Copying Right 1 Column: `B2` shifts right to `C2` automatically.',
        'Fill Down Shortcut: Highlight `D2:D100` -> press **`Ctrl + D`** to duplicate `D2` down instantly.',
      ],
      notes:
        'Double-check relative shifting after inserting rows or columns! If you write `=B2*C2` and copy it horizontally across months, column letters move automatically—which is wonderful for monthly totals (`Jan -> Feb -> Mar`), unless one cell was supposed to stay fixed on a single VAT or FX assumption!',
      visual: {
        kind: 'excel-grid',
        ribbonTab: 'Home',
        activeCell: 'D4',
        formulaBar: '=B4*C4',
        outputBadge: 'Copied from D2 -> Shifted Down Cleanly',
        gridHeaders: ['Product', 'Qty (B)', 'Price (C)', 'Total (D)'],
        gridRows: [
          ['Product', 'Qty (B)', 'Price (C)', 'Total (D)'],
          ['Router', '2', '35,000', '=B2*C2'],
          ['Switch', '5', '18,000', '=B3*C3'],
          ['LAN Cable', '10', '4,500', '=B4*C4'],
        ],
        calloutBadges: [
          { num: '1', label: 'Relative Offset', detail: 'Formula shifts row numbers down +1 on every new line' },
          { num: '2', label: 'Fill Down (Ctrl+D)', detail: 'Duplicates top formula cleanly across entire selected column' },
        ],
        caption: 'Figure 2.2: Relative formula references adapting automatically across rows 2, 3, and 4.',
      },
    },
    {
      code: '2.3',
      title: 'Absolute References (`$B$1`) with `F4`: Locking Tax, FX & Commission Rates',
      body: [
        'Suppose cell `B1` holds `7.5%` VAT, and rows `4–10` compute `=C4*B1`. When you drag down to row 5, relative shifting breaks it into `=C5*B2` (empty cell -> `₦0`)!',
        'Put dollar signs **`$`** before both column and row (**`$B$1`**) to freeze that address permanently. Inside the Formula Bar, click `B1` and press **`F4`** once to add `$B$1` automatically.',
      ],
      bullets: [
        '`F4` Key Cycle: Press `F4` repeatedly to cycle `B1 -> $B$1 (Full Lock) -> B$1 (Row Lock) -> $B1 (Col Lock) -> B1`.',
        'Reading Dollar Signs: Think of `$` as a padlock pinned immediately in front of the letter (Column) or number (Row) it protects.',
        'One-Edit Maintenance: Change `B1` from `7.5%` to `10%`, and every locked `$B$1` formula updates instantaneously.',
      ],
      notes:
        'Why does `$B$1` look intimidating at first? Just read `$` aloud as the word **"LOCK"**: `$B$1` literally says **"LOCK Column B, LOCK Row 1"**. On some laptops where `F4` adjusts volume/brightness, press **`Fn + F4`** inside Formula Edit Mode.',
      visual: {
        kind: 'excel-grid',
        ribbonTab: 'Formulas',
        activeCell: 'D5',
        formulaBar: '=C5*$B$1',
        outputBadge: 'Locked $B$1 keeps VAT pinned at 7.5%',
        gridHeaders: ['Assumption ->', '0.075 (7.5%)', 'Order Subtotal', 'VAT Amount'],
        gridRows: [
          ['VAT Rate (B1):', '7.5%', 'Order Subtotal', 'VAT Amount'],
          ['Order 101', '—', '100,000', '=C2*$B$1'],
          ['Order 102', '—', '240,000', '=C3*$B$1'],
          ['Order 103', '—', '80,000', '=C4*$B$1'],
        ],
        calloutBadges: [
          { num: '1', label: 'Absolute Lock ($B$1)', detail: 'Stays anchored on B1 across all rows 2, 3, and 4' },
          { num: '2', label: 'F4 Shortcut', detail: 'Adds both dollar signs in a single keystroke' },
        ],
        caption: 'Figure 2.3: Using $B$1 absolute locking so VAT formulas point reliably to one rate cell.',
      },
    },
    {
      code: '2.4',
      title: 'Mixed References (`=$A2*B$1`): One Formula for Entire Pricing Grids',
      body: [
        'In two-way tables—such as Quantity Tiers down Column `A` (`10, 20, 50`) and Unit Prices across Row `1` (`₦500, ₦800, ₦1,200`)—full `$A$2` locks break when copied sideways, while `A2` breaks when copied down.',
        'The solution is a **Mixed Reference**: **`=$A2 * B$1`**. Lock Column `A` (`$A2`) so prices shift down by quantity, and lock Row `1` (`B$1`) so columns shift right across unit prices!',
      ],
      bullets: [
        '`$A2` (Lock Column A): Can move down to `$A3, $A4`, but NEVER drifts right into Column B or C.',
        '`B$1` (Lock Row 1): Can move right to `C$1, D$1`, but NEVER slips down into Row 2 or 3.',
        'Fill Entire Grid at Once: Highlight `B2:D4`, type `=$A2*B$1`, and hit **`Ctrl + Enter`**!',
      ],
      notes:
        'Mixed references appear frequently in finance interviews and Excel certifications (e.g., loan amortization grids or discount rate tables). Always ask two simple questions: **"If I drag down, should this move?"** and **"If I drag right, should this move?"** Lock ONLY what must stand still!',
      visual: {
        kind: 'excel-grid',
        ribbonTab: 'Formulas',
        activeCell: 'C3',
        formulaBar: '=$A3*C$1',
        outputBadge: 'ONE Formula fills B2:D4 matrix cleanly',
        gridHeaders: ['Qty \\ Price', '₦500 (B1)', '₦800 (C1)', '₦1,200 (D1)'],
        gridRows: [
          ['Qty \\ Price', '500', '800', '1200'],
          ['10 Units', '=$A2*B$1', '=$A2*C$1', '=$A2*D$1'],
          ['20 Units', '=$A3*B$1', '=$A3*C$1', '=$A3*D$1'],
          ['50 Units', '=$A4*B$1', '=$A4*C$1', '=$A4*D$1'],
        ],
        calloutBadges: [
          { num: '1', label: '$A3 Locks Column', detail: 'Stays pinned on Quantity column as formula moves right' },
          { num: '2', label: 'C$1 Locks Row 1', detail: 'Stays pinned on Price header row as formula moves down' },
        ],
        caption: 'Figure 2.4: Two-way multiplication grid powered by a single mixed-reference formula.',
      },
    },
    {
      code: '2.5',
      title: 'Cross-Sheet Formulas, 3D Sheet Sums & Structured Table References',
      body: [
        'Real workbooks split data across tabs (`Jan_Sales`, `Feb_Sales`, `Summary`). To pull cell `D10` from another sheet, prefix it with the tab name and exclamation mark: **`=Jan_Sales!D10`**.',
        'If the sheet tab contains spaces, Excel requires **single quotes** around the tab name: **`=SUM(\'Jan Sales\'!D2:D20)`**.',
      ],
      bullets: [
        '3D Multi-Tab Sum: `=SUM(Jan:Mar!D10)` sums cell `D10` across EVERY worksheet sitting between `Jan` and `Mar`!',
        'Structured Table Names: After converting a range with `Ctrl + T`, formulas look readable like `=SUM(SalesTbl[Revenue])`.',
        'Auto-Expansion Benefit: New rows pasted under `SalesTbl` are included automatically without updating `D2:D50` bounds!',
      ],
      notes:
        'Using Excel Tables (`Ctrl + T`) eliminates the #1 quiet spreadsheet error: forgetting to expand a `=SUM(B2:B50)` formula when row `51` gets added next week. Structured table formulas like `=SUM(Sales[Amount])` expand automatically forever.',
      visual: {
        kind: 'excel-grid',
        ribbonTab: 'Formulas',
        activeCell: 'B2',
        formulaBar: "=SUM('Jan Sales'!D2:D50)",
        outputBadge: 'Single Quotes Required Around Spaces in Tab Names',
        gridHeaders: ['Metric', 'Formula Example', 'Why Analysts Prefer It'],
        gridRows: [
          ['Tab w/ Space', "='Jan Sales'!D2", 'Single quotes prevent #NAME? errors'],
          ['3D Tab Sum', '=SUM(Jan:Mar!D10)', 'Adds cell D10 across consecutive sheets'],
          ['Table Column', '=SUM(SalesTbl[Revenue])', 'Auto-expands when new rows arrive'],
        ],
        calloutBadges: [
          { num: '1', label: 'Tab + Exclamation (!)', detail: 'Connects Summary sheets cleanly to raw monthly tabs' },
          { num: '2', label: 'Table Brackets [Col]', detail: 'Human-readable formulas that never miss newly appended rows' },
        ],
        caption: 'Figure 2.5: Cross-sheet links, 3D tab ranges, and structured Table column references.',
      },
    },
    {
      code: '2.6',
      title: 'Essential Aggregations: SUM, AVERAGE, COUNT vs COUNTA, MIN & MAX',
      body: [
        'Five statistical functions handle 70% of daily business reporting: **`SUM`** (total), **`AVERAGE`** (mean), **`MIN`** (lowest), **`MAX`** (highest), and **`COUNT`** / **`COUNTA`**.',
        'Be careful with the critical difference between **`COUNT`** (counts ONLY numeric values/dates) and **`COUNTA`** (counts ALL non-blank cells, including text names!).',
      ],
      bullets: [
        '`Alt + =` (AutoSum): Automatically inserts `=SUM(...)` below or right of numeric blocks in one keystroke!',
        '`COUNT(B2:B20)`: Returns how many entries contain numbers—ignores blank cells AND ignores text.',
        '`COUNTA(A2:A20)`: Counts total staff names, customer IDs, or non-empty records.',
        '`COUNTBLANK(C2:C20)`: Finds missing form submissions quickly!',
      ],
      notes:
        'Notice how `AVERAGE` treats blank cells vs `0`: if a student missed an exam and you leave the cell **blank**, `AVERAGE` excludes them cleanly; if you type **`0`**, `AVERAGE` pulls the whole class average down! Never confuse blank with zero.',
      visual: {
        kind: 'excel-grid',
        ribbonTab: 'Home',
        ribbonButtons: ['AutoSum (Alt + =)', 'Average', 'Count Numbers', 'Max / Min'],
        activeCell: 'B6',
        formulaBar: '=AVERAGE(B2:B5)',
        outputBadge: 'COUNT = 3 numbers · COUNTA = 4 non-blank cells',
        gridHeaders: ['Sales Rep', 'Deals Closed', 'Revenue (₦)', 'Function Note'],
        gridRows: [
          ['Sales Rep', 'Deals Closed', 'Revenue (₦)', 'Function Note'],
          ['Tunde', '12', '480,000', 'Numeric'],
          ['Ngozi', '18', '720,000', 'Numeric'],
          ['Musa', '(blank)', '(blank)', 'Ignored by AVERAGE & COUNT'],
          ['Bola', '9', '360,000', 'Numeric'],
        ],
        calloutBadges: [
          { num: '1', label: 'COUNT vs COUNTA', detail: 'COUNT counts numbers only; COUNTA counts text + numbers' },
          { num: '2', label: 'Alt + = Shortcut', detail: 'Fastest way to drop a SUM formula under any column' },
        ],
        caption: 'Figure 2.6: Behavior of SUM, AVERAGE, COUNT, and COUNTA when encountering blank cells.',
      },
    },
    {
      code: '2.7',
      title: 'Binary Decision Logic: `=IF(logical_test, value_if_true, value_if_false)`',
      body: [
        'The **`IF`** function lets Excel make decisions automatically based on a condition. It always asks for three pieces separated by commas: **`1) Condition to test`**, **`2) Result if TRUE`**, **`3) Result if FALSE`**.',
        'For example, **`=IF(B2>=70, "Pass", "Review")`** checks whether a test score meets the `70%` academy benchmark and labels each row automatically.',
      ],
      bullets: [
        'Quote Rule: Wrap **text words** in double quotes (`"Pass"`), NEVER wrap numbers in quotes (`B2>=70`, NOT `B2>="70"`)!',
        'Why Quoted Numbers Fail: Excel treats ANY text as mathematically larger than ANY number, so `"10" > 1000` evaluates TRUE!',
        'Returning Blank: Use `""` (empty quotes) when nothing should appear: `=IF(B2="", "", B2*0.1)`.',
      ],
      notes:
        'Wrapping numbers in quotes inside `IF` (like `=IF(B2>50, "100", "0")`) is a silent bug: `"100"` looks like a number on screen, aligns LEFT as text, and fails inside `=SUM()`! Always leave numeric outputs completely unquoted: **`=IF(B2>50, 100, 0)`**.',
      visual: {
        kind: 'excel-grid',
        ribbonTab: 'Formulas',
        activeCell: 'C2',
        formulaBar: '=IF(B2>=70,"Pass","Review")',
        outputBadge: 'B2=84 >= 70 -> Evaluates TRUE -> "Pass"',
        gridHeaders: ['Student', 'Score (%)', 'Result Formula', 'Grade Output'],
        gridRows: [
          ['Student', 'Score (%)', 'Result Formula', 'Grade Output'],
          ['Kemi', '84', '=IF(B2>=70,"Pass","Review")', 'Pass'],
          ['Sadiq', '62', '=IF(B3>=70,"Pass","Review")', 'Review'],
          ['Uche', '70', '=IF(B4>=70,"Pass","Review")', 'Pass'],
        ],
        calloutBadges: [
          { num: '1', label: 'No Quotes on Numbers', detail: 'Write 70 cleanly; quote ONLY text strings like "Pass"' },
          { num: '2', label: 'Boundary >= Operator', detail: '70 passes when using >=70; >70 would fail an exact 70' },
        ],
        caption: 'Figure 2.7: Evaluating student pass/review thresholds cleanly using =IF().',
      },
    },
    {
      code: '2.8',
      title: 'Multi-Branch Grading & Commissions: `IFS` and `SWITCH` Instead of Deep Nested IFs',
      body: [
        'Nesting five `IF()` calls inside one another (`=IF(..., IF(..., IF(...)))`) turns into parenthesis nightmares. Modern Excel provides **`IFS`** and **`SWITCH`** to keep multi-tier business rules clean and readable.',
        '**`IFS`** evaluates condition-result pairs in order from left to right and stops at the **FIRST** match! Always put **`TRUE`** as your final catch-all fallback.',
      ],
      bullets: [
        'Descending Order Rule: Check highest tiers first (`Score>=80, "A", Score>=70, "B", Score>=50, "C", TRUE, "Fail"`).',
        'Why Order Matters: Checking `>=50` *first* would falsely award a score of `95` a `"C"` and stop!',
        '`SWITCH` for Exact Codes: `=SWITCH(B2, "JOS","Plateau", "LOS","Lagos", "ABJ","FCT", "Other")` maps branch codes effortlessly.',
      ],
      notes:
        'Remember: **`IFS` stops immediately on the first TRUE condition**—just like water flowing through tiered sieves! Put your **largest numbers (`>=80`) on top/left** when checking `>=` tiers, and remember to finish with `, TRUE, "Fallback"` so unexpected values don’t trigger `#N/A`.',
      visual: {
        kind: 'excel-grid',
        ribbonTab: 'Formulas',
        activeCell: 'C2',
        formulaBar: '=IFS(B2>=80,"A", B2>=70,"B", B2>=50,"C", TRUE,"Review")',
        outputBadge: 'Stops at FIRST TRUE condition left-to-right',
        gridHeaders: ['Learner', 'Score', 'IFS Grade Rule', 'Assigned Grade'],
        gridRows: [
          ['Learner', 'Score', 'IFS Formula (Highest Tier First)', 'Output'],
          ['Adaeze', '86', '>=80 matches first -> stops', 'A'],
          ['Ibrahim', '74', '>=70 matches second', 'B'],
          ['Segun', '44', 'Hits TRUE fallback', 'Review'],
        ],
        calloutBadges: [
          { num: '1', label: 'Highest Threshold First', detail: 'Always test >=80 before >=70 and >=50' },
          { num: '2', label: 'Final TRUE Catch-All', detail: 'Prevents ugly #N/A error when none of the top tiers match' },
        ],
        caption: 'Figure 2.8: Clean flat multi-tier grading using Excel’s IFS() with descending thresholds.',
      },
    },
    {
      code: '2.9',
      title: 'Compound Logic: Combining `AND`, `OR` & `NOT` Inside `IF`',
      body: [
        'Real workplace approvals often require **two or more checks at once**—such as `"Pay Bonus ONLY if Sales >= 500,000 AND Attendance >= 90%"`. Place **`AND(...)`** or **`OR(...)`** directly inside the first argument of `IF`.',
        '**`AND`** returns `TRUE` only when **EVERY** condition passes; **`OR`** returns `TRUE` when **AT LEAST ONE** condition passes.',
      ],
      bullets: [
        '`AND` Example: `=IF(AND(B2>=500000, C2>=0.9), 25000, 0)` (Both conditions mandatory).',
        '`OR` Example: `=IF(OR(D2="VIP", B2>=1000000), "Free Delivery", "₦3,500 Fee")` (Either qualifies!).',
        '`NOT` Inverter: `=IF(NOT(E2="Cancelled"), Amount, 0)` skips cancelled orders neatly.',
      ],
      notes:
        'A common mistake beginners type is `=IF(B2>=500 AND C2>=90)`—using `AND` like English between two checks! In Excel, **`AND` and `OR` are functions wrapped around commas**: **`AND(check1, check2)`**, NEVER between checks!',
      visual: {
        kind: 'excel-grid',
        ribbonTab: 'Formulas',
        activeCell: 'D2',
        formulaBar: '=IF(AND(B2>=500000, C2>=0.9), 25000, 0)',
        outputBadge: 'Both B2 and C2 pass -> Bonus = 25,000',
        gridHeaders: ['Staff', 'Sales (₦)', 'Attendance', 'Bonus Payout'],
        gridRows: [
          ['Staff', 'Sales (₦)', 'Attendance', 'Bonus Payout'],
          ['Grace', '620,000', '95%', '25,000'],
          ['David', '710,000', '82%', '0 (Att. < 90%)'],
          ['Halima', '450,000', '98%', '0 (Sales < 500k)'],
        ],
        calloutBadges: [
          { num: '1', label: 'AND(cond1, cond2)', detail: 'Fails if even ONE condition falls short (David & Halima)' },
          { num: '2', label: 'Comma Inside Brackets', detail: 'Always wrap multiple tests inside AND(...) separated by commas' },
        ],
        caption: 'Figure 2.9: Enforcing dual sales and attendance bonus eligibility with IF(AND(...)).',
      },
    },
    {
      code: '2.10',
      title: 'Conditional Counting: `COUNTIF`, `COUNTIFS` & Wildcards (`*`, `?`)',
      body: [
        'Need to count how many orders came from Lagos—or how many invoices above `₦100,000` are still unpaid? **`COUNTIF`** handles 1 rule, and **`COUNTIFS`** handles up to **127 rules at once**!',
        'Syntax pattern: **`=COUNTIFS(criteria_range1, criteria1, criteria_range2, criteria2)`**. Note that inequality operators like `">=100000"` MUST sit inside double quotes!',
      ],
      bullets: [
        'Text Match: `=COUNTIF(B2:B50, "Lagos")` (Not case-sensitive).',
        'Number Threshold: `=COUNTIF(C2:C50, ">100000")` or joined with a cell `">="&E1`.',
        'Partial Text Wildcards: `"*Pro*"` matches any cell containing the word `Pro` anywhere; `"INV-????"` matches exactly 4 trailing characters.',
      ],
      notes:
        'Look carefully at joining comparison symbols to another cell: **`=COUNTIF(C2:C50, ">"&E1)`** (put `>` in quotes and join `E1` with **`&`**). If you accidentally type `">E1"` in quotes, Excel searches literally for the letters `"E1"` and returns `0`!',
      visual: {
        kind: 'excel-grid',
        ribbonTab: 'Formulas',
        activeCell: 'E2',
        formulaBar: '=COUNTIFS(B2:B6,"Lagos", C2:C6,">100000")',
        outputBadge: '2 Lagos Orders > ₦100,000 matched',
        gridHeaders: ['Order', 'City', 'Amount', 'Formula Check'],
        gridRows: [
          ['Order', 'City', 'Amount', 'Formula Check'],
          ['#01', 'Lagos', '150,000', 'Matches Both Rules'],
          ['#02', 'Lagos', '65,000', 'Amount <= 100k (Skipped)'],
          ['#03', 'Jos', '220,000', 'City != Lagos (Skipped)'],
          ['#04', 'Lagos', '310,000', 'Matches Both Rules'],
        ],
        calloutBadges: [
          { num: '1', label: 'Range + Criteria Pairs', detail: 'Every COUNTIFS criterion pairs neatly with equal-height ranges' },
          { num: '2', label: 'Wildcards (*)', detail: '"*Lagos*" finds "Lagos Island" or "Lagos Mainland" cleanly' },
        ],
        caption: 'Figure 2.10: Filtering multi-condition counts with COUNTIFS.',
      },
    },
    {
      code: '2.11',
      title: 'Conditional Aggregations: `SUMIFS`, `AVERAGEIFS` & `MAXIFS`',
      body: [
        'For KPI dashboards, **`SUMIFS`** is one of the top three Excel functions in finance. Watch the crucial argument order difference between `SUMIF` and `SUMIFS`: in **`SUMIFS`**, the **`sum_range` comes FIRST**!',
        'Pattern: **`=SUMIFS(sum_range, range1, crit1, range2, crit2)`**. Even for a single condition, analysts prefer `SUMIFS` because adding a 2nd filter later takes zero rewriting.',
      ],
      bullets: [
        '`SUMIFS` First Argument: Always the column of numbers you want added together.',
        'Equal Dimensions Rule: Every criteria range (`B2:B100`) MUST have the exact same row count (`2:100`) as the sum range (`D2:D100`) or Excel throws `#VALUE!`!',
        'Sibling Functions: `AVERAGEIFS` and `MAXIFS` follow the exact same `(target_range, range1, crit1...)` order.',
      ],
      notes:
        'Why always prefer **`SUMIFS`** over older `SUMIF` even with one condition? Because in `SUMIF`, the sum column goes at the **END**, whereas in `SUMIFS`, the sum column stays safely at the **START** (`1st argument`). Standardizing on `SUMIFS` prevents confusion forever!',
      visual: {
        kind: 'excel-grid',
        ribbonTab: 'Formulas',
        activeCell: 'D6',
        formulaBar: '=SUMIFS(D2:D5, B2:B5,"Jos", C2:C5,"Laptops")',
        outputBadge: 'Jos Laptop Revenue = ₦950,000',
        gridHeaders: ['Rep', 'Branch', 'Category', 'Revenue (₦)'],
        gridRows: [
          ['Rep', 'Branch', 'Category', 'Revenue (₦)'],
          ['Sadiq', 'Jos', 'Laptops', '520,000'],
          ['Sadiq', 'Jos', 'Printers', '180,000'],
          ['Tolu', 'Jos', 'Laptops', '430,000'],
          ['Kemi', 'Lagos', 'Laptops', '610,000'],
        ],
        calloutBadges: [
          { num: '1', label: 'sum_range FIRST (D2:D5)', detail: 'SUMIFS starts with the column to sum, then pairs filters' },
          { num: '2', label: 'Identical Row Bounds', detail: 'All ranges span rows 2 to 5 evenly to prevent #VALUE!' },
        ],
        caption: 'Figure 2.11: Calculating multi-condition branch + category revenue with SUMIFS.',
      },
    },
    {
      code: '2.12',
      title: 'Weighted Averages & Multi-Column Totals in One Cell (`SUMPRODUCT`)',
      body: [
        'Normally, to find total invoice revenue from `Qty` (`B2:B5`) and `Unit Price` (`C2:C5`), people insert an extra helper column `=B2*C2` and sum it at the bottom.',
        '**`=SUMPRODUCT(B2:B5, C2:C5)`** multiplies every row pair invisibly inside memory (`Qty * Price`) and adds the results directly in **one clean cell**—making weighted grades and portfolio averages effortless!',
      ],
      bullets: [
        'Total Revenue Without Helper Column: `=SUMPRODUCT(Qty_Range, Price_Range)`.',
        'Weighted Average Formula: `=SUMPRODUCT(Values, Weights) / SUM(Weights)` (e.g., exam 70% + lab 30%).',
        'Length Requirement: All arrays inside `SUMPRODUCT` must be identical dimensions (`B2:B10` and `C2:C10`).',
      ],
      notes:
        'A common finance interview question asks: **"What is the wrong way to average unit prices across branches with different sales volumes?"** Taking plain `=AVERAGE(Price)` treats a branch selling 2 items equally to a branch selling 200 items! Always compute the true weighted average: **`=SUMPRODUCT(Qty, Price) / SUM(Qty)`**.',
      visual: {
        kind: 'excel-grid',
        ribbonTab: 'Formulas',
        activeCell: 'C6',
        formulaBar: '=SUMPRODUCT(B2:B4, C2:C4)/SUM(B2:B4)',
        outputBadge: 'Weighted Avg Price = ₦26,250 · Total = ₦210,000',
        gridHeaders: ['Product Line', 'Units Sold (B)', 'Unit Price (C)', 'In-Memory Product'],
        gridRows: [
          ['Product Line', 'Units Sold (B)', 'Unit Price (C)', 'In-Memory Product'],
          ['Mouse', '4', '10,000', '4 x 10,000 = 40,000'],
          ['Keyboard', '2', '25,000', '2 x 25,000 = 50,000'],
          ['Monitor', '2', '60,000', '2 x 60,000 = 120,000'],
        ],
        calloutBadges: [
          { num: '1', label: 'Zero Helper Columns', detail: 'Multiplies B*C row by row inside memory and adds cleanly' },
          { num: '2', label: 'Weighted Avg Rule', detail: 'Divide SUMPRODUCT(Qty,Price) by SUM(Qty) for true unit mean' },
        ],
        caption: 'Figure 2.12: Using SUMPRODUCT for helper-free totals and weighted unit averages.',
      },
    },
    {
      code: '2.13',
      title: 'Running Cumulative Totals (`SUM($B$2:B2)`) & Visible-Only `SUBTOTAL`',
      body: [
        'Financial cashflow sheets frequently need a **Year-To-Date (YTD) Running Total** that grows month by month. Lock ONLY the starting cell of `SUM` and leave the ending cell unlocked: **`=SUM($B$2:B2)`**.',
        'Also, whenever you filter a table with AutoFilter, regular `=SUM()` keeps adding hidden rows silently! Use **`=SUBTOTAL(9, B2:B50)`** so totals reflect **ONLY visible filtered rows**.',
      ],
      bullets: [
        'Running Balance Expansion: Row 2 sums `$B$2:B2`; dragged to Row 5, it sums `$B$2:B5`!',
        '`SUBTOTAL(9, range)`: Sums only visible filtered rows (and skips sub-subtotals so totals never double-count!).',
        '`SUBTOTAL(109, range)`: Also skips manually right-clicked -> Hidden rows.',
      ],
      notes:
        'Next time a manager filters an expense sheet to `"Abuja"` and notices the bottom `=SUM()` cell didn’t drop to show just Abuja’s total, swap `=SUM(D2:D50)` to **`=SUBTOTAL(9, D2:D50)`** (or press `Alt + =` while a filter is already active—Excel inserts `SUBTOTAL` automatically!).',
      visual: {
        kind: 'excel-grid',
        ribbonTab: 'Formulas',
        activeCell: 'C4',
        formulaBar: '=SUM($B$2:B4)',
        outputBadge: 'Expanding Anchor $B$2 -> YTD Cumulative Cashflow',
        gridHeaders: ['Month', 'Monthly Net (B)', 'Running YTD Total (C)', 'Formula Used'],
        gridRows: [
          ['Month', 'Monthly Net (B)', 'Running YTD Total (C)', 'Formula Used'],
          ['Jan', '120,000', '120,000', '=SUM($B$2:B2)'],
          ['Feb', '85,000', '205,000', '=SUM($B$2:B3)'],
          ['Mar', '145,000', '350,000', '=SUM($B$2:B4)'],
        ],
        calloutBadges: [
          { num: '1', label: 'Half-Locked Range', detail: 'Start $B$2 stays anchored; end B4 rolls down with each month' },
          { num: '2', label: 'Filter-Aware Totals', detail: 'Use SUBTOTAL(9, range) at bottom of filtered tables' },
        ],
        caption: 'Figure 2.13: Expanding-range running YTD totals paired with SUBTOTAL filter awareness.',
      },
    },
    {
      code: '2.14',
      title: 'Clean Error Handling: When to Use `IFERROR` vs `IFNA`',
      body: [
        'Nothing hurts client trust faster than a spreadsheet littered with `#DIV/0!` or `#N/A` errors when a product hasn’t sold yet. Excel provides **`IFERROR(formula, fallback)`** and **`IFNA(lookup, fallback)`** to display clean friendly outputs instead.',
        'For example, **`=IFERROR(Profit / Revenue, 0)`** returns `0%` cleanly whenever Revenue equals zero instead of crashing your average!',
      ],
      bullets: [
        '`IFERROR`: Catches ALL errors (`#DIV/0!`, `#VALUE!`, `#REF!`, `#NAME?`). Great around division formulas.',
        'Caution with `IFERROR` on Lookups: It hides **typos** like `#NAME?` (misspelled function name) or `#REF!` (deleted sheet)!',
        'Best Practice for Lookups: Wrap `VLOOKUP` or `INDEX/MATCH` in targeted **`IFNA(..., "Not Found")`** so real formula bugs still alert you!',
      ],
      notes:
        'Using `IFNA` instead of `IFERROR` around lookups separates disciplined analysts from careless modelers. If someone deletes a lookup sheet by accident (`#REF!`), `IFERROR` turns it silently into `"Not Found"` and ruins every total invisibly, whereas **`IFNA`** only handles missing IDs cleanly while exposing broken `#REF!` bugs immediately!',
      visual: {
        kind: 'excel-flow',
        ribbonTab: 'Formulas',
        flowNodes: [
          {
            step: 'DIVISION & RATIOS',
            title: 'Use IFERROR(A/B, 0)',
            detail: 'Safely converts #DIV/0! on zero-revenue rows into 0 so summary averages still calculate.',
          },
          {
            step: 'VLOOKUP / INDEX-MATCH',
            title: 'Prefer IFNA(lookup, "N/A")',
            detail: 'Catches missing customer IDs cleanly while STILL alerting you if #REF! or #NAME? breaks.',
          },
          {
            step: 'MODERN XLOOKUP',
            title: 'Built-In 4th Argument',
            detail: 'XLOOKUP includes [if_not_found] natively—no extra IFNA wrapper needed!',
          },
        ],
        calloutBadges: [
          { num: '1', label: 'Never Mask #REF!', detail: 'Targeted IFNA protects lookup reliability without hiding broken tabs' },
          { num: '2', label: '0 vs "-" Fallback', detail: 'Return 0 (not "-") if downstream math formulas will add the column' },
        ],
        caption: 'Figure 2.14: Decision framework choosing between IFERROR, IFNA, and XLOOKUP built-in handling.',
      },
    },
    {
      code: '2.15',
      title: 'Debugging Every Excel Error Code: `#DIV/0!`, `#NAME?`, `#REF!`, `#VALUE!`, `#SPILL!`',
      body: [
        'Error codes are not failures—they are **diagnostic clues** telling you exactly what broke and where to fix it. Learning all six major codes cuts troubleshooting time from 30 minutes to 30 seconds.',
      ],
      bullets: [
        '`#DIV/0!`: Dividing by zero or a blank cell (`=B2/C2` when `C2=0`).',
        '`#NAME?`: Excel doesn’t recognize a function name or unquoted text (e.g., typo `=SMU(A1:A5)` or missing `""`).',
        '`#REF!`: A referenced row, column, or sheet tab was deleted permanently.',
        '`#VALUE!`: Mixing text into arithmetic (`="Hello" + 5`) or mismatched `SUMIFS` range heights.',
        '`#N/A`: Exact lookup value wasn’t found in the lookup table.',
        '`#SPILL!`: A modern Excel 365 dynamic array (`UNIQUE`, `FILTER`) bumped into a non-empty blocking cell below!',
      ],
      notes:
        'When you hit **`#SPILL!`**, do NOT delete your formula! Look below or right of the formula cell—a tiny note or space character sitting inside the dotted blue spill box is blocking the dynamic results. Clear that blocking cell and all rows spill out instantly.',
      visual: {
        kind: 'excel-grid',
        ribbonTab: 'Formulas',
        activeCell: 'C3',
        formulaBar: '=VLOOKUP(A3, PriceTbl, 2, FALSE)',
        outputBadge: 'Read Error Codes as Exact Clues',
        gridHeaders: ['Error Code', 'Root Cause', 'Fast Fix'],
        gridRows: [
          ['Error Code', 'Root Cause', 'Fast Fix'],
          ['#NAME?', 'Typo in function or unquoted text', 'Check spelling / wrap text in ""'],
          ['#REF!', 'Deleted row/col or shifted range', 'Ctrl+Z undo or relink valid table'],
          ['#VALUE!', 'Text inside math (+/*) or bad size', 'Strip spaces or align SUMIFS sizes'],
          ['#SPILL!', 'Cell below dynamic formula isn’t empty', 'Clear blocking cells inside dashed box'],
        ],
        calloutBadges: [
          { num: '1', label: '#NAME? vs #VALUE!', detail: '#NAME? = unknown word/typo; #VALUE! = wrong data type in math' },
          { num: '2', label: 'Green Top-Left Triangle', detail: 'Hover yellow exclamation icon for instant Excel error hints' },
        ],
        caption: 'Figure 2.15: Rapid troubleshooting cheat sheet for Excel’s major formula errors.',
      },
    },
    {
      code: '2.16',
      title: 'Formula Auditing: Trace Precedents, Dependents & Evaluate Formula',
      body: [
        'Inherited a complicated workbook built by someone who left the company? Never guess which cells feed a final total—use **`Formulas -> Formula Auditing`** to map connections visually.',
        '**Trace Precedents** draws blue arrows pointing IN from source cells; **Evaluate Formula** steps through nested calculations one bracket at a time like a slow-motion replay!',
      ],
      bullets: [
        '`Trace Precedents`: Shows every cell feeding the active formula (dotted icon = feeds from another tab!).',
        '`Trace Dependents`: Alerts you which downstream totals will break if you edit or clear this cell.',
        '`Remove Arrows`: Clears all blue/red audit arrows neatly when finished.',
        '`Evaluate Formula`: Click `Evaluate` repeatedly to pinpoint the exact bracket where `#VALUE!` or `#N/A` begins.',
      ],
      notes:
        'Another hidden debugging superpower inside the Formula Bar: highlight just *one piece* of a big formula—for example highlight `MATCH(A2, D2:D50, 0)` inside an `INDEX/MATCH`—and press **`F9`**! Excel previews the intermediate answer right inside the bar. Press **`Esc`** (never Enter!) afterward to restore the formula intact.',
      visual: {
        kind: 'excel-ribbon',
        ribbonTab: 'Formulas',
        ribbonButtons: ['Trace Precedents', 'Trace Dependents', 'Remove Arrows', 'Show Formulas (Ctrl+~)', 'Evaluate Formula'],
        activeCell: 'D4',
        formulaBar: '=IFERROR((B4-C4)/B4, 0)',
        outputBadge: 'Step-by-step Formula Inspector',
        gridHeaders: ['Audit Tool', 'Arrow / Popup Meaning', 'When to Run It'],
        gridRows: [
          ['Audit Tool', 'Arrow / Popup Meaning', 'When to Run It'],
          ['Trace Precedents', 'Blue arrows point IN from inputs', 'Verify total includes right rows'],
          ['Trace Dependents', 'Blue arrows point OUT to outputs', 'Check impact before deleting row'],
          ['Evaluate Formula', 'Steps inside nested parentheses', 'Debug IF/XLOOKUP logic slowly'],
        ],
        calloutBadges: [
          { num: '1', label: 'Dotted Sheet Icon', detail: 'Dotted arrow means input lives on a separate sheet tab' },
          { num: '2', label: 'F9 Peek + Esc', detail: 'Select sub-expression -> F9 previews value -> Esc exits safely' },
        ],
        caption: 'Figure 2.16: Formulas Ribbon Auditing tools used to reverse-engineer and debug complex workbooks.',
      },
    },
  ],

  'course06-mod-3': [
    {
      code: '3.1',
      title: 'Why Lookup Formulas Replace Manual Copy-Paste & Visual Scanning',
      body: [
        'Imagine you have 800 sales orders containing only `Product_ID` (`P-104`), and a separate `Inventory_Master` sheet storing each product’s `Unit Price` and `Category`. Looking up 800 items manually wastes hours and creates typing errors.',
        'Lookup functions (`XLOOKUP`, `INDEX/MATCH`, `VLOOKUP`) search a **unique key column** (`Product_ID`), find the exact matching row, and pull back the right price cleanly in milliseconds.',
      ],
      bullets: [
        'Primary Key Rule: Lookup tables work best when IDs (`Staff_ID`, `SKU`, `Email`) are unique—lookups return the **first** match found.',
        'Clean Keys First: Hidden trailing spaces (`"P-104 "`) cause `#N/A` even when values look identical visually!',
        'Dynamic Sync: Update a product price in `Inventory_Master` once, and every invoice updates automatically.',
      ],
      notes:
        'Before writing ANY lookup formula, inspect both tables for **Data Type Parity**: if Sheet 1 stores Staff ID `104` as a **number** (right-aligned) and Sheet 2 stores `"104"` as **text** (left-aligned), Excel says they do NOT match and throws `#N/A`! Clean keys first, lookup second.',
      visual: {
        kind: 'excel-flow',
        ribbonTab: 'Formulas',
        flowNodes: [
          {
            step: '1. ORDERS TABLE',
            title: 'Has Lookup Key (SKU)',
            detail: 'Contains "SKU-104" + Qty sold, but needs Unit Price from Master list.',
          },
          {
            step: '2. SEARCH MASTER LIST',
            title: 'Match Key Exactly',
            detail: 'XLOOKUP scans Master SKU column top-to-bottom to locate "SKU-104" row.',
          },
          {
            step: '3. RETURN VALUE',
            title: 'Pull Price Cleanly',
            detail: 'Copies ₦48,000 back into Orders row dynamically—zero manual errors!',
          },
        ],
        calloutBadges: [
          { num: '1', label: 'Matching Data Types', detail: 'Number keys only match number keys; text matches text' },
          { num: '2', label: 'No Trailing Spaces', detail: 'Use TRIM() if IDs came from web/CSV exports' },
        ],
        caption: 'Figure 3.1: Relational lookup workflow joining Orders transactions to a Master Reference table.',
      },
    },
    {
      code: '3.2',
      title: 'Classic `VLOOKUP` Mechanics & The `FALSE` (Exact Match) Rule',
      body: [
        '`VLOOKUP` stands for **Vertical Lookup**. It accepts four arguments: **`=VLOOKUP(lookup_value, table_array, col_index_num, [range_lookup])`**.',
        'Critical Rule: **ALWAYS lock your table range (`$F$2:$H$50`)** AND **ALWAYS set the 4th argument to `FALSE` (or `0`)** for exact matches—leaving it blank defaults to `TRUE` (approximate), returning completely wrong neighbors on unsorted IDs!',
      ],
      bullets: [
        'Left-Most Limitation: `VLOOKUP` can ONLY search the **1st (leftmost) column** of `table_array` and can ONLY return columns to its right.',
        'Fragile Index Number (`3`): Inserting a column inside the master table breaks `3` silently without warning!',
        'When You Need It: Older Excel 2016/2019 workbooks at legacy companies still use `VLOOKUP` everywhere.',
      ],
      notes:
        'Remember why `VLOOKUP` fails beginners most often: forgetting `$` on `$F$2:$H$50` causes the lookup table to slide downward row by row (`F3:H51`, `F4:H52`), making items at the bottom mysteriously fail with `#N/A` even though they clearly exist in the table!',
      visual: {
        kind: 'excel-grid',
        ribbonTab: 'Formulas',
        activeCell: 'C2',
        formulaBar: '=VLOOKUP(A2, $E$2:$G$4, 3, FALSE)',
        outputBadge: 'Col 1 = SKU · Col 2 = Item · Col 3 = Price -> ₦45,000',
        gridHeaders: ['Order SKU', 'Qty', 'Price (=VLOOKUP)', 'Master Table (E:G)'],
        gridRows: [
          ['Order SKU', 'Qty', 'Price (=VLOOKUP)', 'SKU | Item | Price'],
          ['P-102', '3', '=VLOOKUP(A2,$E$2:$G$4,3,FALSE)', 'P-101 | Mouse | 8,500'],
          ['P-101', '2', '8,500', 'P-102 | SSD 1TB | 45,000'],
          ['P-103', '1', '120,000', 'P-103 | Monitor | 120,000'],
        ],
        calloutBadges: [
          { num: '1', label: 'Lock $E$2:$G$4', detail: 'Keeps lookup table fixed when dragging formula down' },
          { num: '2', label: 'FALSE / 0 Always', detail: 'Forces exact ID match rather than dangerous approximate guess' },
        ],
        caption: 'Figure 3.2: Classic VLOOKUP counting column 3 rightwards inside a locked Master Table.',
      },
    },
    {
      code: '3.3',
      title: 'Breaking VLOOKUP Limits: `INDEX` + `MATCH` (Look Left & Insert-Safe)',
      body: [
        'What if you know an employee’s **Email** (in Column `C`) and need their **Staff ID** (sitting to the LEFT in Column `A`)? `VLOOKUP` refuses to look left—but **`INDEX` + `MATCH`** solves it cleanly!',
        '**`MATCH(value, search_col, 0)`** finds the exact row number (`Row 3`), and **`INDEX(return_col, row_num)`** grabs the matching value from ANY column left or right!',
      ],
      bullets: [
        'Look Left Effortlessly: Return column `A2:A50` sits completely independent of search column `C2:C50`!',
        'Insert-Column Immunity: Adding columns in the middle updates references automatically instead of shifting static column index numbers!',
        'Syntax Template: `=INDEX($A$2:$A$50, MATCH(E2, $C$2:$C$50, 0))` (never forget the `0` exact-match flag inside `MATCH`).',
      ],
      notes:
        'Think of **`MATCH`** as a pointer asking: *"Which row position is this item sitting on?"* and **`INDEX`** as a hand saying: *"Go to that row in Column A and pull the answer."* Because `INDEX` and `MATCH` select separate 1-column strips, both legacy and modern Excel users consider it indestructible.',
      visual: {
        kind: 'excel-grid',
        ribbonTab: 'Formulas',
        activeCell: 'F2',
        formulaBar: '=INDEX($A$2:$A$4, MATCH(E2, $C$2:$C$4, 0))',
        outputBadge: 'MATCH finds row 2 -> INDEX grabs A2 = EMP-088',
        gridHeaders: ['Staff ID (A)', 'Dept (B)', 'Email (C)', 'Lookup Result (Leftward!)'],
        gridRows: [
          ['Staff ID (A)', 'Dept (B)', 'Email (C)', 'Lookup ID from Email'],
          ['EMP-012', 'Sales', 'ada@intech.ng', 'ada@intech.ng -> EMP-012'],
          ['EMP-088', 'Audit', 'musa@intech.ng', 'musa@intech.ng -> EMP-088'],
          ['EMP-095', 'IT', 'tolu@intech.ng', 'tolu@intech.ng -> EMP-095'],
        ],
        calloutBadges: [
          { num: '1', label: 'Look Left Allowed', detail: 'Searches Email in Col C and pulls Staff ID back from Col A' },
          { num: '2', label: 'Exact Match 0', detail: 'Final 0 inside MATCH ensures exact email matching' },
        ],
        caption: 'Figure 3.3: Using INDEX + MATCH to look leftward and survive column insertions.',
      },
    },
    {
      code: '3.4',
      title: 'Modern `XLOOKUP`: Default Exact Match, Built-in Fallback & Return Entire Rows',
      body: [
        'In Excel 365 / 2021+, **`XLOOKUP`** replaces `VLOOKUP`, `HLOOKUP`, AND `INDEX/MATCH` in one crystal-clear formula: **`=XLOOKUP(lookup_value, lookup_array, return_array, [if_not_found])`**.',
        'Even better: `XLOOKUP` defaults to **Exact Match automatically** (no `FALSE` trap!), works left OR right OR horizontally, and has a built-in 4th argument for missing records!',
      ],
      bullets: [
        'Built-in Not-Found Message: `=XLOOKUP(A2, $E$2:$E$50, $G$2:$G$50, "Unlisted SKU")` handles missing items without wrapping `IFNA`.',
        'Multi-Column Spill: Pass `B2:D50` as `return_array` to pull Name, Dept, AND Salary together in one formula!',
        'Bottom-Up Latest Price (`search_mode = -1`): Pulls the **most recent** price entry at the bottom of a price log!',
      ],
      notes:
        'Check compatibility if you send files to partners still using older Excel 2016: `XLOOKUP` works natively in Microsoft 365, Excel 2021+, and Excel Online, whereas Excel 2016 shows `#NAME?` unless opened in newer Excel. Use `XLOOKUP` in modern analytics teams and `INDEX/MATCH` for legacy client templates.',
      visual: {
        kind: 'excel-grid',
        ribbonTab: 'Formulas',
        activeCell: 'C2',
        formulaBar: '=XLOOKUP(A2, $E$2:$E$4, $F$2:$F$4, "SKU Missing")',
        outputBadge: 'Exact Match Default + Built-in "SKU Missing" Handler',
        gridHeaders: ['Order ID', 'Status', 'XLOOKUP Price', 'Price Catalog'],
        gridRows: [
          ['Order ID', 'Status', 'XLOOKUP Price', 'Catalog (SKU -> Price)'],
          ['P-205', 'Open', '32,500', 'P-205 -> 32,500'],
          ['P-999', 'Open', 'SKU Missing', '(Not in Catalog)'],
        ],
        calloutBadges: [
          { num: '1', label: '3 Core Arguments', detail: 'Search What, Search Where, Return What (+ optional fallback)' },
          { num: '2', label: 'No Column Counting', detail: 'Simply click the return column—never count column numbers again' },
        ],
        caption: 'Figure 3.4: Modern XLOOKUP cleanly catching unlisted SKUs without IFNA wrappers.',
      },
    },
    {
      code: '3.5',
      title: 'Tiered Commission & Tax Brackets with Approximate `XLOOKUP` (`match_mode = -1`)',
      body: [
        'Need to calculate tiered sales commissions or PAYE tax brackets—for instance `₦0+ = 2%`, `₦200,000+ = 5%`, `₦500,000+ = 8%`—without writing ugly nested `IF` statements?',
        'Use `XLOOKUP`’s 5th argument **`-1` ("Exact match or next SMALLER item")**: **`=XLOOKUP(Sales, Tier_Min, Rate_Col, 0, -1)`**!',
      ],
      bullets: [
        '`match_mode = -1`: Finds exact tier OR drops safely to the tier immediately below (e.g., `₦350,000` lands cleanly on `₦200,000 -> 5%`).',
        '`match_mode = 1`: Picks exact OR next **LARGER** bracket—ideal for shipping weight rates!',
        'Instant Auditability: Change commission tiers in a clean side table instead of rewriting long `IFS` code.',
      ],
      notes:
        'Using a lookup tier table + `XLOOKUP(..., 0, -1)` beats `IFS` whenever HR or management updates commission bands quarterly. Anyone reading the sheet sees all payout tiers transparently in plain cells rather than buried inside complex formulas.',
      visual: {
        kind: 'excel-grid',
        ribbonTab: 'Formulas',
        activeCell: 'C2',
        formulaBar: '=XLOOKUP(B2, $E$2:$E$4, $F$2:$F$4, 0, -1)',
        outputBadge: 'Sales 350,000 drops to 200,000 tier -> 5%',
        gridHeaders: ['Rep', 'Monthly Sales', 'Assigned Rate', 'Commission Tiers (E:F)'],
        gridRows: [
          ['Rep', 'Monthly Sales', 'Assigned Rate', 'Min Sales -> Rate'],
          ['Kola', '350,000', '5.0%', '0 -> 2.0%'],
          ['Zainab', '640,000', '8.0%', '200,000 -> 5.0%'],
          ['Chidi', '120,000', '2.0%', '500,000 -> 8.0%'],
        ],
        calloutBadges: [
          { num: '1', label: 'match_mode = -1', detail: 'Exact match or next smaller bracket cleanly maps ranges' },
          { num: '2', label: 'Clean Policy Table', detail: 'All commission breakpoints remain clearly visible on sheet' },
        ],
        caption: 'Figure 3.5: Mapping variable sales amounts to progressive commission tiers via XLOOKUP(-1).',
      },
    },
    {
      code: '3.6',
      title: 'Multi-Criteria Lookups (`Branch` + `Product` Together)',
      body: [
        'What if prices vary by **both Branch AND Product**—like `"Abuja + Laptop = ₦480,000"` vs `"Lagos + Laptop = ₦465,000"`? A single-column lookup breaks because `"Laptop"` repeats across rows.',
        'Solve multi-key lookups effortlessly in modern Excel using boolean logic inside `XLOOKUP`: **`=XLOOKUP(1, (BranchCol=E2)*(ProdCol=F2), PriceCol)`**!',
      ],
      bullets: [
        'Boolean Logic Trick: `(Branch="Lagos")` gives `1/0`; `(Product="Laptop")` gives `1/0`; only the row where BOTH are true multiplies to `1*1 = 1`!',
        'Legacy Alternative: Build a helper column `=A2&"|"&B2` in the Master table and match `E2&"|"&F2` (always insert a `|` separator so `"A1"+"2"` cannot collide with `"A"+"12"`!).',
      ],
      notes:
        'Notice that separator detail (`"|"`): without a pipe delimiter, `"Branch 1"` + `"20"` joins into `"Branch 120"`, colliding dangerously with `"Branch 12"` + `"0"`! Using `&"|"&`—or modern `(Col1=Val1)*(Col2=Val2)` inside `XLOOKUP`—eliminates accidental false matches.',
      visual: {
        kind: 'excel-grid',
        ribbonTab: 'Formulas',
        activeCell: 'F2',
        formulaBar: '=XLOOKUP(1, ($A$2:$A$4=D2)*($B$2:$B$4=E2), $C$2:$C$4)',
        outputBadge: 'Both Lagos AND Laptop match Row 3 -> ₦465,000',
        gridHeaders: ['Branch (A)', 'Product (B)', 'Price (C)', 'Multi-Key Output'],
        gridRows: [
          ['Branch (A)', 'Product (B)', 'Price (C)', 'Query & Result'],
          ['Abuja', 'Laptop', '480,000', 'Lagos + Laptop -> 465,000'],
          ['Lagos', 'Laptop', '465,000', '(1 * 1 = 1 matched!)'],
          ['Lagos', 'Printer', '195,000', '(1 * 0 = 0 skipped)'],
        ],
        calloutBadges: [
          { num: '1', label: '1 = Both True', detail: 'Multiplying logical arrays produces 1 only on matching rows' },
          { num: '2', label: 'Zero Helper Column', detail: 'Matches 2, 3, or 4 criteria columns dynamically inside XLOOKUP' },
        ],
        caption: 'Figure 3.6: Two-criteria lookup matching Branch and Product simultaneously.',
      },
    },
    {
      code: '3.7',
      title: 'Text Hygiene: `TRIM`, `CLEAN`, `PROPER`, `UPPER` & `LOWER`',
      body: [
        'Raw HR lists and CRM downloads routinely arrive with messy casing (`"  CHIDI   OKEKE  "`) or invisible line breaks that break sorting, PivotTables, and `XLOOKUP` matches.',
        'Combine **`TRIM`** (deletes leading/trailing spaces and shrinks double inner spaces down to one) with **`CLEAN`** (strips non-printable line breaks) and **`PROPER`** (Title Case!).',
      ],
      bullets: [
        'Nested Cleaner: `=PROPER(TRIM(CLEAN(A2)))` turns `"  chidi   OKEKE "` into crisp `"Chidi Okeke"`.',
        'Standardize Codes: `=UPPER(TRIM(B2))` converts `"lag-01 "` cleanly into `"LAG-01"`.',
        'Freeze Cleaned Data: Copy cleaned column -> **`Paste Special -> Values`** over raw column when finished.',
      ],
      notes:
        'Why does `"Chidi "` fail to match `"Chidi"` inside `VLOOKUP` or `PivotTables`? Because computers see **6 characters** (including the trailing space) vs **5 characters**! Whenever a lookup mysteriously returns `#N/A` on names you *know* are right, wrap the source key with `TRIM()`.',
      visual: {
        kind: 'excel-grid',
        ribbonTab: 'Formulas',
        activeCell: 'B2',
        formulaBar: '=PROPER(TRIM(CLEAN(A2)))',
        outputBadge: 'Spaces & Inconsistent Casing Scrubbed Clean',
        gridHeaders: ['Raw Imported Text (A)', 'Cleaned Formula (B)', 'Before vs After Length'],
        gridRows: [
          ['Raw Imported Text (A)', 'Cleaned Output (B)', 'Char Count Impact'],
          ['"  chidi   okeke "', 'Chidi Okeke', '17 chars -> 11 chars'],
          ['"  AMINA   musa"', 'Amina Musa', '15 chars -> 10 chars'],
          ['"ng-jos-01 "', 'NG-JOS-01 (UPPER)', 'Trailing space removed'],
        ],
        calloutBadges: [
          { num: '1', label: 'TRIM Keeps 1 Space', detail: 'Removes start/end spaces and collapses double middle spaces' },
          { num: '2', label: 'Paste Values Overwrite', detail: 'Lock cleaned strings cleanly so old raw bugs never return' },
        ],
        caption: 'Figure 3.7: Rescuing messy imported customer names using PROPER, TRIM, and CLEAN.',
      },
    },
    {
      code: '3.8',
      title: 'Splitting & Joining Strings: `LEFT`, `MID`, `RIGHT`, `TEXTBEFORE` & `TEXTJOIN`',
      body: [
        'Often you need the **branch prefix** from an ID (`"LOS-2025-044" -> "LOS"`) or need to merge separate First/Middle/Last name columns cleanly while skipping blank middle names.',
        'Excel extracts substrings by position (`LEFT`, `RIGHT`, `MID`) or cleanly by delimiter (`TEXTBEFORE`, `TEXTAFTER`), and merges ranges cleanly with **`TEXTJOIN(" ", TRUE, A2:C2)`**.',
      ],
      bullets: [
        '`=LEFT(A2, 3)`: Pulls first 3 characters (`"LOS"`).',
        '`=RIGHT(A2, 3)`: Pulls last 3 characters (`"044"`).',
        '`=TEXTBEFORE(A2, "-")`: Grabs everything before the first hyphen regardless of length!',
        '`=TEXTJOIN(", ", TRUE, A2:D2)`: Joins non-blank cells with `", "`—automatically skipping empty middle cells (`ignore_empty = TRUE`)!',
      ],
      notes:
        'Using **`TEXTJOIN(", ", TRUE, range)`** is dramatically cleaner than writing `=A2&" "&B2&" "&C2`, because `&` leaves ugly double spaces or trailing commas whenever `B2` (Middle Name) is blank! Set `ignore_empty` to `TRUE` and `TEXTJOIN` handles gaps gracefully.',
      visual: {
        kind: 'excel-grid',
        ribbonTab: 'Formulas',
        activeCell: 'B2',
        formulaBar: '=TEXTBEFORE(A2, "@")',
        outputBadge: 'Extracts Email Username Without Counting Letters',
        gridHeaders: ['Email (A)', 'Username (=TEXTBEFORE)', 'Code (=LEFT 3)', 'Full Name (=TEXTJOIN)'],
        gridRows: [
          ['Email (A)', 'Username (=TEXTBEFORE)', 'Code (=LEFT 3)', 'Joined (=TEXTJOIN)'],
          ['ada@intech.ng', 'ada', 'ADA', 'Ada Obi'],
          ['musa.b@intech.ng', 'musa.b', 'MUS', 'Musa Bello'],
        ],
        calloutBadges: [
          { num: '1', label: 'TEXTBEFORE / AFTER', detail: 'Splits variable-length emails & hyphen codes without FIND math' },
          { num: '2', label: 'TEXTJOIN(..., TRUE)', detail: 'Skips empty cells neatly so extra spaces never appear' },
        ],
        caption: 'Figure 3.8: Dynamic string extraction and blank-safe concatenation.',
      },
    },
    {
      code: '3.9',
      title: 'Date Functions in Contracts & Payroll: `TODAY()`, `EDATE`, `EOMONTH` & `DATEDIF`',
      body: [
        'Automated contract expiry sheets and loan schedules depend on smart date math. **`=TODAY()`** updates every morning when the file opens, while **`EDATE`** and **`EOMONTH`** move accurately across calendar months (respecting `28/29/30/31`-day months automatically!).',
      ],
      bullets: [
        '`=EDATE(Start, 6)`: Jumps forward exactly 6 calendar months (use `-6` for 6 months prior).',
        '`=EOMONTH(Date, 0)`: Returns the exact last day of the current month (`31-Jan`, `28-Feb`, `30-Apr`); use `1` for next month-end.',
        '`=DATEDIF(BirthDate, TODAY(), "Y")`: Computes exact completed years of age or staff tenure.',
        '`=NETWORKDAYS(Start, End, Holidays)`: Counts real Mon–Fri working business days excluding public holidays!',
      ],
      notes:
        'Never compute `"6 months later"` by adding `+ 180` days! Because months vary between 28 and 31 days, adding `180` drifts dates off the 1st of the month. **`=EDATE(StartDate, 6)`** always lands cleanly on the right calendar day every year.',
      visual: {
        kind: 'excel-grid',
        ribbonTab: 'Formulas',
        activeCell: 'C2',
        formulaBar: '=EOMONTH(B2, 0)',
        outputBadge: 'Automatically Accounts for 28/30/31-Day Months & Leap Years',
        gridHeaders: ['Contract', 'Start Date (B)', 'Month End (=EOMONTH)', '6-Mo Renewal (=EDATE)'],
        gridRows: [
          ['Contract', 'Start Date (B)', 'Month End (=EOMONTH)', 'Renewal (=EDATE 6)'],
          ['Retainer A', '15-Jan-2025', '31-Jan-2025', '15-Jul-2025'],
          ['Lease B', '10-Feb-2024', '29-Feb-2024', '10-Aug-2024'],
        ],
        calloutBadges: [
          { num: '1', label: 'EOMONTH(date, 0)', detail: 'Detects Feb 29 leap year cleanly without manual checking' },
          { num: '2', label: 'NETWORKDAYS Rule', detail: 'Excludes Saturdays, Sundays & custom Nigerian holiday lists' },
        ],
        caption: 'Figure 3.9: Smart calendar shifting with EOMONTH and EDATE across leap and standard months.',
      },
    },
    {
      code: '3.10',
      title: 'Embedding Live Dates & Currency Inside Sentences with `TEXT(val, fmt)`',
      body: [
        'Suppose you write an executive summary banner: `="Total Q1 Sales: " & B5`—where `B5` holds `₦1,450,000.00`. Excel strips formatting during concatenation and prints ugly `"Total Q1 Sales: 1450000"`, or turns dates into `"Total as of 45658"`!',
        'The **`TEXT(value, format_code)`** function preserves crisp formatting inside text strings: `="Report as of " & TEXT(TODAY(), "dd-mmm-yyyy") & " · Revenue: " & TEXT(B5, "₦#,##0")`.',
      ],
      bullets: [
        'Format Currency in Strings: `TEXT(B5, "₦#,##0.00")`.',
        'Format Dates & Weekdays: `TEXT(A2, "dddd")` outputs `"Wednesday"`; `TEXT(A2, "mmm-yyyy")` gives `"Jan-2025"`.',
        'Important Warning: Because `TEXT()` outputs a **Text String**, NEVER reference a `TEXT()` cell inside `=SUM()` downstream!',
      ],
      notes:
        'Dynamic KPI headlines (`="Branch Sales up " & TEXT(Var, "+0.0%")`) save dashboard managers hours every week because titles update themselves automatically whenever new monthly figures land in the workbook.',
      visual: {
        kind: 'excel-grid',
        ribbonTab: 'Formulas',
        activeCell: 'B4',
        formulaBar: '="Report Date: "&TEXT(B1,"dd-mmm-yyyy")&" | Total: "&TEXT(B2,"₦#,##0")',
        outputBadge: 'Prevents ugly "45658" raw date serial inside banners',
        gridHeaders: ['Cell', 'Raw Value', 'Without TEXT()', 'With TEXT()'],
        gridRows: [
          ['Report Date (B1)', '15-Jan-2025', 'As of 45672 (Broken!)', 'As of 15-Jan-2025'],
          ['Revenue (B2)', '1450000', 'Total: 1450000', 'Total: ₦1,450,000'],
        ],
        calloutBadges: [
          { num: '1', label: 'Preserve Comms & Date', detail: 'Wraps numbers/dates inside format codes before joining' },
          { num: '2', label: 'Presentation Only', detail: 'Keep raw B2 numeric for charts & totals; use TEXT() only for titles' },
        ],
        caption: 'Figure 3.10: Turning dynamic numbers and dates into readable executive headline banners.',
      },
    },
    {
      code: '3.11',
      title: 'Excel Tables (`Ctrl + T`): The Foundation of Modern Spreadsheets',
      body: [
        'Most learners think adding borders makes a "table"—false! Pressing **`Ctrl + T`** converts a plain range into a genuine **Excel Table Object** (`Table Design` tab) with superpowers.',
        'Excel Tables give you **sticky column headers when scrolling**, alternating banded rows, one-click **Total Rows**, and **auto-expanding formulas** whenever new rows appear underneath!',
      ],
      bullets: [
        'Rename Your Table Clearly: Always go to `Table Design -> Table Name` and rename `Table1` to something clear like `SalesTbl`.',
        'Instant Formula Fill: Type one formula in the top row—Excel fills the entire column down automatically.',
        'Toggle Total Row (`Ctrl + Shift + T`): Instantly sums, averages, or counts visible filtered records at the bottom.',
        'Back to Plain Range: `Table Design -> Convert to Range` removes table engine safely without losing data.',
      ],
      notes:
        'Make pressing **`Ctrl + T`** your automatic second step (right after checking headers!) on every new dataset. Charts, PivotTables, and `SUMIFS` built on an Excel Table NEVER go stale when tomorrow’s transactions get pasted at the bottom.',
      visual: {
        kind: 'excel-workspace',
        ribbonTab: 'Table Design',
        ribbonButtons: ['Table Name: SalesTbl', 'Header Row', 'Total Row (Ctrl+Shift+T)', 'Banded Rows', 'Insert Slicer'],
        activeCell: 'D3',
        formulaBar: '=[@Qty]*[@Unit_Price]',
        outputBadge: 'Structured Auto-Expanding Table (SalesTbl)',
        gridHeaders: ['Item', 'Qty', 'Unit_Price', 'Line_Total'],
        gridRows: [
          ['Item', 'Qty', 'Unit_Price', 'Line_Total'],
          ['Scanner', '3', '42,000', '126,000'],
          ['Projector', '2', '185,000', '370,000'],
          ['Total Row:', '=SUBTOTAL(109,[Qty])', '—', '=SUBTOTAL(109,[Line_Total])'],
        ],
        calloutBadges: [
          { num: '1', label: 'Readable [@Col] Math', detail: '=[@Qty]*[@Unit_Price] replaces cryptic =B2*C2 coordinates' },
          { num: '2', label: 'Instant Total Row', detail: 'Automatically writes SUBTOTAL(109) for filter-safe sums' },
        ],
        caption: 'Figure 3.11: Structured Excel Table (Ctrl+T) showing Total Row and structured column formulas.',
      },
    },
    {
      code: '3.12',
      title: 'Multi-Level Sorting & How to Never Scramble Customer Records',
      body: [
        'Sorting organizes reports cleanly—such as grouping alphabetically by `Branch` first, then ranking `Revenue` Highest-to-Lowest inside each branch (`Data -> Sort -> Add Level`).',
        'Critical Warning: **NEVER highlight ONLY one column** before sorting! Sorting one column alone detaches every person’s salary or invoice total from their name permanently!',
      ],
      bullets: [
        'Safe Sort Method: Click **ONE single cell** inside the column you want sorted -> press `A-Z` or `Z-A`. Excel expands and sorts the ENTIRE row together!',
        'Custom Sort Orders: Sort months (`Jan, Feb, Mar`) chronologically instead of alphabetically (`Apr, Aug, Dec`) using Custom Lists.',
        'My Data Has Headers: Always keep this box checked inside `Data -> Sort` so headers don’t tumble into Row 40!',
      ],
      notes:
        'If you ever click Sort and a popup says **"Microsoft Excel found data next to your selection — Expand the selection or Continue with current selection?"**, ALWAYS choose **Expand the selection** (or hit Cancel and click just ONE cell)! Clicking "Continue with current selection" scrambles rows and corrupts records permanently if saved.',
      visual: {
        kind: 'excel-dialog',
        ribbonTab: 'Data',
        ribbonButtons: ['Sort A-Z', 'Sort Z-A', 'Custom Sort', 'Filter (Ctrl+Shift+L)'],
        dialogTitle: 'Sort Dialog -> Multi-Level Branch & Revenue Ranking',
        dialogFields: [
          { label: 'My data has headers', value: 'KEEP CHECKED (Protects Row 1)', checked: true },
          { label: 'Level 1: Sort by Branch', value: 'Cell Values -> A to Z' },
          { label: 'Level 2: Then by Revenue', value: 'Cell Values -> Largest to Smallest' },
          { label: 'Golden Selection Rule', value: 'Click ONE cell—never select one isolated column' },
        ],
        calloutBadges: [
          { num: '1', label: 'Entire Row Stays Locked', detail: 'Names, dates & revenue move safely together on every sort' },
          { num: '2', label: '2-Tier Grouping', detail: 'Ranks top revenue reps neatly inside each regional branch' },
        ],
        caption: 'Figure 3.12: Safe multi-level Sort dialog keeping header rows and linked fields intact.',
      },
    },
    {
      code: '3.13',
      title: 'Data Validation (`Data -> Data Validation`): Dropdown Lists & Input Guardrails',
      body: [
        'If 5 teammates type `"Lagos"`, `"lagos "`, `"LOS"`, and `"Lagoss"` into a `Branch` column, your `SUMIFS` and PivotTables split Lagos into four broken rows! **Data Validation** prevents typos *before* users press Enter.',
        'Select your input column -> **`Data -> Data Validation -> Allow: List`** -> point to your clean branch list (`=$F$2:$F$5`) to embed crisp clickable dropdown arrows!',
      ],
      bullets: [
        'Point List to Range (`=$F$2:$F$5`): Easier to expand cleanly than hardcoding `"Jos,Lagos,Abuja"` inside the box.',
        'Whole Number / Date Rules: Restrict test scores between `0` and `100` or reject future invoice dates (`<=TODAY()`).',
        'Custom Formula Rule (`=COUNTIF($A$2:$A$100, A2)=1`): Blocks duplicate Invoice IDs at entry time!',
        'Circle Invalid Data: Audits messy pre-existing sheets by drawing red ovals around bad values!',
      ],
      notes:
        'Note one subtle nuance: Data Validation **blocks bad manual typing**, NOT pasted cells! If a teammate pastes messy text from another file into a dropdown cell, Excel allows the paste—so run **Data Validation -> Circle Invalid Data** weekly during file reviews to catch pasted violations.',
      visual: {
        kind: 'excel-dialog',
        ribbonTab: 'Data',
        ribbonButtons: ['Data Validation', 'Circle Invalid Data', 'Clear Validation Circles'],
        dialogTitle: 'Data Validation -> Settings & Error Alert',
        dialogFields: [
          { label: 'Validation criteria -> Allow', value: 'List (Dropdown Menu)', checked: true },
          { label: 'Source Range', value: '=$G$2:$G$5 (Jos, Lagos, Abuja, Kano)' },
          { label: 'In-cell dropdown', value: 'Show clickable arrow beside cell', checked: true },
          { label: 'Error Alert Style', value: 'Stop ("Please pick a valid branch from list")' },
        ],
        calloutBadges: [
          { num: '1', label: 'Clean Pivot Grouping', detail: 'Stops "lagos" vs "LOS" typos from splitting totals' },
          { num: '2', label: 'Duplicate Blocker Rule', detail: 'Custom =COUNTIF($A$2:$A$50,A2)=1 forbids repeated IDs' },
        ],
        caption: 'Figure 3.13: Setting up standardized dropdown lists via Data Validation.',
      },
    },
    {
      code: '3.14',
      title: 'Dynamic Arrays & The `#SPILL!` Engine in Modern Excel 365',
      body: [
        'Old Excel formulas returned **one single value into one single cell**. Modern Excel 365/2021 introduces **Dynamic Arrays**: write ONE formula in `F2`, and Excel automatically *spills* an entire list of rows and columns outward!',
        'When you click any spilled cell below `F2`, it appears grayed out in the Formula Bar—meaning you only ever edit or delete the **top-left anchor cell (`F2`)**.',
      ],
      bullets: [
        'Spill Range Operator (`#`): Reference an entire dynamic spilled list with `=COUNTA(F2#)`—automatically resizes as results grow!',
        '`UNIQUE(A2:A100)`: Extracts a clean distinct list of Branches or Products automatically with zero manual Remove Duplicates!',
        'Fixing `#SPILL!`: Simply clear whatever text, space, or merged cell is blocking the dotted blue spill zone.',
      ],
      notes:
        'Notice that Dynamic Arrays do NOT work inside **Excel Tables (`Ctrl + T`)**! If you put `=UNIQUE(...)` inside a structured Table row, Excel immediately throws `#SPILL!`. Always place dynamic array reports (`UNIQUE`, `SORT`, `FILTER`) in clean open dashboard cells *next to* or *on a Summary tab separate from* your raw Excel Table!',
      visual: {
        kind: 'excel-grid',
        ribbonTab: 'Formulas',
        activeCell: 'D2',
        formulaBar: '=UNIQUE(A2:A6)',
        outputBadge: 'One Formula in D2 Spills 3 Unique Branches Below',
        gridHeaders: ['Raw Sales Branch (A)', 'Revenue', 'Unique Output (D2#)', 'Total (=SUMIFS D2#)'],
        gridRows: [
          ['Raw Branch (A)', 'Revenue', 'Unique Branches', 'Branch Total'],
          ['Lagos', '240,000', 'Lagos (=UNIQUE)', '=SUMIFS(B2:B6,A2:A6,D2#)'],
          ['Jos', '150,000', 'Jos (spilled)', '310,000'],
          ['Lagos', '180,000', 'Abuja (spilled)', '195,000'],
        ],
        calloutBadges: [
          { num: '1', label: 'Spill Operator (#)', detail: 'D2# feeds ALL unique branches dynamically into SUMIFS' },
          { num: '2', label: 'Keep Outside Ctrl+T', detail: 'Dynamic arrays must sit in regular cells outside Table grids' },
        ],
        caption: 'Figure 3.14: Combining UNIQUE() with the # spill operator to auto-generate summary tables.',
      },
    },
    {
      code: '3.15',
      title: 'Live Filtered Reports Using `FILTER` & `SORT` Pipelines',
      body: [
        'Instead of re-clicking AutoFilter every morning and copy-pasting results to send to your boss, let **`=SORT(FILTER(...))`** extract live ranked sub-tables that update automatically!',
        'Combine multiple AND criteria inside `FILTER` using `*` (`(Branch="Jos")*(Amount>100000)`), or OR criteria using `+` (`(Branch="Jos")+(Branch="Abuja")`).',
      ],
      bullets: [
        'Filter Syntax: `=FILTER(A2:D100, (B2:B100="Lagos")*(D2:D100>200000), "No High-Value Deals")`.',
        'Custom No-Match Text (`3rd Arg`): Prevents `#CALC!` when filters match zero records!',
        'Instant Leaderboard: Wrap with `=SORT(FILTER(...), 4, -1)` to sort descending (`-1`) by Column 4 Revenue!',
      ],
      notes:
        'Look closely at that `3rd argument` inside `FILTER`: always include `"No Records Found"` at the end! Without it, if someone picks a quiet branch with zero deals above `₦200,000`, Excel displays an intimidating **`#CALC!`** error.',
      visual: {
        kind: 'excel-grid',
        ribbonTab: 'Formulas',
        activeCell: 'E2',
        formulaBar: '=SORT(FILTER(A2:C5, (A2:A5="Lagos")*(C2:C5>=150000), "None"), 3, -1)',
        outputBadge: 'Live Sorted Filter Output (Lagos >= ₦150k)',
        gridHeaders: ['Branch', 'Client', 'Amount', 'Live Filtered Top Deals ->'],
        gridRows: [
          ['Branch', 'Client', 'Amount', 'Auto-Sorted High Deals'],
          ['Jos', 'Alpha', '90,000', 'Lagos · Zenith · 340,000'],
          ['Lagos', 'Beta', '165,000', 'Lagos · Beta · 165,000'],
          ['Lagos', 'Zenith', '340,000', '(Auto-updates on edit!)'],
        ],
        calloutBadges: [
          { num: '1', label: 'Multiply = AND', detail: '(ColA="Lagos")*(ColC>=150000) requires BOTH checks true' },
          { num: '2', label: 'SORT(..., 3, -1)', detail: 'Ranks filtered results largest-to-smallest by 3rd column' },
        ],
        caption: 'Figure 3.15: Live ranked management report driven by nested SORT(FILTER(...)).',
      },
    },
    {
      code: '3.16',
      title: 'Building Dynamic Summary Matrices: `UNIQUE` + `SORT` + `SUMIFS` Dashboards',
      body: [
        'Putting Module III together, you can construct a self-updating summary matrix in just two formulas: **`=SORT(UNIQUE(BranchCol))`** creates the alphabetical branch list down Column `E`, and **`=SUMIFS(SalesCol, BranchCol, E2#)`** fills all branch totals simultaneously!',
        'Add a new branch `"Port Harcourt"` to your raw table tomorrow, and both the sorted list and its revenue row appear on your summary sheet instantly—zero manual maintenance.',
      ],
      bullets: [
        'Zero-Click Updates: Whenever raw table grows, `UNIQUE` expands `E2#`, and `SUMIFS(..., E2#)` spills matching totals!',
        'Distinct Customer Count: Count unique active clients cleanly with `=COUNTA(UNIQUE(ClientCol))`.',
        'Validation Check: Confirm `SUM(SummaryTotals)` matches `SUM(RawRevenue)` in a red/green reconciliation check cell!',
      ],
      notes:
        'Great Excel analysts ALWAYS build a **Reconciliation Check** cell (`=SUM(Summary) - SUM(Raw_Data)`) formatted to turn red if not equal to `₦0.00`! That single formula catches unmapped branches, typos, or missed rows immediately.',
      visual: {
        kind: 'excel-grid',
        ribbonTab: 'Formulas',
        activeCell: 'F2',
        formulaBar: '=SUMIFS(B2:B6, A2:A6, E2#)',
        outputBadge: 'Self-Updating Summary Matrix · Variance Check = ₦0.00',
        gridHeaders: ['Raw Data (Table)', 'Sorted Unique (E2#)', 'Total Revenue (F2#)', 'Audit Check'],
        gridRows: [
          ['Raw Ledger Rows', 'Branch (SORT+UNIQUE)', 'Sum (SUMIFS E2#)', 'Reconcile'],
          ['Abuja / Jos / Lagos', 'Abuja', '480,000', 'Summary = Raw'],
          ['(Hundreds of rows)', 'Jos', '610,000', 'Diff: ₦0.00 (OK)'],
          ['Auto-Expands!', 'Lagos', '920,000', '100% Verified'],
        ],
        calloutBadges: [
          { num: '1', label: '2-Formula Dashboard', detail: 'SORT(UNIQUE) + SUMIFS(#) builds a live Pivot-like report' },
          { num: '2', label: 'Variance = 0 Check', detail: 'Always confirm summary grand total matches raw ledger total' },
        ],
        caption: 'Figure 3.16: Dynamic summary matrix powered by SORT(UNIQUE) and SUMIFS with audit verification.',
      },
    },
  ],

  'course06-mod-4': [
    {
      code: '4.1',
      title: 'Preparing Clean Tabular Data Before PivotTables & Charts',
      body: [
        'Before inserting a PivotTable or executive chart, confirm your raw ledger uses **Flat Tabular Layout**—one clean header row on top, one record per row underneath, zero merged cells, and zero embedded subtotal rows!',
        'Why? If your source sheet already contains `"Lagos Subtotal"` rows mixed inside raw data, a PivotTable will add Lagos **TWICE** (double-counting every figure)!',
      ],
      bullets: [
        'Unpivot Wide Months: Never put `Jan | Feb | Mar | Apr` across columns as raw data; store one vertical `Month` column and one `Amount` column.',
        'One Data Type Per Column: Numbers in `Amount`, dates in `Date`, clean categories in `Branch`.',
        'Convert to `Ctrl + T` First: PivotTables built on named Tables automatically capture new appended rows on Refresh!',
      ],
      notes:
        'A classic rule: **Wide tables (Months across top) are for HUMANS reading a finished report; Tall tables (one Date column + one Amount column) are for EXCEL’s PivotTable engine!** Whenever raw files arrive in wide format, Power Query’s *Unpivot* fixes it in 3 clicks.',
      visual: {
        kind: 'excel-flow',
        ribbonTab: 'Insert',
        flowNodes: [
          {
            step: 'CHECK 1 · TALL LAYOUT',
            title: 'One Column Per Attribute',
            detail: 'Date | Branch | Category | Amount stacked vertically—never Jan..Dec columns.',
          },
          {
            step: 'CHECK 2 · ZERO TOTAL ROWS',
            title: 'Strip Embedded Subtotals',
            detail: 'Delete manual Subtotal/Grand Total lines inside raw source tables to stop 2x counting.',
          },
          {
            step: 'CHECK 3 · CTRL + T TABLE',
            title: 'Named Table Foundation',
            detail: 'Convert clean range to Table (SalesTbl) so new rows enter PivotTables on Refresh.',
          },
        ],
        calloutBadges: [
          { num: '1', label: 'Tall vs Wide Rule', detail: 'PivotTables aggregate vertical columns effortlessly' },
          { num: '2', label: 'Never Merge Raw Data', detail: 'Blank/merged cells produce ugly "(blank)" buckets in Pivots' },
        ],
        caption: 'Figure 4.1: Pre-flight data hygiene checklist before launching PivotTables or Dashboards.',
      },
    },
    {
      code: '4.2',
      title: 'Building Your First PivotTable in 4 Clicks (`Insert -> PivotTable`)',
      body: [
        'PivotTables summarize 50,000 transaction rows into clean executive tables in under ten seconds—**without typing a single formula**!',
        'Click anywhere inside your structured Table (`SalesTbl`) -> **`Insert -> PivotTable -> From Table/Range`** -> choose **`New Worksheet`** -> click **OK**.',
      ],
      bullets: [
        'Always Put on New Worksheet: Prevents overlapping spills on top of raw source rows.',
        'Instant Dynamic Refresh (`Alt + F5`): PivotTables do NOT auto-update the instant you type a number—always right-click -> **Refresh** (or `Data -> Refresh All`)!',
        'Format Values Cleanly: Right-click any Pivot number -> `Number Format` (NOT Home Tab Paint!) so formatting survives layout pivots!',
      ],
      notes:
        'Remember this critical habit: when formatting currency inside a PivotTable, **NEVER highlight numbers and click the Home tab Comma/₦ button**—the moment you rearrange columns, formatting disappears! Instead, right-click a number inside the Pivot -> choose **`Number Format`** so it sticks permanently.',
      visual: {
        kind: 'excel-pivot',
        ribbonTab: 'Insert',
        ribbonButtons: ['Insert -> PivotTable', 'New Worksheet', 'Refresh (Alt+F5)', 'Show Field List'],
        activeCell: 'B3',
        formulaBar: 'Sum of Revenue by Branch (Zero Manual Formulas!)',
        outputBadge: '50,000 Rows Summarized in Seconds',
        gridHeaders: ['Branch', 'Q1 Revenue', 'Q2 Revenue', 'Grand Total'],
        gridRows: [
          ['Branch', 'Q1 Revenue', 'Q2 Revenue', 'Grand Total'],
          ['Abuja', '1,420,000', '1,680,000', '3,100,000'],
          ['Jos', '980,000', '1,150,000', '2,130,000'],
          ['Lagos', '2,450,000', '2,890,000', '5,340,000'],
        ],
        pivotAreas: [
          { area: 'Filters', fields: ['Year (2025)'] },
          { area: 'Columns', fields: ['Quarter'] },
          { area: 'Rows', fields: ['Branch'] },
          { area: 'Values', fields: ['Sum of Revenue'] },
        ],
        calloutBadges: [
          { num: '1', label: 'Drag & Drop Aggregation', detail: 'Fields drop into Rows, Columns, Filters, and Values boxes' },
          { num: '2', label: 'Remember Alt + F5', detail: 'Refresh after editing raw data so Pivot cache updates cleanly' },
        ],
        caption: 'Figure 4.2: PivotTable workspace linking Field List quadrants to instant branch/quarter totals.',
      },
    },
    {
      code: '4.3',
      title: 'Mastering the 4 PivotTable Areas (Filters, Columns, Rows & Values)',
      body: [
        'Every PivotTable organizes data through four drop boxes in the bottom-right **PivotTable Fields Pane**. Knowing where each field belongs makes any report trivial to build.',
        '**Rows** = primary vertical categories (`Branch`, `Rep`); **Columns** = horizontal comparisons (`Quarter`, `Status`); **Values** = numeric figures to `Sum`, `Count`, or `Average`!',
      ],
      bullets: [
        'Text Fields Go to Rows/Columns: Never drag Customer IDs into Values unless you explicitly want `Count of Orders`.',
        'Number Fields Go to Values: Drag `Revenue` into Values -> defaults to `Sum` (if any blank/text snuck into the column, Excel quietly switches to `Count`—fix blank cells in raw data!).',
        'Report Layout -> Show in Tabular Form: Turns stacked nested rows into clean side-by-side spreadsheet columns ready for exports!',
      ],
      notes:
        'Have you ever dragged `Sales Revenue` into **Values** and noticed Excel showed **`Count of Revenue`** (`540`) instead of `Sum of Revenue` (`₦12,400,000`)? That’s Excel warning you there is at least ONE blank cell or text word (`"N/A"`) hiding inside your `Revenue` column!',
      visual: {
        kind: 'excel-pivot',
        ribbonTab: 'PivotTable Design',
        ribbonButtons: ['Report Layout -> Show in Tabular Form', 'Repeat All Item Labels', 'Subtotals', 'Grand Totals'],
        activeCell: 'A2',
        formulaBar: 'Design -> Report Layout -> Tabular Form',
        outputBadge: 'Tabular Layout Keeps Categories in Clean Columns',
        gridHeaders: ['Region', 'Category', 'Orders (Count)', 'Total Sales'],
        gridRows: [
          ['Region', 'Category', 'Orders (Count)', 'Total Sales'],
          ['North', 'Hardware', '48', '3,840,000'],
          ['South', 'Software', '64', '5,120,000'],
        ],
        pivotAreas: [
          { area: 'Filters', fields: ['Payment Status'] },
          { area: 'Columns', fields: ['(Blank for Flat View)'] },
          { area: 'Rows', fields: ['Region', 'Category'] },
          { area: 'Values', fields: ['Count of ID', 'Sum of Sales'] },
        ],
        calloutBadges: [
          { num: '1', label: 'Multiple Values Stack', detail: 'Drag Revenue twice into Values to show Naira AND % Share' },
          { num: '2', label: 'Tabular Layout Tip', detail: 'Puts Region & Category side by side instead of stacked' },
        ],
        caption: 'Figure 4.3: Structuring Rows, multiple Values, and Tabular Report Layout inside a PivotTable.',
      },
    },
    {
      code: '4.4',
      title: 'Value Field Settings: `% of Grand Total`, `% of Column` & `Running Totals`',
      body: [
        'Raw Naira totals alone don’t answer *"What share of national revenue comes from Lagos?"* Right-click any Value cell -> **`Show Values As`** to transform totals into percentages instantaneously without writing a single division formula!',
        'Drag the exact same `Revenue` field into **Values TWICE**—keep Column 1 as `₦ Amount` and switch Column 2 to **`% of Grand Total`** or **`% of Parent Row Total`**.',
      ],
      bullets: [
        '`% of Grand Total`: Shows each branch’s percentage share of the entire company.',
        '`% of Column Total`: Compares product mix inside each individual quarter.',
        '`Difference From (Previous Month)`: Instantly creates MoM variance columns inside the Pivot!',
        'Rank Largest to Smallest: Identifies top 10% products automatically.',
      ],
      notes:
        'Using **Show Values As -> % of Grand Total** right alongside Naira Revenue turns a basic table into boardroom analysis in two clicks—and because it lives inside the Pivot engine, filtering by a Year Slicer recalculates every percentage share accurately!',
      visual: {
        kind: 'excel-dialog',
        ribbonTab: 'PivotTable Analyze',
        ribbonButtons: ['Field Settings', 'Summarize Values By', 'Show Values As', 'Number Format'],
        dialogTitle: 'Value Field Settings -> Show Values As',
        dialogFields: [
          { label: 'Custom Column Header', value: 'Share of Revenue (%)' },
          { label: 'Summarize value field by', value: 'Sum (Revenue)', checked: true },
          { label: 'Show Values As', value: '% of Grand Total', checked: true },
          { label: 'Number Format Button', value: 'Percentage (0.0%)' },
        ],
        calloutBadges: [
          { num: '1', label: 'Zero % Formulas Needed', detail: 'PivotTable computes clean % shares across every filter state' },
          { num: '2', label: 'MoM Variance Option', detail: 'Use "Difference From -> Previous Month" for instant trends' },
        ],
        caption: 'Figure 4.4: Value Field Settings converting raw Sum totals into live % of Grand Total shares.',
      },
    },
    {
      code: '4.5',
      title: 'Grouping Pivot Dates (Months/Quarters/Years) & Numeric Price Brackets',
      body: [
        'Raw daily transactions (`04-Jan`, `05-Jan`, `06-Jan`) create 365 messy rows if dropped directly into Pivot Rows. Right-click any date cell inside a PivotTable -> **`Group`** to collapse daily dates cleanly into **Months, Quarters, and Years**!',
        'You can even group numeric ages, salaries, or invoice sizes (`0–50k`, `50k–100k`, `100k–150k`) into clean histogram brackets automatically!',
      ],
      bullets: [
        'Check Multiple Date Levels: Highlight both `Months` AND `Years` inside Grouping so Jan 2024 doesn’t mix with Jan 2025!',
        'Why "Cannot Group That Selection" Pops Up: At least one cell in your raw Date/Amount column is blank or contains text instead of a true date!',
        'Numeric Step Size: Group Order Amounts `Starting at: 0`, `Ending at: 500000`, `By: 100000` for clean sales tiers.',
      ],
      notes:
        'Whenever you group a daily `Date` column by **Months**, ALWAYS select **Years** as well in the Grouping dialog! Otherwise, January 2024 and January 2025 merge together inside a single `"Jan"` bucket and silently corrupt multi-year comparisons.',
      visual: {
        kind: 'excel-pivot',
        ribbonTab: 'PivotTable Analyze',
        ribbonButtons: ['Group Selection', 'Group Field (Years + Months)', 'Ungroup'],
        activeCell: 'A3',
        formulaBar: 'Grouped by Years + Quarters + Months',
        outputBadge: '365 Daily Rows Collapsed into Clean Q1–Q4 Summary',
        gridHeaders: ['Year', 'Quarter', 'Sales (₦)', 'Orders'],
        gridRows: [
          ['Year', 'Quarter', 'Sales (₦)', 'Orders'],
          ['2025', 'Qtr1 (Jan-Mar)', '4,850,000', '142'],
          ['2025', 'Qtr2 (Apr-Jun)', '5,620,000', '168'],
        ],
        pivotAreas: [
          { area: 'Filters', fields: ['Branch'] },
          { area: 'Columns', fields: ['(None)'] },
          { area: 'Rows', fields: ['Years', 'Quarters'] },
          { area: 'Values', fields: ['Sum of Sales', 'Count of Orders'] },
        ],
        calloutBadges: [
          { num: '1', label: 'Years + Months Rule', detail: 'Always pick Years alongside Months on multi-year ledgers' },
          { num: '2', label: 'Fix Grouping Errors', detail: 'Clean blank/text dates in source table if Group grayed out' },
        ],
        caption: 'Figure 4.5: Grouping daily transaction dates cleanly into multi-year Quarters.',
      },
    },
    {
      code: '4.6',
      title: 'Calculated Fields Inside PivotTables (`Margin % = Profit / Revenue`)',
      body: [
        'Suppose your raw ledger stores `Revenue` and `Profit`, and you want **`Profit Margin %`** inside your PivotTable. Beginners often add a `Margin %` column to the raw table and drag it into the Pivot—yielding `=SUM(Margin %) = 4,200%` (wrong)!',
        'Why? Ratios must sum Totals FIRST, then divide (`Sum of Profit / Sum of Revenue`). Create a Pivot **`Calculated Field`** via **`PivotTable Analyze -> Fields, Items, & Sets -> Calculated Field`**!',
      ],
      bullets: [
        'Never Average Raw Percentages: Summing or averaging row margins distorts company performance if deal sizes vary.',
        'Pivot Calculated Field Engine: Evaluates `=Profit / Revenue` ON THE AGGREGATED TOTALS (`3,000,000 / 10,000,000 = 30.0%`) accurately across every branch and filter!',
        'Watch `Grand Total` Behavior: Calculated Fields divide Grand Totals correctly where Excel’s standard SUM fails.',
      ],
      notes:
        'Remember this golden rule of analytics: **NEVER calculate ratios (`Margin %`, `Unit Price`, `Conversion %`) in raw transaction rows and then `SUM()` or `AVERAGE()` them in a PivotTable!** Always store raw numerator (`Profit`) and denominator (`Revenue`), then let a Pivot **Calculated Field** compute `=Profit / Revenue` at the aggregated level.',
      visual: {
        kind: 'excel-dialog',
        ribbonTab: 'PivotTable Analyze',
        ribbonButtons: ['Fields, Items, & Sets', 'Calculated Field', 'Insert Field'],
        dialogTitle: 'Insert Calculated Field (Ratio Aggregation)',
        dialogFields: [
          { label: 'Name', value: 'Gross_Margin_Pct' },
          { label: 'Formula', value: '= Profit / Revenue' },
          { label: 'Calculation Order', value: 'SUM(Profit) ÷ SUM(Revenue) at every level', checked: true },
          { label: 'Why Better Than Row %', value: 'Weights large deals accurately; Grand Total is exact', checked: true },
        ],
        calloutBadges: [
          { num: '1', label: 'True Weighted Ratios', detail: 'Sums numerator and denominator first before dividing' },
          { num: '2', label: 'Always Dynamic', detail: 'Stays accurate across every Year, Branch, and Slicer click' },
        ],
        caption: 'Figure 4.6: Defining a PivotTable Calculated Field for accurate weighted Gross Margin %.',
      },
    },
    {
      code: '4.7',
      title: 'Interactive Slicers, Timelines & Multi-Pivot Report Connections',
      body: [
        'Tiny dropdown arrows inside cell `B1` feel hidden to executives. Replace them with visual clickable filter cards called **Slicers** (`PivotTable Analyze -> Insert Slicer`) and clickable date sliders called **Timelines**!',
        'Want ONE `"Branch"` Slicer button click to filter **three charts and two KPI tables simultaneously**? Right-click the Slicer -> **`Report Connections`** -> check every PivotTable on your dashboard!',
      ],
      bullets: [
        'Insert Slicer: Displays clean big buttons (`Abuja`, `Jos`, `Lagos`)—hold `Ctrl` to multi-select.',
        'Slicer Columns (`Slicer -> Columns: 3`): Turns tall vertical slicers into sleek horizontal dashboard header bars!',
        'Insert Timeline: Works exclusively on genuine **Date** columns—lets leaders click `Q1`, `Q2`, or individual months seamlessly.',
        'Report Connections: Connects one master Slicer across every PivotTable sharing the same data source!',
      ],
      notes:
        'If you open **Report Connections** on a Slicer and only see ONE PivotTable listed even though you created three on the sheet, make sure the other two PivotTables were created from the **exact same named Table (`SalesTbl`)**—or duplicate your first configured PivotTable via Copy & Paste to share one cache!',
      visual: {
        kind: 'excel-pivot',
        ribbonTab: 'Slicer',
        ribbonButtons: ['Insert Slicer', 'Insert Timeline', 'Report Connections', 'Slicer Columns: 3'],
        activeCell: 'A2',
        formulaBar: 'Slicer Connected -> Branch Sales Pivot + Product Mix Pivot',
        outputBadge: 'One Click Filters All Dashboard Visuals',
        gridHeaders: ['Selected Slicer: Lagos', 'Revenue', '% Share', 'Status'],
        gridRows: [
          ['Selected Slicer: Lagos', 'Revenue', '% Share', 'Status'],
          ['Laptops', '2,890,000', '54.1%', 'Synced'],
          ['Accessories', '2,450,000', '45.9%', 'Synced'],
        ],
        pivotAreas: [
          { area: 'Branch Slicer', fields: ['[Abuja]  [Jos]  [LAGOS ✓]'] },
          { area: 'Timeline Slider', fields: ['2025: Jan - Jun'] },
          { area: 'Connected Pivots', fields: ['Pivot_Branch ✓', 'Pivot_Category ✓'] },
          { area: 'Live Charts', fields: ['Sales Chart ✓', 'KPI Card ✓'] },
        ],
        calloutBadges: [
          { num: '1', label: 'Report Connections', detail: 'Links one Slicer to control all Pivots and Charts simultaneously' },
          { num: '2', label: 'Horizontal Slicer Grid', detail: 'Set Columns = 3 on Slicer tab for compact dashboard banners' },
        ],
        caption: 'Figure 4.7: Controlling multiple connected PivotTables through visual Slicers and Date Timelines.',
      },
    },
    {
      code: '4.8',
      title: 'Power Query (`Data -> Get Data`): Automating Messy Raw Exports',
      body: [
        'Spend 30 minutes every Monday cleaning the exact same messy CSV report—deleting top junk rows, trimming spaces, splitting dates, and fixing text numbers? **Power Query** records those cleaning steps ONCE and replays them forever with one click of **`Refresh All`**!',
        'Launch Power Query via **`Data -> Get Data -> From File / From Table/Range`**. Every clean-up button click is saved as an editable replay step on the right **Applied Steps** pane!',
      ],
      bullets: [
        'Non-Destructive Engine: Never mutates your original raw `.csv` file—applies transformations safely in transit.',
        'Applied Steps Replay: Click the gear icon next to any historical step to tweak rules anytime without redoing work.',
        'Close & Load To: Push cleaned data directly into an Excel Table OR directly into a PivotTable (`Only Create Connection`) for 1M+ row files!',
      ],
      notes:
        'Power Query is the single highest-ROI Excel upgrade of the past decade. Even if an ERP system outputs 12 messy blank header lines and backward date formats every Monday morning, clean it **once** in Power Query and simply overwrite the source file next Monday—hit **`Data -> Refresh All`** and walk away!',
      visual: {
        kind: 'excel-powerquery',
        ribbonTab: 'Transform',
        ribbonButtons: ['Use First Row as Headers', 'Format -> Trim', 'Split Column', 'Unpivot Other Columns', 'Close & Load'],
        activeCell: 'B2',
        formulaBar: '= Table.TransformColumns(#"Promoted Headers", ...)',
        outputBadge: 'Repeatable ETL Pipeline · 1-Click Refresh',
        gridHeaders: ['Staff_ID', 'Full_Name (Trimmed)', 'Dept', 'Salary (Int)'],
        gridRows: [
          ['Staff_ID', 'Full_Name (Trimmed)', 'Dept', 'Salary (Int)'],
          ['STF-01', 'Chidi Okeke', 'Finance', '245000'],
          ['STF-02', 'Amina Musa', 'Operations', '310000'],
        ],
        querySteps: [
          '1. Source (ERP_Export.csv)',
          '2. Removed Top 3 Blank Rows',
          '3. Promoted First Row as Headers',
          '4. Trimmed & Proper-Cased Names',
          '5. Changed Salary Type to Currency',
        ],
        calloutBadges: [
          { num: '1', label: 'Applied Steps Stack', detail: 'Every click records a repeatable M-language transformation step' },
          { num: '2', label: '1-Click Refresh All', detail: 'Processes next month’s fresh CSV export automatically' },
        ],
        caption: 'Figure 4.8: Power Query Editor displaying repeatable data-cleaning steps on the Applied Steps timeline.',
      },
    },
    {
      code: '4.9',
      title: 'Solving Wide Reports: Power Query `Unpivot Other Columns`',
      body: [
        'Clients often send spreadsheets formatted horizontally with `Product` in Column A and 12 monthly columns **`Jan | Feb | Mar ... Dec`** stretching across to Column M. PivotTables choke on 12 separate month columns!',
        'Inside Power Query, select ONLY the fixed ID columns (`Product`, `Branch`) -> right-click header -> **`Unpivot Other Columns`**. Instantly, all 12 months flip into clean vertical `Attribute (Month)` and `Value (Sales)` columns!',
      ],
      bullets: [
        'Why "Unpivot OTHER Columns" Wins: Next year when a `Jan_2026` column gets added, it automatically unpivots cleanly too!',
        'Rename Columns Immediately: Rename `Attribute` -> `Month` and `Value` -> `Sales` cleanly inside Power Query.',
        'Format Date Strings: Use `Date -> Parse` or `Using Locale` if source dates came formatted US vs UK (`mm/dd` vs `dd/mm`).',
      ],
      notes:
        'Remember the magic word choice: **Select your ID columns and click `Unpivot OTHER Columns`**—never select the 12 month columns directly! Selecting the fixed IDs guarantees that when Month 13 arrives next quarter, Power Query absorbs it automatically without throwing missing-column errors.',
      visual: {
        kind: 'excel-powerquery',
        ribbonTab: 'Transform',
        ribbonButtons: ['Select ID Columns', 'Right-Click -> Unpivot Other Columns', 'Rename Attribute -> Month'],
        activeCell: 'C2',
        formulaBar: '= Table.UnpivotOtherColumns(Source, {"Branch", "Product"}, "Month", "Sales")',
        outputBadge: '12 Wide Month Columns -> Pivot-Ready Vertical Rows',
        gridHeaders: ['Branch', 'Product', 'Month (Was Wide)', 'Sales'],
        gridRows: [
          ['Branch', 'Product', 'Month', 'Sales'],
          ['Lagos', 'Laptops', 'Jan', '1,200,000'],
          ['Lagos', 'Laptops', 'Feb', '1,450,000'],
          ['Lagos', 'Laptops', 'Mar', '1,680,000'],
        ],
        querySteps: [
          '1. Source (Wide Budget)',
          '2. Selected Branch & Product',
          '3. Unpivoted Other Columns',
          '4. Renamed Attribute -> Month',
          '5. Set Sales Type = Decimal',
        ],
        calloutBadges: [
          { num: '1', label: 'Wide -> Tall Conversion', detail: 'Turns 12 horizontal month columns into tidy analyzable rows' },
          { num: '2', label: 'Future-Proof Formula', detail: 'Table.UnpivotOtherColumns absorbs new months effortlessly' },
        ],
        caption: 'Figure 4.9: Power Query unpivoting horizontal monthly columns into Pivot-ready vertical transactions.',
      },
    },
    {
      code: '4.10',
      title: 'Combining Folders (`Append Queries`) & Lookup Joins (`Merge Queries`)',
      body: [
        'Got 12 monthly branch spreadsheets (`Jan.xlsx`, `Feb.xlsx`, ..., `Dec.xlsx`) sitting inside one folder? Instead of manually copying and pasting 12 tabs together, use **`Get Data -> From Folder`** to **Append** every file into one master ledger automatically!',
        'Need to join a `Branch_City` column from a second lookup file without writing `VLOOKUP` formulas across 200,000 rows? Use **`Merge Queries (Left Outer Join)`** inside Power Query!',
      ],
      bullets: [
        'Append Queries = Stack Vertically: Combines files sharing matching column headers (`Jan + Feb + Mar`).',
        'Merge Queries = Join Horizontally: Matches key columns cleanly (`Sales[SKU]` -> `Catalog[SKU]`) just like SQL `LEFT JOIN` or `XLOOKUP`!',
        'Folder Auto-Ingestion: Drop `April.csv` into the folder tomorrow, hit `Refresh All`, and April folds in automatically!',
      ],
      notes:
        'Keep the clear distinction straight: **Append** stacks **ROWS** (more months of the same columns), while **Merge** attaches **COLUMNS** (adding Product Category or Branch Manager from a lookup table). Never build 100,000 `VLOOKUP` cells when a single Power Query Merge runs faster and keeps workbook file sizes tiny!',
      visual: {
        kind: 'excel-powerquery',
        ribbonTab: 'Home',
        ribbonButtons: ['Get Data -> From Folder', 'Combine & Transform', 'Append Queries (Stack)', 'Merge Queries (Join)'],
        activeCell: 'D2',
        formulaBar: '= Table.NestedJoin(Sales, {"SKU"}, Catalog, {"SKU"}, "CatalogMatch")',
        outputBadge: 'Folder Append + SQL-Style Merge Without VLOOKUP Bloat',
        gridHeaders: ['Source.Name', 'Order_ID', 'SKU', 'Expanded Category'],
        gridRows: [
          ['Source.Name', 'Order_ID', 'SKU', 'Expanded Category'],
          ['Jan_2025.csv', 'ORD-01', 'P-101', 'Peripherals'],
          ['Feb_2025.csv', 'ORD-18', 'P-102', 'Storage Drives'],
        ],
        querySteps: [
          '1. Folder Connection (C:\\Sales_CSVs)',
          '2. Combined Matching CSV Files',
          '3. Merged SKU with Master Catalog',
          '4. Expanded Category & Margin Cols',
          '5. Loaded Clean Master Table',
        ],
        calloutBadges: [
          { num: '1', label: 'Append = Stack Rows', detail: 'Combines Jan + Feb + Mar monthly files automatically' },
          { num: '2', label: 'Merge = Add Columns', detail: 'Replaces slow VLOOKUP chains on massive 100k+ row models' },
        ],
        caption: 'Figure 4.10: Auto-combining monthly folder CSVs and merging lookup attributes inside Power Query.',
      },
    },
    {
      code: '4.11',
      title: 'Choosing the Right Chart Type (Bar vs Line vs Combo vs Scatter)',
      body: [
        'A gorgeous chart with the **wrong chart type** misleads decision-makers. Picking visuals follows clear data storytelling rules—especially avoiding cluttered 3D Pie Charts with 12 unreadable slices!',
      ],
      bullets: [
        'Column / Horizontal Bar Chart: Best for ranking **categories** (`Jos vs Lagos vs Abuja`). Use Horizontal Bars when category labels are long!',
        'Line Chart: Best for showing **continuous trends over time** (`Jan -> Dec revenue`).',
        'Combo Chart (Column + Secondary Line): Ideal when plotting wildly different scales together—e.g. `Revenue in ₦ Millions` (bars) + `Profit Margin %` (line)!',
        'Scatter (XY) Plot: Reveals correlation between two numbers (`Ad Spend vs Leads Generated`).',
      ],
      notes:
        'Why do senior analysts ban **3D Pie Charts**? Because 3D perspective skews angles visually—a back slice looks smaller than an identical front slice—and human eyes compare horizontal bar lengths 4x more accurately than circle slice angles! Use Pie/Donut ONLY for simple 2-or-3-part shares (`Paid 78% vs Pending 22%`).',
      visual: {
        kind: 'excel-flow',
        ribbonTab: 'Insert',
        flowNodes: [
          {
            step: 'COMPARE CATEGORIES',
            title: 'Bar / Column Chart',
            detail: 'Compare Jos, Lagos, Abuja or product lines. Sort biggest-to-smallest!',
          },
          {
            step: 'TRENDS OVER TIME',
            title: 'Line Chart',
            detail: 'Show monthly/quarterly velocity cleanly across dates (Jan -> Dec).',
          },
          {
            step: 'DUAL-SCALE METRICS',
            title: 'Combo + Secondary Axis',
            detail: '₦ Revenue bars on left axis paired with % Margin line on right axis!',
          },
        ],
        calloutBadges: [
          { num: '1', label: 'Ban 3D Perspective', detail: 'Always use flat 2D charts so readers judge lengths accurately' },
          { num: '2', label: 'Long Label Fix', detail: 'Horizontal Bar chart prevents sideways tilted diagonal text' },
        ],
        caption: 'Figure 4.11: Visual encoding guide matching chart geometry to executive questions.',
      },
    },
    {
      code: '4.12',
      title: 'Formatting Clean Executive Charts: Direct Labels, Gap Width & Decluttering',
      body: [
        'Default Excel charts look cluttered—gray gridlines, tiny legends, raw vertical axis `0 to 5,000,000`, and rotated dates. Three minutes of cleanup transforms them into publication-grade visuals.',
        'Sort bars largest-to-smallest, widen bars (`Format Data Series -> Gap Width: 70%`), **add direct Data Labels**, and **delete redundant vertical axes + gridlines**!',
      ],
      bullets: [
        'Action-Oriented Chart Titles: Write `"Lagos Drives 51% of Q2 Branch Revenue"` instead of generic `"Sales Chart"`.',
        'Combo Secondary Axis: Right-click Margin % series -> `Format Data Series -> Plot on Secondary Axis` so `18%` doesn’t flatten at zero under `₦5M`!',
        'Hide Pivot Field Buttons: On PivotCharts, right-click gray buttons -> `Hide All Field Buttons on Chart` for a crisp executive finish.',
      ],
      notes:
        'Notice the "Secret Combo Chart Fix": when plotting `₦5,000,000 Revenue` and `18% Growth` on the same standard axis, `0.18` sits invisibly flat at the bottom line! Moving Growth % onto the **Secondary Axis** immediately gives `%` its own right-hand scale (`0%–30%`) so trends pop clearly.',
      visual: {
        kind: 'excel-chart',
        ribbonTab: 'Chart Design',
        ribbonButtons: ['Change Chart Type -> Combo', 'Add Data Labels', 'Secondary Axis', 'Hide Field Buttons'],
        dialogTitle: 'Q2 Branch Revenue Ranked Largest to Smallest (₦ Millions)',
        outputBadge: 'Direct Labels · Zero Gridline Clutter',
        chartBars: [
          { label: 'Lagos Mainland', valuePct: 92, valueText: '₦5.34M (51%)' },
          { label: 'Abuja Central', valuePct: 60, valueText: '₦3.10M (29%)' },
          { label: 'Jos Plateau Hub', valuePct: 41, valueText: '₦2.13M (20%)' },
        ],
        calloutBadges: [
          { num: '1', label: 'Sorted Ranked Order', detail: 'Readers see top & bottom performers in a single glance' },
          { num: '2', label: 'Direct Bar Labels', detail: 'Eliminates vertical gridlines and eye-darting back to axes' },
        ],
        caption: 'Figure 4.12: Clean executive horizontal bar visualization with direct data labels and action title.',
      },
    },
    {
      code: '4.13',
      title: 'In-Cell Micro-Trends Using `Sparklines` (Line, Column & Win/Loss)',
      body: [
        'Sometimes a summary table already shows 12 monthly branch totals, and adding 12 full-size charts would overwhelm the page. **Sparklines** (`Insert -> Sparklines`) draw crisp miniature trend charts directly *inside a single table cell*!',
        'Highlight your destination Trend cells -> **`Insert -> Line / Column Sparkline`** -> pick the 6–12 monthly numbers -> click **OK**.',
      ],
      bullets: [
        'Highlight High / Low Points: On the `Sparkline` tab, check **`High Point`** and **`Low Point`** so peak months stand out in a single dot!',
        'Win/Loss Sparkline: Turns positive profits green-up and negative losses red-down cleanly.',
        'Uniform Axis Scale Warning: Set `Axis -> Same for All Sparklines` when comparing branches side-by-side so a tiny `₦50k` rise doesn’t look as tall as a `₦5M` surge!',
      ],
      notes:
        'Look out for that sneaky default inside Excel Sparklines: by default, every Sparkline scales to **its own row’s min/max**—making a small branch’s tiny `₦5,000` fluctuation look identical in height to Lagos’s `₦2,000,000` spike! Always check **`Sparkline -> Axis -> Vertical Axis Minimum/Maximum: Same for All Sparklines`** when comparing magnitudes across rows.',
      visual: {
        kind: 'excel-grid',
        ribbonTab: 'Insert',
        ribbonButtons: ['Sparkline -> Line', 'High / Low Markers', 'Axis: Same for All'],
        activeCell: 'E2',
        formulaBar: 'In-Cell Sparkline Range: B2:D2',
        outputBadge: 'Miniature Trendlines Fit Cleanly Inside KPI Tables',
        gridHeaders: ['Branch', 'Jan', 'Feb', 'Mar', 'Q1 Trend (Sparkline)'],
        gridRows: [
          ['Branch', 'Jan', 'Feb', 'Mar', 'Q1 Trend (Sparkline)'],
          ['Abuja', '800k', '920k', '1,150k', '▁ ▄ █  (Rising High!)'],
          ['Jos', '650k', '610k', '740k', '▄ ▁ █  (Feb Dip -> Bounce)'],
          ['Lagos', '1,500k', '1,700k', '1,680k', '▁ █ ▇  (Steady Peak)'],
        ],
        calloutBadges: [
          { num: '1', label: 'Zero Chart Clutter', detail: 'Lives inside cell E2:E4 beside monthly numbers' },
          { num: '2', label: 'Match Axis Scales', detail: 'Enable "Same for All Sparklines" when comparing branch sizes' },
        ],
        caption: 'Figure 4.13: In-cell Sparklines visualizing quarterly trajectories alongside monthly KPI numbers.',
      },
    },
    {
      code: '4.14',
      title: 'What-If Analysis: Goal Seek (`Data -> What-If Analysis`) & Sensitivity Tables',
      body: [
        'Instead of guessing numbers by hand (`"What unit price gives exactly ₦500,000 profit?"`), **`Goal Seek`** automatically works backward through your formulas in milliseconds!',
        'Open **`Data -> What-If Analysis -> Goal Seek`**: pick your **Target Formula cell (`Set cell`)**, type your desired **Target Value (`To value: 500000`)**, and point **`By changing cell`** to your blue input cell (like `Unit Price`)!',
      ],
      bullets: [
        'Rule of Goal Seek: `Set cell` MUST contain a live **Formula** linked directly/indirectly to `By changing cell`; `By changing cell` MUST be a **raw numeric input** (never a formula)!',
        'Break-Even Point Finder: Set `Profit = 0` by changing `Units Sold` to instantly discover exact break-even volume!',
        'Data Tables (Sensitivity Grid): Tests 10 Prices x 5 Volumes simultaneously inside a what-if profit matrix!',
      ],
      notes:
        'Goal Seek is awesome for instant break-even analysis, loan payment checks, and pricing proposals: *"How many training seats must we fill (`By changing cell: B3`) so Net Profit (`Set cell: B10`) hits `₦0` break-even (`To value: 0`)?"* One click calculates the exact answer without manual algebra.',
      visual: {
        kind: 'excel-dialog',
        ribbonTab: 'Data',
        ribbonButtons: ['What-If Analysis', 'Goal Seek', 'Scenario Manager', 'Data Table'],
        dialogTitle: 'Goal Seek — Break-Even & Target Profit Solver',
        dialogFields: [
          { label: 'Set cell (Formula Output)', value: '$B$10  (Net Profit Formula)' },
          { label: 'To value (Desired Target)', value: '500000  (Target ₦500k Profit)' },
          { label: 'By changing cell (Input)', value: '$B$3  (Seat Price Input Cell)' },
          { label: 'Calculated Result', value: 'Price settles at ₦48,500 automatically!', checked: true },
        ],
        calloutBadges: [
          { num: '1', label: 'Formula -> Target', detail: 'Set cell must be a formula; Changing cell must be raw input' },
          { num: '2', label: 'Zero Break-Even Trick', detail: 'Set Profit = 0 to calculate minimum units required instantly' },
        ],
        caption: 'Figure 4.14: Using Goal Seek to back-solve exact pricing required to reach target profit.',
      },
    },
    {
      code: '4.15',
      title: 'Designing Executive KPI Dashboards: Visual Hierarchy & Live Slicer Links',
      body: [
        'A clean Excel Dashboard presents decisions in **5 seconds** without forcing executives to hunt across six worksheets. Follow the proven **3-Zone Dashboard Grid** inside a clean dedicated `Dashboard` tab.',
        'Keep all messy calculations and helper PivotTables tucked neatly on a separate **`Pivot_Calc` tab**—pointing your clean visual KPI Cards (`=Pivot_Calc!B4`), Charts, and Slicers onto the top `Dashboard` canvas!',
      ],
      bullets: [
        'Top Row — KPI Hero Cards: Total Revenue, Total Profit, Margin %, and Active Orders linked dynamically (`=B4`, never static!).',
        'Header Ribbon — Master Slicers: Horizontal Branch + Quarter Slicers connected via `Report Connections` to all charts.',
        'Visual Cleanliness: Uncheck **`View -> Gridlines`** on your Dashboard tab so cards & charts pop against a clean canvas!',
      ],
      notes:
        'That single checkbox—unchecking **`View -> Gridlines`** on the final `Dashboard` tab—immediately upgrades any spreadsheet from "homework table" to "executive analytics app". Pair it with consistent Intech green accents, bold KPI cards on top, and at most 2–3 charts per screen.',
      visual: {
        kind: 'excel-chart',
        ribbonTab: 'View',
        ribbonButtons: ['Uncheck Gridlines', 'Linked KPI Cards (=Cell)', 'Connected Slicers', '2-Chart Focus'],
        dialogTitle: 'KPI Dashboard Architecture: Revenue ₦10.57M | Margin 28.4% | +14.2% YoY',
        outputBadge: 'Clean 2-Column Executive Layout (Gridlines Off)',
        chartBars: [
          { label: 'Zone 1 (Top): 4 Linked KPI Summary Cards', valuePct: 100, valueText: '₦10.57M Total' },
          { label: 'Zone 2 (Middle): Branch + Quarter Slicers', valuePct: 82, valueText: 'All Charts Synced' },
          { label: 'Zone 3 (Bottom): Top Performers + Monthly Trend', valuePct: 68, valueText: 'Zero Clutter' },
        ],
        calloutBadges: [
          { num: '1', label: 'Hide Pivot_Calc Sheet', detail: 'Keep helper Pivots off-screen so executives see clean visuals only' },
          { num: '2', label: 'View -> Gridlines OFF', detail: 'Instant executive polish across KPI cards and chart canvases' },
        ],
        caption: 'Figure 4.15: Structured 3-zone executive KPI Dashboard layout with synced Slicers.',
      },
    },
    {
      code: '4.16',
      title: 'Workbook QA Audit Checklist, Refreshing All Data & Final Assessment Readiness',
      body: [
        'Congratulations! You have completed all **64 illustrated slides** across Excel Architecture, Cell Locking & Logic, Modern Lookups & Dynamic Arrays, and PivotTables, Power Query & Dashboards.',
        'Before sending any workbook to a client, director, or instructor—or starting your Excel Mastery graded assessment—run through this final **5-Point Excel QA Audit**!',
      ],
      bullets: [
        '1. Refresh All Queries & Pivots (`Ctrl + Alt + F5`): Ensures latest raw records flowed into every summary.',
        '2. Run Error Scan: Verify zero `#REF!`, `#DIV/0!`, `#NAME?`, `#VALUE!`, `#N/A`, or `#SPILL!` errors exist on any tab.',
        '3. Check Reconciliation Ties: Confirm Dashboard totals match raw ledger totals (`Variance = ₦0.00`).',
        '4. Reset Cursor to `A1` + Check Print Preview (`Ctrl + P`): Leave every sheet neat on Page 1 with `Fit Width: 1 Page`.',
        '5. Next Step: Launch the **Interactive Excel Formula Lab** in this workspace AND challenge **Set A / Set B** (`70%+` to earn your Certificate)!',
      ],
      notes:
        'A trademark habit of top finance & analytics professionals: right before saving and closing a workbook to email a manager, click **`A1`** on every tab starting from left to right and set Zoom to **`100%`**. Opening a clean file aligned neatly on `A1` builds instant confidence before your client reads a single number!',
      visual: {
        kind: 'excel-dialog',
        ribbonTab: 'Data',
        ribbonButtons: ['Refresh All (Ctrl+Alt+F5)', 'Formula Auditing', 'Print Preview (Ctrl+P)', 'Save Workbook (.xlsx)'],
        dialogTitle: 'Final 5-Point Pre-Delivery & Certification Audit',
        dialogFields: [
          { label: '1. Data -> Refresh All', value: 'Power Query + PivotTables Updated', checked: true },
          { label: '2. Zero Formula Errors', value: 'Ctrl+F search "#" shows 0 errors', checked: true },
          { label: '3. Grand Total Tie-Out', value: 'Dashboard = Raw Ledger (Diff ₦0)', checked: true },
          { label: '4. Print & Cursor Polish', value: 'Print Area Fit 1-Page Wide · Cursor A1', checked: true },
        ],
        calloutBadges: [
          { num: '1', label: '64 Slides Complete!', detail: 'Every Excel concept covered with visuals and notes' },
          { num: '2', label: 'Test & Lab Next', detail: 'Practice in the live Formula Lab and take Set A/B exams' },
        ],
        caption: 'Figure 4.16: Final workbook verification checklist prior to client delivery or certification exam.',
      },
    },
  ],
};
