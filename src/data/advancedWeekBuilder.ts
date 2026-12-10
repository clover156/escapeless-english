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

export type AdvancedAudioLine =
  | string
  | { speaker: 'A' | 'B'; speakerLabel?: string; text: string; pauseAfterSec?: number };

export interface AdvancedWeekSeed {
  weekNumber: number;
  level: 'Level B2→C1' | 'Level C1→C2';
  slugBase: string;
  weekTitleVi: string;
  weekTitleEn: string;
  domainVi: string;
  domainEn: string;
  isCheckpoint?: boolean;
  /** 8–15 distinct vocabulary items distributed across Days 1–5 (3 per day) */
  vocab: AdvancedVocabSeed[];
  /** 5 distinct sentence patterns (1 per Day 1–5) */
  patterns: AdvancedPatternSeed[];
  /** 2–3 distinct pronunciation/prosody coaching items */
  pronunciation: AdvancedPronSeed[];
  /** Day 2 listening audio script (supports rich 2-speaker dialogues) & comprehension items */
  listeningLines: AdvancedAudioLine[];
  listeningQuiz: AdvancedListeningQuizItem[];
  /** Optional extended Day 4 debate dialogue */
  debateLines?: AdvancedAudioLine[];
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

function ensureSentence(text: string): string {
  const clean = text.trim();
  if (!clean) return '';
  return /[.!?]$/.test(clean) ? clean : `${clean}.`;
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
    debateLines,
    speedDrill,
    rolePlay,
  } = seed;

  const stageLabel = level === 'Level C1→C2' ? 'C2' : 'C1';
  const v1 = sliceCyclic(vocab, 0, 3);
  const v2 = sliceCyclic(vocab, 3, 3);
  const v3 = sliceCyclic(vocab, 6, 3);
  const v4 = sliceCyclic(vocab, 9, 3);
  const v5 = sliceCyclic(vocab, 12, 3);
  const vReview = [
    vocab[0],
    vocab[3 % vocab.length],
    vocab[5 % vocab.length],
    vocab[7 % vocab.length],
  ];

  const p0 = patterns[0];
  const p1 = patterns[1 % patterns.length];
  const p2 = patterns[2 % patterns.length];
  const p3 = patterns[3 % patterns.length];
  const p4 = patterns[4 % patterns.length];

  const pr0 = pronunciation[0];
  const pr1 = pronunciation[1 % pronunciation.length];
  const pr2 = pronunciation[2 % pronunciation.length];

  const partnerName = rolePlay.partnerName || 'Alex';
  const hostLabel = 'Host';
  const guestLabel = partnerName;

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

  // Natural 2-speaker opener for Day 1 (gives real conversational context from Day 1)
  const day1Lines: AdvancedAudioLine[] = [
    {
      speaker: 'A',
      speakerLabel: partnerName,
      text: `We keep coming back to ${domainEn} lately. What stands out to you most right now?`,
      pauseAfterSec: 2,
    },
    {
      speaker: 'B',
      speakerLabel: 'You',
      text: ensureSentence(p0.en),
      pauseAfterSec: 3,
    },
    {
      speaker: 'A',
      speakerLabel: partnerName,
      text: `Yeah, that tracks. ${ensureSentence(v1[0].example)}`,
      pauseAfterSec: 2,
    },
    {
      speaker: 'B',
      speakerLabel: 'You',
      text: `Exactly—and you can see it in the small details too. ${ensureSentence(v1[1].example)}`,
      pauseAfterSec: 3,
    },
    {
      speaker: 'A',
      speakerLabel: partnerName,
      text: `Good call. ${ensureSentence(v1[2].example)}`,
      pauseAfterSec: 0,
    },
  ];

  // If Day 2 listeningLines were passed as plain strings (legacy B2→C1 seeds),
  // wrap them into a natural 2-speaker podcast-style exchange so higher levels get real dialogue listening.
  const hasTwoSpeakerDay2 = listeningLines.some(
    (line) => typeof line !== 'string' && line.speaker === 'B'
  );
  const day2AudioLines: AdvancedAudioLine[] = hasTwoSpeakerDay2
    ? listeningLines
    : [
        {
          speaker: 'A',
          speakerLabel: hostLabel,
          text: `Let's unpack ${domainEn} for a minute—people throw around a lot of assumptions here. What are most folks missing?`,
          pauseAfterSec: 1.5,
        },
        ...listeningLines.map((line, idx) => {
          const text = typeof line === 'string' ? line : line.text;
          const isEven = idx % 2 === 0;
          return {
            speaker: (isEven ? 'B' : 'A') as 'A' | 'B',
            speakerLabel: isEven ? guestLabel : hostLabel,
            text:
              idx === 1 && !/^(Wait|Fair|Right|Sure|Actually|True)/i.test(text)
                ? `Right, and to build on that—${text.charAt(0).toLowerCase()}${text.slice(1)}`
                : idx === 2 && !/^(Wait|Fair|Though|Still|Yet|But)/i.test(text)
                  ? `Hold on though—${text.charAt(0).toLowerCase()}${text.slice(1)}`
                  : text,
            pauseAfterSec: idx === listeningLines.length - 1 ? 0 : 2,
          };
        }),
        {
          speaker: 'A',
          speakerLabel: hostLabel,
          text: `That's a much sharper way to look at it. ${ensureSentence(p1.en)}`,
          pauseAfterSec: 0,
        },
      ];

  // Day 3: Natural spoken walkthrough connecting all 3 collocations + pattern
  const day3Lines: AdvancedAudioLine[] = [
    {
      speaker: 'A',
      speakerLabel: partnerName,
      text: `I was trying to explain this to the team earlier, and my first draft sounded way too clunky.`,
      pauseAfterSec: 1.5,
    },
    {
      speaker: 'B',
      speakerLabel: 'You',
      text: `Try tightening it around one clear image. For instance: ${ensureSentence(v3[0].example)}`,
      pauseAfterSec: 2.5,
    },
    {
      speaker: 'A',
      speakerLabel: partnerName,
      text: `Oh, that's way cleaner. And how would you connect the second point?`,
      pauseAfterSec: 1.5,
    },
    {
      speaker: 'B',
      speakerLabel: 'You',
      text: `${ensureSentence(v3[1].example)} ${ensureSentence(p2.en)}`,
      pauseAfterSec: 3,
    },
    {
      speaker: 'A',
      speakerLabel: partnerName,
      text: `Got it. And wrapping it up?`,
      pauseAfterSec: 1.5,
    },
    {
      speaker: 'B',
      speakerLabel: 'You',
      text: ensureSentence(v3[2].example),
      pauseAfterSec: 0,
    },
  ];

  // Day 4: Live counterpoint & diplomatic pushback mini-debate (6 turns)
  const day4Lines: AdvancedAudioLine[] =
    debateLines && debateLines.length >= 4
      ? debateLines
      : [
          {
            speaker: 'A',
            speakerLabel: partnerName,
            text: `Honestly, part of me thinks we're overcomplicating ${domainEn}. Isn't the straightforward take usually right?`,
            pauseAfterSec: 2,
          },
          {
            speaker: 'B',
            speakerLabel: 'You',
            text: `I see why it looks that way at first glance. ${ensureSentence(p3.en)}`,
            pauseAfterSec: 3,
          },
          {
            speaker: 'A',
            speakerLabel: partnerName,
            text: `Fair enough—give me a concrete case where that actually matters.`,
            pauseAfterSec: 2,
          },
          {
            speaker: 'B',
            speakerLabel: 'You',
            text: `${ensureSentence(v4[0].example)} And on top of that, ${v4[1].example.charAt(0).toLowerCase()}${ensureSentence(v4[1].example.slice(1))}`,
            pauseAfterSec: 3,
          },
          {
            speaker: 'A',
            speakerLabel: partnerName,
            text: `Okay, that shifts my view a bit. What's the blind spot people fall into most often?`,
            pauseAfterSec: 2,
          },
          {
            speaker: 'B',
            speakerLabel: 'You',
            text: ensureSentence(v4[2].example),
            pauseAfterSec: 0,
          },
        ];

  // Day 5: Extended connected spoken talk (6 natural paragraphs/beats, ~140–170 words)
  const day5Lines: AdvancedAudioLine[] = [
    `Let's take a step back and look at what actually matters in ${domainEn}.`,
    ensureSentence(p0.en),
    `In practice, you see this play out all the time. ${ensureSentence(v5[0].example)}`,
    `At the same time, it's easy to miss the quieter side of the story. ${ensureSentence(v5[1].example)}`,
    `Now, here's the catch people run into: ${p3.en.charAt(0).toLowerCase()}${ensureSentence(p3.en.slice(1))}`,
    `${ensureSentence(v5[2].example)} ${ensureSentence(p4.en)}`,
  ];

  // Day 6: Authentic 2-speaker Rapid-Fire Q&A (Host asks -> Speaker responds naturally)
  const day6Lines: AdvancedAudioLine[] = speedDrill.flatMap((item, idx) => [
    {
      speaker: 'A' as const,
      speakerLabel: hostLabel,
      text: item.promptEn,
      pauseAfterSec: 4,
    },
    {
      speaker: 'B' as const,
      speakerLabel: 'Model Answer',
      text: ensureSentence(item.sampleAnswerEn),
      pauseAfterSec: idx === speedDrill.length - 1 ? 0 : 2,
    },
  ]);

  const days: CompactDaySpec[] = [
    // DAY 1: Core Lexis & Real-World Framing
    {
      dayNumber: 1,
      slug: `${slugBase}-core-framing`,
      title: {
        vi: `Từ khóa & Mở khung tự nhiên: ${weekTitleVi}`,
        en: `Core Language & Framing: ${weekTitleEn}`,
      },
      subtitle: {
        vi: v1.map((v) => v.en).join(', '),
        en: `Speak sharply and naturally about ${domainEn}`,
      },
      goal: {
        vi: `Dùng gọn, tự nhiên bộ từ khóa trọng tâm và cách mở vấn đề sắc nét về ${domainVi}.`,
        en: `Use core expressions naturally to frame real conversations on ${domainEn}.`,
      },
      intro: {
        vi: `Tuần ${weekNumber} xoay quanh ${weekTitleVi}. Ngày 1 bắt đầu bằng một đoạn hội thoại ngắn đời thực để bạn nghe cách người bản xứ đưa từ khóa vào câu một cách tự nhiên, không sách vở.`,
        en: `Week ${weekNumber} focuses on ${weekTitleEn}. Day 1 starts with a natural exchange so you hear how these phrases actually land in live conversation.`,
      },
      vocab: v1,
      patterns: [toPat(p0)],
      pronunciation: [toPron(pr0)],
      audioLines: day1Lines,
      missionSteps: [
        {
          vi: `Nghe liền mạch trọn đoạn hội thoại không nhìn chữ trước, sau đó bật chế độ Nghe & Nhại để nhấn đúng trọng âm: ${v1.map((v) => v.en).join(', ')}.`,
          en: `Listen through the whole dialogue first without reading, then shadow with crisp stress on: ${v1.map((v) => v.en).join(', ')}.`,
        },
        {
          vi: 'Tự kể 2–3 câu theo trải nghiệm công việc/đời sống thật của bạn và thu âm nghe lại nhịp nói.',
          en: 'Adapt today’s pattern to a real situation from your own work or life and record a take.',
        },
      ],
      voicePromptEn: p0.en,
      voicePromptVi: p0.vi,
      nextDayTeaser: {
        vi: `Ngày 2: Nghe hội thoại sâu hơn (Podcast/Thảo luận 2 người) & kiểm tra bắt ý ẩn về ${domainVi}.`,
        en: `Day 2: Extended 2-speaker listening & catching subtle nuance on ${domainEn}.`,
      },
    },

    // DAY 2: Extended Natural Listening & Implicit Nuance (+ Quiz)
    {
      dayNumber: 2,
      slug: `${slugBase}-critical-listening`,
      title: {
        vi: `Nghe sâu 2 nhân vật & Bắt sắc thái: ${weekTitleVi}`,
        en: `Deep Listening & Nuance: ${weekTitleEn}`,
      },
      subtitle: {
        vi: v2.map((v) => v.en).join(', '),
        en: 'Follow a natural multi-turn conversation and catch unspoken attitude',
      },
      goal: {
        vi: `Nghe liền mạch hội thoại dài ở tốc độ tự nhiên, bắt đúng ý chính, góc phản biện và thái độ người nói về ${domainVi}.`,
        en: `Follow an extended native-pace exchange and pick up claims, pushback, and speaker tone in ${domainEn}.`,
      },
      intro: {
        vi: `Càng lên trình độ cao, người bản xứ càng hiếm khi nói thẳng tuột—ý thật nằm ở cách họ ngập ngừng, rào đón rồi bẻ lái bằng "though" hay "here's the catch". Hãy nghe liền mạch trọn đoạn dưới đây trước khi mở chữ nhé!`,
        en: `In real fluent speech, the real point often hides behind softeners, tone shifts, and quick pivots. Listen all the way through at natural flow before peeking at the transcript.`,
      },
      vocab: v2,
      patterns: [toPat(p1)],
      pronunciation: [toPron(pr1)],
      audioLines: day2AudioLines,
      listeningQuiz: {
        instruction: {
          vi: 'Nghe trọn đoạn hội thoại Ngày 2 ở chế độ liền mạch (chưa mở chữ vội), rồi chọn đáp án sát ý người nói nhất.',
          en: 'Listen straight through the Day 2 conversation before checking the script, then choose the most accurate answer.',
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
          vi: 'Nghe liền mạch 1–2 lượt không nhìn chữ (thử tốc độ 1.0x hoặc 1.15x nếu bạn thấy ổn), sau đó làm bài trắc nghiệm.',
          en: 'Listen continuously 1–2 times without the script (try 1.0x or 1.15x), then complete the quiz.',
        },
        {
          vi: 'Tóm tắt lại cuộc trò chuyện trong 30 giây bằng lời của riêng bạn như đang kể lại cho đồng nghiệp nghe.',
          en: 'Recap the conversation in 30 seconds in your own words as if briefing a colleague.',
        },
      ],
      voicePromptEn: p1.en,
      voicePromptVi: p1.vi,
      nextDayTeaser: {
        vi: `Ngày 3: Gọt câu cho gọn, sắc và đúng tông hội thoại về ${domainVi}.`,
        en: `Day 3: Tightening wordy thoughts into crisp, natural phrasing for ${domainEn}.`,
      },
    },

    // DAY 3: Crisp Natural Syntax & Flow
    {
      dayNumber: 3,
      slug: `${slugBase}-syntax-register`,
      title: {
        vi: `Diễn đạt gọn sắc & Tự nhiên: ${weekTitleVi}`,
        en: `Crisp Phrasing & Flow: ${weekTitleEn}`,
      },
      subtitle: {
        vi: v3.map((v) => v.en).join(', '),
        en: 'Turn wordy explanations into sharp, effortless spoken English',
      },
      goal: {
        vi: `Nối ý mạch lạc và diễn đạt cô đọng thay vì vòng vo khi bàn về ${domainVi}.`,
        en: `Speak concisely and connect ideas smoothly when discussing ${domainEn}.`,
      },
      intro: {
        vi: `Thay vì giải thích dài dòng 3–4 câu rời rạc, hôm nay bạn nghe cách hai đồng nghiệp gọt ý lại cho sắc gọn và luyện cách ngắt nhịp câu thật tự nhiên.`,
        en: `Instead of rambling through clunky clauses, listen to how two colleagues tighten an idea on the fly—and practice natural thought-group rhythm.`,
      },
      vocab: v3,
      patterns: [toPat(p2)],
      pronunciation: [toPron(pr1)],
      audioLines: day3Lines,
      missionSteps: [
        {
          vi: 'Nghe đoạn trao đổi 6 lượt, chú ý cách người nói ngắt nghỉ ở dấu phẩy và nhấn vào từ mang thông tin mới.',
          en: 'Listen to the 6-turn exchange, noticing natural thought-group pauses and stress on new information.',
        },
        {
          vi: 'Tự nói lại 2 ví dụ thật bằng cấu trúc Ngày 3 và thu âm kiểm tra độ trôi chảy.',
          en: 'Say 2 fresh real-world examples using Day 3’s pattern and record a clean take.',
        },
      ],
      voicePromptEn: p2.en,
      voicePromptVi: p2.vi,
      nextDayTeaser: {
        vi: `Ngày 4: Tranh luận 2 chiều, phản biện khéo léo không gay gắt!`,
        en: `Day 4: Two-sided debate & calm, persuasive pushback!`,
      },
    },

    // DAY 4: Counter-Argument & Natural Pushback Debate
    {
      dayNumber: 4,
      slug: `${slugBase}-rebuttal-nuance`,
      title: {
        vi: `Tranh luận & Phản biện khéo: ${weekTitleVi}`,
        en: `Pushback & Balanced Debate: ${weekTitleEn}`,
      },
      subtitle: {
        vi: v4.map((v) => v.en).join(', '),
        en: 'Concede fair points and steer the conversation calmly',
      },
      goal: {
        vi: `Ghi nhận ý đúng của đối phương trước rồi phản biện điềm tĩnh, thuyết phục trong ${domainVi}.`,
        en: `Acknowledge valid counterpoints and push back persuasively without sounding combative in ${domainEn}.`,
      },
      intro: {
        vi: `Ngoài đời thật, phản biện giỏi không phải là cãi thắng mà là biết công nhận một phần rồi xoay chuyển góc nhìn thật êm. Nghe màn tranh luận 6 lượt hôm nay để bắt đúng tông giọng điềm tĩnh nhé.`,
        en: `Great pushback never sounds aggressive—it validates the fair part first, then pivots smoothly. Listen to today’s 6-turn exchange to catch the calm cadence.`,
      },
      vocab: v4,
      patterns: [toPat(p3)],
      pronunciation: [toPron(pr2)],
      audioLines: day4Lines,
      missionSteps: [
        {
          vi: 'Nghe hết màn trao đổi 2 chiều, chú ý ngữ điệu hạ xuống khi thừa nhận và nhấn rõ khi chuyển sang ý phản biện.',
          en: 'Listen to the full exchange, noting how pitch shifts when pivoting from concession to counterpoint.',
        },
        {
          vi: 'Thu âm đoạn phản hồi 30 giây: mở bằng 1 câu thừa nhận khéo + chốt bằng 1 luận điểm của bạn.',
          en: 'Record a 30-second reply pairing one fair concession with one clear counterpoint.',
        },
      ],
      voicePromptEn: p3.en,
      voicePromptVi: p3.vi,
      nextDayTeaser: {
        vi: `Ngày 5: Luyện nghe & nói liền mạch bài trình bày 90 giây về ${domainVi}.`,
        en: `Day 5: Extended 90-second talk & unscripted synthesis on ${domainEn}.`,
      },
    },

    // DAY 5: Extended Connected Talk
    {
      dayNumber: 5,
      slug: `${slugBase}-synthesis-monologue`,
      title: {
        vi: `Nghe & Trình bày liền mạch 90 giây: ${weekTitleVi}`,
        en: `90-Second Connected Talk: ${weekTitleEn}`,
      },
      subtitle: {
        vi: v5.map((v) => v.en).join(', '),
        en: 'Hold the floor smoothly from opening hook to practical takeaway',
      },
      goal: {
        vi: `Nghe trọn bài nói dài gần 1 phút và tự trình bày lại liền mạch 60–90 giây về ${domainVi} không cần nhìn kịch bản.`,
        en: `Follow an extended talk and deliver your own smooth 60–90 second synthesis on ${domainEn} without notes.`,
      },
      intro: {
        vi: `Ngày 5 ghép toàn bộ ý của Tuần ${weekNumber} thành một bài nói trọn vẹn như khi bạn phát biểu trong cuộc họp hay trò chuyện podcast. Nghe liền mạch 1 lượt, ghi ra 4 từ khóa rồi tự nói lại bằng giọng của bạn nhé.`,
        en: `Day 5 brings Week ${weekNumber} together into one continuous talk—like taking the floor in a meeting or on a podcast. Listen straight through, jot 4 keywords, and deliver your own version.`,
      },
      vocab: v5,
      patterns: [toPat(p4)],
      pronunciation: [toPron(pr0)],
      audioLines: day5Lines,
      missionSteps: [
        {
          vi: 'Nghe liền mạch trọn 6 nhịp nói ở tốc độ 1.0x (hoặc 1.15x), để ý các câu chuyển ý tự nhiên ("In practice...", "Now, here\'s the catch...").',
          en: 'Listen continuously at 1.0x or 1.15x, tracking natural signposts ("In practice...", "Now, here\'s the catch...").',
        },
        {
          vi: 'Gấp transcript lại, chỉ nhìn 4 từ khóa và thu âm bài nói 60–90 giây bằng trải nghiệm thật của bạn.',
          en: 'Close the transcript, glance at 4 keywords, and record a smooth 60–90 second take in your own words.',
        },
      ],
      voicePromptEn: p4.en,
      voicePromptVi: p4.vi,
      nextDayTeaser: {
        vi: `Ngày 6: Nghe hỏi đáp tốc độ cao & Phản xạ nhanh (${speedDrill.length} câu hỏi trực diện)!`,
        en: `Day 6: Rapid-fire Q&A listening & spontaneous reflex drill (${speedDrill.length} prompts)!`,
      },
    },

    // DAY 6: Pronunciation Clinic & Rapid-Fire 2-Speaker Q&A
    {
      dayNumber: 6,
      slug: `${slugBase}-speed-drill`,
      title: {
        vi: `Chỉnh phát âm & Hỏi đáp phản xạ nhanh: ${weekTitleVi}`,
        en: `Prosody Clinic & Rapid-Fire Q&A: ${weekTitleEn}`,
      },
      subtitle: {
        vi: 'Nghe câu hỏi thật · Bật câu trả lời gọn trong 4–6 giây',
        en: 'Real spoken questions · Crisp 4–6 second spontaneous replies',
      },
      goal: {
        vi: `Nghe câu hỏi bất ngờ về ${domainVi} và bật phản xạ trả lời tự nhiên, rõ trọng âm mà không đứng hình.`,
        en: `Respond on the spot to sharp questions on ${domainEn} with clean rhythm and zero freezing.`,
      },
      intro: {
        vi: `Ngày 6 rèn phản xạ nghe–nói thật: nghe Host đặt câu hỏi trực diện, tự bật câu trả lời trong 4–6 giây trước khi nghe câu mẫu của người bản xứ.`,
        en: `Day 6 trains live listening-to-speaking reflexes: hear the host’s direct question, jump in within 4–6 seconds, then compare with the natural model reply.`,
      },
      vocab: vReview,
      patterns: [toPat(p0), toPat(p3)],
      pronunciation: [toPron(pr0), toPron(pr2)],
      audioLines: day6Lines,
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
          vi: 'Chạy 2 vòng Speed Q&A: vòng 1 tập nói đủ ý, vòng 2 tắt gợi ý và bật phản xạ thật tự nhiên.',
          en: 'Run 2 rounds of Speed Q&A: get the idea out in Round 1, then go hint-free for natural flow in Round 2.',
        },
        {
          vi: 'Thu âm câu hỏi khó nhất cho đến khi bạn trả lời liền một hơi tự tin.',
          en: 'Re-record your trickiest prompt until your answer flows cleanly in one breath.',
        },
      ],
      voicePromptEn: speedDrill[0].sampleAnswerEn,
      voicePromptVi: speedDrill[0].sampleAnswerVi,
      nextDayTeaser: {
        vi: `Ngày 7: Nhập vai đối thoại thực tế cùng ${rolePlay.partnerName} & Tổng kết Tuần ${weekNumber}!`,
        en: `Day 7: Live Role-Play with ${rolePlay.partnerName} & Week ${weekNumber} Wrap-Up!`,
      },
    },

    // DAY 7: Live Role-Play & 10-Point Self-Assessment
    {
      dayNumber: 7,
      slug: `${slugBase}-roleplay-review`,
      title: {
        vi: `Nhập vai đối thoại thực tế & Tổng kết Tuần ${weekNumber}: ${weekTitleVi}`,
        en: `Live Role-Play & Week ${weekNumber} Wrap-Up: ${weekTitleEn}`,
      },
      subtitle: {
        vi: `Đối thoại cùng ${rolePlay.partnerName} · Bảng tự chấm điểm 10/10`,
        en: `Real-world dialogue with ${rolePlay.partnerName} · 10-Point Check`,
      },
      goal: {
        vi: `Tung hứng đối thoại tự nhiên về ${domainVi} cùng ${rolePlay.partnerName} ở tốc độ thật.`,
        en: `Hold a natural two-way conversation on ${domainEn} with ${rolePlay.partnerName} at real-life pace.`,
      },
      intro: {
        vi: `Ngày cuối Tuần ${weekNumber}! Hãy nghe trọn đoạn hội thoại 2 nhân vật trước để thấm ngữ điệu, rồi bấm nhập vai trực tiếp trả lời từng lượt của ${rolePlay.partnerName}.`,
        en: `Final day of Week ${weekNumber}! Listen through the full 2-speaker conversation first to catch the rhythm, then jump in live as ${rolePlay.learnerRole}.`,
      },
      vocab: vReview,
      patterns: [toPat(p4)],
      pronunciation: [toPron(pr1)],
      audioLines: rolePlay.turns.map((t, idx) => ({
        speaker: t.speaker === 'partner' ? 'A' : 'B',
        speakerLabel: t.speaker === 'partner' ? rolePlay.partnerName : rolePlay.learnerRole,
        text: t.en,
        pauseAfterSec: idx === rolePlay.turns.length - 1 ? 0 : t.speaker === 'partner' ? 5 : 2,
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
                  vi: t.hintVi || 'Giữ tông tự nhiên, trả lời bằng ý thật của bạn.',
                  en: t.hintEn || 'Keep it conversational and use your own wording.',
                },
              }
            : {}),
        })),
      },
      missionSteps: [
        {
          vi: 'Nghe liền mạch trọn đoạn hội thoại 2 nhân vật, sau đó chuyển sang chế độ đóng vai trả lời to theo từng lượt.',
          en: 'Listen straight through the full 2-speaker dialogue, then switch to Role B and reply aloud on cue.',
        },
        {
          vi: 'Tự chấm bảng 10 điểm bên dưới và thu âm 1 đoạn tổng kết 45–60 giây không nhìn chữ.',
          en: 'Score yourself honestly on the 10-point rubric and record a 45–60 second unscripted wrap-up.',
        },
      ],
      voicePromptEn: rolePlay.turns.find((t) => t.speaker === 'learner')?.en || p4.en,
      voicePromptVi: rolePlay.turns.find((t) => t.speaker === 'learner')?.vi || p4.vi,
      nextDayTeaser: {
        vi: `Xong Tuần ${weekNumber}! Sẵn sàng bước sang Tuần ${weekNumber + 1} (${stageLabel}).`,
        en: `Week ${weekNumber} done! Ready for Week ${weekNumber + 1}.`,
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
