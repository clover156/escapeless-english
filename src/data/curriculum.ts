import { LessonDay } from '../types/curriculum';
import { CEFR_STAGES, WEEK_SYLLABUS } from './cefrRoadmap';
import { WEEK_1_LESSONS } from './week1';

export { CEFR_STAGES, WEEK_SYLLABUS, WEEK_1_LESSONS };

export type StageChunkId = 'a0-a1' | 'a1-a2' | 'a2-b1' | 'b1-b2' | 'b2-c1' | 'c1-c2';

export const PUBLISHED_WEEK_COUNT = WEEK_SYLLABUS.filter((w) => w.status === 'published').length;
export const TOTAL_PUBLISHED_LESSONS = PUBLISHED_WEEK_COUNT * 7;

export function getLessonPrefixForWeek(weekNumber: number): string {
  if (weekNumber <= 12) return 'a0';
  if (weekNumber <= 36) return 'a1';
  if (weekNumber <= 86) return 'a2';
  if (weekNumber <= 176) return 'b1';
  if (weekNumber <= 286) return 'b2';
  if (weekNumber <= 421) return 'c1';
  return 'c2';
}

export function getLessonId(weekNumber: number, dayNumber: number): string {
  return `${getLessonPrefixForWeek(weekNumber)}-w${weekNumber}-d${dayNumber}`;
}

export function getFirstLessonIdForWeek(weekNumber: number): string {
  return getLessonId(weekNumber, 1);
}

export function parseLessonId(id: string): { weekNumber: number; dayNumber: number } | null {
  const m = /^[a-z0-9]+-w(\d+)-d(\d+)$/i.exec(id.trim());
  if (!m) return null;
  const weekNumber = Number(m[1]);
  const dayNumber = Number(m[2]);
  if (!Number.isInteger(weekNumber) || !Number.isInteger(dayNumber)) return null;
  if (weekNumber < 1 || dayNumber < 1 || dayNumber > 7) return null;
  return { weekNumber, dayNumber };
}

export function isValidPublishedLessonId(id: string): boolean {
  const parsed = parseLessonId(id);
  if (!parsed) return false;
  return parsed.weekNumber >= 1 && parsed.weekNumber <= PUBLISHED_WEEK_COUNT;
}

export function getStageForWeek(weekNumber: number): StageChunkId {
  if (weekNumber <= 36) return 'a0-a1';
  if (weekNumber <= 86) return 'a1-a2';
  if (weekNumber <= 176) return 'a2-b1';
  if (weekNumber <= 286) return 'b1-b2';
  if (weekNumber <= 421) return 'b2-c1';
  return 'c1-c2';
}

export function getStageForLessonId(lessonId: string): StageChunkId {
  const parsed = parseLessonId(lessonId);
  return getStageForWeek(parsed ? parsed.weekNumber : 1);
}

export function getAdjacentLessonId(lessonId: string, delta: -1 | 1): string | null {
  const parsed = parseLessonId(lessonId);
  if (!parsed) return null;
  const totalIndex = (parsed.weekNumber - 1) * 7 + (parsed.dayNumber - 1) + delta;
  if (totalIndex < 0 || totalIndex >= TOTAL_PUBLISHED_LESSONS) return null;
  const nextWeek = Math.floor(totalIndex / 7) + 1;
  const nextDay = (totalIndex % 7) + 1;
  return getLessonId(nextWeek, nextDay);
}

// ---------------------------------------------------------------------------
// On-demand stage loader with in-memory cache (keeps initial mobile bundle tiny)
// ---------------------------------------------------------------------------
const stageCache = new Map<StageChunkId, LessonDay[]>();
const stageInFlight = new Map<StageChunkId, Promise<LessonDay[]>>();
const lessonIndex = new Map<string, LessonDay>();

// Seed Week 1 synchronously so first paint is instant even before chunk loads.
for (const l of WEEK_1_LESSONS) {
  lessonIndex.set(l.id, l);
}

export async function loadStageLessons(stageId: StageChunkId): Promise<LessonDay[]> {
  const cached = stageCache.get(stageId);
  if (cached) return cached;

  const existing = stageInFlight.get(stageId);
  if (existing) return existing;

  const promise = (async () => {
    let mod: { STAGE_LESSONS: LessonDay[] };
    switch (stageId) {
      case 'a0-a1':
        mod = await import('./stages/stageA0A1');
        break;
      case 'a1-a2':
        mod = await import('./stages/stageA1A2');
        break;
      case 'a2-b1':
        mod = await import('./stages/stageA2B1');
        break;
      case 'b1-b2':
        mod = await import('./stages/stageB1B2');
        break;
      case 'b2-c1':
        mod = await import('./stages/stageB2C1');
        break;
      case 'c1-c2':
      default:
        mod = await import('./stages/stageC1C2');
        break;
    }
    stageCache.set(stageId, mod.STAGE_LESSONS);
    for (const l of mod.STAGE_LESSONS) {
      lessonIndex.set(l.id, l);
    }
    return mod.STAGE_LESSONS;
  })();

  stageInFlight.set(stageId, promise);
  try {
    return await promise;
  } finally {
    stageInFlight.delete(stageId);
  }
}

export async function loadWeekLessons(weekNumber: number): Promise<LessonDay[]> {
  const stageLessons = await loadStageLessons(getStageForWeek(weekNumber));
  return stageLessons
    .filter((l) => l.weekNumber === weekNumber)
    .sort((a, b) => a.dayNumber - b.dayNumber);
}

export async function loadLessonById(lessonId: string): Promise<LessonDay> {
  const hit = lessonIndex.get(lessonId);
  if (hit) return hit;
  await loadStageLessons(getStageForLessonId(lessonId));
  return lessonIndex.get(lessonId) || WEEK_1_LESSONS[0];
}

export function getCachedLessonById(lessonId: string): LessonDay | undefined {
  return lessonIndex.get(lessonId);
}

export function getCachedLessonsForWeek(weekNumber: number): LessonDay[] {
  const stage = stageCache.get(getStageForWeek(weekNumber));
  if (stage) {
    return stage
      .filter((l) => l.weekNumber === weekNumber)
      .sort((a, b) => a.dayNumber - b.dayNumber);
  }
  if (weekNumber === 1) return WEEK_1_LESSONS;
  return [];
}

export function getCachedAllLessons(): LessonDay[] {
  if (stageCache.size === 0) return WEEK_1_LESSONS;
  const all: LessonDay[] = [];
  for (const id of ['a0-a1', 'a1-a2', 'a2-b1', 'b1-b2', 'b2-c1', 'c1-c2'] as StageChunkId[]) {
    const list = stageCache.get(id);
    if (list) all.push(...list);
  }
  return all.length > 0 ? all : WEEK_1_LESSONS;
}

export interface LessonRefMeta {
  id: string;
  weekNumber: number;
  dayNumber: number;
  weekTitleVi: string;
  weekTitleEn: string;
  level: string;
}

/** Lightweight metadata lookup for any published lesson without loading stage chunks. */
export function getLessonMetaById(lessonId: string): LessonRefMeta {
  const parsed = parseLessonId(lessonId) || { weekNumber: 1, dayNumber: 1 };
  const week =
    WEEK_SYLLABUS.find((w) => w.weekNumber === parsed.weekNumber) || WEEK_SYLLABUS[0];
  return {
    id: getLessonId(parsed.weekNumber, parsed.dayNumber),
    weekNumber: parsed.weekNumber,
    dayNumber: parsed.dayNumber,
    weekTitleVi: week?.title.vi || `Tuần ${parsed.weekNumber}`,
    weekTitleEn: week?.title.en || `Week ${parsed.weekNumber}`,
    level: week?.level || 'Level A0',
  };
}
