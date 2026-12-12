import { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  CircleDashed,
  ExternalLink,
  RotateCcw,
  Scale,
  Sparkles,
  Table2,
  Trophy,
  X,
  XCircle,
} from 'lucide-react';
import { playTone } from '../lib/soundFx';
import { RichInlineText } from './RichInlineText';

interface ExcelPlaygroundViewProps {
  studentUid?: string | null;
  isSignedIn: boolean;
  onAwardXp: (xp: number) => void;
  onOpenAuth: (mode?: 'signin' | 'signup') => void;
  onActiveLabChange?: (label: string) => void;
}

const COLS = ['A', 'B', 'C', 'D', 'E'] as const;
const ROWS = [1, 2, 3, 4, 5, 6, 7, 8] as const;
const STORAGE_PREFIX = 'intech_excel_lab_v1_';

const INITIAL_GRID: Record<string, string> = {
  A1: 'Course Track',
  B1: 'Category',
  C1: 'Students',
  D1: 'Fee (NGN)',
  E1: 'Revenue (NGN)',
  A2: 'Excel Mastery',
  B2: 'Data',
  C2: '7',
  D2: '50000',
  E2: '=C2*D2',
  A3: 'MS-Office Suite',
  B3: 'Office',
  C3: '4',
  D3: '40000',
  E3: '=C3*D3',
  A4: 'Cybersecurity',
  B4: 'Security',
  C4: '3',
  D4: '60000',
  E4: '=C4*D4',
  A5: 'SQL & Power BI',
  B5: 'Data',
  C5: '4',
  D5: '50000',
  E5: '=C5*D5',
  A6: 'Web Design UI',
  B6: 'Web',
  C6: '4',
  D6: '40000',
  E6: '=C6*D6',
  A7: 'Total Revenue',
  E7: '=SUM(E2:E6)',
  A8: 'Lab Answer Cell',
  E8: '=AVERAGE(D2:D6)',
};

interface ExcelChallenge {
  id: string;
  number: number;
  title: string;
  prompt: string;
  targetCell: string;
  hint: string;
  sampleFormula: string;
  validate: (evalResult: string | number, rawFormula: string) => boolean;
}

const EXCEL_CHALLENGES: ExcelChallenge[] = [
  {
    id: 'ex-c1',
    number: 1,
    title: 'Sum Total Revenue',
    prompt: 'Write a dynamic formula in Cell E8 (or below) that calculates the **Total Revenue** across rows 2 to 6 (`E2:E6`). Expected result: **1,020,000**.',
    targetCell: 'E8',
    hint: 'Use `=SUM(E2:E6)`',
    sampleFormula: '=SUM(E2:E6)',
    validate: (res, raw) =>
      raw.trim().toUpperCase().includes('SUM') && Math.abs(Number(res) - 1020000) < 0.01,
  },
  {
    id: 'ex-c2',
    number: 2,
    title: 'Average Course Fee',
    prompt: 'Calculate the **Average Course Fee** across column D (`D2:D6`). Expected result: **48,000**.',
    targetCell: 'E8',
    hint: 'Use `=AVERAGE(D2:D6)`',
    sampleFormula: '=AVERAGE(D2:D6)',
    validate: (res, raw) =>
      raw.trim().toUpperCase().includes('AVERAGE') && Math.abs(Number(res) - 48000) < 0.01,
  },
  {
    id: 'ex-c3',
    number: 3,
    title: 'Peak Single-Track Revenue',
    prompt: 'Find the **highest single revenue figure** across `E2:E6`. Expected result: **350,000**.',
    targetCell: 'E8',
    hint: 'Use `=MAX(E2:E6)`',
    sampleFormula: '=MAX(E2:E6)',
    validate: (res, raw) =>
      raw.trim().toUpperCase().includes('MAX') && Math.abs(Number(res) - 350000) < 0.01,
  },
  {
    id: 'ex-c4',
    number: 4,
    title: 'Count High-Revenue Tracks',
    prompt: 'Count how many courses in `E2:E6` generated **more than 180,000** (`">180000"`). Expected result: **2**.',
    targetCell: 'E8',
    hint: 'Use `=COUNTIF(E2:E6, ">180000")`',
    sampleFormula: '=COUNTIF(E2:E6, ">180000")',
    validate: (res, raw) =>
      raw.trim().toUpperCase().includes('COUNTIF') && Math.abs(Number(res) - 2) < 0.01,
  },
  {
    id: 'ex-c5',
    number: 5,
    title: 'Conditional Sum by Category',
    prompt: 'Use `SUMIF` to sum Revenue (`E2:E6`) ONLY where Category (`B2:B6`) equals `"Data"`. Expected result: **550,000**.',
    targetCell: 'E8',
    hint: 'Use `=SUMIF(B2:B6, "Data", E2:E6)`',
    sampleFormula: '=SUMIF(B2:B6, "Data", E2:E6)',
    validate: (res, raw) =>
      raw.trim().toUpperCase().includes('SUMIF') && Math.abs(Number(res) - 550000) < 0.01,
  },
  {
    id: 'ex-c6',
    number: 6,
    title: 'Logical KPI Classification',
    prompt: 'Check if `E2` (Excel Mastery revenue) meets or exceeds `300000`. Return `"Target Hit"` if true, or `"Growing"` otherwise.',
    targetCell: 'E8',
    hint: 'Use `=IF(E2>=300000, "Target Hit", "Growing")`',
    sampleFormula: '=IF(E2>=300000, "Target Hit", "Growing")',
    validate: (res, raw) =>
      raw.trim().toUpperCase().includes('IF(') &&
      String(res).trim().toLowerCase() === 'target hit',
  },
];

function colIndex(colLetter: string): number {
  return colLetter.toUpperCase().charCodeAt(0) - 65;
}

function parseCellAddress(addr: string): { col: string; row: number } | null {
  const clean = addr.replace(/\$/g, '').trim().toUpperCase();
  const match = /^([A-E])([1-8])$/.exec(clean);
  if (!match) return null;
  return { col: match[1], row: Number(match[2]) };
}

function expandRange(rangeStr: string): string[] {
  const parts = rangeStr.split(':').map((s) => s.trim());
  if (parts.length !== 2) return [];
  const start = parseCellAddress(parts[0]);
  const end = parseCellAddress(parts[1]);
  if (!start || !end) return [];
  const c1 = Math.min(colIndex(start.col), colIndex(end.col));
  const c2 = Math.max(colIndex(start.col), colIndex(end.col));
  const r1 = Math.min(start.row, end.row);
  const r2 = Math.max(start.row, end.row);
  const cells: string[] = [];
  for (let r = r1; r <= r2; r++) {
    for (let c = c1; c <= c2; c++) {
      cells.push(`${String.fromCharCode(65 + c)}${r}`);
    }
  }
  return cells;
}

function splitTopLevelArgs(argsStr: string): string[] {
  const args: string[] = [];
  let depth = 0;
  let inQuotes = false;
  let current = '';
  for (let i = 0; i < argsStr.length; i++) {
    const ch = argsStr[i];
    if (ch === '"') inQuotes = !inQuotes;
    if (!inQuotes) {
      if (ch === '(') depth++;
      else if (ch === ')') depth = Math.max(0, depth - 1);
      else if (ch === ',' && depth === 0) {
        args.push(current.trim());
        current = '';
        continue;
      }
    }
    current += ch;
  }
  if (current.trim().length > 0) args.push(current.trim());
  return args;
}

function matchesCriteria(cellVal: string | number, criteriaRaw: string): boolean {
  const stripped = criteriaRaw.trim().replace(/^"(.*)"$/, '$1');
  const numVal = Number(cellVal);
  const opMatch = /^(>=|<=|<>|>|<|=)(.+)$/.exec(stripped);
  if (opMatch) {
    const [, op, rhsRaw] = opMatch;
    const rhsNum = Number(rhsRaw.trim());
    if (!Number.isNaN(numVal) && !Number.isNaN(rhsNum)) {
      if (op === '>') return numVal > rhsNum;
      if (op === '<') return numVal < rhsNum;
      if (op === '>=') return numVal >= rhsNum;
      if (op === '<=') return numVal <= rhsNum;
      if (op === '<>') return numVal !== rhsNum;
      if (op === '=') return numVal === rhsNum;
    }
    const lhsStr = String(cellVal).trim().toLowerCase();
    const rhsStr = rhsRaw.trim().toLowerCase();
    return op === '<>' ? lhsStr !== rhsStr : lhsStr === rhsStr;
  }
  if (!Number.isNaN(numVal) && stripped !== '' && !Number.isNaN(Number(stripped))) {
    return numVal === Number(stripped);
  }
  return String(cellVal).trim().toLowerCase() === stripped.toLowerCase();
}

function evaluateCellValue(
  addr: string,
  grid: Record<string, string>,
  visiting: Set<string>
): string | number {
  const key = addr.replace(/\$/g, '').toUpperCase();
  if (visiting.has(key)) return '#CIRC!';
  const raw = (grid[key] ?? '').trim();
  if (!raw.startsWith('=')) {
    if (raw !== '' && !Number.isNaN(Number(raw))) return Number(raw);
    return raw;
  }

  const nextVisiting = new Set(visiting);
  nextVisiting.add(key);

  return evaluateExpression(raw.slice(1).trim(), grid, nextVisiting);
}

function evaluateExpression(
  expr: string,
  grid: Record<string, string>,
  visiting: Set<string>
): string | number {
  const clean = expr.trim();

  // String literal
  if (/^"[^"]*"$/.test(clean)) {
    return clean.slice(1, -1);
  }

  // Function call
  const fnMatch = /^([A-Z]+)\((.*)\)$/i.exec(clean);
  if (fnMatch) {
    const fnName = fnMatch[1].toUpperCase();
    const args = splitTopLevelArgs(fnMatch[2]);

    const collectValues = (argList: string[]): Array<string | number> => {
      const vals: Array<string | number> = [];
      for (const a of argList) {
        if (a.includes(':') && parseCellAddress(a.split(':')[0]) && parseCellAddress(a.split(':')[1])) {
          for (const c of expandRange(a)) {
            vals.push(evaluateCellValue(c, grid, visiting));
          }
        } else if (parseCellAddress(a)) {
          vals.push(evaluateCellValue(a, grid, visiting));
        } else {
          vals.push(evaluateExpression(a, grid, visiting));
        }
      }
      return vals;
    };

    const collectNumbers = (argList: string[]): number[] =>
      collectValues(argList)
        .filter((v) => typeof v === 'number' && !Number.isNaN(v))
        .map(Number);

    if (fnName === 'SUM') {
      return collectNumbers(args).reduce((acc, n) => acc + n, 0);
    }
    if (fnName === 'AVERAGE') {
      const nums = collectNumbers(args);
      return nums.length === 0 ? '#DIV/0!' : nums.reduce((a, b) => a + b, 0) / nums.length;
    }
    if (fnName === 'MIN') {
      const nums = collectNumbers(args);
      return nums.length === 0 ? 0 : Math.min(...nums);
    }
    if (fnName === 'MAX') {
      const nums = collectNumbers(args);
      return nums.length === 0 ? 0 : Math.max(...nums);
    }
    if (fnName === 'COUNT') {
      return collectNumbers(args).length;
    }
    if (fnName === 'COUNTA') {
      return collectValues(args).filter((v) => String(v).trim() !== '').length;
    }
    if (fnName === 'COUNTIF' && args.length >= 2) {
      const rangeCells = expandRange(args[0]);
      const crit = String(evaluateExpression(args[1], grid, visiting));
      return rangeCells.filter((c) => matchesCriteria(evaluateCellValue(c, grid, visiting), crit)).length;
    }
    if (fnName === 'SUMIF' && args.length >= 2) {
      const critCells = expandRange(args[0]);
      const crit = String(evaluateExpression(args[1], grid, visiting));
      const sumCells = args[2] ? expandRange(args[2]) : critCells;
      let total = 0;
      critCells.forEach((c, idx) => {
        if (matchesCriteria(evaluateCellValue(c, grid, visiting), crit)) {
          const val = evaluateCellValue(sumCells[idx] ?? '', grid, visiting);
          if (typeof val === 'number' && !Number.isNaN(val)) total += val;
        }
      });
      return total;
    }
    if (fnName === 'IF' && args.length >= 2) {
      const condRaw = args[0];
      const condMatch = /^(.*?)(>=|<=|<>|>|<|=)(.*)$/.exec(condRaw);
      let truthy = false;
      if (condMatch) {
        const left = evaluateExpression(condMatch[1], grid, visiting);
        const right = evaluateExpression(condMatch[3], grid, visiting);
        const op = condMatch[2];
        const ln = Number(left);
        const rn = Number(right);
        if (!Number.isNaN(ln) && !Number.isNaN(rn) && left !== '' && right !== '') {
          if (op === '>=') truthy = ln >= rn;
          else if (op === '<=') truthy = ln <= rn;
          else if (op === '>') truthy = ln > rn;
          else if (op === '<') truthy = ln < rn;
          else if (op === '<>') truthy = ln !== rn;
          else if (op === '=') truthy = ln === rn;
        } else {
          const ls = String(left).toLowerCase();
          const rs = String(right).toLowerCase();
          truthy = op === '<>' ? ls !== rs : ls === rs;
        }
      }
      const branch = truthy ? args[1] : args[2] ?? 'FALSE';
      return evaluateExpression(branch, grid, visiting);
    }
    if (fnName === 'VLOOKUP' && args.length >= 3) {
      const lookupVal = evaluateExpression(args[0], grid, visiting);
      const [startRaw, endRaw] = args[1].split(':');
      const start = parseCellAddress(startRaw ?? '');
      const end = parseCellAddress(endRaw ?? '');
      const colIdx = Number(evaluateExpression(args[2], grid, visiting));
      if (!start || !end || Number.isNaN(colIdx) || colIdx < 1) return '#VALUE!';
      const r1 = Math.min(start.row, end.row);
      const r2 = Math.max(start.row, end.row);
      const targetColNum = colIndex(start.col) + colIdx - 1;
      if (targetColNum > colIndex(end.col)) return '#REF!';
      const targetColLetter = String.fromCharCode(65 + targetColNum);
      for (let r = r1; r <= r2; r++) {
        const candidate = evaluateCellValue(`${start.col}${r}`, grid, visiting);
        if (String(candidate).toLowerCase() === String(lookupVal).toLowerCase()) {
          return evaluateCellValue(`${targetColLetter}${r}`, grid, visiting);
        }
      }
      return '#N/A';
    }
    return '#NAME?';
  }

  // Single cell ref
  if (parseCellAddress(clean)) {
    return evaluateCellValue(clean, grid, visiting);
  }

  // Numeric literal
  if (clean !== '' && !Number.isNaN(Number(clean))) {
    return Number(clean);
  }

  // Safe arithmetic (+ - * / on cell refs & numbers)
  const replaced = clean.replace(/\$?[A-E]\$?[1-8]/gi, (ref) => {
    const val = evaluateCellValue(ref, grid, visiting);
    return typeof val === 'number' ? String(val) : 'NaN';
  });

  if (/^[0-9+\-*/().\s]+$/.test(replaced)) {
    try {
      const fn = new Function(`"use strict"; return (${replaced});`);
      const out = fn();
      if (typeof out === 'number' && Number.isFinite(out)) return out;
      if (out === Infinity || out === -Infinity) return '#DIV/0!';
      return '#VALUE!';
    } catch {
      return '#ERROR!';
    }
  }

  return '#NAME?';
}

export function ExcelPlaygroundView({
  studentUid = null,
  onAwardXp,
  onActiveLabChange,
}: ExcelPlaygroundViewProps) {
  const scopeKey = studentUid || 'guest';

  const [grid, setGrid] = useState<Record<string, string>>(INITIAL_GRID);
  const [selectedCell, setSelectedCell] = useState<string>('E8');
  const [activeChallengeIdx, setActiveChallengeIdx] = useState<number>(0);
  const [passedIds, setPassedIds] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem(`${STORAGE_PREFIX}${scopeKey}`);
      return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);
  const [licenseOpen, setLicenseOpen] = useState(false);

  const activeChallenge = EXCEL_CHALLENGES[activeChallengeIdx] ?? EXCEL_CHALLENGES[0];

  useEffect(() => {
    onActiveLabChange?.(`Excel Lab · Challenge ${activeChallenge.number}: ${activeChallenge.title}`);
  }, [activeChallenge.number, activeChallenge.title, onActiveLabChange]);

  const evaluatedGrid = useMemo(() => {
    const out: Record<string, string | number> = {};
    for (const r of ROWS) {
      for (const c of COLS) {
        const key = `${c}${r}`;
        out[key] = evaluateCellValue(key, grid, new Set());
      }
    }
    return out;
  }, [grid]);

  const completedCount = useMemo(
    () => EXCEL_CHALLENGES.filter((c) => Boolean(passedIds[c.id])).length,
    [passedIds]
  );

  const formatDisplay = (val: string | number): string => {
    if (typeof val === 'number') {
      return val.toLocaleString();
    }
    return val;
  };

  const handleCheckChallenge = () => {
    const raw = grid[activeChallenge.targetCell] ?? '';
    const evaluated = evaluatedGrid[activeChallenge.targetCell] ?? '';
    const ok = activeChallenge.validate(evaluated, raw);

    if (ok) {
      playTone('success', false);
      const alreadyPassed = Boolean(passedIds[activeChallenge.id]);
      if (!alreadyPassed) {
        const next = { ...passedIds, [activeChallenge.id]: true };
        setPassedIds(next);
        try {
          localStorage.setItem(`${STORAGE_PREFIX}${scopeKey}`, JSON.stringify(next));
        } catch {
          // Ignore
        }
        onAwardXp(25);
      }
      setFeedback({
        ok: true,
        msg: alreadyPassed
          ? `Spot on! Formula \`${raw}\` evaluates cleanly to ${formatDisplay(evaluated)}.`
          : `Challenge ${activeChallenge.number} solved! +25 XP earned (${formatDisplay(evaluated)}).`,
      });
    } else {
      playTone('error', false);
      setFeedback({
        ok: false,
        msg: `Cell ${activeChallenge.targetCell} currently evaluates to "${formatDisplay(
          evaluated
        )}". Hint: ${activeChallenge.hint}`,
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="rounded-2xl border-2 border-emerald-500/35 bg-emerald-500/8 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-bold text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5">
              <Table2 className="w-4 h-4" />
              Interactive Excel Formula &amp; Spreadsheet Lab
            </span>
            <span className="text-slate-400">·</span>
            <button
              type="button"
              onClick={() => setLicenseOpen(true)}
              className="font-semibold text-emerald-700 dark:text-emerald-300 hover:underline inline-flex items-center gap-1"
            >
              <Scale className="w-3.5 h-3.5" />
              <span>MIT Open-Source Credit</span>
            </button>
          </div>
          <h3 className="text-lg sm:text-xl font-extrabold font-display">
            Type real Excel formulas in the Formula Bar and grade 6 live analytics challenges
          </h3>
        </div>

        <div className="flex items-center gap-4 shrink-0 border border-emerald-500/30 bg-white dark:bg-[#080D0B] rounded-xl px-4 py-2.5">
          <div>
            <p className="text-[11px] font-semibold text-slate-500">Challenges Cleared</p>
            <p className="text-base font-extrabold font-display tabular-nums text-emerald-600 dark:text-emerald-400">
              {completedCount} / {EXCEL_CHALLENGES.length}
            </p>
          </div>
          <Trophy className="w-5 h-5 text-amber-500" />
        </div>
      </div>

      {/* Interactive Spreadsheet + Challenge Side-by-Side */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Live Formula Bar + Editable Grid */}
        <div className="lg:col-span-7 rounded-2xl border-2 border-slate-200 dark:border-slate-800 bg-white dark:bg-[#080D0B] overflow-hidden flex flex-col">
          {/* Formula Bar */}
          <div className="p-3 sm:p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0B110F] flex flex-wrap items-center gap-2">
            <span className="min-w-12 px-2.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#050807] font-mono text-xs font-extrabold text-center text-emerald-700 dark:text-emerald-300">
              {selectedCell}
            </span>
            <span className="font-mono text-xs font-bold text-slate-400 px-1">fx</span>
            <input
              type="text"
              value={grid[selectedCell] ?? ''}
              onChange={(e) => {
                setGrid((prev) => ({ ...prev, [selectedCell]: e.target.value }));
                setFeedback(null);
              }}
              aria-label={`Formula bar for cell ${selectedCell}`}
              placeholder="Enter number, text, or =FORMULA(...)"
              className="flex-1 min-w-[200px] min-h-10 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#050807] font-mono text-xs sm:text-sm focus:outline-none focus:border-emerald-500"
            />
            <button
              type="button"
              onClick={() => {
                setGrid(INITIAL_GRID);
                setFeedback(null);
              }}
              className="min-h-10 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-bold hover:border-emerald-500 inline-flex items-center gap-1"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Sheet</span>
            </button>
          </div>

          {/* Grid Table */}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-xs">
              <thead>
                <tr className="bg-slate-100 dark:bg-[#0D1613] text-slate-500">
                  <th className="w-9 border border-slate-200 dark:border-slate-800 py-2 font-mono text-center">
                    #
                  </th>
                  {COLS.map((c) => (
                    <th
                      key={c}
                      className="border border-slate-200 dark:border-slate-800 py-2 px-2.5 font-mono font-bold text-center"
                    >
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ROWS.map((r) => (
                  <tr key={r} className={r === 1 ? 'font-bold bg-slate-50/80 dark:bg-[#0A120F]' : ''}>
                    <td className="border border-slate-200 dark:border-slate-800 py-2 text-center font-mono text-slate-400 bg-slate-100/70 dark:bg-[#0D1613]">
                      {r}
                    </td>
                    {COLS.map((c) => {
                      const addr = `${c}${r}`;
                      const isSelected = selectedCell === addr;
                      const isTarget = addr === activeChallenge.targetCell;
                      const val = evaluatedGrid[addr] ?? '';
                      const isFormula = (grid[addr] ?? '').trim().startsWith('=');
                      const isError = typeof val === 'string' && val.startsWith('#');
                      const isNumeric = typeof val === 'number';
                      return (
                        <td
                          key={addr}
                          onClick={() => setSelectedCell(addr)}
                          className={`border px-2.5 py-2 cursor-pointer transition-colors min-w-[96px] ${
                            isSelected
                              ? 'border-emerald-500 bg-emerald-500/15 ring-2 ring-inset ring-emerald-500'
                              : isTarget
                              ? 'border-amber-400 bg-amber-500/10'
                              : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-[#0F1A16]'
                          } ${isNumeric ? 'text-right font-mono tabular-nums' : 'text-left'} ${
                            isError
                              ? 'text-red-600 dark:text-red-400 font-bold'
                              : isFormula
                              ? 'text-emerald-700 dark:text-emerald-300 font-semibold'
                              : ''
                          }`}
                        >
                          {formatDisplay(val)}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-3 bg-slate-50 dark:bg-[#0B110F] border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-1.5 text-[11px] text-slate-600 dark:text-slate-400">
            <span className="font-bold">Supported live functions:</span>
            {['=SUM()', '=AVERAGE()', '=MIN()', '=MAX()', '=COUNTIF()', '=SUMIF()', '=IF()', '=VLOOKUP()'].map(
              (fn) => (
                <code
                  key={fn}
                  className="px-1.5 py-0.5 rounded bg-white dark:bg-[#050807] border border-slate-200 dark:border-slate-800 font-mono"
                >
                  {fn}
                </code>
              )
            )}
          </div>
        </div>

        {/* Right: Challenge Selector & Grader */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-2xl border-2 border-slate-200 dark:border-slate-800 bg-white dark:bg-[#080D0B] p-4 sm:p-5 space-y-4">
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
              {EXCEL_CHALLENGES.map((ch, idx) => {
                const passed = Boolean(passedIds[ch.id]);
                const active = idx === activeChallengeIdx;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => {
                      setActiveChallengeIdx(idx);
                      setSelectedCell(ch.targetCell);
                      setFeedback(null);
                    }}
                    className={`min-h-10 rounded-xl border text-xs font-extrabold flex items-center justify-center gap-1 transition-colors ${
                      active
                        ? 'border-emerald-500 bg-emerald-500 text-slate-950'
                        : passed
                        ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                        : 'border-slate-200 dark:border-slate-800 hover:border-emerald-500/60'
                    }`}
                  >
                    {passed ? (
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    ) : (
                      <CircleDashed className="w-3.5 h-3.5 shrink-0" />
                    )}
                    <span>#{ch.number}</span>
                  </button>
                );
              })}
            </div>

            <div className="space-y-2">
              <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                Challenge {activeChallenge.number} of {EXCEL_CHALLENGES.length} · Target Cell{' '}
                {activeChallenge.targetCell}
              </p>
              <h4 className="text-lg font-extrabold font-display">{activeChallenge.title}</h4>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                <RichInlineText text={activeChallenge.prompt} />
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0B110F] p-3 space-y-1.5">
              <p className="text-[11px] font-bold text-slate-500">
                Live Formula in {activeChallenge.targetCell}:
              </p>
              <code className="block font-mono text-xs sm:text-sm font-bold text-emerald-700 dark:text-emerald-300">
                {grid[activeChallenge.targetCell] || '(empty)'}
              </code>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Evaluated Output:{' '}
                <strong className="font-mono text-slate-900 dark:text-white">
                  {formatDisplay(evaluatedGrid[activeChallenge.targetCell] ?? '')}
                </strong>
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleCheckChallenge}
                className="flex-1 min-h-11 px-4 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-extrabold text-xs sm:text-sm hover:bg-emerald-400 transition-colors flex items-center justify-center gap-1.5"
              >
                <Sparkles className="w-4 h-4" />
                <span>Check {activeChallenge.targetCell} Formula</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedCell(activeChallenge.targetCell);
                  setGrid((prev) => ({
                    ...prev,
                    [activeChallenge.targetCell]: activeChallenge.sampleFormula,
                  }));
                  setFeedback(null);
                }}
                className="min-h-11 px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold hover:border-emerald-500 transition-colors"
              >
                Try Hint Formula
              </button>
            </div>

            {feedback && (
              <div
                className={`rounded-xl border p-3.5 text-xs flex items-start gap-2.5 ${
                  feedback.ok
                    ? 'border-emerald-500/50 bg-emerald-500/12 text-emerald-900 dark:text-emerald-200'
                    : 'border-red-500/45 bg-red-500/10 text-red-900 dark:text-red-200'
                }`}
              >
                {feedback.ok ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
                )}
                <span>
                  <RichInlineText text={feedback.msg} inheritBoldColor />
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* MIT Open Source Attribution Modal */}
      {licenseOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Open Source Excel License Attribution"
        >
          <div className="max-w-lg w-full rounded-2xl border-2 border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B110F] p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h4 className="text-base font-extrabold font-display">
                MIT Open-Source Curriculum Notice
              </h4>
              <button
                type="button"
                onClick={() => setLicenseOpen(false)}
                className="min-h-9 min-w-9 rounded-lg flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-900"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              This dedicated Excel Mastery &amp; Data Analytics course adapts the curriculum scope from{' '}
              <strong>PacktPublishing/Microsoft-Excel-2021-365---Beginner-to-Advanced</strong>, published openly under the{' '}
              <strong>MIT License</strong>.
            </p>
            <a
              href="https://github.com/PacktPublishing/Microsoft-Excel-2021-365---Beginner-to-Advanced"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
            >
              <span>View Upstream MIT Repository</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
