import type { CourseModuleSection } from '../../types/academy';
import { RWD_MOD1_SLIDES } from './htmlCssSlidesMod1';
import { RWD_MOD2_SLIDES } from './htmlCssSlidesMod2';
import { RWD_MOD3_SLIDES } from './htmlCssSlidesMod3';
import { RWD_MOD4_SLIDES } from './htmlCssSlidesMod4';

export const RWD_MODULE_SLIDES: Record<string, CourseModuleSection[]> = {
  'course02-mod-1': RWD_MOD1_SLIDES,
  'course02-mod-2': RWD_MOD2_SLIDES,
  'course02-mod-3': RWD_MOD3_SLIDES,
  'course02-mod-4': RWD_MOD4_SLIDES,
};
