export interface ProsodyToken {
  text: string;
  stressed: boolean;
}

export interface ProsodyAnalysis {
  tokens: ProsodyToken[];
  links: string[];
  intonation: {
    arrow: '↗' | '↘';
    vi: string;
    en: string;
  };
}

const UNSTRESSED_WORDS = new Set([
  'i', 'you', 'he', 'she', 'it', 'we', 'they', 'me', 'him', 'her', 'us', 'them',
  'my', 'your', 'his', 'its', 'our', 'their',
  'a', 'an', 'the', 'this', 'that', 'these', 'those',
  'am', 'is', 'are', 'was', 'were', 'be', 'been', 'being',
  'do', 'does', 'did', 'have', 'has', 'had', 'will', 'would', 'can', 'could',
  'in', 'on', 'at', 'to', 'for', 'of', 'from', 'with', 'by', 'about', 'as', 'into',
  'and', 'or', 'but', 'so', 'if', 'than',
  "i'm", "you're", "he's", "she's", "it's", "we're", "they're",
  "i've", "you've", "we've", "they've", "i'll", "you'll", "we'll", "they'll",
  "i'd", "you'd", "he'd", "she'd", "we'd", "they'd",
  'im', 'youre', 'hes', 'shes', 'its', 'were', 'theyre',
]);

const YES_NO_STARTERS = new Set([
  'are', 'is', 'am', 'was', 'were',
  'do', 'does', 'did',
  'can', 'could', 'will', 'would', 'have', 'has', 'may', 'might', 'should',
]);

const SPECIAL_LINKS: Array<[RegExp, string]> = [
  [/\bwant to\b/i, 'want‿to → wanna'],
  [/\bgoing to\b/i, 'going‿to → gonna'],
  [/\ba lot of\b/i, 'a lot‿of → ə-lo-təv'],
  [/\bkind of\b/i, 'kind‿of → kin-dəv'],
  [/\bhow about\b/i, 'how‿about → how-ə-bout'],
  [/\bwhat is\b/i, 'what‿is → wha-tiz'],
  [/\bthis is\b/i, 'this‿is → thi-siz'],
  [/\bname is\b/i, 'name‿is → na-miz'],
  [/\bnice to\b/i, 'nice‿to → nice-tə'],
  [/\blive in\b/i, 'live‿in → li-vin'],
  [/\bwork at\b/i, 'work‿at → wor-kat'],
  [/\bwork in\b/i, 'work‿in → wor-kin'],
  [/\bi'm a\b|\bi’m a\b/i, 'I’m‿a → I-mə'],
  [/\bit's a\b|\bit’s a\b/i, 'it’s‿a → it-sə'],
  [/\bfor a\b/i, 'for‿a → fo-rə'],
  [/\bcheck it\b/i, 'check‿it → che-kit'],
  [/\bturn on\b/i, 'turn‿on → tur-non'],
  [/\bpick up\b/i, 'pick‿up → pi-kup'],
];

const VOWEL_START = /^[aeiou]/i;
const CONSONANT_END = /[bcdfghjklmnpqrstvwxz]$/i;

function cleanWord(raw: string): string {
  return raw.replace(/^[^a-zA-Z'’]+|[^a-zA-Z'’]+$/g, '').toLowerCase();
}

/**
 * Analyzes an English sentence for natural stress, linking (connected speech),
 * and intonation (rising vs falling) so learners know how to deliver it naturally.
 */
export function analyzeProsody(sentence: string): ProsodyAnalysis {
  const rawTokens = sentence.trim().split(/\s+/).filter(Boolean);

  const tokens: ProsodyToken[] = rawTokens.map((raw, idx) => {
    const clean = cleanWord(raw);
    if (!clean) return { text: raw, stressed: false };
    // Always stress content words, negatives, question words, or the final word of the phrase
    const isLast = idx === rawTokens.length - 1;
    const isNegative = clean.endsWith("n't") || clean.endsWith("n’t") || clean === 'not' || clean === 'never';
    const stressed = isNegative || isLast || !UNSTRESSED_WORDS.has(clean);
    return { text: raw, stressed };
  });

  // Detect linking pairs (special reductions first, then consonant-to-vowel C‿V)
  const links: string[] = [];
  const seenLinks = new Set<string>();

  for (const [pattern, label] of SPECIAL_LINKS) {
    if (pattern.test(sentence) && !seenLinks.has(label)) {
      seenLinks.add(label);
      links.push(label);
    }
  }

  for (let i = 0; i < rawTokens.length - 1 && links.length < 3; i += 1) {
    // Don't link across punctuation pauses
    if (/[,.;:!?]$/.test(rawTokens[i])) continue;
    const w1 = cleanWord(rawTokens[i]);
    const w2 = cleanWord(rawTokens[i + 1]);
    if (!w1 || !w2 || w1.length < 2 || w2.length < 1) continue;
    if (CONSONANT_END.test(w1) && VOWEL_START.test(w2)) {
      const display = `${w1}‿${w2}`;
      const alreadyCovered = links.some((l) => l.toLowerCase().includes(display));
      if (!alreadyCovered && !seenLinks.has(display)) {
        seenLinks.add(display);
        links.push(display);
      }
    }
  }

  // Intonation detection
  const firstWord = cleanWord(rawTokens[0] || '');
  const isQuestion = sentence.trim().endsWith('?');
  const isYesNoQuestion = isQuestion && YES_NO_STARTERS.has(firstWord);

  const intonation = isYesNoQuestion
    ? {
        arrow: '↗' as const,
        vi: 'Lên giọng nhẹ ở cuối câu hỏi Yes/No',
        en: 'Rising intonation ↗ at the end (Yes/No question)',
      }
    : isQuestion
      ? {
          arrow: '↘' as const,
          vi: 'Nhấn từ hỏi đầu câu, hạ giọng nhẹ ở cuối',
          en: 'Stress the question word, fall gently ↘ at the end',
        }
      : {
          arrow: '↘' as const,
          vi: 'Nhấn các từ in đậm, hạ giọng tự nhiên ở cuối câu',
          en: 'Punch the bold words, fall naturally ↘ at the end',
        };

  return { tokens, links: links.slice(0, 3), intonation };
}
