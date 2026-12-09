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

function normalizeVocab(item: VocabInput): VocabItem {
  if ('word' in item) {
    return item;
  }
  return {
    word: item.en,
    ipa: item.ipa,
    meaningVi: item.vi,
    exampleEn: item.example,
    exampleVi: item.exampleVi || '',
  };
}

function normalizePattern(item: PatternInput): SentencePattern {
  if ('template' in item && 'exampleEn' in item) {
    const hasBrackets = /[\[\]]/.test(item.exampleEn);
    return hasBrackets
      ? {
          ...item,
          exampleEn: instantiatePatternTemplate(item.exampleEn),
          exampleVi: cleanPatternExampleVi(item.exampleVi),
        }
      : item;
  }
  const compact = item as { en: string; vi: string; note?: BilingualText; template?: string };
  const template = compact.template || compact.en;
  const hasBrackets = /[\[\]]/.test(compact.en);
  return {
    template,
    exampleEn: hasBrackets ? instantiatePatternTemplate(compact.en) : compact.en,
    exampleVi: hasBrackets ? cleanPatternExampleVi(compact.vi) : compact.vi,
    note: compact.note || {
      vi: 'Nghe mẫu, nhại theo đúng nhịp rồi thay thông tin thật của bạn vào nhé.',
      en: 'Listen, shadow the rhythm, and swap in your own real-life details.',
    },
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

    const hasTwoSpeakers = d.audioLines.some(
      (line) => typeof line !== 'string' && line.speaker === 'B'
    );

    const audioScript: AudioBlock[] = d.audioLines.map((line, idx) => {
      const isLast = idx === d.audioLines.length - 1;
      if (typeof line === 'string') {
        return {
          index: idx + 1,
          speaker: 'A',
          text: line,
          pauseAfterSec: isLast ? 0 : d.dayNumber === 6 ? 5 : 3,
        };
      }
      return {
        index: idx + 1,
        speaker: line.speaker,
        speakerLabel: line.speakerLabel,
        text: line.text,
        pauseAfterSec: line.pauseAfterSec ?? (isLast ? 0 : 3),
      };
    });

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
      vocab: d.vocab.map(normalizeVocab),
      patterns: d.patterns.map(normalizePattern),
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
              vi: 'Hội thoại 2 giọng Mỹ tự nhiên · bấm nghe trọn đoạn hoặc từng câu rồi nhại theo.',
              en: '2 natural US voices · listen to the full dialogue or tap individual lines to shadow.',
            }
          : {
              vi: 'Giọng Mỹ tự nhiên · nghỉ 3–5 giây sau mỗi câu để bạn nói to theo nhịp.',
              en: 'Natural US voice · 3–5s pauses after each line so you can speak out loud.',
            }),
      audioScript,
      dailyMission: {
        steps: d.missionSteps,
        voicePromptEn: d.voicePromptEn,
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
