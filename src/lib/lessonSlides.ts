import type {
  CourseCatalogItem,
  CourseModuleData,
  CourseModuleSection,
  ModuleQuizQuestion,
} from '../types/academy';
import { EXCEL_MODULE_SLIDES } from '../data/course06/excelSlides';
import { MS_WORD_50_SLIDES } from '../data/course05/msWordSlides';
import { GOOGLE_ADS_MODULE_SLIDES } from '../data/course08/googleAdsSlides';
import { CAPCUT_VIDEO_MODULE_SLIDES } from '../data/course09/capcutSlides';
import { RWD_MODULE_SLIDES } from '../data/course02/rwdSlides';

export const TARGET_SLIDES_PER_LESSON = 20;

const DEEP_DIVE_THEMES = [
  'Worked Workplace Example',
  'Common Mistakes to Avoid',
  'Step-by-Step Troubleshooting',
  'Practical Shortcut & Workflow',
  'Real Job Scenario Breakdown',
  'Concept Check & Explanation',
  'Speed & Accuracy Habit',
  'Decision Rules in Practice',
  'Hands-On Application Notes',
  'Exam & Interview Readiness',
  'Edge Cases & Best Practices',
  'Daily Productivity Pattern',
  'Quality Check & Verification',
  'Putting Concepts Together',
];

function cleanSectionTitle(title: string): string {
  return title.replace(/\s+/g, ' ').trim();
}

function summarizeText(text: string, maxLength = 135): string {
  const normalized = text.replace(/\s+/g, ' ').trim();
  if (normalized.length <= maxLength) return normalized;
  return `${normalized.slice(0, maxLength - 1).trimEnd()}…`;
}

function pickDiverseQuestions(
  pool: ModuleQuizQuestion[],
  neededCount: number
): ModuleQuizQuestion[] {
  if (pool.length === 0 || neededCount <= 0) return [];
  const picked: ModuleQuizQuestion[] = [];
  const usedIds = new Set<string>();
  const stride = Math.max(1, Math.floor(pool.length / neededCount));

  let idx = 0;
  while (picked.length < neededCount && usedIds.size < pool.length) {
    const candidate = pool[idx % pool.length];
    if (!usedIds.has(candidate.id)) {
      usedIds.add(candidate.id);
      picked.push(candidate);
    }
    idx += stride;
    if (idx >= pool.length * 3) break;
  }

  if (picked.length < neededCount) {
    for (const q of pool) {
      if (picked.length >= neededCount) break;
      if (!usedIds.has(q.id)) {
        usedIds.add(q.id);
        picked.push(q);
      }
    }
  }
  return picked;
}

export function buildModuleLessonSlides(
  course: CourseCatalogItem,
  mod: CourseModuleData
): CourseModuleSection[] {
  if (course.id === 'course02' && RWD_MODULE_SLIDES[mod.id]) {
    return RWD_MODULE_SLIDES[mod.id];
  }
  if (course.id === 'course06' && EXCEL_MODULE_SLIDES[mod.id]) {
    return EXCEL_MODULE_SLIDES[mod.id];
  }
  if (course.id === 'course08' && GOOGLE_ADS_MODULE_SLIDES[mod.id]) {
    return GOOGLE_ADS_MODULE_SLIDES[mod.id];
  }
  if (course.id === 'course09' && CAPCUT_VIDEO_MODULE_SLIDES[mod.id]) {
    return CAPCUT_VIDEO_MODULE_SLIDES[mod.id];
  }
  if (mod.id === 'course01-mod-3') {
    return MS_WORD_50_SLIDES;
  }

  const slides: CourseModuleSection[] = [];

  // Filter out pure placeholder "Learning Objectives" intro section since Slide 1 covers it thoroughly
  const introSection = mod.sections.find(
    (s) =>
      s.title.toLowerCase().includes('learning objectives') &&
      !s.table &&
      (!s.bullets || s.bullets.length === 0)
  );
  const contentSections = mod.sections.filter((s) => s !== introSection);

  // SLIDE 1: Module Outline & Introduction
  const introParagraphs =
    introSection?.body && introSection.body.length > 0
      ? introSection.body
      : [
          `Module ${mod.romanNumeral} of ${course.shortTitle} covers ${mod.subtitle}`,
        ];

  slides.push({
    code: `${mod.moduleNumber}.1`,
    title: `Outline & Introduction: ${mod.title}`,
    body: introParagraphs,
    bullets: mod.learningObjectives,
    table:
      contentSections.length > 0
        ? {
            headers: ['Topic Code', 'Lesson Outline'],
            rows: contentSections.slice(0, 6).map((s) => [s.code, cleanSectionTitle(s.title)]),
          }
        : undefined,
  });

  // MIDDLE CORE SLIDES: Expand module sections + dedicated table slides
  const coreSlides: CourseModuleSection[] = [];
  for (const sec of contentSections) {
    const baseBody = [...sec.body];
    if (baseBody.length === 1 && sec.bullets && sec.bullets.length > 0) {
      baseBody.push(
        `Review the key points below carefully for ${cleanSectionTitle(sec.title)} before moving to the next slide.`
      );
    }

    // Main concept slide (without cramming a huge table onto the same slide if we need room)
    if (sec.table && baseBody.length > 0) {
      coreSlides.push({
        code: sec.code,
        title: cleanSectionTitle(sec.title),
        body: baseBody,
        bullets: sec.bullets,
      });
      coreSlides.push({
        code: `${sec.code} Reference`,
        title: `Quick Reference Guide: ${cleanSectionTitle(sec.title)}`,
        body: [
          `Use this structured reference table for ${cleanSectionTitle(sec.title)} as a practical lookup while practicing or reviewing for your assessment.`,
        ],
        table: sec.table,
      });
    } else if (sec.bullets && sec.bullets.length >= 6 && baseBody.length >= 2) {
      const splitAt = Math.ceil(sec.bullets.length / 2);
      coreSlides.push({
        code: `${sec.code}a`,
        title: `${cleanSectionTitle(sec.title)} — Core Principles`,
        body: [baseBody[0]],
        bullets: sec.bullets.slice(0, splitAt),
      });
      coreSlides.push({
        code: `${sec.code}b`,
        title: `${cleanSectionTitle(sec.title)} — Key Details`,
        body: baseBody.slice(1),
        bullets: sec.bullets.slice(splitAt),
      });
    } else {
      coreSlides.push({
        code: sec.code,
        title: cleanSectionTitle(sec.title),
        body: baseBody,
        bullets: sec.bullets,
        table: sec.table,
      });
    }
  }

  // Reserve 1 slide at the start (already added) and 2 slides at the end (Slide 19 & Slide 20)
  const maxMiddleSlots = TARGET_SLIDES_PER_LESSON - 3; // 17 middle slots (Slides 2..18)
  for (const s of coreSlides.slice(0, maxMiddleSlots)) {
    slides.push(s);
  }

  // Fill remaining middle slots (up to Slide 18) with rich, non-repeating Guided Practice & Scenario slides
  const slotsNeeded = Math.max(0, TARGET_SLIDES_PER_LESSON - 2 - slides.length);
  if (slotsNeeded > 0) {
    // Prefer setB first (so Set A isn't spoiled upfront), then setA if needed
    const combinedPool = [...mod.setB, ...mod.setA];
    const pickedQuestions = pickDiverseQuestions(combinedPool, slotsNeeded * 2);

    for (let i = 0; i < slotsNeeded; i++) {
      const q1 = pickedQuestions[i * 2];
      const q2 = pickedQuestions[i * 2 + 1];
      const theme = DEEP_DIVE_THEMES[i % DEEP_DIVE_THEMES.length];
      const slideTopic = contentSections[i % Math.max(1, contentSections.length)];
      const slideCode = `${mod.moduleNumber}.${slides.length + 1}`;

      if (q1 && q2) {
        const right1 = q1.options[q1.correctIndex];
        const right2 = q2.options[q2.correctIndex];
        slides.push({
          code: slideCode,
          title: `${theme}: ${slideTopic ? cleanSectionTitle(slideTopic.title).split(':')[0] : mod.title}`,
          body: [
            `Real Question 1 (Section ${q1.sectionRef}): ${q1.question}`,
            `Correct Practice: ${right1}. Why this matters: ${q1.explanation}`,
            `Real Question 2 (Section ${q2.sectionRef}): ${q2.question}`,
          ],
          bullets: [
            `Proven Solution: ${right2}`,
            `Why It Works: ${q2.explanation}`,
          ],
          table: {
            headers: ['Scenario Focus', 'Recommended Method'],
            rows: [
              [summarizeText(q1.question, 90), summarizeText(right1, 90)],
              [summarizeText(q2.question, 90), summarizeText(right2, 90)],
            ],
          },
        });
      } else if (q1) {
        const right1 = q1.options[q1.correctIndex];
        slides.push({
          code: slideCode,
          title: `${theme} (${q1.sectionRef})`,
          body: [
            `Practical Scenario: ${q1.question}`,
            `Recommended Action: ${right1}`,
            `Explanation: ${q1.explanation}`,
          ],
          bullets: [
            `Section Reference: ${q1.sectionRef}`,
            `Key Takeaway: Always verify why "${summarizeText(right1, 80)}" works before moving to the next task.`,
          ],
        });
      } else {
        slides.push({
          code: slideCode,
          title: `${theme}: ${mod.title}`,
          body: [
            `Practice applying ${mod.subtitle} in realistic day-to-day workflows rather than memorizing definitions alone.`,
          ],
          bullets: mod.learningObjectives.slice(0, 3),
        });
      }
    }
  }

  // Collect all module bullet takeaways for Slide 19
  const collectedBullets = contentSections
    .flatMap((s) => s.bullets ?? [])
    .filter(Boolean);
  const summaryBullets =
    collectedBullets.length >= 4
      ? collectedBullets.slice(0, 6)
      : mod.learningObjectives;

  // SLIDE 19: Key Takeaways & Pre-Test Checklist
  slides.push({
    code: `${mod.moduleNumber}.19`,
    title: `Module ${mod.romanNumeral} Review & Key Checklist`,
    body: [
      `Before taking your assessment for ${mod.title}, review these core takeaways drawn across every section in this module.`,
      'Make sure you can explain each rule in plain words and apply it to everyday tasks or troubleshooting scenarios.',
    ],
    bullets: summaryBullets,
    table: {
      headers: ['Topic Area', 'Readiness Goal'],
      rows: contentSections.slice(0, 5).map((s) => [
        `${s.code} · ${summarizeText(cleanSectionTitle(s.title), 46)}`,
        summarizeText(s.body[0] ?? mod.subtitle, 85),
      ]),
    },
  });

  // SLIDE 20: Lesson Complete & Assessment Readiness
  const labHint =
    course.id === 'course01'
      ? 'Also open the 16-Step Computer Basics Lab inside this workspace to verify every hands-on skill.'
      : course.id === 'course02'
      ? 'Also open the 20 Responsive Web Design Coding Challenges inside this workspace to write live HTML & CSS.'
      : course.id === 'course06'
      ? 'Also launch the Interactive Excel Formula Lab to write live =SUM, =AVERAGE, =COUNTIF, =SUMIF, and =IF formulas.'
      : course.id === 'course07'
      ? 'Also launch the 6-Mission Cyber Defense Lab to triage phishing, ports, OWASP flaws, and AI prompt safety.'
      : course.id === 'course08'
      ? 'Also launch the Google & YouTube Ads Studio (16 Projects) to configure real Search, YouTube ABCD & PMax campaigns.'
      : course.id === 'course09'
      ? 'Also launch the CapCut Video Editing Studio (16 Projects) to practice Safe Zones, -14 LUFS audio, LUT grading & exports.'
      : 'Use the Set A and Set B practice modes right below to build confidence before taking your graded test.';

  slides.push({
    code: `${mod.moduleNumber}.20`,
    title: `Lesson Complete: Ready for Module ${mod.romanNumeral} Assessment`,
    body: [
      `You have reached Slide 20 of 20 for ${mod.title}. You now have the core foundation, practical workflows, and troubleshooting steps covered across this entire module.`,
      labHint,
      'Choose "Completed! Start Set A Test" below to test yourself on 50 randomized questions—answers and detailed explanations reveal right after you submit.',
    ],
    bullets: [
      'Set A (50 Questions): Practice anytime or take the graded exam when signed in.',
      'Set B (50 Questions): Additional fresh questions on the same module objectives.',
      'Pass Benchmark: Score 70% (35/50) or higher to earn +150 Academy XP per set.',
    ],
  });

  return slides.slice(0, TARGET_SLIDES_PER_LESSON);
}
