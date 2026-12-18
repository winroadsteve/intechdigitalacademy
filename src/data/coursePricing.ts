import type {
  CourseId,
  CoursePricingRuntimeItem,
  PaymentPlan,
  StudyMode,
} from '../types/academy.js';

export interface CoursePricingItem {
  courseId: CourseId;
  code: string;
  shortTitle: string;
  fullTitle: string;
  fullTuitionNaira: number;
  depositPct: 50;
  durationLabel: string;
  highlights: string[];
  isFree?: boolean;
}

export const COURSE_PRICING: Record<CourseId, CoursePricingItem> = {
  course01: {
    courseId: 'course01',
    code: 'COURSE 01',
    shortTitle: 'Computers & Digital Foundations',
    fullTitle: 'Computers & Digital Foundations (Hardware, OS & Safe Browsing)',
    fullTuitionNaira: 35000,
    depositPct: 50,
    durationLabel: '4 Weeks',
    highlights: [
      '16 interactive step-by-step computer labs',
      'Set A & Set B 50-question practice & graded tests',
      'Official PDF completion certificate & student portal access',
    ],
  },
  course05: {
    courseId: 'course05',
    code: 'COURSE 05',
    shortTitle: 'Windows OS & MS-Office Suite',
    fullTitle: 'Windows OS & MS-Office Suite (50-Slide MS Word, Excel & PowerPoint)',
    fullTuitionNaira: 45000,
    depositPct: 50,
    durationLabel: '4 Weeks',
    highlights: [
      '50 illustrated MS Word slides with visual diagrams & Instructor Notes',
      'Windows 10/11 productivity, Mail Merge & PowerPoint decks',
      'Official PDF completion certificate & graded module tests',
    ],
  },
  course06: {
    courseId: 'course06',
    code: 'COURSE 06',
    shortTitle: 'Excel Mastery & Data Analytics',
    fullTitle: 'Microsoft Excel Mastery & Data Analytics (64 Slides & Formula Lab)',
    fullTuitionNaira: 60000,
    depositPct: 50,
    durationLabel: '6 Weeks',
    highlights: [
      '64 illustrated Excel slides covering XLOOKUP, PivotTables & Power Query',
      'Live Interactive Formula Lab with graded business workbook challenges',
      'Official PDF completion certificate & instructor feedback',
    ],
  },
  course07: {
    courseId: 'course07',
    code: 'COURSE 07',
    shortTitle: 'Cybersecurity Fundamentals (Security-101)',
    fullTitle: 'Cybersecurity Fundamentals (Security-101 & Defense Lab)',
    fullTuitionNaira: 75000,
    depositPct: 50,
    durationLabel: '6 Weeks',
    highlights: [
      'Zero Trust, IAM, Network Defense, SecOps & AI Guardrails curriculum',
      '6 hands-on Cyber Defense Lab missions',
      'Official PDF completion certificate & verified exam transcript',
    ],
  },
  course08: {
    courseId: 'course08',
    code: 'COURSE 08',
    shortTitle: 'Google Ads Mastery (Incl. YouTube)',
    fullTitle: 'Google Ads Mastery (Incl. YouTube Ads · 110 Slides & 16 Projects)',
    fullTuitionNaira: 85000,
    depositPct: 50,
    durationLabel: '6 Weeks',
    highlights: [
      '110 illustrated slides with SERP, GTM/GA4 & YouTube ABCD diagrams',
      '16 interactive campaign practice projects in Ads Campaign Studio',
      'Official PDF completion certificate & media-buyer portfolio',
    ],
  },
  course09: {
    courseId: 'course09',
    code: 'COURSE 09',
    shortTitle: 'Video Editing & CapCut Edit',
    fullTitle: 'Video Editing & CapCut Edit Mastery (110 Slides & 16 Projects)',
    fullTuitionNaira: 80000,
    depositPct: 50,
    durationLabel: '6 Weeks',
    highlights: [
      '110 illustrated slides on J/L-Cuts, -14 LUFS audio & Rec.709 grading',
      '16 hands-on CapCut Video Studio commercial editing projects',
      'Official PDF completion certificate & creator deliverables',
    ],
  },
  course02: {
    courseId: 'course02',
    code: 'COURSE 02',
    shortTitle: 'Responsive Web Design (HTML5 & CSS3)',
    fullTitle: 'Responsive Web Design (HTML5 & CSS3 · 320 Slides & Coding Lab)',
    fullTuitionNaira: 75000,
    depositPct: 50,
    durationLabel: '6 Weeks',
    highlights: [
      '320 illustrated HTML5 & CSS3 slides (80 per module) with Instructor Notes',
      '20 live split-screen coding challenges + 5 capstone responsive projects',
      'Official PDF completion certificate & frontend engineering foundation',
    ],
  },
  course03: {
    courseId: 'course03',
    code: 'COURSE 03',
    shortTitle: 'JavaScript, APIs & React',
    fullTitle: 'JavaScript Programming, REST APIs, Git & React Applications',
    fullTuitionNaira: 95000,
    depositPct: 50,
    durationLabel: '8 Weeks',
    highlights: [
      'Modern ES6+ JavaScript, DOM state, async APIs & React components',
      'Set A & Set B 50-question developer assessments',
      'Official PDF completion certificate & web application portfolio',
    ],
  },
  course04: {
    courseId: 'course04',
    code: 'COURSE 04',
    shortTitle: 'AI Studio, Web & Video',
    fullTitle: 'AI Studio Prototyping, Website Launching & AI Video Creation',
    fullTuitionNaira: 70000,
    depositPct: 50,
    durationLabel: '6 Weeks',
    highlights: [
      'Structured prompting, AI prototyping & modern web publishing workflows',
      'AI video direction & creator automation playbooks',
      'Official PDF completion certificate & graded assessments',
    ],
  },
};

export const COURSE_PRICING_LIST: CoursePricingItem[] = Object.values(COURSE_PRICING);

export function buildDefaultCoursePricingMap(): Record<CourseId, CoursePricingRuntimeItem> {
  const result = {} as Record<CourseId, CoursePricingRuntimeItem>;
  for (const item of COURSE_PRICING_LIST) {
    result[item.courseId] = {
      ...item,
      defaultTuitionNaira: item.fullTuitionNaira,
      isFree: Boolean(item.isFree),
    };
  }
  return result;
}

export function getCoursePricing(courseId: string): CoursePricingItem | null {
  if (courseId in COURSE_PRICING) {
    return COURSE_PRICING[courseId as CourseId];
  }
  return null;
}

export function computeCheckoutAmountNaira(
  courseId: CourseId,
  paymentPlan: PaymentPlan = 'full',
  overrideItem?:
    | (Pick<CoursePricingRuntimeItem, 'fullTuitionNaira' | 'depositPct'> & { isFree?: boolean })
    | null
): number {
  const item = overrideItem ?? COURSE_PRICING[courseId];
  if ('isFree' in item && item.isFree) return 0;
  if (paymentPlan === 'deposit50') {
    return Math.round((item.fullTuitionNaira * item.depositPct) / 100);
  }
  return item.fullTuitionNaira;
}

export function formatStudyModeLabel(mode: StudyMode): string {
  switch (mode) {
    case 'jos':
      return 'Jos Physical Center (Plateau State)';
    case 'lagos':
      return 'Lagos Physical Center (Ikeja)';
    case 'online':
    default:
      return 'Live Online + Self-Paced Portal';
  }
}

export function formatNairaAmount(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.max(0, Math.round(amount)) : 0;
  return `₦${safe.toLocaleString('en-NG')}`;
}
