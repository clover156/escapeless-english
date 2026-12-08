export interface SavedVocabWord {
  id: string; // normalized lowercase word
  word: string;
  ipa: string;
  meaningVi: string;
  exampleEn: string;
  exampleVi?: string;
  lessonId: string;
  weekNumber: number;
  addedAt: number;
  intervalDays: number;
  nextReviewAt: number;
  reviewCount: number;
  mastered: boolean;
}

export interface EarnedBadge {
  id: string; // e.g. 'cp-a0', 'cp-a1', 'cp-a2-mid', 'cp-a2', 'cp-b1', 'cp-b2'
  code: string; // e.g. 'CEFR A0'
  titleVi: string;
  titleEn: string;
  weekNumber: number;
  bestScore: number;
  total: number;
  earnedAt: number;
}

const SAVED_WORDS_KEY = 'escapeless-saved-words-v1';
const BADGES_KEY = 'escapeless-badges-v1';

export function normalizeWordKey(word: string): string {
  return word.trim().toLowerCase().replace(/\s+/g, ' ');
}

export function readSavedWords(): SavedVocabWord[] {
  try {
    const raw = localStorage.getItem(SAVED_WORDS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function writeSavedWords(words: SavedVocabWord[]): void {
  try {
    localStorage.setItem(SAVED_WORDS_KEY, JSON.stringify(words.slice(0, 1000)));
  } catch {
    // ignore storage errors
  }
}

export function readEarnedBadges(): EarnedBadge[] {
  try {
    const raw = localStorage.getItem(BADGES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function writeEarnedBadges(badges: EarnedBadge[]): void {
  try {
    localStorage.setItem(BADGES_KEY, JSON.stringify(badges.slice(0, 50)));
  } catch {
    // ignore storage errors
  }
}

export type SrsRating = 'again' | 'good' | 'easy';

export function applySrsReview(word: SavedVocabWord, rating: SrsRating): SavedVocabWord {
  const now = Date.now();
  const dayMs = 24 * 60 * 60 * 1000;
  let nextInterval = word.intervalDays || 0;
  let mastered = word.mastered;

  if (rating === 'again') {
    nextInterval = 0;
    mastered = false;
  } else if (rating === 'good') {
    nextInterval = nextInterval < 1 ? 1 : Math.min(30, Math.round(nextInterval * 2));
    mastered = nextInterval >= 7;
  } else {
    nextInterval = nextInterval < 1 ? 4 : Math.min(60, Math.round(nextInterval * 2.5));
    mastered = true;
  }

  return {
    ...word,
    intervalDays: nextInterval,
    nextReviewAt: rating === 'again' ? now + 10 * 60 * 1000 : now + nextInterval * dayMs,
    reviewCount: (word.reviewCount || 0) + 1,
    mastered,
  };
}

export function mergeSavedWords(
  local: SavedVocabWord[],
  cloud: SavedVocabWord[]
): SavedVocabWord[] {
  const byId = new Map<string, SavedVocabWord>();
  for (const w of cloud) byId.set(w.id, w);
  for (const w of local) {
    const existing = byId.get(w.id);
    if (!existing || (w.reviewCount || 0) > (existing.reviewCount || 0) || w.addedAt > existing.addedAt) {
      byId.set(w.id, w);
    }
  }
  return Array.from(byId.values())
    .sort((a, b) => b.addedAt - a.addedAt)
    .slice(0, 1000);
}

export function mergeBadges(local: EarnedBadge[], cloud: EarnedBadge[]): EarnedBadge[] {
  const byId = new Map<string, EarnedBadge>();
  for (const b of cloud) byId.set(b.id, b);
  for (const b of local) {
    const existing = byId.get(b.id);
    if (!existing || b.bestScore > existing.bestScore) {
      byId.set(b.id, b);
    }
  }
  return Array.from(byId.values())
    .sort((a, b) => a.weekNumber - b.weekNumber)
    .slice(0, 50);
}

export function mergeStudyDays(local: string[], cloud: string[]): string[] {
  return Array.from(new Set([...cloud, ...local])).sort().slice(-1500);
}
