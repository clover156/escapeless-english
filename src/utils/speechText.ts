/**
 * Shared text-to-speech & pattern-instantiation helpers.
 * Guarantees that TTS engines (Microsoft Edge Neural, Oxford MP3, and browser
 * SpeechSynthesis) NEVER vocalize awkward punctuation such as "slash", "arrow",
 * "middle dot", square brackets, or raw IPA transcription symbols.
 */

/**
 * ONLY genuine non-word grammar/placeholder labels belong here.
 * NEVER put normal English vocabulary words (like "premise", "trade-off",
 * "caveat", "takeaway", "symptom", "root cause", "time", "scope", etc.) here,
 * because lessons wrap real target vocabulary in [brackets] for emphasis.
 */
const GRAMMAR_SLOT_FILLERS_EN: Record<string, string> = {
  'he/she': 'he',
  'she/he': 'she',
  'him/her': 'him',
  'his/her': 'his',
  'a/an': 'a',
  'do/does': 'does',
  'is/are': 'is',
  'was/were': 'was',
  'has/have': 'has',
  'your name': 'Linh',
  'your job': 'marketing specialist',
  'your workplace': 'a tech company in Ho Chi Minh City',
  'family member': 'older brother',
  'family member / friend': 'older brother',
  'work task': 'finish the weekly report',
  'past action': 'went to the park with my friends',
  'past verb': 'finished the report',
  'verb-ed': 'visited my parents',
  'base verb': 'check the details',
  'v-ing': 'reading books',
  'plural noun': 'reports',
  'uncountable noun': 'information',
  'time frame': 'two weeks',
  'future plan': 'speak English confidently at work',
  'new time': 'Thursday at 2 p.m.',
  'day and time': 'Thursday at 2 p.m.',
  'color + type': 'black carry-on',
};

const GRAMMAR_CHOICE_SKIP_RE =
  /^(adj|adjective|adv|adverb|verb|base verb|noun|plural noun|uncountable noun|singular|plural|clause|subject|object|preposition|v-ing|v1|v2|v3|s|v|o|c|n|time\/place|place|time)$/i;

const SLOT_FILLERS_VI: Record<string, string> = {
  'người thân / bạn': 'anh trai',
  'người thân': 'anh trai',
  'tên của bạn': 'Linh',
  'đất nước / quê quán': 'Việt Nam',
  'số tuổi': '26',
  'công ty/nơi làm': 'một công ty công nghệ',
  'lĩnh vực': 'marketing',
  'món ăn / đồ uống': 'cà phê sữa đá',
};

const NON_ARTICLE_NEXT_WORD_RE =
  /^(and|or|is|are|was|were|has|have|had|can|will|would|could|should|may|might|to|in|on|at|of|for|with|vs|versus|offers|works|looks|feels|seems|means|helps)$/i;

function fixIndefiniteArticles(sentence: string): string {
  let out = sentence.replace(
    /(^|[\s([{"'“—–:;])(a|A)\s+([aeiouAEIOU][a-zA-Z']*)/g,
    (match, prefix: string, art: string, word: string) => {
      // Never turn label "A" (Option A is..., between A and B, A is faster) into "An"
      if (NON_ARTICLE_NEXT_WORD_RE.test(word)) {
        return match;
      }
      if (art === 'A' && prefix !== '' && !/[.!?—–:;]\s*$/.test(prefix)) {
        return match;
      }
      // Keep "a" before /juː/ or /w/ sounds (university, user, one, European, useful, unit)
      if (/^(uni|use|usu|eur|one|once|utensil|uk)/i.test(word)) {
        return match;
      }
      return `${prefix}${art === 'A' ? 'An' : 'an'} ${word}`;
    }
  );
  // Clean accidental duplicate articles ("an a", "the an", "a a")
  out = out
    .replace(/\b(the)\s+(a|an)\b/gi, '$1')
    .replace(/\b(a|an)\s+(a|an|the)\b/gi, '$2');
  return out;
}

function resolveBracketSlotEn(rawInner: string): string {
  const trimmed = rawInner.trim();
  if (!trimmed) return '';

  const lowerFull = trimmed.toLowerCase();
  if (GRAMMAR_SLOT_FILLERS_EN[lowerFull]) {
    return GRAMMAR_SLOT_FILLERS_EN[lowerFull];
  }

  // If the slot offers slash choices (e.g. "[one brother / two sisters]", "[adjective/late]"),
  // prefer the first concrete word choice (skipping raw grammar labels like "adjective" or "verb").
  if (trimmed.includes('/')) {
    const parts = trimmed
      .split('/')
      .map((p) => p.replace(/…|\.\.\./g, '').trim())
      .filter(Boolean);
    const concrete = parts.find((p) => !GRAMMAR_CHOICE_SKIP_RE.test(p)) || parts[0] || '';
    const lowerConcrete = concrete.toLowerCase();
    if (GRAMMAR_SLOT_FILLERS_EN[lowerConcrete]) {
      return GRAMMAR_SLOT_FILLERS_EN[lowerConcrete];
    }
    return concrete;
  }

  // Handle ellipsis inside brackets like "[went to…]" -> strip ellipsis cleanly
  if (/[…]|\.\.\./.test(trimmed)) {
    return trimmed.replace(/[…]|\.\.\./g, '').trim();
  }

  // Concrete word or phrase placed inside brackets for emphasis (e.g. "[trade-off]", "[root cause]", "[exercise]")
  return trimmed;
}

/**
 * Turns a reusable sentence-pattern template containing `[word]` highlights or
 * simple `[choice A / choice B]` brackets into a clean, natural English sentence.
 */
export function instantiatePatternTemplate(template: string): string {
  if (!template) return '';
  let result = template.trim();

  // Remove leading bracketed metadata tags like "[W197]" if any ever appear
  result = result.replace(/^\[W\d+(?:\/\d+)?\]\s*/i, '');

  // Replace every [slot] with its concrete word/choice
  result = result.replace(/\[([^\]]+)\]/g, (_m, inner: string) => resolveBracketSlotEn(inner));

  // Fix "a/an" and pronouns left outside brackets
  result = result.replace(/\ba\s*\/\s*an\b/gi, 'a');
  result = result.replace(/\bhe\s*\/\s*she\b/gi, (m) => (m[0] === 'H' ? 'He' : 'he'));
  result = result.replace(/\bshe\s*\/\s*he\b/gi, (m) => (m[0] === 'S' ? 'She' : 'she'));
  result = result.replace(/\bhim\s*\/\s*her\b/gi, 'him');
  result = result.replace(/\bhis\s*\/\s*her\b/gi, (m) => (m[0] === 'H' ? 'His' : 'his'));

  // Remove formula '+' signs left between chunks
  result = result.replace(/\s*\+\s*/g, ' ');

  // Fix a vs an safely after instantiation
  result = fixIndefiniteArticles(result);

  // Clean up spacing around punctuation & stray double periods
  result = result
    .replace(/\.\.(?!\.)/g, '.')
    .replace(/\s+([,.;:!?])/g, '$1')
    .replace(/\s{2,}/g, ' ')
    .trim();

  return result;
}

/**
 * Cleans bracketed Vietnamese pattern translations (e.g. "Bạn có thường [tập thể dục] không?")
 * so they read naturally alongside the English example.
 */
export function cleanPatternExampleVi(rawVi: string): string {
  if (!rawVi) return rawVi;
  return rawVi
    .replace(/\[([^\]]+)\]/g, (_m, inner: string) => {
      const trimmed = inner.trim();
      const lower = trimmed.toLowerCase();
      if (SLOT_FILLERS_VI[lower]) return SLOT_FILLERS_VI[lower];
      if (trimmed.includes('/')) {
        const parts = trimmed
          .split('/')
          .map((p) => p.trim())
          .filter(Boolean);
        const concrete =
          parts.find((p) => !/^(tính từ|danh từ|động từ|trạng từ|mệnh đề)$/i.test(p)) ||
          parts[0] ||
          '';
        return SLOT_FILLERS_VI[concrete.toLowerCase()] || concrete;
      }
      return trimmed;
    })
    .replace(/\s*\+\s*/g, ' ')
    .replace(/\s+([,.;:!?])/g, '$1')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

/**
 * Formats a pattern template for subtle UI display as a reusable structure guide,
 * removing raw bracket noise when it's just vocabulary emphasis.
 */
export function formatPatternTemplateForDisplay(template: string, exampleEn: string): string | null {
  const cleanRaw = template.trim();
  if (!cleanRaw) return null;
  const stripped = cleanRaw.replace(/[\[\]]/g, '').replace(/\s{2,}/g, ' ').trim();
  if (stripped.toLowerCase() === exampleEn.trim().toLowerCase()) {
    return null;
  }
  return cleanRaw;
}

const FORMULA_EN_RE =
  /\s\+\s|\.\.\.|…|\b(S\s*\+|V-ing|V3|V2|V\(s\/es\)|to-V|adj-er)\b|\[(verb|base verb|verb-ed|past verb|past action|v-ing|v3|v2|v1|adj|adjective|adjective\/late|adverb|noun|plural noun|uncountable noun|singular|plural|subject|object|clause|preposition|time|time\/place|time \/ day|day \/ time|place|landmark|floor|item|action|work task|device|host|hair|color \/ size|color \+ type|present|past|future|future plan|new time|day and time|pros|con|rating \+ recommendation|anecdote \+ stat|data \+ driver|pilot \+ ROI|handoff \+ escalation|fact \+ next update|BLUF|Hook|Bookend close|focus|past result|past event|silos|x|y|z|a|b|…|\.\.\.|name|people|city|day|reason|activity|particle|noun\/v-ing|verb\/noun|đất nước[^\]]*|công ty[^\]]*|món ăn[^\]]*|lĩnh vực|số tuổi|tên[^\]]*|giờ|thứ|hành động|món|thứ mình muốn)\]/i;

const FORMULA_VI_RE =
  /\s\+\s|\.\.\.|…|(?:tính từ|danh từ|động từ|trạng từ|mệnh đề|tân ngữ|chủ ngữ|chủ thể|thường làm gì|vào lúc nào|cái chiếc|một hành động|việc A|việc B|hiện tại\.|quá khứ\.|tương lai\.|kế hoạch\.|kết quả quá khứ|số sao|màu \+ loại|BLUF|V-ing|V3|V2|nhóm V-ing|từ kích hoạt|trợ động từ|đại từ bắt buộc|khung \d|phản xạ nhanh đúng từ khóa|phối hợp linh hoạt|giờ cũ|giờ mới|cái thiết bị|màu\/cỡ|tầng …|một vật ở vị trí|nhiều vật ở vị trí)/i;

const XY_PLACEHOLDER_RE = /(?:^|[\s(,;:'"“])(?:X|Y|Z)(?:$|[\s).,;:?!'"”])/;

/**
 * Detects whether a pattern's English or Vietnamese text is still an abstract
 * grammar formula, skeleton with `...`, `[X]/[Y]` placeholder, or meta-Vietnamese
 * rather than a complete, natural real-world example sentence.
 */
export function isFormulaOrIncompletePattern(
  rawTemplate: string,
  exampleEn: string,
  exampleVi: string
): boolean {
  if (!exampleEn.trim() || !exampleVi.trim()) return true;
  if (FORMULA_EN_RE.test(rawTemplate) || FORMULA_EN_RE.test(exampleEn)) return true;
  if (FORMULA_VI_RE.test(exampleVi)) return true;
  if (XY_PLACEHOLDER_RE.test(exampleEn) || XY_PLACEHOLDER_RE.test(exampleVi)) return true;
  return false;
}

const PHONEME_SPOKEN_MAP: Record<string, string> = {
  'tuː': 'too',
  'səks': 'sux',
  'æ': 'short A',
  'ʊ': 'short U',
  'ɪ': 'short I',
  'e': 'short E',
  'ɑː': 'ah',
  'iː': 'long E',
  'uː': 'oo',
  'ɔː': 'aw',
  'ə': 'uh',
  'θ': 'T H',
  'ð': 'T H',
  'ʃ': 'S H',
  'ʒ': 'Z H',
  'tʃ': 'C H',
  'dʒ': 'J',
  'ŋ': 'N G',
};

/**
 * Sanitizes any English text right before sending it to TTS (Edge Neural,
 * Oxford Dictionary MP3, or browser SpeechSynthesis) so the voice NEVER says
 * "slash", "arrow", "middle dot", "left bracket", or mangled IPA symbols.
 */
export function prepareTextForSpeech(raw: string): string {
  if (!raw) return '';
  let text = raw
    .replace(/[\u200B-\u200D\uFEFF]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  if (!text) return '';

  // 1. Strip week-reference tags used in review/speed-drill prompts: "[W197]", "[W199/201]", "(W219–220)"
  text = text
    .replace(/^\[W\d+(?:\/\d+)?\]\s*/i, '')
    .replace(/\s*\(W\d+(?:\s*[–-]\s*\d+)?\)/gi, '');

  // 2. Domain-specific slash idioms & units (BEFORE generic slash replacement)
  text = text
    .replace(/\b24\s*\/\s*7\b/g, 'twenty-four seven')
    .replace(/\b50\s*\/\s*50\b/g, 'fifty-fifty')
    .replace(/\bA\s*\/\s*B\b/g, 'A B')
    .replace(/\bTrue\s*\/\s*False\s*\/\s*Not Given\b/gi, 'True, False, or Not Given')
    .replace(/\bWh\s*\/\s*kg\b/g, 'watt-hours per kilogram')
    .replace(/\bkm\s*\/\s*h\b/gi, 'kilometers per hour')
    .replace(/\bmg\s*\/\s*dL\b/g, 'milligrams per deciliter');

  // 3. Common natural slash pairs (spoken with "or" / "and or")
  text = text
    .replace(/\b(a)\s*\/\s*(an)\b/gi, '$1 or $2')
    .replace(/\b(he)\s*\/\s*(she)\b/gi, '$1 or $2')
    .replace(/\b(she)\s*\/\s*(he)\b/gi, '$1 or $2')
    .replace(/\b(him)\s*\/\s*(her)\b/gi, '$1 or $2')
    .replace(/\b(his)\s*\/\s*(her)\b/gi, '$1 or $2')
    .replace(/\b(and)\s*\/\s*(or)\b/gi, '$1 or $2')
    .replace(/\b(good)\s*\/\s*(bad)\b/gi, '$1 or $2')
    .replace(/\b(yes)\s*\/\s*(no)\b/gi, '$1 or $2')
    .replace(/\b(was)\s*\/\s*(were)\b/gi, '$1 or $2')
    .replace(/\b(do)\s*\/\s*(does)\b/gi, '$1 or $2')
    .replace(/\b(is)\s*\/\s*(are)\b/gi, '$1 or $2')
    .replace(/\b(has)\s*\/\s*(have)\b/gi, '$1 or $2')
    .replace(/\b(formal)\s*\/\s*(legal)\b/gi, '$1 or $2')
    .replace(/\b(realistic)\s*\/\s*(workable)\b/gi, '$1 or $2')
    .replace(/\b(idiom)\s*\/\s*(prepositional)\b/gi, '$1 or $2');

  // 4. Parenthesized IPA pronunciations like "(/neɪm/)", "(/lɪv/)", "(/ð/)" -> remove cleanly
  text = text.replace(/\(\s*\/[^/)]+\/\s*\)/g, '');

  // 5. Inline phoneme markers inside sentences, e.g. "final /t/", "soft /d/", "vowel /tuː/", "short /æ/"
  text = text.replace(/\/([^/\s]{1,12})\//g, (match, inner: string) => {
    if (PHONEME_SPOKEN_MAP[inner]) {
      return PHONEME_SPOKEN_MAP[inner];
    }
    // Single ASCII letter phoneme like /t/, /d/, /r/, /s/, /w/, /z/
    if (/^[a-zA-Z]$/.test(inner)) {
      return inner.toUpperCase();
    }
    // If it contains IPA symbols, omit rather than letting TTS spell gibberish
    if (/[ɪʊɛæɑɔəʌɜɚɝʃʒθðŋˈˌːt̬]/.test(inner)) {
      return '';
    }
    return match;
  });

  // 6. Double-slash rhythm pause markers "//" -> natural spoken pause
  text = text.replace(/\s*\/\/\s*/g, ', ');

  // 7. Parenthetical dialect/region notes with slash like "(Northern / UK)" -> "(Northern UK)"
  text = text.replace(/\(([^)]*?)\s*\/\s*([^)]*?)\)/g, '($1, $2)');

  // 8. Remaining bracketed placeholders
  //    e.g. "[Action Required]" -> "Action Required:", "[SUBSTANCE]" -> "blank", "[item]" -> "item"
  text = text.replace(/\[([^\]]+)\]/g, (_m, inner: string) => {
    const clean = inner.trim();
    if (!clean || clean === '…' || clean === '...') return '';
    if (/^[A-Z]{3,}$/.test(clean)) return 'blank';
    if (/^Action Required$/i.test(clean)) return 'Action Required:';
    return resolveBracketSlotEn(clean);
  });

  // 9. Slashes separating sentences or vocabulary pairs — NEVER read "slash"!
  //    - After sentence punctuation: "Yes, I do. / No, I don't." -> "Yes, I do. No, I don't."
  text = text.replace(/([.!?]["'”’]?)\s*\/\s*/g, '$1 ');
  //    - Spaced slash between options/words: "father / mother" -> "father, mother"
  text = text.replace(/\s+\/\s+/g, ', ');
  //    - Compact slash between words: "Cleft/Participle" -> "Cleft or Participle"
  text = text.replace(/([a-zA-Z0-9’'])\/([a-zA-Z0-9])/g, '$1 or $2');
  //    - Any stray single slashes left over
  text = text.replace(/\//g, ', ');

  // 10. Arrows, middle dots, bullets, pipes -> clean natural pauses
  text = text
    .replace(/\s*(?:→|↔|⇒|->|=>)\s*/g, '. ')
    .replace(/\s*[·•|]\s*/g, ', ')
    .replace(/‿/g, ' ');

  // 11. Strip stray markdown/code characters that TTS may vocalize
  text = text.replace(/[\[\]\\*_~#]/g, '');

  // 12. Soften ellipses so TTS pauses naturally without awkward cadence
  text = text.replace(/\s*(?:…|\.\.\.)\s*/g, ', ');

  // 13. Collapse duplicate punctuation and extra spaces
  text = text
    .replace(/,\s*([.!?])/g, '$1')
    .replace(/([.!?])\s*,/g, '$1')
    .replace(/,\s*,+/g, ', ')
    .replace(/\.\s*\.+/g, '. ')
    .replace(/^\s*[,.;:]+\s*/, '')
    .replace(/\s*,\s*$/, '')
    .replace(/\s+([,.;:!?])/g, '$1')
    .replace(/\s{2,}/g, ' ')
    .trim();

  return text;
}
