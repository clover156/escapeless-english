export interface PlacementQuestion {
  id: string;
  weekTag: { vi: string; en: string };
  skill: 'listening' | 'speaking' | 'communication';
  prompt: { vi: string; en: string };
  audioText?: string;
  options: { id: string; text: string }[];
  correctOptionId: string;
}

export interface PlacementResult {
  score: number;
  total: number;
  recommendedWeek: number;
  levelLabel: string;
  weekTitle: { vi: string; en: string };
  headline: { vi: string; en: string };
  advice: { vi: string; en: string };
  recommendedLessonId: string;
  ctaLabel: { vi: string; en: string };
}

export const PLACEMENT_QUESTIONS: PlacementQuestion[] = [
  {
    id: 'p1',
    weekTag: { vi: 'Tuần 1 · Nghe hiểu cơ bản', en: 'Week 1 · Basic Listening' },
    skill: 'listening',
    prompt: {
      vi: 'Nghe đoạn giới thiệu ngắn rồi chọn đáp án đúng: Linh đang nhắc tới những thông tin nào?',
      en: 'Listen to the short introduction: what details does Linh share?',
    },
    audioText: "Hi! I'm Linh. I live in Da Nang and I work at a bank.",
    options: [
      { id: 'a', text: 'Tên, nơi đang sống và công việc' },
      { id: 'b', text: 'Tên, tuổi và sở thích cuối tuần' },
      { id: 'c', text: 'Gia đình, trường học và quê quán' },
      { id: 'd', text: 'Tên, số điện thoại và giờ đi làm' },
    ],
    correctOptionId: 'a',
  },
  {
    id: 'p2',
    weekTag: { vi: 'Tuần 1 · Tự giới thiệu', en: 'Week 1 · Self-Introduction' },
    skill: 'speaking',
    prompt: {
      vi: 'Khi một người bạn mới hỏi “How old are you?”, câu trả lời tự nhiên và đúng nhất là gì?',
      en: 'When a new friend asks “How old are you?”, which reply is natural and correct?',
    },
    options: [
      { id: 'a', text: 'I have twenty-five years.' },
      { id: 'b', text: "I'm twenty-five years old." },
      { id: 'c', text: 'My age is twenty-five year old.' },
      { id: 'd', text: 'I am twenty-five year.' },
    ],
    correctOptionId: 'b',
  },
  {
    id: 'p3',
    weekTag: { vi: 'Tuần 2–3 · Giờ giấc & Thói quen', en: 'Weeks 2–3 · Daily Routine' },
    skill: 'communication',
    prompt: {
      vi: 'Bạn muốn nói “Mình thức dậy lúc 6 giờ rưỡi và đi làm lúc 8 giờ”. Câu nào diễn đạt tự nhiên nhất?',
      en: 'How do you naturally say “I wake up at 6:30 and go to work at 8:00”?',
    },
    options: [
      { id: 'a', text: 'I wake up on 6:30 and going to work at 8:00.' },
      { id: 'b', text: 'I waking up at 6:30 and go work at 8:00.' },
      { id: 'c', text: 'I wake up at 6:30 and go to work at 8:00.' },
      { id: 'd', text: 'I am wake up at 6:30 and go to work in 8:00.' },
    ],
    correctOptionId: 'c',
  },
  {
    id: 'p4',
    weekTag: { vi: 'Tuần 3–4 · Nghe gọi món', en: 'Weeks 3–4 · Café Listening' },
    skill: 'listening',
    prompt: {
      vi: 'Nghe câu nói ở quán cà phê rồi chọn ý đúng: Người nói đang gọi đồ uống gì?',
      en: 'Listen to the café order: what is the speaker asking for?',
    },
    audioText: 'Excuse me, can I have an iced coffee with less sugar, please?',
    options: [
      { id: 'a', text: 'Một ly trà nóng không đường' },
      { id: 'b', text: 'Một ly cà phê sữa nóng nhiều đá' },
      { id: 'c', text: 'Một ly cà phê đá ít đường' },
      { id: 'd', text: 'Một ly nước cam và hóa đơn thanh toán' },
    ],
    correctOptionId: 'c',
  },
  {
    id: 'p5',
    weekTag: { vi: 'Tuần 4–6 · Mua sắm & Hỏi giá', en: 'Weeks 4–6 · Shopping' },
    skill: 'speaking',
    prompt: {
      vi: 'Ở cửa hàng quần áo, bạn muốn hỏi nhân viên giá chiếc áo này một cách lịch sự:',
      en: 'At a shop, how do you politely ask the price of a shirt?',
    },
    options: [
      { id: 'a', text: 'Excuse me, how much is this shirt?' },
      { id: 'b', text: 'Excuse me, how many money this shirt?' },
      { id: 'c', text: 'How price is this shirt, please?' },
      { id: 'd', text: 'What much does this shirt?' },
    ],
    correctOptionId: 'a',
  },
  {
    id: 'p6',
    weekTag: { vi: 'Tuần 8 · Công việc & Văn phòng', en: 'Week 8 · Workplace' },
    skill: 'communication',
    prompt: {
      vi: 'Bạn muốn mô tả “Trong phòng mình có một cái bàn nhỏ và hai cái ghế”. Chọn câu đúng:',
      en: 'Which sentence correctly describes “There is a small desk and two chairs in my room”?',
    },
    options: [
      { id: 'a', text: 'In my room have a small desk and two chairs.' },
      { id: 'b', text: 'There are a small desk and two chair in my room.' },
      { id: 'c', text: 'There is a small desk and two chairs in my room.' },
      { id: 'd', text: 'It has a small desk and two chairs in my room.' },
    ],
    correctOptionId: 'c',
  },
  {
    id: 'p7',
    weekTag: { vi: 'Tuần 13–21 · Kể chuyện quá khứ', en: 'Weeks 13–21 · Past Events' },
    skill: 'communication',
    prompt: {
      vi: 'Muốn kể lại “Hôm qua mình ăn tối với bạn rồi về nhà sớm”, câu nào đúng thì quá khứ?',
      en: 'Which sentence correctly says “Yesterday I had dinner with my friend and went home early”?',
    },
    options: [
      { id: 'a', text: 'Yesterday I have dinner with my friend and go home early.' },
      { id: 'b', text: 'Yesterday I had dinner with my friend and went home early.' },
      { id: 'c', text: 'Yesterday I was eat dinner with my friend and goed home early.' },
      { id: 'd', text: 'Yesterday I eating dinner with my friend and went home early.' },
    ],
    correctOptionId: 'b',
  },
  {
    id: 'p8',
    weekTag: { vi: 'A1 · Nghe hiểu đời sống', en: 'A1 · Daily Listening' },
    skill: 'listening',
    prompt: {
      vi: 'Nghe câu nói sau (không nhìn chữ): Người nói và anh trai thường làm gì vào tối Chủ nhật?',
      en: 'Listen to the sentence: what do the speaker and their older brother usually do on Sunday evenings?',
    },
    audioText:
      'My older brother lives in Hanoi, and we usually call each other on Sunday evenings.',
    options: [
      { id: 'a', text: 'Đi uống cà phê cùng nhau ở Hà Nội' },
      { id: 'b', text: 'Gọi điện trò chuyện với nhau' },
      { id: 'c', text: 'Nấu ăn tối cùng cả gia đình' },
      { id: 'd', text: 'Đi xem phim vào mỗi cuối tuần' },
    ],
    correctOptionId: 'b',
  },
  {
    id: 'p9',
    weekTag: { vi: 'A1→A2 · So sánh & Kinh nghiệm', en: 'A1→A2 · Experiences & Comparisons' },
    skill: 'communication',
    prompt: {
      vi: 'Bạn muốn nói “Mình đã làm việc ở đây được 3 năm rồi và công việc này thú vị hơn công việc cũ nhiều”. Chọn câu tự nhiên nhất:',
      en: 'Which sentence naturally expresses “I have worked here for three years, and this job is much more interesting than my old one”?',
    },
    options: [
      { id: 'a', text: 'I work here since three years and this job is more interesting my old one.' },
      { id: 'b', text: "I've worked here for three years, and this job is much more interesting than my old one." },
      { id: 'c', text: 'I am working here for three years, and this job is very interesting than my old one.' },
      { id: 'd', text: 'I worked here since three years ago, and this job is most interesting.' },
    ],
    correctOptionId: 'b',
  },
  {
    id: 'p10',
    weekTag: { vi: 'A2→B1 · Nghe trao đổi công việc', en: 'A2→B1 · Workplace Listening' },
    skill: 'listening',
    prompt: {
      vi: 'Nghe đồng nghiệp nói rồi chọn ý đúng: Tại sao cuộc họp lại bị dời sang chiều thứ Năm?',
      en: 'Listen to your colleague: why was the meeting moved to Thursday afternoon?',
    },
    audioText:
      "We had to push the client review to Thursday afternoon because the design team is still finalizing the prototype.",
    options: [
      { id: 'a', text: 'Khách hàng đang đi công tác nước ngoài' },
      { id: 'b', text: 'Nhóm thiết kế vẫn đang hoàn thiện bản mẫu' },
      { id: 'c', text: 'Phòng họp đã bị đặt kín lịch cả tuần' },
      { id: 'd', text: 'Dự án đã bị tạm dừng sang tháng sau' },
    ],
    correctOptionId: 'b',
  },
  {
    id: 'p11',
    weekTag: { vi: 'A2→B1 · Giả định & Góp ý khéo', en: 'A2→B1 · Conditionals & Diplomatic Tone' },
    skill: 'speaking',
    prompt: {
      vi: 'Trong buổi họp nhóm, bạn muốn góp ý nhẹ nhàng: “Nếu mình có thêm một tuần, nhóm có thể kiểm thử kỹ hơn trước khi ra mắt”. Chọn câu chuẩn:',
      en: 'In a team meeting, which sentence diplomatically says “If we had one more week, we could test it more thoroughly before launch”?',
    },
    options: [
      { id: 'a', text: 'If we have one more week, we could tested it better before launch.' },
      { id: 'b', text: 'If we had one more week, we could test it more thoroughly before launch.' },
      { id: 'c', text: 'If we would have one more week, we can test it more thorough before launch.' },
      { id: 'd', text: 'If we had one more week, we will testing it thoroughly before launch.' },
    ],
    correctOptionId: 'b',
  },
  {
    id: 'p12',
    weekTag: { vi: 'B1→B2 · Lập luận & Sắc thái chuyên nghiệp', en: 'B1→B2 · Persuasive Nuance' },
    skill: 'communication',
    prompt: {
      vi: 'Khi phản biện một đề xuất một cách chuyên nghiệp mà vẫn tôn trọng người nghe, cách diễn đạt nào chuẩn B2 nhất?',
      en: 'Which sentence best expresses a nuanced B2 counterargument in a professional discussion?',
    },
    options: [
      { id: 'a', text: 'Your idea is wrong because the budget is not enough for this.' },
      { id: 'b', text: 'I disagree with you totally, so we must do my plan instead.' },
      { id: 'c', text: 'While the proposal has clear upside, we need concrete data to substantiate the timeline before committing.' },
      { id: 'd', text: 'Although the proposal is good, but we cannot do it because too expensive.' },
    ],
    correctOptionId: 'c',
  },
];

export function evaluatePlacement(score: number): PlacementResult {
  const safeScore = Math.max(0, Math.min(PLACEMENT_QUESTIONS.length, Math.round(score)));
  const total = PLACEMENT_QUESTIONS.length;

  if (safeScore <= 1) {
    return {
      score: safeScore,
      total,
      recommendedWeek: 1,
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
        vi: 'Bạn đang ở điểm bắt đầu rất lý tưởng để xây nền từ con số 0. Mình sẽ đi chậm rãi từ Tuần 1 để làm quen cách nghe, âm cuối và tự giới thiệu thật tự tin nhé.',
        en: 'You are in a great spot to build a solid foundation from zero. Start calmly with Week 1 to master greetings, ending sounds, and self-introductions.',
      },
      recommendedLessonId: 'a0-w1-d1',
      ctaLabel: {
        vi: 'Bắt đầu ngay Tuần 1 · Ngày 1',
        en: 'Start Week 1 · Day 1 Now',
      },
    };
  }

  if (safeScore <= 3) {
    return {
      score: safeScore,
      total,
      recommendedWeek: 4,
      levelLabel: 'Level A0',
      weekTitle: {
        vi: 'Tuần 4 · Nhu cầu, Mua sắm & Giá cả',
        en: 'Week 4 · Needs, Shopping & Prices',
      },
      headline: {
        vi: 'Lộ trình gợi ý cho bạn: Bắt đầu từ Tuần 4 (A0)',
        en: 'Recommended start: Week 4 (A0)',
      },
      advice: {
        vi: 'Nền tảng chào hỏi và giờ giấc của bạn đã ổn. Bạn có thể bỏ qua Tuần 1–3 và bắt đầu thẳng từ Tuần 4 để tập hỏi giá, mua sắm và nói điều mình cần nhé.',
        en: 'You already know greetings and routines. Skip Weeks 1–3 and start right at Week 4 for shopping, prices, and everyday needs.',
      },
      recommendedLessonId: 'a0-w4-d1',
      ctaLabel: {
        vi: 'Bắt đầu ngay Tuần 4 · Ngày 1',
        en: 'Start Week 4 · Day 1 Now',
      },
    };
  }

  if (safeScore <= 5) {
    return {
      score: safeScore,
      total,
      recommendedWeek: 8,
      levelLabel: 'Level A0',
      weekTitle: {
        vi: 'Tuần 8 · Công việc & Giao tiếp văn phòng',
        en: 'Week 8 · Work & Office Communication',
      },
      headline: {
        vi: 'Lộ trình gợi ý cho bạn: Bắt đầu từ Tuần 8 (A0)',
        en: 'Recommended start: Week 8 (A0)',
      },
      advice: {
        vi: 'Bạn đã vượt qua tốt nửa đầu Level A0! Bắt đầu từ Tuần 8 sẽ giúp bạn luyện ngay các mẫu câu công việc, nhờ hỗ trợ và hẹn lịch họp thực tế.',
        en: 'You are comfortably past the first half of A0! Start at Week 8 for workplace requests, office chats, and scheduling.',
      },
      recommendedLessonId: 'a0-w8-d1',
      ctaLabel: {
        vi: 'Bắt đầu ngay Tuần 8 · Ngày 1',
        en: 'Start Week 8 · Day 1 Now',
      },
    };
  }

  if (safeScore <= 7) {
    return {
      score: safeScore,
      total,
      recommendedWeek: 13,
      levelLabel: 'Level A1 Daily',
      weekTitle: {
        vi: 'Tuần 13 · Gia đình & Bạn bè (Nghe–Nói A1)',
        en: 'Week 13 · Family & Friends (A1 Listening)',
      },
      headline: {
        vi: 'Rất tốt! Bạn sẵn sàng vào thẳng Tuần 13 (A1 Daily)',
        en: 'Great job! Jump straight into Week 13 (A1 Daily)',
      },
      advice: {
        vi: 'Nền tảng A0 của bạn đã vững rồi, không cần học lại từ Tuần 1 nữa. Vào thẳng Tuần 13 để luyện nghe không nhìn chữ và nói liền mạch 1 phút mỗi tuần nhé!',
        en: 'Your A0 foundation is already solid — jump straight into Week 13 to sharpen blind listening and 1-minute unscripted speaking!',
      },
      recommendedLessonId: 'a1-w13-d1',
      ctaLabel: {
        vi: 'Bắt đầu ngay Tuần 13 · Ngày 1',
        en: 'Start Week 13 · Day 1 Now',
      },
    };
  }

  if (safeScore <= 9) {
    return {
      score: safeScore,
      total,
      recommendedWeek: 37,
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
        vi: 'Bạn đã nắm chắc nền tảng A0–A1! Chặng A1→A2 (Tuần 37–86) sẽ giúp bạn nói hội thoại 2–3 phút mượt mà, dùng thì chuẩn hơn và xử lý công việc hằng ngày độc lập.',
        en: 'Your A0–A1 foundation is solid! Stage 2 (Weeks 37–86) upgrades you to fluent 2–3 minute dialogues and independent workplace English.',
      },
      recommendedLessonId: 'a2-w37-d1',
      ctaLabel: {
        vi: 'Bắt đầu ngay Tuần 37 · Ngày 1',
        en: 'Start Week 37 · Day 1 Now',
      },
    };
  }

  if (safeScore <= 10) {
    return {
      score: safeScore,
      total,
      recommendedWeek: 87,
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
        vi: 'Bạn nghe bắt ý và xử lý ngữ pháp giao tiếp rất tốt. Chặng A2→B1 (Tuần 87–176) giúp bạn nêu quan điểm rõ ràng, họp nhóm quốc tế và xử lý tình huống phát sinh tự nhiên.',
        en: 'You handle everyday English comfortably. Stage 3 (Weeks 87–176) builds independent opinions, workplace meetings, and spontaneous problem-solving.',
      },
      recommendedLessonId: 'b1-w87-d1',
      ctaLabel: {
        vi: 'Bắt đầu ngay Tuần 87 · Ngày 1',
        en: 'Start Week 87 · Day 1 Now',
      },
    };
  }

  return {
    score: safeScore,
    total,
    recommendedWeek: 177,
    levelLabel: 'Level B1→B2',
    weekTitle: {
      vi: 'Tuần 177 · Lập luận chặt chẽ: Claim, Evidence & Reasoning (B1→B2)',
      en: 'Week 177 · Building a Logical Argument (B1→B2)',
    },
    headline: {
      vi: 'Ấn tượng! Bạn sẵn sàng vào thẳng Chặng 4 · Tuần 177 (B1→B2)',
      en: 'Impressive! Start directly at Stage 4 · Week 177 (B1→B2)',
    },
    advice: {
      vi: 'Nền tảng giao tiếp B1 của bạn đã rất tốt! Bắt đầu ngay từ Tuần 177 để luyện lập luận sắc bén, thuyết trình công việc và phản biện tinh tế ở trình độ B2 nhé.',
      en: 'Your B1 fluency is strong! Start at Week 177 to master persuasive argumentation, professional presentations, and nuanced B2 discussions.',
    },
    recommendedLessonId: 'b2-w177-d1',
    ctaLabel: {
      vi: 'Bắt đầu ngay Tuần 177 · Ngày 1',
      en: 'Start Week 177 · Day 1 Now',
    },
  };
}
