import type { CourseModuleData } from '../../types/academy';
import { EXCEL_MOD_1_SET_A, EXCEL_MOD_1_SET_B } from './module1Questions';
import { EXCEL_MOD_2_SET_A, EXCEL_MOD_2_SET_B } from './module2Questions';
import { EXCEL_MOD_3_SET_A, EXCEL_MOD_3_SET_B } from './module3Questions';
import { EXCEL_MOD_4_SET_A, EXCEL_MOD_4_SET_B } from './module4Questions';

export const COURSE_06_INFO = {
  code: 'Best Seller · Excel',
  title: 'Excel Mastery & Data Analytics (Beginner to Advanced)',
  subtitle:
    'Standalone MIT-licensed open-source Excel curriculum adapted from PacktPublishing/Microsoft-Excel-2021-365---Beginner-to-Advanced, featuring an interactive live Formula & Spreadsheet Lab and 400 exam questions.',
  totalModules: 4,
  questionsPerSet: 50,
  setsPerModule: 2,
  totalQuestions: 400,
};

export const COURSE_06_MODULES: CourseModuleData[] = [
  {
    id: 'course06-mod-1',
    romanNumeral: 'I',
    moduleNumber: 1,
    pageRef: 1,
    title: 'Spreadsheet Architecture, Formatting & Workflow Speed',
    subtitle: 'Keyboard navigation, Golden Rules of spreadsheet design, Paste Special, Custom Number Formats, Conditional Formatting & Print Setup.',
    learningObjectives: [
      'Navigate large worksheets at speed using Ctrl+Arrow, Name Box, F2, F4, Flash Fill, and AutoFill.',
      'Apply the Golden Rules of Spreadsheet Design (separating assumptions, avoiding Merge & Center on data, clean contiguous tables).',
      'Master Paste Special operations (Values, Transpose, Column Widths, Add/Multiply text coercion).',
      'Create custom Number Formats, Date/Time formats, Conditional Formatting rules, and Freeze Panes / Print Titles.',
    ],
    sections: [
      {
        code: '1.1',
        title: 'MIT Open-Source Curriculum & Modern Excel Workspace',
        body: [
          'This standalone Excel Mastery track adapts the MIT-licensed open-source curriculum from PacktPublishing/Microsoft-Excel-2021-365---Beginner-to-Advanced—built completely distinct from our general MS-Office overview so learners aiming for Finance, Operations, Accounting, and Data Analytics can master Excel end-to-end.',
          'Every modern `.xlsx` worksheet spans 1,048,576 rows and 16,384 columns (A through XFD). Use the Name Box (top-left) to jump anywhere, Formula Bar to inspect logic, and `Ctrl + ~` (Grave Accent) to toggle Formula View across an entire sheet.',
        ],
        bullets: [
          'Navigation Shortcuts: Ctrl+Arrow jumps to edge of data; Ctrl+Shift+Arrow highlights down to bottom; Ctrl+A selects current data block.',
          'Quick Entry: F2 edits active cell in place; Alt+Enter adds a newline inside one cell; Ctrl+Enter fills all highlighted cells at once.',
          'Type Awareness: Plain numbers & valid dates right-align by default; if numbers sit left-aligned, check for text formatting!',
        ],
      },
      {
        code: '1.2',
        title: 'Golden Rules of Spreadsheet Design & Input Hygiene',
        body: [
          'Clean architecture determines whether a spreadsheet stays trustworthy six months later or collapses into `#REF!` chaos. Follow the three-layer workbook discipline: 1) Raw Data / Inputs -> 2) Calculations / Analysis -> 3) Summary / Dashboard.',
          'Never hard-code changing rates (like `7.5%` VAT or Naira FX rate) inside dozens of formulas—put each assumption once in a blue-styled input cell so one edit updates the entire model.',
        ],
        bullets: [
          'Avoid Merge & Center inside data tables: Use Alignment -> Horizontal -> Center Across Selection for centered banners without breaking sorting.',
          'Zero Blank Separator Rows: Keep table headers in one clean top row with contiguous records underneath so AutoFilter and PivotTables detect boundaries cleanly.',
          'Standard Color Coding: Blue text for hardcoded inputs, Black for same-sheet formulas, Green for cross-sheet links.',
        ],
      },
      {
        code: '1.3',
        title: 'Paste Special, Custom Number Formats & Conditional Formatting',
        body: [
          'Paste Special unlocks high-leverage shortcuts beyond normal Ctrl+V: Paste Values freezes computed output, Transpose swaps rows and columns cleanly, and Paste Multiply by `1` rescues text-stored numeric columns.',
          'Custom Number Formats (`Ctrl + 1 -> Custom`) use up to four semicolon sections (`Positive ; Negative ; Zero ; Text`)—for example `#,##0.00;[Red](#,##0.00);"-"` or `0.00,,"M"` to display `1,250,000` cleanly as `1.25M` while preserving exact numeric precision underneath.',
        ],
        table: {
          headers: ['Feature', 'Key Rule / Syntax', 'Real Workplace Use'],
          rows: [
            ['Center Across Selection', 'Ctrl+1 -> Alignment -> Horizontal', 'Centers report titles without breaking column selection'],
            ['Duplicate Values Check', 'Conditional Formatting -> Highlight -> Duplicate', 'Flags double-billed invoice IDs or staff emails instantaneously'],
            ['Row Highlight Formula', '=$D2="Overdue" (Lock Column D only)', 'Turns an entire invoice row amber/red when status becomes Overdue'],
            ['Freeze Panes (Multi-axis)', 'Select cell B3 -> View -> Freeze Panes', 'Locks Rows 1–2 AND Column A simultaneously while scrolling'],
          ],
        },
      },
      {
        code: '1.4',
        title: 'Sheet Protection, Formula Auditing & Print Setup',
        body: [
          'Before locking a template with `Review -> Protect Sheet`, first unlock editable user input cells (`Ctrl + 1 -> Protection -> uncheck Locked`), because every cell defaults to Locked.',
          'For clean PDF exports and printing, configure `Page Layout -> Print Titles` (repeat header rows on every page), `Print Area`, and `Fit Width: 1 page · Height: Automatic` so tables never split awkwardly.',
        ],
      },
    ],
    setA: EXCEL_MOD_1_SET_A,
    setB: EXCEL_MOD_1_SET_B,
  },
  {
    id: 'course06-mod-2',
    romanNumeral: 'II',
    moduleNumber: 2,
    pageRef: 2,
    title: 'Core Formulas, Cell Locking ($) & Logical Aggregation',
    subtitle: 'Absolute/mixed references, IF/IFS/AND/OR, SUMIFS/COUNTIFS/AVERAGEIFS, SUMPRODUCT, AGGREGATE & error debugging.',
    learningObjectives: [
      'Master Relative (`A1`), Absolute (`$A$1`), and Mixed (`$A1` / `A$1`) cell locking via F4.',
      'Build multi-branch business rules using `IF`, `IFS`, `SWITCH`, `AND`, `OR`, `IFERROR`, and `IFNA`.',
      'Compute multi-condition analytics using `SUMIFS`, `COUNTIFS`, `AVERAGEIFS`, `MAXIFS`, `SUBTOTAL`, and `SUMPRODUCT`.',
      'Diagnose and resolve `#DIV/0!`, `#NAME?`, `#REF!`, `#VALUE!`, `#NUM!`, and `#SPILL!` errors cleanly.',
    ],
    sections: [
      {
        code: '2.1',
        title: 'Relative, Absolute & Mixed References (`$`) + Operator Precedence',
        body: [
          'Every formula starts with `=` and follows standard mathematical precedence: Brackets `()`, Exponents `^`, Multiplication/Division `* /`, Addition/Subtraction `+ -`. Inside Edit Mode, press `F4` repeatedly to cycle `A1 -> $A$1 -> A$1 -> $A1`.',
          'For two-way rate or price-quantity matrices, mixed references (`=$A2*B$1`) let ONE formula fill dozens of rows and columns cleanly without breaking.',
        ],
        bullets: [
          'Cross-Sheet Quotes: Sheet names containing spaces require single quotes: `=SUM(\'Jan Sales\'!B2:B20)`.',
          'Structured Table References: `=SUM(SalesTbl[Revenue])` auto-expands dynamically as new rows arrive.',
          'Open-Ended Cumulative Totals: `=SUM($B$2:B2)` creates instant running YTD balances.',
        ],
      },
      {
        code: '2.2',
        title: 'Conditional Logic (`IF`, `IFS`, `AND`, `OR`, `SWITCH`, `IFERROR`)',
        body: [
          'Use `=IF(condition, true_val, false_val)` for binary splits—and never wrap numbers in quotes (`B2>50`, NOT `B2>"50"`), because Excel treats all quoted text as greater than any number!',
          'Replace deep messy nested IFs cleanly with `=IFS(Score>=80,"A", Score>=70,"B", Score>=50,"C", TRUE,"Review")` or `=SWITCH(...)` for exact matches. Wrap division formulas with `IFERROR` or missing lookups with targeted `IFNA`.',
        ],
      },
      {
        code: '2.3',
        title: 'Multi-Criteria Aggregations (`SUMIFS`, `COUNTIFS`, `SUMPRODUCT`)',
        body: [
          '`SUMIFS(sum_range, criteria_range1, criteria1, ...)` puts the range you want to SUM **first**, followed by matching criteria pairs of identical row height (mismatched lengths fail with `#VALUE!`). Combine cell references cleanly using `&`: `">" & G1` or `">=" & DATE(2027,1,1)`.',
          'For weighted averages or multi-column array totals without helper columns, `=SUMPRODUCT(Qty, Price)` multiplies paired arrays and sums cleanly in one cell.',
        ],
        table: {
          headers: ['Error Code', 'Root Cause', 'Fastest Fix'],
          rows: [
            ['#NAME?', 'Misspelled function or unquoted text string', 'Verify function spelling and quote text labels cleanly'],
            ['#DIV/0!', 'Divisor equals 0 or blank', 'Guard with `=IF(Denom=0, 0, Num/Denom)` or `IFERROR`'],
            ['#REF!', 'Referenced row, column, or sheet was deleted', 'Undo deletion or repoint formula cleanly'],
            ['#VALUE!', 'Math `+`/`*` fed text strings or mismatched SUMIFS ranges', 'Clean non-numeric text and verify equal range lengths'],
            ['#SPILL!', 'Cells blocking a dynamic array spill range', 'Clear obstructing notes/cells below the formula'],
          ],
        },
      },
      {
        code: '2.4',
        title: 'Try the Live Excel Formula Lab!',
        body: [
          'Click **"Interactive Formula Lab"** right above this study workspace to type live `=SUM(...)`, `=AVERAGE(...)`, `=IF(...)`, `=COUNTIF(...)`, `=SUMIF(...)`, and `=VLOOKUP(...)` formulas against real academy sales & student datasets and earn XP on 6 graded formula challenges.',
        ],
      },
    ],
    setA: EXCEL_MOD_2_SET_A,
    setB: EXCEL_MOD_2_SET_B,
  },
  {
    id: 'course06-mod-3',
    romanNumeral: 'III',
    moduleNumber: 3,
    pageRef: 3,
    title: 'Lookup Powerhouses (`XLOOKUP`, `INDEX/MATCH`) & Data Cleaning',
    subtitle: 'XLOOKUP vs VLOOKUP, 2-way lookups, TRIM/CLEAN/TEXTSPLIT, EOMONTH/NETWORKDAYS & dynamic FILTER/UNIQUE/SORT.',
    learningObjectives: [
      'Master `XLOOKUP` (default exact match, `if_not_found`, reverse search `-1`, wildcard mode `2`, and multi-column spills).',
      'Avoid classic `VLOOKUP` pitfalls and build directional or two-way matrix `INDEX/MATCH` lookups.',
      'Clean dirty CRM/ERP imports using `TRIM`, `CLEAN`, `TEXTSPLIT`, `TEXTBEFORE/AFTER`, `SUBSTITUTE`, and `NUMBERVALUE`.',
      'Automate calendar schedules (`EOMONTH`, `EDATE`, `NETWORKDAYS`, `DATEDIF`) and dynamic dashboards (`FILTER`, `UNIQUE`, `SORT`).',
    ],
    sections: [
      {
        code: '3.1',
        title: '`XLOOKUP` vs `VLOOKUP` vs `INDEX / MATCH`',
        body: [
          'Classic `VLOOKUP(key, table, col_num, FALSE)` suffers three well-known traps: omitting the 4th argument defaults silently to approximate match (`TRUE`), it can only search the leftmost column, and inserting columns shifts hardcoded `col_num`.',
          'Modern **`=XLOOKUP(lookup_value, lookup_array, return_array, [if_not_found], [match_mode], [search_mode])`** fixes all three: it defaults cleanly to Exact Match (`0`), searches left or right independently, handles errors inside argument 4, and supports `search_mode = -1` to grab the latest entry from the bottom.',
        ],
        table: {
          headers: ['Lookup Task', 'Recommended Formula Pattern', 'Key Advantage'],
          rows: [
            ['Safe ID Lookup', '=XLOOKUP(G2, A2:A50, C2:C50, "Not Found")', 'Exact by default, resilient to inserted columns'],
            ['2D Matrix Intersection', '=INDEX(Grid, MATCH(RowKey, Rows, 0), MATCH(ColKey, Cols, 0))', 'Intersects both Row header and Column header dynamically'],
            ['Bracket / Commission Tier', '=XLOOKUP(Sales, TierFloors, Rates, 0, -1)', 'Next-smaller tier match cleanly without VLOOKUP sort surprises'],
            ['Legacy Multi-Match Filter', '=FILTER(A2:D100, C2:C100="Lagos", "Empty")', 'Returns EVERY matching row instead of stopping at row 1'],
          ],
        },
      },
      {
        code: '3.2',
        title: 'Text Cleaning & Extraction (`TRIM`, `TEXTSPLIT`, `TEXTBEFORE`)',
        body: [
          '90% of unexpected `#N/A` errors stem from trailing spaces or numeric-vs-text mismatches. Use `=LEN(cell)` to spot invisible trailing spaces, `=TRIM(...)` to collapse extraneous blanks, and `=CLEAN(...)` (plus `CHAR(160)` removal) to strip hidden web/CRM breaks.',
          'Excel 2021/365 also adds `TEXTSPLIT`, `TEXTBEFORE`, `TEXTAFTER`, and `TEXTJOIN(" ", TRUE, ...)` so splitting comma-separated exports or pulling last names (`TEXTAFTER(name, " ", -1)`) takes one crisp formula.',
        ],
      },
      {
        code: '3.3',
        title: 'Date Arithmetic, `EOMONTH`, `NETWORKDAYS` & Time Math',
        body: [
          'Excel stores calendar dates as whole integer serial numbers (Jan 1, 1900 = 1) and times as decimal fractions of a day (12:00 PM = 0.5). That means subtracting dates yields exact days, and `(ClockOut - ClockIn) * 24` computes exact decimal hours worked.',
          'Never pass `LEFT(date, 4)` on true dates—always use `YEAR()`, `MONTH()`, `EOMONTH(date, 0)`, `EDATE(date, months)`, `NETWORKDAYS(start, end, holidays)`, and `DATEDIF(dob, TODAY(), "Y")`.',
        ],
      },
      {
        code: '3.4',
        title: 'Dynamic Arrays (`UNIQUE`, `SORT`, `FILTER`) & Data Validation',
        body: [
          'Pairing `=SORT(UNIQUE(RegionCol))` in cell `G2` with `=SUMIFS(SalesCol, RegionCol, G2#)` beside it builds a completely self-updating summary table—and Data Validation pointing to `=$G$2#` keeps dropdown lists clean forever.',
          'Inside `FILTER`, combine multiple AND conditions using `*` (`(Cond1)*(Cond2)`) and OR conditions using `+` (`(Cond1)+(Cond2)`). Remember never to drop dynamic spill formulas directly inside `Ctrl+T` formal Tables (reference Tables from outside cells instead).',
        ],
      },
    ],
    setA: EXCEL_MOD_3_SET_A,
    setB: EXCEL_MOD_3_SET_B,
  },
  {
    id: 'course06-mod-4',
    romanNumeral: 'IV',
    moduleNumber: 4,
    pageRef: 4,
    title: 'Tables, PivotTables, Power Query & KPI Dashboards',
    subtitle: 'Excel Tables (Ctrl+T), PivotTables & Slicers, Power Query ETL (Unpivot/Merge/Append), Goal Seek, LET/LAMBDA & Charts.',
    learningObjectives: [
      'Structure growing datasets as Excel Tables (`Ctrl+T`) with Total Rows and Slicers.',
      'Build interactive PivotTables, Show Values As `%`, Date/Numeric Grouping, Calculated Fields, Slicers, and Timelines.',
      'Automate repeatable data cleaning with Power Query (From Folder, Unpivot Other Columns, Merge vs Append).',
      'Run What-If Goal Seek, Scenario Manager, `LET`/`LAMBDA`, and assemble executive dashboards with clean Combo/Bar charts.',
    ],
    sections: [
      {
        code: '4.1',
        title: 'Structured Excel Tables (`Ctrl + T`) & PivotTable Foundations',
        body: [
          'Pressing `Ctrl + T` converts a raw range into an auto-expanding Excel Table. Rename it meaningfully (e.g., `SalesTbl`) so PivotTables and charts automatically capture new monthly rows on refresh.',
          'Before building a PivotTable, ensure unique non-blank headers in Row 1, zero merged cells, and tall normalized columns (Months down a column—not spread across 12 horizontal columns). Remember to hit `Ctrl + Alt + F5` (Refresh All) after editing raw data!',
        ],
        bullets: [
          'Report Layout -> Show in Tabular Form keeps every field in its own clean export-ready column.',
          'Double-clicking any numeric Pivot total instantly generates a Drill-Down detail sheet of matching raw records.',
          'Uncheck "Autofit column widths on update" in PivotTable Options so dashboard proportions stay crisp.',
        ],
      },
      {
        code: '4.2',
        title: 'Slicers, Timelines, Show Values As & Calculated Fields',
        body: [
          'Right-click a Slicer -> Report Connections to link one Slicer across multiple PivotTables and PivotCharts simultaneously. Use `Value Field Settings -> Show Values As` for `% of Grand Total`, `Running Total In` (YTD), and `Difference From` (MoM growth).',
          'For weighted ratios like Margin %, add a **Pivot Calculated Field** (`=Profit/Revenue`) rather than averaging row percentages.',
        ],
      },
      {
        code: '4.3',
        title: 'Power Query ETL: Clean Once, Refresh Forever',
        body: [
          'Power Query (`Data -> Get & Transform Data`) records every cleanup step—Promote Headers, Remove Top Rows, Fill Down, Trim, Unpivot Other Columns, and Data Types—inside its Applied Steps pane using the M language.',
          'Use **From Folder** to stack 12+ monthly `.csv` exports into one master table, **Merge Queries** for horizontal joins (Left Outer lookup), and **Append Queries** to stack matching schemas vertically. Load huge tables straight to the Data Model to unlock `DISTINCTCOUNT`!',
        ],
      },
      {
        code: '4.4',
        title: 'What-If Modeling (`Goal Seek`, `LET`, `LAMBDA`) & Executive Charts',
        body: [
          'Use **Goal Seek** to solve backwards for break-even pricing, **Data Tables** for 2-variable sensitivity grids, **`LET`** to eliminate duplicate sub-calculations, and **`LAMBDA`** to define custom reusable workbook functions without VBA.',
          'On KPI Dashboards, prefer Horizontal Bar charts for long categories, Combo Charts with a Secondary Axis when pairing `₦` Revenue with `%` Margin, zero-based axes on bars, dynamic formula-linked Chart Titles (`=Sheet1!G1`), and `Alt`-drag grid snapping.',
        ],
      },
    ],
    setA: EXCEL_MOD_4_SET_A,
    setB: EXCEL_MOD_4_SET_B,
  },
];
