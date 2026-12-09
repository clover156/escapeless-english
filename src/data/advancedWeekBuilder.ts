import { LessonDay, ListeningQuizItem } from '../types/curriculum';
import { buildWeekLessons, CompactDaySpec } from './lessonFactory';

export interface AdvancedVocabSeed {
  en: string;
  ipa: string;
  vi: string;
  example: string;
  exampleVi: string;
}

export interface AdvancedPatternSeed {
  template: string;
  en: string;
  vi: string;
  noteVi: string;
  noteEn: string;
}

export interface AdvancedPronSeed {
  sound: string;
  ipa: string;
  tipVi: string;
  tipEn: string;
  example: string;
}

export interface AdvancedRolePlayTurn {
  speaker: 'partner' | 'learner';
  en: string;
  vi: string;
  hintVi?: string;
  hintEn?: string;
}

export type AdvancedQuizOption = string | { vi: string; en: string };

export interface AdvancedListeningQuizItem extends Omit<ListeningQuizItem, 'options'> {
  options: AdvancedQuizOption[];
}

export interface AdvancedWeekSeed {
  weekNumber: number;
  level: 'Level B2→C1' | 'Level C1→C2';
  slugBase: string;
  weekTitleVi: string;
  weekTitleEn: string;
  domainVi: string;
  domainEn: string;
  isCheckpoint?: boolean;
  /** 12–15 distinct vocabulary items distributed across Days 1–5 (3 per day) */
  vocab: AdvancedVocabSeed[];
  /** 5 distinct sentence patterns (1 per Day 1–5) */
  patterns: AdvancedPatternSeed[];
  /** 2–3 distinct pronunciation/prosody coaching items */
  pronunciation: AdvancedPronSeed[];
  /** Day 2 listening audio script & comprehension items */
  listeningLines: string[];
  listeningQuiz: AdvancedListeningQuizItem[];
  /** Day 6 speed drill Q&A (4 items) */
  speedDrill: {
    promptEn: string;
    promptVi: string;
    sampleAnswerEn: string;
    sampleAnswerVi: string;
    targetSeconds?: number;
  }[];
  /** Day 7 role-play */
  rolePlay: {
    scenarioVi: string;
    scenarioEn: string;
    partnerName: string;
    learnerRole: string;
    turns: AdvancedRolePlayTurn[];
  };
}

function sliceCyclic<T>(arr: T[], start: number, count: number): T[] {
  const out: T[] = [];
  for (let i = 0; i < count; i += 1) {
    out.push(arr[(start + i) % arr.length]);
  }
  return out;
}

export function buildAdvancedWeek(seed: AdvancedWeekSeed): LessonDay[] {
  const {
    weekNumber,
    level,
    slugBase,
    weekTitleVi,
    weekTitleEn,
    domainVi,
    domainEn,
    vocab,
    patterns,
    pronunciation,
    listeningLines,
    listeningQuiz,
    speedDrill,
    rolePlay,
  } = seed;

  const stageLabel = level === 'Level C1→C2' ? 'C2' : 'C1';
  const v1 = sliceCyclic(vocab, 0, 3);
  const v2 = sliceCyclic(vocab, 3, 3);
  const v3 = sliceCyclic(vocab, 6, 3);
  const v4 = sliceCyclic(vocab, 9, 3);
  const v5 = sliceCyclic(vocab, 12, 3);
  const vReview = [vocab[0], vocab[4 % vocab.length], vocab[8 % vocab.length], vocab[11 % vocab.length]];

  const p0 = patterns[0];
  const p1 = patterns[1 % patterns.length];
  const p2 = patterns[2 % patterns.length];
  const p3 = patterns[3 % patterns.length];
  const p4 = patterns[4 % patterns.length];

  const pr0 = pronunciation[0];
  const pr1 = pronunciation[1 % pronunciation.length];
  const pr2 = pronunciation[2 % pronunciation.length];

  const toPron = (pr: AdvancedPronSeed) => ({
    sound: pr.sound,
    ipa: pr.ipa,
    tip: { vi: pr.tipVi, en: pr.tipEn },
    example: pr.example,
  });

  const toPat = (p: AdvancedPatternSeed) => ({
    template: p.template,
    en: p.en,
    vi: p.vi,
    note: { vi: p.noteVi, en: p.noteEn },
  });

  const days: CompactDaySpec[] = [
    // DAY 1: Core Lexis & Conceptual Framing
    {
      dayNumber: 1,
      slug: `${slugBase}-core-framing`,
      title: {
        vi: `Từ khóa & Khung tư duy: ${weekTitleVi}`,
        en: `Core Lexis & Framing: ${weekTitleEn}`,
      },
      subtitle: {
        vi: v1.map((v) => v.en).join(', '),
        en: `Establish ${stageLabel} lexical precision around ${domainEn}`,
      },
      goal: {
        vi: `Làm chủ từ vựng trọng tâm và cách mở khung vấn đề sắc nét chuẩn ${stageLabel} về ${domainVi}.`,
        en: `Master core vocabulary and ${stageLabel}-grade framing in ${domainEn}.`,
      },
      intro: {
        vi: `Chào mừng bạn bước vào Tuần ${weekNumber} (${weekTitleVi}). Ở Ngày 1, bạn nạp ngay bộ từ khóa cốt lõi kèm phiên âm IPA chuẩn Mỹ và luyện nhịp câu mở vấn đề gọn, đắt chữ về ${domainVi}.`,
        en: `Welcome to Week ${weekNumber} (${weekTitleEn}). On Day 1, you anchor core vocabulary with US IPA and rehearse crisp ${stageLabel} framing around ${domainEn}.`,
      },
      vocab: v1,
      patterns: [toPat(p0)],
      pronunciation: [toPron(pr0)],
      audioLines: [
        v1[0].example,
        v1[1].example,
        v1[2].example,
        p0.en,
      ],
      missionSteps: [
        {
          vi: `Nghe 4 câu mẫu không nhìn chữ 2 lượt, sau đó nhại lại rõ trọng âm các từ: ${v1.map((v) => v.en).join(', ')}.`,
          en: `Listen blind twice, then shadow with clear stress on: ${v1.map((v) => v.en).join(', ')}.`,
        },
        {
          vi: 'Tự thay bối cảnh thực tế của bạn vào mẫu câu Ngày 1 và thu âm kiểm tra ngữ điệu.',
          en: 'Adapt today’s framing pattern to a real situation from your work or reading and record a take.',
        },
      ],
      voicePromptEn: p0.en,
      voicePromptVi: p0.vi,
      nextDayTeaser: {
        vi: `Ngày 2: Nghe hiểu chuyên sâu, bắt sắc thái ẩn ý & bài kiểm tra nghe về ${domainVi}.`,
        en: `Day 2: Critical listening, implicit stance & comprehension check on ${domainEn}.`,
      },
    },

    // DAY 2: Critical Listening & Implicit Nuance (+ Quiz)
    {
      dayNumber: 2,
      slug: `${slugBase}-critical-listening`,
      title: {
        vi: `Nghe hiểu sắc thái & Ẩn ý: ${weekTitleVi}`,
        en: `Critical Listening & Nuance: ${weekTitleEn}`,
      },
      subtitle: {
        vi: v2.map((v) => v.en).join(', '),
        en: 'Decode attitude, qualifiers, and indirect arguments at native pace',
      },
      goal: {
        vi: `Nghe bắt đúng luận điểm chính, chi tiết bẫy và thái độ người nói trong ngữ cảnh ${domainVi}.`,
        en: `Identify central claims, subtle qualifiers, and speaker attitude in ${domainEn}.`,
      },
      intro: {
        vi: `Ở cấp độ ${stageLabel}, người bản xứ hiếm khi nói thẳng tuột—họ cài sắc thái vào từ hạn định, ngữ điệu và cấu trúc nhượng bộ. Nghe kỹ đoạn audio dưới đây rồi làm ngay bài kiểm tra nghe hiểu!`,
        en: `At ${stageLabel}, speakers rarely telegraph conclusions bluntly—stance lives in qualifiers, cadence, and concessions. Listen closely and complete the comprehension quiz.`,
      },
      vocab: v2,
      patterns: [toPat(p1)],
      pronunciation: [toPron(pr1)],
      audioLines: listeningLines,
      listeningQuiz: {
        instruction: {
          vi: 'Nghe trọn đoạn audio Ngày 2 (không nhìn chữ trước), sau đó chọn đáp án đúng nhất cho từng câu hỏi.',
          en: 'Listen to the full Day 2 audio before checking the script, then pick the best answer for each item.',
        },
        items: listeningQuiz.map((item) => ({
          ...item,
          options: item.options.map((opt) =>
            typeof opt === 'string' ? opt : `${opt.en} — ${opt.vi}`
          ),
        })),
      },
      missionSteps: [
        {
          vi: 'Nghe 2 lượt không nhìn transcript và hoàn thành bài trắc nghiệm nghe hiểu ở trên.',
          en: 'Listen twice without the transcript and complete the listening quiz above.',
        },
        {
          vi: 'Tóm tắt lại quan điểm chính của đoạn nghe trong 3 câu bằng giọng của chính bạn.',
          en: 'Paraphrase the speaker’s main argument in 3 crisp sentences of your own.',
        },
      ],
      voicePromptEn: p1.en,
      voicePromptVi: p1.vi,
      nextDayTeaser: {
        vi: `Ngày 3: Nâng tầm cấu trúc câu, văn phong & độ sắc nét học thuật cho ${domainVi}.`,
        en: `Day 3: High-register syntax, precision collocations & flow for ${domainEn}.`,
      },
    },

    // DAY 3: High-Register Syntax & Cohesion
    {
      dayNumber: 3,
      slug: `${slugBase}-syntax-register`,
      title: {
        vi: `Cấu trúc câu & Văn phong ${stageLabel}: ${weekTitleVi}`,
        en: `${stageLabel} Syntax & Register: ${weekTitleEn}`,
      },
      subtitle: {
        vi: v3.map((v) => v.en).join(', '),
        en: 'Upgrade flat sentences into tight, authoritative English prose and speech',
      },
      goal: {
        vi: `Kết hợp từ vựng chuẩn xác với cấu trúc câu bậc cao để diễn đạt mạch lạc về ${domainVi}.`,
        en: `Pair domain-accurate lexis with high-level syntax to speak with authority on ${domainEn}.`,
      },
      intro: {
        vi: `Hôm nay bạn chuyển từ cách diễn đạt giải thích dài dòng sang câu văn cô đọng, giàu sức nặng chuẩn ${stageLabel} bằng bộ từ khóa và cấu trúc liên kết tự nhiên.`,
        en: `Today you replace wordy explanations with concise, high-impact ${stageLabel} phrasing using precise collocations and tight syntactic links.`,
      },
      vocab: v3,
      patterns: [toPat(p2)],
      pronunciation: [toPron(pr1)],
      audioLines: [
        v3[0].example,
        v3[1].example,
        v3[2].example,
        p2.en,
      ],
      missionSteps: [
        {
          vi: 'Nhại theo 4 câu mẫu, chú ý ngắt cụm (thought groups) tại các dấu phẩy và mệnh đề phụ.',
          en: 'Shadow all 4 lines, pausing cleanly between thought groups at commas and subordinate clauses.',
        },
        {
          vi: 'Đặt 2 câu phân tích mới dùng cấu trúc Ngày 3 rồi thu âm tự nghe lại.',
          en: 'Create 2 fresh analytical sentences with Day 3’s pattern and record a clean take.',
        },
      ],
      voicePromptEn: p2.en,
      voicePromptVi: p2.vi,
      nextDayTeaser: {
        vi: `Ngày 4: Phản biện tinh tế, nhượng bộ có kiểm soát & xử lý góc nhìn trái chiều.`,
        en: `Day 4: Nuanced rebuttal, calibrated hedging & handling counter-arguments.`,
      },
    },

    // DAY 4: Counter-Argument, Hedging & Rhetorical Control
    {
      dayNumber: 4,
      slug: `${slugBase}-rebuttal-nuance`,
      title: {
        vi: `Phản biện & Sắc thái cân bằng: ${weekTitleVi}`,
        en: `Rebuttal & Calibrated Stance: ${weekTitleEn}`,
      },
      subtitle: {
        vi: v4.map((v) => v.en).join(', '),
        en: 'Concede valid points while steering the conclusion with authority',
      },
      goal: {
        vi: `Biết ghi nhận quan điểm đối lập nhưng vẫn giữ vững lập luận thuyết phục trong ${domainVi}.`,
        en: `Acknowledge competing perspectives while defending a clear, nuanced position in ${domainEn}.`,
      },
      intro: {
        vi: `Khả năng phản biện điềm tĩnh không công kích cá nhân là dấu ấn nhận diện người dùng tiếng Anh cấp độ ${stageLabel}. Hôm nay bạn luyện cách nhượng bộ có chiến lược và chốt ý sắc bén.`,
        en: `Calm, disciplined counter-argument without straw-manning is a hallmark of ${stageLabel} mastery. Today you rehearse strategic concessions and decisive pivots.`,
      },
      vocab: v4,
      patterns: [toPat(p3)],
      pronunciation: [toPron(pr2)],
      audioLines: [
        v4[0].example,
        v4[1].example,
        v4[2].example,
        p3.en,
      ],
      missionSteps: [
        {
          vi: 'Luyện nhấn trọng âm tương phản (contrastive stress) khi chuyển vế từ nhượng bộ sang phản biện.',
          en: 'Practice contrastive stress as you pivot from concession into your core counter-point.',
        },
        {
          vi: 'Thu âm một đoạn phản hồi 30 giây gồm 1 vế thừa nhận + 1 vế lập luận trọng tâm.',
          en: 'Record a 30-second response combining one fair concession with one sharp counter-point.',
        },
      ],
      voicePromptEn: p3.en,
      voicePromptVi: p3.vi,
      nextDayTeaser: {
        vi: `Ngày 5: Tổng hợp mạch nói dài 2 phút hoàn chỉnh không nhìn kịch bản về ${domainVi}.`,
        en: `Day 5: 2-minute structured synthesis talk without notes on ${domainEn}.`,
      },
    },

    // DAY 5: Extended Synthesis Monologue
    {
      dayNumber: 5,
      slug: `${slugBase}-synthesis-monologue`,
      title: {
        vi: `Bài nói tổng hợp 2 phút: ${weekTitleVi}`,
        en: `2-Minute Synthesis Talk: ${weekTitleEn}`,
      },
      subtitle: {
        vi: v5.map((v) => v.en).join(', '),
        en: 'Link opening thesis, evidence, nuance, and closing takeaway seamlessly',
      },
      goal: {
        vi: `Nói liền mạch 1.5–2 phút có mở–thân–phản đề–kết luận về ${domainVi} mà không vấp mạch.`,
        en: `Deliver a cohesive 1.5–2 minute talk with thesis, evidence, nuance, and closing takeaway on ${domainEn}.`,
      },
      intro: {
        vi: `Ngày 5 gom toàn bộ từ khóa và cấu trúc của Tuần ${weekNumber} thành một mạch diễn thuyết trọn vẹn. Hãy nghe bài mẫu trước, ghi lại 4 từ khóa sườn bài, rồi tự trình bày không nhìn chữ.`,
        en: `Day 5 synthesizes Week ${weekNumber} into one cohesive talk. Listen to the model, jot down 4 keyword anchors, and deliver your own unscripted version.`,
      },
      vocab: v5,
      patterns: [toPat(p4)],
      pronunciation: [toPron(pr0)],
      audioLines: [
        p0.en,
        v5[0].example,
        v5[1].example,
        v5[2].example,
        p4.en,
      ],
      missionSteps: [
        {
          vi: 'Nghe cả đoạn mẫu 5 câu ở tốc độ chuẩn, chú ý cách nối mượt giữa luận điểm và kết luận.',
          en: 'Listen to the 5-sentence model at full pace, noting how each idea bridges into the next.',
        },
        {
          vi: 'Chỉ nhìn 4 từ khóa chính và thu âm bài nói liền mạch 60–90 giây bằng chính trải nghiệm của bạn.',
          en: 'Using only 4 bullet keywords, record a smooth 60–90 second synthesis talk.',
        },
      ],
      voicePromptEn: p4.en,
      voicePromptVi: p4.vi,
      nextDayTeaser: {
        vi: `Ngày 6: Chỉnh phát âm chuyên sâu & Bài luyện phản xạ nhanh Speed Q&A (${speedDrill.length} câu hỏi dồn dập)!`,
        en: `Day 6: Prosody clinic & rapid-fire Speed Q&A Drill (${speedDrill.length} timed prompts)!`,
      },
    },

    // DAY 6: Pronunciation Clinic & Speed Q&A Drill
    {
      dayNumber: 6,
      slug: `${slugBase}-speed-drill`,
      title: {
        vi: `Chỉnh phát âm & Phản xạ nhanh: ${weekTitleVi}`,
        en: `Prosody Clinic & Speed Q&A: ${weekTitleEn}`,
      },
      subtitle: {
        vi: 'Trọng âm câu · Nhịp ngắt · Phản hồi chuẩn xác trong 4–6 giây',
        en: 'Sentence stress · Thought groups · Crisp 4–6 second spontaneous answers',
      },
      goal: {
        vi: `Xử lý mượt câu hỏi bất ngờ về ${domainVi} với phát âm rõ ràng và độ trễ tối thiểu.`,
        en: `Handle unexpected questions on ${domainEn} with clean prosody and minimal hesitation.`,
      },
      intro: {
        vi: `Ngày 6 kiểm tra khả năng bật phản xạ dưới áp lực thời gian: vừa giữ rõ trọng âm và ngữ điệu ${stageLabel}, vừa trả lời thẳng trọng tâm trong 4–6 giây mỗi câu.`,
        en: `Day 6 pressure-tests your reflexes: preserve clean ${stageLabel} prosody while answering sharply within 4–6 seconds per prompt.`,
      },
      vocab: vReview,
      patterns: [toPat(p0), toPat(p3)],
      pronunciation: [toPron(pr0), toPron(pr2)],
      audioLines: speedDrill.map((item) => `${item.promptEn} — ${item.sampleAnswerEn}`),
      speedDrill: speedDrill.map((item, idx) => ({
        id: `w${weekNumber}-sd-${idx + 1}`,
        promptEn: item.promptEn,
        promptVi: item.promptVi,
        sampleAnswerEn: item.sampleAnswerEn,
        sampleAnswerVi: item.sampleAnswerVi,
        targetSeconds: item.targetSeconds ?? 6,
      })),
      missionSteps: [
        {
          vi: 'Hoàn thành 2 vòng Speed Q&A: vòng 1 chú ý dùng đúng từ khóa tuần, vòng 2 tập trung tốc độ và ngữ điệu tự nhiên.',
          en: 'Run 2 rounds of Speed Q&A: focus on accurate vocabulary in Round 1 and crisp cadence in Round 2.',
        },
        {
          vi: 'Thu âm lại câu trả lời khó nhất của bạn cho đến khi nói trôi chảy trong một hơi tự nhiên.',
          en: 'Re-record your toughest answer until it flows effortlessly in one natural breath.',
        },
      ],
      voicePromptEn: speedDrill[0].sampleAnswerEn,
      voicePromptVi: speedDrill[0].sampleAnswerVi,
      nextDayTeaser: {
        vi: `Ngày 7: Nhập vai đối thoại thực chiến 2 nhân vật & Tự chấm điểm Tuần ${weekNumber}!`,
        en: `Day 7: Live 2-speaker Role-Play & Week ${weekNumber} Self-Assessment Rubric!`,
      },
    },

    // DAY 7: Role-Play & 10-Point Self-Assessment
    {
      dayNumber: 7,
      slug: `${slugBase}-roleplay-review`,
      title: {
        vi: `Nhập vai thực chiến & Tổng kết Tuần ${weekNumber}: ${weekTitleVi}`,
        en: `Live Role-Play & Week ${weekNumber} Wrap-Up: ${weekTitleEn}`,
      },
      subtitle: {
        vi: `Đối thoại cùng ${rolePlay.partnerName} · Bảng tự chấm điểm 10/10`,
        en: `Dialogue with ${rolePlay.partnerName} · 10-Point Mastery Rubric`,
      },
      goal: {
        vi: `Vận dụng trọn vẹn từ vựng, cấu trúc và sắc thái Tuần ${weekNumber} vào đối thoại tương tác thực tế.`,
        en: `Deploy Week ${weekNumber} vocabulary, syntax, and nuance smoothly in a live two-way dialogue.`,
      },
      intro: {
        vi: `Ngày cuối Tuần ${weekNumber}! Bạn nhập vai trực tiếp vào tình huống thực tế về ${domainVi}, sau đó tự chấm thang 10 điểm để chắc chắn mình đã làm chủ trọn vẹn tuần học trước khi bước sang tuần kế tiếp.`,
        en: `Final day of Week ${weekNumber}! Step into a high-realism ${domainEn} exchange, then score yourself on the 10-point mastery rubric before advancing.`,
      },
      vocab: vReview,
      patterns: [toPat(p4)],
      pronunciation: [toPron(pr1)],
      audioLines: rolePlay.turns.map((t) => ({
        speaker: t.speaker === 'partner' ? 'A' : 'B',
        speakerLabel: t.speaker === 'partner' ? rolePlay.partnerName : rolePlay.learnerRole,
        text: t.en,
        pauseAfterSec: t.speaker === 'partner' ? 5 : 2,
      })),
      rolePlay: {
        scenario: { vi: rolePlay.scenarioVi, en: rolePlay.scenarioEn },
        partnerName: rolePlay.partnerName,
        learnerRole: rolePlay.learnerRole,
        lines: rolePlay.turns.map((t) => ({
          speaker: t.speaker,
          en: t.en,
          vi: t.vi,
          ...(t.hintVi || t.hintEn
            ? {
                hint: {
                  vi: t.hintVi || 'Giữ giọng điềm tĩnh, dùng từ khóa trọng tâm của tuần.',
                  en: t.hintEn || 'Keep a calm cadence and deploy this week’s key terms.',
                },
              }
            : {}),
        })),
      },
      missionSteps: [
        {
          vi: 'Nghe trọn đoạn hội thoại 2 nhân vật trước, sau đó chuyển sang chế độ đóng vai (Role B) nói to theo lượt.',
          en: 'Listen to the full 2-speaker dialogue first, then step into Role B and respond aloud on cue.',
        },
        {
          vi: 'Chấm điểm trung thực ở bảng 10 điểm bên dưới và thu âm lại 1 lượt nói tự do tổng kết tuần.',
          en: 'Score yourself honestly on the 10-point rubric and record one unscripted wrap-up take.',
        },
      ],
      voicePromptEn: rolePlay.turns.find((t) => t.speaker === 'learner')?.en || p4.en,
      voicePromptVi: rolePlay.turns.find((t) => t.speaker === 'learner')?.vi || p4.vi,
      nextDayTeaser: {
        vi: `Hoàn tất Tuần ${weekNumber}! Sẵn sàng bước sang Tuần ${weekNumber + 1} để nâng cấp độ sắc bén tiếng Anh của bạn.`,
        en: `Week ${weekNumber} complete! Ready to advance into Week ${weekNumber + 1}.`,
      },
    },
  ];

  return buildWeekLessons({
    weekNumber,
    level,
    weekTitleVi,
    weekTitleEn,
    days,
  });
}
