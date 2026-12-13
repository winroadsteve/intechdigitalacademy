import type { SlideVisualSpec } from '../types/academy';

interface SlideVisualDiagramProps {
  visual: SlideVisualSpec;
}

const EXCEL_TABS = ['File', 'Home', 'Insert', 'Page Layout', 'Formulas', 'Data', 'Review', 'View'];
const WORD_TABS = ['File', 'Home', 'Insert', 'Design', 'Layout', 'References', 'Review', 'View'];

function CalloutLegend({
  callouts,
}: {
  callouts?: { num: string; label: string; detail: string }[];
}) {
  if (!callouts || callouts.length === 0) return null;
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 pt-2">
      {callouts.map((c) => (
        <div
          key={`${c.num}-${c.label}`}
          className="rounded-lg border border-[#C8E6C9] dark:border-emerald-900/60 bg-white dark:bg-[#0B190E] p-2.5 flex items-start gap-2"
        >
          <span className="w-5 h-5 rounded-md bg-[#2E7D32] text-white text-[11px] font-extrabold flex items-center justify-center shrink-0 tabular-nums">
            {c.num}
          </span>
          <div className="min-w-0">
            <p className="text-xs font-extrabold text-[#132A16] dark:text-emerald-100 leading-tight">
              {c.label}
            </p>
            <p className="text-[11px] text-[#4B6650] dark:text-slate-300 leading-snug mt-0.5">
              {c.detail}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

function ExcelWindowFrame({
  activeTab = 'Home',
  ribbonButtons = [],
  children,
}: {
  activeTab?: string;
  ribbonButtons?: string[];
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl overflow-hidden border border-[#A5D6A7] dark:border-emerald-800/70 bg-white shadow-sm text-slate-900">
      {/* MS Excel Top Title Chrome */}
      <div className="bg-[#217346] text-white px-3.5 py-2 flex items-center justify-between gap-3 text-[11px] font-semibold">
        <div className="flex items-center gap-2.5">
          <span className="px-1.5 py-0.5 rounded bg-white/15 font-extrabold tracking-wide">
            X
          </span>
          <span className="hidden sm:inline opacity-85">Save</span>
          <span className="hidden sm:inline opacity-85">Undo</span>
          <span className="font-bold">Intech_Training_Workbook.xlsx — Excel</span>
        </div>
        <div className="flex items-center gap-1.5 opacity-90">
          <span className="w-2.5 h-2.5 rounded-full bg-white/30" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/30" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/60" />
        </div>
      </div>

      {/* Ribbon Tab Strip */}
      <div className="bg-[#F3F8F4] border-b border-slate-200 px-3 pt-1.5 flex items-center gap-1 overflow-x-auto text-[11px]">
        {EXCEL_TABS.map((tab) => {
          const isCurrent = tab.toLowerCase() === activeTab.toLowerCase();
          return (
            <span
              key={tab}
              className={`px-2.5 py-1 rounded-t-md whitespace-nowrap font-semibold ${
                isCurrent
                  ? 'bg-white text-[#217346] border-t border-x border-slate-200 font-extrabold'
                  : 'text-slate-600'
              }`}
            >
              {tab}
            </span>
          );
        })}
      </div>

      {/* Ribbon Quick Command Tiles */}
      {ribbonButtons.length > 0 && (
        <div className="bg-white border-b border-slate-200 px-3.5 py-2 flex flex-wrap items-center gap-1.5 text-[11px]">
          {ribbonButtons.map((btn, idx) => (
            <span
              key={`${btn}-${idx}`}
              className={`px-2.5 py-1 rounded border font-semibold ${
                idx === 0
                  ? 'bg-[#E8F5E9] border-[#66BB6A] text-[#1B5E20]'
                  : 'bg-slate-50 border-slate-200 text-slate-700'
              }`}
            >
              {btn}
            </span>
          ))}
        </div>
      )}

      {children}
    </div>
  );
}

function WordWindowFrame({
  activeTab = 'Home',
  ribbonButtons = [],
  docTitle = 'Intech_Office_Report.docx — Word',
  children,
}: {
  activeTab?: string;
  ribbonButtons?: string[];
  docTitle?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl overflow-hidden border border-[#A5D6A7] dark:border-emerald-800/70 bg-white shadow-sm text-slate-900">
      {/* MS Word Title Bar */}
      <div className="bg-[#185ABD] text-white px-3.5 py-2 flex items-center justify-between gap-3 text-[11px] font-semibold">
        <div className="flex items-center gap-2.5">
          <span className="px-1.5 py-0.5 rounded bg-white/20 font-extrabold tracking-wide">
            W
          </span>
          <span className="hidden sm:inline opacity-85">AutoSave On</span>
          <span className="hidden sm:inline opacity-85">Save</span>
          <span className="hidden sm:inline opacity-85">Undo</span>
          <span className="font-bold truncate">{docTitle}</span>
        </div>
        <div className="flex items-center gap-1.5 opacity-90 shrink-0">
          <span className="w-2.5 h-2.5 rounded-full bg-white/30" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/30" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/60" />
        </div>
      </div>

      {/* Ribbon Tab Strip */}
      <div className="bg-[#F3F6FB] border-b border-slate-200 px-3 pt-1.5 flex items-center gap-1 overflow-x-auto text-[11px]">
        {WORD_TABS.map((tab) => {
          const isCurrent = tab.toLowerCase() === activeTab.toLowerCase();
          return (
            <span
              key={tab}
              className={`px-2.5 py-1 rounded-t-md whitespace-nowrap font-semibold ${
                isCurrent
                  ? 'bg-white text-[#185ABD] border-t border-x border-slate-200 font-extrabold'
                  : 'text-slate-600'
              }`}
            >
              {tab}
            </span>
          );
        })}
      </div>

      {/* Ribbon Command Strip */}
      {ribbonButtons.length > 0 && (
        <div className="bg-white border-b border-slate-200 px-3.5 py-2 flex flex-wrap items-center gap-1.5 text-[11px]">
          {ribbonButtons.map((btn, idx) => (
            <span
              key={`${btn}-${idx}`}
              className={`px-2.5 py-1 rounded border font-semibold ${
                idx === 0
                  ? 'bg-[#E8F1FD] border-[#93C5FD] text-[#1E3A8A]'
                  : 'bg-slate-50 border-slate-200 text-slate-700'
              }`}
            >
              {btn}
            </span>
          ))}
        </div>
      )}

      {children}
    </div>
  );
}

function ExcelSpreadsheetGrid({ visual }: { visual: SlideVisualSpec }) {
  const headers = visual.gridHeaders ?? ['A', 'B', 'C', 'D'];
  const rows = visual.gridRows ?? [
    ['Item', 'Qty', 'Unit Price', 'Total'],
    ['Laptop Bag', '4', '18,500', '=B2*C2'],
    ['USB-C Hub', '6', '12,000', '=B3*C3'],
  ];

  const activeCell = (visual.activeCell ?? 'D2').toUpperCase();
  const activeColLetter = activeCell.replace(/[0-9]+/g, '') || 'A';
  const activeRowNum = Number(activeCell.replace(/[^0-9]/g, '') || '1');
  const colLetters = headers.map((_, idx) => String.fromCharCode(65 + idx));

  return (
    <div>
      {/* Name Box + Formula Bar */}
      <div className="bg-[#F8FAFC] border-b border-slate-200 px-3 py-1.5 flex items-center gap-2 text-xs font-mono">
        <span className="px-2.5 py-0.5 bg-white border border-slate-300 rounded font-bold text-slate-800 shrink-0">
          {activeCell}
        </span>
        <span className="text-slate-400 font-serif italic font-bold px-1 shrink-0">fx</span>
        <div className="flex-1 bg-white border border-slate-300 rounded px-2.5 py-0.5 text-[#1B5E20] font-semibold overflow-x-auto whitespace-nowrap">
          {visual.formulaBar ?? '=SUM(B2:B4)'}
        </div>
        {visual.outputBadge && (
          <span className="hidden sm:inline-block px-2 py-0.5 rounded bg-[#E8F5E9] border border-[#81C784] text-[#1B5E20] text-[11px] font-bold shrink-0">
            {visual.outputBadge}
          </span>
        )}
      </div>

      {/* Column Letters & Cells */}
      <div className="overflow-x-auto bg-white">
        <table className="w-full border-collapse text-xs font-mono min-w-[420px]">
          <thead>
            <tr className="bg-slate-100 border-b border-slate-300 text-slate-600">
              <th className="w-9 py-1 px-2 border-r border-slate-300 text-center font-semibold">
                #
              </th>
              {colLetters.map((col, idx) => (
                <th
                  key={col}
                  className={`py-1 px-3 border-r border-slate-300 text-center font-bold ${
                    col === activeColLetter ? 'bg-[#D7EEDF] text-[#1B5E20]' : ''
                  }`}
                >
                  {col}
                  {headers[idx] && headers[idx] !== col ? (
                    <span className="block font-sans text-[10px] font-semibold text-slate-500">
                      {headers[idx]}
                    </span>
                  ) : null}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rIdx) => {
              const excelRow = rIdx + 1;
              const isRowActive = excelRow === activeRowNum;
              return (
                <tr key={rIdx} className="border-b border-slate-200">
                  <td
                    className={`py-1.5 px-2 border-r border-slate-300 text-center font-bold ${
                      isRowActive ? 'bg-[#D7EEDF] text-[#1B5E20]' : 'bg-slate-50 text-slate-500'
                    }`}
                  >
                    {excelRow}
                  </td>
                  {row.map((cell, cIdx) => {
                    const col = colLetters[cIdx] ?? '';
                    const isCellActive = col === activeColLetter && excelRow === activeRowNum;
                    const isHeaderRow = rIdx === 0;
                    const isFormula = cell.startsWith('=');
                    const isError = cell.startsWith('#');
                    return (
                      <td
                        key={cIdx}
                        className={`relative py-1.5 px-3 border-r border-slate-200 whitespace-nowrap ${
                          isHeaderRow ? 'bg-[#E8F5E9] font-sans font-bold text-[#132A16]' : ''
                        } ${isFormula ? 'text-[#1B5E20] font-bold' : ''} ${
                          isError ? 'text-red-700 font-bold bg-red-50' : ''
                        } ${isCellActive ? 'ring-2 ring-inset ring-[#217346] bg-[#F1F8F2]' : ''}`}
                      >
                        {cell}
                        {isCellActive && (
                          <span
                            title="Fill Handle"
                            className="absolute bottom-0 right-0 w-2 h-2 bg-[#217346]"
                          />
                        )}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Bottom Sheet Tab Bar */}
      <div className="bg-[#F3F8F4] border-t border-slate-200 px-3 py-1.5 flex items-center justify-between text-[11px] text-slate-600">
        <div className="flex items-center gap-1.5">
          <span className="px-2.5 py-0.5 rounded-t bg-white border border-b-0 border-[#217346] font-bold text-[#217346]">
            Sales_Data
          </span>
          <span className="px-2.5 py-0.5 rounded bg-slate-200/70">Summary_KPI</span>
          <span className="px-2 py-0.5 rounded bg-slate-200/70 font-bold">+</span>
        </div>
        {visual.outputBadge && (
          <span className="sm:hidden font-bold text-[#1B5E20]">{visual.outputBadge}</span>
        )}
        <span className="hidden sm:inline font-mono">Ready · Zoom 100%</span>
      </div>
    </div>
  );
}

export function SlideVisualDiagram({ visual }: SlideVisualDiagramProps) {
  const isWord = visual.kind.startsWith('word-');
  const isGads = visual.kind.startsWith('gads-');
  const isCapcut = visual.kind.startsWith('capcut-');

  const headerTitle = isGads
    ? 'Google Ads & YouTube Ads Manager Walkthrough'
    : isCapcut
    ? 'CapCut & Video Editor Visual Walkthrough'
    : isWord
    ? 'Microsoft Word Visual Walkthrough Screenshot'
    : 'Microsoft Excel Visual Walkthrough Screenshot';

  return (
    <figure className="rounded-xl border border-[#C8E6C9] dark:border-emerald-900/60 bg-[#F1F8F2] dark:bg-[#071209] p-3.5 sm:p-4 space-y-3">
      <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-wide text-[#2E7D32] dark:text-emerald-400">
        <span>{headerTitle}</span>
        {visual.ribbonTab && (
          <span className="font-mono text-[#1B5E20] dark:text-emerald-300">
            {isGads || isCapcut ? 'Panel' : 'Tab'}: {visual.ribbonTab}
          </span>
        )}
      </div>

      {/* EXCEL VISUAL VARIANTS */}
      {(visual.kind === 'excel-workspace' ||
        visual.kind === 'excel-ribbon' ||
        visual.kind === 'excel-grid') && (
        <ExcelWindowFrame activeTab={visual.ribbonTab} ribbonButtons={visual.ribbonButtons}>
          <ExcelSpreadsheetGrid visual={visual} />
        </ExcelWindowFrame>
      )}

      {visual.kind === 'excel-dialog' && (
        <ExcelWindowFrame activeTab={visual.ribbonTab} ribbonButtons={visual.ribbonButtons}>
          <div className="p-4 sm:p-5 bg-slate-100 flex flex-col sm:flex-row gap-4 items-stretch justify-center">
            <div className="w-full max-w-md rounded-lg border-2 border-[#217346] bg-white shadow-md overflow-hidden">
              <div className="bg-[#217346] text-white px-3.5 py-2 text-xs font-bold flex items-center justify-between">
                <span>{visual.dialogTitle ?? 'Excel Dialog Box'}</span>
                <span className="opacity-80">×</span>
              </div>
              <div className="p-3.5 space-y-2 text-xs">
                {(visual.dialogFields ?? []).map((f, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between gap-3 rounded border border-slate-200 bg-slate-50 px-3 py-2"
                  >
                    <span className="font-semibold text-slate-700 flex items-center gap-2">
                      {typeof f.checked === 'boolean' && (
                        <span
                          className={`w-3.5 h-3.5 rounded-sm border flex items-center justify-center text-[10px] font-bold ${
                            f.checked
                              ? 'bg-[#217346] border-[#217346] text-white'
                              : 'bg-white border-slate-400 text-transparent'
                          }`}
                        >
                          ✓
                        </span>
                      )}
                      {f.label}
                    </span>
                    <span className="font-mono font-bold text-[#1B5E20] bg-white border border-slate-300 px-2 py-0.5 rounded">
                      {f.value}
                    </span>
                  </div>
                ))}
                <div className="pt-2 flex justify-end gap-2">
                  <span className="px-3 py-1 rounded border border-slate-300 text-slate-600 font-semibold">
                    Cancel
                  </span>
                  <span className="px-3.5 py-1 rounded bg-[#217346] text-white font-bold">
                    OK
                  </span>
                </div>
              </div>
            </div>
          </div>
        </ExcelWindowFrame>
      )}

      {visual.kind === 'excel-pivot' && (
        <ExcelWindowFrame activeTab={visual.ribbonTab ?? 'PivotTable Analyze'} ribbonButtons={visual.ribbonButtons}>
          <div className="grid grid-cols-1 md:grid-cols-12 bg-white">
            <div className="md:col-span-7 border-b md:border-b-0 md:border-r border-slate-200">
              <ExcelSpreadsheetGrid visual={visual} />
            </div>
            <div className="md:col-span-5 bg-[#F8FAF8] p-3.5 space-y-2.5">
              <p className="text-xs font-extrabold text-[#217346] uppercase tracking-wide">
                PivotTable Fields Pane
              </p>
              <div className="grid grid-cols-2 gap-2">
                {(visual.pivotAreas ?? [
                  { area: 'Filters', fields: ['Year'] },
                  { area: 'Columns', fields: ['Quarter'] },
                  { area: 'Rows', fields: ['Region / Branch'] },
                  { area: 'Values', fields: ['Sum of Revenue'] },
                ]).map((box) => (
                  <div
                    key={box.area}
                    className="rounded border border-slate-300 bg-white p-2 text-[11px]"
                  >
                    <p className="font-bold text-slate-500 uppercase text-[10px]">{box.area}</p>
                    <div className="mt-1 space-y-1">
                      {box.fields.map((fld) => (
                        <div
                          key={fld}
                          className="px-2 py-0.5 rounded bg-[#E8F5E9] text-[#1B5E20] font-semibold"
                        >
                          {fld}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ExcelWindowFrame>
      )}

      {visual.kind === 'excel-powerquery' && (
        <ExcelWindowFrame activeTab={visual.ribbonTab ?? 'Transform'} ribbonButtons={visual.ribbonButtons}>
          <div className="grid grid-cols-1 md:grid-cols-12 bg-white">
            <div className="md:col-span-8 border-b md:border-b-0 md:border-r border-slate-200">
              <ExcelSpreadsheetGrid visual={visual} />
            </div>
            <div className="md:col-span-4 bg-[#F4F7F4] p-3.5 space-y-2">
              <p className="text-xs font-extrabold text-[#217346] uppercase tracking-wide">
                Query Settings · Applied Steps
              </p>
              <div className="space-y-1.5 text-xs">
                {(visual.querySteps ?? [
                  'Source (CSV / Folder)',
                  'Promoted Headers',
                  'Changed Type',
                  'Trimmed & Cleaned Text',
                  'Unpivoted Month Columns',
                ]).map((step, idx) => (
                  <div
                    key={step}
                    className={`px-2.5 py-1.5 rounded border flex items-center justify-between gap-2 ${
                      idx === (visual.querySteps?.length ?? 5) - 1
                        ? 'bg-[#E8F5E9] border-[#66BB6A] font-bold text-[#1B5E20]'
                        : 'bg-white border-slate-200 text-slate-700'
                    }`}
                  >
                    <span className="truncate">{step}</span>
                    <span className="text-[10px] font-mono opacity-75">Step {idx + 1}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ExcelWindowFrame>
      )}

      {visual.kind === 'excel-chart' && (
        <ExcelWindowFrame activeTab={visual.ribbonTab ?? 'Insert'} ribbonButtons={visual.ribbonButtons}>
          <div className="p-4 sm:p-5 bg-white space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2">
              <p className="text-sm font-extrabold text-slate-900">
                {visual.dialogTitle ?? 'Executive Sales Performance Chart'}
              </p>
              {visual.outputBadge && (
                <span className="px-2.5 py-0.5 rounded bg-[#E8F5E9] text-[#1B5E20] text-xs font-bold">
                  {visual.outputBadge}
                </span>
              )}
            </div>
            <div className="space-y-2.5">
              {(visual.chartBars ?? []).map((bar) => (
                <div key={bar.label} className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
                    <span>{bar.label}</span>
                    <span className="font-mono font-bold text-[#217346]">{bar.valueText}</span>
                  </div>
                  <div className="h-3.5 w-full rounded bg-slate-100 overflow-hidden">
                    <div
                      className="h-full rounded bg-[#2E7D32]"
                      style={{ width: `${Math.max(4, Math.min(100, bar.valuePct))}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ExcelWindowFrame>
      )}

      {visual.kind === 'excel-flow' && (
        <div className="rounded-xl border border-[#A5D6A7] dark:border-emerald-800 bg-white dark:bg-[#0B190E] p-4 sm:p-5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {(visual.flowNodes ?? []).map((node, idx) => (
              <div
                key={idx}
                className="rounded-lg border border-[#C8E6C9] dark:border-emerald-900/60 bg-[#F1F8F2] dark:bg-[#071209] p-3.5 space-y-1.5"
              >
                <span className="text-[11px] font-mono font-extrabold text-[#2E7D32] dark:text-emerald-400">
                  {node.step}
                </span>
                <p className="text-sm font-extrabold text-[#132A16] dark:text-white leading-snug">
                  {node.title}
                </p>
                <p className="text-xs text-[#4B6650] dark:text-slate-300 leading-relaxed">
                  {node.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MICROSOFT WORD VISUAL VARIANTS */}
      {(visual.kind === 'word-workspace' ||
        visual.kind === 'word-ribbon' ||
        visual.kind === 'word-page') && (
        <WordWindowFrame
          activeTab={visual.ribbonTab}
          ribbonButtons={visual.ribbonButtons}
          docTitle={visual.docTitle}
        >
          {/* Ruler Strip */}
          <div className="bg-[#EEF2F7] border-b border-slate-200 px-4 py-1 flex items-center justify-between text-[10px] font-mono text-slate-500">
            <span>Left Margin (1")</span>
            <span className="tracking-widest hidden sm:inline">
              | · 1 · | · 2 · | · 3 · | · 4 · | · 5 · | · 6 · |
            </span>
            <span>Right Margin (1")</span>
          </div>

          {/* White A4 Page Canvas */}
          <div className="bg-[#E5E9F0] p-3.5 sm:p-5 flex justify-center">
            <div className="w-full max-w-xl bg-white border border-slate-300 shadow-sm p-5 sm:p-7 space-y-3 min-h-[150px]">
              {visual.docLayoutNote && (
                <div className="text-[10px] font-mono font-bold text-[#185ABD] border-b border-dashed border-slate-300 pb-1.5 flex items-center justify-between">
                  <span>{visual.docLayoutNote}</span>
                  <span>A4 · 11pt</span>
                </div>
              )}
              <div
                className={`space-y-2 text-xs sm:text-[13px] text-slate-800 leading-relaxed ${
                  visual.docAlignment === 'center'
                    ? 'text-center'
                    : visual.docAlignment === 'right'
                    ? 'text-right'
                    : visual.docAlignment === 'justify'
                    ? 'text-justify'
                    : 'text-left'
                }`}
              >
                {(visual.docLines ?? []).map((line, idx) => (
                  <p
                    key={idx}
                    className={
                      idx === 0 ? 'font-extrabold text-sm sm:text-base text-slate-950' : ''
                    }
                  >
                    {line}
                  </p>
                ))}
              </div>
            </div>
          </div>

          {/* Status Bar */}
          <div className="bg-[#F3F6FB] border-t border-slate-200 px-3.5 py-1 flex items-center justify-between text-[11px] text-slate-600 font-mono">
            <span>Page 1 of 2 · 248 Words · English (Nigeria)</span>
            <span>Print Layout · 100%</span>
          </div>
        </WordWindowFrame>
      )}

      {visual.kind === 'word-table' && (
        <WordWindowFrame
          activeTab={visual.ribbonTab ?? 'Table Layout'}
          ribbonButtons={visual.ribbonButtons}
          docTitle={visual.docTitle}
        >
          <div className="bg-[#E5E9F0] p-4 flex justify-center">
            <div className="w-full max-w-xl bg-white border border-slate-300 p-4 sm:p-5 space-y-3 shadow-sm">
              {visual.docLayoutNote && (
                <p className="text-[11px] font-bold text-[#185ABD]">{visual.docLayoutNote}</p>
              )}
              <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-slate-400 text-xs">
                  <thead>
                    <tr className="bg-[#E8F1FD] text-slate-900">
                      {(visual.gridHeaders ?? ['Description', 'Qty', 'Rate', 'Amount']).map((h) => (
                        <th key={h} className="border border-slate-400 px-3 py-1.5 font-bold text-left">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {(visual.gridRows ?? []).map((row, rIdx) => (
                      <tr key={rIdx}>
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`border border-slate-300 px-3 py-1.5 ${
                              rIdx === (visual.gridRows?.length ?? 1) - 1 &&
                              cell.startsWith('=')
                                ? 'font-mono font-bold text-[#185ABD] bg-blue-50/60'
                                : 'text-slate-700'
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </WordWindowFrame>
      )}

      {visual.kind === 'word-dialog' && (
        <WordWindowFrame
          activeTab={visual.ribbonTab ?? 'Home'}
          ribbonButtons={visual.ribbonButtons}
          docTitle={visual.docTitle}
        >
          <div className="bg-[#E5E9F0] p-4 sm:p-5 flex justify-center">
            <div className="w-full max-w-md rounded-lg border-2 border-[#185ABD] bg-white shadow-md overflow-hidden">
              <div className="bg-[#185ABD] text-white px-3.5 py-2 text-xs font-bold flex items-center justify-between">
                <span>{visual.dialogTitle ?? 'Word Dialog Window'}</span>
                <span className="opacity-80">×</span>
              </div>
              <div className="p-3.5 space-y-2 text-xs">
                {(visual.dialogFields ?? []).map((f, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between gap-3 rounded border border-slate-200 bg-slate-50 px-3 py-2"
                  >
                    <span className="font-semibold text-slate-700 flex items-center gap-2">
                      {typeof f.checked === 'boolean' && (
                        <span
                          className={`w-3.5 h-3.5 rounded-sm border flex items-center justify-center text-[10px] font-bold ${
                            f.checked
                              ? 'bg-[#185ABD] border-[#185ABD] text-white'
                              : 'bg-white border-slate-400 text-transparent'
                          }`}
                        >
                          ✓
                        </span>
                      )}
                      {f.label}
                    </span>
                    <span className="font-mono font-bold text-[#185ABD] bg-white border border-slate-300 px-2 py-0.5 rounded">
                      {f.value}
                    </span>
                  </div>
                ))}
                <div className="pt-2 flex justify-end gap-2">
                  <span className="px-3 py-1 rounded border border-slate-300 text-slate-600 font-semibold">
                    Cancel
                  </span>
                  <span className="px-3.5 py-1 rounded bg-[#185ABD] text-white font-bold">
                    Apply / OK
                  </span>
                </div>
              </div>
            </div>
          </div>
        </WordWindowFrame>
      )}

      {/* GOOGLE ADS & YOUTUBE VISUAL VARIANTS */}
      {visual.kind === 'gads-dashboard' && (
        <div className="rounded-xl overflow-hidden border border-[#A5D6A7] dark:border-emerald-800/70 bg-white dark:bg-[#0B190E] shadow-sm text-slate-900 dark:text-slate-100">
          <div className="bg-[#1B5E20] text-white px-3.5 py-2 flex items-center justify-between gap-3 text-[11px] font-semibold">
            <div className="flex items-center gap-2">
              <span className="px-1.5 py-0.5 rounded bg-white/15 font-extrabold">G Ads</span>
              <span className="font-bold truncate">
                {visual.dialogTitle ?? 'Google Ads · Campaign Overview'}
              </span>
            </div>
            <span className="font-mono text-[10px] opacity-90 shrink-0">
              {visual.outputBadge ?? 'Account Status: Active'}
            </span>
          </div>
          {visual.ribbonButtons && visual.ribbonButtons.length > 0 && (
            <div className="bg-[#F3F8F4] dark:bg-[#071209] border-b border-slate-200 dark:border-emerald-900/50 px-3.5 py-2 flex flex-wrap gap-1.5 text-[11px]">
              {visual.ribbonButtons.map((btn, idx) => (
                <span
                  key={`${btn}-${idx}`}
                  className={`px-2.5 py-0.5 rounded border font-semibold ${
                    idx === 0
                      ? 'bg-[#E8F5E9] border-[#66BB6A] text-[#1B5E20] dark:bg-emerald-950 dark:text-emerald-300'
                      : 'bg-white dark:bg-[#0D1E11] border-slate-200 dark:border-emerald-900/50 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {btn}
                </span>
              ))}
            </div>
          )}
          <div className="p-3.5 sm:p-4 space-y-3">
            {visual.adMetrics && visual.adMetrics.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {visual.adMetrics.map((m, i) => (
                  <div
                    key={`${m.label}-${i}`}
                    className="rounded-lg border border-slate-200 dark:border-emerald-900/50 bg-[#F8FAF8] dark:bg-[#071209] p-2.5"
                  >
                    <p className="text-[10px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                      {m.label}
                    </p>
                    <p className="text-sm sm:text-base font-extrabold text-[#132A16] dark:text-white tabular-nums mt-0.5">
                      {m.value}
                    </p>
                    {m.delta && (
                      <p className="text-[10px] font-bold text-[#2E7D32] dark:text-emerald-400 mt-0.5">
                        {m.delta}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
            {visual.gridRows && visual.gridRows.length > 0 && (
              <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-emerald-900/50">
                <table className="w-full border-collapse text-xs">
                  <thead>
                    <tr className="bg-[#E8F5E9] dark:bg-emerald-950/70 text-[#132A16] dark:text-emerald-100">
                      {(visual.gridHeaders ?? ['Campaign', 'Status', 'CTR', 'CPA']).map((h) => (
                        <th key={h} className="px-3 py-1.5 text-left font-bold border-b border-slate-200 dark:border-emerald-900/50">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {visual.gridRows.map((row, rIdx) => (
                      <tr key={rIdx} className="border-b last:border-b-0 border-slate-100 dark:border-emerald-950">
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className="px-3 py-1.5 font-mono text-[11px] whitespace-nowrap">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {visual.kind === 'gads-serp' && (
        <div className="rounded-xl overflow-hidden border border-[#A5D6A7] dark:border-emerald-800/70 bg-white dark:bg-[#0B190E] shadow-sm">
          <div className="bg-[#F3F8F4] dark:bg-[#071209] border-b border-slate-200 dark:border-emerald-900/50 px-3.5 py-2 flex items-center justify-between gap-2 text-xs">
            <span className="font-mono font-bold text-slate-700 dark:text-slate-200 truncate">
              Search Query: {visual.formulaBar ?? 'digital marketing training lagos'}
            </span>
            <span className="px-2 py-0.5 rounded bg-[#E8F5E9] dark:bg-emerald-950 text-[#1B5E20] dark:text-emerald-300 font-bold text-[10px] shrink-0">
              {visual.outputBadge ?? 'Ad Strength: Excellent'}
            </span>
          </div>
          <div className="p-4 sm:p-5 bg-white dark:bg-[#0B190E] space-y-2.5">
            <div className="rounded-lg border border-slate-200 dark:border-emerald-900/60 p-3.5 space-y-1.5 bg-[#FCFEFC] dark:bg-[#08150B]">
              <p className="text-[11px] font-bold text-slate-900 dark:text-emerald-300">
                Sponsored ·{' '}
                <span className="font-normal text-[#2E7D32] dark:text-emerald-400">
                  {visual.serpDisplayUrl ?? 'https://intech.org.ng/courses/google-ads'}
                </span>
              </p>
              <p className="text-sm sm:text-base font-extrabold text-[#1a0dab] dark:text-sky-300 leading-snug">
                {visual.serpHeadline ??
                  'Master Google & YouTube Ads | Hands-On Campaign Labs | Start Today'}
              </p>
              {(visual.serpDescriptions ?? [
                'Launch profitable Search, Display & YouTube campaigns with step-by-step tracking and live optimization.',
              ]).map((desc, idx) => (
                <p key={idx} className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                  {desc}
                </p>
              ))}
              {visual.serpExtensions && visual.serpExtensions.length > 0 && (
                <div className="pt-1.5 flex flex-wrap gap-2">
                  {visual.serpExtensions.map((ext) => (
                    <span
                      key={ext}
                      className="text-[11px] font-semibold text-[#1a0dab] dark:text-sky-300 underline decoration-dotted"
                    >
                      {ext}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {visual.kind === 'gads-keywords' && (
        <div className="rounded-xl overflow-hidden border border-[#A5D6A7] dark:border-emerald-800/70 bg-white dark:bg-[#0B190E] shadow-sm">
          <div className="bg-[#1B5E20] text-white px-3.5 py-2 flex items-center justify-between text-[11px] font-bold">
            <span>{visual.dialogTitle ?? 'Keyword Match Types & Search Terms Planner'}</span>
            <span className="font-mono">{visual.outputBadge ?? 'CPC & Intent Matrix'}</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-xs">
              <thead>
                <tr className="bg-[#E8F5E9] dark:bg-emerald-950/80 text-[#132A16] dark:text-emerald-100">
                  {(visual.gridHeaders ?? ['Syntax', 'Match Type', 'Triggers Query', 'Est. CPC']).map((h) => (
                    <th key={h} className="px-3 py-2 text-left font-bold border-b border-slate-200 dark:border-emerald-900/60">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {(visual.gridRows ?? []).map((row, idx) => (
                  <tr key={idx} className="border-b last:border-b-0 border-slate-100 dark:border-emerald-950">
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={`px-3 py-2 ${
                          cIdx === 0
                            ? 'font-mono font-bold text-[#1B5E20] dark:text-emerald-300 whitespace-nowrap'
                            : 'text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {visual.kind === 'gads-youtube' && (
        <div className="rounded-xl overflow-hidden border border-[#A5D6A7] dark:border-emerald-800/70 bg-[#0B110F] text-white shadow-sm">
          <div className="bg-[#17241D] px-3.5 py-2 flex items-center justify-between text-[11px] font-bold border-b border-emerald-900/60">
            <span className="text-emerald-300">
              YouTube Video Ad Format: {visual.youtubeCard?.format ?? 'Skippable In-Stream'}
            </span>
            <span className="font-mono text-amber-300 tabular-nums">
              {visual.youtubeCard?.cpv ?? 'CPV: $0.03'}
            </span>
          </div>
          <div className="p-4 sm:p-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            <div className="md:col-span-7 rounded-lg bg-gradient-to-br from-[#132A16] to-[#071209] border border-emerald-800/70 p-4 space-y-3">
              <div className="flex items-center justify-between text-[10px] font-mono text-emerald-300">
                <span>HOOK TIMER: {visual.youtubeCard?.hookSecond ?? '0:00 - 0:05'}</span>
                <span className="px-2 py-0.5 rounded bg-black/50 border border-white/20 text-white">
                  Skip Ad in 5s
                </span>
              </div>
              <p className="text-sm sm:text-base font-extrabold text-white leading-snug">
                {visual.youtubeCard?.title ?? 'Stop Wasting Ad Budget — Target High-Intent Buyers'}
              </p>
              <div className="flex items-center justify-between pt-2 border-t border-white/10">
                <span className="text-[11px] text-slate-300">
                  {visual.youtubeCard?.channel ?? 'Sponsored · Intech Digital'}
                </span>
                <span className="px-3 py-1 rounded bg-[#2E7D32] text-white text-xs font-extrabold">
                  {visual.youtubeCard?.ctaLabel ?? 'Enroll Now'}
                </span>
              </div>
            </div>
            <div className="md:col-span-5 space-y-2">
              {(visual.adMetrics ?? [
                { label: 'View Rate', value: '34.8%', delta: 'Strong 5s hook' },
                { label: 'Watch 50%+', value: '48.2%', delta: 'Engaged viewers' },
                { label: 'Conversion Lift', value: '3.2x', delta: 'Video + CTA' },
              ]).map((m) => (
                <div key={m.label} className="rounded-lg bg-white/5 border border-white/10 px-3 py-2 flex items-center justify-between">
                  <span className="text-[11px] text-slate-300">{m.label}</span>
                  <span className="text-xs font-mono font-extrabold text-emerald-300 tabular-nums">
                    {m.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {visual.kind === 'gads-flow' && (
        <div className="rounded-xl border border-[#A5D6A7] dark:border-emerald-800 bg-white dark:bg-[#0B190E] p-4 sm:p-5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {(visual.flowNodes ?? []).map((node, idx) => (
              <div
                key={idx}
                className="rounded-lg border border-[#C8E6C9] dark:border-emerald-900/60 bg-[#F1F8F2] dark:bg-[#071209] p-3.5 space-y-1.5"
              >
                <span className="text-[11px] font-mono font-extrabold text-[#2E7D32] dark:text-emerald-400">
                  {node.step}
                </span>
                <p className="text-sm font-extrabold text-[#132A16] dark:text-white leading-snug">
                  {node.title}
                </p>
                <p className="text-xs text-[#4B6650] dark:text-slate-300 leading-relaxed">
                  {node.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* CAPCUT & VIDEO EDITING VISUAL VARIANTS */}
      {(visual.kind === 'capcut-workspace' || visual.kind === 'capcut-timeline') && (
        <div className="rounded-xl overflow-hidden border border-emerald-800/70 bg-[#0D1411] text-slate-100 shadow-sm">
          <div className="bg-[#15211B] px-3.5 py-2 flex items-center justify-between gap-2 text-[11px] font-bold border-b border-emerald-900/50">
            <span className="text-emerald-300">
              {visual.dialogTitle ?? 'CapCut Desktop · Multi-Track Editor'}
            </span>
            <span className="font-mono text-[10px] text-slate-300">
              {visual.outputBadge ?? '1080×1920 · 30fps · 00:00:12:08'}
            </span>
          </div>
          {visual.ribbonButtons && visual.ribbonButtons.length > 0 && (
            <div className="bg-[#101915] px-3.5 py-2 border-b border-emerald-950 flex flex-wrap gap-1.5 text-[11px]">
              {visual.ribbonButtons.map((tool, i) => (
                <span
                  key={`${tool}-${i}`}
                  className={`px-2.5 py-0.5 rounded border font-semibold ${
                    i === 0
                      ? 'bg-[#2E7D32] border-emerald-500 text-white'
                      : 'bg-[#17251E] border-emerald-900/60 text-slate-200'
                  }`}
                >
                  {tool}
                </span>
              ))}
            </div>
          )}
          <div className="p-3.5 sm:p-4 space-y-2.5">
            {(visual.timelineTracks ?? [
              {
                track: 'V2',
                label: 'B-Roll / Cutaway',
                tone: 'blue',
                segments: [
                  { text: 'Product Close-Up', widthPct: 45 },
                  { text: 'Screen Recording', widthPct: 40 },
                ],
              },
              {
                track: 'V1',
                label: 'Main A-Roll',
                tone: 'emerald',
                segments: [
                  { text: 'Hook 0–3s', widthPct: 24 },
                  { text: 'Body Explanation', widthPct: 50 },
                  { text: 'CTA', widthPct: 26 },
                ],
              },
              {
                track: 'T1',
                label: 'Auto Captions',
                tone: 'amber',
                segments: [{ text: 'Dynamic Kinetic Subtitles (Safe Zone)', widthPct: 90 }],
              },
              {
                track: 'A1',
                label: 'Voice + Music (-18dB)',
                tone: 'slate',
                segments: [{ text: 'Clean Vocal -14 LUFS + Beat Bed', widthPct: 100 }],
              },
            ]).map((tr) => {
              const barColors =
                tr.tone === 'emerald'
                  ? 'bg-[#2E7D32] text-white border-emerald-400/40'
                  : tr.tone === 'blue'
                  ? 'bg-sky-700 text-white border-sky-400/40'
                  : tr.tone === 'amber'
                  ? 'bg-amber-600 text-white border-amber-300/40'
                  : 'bg-slate-700 text-slate-100 border-slate-500/40';
              return (
                <div key={tr.track} className="flex items-center gap-2.5">
                  <div className="w-24 sm:w-28 shrink-0 text-[10px] font-mono">
                    <span className="font-extrabold text-emerald-400">{tr.track}</span>{' '}
                    <span className="text-slate-300 truncate">{tr.label}</span>
                  </div>
                  <div className="flex-1 bg-[#080D0B] border border-emerald-950 rounded p-1 flex items-center gap-1 overflow-hidden">
                    {tr.segments.map((seg, sIdx) => (
                      <div
                        key={sIdx}
                        style={{ width: `${seg.widthPct}%` }}
                        className={`px-2 py-1 rounded border text-[10px] font-semibold truncate ${barColors}`}
                      >
                        {seg.text}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {visual.kind === 'capcut-captions' && (
        <div className="rounded-xl overflow-hidden border border-emerald-800/70 bg-[#0D1411] text-white p-4 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          <div className="md:col-span-5 flex justify-center">
            <div className="w-40 aspect-[9/16] rounded-xl border-2 border-emerald-500/60 bg-gradient-to-b from-[#132A16] to-[#071209] p-3 flex flex-col justify-between relative">
              <div className="text-[9px] font-mono text-emerald-300 flex justify-between">
                <span>SAFE ZONE</span>
                <span>{visual.captionPreview?.ratio ?? '9:16'}</span>
              </div>
              <div className="my-auto text-center space-y-1">
                <p className="text-xs font-extrabold uppercase tracking-wide text-white drop-shadow">
                  {visual.captionPreview?.line ?? 'STOP SCROLLING IN'}{' '}
                  <span className="px-1.5 py-0.5 rounded bg-amber-400 text-slate-950 font-black">
                    {visual.captionPreview?.highlightWord ?? '3 SECONDS'}
                  </span>
                </p>
              </div>
              <div className="border-t border-dashed border-amber-400/50 pt-1 text-[9px] font-mono text-amber-300 text-center">
                TikTok/Reels UI Clear Zone
              </div>
            </div>
          </div>
          <div className="md:col-span-7 space-y-2.5">
            <p className="text-xs font-extrabold uppercase tracking-wide text-emerald-400">
              {visual.captionPreview?.styleTag ?? 'Kinetic Subtitle & Safe-Zone Inspector'}
            </p>
            {(visual.dialogFields ?? []).map((f, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between gap-2 rounded-lg bg-[#14221B] border border-emerald-900/60 px-3 py-2 text-xs"
              >
                <span className="text-slate-300 font-semibold">{f.label}</span>
                <span className="font-mono font-bold text-emerald-300">{f.value}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {visual.kind === 'capcut-color' && (
        <div className="rounded-xl overflow-hidden border border-emerald-800/70 bg-[#0D1411] text-white p-4 space-y-3">
          <div className="flex items-center justify-between text-xs font-bold border-b border-emerald-900/60 pb-2">
            <span className="text-emerald-300">
              {visual.dialogTitle ?? 'Color Adjustment & LUT Inspector'}
            </span>
            <span className="font-mono text-slate-300">{visual.outputBadge ?? 'Rec.709 Safe'}</span>
          </div>
          <div className="space-y-2.5">
            {(visual.colorControls ?? [
              { name: 'Exposure', value: '+8', pct: 58 },
              { name: 'Contrast', value: '+14', pct: 64 },
              { name: 'Saturation', value: '+10', pct: 60 },
              { name: 'Skin Tone Warmth', value: '+5', pct: 55 },
            ]).map((ctrl) => (
              <div key={ctrl.name} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-semibold text-slate-200">{ctrl.name}</span>
                  <span className="font-mono font-bold text-emerald-300 tabular-nums">
                    {ctrl.value}
                  </span>
                </div>
                <div className="h-2 rounded bg-[#182820] overflow-hidden">
                  <div
                    className="h-full rounded bg-[#66BB6A]"
                    style={{ width: `${Math.max(8, Math.min(100, ctrl.pct))}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {visual.kind === 'capcut-export' && (
        <div className="rounded-xl overflow-hidden border border-emerald-800/70 bg-[#0D1411] text-white p-4 space-y-3">
          <div className="flex items-center justify-between text-xs font-bold border-b border-emerald-900/60 pb-2">
            <span className="text-emerald-300">
              {visual.dialogTitle ?? 'Export & Delivery Settings'}
            </span>
            <span className="px-2 py-0.5 rounded bg-[#2E7D32] text-white text-[10px]">
              {visual.outputBadge ?? 'Ready to Render'}
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {(visual.exportSpecs ?? [
              { label: 'Resolution', value: '1080p Full HD', badge: 'Sharp Social' },
              { label: 'Frame Rate', value: '30 fps / 60 fps', badge: 'Smooth' },
              { label: 'Codec', value: 'H.264 (.mp4)', badge: 'Universal' },
              { label: 'Bitrate', value: 'Recommended High', badge: '12–18 Mbps' },
            ]).map((sp) => (
              <div
                key={sp.label}
                className="rounded-lg bg-[#14221B] border border-emerald-900/60 px-3 py-2 flex items-center justify-between gap-2"
              >
                <div>
                  <p className="text-[10px] uppercase text-slate-400 font-bold">{sp.label}</p>
                  <p className="text-xs font-extrabold text-white">{sp.value}</p>
                </div>
                {sp.badge && (
                  <span className="text-[10px] font-mono text-emerald-300">{sp.badge}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      <CalloutLegend callouts={visual.calloutBadges} />

      <figcaption className="text-xs font-medium text-[#4B6650] dark:text-emerald-200/80 pt-1">
        {visual.caption}
      </figcaption>
    </figure>
  );
}
