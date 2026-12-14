import { useState } from 'react';
import { BookOpen, Download, Printer, X } from 'lucide-react';
import { COURSES_CATALOG, getCourseById } from '../data/coursesCatalog';
import {
  downloadPrintableSyllabusHtml,
  getCourseLabHighlights,
} from '../lib/syllabusGenerator';
import type { CourseCatalogItem } from '../types/academy';

interface SyllabusPreviewModalProps {
  initialCourseId: CourseCatalogItem['id'];
  allowCourseSwitch?: boolean;
  onClose: () => void;
}

export function SyllabusPreviewModal({
  initialCourseId,
  allowCourseSwitch = false,
  onClose,
}: SyllabusPreviewModalProps) {
  const [selectedCourseId, setSelectedCourseId] =
    useState<CourseCatalogItem['id']>(initialCourseId);
  const [downloadedNotice, setDownloadedNotice] = useState(false);

  const course = getCourseById(selectedCourseId);
  const highlights = getCourseLabHighlights(course.id);
  const totalCourseSlides =
    course.id === 'course02'
      ? 320
      : course.id === 'course06'
      ? 64
      : course.id === 'course05' || course.id === 'course08' || course.id === 'course09'
      ? 110
      : course.totalModules * 20;
  const lessonDepthLabel =
    course.id === 'course02'
      ? '320 Illustrated Slides (80/Mod)'
      : course.id === 'course06'
      ? '64 Illustrated Slides (16/Mod)'
      : course.id === 'course05'
      ? '50 Word + 60 Office Slides'
      : course.id === 'course08' || course.id === 'course09'
      ? '110 Illustrated Slides (22/Mod)'
      : '20 Slides / Module';

  const handleDownload = () => {
    downloadPrintableSyllabusHtml(course);
    setDownloadedNotice(true);
    setTimeout(() => setDownloadedNotice(false), 3000);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={`Printable Curriculum Syllabus for ${course.title}`}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white text-slate-900 shadow-2xl"
      >
        {/* Modal Toolbar (hidden during print) */}
        <div className="no-print sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-[#C8E6C9] bg-[#F1F8F2]">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1B5E20]">
              <BookOpen className="w-4 h-4" />
              <span>Course Curriculum Syllabus</span>
            </span>

            {allowCourseSwitch && (
              <select
                aria-label="Choose course syllabus"
                value={selectedCourseId}
                onChange={(e) =>
                  setSelectedCourseId(e.target.value as CourseCatalogItem['id'])
                }
                className="min-h-9 rounded-lg border border-slate-300 bg-white px-2.5 text-xs font-semibold text-slate-800"
              >
                {COURSES_CATALOG.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.code}: {c.shortTitle}
                  </option>
                ))}
              </select>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {downloadedNotice && (
              <span className="text-xs font-bold text-[#1B5E20]">
                Syllabus downloaded!
              </span>
            )}
            <button
              type="button"
              onClick={() => window.print()}
              className="min-h-9 px-3.5 py-1.5 rounded-lg border border-slate-300 bg-white text-slate-800 text-xs font-bold hover:border-[#2E7D32] transition-colors inline-flex items-center gap-1.5"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              onClick={handleDownload}
              className="min-h-9 px-3.5 py-1.5 rounded-lg bg-[#2E7D32] text-white text-xs font-bold hover:bg-[#1B5E20] transition-colors inline-flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Printable (.html)</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close syllabus preview"
              className="min-h-9 min-w-9 rounded-lg border border-slate-300 bg-white flex items-center justify-center text-slate-600 hover:text-slate-900"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable Syllabus Paper Sheet (always light print-ready paper) */}
        <div
          id="printable-syllabus-sheet"
          className="p-6 sm:p-10 space-y-7 bg-white text-slate-900"
        >
          {/* Academy Header */}
          <div className="border-b-4 border-[#2E7D32] pb-5 flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#2E7D32]">
                Intech Digital Academy &bull; Official Course Syllabus
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-950">
                {course.code}: {course.title}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                {course.subtitle}
              </p>
            </div>
            <div className="rounded-lg bg-[#E8F5E9] border border-[#81C784] px-4 py-2.5 text-right text-xs">
              <p className="font-bold text-[#1B5E20]">{course.trackLabel}</p>
              <p className="text-slate-700 mt-0.5">Jos, Lagos &amp; Live Online</p>
            </div>
          </div>

          {/* Summary KPI Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="rounded-lg bg-[#F1F8F2] border border-[#C8E6C9] p-3.5">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#2E7D32]">
                Curriculum Length
              </p>
              <p className="text-base font-extrabold text-slate-900 mt-0.5">
                {course.totalModules} Mod{course.totalModules > 1 ? 's' : ''} ({totalCourseSlides} Slides)
              </p>
            </div>
            <div className="rounded-lg bg-[#F1F8F2] border border-[#C8E6C9] p-3.5">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#2E7D32]">
                Lesson Format
              </p>
              <p className="text-sm sm:text-base font-extrabold text-slate-900 mt-0.5">
                {lessonDepthLabel}
              </p>
            </div>
            <div className="rounded-lg bg-[#F1F8F2] border border-[#C8E6C9] p-3.5">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#2E7D32]">
                Question Bank
              </p>
              <p className="text-base font-extrabold text-slate-900 mt-0.5 tabular-nums">
                {course.totalQuestions} Questions
              </p>
            </div>
            <div className="rounded-lg bg-[#F1F8F2] border border-[#C8E6C9] p-3.5">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#2E7D32]">
                Pass Benchmark
              </p>
              <p className="text-base font-extrabold text-slate-900 mt-0.5">
                70% Graded Score
              </p>
            </div>
          </div>

          {/* Overview & Practical Focus */}
          <div className="rounded-xl bg-[#F1F8F2]/60 border border-[#C8E6C9] p-5 space-y-2.5 text-sm">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#1B5E20]">
              Program Overview &amp; Practical Projects
            </h3>
            <p className="text-slate-700 leading-relaxed">
              <strong className="text-slate-900">Target Learners:</strong>{' '}
              {course.audienceNote}
            </p>
            <ul className="list-disc pl-5 space-y-1 text-slate-700 text-xs sm:text-sm">
              {highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
              <li>
                Includes Set A Practice (guided feedback) and Set B Graded Examination
                with score records in the Student Portal.
              </li>
            </ul>
          </div>

          {/* Module Breakdown */}
          <div className="space-y-4">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#1B5E20]">
              Module-by-Module Syllabus Breakdown
            </h3>
            {course.modules.map((mod) => {
              const modSlides =
                course.id === 'course02'
                  ? 80
                  : course.id === 'course06'
                  ? 16
                  : course.id === 'course08' || course.id === 'course09'
                  ? 22
                  : mod.id === 'course01-mod-3'
                  ? 50
                  : 20;
              return (
                <div
                  key={mod.id}
                  className="rounded-xl border border-[#C8E6C9] p-5 space-y-4 break-inside-avoid"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[#E8F5E9] pb-3">
                    <div>
                      <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#2E7D32]">
                        Module {mod.romanNumeral} &bull; {modSlides} Slides
                      </p>
                      <h4 className="text-lg font-bold font-heading text-slate-950">
                        {mod.title}
                      </h4>
                      <p className="text-xs text-slate-600">{mod.subtitle}</p>
                    </div>
                    <span className="px-2.5 py-1 rounded bg-[#E8F5E9] text-[#1B5E20] text-xs font-bold tabular-nums">
                      {mod.setA.length + mod.setB.length} Questions
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs sm:text-sm">
                    <div className="space-y-2">
                      <p className="text-xs font-extrabold uppercase tracking-wider text-[#1B5E20]">
                        Learning Objectives
                      </p>
                      <ul className="list-disc pl-4 space-y-1 text-slate-700">
                        {mod.learningObjectives.map((obj) => (
                          <li key={obj}>{obj}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-2">
                      <p className="text-xs font-extrabold uppercase tracking-wider text-[#1B5E20]">
                        Topics Covered ({mod.sections.length})
                      </p>
                      <div className="space-y-1.5">
                        {mod.sections.map((sec) => (
                          <div key={sec.code} className="text-slate-700">
                            <span className="font-mono font-bold text-[#2E7D32] mr-1.5">
                              {sec.code}
                            </span>
                            <span>{sec.title}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Syllabus Footer */}
          <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
            <span>
              Intech Digital Academy &bull; Jos (Plateau State) &amp; Lagos, Nigeria &bull;
              +234 803 555 0192
            </span>
            <span>admissions@intechdigitalacademy.ng</span>
          </div>
        </div>
      </div>
    </div>
  );
}
