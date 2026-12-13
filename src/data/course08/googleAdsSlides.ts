import type { CourseModuleSection } from '../../types/academy';
import { GOOGLE_ADS_SLIDES_PART_A } from './googleAdsSlidesA';
import { GOOGLE_ADS_SLIDES_PART_B } from './googleAdsSlidesB';

export const GOOGLE_ADS_MODULE_SLIDES: Record<string, CourseModuleSection[]> = {
  ...GOOGLE_ADS_SLIDES_PART_A,
  ...GOOGLE_ADS_SLIDES_PART_B,
};
