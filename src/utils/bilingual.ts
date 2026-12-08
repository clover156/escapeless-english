import { BilingualText, LanguageMode } from '../types/curriculum';

export function getPrimaryText(text: BilingualText, mode: LanguageMode): string {
  if (mode === 'en') return text.en;
  return text.vi;
}

export function getSecondaryText(text: BilingualText, mode: LanguageMode): string | null {
  if (mode === 'bilingual') return text.en;
  return null;
}

export function formatShortDate(date: Date, mode: LanguageMode): string {
  const locale = mode === 'en' ? 'en-US' : 'vi-VN';
  return new Intl.DateTimeFormat(locale, {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(date);
}
