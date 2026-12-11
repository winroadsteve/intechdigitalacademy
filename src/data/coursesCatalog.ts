import { COURSE_01_INFO, COURSE_01_MODULES } from './course01/course01Data';
import { COURSE_02_INFO, COURSE_02_MODULES } from './course02/course02Data';
import { COURSE_03_INFO, COURSE_03_MODULES } from './course03/course03Data';
import { COURSE_04_INFO, COURSE_04_MODULES } from './course04/course04Data';
import { COURSE_05_INFO, COURSE_05_MODULES } from './course05/msOfficeData';
import { COURSE_06_INFO, COURSE_06_MODULES } from './course06/excelMasteryData';
import { COURSE_07_INFO, COURSE_07_MODULES } from './course07/cybersecurityData';
import type { CourseCatalogItem } from '../types/academy';

export const COURSES_CATALOG: CourseCatalogItem[] = [
  {
    id: 'course01',
    code: COURSE_01_INFO.code,
    shortTitle: 'Computers & Digital Foundations',
    title: COURSE_01_INFO.title,
    subtitle: COURSE_01_INFO.subtitle,
    trackLabel: 'Track 01 · Standalone Computers',
    interestCategory: 'computers',
    audienceNote:
      'Standalone Computers track: master hardware, peripherals, ISPs, safe logins, developer tools, file systems & web browsing in 16 guided steps.',
    recommended: false,
    isBestSeller: false,
    isOpenSource: true,
    openSourceRepo: 'freeCodeCamp/freeCodeCamp (Computer Basics · BSD-3-Clause)',
    openSourceLicense: 'BSD-3-Clause',
    totalModules: COURSE_01_INFO.totalModules,
    questionsPerSet: COURSE_01_INFO.questionsPerSet,
    setsPerModule: COURSE_01_INFO.setsPerModule,
    totalQuestions: COURSE_01_INFO.totalQuestions,
    modules: COURSE_01_MODULES,
  },
  {
    id: 'course05',
    code: COURSE_05_INFO.code,
    shortTitle: 'Windows OS & MS-Office Suite',
    title: COURSE_05_INFO.title,
    subtitle: COURSE_05_INFO.subtitle,
    trackLabel: 'Best Seller · Office Productivity',
    interestCategory: 'office',
    audienceNote:
      'Workplace & administrative fluency across Windows 10/11, Microsoft Word formatting, everyday Excel basics, and confident PowerPoint presentations.',
    recommended: false,
    isBestSeller: true,
    isOpenSource: false,
    totalModules: COURSE_05_INFO.totalModules,
    questionsPerSet: COURSE_05_INFO.questionsPerSet,
    setsPerModule: COURSE_05_INFO.setsPerModule,
    totalQuestions: COURSE_05_INFO.totalQuestions,
    modules: COURSE_05_MODULES,
  },
  {
    id: 'course06',
    code: COURSE_06_INFO.code,
    shortTitle: 'Excel Mastery & Data Analytics',
    title: COURSE_06_INFO.title,
    subtitle: COURSE_06_INFO.subtitle,
    trackLabel: 'Best Seller · Open Source Excel',
    interestCategory: 'excel',
    audienceNote:
      'Standalone MIT open-source Excel track from beginner formulas to XLOOKUP, dynamic arrays, PivotTables, Power Query & live interactive spreadsheet lab.',
    recommended: false,
    isBestSeller: true,
    isOpenSource: true,
    openSourceRepo: 'PacktPublishing/Microsoft-Excel-2021-365---Beginner-to-Advanced',
    openSourceLicense: 'MIT License',
    totalModules: COURSE_06_INFO.totalModules,
    questionsPerSet: COURSE_06_INFO.questionsPerSet,
    setsPerModule: COURSE_06_INFO.setsPerModule,
    totalQuestions: COURSE_06_INFO.totalQuestions,
    modules: COURSE_06_MODULES,
  },
  {
    id: 'course07',
    code: COURSE_07_INFO.code,
    shortTitle: 'Cybersecurity Fundamentals (Security-101)',
    title: COURSE_07_INFO.title,
    subtitle: COURSE_07_INFO.subtitle,
    trackLabel: 'Best Seller · Open Source Security',
    interestCategory: 'cybersecurity',
    audienceNote:
      'Standalone CC0 1.0 Public Domain cybersecurity track covering CIA Triad, Zero Trust, IAM, Network Defense, SecOps, AppSec, Data & AI Security + live lab.',
    recommended: false,
    isBestSeller: true,
    isOpenSource: true,
    openSourceRepo: 'microsoft/Security-101',
    openSourceLicense: 'CC0 1.0 Universal',
    totalModules: COURSE_07_INFO.totalModules,
    questionsPerSet: COURSE_07_INFO.questionsPerSet,
    setsPerModule: COURSE_07_INFO.setsPerModule,
    totalQuestions: COURSE_07_INFO.totalQuestions,
    modules: COURSE_07_MODULES,
  },
  {
    id: 'course02',
    code: COURSE_02_INFO.code,
    shortTitle: 'HTML5, CSS3 & Responsive UI',
    title: COURSE_02_INFO.title,
    subtitle: COURSE_02_INFO.subtitle,
    trackLabel: 'Web Development · Part 1',
    interestCategory: 'web',
    audienceNote:
      'Design accessible, mobile-first websites with semantic HTML5, CSS Box Model, Flexbox, Grid & 20 interactive coding challenges.',
    recommended: false,
    isBestSeller: false,
    isOpenSource: true,
    openSourceRepo: 'freeCodeCamp Responsive Web Design (BSD-3-Clause)',
    openSourceLicense: 'BSD-3-Clause',
    totalModules: COURSE_02_INFO.totalModules,
    questionsPerSet: COURSE_02_INFO.questionsPerSet,
    setsPerModule: COURSE_02_INFO.setsPerModule,
    totalQuestions: COURSE_02_INFO.totalQuestions,
    modules: COURSE_02_MODULES,
  },
  {
    id: 'course03',
    code: COURSE_03_INFO.code,
    shortTitle: 'JavaScript, APIs & React',
    title: COURSE_03_INFO.title,
    subtitle: COURSE_03_INFO.subtitle,
    trackLabel: 'Web Development · Part 2',
    interestCategory: 'web',
    audienceNote:
      'Build interactive web apps with JavaScript logic, DOM events, REST APIs, Git & React.',
    recommended: false,
    isBestSeller: false,
    totalModules: COURSE_03_INFO.totalModules,
    questionsPerSet: COURSE_03_INFO.questionsPerSet,
    setsPerModule: COURSE_03_INFO.setsPerModule,
    totalQuestions: COURSE_03_INFO.totalQuestions,
    modules: COURSE_03_MODULES,
  },
  {
    id: 'course04',
    code: COURSE_04_INFO.code,
    shortTitle: 'AI Studio, Web & Video',
    title: COURSE_04_INFO.title,
    subtitle: COURSE_04_INFO.subtitle,
    trackLabel: 'AI Studio & Creator Track',
    interestCategory: 'ai',
    audienceNote:
      'Master structured prompting, Google AI Studio prototypes, AI website launching, and studio-grade video creation.',
    recommended: false,
    isBestSeller: false,
    totalModules: COURSE_04_INFO.totalModules,
    questionsPerSet: COURSE_04_INFO.questionsPerSet,
    setsPerModule: COURSE_04_INFO.setsPerModule,
    totalQuestions: COURSE_04_INFO.totalQuestions,
    modules: COURSE_04_MODULES,
  },
];

export const BEST_SELLING_COURSES: CourseCatalogItem[] = COURSES_CATALOG.filter(
  (c) => c.isBestSeller
);

export function getCourseById(id?: string | null): CourseCatalogItem {
  return COURSES_CATALOG.find((c) => c.id === id) ?? COURSES_CATALOG[0];
}

export const TOTAL_ACADEMY_MODULES = COURSES_CATALOG.reduce(
  (sum, c) => sum + c.totalModules,
  0
);

export const TOTAL_ACADEMY_QUESTIONS = COURSES_CATALOG.reduce(
  (sum, c) => sum + c.totalQuestions,
  0
);
