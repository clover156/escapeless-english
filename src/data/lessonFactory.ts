import {
  AudioBlock,
  BilingualText,
  LessonDay,
  ListeningQuizItem,
  PronunciationTip,
  RolePlayLine,
  RubricCriterion,
  SentencePattern,
  SpeedDrillItem,
  VocabItem,
} from '../types/curriculum';
import {
  cleanPatternExampleVi,
  instantiatePatternTemplate,
  isFormulaOrIncompletePattern,
} from '../utils/speechText';

type VocabInput =
  | VocabItem
  | {
      en: string;
      ipa: string;
      vi: string;
      example: string;
      exampleVi?: string;
    };

type PatternInput =
  | SentencePattern
  | {
      en: string;
      vi: string;
      note?: BilingualText;
      template?: string;
    };

type PronunciationInput =
  | PronunciationTip
  | {
      sound: string;
      tip: BilingualText;
      example: string;
      ipa?: string;
    };

type SpeedDrillInput =
  | SpeedDrillItem
  | {
      id: string;
      promptEn: string;
      promptVi: string;
      sampleAnswerEn: string;
      sampleAnswerVi?: string;
      targetSeconds?: number;
    };

type RolePlayLineInput =
  | RolePlayLine
  | {
      speaker: 'partner' | 'learner';
      en: string;
      vi: string;
      hint?: BilingualText;
      pauseForUserSec?: number;
    };

export interface CompactDaySpec {
  dayNumber: number;
  idOverride?: string;
  slug: string;
  title: BilingualText;
  subtitle: BilingualText;
  durationMinutes?: number;
  goal: BilingualText;
  intro: BilingualText;
  vocab: VocabInput[];
  patterns: PatternInput[];
  pronunciation: PronunciationInput[];
  audioSpeed?: number;
  audioVoiceNote?: BilingualText;
  audioLines: (string | { speaker: 'A' | 'B'; speakerLabel?: string; text: string; pauseAfterSec?: number })[];
  missionSteps: BilingualText[];
  voicePromptEn: string;
  voicePromptVi: string;
  nextDayTeaser: BilingualText;
  speedDrill?: SpeedDrillInput[];
  rolePlay?: {
    scenario: BilingualText;
    partnerName: string;
    learnerRole?: string;
    lines: RolePlayLineInput[];
  };
  rubricCriteria?: RubricCriterion[];
  listeningQuiz?: {
    instruction: BilingualText;
    items: ListeningQuizItem[];
  };
}

export interface CompactWeekSpec {
  weekNumber: number;
  level: 'Level A0' | 'Level A1 Daily' | 'Level A1→A2' | 'Level A2→B1' | 'Level B1→B2' | 'Level B2→C1' | 'Level C1→C2';
  weekTitleVi: string;
  weekTitleEn: string;
  days: CompactDaySpec[];
}

function normalizeVocab(item: VocabInput, level: CompactWeekSpec['level']): VocabItem {
  const base: VocabItem =
    'word' in item
      ? item
      : {
          word: item.en,
          ipa: item.ipa,
          meaningVi: item.vi,
          exampleEn: item.example,
          exampleVi: item.exampleVi || '',
        };
  const cleanExampleEn = naturalizeSpokenLine(
    base.exampleEn.replace(/\[([^\]]+)\]/g, '$1').replace(/\s*(?:…|\.\.\.)\s*$/, '.'),
    level
  );
  return {
    ...base,
    exampleEn: cleanExampleEn,
  };
}

/**
 * Curated, 100% natural native EN + VI examples for core beginner/elementary
 * structural templates (especially Weeks 4–46 where vocab items may omit exampleVi).
 */
const CURATED_PATTERN_EXAMPLES: Record<string, { en: string; vi: string }> = {
  'i need a [item].': {
    en: 'I need a new notebook and a pen.',
    vi: 'Mình cần một quyển sổ mới và một cây bút.',
  },
  'i want to buy [item].': {
    en: 'I want to buy a white shirt.',
    vi: 'Mình muốn mua một chiếc áo sơ mi trắng.',
  },
  'how much is this [item]?': {
    en: 'How much is this jacket?',
    vi: 'Chiếc áo khoác này giá bao nhiêu ạ?',
  },
  'do you have this in [color / size]?': {
    en: 'Do you have this in medium?',
    vi: 'Bên bạn có cái này cỡ vừa không?',
  },
  'excuse me, where is the [place]?': {
    en: 'Excuse me, where is the nearest subway station?',
    vi: 'Xin lỗi, ga tàu điện ngầm gần nhất ở đâu vậy ạ?',
  },
  'the [place] is opposite the [landmark].': {
    en: 'The coffee shop is opposite the post office.',
    vi: 'Quán cà phê nằm đối diện bưu điện.',
  },
  "sure! take the elevator to the [floor], go straight, and it's on your [left/right].": {
    en: "Sure! Take the elevator to the third floor, go straight, and it's on your left.",
    vi: 'Được chứ! Đi thang máy lên tầng 3, đi thẳng, rồi nó nằm bên tay trái bạn.',
  },
  'yesterday, i [verb-ed].': {
    en: 'Yesterday, I visited my parents and cooked dinner.',
    vi: 'Hôm qua mình về thăm bố mẹ và nấu bữa tối.',
  },
  'on saturday, i went to [place] and saw [people].': {
    en: 'On Saturday, I went to a quiet café and caught up with some old friends.',
    vi: 'Thứ Bảy mình ra một quán cà phê yên tĩnh và gặp vài người bạn cũ.',
  },
  'last weekend, i [past action].': {
    en: 'Last weekend, I went to the park with my friends.',
    vi: 'Cuối tuần trước mình đi công viên cùng mấy người bạn.',
  },
  'did you [base verb]?': {
    en: 'Did you get some rest this weekend?',
    vi: 'Cuối tuần vừa rồi bạn có nghỉ ngơi chút nào không?',
  },
  'i just [past verb].': {
    en: 'I just stayed home and caught up on sleep.',
    vi: 'Mình chỉ ở nhà ngủ bù thôi.',
  },
  'can you [action], please?': {
    en: 'Can you send me the updated file, please?',
    vi: 'Bạn gửi giúp mình tệp tài liệu mới cập nhật được không?',
  },
  'can i [action] today?': {
    en: 'Can I send you the draft this afternoon?',
    vi: 'Chiều nay mình gửi bạn bản nháp được không?',
  },
  'sure! i will [action] right now.': {
    en: "Sure! I'll send it over right now.",
    vi: 'Được chứ! Mình gửi sang ngay bây giờ.',
  },
  'today, i need to [work task].': {
    en: 'Today, I need to finish the weekly report.',
    vi: 'Hôm nay mình cần làm xong báo cáo tuần.',
  },
  'it will be ready by [time / day].': {
    en: "It'll be ready by 3 p.m. today.",
    vi: 'Nó sẽ xong trước 3 giờ chiều nay.',
  },
  'sure, i will update you by [time].': {
    en: "Sure, I'll update you by 3 p.m.",
    vi: 'Vâng, mình sẽ cập nhật lại cho bạn trước 3 giờ chiều.',
  },
  'hello, this is [name] speaking. how can i help you?': {
    en: 'Hello, this is Linh speaking. How can I help you?',
    vi: 'Alo, Linh đang nghe ạ. Mình có thể giúp gì cho bạn?',
  },
  'how about [day / time]? — that works for me!': {
    en: 'How about Friday at 2 p.m.? — That works for me!',
    vi: 'Thứ Sáu lúc 2 giờ chiều thì sao? — Giờ đó hợp với mình đấy!',
  },
  "sorry, i'm busy at [time]. can we move it to [new time]?": {
    en: "Sorry, I'm busy at 10 a.m. Can we move it to 2 p.m.?",
    vi: 'Xin lỗi, 10 giờ sáng mình bận rồi. Mình dời sang 2 giờ chiều được không?',
  },
  '[time] works better for me.': {
    en: 'Thursday afternoon works better for me.',
    vi: 'Chiều thứ Năm tiện cho mình hơn.',
  },
  "let's lock in [day and time]. see you then!": {
    en: "Let's lock in Friday at 10 a.m. See you then!",
    vi: 'Chốt 10 giờ sáng thứ Sáu nhé. Hẹn gặp bạn lúc đó!',
  },
  "excuse me, the [device] doesn't work.": {
    en: "Excuse me, the printer doesn't work.",
    vi: 'Xin lỗi, máy in không hoạt động ạ.',
  },
  'tomorrow, i will [base verb].': {
    en: "Tomorrow, I'll review the proposal with my team.",
    vi: 'Ngày mai mình sẽ xem lại bản đề xuất cùng cả nhóm.',
  },
  'next week, i will fly to [city] for a business trip and come back on [day].': {
    en: "Next week, I'll fly to Da Nang for a business trip and come back on Friday.",
    vi: 'Tuần tới mình sẽ bay đi Đà Nẵng công tác và về vào thứ Sáu.',
  },
  'every day i [present]. last weekend i [past]. next week i will [future].': {
    en: "Every day I study English for 20 minutes. Last weekend I visited my family. Next week I'll start a new project.",
    vi: 'Mỗi ngày mình học tiếng Anh 20 phút. Cuối tuần trước mình về thăm gia đình. Tuần tới mình sẽ bắt đầu một dự án mới.',
  },
  'next month, my goal is to [future plan].': {
    en: 'Next month, my goal is to speak English confidently in team meetings.',
    vi: 'Tháng tới mục tiêu của mình là nói tiếng Anh tự tin trong các buổi họp nhóm.',
  },
  'this is my [family member / friend], [name].': {
    en: 'This is my older brother, Minh.',
    vi: 'Đây là anh trai của mình, anh Minh.',
  },
  "she likes [a], but she doesn't like [b].": {
    en: "She likes black coffee, but she doesn't like sweet tea.",
    vi: 'Cô ấy thích cà phê đen, nhưng không thích trà ngọt.',
  },
  "i don't [verb], and he doesn't [verb].": {
    en: "I don't drink soda, and he doesn't eat fast food.",
    vi: 'Mình không uống nước ngọt, còn anh ấy thì không ăn đồ ăn nhanh.',
  },
  'i [always / usually / sometimes / never] [verb] [at / on / in] [time].': {
    en: 'I usually wake up at 6:30 in the morning.',
    vi: 'Mình thường thức dậy lúc 6 giờ 30 sáng.',
  },
  'how often do you [verb]? — i [verb] [twice a week / every day].': {
    en: 'How often do you work out? — I work out twice a week.',
    vi: 'Bạn có hay tập thể dục không? — Mình tập hai lần một tuần.',
  },
  'there is a [singular] [preposition]… · there are [plural] [preposition]…': {
    en: 'There is a desk next to the window, and there are two chairs beside it.',
    vi: 'Có một cái bàn cạnh cửa sổ, và có hai chiếc ghế ở bên cạnh.',
  },
  "it's right [on / next to / under] the [object].": {
    en: "It's right next to the coffee machine.",
    vi: 'Nó nằm ngay cạnh máy pha cà phê ấy.',
  },
  'i [usually / rarely] [verb] + [time/place].': {
    en: 'I usually wake up at 6:30 a.m.',
    vi: 'Tôi thường thức dậy lúc 6:30 sáng.',
  },
  'i am [always / never] [adjective/late] for [work].': {
    en: "I'm never late for work.",
    vi: 'Tôi không bao giờ đi làm muộn.',
  },
  'i [usually / twice a week] + [verb]...': {
    en: 'I usually go jogging twice a week after work.',
    vi: 'Tôi thường đi chạy bộ hai lần một tuần sau giờ làm.',
  },
  'he/she has [hair] and wears [glasses]. / he/she is [outgoing and reliable].': {
    en: "He has short dark hair and wears glasses. He's outgoing and reliable.",
    vi: 'Anh ấy có mái tóc đen ngắn và đeo kính. Anh ấy rất hòa đồng và đáng tin cậy.',
  },
  'thanks for having me! / how do you know [host]?': {
    en: 'Thanks for having me! How do you know the host?',
    vi: 'Cảm ơn đã mời mình nhé! Bạn quen chủ nhà thế nào vậy?',
  },
  'we have enough [time] / we don’t have enough [cups].': {
    en: "We have enough time, but we don't have enough cups.",
    vi: 'Chúng ta có đủ thời gian, nhưng không có đủ cốc.',
  },
  'my [color + type] suitcase didn’t arrive. here is my baggage tag.': {
    en: "My black carry-on suitcase didn't arrive. Here's my baggage tag.",
    vi: 'Chiếc vali xách tay màu đen của tôi chưa tới. Đây là thẻ hành lý của tôi ạ.',
  },
  'i went to […] by […] for […] days.': {
    en: 'I went to Da Nang by plane for four days.',
    vi: 'Mình đi Đà Nẵng bằng máy bay trong bốn ngày.',
  },
  'my favorite trip was to […]. first, […]. then, […]. it was unforgettable!': {
    en: 'My favorite trip was to Da Nang. First, we walked along the beach. Then, we tried local street food. It was unforgettable!',
    vi: 'Chuyến đi mình thích nhất là tới Đà Nẵng. Đầu tiên tụi mình dạo biển, sau đó ăn thử đặc sản địa phương. Thật khó quên!',
  },
  'i live in [city]. i enjoy […], because […]. although […], overall i […]. next year, i might […].': {
    en: "I live in Ho Chi Minh City. I enjoy cooking at home because it helps me unwind. Although weekdays are busy, overall I love my routine. Next year, I might travel to Japan.",
    vi: 'Mình sống ở TP. Hồ Chí Minh. Mình thích nấu ăn ở nhà vì giúp thư giãn. Dù ngày thường khá bận, nhìn chung mình rất thích nhịp sống này. Năm tới có thể mình sẽ đi Nhật.',
  },
};

interface SentenceCandidate {
  en: string;
  vi: string;
  sourceRank: number;
}

const TOKEN_STOPWORDS = new Set([
  'the', 'a', 'an', 'to', 'of', 'in', 'on', 'at', 'for', 'and', 'or', 'is', 'are', 'am',
  'be', 'it', 'this', 'that', 'my', 'your', 'our', 'we', 'i', 'you', 'he', 'she', 'they',
  'verb', 'noun', 'adj', 'adjective', 'adverb', 'clause', 'subject', 'object', 'time',
  'place', 'x', 'y', 'z', 's', 'v', 'v2', 'v3', 'ing',
]);

function extractKeyTokens(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9'\s-]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 2 && !TOKEN_STOPWORDS.has(w));
}

function buildLessonSentencePool(
  d: CompactDaySpec,
  vocab: VocabItem[],
  level: CompactWeekSpec['level']
): SentenceCandidate[] {
  const pool: SentenceCandidate[] = [];
  const seen = new Set<string>();

  const push = (rawEn?: string, rawVi?: string, sourceRank = 1) => {
    if (!rawEn || !rawVi) return;
    const en = naturalizeSpokenLine(
      rawEn.replace(/\[([^\]]+)\]/g, '$1').trim(),
      level
    );
    const vi = cleanPatternExampleVi(rawVi).trim();
    if (!en || !vi || en.length < 10) return;
    if (isFormulaOrIncompletePattern('', en, vi)) return;
    const key = en.toLowerCase();
    if (seen.has(key)) return;
    seen.add(key);
    pool.push({ en, vi, sourceRank });
  };

  // 1. Bespoke vocab examples with full Vietnamese translations (highest relevance for Day 1–5)
  for (const v of vocab) {
    push(v.exampleEn, v.exampleVi, 3);
  }
  // 2. Role-play lines (real dialogue turns)
  if (d.rolePlay?.lines) {
    for (const line of d.rolePlay.lines) {
      if ('textEn' in line) {
        push(line.textEn, line.textVi, 2);
      } else {
        push(line.en, line.vi, 2);
      }
    }
  }
  // 3. Speed-drill model answers & questions
  if (d.speedDrill) {
    for (const sd of d.speedDrill) {
      if ('questionEn' in sd) {
        push(sd.modelAnswerEn, sd.hintVi, 2);
        push(sd.questionEn, sd.questionVi, 1);
      } else {
        push(sd.sampleAnswerEn, sd.sampleAnswerVi, 2);
        push(sd.promptEn, sd.promptVi, 1);
      }
    }
  }
  // 4. Daily voice prompt (always complete, natural, and lesson-matched)
  push(d.voicePromptEn, d.voicePromptVi, 2);

  return pool;
}

function pickBestGroundedCandidate(
  template: string,
  pool: SentenceCandidate[],
  used: Set<string>
): SentenceCandidate | null {
  if (pool.length === 0) return null;
  const tplTokens = extractKeyTokens(template);
  const firstWord = template
    .replace(/\[[^\]]+\]/g, '')
    .trim()
    .split(/\s+/)[0]
    ?.toLowerCase();

  let best: SentenceCandidate | null = null;
  let bestScore = -1;

  for (const cand of pool) {
    if (used.has(cand.en.toLowerCase())) continue;
    const candLower = cand.en.toLowerCase();
    const candTokens = new Set(extractKeyTokens(cand.en));
    let overlap = 0;
    for (const tok of tplTokens) {
      if (candTokens.has(tok) || candLower.includes(tok)) {
        overlap += 2;
      }
    }
    const startsSame = firstWord && firstWord.length >= 2 && candLower.startsWith(firstWord) ? 1.5 : 0;
    // Prefer concise, crisp single-sentence examples over 4-sentence monologues
    const lengthBonus = cand.en.length <= 140 ? 1 : 0;
    const score = overlap + startsSame + lengthBonus + cand.sourceRank * 0.25;
    if (score > bestScore) {
      bestScore = score;
      best = cand;
    }
  }

  return best || pool.find((c) => !used.has(c.en.toLowerCase())) || pool[0];
}

function normalizePatternWithContext(
  item: PatternInput,
  level: CompactWeekSpec['level'],
  pool: SentenceCandidate[],
  used: Set<string>
): SentencePattern {
  const defaultNote: BilingualText = {
    vi: 'Nghe mẫu, nhại theo đúng nhịp rồi thay thông tin thật của bạn vào nhé.',
    en: 'Listen, shadow the rhythm, and swap in your own real-life details.',
  };

  let rawTemplate: string;
  let rawEn: string;
  let rawVi: string;
  let note: BilingualText;
  let hasExplicitExample = false;

  if ('template' in item && 'exampleEn' in item) {
    rawTemplate = item.template;
    rawEn = item.exampleEn;
    rawVi = item.exampleVi;
    note = item.note;
    hasExplicitExample = item.template.trim() !== item.exampleEn.trim();
  } else {
    const compact = item as { en: string; vi: string; note?: BilingualText; template?: string };
    rawTemplate = compact.template || compact.en;
    rawEn = compact.en;
    rawVi = compact.vi;
    note = compact.note || defaultNote;
    hasExplicitExample = Boolean(compact.template && compact.template.trim() !== compact.en.trim());
  }

  const candidateEn = naturalizeSpokenLine(
    /[\[\]]/.test(rawEn) || /\s\+\s/.test(rawEn) ? instantiatePatternTemplate(rawEn) : rawEn,
    level
  );
  const candidateVi = cleanPatternExampleVi(rawVi);

  // If the author provided a genuinely concrete natural example sentence, keep it!
  const needsGroundedReplacement = hasExplicitExample
    ? isFormulaOrIncompletePattern('', candidateEn, candidateVi)
    : isFormulaOrIncompletePattern(rawTemplate, candidateEn, candidateVi);

  if (!needsGroundedReplacement) {
    used.add(candidateEn.toLowerCase());
    return {
      template: rawTemplate,
      exampleEn: candidateEn,
      exampleVi: candidateVi,
      note,
    };
  }

  // 1. Check curated exact-match examples first (for A0–A1→A2 core templates)
  const curatedKey = rawTemplate.trim().toLowerCase();
  const curated = CURATED_PATTERN_EXAMPLES[curatedKey];
  if (curated) {
    const en = naturalizeSpokenLine(curated.en, level);
    used.add(en.toLowerCase());
    return {
      template: rawTemplate,
      exampleEn: en,
      exampleVi: curated.vi,
      note,
    };
  }

  // 2. Ground in THIS lesson's own natural, complete EN + VI sentences
  const grounded = pickBestGroundedCandidate(rawTemplate, pool, used);
  if (grounded) {
    used.add(grounded.en.toLowerCase());
    return {
      template: rawTemplate,
      exampleEn: grounded.en,
      exampleVi: grounded.vi,
      note,
    };
  }

  // 3. Last-resort clean fallback
  return {
    template: rawTemplate,
    exampleEn: candidateEn,
    exampleVi: candidateVi,
    note,
  };
}

function extractPracticeWords(example: string, fallback: string): string[] {
  const cleaned = example
    // First convert rhythm pause markers "//" into clean separators before stripping IPA /.../
    .replace(/\s*\/\/\s*/g, ' · ')
    // Only strip actual IPA/phoneme slashes (no spaces inside, <= 18 chars)
    .replace(/\/[^/\s]{1,18}\//g, ' ')
    .split(/[·,|;]/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0 && s.length <= 48 && /[a-zA-Z]/.test(s));
  if (cleaned.length > 0) return cleaned.slice(0, 4);
  return [fallback];
}

function normalizePronunciation(item: PronunciationInput): PronunciationTip {
  if ('target' in item) {
    return item;
  }
  const ipaMatch = item.example.match(/\/[^/]+\//g);
  const ipaFromExample = ipaMatch ? ipaMatch.slice(0, 2).join(' · ') : '';
  return {
    target: item.sound,
    ipa: item.ipa || ipaFromExample || item.example,
    commonMistake: {
      vi: 'Thường bị đọc lướt âm cuối, sai trọng âm hoặc chưa giữ rõ nhịp câu tự nhiên.',
      en: 'Dropping ending sounds, misplacing word stress, or flattening sentence rhythm.',
    },
    howToFix: item.tip,
    practiceWords: extractPracticeWords(item.example, item.sound),
  };
}

function normalizeSpeedDrill(item: SpeedDrillInput): SpeedDrillItem {
  if ('questionEn' in item) {
    return item;
  }
  return {
    id: item.id,
    questionEn: item.promptEn,
    questionVi: item.promptVi,
    responseSeconds: item.targetSeconds ?? 4,
    modelAnswerEn: item.sampleAnswerEn,
    hintVi: item.sampleAnswerVi || 'Trả lời thành câu trọn vẹn và giữ rõ âm cuối nhé.',
  };
}

function normalizeRolePlayLines(
  lines: RolePlayLineInput[],
  partnerName: string,
  learnerRole: string,
  weekNumber: number
): RolePlayLine[] {
  return lines.map((line, idx) => {
    if ('textEn' in line) {
      return line;
    }
    const isPartner = line.speaker === 'partner';
    return {
      id: `w${weekNumber}-rp-${idx + 1}`,
      speaker: isPartner ? 'A' : 'B',
      roleName: isPartner ? partnerName : learnerRole,
      textEn: line.en,
      textVi: line.vi,
      pauseForUserSec: isPartner ? undefined : (line.pauseForUserSec ?? 6),
      hintEn: line.hint ? `${line.hint.vi} (${line.hint.en})` : undefined,
    };
  });
}

function buildSchedule(
  level: 'Level A0' | 'Level A1 Daily' | 'Level A1→A2' | 'Level A2→B1' | 'Level B1→B2' | 'Level B2→C1' | 'Level C1→C2',
  dayNumber: number,
  duration: number
) {
  if (dayNumber === 6) {
    return [
      { task: { vi: 'Kiểm tra & chỉnh phát âm các từ hay nhầm', en: 'Pronunciation clinic & sound check' }, minutes: 7 },
      { task: { vi: 'Chạy bài Speed Q&A phản xạ nhanh (2 vòng)', en: 'Run Speed Q&A Drill (2 rounds)' }, minutes: 13 },
      { task: { vi: 'Thu âm trả lời dồn dập không nhìn chữ', en: 'Record rapid answers without notes' }, minutes: 5 },
    ];
  }
  if (dayNumber === 7) {
    return [
      { task: { vi: 'Nghe trọn hội thoại mẫu 2 nhân vật', en: 'Listen to the 2-speaker model dialogue' }, minutes: 6 },
      { task: { vi: 'Nhập vai đối thoại thực tế (Role-Play)', en: 'Practice Interactive Role-Play' }, minutes: 12 },
      { task: { vi: 'Nói tự do 1 phút & tự chấm điểm tuần', en: '1-minute unscripted speech & self-check' }, minutes: 7 },
    ];
  }
  if (level !== 'Level A0') {
    if (dayNumber === 1) {
      return [
        { task: { vi: 'Học từ vựng & phiên âm US IPA', en: 'Learn core words & US IPA' }, minutes: 5 },
        { task: { vi: 'Nghe nhận diện không nhìn chữ (3 lần)', en: 'Blind listening recognition (3x)' }, minutes: 12 },
        { task: { vi: 'Nhại theo đúng nhịp & ngữ điệu (2 vòng)', en: 'Shadowing rhythm & tone (2 rounds)' }, minutes: 8 },
        { task: { vi: 'Tự nói & thu âm giọng mình', en: 'Speak & record voice check' }, minutes: 5 },
      ];
    }
    if (dayNumber === 2) {
      return [
        { task: { vi: 'Xem nhanh từ khóa trước khi nghe', en: 'Preview key words before listening' }, minutes: 4 },
        { task: { vi: 'Nghe lấy ý chính, chi tiết & kiểm tra hiểu bài', en: 'Listen for main ideas, details & quiz' }, minutes: 13 },
        { task: { vi: 'Nghe từng câu & chép lại câu chính tả', en: 'Sentence-by-sentence dictation check' }, minutes: 7 },
        { task: { vi: 'Kể lại nội dung bằng lời của bạn', en: 'Retell the story in your own words' }, minutes: 6 },
      ];
    }
    if (dayNumber === 5) {
      return [
        { task: { vi: 'Nghe bài mẫu tốc độ chậm & tốc độ thường', en: 'Listen to model at slow & normal pace' }, minutes: 8 },
        { task: { vi: 'Nhại theo từng câu rồi nối liền cả bài', en: 'Shadow sentence-by-sentence, then full block' }, minutes: 8 },
        { task: { vi: 'Luyện nói nháp chỉ nhìn từ khóa', en: 'Rehearse using keywords only' }, minutes: 6 },
        { task: { vi: 'Thu âm bài nói 1 phút không nhìn chữ', en: 'Record 1-minute unscripted talk' }, minutes: 8 },
      ];
    }
    return [
      { task: { vi: 'Nắm quy tắc ngắn qua ví dụ nghe–nói', en: 'Spot the pattern through audio examples' }, minutes: 5 },
      { task: { vi: 'Nghe phân biệt & chọn đáp án đúng', en: 'Focused listening & discrimination check' }, minutes: 12 },
      { task: { vi: 'Luyện bật câu phản xạ theo nhịp audio', en: 'Spoken transformation & Q&A drill' }, minutes: 8 },
      { task: { vi: 'Thu âm thực hành & nghe lại tự sửa', en: 'Record & self-review pronunciation' }, minutes: 5 },
    ];
  }

  // Level A0 Days 1–5
  if (dayNumber === 5) {
    return [
      { task: { vi: 'Nghe bài mẫu tổng hợp (2 lượt)', en: 'Listen to the full model (2 rounds)' }, minutes: 5 },
      { task: { vi: 'Nhại nối mượt từng câu không ngắt quãng', en: 'Shadow smoothly sentence by sentence' }, minutes: 7 },
      { task: { vi: 'Thay thông tin thật & thu âm không nhìn chữ', en: 'Personalize & record without notes' }, minutes: 8 },
    ];
  }
  return [
    { task: { vi: 'Học cụm từ cốt lõi & nghe cách đọc chuẩn', en: 'Learn core chunks & US pronunciation' }, minutes: 4 },
    { task: { vi: 'Nghe audio mẫu & nhại theo trong khoảng nghỉ', en: 'Listen & shadow during pauses' }, minutes: 7 },
    { task: { vi: 'Chỉnh khẩu hình & âm đuôi trọng tâm', en: 'Pronunciation & ending-sound focus' }, minutes: 4 },
    { task: { vi: 'Tự nói & thu âm kiểm tra ngay trên web', en: 'Record & review your voice' }, minutes: Math.max(4, duration - 15) },
  ];
}

function defaultRubric(weekNumber: number, weekTitleVi: string, weekTitleEn: string): RubricCriterion[] {
  return [
    {
      id: `w${weekNumber}-c1`,
      label: { vi: '1. Nhớ cụm từ trọng tâm', en: '1. Core Vocabulary Recall' },
      description: {
        vi: `Nhớ và dùng đúng các cụm từ chính của Tuần ${weekNumber} (${weekTitleVi}) mà không cần tra lại.`,
        en: `Recall and use key chunks from Week ${weekNumber} (${weekTitleEn}) without peeking.`,
      },
      maxPoints: 2,
    },
    {
      id: `w${weekNumber}-c2`,
      label: { vi: '2. Mẫu câu trọn vẹn', en: '2. Complete Sentence Patterns' },
      description: {
        vi: 'Bật ra cả câu đầy đủ đúng cấu trúc, không chỉ nói rời từng từ đơn lẻ.',
        en: 'Speak in full natural sentences instead of isolated single words.',
      },
      maxPoints: 2,
    },
    {
      id: `w${weekNumber}-c3`,
      label: { vi: '3. Phát âm & âm cuối', en: '3. Pronunciation & Ending Sounds' },
      description: {
        vi: 'Giữ rõ các âm đuôi, trọng âm và nối âm đã luyện trong tuần này.',
        en: 'Keep ending sounds, syllable stress, and smooth linking practiced this week.',
      },
      maxPoints: 2,
    },
    {
      id: `w${weekNumber}-c4`,
      label: { vi: '4. Tốc độ phản xạ', en: '4. Response Speed' },
      description: {
        vi: 'Nghe câu hỏi và phản hồi trong khoảng 3–6 giây mà không dừng dịch từng từ.',
        en: 'Respond within 3–6 seconds without pausing to translate word by word.',
      },
      maxPoints: 2,
    },
    {
      id: `w${weekNumber}-c5`,
      label: { vi: '5. Tự tin đóng vai thực tế', en: '5. Real-Life Confidence' },
      description: {
        vi: 'Hoàn thành đoạn hội thoại đóng vai và tự nói 1 phút thật tự nhiên.',
        en: 'Complete the role-play smoothly and deliver a confident 1-minute talk.',
      },
      maxPoints: 2,
    },
  ];
}

/**
 * Removes textbook CEFR meta-talk and stiff uncontracted phrasing from spoken
 * audio scripts so every line sounds like authentic, usable native English.
 */
function naturalizeSpokenLine(
  text: string,
  level: CompactWeekSpec['level']
): string {
  let out = text
    .replace(/^At (?:the )?(?:A0|A1|A2|B1|B2|C1|C2)(?: listening speed| level| precision)?,\s*/gi, '')
    .replace(/\bIn C1 meetings\b/gi, 'In senior meetings')
    .replace(/\bIn C2 meetings\b/gi, 'In executive meetings')
    .replace(/\bA strong C1 essay\b/gi, 'A persuasive essay')
    .replace(/\bexecutive readiness at C1 level\b/gi, 'real executive readiness')
    .replace(/\bat (?:the )?(?:B2|C1|C2) level\b/gi, 'in high-stakes conversations')
    .replace(/\bReaching C1 means\b/gi, 'Real fluency means')
    .replace(/\bTrue C1 mastery\b/gi, 'Real mastery')
    .replace(/\bC1 mastery\b/gi, 'real mastery')
    .replace(/\bC1 fluency\b/gi, 'Real fluency')
    .replace(/\bC1 speakers\b/gi, 'seasoned speakers')
    .replace(/\bC1 listeners\b/gi, 'sharp listeners')
    .replace(/\bC1 proficiency\b/gi, 'high-level fluency')
    .replace(/\bC1 control\b/gi, 'effortless control')
    .replace(/\bC1 delivery\b/gi, 'confident delivery')
    .replace(/\bC1 agility\b/gi, 'real agility')
    .replace(/\bC1 prose\b/gi, 'crisp prose')
    .replace(/\bC1 writing\b/gi, 'executive writing')
    .replace(/\bC1 editing\b/gi, 'sharp editing')
    .replace(/\bC1 listening\b/gi, 'advanced listening')
    .replace(/\bC1 register\b/gi, 'natural register')
    .replace(/\bC1 patterns\b/gi, 'natural phrasing')
    .replace(/\bC1 words\b/gi, 'unfamiliar vocabulary')
    .replace(/\bC1 communication\b/gi, 'executive communication')
    .replace(/\bC2 fluency\b/gi, 'real fluency')
    .replace(/\bC2 mastery\b/gi, 'real mastery')
    .replace(/\bC2 speakers\b/gi, 'seasoned speakers')
    .replace(/\bC2 listeners\b/gi, 'sharp listeners')
    .replace(/\bC2 thinkers\b/gi, 'sharp thinkers')
    .replace(/\bC2 prose\b/gi, 'polished prose')
    .replace(/\bC2 writing\b/gi, 'masterful writing')
    .replace(/\bC2 delivery\b/gi, 'commanding delivery')
    .replace(/\bC2 nuance\b/gi, 'subtle nuance')
    .replace(/\bessential C2 radar\b/gi, 'essential instinct')
    .replace(/\bC2 intellectual command\b/gi, 'sharp critical thinking')
    .replace(/\bC2 precision\b/gi, 'surgical precision')
    .replace(/\bC2 communication\b/gi, 'high-level communication')
    .replace(/\bC2 speech\b/gi, 'natural fluent speech')
    .replace(/\bC2 discourse\b/gi, 'high-level discourse')
    .replace(/\bB2 fluency\b/gi, 'confident fluency')
    .replace(/\bLet us\b/g, "Let's")
    .replace(/\blet us\b/g, "let's");

  // Natural everyday spoken contractions for A2 -> C2 (keep A0/A1 clear for beginners)
  if (level !== 'Level A0' && level !== 'Level A1 Daily') {
    out = out
      .replace(/\bdo not\b/g, "don't")
      .replace(/\bDo not\b/g, "Don't")
      .replace(/\bdoes not\b/g, "doesn't")
      .replace(/\bDoes not\b/g, "Doesn't")
      .replace(/\bdid not\b/g, "didn't")
      .replace(/\bDid not\b/g, "Didn't")
      .replace(/\bcannot\b/g, "can't")
      .replace(/\bCannot\b/g, "Can't")
      .replace(/\bwill not\b/g, "won't")
      .replace(/\bWill not\b/g, "Won't")
      .replace(/\bwould not\b/g, "wouldn't")
      .replace(/\bshould not\b/g, "shouldn't")
      .replace(/\bcould not\b/g, "couldn't")
      .replace(/\bis not\b(?=\s+[a-z])/g, "isn't")
      .replace(/\bare not\b(?=\s+[a-z])/g, "aren't")
      .replace(/\bwas not\b(?=\s+[a-z])/g, "wasn't")
      .replace(/\bwere not\b(?=\s+[a-z])/g, "weren't")
      .replace(/\bhas not\b(?=\s+[a-z])/g, "hasn't")
      .replace(/\bhave not\b(?=\s+[a-z])/g, "haven't")
      .replace(/\bI will\b(?=\s+[a-z])/g, "I'll")
      .replace(/\bWe will\b(?=\s+[a-z])/g, "We'll")
      .replace(/\bwe will\b(?=\s+[a-z])/g, "we'll")
      .replace(/\bIt is\b(?=\s+(?:a|an|not|hard|easy|worth|clear|important|great|good|true|better|time|rare|common|tempting|often)\b)/g, "It's")
      .replace(/\bit is\b(?=\s+(?:a|an|not|hard|easy|worth|clear|important|great|good|true|better|time|rare|common|tempting|often)\b)/g, "it's")
      .replace(/\bThat is\b(?=\s+(?:why|how|where|what|not|a|the|fair|true|actually|exactly)\b)/g, "That's")
      .replace(/\bthat is\b(?=\s+(?:why|how|where|what|not|a|the|fair|true|actually|exactly)\b)/g, "that's")
      .replace(/\bI have\b(?=\s+(?:been|seen|heard|noticed|realized|worked|tried|found|learned|always|never)\b)/g, "I've")
      .replace(/\bWe have\b(?=\s+(?:been|seen|heard|noticed|realized|worked|tried|found|learned|always|never)\b)/g, "We've");
  }

  out = out.replace(/\s{2,}/g, ' ').trim();
  if (out.length > 0 && /^[a-z]/.test(out)) {
    out = out.charAt(0).toUpperCase() + out.slice(1);
  }
  return out;
}

const META_LECTURE_RE =
  /Instead of saying|Words like |Notice that "|Saying "|avoid saying|when you say "|phrases like /i;

const NATURAL_PARTNERS = ['Maya', 'David', 'Claire', 'Sam', 'Elena', 'Ben'];

function ensureSentenceEnd(s: string): string {
  const clean = s.trim();
  if (!clean) return '';
  return /[.!?]$/.test(clean) ? clean : `${clean}.`;
}

function wordCountOfBlocks(blocks: AudioBlock[]): number {
  return blocks.reduce((sum, b) => sum + b.text.split(/\s+/).filter(Boolean).length, 0);
}

function isMetaLectureScript(blocks: AudioBlock[]): boolean {
  return blocks.some((b) => META_LECTURE_RE.test(b.text));
}

/**
 * Upgrades stiff "AI lecturing about words" scripts or overly short single-voice
 * clips at upper levels (B1 -> C1) into natural 2-speaker conversations using
 * the lesson's own bespoke examples, patterns, and listening quiz quotes.
 */
function enrichUpperLevelListening(
  blocks: AudioBlock[],
  d: CompactDaySpec,
  spec: CompactWeekSpec,
  vocab: VocabItem[],
  patterns: SentencePattern[]
): AudioBlock[] {
  const isB2 = spec.level === 'Level B1→B2';
  const isC1 = spec.level === 'Level B2→C1';
  if (!isB2 && !isC1) return blocks;

  const hasTwoSpeakers = blocks.some((b) => b.speaker === 'B');
  const totalWords = wordCountOfBlocks(blocks);
  const hasMetaLecture = isMetaLectureScript(blocks);

  // Day 6 with Speed Drill: if single-speaker or short, turn into crisp 2-speaker Host <-> Speaker Q&A
  if (d.dayNumber === 6 && d.speedDrill && d.speedDrill.length >= 3 && (!hasTwoSpeakers || totalWords < 85)) {
    const drills = d.speedDrill.map(normalizeSpeedDrill);
    const out: AudioBlock[] = [];
    drills.forEach((item, idx) => {
      out.push({
        index: out.length + 1,
        speaker: 'A',
        speakerLabel: 'Host',
        text: naturalizeSpokenLine(item.questionEn, spec.level),
        pauseAfterSec: 4,
      });
      out.push({
        index: out.length + 1,
        speaker: 'B',
        speakerLabel: 'Model',
        text: naturalizeSpokenLine(ensureSentenceEnd(item.modelAnswerEn), spec.level),
        pauseAfterSec: idx === drills.length - 1 ? 0 : 2,
      });
    });
    return out;
  }

  // Keep already rich 2-speaker dialogues intact (unless they contain stiff meta-lecture lines)
  const minWords = isC1 ? 105 : 82;
  if (hasTwoSpeakers && totalWords >= minWords && !hasMetaLecture) {
    return blocks;
  }

  // Collect authentic, real-world spoken sentences from THIS exact lesson
  const pool: string[] = [];
  const pushUnique = (raw?: string) => {
    if (!raw) return;
    const cleaned = naturalizeSpokenLine(ensureSentenceEnd(raw), spec.level);
    if (!cleaned || cleaned.length < 18 || META_LECTURE_RE.test(cleaned)) return;
    if (!pool.some((p) => p.toLowerCase() === cleaned.toLowerCase())) {
      pool.push(cleaned);
    }
  };

  // Prefer actual listening quiz excerpts first (they are real workplace/life spoken quotes)
  if (d.listeningQuiz?.items) {
    for (const item of d.listeningQuiz.items) {
      pushUnique(item.audioText);
    }
  }
  // Keep any non-lecturing original audio lines
  if (!hasMetaLecture) {
    for (const b of blocks) {
      pushUnique(b.text);
    }
  }
  // Pull bespoke vocab example sentences & pattern examples from this exact lesson
  for (const v of vocab) {
    pushUnique(v.exampleEn);
  }
  for (const p of patterns) {
    pushUnique(p.exampleEn);
  }
  pushUnique(d.voicePromptEn);

  if (pool.length < 4) return blocks;

  const partner = NATURAL_PARTNERS[(spec.weekNumber + d.dayNumber) % NATURAL_PARTNERS.length];
  const topic = spec.weekTitleEn.replace(/^C1\s+|^B2\s+/i, '').trim();
  const variant = (spec.weekNumber + d.dayNumber) % 4;

  // If the lesson ALREADY had a natural 2-speaker dialogue that was just a bit short,
  // append a natural 2-turn follow-up using unused bespoke examples from the lesson.
  if (hasTwoSpeakers && !hasMetaLecture) {
    const unused = pool.filter(
      (s) => !blocks.some((b) => b.text.toLowerCase().includes(s.slice(0, 24).toLowerCase()))
    );
    if (unused.length >= 2) {
      const extended: AudioBlock[] = blocks.map((b, i) => ({
        ...b,
        index: i + 1,
        pauseAfterSec: i === blocks.length - 1 ? 2 : b.pauseAfterSec,
      }));
      extended.push({
        index: extended.length + 1,
        speaker: 'A',
        speakerLabel: extended[0]?.speakerLabel || partner,
        text: `Good point—what's a concrete example of that?`,
        pauseAfterSec: 1.5,
      });
      extended.push({
        index: extended.length + 1,
        speaker: 'B',
        speakerLabel: extended.find((b) => b.speaker === 'B')?.speakerLabel || 'You',
        text: `${unused[0]} ${unused[1]}`,
        pauseAfterSec: 0,
      });
      return extended;
    }
    return blocks;
  }

  // Build an authentic 6-turn 2-speaker conversation from this lesson's own real sentences
  const openers = [
    `Hey, quick question on ${topic.toLowerCase()}—how does this actually show up in real situations?`,
    `I've been thinking about ${topic.toLowerCase()} lately. What's a concrete example of how it plays out?`,
    `Before we jump in—what does ${topic.toLowerCase()} actually look like day to day?`,
    `Between us, ${topic.toLowerCase()} sounds simple on paper until you're actually in the room. What's a real case?`,
  ];
  const followUps = [
    `Yeah, that makes total sense. What's another angle that comes up a lot?`,
    `Right—and where else do you see that showing up in practice?`,
    `Fair enough. Give me a couple more real examples so I can picture it clearly.`,
    `Good point. What else should people keep an eye on there?`,
  ];
  const closers = [
    `That's super clear. If you had to sum up the main takeaway in one line, how would you put it?`,
    `Got it—so what's the core idea you'd want someone to walk away with?`,
    `Makes a lot of sense. How would you wrap that up neatly?`,
    `Appreciate that. Give me your one-sentence bottom line on it.`,
  ];

  const turn1 = pool[0];
  const turn2 = pool[1];
  const turn3 = pool[2];
  const turn4 = pool[3];
  const turn5 = pool[4] || naturalizeSpokenLine(ensureSentenceEnd(d.voicePromptEn), spec.level);

  const built: AudioBlock[] = [
    {
      index: 1,
      speaker: 'A',
      speakerLabel: partner,
      text: openers[variant],
      pauseAfterSec: 1.5,
    },
    {
      index: 2,
      speaker: 'B',
      speakerLabel: 'You',
      text: `${turn1} ${turn2}`,
      pauseAfterSec: 2.5,
    },
    {
      index: 3,
      speaker: 'A',
      speakerLabel: partner,
      text: followUps[variant],
      pauseAfterSec: 1.5,
    },
    {
      index: 4,
      speaker: 'B',
      speakerLabel: 'You',
      text: `${turn3} ${turn4}`,
      pauseAfterSec: 2.5,
    },
    {
      index: 5,
      speaker: 'A',
      speakerLabel: partner,
      text: closers[variant],
      pauseAfterSec: 1.5,
    },
    {
      index: 6,
      speaker: 'B',
      speakerLabel: 'You',
      text: turn5,
      pauseAfterSec: 0,
    },
  ];

  return built;
}

export function buildWeekLessons(spec: CompactWeekSpec): LessonDay[] {
  const prefix =
    spec.level === 'Level A0'
      ? 'a0'
      : spec.level === 'Level A1 Daily'
        ? 'a1'
        : spec.level === 'Level A1→A2'
          ? 'a2'
          : spec.level === 'Level A2→B1'
            ? 'b1'
            : spec.level === 'Level B1→B2'
              ? 'b2'
              : spec.level === 'Level B2→C1'
                ? 'c1'
                : 'c2';

  return spec.days.map((d) => {
    const duration =
      d.durationMinutes ??
      (d.dayNumber >= 6
        ? 25
        : spec.level !== 'Level A0'
          ? 30
          : d.dayNumber === 5
            ? 20
            : 18);

    const normalizedVocab = d.vocab.map((v) => normalizeVocab(v, spec.level));
    const lessonSentencePool = buildLessonSentencePool(d, normalizedVocab, spec.level);
    const usedPatternExamples = new Set<string>();
    const normalizedPatterns = d.patterns.map((p) =>
      normalizePatternWithContext(p, spec.level, lessonSentencePool, usedPatternExamples)
    );

    const rawAudioScript: AudioBlock[] = d.audioLines.map((line, idx) => {
      const isLast = idx === d.audioLines.length - 1;
      if (typeof line === 'string') {
        return {
          index: idx + 1,
          speaker: 'A',
          text: naturalizeSpokenLine(line, spec.level),
          pauseAfterSec: isLast ? 0 : d.dayNumber === 6 ? 5 : 3,
        };
      }
      return {
        index: idx + 1,
        speaker: line.speaker,
        speakerLabel: line.speakerLabel,
        text: naturalizeSpokenLine(line.text, spec.level),
        pauseAfterSec: line.pauseAfterSec ?? (isLast ? 0 : 3),
      };
    });

    const audioScript = enrichUpperLevelListening(
      rawAudioScript,
      d,
      spec,
      normalizedVocab,
      normalizedPatterns
    );

    const hasTwoSpeakers = audioScript.some((block) => block.speaker === 'B');

    const id = d.idOverride || `${prefix}-w${spec.weekNumber}-d${d.dayNumber}`;
    const learnerRole = d.rolePlay?.learnerRole || 'Bạn (Role B)';

    return {
      id,
      level: spec.level,
      weekNumber: spec.weekNumber,
      dayNumber: d.dayNumber,
      dayOffset: (spec.weekNumber - 1) * 7 + (d.dayNumber - 1),
      slug: `week-${spec.weekNumber}-day-${d.dayNumber}-${d.slug}`,
      title: d.title,
      subtitle: d.subtitle,
      durationMinutes: duration,
      goal: d.goal,
      intro: d.intro,
      schedule: buildSchedule(spec.level, d.dayNumber, duration),
      vocab: normalizedVocab,
      patterns: normalizedPatterns,
      pronunciation: d.pronunciation.map(normalizePronunciation),
      audioFile: `${prefix.toUpperCase()}_W${spec.weekNumber}_D${d.dayNumber}.mp3`,
      audioSpeed:
        d.audioSpeed ??
        (spec.level === 'Level C1→C2'
          ? 1.04
          : spec.level === 'Level B2→C1'
            ? 1.02
            : spec.level === 'Level B1→B2' || spec.level === 'Level A2→B1'
              ? 1.0
              : spec.level === 'Level A1→A2'
                ? 0.96
                : spec.level === 'Level A1 Daily'
                  ? 0.92
                  : 0.88),
      audioVoiceNote:
        d.audioVoiceNote ??
        (hasTwoSpeakers
          ? {
              vi: 'Hội thoại 2 giọng tự nhiên · chọn Nghe liền mạch hoặc Nghe & nhại theo từng lượt.',
              en: '2 natural voices · listen continuously like a real conversation or shadow line by line.',
            }
          : {
              vi: 'Giọng tự nhiên · nghỉ 3–5 giây sau mỗi câu hoặc bật Nghe liền mạch không ngắt quãng.',
              en: 'Natural voice · shadow with 3–5s pauses or switch to continuous Natural Flow.',
            }),
      audioScript,
      dailyMission: {
        steps: d.missionSteps,
        voicePromptEn: naturalizeSpokenLine(d.voicePromptEn, spec.level),
        voicePromptVi: d.voicePromptVi,
        nextDayTeaser: d.nextDayTeaser,
      },
      ...(d.speedDrill ? { speedDrill: d.speedDrill.map(normalizeSpeedDrill) } : {}),
      ...(d.rolePlay
        ? {
            rolePlay: {
              scenario: d.rolePlay.scenario,
              partnerName: d.rolePlay.partnerName,
              learnerRole,
              lines: normalizeRolePlayLines(
                d.rolePlay.lines,
                d.rolePlay.partnerName,
                learnerRole,
                spec.weekNumber
              ),
            },
          }
        : {}),
      ...(d.dayNumber === 7
        ? {
            selfAssessment: {
              title: {
                vi: `Bảng tự chấm điểm Tuần ${spec.weekNumber} (Thang 10 điểm)`,
                en: `Week ${spec.weekNumber} Self-Assessment Rubric (10 Points)`,
              },
              criteria:
                d.rubricCriteria ||
                defaultRubric(spec.weekNumber, spec.weekTitleVi, spec.weekTitleEn),
            },
          }
        : {}),
      ...(d.listeningQuiz ? { listeningQuiz: d.listeningQuiz } : {}),
    };
  });
}
