import { jsPDF } from 'jspdf';
import type {
  CourseCatalogItem,
  CourseTestBestScores,
  TestAttemptRecord,
} from '../types/academy';

export interface CertificateModuleBreakdown {
  moduleId: string;
  romanNumeral: string;
  moduleTitle: string;
  bestScorePct: number | null;
  passed: boolean;
}

export interface CourseCertificateRecord {
  courseId: CourseCatalogItem['id'];
  courseCode: string;
  courseTitle: string;
  trackLabel: string;
  studentName: string;
  studentUsername: string;
  studentEmail: string;
  modulesPassed: number;
  totalModules: number;
  averageScorePct: number;
  completionDate: string;
  certificateId: string;
  earned: boolean;
  moduleBreakdown: CertificateModuleBreakdown[];
}

function toMillisSafe(value: unknown): number {
  if (!value) return 0;
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (value instanceof Date) return value.getTime();
  if (typeof value === 'string') {
    const parsed = Date.parse(value);
    return Number.isFinite(parsed) ? parsed : 0;
  }
  if (typeof value === 'object') {
    const obj = value as { toMillis?: () => number; seconds?: number };
    if (typeof obj.toMillis === 'function') return obj.toMillis();
    if (typeof obj.seconds === 'number') return obj.seconds * 1000;
  }
  return 0;
}

function formatCertificateDate(ms: number): string {
  const date = ms > 0 ? new Date(ms) : new Date();
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}

function shortHashCode(input: string): string {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(36).toUpperCase().padStart(6, '0').slice(0, 6);
}

export function buildCertificateId(
  courseCode: string,
  studentUid: string | null | undefined,
  studentEmail: string,
  completionDate: string
): string {
  const codeNum = courseCode.replace(/[^0-9]/g, '') || '01';
  const year = new Date().getFullYear();
  const seed = `${courseCode}|${studentUid || studentEmail || 'student'}|${completionDate}`;
  return `IDA-C${codeNum.padStart(2, '0')}-${year}-${shortHashCode(seed)}`;
}

export function getBestPctForModule(
  moduleId: string,
  attempts: TestAttemptRecord[],
  bestScores: CourseTestBestScores
): { bestPct: number | null; passed: boolean; latestPassMs: number } {
  const modAttempts = attempts.filter((a) => a.moduleId === moduleId);
  const candidates: number[] = [];

  for (const a of modAttempts) {
    if (typeof a.percentage === 'number' && Number.isFinite(a.percentage)) {
      candidates.push(a.percentage);
    }
  }

  for (const key of [
    `${moduleId}:setA`,
    `${moduleId}:setB`,
    `${moduleId}_setA`,
    `${moduleId}_setB`,
  ]) {
    const entry = bestScores[key];
    if (entry && entry.total > 0) {
      candidates.push(Math.round((entry.bestScore / entry.total) * 100));
    }
  }

  const bestPct = candidates.length > 0 ? Math.max(...candidates) : null;
  const passed =
    modAttempts.some((a) => a.passed || a.percentage >= 70) ||
    (bestPct !== null && bestPct >= 70);

  let latestPassMs = 0;
  for (const a of modAttempts) {
    if (a.passed || a.percentage >= 70) {
      const ms = toMillisSafe(a.submittedAt);
      if (ms > latestPassMs) latestPassMs = ms;
    }
  }

  return { bestPct, passed, latestPassMs };
}

export interface ComputeCertificatesInput {
  courses: CourseCatalogItem[];
  attempts: TestAttemptRecord[];
  bestScores: CourseTestBestScores;
  studentUid?: string | null;
  studentName: string;
  studentUsername: string;
  studentEmail: string;
}

export function computeCourseCertificates(
  input: ComputeCertificatesInput
): CourseCertificateRecord[] {
  const safeName =
    input.studentName.trim() ||
    (input.studentUsername ? `@${input.studentUsername}` : '') ||
    input.studentEmail.split('@')[0] ||
    'Academy Student';

  return input.courses.map((course) => {
    const moduleBreakdown: CertificateModuleBreakdown[] = [];
    let modulesPassed = 0;
    let latestCompletionMs = 0;
    const passedScores: number[] = [];

    for (const mod of course.modules) {
      const { bestPct, passed, latestPassMs } = getBestPctForModule(
        mod.id,
        input.attempts,
        input.bestScores
      );
      if (passed) {
        modulesPassed += 1;
        if (bestPct !== null) passedScores.push(bestPct);
        if (latestPassMs > latestCompletionMs) {
          latestCompletionMs = latestPassMs;
        }
      }
      moduleBreakdown.push({
        moduleId: mod.id,
        romanNumeral: mod.romanNumeral,
        moduleTitle: mod.title,
        bestScorePct: bestPct,
        passed,
      });
    }

    const totalModules = course.modules.length;
    const earned = totalModules > 0 && modulesPassed === totalModules;
    const averageScorePct =
      passedScores.length > 0
        ? Math.round(
            passedScores.reduce((sum, score) => sum + score, 0) / passedScores.length
          )
        : 0;
    const completionDate = formatCertificateDate(latestCompletionMs || Date.now());
    const certificateId = buildCertificateId(
      course.code,
      input.studentUid,
      input.studentEmail,
      completionDate
    );

    return {
      courseId: course.id,
      courseCode: course.code,
      courseTitle: course.title,
      trackLabel: course.trackLabel,
      studentName: safeName,
      studentUsername: input.studentUsername.trim(),
      studentEmail: input.studentEmail.trim(),
      modulesPassed,
      totalModules,
      averageScorePct,
      completionDate,
      certificateId,
      earned,
      moduleBreakdown,
    };
  });
}

function drawIntechBadge(doc: jsPDF, x: number, y: number, size: number) {
  // Light Intech green rounded badge matching header/footer emblem
  doc.setFillColor(232, 245, 233); // #E8F5E9
  doc.setDrawColor(102, 187, 106); // #66BB6A
  doc.setLineWidth(1.8);
  doc.roundedRect(x, y, size, size, 6, 6, 'FD');

  doc.setDrawColor(67, 160, 71); // #43A047 light Intech green
  doc.setLineWidth(2.4);
  const s = size / 28;
  // Left bar
  doc.line(x + 9 * s, y + 18.5 * s, x + 9 * s, y + 9.5 * s);
  // Center bar
  doc.line(x + 14 * s, y + 18.5 * s, x + 14 * s, y + 12.5 * s);
  // Right peak
  doc.line(x + 19 * s, y + 18.5 * s, x + 19 * s, y + 9.5 * s);
  doc.line(x + 19 * s, y + 9.5 * s, x + 14 * s, y + 13.5 * s);
}

function drawCornerAccent(
  doc: jsPDF,
  x: number,
  y: number,
  dx: number,
  dy: number
) {
  doc.setDrawColor(67, 160, 71); // #43A047 Intech bright green
  doc.setLineWidth(2);
  doc.line(x, y, x + dx * 22, y);
  doc.line(x, y, x, y + dy * 22);
}

export async function downloadCourseCertificatePdf(
  cert: CourseCertificateRecord
): Promise<void> {
  // Landscape A4: 841.89 x 595.28 pt
  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'pt',
    format: 'a4',
    compress: true,
  });

  const W = doc.internal.pageSize.getWidth();
  const H = doc.internal.pageSize.getHeight();
  const cx = W / 2;

  // Clean crisp Intech tint background (#FAFDFA)
  doc.setFillColor(250, 253, 250);
  doc.rect(0, 0, W, H, 'F');

  // Subtle top/bottom Intech light green decorative bands (#E0F2E2)
  doc.setFillColor(224, 242, 226);
  doc.rect(24, 24, W - 48, 12, 'F');
  doc.rect(24, H - 36, W - 48, 12, 'F');

  // Outer Intech green frame (#2E7D32) & inner light green border (#81C784)
  doc.setDrawColor(46, 125, 50);
  doc.setLineWidth(3);
  doc.rect(24, 24, W - 48, H - 48);

  doc.setDrawColor(129, 199, 132);
  doc.setLineWidth(1.2);
  doc.rect(34, 34, W - 68, H - 68);

  // Corner green brackets inside frame
  drawCornerAccent(doc, 42, 42, 1, 1);
  drawCornerAccent(doc, W - 42, 42, -1, 1);
  drawCornerAccent(doc, 42, H - 42, 1, -1);
  drawCornerAccent(doc, W - 42, H - 42, -1, -1);

  // Top Header Row: Brand Emblem + Academy Info (Left) & Credential ID (Right)
  drawIntechBadge(doc, 64, 58, 36);

  doc.setTextColor(67, 160, 71); // Light Intech green #43A047
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.text('INTECH DIGITAL ACADEMY', 112, 74);

  doc.setTextColor(75, 102, 80); // #4B6650
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.text('Jos, Plateau State & Lagos, Nigeria  |  Practical Digital Skills Training', 112, 90);

  doc.setTextColor(27, 94, 32); // #1B5E20
  doc.setFont('courier', 'bold');
  doc.setFontSize(9.5);
  doc.text(`CERT ID: ${cert.certificateId}`, W - 64, 73, { align: 'right' });

  doc.setTextColor(46, 125, 50); // #2E7D32
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.text('VERIFIED COURSE COMPLETION', W - 64, 88, { align: 'right' });

  // Horizontal subtle rule under header
  doc.setDrawColor(200, 230, 201); // #C8E6C9
  doc.setLineWidth(1);
  doc.line(64, 112, W - 64, 112);

  // Main Certificate Title
  doc.setTextColor(27, 94, 32); // #1B5E20
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(29);
  doc.text('CERTIFICATE OF COMPLETION', cx, 162, { align: 'center' });

  // Intech accent bar below title
  doc.setDrawColor(67, 160, 71);
  doc.setLineWidth(2.2);
  doc.line(cx - 85, 176, cx + 85, 176);

  // Presentation lead-in
  doc.setTextColor(75, 102, 80);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(12);
  doc.text('This is proudly awarded to', cx, 208, { align: 'center' });

  // Student Name (auto-fit font size cleanly)
  const displayName = cert.studentName.trim() || 'Academy Student';
  let nameFontSize = 34;
  doc.setFont('times', 'bolditalic');
  doc.setFontSize(nameFontSize);
  while (doc.getTextWidth(displayName) > W - 180 && nameFontSize > 20) {
    nameFontSize -= 2;
    doc.setFontSize(nameFontSize);
  }
  doc.setTextColor(19, 42, 22); // #132A16
  doc.text(displayName, cx, 252, { align: 'center' });

  // Name underline rule
  const nameLineHalf = Math.min(220, Math.max(130, doc.getTextWidth(displayName) / 2 + 24));
  doc.setDrawColor(129, 199, 132);
  doc.setLineWidth(1);
  doc.line(cx - nameLineHalf, 264, cx + nameLineHalf, 264);

  if (cert.studentUsername) {
    doc.setTextColor(46, 125, 50);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.text(`@${cert.studentUsername}`, cx, 281, { align: 'center' });
  }

  // Body description
  doc.setTextColor(75, 102, 80);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11.5);
  doc.text(
    'for successfully completing all practical modules and passing graded assessments (70%+ mastery) in',
    cx,
    cert.studentUsername ? 306 : 296,
    { align: 'center' }
  );

  // Course Highlight Panel
  const boxY = cert.studentUsername ? 324 : 316;
  const boxW = W - 180;
  const boxX = (W - boxW) / 2;
  const boxH = 92;

  doc.setFillColor(241, 248, 242); // #F1F8F2
  doc.setDrawColor(165, 214, 167); // #A5D6A7
  doc.setLineWidth(1.2);
  doc.roundedRect(boxX, boxY, boxW, boxH, 8, 8, 'FD');

  doc.setTextColor(46, 125, 50); // #2E7D32
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text(`${cert.courseCode}  •  ${cert.trackLabel.toUpperCase()}`, cx, boxY + 24, {
    align: 'center',
  });

  doc.setTextColor(19, 42, 22);
  doc.setFont('helvetica', 'bold');
  const wrappedTitle = doc.splitTextToSize(cert.courseTitle, boxW - 48) as string[];
  const titleLines = wrappedTitle.slice(0, 2);
  doc.setFontSize(titleLines.length > 1 ? 15 : 18);
  titleLines.forEach((line, idx) => {
    doc.text(line, cx, boxY + (titleLines.length > 1 ? 45 + idx * 18 : 50), {
      align: 'center',
    });
  });

  doc.setTextColor(75, 102, 80);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  const statsText = `${cert.modulesPassed} of ${cert.totalModules} Modules Passed   •   Average Score: ${cert.averageScorePct}%   •   Practical Hands-On Track`;
  doc.text(statsText, cx, boxY + 78, { align: 'center' });

  // Footer Signatures & Official Academy Seal
  const sigY = H - 96;

  // Left Signatory
  doc.setDrawColor(46, 125, 50);
  doc.setLineWidth(1);
  doc.line(82, sigY, 272, sigY);
  doc.setTextColor(19, 42, 22);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.text('Lead Instructor', 177, sigY + 16, { align: 'center' });
  doc.setTextColor(75, 102, 80);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.text('Intech Digital Academy Curriculum', 177, sigY + 30, { align: 'center' });

  // Center Official Academy Seal
  const sealY = sigY - 12;
  doc.setFillColor(232, 245, 233);
  doc.setDrawColor(46, 125, 50);
  doc.setLineWidth(2);
  doc.circle(cx, sealY, 34, 'FD');
  doc.setDrawColor(67, 160, 71);
  doc.setLineWidth(1.2);
  doc.circle(cx, sealY, 28, 'S');
  doc.setTextColor(27, 94, 32);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.text('INTECH', cx, sealY - 8, { align: 'center' });
  doc.setTextColor(67, 160, 71);
  doc.setFontSize(8.5);
  doc.text('CERTIFIED', cx, sealY + 3, { align: 'center' });
  doc.setTextColor(46, 125, 50);
  doc.setFontSize(7);
  doc.text('JOS & LAGOS', cx, sealY + 14, { align: 'center' });

  // Right Date & Registry
  doc.setDrawColor(46, 125, 50);
  doc.setLineWidth(1);
  doc.line(W - 272, sigY, W - 82, sigY);
  doc.setTextColor(19, 42, 22);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.text(cert.completionDate, W - 177, sigY - 8, { align: 'center' });
  doc.text('Date Issued & Academic Registry', W - 177, sigY + 16, { align: 'center' });
  doc.setTextColor(92, 107, 99);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.text('intech.org.ng  •  Digital Career Track', W - 177, sigY + 30, { align: 'center' });

  const safeCourse = cert.courseCode.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const safeStudent = cert.studentName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'student';

  doc.save(`intech-certificate-${safeCourse}-${safeStudent}.pdf`);
}
