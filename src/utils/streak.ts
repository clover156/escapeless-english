const STUDY_DAYS_KEY = 'escapeless-study-days';

/** Calendar day in Vietnam time (UTC+7), e.g. "2026-12-08". */
export function getTodayVnKey(offsetDays = 0): string {
  const ms = Date.now() + 7 * 3600 * 1000 + offsetDays * 86400 * 1000;
  return new Date(ms).toISOString().slice(0, 10);
}

export function readStudyDays(): string[] {
  try {
    const raw = localStorage.getItem(STUDY_DAYS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((d): d is string => typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d))
      : [];
  } catch {
    return [];
  }
}

export function writeStudyDays(days: string[]): void {
  try {
    const clean = Array.from(
      new Set(days.filter((d) => typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d)))
    )
      .sort()
      .slice(-1500);
    localStorage.setItem(STUDY_DAYS_KEY, JSON.stringify(clean));
  } catch {
    // ignore storage errors
  }
}

export function recordStudyToday(): string[] {
  const today = getTodayVnKey(0);
  const existing = readStudyDays();
  if (existing.includes(today)) return existing;
  const next = [...existing, today].slice(-1500);
  writeStudyDays(next);
  return next;
}

export function getStreakStats(days: string[]): {
  streak: number;
  studiedToday: boolean;
} {
  const set = new Set(days);
  const today = getTodayVnKey(0);
  const yesterday = getTodayVnKey(-1);
  const studiedToday = set.has(today);

  // Streak counts consecutive days ending today, or ending yesterday if today isn't done yet.
  let offset = studiedToday ? 0 : set.has(yesterday) ? -1 : 1;
  if (offset === 1) return { streak: 0, studiedToday: false };

  let streak = 0;
  while (set.has(getTodayVnKey(offset))) {
    streak += 1;
    offset -= 1;
  }
  return { streak, studiedToday };
}
