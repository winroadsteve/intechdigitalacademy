import { COURSE_01_INFO, COURSE_01_MODULES } from './course01/course01Data';
import { COURSE_02_INFO, COURSE_02_MODULES } from './course02/course02Data';
import { COURSE_03_INFO, COURSE_03_MODULES } from './course03/course03Data';
import type { CourseCatalogItem } from '../types/academy';

export const COURSES_CATALOG: CourseCatalogItem[] = [
  {
    id: 'course01',
    code: COURSE_01_INFO.code,
    shortTitle: 'Computer, Windows & MS-Office',
    title: COURSE_01_INFO.title,
    subtitle: COURSE_01_INFO.subtitle,
    trackLabel: 'Digital Foundations & MS-Office',
    audienceNote:
      'Recommended if you are just starting out with computers or updating your everyday Windows OS, Word, Excel & PowerPoint skills.',
    recommended: true,
    recommendedLabel: 'Recommended · Best Starting Point & Skill Refresher',
    totalModules: COURSE_01_INFO.totalModules,
    questionsPerSet: COURSE_01_INFO.questionsPerSet,
    setsPerModule: COURSE_01_INFO.setsPerModule,
    totalQuestions: COURSE_01_INFO.totalQuestions,
    modules: COURSE_01_MODULES,
  },
  {
    id: 'course02',
    code: COURSE_02_INFO.code,
    shortTitle: 'HTML5, CSS3 & Responsive UI',
    title: COURSE_02_INFO.title,
    subtitle: COURSE_02_INFO.subtitle,
    trackLabel: 'Web Development · Part 1',
    audienceNote:
      'For learners ready to design accessible, mobile-first websites with semantic HTML5, CSS Box Model, Flexbox & Grid.',
    recommended: false,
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
    audienceNote:
      'For learners building interactive web apps with JavaScript logic, browser DOM events, REST APIs, Git & React.',
    recommended: false,
    totalModules: COURSE_03_INFO.totalModules,
    questionsPerSet: COURSE_03_INFO.questionsPerSet,
    setsPerModule: COURSE_03_INFO.setsPerModule,
    totalQuestions: COURSE_03_INFO.totalQuestions,
    modules: COURSE_03_MODULES,
  },
];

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
