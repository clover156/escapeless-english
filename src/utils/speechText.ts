/**
 * Shared text-to-speech & pattern-instantiation helpers.
 * Guarantees that TTS engines (Microsoft Edge Neural, Oxford MP3, and browser
 * SpeechSynthesis) NEVER vocalize awkward punctuation such as "slash", "arrow",
 * "middle dot", square brackets, or raw IPA transcription symbols.
 */

const SLOT_FILLERS_EN: Record<string, string> = {
  // People & identity
  'family member': 'older brother',
  'family member / friend': 'older brother',
  name: 'Minh',
  'your name': 'Linh',
  person: 'my manager',
  people: 'some old friends',
  colleague: 'Minh',
  client: 'our client',
  partner: 'our partner',
  stakeholder: 'our key stakeholder',
  stakeholders: 'our key stakeholders',
  customer: 'the customer',
  role: 'product manager',
  job: 'software engineer',
  'your job': 'marketing specialist',
  workplace: 'a tech company',
  'your workplace': 'a tech company in Ho Chi Minh City',
  company: 'our company',
  team: 'the product team',
  department: 'the engineering team',

  // Pronouns & grammar slots
  'he/she': 'he',
  'she/he': 'she',
  'him/her': 'him',
  'his/her': 'his',
  'a/an': 'a',
  'do/does': 'does',
  'is/are': 'is',
  'was/were': 'was',
  'has/have': 'has',
  'singular': 'desk',
  'plural': 'chairs',
  'noun': 'project',
  'plural noun': 'reports',
  'uncountable noun': 'information',
  'adj': 'practical',
  'adjective': 'clear',
  'adverb': 'carefully',
  'verb': 'finish',
  'base verb': 'check the details',
  'verb-ed': 'visited my parents',
  'past verb': 'finished the report',
  'past action': 'went to the park with my friends',
  'v-ing': 'working together',
  'v3': 'completed the task',
  'v2': 'finished early',
  'preposition': 'next to the window',
  'subject': 'our team',
  'object': 'the updated plan',
  'clause': 'we review the numbers carefully',

  // Things, places, shopping & daily life
  item: 'jacket',
  product: 'laptop',
  food: 'beef noodles',
  dish: 'grilled chicken',
  drink: 'iced coffee',
  color: 'navy blue',
  size: 'medium',
  place: 'nearest subway station',
  location: 'city center',
  landmark: 'central post office',
  city: 'Da Nang',
  country: 'Japan',
  floor: 'third floor',
  room: 'meeting room',
  hobby: 'reading books',
  activity: 'going for a morning walk',
  sport: 'badminton',
  weather: 'sunny and breezy',
  symptom: 'a mild headache',
  medicine: 'some cough syrup',

  // Time, dates & numbers
  number: 'twenty-five',
  price: 'forty dollars',
  amount: 'ten percent',
  percent: 'fifteen percent',
  time: 'three o’clock',
  day: 'Friday',
  date: 'next Monday',
  duration: 'twenty minutes',
  deadline: 'Thursday afternoon',
  schedule: 'Tuesday morning',
  frequency: 'twice a week',
  'time frame': 'two weeks',
  timeframe: 'two weeks',
  timeline: 'next quarter',

  // Work, communication & B1-C1 discussion slots
  action: 'send me the file',
  'work task': 'finish the weekly report',
  task: 'the client proposal',
  'task a': 'the design review',
  'task b': 'the final presentation',
  topic: 'our launch timeline',
  issue: 'the delivery delay',
  problem: 'the slow checkout process',
  cause: 'an outdated server setting',
  'root cause': 'an outdated server setting',
  reason: 'we want to keep quality high',
  solution: 'splitting the rollout into two phases',
  fix: 'a quick software patch',
  workaround: 'a temporary manual check',
  steps: 'export the report and share it by noon',
  process: 'manual approval',
  disruption: 'a brief network outage',
  scope: 'our checkout page',
  impact: 'faster customer onboarding',
  outcome: 'steady quarterly growth',
  result: 'a twenty percent drop in errors',
  benefit: 'clearer team communication',
  risk: 'missing the Friday launch',
  'trade-off': 'extending the timeline by two days',
  concern: 'the tight budget',
  caveat: 'we need final sign-off first',
  concession: 'keeping the core features unchanged',
  counterpoint: 'the upfront cost is still significant',
  counterargument: 'that the upfront cost is still significant',
  stance: 'a phased launch is safer',
  premise: 'customer trust comes first',
  conclusion: 'we should prioritize reliability this quarter',
  summary: 'we are on track for Friday',
  takeaway: 'clear communication prevents costly rework',
  goal: 'improving response time by thirty percent',
  milestone: 'the beta release',
  metric: 'weekly retention',
  idea: 'running a small pilot first',
  evidence: 'last month’s user survey',
  fact: 'most users log in on mobile',
  clue: 'the sudden drop in traffic',
  paraphrase: 'we need a simpler onboarding flow',
  'point 1': 'clear scope',
  'point 2': 'realistic deadlines',
  'option a': 'Option A',
  'option b': 'Option B',
  a: 'speed',
  b: 'quality',
  x: 'the new workflow',
  y: 'faster results',
  z: 'lower costs',
  '…': 'the next step',
  '...': 'the next step',
};

const SLOT_FILLERS_VI: Record<string, string> = {
  'người thân / bạn': 'anh trai',
  'người thân': 'anh trai',
  tên: 'Minh',
  'tên của bạn': 'Linh',
  'món đồ': 'chiếc áo khoác',
  'địa điểm': 'nhà ga gần nhất',
  'số': '25',
  'thời gian': '3 giờ chiều',
  'giờ': '3 giờ chiều',
  'ngày': 'thứ Sáu',
  'hành động': 'gửi cho mình tệp tài liệu',
  'vấn đề': 'việc giao hàng chậm',
  'nguyên nhân': 'cấu hình máy chủ cũ',
  'quy trình': 'khâu duyệt thủ công',
  'lý do': 'chúng ta muốn giữ chất lượng ổn định',
  'sự cố': 'sự cố mạng ngắn',
  'phạm vi': 'trang thanh toán',
  'các bước': 'xuất báo cáo và gửi trước buổi trưa',
};

function fixIndefiniteArticles(sentence: string): string {
  return sentence.replace(/\b(a|A)\s+([aeiouAEIOU][a-zA-Z]*)/g, (match, art: string, word: string) => {
    // Keep "a" before words pronounced with /juː/ or /w/ sound (university, user, one, European, useful, unit)
    if (/^(uni|use|usu|eur|one|once)/i.test(word)) {
      return match;
    }
    return `${art === 'A' ? 'An' : 'an'} ${word}`;
  });
}

function resolveBracketSlotEn(rawInner: string): string {
  const trimmed = rawInner.trim();
  if (!trimmed) return '';

  const lowerFull = trimmed.toLowerCase();
  if (SLOT_FILLERS_EN[lowerFull]) {
    return SLOT_FILLERS_EN[lowerFull];
  }

  // If the slot offers slash choices (e.g. "[one brother / two sisters]", "[left / right]"),
  // pick the first natural choice and resolve it if it's itself a meta-label.
  if (trimmed.includes('/')) {
    const firstChoice = trimmed.split('/')[0].trim();
    const firstLower = firstChoice.toLowerCase();
    if (SLOT_FILLERS_EN[firstLower]) {
      return SLOT_FILLERS_EN[firstLower];
    }
    return firstChoice.replace(/…|\.\.\./g, '').trim();
  }

  // Handle patterns like "[went to…]" -> "went to the park"
  if (/[…]|\.\.\./.test(trimmed)) {
    const cleaned = trimmed.replace(/[…]|\.\.\./g, '').trim();
    if (!cleaned) return 'the next step';
    if (/^went to$/i.test(cleaned)) return 'went to the park';
    return cleaned;
  }

  // Concrete word or phrase placed inside brackets for emphasis (e.g. "[father]", "[58]", "[high-context]")
  return trimmed;
}

/**
 * Turns a reusable sentence-pattern template containing `[slot]` placeholders
 * into a concrete, natural English example sentence suitable for display,
 * ProsodyGuide rhythm hints, and natural TTS audio.
 */
export function instantiatePatternTemplate(template: string): string {
  if (!template) return '';
  let result = template.trim();

  // Remove leading bracketed metadata tags like "[W197]" if any ever appear
  result = result.replace(/^\[W\d+(?:\/\d+)?\]\s*/i, '');

  // Replace every [slot] with a concrete natural filler
  result = result.replace(/\[([^\]]+)\]/g, (_m, inner: string) => resolveBracketSlotEn(inner));

  // Fix "a/an" left outside brackets
  result = result.replace(/\ba\s*\/\s*an\b/gi, 'a');
  result = result.replace(/\bhe\s*\/\s*she\b/gi, (m) => (m[0] === 'H' ? 'He' : 'he'));
  result = result.replace(/\bshe\s*\/\s*he\b/gi, (m) => (m[0] === 'S' ? 'She' : 'she'));
  result = result.replace(/\bhim\s*\/\s*her\b/gi, 'him');
  result = result.replace(/\bhis\s*\/\s*her\b/gi, (m) => (m[0] === 'H' ? 'His' : 'his'));

  // Fix a vs an after slot instantiation
  result = fixIndefiniteArticles(result);

  // Clean up spacing around punctuation
  result = result
    .replace(/\s+([,.;:!?])/g, '$1')
    .replace(/\s{2,}/g, ' ')
    .trim();

  return result;
}

/**
 * Cleans bracketed Vietnamese pattern translations (e.g. "Đây là [người thân / bạn] của mình, [Tên].")
 * so they read cleanly alongside the instantiated English example.
 */
export function cleanPatternExampleVi(rawVi: string): string {
  if (!rawVi || !/[\[\]]/.test(rawVi)) return rawVi;
  return rawVi
    .replace(/\[([^\]]+)\]/g, (_m, inner: string) => {
      const trimmed = inner.trim();
      const lower = trimmed.toLowerCase();
      if (SLOT_FILLERS_VI[lower]) return SLOT_FILLERS_VI[lower];
      if (trimmed.includes('/')) {
        const first = trimmed.split('/')[0].trim();
        return SLOT_FILLERS_VI[first.toLowerCase()] || first;
      }
      return trimmed;
    })
    .replace(/\s+([,.;:!?])/g, '$1')
    .replace(/\s{2,}/g, ' ')
    .trim();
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
