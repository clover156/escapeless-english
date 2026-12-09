import { LessonDay } from '../../types/curriculum';
import { C1C2_MOD1_LESSONS } from '../c1c2Mod1';
import { C1C2_MOD2_LESSONS } from '../c1c2Mod2';
import { C1C2_MOD3_LESSONS } from '../c1c2Mod3';
import { C1C2_MOD4_LESSONS } from '../c1c2Mod4';
import { C1C2_MOD5_LESSONS } from '../c1c2Mod5';
import { C1C2_MOD6_LESSONS } from '../c1c2Mod6';
import { C1C2_MOD7_LESSONS } from '../c1c2Mod7';

/**
 * Lazy-loaded Stage C1 → C2 (Weeks 422–596 · 175 weeks · 1,225 lessons)
 */
export const STAGE_LESSONS: LessonDay[] = [
  ...C1C2_MOD1_LESSONS,
  ...C1C2_MOD2_LESSONS,
  ...C1C2_MOD3_LESSONS,
  ...C1C2_MOD4_LESSONS,
  ...C1C2_MOD5_LESSONS,
  ...C1C2_MOD6_LESSONS,
  ...C1C2_MOD7_LESSONS,
];
