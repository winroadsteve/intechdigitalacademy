import { RWD_STAGE_1_AND_2 } from './rwdStage1and2';
import { RWD_STAGE_3_AND_4 } from './rwdStage3and4';
import type { RwdClassModule, RwdStageNumber } from '../../types/rwdLab';

export const RWD_CURRICULUM_CLASSES: RwdClassModule[] = [
  ...RWD_STAGE_1_AND_2,
  ...RWD_STAGE_3_AND_4,
];

export const RWD_STAGES: Array<{
  stage: RwdStageNumber;
  title: string;
  subtitle: string;
}> = [
  {
    stage: 1,
    title: 'Stage 1 · Foundations & Forms',
    subtitle: 'Classes 1–5 · Semantic HTML5, CSS Colors, Forms & Survey Form Project',
  },
  {
    stage: 2,
    title: 'Stage 2 · Layout & Accessibility',
    subtitle: 'Classes 6–10 · Box Model, Flexbox, Typography, WCAG & Tribute Page Project',
  },
  {
    stage: 3,
    title: 'Stage 3 · Responsive Grid & Shapes',
    subtitle: 'Classes 11–16 · Pseudo-Selectors, Media Queries, Variables, Grid & Tech Docs Project',
  },
  {
    stage: 4,
    title: 'Stage 4 · Motion & Portfolio',
    subtitle: 'Classes 17–20 · Landing Page Project, Keyframes, Transforms & Portfolio Project',
  },
];

export const TOTAL_RWD_CLASSES = RWD_CURRICULUM_CLASSES.length;
export const TOTAL_RWD_STEPS = RWD_CURRICULUM_CLASSES.reduce(
  (sum, cls) => sum + cls.steps.length,
  0
);
export const TOTAL_RWD_PROJECTS = RWD_CURRICULUM_CLASSES.filter(
  (cls) => cls.kind === 'certification-project'
).length;
