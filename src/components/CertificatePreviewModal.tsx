import { useEffect, useState } from 'react';
import { Award, CheckCircle2, Download, Printer, X } from 'lucide-react';
import {
  downloadCourseCertificatePdf,
  type CourseCertificateRecord,
} from '../lib/certificateGenerator';

interface CertificatePreviewModalProps {
  certificate: CourseCertificateRecord;
  onClose: () => void;
}

export function CertificatePreviewModal({
  certificate,
  onClose,
}: CertificatePreviewModalProps) {
  const [downloading, setDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState('');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const handleDownloadPdf = async () => {
    setDownloadError('');
    setDownloading(true);
    try {
      await downloadCourseCertificatePdf(certificate);
    } catch (err) {
      setDownloadError(
        err instanceof Error ? err.message : 'Could not generate PDF certificate.'
      );
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-start sm:items-center justify-center p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={`Course Completion Certificate ${certificate.certificateId}`}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl rounded-2xl border border-[#DFD8C8] bg-[#FCFBF7] text-[#1C2A24] shadow-2xl overflow-hidden my-auto"
      >
        {/* Modal Action Toolbar (hidden when printing) */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-[#DFD8C8] bg-[#F7F3EA]">
          <div className="flex items-center gap-2 text-xs font-bold text-[#14322A]">
            <CheckCircle2 className="w-4 h-4 text-[#4D8852]" aria-hidden="true" />
            <span>
              Official Completion Certificate &middot;{' '}
              <span className="font-mono">{certificate.certificateId}</span>
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="min-h-10 px-4 py-2 rounded-[var(--button-rounded-radius)] border border-[#DFD8C8] bg-white text-[#1C2A24] text-xs font-bold hover:border-[#346739] transition-colors inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <Printer className="w-3.5 h-3.5 text-[#346739]" aria-hidden="true" />
              <span>Print</span>
            </button>
            <button
              type="button"
              disabled={downloading}
              onClick={() => void handleDownloadPdf()}
              className="min-h-10 px-4 py-2 rounded-[var(--button-rounded-radius)] bg-[#14322A] text-white text-xs font-bold hover:bg-[#346739] transition-colors inline-flex items-center gap-1.5 disabled:opacity-60 whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{downloading ? 'Generating PDF...' : 'Download PDF'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close certificate preview"
              className="min-h-10 min-w-10 rounded-[var(--button-rounded-radius)] border border-[#DFD8C8] bg-white flex items-center justify-center text-[#5C6B63] hover:text-[#1C2A24]"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {downloadError && (
          <div
            role="alert"
            className="no-print px-5 py-2.5 bg-red-50 border-b border-red-200 text-xs font-semibold text-red-700"
          >
            {downloadError}
          </div>
        )}

        {/* Printable Certificate Paper Sheet */}
        <div
          id="printable-certificate-sheet"
          className="p-4 sm:p-8 bg-[#FCFBF7] text-[#1C2A24]"
        >
          <div className="relative border-[3px] border-[#14322A] bg-[#FCFBF7] p-1.5 sm:p-2">
            <div className="border border-[#99AD7A] px-5 sm:px-10 py-6 sm:py-9 space-y-6">
              {/* Top Header */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DFD8C8] pb-4">
                <div className="flex items-center gap-3">
                  <svg
                    width="36"
                    height="36"
                    viewBox="0 0 28 28"
                    fill="none"
                    aria-hidden="true"
                    className="shrink-0"
                  >
                    <rect
                      x="2"
                      y="2"
                      width="24"
                      height="24"
                      rx="6"
                      fill="rgba(153, 173, 122, 0.28)"
                      stroke="#88A568"
                      strokeWidth="2"
                    />
                    <path
                      d="M9 18.5V9.5M14 18.5V12.5M19 18.5V9.5L14 13.5"
                      stroke="#4D8852"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <div>
                    <p className="text-sm sm:text-base font-extrabold font-heading tracking-tight text-[#4D8852]">
                      Intech Digital Academy
                    </p>
                    <p className="text-[11px] text-[#5C6B63]">
                      Jos, Plateau State &amp; Lagos, Nigeria &middot; Practical Digital Skills
                    </p>
                  </div>
                </div>

                <div className="text-left sm:text-right">
                  <p className="text-[11px] font-mono font-bold text-[#14322A] tabular-nums">
                    CERT ID: {certificate.certificateId}
                  </p>
                  <p className="text-[11px] font-bold text-[#B45309]">
                    Verified Course Completion
                  </p>
                </div>
              </div>

              {/* Center Certificate Title & Recipient */}
              <div className="text-center space-y-4 py-1">
                <div className="space-y-2">
                  <h2 className="text-2xl sm:text-3xl font-extrabold font-heading tracking-wide text-[#14322A]">
                    CERTIFICATE OF COMPLETION
                  </h2>
                  <div className="w-32 h-0.5 bg-[#B45309] mx-auto" />
                </div>

                <p className="text-xs sm:text-sm text-[#5C6B63]">
                  This is proudly awarded to
                </p>

                <div className="space-y-1 max-w-xl mx-auto">
                  <p className="text-2xl sm:text-4xl font-extrabold font-heading italic text-[#1C2A24] border-b border-[#99AD7A] pb-2">
                    {certificate.studentName}
                  </p>
                  {certificate.studentUsername && (
                    <p className="text-xs font-bold text-[#4D8852]">
                      @{certificate.studentUsername}
                    </p>
                  )}
                </div>

                <p className="text-xs sm:text-sm text-[#5C6B63] max-w-2xl mx-auto leading-relaxed">
                  for successfully completing all practical curriculum modules and passing the graded assessments (70%+ mastery) in
                </p>

                {/* Highlighted Course Box */}
                <div className="rounded-xl bg-[#F7F3EA] border border-[#99AD7A] px-5 py-4 max-w-2xl mx-auto space-y-1.5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#346739]">
                    {certificate.courseCode} &middot; {certificate.trackLabel}
                  </p>
                  <h3 className="text-lg sm:text-xl font-extrabold font-heading text-[#14322A]">
                    {certificate.courseTitle}
                  </h3>
                  <p className="text-xs font-semibold text-[#5C6B63] tabular-nums">
                    {certificate.modulesPassed} of {certificate.totalModules} Modules Passed &middot;{' '}
                    Average Score: {certificate.averageScorePct}% &middot; Practical Hands-On Track
                  </p>
                </div>
              </div>

              {/* Bottom Signatory & Seal Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 items-end gap-6 pt-4 border-t border-[#DFD8C8] text-center">
                <div className="space-y-1 pt-4">
                  <div className="w-44 border-b border-[#14322A] mx-auto mb-1.5" />
                  <p className="text-xs font-bold text-[#1C2A24]">Lead Instructor</p>
                  <p className="text-[11px] text-[#5C6B63]">Intech Digital Academy Curriculum</p>
                </div>

                <div className="flex flex-col items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-[#E7EFEA] border-2 border-[#14322A] flex items-center justify-center p-1">
                    <div className="w-full h-full rounded-full border border-[#B45309] flex flex-col items-center justify-center leading-tight">
                      <Award className="w-4 h-4 text-[#B45309] mb-0.5" aria-hidden="true" />
                      <span className="text-[9px] font-extrabold text-[#14322A]">
                        INTECH
                      </span>
                      <span className="text-[8px] font-bold text-[#346739]">
                        VERIFIED
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-1 pt-2">
                  <p className="text-xs font-bold text-[#14322A] tabular-nums">
                    {certificate.completionDate}
                  </p>
                  <div className="w-44 border-b border-[#14322A] mx-auto mb-1.5" />
                  <p className="text-xs font-bold text-[#1C2A24]">
                    Date Issued &amp; Registry
                  </p>
                  <p className="text-[11px] text-[#5C6B63]">intech.org.ng</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
