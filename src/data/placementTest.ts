export type CefrBand = 'A0' | 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
export type PlacementSkill = 'listening' | 'grammar' | 'usage';

export interface PlacementQuestion {
  id: string;
  band: CefrBand;
  weekTag: { vi: string; en: string };
  skill: PlacementSkill;
  prompt: { vi: string; en: string };
  audioText?: string;
  audioRate?: number;
  options: { id: string; text: string; textEn?: string }[];
  correctOptionId: string;
  explanation: { vi: string; en: string };
}

export interface SkillBreakdownItem {
  skill: PlacementSkill;
  correct: number;
  total: number;
}

export interface BandBreakdownItem {
  band: CefrBand;
  correct: number;
  total: number;
  passed: boolean;
}

export interface PlacementResult {
  /** Normalized 0..12 score for cloud profile compatibility */
  score: number;
  /** Always 12 for legacy cloud score compatibility */
  total: number;
  /** Exact number of correct answers on the 16-question diagnostic */
  rawScore?: number;
  rawTotal?: number;
  skippedCount?: number;
  recommendedWeek: number;
  cefrBand: CefrBand;
  levelLabel: string;
  weekTitle: { vi: string; en: string };
  headline: { vi: string; en: string };
  advice: { vi: string; en: string };
  listeningNote?: { vi: string; en: string };
  recommendedLessonId: string;
  ctaLabel: { vi: string; en: string };
  skillBreakdown?: SkillBreakdownItem[];
  bandBreakdown?: BandBreakdownItem[];
}

export const UNSURE_OPTION_ID = '__unsure__';

export const CEFR_BAND_ORDER: CefrBand[] = ['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

export const PLACEMENT_QUESTIONS: PlacementQuestion[] = [
  // ===================== A0 (2 questions) =====================
  {
    id: 'p1',
    band: 'A0',
    weekTag: { vi: 'A0 · Nghe hiểu cơ bản', en: 'A0 · Basic Listening' },
    skill: 'listening',
    prompt: {
      vi: 'Nghe đoạn giới thiệu ngắn rồi chọn đáp án đúng: Linh chia sẻ những thông tin nào?',
      en: 'Listen to the short introduction: which details does Linh share?',
    },
    audioText: "Hi! I'm Linh. I live in Da Nang and I work at a bank.",
    audioRate: 0.92,
    options: [
      { id: 'a', text: 'Tên, nơi đang sống và chỗ làm việc', textEn: 'Her name, city, and workplace' },
      { id: 'b', text: 'Tên, độ tuổi và sở thích cuối tuần', textEn: 'Her name, age, and weekend hobby' },
      { id: 'c', text: 'Tên, nơi sinh sống và trường đại học', textEn: 'Her name, hometown, and university' },
      { id: 'd', text: 'Tên, số điện thoại và giờ đi làm', textEn: 'Her name, phone number, and work hours' },
    ],
    correctOptionId: 'a',
    explanation: {
      vi: 'Linh nói tên ("I\'m Linh"), nơi sống ("live in Da Nang") và nơi làm việc ("work at a bank").',
      en: 'Linh shares her name, city (Da Nang), and workplace (a bank).',
    },
  },
  {
    id: 'p2',
    band: 'A0',
    weekTag: { vi: 'A0 · Mẫu câu nền tảng', en: 'A0 · Core Sentence' },
    skill: 'grammar',
    prompt: {
      vi: 'Chọn câu đúng ngữ pháp để miêu tả có một cái bàn nhỏ và hai cái ghế trong phòng bạn:',
      en: 'Choose the grammatically accurate sentence to describe a small desk and two chairs in your room:',
    },
    options: [
      { id: 'a', text: 'In my room have a small desk and two chairs.' },
      { id: 'b', text: 'There are a small desk and two chair in my room.' },
      { id: 'c', text: 'There is a small desk and two chairs in my room.' },
      { id: 'd', text: 'My room has got a small desks and two chairs.' },
    ],
    correctOptionId: 'c',
    explanation: {
      vi: 'Cấu trúc "There is + danh từ số ít..." (a small desk) và số nhiều "two chairs" có âm /s/.',
      en: 'Use "There is" before a singular first noun ("a small desk") and plural "two chairs".',
    },
  },

  // ===================== A1 (2 questions) =====================
  {
    id: 'p3',
    band: 'A1',
    weekTag: { vi: 'A1 · Nghe giao tiếp hằng ngày', en: 'A1 · Everyday Listening' },
    skill: 'listening',
    prompt: {
      vi: 'Nghe lời gọi món ở quán cà phê: Người nói đặt đồ uống như thế nào?',
      en: 'Listen to the café order: what exactly does the speaker ask for?',
    },
    audioText: 'Excuse me, could I get an iced latte with oat milk and less sugar, please?',
    audioRate: 0.94,
    options: [
      { id: 'a', text: 'Một ly latte nóng với sữa đậu nành và không đường', textEn: 'A hot latte with soy milk and no sugar' },
      { id: 'b', text: 'Một ly latte đá với sữa yến mạch và ít đường', textEn: 'An iced latte with oat milk and less sugar' },
      { id: 'c', text: 'Một ly cà phê đen đá thêm sữa tươi và ít đá', textEn: 'An iced black coffee with fresh milk and less ice' },
      { id: 'd', text: 'Một ly trà sữa đá với sữa yến mạch và thêm đường', textEn: 'An iced milk tea with oat milk and extra sugar' },
    ],
    correctOptionId: 'b',
    explanation: {
      vi: 'Từ khóa: "iced latte" (latte đá), "oat milk" (sữa yến mạch), "less sugar" (ít đường).',
      en: 'Key details: iced latte, oat milk, and less sugar.',
    },
  },
  {
    id: 'p4',
    band: 'A1',
    weekTag: { vi: 'A1 · Kể chuyện quá khứ', en: 'A1 · Past Simple' },
    skill: 'grammar',
    prompt: {
      vi: 'Chọn câu đúng thì quá khứ để kể lại việc tối qua bạn ăn tối cùng bạn rồi về nhà sớm:',
      en: 'Choose the natural past-tense sentence to talk about having dinner with a friend and heading home early yesterday:',
    },
    options: [
      { id: 'a', text: 'Yesterday I have dinner with my friend and go home early.' },
      { id: 'b', text: 'Yesterday I was eat dinner with my friend and went home early.' },
      { id: 'c', text: 'Yesterday I eating dinner with my friend and came home early.' },
      { id: 'd', text: 'Yesterday I had dinner with my friend and went home early.' },
    ],
    correctOptionId: 'd',
    explanation: {
      vi: 'Quá khứ đơn của "have" là "had", của "go" là "went".',
      en: 'Simple past irregular verbs: have → had, go → went.',
    },
  },

  // ===================== A2 (2 questions) =====================
  {
    id: 'p5',
    band: 'A2',
    weekTag: { vi: 'A2 · Nghe thông tin thực tế', en: 'A2 · Practical Listening' },
    skill: 'listening',
    prompt: {
      vi: 'Nghe tin nhắn thoại sau: Hai người hẹn gặp lúc 6:15 ở máy bán vé để làm gì?',
      en: 'Listen to the voice message: why are they meeting by the ticket machine at 6:15?',
    },
    audioText:
      "Hey, the train leaves at six thirty, so let's meet by the ticket machine at six fifteen to grab coffee first.",
    audioRate: 0.96,
    options: [
      { id: 'a', text: 'Vì chuyến tàu bị dời sang 6:30 nên họ đổi vé sớm', textEn: 'Because the train was delayed to 6:30 so they can change tickets' },
      { id: 'b', text: 'Vì máy bán vé đóng cửa lúc 6:15 trước giờ tàu chạy', textEn: 'Because the ticket machine closes at 6:15 before departure' },
      { id: 'c', text: 'Vì tàu chạy lúc 6:30 nên gặp sớm để mua cà phê trước', textEn: 'Because the train leaves at 6:30 and they want to grab coffee first' },
      { id: 'd', text: 'Vì họ cần mua vé khứ hồi cho chuyến tàu sáng hôm sau', textEn: 'Because they need to buy round-trip tickets for tomorrow morning' },
    ],
    correctOptionId: 'c',
    explanation: {
      vi: 'Tàu khởi hành lúc 6:30 ("leaves at six thirty") nên hẹn lúc 6:15 để mua cà phê trước ("grab coffee first").',
      en: 'The train leaves at 6:30, so they meet at 6:15 to grab coffee beforehand.',
    },
  },
  {
    id: 'p6',
    band: 'A2',
    weekTag: { vi: 'A2 · Kinh nghiệm & So sánh', en: 'A2 · Present Perfect & Comparisons' },
    skill: 'grammar',
    prompt: {
      vi: 'Chọn câu diễn đạt tự nhiên nhất khi nói bạn đã làm ở đây 3 năm và công việc này thú vị hơn việc cũ nhiều:',
      en: 'Choose the most natural sentence about working at a place for three years and comparing it with a previous job:',
    },
    options: [
      { id: 'a', text: 'I work here since three years, and this job is more interesting than my old one.' },
      { id: 'b', text: "I've worked here for three years, and this job is much more interesting than my old one." },
      { id: 'c', text: 'I am working here for three years, and this job is very interesting than my old one.' },
      { id: 'd', text: "I've worked here since three years, and this job is far more interesting as my old one." },
    ],
    correctOptionId: 'b',
    explanation: {
      vi: 'Dùng hiện tại hoàn thành với khoảng thời gian ("have worked ... for three years") và so sánh nhấn mạnh ("much more interesting than").',
      en: 'Use present perfect + "for + duration" and "much more ... than" for comparisons.',
    },
  },

  // ===================== B1 (3 questions) =====================
  {
    id: 'p7',
    band: 'B1',
    weekTag: { vi: 'B1 · Nghe trao đổi công việc', en: 'B1 · Workplace Listening' },
    skill: 'listening',
    prompt: {
      vi: 'Nghe đồng nghiệp cập nhật tiến độ: Điều gì xảy ra với buổi họp đánh giá khách hàng?',
      en: 'Listen to your colleague’s update: what happened to the client review meeting?',
    },
    audioText:
      'We had to push the client review to Thursday afternoon because the design team is still finalizing the prototype, though the copy is already approved.',
    audioRate: 0.98,
    options: [
      { id: 'a', text: 'Họp bị hủy sang tuần sau vì phần nội dung chữ chưa được duyệt', textEn: 'It was canceled until next week because the written copy is unapproved' },
      { id: 'b', text: 'Họp dời sang sáng thứ Năm theo yêu cầu gấp từ phía khách hàng', textEn: 'It was moved to Thursday morning at the client’s urgent request' },
      { id: 'c', text: 'Họp giữ nguyên lịch nhưng bỏ phần trình bày bản mẫu thiết kế', textEn: 'It stays on schedule, but the prototype walkthrough was removed' },
      { id: 'd', text: 'Họp dời sang chiều thứ Năm vì nhóm thiết kế đang hoàn thiện bản mẫu', textEn: 'It was pushed to Thursday afternoon while the design team finishes the prototype' },
    ],
    correctOptionId: 'd',
    explanation: {
      vi: '"Push ... to Thursday afternoon" = dời sang chiều thứ Năm; lý do là "design team is still finalizing the prototype" (còn phần chữ/copy đã duyệt rồi).',
      en: '"Push to Thursday afternoon" means reschedule; the prototype is still being finalized while the copy is approved.',
    },
  },
  {
    id: 'p8',
    band: 'B1',
    weekTag: { vi: 'B1 · Giả định & Góp ý lịch sự', en: 'B1 · Second Conditional' },
    skill: 'grammar',
    prompt: {
      vi: 'Trong buổi họp nhóm, chọn câu góp ý giả định chuẩn ngữ pháp nhất:',
      en: 'Choose the sentence that accurately uses a polite hypothetical conditional in a team meeting:',
    },
    options: [
      { id: 'a', text: 'If we had one more week, we could test it more thoroughly before launch.' },
      { id: 'b', text: 'If we have one more week, we could tested it more thoroughly before launch.' },
      { id: 'c', text: 'If we would have one more week, we could test it more thorough before launch.' },
      { id: 'd', text: 'If we had one more week, we will be testing it more thoroughly before launch.' },
    ],
    correctOptionId: 'a',
    explanation: {
      vi: 'Câu điều kiện loại 2 diễn đạt giả định lịch sự: "If + quá khứ đơn (had), S + could + V nguyên thể (test)" cùng trạng từ "thoroughly".',
      en: 'Second conditional: "If + past simple (had), ... could + base verb (test)" paired with the adverb "thoroughly".',
    },
  },
  {
    id: 'p9',
    band: 'B1',
    weekTag: { vi: 'B1 · Phản xạ giao tiếp tự nhiên', en: 'B1 · Everyday Phrasal Usage' },
    skill: 'usage',
    prompt: {
      vi: 'Đồng nghiệp hỏi: “Did you manage to reach the supplier?” — Câu nào diễn đạt tự nhiên rằng bạn gọi hai lần nhưng chưa kết nối được?',
      en: 'A colleague asks: “Did you manage to reach the supplier?” Which reply naturally means you called twice but couldn’t connect?',
    },
    options: [
      { id: 'a', text: "I tried twice, but I couldn't get across, so I left a message." },
      { id: 'b', text: "I tried twice, but I couldn't get over, so I left a message." },
      { id: 'c', text: "I tried twice, but I couldn't get through, so I left a message." },
      { id: 'd', text: "I tried twice, but I couldn't get by, so I left a message." },
    ],
    correctOptionId: 'c',
    explanation: {
      vi: '"Get through (to someone)" = kết nối được qua điện thoại; "get across" = truyền đạt ý; "get over" = vượt qua; "get by" = xoay xở đủ sống.',
      en: '"Get through" means connect by phone; "get across" means communicate an idea; "get over" means recover; "get by" means manage.',
    },
  },

  // ===================== B2 (3 questions) =====================
  {
    id: 'p10',
    band: 'B2',
    weekTag: { vi: 'B2 · Nghe phân tích & Thái độ người nói', en: 'B2 · Nuanced Listening' },
    skill: 'listening',
    prompt: {
      vi: 'Nghe quản lý nhận xét về chiến dịch mới: Quan điểm thật sự của người nói là gì?',
      en: 'Listen to the manager’s assessment: what is the speaker’s actual position?',
    },
    audioText:
      'On paper, the campaign doubled sign-ups, which looks impressive. Still, until we see whether those users stick around past day thirty, I am reluctant to scale the ad spend.',
    audioRate: 1.0,
    options: [
      { id: 'a', text: 'Rất tin tưởng vào kết quả hiện tại và muốn tăng ngân sách quảng cáo ngay', textEn: 'Confident in the current numbers and ready to scale ad spend right away' },
      { id: 'b', text: 'Ghi nhận lượt đăng ký tăng nhưng muốn chờ xem giữ chân sau 30 ngày mới tăng chi', textEn: 'Acknowledges sign-up growth, yet wants 30-day retention data before scaling spend' },
      { id: 'c', text: 'Nghi ngờ số liệu đăng ký bị sai lệch nên đề nghị tạm dừng toàn bộ chiến dịch', textEn: 'Suspects sign-up numbers were miscounted and wants to pause the campaign' },
      { id: 'd', text: 'Hài lòng với tỷ lệ giữ chân sau 30 ngày nhưng muốn cắt giảm nhóm quảng cáo', textEn: 'Satisfied with 30-day retention, but wants to shrink the advertising team' },
    ],
    correctOptionId: 'b',
    explanation: {
      vi: '"On paper... Still, until we see whether those users stick around past day thirty, I am reluctant to scale..." — thận trọng chờ dữ liệu giữ chân người dùng.',
      en: 'The speaker acknowledges sign-up growth but wants 30-day retention proof before scaling spend.',
    },
  },
  {
    id: 'p11',
    band: 'B2',
    weekTag: { vi: 'B2 · Lập luận & Phản biện chuyên nghiệp', en: 'B2 · Professional Counterargument' },
    skill: 'usage',
    prompt: {
      vi: 'Khi cần phản biện một đề xuất một cách khách quan, tôn trọng và đúng chuẩn ngữ pháp B2, câu nào tốt nhất?',
      en: 'Which sentence delivers a diplomatic, grammatically solid B2 counterargument?',
    },
    options: [
      { id: 'a', text: 'Although the proposal has clear upside, but we still need concrete data to back up the timeline.' },
      { id: 'b', text: 'Despite the proposal has clear upside, we need concrete data to substantiate the timeline first.' },
      { id: 'c', text: 'Even though the proposal has clear upside, however we cannot commit without concrete timeline data.' },
      { id: 'd', text: 'While the proposal has clear upside, we need concrete data to substantiate the timeline before committing.' },
    ],
    correctOptionId: 'd',
    explanation: {
      vi: 'Tránh lỗi nối kép "Although... but" (A), "Even though... however" (C), và "Despite + mệnh đề" (B). Cấu trúc "While + mệnh đề, mệnh đề chính" ở D hoàn toàn chuẩn xác.',
      en: 'Avoid double conjunctions ("Although... but", "Even though... however") and "Despite + clause". Option D uses clean balanced concession.',
    },
  },
  {
    id: 'p12',
    band: 'B2',
    weekTag: { vi: 'B2 · Kết hợp từ (Collocation)', en: 'B2 · Collocations' },
    skill: 'usage',
    prompt: {
      vi: 'Chọn động từ kết hợp tự nhiên nhất: “The new policy is designed to _______ the gap between rural and urban schools.”',
      en: 'Choose the most natural collocation: “The new policy is designed to _______ the gap between rural and urban schools.”',
    },
    options: [
      { id: 'a', text: 'bridge' },
      { id: 'b', text: 'mend' },
      { id: 'c', text: 'heal' },
      { id: 'd', text: 'link' },
    ],
    correctOptionId: 'a',
    explanation: {
      vi: 'Cụm từ cố định chuẩn bản xứ là "bridge the gap" (thu hẹp / nối liền khoảng cách giữa hai nhóm).',
      en: '"Bridge the gap" is the standard idiomatic collocation for narrowing a divide.',
    },
  },

  // ===================== C1 (2 questions) =====================
  {
    id: 'p13',
    band: 'C1',
    weekTag: { vi: 'C1 · Nghe suy luận hàm ý', en: 'C1 · Listening for Implication' },
    skill: 'listening',
    prompt: {
      vi: 'Nghe đoạn trao đổi sau và suy luận hàm ý: Người nói thực chất đang khuyên đồng nghiệp làm gì?',
      en: 'Listen and infer the speaker’s real advice to their colleague:',
    },
    audioText:
      'Had we flagged the compliance bottleneck in Q1, we would not be scrambling now — so before you pitch the expansion tomorrow, make sure Legal has signed off in writing.',
    audioRate: 1.0,
    options: [
      { id: 'a', text: 'Hoãn buổi thuyết trình mở rộng ngày mai để kiểm tra lại báo cáo tuân thủ Q1', textEn: 'Postpone tomorrow’s expansion pitch to redo the Q1 compliance report' },
      { id: 'b', text: 'Lấy xác nhận bằng văn bản từ Pháp chế trước khi trình bày để tránh lặp sự cố', textEn: 'Get written sign-off from Legal before pitching so the same scramble does not repeat' },
      { id: 'c', text: 'Trình bày phương án mở rộng trước rồi gửi Pháp chế rà soát sau khi chốt', textEn: 'Pitch the expansion first and ask Legal to review it after leadership approves' },
      { id: 'd', text: 'Yêu cầu bộ phận Pháp chế trực tiếp đứng ra trình bày kế hoạch mở rộng', textEn: 'Ask the Legal team to lead tomorrow’s expansion presentation instead' },
    ],
    correctOptionId: 'b',
    explanation: {
      vi: 'Đảo ngữ câu điều kiện hỗn hợp "Had we flagged..., we would not be scrambling now" rút kinh nghiệm: cần "signed off in writing" từ Legal trước buổi pitch.',
      en: 'Inverted mixed conditional lessons-learned: obtain written Legal sign-off before pitching tomorrow.',
    },
  },
  {
    id: 'p14',
    band: 'C1',
    weekTag: { vi: 'C1 · Đảo ngữ & Cấu trúc học thuật', en: 'C1 · Inversion & Cohesion' },
    skill: 'grammar',
    prompt: {
      vi: 'Chọn câu đúng ngữ pháp nâng cao với cấu trúc đảo ngữ phủ định đầu câu:',
      en: 'Choose the grammatically accurate sentence using fronted negative inversion:',
    },
    options: [
      { id: 'a', text: 'Not only the platform reduced onboarding time, but it also cut support tickets in half.' },
      { id: 'b', text: 'Not only did the platform reduced onboarding time, but it also cut support tickets in half.' },
      { id: 'c', text: 'Not only did the platform reduce onboarding time, but it also cut support tickets in half.' },
      { id: 'd', text: 'Not only has the platform reduce onboarding time, but it also cut support tickets in half.' },
    ],
    correctOptionId: 'c',
    explanation: {
      vi: 'Sau "Not only" đầu câu phải đảo trợ động từ lên trước chủ ngữ + động từ nguyên mẫu: "Not only did the platform reduce..., but it also...".',
      en: 'Fronted "Not only" requires auxiliary inversion + base verb: "Not only did the platform reduce...".',
    },
  },

  // ===================== C2 (2 questions) =====================
  {
    id: 'p15',
    band: 'C2',
    weekTag: { vi: 'C2 · Sắc thái ngôn ngữ & Hàm ý tinh tế', en: 'C2 · Subtle Register & Precision' },
    skill: 'usage',
    prompt: {
      vi: 'Chọn từ khớp sắc thái nhất: “Her critique was _______ — incisive enough to expose the flaw, yet measured enough to keep the team aligned.”',
      en: 'Choose the most precise C2 lexical fit: “Her critique was _______ — incisive enough to expose the flaw, yet measured enough to keep the team aligned.”',
    },
    options: [
      { id: 'a', text: 'judicious' },
      { id: 'b', text: 'scathing' },
      { id: 'c', text: 'flippant' },
      { id: 'd', text: 'capricious' },
    ],
    correctOptionId: 'a',
    explanation: {
      vi: '"Judicious" = sắc sảo nhưng chừng mực, sáng suốt — khớp với "incisive yet measured". "Scathing" quá gay gắt, "flippant" thiếu nghiêm túc, "capricious" thất thường.',
      en: '"Judicious" captures sharp judgment paired with restraint; "scathing" is harsh, "flippant" dismissive, "capricious" erratic.',
    },
  },
  {
    id: 'p16',
    band: 'C2',
    weekTag: { vi: 'C2 · Cấu trúc giả định & Điều kiện tinh tế', en: 'C2 · Refined Subjunctive & Syntax' },
    skill: 'grammar',
    prompt: {
      vi: 'Trong biên bản đề xuất cấp cao, câu nào dùng thức giả định (mandative subjunctive) và cấu trúc chuẩn C2 nhất?',
      en: 'Which sentence uses the formal mandative subjunctive and phrasing with C2 accuracy?',
    },
    options: [
      { id: 'a', text: 'The board insisted that the audit is completed prior to any further disbursement of funds.' },
      { id: 'b', text: 'The board insisted that the audit would be completed prior to any further disbursement.' },
      { id: 'c', text: 'The board insisted the audit being completed prior to any further disbursement of funds.' },
      { id: 'd', text: 'The board insisted that the audit be completed prior to any further disbursement of funds.' },
    ],
    correctOptionId: 'd',
    explanation: {
      vi: 'Thức giả định trang trọng sau "insisted that": chủ ngữ + động từ nguyên mẫu không "to" ("that the audit be completed").',
      en: 'Formal mandative subjunctive after "insisted that" uses bare infinitive "be completed".',
    },
  },
];

interface PlacementProfileDef {
  recommendedWeek: number;
  cefrBand: CefrBand;
  levelLabel: string;
  weekTitle: { vi: string; en: string };
  headline: { vi: string; en: string };
  advice: { vi: string; en: string };
  recommendedLessonId: string;
  ctaLabel: { vi: string; en: string };
}

const PLACEMENT_PROFILES: Record<number, PlacementProfileDef> = {
  1: {
    recommendedWeek: 1,
    cefrBand: 'A0',
    levelLabel: 'Level A0',
    weekTitle: {
      vi: 'Tuần 1 · Chào hỏi & Tự giới thiệu',
      en: 'Week 1 · Greetings & Self-Introduction',
    },
    headline: {
      vi: 'Điểm xuất phát phù hợp nhất: Tuần 1 (A0)',
      en: 'Best starting point: Week 1 (A0)',
    },
    advice: {
      vi: 'Bạn đang ở điểm bắt đầu rất lý tưởng để xây nền từ con số 0. Đi chậm rãi từ Tuần 1 sẽ giúp bạn làm quen cách nghe, âm cuối và tự giới thiệu thật tự tin.',
      en: 'You are in a great spot to build a solid foundation from zero. Start calmly with Week 1 to master greetings, ending sounds, and self-introductions.',
    },
    recommendedLessonId: 'a0-w1-d1',
    ctaLabel: { vi: 'Bắt đầu ngay Tuần 1 · Ngày 1', en: 'Start Week 1 · Day 1 Now' },
  },
  4: {
    recommendedWeek: 4,
    cefrBand: 'A0',
    levelLabel: 'Level A0',
    weekTitle: {
      vi: 'Tuần 4 · Nhu cầu, Mua sắm & Giá cả',
      en: 'Week 4 · Needs, Shopping & Prices',
    },
    headline: {
      vi: 'Lộ trình gợi ý: Bắt đầu từ Tuần 4 (A0)',
      en: 'Recommended start: Week 4 (A0)',
    },
    advice: {
      vi: 'Bạn đã nghe hiểu được lời chào hỏi cơ bản. Bắt đầu từ Tuần 4 giúp bạn củng cố mẫu câu sinh hoạt, mua sắm và hỏi đáp tự nhiên mà không bị quá chậm.',
      en: 'You already handle basic greetings. Starting at Week 4 builds shopping, pricing, and daily needs without repeating basics.',
    },
    recommendedLessonId: 'a0-w4-d1',
    ctaLabel: { vi: 'Bắt đầu ngay Tuần 4 · Ngày 1', en: 'Start Week 4 · Day 1 Now' },
  },
  8: {
    recommendedWeek: 8,
    cefrBand: 'A0',
    levelLabel: 'Level A0',
    weekTitle: {
      vi: 'Tuần 8 · Công việc & Giao tiếp văn phòng',
      en: 'Week 8 · Work & Office Communication',
    },
    headline: {
      vi: 'Lộ trình gợi ý: Bắt đầu từ Tuần 8 (A0)',
      en: 'Recommended start: Week 8 (A0)',
    },
    advice: {
      vi: 'Nền tảng A0 ban đầu của bạn đã ổn! Vào thẳng Tuần 8 để hoàn thiện phản xạ giao tiếp cơ bản, chuẩn bị chắc chắn trước khi bước sang chặng A1.',
      en: 'Your early A0 foundation is solid! Start at Week 8 to lock in workplace basics before stepping up to A1.',
    },
    recommendedLessonId: 'a0-w8-d1',
    ctaLabel: { vi: 'Bắt đầu ngay Tuần 8 · Ngày 1', en: 'Start Week 8 · Day 1 Now' },
  },
  13: {
    recommendedWeek: 13,
    cefrBand: 'A1',
    levelLabel: 'Level A1 Daily',
    weekTitle: {
      vi: 'Tuần 13 · Gia đình & Bạn bè (Nghe–Nói A1)',
      en: 'Week 13 · Family & Friends (A1 Listening)',
    },
    headline: {
      vi: 'Rất tốt! Bạn vào thẳng Tuần 13 (A1 Daily)',
      en: 'Great job! Jump straight into Week 13 (A1 Daily)',
    },
    advice: {
      vi: 'Nền tảng A0 của bạn đã vững, không cần học lại từ Tuần 1. Vào thẳng Tuần 13 để luyện nghe không nhìn chữ và nói liền mạch về đời sống hằng ngày.',
      en: 'Your A0 foundation is solid — jump straight into Week 13 to sharpen blind listening and 1-minute unscripted speaking.',
    },
    recommendedLessonId: 'a1-w13-d1',
    ctaLabel: { vi: 'Bắt đầu ngay Tuần 13 · Ngày 1', en: 'Start Week 13 · Day 1 Now' },
  },
  37: {
    recommendedWeek: 37,
    cefrBand: 'A2',
    levelLabel: 'Level A1→A2',
    weekTitle: {
      vi: 'Tuần 37 · Thói quen & Mức độ thường xuyên (A1→A2)',
      en: 'Week 37 · Adverbs of Frequency & Routines (A1→A2)',
    },
    headline: {
      vi: 'Tuyệt vời! Bạn vào thẳng Chặng 2 · Tuần 37 (A1→A2)',
      en: 'Awesome! Start Stage 2 · Week 37 (A1→A2)',
    },
    advice: {
      vi: 'Bạn đã nắm chắc nền tảng A0–A1! Chặng A1→A2 (Tuần 37–86) sẽ giúp bạn kể chuyện tự nhiên, dùng thì linh hoạt và nói hội thoại 2–3 phút mượt mà.',
      en: 'Your A0–A1 foundation is solid! Stage 2 (Weeks 37–86) upgrades you to fluent 2–3 minute dialogues and independent workplace English.',
    },
    recommendedLessonId: 'a2-w37-d1',
    ctaLabel: { vi: 'Bắt đầu ngay Tuần 37 · Ngày 1', en: 'Start Week 37 · Day 1 Now' },
  },
  87: {
    recommendedWeek: 87,
    cefrBand: 'B1',
    levelLabel: 'Level A2→B1',
    weekTitle: {
      vi: 'Tuần 87 · Cân bằng công việc & Thói quen hiện đại (A2→B1)',
      en: 'Week 87 · Work-Life Balance & Modern Habits (A2→B1)',
    },
    headline: {
      vi: 'Rất chắc tay! Bạn vào thẳng Chặng 3 · Tuần 87 (A2→B1)',
      en: 'Strong foundation! Jump into Stage 3 · Week 87 (A2→B1)',
    },
    advice: {
      vi: 'Bạn đã làm chủ giao tiếp A2. Chặng A2→B1 (Tuần 87–176) giúp bạn trình bày quan điểm rõ ràng, họp nhóm bằng tiếng Anh và xử lý tình huống phát sinh tự nhiên.',
      en: 'You handle A2 English comfortably. Stage 3 (Weeks 87–176) builds clear opinions, team meetings, and spontaneous problem-solving.',
    },
    recommendedLessonId: 'b1-w87-d1',
    ctaLabel: { vi: 'Bắt đầu ngay Tuần 87 · Ngày 1', en: 'Start Week 87 · Day 1 Now' },
  },
  177: {
    recommendedWeek: 177,
    cefrBand: 'B2',
    levelLabel: 'Level B1→B2',
    weekTitle: {
      vi: 'Tuần 177 · Lập luận chặt chẽ: Claim, Evidence & Reasoning (B1→B2)',
      en: 'Week 177 · Building a Logical Argument (B1→B2)',
    },
    headline: {
      vi: 'Ấn tượng! Bạn sẵn sàng vào Chặng 4 · Tuần 177 (B1→B2)',
      en: 'Impressive! Start Stage 4 · Week 177 (B1→B2)',
    },
    advice: {
      vi: 'Nền tảng B1 của bạn đã rất vững! Bắt đầu từ Tuần 177 để luyện lập luận thuyết phục, thuyết trình công việc và phản biện sắc bén ở chuẩn B2.',
      en: 'Your B1 fluency is strong! Start at Week 177 to master persuasive argumentation, presentations, and nuanced B2 discussions.',
    },
    recommendedLessonId: 'b2-w177-d1',
    ctaLabel: { vi: 'Bắt đầu ngay Tuần 177 · Ngày 1', en: 'Start Week 177 · Day 1 Now' },
  },
  287: {
    recommendedWeek: 287,
    cefrBand: 'C1',
    levelLabel: 'Level B2→C1',
    weekTitle: {
      vi: 'Tuần 287 · Tư duy chiến lược & Diễn đạt sắc thái cao cấp (B2→C1)',
      en: 'Week 287 · Executive Framing & Nuanced Expression (B2→C1)',
    },
    headline: {
      vi: 'Xuất sắc! Bạn sẵn sàng vào Chặng 5 · Tuần 287 (B2→C1)',
      en: 'Excellent! Start Stage 5 · Week 287 (B2→C1)',
    },
    advice: {
      vi: 'Bạn đã đạt độ vững chắc ở mức B2 cả nghe hiểu lẫn cấu trúc. Chặng B2→C1 (Tuần 287–421) giúp bạn nói có chiều sâu, dùng sắc thái tinh tế, đảo ngữ và điều hành cuộc họp quốc tế.',
      en: 'You demonstrated solid B2 control across listening and structure. Stage 5 (Weeks 287–421) refines executive nuance, implication, and academic/professional precision.',
    },
    recommendedLessonId: 'c1-w287-d1',
    ctaLabel: { vi: 'Bắt đầu ngay Tuần 287 · Ngày 1', en: 'Start Week 287 · Day 1 Now' },
  },
  422: {
    recommendedWeek: 422,
    cefrBand: 'C2',
    levelLabel: 'Level C1→C2',
    weekTitle: {
      vi: 'Tuần 422 · Ngôn ngữ bản xứ & Tu từ tinh tế (C1→C2)',
      en: 'Week 422 · Near-Native Rhetoric & Precision (C1→C2)',
    },
    headline: {
      vi: 'Đẳng cấp! Bạn vào thẳng Chặng 6 · Tuần 422 (C1→C2)',
      en: 'Outstanding! Enter Stage 6 · Week 422 (C1→C2)',
    },
    advice: {
      vi: 'Bạn đã vượt qua chuẩn C1 rất thuyết phục! Chặng C1→C2 (Tuần 422–596) giúp bạn trau chuốt độ chính xác ngôn từ, sắc thái văn hóa và phản xạ diễn thuyết ngang tầm bản xứ.',
      en: 'You cleared C1 with confidence! Stage 6 (Weeks 422–596) sharpens near-native register, cultural subtlety, and high-stakes persuasion.',
    },
    recommendedLessonId: 'c2-w422-d1',
    ctaLabel: { vi: 'Bắt đầu ngay Tuần 422 · Ngày 1', en: 'Start Week 422 · Day 1 Now' },
  },
};

function profileForWeek(week: number): PlacementProfileDef {
  if (week >= 422) return PLACEMENT_PROFILES[422];
  if (week >= 287) return PLACEMENT_PROFILES[287];
  if (week >= 177) return PLACEMENT_PROFILES[177];
  if (week >= 87) return PLACEMENT_PROFILES[87];
  if (week >= 37) return PLACEMENT_PROFILES[37];
  if (week >= 13) return PLACEMENT_PROFILES[13];
  if (week >= 8) return PLACEMENT_PROFILES[8];
  if (week >= 4) return PLACEMENT_PROFILES[4];
  return PLACEMENT_PROFILES[1];
}

/**
 * Band-mastery diagnostic evaluator for the 16-question CEFR Placement Test.
 * Eliminates random guessing inflation and prevents placing learners above
 * their actual listening comprehension ceiling.
 */
export function evaluatePlacementAnswers(answers: Record<string, string>): PlacementResult {
  const rawTotal = PLACEMENT_QUESTIONS.length;
  let rawScore = 0;
  let skippedCount = 0;

  const skillTotals: Record<PlacementSkill, { correct: number; total: number }> = {
    listening: { correct: 0, total: 0 },
    grammar: { correct: 0, total: 0 },
    usage: { correct: 0, total: 0 },
  };

  const bandTotals: Record<CefrBand, { correct: number; total: number }> = {
    A0: { correct: 0, total: 0 },
    A1: { correct: 0, total: 0 },
    A2: { correct: 0, total: 0 },
    B1: { correct: 0, total: 0 },
    B2: { correct: 0, total: 0 },
    C1: { correct: 0, total: 0 },
    C2: { correct: 0, total: 0 },
  };

  for (const q of PLACEMENT_QUESTIONS) {
    const picked = answers[q.id];
    skillTotals[q.skill].total += 1;
    bandTotals[q.band].total += 1;

    if (!picked || picked === UNSURE_OPTION_ID) {
      skippedCount += 1;
      continue;
    }

    if (picked === q.correctOptionId) {
      rawScore += 1;
      skillTotals[q.skill].correct += 1;
      bandTotals[q.band].correct += 1;
    }
  }

  // Band mastery: a band is "cleared" at >= 66% (i.e. 2/2 or >= 2/3)
  // Soft pass (1/2) allows advancing if the learner also shows mastery on the next band.
  const isStrongPass = (b: CefrBand) => {
    const { correct, total } = bandTotals[b];
    if (total <= 2) return correct === total;
    return correct >= 2;
  };
  const isHalfPass = (b: CefrBand) => {
    const { correct, total } = bandTotals[b];
    return total > 0 && correct / total >= 0.5;
  };

  const bandBreakdown: BandBreakdownItem[] = CEFR_BAND_ORDER.map((band) => ({
    band,
    correct: bandTotals[band].correct,
    total: bandTotals[band].total,
    passed: isStrongPass(band),
  }));

  // Walk upward from A0 to C2 to find the learner's real mastered ceiling band.
  let recommendedWeek = 1;

  const a0 = bandTotals.A0.correct; // /2
  const a1 = bandTotals.A1.correct; // /2
  const a2 = bandTotals.A2.correct; // /2
  const b1 = bandTotals.B1.correct; // /3
  const b2 = bandTotals.B2.correct; // /3
  const c1 = bandTotals.C1.correct; // /2
  const c2 = bandTotals.C2.correct; // /2

  if (a0 === 0 && a1 === 0) {
    recommendedWeek = 1;
  } else if (a0 === 1 && a1 === 0) {
    recommendedWeek = 4;
  } else if (a0 <= 1 && a1 <= 1 && a2 === 0) {
    recommendedWeek = 8;
  } else {
    // Learner has passed basic A0 foundation -> enter A1 (Week 13) by default
    recommendedWeek = 13;

    // Clear A1 -> enter Stage 2 (A1->A2, Week 37)
    const clearedA1 = (a0 + a1 >= 3) || (a1 === 2 && a2 >= 1);
    if (clearedA1) {
      recommendedWeek = 37;

      // Clear A2 -> enter Stage 3 (A2->B1, Week 87)
      const clearedA2 = a2 === 2 || (a2 >= 1 && b1 >= 2);
      if (clearedA2) {
        recommendedWeek = 87;

        // Clear B1 -> enter Stage 4 (B1->B2, Week 177)
        const clearedB1 = b1 >= 2 && (a2 + b1 >= 4);
        if (clearedB1) {
          recommendedWeek = 177;

          // Clear B2 -> enter Stage 5 (B2->C1, Week 287)
          const clearedB2 = b2 >= 2 && (b1 + b2 >= 5);
          if (clearedB2) {
            recommendedWeek = 287;

            // Clear C1 -> enter Stage 6 (C1->C2, Week 422)
            const clearedC1 = c1 === 2 || (c1 >= 1 && c2 >= 1 && b2 === 3);
            if (clearedC1) {
              recommendedWeek = 422;
            }
          }
        }
      }
    }
  }

  // Listening Guardrail: If learner scores very low on Listening compared to Grammar/Usage,
  // cap placement by 1 stage so audio speed & blind listening stay comfortable and motivating.
  let listeningNote: { vi: string; en: string } | undefined;
  const listeningRatio =
    skillTotals.listening.total > 0
      ? skillTotals.listening.correct / skillTotals.listening.total
      : 1;
  const readingGrammarCorrect = skillTotals.grammar.correct + skillTotals.usage.correct;
  const readingGrammarTotal = skillTotals.grammar.total + skillTotals.usage.total;
  const readingGrammarRatio =
    readingGrammarTotal > 0 ? readingGrammarCorrect / readingGrammarTotal : 0;

  if (recommendedWeek >= 87 && listeningRatio < 0.45 && readingGrammarRatio >= 0.6) {
    const stepBackMap: Record<number, number> = {
      422: 287,
      287: 177,
      177: 87,
      87: 37,
    };
    recommendedWeek = stepBackMap[recommendedWeek] ?? recommendedWeek;
    listeningNote = {
      vi: 'Ngữ pháp & từ vựng đọc hiểu của bạn khá tốt, nhưng phần Nghe tự nhiên còn cần rèn thêm. Hệ thống lùi nhẹ 1 chặng để bạn luyện nghe–nói thật vững mà không bị ngợp tốc độ.',
      en: 'Your grammar and reading are strong, while natural-speed listening needs a bit more practice. We stepped back one stage so your listening & speaking stay balanced.',
    };
  } else if (listeningRatio >= 0.8 && readingGrammarRatio < 0.5 && recommendedWeek >= 13) {
    listeningNote = {
      vi: 'Khả năng nghe bắt ý của bạn rất nhạy! Bắt đầu từ tuần gợi ý này sẽ giúp bạn củng cố thêm mẫu câu và ngữ pháp chuẩn khi nói dài.',
      en: 'Your listening ear is sharp! Starting here will quickly tighten your grammar and sentence accuracy when speaking.',
    };
  }

  // Mark bands below placed stage cleanly for the visual ladder
  const bandThresholdWeek: Record<CefrBand, number> = {
    A0: 13,
    A1: 37,
    A2: 87,
    B1: 177,
    B2: 287,
    C1: 422,
    C2: 597,
  };
  const enrichedBands = bandBreakdown.map((item) => ({
    ...item,
    passed: item.passed || (isHalfPass(item.band) && recommendedWeek >= bandThresholdWeek[item.band]),
  }));

  const normalizedCloudScore = Math.max(0, Math.min(12, Math.round((rawScore / rawTotal) * 12)));
  const profile = profileForWeek(recommendedWeek);

  return {
    ...profile,
    score: normalizedCloudScore,
    total: 12,
    rawScore,
    rawTotal,
    skippedCount,
    listeningNote,
    skillBreakdown: [
      { skill: 'listening', ...skillTotals.listening },
      { skill: 'grammar', ...skillTotals.grammar },
      { skill: 'usage', ...skillTotals.usage },
    ],
    bandBreakdown: enrichedBands,
  };
}

/**
 * Restores a PlacementResult from cloud/localStorage (compatible with both legacy 0..12
 * score and explicit recommendedWeek 1..596).
 */
export function evaluatePlacement(score: number, recommendedWeekOverride?: number | null): PlacementResult {
  const safeScore = Math.max(0, Math.min(12, Math.round(score)));

  if (typeof recommendedWeekOverride === 'number' && recommendedWeekOverride >= 1) {
    const profile = profileForWeek(recommendedWeekOverride);
    return {
      ...profile,
      score: safeScore,
      total: 12,
    };
  }

  let week = 1;
  if (safeScore <= 1) week = 1;
  else if (safeScore <= 3) week = 4;
  else if (safeScore <= 5) week = 8;
  else if (safeScore <= 7) week = 13;
  else if (safeScore <= 8) week = 37;
  else if (safeScore <= 9) week = 87;
  else if (safeScore <= 10) week = 177;
  else if (safeScore === 11) week = 287;
  else week = 422;

  return {
    ...profileForWeek(week),
    score: safeScore,
    total: 12,
  };
}
