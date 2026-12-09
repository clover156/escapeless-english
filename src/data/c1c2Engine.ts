import { LessonDay } from '../types/curriculum';
import { buildAdvancedWeek, AdvancedVocabSeed } from './advancedWeekBuilder';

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
  /** Custom C2 framing sentence (EN + VI) */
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

function toVocabSeed(t: C2VocabTuple): AdvancedVocabSeed {
  return {
    en: t[0],
    ipa: t[1],
    vi: t[2],
    example: t[3],
    exampleVi: t[4],
  };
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

    return buildAdvancedWeek({
      weekNumber: bp.w,
      level: 'Level C1→C2',
      slugBase: bp.slug,
      weekTitleVi: bp.vi,
      weekTitleEn: bp.en,
      domainVi: bp.domainVi,
      domainEn: bp.domainEn,
      isCheckpoint: bp.isCheckpoint,
      vocab: vocabSeeds,
      patterns: [
        {
          template: `At C2 precision, framing [${k0.en}] alongside [${k1.en}] clarifies the core tension in ${bp.domainEn}.`,
          en: bp.thesisEn,
          vi: bp.thesisVi,
          noteVi: `Mẫu câu đặt vấn đề sắc bén chuẩn C2 cho chủ đề ${bp.domainVi}.`,
          noteEn: `High-precision C2 thesis framing for ${bp.domainEn}.`,
        },
        {
          template: `What distinguishes a cursory view from C2 mastery is recognizing how [${k2.en}] interacts with [${k3.en}].`,
          en: `What distinguishes a cursory view from C2 mastery is recognizing how ${k2.en} interacts with ${k3.en} in ${bp.domainEn}.`,
          vi: `Điểm phân biệt góc nhìn bề nổi với độ tinh thông C2 là nhận ra cách "${k2.en}" (${k2.vi}) tương tác với "${k3.en}" (${k3.vi}) trong ${bp.domainVi}.`,
          noteVi: 'Dùng mệnh đề nhấn mạnh Wh-cleft để phân tích tầng sâu.',
          noteEn: 'Wh-cleft analytical contrast at C2 register.',
        },
        {
          template: `Rarely does [${k4.en}] operate in isolation; more often, it reshapes [${k5.en}] beneath the surface.`,
          en: `Rarely does ${k4.en} operate in isolation; more often, it quietly reshapes ${k5.en} across ${bp.domainEn}.`,
          vi: `Hiếm khi "${k4.en}" vận hành đơn lẻ; thường xuyên hơn, nó âm thầm định hình lại "${k5.en}" trong ${bp.domainVi}.`,
          noteVi: 'Đảo ngữ "Rarely does..." tăng lực tu từ tự nhiên ở C2.',
          noteEn: 'Negative adverbial inversion ("Rarely does...") for C2 rhetorical weight.',
        },
        {
          template: `Compelling though the surface argument may appear, ignoring [${k6.en}] risks overlooking [${k7.en}].`,
          en: bp.rebuttalEn,
          vi: bp.rebuttalVi,
          noteVi: 'Cấu trúc nhượng bộ bậc cao (Adj + though + S + V) chuẩn C2.',
          noteEn: 'Elevated C2 concessive fronting ("Compelling though...").',
        },
        {
          template: `Ultimately, navigating ${bp.domainEn} at near-native fluency means uniting [${k0.en}] with disciplined judgment.`,
          en: `Ultimately, mastering ${bp.domainEn} requires balancing ${k0.en}, ${k3.en}, and ${k6.en} without losing clarity.`,
          vi: `Sau cùng, làm chủ ${bp.domainVi} đòi hỏi cân bằng "${k0.en}", "${k3.en}" và "${k6.en}" mà vẫn giữ trọn sự sắc gọn.`,
          noteVi: 'Câu đúc kết mạch nói dài 2–3 phút chuẩn C2.',
          noteEn: 'Executive C2 synthesis takeaway for Day 5.',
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
          tipVi: `Giữ rõ trọng âm chính và ngắt cụm ý tự nhiên khi đưa "${k3.en}" và "${k4.en}" vào câu phức dài.`,
          tipEn: `Anchor primary word stress and clean thought-group phrasing when embedding "${k3.en}" and "${k4.en}" in complex clauses.`,
          example: `${k3.en} · ${k4.en} · ${k5.en}`,
        },
        {
          sound: `C2 Contrastive Cadence: ${k6.en} ↔ ${k7.en}`,
          ipa: `${k6.ipa} · ${k7.ipa}`,
          tipVi: 'Hạ giọng đĩnh đạc ở mệnh đề chốt sau dấu chấm phẩy để tạo sắc thái thuyết phục tự nhiên như người bản xứ.',
          tipEn: 'Use a poised falling contour on the closing clause after a semicolon to project effortless authority.',
          example: `${k6.en} · ${k7.en}`,
        },
      ],
      listeningLines: [
        bp.thesisEn,
        k2.example,
        bp.rebuttalEn,
        k5.example,
      ],
      listeningQuiz: [
        {
          id: `w${bp.w}-lq1`,
          question: {
            vi: `Trong ngữ cảnh ${bp.domainVi}, thuật ngữ "${k0.en}" (${k0.ipa}) diễn đạt sắc thái nào chính xác nhất?`,
            en: `In the context of ${bp.domainEn}, what does "${k0.en}" (${k0.ipa}) most precisely denote?`,
          },
          options: [
            { vi: k0.vi, en: `${k0.en}: ${k0.vi}` },
            { vi: k2.vi, en: `${k2.en}: ${k2.vi}` },
            { vi: k5.vi, en: `${k5.en}: ${k5.vi}` },
          ],
          correctIndex: 0,
          explanation: {
            vi: `"${k0.en}" (${k0.ipa}) = ${k0.vi}. Ví dụ: ${k0.example}`,
            en: `"${k0.en}" (${k0.ipa}) means "${k0.vi}." Context: ${k0.example}`,
          },
        },
        {
          id: `w${bp.w}-lq2`,
          question: {
            vi: `Theo luận điểm phản biện trong đoạn nghe Ngày 2, điều gì là mấu chốt về ${bp.domainVi}?`,
            en: `According to the Day 2 rebuttal clip, what is the central nuance regarding ${bp.domainEn}?`,
          },
          options: [
            { vi: 'Chỉ cần dựa vào một yếu tố bề mặt duy nhất là đủ', en: 'Relying on a single surface-level assumption is sufficient' },
            { vi: bp.rebuttalVi, en: bp.rebuttalEn },
            { vi: 'Vấn đề này không còn tác động thực tế hiện nay', en: 'The issue no longer holds practical relevance today' },
          ],
          correctIndex: 1,
          explanation: {
            vi: `Đoạn nghe nhấn mạnh sắc thái cân bằng: ${bp.rebuttalVi}`,
            en: `The audio highlights the balanced C2 nuance: ${bp.rebuttalEn}`,
          },
        },
      ],
      speedDrill: [
        {
          promptEn: `How would you frame "${k0.en}" in one crisp C2 sentence on ${bp.domainEn}?`,
          promptVi: `Diễn đạt sắc nét "${k0.en}" (${k0.vi}) trong 1 câu C2 về ${bp.domainVi}.`,
          sampleAnswerEn: k0.example,
          sampleAnswerVi: k0.exampleVi,
          targetSeconds: 6,
        },
        {
          promptEn: `Give a concrete example showing "${k2.en}" in practice.`,
          promptVi: `Nêu ví dụ thực tế minh họa cho "${k2.en}" (${k2.vi}).`,
          sampleAnswerEn: k2.example,
          sampleAnswerVi: k2.exampleVi,
          targetSeconds: 6,
        },
        {
          promptEn: `Push back diplomatically against an oversimplified view of ${bp.domainEn}.`,
          promptVi: `Phản biện tinh tế một góc nhìn quá đơn giản hóa về ${bp.domainVi}.`,
          sampleAnswerEn: bp.rebuttalEn,
          sampleAnswerVi: bp.rebuttalVi,
          targetSeconds: 6,
        },
        {
          promptEn: `Synthesize how "${k4.en}" and "${k6.en}" shape real decisions.`,
          promptVi: `Tổng hợp cách "${k4.en}" và "${k6.en}" tác động đến quyết định thực tế.`,
          sampleAnswerEn: k4.example,
          sampleAnswerVi: k4.exampleVi,
          targetSeconds: 6,
        },
      ],
      rolePlay: {
        scenarioVi: `Bạn trao đổi chuyên sâu ở cấp độ C2 cùng ${bp.partner} về chủ đề ${bp.vi}.`,
        scenarioEn: `You engage in a near-native C2 exchange with ${bp.partner} on ${bp.en}.`,
        partnerName: bp.partner,
        learnerRole: bp.role,
        turns: [
          {
            speaker: 'partner',
            en: `We’re seeing intense debate around ${bp.domainEn}—how do you cut through the noise right now?`,
            vi: `Gần đây có rất nhiều tranh luận xoay quanh ${bp.domainVi}—bạn nhìn nhận đâu là cốt lõi thực sự lúc này?`,
          },
          {
            speaker: 'learner',
            en: bp.thesisEn,
            vi: bp.thesisVi,
            hintVi: `Mở khung bằng "${k0.en}" và luận điểm C2 sắc nét.`,
            hintEn: `Frame cleanly using "${k0.en}" and today’s C2 thesis.`,
          },
          {
            speaker: 'partner',
            en: `That’s compelling, though critics argue the short-term picture looks far simpler than that.`,
            vi: `Nghe rất thuyết phục, nhưng nhiều người phản biện rằng bức tranh ngắn hạn đơn giản hơn thế nhiều.`,
          },
          {
            speaker: 'learner',
            en: bp.rebuttalEn,
            vi: bp.rebuttalVi,
            hintVi: `Dùng cấu trúc nhượng bộ + phản biện cân bằng với "${k6.en}".`,
            hintEn: `Deliver a calibrated concession and counter-point.`,
          },
          {
            speaker: 'partner',
            en: `Fair point. If you had to leave decision-makers with one concrete takeaway on "${k3.en}", what would it be?`,
            vi: `Rất có lý. Nếu chỉ để lại một thông điệp cụ thể cho người ra quyết định về "${k3.en}", bạn sẽ chốt điều gì?`,
          },
          {
            speaker: 'learner',
            en: `${k3.example} Ultimately, combining ${k0.en} with disciplined follow-through turns insight into lasting advantage.`,
            vi: `${k3.exampleVi} Sau cùng, kết hợp "${k0.en}" với thực thi kỷ luật sẽ biến góc nhìn sắc bén thành lợi thế bền vững.`,
          },
        ],
      },
    });
  });
}
