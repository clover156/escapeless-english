import { LessonDay } from '../types/curriculum';
import {
  buildAdvancedWeek,
  AdvancedVocabSeed,
  AdvancedAudioLine,
  AdvancedListeningQuizItem,
  AdvancedRolePlayTurn,
} from './advancedWeekBuilder';

/**
 * Compact tuple for a bespoke C2 vocabulary entry:
 * [word, ipa, meaningVi, exampleEn, exampleVi]
 */
export type C2VocabTuple = [string, string, string, string, string];

export interface C2WeekBlueprint {
  w: number;
  slug: string;
  vi: string;
  en: string;
  domainVi: string;
  domainEn: string;
  partner: string;
  role: string;
  /** 8–12 distinct domain-specific C2 vocabulary tuples */
  vocab: C2VocabTuple[];
  /** Custom framing sentence (EN + VI) */
  thesisEn: string;
  thesisVi: string;
  /** Custom nuanced rebuttal sentence (EN + VI) */
  rebuttalEn: string;
  rebuttalVi: string;
  /** Pronunciation coaching highlight */
  pronTipVi: string;
  pronTipEn: string;
  isCheckpoint?: boolean;
}

/**
 * Strips textbook/AI meta-talk ("At C2,", "C2 fluency", "C2 speakers", etc.)
 * so every spoken sentence sounds like something an articulate native speaker
 * would genuinely say in a podcast, meeting, or conversation.
 */
function humanizeSpokenEn(text: string): string {
  let out = text
    .replace(/^At (?:the )?C2(?: listening speed| level| precision)?,\s*/i, '')
    .replace(/^At (?:the )?C1(?: level)?,\s*/i, '')
    .replace(/\bC2 fluency\b/gi, 'Real fluency')
    .replace(/\bC2 speakers\b/gi, 'Seasoned speakers')
    .replace(/\bC2 thinkers\b/gi, 'Sharp thinkers')
    .replace(/\bC2 mastery\b/gi, 'real mastery')
    .replace(/\bTrue C2 freedom\b/gi, 'Real fluency')
    .replace(/\bCEFR C2 mastery standard\b/gi, 'highest standard of mastery')
    .replace(/\bnear-native fluency\b/gi, 'effortless fluency')
    .replace(/\bnear-native cultural fluency\b/gi, 'deep cultural fluency')
    .replace(/\bNear-native speakers\b/gi, 'Fluent speakers')
    .replace(/\bNear-native wit\b/gi, 'Sharp wit')
    .replace(/\bpermanent C2 mastery\b/gi, 'lasting mastery')
    .replace(/\s{2,}/g, ' ')
    .trim();

  if (out.length > 0) {
    out = out.charAt(0).toUpperCase() + out.slice(1);
  }
  return out;
}

function humanizeDomainEn(domainEn: string): string {
  return domainEn
    .replace(/CEFR C2 Graduation Mastery Examination\s*[—–-]\s*Full A0 to C2 Completion/gi, 'full-spectrum fluent communication')
    .replace(/\bC1-to-C2\b/gi, 'advanced')
    .replace(/(?<!CEFR\s)(?<!to\s)\bC2\b/gi, 'high-level')
    .replace(/(?<!CEFR\s)(?<!to\s)\bC1\b/gi, 'advanced')
    .replace(/\b175-week\b/gi, 'long-term')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function ensureSentence(text: string): string {
  const clean = text.trim();
  if (!clean) return '';
  return /[.!?]$/.test(clean) ? clean : `${clean}.`;
}

function lowercaseLead(text: string): string {
  const clean = text.trim();
  if (!clean) return '';
  // Preserve "I " or acronyms like "AI ", "US ", "ESG "
  if (/^(I\b|[A-Z]{2,}\b)/.test(clean)) return clean;
  return clean.charAt(0).toLowerCase() + clean.slice(1);
}

function toVocabSeed(t: C2VocabTuple): AdvancedVocabSeed {
  return {
    en: t[0],
    ipa: t[1],
    vi: t[2],
    example: humanizeSpokenEn(t[3]),
    exampleVi: t[4],
  };
}

interface ConversationalFrame {
  settingVi: string;
  settingEn: string;
  openerA: (domain: string) => string;
  openerAVi: (domainVi: string) => string;
  probeA: (k2: string) => string;
  probeAVi: (k2: string) => string;
  pushbackA: (domain: string) => string;
  pushbackAVi: (domainVi: string) => string;
  closerA: (k3: string) => string;
  closerAVi: (k3: string) => string;
  reactB: string;
  pivotB: string;
  wrapLeadB: string;
  wrapLeadBVi: string;
}

const CONVERSATION_FRAMES: ConversationalFrame[] = [
  {
    settingVi: 'phỏng vấn podcast chuyên sâu',
    settingEn: 'a candid podcast interview',
    openerA: (d) => `People talk a lot about ${d}, yet most conversations stay pretty surface-level. What's the part you think everyone misses?`,
    openerAVi: (d) => `Mọi người hay bàn về ${d}, nhưng phần lớn vẫn chỉ lướt bề mặt. Theo bạn, đâu là điểm mọi người hay bỏ sót nhất?`,
    probeA: (k) => `Wait—let's pause on "${k}" for a second. What does that actually look like in the real world?`,
    probeAVi: (k) => `Khoan đã, dừng lại một chút ở "${k}" nhé. Ngoài đời thực chuyện đó diễn ra cụ thể thế nào?`,
    pushbackA: () => `I hear you, though plenty of smart people argue we're overthinking this and the simple version works fine.`,
    pushbackAVi: () => `Mình hiểu ý bạn, nhưng nhiều người có kinh nghiệm vẫn cho rằng ta đang nghĩ quá phức tạp, cứ làm đơn giản là đủ.`,
    closerA: (k) => `Before we wrap up—if a listener remembers just one practical thing about "${k}" tomorrow morning, what should it be?`,
    closerAVi: (k) => `Trước khi khép lại—nếu người nghe sáng mai chỉ nhớ một điều thực tế về "${k}", bạn muốn đó là gì?`,
    reactB: 'Honestly, here’s what really changed my mind.',
    pivotB: 'Fair enough—and I actually used to think the same way.',
    wrapLeadB: 'If I had to boil it down:',
    wrapLeadBVi: 'Nếu tóm gọn lại một ý thực tế:',
  },
  {
    settingVi: 'buổi thảo luận chiến lược cùng đồng nghiệp',
    settingEn: 'a strategy roundtable with colleagues',
    openerA: (d) => `We’ve been circling around ${d} all week. If you had two minutes to lay out your honest take, where would you start?`,
    openerAVi: (d) => `Cả tuần nay nhóm mình cứ bàn vòng quanh ${d}. Nếu có hai phút để nói thẳng góc nhìn của bạn, bạn sẽ bắt đầu từ đâu?`,
    probeA: (k) => `Interesting—how does "${k}" actually play out when the team is under real deadline pressure?`,
    probeAVi: (k) => `Hay đấy—nhưng "${k}" vận hành ra sao khi cả nhóm đang chạy deadline thật?`,
    pushbackA: () => `Hold on—play devil’s advocate with me here. Doesn’t a simpler approach save everyone time?`,
    pushbackAVi: () => `Khoan đã—thử phản biện ngược lại nhé. Chẳng phải cách tiếp cận đơn giản sẽ tiết kiệm thời gian cho mọi người hơn sao?`,
    closerA: (k) => `Makes sense. So how do we translate "${k}" into something concrete next week?`,
    closerAVi: (k) => `Hợp lý đấy. Vậy tuần tới mình biến "${k}" thành hành động cụ thể thế nào?`,
    reactB: 'Good question—let me give you a real example.',
    pivotB: 'I get the appeal of keeping it simple, I really do.',
    wrapLeadB: 'Here’s the practical move I’d make:',
    wrapLeadBVi: 'Bước cụ thể mình sẽ làm là thế này:',
  },
  {
    settingVi: 'cuộc trò chuyện cà phê sau cuộc họp',
    settingEn: 'a candid post-meeting coffee chat',
    openerA: (d) => `Between us, that session on ${d} felt a bit rushed. What was your real takeaway once everyone left the room?`,
    openerAVi: (d) => `Nói thật giữa hai đứa mình nhé, buổi trao đổi về ${d} lúc nãy hơi gấp. Cảm nhận thật của bạn sau khi mọi người ra khỏi phòng là gì?`,
    probeA: (k) => `Yeah, I caught that too. You mentioned "${k}"—can you unpack what tipped you off?`,
    probeAVi: (k) => `Ừ, mình cũng thấy vậy. Lúc nãy bạn nhắc tới "${k}"—điều gì làm bạn nhận ra điểm đó?`,
    pushbackA: () => `Wait, really? From the outside, it looked like everyone was basically on the same page.`,
    pushbackAVi: () => `Khoan, thật hả? Nhìn từ ngoài vào mình tưởng mọi người đều khá đồng thuận rồi chứ.`,
    closerA: (k) => `Okay, fair point. Next time "${k}" comes up, how are you planning to handle it?`,
    closerAVi: (k) => `Ừ, có lý thật. Lần tới chuyện "${k}" nổi lên nữa thì bạn định xử lý sao?`,
    reactB: 'Look, once you notice it, you can’t unsee it.',
    pivotB: 'On the surface, sure—it looked smooth.',
    wrapLeadB: 'What I’m going to do differently is simple:',
    wrapLeadBVi: 'Điều mình sẽ làm khác đi rất đơn giản:',
  },
  {
    settingVi: 'phiên hỏi đáp tọa đàm trực tiếp',
    settingEn: 'a live panel Q&A session',
    openerA: (d) => `Audience question right off the bat: with ${d} shifting so fast, what’s the one habit or lens that still holds up?`,
    openerAVi: (d) => `Câu hỏi mở màn từ khán giả: khi ${d} thay đổi nhanh như vậy, góc nhìn nào thực sự vẫn đứng vững?`,
    probeA: (k) => `Several folks in the room are nodding at "${k}". Could you ground that with a concrete story?`,
    probeAVi: (k) => `Khá nhiều người trong phòng đang gật đầu khi nghe tới "${k}". Bạn kể nhanh một tình huống cụ thể được không?`,
    pushbackA: () => `Let me bring in a skeptical question from the floor—isn’t there a risk of over-correcting here?`,
    pushbackAVi: () => `Cho mình gửi một câu hỏi khá hoài nghi từ khán giả—liệu có rủi ro ta đang chỉnh quá đà không?`,
    closerA: (k) => `Final thirty seconds—what’s your closing thought on "${k}" for folks putting this to work Monday?`,
    closerAVi: (k) => `30 giây cuối cùng—bạn muốn gửi lại thông điệp chốt nào về "${k}" cho mọi người áp dụng ngay thứ Hai?`,
    reactB: 'Glad someone asked that, because it’s easy to sound abstract.',
    pivotB: 'That’s a completely fair challenge.',
    wrapLeadB: 'My bottom-line advice:',
    wrapLeadBVi: 'Lời khuyên ngắn gọn nhất của mình:',
  },
  {
    settingVi: 'buổi trao đổi tư vấn cùng đối tác',
    settingEn: 'an advisory briefing with a senior partner',
    openerA: (d) => `We’ve read three different reports on ${d}, and none of them agree. Help me cut through the noise—what actually matters here?`,
    openerAVi: (d) => `Mình đọc ba báo cáo khác nhau về ${d} mà chẳng cái nào khớp nhau. Giúp mình lọc nhiễu chút—rốt cuộc đâu là điểm mấu chốt?`,
    probeA: (k) => `Okay, you’re putting a lot of weight on "${k}". Why is that the lever to watch?`,
    probeAVi: (k) => `Được rồi, bạn đặt trọng tâm khá lớn vào "${k}". Vì sao đó lại là đòn bẩy đáng theo dõi nhất?`,
    pushbackA: () => `Push back on me if I’m wrong, but my board is going to ask why we can’t just stick with the faster option.`,
    pushbackAVi: () => `Cứ phản biện thẳng nếu mình sai nhé, nhưng ban lãnh đạo chắc chắn sẽ hỏi sao không chọn phương án nhanh hơn.`,
    closerA: (k) => `That helps a lot. Give me one sharp line on "${k}" I can carry into tomorrow’s meeting.`,
    closerAVi: (k) => `Nghe sáng ra nhiều rồi đấy. Cho mình một câu thật gọn về "${k}" để mang vào cuộc họp ngày mai nhé.`,
    reactB: 'Here’s the clearest way to frame it.',
    pivotB: 'I’d expect the board to ask that exact question.',
    wrapLeadB: 'Here’s the line I’d put on the table:',
    wrapLeadBVi: 'Câu chốt mình sẽ đặt lên bàn là:',
  },
  {
    settingVi: 'cuộc trò chuyện cuối tuần đầy góc nhìn trái chiều',
    settingEn: 'a lively dinner-table debate',
    openerA: (d) => `Okay, hot take time—I’ve been reading about ${d} all week, and I’m still torn. Where do you land on it?`,
    openerAVi: (d) => `Nào, cho mình nghe góc nhìn thật của bạn—tuần này mình đọc khá nhiều về ${d} mà vẫn còn phân vân. Bạn nghiêng về hướng nào?`,
    probeA: (k) => `Wait, I love that phrase—"${k}". Where did you actually see that happen recently?`,
    probeAVi: (k) => `Khoan, mình thích cách gọi "${k}" đấy. Gần đây bạn thấy chuyện đó xảy ra ở đâu rồi?`,
    pushbackA: () => `Hmm, I don’t know—part of me still thinks people blow this way out of proportion.`,
    pushbackAVi: () => `Ừm, mình chưa chắc lắm—một phần mình vẫn thấy mọi người đang làm quá chuyện này lên.`,
    closerA: (k) => `Alright, you mostly convinced me. So what’s the real takeaway on "${k}"?`,
    closerAVi: (k) => `Thôi được, bạn thuyết phục được mình phần lớn rồi đấy. Vậy chốt lại về "${k}" là sao?`,
    reactB: 'Think about what happened just a few months ago.',
    pivotB: 'Honestly, I used to roll my eyes at it too.',
    wrapLeadB: 'At the end of the day:',
    wrapLeadBVi: 'Suy cho cùng thì:',
  },
];

function rotateQuizOptions<T>(
  options: T[],
  correctOriginalIdx: number,
  shift: number
): { options: T[]; correctIndex: number } {
  const n = options.length;
  const s = ((shift % n) + n) % n;
  const rotated: T[] = [];
  for (let i = 0; i < n; i += 1) {
    rotated.push(options[(i + s) % n]);
  }
  const newCorrect = (correctOriginalIdx - s + n) % n;
  return { options: rotated, correctIndex: newCorrect };
}

export function buildC2Module(blueprints: C2WeekBlueprint[]): LessonDay[] {
  return blueprints.flatMap((bp) => {
    const vocabSeeds = bp.vocab.map(toVocabSeed);
    const k0 = vocabSeeds[0];
    const k1 = vocabSeeds[1 % vocabSeeds.length];
    const k2 = vocabSeeds[2 % vocabSeeds.length];
    const k3 = vocabSeeds[3 % vocabSeeds.length];
    const k4 = vocabSeeds[4 % vocabSeeds.length];
    const k5 = vocabSeeds[5 % vocabSeeds.length];
    const k6 = vocabSeeds[6 % vocabSeeds.length];
    const k7 = vocabSeeds[7 % vocabSeeds.length];

    const cleanDomainEn = humanizeDomainEn(bp.domainEn);
    const thesisEn = ensureSentence(humanizeSpokenEn(bp.thesisEn));
    const rebuttalEn = ensureSentence(humanizeSpokenEn(bp.rebuttalEn));
    const frame = CONVERSATION_FRAMES[bp.w % CONVERSATION_FRAMES.length];

    // Varied natural spoken patterns (NO "C2 mastery" / "cursory view" AI boilerplate!)
    const pattern2Variants = [
      {
        template: `What really changes the picture isn't just [${k2.en}], it's how it interacts with [${k3.en}].`,
        en: `What really changes the picture isn't just ${k2.en}—it's how it interacts with ${k3.en} in ${cleanDomainEn}.`,
        vi: `Điều thực sự làm thay đổi cục diện không chỉ là "${k2.en}" (${k2.vi}), mà là cách nó tác động qua lại với "${k3.en}" (${k3.vi}) trong ${bp.domainVi}.`,
        noteVi: 'Mệnh đề nhấn mạnh "What really changes..." giúp dẫn dắt người nghe vào tầng ý sâu một cách tự nhiên.',
        noteEn: 'Natural Wh-cleft framing to spotlight the deeper relationship between two ideas.',
      },
      {
        template: `Once you look past the surface, you see how [${k2.en}] quietly feeds into [${k3.en}].`,
        en: `Once you look past the surface, you see how ${k2.en} quietly feeds into ${k3.en} across ${cleanDomainEn}.`,
        vi: `Nhìn sâu qua lớp bề mặt, bạn sẽ thấy "${k2.en}" (${k2.vi}) âm thầm dẫn tới "${k3.en}" (${k3.vi}) trong ${bp.domainVi}.`,
        noteVi: 'Cụm mở "Once you look past the surface..." rất tự nhiên khi phân tích nguyên nhân ngầm.',
        noteEn: 'Conversational analytical opener for connecting cause and hidden effect.',
      },
    ];

    const pattern3Variants = [
      {
        template: `You rarely see [${k4.en}] happen in a vacuum—more often than not, it reshapes [${k5.en}].`,
        en: `You rarely see ${k4.en} happen in a vacuum—more often than not, it quietly reshapes ${k5.en}.`,
        vi: `Hiếm khi thấy "${k4.en}" xảy ra đơn lẻ—thường thì nó âm thầm làm thay đổi luôn "${k5.en}".`,
        noteVi: '"In a vacuum" + "more often than not" là cặp cụm bản xứ cực hay dùng trong nói tự nhiên.',
        noteEn: 'Natural spoken contrast using "in a vacuum" and "more often than not."',
      },
      {
        template: `It's not just [${k4.en}] on its own; what catches people off guard is how it spills over into [${k5.en}].`,
        en: `It's not just ${k4.en} on its own; what catches people off guard is how it spills over into ${k5.en}.`,
        vi: `Không chỉ riêng "${k4.en}"; điều khiến mọi người bất ngờ là cách nó lan sang cả "${k5.en}".`,
        noteVi: 'Cụm "catches people off guard" và "spills over into" tạo nhịp nói sống động, không khô cứng.',
        noteEn: 'Idiomatic spoken phrasing ("catches people off guard", "spills over into").',
      },
    ];

    const p2 = pattern2Variants[bp.w % pattern2Variants.length];
    const p3 = pattern3Variants[(bp.w + 1) % pattern3Variants.length];

    // Rich 7-turn natural 2-speaker conversation for Day 2 Deep Listening (~150–185 words!)
    const day2Dialogue: AdvancedAudioLine[] = [
      {
        speaker: 'A',
        speakerLabel: bp.partner,
        text: frame.openerA(cleanDomainEn),
        pauseAfterSec: 1.5,
      },
      {
        speaker: 'B',
        speakerLabel: 'Guest',
        text: `${frame.reactB} ${thesisEn}`,
        pauseAfterSec: 2,
      },
      {
        speaker: 'A',
        speakerLabel: bp.partner,
        text: frame.probeA(k2.en),
        pauseAfterSec: 1.5,
      },
      {
        speaker: 'B',
        speakerLabel: 'Guest',
        text: `${ensureSentence(k2.example)} Or take another case: ${lowercaseLead(ensureSentence(k5.example))}`,
        pauseAfterSec: 2,
      },
      {
        speaker: 'A',
        speakerLabel: bp.partner,
        text: frame.pushbackA(cleanDomainEn),
        pauseAfterSec: 1.5,
      },
      {
        speaker: 'B',
        speakerLabel: 'Guest',
        text: `${frame.pivotB} ${rebuttalEn}`,
        pauseAfterSec: 2,
      },
      {
        speaker: 'A',
        speakerLabel: bp.partner,
        text: `Yeah, when you put it like that, it's hard to ignore. ${ensureSentence(k0.example)}`,
        pauseAfterSec: 0,
      },
    ];

    // Natural 6-turn Day 4 Debate dialogue
    const day4Debate: AdvancedAudioLine[] = [
      {
        speaker: 'A',
        speakerLabel: bp.partner,
        text: `Let me push back a little on ${cleanDomainEn}. Most teams just want a quick rule of thumb—why complicate things?`,
        pauseAfterSec: 1.5,
      },
      {
        speaker: 'B',
        speakerLabel: 'You',
        text: `I totally get why speed feels tempting. ${rebuttalEn}`,
        pauseAfterSec: 2.5,
      },
      {
        speaker: 'A',
        speakerLabel: bp.partner,
        text: `Okay, so where does that shortcut actually break down?`,
        pauseAfterSec: 1.5,
      },
      {
        speaker: 'B',
        speakerLabel: 'You',
        text: `Look at what happens with "${k6.en}": ${lowercaseLead(ensureSentence(k6.example))}`,
        pauseAfterSec: 2.5,
      },
      {
        speaker: 'A',
        speakerLabel: bp.partner,
        text: `Oof—yeah, I've seen that backfire before. And the other side of it?`,
        pauseAfterSec: 1.5,
      },
      {
        speaker: 'B',
        speakerLabel: 'You',
        text: `${ensureSentence(k7.example)} That's why slowing down for five minutes upfront usually saves weeks later.`,
        pauseAfterSec: 0,
      },
    ];

    // Varied, natural Day 2 Listening Quiz (3 questions with rotated correct answers)
    const q1Rot = rotateQuizOptions(
      [
        { vi: bp.thesisVi, en: thesisEn },
        {
          vi: `Nên giữ mọi thứ ở mức bề mặt vì chi tiết sâu về "${k0.en}" ít tạo khác biệt.`,
          en: `Keeping things surface-level is best because nuances around "${k0.en}" rarely matter.`,
        },
        {
          vi: `Chủ đề ${bp.domainVi} hoàn toàn chỉ là lý thuyết, khó áp dụng vào thực tế.`,
          en: `${cleanDomainEn} is mostly theoretical and seldom shows up in daily work.`,
        },
      ],
      0,
      bp.w
    );

    const q2Rot = rotateQuizOptions(
      [
        { vi: bp.rebuttalVi, en: rebuttalEn },
        {
          vi: 'Khách mời hoàn toàn đồng tình rằng phương án đơn giản nhất luôn đủ tốt.',
          en: 'The guest fully agrees that the quickest, simplest approach is always enough.',
        },
        {
          vi: 'Khách mời tránh trả lời thẳng và chuyển sang chủ đề khác.',
          en: 'The guest dodges the challenge and switches to an unrelated topic.',
        },
      ],
      0,
      bp.w + 1
    );

    const q3Rot = rotateQuizOptions(
      [
        { vi: k2.vi, en: `${k2.en} — ${k2.vi}` },
        { vi: k4.vi, en: `${k4.en} — ${k4.vi}` },
        { vi: k7.vi, en: `${k7.en} — ${k7.vi}` },
      ],
      0,
      bp.w + 2
    );

    const listeningQuiz: AdvancedListeningQuizItem[] = [
      {
        id: `w${bp.w}-lq1`,
        question: {
          vi: `Ở lượt mở đầu cuộc trò chuyện về ${bp.domainVi}, khách mời muốn nhấn mạnh quan điểm cốt lõi nào?`,
          en: `Early in the conversation on ${cleanDomainEn}, what core point does the guest make?`,
        },
        options: q1Rot.options,
        correctIndex: q1Rot.correctIndex,
        explanation: {
          vi: `Khách mời nêu thẳng góc nhìn trọng tâm: ${bp.thesisVi}`,
          en: `The guest frames the core takeaway directly: ${thesisEn}`,
        },
      },
      {
        id: `w${bp.w}-lq2`,
        question: {
          vi: `Khi ${bp.partner} đặt câu hỏi phản biện ngược lại, khách mời đã đáp lại ra sao?`,
          en: `When ${bp.partner} pushes back with a skeptical point, how does the guest respond?`,
        },
        options: q2Rot.options,
        correctIndex: q2Rot.correctIndex,
        explanation: {
          vi: `Khách mời công nhận góc nhìn đó trước rồi bẻ ý rất khéo: ${bp.rebuttalVi}`,
          en: `The guest acknowledges the counter-view first, then pivots: ${rebuttalEn}`,
        },
      },
      {
        id: `w${bp.w}-lq3`,
        question: {
          vi: `Trong đoạn hội thoại vừa nghe, cụm "${k2.en}" (${k2.ipa}) được dùng với sắc thái nghĩa nào?`,
          en: `In the conversation you just heard, what does "${k2.en}" (${k2.ipa}) refer to?`,
        },
        options: q3Rot.options,
        correctIndex: q3Rot.correctIndex,
        explanation: {
          vi: `"${k2.en}" (${k2.ipa}) = ${k2.vi}. Trong đoạn nghe: ${k2.example}`,
          en: `"${k2.en}" (${k2.ipa}) means "${k2.vi}." Example: ${k2.example}`,
        },
      },
    ];

    // Rich 8-turn Live Role-Play using the week's rotated conversational setting
    const rolePlayTurns: AdvancedRolePlayTurn[] = [
      {
        speaker: 'partner',
        en: frame.openerA(cleanDomainEn),
        vi: frame.openerAVi(bp.domainVi),
      },
      {
        speaker: 'learner',
        en: `${frame.reactB} ${thesisEn}`,
        vi: `Nói thật nhé: ${bp.thesisVi}`,
        hintVi: `Mở tự nhiên bằng "${k0.en}" và nêu góc nhìn cốt lõi của bạn.`,
        hintEn: `Jump in conversationally using "${k0.en}" and today’s core point.`,
      },
      {
        speaker: 'partner',
        en: frame.probeA(k2.en),
        vi: frame.probeAVi(k2.en),
      },
      {
        speaker: 'learner',
        en: `${ensureSentence(k2.example)} ${ensureSentence(k5.example)}`,
        vi: `${k2.exampleVi} ${k5.exampleVi}`,
        hintVi: `Kể một tình huống cụ thể nối "${k2.en}" với "${k5.en}".`,
        hintEn: `Give a concrete example linking "${k2.en}" and "${k5.en}".`,
      },
      {
        speaker: 'partner',
        en: frame.pushbackA(cleanDomainEn),
        vi: frame.pushbackAVi(bp.domainVi),
      },
      {
        speaker: 'learner',
        en: `${frame.pivotB} ${rebuttalEn}`,
        vi: `Cũng có lý, trước mình cũng nghĩ vậy. Nhưng ${bp.rebuttalVi}`,
        hintVi: `Công nhận nhẹ một vế rồi phản biện điềm tĩnh bằng "${k6.en}".`,
        hintEn: `Concede briefly, then deliver a calm counterpoint.`,
      },
      {
        speaker: 'partner',
        en: frame.closerA(k3.en),
        vi: frame.closerAVi(k3.en),
      },
      {
        speaker: 'learner',
        en: `${frame.wrapLeadB} ${ensureSentence(k3.example)} At the end of the day, pairing ${k0.en} with steady follow-through is what actually moves the needle.`,
        vi: `${frame.wrapLeadBVi} ${k3.exampleVi} Sau cùng, kết hợp "${k0.en}" với hành động đều đặn mới thực sự tạo ra khác biệt.`,
        hintVi: `Chốt lại một thông điệp gọn, dễ nhớ cho người nghe.`,
        hintEn: `Land one crisp, memorable takeaway.`,
      },
    ];

    return buildAdvancedWeek({
      weekNumber: bp.w,
      level: 'Level C1→C2',
      slugBase: bp.slug,
      weekTitleVi: bp.vi,
      weekTitleEn: bp.en,
      domainVi: bp.domainVi,
      domainEn: cleanDomainEn,
      isCheckpoint: bp.isCheckpoint,
      vocab: vocabSeeds,
      patterns: [
        {
          template: `Look, when it comes to ${cleanDomainEn}, it really comes down to [${k0.en}] and [${k1.en}].`,
          en: thesisEn,
          vi: bp.thesisVi,
          noteVi: `Cách đặt vấn đề thẳng, tự nhiên mà vẫn sắc bén về ${bp.domainVi}.`,
          noteEn: `Direct, natural way to frame the core tension in ${cleanDomainEn}.`,
        },
        p2,
        p3,
        {
          template: `Tempting though the quick take sounds, ignoring [${k6.en}] usually overlooks [${k7.en}].`,
          en: rebuttalEn,
          vi: bp.rebuttalVi,
          noteVi: 'Cấu trúc nhượng bộ (Adj + though + S + V) nghe mềm mà rất chắc ý khi phản biện.',
          noteEn: 'Smooth concessive fronting for calm, persuasive pushback.',
        },
        {
          template: `At the end of the day, getting ${cleanDomainEn} right means balancing [${k0.en}] with [${k6.en}].`,
          en: `At the end of the day, getting ${cleanDomainEn} right means balancing ${k0.en}, ${k3.en}, and ${k6.en} without losing clarity.`,
          vi: `Suy cho cùng, làm tốt ${bp.domainVi} là biết cân bằng "${k0.en}", "${k3.en}" và "${k6.en}" mà vẫn giữ được sự rõ ràng.`,
          noteVi: 'Câu chốt gọn gàng, tự nhiên như khi kết thúc phần trình bày hoặc trò chuyện podcast.',
          noteEn: 'Natural closing takeaway for talks, meetings, or podcasts.',
        },
      ],
      pronunciation: [
        {
          sound: `${k0.en} ${k0.ipa} · ${k1.en} ${k1.ipa}`,
          ipa: `${k0.ipa} · ${k1.ipa}`,
          tipVi: bp.pronTipVi,
          tipEn: bp.pronTipEn,
          example: `${k0.en} · ${k1.en} · ${k2.en}`,
        },
        {
          sound: `${k3.en} ${k3.ipa} · ${k4.en} ${k4.ipa}`,
          ipa: `${k3.ipa} · ${k4.ipa}`,
          tipVi: `Giữ rõ trọng âm chính và ngắt cụm ý thoải mái như khi trò chuyện khi đưa "${k3.en}" và "${k4.en}" vào câu dài.`,
          tipEn: `Keep primary stress crisp and pause naturally between thought groups when using "${k3.en}" and "${k4.en}".`,
          example: `${k3.en} · ${k4.en} · ${k5.en}`,
        },
        {
          sound: `Contrastive Stress: ${k6.en} ↔ ${k7.en}`,
          ipa: `${k6.ipa} · ${k7.ipa}`,
          tipVi: 'Nhấn nhẹ vào vế tương phản rồi hạ giọng êm ở cuối câu để nghe điềm tĩnh, tự tin như người bản xứ.',
          tipEn: 'Lift slightly on the contrast word and let your pitch settle calmly at the end of the sentence.',
          example: `${k6.en} · ${k7.en}`,
        },
      ],
      listeningLines: day2Dialogue,
      debateLines: day4Debate,
      listeningQuiz,
      speedDrill: [
        {
          promptEn: `Someone asks what "${k0.en}" really means in ${cleanDomainEn}—how do you explain it in one crisp sentence?`,
          promptVi: `Ai đó hỏi "${k0.en}" (${k0.vi}) thực ra quan trọng chỗ nào trong ${bp.domainVi}—bạn đáp gọn trong 1 câu xem!`,
          sampleAnswerEn: k0.example,
          sampleAnswerVi: k0.exampleVi,
          targetSeconds: 6,
        },
        {
          promptEn: `Can you give me a quick real-world example of "${k2.en}" in action?`,
          promptVi: `Cho một ví dụ thực tế ngắn gọn về "${k2.en}" (${k2.vi}) ngoài đời nhé.`,
          sampleAnswerEn: k2.example,
          sampleAnswerVi: k2.exampleVi,
          targetSeconds: 6,
        },
        {
          promptEn: `A colleague oversimplifies ${cleanDomainEn} in a meeting—how do you push back calmly?`,
          promptVi: `Đồng nghiệp nói quá đơn giản về ${bp.domainVi} trong cuộc họp—bạn phản biện khéo thế nào?`,
          sampleAnswerEn: rebuttalEn,
          sampleAnswerVi: bp.rebuttalVi,
          targetSeconds: 6,
        },
        {
          promptEn: `How does "${k4.en}" usually end up affecting real decisions on the ground?`,
          promptVi: `"${k4.en}" (${k4.vi}) thường tác động ra sao đến quyết định thực tế?`,
          sampleAnswerEn: k4.example,
          sampleAnswerVi: k4.exampleVi,
          targetSeconds: 6,
        },
      ],
      rolePlay: {
        scenarioVi: `Bạn tham gia ${frame.settingVi} cùng ${bp.partner} về chủ đề ${bp.vi}.`,
        scenarioEn: `You are in ${frame.settingEn} with ${bp.partner} discussing ${bp.en}.`,
        partnerName: bp.partner,
        learnerRole: bp.role,
        turns: rolePlayTurns,
      },
    });
  });
}
