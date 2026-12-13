import type { CourseModuleSection } from '../../types/academy';
import { CAPCUT_SLIDES_PART_A } from './capcutSlidesA';
import { CAPCUT_SLIDES_PART_B } from './capcutSlidesB';

export const CAPCUT_VIDEO_MODULE_SLIDES: Record<string, CourseModuleSection[]> = {
  ...CAPCUT_SLIDES_PART_A,
  ...CAPCUT_SLIDES_PART_B,
};
