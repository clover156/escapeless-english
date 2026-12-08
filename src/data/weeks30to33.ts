import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_30 = buildWeekLessons({
  weekNumber: 30,
  level: 'Level A1 Daily',
  weekTitleVi: 'Kế hoạch & Dự định tương lai',
  weekTitleEn: 'Plans & Future Goals',
  days: [
    {
      dayNumber: 1,
      slug: 'going-to-plans',
      title: { vi: 'Nói dự định chắc chắn với be going to', en: 'Talking About Plans with Be Going To' },
      subtitle: { vi: 'I’m going to…, tomorrow, this weekend, next month', en: 'Share concrete upcoming plans' },
      goal: {
        vi: 'Dùng I’m going to + V để nói kế hoạch ngày mai và cuối tuần.',
        en: 'Use I’m going to + verb for tomorrow and weekend plans.',
      },
      intro: {
        vi: 'Khi bạn đã có dự định rõ ràng trong đầu (cuối tuần đi đâu, ngày mai làm gì), người bản xứ dùng "I’m going to…" (đọc nối rất tự nhiên là "I’m gonna…")!',
        en: 'For plans you already decided on, English speakers use "I’m going to…" (often pronounced "gonna" in casual speech).',
      },
      vocab: [
        { en: 'going to', ipa: '/ˈɡoʊ.ɪŋ tuː/', vi: 'sắp / dự định sẽ', example: "I'm going to visit my parents." },
        { en: 'tomorrow', ipa: '/təˈmɔːr.oʊ/', vi: 'ngày mai', example: 'Tomorrow, I am going to start early.' },
        { en: 'this weekend', ipa: '/ðɪs ˈwiːk.end/', vi: 'cuối tuần này', example: 'What are you going to do this weekend?' },
        { en: 'next week', ipa: '/nekst wiːk/', vi: 'tuần tới', example: 'Next week, we are going to have a meeting.' },
        { en: 'plan', ipa: '/plæn/', vi: 'kế hoạch', example: 'Do you have any plans?' },
      ],
      patterns: [
        {
          en: "This weekend, I'm going to [visit my family] and [relax].",
          vi: 'Cuối tuần này mình dự định [về thăm gia đình] và [nghỉ ngơi].',
        },
      ],
      pronunciation: [
        {
          sound: 'going to → /ˈɡʌn.ə/ (gonna)',
          tip: { vi: 'Khi nói nhanh tự nhiên, going to nối thành "gonna", nhưng vẫn viết là going to.', en: 'In natural speech, going to reduces to gonna.' },
          example: 'going to · tomorrow · weekend · next week',
        },
      ],
      audioLines: [
        "Tomorrow, I'm going to wake up at 6 a.m. and exercise.",
        "This weekend, I'm going to visit my parents in my hometown.",
        "Next month, we are going to start a new project at work.",
        "Are you going to travel this summer?",
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và trả lời câu hỏi kiểm tra.', en: 'Listen and complete the quiz below.' },
        { vi: 'Thu âm nói 2 dự định cuối tuần này của bạn.', en: 'Record 2 plans for this weekend.' },
      ],
      voicePromptEn: "This weekend, I'm going to clean my room and visit my parents.",
      voicePromptVi: 'Cuối tuần này mình dự định dọn phòng và về thăm bố mẹ.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe hai người bạn bàn kế hoạch cuối tuần!', en: 'Day 2: Weekend plans listening!' },
      listeningQuiz: {
        instruction: { vi: 'Cuối tuần này người nói dự định làm gì?', en: 'What is the speaker going to do this weekend?' },
        items: [
          {
            id: 'w30d1-q1',
            question: { vi: 'Người nói sẽ đi đâu cuối tuần này?', en: 'Where are they going this weekend?' },
            options: ['Đi làm thêm ở công ty', 'Về quê thăm bố mẹ', 'Đi du lịch nước ngoài'],
            correctIndex: 1,
            explanation: { vi: 'Audio nói: "This weekend, I\'m going to visit my parents in my hometown."', en: 'Visit parents in their hometown.' },
          },
        ],
      },
    },
    {
      dayNumber: 2,
      slug: 'future-plans-listening',
      title: { vi: 'Nghe sâu: Lên lịch cuối tuần cùng bạn bè', en: 'Deep Listening: Making Weekend Plans' },
      subtitle: { vi: 'Nghe phân biệt going to (dự định) và will (quyết định ngay)', en: 'Hear going to vs will in natural plans' },
      goal: {
        vi: 'Nghe hiểu cuộc hẹn cuối tuần và nắm khi nào dùng I’ll…',
        en: 'Understand weekend invitations and spontaneous I’ll… replies.',
      },
      intro: {
        vi: 'Khác với going to (đã tính trước), khi vừa nghe bạn rủ mà bạn quyết định ngay tại chỗ, dùng WILL ("Okay, I’ll bring snacks!")!',
        en: 'While going to is for prior plans, use WILL ("I’ll…") for decisions made right in the moment!',
      },
      vocab: [
        { en: "I'll", ipa: '/aɪl/', vi: 'tôi sẽ (ngay lúc này)', example: "I'll bring some coffee!" },
        { en: 'join', ipa: '/dʒɔɪn/', vi: 'tham gia', example: 'Can I join you?' },
        { en: 'sounds good', ipa: '/saʊndz ɡʊd/', vi: 'nghe ổn đấy', example: 'Saturday at 3? Sounds good!' },
      ],
      patterns: [
        {
          en: "I'm going to [go to the park]. — Cool, I'll [join you]!",
          vi: 'Mình định [ra công viên]. — Tuyệt, mình sẽ [đi cùng bạn]!',
        },
      ],
      pronunciation: [
        {
          sound: "I'll /aɪl/",
          tip: { vi: 'Đọc I’ll nhẹ và rõ chữ /l/ ở cuối (ai-ồl).', en: 'Touch your tongue tip to the ridge for /l/ in I’ll.' },
          example: "I'll bring · I'll join · sounds good",
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'What are you going to do this Saturday?' },
        { speaker: 'B', text: "I'm going to have a picnic in the park with Linh." },
        { speaker: 'A', text: 'Oh, can I join you? I’ll bring fresh fruit and iced tea!' },
        { speaker: 'B', text: 'Sure! That sounds great. See you at 9 a.m.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại 3 lần và trả lời câu hỏi.', en: 'Listen 3 times and answer the quiz.' },
      ],
      voicePromptEn: "I'm going to have a picnic this Saturday. I'll bring fresh fruit and iced tea!",
      voicePromptVi: 'Thứ Bảy này mình định đi dã ngoại. Mình sẽ mang trái cây tươi và trà đá!',
      nextDayTeaser: { vi: 'Ngày 3: Đề nghị giúp đỡ ngay lập tức với I’ll…', en: 'Day 3: Offering help with I’ll…' },
      listeningQuiz: {
        instruction: { vi: 'Người A đề nghị mang gì đến buổi dã ngoại?', en: 'What does Speaker A offer to bring?' },
        items: [
          {
            id: 'w30d2-q1',
            question: { vi: 'Người A sẽ mang gì?', en: 'What will Speaker A bring?' },
            options: ['Bánh mì và cà phê', 'Trái cây tươi và trà đá', 'Nước ngọt'],
            correctIndex: 1,
            explanation: { vi: 'Người A nói: "I’ll bring fresh fruit and iced tea!"', en: 'Fresh fruit and iced tea.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'will-offers-promises',
      title: { vi: 'Đề nghị giúp & Hứa ngay lúc nói với will', en: 'Quick Offers & Promises with Will' },
      subtitle: { vi: "I'll help you / I'll send it / I won't forget", en: 'Respond helpfully using will and won’t' },
      goal: {
        vi: 'Dùng I’ll… và I won’t… để phản hồi nhanh trong công việc và đời sống.',
        en: 'Use I’ll and I won’t for instant workplace offers.',
      },
      intro: {
        vi: 'Khi sếp hoặc bạn nhờ việc gì, nói "Sure, I’ll do it right now" nghe cực kỳ chuyên nghiệp và đáng tin!',
        en: 'When someone asks for help, "Sure, I’ll do it right now" sounds proactive and polite!',
      },
      vocab: [
        { en: "I'll help you", ipa: '/aɪl help juː/', vi: 'để tôi giúp bạn', example: "Hold on, I'll help you carry that." },
        { en: "I won't", ipa: '/aɪ woʊnt/', vi: 'tôi sẽ không', example: "Don't worry, I won't be late." },
        { en: 'right away', ipa: '/raɪt əˈweɪ/', vi: 'ngay lập tức', example: "I'll send the file right away." },
      ],
      patterns: [
        {
          en: "No problem, I'll [send it] [right away].",
          vi: 'Không vấn đề gì, mình sẽ [gửi ngay] nhé.',
        },
      ],
      pronunciation: [
        {
          sound: "won't /woʊnt/",
          tip: { vi: 'Won’t đọc tròn môi /oʊ/ (uôn-t), khác hẳn với want (/wɑːnt/).', en: 'Round your lips for won’t (/woʊnt/), unlike want (/wɑːnt/).' },
          example: "won't · want · I'll · right away",
        },
      ],
      audioLines: [
        "That bag looks heavy. I'll help you carry it.",
        "I'll send you the meeting notes right away.",
        "Don't worry—I won't forget your birthday!",
      ],
      missionSteps: [
        { vi: 'Phân biệt phát âm want và won’t khi đọc to.', en: 'Practice contrasting want and won’t aloud.' },
      ],
      voicePromptEn: "No problem! I'll send the email right away and I won't forget.",
      voicePromptVi: 'Không vấn đề gì! Mình sẽ gửi email ngay lập tức và sẽ không quên đâu.',
      nextDayTeaser: { vi: 'Ngày 4: Nói mục tiêu học tập & năm tới (next year)!', en: 'Day 4: Talking about next-year goals!' },
    },
    {
      dayNumber: 4,
      slug: 'future-goals',
      title: { vi: 'Chia sẻ mục tiêu tháng tới & năm tới', en: 'Sharing Future & Next-Year Goals' },
      subtitle: { vi: 'next month, next year, improve my English, learn, save money', en: 'Express personal goals clearly' },
      goal: {
        vi: 'Nói được 2–3 mục tiêu cá nhân bằng tiếng Anh tự tin.',
        en: 'Share 2–3 personal goals clearly in English.',
      },
      intro: {
        vi: 'Hãy nói to mục tiêu học tiếng Anh và công việc của bạn cho tháng tới và năm sau!',
        en: 'Speak your own English and career goals out loud!',
      },
      vocab: [
        { en: 'next year', ipa: '/nekst jɪr/', vi: 'năm tới', example: 'Next year, I am going to travel more.' },
        { en: 'improve', ipa: '/ɪmˈpruːv/', vi: 'cải thiện', example: 'I want to improve my English.' },
        { en: 'save money', ipa: '/seɪv ˈmʌn.i/', vi: 'tiết kiệm tiền', example: "I'm going to save money." },
      ],
      patterns: [
        {
          en: "Next year, I'm going to [improve my English] and [read more books].",
          vi: 'Năm tới mình dự định [cải thiện tiếng Anh] và [đọc nhiều sách hơn].',
        },
      ],
      pronunciation: [
        {
          sound: 'improve /ɪmˈpruːv/',
          tip: { vi: 'Nhấn âm 2 PROVE: im-PRUUV (chạm nhẹ răng trên môi dưới cho âm /v/).', en: 'Stress PROVE and finish with a soft /v/.' },
          example: 'improve · next year · save money',
        },
      ],
      audioLines: [
        "Next month, I'm going to speak English for 15 minutes every day.",
        "Next year, I'm going to save money and take a trip abroad.",
      ],
      missionSteps: [
        { vi: 'Thu âm 2 mục tiêu cá nhân của bạn cho năm nay / năm tới.', en: 'Record 2 personal goals for this year or next year.' },
      ],
      voicePromptEn: "Next month, I'm going to practice English every day. Next year, I'm going to travel abroad.",
      voicePromptVi: 'Tháng tới mình sẽ luyện tiếng Anh mỗi ngày. Năm tới mình dự định đi du lịch nước ngoài.',
      nextDayTeaser: { vi: 'Ngày 5: Ghép kế hoạch cuối tuần & năm tới thành bài nói 1 phút!', en: 'Day 5: 1-minute future plans speech!' },
    },
    {
      dayNumber: 5,
      slug: 'week30-speech',
      title: { vi: 'Bài nói 1 phút: Cuối tuần này & Năm tới', en: '1-Minute Speech: Weekend & Future Plans' },
      subtitle: { vi: 'Tổng hợp going to & will thành đoạn nói hoàn chỉnh', en: 'Combine going to & will smoothly' },
      goal: {
        vi: 'Nói trôi chảy 5–6 câu về dự định tương lai.',
        en: 'Deliver a 5–6 sentence talk on your plans.',
      },
      intro: {
        vi: 'Kết hợp kế hoạch ngắn hạn (cuối tuần này) và dài hạn (năm sau) thành một bài giới thiệu cực gọn!',
        en: 'Combine short-term weekend plans with long-term goals!',
      },
      vocab: [
        { en: 'goal', ipa: '/ɡoʊl/', vi: 'mục tiêu', example: 'My main goal is fluency.' },
      ],
      patterns: [
        {
          en: "This weekend I'm going to […]. Next year, my goal is to […].",
          vi: 'Cuối tuần này mình định […]. Năm tới mục tiêu của mình là […].',
        },
      ],
      pronunciation: [
        {
          sound: 'goal /ɡoʊl/',
          tip: { vi: 'Âm /oʊl/ tròn môi rồi nâng đầu lưỡi chạm nhẹ lợi trên.', en: 'Glide /oʊ/ into a clear dark /l/.' },
          example: 'goal · going to · tomorrow',
        },
      ],
      audioLines: [
        "This weekend, I'm going to rest at home and visit my parents.",
        "Next month, I'm going to finish Level A1 English.",
        "Next year, my goal is to speak English confidently at work!",
      ],
      missionSteps: [
        { vi: 'Thu âm bài nói 1 phút không nhìn chữ.', en: 'Record your 1-minute talk without notes.' },
      ],
      voicePromptEn: "This weekend, I'm going to relax with my family. Next year, my goal is to speak English confidently.",
      voicePromptVi: 'Cuối tuần này mình sẽ thư giãn cùng gia đình. Năm tới mục tiêu của mình là nói tiếng Anh tự tin.',
      nextDayTeaser: { vi: 'Ngày 6: Phản xạ nhanh với going to & will!', en: 'Day 6: Future Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'week30-drill',
      title: { vi: 'Phản xạ nhanh Kế hoạch tương lai', en: 'Speed Drill: Future Plans' },
      subtitle: { vi: 'going to vs will trong 4 giây', en: 'Quick-fire future questions' },
      goal: {
        vi: 'Phản xạ tức thì với What are you going to do…?',
        en: 'Answer future questions in under 4 seconds.',
      },
      intro: {
        vi: 'Trả lời to 4 câu hỏi tương lai trước khi hết đồng hồ đếm ngược!',
        en: 'Answer 4 future questions before the timer ends!',
      },
      vocab: [
        { en: 'tonight', ipa: '/təˈnaɪt/', vi: 'tối nay', example: "I'm going to cook tonight." },
      ],
      patterns: [
        {
          en: "Tonight, I'm going to […].",
          vi: 'Tối nay mình định […].',
        },
      ],
      pronunciation: [
        {
          sound: 'tonight /təˈnaɪt/',
          tip: { vi: 'Nhấn âm 2 NAIT: tơ-NAIT.', en: 'Stress NIGHT in to-NIGHT.' },
          example: 'tonight · tomorrow · next week',
        },
      ],
      audioLines: [
        "What are you going to do tonight? I'm going to study English.",
      ],
      missionSteps: [
        { vi: 'Hoàn thành 4 câu Speed Drill.', en: 'Complete all 4 Speed Drill prompts.' },
      ],
      voicePromptEn: "Tonight I'm going to study English and sleep early.",
      voicePromptVi: 'Tối nay mình định học tiếng Anh và đi ngủ sớm.',
      nextDayTeaser: { vi: 'Ngày 7: Đóng vai rủ bạn đi chơi cuối tuần!', en: 'Day 7: Weekend Plan Role-Play!' },
      speedDrill: [
        { id: 'w30-sd1', promptEn: 'What are you going to do tonight?', promptVi: 'Tối nay bạn định làm gì?', sampleAnswerEn: "I'm going to cook dinner and rest.", sampleAnswerVi: 'Mình định nấu cơm tối và nghỉ ngơi.', targetSeconds: 4 },
        { id: 'w30-sd2', promptEn: 'What are you going to do this weekend?', promptVi: 'Cuối tuần này bạn định làm gì?', sampleAnswerEn: "I'm going to meet my friends.", sampleAnswerVi: 'Mình định đi gặp bạn bè.', targetSeconds: 4 },
        { id: 'w30-sd3', promptEn: 'Can you help me send this file?', promptVi: 'Bạn gửi giúp mình file này được không?', sampleAnswerEn: "Sure, I'll send it right away.", sampleAnswerVi: 'Được chứ, mình gửi ngay đây.', targetSeconds: 4 },
        { id: 'w30-sd4', promptEn: 'What is your goal for next year?', promptVi: 'Mục tiêu năm tới của bạn là gì?', sampleAnswerEn: "I'm going to speak English better.", sampleAnswerVi: 'Mình sẽ nói tiếng Anh tốt hơn.', targetSeconds: 5 },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week30-roleplay',
      title: { vi: 'Nhập vai: Rủ bạn lên kế hoạch cuối tuần', en: 'Role-Play: Planning the Weekend' },
      subtitle: { vi: 'Dùng going to + I’ll trong hội thoại 4 lượt', en: '4-turn planning dialogue' },
      goal: {
        vi: 'Rủ bạn và chốt kế hoạch cuối tuần tự nhiên.',
        en: 'Invite a friend and finalize weekend plans.',
      },
      intro: {
        vi: 'Rủ người bạn Lisa đi uống cà phê cuối tuần này nhé!',
        en: 'Make weekend coffee plans with your friend Lisa!',
      },
      vocab: [
        { en: 'See you then!', ipa: '/siː juː ðen/', vi: 'Hẹn gặp lúc đó nhé!', example: 'Saturday at 10? See you then!' },
      ],
      patterns: [
        {
          en: "I'm going to [go to a café]. Would you like to join?",
          vi: 'Mình định [đi quán cà phê]. Bạn muốn đi cùng không?',
        },
      ],
      pronunciation: [
        {
          sound: 'See you then!',
          tip: { vi: 'Đặt lưỡi nhẹ cho âm /ð/ ở then.', en: 'Soft /ð/ on then.' },
          example: 'See you then · sounds good · join',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hey! What are you going to do this Saturday?' },
        { speaker: 'B', text: "I'm going to visit the new bookstore and get coffee. Want to join?" },
        { speaker: 'A', text: "Yes, I'd love to! I'll meet you there at 10." },
        { speaker: 'B', text: 'Great! See you then!' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành đóng vai với Lisa và tự chấm điểm.', en: 'Finish the role-play and self-rate.' },
      ],
      voicePromptEn: "I'm going to visit the bookstore on Saturday. Want to join? Great, see you then!",
      voicePromptVi: 'Thứ Bảy mình định ghé nhà sách. Bạn muốn đi cùng không? Tuyệt, hẹn gặp lúc đó nhé!',
      nextDayTeaser: { vi: 'Tuần 31: Checkpoint 3 · Ôn tập Quá khứ & Tương lai!', en: 'Week 31: Checkpoint 3 · Past & Future Review!' },
      rolePlay: {
        scenario: { vi: 'Nhắn tin / gọi rủ Lisa đi chơi cuối tuần.', en: 'Making Saturday plans with Lisa.' },
        partnerName: 'Lisa',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Hi! Any plans for this Saturday?', vi: 'Chào bạn! Thứ Bảy này có kế hoạch gì chưa?' },
          { speaker: 'learner', en: "I'm going to get coffee at a nice café. Want to join?", vi: 'Mình định đi uống cà phê. Bạn đi cùng không?' },
          { speaker: 'partner', en: "Sure! I'll bring my English notebook too.", vi: 'Đi chứ! Mình sẽ mang theo sổ tiếng Anh nữa.' },
          { speaker: 'learner', en: 'Awesome! See you at 10 a.m.!', vi: 'Tuyệt! Hẹn gặp lúc 10 giờ sáng nhé!' },
        ],
      },
      rubricCriteria: [
          { id: 'w30-c1', label: { vi: 'Phân biệt đúng going to (dự định) và I’ll (phản hồi ngay)', en: 'Used going to vs I’ll naturally' }, description: { vi: 'Tự đánh giá mức độ trôi chảy khi thực hành.', en: 'Self-assess your fluency during practice.' }, maxPoints: 5 },
          { id: 'w30-c2', label: { vi: 'Phát âm rõ won’t vs want', en: 'Distinguished won’t and want' }, description: { vi: 'Tự đánh giá mức độ trôi chảy khi thực hành.', en: 'Self-assess your fluency during practice.' }, maxPoints: 5 },
        ],
    },
  ],
});

const WEEK_31 = buildWeekLessons({
  weekNumber: 31,
  level: 'Level A1 Daily',
  weekTitleVi: 'Checkpoint 3 · Ôn tập Tuần 26–30',
  weekTitleEn: 'Checkpoint 3 · Weeks 26–30 Review',
  days: [
    {
      dayNumber: 1,
      slug: 'cp3-past-was-were',
      title: { vi: 'Ôn tập 1: was / were & -ed trong câu kể', en: 'Review 1: Was / Were & Regular -ed' },
      subtitle: { vi: 'Chốt chắc nền tảng quá khứ Tuần 26–27', en: 'Lock in Weeks 26–27 past foundations' },
      goal: {
        vi: 'Không còn nhầm lẫn giữa was/were và động từ -ed.',
        en: 'Use was/were and -ed verbs smoothly without mixing them up.',
      },
      intro: {
        vi: 'Chào mừng đến Checkpoint 3! Trong tuần 31, chúng ta gom toàn bộ Quá khứ (Tuần 26–29) và Tương lai (Tuần 30) để bạn chuyển thì mượt mà.',
        en: 'Welcome to Checkpoint 3! This week we blend Past (W26–29) and Future (W30) cleanly.',
      },
      vocab: [
        { en: 'last week', ipa: '/læst wiːk/', vi: 'tuần trước', example: 'Last week, I was very busy.' },
        { en: 'worked / stayed', ipa: '/wɝːkt/ · /steɪd/', vi: 'đã làm / đã ở lại', example: 'I worked late and stayed home.' },
      ],
      patterns: [
        {
          en: 'Yesterday I was [at home]. I [cooked] and [cleaned].',
          vi: 'Hôm qua tôi ở [nhà]. Tôi đã [nấu ăn] và [dọn dẹp].',
        },
      ],
      pronunciation: [
        {
          sound: 'was /wəz/ vs worked /wɝːkt/',
          tip: { vi: 'Chỉ dùng was trước nơi chốn/tính từ (was at home, was tired), không dùng was trước động từ (nói I worked, không nói I was worked).', en: 'Never put was before an active past verb: say "I worked", not "I was worked".' },
          example: 'was at home · I worked · I stayed',
        },
      ],
      audioLines: [
        'Yesterday I was at the office all day.',
        'I worked hard, finished my report, and walked home.',
      ],
      missionSteps: [
        { vi: 'Kiểm tra lại xem mình có nói nhầm "I was worked" không, rồi thu âm 2 câu chuẩn.', en: 'Check that you say "I worked" (no was) and record 2 lines.' },
      ],
      voicePromptEn: 'Yesterday I was at work. I finished my report and walked home at 6.',
      voicePromptVi: 'Hôm qua mình ở chỗ làm. Mình làm xong báo cáo và đi bộ về lúc 6 giờ.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe bài kiểm tra tổng hợp Quá khứ – Tương lai!', en: 'Day 2: Past & Future Listening Check!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe audio và chọn câu đúng ngữ pháp:', en: 'Pick the correct sentence:' },
        items: [
          {
            id: 'w31d1-q1',
            question: { vi: 'Người nói đã đi bộ về lúc nào?', en: 'How did the speaker go home?' },
            options: ['Đi xe buýt', 'Đi bộ về', 'Đi taxi'],
            correctIndex: 1,
            explanation: { vi: 'Audio nói: "...and walked home."', en: 'Walked home.' },
          },
        ],
      },
    },
    {
      dayNumber: 2,
      slug: 'cp3-listening-test',
      title: { vi: 'Kiểm tra nghe Checkpoint 3 (Quá khứ & Tương lai)', en: 'Checkpoint 3: Past & Future Listening' },
      subtitle: { vi: 'Nghe phân biệt việc đã qua vs kế hoạch sắp tới', en: 'Distinguish past events from future plans by ear' },
      goal: {
        vi: 'Nghe nhận diện được ngay câu nào đã xảy ra, câu nào sắp diễn ra.',
        en: 'Identify past vs future time frames accurately by ear.',
      },
      intro: {
        vi: 'Nghe đoạn chia sẻ của Hoa: cuối tuần trước bạn ấy làm gì, và cuối tuần tới định làm gì!',
        en: 'Listen to Hoa: what she did last weekend vs what she is going to do next weekend!',
      },
      vocab: [
        { en: 'last weekend', ipa: '/læst ˈwiːk.end/', vi: 'cuối tuần trước', example: 'Last weekend, I went to Vung Tau.' },
        { en: 'next weekend', ipa: '/nekst ˈwiːk.end/', vi: 'cuối tuần tới', example: "Next weekend, I'm going to stay home." },
      ],
      patterns: [
        {
          en: 'Last weekend I [went to…], and next weekend I am going to […].',
          vi: 'Cuối tuần trước mình [đi…], còn cuối tuần tới mình định […].',
        },
      ],
      pronunciation: [
        {
          sound: 'last /læst/ vs next /nekst/',
          tip: { vi: 'Hai từ khóa chỉ thời gian cực quan trọng khi nghe.', en: 'Listen closely for last vs next.' },
          example: 'last weekend · next weekend · went · going to',
        },
      ],
      audioLines: [
        'Last weekend, I went to Vung Tau with my coworkers and ate fresh seafood.',
        "Next weekend, I'm going to stay home, clean my apartment, and study English.",
      ],
      missionSteps: [
        { vi: 'Nghe và làm bài kiểm tra bên dưới.', en: 'Listen and complete the check below.' },
      ],
      voicePromptEn: "Last weekend I went to the beach. Next weekend, I'm going to stay home and study.",
      voicePromptVi: 'Cuối tuần trước mình đi biển. Cuối tuần tới mình sẽ ở nhà học bài.',
      nextDayTeaser: { vi: 'Ngày 3: Sửa lỗi sai hay gặp với didn’t và did you…?', en: 'Day 3: Fixing didn’t & did you mistakes!' },
      listeningQuiz: {
        instruction: { vi: 'Cuối tuần tới Hoa định làm gì?', en: 'What is Hoa going to do next weekend?' },
        items: [
          {
            id: 'w31d2-q1',
            question: { vi: 'Kế hoạch cuối tuần tới của Hoa là gì?', en: 'What is Hoa’s plan for next weekend?' },
            options: ['Đi Vũng Tàu lần nữa', 'Ở nhà dọn dẹp và học tiếng Anh', 'Đi ăn hải sản'],
            correctIndex: 1,
            explanation: { vi: 'Hoa nói: "Next weekend, I\'m going to stay home, clean my apartment, and study English."', en: 'Stay home, clean, and study English.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'cp3-error-clinic',
      title: { vi: 'Sửa lỗi Checkpoint 3: Quá khứ & Tương lai', en: 'Checkpoint 3 Grammar & Speaking Clinic' },
      subtitle: { vi: 'Loại bỏ 3 lỗi phổ biến nhất của người Việt ở thì quá khứ', en: 'Fix the top 3 past-tense learner slips' },
      goal: {
        vi: 'Tự nhận ra và sửa ngay 3 lỗi: didn’t + V-ed, thiếu was/were, nhầm will/going to.',
        en: 'Spot and self-correct the top 3 past/future errors.',
      },
      intro: {
        vi: 'Mỗi ngày sửa dứt điểm 1–2 lỗi nhỏ là tiếng Anh của bạn sạch và tự nhiên hơn hẳn!',
        en: 'Fixing a few common slips boosts accuracy immediately!',
      },
      vocab: [
        { en: "didn't go (NOT didn't went)", ipa: '/ˈdɪd.ənt ɡoʊ/', vi: 'đã không đi', example: "I didn't go out yesterday." },
      ],
      patterns: [
        {
          en: "I didn't [go] yesterday. / Where did you [go]?",
          vi: 'Hôm qua mình không [đi]. / Bạn đã [đi] đâu?',
        },
      ],
      pronunciation: [
        {
          sound: "didn't go · did you eat",
          tip: { vi: 'Sau didn’t và did you, động từ luôn quay về dạng gốc!', en: 'Always return the verb to base form after didn’t/did.' },
          example: "didn't go · didn't eat · did you see",
        },
      ],
      audioLines: [
        "I didn't go to the party yesterday.",
        'Did you see Nam at the office? Yes, I saw him!',
      ],
      missionSteps: [
        { vi: 'Đọc to 2 cặp câu đúng để tạo phản xạ miệng.', en: 'Speak the 2 correct pairs aloud to build muscle memory.' },
      ],
      voicePromptEn: "I didn't go out yesterday. Did you see my email? Yes, I saw it this morning.",
      voicePromptVi: 'Hôm qua mình không ra ngoài. Bạn thấy email mình chưa? Rồi, sáng nay mình xem rồi.',
      nextDayTeaser: { vi: 'Ngày 4: Nối 3 thì Hiện tại – Quá khứ – Tương lai!', en: 'Day 4: Blending Present, Past & Future!' },
    },
    {
      dayNumber: 4,
      slug: 'cp3-three-tenses',
      title: { vi: 'Chuyển đổi mượt 3 mốc thời gian', en: 'Switching Cleanly Across Past, Present & Future' },
      subtitle: { vi: 'Yesterday I… / Usually I… / Tomorrow I’m going to…', en: 'Connect past, routine, and future in one breath' },
      goal: {
        vi: 'Nói được 3 câu nối tiếp qua cả 3 thì không bị vấp.',
        en: 'Speak 3 consecutive sentences across past, present, and future.',
      },
      intro: {
        vi: 'Đây là kỹ năng cốt lõi của Checkpoint 3: kể hôm qua, thói quen hiện tại và dự định ngày mai trong cùng 1 lượt nói!',
        en: 'This is the core Checkpoint 3 skill: blending yesterday, today’s habit, and tomorrow’s plan!',
      },
      vocab: [
        { en: 'usually', ipa: '/ˈjuː.ʒu.ə.li/', vi: 'thường xuyên', example: 'I usually study at night.' },
      ],
      patterns: [
        {
          en: 'Yesterday I [went to…]. Usually I [stay home]. Tomorrow I am going to […].',
          vi: 'Hôm qua mình [đi…]. Thường ngày mình [ở nhà]. Ngày mai mình dự định […].',
        },
      ],
      pronunciation: [
        {
          sound: 'usually /ˈjuː.ʒu.ə.li/',
          tip: { vi: 'Nhấn âm đầu YOU: YOU-zhù-ờ-li.', en: 'Stress the first syllable of usually.' },
          example: 'yesterday · usually · tomorrow',
        },
      ],
      audioLines: [
        'Usually, I work from 8 to 5.',
        'Yesterday, I finished early and met my friend for dinner.',
        "Tomorrow, I'm going to start a new English week!",
      ],
      missionSteps: [
        { vi: 'Thu âm 3 câu của chính bạn theo cấu trúc Hôm qua – Thường ngày – Ngày mai.', en: 'Record your own 3-tense trio.' },
      ],
      voicePromptEn: "Usually I drink coffee at home. Yesterday I went to a café. Tomorrow I'm going to try green tea.",
      voicePromptVi: 'Thường ngày mình uống cà phê ở nhà. Hôm qua mình ra quán. Ngày mai mình sẽ thử trà xanh.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói tổng hợp 2 phút Checkpoint 3!', en: 'Day 5: Checkpoint 3 2-minute speech!' },
    },
    {
      dayNumber: 5,
      slug: 'cp3-2min-speech',
      title: { vi: 'Bài nói Checkpoint 3: Quá khứ & Dự định (2 phút)', en: 'Checkpoint 3: 2-Minute Speech' },
      subtitle: { vi: 'Tổng hợp Tuần 26–30 thành bài nói mạch lạc', en: 'Full Weeks 26–30 speaking milestone' },
      goal: {
        vi: 'Nói liền mạch 1–2 phút về chuyến đi/cuối tuần qua và kế hoạch tháng tới.',
        en: 'Speak smoothly for 1–2 minutes on past & future.',
      },
      intro: {
        vi: 'Hãy ghép tất cả những gì bạn học từ Tuần 26 đến Tuần 30 vào một bài nói hoàn chỉnh!',
        en: 'Pull together everything from Weeks 26–30 into one confident talk!',
      },
      vocab: [
        { en: 'especially', ipa: '/ɪˈspeʃ.əl.i/', vi: 'đặc biệt là', example: 'I love holidays, especially beach trips.' },
      ],
      patterns: [
        {
          en: "Last month I [went to…]. Next month I'm going to […].",
          vi: 'Tháng trước mình [đi…]. Tháng tới mình dự định […].',
        },
      ],
      pronunciation: [
        {
          sound: 'especially /ɪˈspeʃ.əl.i/',
          tip: { vi: 'Nhấn âm 2 SPE: i-SPÉ-shờ-li.', en: 'Stress SPE in e-SPE-cial-ly.' },
          example: 'especially · unforgettable · goal',
        },
      ],
      audioLines: [
        'Last month, I took a short trip with my family. We stayed near the beach and ate great food.',
        'Yesterday, I was back at work and finished all my tasks.',
        "Next weekend, I'm going to rest, and next year my goal is to speak English fluently!",
      ],
      missionSteps: [
        { vi: 'Thu âm bài nói 1–2 phút và nghe lại kiểm tra thì.', en: 'Record your 1–2 minute speech and check your tenses.' },
      ],
      voicePromptEn: "Last month I took a trip with my family. Yesterday I worked hard. Next weekend I'm going to rest at home.",
      voicePromptVi: 'Tháng trước mình đi du lịch cùng gia đình. Hôm qua mình làm việc chăm chỉ. Cuối tuần tới mình sẽ nghỉ ngơi ở nhà.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill tổng hợp Tuần 26–30!', en: 'Day 6: Checkpoint 3 Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'cp3-drill',
      title: { vi: 'Speed Drill Checkpoint 3: Chuyển thì nhanh', en: 'Checkpoint 3 Speed Drill: Tense Switching' },
      subtitle: { vi: 'Trả lời xen kẽ quá khứ & tương lai dưới 4 giây', en: 'Switch between past and future in 4 seconds' },
      goal: {
        vi: 'Chuyển nhanh giữa did / was / going to không bị khựng.',
        en: 'Switch effortlessly between did, was, and going to.',
      },
      intro: {
        vi: '4 câu hỏi xen kẽ hôm qua và ngày mai — tập bật phản xạ thật nhanh!',
        en: '4 alternating past & future questions—answer fast!',
      },
      vocab: [
        { en: 'this evening', ipa: '/ðɪs ˈiːv.nɪŋ/', vi: 'tối nay', example: "I'm going to read this evening." },
      ],
      patterns: [
        {
          en: "Yesterday I […]. Tonight I'm going to […].",
          vi: 'Hôm qua mình […]. Tối nay mình định […].',
        },
      ],
      pronunciation: [
        {
          sound: 'this evening',
          tip: { vi: 'Nối mượt this‿evening.', en: 'Link this‿evening smoothly.' },
          example: 'this evening · yesterday · tomorrow',
        },
      ],
      audioLines: [
        'Where were you yesterday? I was at work.',
        "What are you going to do tonight? I'm going to relax.",
      ],
      missionSteps: [
        { vi: 'Hoàn thành 4 câu Speed Drill.', en: 'Complete all 4 Speed Drill prompts.' },
      ],
      voicePromptEn: "Yesterday I was at work and ate lunch with friends. Tonight I'm going to study English.",
      voicePromptVi: 'Hôm qua mình ở chỗ làm và ăn trưa với bạn. Tối nay mình sẽ học tiếng Anh.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai tổng hợp Checkpoint 3!', en: 'Day 7: Checkpoint 3 Role-Play!' },
      speedDrill: [
        { id: 'w31-sd1', promptEn: 'Where were you last night?', promptVi: 'Tối qua bạn ở đâu?', sampleAnswerEn: 'I was at home.', sampleAnswerVi: 'Mình ở nhà.', targetSeconds: 4 },
        { id: 'w31-sd2', promptEn: 'What did you eat yesterday?', promptVi: 'Hôm qua bạn ăn gì?', sampleAnswerEn: 'I ate pho and drank coffee.', sampleAnswerVi: 'Mình ăn phở và uống cà phê.', targetSeconds: 4 },
        { id: 'w31-sd3', promptEn: 'What are you going to do tomorrow?', promptVi: 'Ngày mai bạn định làm gì?', sampleAnswerEn: "I'm going to work and exercise.", sampleAnswerVi: 'Mình định đi làm và tập thể dục.', targetSeconds: 4 },
        { id: 'w31-sd4', promptEn: 'Did you enjoy your last trip?', promptVi: 'Bạn có thích chuyến đi vừa rồi không?', sampleAnswerEn: 'Yes, I loved it!', sampleAnswerVi: 'Có chứ, mình rất thích!', targetSeconds: 4 },
      ],
    },
    {
      dayNumber: 7,
      slug: 'cp3-roleplay',
      title: { vi: 'Nhập vai Checkpoint 3: Tổng ôn Quá khứ & Tương lai', en: 'Checkpoint 3 Role-Play: Past & Future' },
      subtitle: { vi: 'Hội thoại 4 lượt kết hợp cả tuần 26–30', en: '4-turn review dialogue' },
      goal: {
        vi: 'Hoàn thành hội thoại Checkpoint 3 tự tin, đúng thì.',
        en: 'Complete the Checkpoint 3 dialogue accurately.',
      },
      intro: {
        vi: 'Trò chuyện cùng đồng nghiệp Chris: kể về tuần trước và kế hoạch tuần tới!',
        en: 'Chat with coworker Chris about last week and next week!',
      },
      vocab: [
        { en: 'Have a great week!', ipa: '/hæv ə ɡreɪt wiːk/', vi: 'Chúc tuần mới vui vẻ!', example: 'Thanks, have a great week!' },
      ],
      patterns: [
        {
          en: "Last week I […], and next week I'm going to […].",
          vi: 'Tuần trước mình […], còn tuần tới mình định […].',
        },
      ],
      pronunciation: [
        {
          sound: 'Have a great week!',
          tip: { vi: 'Nối Have‿a thật nhẹ và nhấn chữ GREAT.', en: 'Link Have‿a and stress GREAT.' },
          example: 'Have a great week · went · going to',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hey! How was your weekend? Did you go anywhere?' },
        { speaker: 'B', text: 'Yes! I went to the beach with my family and ate great seafood.' },
        { speaker: 'A', text: 'Nice! What are you going to do next weekend?' },
        { speaker: 'B', text: "Next weekend, I'm going to stay home and rest." },
      ],
      missionSteps: [
        { vi: 'Hoàn thành đóng vai với Chris và tự chấm điểm.', en: 'Finish the role-play and self-rate.' },
      ],
      voicePromptEn: "Last weekend I went to the beach. Next weekend I'm going to stay home and study.",
      voicePromptVi: 'Cuối tuần trước mình đi biển. Cuối tuần tới mình sẽ ở nhà học bài.',
      nextDayTeaser: { vi: 'Tuần 32: Sức khỏe, Cơ thể & Lời khuyên (should / shouldn’t)!', en: 'Week 32: Health & Body!' },
      rolePlay: {
        scenario: { vi: 'Hỏi thăm cuối tuần trước và dự định cuối tuần tới với Chris.', en: 'Past & future catch-up with Chris.' },
        partnerName: 'Chris',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Hey! How was your last weekend?', vi: 'Này! Cuối tuần trước của bạn thế nào?' },
          { speaker: 'learner', en: 'It was great! I went to a café and met my friends.', vi: 'Tuyệt lắm! Mình ra quán cà phê và gặp bạn bè.' },
          { speaker: 'partner', en: 'Cool! What are you going to do this coming weekend?', vi: 'Hay quá! Cuối tuần này bạn định làm gì?' },
          { speaker: 'learner', en: "I'm going to visit my parents and rest.", vi: 'Mình định về thăm bố mẹ và nghỉ ngơi.' },
        ],
      },
      rubricCriteria: [
          { id: 'w31-c1', label: { vi: 'Chuyển mượt từ quá khứ (went/was) sang tương lai (going to)', en: 'Switched cleanly from past to future' }, description: { vi: 'Tự đánh giá mức độ trôi chảy khi thực hành.', en: 'Self-assess your fluency during practice.' }, maxPoints: 5 },
          { id: 'w31-c2', label: { vi: 'Không mắc lỗi didn’t + V-ed', en: 'Avoided double past after didn’t' }, description: { vi: 'Tự đánh giá mức độ trôi chảy khi thực hành.', en: 'Self-assess your fluency during practice.' }, maxPoints: 5 },
        ],
    },
  ],
});

const WEEK_32 = buildWeekLessons({
  weekNumber: 32,
  level: 'Level A1 Daily',
  weekTitleVi: 'Sức khỏe & Cơ thể',
  weekTitleEn: 'Health & Body',
  days: [
    {
      dayNumber: 1,
      slug: 'health-symptoms',
      title: { vi: 'Nói về triệu chứng sức khỏe thường gặp', en: 'Common Health Symptoms' },
      subtitle: { vi: 'headache, fever, cough, sore throat, stomachache', en: 'Say how you feel when you are unwell' },
      goal: {
        vi: 'Nói được mình bị đau ở đâu bằng I have a…',
        en: 'Describe common symptoms using I have a…',
      },
      intro: {
        vi: 'Khi đi khám hoặc xin nghỉ ốm, chỉ cần mẫu "I have a + triệu chứng" là ai cũng hiểu ngay!',
        en: 'When visiting a clinic or taking a sick day, "I have a + symptom" gets the message across clearly!',
      },
      vocab: [
        { en: 'headache', ipa: '/ˈhed.eɪk/', vi: 'đau đầu', example: 'I have a bad headache.' },
        { en: 'fever', ipa: '/ˈfiː.vɚ/', vi: 'sốt', example: 'She has a mild fever.' },
        { en: 'cough', ipa: '/kɔːf/', vi: 'ho', example: 'He has a dry cough.' },
        { en: 'sore throat', ipa: '/sɔːr θroʊt/', vi: 'đau họng', example: 'I have a sore throat today.' },
        { en: 'stomachache', ipa: '/ˈstʌm.ək.eɪk/', vi: 'đau bụng', example: 'Do you have a stomachache?' },
        { en: 'medicine', ipa: '/ˈmed.ə.sən/', vi: 'thuốc', example: 'Take this medicine after meals.' },
      ],
      patterns: [
        {
          en: "What's wrong? — I have [a headache] and [a sore throat].",
          vi: 'Bạn bị sao thế? — Tôi bị [đau đầu] và [đau họng].',
        },
      ],
      pronunciation: [
        {
          sound: 'headache /ˈhed.eɪk/ · cough /kɔːf/',
          tip: { vi: 'Đuôi -ache đọc là /eɪk/ (ây-k), cough đọc là /kɔːf/ (có âm /f/ cuối).', en: 'Pronounce -ache as /eɪk/ and finish cough with /f/.' },
          example: 'headache · stomachache · cough · throat',
        },
      ],
      audioLines: [
        "What's wrong? You look tired.",
        'I have a bad headache and a sore throat today.',
        'Do you have a fever? A little bit, yes.',
        'Please drink warm water and take some medicine.',
      ],
      missionSteps: [
        { vi: 'Nghe và làm câu hỏi kiểm tra triệu chứng.', en: 'Listen and answer the symptom check.' },
        { vi: 'Thu âm 2 câu dùng I have a…', en: 'Record 2 sentences using I have a…' },
      ],
      voicePromptEn: 'I have a headache and a sore throat today, so I need warm water and rest.',
      voicePromptVi: 'Hôm nay mình bị đau đầu và đau họng nên cần uống nước ấm và nghỉ ngơi.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe hội thoại tại hiệu thuốc!', en: 'Day 2: At the Pharmacy listening!' },
      listeningQuiz: {
        instruction: { vi: 'Người nói đang bị triệu chứng gì?', en: 'What symptoms does the speaker have?' },
        items: [
          {
            id: 'w32d1-q1',
            question: { vi: 'Người nói bị đau ở đâu?', en: 'What is wrong with the speaker?' },
            options: ['Đau bụng', 'Đau đầu và đau họng', 'Đau lưng'],
            correctIndex: 1,
            explanation: { vi: 'Audio nói: "I have a bad headache and a sore throat today."', en: 'A headache and a sore throat.' },
          },
        ],
      },
    },
    {
      dayNumber: 2,
      slug: 'pharmacy-listening',
      title: { vi: 'Tại hiệu thuốc (Nghe sâu & Hiểu hướng dẫn)', en: 'At the Pharmacy (Deep Listening)' },
      subtitle: { vi: 'Nghe liều uống thuốc & lời dặn của dược sĩ', en: 'Understand dosage & pharmacist advice' },
      goal: {
        vi: 'Nghe hiểu hướng dẫn uống thuốc (mấy viên, sau ăn, uống nhiều nước).',
        en: 'Understand basic medicine instructions.',
      },
      intro: {
        vi: 'Nghe cuộc trò chuyện giữa khách hàng và dược sĩ xem cần uống thuốc thế nào nhé!',
        en: 'Listen to the pharmacist’s advice and catch the dosage!',
      },
      vocab: [
        { en: 'twice a day', ipa: '/twaɪs ə deɪ/', vi: 'ngày 2 lần', example: 'Take one pill twice a day.' },
        { en: 'after meals', ipa: '/ˈæf.tɚ miːlz/', vi: 'sau bữa ăn', example: 'Take it after meals.' },
        { en: 'plenty of water', ipa: '/ˈplen.ti əv ˈwɔː.tɚ/', vi: 'nhiều nước', example: 'Drink plenty of water.' },
      ],
      patterns: [
        {
          en: 'Take [one pill] [twice a day] [after meals].',
          vi: 'Uống [1 viên] [ngày 2 lần] [sau bữa ăn].',
        },
      ],
      pronunciation: [
        {
          sound: 'twice a day /twaɪs ə deɪ/',
          tip: { vi: 'Nối mượt twice‿a thành "twai-sə".', en: 'Link twice‿a smoothly.' },
          example: 'twice a day · after meals · plenty of water',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hello, can I help you?' },
        { speaker: 'B', text: 'Yes, I have a cough and a sore throat.' },
        { speaker: 'A', text: 'Take this medicine twice a day after meals, and drink plenty of warm water.' },
        { speaker: 'B', text: 'Thank you so much!' },
      ],
      missionSteps: [
        { vi: 'Nghe 3 lần và trả lời câu hỏi liều uống.', en: 'Listen 3 times and answer the dosage check.' },
      ],
      voicePromptEn: 'Take this medicine twice a day after meals and drink plenty of water.',
      voicePromptVi: 'Uống thuốc này ngày 2 lần sau bữa ăn và uống nhiều nước nhé.',
      nextDayTeaser: { vi: 'Ngày 3: Cho lời khuyên bằng should / shouldn’t!', en: 'Day 3: Giving advice with should / shouldn’t!' },
      listeningQuiz: {
        instruction: { vi: 'Dược sĩ dặn uống thuốc thế nào?', en: 'How should the customer take the medicine?' },
        items: [
          {
            id: 'w32d2-q1',
            question: { vi: 'Liều uống thuốc được dặn là gì?', en: 'What is the dosage?' },
            options: ['Ngày 1 lần trước ăn', 'Ngày 2 lần sau bữa ăn', 'Ngày 3 lần trước khi ngủ'],
            correctIndex: 1,
            explanation: { vi: 'Dược sĩ nói: "Take this medicine twice a day after meals."', en: 'Twice a day after meals.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'should-shouldnt-advice',
      title: { vi: 'Đưa lời khuyên sức khỏe: should / shouldn’t', en: 'Giving Advice: Should & Shouldn’t' },
      subtitle: { vi: 'You should rest / You shouldn’t drink cold water', en: 'Give friendly, caring health advice' },
      goal: {
        vi: 'Khuyên bạn bè nên và không nên làm gì khi ốm.',
        en: 'Give clear should / shouldn’t advice.',
      },
      intro: {
        vi: 'Khi bạn bè kêu mệt, chỉ cần "You should + V" (bạn nên) hoặc "You shouldn’t + V" (bạn không nên) là cực kỳ ấm áp!',
        en: 'When a friend feels sick, "You should…" and "You shouldn’t…" sound caring and natural!',
      },
      vocab: [
        { en: 'should / shouldn’t', ipa: '/ʃʊd/ · /ˈʃʊd.ənt/', vi: 'nên / không nên', example: 'You should get some rest.' },
        { en: 'get some rest', ipa: '/ɡet sʌm rest/', vi: 'nghỉ ngơi chút đi', example: 'You should get some rest.' },
        { en: 'see a doctor', ipa: '/siː ə ˈdɑːk.tɚ/', vi: 'đi khám bác sĩ', example: 'You should see a doctor.' },
      ],
      patterns: [
        {
          en: 'You should [get some rest], and you shouldn’t [stay up late].',
          vi: 'Bạn nên [nghỉ ngơi], và không nên [thức khuya].',
        },
      ],
      pronunciation: [
        {
          sound: 'should /ʃʊd/ (chữ l câm)',
          tip: { vi: 'Chữ l trong should hoàn toàn câm — đọc là /ʃʊd/ (shút).', en: 'The letter L in should is silent: /ʃʊd/.' },
          example: 'should · shouldn’t · rest · doctor',
        },
      ],
      audioLines: [
        'You have a fever. You should see a doctor and get some rest.',
        "You have a sore throat, so you shouldn't drink iced water.",
        'You should eat warm soup and sleep early tonight.',
      ],
      missionSteps: [
        { vi: 'Thu âm 1 lời khuyên nên và 1 lời khuyên không nên.', en: 'Record 1 should and 1 shouldn’t tip.' },
      ],
      voicePromptEn: "You have a sore throat. You should drink warm water and you shouldn't stay up late.",
      voicePromptVi: 'Bạn bị đau họng rồi. Bạn nên uống nước ấm và không nên thức khuya.',
      nextDayTeaser: { vi: 'Ngày 4: Thói quen sống khỏe hằng ngày!', en: 'Day 4: Healthy daily habits!' },
    },
    {
      dayNumber: 4,
      slug: 'healthy-habits',
      title: { vi: 'Nói về thói quen giữ gìn sức khỏe', en: 'Talking About Healthy Habits' },
      subtitle: { vi: 'exercise, sleep well, eat vegetables, drink water', en: 'Describe how you stay healthy' },
      goal: {
        vi: 'Kể 3 thói quen giúp bạn khỏe mạnh mỗi ngày.',
        en: 'Share 3 habits that keep you healthy.',
      },
      intro: {
        vi: 'Không chỉ nói lúc ốm — hôm nay học cách nói về lối sống khỏe mỗi ngày!',
        en: 'Not just sick days—talk about how you stay healthy every day!',
      },
      vocab: [
        { en: 'stay healthy', ipa: '/steɪ ˈhel.θi/', vi: 'giữ gìn sức khỏe', example: 'I walk daily to stay healthy.' },
        { en: 'sleep well', ipa: '/sliːp wel/', vi: 'ngủ ngon', example: 'I try to sleep well.' },
      ],
      patterns: [
        {
          en: 'To stay healthy, I [exercise 3 times a week] and [drink lots of water].',
          vi: 'Để khỏe mạnh, mình [tập thể dục 3 lần/tuần] và [uống nhiều nước].',
        },
      ],
      pronunciation: [
        {
          sound: 'healthy /ˈhel.θi/',
          tip: { vi: 'Đặt lưỡi nhẹ giữa răng cho âm /θ/: HEL-thì.', en: 'Use soft /θ/ in heal-thy.' },
          example: 'healthy · exercise · water · sleep',
        },
      ],
      audioLines: [
        'To stay healthy, I walk for 20 minutes every morning.',
        'I also eat fresh vegetables and drink plenty of water.',
      ],
      missionSteps: [
        { vi: 'Thu âm 2 thói quen tốt của bạn.', en: 'Record 2 healthy habits you practice.' },
      ],
      voicePromptEn: 'To stay healthy, I walk every morning, drink plenty of water, and try to sleep 7 hours.',
      voicePromptVi: 'Để giữ sức khỏe, mình đi bộ mỗi sáng, uống nhiều nước và cố gắng ngủ 7 tiếng.',
      nextDayTeaser: { vi: 'Ngày 5: Xin nghỉ ốm lịch sự với sếp / đồng nghiệp!', en: 'Day 5: Calling in sick politely!' },
    },
    {
      dayNumber: 5,
      slug: 'calling-in-sick',
      title: { vi: 'Xin nghỉ ốm lịch sự & Nói rõ tình trạng', en: 'Calling In Sick Politely' },
      subtitle: { vi: 'not feeling well, take a day off, rest at home', en: 'Politely ask for a sick day' },
      goal: {
        vi: 'Nói hoặc nhắn được 3 câu xin nghỉ ốm lịch sự bằng tiếng Anh.',
        en: 'Send or say a polite 3-sentence sick-day message.',
      },
      intro: {
        vi: 'Rất thực tế khi đi làm: cách báo nghỉ ốm ngắn gọn, lịch sự và chuyên nghiệp.',
        en: 'Super practical at work: how to politely take a sick day.',
      },
      vocab: [
        { en: 'not feeling well', ipa: '/nɑːt ˈfiː.lɪŋ wel/', vi: 'thấy không khỏe', example: "I'm not feeling well today." },
        { en: 'take a day off', ipa: '/teɪk ə deɪ ɔːf/', vi: 'xin nghỉ một ngày', example: 'May I take a day off?' },
      ],
      patterns: [
        {
          en: "Sorry, I'm not feeling well today. I have [a fever], so I need to [take a day off].",
          vi: 'Xin lỗi, hôm nay mình thấy không khỏe. Mình bị [sốt] nên cần [nghỉ một ngày].',
        },
      ],
      pronunciation: [
        {
          sound: 'day off /deɪ ɔːf/',
          tip: { vi: 'Nối mượt day‿off.', en: 'Link day‿off smoothly.' },
          example: 'not feeling well · day off · fever',
        },
      ],
      audioLines: [
        "Hi Sarah, I'm not feeling well this morning. I have a fever and a sore throat.",
        'May I take a day off to rest? I will check urgent messages from home.',
      ],
      missionSteps: [
        { vi: 'Thu âm lời nhắn xin nghỉ ốm tự nhiên.', en: 'Record a polite sick-day message.' },
      ],
      voicePromptEn: "Hi, I'm not feeling well today. I have a fever, so may I take a day off to rest?",
      voicePromptVi: 'Chào bạn, hôm nay mình thấy không khỏe. Mình bị sốt nên cho mình xin nghỉ 1 ngày nhé?',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill Sức khỏe & Lời khuyên!', en: 'Day 6: Health Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'week32-drill',
      title: { vi: 'Phản xạ nhanh Sức khỏe & Lời khuyên', en: 'Speed Drill: Health & Advice' },
      subtitle: { vi: 'Nói triệu chứng & khuyên should / shouldn’t trong 4 giây', en: 'Respond with symptoms & advice in 4 seconds' },
      goal: {
        vi: 'Phản xạ nhanh khi hỏi thăm sức khỏe.',
        en: 'Give instant caring advice in under 4 seconds.',
      },
      intro: {
        vi: 'Luyện phản xạ 4 tình huống sức khỏe quen thuộc!',
        en: 'Practice 4 everyday health prompts!',
      },
      vocab: [
        { en: 'Get well soon!', ipa: '/ɡet wel suːn/', vi: 'Chúc mau khỏe nhé!', example: 'Take care and get well soon!' },
      ],
      patterns: [
        {
          en: 'You should […]. Get well soon!',
          vi: 'Bạn nên […]. Chúc mau khỏe nhé!',
        },
      ],
      pronunciation: [
        {
          sound: 'Get well soon!',
          tip: { vi: 'Âm /uː/ ở soon rõ và ấm áp.', en: 'Keep soon warm and clear.' },
          example: 'Get well soon · headache · should',
        },
      ],
      audioLines: [
        'I have a headache. You should get some rest!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 4 câu Speed Drill bên dưới.', en: 'Complete all 4 Speed Drill prompts.' },
      ],
      voicePromptEn: 'You have a cough? You should drink warm water and get well soon!',
      voicePromptVi: 'Bạn bị ho à? Bạn nên uống nước ấm và chúc mau khỏe nhé!',
      nextDayTeaser: { vi: 'Ngày 7: Đóng vai đi khám / mua thuốc!', en: 'Day 7: Clinic & Pharmacy Role-Play!' },
      speedDrill: [
        { id: 'w32-sd1', promptEn: "What's wrong? You look pale.", promptVi: 'Bạn bị sao vậy? Trông hơi mệt.', sampleAnswerEn: 'I have a bad headache.', sampleAnswerVi: 'Mình bị đau đầu quá.', targetSeconds: 4 },
        { id: 'w32-sd2', promptEn: 'I have a sore throat. What should I do?', promptVi: 'Mình bị đau họng, nên làm gì?', sampleAnswerEn: 'You should drink warm water.', sampleAnswerVi: 'Bạn nên uống nước ấm.', targetSeconds: 4 },
        { id: 'w32-sd3', promptEn: 'Should I drink iced coffee with a cough?', promptVi: 'Đang ho có nên uống cà phê đá không?', sampleAnswerEn: "No, you shouldn't. Drink warm tea!", sampleAnswerVi: 'Không nên đâu. Uống trà ấm đi!', targetSeconds: 5 },
        { id: 'w32-sd4', promptEn: 'How do you stay healthy?', promptVi: 'Bạn giữ sức khỏe bằng cách nào?', sampleAnswerEn: 'I walk every day and sleep well.', sampleAnswerVi: 'Mình đi bộ mỗi ngày và ngủ đủ.', targetSeconds: 4 },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week32-roleplay',
      title: { vi: 'Nhập vai: Đi mua thuốc ở hiệu thuốc', en: 'Role-Play: At the Pharmacy' },
      subtitle: { vi: 'Kể triệu chứng và hỏi cách uống thuốc 4 lượt', en: '4-turn pharmacy visit dialogue' },
      goal: {
        vi: 'Tự tin trao đổi triệu chứng và hỏi liều dùng tại hiệu thuốc.',
        en: 'Describe symptoms and confirm dosage at a pharmacy.',
      },
      intro: {
        vi: 'Đóng vai khách hàng đến hiệu thuốc gặp dược sĩ Anna nhé!',
        en: 'Role-play visiting pharmacist Anna at the counter!',
      },
      vocab: [
        { en: 'How should I take it?', ipa: '/haʊ ʃʊd aɪ teɪk ɪt/', vi: 'Tôi uống thuốc này thế nào?', example: 'How should I take this medicine?' },
      ],
      patterns: [
        {
          en: 'I have [a cough]. How should I take this medicine?',
          vi: 'Tôi bị [ho]. Tôi nên uống thuốc này thế nào?',
        },
      ],
      pronunciation: [
        {
          sound: 'take it /teɪk ɪt/',
          tip: { vi: 'Nối mượt take‿it.', en: 'Link take‿it smoothly.' },
          example: 'take it · twice a day · after meals',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hello! How can I help you today?' },
        { speaker: 'B', text: 'Hi, I have a sore throat and a mild fever.' },
        { speaker: 'A', text: 'Take this medicine twice a day after meals, and get plenty of rest.' },
        { speaker: 'B', text: 'Got it, thank you!' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành đóng vai với dược sĩ Anna và tự đánh giá.', en: 'Complete the role-play and self-assess.' },
      ],
      voicePromptEn: 'Hi, I have a sore throat and a cough. How should I take this medicine? Thank you!',
      voicePromptVi: 'Chào bạn, tôi bị đau họng và ho. Tôi uống thuốc này thế nào? Cảm ơn nhé!',
      nextDayTeaser: { vi: 'Tuần 33: Công việc & Yêu cầu lịch sự (Can / Could you…?)!', en: 'Week 33: Work & Polite Requests!' },
      rolePlay: {
        scenario: { vi: 'Mua thuốc cảm/ho tại quầy thuốc với dược sĩ Anna.', en: 'Visiting pharmacist Anna for cold medicine.' },
        partnerName: 'Anna',
        learnerRole: 'Khách hàng (Customer)',
        lines: [
          { speaker: 'partner', en: 'Hello! What seems to be the problem today?', vi: 'Chào bạn! Hôm nay bạn thấy trong người thế nào?' },
          { speaker: 'learner', en: 'I have a cough and a sore throat.', vi: 'Tôi bị ho và đau họng.' },
          { speaker: 'partner', en: 'Okay. Take this medicine twice a day after meals, and drink warm water.', vi: 'Vâng. Bạn uống thuốc này ngày 2 lần sau ăn và uống nước ấm nhé.' },
          { speaker: 'learner', en: 'Got it, thank you very much!', vi: 'Tôi hiểu rồi, cảm ơn bạn nhiều!' },
        ],
      },
      rubricCriteria: [
          { id: 'w32-c1', label: { vi: 'Nói đúng triệu chứng với I have a…', en: 'Stated symptoms accurately' }, description: { vi: 'Tự đánh giá mức độ trôi chảy khi thực hành.', en: 'Self-assess your fluency during practice.' }, maxPoints: 5 },
          { id: 'w32-c2', label: { vi: 'Đọc đúng should (chữ l câm)', en: 'Pronounced should without L' }, description: { vi: 'Tự đánh giá mức độ trôi chảy khi thực hành.', en: 'Self-assess your fluency during practice.' }, maxPoints: 5 },
        ],
    },
  ],
});

const WEEK_33 = buildWeekLessons({
  weekNumber: 33,
  level: 'Level A1 Daily',
  weekTitleVi: 'Công việc & Yêu cầu lịch sự',
  weekTitleEn: 'Work & Polite Requests',
  days: [
    {
      dayNumber: 1,
      slug: 'polite-could-you',
      title: { vi: 'Nhờ vả lịch sự trong công việc với Could you…?', en: 'Polite Workplace Requests with Could You…?' },
      subtitle: { vi: 'Could you send / check / help / explain… please?', en: 'Sound polite and professional at work' },
      goal: {
        vi: 'Biết dùng Could you…? để nhờ đồng nghiệp hỗ trợ thật lịch sự.',
        en: 'Use Could you…? for polite, professional requests.',
      },
      intro: {
        vi: 'Thay vì ra lệnh "Send me the file!", chỉ cần thêm "Could you… please?" là câu nhờ vả nghe chuyên nghiệp và dễ chịu hơn hẳn!',
        en: 'Instead of a blunt command, "Could you… please?" sounds friendly, polite, and professional!',
      },
      vocab: [
        { en: 'Could you…?', ipa: '/kʊd juː/', vi: 'Bạn có thể … giúp mình không?', example: 'Could you check this report, please?' },
        { en: 'send / forward', ipa: '/send/ · /ˈfɔːr.wɚd/', vi: 'gửi / chuyển tiếp', example: 'Could you send me the link?' },
        { en: 'explain', ipa: '/ɪkˈspleɪn/', vi: 'giải thích', example: 'Could you explain this part?' },
        { en: 'update', ipa: '/ˈʌp.deɪt/', vi: 'cập nhật', example: 'Please send me a quick update.' },
        { en: 'sure / certainly', ipa: '/ʃʊr/ · /ˈsɝː.tən.li/', vi: 'chắc chắn rồi', example: 'Sure, happy to help!' },
      ],
      patterns: [
        {
          en: 'Could you [check this email] for me, please?',
          vi: 'Bạn có thể [kiểm tra email này] giúp mình được không?',
        },
      ],
      pronunciation: [
        {
          sound: 'Could you…? → /ˈkʊdʒə/',
          tip: { vi: 'Chữ l trong could câm (giống should), và could‿you nối nhẹ thành "cú-chơ".', en: 'Silent L in could; link could‿you as /ˈkʊdʒə/.' },
          example: 'Could you send · Could you check · explain',
        },
      ],
      audioLines: [
        'Hi Minh, could you send me the updated file, please?',
        'Could you check these numbers before 3 p.m.?',
        'Could you explain this step one more time?',
        'Sure, I will send it to you right now!',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu và trả lời câu hỏi kiểm tra.', en: 'Listen and complete the quiz.' },
        { vi: 'Thu âm 2 câu nhờ đồng nghiệp dùng Could you… please?', en: 'Record 2 polite requests using Could you… please?' },
      ],
      voicePromptEn: 'Hi, could you check this report for me, please? Could you send me a quick update?',
      voicePromptVi: 'Chào bạn, bạn kiểm tra giúp mình báo cáo này được không? Cho mình xin cập nhật nhanh nhé?',
      nextDayTeaser: { vi: 'Ngày 2: Nghe trao đổi công việc giữa 2 đồng nghiệp!', en: 'Day 2: Workplace request listening!' },
      listeningQuiz: {
        instruction: { vi: 'Người nói cần kiểm tra các con số trước mấy giờ?', en: 'By when should the numbers be checked?' },
        items: [
          {
            id: 'w33d1-q1',
            question: { vi: 'Deadline kiểm tra số liệu là khi nào?', en: 'When is the deadline?' },
            options: ['Trước 12 giờ trưa', 'Trước 3 giờ chiều', 'Ngày mai'],
            correctIndex: 1,
            explanation: { vi: 'Audio nói: "Could you check these numbers before 3 p.m.?"', en: 'Before 3 p.m.' },
          },
        ],
      },
    },
    {
      dayNumber: 2,
      slug: 'work-requests-listening',
      title: { vi: 'Nghe sâu: Trao đổi công việc & Xử lý gấp', en: 'Deep Listening: Quick Workplace Sync' },
      subtitle: { vi: 'Nghe hiểu yêu cầu, thời hạn & câu trả lời lịch sự', en: 'Catch deadlines and polite responses' },
      goal: {
        vi: 'Nghe bắt được yêu cầu, deadline và cách từ chối/hẹn giờ khéo.',
        en: 'Catch action items, deadlines, and polite pushback.',
      },
      intro: {
        vi: 'Nghe đoạn trao đổi giữa sếp và nhân viên xem việc gì cần ưu tiên trước nhé!',
        en: 'Listen to a quick sync between a manager and teammate!',
      },
      vocab: [
        { en: 'by 4 p.m.', ipa: '/baɪ fɔːr piː em/', vi: 'trước 4 giờ chiều', example: 'Can you finish it by 4 p.m.?' },
        { en: 'right now', ipa: '/raɪt naʊ/', vi: 'ngay bây giờ', example: "I'm working on it right now." },
        { en: 'let me know', ipa: '/let miː noʊ/', vi: 'báo cho mình biết', example: 'Let me know when it is ready.' },
      ],
      patterns: [
        {
          en: "I'm working on it right now. I'll let you know [by 4 p.m.].",
          vi: 'Mình đang làm ngay đây. Mình sẽ báo bạn [trước 4 giờ chiều].',
        },
      ],
      pronunciation: [
        {
          sound: 'let me know',
          tip: { vi: 'Đọc nhanh mượt: le-mi-nôu.', en: 'Keep let me know smooth and natural.' },
          example: 'by 4 p.m. · right now · let me know',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hi Lan, could you please share the client list by 4 p.m.?' },
        { speaker: 'B', text: "Sure! I'm updating two phone numbers right now." },
        { speaker: 'A', text: 'Great, thank you. Just let me know once you send it.' },
        { speaker: 'B', text: 'Will do!' },
      ],
      missionSteps: [
        { vi: 'Nghe 3 lần và trả lời câu hỏi.', en: 'Listen 3 times and complete the check.' },
      ],
      voicePromptEn: "Sure! I'm updating the file right now, and I'll let you know by 4 p.m.",
      voicePromptVi: 'Chắc chắn rồi! Mình đang cập nhật file ngay đây và sẽ báo bạn trước 4 giờ chiều.',
      nextDayTeaser: { vi: 'Ngày 3: Xin phép & Hẹn giờ khéo khi đang bận!', en: 'Day 3: Polite delay & scheduling!' },
      listeningQuiz: {
        instruction: { vi: 'Lan đang làm gì trước khi gửi danh sách khách hàng?', en: 'What is Lan doing before sending the client list?' },
        items: [
          {
            id: 'w33d2-q1',
            question: { vi: 'Lan đang sửa gì?', en: 'What is Lan updating?' },
            options: ['Cập nhật giá sản phẩm', 'Cập nhật 2 số điện thoại', 'Viết báo cáo mới'],
            correctIndex: 1,
            explanation: { vi: 'Lan nói: "I\'m updating two phone numbers right now."', en: 'Updating two phone numbers.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'polite-delay-work',
      title: { vi: 'Khi đang bận: Cách hẹn giờ khéo léo', en: 'When Busy: Polite Delays & ETAs' },
      subtitle: { vi: "I'm in a meeting / Give me 10 minutes / I'll get back to you", en: 'Respond politely when you cannot reply immediately' },
      goal: {
        vi: 'Không im lặng hay nói "I’m busy!" cục lốc — biết hẹn giờ lại thật khéo.',
        en: 'Give a polite ETA instead of saying a blunt "I’m busy!"',
      },
      intro: {
        vi: 'Trong công việc, nói "Give me 10 minutes" hoặc "I’ll get back to you soon" chuyên nghiệp hơn nhiều so với "Wait!".',
        en: 'Saying "Give me 10 minutes" or "I’ll get back to you" sounds much more professional than "Wait!"',
      },
      vocab: [
        { en: 'Give me 10 minutes', ipa: '/ɡɪv miː ten ˈmɪn.ɪts/', vi: 'cho mình 10 phút nhé', example: 'Could you give me 10 minutes?' },
        { en: 'get back to you', ipa: '/ɡet bæk tuː juː/', vi: 'phản hồi lại bạn', example: "I'll get back to you shortly." },
      ],
      patterns: [
        {
          en: "I'm in a quick meeting right now—I'll get back to you [in 15 minutes].",
          vi: 'Mình đang họp nhanh một chút — mình sẽ nhắn lại bạn [sau 15 phút].',
        },
      ],
      pronunciation: [
        {
          sound: 'minutes /ˈmɪn.ɪts/',
          tip: { vi: 'Nhấn âm đầu MI, không đọc là "mi-nút": MI-nịts.', en: 'Stress MIN: MIN-its (not mi-noot).' },
          example: 'minutes · get back to you · shortly',
        },
      ],
      audioLines: [
        "Sorry, I'm in a meeting right now. I'll get back to you in 15 minutes.",
        'Could you give me ten minutes? I am finishing another email.',
      ],
      missionSteps: [
        { vi: 'Thu âm 1 câu hẹn giờ lại khi đang họp.', en: 'Record 1 polite ETA sentence.' },
      ],
      voicePromptEn: "Sorry, I'm in a quick meeting right now. Give me ten minutes and I'll get back to you.",
      voicePromptVi: 'Xin lỗi, mình đang họp nhanh một chút. Cho mình 10 phút rồi mình nhắn lại bạn nhé.',
      nextDayTeaser: { vi: 'Ngày 4: Nhắn tin công việc ngắn gọn, rõ ý!', en: 'Day 4: Short work messages!' },
    },
    {
      dayNumber: 4,
      slug: 'short-work-messages',
      title: { vi: 'Nhắn tin công việc ngắn gọn trên Slack / Email', en: 'Short Workplace Messages' },
      subtitle: { vi: 'Attached is… / Please find… / Thanks in advance!', en: 'Write & speak crisp work updates' },
      goal: {
        vi: 'Nắm 3 cụm mở đầu & kết thúc tin nhắn công việc chuẩn chỉnh.',
        en: 'Use 3 crisp workplace message openers & closers.',
      },
      intro: {
        vi: 'Tin nhắn công việc hay nhất là ngắn, rõ việc, và lịch sự!',
        en: 'The best work messages are short, clear, and polite!',
      },
      vocab: [
        { en: 'Please check', ipa: '/pliːz tʃek/', vi: 'Vui lòng kiểm tra', example: 'Please check the attached file.' },
        { en: 'Thanks in advance', ipa: '/θæŋks ɪn ədˈvæns/', vi: 'Cảm ơn trước nhé', example: 'Thanks in advance for your help!' },
      ],
      patterns: [
        {
          en: 'Hi [Alex], could you please [review this file] by [Friday]? Thanks in advance!',
          vi: 'Chào [Alex], bạn [xem giúp file này] trước [thứ Sáu] nhé? Cảm ơn trước nha!',
        },
      ],
      pronunciation: [
        {
          sound: 'Thanks in advance',
          tip: { vi: 'Đọc rõ âm /θ/ của Thanks và nối Thanks‿in‿advance.', en: 'Link Thanks‿in‿advance smoothly.' },
          example: 'Thanks in advance · attached · review',
        },
      ],
      audioLines: [
        'Hi team, please check the updated schedule for next week.',
        'Could you review these two slides before 2 p.m.? Thanks in advance!',
      ],
      missionSteps: [
        { vi: 'Đọc to 2 mẫu tin nhắn công việc cho trôi chảy.', en: 'Read the 2 work messages aloud smoothly.' },
      ],
      voicePromptEn: 'Hi team, could you please check the updated file by 2 p.m.? Thanks in advance!',
      voicePromptVi: 'Chào mọi người, mọi người kiểm tra giúp file mới trước 2 giờ chiều nhé? Cảm ơn trước!',
      nextDayTeaser: { vi: 'Ngày 5: Phối hợp nhóm bằng tiếng Anh!', en: 'Day 5: Team collaboration phrases!' },
    },
    {
      dayNumber: 5,
      slug: 'team-collaboration',
      title: { vi: 'Trao đổi & Phối hợp công việc hằng ngày', en: 'Daily Team Collaboration' },
      subtitle: { vi: 'Do you need a hand? / Let’s double-check / Sounds like a plan', en: 'Collaborate naturally with coworkers' },
      goal: {
        vi: 'Chủ động đề nghị giúp đỡ và xác nhận công việc với đồng nghiệp.',
        en: 'Offer help and confirm plans with teammates.',
      },
      intro: {
        vi: 'Thêm 3 câu giao tiếp văn phòng siêu tự nhiên giúp bạn ghi điểm trong mắt đồng nghiệp quốc tế!',
        en: 'Add 3 natural team phrases that international colleagues love!',
      },
      vocab: [
        { en: 'need a hand', ipa: '/niːd ə hænd/', vi: 'cần giúp một tay', example: 'Do you need a hand with that?' },
        { en: 'double-check', ipa: '/ˌdʌb.əlˈtʃek/', vi: 'kiểm tra lại lần nữa', example: "Let's double-check the numbers." },
      ],
      patterns: [
        {
          en: "Do you need a hand? Let's [double-check] this together.",
          vi: 'Bạn có cần giúp một tay không? Tụi mình [kiểm tra lại] cái này cùng nhau nhé.',
        },
      ],
      pronunciation: [
        {
          sound: 'need a hand /niːdə hænd/',
          tip: { vi: 'Nối mượt need‿a.', en: 'Link need‿a smoothly.' },
          example: 'need a hand · double-check · together',
        },
      ],
      audioLines: [
        'Hey, do you need a hand with those boxes?',
        "Let's double-check the time before sending the invite.",
      ],
      missionSteps: [
        { vi: 'Thu âm 2 câu đề nghị hỗ trợ đồng nghiệp.', en: 'Record 2 helpful team phrases.' },
      ],
      voicePromptEn: "Do you need a hand? Let's double-check the schedule together.",
      voicePromptVi: 'Bạn có cần giúp một tay không? Cùng kiểm tra lại lịch trình nhé.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill nhờ vả & phản hồi công việc!', en: 'Day 6: Work Requests Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'week33-drill',
      title: { vi: 'Phản xạ nhanh Yêu cầu & Phản hồi công việc', en: 'Speed Drill: Work Requests' },
      subtitle: { vi: 'Could you…? / Give me 10 minutes / I’ll send it right away', en: '4-second workplace request reflexes' },
      goal: {
        vi: 'Phản xạ tự nhiên khi nhờ hoặc được nhờ việc ở văn phòng.',
        en: 'Respond rapidly to workplace requests.',
      },
      intro: {
        vi: '4 tình huống văn phòng nhanh — trả lời lịch sự dưới 5 giây!',
        en: '4 quick office prompts—respond politely under 5 seconds!',
      },
      vocab: [
        { en: 'Will do!', ipa: '/wɪl duː/', vi: 'Sẽ làm ngay!', example: 'Send it by 3? Will do!' },
      ],
      patterns: [
        {
          en: 'Could you […], please? — Sure, will do!',
          vi: 'Bạn làm giúp mình […] nhé? — Được, làm ngay!',
        },
      ],
      pronunciation: [
        {
          sound: 'Could you…? /ˈkʊdʒə/',
          tip: { vi: 'Giữ nhịp nhẹ và lịch sự.', en: 'Keep tone warm and polite.' },
          example: 'Could you · Will do · minutes',
        },
      ],
      audioLines: [
        'Could you send me the link? Sure, will do!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 4 câu Speed Drill bên dưới.', en: 'Finish all 4 Speed Drill prompts.' },
      ],
      voicePromptEn: "Could you check this file, please? Sure, give me ten minutes and I'll send an update.",
      voicePromptVi: 'Bạn kiểm tra giúp file này nhé? Được, cho mình 10 phút rồi mình gửi cập nhật nhé.',
      nextDayTeaser: { vi: 'Ngày 7: Đóng vai trao đổi công việc 4 lượt!', en: 'Day 7: Workplace Request Role-Play!' },
      speedDrill: [
        { id: 'w33-sd1', promptEn: 'How do you ask a coworker to check your report politely?', promptVi: 'Nhờ đồng nghiệp kiểm tra báo cáo thật lịch sự?', sampleAnswerEn: 'Could you check my report, please?', sampleAnswerVi: 'Bạn kiểm tra giúp báo cáo của mình nhé?', targetSeconds: 4 },
        { id: 'w33-sd2', promptEn: 'Your manager asks for an update, and you need 10 minutes.', promptVi: 'Sếp hỏi cập nhật, bạn cần 10 phút nữa.', sampleAnswerEn: "Give me 10 minutes and I'll send it.", sampleAnswerVi: 'Cho em 10 phút nữa em gửi nhé.', targetSeconds: 5 },
        { id: 'w33-sd3', promptEn: 'Could you share the meeting link with me?', promptVi: 'Bạn gửi giúp mình link họp nhé?', sampleAnswerEn: "Sure, I'll send it right away!", sampleAnswerVi: 'Được chứ, mình gửi ngay đây!', targetSeconds: 4 },
        { id: 'w33-sd4', promptEn: 'Your coworker looks busy with heavy boxes.', promptVi: 'Đồng nghiệp đang bê đồ nặng, bạn hỏi giúp thế nào?', sampleAnswerEn: 'Do you need a hand with that?', sampleAnswerVi: 'Bạn có cần mình giúp một tay không?', targetSeconds: 4 },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week33-roleplay',
      title: { vi: 'Nhập vai: Nhờ đồng nghiệp kiểm tra & chốt deadline', en: 'Role-Play: Quick Team Request' },
      subtitle: { vi: 'Hội thoại 4 lượt lịch sự chốn công sở', en: '4-turn office collaboration dialogue' },
      goal: {
        vi: 'Trao đổi yêu cầu công việc trôi chảy, chuyên nghiệp.',
        en: 'Handle workplace requests smoothly and politely.',
      },
      intro: {
        vi: 'Đóng vai trao đổi nhanh với đồng nghiệp David về bản báo cáo chiều nay!',
        en: 'Role-play a quick afternoon check-in with coworker David!',
      },
      vocab: [
        { en: 'Happy to help!', ipa: '/ˈhæp.i tuː help/', vi: 'Rất vui được giúp!', example: 'No problem, happy to help!' },
      ],
      patterns: [
        {
          en: 'Could you […], please? — Happy to help!',
          vi: 'Bạn làm giúp mình […] nhé? — Rất vui được giúp!',
        },
      ],
      pronunciation: [
        {
          sound: 'Happy to help!',
          tip: { vi: 'Nhấn HAP và HELP nghe thân thiện, cởi mở.', en: 'Stress HAP and HELP warmly.' },
          example: 'Happy to help · Could you · by 4 p.m.',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hi David, do you have a minute?' },
        { speaker: 'B', text: 'Sure! How can I help?' },
        { speaker: 'A', text: 'Could you please double-check these two slides by 4 p.m.?' },
        { speaker: 'B', text: 'Happy to help! I will send you my notes shortly.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành đóng vai với David và tự chấm Rubric.', en: 'Finish the role-play and self-assess.' },
      ],
      voicePromptEn: 'Hi David, could you please double-check these slides by 4 p.m.? Thanks in advance!',
      voicePromptVi: 'Chào David, bạn kiểm tra lại giúp mình mấy slide này trước 4 giờ chiều nhé? Cảm ơn trước!',
      nextDayTeaser: { vi: 'Tuần 34: Gọi điện & Đặt lịch hẹn nâng cao!', en: 'Week 34: Phone Calls & Appointments (A1)!' },
      rolePlay: {
        scenario: { vi: 'Nhờ đồng nghiệp David xem giúp slide trước giờ họp.', en: 'Asking David to review slides before a meeting.' },
        partnerName: 'David',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Hey! Everything okay?', vi: 'Này! Mọi thứ ổn chứ?' },
          { speaker: 'learner', en: 'Yes! Could you please double-check my report by 4 p.m.?', vi: 'Ổn! Bạn kiểm tra lại giúp mình báo cáo trước 4 giờ chiều nhé?' },
          { speaker: 'partner', en: 'Sure, happy to help! Anything else?', vi: 'Được chứ, rất sẵn lòng! Còn gì nữa không?' },
          { speaker: 'learner', en: 'That is all. Thanks in advance!', vi: 'Vậy thôi ạ. Cảm ơn bạn trước nhé!' },
        ],
      },
      rubricCriteria: [
          { id: 'w33-c1', label: { vi: 'Dùng Could you… please? lịch sự', en: 'Used Could you… please? politely' }, description: { vi: 'Tự đánh giá mức độ trôi chảy khi thực hành.', en: 'Self-assess your fluency during practice.' }, maxPoints: 5 },
          { id: 'w33-c2', label: { vi: 'Biết hẹn giờ cụ thể (by 4 p.m., in 10 minutes)', en: 'Gave clear times and ETAs' }, description: { vi: 'Tự đánh giá mức độ trôi chảy khi thực hành.', en: 'Self-assess your fluency during practice.' }, maxPoints: 5 },
        ],
    },
  ],
});

export const WEEKS_30_TO_33: LessonDay[] = [
  ...WEEK_30,
  ...WEEK_31,
  ...WEEK_32,
  ...WEEK_33,
];
