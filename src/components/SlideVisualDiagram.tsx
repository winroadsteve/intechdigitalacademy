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

  return (
    <figure className="rounded-xl border border-[#C8E6C9] dark:border-emerald-900/60 bg-[#F1F8F2] dark:bg-[#071209] p-3.5 sm:p-4 space-y-3">
      <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-wide text-[#2E7D32] dark:text-emerald-400">
        <span>
          {isWord
            ? 'Microsoft Word Visual Walkthrough Screenshot'
            : 'Microsoft Excel Visual Walkthrough Screenshot'}
        </span>
        {visual.ribbonTab && (
          <span className="font-mono text-[#1B5E20] dark:text-emerald-300">
            Tab: {visual.ribbonTab}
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

      <CalloutLegend callouts={visual.calloutBadges} />

      <figcaption className="text-xs font-medium text-[#4B6650] dark:text-emerald-200/80 pt-1">
        {visual.caption}
      </figcaption>
    </figure>
  );
}
