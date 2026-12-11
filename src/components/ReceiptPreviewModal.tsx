import { useState } from 'react';
import { CheckCircle2, Download, Printer, X } from 'lucide-react';
import { formatNaira } from '../lib/studentTracking';
import {
  downloadPrintableReceiptPng,
  type PrintableReceiptData,
} from '../lib/receiptGenerator';

interface ReceiptPreviewModalProps {
  receipt: PrintableReceiptData;
  onClose: () => void;
}

export function ReceiptPreviewModal({ receipt, onClose }: ReceiptPreviewModalProps) {
  const [downloading, setDownloading] = useState(false);

  const initials =
    receipt.studentName
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase() ?? '')
      .join('') || 'ST';

  const handleDownload = async () => {
    setDownloading(true);
    try {
      await downloadPrintableReceiptPng(receipt);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={`Printable Receipt ${receipt.receiptNumber}`}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl rounded-2xl border border-slate-200 dark:border-slate-800 bg-white text-slate-900 shadow-2xl overflow-hidden"
      >
        {/* Modal Toolbar (hidden during print) */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-slate-200 bg-slate-50">
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-700">
            <CheckCircle2 className="w-4 h-4" />
            <span>Official Processed Receipt · {receipt.receiptNumber || 'Verified'}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="min-h-9 px-3.5 py-1.5 rounded-lg border border-slate-300 bg-white text-slate-800 text-xs font-bold hover:border-emerald-500 transition-colors inline-flex items-center gap-1.5"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Receipt</span>
            </button>
            <button
              type="button"
              disabled={downloading}
              onClick={() => void handleDownload()}
              className="min-h-9 px-3.5 py-1.5 rounded-lg bg-emerald-500 text-slate-950 text-xs font-bold hover:bg-emerald-400 transition-colors inline-flex items-center gap-1.5 disabled:opacity-60"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{downloading ? 'Preparing...' : 'Download PNG'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close receipt preview"
              className="min-h-9 min-w-9 rounded-lg border border-slate-300 bg-white flex items-center justify-center text-slate-600 hover:text-slate-900"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable Official Receipt Sheet */}
        <div id="printable-receipt-sheet" className="p-6 sm:p-8 space-y-6 bg-white text-slate-900">
          {/* Header Banner */}
          <div className="rounded-xl bg-emerald-950 text-white p-5 sm:p-6 flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1">
              <p className="text-[11px] font-bold tracking-wider uppercase text-emerald-300">
                Official Tuition &amp; Payment Receipt
              </p>
              <h2 className="text-xl sm:text-2xl font-extrabold font-display">
                Intech Digital Academy
              </h2>
              <p className="text-xs text-emerald-100/80">
                Practical Computer, Web Engineering &amp; AI Studio Training
              </p>
            </div>
            <div className="px-3.5 py-1.5 rounded-lg bg-emerald-400 text-slate-950 text-xs font-extrabold tracking-wide uppercase">
              Paid &amp; Processed
            </div>
          </div>

          {/* Receipt Metadata Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-b border-slate-200 pb-5 text-xs">
            <div>
              <p className="font-bold text-slate-500 uppercase tracking-wider text-[10px]">
                Receipt Number
              </p>
              <p className="font-mono font-bold text-sm mt-1">
                {receipt.receiptNumber || 'IDA-PROCESSED'}
              </p>
            </div>
            <div>
              <p className="font-bold text-slate-500 uppercase tracking-wider text-[10px]">
                Payment Date
              </p>
              <p className="font-bold text-sm mt-1 tabular-nums">
                {receipt.paymentDate || new Date().toISOString().slice(0, 10)}
              </p>
            </div>
            <div>
              <p className="font-bold text-slate-500 uppercase tracking-wider text-[10px]">
                Payment Method
              </p>
              <p className="font-bold text-sm mt-1">
                {receipt.paymentMethod || 'Bank Transfer'}
              </p>
            </div>
          </div>

          {/* Student Details + Passport Photo */}
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-xl border border-emerald-500/40 bg-emerald-50 overflow-hidden shrink-0 flex items-center justify-center">
              {receipt.passportPhotoUrl ? (
                <img
                  src={receipt.passportPhotoUrl}
                  alt={receipt.studentName}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-base font-extrabold font-display text-emerald-700">
                  {initials}
                </span>
              )}
            </div>
            <div className="min-w-0 space-y-0.5">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Received From
              </p>
              <p className="text-lg font-extrabold font-display truncate">
                {receipt.studentName}
              </p>
              <p className="text-xs text-slate-600 truncate">
                {[
                  receipt.studentUsername ? `@${receipt.studentUsername}` : '',
                  receipt.studentEmail,
                  receipt.phone,
                ]
                  .filter(Boolean)
                  .join(' · ')}
              </p>
              {receipt.studyDuration && (
                <p className="text-xs font-semibold text-emerald-700">
                  Study Duration: {receipt.studyDuration}
                </p>
              )}
            </div>
          </div>

          {/* Amount Paid Box */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-4">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Program / Course Paid For
              </p>
              <p className="text-sm sm:text-base font-bold text-slate-900 mt-1">
                {receipt.paymentCourse || 'Digital Skills Training Program'}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-200 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Amount Paid (NGN)
                </p>
                <p className="text-xs text-emerald-700 font-semibold mt-0.5">
                  Processed &amp; verified by Academy Admin
                </p>
              </div>
              <p className="text-3xl font-extrabold font-display text-emerald-800 tabular-nums">
                {formatNaira(receipt.amountPaidNaira)}
              </p>
            </div>
          </div>

          {/* Official Notes */}
          <div className="space-y-1 text-xs">
            <p className="font-bold text-slate-500 uppercase tracking-wider text-[10px]">
              Remarks / Payment Note
            </p>
            <p className="text-slate-700 leading-relaxed">
              {receipt.receiptNote ||
                'Official tuition payment recorded and verified by Intech Digital Academy administration.'}
            </p>
          </div>

          {/* Signature Footer */}
          <div className="pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
            <div>
              <p className="font-bold text-slate-800">Authorized Academy Administrator</p>
              <p>Intech Digital Academy · Lagos &amp; Worldwide</p>
            </div>
            <div className="text-right font-mono">
              <p className="font-bold text-emerald-700">
                REF: {receipt.receiptNumber || 'VERIFIED'}
              </p>
              <p className="font-sans text-[11px]">Official computer-generated receipt</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
