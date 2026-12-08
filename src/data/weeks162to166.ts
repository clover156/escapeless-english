import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_162 = buildWeekLessons({
  weekNumber: 162,
  level: 'Level A2→B1',
  weekTitleVi: 'Tương lai tiếp diễn & Dự định dài hạn',
  weekTitleEn: 'Future Continuous & Long-Term Plans',
  days: [
    {
      dayNumber: 1,
      slug: 'future-continuous-actions-in-progress',
      title: { vi: 'Tương lai tiếp diễn: will be + V-ing', en: 'Future Continuous: Actions in Progress' },
      subtitle: { vi: 'This time next week, I will be flying to Seoul', en: 'Picture an action happening at a future time' },
      goal: {
        vi: 'Dùng "will be + V-ing" để mô tả hành động đang diễn ra tại một thời điểm cụ thể trong tương lai.',
        en: 'Use "will be + V-ing" for actions in progress at a specific future moment.',
      },
      intro: {
        vi: 'Thay vì chỉ nói "I will fly to Seoul tomorrow", người bản xứ nói "This time tomorrow, I will be flying to Seoul" để tạo cảm giác sống động, hình dung ngay khoảnh khắc đang diễn ra.',
        en: 'To picture a future moment vividly, use "will be + V-ing": "This time tomorrow, I will be flying to Seoul."',
      },
      vocab: [
        { en: 'this time next week', ipa: '/ðɪs taɪm nekst wiːk/', vi: 'vào giờ này tuần sau', example: 'This time next week, we will be relaxing on the beach.', exampleVi: 'Vào giờ này tuần sau, chúng tôi sẽ đang thư giãn trên bãi biển.' },
        { en: 'in two months', ipa: '/ɪn tuː mʌnθs/', vi: 'trong vòng hai tháng nữa', example: 'In two months, I will be starting my new job.', exampleVi: 'Hai tháng nữa, tôi sẽ bắt đầu công việc mới.' },
        { en: 'attend', ipa: '/əˈtend/', vi: 'tham dự', example: 'At 10 a.m., I will be attending a workshop.', exampleVi: 'Lúc 10 giờ sáng, tôi sẽ đang tham dự một buổi hội thảo.' },
        { en: 'commute', ipa: '/kəˈmjuːt/', vi: 'di chuyển đi làm hằng ngày', example: 'By next year, fewer people will be commuting daily.', exampleVi: 'Sang năm tới, sẽ có ít người phải đi làm hằng ngày hơn.' },
      ],
      patterns: [
        {
          en: 'This time [tomorrow / next year], I will be [V-ing]...',
          vi: 'Vào giờ này [ngày mai / năm tới], tôi sẽ đang [làm gì]...',
        },
        {
          en: 'At [9 a.m. on Monday], we will be [V-ing].',
          vi: 'Vào lúc [9 giờ sáng thứ Hai], chúng tôi sẽ đang [làm gì].',
        },
      ],
      pronunciation: [
        {
          sound: 'I’ll be /aɪl biː/ · we’ll be /wiːl biː/',
          ipa: '/aɪl biː ˈflaɪ.ɪŋ · wiːl biː ˈwɜːrkɪŋ/',
          tip: { vi: 'Rút gọn "I will" thành "I\'ll" /aɪl/ và nối nhẹ sang "be" trước khi nhấn vào động từ V-ing.', en: 'Contract "I will" to "I\'ll", keep "be" light, and stress the main -ing verb.' },
          example: 'I’ll be working · we’ll be traveling',
        },
      ],
      audioLines: [
        'This time tomorrow, I will be sitting on a plane to Tokyo.',
        'At three o clock this afternoon, our team will be reviewing the final designs.',
        'Next summer, my sister will be studying architecture in Melbourne.',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu mẫu và tập đọc dạng rút gọn "I\'ll be / we\'ll be".', en: 'Listen to the 3 lines and practice "I\'ll be / we\'ll be" contractions.' },
      ],
      voicePromptEn: 'This time next month, I will be settling into my new apartment.',
      voicePromptVi: 'Vào giờ này tháng sau, tôi sẽ đang ổn định chỗ ở trong căn hộ mới.',
      nextDayTeaser: { vi: 'Ngày 2: Hỏi lịch trình lịch sự với "Will you be + V-ing?"!', en: 'Day 2: Polite schedule checks with Future Continuous!' },
    },
    {
      dayNumber: 2,
      slug: 'polite-future-questions',
      title: { vi: 'Hỏi lịch trình lịch sự: Will you be + V-ing?', en: 'Polite Questions: Will you be + V-ing?' },
      subtitle: { vi: 'Hỏi khéo kế hoạch của người khác mà không gây áp lực', en: 'Ask about someone’s plans politely without sounding pushy' },
      goal: {
        vi: 'Dùng "Will you be + V-ing?" để hỏi lịch trình hoặc nhờ vả một cách lịch sự, tự nhiên.',
        en: 'Use "Will you be + V-ing?" for polite schedule checks and favors.',
      },
      intro: {
        vi: 'So với "Are you going to go to the store?", câu "Will you be passing by the store?" nghe nhẹ nhàng và lịch sự hơn rất nhiều khi muốn nhờ ai tiện đường mua giúp đồ.',
        en: '"Will you be passing by the store?" sounds much softer and more polite than "Are you going to the store?" when asking for a small favor.',
      },
      vocab: [
        { en: 'pass by', ipa: '/pæs baɪ/', vi: 'đi ngang qua', example: 'Will you be passing by the post office later?', exampleVi: 'Lát nữa bạn có tiện đi ngang qua bưu điện không?' },
        { en: 'drop by', ipa: '/drɑːp baɪ/', vi: 'ghé qua chốc lát', example: 'Will you be dropping by the office on Friday?', exampleVi: 'Thứ Sáu bạn có ghé qua văn phòng không?' },
        { en: 'join', ipa: '/dʒɔɪn/', vi: 'tham gia cùng', example: 'Will your brother be joining us for dinner?', exampleVi: 'Anh trai bạn có ăn tối cùng tụi mình không?' },
        { en: 'use', ipa: '/juːz/', vi: 'dùng, sử dụng', example: 'Will you be using the conference room at two?', exampleVi: 'Lúc 2 giờ bạn có dùng phòng họp không?' },
      ],
      patterns: [
        {
          en: 'Will you be [passing by / using] [place/thing] later?',
          vi: 'Lát nữa bạn có [đi ngang qua / dùng] [nơi/vật] không?',
        },
      ],
      pronunciation: [
        {
          sound: 'Will you be /wɪl juː biː/',
          ipa: '/wɪl jə biː/',
          tip: { vi: '"You" đọc lướt nhẹ thành /jə/ trong câu hỏi nhanh, lên giọng nhẹ ở cuối câu Yes/No.', en: 'Reduce "you" to /jə/ and rise gently at the end of the Yes/No question.' },
          example: 'Will you be using the car tonight?',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Kim', text: 'Hey Ben, will you be using the meeting room at three o clock?' },
        { speaker: 'B', speakerLabel: 'Ben', text: 'No, I will be working from home all afternoon. Feel free to book it!' },
        { speaker: 'A', speakerLabel: 'Kim', text: 'Thanks! Also, will you be coming to the team lunch on Friday?' },
        { speaker: 'B', speakerLabel: 'Ben', text: 'Definitely! I would not miss it.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và hoàn thành Listening Quiz.', en: 'Listen to the dialogue and finish the Listening Quiz.' },
      ],
      voicePromptEn: 'Will you be passing by the café later? If so, could you grab me an iced latte?',
      voicePromptVi: 'Lát nữa bạn có đi ngang quán cà phê không? Nếu có thì lấy giúp mình một ly latte đá nhé?',
      nextDayTeaser: { vi: 'Ngày 3: Dự định dài hạn 1–5 năm tới với "hope to / aim to / plan on"!', en: 'Day 3: Long-term career and life plans!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng dựa vào hội thoại.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w162d2-q1',
            question: { vi: 'Chiều nay lúc 3 giờ Ben sẽ làm gì?', en: 'What will Ben be doing at 3:00 this afternoon?' },
            options: ['Using the meeting room', 'Working from home', 'Meeting a client'],
            correctIndex: 1,
            explanation: { vi: 'Ben nói: "I will be working from home all afternoon."', en: 'He will be working from home.' },
          },
          {
            id: 'w162d2-q2',
            question: { vi: 'Ben có tham gia bữa trưa cùng nhóm vào thứ Sáu không?', en: 'Will Ben be joining the team lunch on Friday?' },
            options: ['Yes, definitely', 'No, he is busy', 'He is not sure yet'],
            correctIndex: 0,
            explanation: { vi: 'Ben nói: "Definitely! I would not miss it."', en: 'Yes, definitely.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'long-term-goals-and-milestones',
      title: { vi: 'Dự định dài hạn: plan on, aim to, hope to', en: 'Long-Term Plans: plan on, aim to, hope to' },
      subtitle: { vi: 'Nói về mục tiêu 1–5 năm tới rõ ràng và thực tế', en: 'Share 1-to-5-year goals clearly and realistically' },
      goal: {
        vi: 'Trình bày kế hoạch dài hạn về sự nghiệp, tài chính hoặc học tập ở mức B1.',
        en: 'Express long-term career, financial, and personal goals at B1 depth.',
      },
      intro: {
        vi: 'Để nói về tương lai xa tự nhiên hơn "I will...", hãy kết hợp: "I am aiming to..." (tôi đang đặt mục tiêu), "I plan on + V-ing" (tôi dự định), và "By 2028, I hope to..." (đến năm 2028 tôi hy vọng...).',
        en: 'Go beyond simple "I will" with natural goal phrases: "aiming to", "plan on + V-ing", and "By next year, I hope to...".',
      },
      vocab: [
        { en: 'aim to', ipa: '/eɪm tuː/', vi: 'đặt mục tiêu làm gì', example: 'I aim to save enough for a down payment.', exampleVi: 'Tôi đặt mục tiêu tiết kiệm đủ tiền đặt cọc mua nhà.' },
        { en: 'plan on', ipa: '/plæn ɑːn/', vi: 'dự định (cộng V-ing)', example: 'We plan on launching our own studio next year.', exampleVi: 'Chúng tôi dự định mở studio riêng vào năm tới.' },
        { en: 'expand', ipa: '/ɪkˈspænd/', vi: 'mở rộng', example: 'The company hopes to expand into Southeast Asia.', exampleVi: 'Công ty hy vọng mở rộng sang Đông Nam Á.' },
        { en: 'gain experience', ipa: '/ɡeɪn ɪkˈspɪr.i.əns/', vi: 'tích lũy kinh nghiệm', example: 'I want to gain experience in product management.', exampleVi: 'Tôi muốn tích lũy kinh nghiệm trong mảng quản lý sản phẩm.' },
      ],
      patterns: [
        {
          en: 'Over the next [two years], I am aiming to [verb] and plan on [V-ing].',
          vi: 'Trong [hai năm] tới, tôi đặt mục tiêu [làm gì] và dự định [làm gì].',
        },
      ],
      pronunciation: [
        {
          sound: 'aim to /eɪm tuː/ · expand /ɪkˈspænd/',
          ipa: '/eɪm tə · ɪkˈspænd/',
          tip: { vi: '"Expand" nhấn âm hai /ˈspænd/, bật nhẹ âm /d/ cuối.', en: 'Stress the second syllable in "ex-PAND".' },
          example: 'aim to grow · plan on moving · expand',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Owen', text: 'Where do you see yourself in three years, Linh?' },
        { speaker: 'B', speakerLabel: 'Linh', text: 'By then, I hope to be leading a small UX team and working on international projects.' },
        { speaker: 'A', speakerLabel: 'Owen', text: 'Nice! Are you taking any steps toward that right now?' },
        { speaker: 'B', speakerLabel: 'Linh', text: 'Yes, I plan on taking a leadership course this fall, and I aim to gain more client-facing experience.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm Listening Quiz.', en: 'Listen to the dialogue and finish the Listening Quiz.' },
      ],
      voicePromptEn: 'Over the next two years, I aim to gain leadership experience and plan on taking an advanced course.',
      voicePromptVi: 'Trong hai năm tới, tôi đặt mục tiêu tích lũy kinh nghiệm lãnh đạo và dự định học một khóa nâng cao.',
      nextDayTeaser: { vi: 'Ngày 4: So sánh "will do" vs "will be doing" trong thực tế!', en: 'Day 4: Comparing "will do" vs "will be doing"!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng dựa vào hội thoại.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w162d3-q1',
            question: { vi: 'Trong 3 năm nữa Linh hy vọng mình sẽ làm gì?', en: 'What does Linh hope to be doing in three years?' },
            options: ['Starting her own agency', 'Leading a small UX team', 'Moving abroad permanently'],
            correctIndex: 1,
            explanation: { vi: 'Linh nói: "I hope to be leading a small UX team."', en: 'Leading a small UX team.' },
          },
          {
            id: 'w162d3-q2',
            question: { vi: 'Mùa thu này Linh dự định làm gì?', en: 'What does Linh plan on doing this fall?' },
            options: ['Taking a leadership course', 'Switching departments', 'Hiring two designers'],
            correctIndex: 0,
            explanation: { vi: 'Linh nói: "I plan on taking a leadership course this fall."', en: 'Taking a leadership course.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'will-vs-future-continuous',
      title: { vi: 'Phân biệt: will do vs. will be doing', en: 'Contrast: will do vs. will be doing' },
      subtitle: { vi: 'Quyết định tức thì vs. Hoạt động đang diễn ra theo lịch', en: 'Instant decisions vs. scheduled future moments' },
      goal: {
        vi: 'Phân biệt rõ khi nào dùng "will + V" (quyết định ngay/lời hứa) và "will be + V-ing" (đang diễn ra tại mốc tương lai).',
        en: 'Distinguish instant decisions (will + V) from future actions in progress (will be + V-ing).',
      },
      intro: {
        vi: 'Nếu bạn nói "I will call you at 8" (lúc 8 giờ tôi sẽ bấm máy gọi). Nhưng "At 8, I will be having dinner, so text me" (lúc 8 giờ tôi đang ăn tối dở rồi!).',
        en: '"I will call you at 8" is an action starting at 8. "At 8, I will be having dinner" means dinner is already in progress at 8!',
      },
      vocab: [
        { en: 'in the middle of', ipa: '/ɪn ðə ˈmɪd.əl ʌv/', vi: 'đang ở giữa chừng (việc gì)', example: 'At noon, I will be in the middle of a call.', exampleVi: 'Lúc 12 giờ trưa, tôi sẽ đang họp dở.' },
        { en: 'reach out', ipa: '/riːtʃ aʊt/', vi: 'liên hệ', example: 'I will reach out as soon as I land.', exampleVi: 'Tôi sẽ liên hệ ngay khi hạ cánh.' },
        { en: 'settle in', ipa: '/ˈset.əl ɪn/', vi: 'ổn định chỗ ở/công việc mới', example: 'Next week I will still be settling into my new role.', exampleVi: 'Tuần tới tôi vẫn đang làm quen dần với vai trò mới.' },
      ],
      patterns: [
        {
          en: 'Do not call at [7 p.m.]—I will be [driving home]. I will [call you] once I arrive.',
          vi: 'Đừng gọi lúc [7 giờ tối]—lúc đó tôi đang [lái xe về]. Tôi sẽ [gọi bạn] khi về tới nơi.',
        },
      ],
      pronunciation: [
        {
          sound: 'I’ll call vs. I’ll be calling',
          ipa: '/aɪl kɔːl · aɪl biː ˈkɔːlɪŋ/',
          tip: { vi: 'Nhấn mạnh động từ chính để người nghe phân biệt rõ hai thì.', en: 'Stress the main verb clearly to distinguish both forms.' },
          example: 'I’ll text you later, because at five I’ll be driving.',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Sam', text: 'Can I call you around six tonight to go over the slides?' },
        { speaker: 'B', speakerLabel: 'Maya', text: 'At six I will be commuting home on the train, so the signal might be weak.' },
        { speaker: 'A', speakerLabel: 'Sam', text: 'Got it! How about seven thirty?' },
        { speaker: 'B', speakerLabel: 'Maya', text: 'Seven thirty works! I will be free by then, and I will call you right away.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm Listening Quiz.', en: 'Listen to the dialogue and finish the Listening Quiz.' },
      ],
      voicePromptEn: 'At six I will be commuting home, so I will call you at seven thirty.',
      voicePromptVi: 'Lúc 6 giờ tôi sẽ đang trên đường về nhà, nên tôi sẽ gọi bạn lúc 7 giờ rưỡi.',
      nextDayTeaser: { vi: 'Ngày 5: Nói 1 phút về kế hoạch 5 năm tới!', en: 'Day 5: 1-minute 5-year vision talk!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng dựa vào hội thoại.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w162d4-q1',
            question: { vi: 'Tại sao Maya không nghe máy lúc 6 giờ tối được?', en: 'Why can’t Maya take a call at 6 p.m.?' },
            options: ['She will be having dinner', 'She will be commuting on the train', 'She will be in a meeting'],
            correctIndex: 1,
            explanation: { vi: 'Maya nói: "At six I will be commuting home on the train."', en: 'She will be commuting on the train.' },
          },
          {
            id: 'w162d4-q2',
            question: { vi: 'Mấy giờ họ chốt sẽ gọi điện?', en: 'What time do they agree to call?' },
            options: ['6:30 p.m.', '7:00 p.m.', '7:30 p.m.'],
            correctIndex: 2,
            explanation: { vi: 'Maya nói: "Seven thirty works! I will call you right away."', en: '7:30 p.m.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'week162-vision-monologue',
      title: { vi: 'Tổng hợp: Tầm nhìn & Dự định 1 phút', en: 'Review: 1-Minute Future Vision Talk' },
      subtitle: { vi: 'Kết hợp tương lai tiếp diễn & mục tiêu dài hạn', en: 'Blend Future Continuous with long-term goals' },
      goal: {
        vi: 'Trình bày 1 phút về nơi bạn hình dung mình đang ở trong 3–5 năm tới.',
        en: 'Deliver a 1-minute talk picturing your life and career in 3–5 years.',
      },
      intro: {
        vi: 'Hãy vẽ ra bức tranh tương lai rõ nét bằng "In three years, I will be..." và "I plan on...".',
        en: 'Paint a clear picture of your future using "In three years, I will be..." and "I plan on...".',
      },
      vocab: [
        { en: 'financially independent', ipa: '/faɪˈnæn.ʃəl.i ˌɪn.dɪˈpen.dənt/', vi: 'tự chủ tài chính', example: 'I aim to be financially independent by thirty.', exampleVi: 'Tôi đặt mục tiêu tự chủ tài chính trước tuổi 30.' },
      ],
      patterns: [
        {
          en: 'This time next year, I will be... In five years, I hope to be... To get there, I plan on...',
          vi: 'Giờ này năm sau tôi sẽ đang... 5 năm nữa tôi hy vọng sẽ đang... Để đạt được, tôi dự định...',
        },
      ],
      pronunciation: [
        {
          sound: 'I’ll be living · I’ll be working · plan on',
          ipa: '/aɪl biː ˈlɪvɪŋ · plæn ɑːn/',
          tip: { vi: 'Giữ tông giọng lạc quan, hướng về phía trước.', en: 'Keep an upbeat, forward-looking tone.' },
          example: 'I’ll be working · I plan on learning',
        },
      ],
      audioLines: [
        'This time next year, I will be working on more international projects at my company.',
        'To prepare for that, I plan on improving my presentation skills over the next six months.',
        'In five years, I hope I will be managing a creative team and mentoring junior staff.',
        'I also aim to be living in a greener neighborhood where I can cycle to work.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu và thu âm bài nói 60 giây về dự định dài hạn của bạn.', en: 'Listen to the model and record your 60-second vision talk.' },
      ],
      voicePromptEn: 'In three years, I will be leading larger projects, and I plan on taking a management course soon.',
      voicePromptVi: 'Ba năm nữa tôi sẽ đang dẫn dắt các dự án lớn hơn, và tôi dự định sớm học một khóa quản lý.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ tương lai tiếp diễn!', en: 'Day 6: Future Continuous Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'week162-speed-drill',
      title: { vi: 'Phản xạ nhanh: Tương lai tiếp diễn & Dự định', en: 'Speed Drill: Future Continuous & Plans' },
      subtitle: { vi: 'Hình dung và trả lời ngay trong 4–5 giây', en: 'Visualize and answer future prompts in 4–5 seconds' },
      goal: {
        vi: 'Phản xạ tức thì với "will be + V-ing" và "plan on / aim to".',
        en: 'Respond automatically with Future Continuous and goal phrases.',
      },
      intro: {
        vi: 'Trả lời nhanh 5 câu hỏi về lịch trình tuần tới và kế hoạch tương lai!',
        en: 'Answer 5 quick prompts about next week and your future plans!',
      },
      vocab: [
        { en: 'this time tomorrow', ipa: '/ðɪs taɪm təˈmɔːr.oʊ/', vi: 'giờ này ngày mai', example: 'This time tomorrow, I will be resting.', exampleVi: 'Giờ này ngày mai tôi sẽ đang nghỉ ngơi.' },
      ],
      patterns: [
        {
          en: 'This time..., I will be + V-ing...',
          vi: 'Giờ này..., tôi sẽ đang...',
        },
      ],
      pronunciation: [
        {
          sound: 'I’ll be + V-ing · Will you be + V-ing?',
          ipa: '/aɪl biː · wɪl jə biː/',
          tip: { vi: 'Nối mượt "I\'ll be" và nhấn mạnh vào động từ chính.', en: 'Keep "I\'ll be" light and stress the main verb.' },
          example: 'I’ll be flying · Will you be attending?',
        },
      ],
      audioLines: [
        'What will you be doing this Sunday at 10 a.m.? I will be having brunch with my family!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill.', en: 'Complete all 5 Speed Drill prompts.' },
      ],
      voicePromptEn: 'This time next week, I will be traveling, and next year I plan on learning a new skill.',
      voicePromptVi: 'Giờ này tuần sau tôi sẽ đang đi du lịch, và năm tới tôi dự định học một kỹ năng mới.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai trò chuyện cuối năm về dự định 2 năm tới cùng Marcus!', en: 'Day 7: Role-play discussing future plans with Marcus!' },
      speedDrill: [
        {
          id: 'w162-sd1',
          questionEn: 'What will you be doing at 9 p.m. tonight?',
          questionVi: 'Lúc 9 giờ tối nay bạn sẽ đang làm gì?',
          responseSeconds: 4,
          modelAnswerEn: 'At 9 p.m. tonight, I will be reading a book or watching a show.',
          hintVi: 'Dùng "I will be + V-ing".',
        },
        {
          id: 'w162-sd2',
          questionEn: 'Politely ask your coworker if they are going to the post office later.',
          questionVi: 'Hỏi lịch sự xem lát nữa đồng nghiệp có đi ngang bưu điện không.',
          responseSeconds: 4,
          modelAnswerEn: 'Hey, will you be passing by the post office later today?',
          hintVi: 'Dùng "Will you be passing by...?".',
        },
        {
          id: 'w162-sd3',
          questionEn: 'Why shouldn’t your friend call you at 10 a.m. tomorrow?',
          questionVi: 'Tại sao bạn của bạn không nên gọi lúc 10 giờ sáng mai?',
          responseSeconds: 4,
          modelAnswerEn: 'Because at 10 a.m. tomorrow, I will be attending an important meeting.',
          hintVi: 'Dùng "I will be + V-ing".',
        },
        {
          id: 'w162-sd4',
          questionEn: 'What is one career or study goal you aim to achieve next year?',
          questionVi: 'Một mục tiêu học tập hoặc nghề nghiệp bạn đặt ra cho năm tới là gì?',
          responseSeconds: 5,
          modelAnswerEn: 'Next year, I aim to get promoted and improve my public speaking.',
          hintVi: 'Dùng "I aim to...".',
        },
        {
          id: 'w162-sd5',
          questionEn: 'What do you plan on doing during your next long vacation?',
          questionVi: 'Bạn dự định làm gì trong kỳ nghỉ dài sắp tới?',
          responseSeconds: 5,
          modelAnswerEn: 'I plan on visiting the mountains and disconnecting from work.',
          hintVi: 'Dùng "I plan on + V-ing".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week162-roleplay',
      title: { vi: 'Nhập vai: Chia sẻ dự định tương lai cùng Marcus', en: 'Role-Play: Future Plans Chat with Marcus' },
      subtitle: { vi: 'Trao đổi lịch trình sắp tới & mục tiêu 2–3 năm tới', en: 'Discuss upcoming schedules and 2–3 year goals' },
      goal: {
        vi: 'Hoàn thành 8 lượt hội thoại dùng mượt Future Continuous và các cụm dự định dài hạn.',
        en: 'Complete an 8-turn chat using Future Continuous and long-term goal phrases.',
      },
      intro: {
        vi: 'Bạn và người bạn cũ Marcus gặp nhau uống cà phê và hỏi thăm về lịch tuần tới cũng như định hướng vài năm tới.',
        en: 'You and your friend Marcus catch up over coffee to talk about next week and your 3-year goals.',
      },
      vocab: [
        { en: 'big picture', ipa: '/bɪɡ ˈpɪk.tʃɚ/', vi: 'bức tranh tổng thể, tầm nhìn dài hạn', example: 'Let us look at the big picture.', exampleVi: 'Hãy nhìn vào bức tranh tổng thể.' },
      ],
      patterns: [
        {
          en: 'This time next..., I will be... / In the long run, I plan on...',
          vi: 'Giờ này... tới, tôi sẽ đang... / Về lâu dài, tôi dự định...',
        },
      ],
      pronunciation: [
        {
          sound: 'I’ll be + V-ing · plan on + V-ing',
          ipa: '/aɪl biː · plæn ɑːn/',
          tip: { vi: 'Giữ nhịp nói hào hứng khi chia sẻ về tương lai.', en: 'Sound enthusiastic when sharing future plans.' },
          example: 'I’ll be flying · I plan on saving',
        },
      ],
      audioLines: [
        'This time next week I will be starting my course, and in two years I hope to be leading a team.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Marcus và tự chấm điểm.', en: 'Complete the 8-turn role-play with Marcus and self-rate.' },
      ],
      voicePromptEn: 'Will you be attending the workshop next Friday? I plan on going too!',
      voicePromptVi: 'Thứ Sáu tới bạn có tham gia hội thảo không? Mình cũng dự định đi đấy!',
      nextDayTeaser: { vi: 'Tuần 163: Điều kiện loại 3 & Nuối tiếc: If I had known…!', en: 'Week 163: Third Conditional Basics!' },
      rolePlay: {
        scenario: { vi: 'Cà phê cuối tuần với bạn cũ Marcus bàn về lịch tuần tới và kế hoạch 2–3 năm tới.', en: 'Weekend coffee with Marcus talking about next week and 2–3 year plans.' },
        partnerName: 'Marcus',
        learnerRole: 'Bạn thân (Close Friend)',
        lines: [
          { speaker: 'partner', en: 'Hey! Hard to believe next week is already May. What will you be doing this time next Monday?', vi: 'Này! Khó tin tuần sau đã sang tháng Năm rồi. Giờ này thứ Hai tuần sau bạn sẽ đang làm gì?' },
          { speaker: 'learner', en: 'This time next Monday, I will be attending a digital marketing workshop downtown!', vi: 'Giờ này thứ Hai tuần sau, mình sẽ đang tham dự một buổi hội thảo marketing ở trung tâm!', hint: { vi: 'Dùng "will be + V-ing".', en: 'Use "will be + V-ing".' } },
          { speaker: 'partner', en: 'Oh cool! Will you be passing by my office on your way back?', vi: 'Ồ hay thế! Lúc về bạn có tiện đi ngang văn phòng mình không?' },
          { speaker: 'learner', en: 'Yes, I will be taking the train right past your street around five—let us grab a quick bite!', vi: 'Có, tầm 5 giờ mình sẽ đi tàu ngay qua phố bạn—tụi mình ăn nhẹ chút nhé!', hint: { vi: 'Dùng "will be + V-ing".', en: 'Use "will be + V-ing".' } },
          { speaker: 'partner', en: 'Count me in! Speaking of workshops, what are your bigger goals for the next two years?', vi: 'Chốt luôn! Nhắc tới hội thảo, mục tiêu lớn hơn của bạn trong 2 năm tới là gì?' },
          { speaker: 'learner', en: 'I aim to move into a senior role, so I plan on gaining more project leadership experience this year.', vi: 'Mình đặt mục tiêu lên vị trí cấp cao hơn, nên năm nay mình dự định tích lũy thêm kinh nghiệm dẫn dắt dự án.', hint: { vi: 'Dùng "aim to" và "plan on + V-ing".', en: 'Use "aim to" and "plan on + V-ing".' } },
          { speaker: 'partner', en: 'That makes total sense. Where do you hope to be living in five years?', vi: 'Rất hợp lý đấy. 5 năm nữa bạn hy vọng mình sẽ đang sống ở đâu?' },
          { speaker: 'learner', en: 'Hopefully, I will be living somewhere quieter near the coast while still working remotely!', vi: 'Hy vọng lúc đó mình sẽ đang sống ở một nơi yên tĩnh hơn gần biển mà vẫn làm việc từ xa được!', hint: { vi: 'Dùng "I will be living...".', en: 'Use "I will be living...".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w162-c1', label: { vi: 'Dùng chuẩn Future Continuous (will be + V-ing)', en: 'Accurate Future Continuous' }, description: { vi: 'Mô tả hành động đang diễn ra ở tương lai.', en: 'Used will be + V-ing accurately.' }, maxPoints: 5 },
        { id: 'w162-c2', label: { vi: 'Dùng tự nhiên aim to / plan on + V-ing cho mục tiêu dài hạn', en: 'Natural long-term goal expressions' }, description: { vi: 'Nói rõ định hướng và bước chuẩn bị.', en: 'Shared clear goals and action steps.' }, maxPoints: 5 },
        { id: 'w162-c3', label: { vi: 'Phát âm rõ dạng rút gọn "I’ll be" và ngữ điệu tự tin', en: 'Clear contractions and confident tone' }, description: { vi: 'Nói trôi chảy, không vấp.', en: 'Smooth, natural delivery.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_163 = buildWeekLessons({
  weekNumber: 163,
  level: 'Level A2→B1',
  weekTitleVi: 'Điều kiện loại 3 & Nuối tiếc: If I had known…',
  weekTitleEn: 'Third Conditional Basics: If I had known…',
  days: [
    {
      dayNumber: 1,
      slug: 'third-conditional-structure',
      title: { vi: 'Điều kiện loại 3: If + had V3, would have V3', en: 'Third Conditional: If I had known, I would have...' },
      subtitle: { vi: 'Giả định ngược với quá khứ (chuyện đã rồi)', en: 'Imagine a different past outcome' },
      goal: {
        vi: 'Hiểu và nói đúng cấu trúc điều kiện loại 3 để giả định một kết quả khác trong quá khứ.',
        en: 'Form Third Conditional sentences to imagine different past outcomes.',
      },
      intro: {
        vi: 'Chuyện đã xảy ra rồi và không thể thay đổi, nhưng ta muốn nói "Giá mà lúc đó tôi biết thì tôi đã...": If I had + V3, I would have + V3.',
        en: 'When you cannot change the past, imagine what could have been: "If I had known, I would have stayed."',
      },
      vocab: [
        { en: 'if I had known', ipa: '/ɪf aɪd noʊn/', vi: 'giá mà lúc đó tôi biết', example: 'If I had known about the traffic, I would have taken the metro.', exampleVi: 'Giá mà tôi biết trước bị kẹt xe thì tôi đã đi tàu điện.' },
        { en: 'regret', ipa: '/rɪˈɡret/', vi: 'hối tiếc', example: 'I regret not bringing a raincoat.', exampleVi: 'Tôi hối tiếc vì đã không mang áo mưa.' },
        { en: 'otherwise', ipa: '/ˈʌð.ɚ.waɪz/', vi: 'nếu không thì', example: 'I left early; otherwise, I would have missed the train.', exampleVi: 'Tôi đi sớm; nếu không thì tôi đã lỡ tàu rồi.' },
      ],
      patterns: [
        {
          en: 'If [S + had + V3], [S + would have + V3].',
          vi: 'Nếu lúc đó [đã làm gì], thì [đã có kết quả khác].',
          note: { vi: 'Mệnh đề If dùng "had + V3", mệnh đề chính dùng "would have + V3".', en: 'Use "had + V3" in the If-clause and "would have + V3" in the result.' },
        },
      ],
      pronunciation: [
        {
          sound: 'would have /ˈwʊd.əv/ · would’ve /ˈwʊd.əv/',
          ipa: '/aɪd ˈnəʊn | aɪ ˈwʊdəv ˈteɪkən/',
          tip: { vi: 'Trong văn nói tự nhiên, "would have" đọc lướt thành "would\'ve" /ˈwʊd.əv/, không đọc nặng "wút-hép".', en: 'In natural speech, "would have" reduces to "would\'ve" /ˈwʊd.əv/.' },
          example: 'If I’d known, I would’ve called you.',
        },
      ],
      audioLines: [
        'If I had known it was your birthday, I would have bought a cake.',
        'If we had left ten minutes earlier, we would have caught the ferry.',
        'She would have applied for the grant if she had seen the email on time.',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu mẫu, tập đọc rút gọn "If I\'d..." và "would\'ve...".', en: 'Listen to the 3 lines and practice "If I\'d..." and "would\'ve...".' },
      ],
      voicePromptEn: 'If I had known about the storm, I would have stayed home.',
      voicePromptVi: 'Giá mà tôi biết trước có bão, tôi đã ở nhà rồi.',
      nextDayTeaser: { vi: 'Ngày 2: Bày tỏ sự nuối tiếc với "I wish I had..." & "should have"!', en: 'Day 2: Expressing regrets with I wish I had / should have!' },
    },
    {
      dayNumber: 2,
      slug: 'expressing-regrets-should-have',
      title: { vi: 'Bày tỏ nuối tiếc: should have + V3 / I wish I had', en: 'Regrets: should have + V3 & I wish I had' },
      subtitle: { vi: 'Đáng lẽ nên làm gì trong quá khứ', en: 'Talk about things you wish you had done differently' },
      goal: {
        vi: 'Nghe và nói tự nhiên các câu nuối tiếc về quyết định trong quá khứ.',
        en: 'Express past regrets naturally using "should have" and "I wish I had".',
      },
      intro: {
        vi: 'Ngoài "If...", hai cách nói nuối tiếc ngắn gọn nhất của người bản xứ là "I should have..." (đáng lẽ tôi nên...) và "I wish I had..." (ước gì tôi đã...).',
        en: 'Two quick, natural ways to express regret: "I should have..." and "I wish I had...".',
      },
      vocab: [
        { en: 'should have', ipa: '/ˈʃʊd.əv/', vi: 'đáng lẽ nên (nhưng đã không làm)', example: 'I should have double-checked the address.', exampleVi: 'Đáng lẽ tôi nên kiểm tra kỹ lại địa chỉ.' },
        { en: 'should not have', ipa: '/ˈʃʊd.ənt.əv/', vi: 'đáng lẽ không nên', example: 'I should not have stayed up so late.', exampleVi: 'Đáng lẽ tôi không nên thức khuya như vậy.' },
        { en: 'I wish I had', ipa: '/aɪ wɪʃ aɪd/', vi: 'ước gì lúc đó tôi đã...', example: 'I wish I had backed up my photos.', exampleVi: 'Ước gì lúc đó tôi đã sao lưu ảnh.' },
      ],
      patterns: [
        {
          en: 'I [should have / wish I had] + [V3] before [past event].',
          vi: 'Đáng lẽ tôi nên / Ước gì tôi đã [làm gì] trước [sự kiện].',
        },
      ],
      pronunciation: [
        {
          sound: 'should’ve /ˈʃʊd.əv/ · shouldn’t’ve /ˈʃʊd.ənt.əv/',
          ipa: '/aɪ ˈʃʊdəv tʃekt/',
          tip: { vi: 'Đọc nhẹ "should\'ve" thành /ˈʃʊdəv/ nối liền sang động từ V3.', en: 'Reduce "should have" to /ˈʃʊdəv/ linked to the past participle.' },
          example: 'I should’ve listened · I wish I’d asked',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Nina', text: 'You look tired today, Max. Rough night?' },
        { speaker: 'B', speakerLabel: 'Max', text: 'Yeah, I should not have drunk coffee at eight p.m. I could not fall asleep until two!' },
        { speaker: 'A', speakerLabel: 'Nina', text: 'Ouch! Did you finish your presentation at least?' },
        { speaker: 'B', speakerLabel: 'Max', text: 'Barely. I wish I had started it earlier in the week—if I had, I would have slept so much better.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm Listening Quiz.', en: 'Listen to the dialogue and finish the Listening Quiz.' },
      ],
      voicePromptEn: 'I should have started earlier; if I had, I would have felt much less stressed.',
      voicePromptVi: 'Đáng lẽ tôi nên bắt đầu sớm hơn; nếu vậy thì tôi đã đỡ căng thẳng hơn nhiều.',
      nextDayTeaser: { vi: 'Ngày 3: Thở phào may mắn với "could have" & "would not have"!', en: 'Day 3: Relief and close calls with could have!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng dựa vào hội thoại.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w163d2-q1',
            question: { vi: 'Max hối tiếc điều gì đã làm tối qua?', en: 'What does Max regret doing last night?' },
            options: ['Skipping dinner', 'Drinking coffee at 8 p.m.', 'Going to the gym late'],
            correctIndex: 1,
            explanation: { vi: 'Max nói: "I should not have drunk coffee at eight p.m."', en: 'Drinking coffee at 8 p.m.' },
          },
          {
            id: 'w163d2-q2',
            question: { vi: 'Max ước mình đã làm gì sớm hơn trong tuần?', en: 'What does Max wish he had done earlier?' },
            options: ['Started his presentation', 'Asked Nina for help', 'Taken a day off'],
            correctIndex: 0,
            explanation: { vi: 'Max nói: "I wish I had started it earlier in the week."', en: 'Started his presentation earlier.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'close-calls-could-have',
      title: { vi: 'Thở phào & May mắn: could have + V3', en: 'Close Calls & Relief: could have / wouldn’t have' },
      subtitle: { vi: 'Nói về điều suýt xảy ra hoặc kết quả nhờ ai đó giúp', en: 'Talk about close calls and gratitude for past help' },
      goal: {
        vi: 'Dùng "could have + V3" và "would not have + V3 without..." để diễn đạt sự may mắn hoặc biết ơn.',
        en: 'Use "could have" and "would not have" for close calls and gratitude.',
      },
      intro: {
        vi: 'Điều kiện loại 3 không chỉ để than thở! Bạn có thể dùng nó để cảm ơn: "Without your help, I would never have finished on time."',
        en: 'Third Conditional isn’t just for regrets—use it for gratitude too: "If you hadn’t helped me, I wouldn’t have finished."',
      },
      vocab: [
        { en: 'could have', ipa: '/ˈkʊd.əv/', vi: 'đã có thể (suýt nữa thì)', example: 'That mistake could have cost us the contract.', exampleVi: 'Lỗi đó suýt nữa đã khiến chúng ta mất hợp đồng.' },
        { en: 'if it hadn’t been for', ipa: '/ɪf ɪt ˈhæd.ənt bɪn fɔːr/', vi: 'nếu không nhờ có...', example: 'If it hadn’t been for your tip, I would have missed the sale.', exampleVi: 'Nếu không nhờ mẹo của bạn, tôi đã lỡ đợt giảm giá rồi.' },
        { en: 'close call', ipa: '/kloʊs kɔːl/', vi: 'pha hú vía, suýt chết/lỡ', example: 'Catching the train with ten seconds left was a close call!', exampleVi: 'Lên kịp tàu khi chỉ còn 10 giây đúng là một pha hú vía!' },
      ],
      patterns: [
        {
          en: 'If [you hadn’t helped me], I would never have [V3].',
          vi: 'Nếu [bạn không giúp tôi], tôi đã không bao giờ [làm được gì].',
        },
      ],
      pronunciation: [
        {
          sound: 'could’ve /ˈkʊd.əv/ · hadn’t /ˈhæd.ənt/',
          ipa: '/ˈkʊdəv · ˈhædənt/',
          tip: { vi: 'Âm /t/ cuối "hadn\'t" thường chặn nhẹ, không bật quá mạnh.', en: 'Keep the final /t/ in "hadn\'t" soft before the next consonant.' },
          example: 'could’ve happened · if she hadn’t called',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Leo', text: 'Thanks again for reminding me about the passport renewal!' },
        { speaker: 'B', speakerLabel: 'Sara', text: 'Anytime! Did you get it renewed before your trip?' },
        { speaker: 'A', speakerLabel: 'Leo', text: 'Yes, just in time. If you hadn’t texted me last month, I could have lost my flight!' },
        { speaker: 'B', speakerLabel: 'Sara', text: 'Whoa, that was a close call. Glad it worked out!' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời Listening Quiz.', en: 'Listen to the dialogue and answer the Listening Quiz.' },
      ],
      voicePromptEn: 'If you hadn’t reminded me, I would have forgotten the deadline completely.',
      voicePromptVi: 'Nếu bạn không nhắc tôi, chắc chắn tôi đã quên béng hạn chót rồi.',
      nextDayTeaser: { vi: 'Ngày 4: Phân biệt Điều kiện loại 2 (hiện tại) vs Loại 3 (quá khứ)!', en: 'Day 4: Second vs. Third Conditional!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng dựa vào hội thoại.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w163d3-q1',
            question: { vi: 'Sara đã nhắc Leo việc gì vào tháng trước?', en: 'What did Sara remind Leo about last month?' },
            options: ['Booking a hotel', 'Renewing his passport', 'Buying travel insurance'],
            correctIndex: 1,
            explanation: { vi: 'Leo cảm ơn Sara vì "reminding me about the passport renewal."', en: 'Renewing his passport.' },
          },
          {
            id: 'w163d3-q2',
            question: { vi: 'Điều gì suýt xảy ra nếu Sara không nhắn tin?', en: 'What could have happened if Sara hadn’t texted him?' },
            options: ['He could have lost his flight', 'He could have paid a fine', 'He could have missed the bus'],
            correctIndex: 0,
            explanation: { vi: 'Leo nói: "I could have lost my flight!"', en: 'He could have lost his flight.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'second-vs-third-conditional',
      title: { vi: 'Phân biệt Loại 2 (Hiện tại) vs Loại 3 (Quá khứ)', en: 'Second vs. Third Conditional: Present vs. Past' },
      subtitle: { vi: 'If I had more time (bây giờ) vs If I had had more time (hôm qua)', en: 'Now vs. Yesterday imaginary situations' },
      goal: {
        vi: 'Phân biệt chính xác điều kiện không có thật ở hiện tại (Loại 2) và quá khứ (Loại 3).',
        en: 'Separate present unreal (2nd) from past unreal (3rd) conditionals.',
      },
      intro: {
        vi: 'Mẹo cực dễ: Loại 2 nói về BÂY GIỜ (If I knew, I would tell you = giờ tôi không biết). Loại 3 nói về LÚC ĐÓ TRONG QUÁ KHỨ (If I had known, I would have told you = hôm qua tôi đã không biết).',
        en: 'Quick rule: 2nd Conditional is about NOW ("If I knew, I’d tell you"). 3rd Conditional is about THEN ("If I’d known, I would’ve told you").',
      },
      vocab: [
        { en: 'hindsight', ipa: '/ˈhaɪnd.saɪt/', vi: 'nhận thức muộn màng (nhìn lại mới thấy)', example: 'In hindsight, I would have chosen the simpler plan.', exampleVi: 'Nhìn lại thì lúc đó tôi đã chọn phương án đơn giản hơn.' },
        { en: 'hypothetical', ipa: '/ˌhaɪ.pəˈθet.ɪ.kəl/', vi: 'mang tính giả định', example: 'That is a hypothetical question about the past.', exampleVi: 'Đó là một câu hỏi giả định về quá khứ.' },
      ],
      patterns: [
        {
          en: '2nd (Now): If I [had] free time today, I would [join] you.',
          vi: 'Loại 2 (Bây giờ): Nếu hôm nay tôi rảnh, tôi sẽ tham gia với bạn.',
        },
        {
          en: '3rd (Past): If I [had had] free time yesterday, I would have [joined] you.',
          vi: 'Loại 3 (Hôm qua): Nếu hôm qua tôi rảnh, tôi đã tham gia với bạn rồi.',
        },
      ],
      pronunciation: [
        {
          sound: 'I’d had /aɪd hæd/ · would’ve /ˈwʊd.əv/',
          ipa: '/ɪf aɪd hæd taɪm/',
          tip: { vi: '"Had had" trong văn nói hay đọc là "I\'d had" (/aɪd hæd/).', en: 'Contract the first "had" in "had had": "If I\'d had time...".' },
          example: 'If I’d had time yesterday, I would’ve come.',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Ben', text: 'Did you go to the tech fair yesterday?' },
        { speaker: 'B', speakerLabel: 'Linh', text: 'No, I was stuck in meetings! If I had had a free afternoon, I would have gone with you.' },
        { speaker: 'A', speakerLabel: 'Ben', text: 'Too bad! What about next week—want to grab coffee?' },
        { speaker: 'B', speakerLabel: 'Linh', text: 'Sure! If I had fewer deadlines this week, I would even go today, so next week is perfect.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm Listening Quiz.', en: 'Listen to the dialogue and finish the Listening Quiz.' },
      ],
      voicePromptEn: 'If I had had time yesterday, I would have joined; if I were free today, I would go now.',
      voicePromptVi: 'Nếu hôm qua tôi có thời gian thì tôi đã tham gia; nếu hôm nay tôi rảnh thì giờ tôi sẽ đi.',
      nextDayTeaser: { vi: 'Ngày 5: Suy ngẫm 1 phút về một bài học kinh nghiệm!', en: 'Day 5: 1-minute lesson-learned reflection!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng dựa vào hội thoại.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w163d4-q1',
            question: { vi: 'Tại sao hôm qua Linh không đi hội chợ công nghệ?', en: 'Why didn’t Linh go to the tech fair yesterday?' },
            options: ['She was sick', 'She was stuck in meetings', 'She forgot about it'],
            correctIndex: 1,
            explanation: { vi: 'Linh nói: "I was stuck in meetings! If I had had a free afternoon, I would have gone."', en: 'She was stuck in meetings.' },
          },
          {
            id: 'w163d4-q2',
            question: { vi: 'Khi nào họ hẹn đi cà phê?', en: 'When do they plan to grab coffee?' },
            options: ['Today', 'Tomorrow', 'Next week'],
            correctIndex: 2,
            explanation: { vi: 'Linh nói: "so next week is perfect."', en: 'Next week.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'week163-reflection-monologue',
      title: { vi: 'Tổng hợp: Suy ngẫm bài học kinh nghiệm 1 phút', en: 'Review: 1-Minute Lesson-Learned Reflection' },
      subtitle: { vi: 'Kết hợp If I had..., I would have... và I should have...', en: 'Reflect on a past mistake and what you learned' },
      goal: {
        vi: 'Kể 1 phút về một quyết định cũ và bài học rút ra dùng Điều kiện loại 3.',
        en: 'Share a 1-minute reflection on a past decision using Third Conditional.',
      },
      intro: {
        vi: 'Trong phỏng vấn hay trò chuyện sâu, biết nhìn lại quá khứ bằng "In hindsight, if I had..." thể hiện tư duy trưởng thành ở mức B1.',
        en: 'Reflecting thoughtfully with "In hindsight, if I had..." shows mature B1 communication.',
      },
      vocab: [
        { en: 'valuable lesson', ipa: '/ˈvæl.jə.bəl ˈles.ən/', vi: 'bài học quý giá', example: 'It turned out to be a valuable lesson.', exampleVi: 'Đó hóa ra là một bài học quý giá.' },
      ],
      patterns: [
        {
          en: 'Looking back, I should have... If I had..., I would have... Still, it taught me...',
          vi: 'Nhìn lại thì đáng lẽ tôi nên... Nếu lúc đó tôi..., thì tôi đã... Dù vậy, nó dạy tôi...',
        },
      ],
      pronunciation: [
        {
          sound: 'should’ve · would’ve · if I’d',
          ipa: '/ˈʃʊdəv · ˈwʊdəv · ɪf aɪd/',
          tip: { vi: 'Giữ tông giọng điềm tĩnh, suy tư khi chia sẻ bài học.', en: 'Use a calm, reflective tone.' },
          example: 'should’ve asked · would’ve saved',
        },
      ],
      audioLines: [
        'Last year, I bought a cheap laptop online without reading the reviews carefully.',
        'Two weeks later, the battery stopped holding a charge.',
        'Looking back, I should have spent a little more time comparing models.',
        'If I had checked the warranty details first, I would have avoided the whole headache!',
        'Still, it taught me a valuable lesson about rushing big purchases.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu và thu âm bài suy ngẫm 60 giây của bạn.', en: 'Listen to the model and record your 60-second reflection.' },
      ],
      voicePromptEn: 'Looking back, I should have read the reviews; if I had, I would have saved money.',
      voicePromptVi: 'Nhìn lại thì đáng lẽ tôi nên đọc đánh giá; nếu làm vậy tôi đã tiết kiệm được tiền rồi.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ điều kiện loại 3!', en: 'Day 6: Third Conditional Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'week163-speed-drill',
      title: { vi: 'Phản xạ nhanh: Điều kiện loại 3 & Nuối tiếc', en: 'Speed Drill: Third Conditional' },
      subtitle: { vi: 'Bật ngay If I had..., I would have... trong 4–5 giây', en: 'Produce Third Conditional sentences in 4–5 seconds' },
      goal: {
        vi: 'Phản xạ đúng cấu trúc "had + V3 / would have + V3" không bị nhầm sang Loại 2.',
        en: 'Produce accurate "had + V3 / would have + V3" under time pressure.',
      },
      intro: {
        vi: 'Trả lời nhanh 5 tình huống giả định quá khứ, nhớ dùng dạng rút gọn "would\'ve / should\'ve" cho tự nhiên!',
        en: 'Answer 5 past hypothetical prompts using natural "would\'ve / should\'ve" contractions!',
      },
      vocab: [
        { en: 'set an alarm', ipa: '/set æn əˈlɑːrm/', vi: 'đặt báo thức', example: 'I should have set two alarms.', exampleVi: 'Đáng lẽ tôi nên đặt hai báo thức.' },
      ],
      patterns: [
        {
          en: 'If I had [V3], I would have [V3].',
          vi: 'Nếu tôi đã [làm gì], tôi đã [kết quả khác].',
        },
      ],
      pronunciation: [
        {
          sound: 'would’ve · should’ve · hadn’t',
          ipa: '/ˈwʊdəv · ˈʃʊdəv/',
          tip: { vi: 'Không bỏ quên "have" (/əv/) sau "would / should".', en: 'Keep the light /əv/ after "would" and "should".' },
          example: 'would’ve known · should’ve brought',
        },
      ],
      audioLines: [
        'You got soaked in the rain! Yes, if I had checked the forecast, I would have brought an umbrella.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill.', en: 'Complete all 5 Speed Drill prompts.' },
      ],
      voicePromptEn: 'If I had set an alarm, I would have woken up on time.',
      voicePromptVi: 'Nếu tôi đặt báo thức, tôi đã dậy đúng giờ rồi.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai tâm sự chuyện suýt lỡ cơ hội với bạn thân Maya!', en: 'Day 7: Role-play talking about regrets with Maya!' },
      speedDrill: [
        {
          id: 'w163-sd1',
          questionEn: 'You didn’t check the weather, so you got soaked in the rain. What do you say?',
          questionVi: 'Bạn không xem dự báo thời tiết nên bị ướt mưa. Bạn nói gì?',
          responseSeconds: 5,
          modelAnswerEn: 'If I had checked the forecast, I would have brought an umbrella.',
          hintVi: 'Dùng "If I had checked..., I would have brought...".',
        },
        {
          id: 'w163-sd2',
          questionEn: 'You forgot to save your document before the power went out. Express regret.',
          questionVi: 'Bạn quên lưu tài liệu trước khi mất điện. Hãy bày tỏ nuối tiếc.',
          responseSeconds: 4,
          modelAnswerEn: 'I really should have saved my file more often!',
          hintVi: 'Dùng "I should have saved...".',
        },
        {
          id: 'w163-sd3',
          questionEn: 'Your friend helped you fix your slides, so your talk went great. Thank them!',
          questionVi: 'Bạn của bạn giúp sửa slide nên bài nói rất thành công. Cảm ơn họ bằng Loại 3!',
          responseSeconds: 5,
          modelAnswerEn: 'If you hadn’t helped me, my presentation would not have gone so well.',
          hintVi: 'Dùng "If you hadn’t helped..., would not have...".',
        },
        {
          id: 'w163-sd4',
          questionEn: 'You didn’t know the café was closed on Mondays, so you walked there for nothing.',
          questionVi: 'Bạn không biết quán đóng cửa thứ Hai nên đi bộ tới mất công.',
          responseSeconds: 5,
          modelAnswerEn: 'If I had known it was closed, I wouldn’t have walked all the way there.',
          hintVi: 'Dùng "If I had known..., I wouldn’t have...".',
        },
        {
          id: 'w163-sd5',
          questionEn: 'You spent too much on a concert ticket last month. What do you wish?',
          questionVi: 'Tháng trước bạn tiêu quá nhiều tiền mua vé hòa nhạc. Bạn ước gì?',
          responseSeconds: 4,
          modelAnswerEn: 'I wish I had bought the ticket earlier when it was cheaper.',
          hintVi: 'Dùng "I wish I had bought...".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week163-roleplay',
      title: { vi: 'Nhập vai: Tâm sự chuyện nuối tiếc & bài học với Maya', en: 'Role-Play: Reflecting on Past Choices with Maya' },
      subtitle: { vi: 'Chia sẻ điều kiện loại 3, nuối tiếc và lòng biết ơn tự nhiên', en: 'Share regrets, relief, and lessons learned naturally' },
      goal: {
        vi: 'Hoàn thành 8 lượt trò chuyện sâu sắc với Maya dùng đúng Third Conditional.',
        en: 'Complete an 8-turn reflective chat using Third Conditional accurately.',
      },
      intro: {
        vi: 'Bạn và Maya đang nói về đợt chạy deadline hoặc sự kiện tuần trước: những gì suýt hỏng, điều đáng lẽ nên làm, và bài học rút ra.',
        en: 'You and Maya are debriefing a hectic week: close calls, what you wish you had done, and what saved the day.',
      },
      vocab: [
        { en: 'silver lining', ipa: '/ˈsɪl.vɚ ˈlaɪ.nɪŋ/', vi: 'điểm sáng trong cái rủi', example: 'Every mistake has a silver lining.', exampleVi: 'Mỗi sai lầm đều có điểm sáng của nó.' },
      ],
      patterns: [
        {
          en: 'If we had..., we would have... / Looking back, I wish I had...',
          vi: 'Nếu lúc đó chúng ta..., chúng ta đã... / Nhìn lại thì ước gì tôi đã...',
        },
      ],
      pronunciation: [
        {
          sound: 'would’ve · should’ve · hadn’t',
          ipa: '/ˈwʊdəv · ˈʃʊdəv/',
          tip: { vi: 'Giữ nhịp nói đồng cảm, tự nhiên.', en: 'Keep an empathetic, conversational rhythm.' },
          example: 'would’ve missed · shouldn’t’ve waited',
        },
      ],
      audioLines: [
        'If I had started earlier, I would not have stressed, and without your help I could have failed.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Maya và tự chấm điểm.', en: 'Complete the 8-turn role-play with Maya and self-rate.' },
      ],
      voicePromptEn: 'If you hadn’t stepped in, I would never have finished on time!',
      voicePromptVi: 'Nếu bạn không nhảy vào hỗ trợ, chắc chắn mình đã không bao giờ làm xong kịp!',
      nextDayTeaser: { vi: 'Tuần 164: Từ nối nâng cao: despite, in addition, as a result!', en: 'Week 164: Advanced Linking Words!' },
      rolePlay: {
        scenario: { vi: 'Ngồi uống trà chiều với đồng nghiệp Maya tổng kết lại tuần làm việc căng thẳng vừa qua.', en: 'Afternoon tea debrief with coworker Maya after a hectic week.' },
        partnerName: 'Maya',
        learnerRole: 'Đồng nghiệp (Coworker)',
        lines: [
          { speaker: 'partner', en: 'Whew, we survived the product demo! How are you feeling now?', vi: 'Phù, tụi mình vượt qua buổi demo sản phẩm rồi! Giờ bạn thấy sao?' },
          { speaker: 'learner', en: 'So relieved! Though looking back, I wish I had tested the microphone an hour earlier.', vi: 'Nhẹ cả người! Dù nhìn lại thì ước gì mình đã kiểm tra micro sớm hơn một tiếng.', hint: { vi: 'Dùng "I wish I had tested...".', en: 'Use "I wish I had tested...".' } },
          { speaker: 'partner', en: 'Haha, true! That audio glitch was a close call. What would you have done if it hadn’t worked?', vi: 'Haha đúng rồi! Lỗi âm thanh lúc đó hú vía thật. Nếu nó không chạy lại được thì bạn đã làm gì?' },
          { speaker: 'learner', en: 'If the mic hadn’t worked, I would have switched to my backup headset right away.', vi: 'Nếu micro không chạy, mình đã chuyển ngay sang tai nghe dự phòng rồi.', hint: { vi: 'Dùng "If ... hadn’t worked, I would have switched...".', en: 'Use Third Conditional.' } },
          { speaker: 'partner', en: 'Smart! Honestly, I should have prepared a printed handout too, just in case.', vi: 'Thông minh đấy! Thật ra đáng lẽ mình cũng nên chuẩn bị bản in dự phòng.' },
          { speaker: 'learner', en: 'Well, if we had known how slow the Wi-Fi was, we would have brought offline slides too!', vi: 'Ừ, giá mà tụi mình biết trước Wi-Fi chậm thế, tụi mình đã mang thêm slide ngoại tuyến rồi!', hint: { vi: 'Dùng "If we had known..., we would have...".', en: 'Use "If we had known..., we would have...".' } },
          { speaker: 'partner', en: 'Definitely a lesson learned. Still, clients loved the live Q&A!', vi: 'Chắc chắn là một bài học kinh nghiệm. Dù sao khách hàng vẫn mê phần hỏi đáp trực tiếp!' },
          { speaker: 'learner', en: 'Yes! And honestly, if you hadn’t backed me up on the numbers, I could have blanked out—thank you!', vi: 'Đúng vậy! Và thật lòng là nếu bạn không hỗ trợ mình phần số liệu, chắc mình đã đứng hình rồi—cảm ơn nhé!', hint: { vi: 'Dùng "if you hadn’t..., I could have...".', en: 'Use "if you hadn’t..., I could have...".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w163-c1', label: { vi: 'Chia đúng Điều kiện loại 3 (had + V3 / would have + V3)', en: 'Accurate Third Conditional forms' }, description: { vi: 'Không nhầm sang thì hiện tại hay Loại 2.', en: 'Used had + V3 and would/could have + V3 accurately.' }, maxPoints: 5 },
        { id: 'w163-c2', label: { vi: 'Dùng tự nhiên "I wish I had" và "should have"', en: 'Natural regret expressions' }, description: { vi: 'Bày tỏ nuối tiếc và biết ơn đúng ngữ cảnh.', en: 'Expressed regret and gratitude naturally.' }, maxPoints: 5 },
        { id: 'w163-c3', label: { vi: 'Đọc mượt dạng rút gọn "would’ve / hadn’t"', en: 'Natural contractions in speech' }, description: { vi: 'Nói trôi chảy, không nặng nề từng âm.', en: 'Smooth conversational rhythm.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_164 = buildWeekLessons({
  weekNumber: 164,
  level: 'Level A2→B1',
  weekTitleVi: 'Từ nối nâng cao: despite, in addition, as a result',
  weekTitleEn: 'Advanced Linking Words: despite, in addition, as a result',
  days: [
    {
      dayNumber: 1,
      slug: 'contrast-despite-although-however',
      title: { vi: 'Tương phản nâng cao: despite, in spite of, however', en: 'Contrast Linkers: despite, in spite of, however' },
      subtitle: { vi: 'Phân biệt danh từ/V-ing sau "despite" với mệnh đề sau "although"', en: 'Noun/V-ing after "despite" vs. clause after "although"' },
      goal: {
        vi: 'Dùng chuẩn cấu trúc "despite / in spite of + Noun/V-ing" và "however" để nối ý đối lập ở trình độ B1.',
        en: 'Use "despite / in spite of + Noun/V-ing" and "however" accurately.',
      },
      intro: {
        vi: 'Lỗi kinh điển cần tránh: KHÔNG nói "despite of" và KHÔNG đặt mệnh đề S+V ngay sau "despite". Sau "despite / in spite of" chỉ dùng Danh từ, V-ing, hoặc "the fact that...".',
        en: 'Avoid the classic trap: never say "despite of", and never put a full S+V clause right after "despite". Follow "despite" with a noun, V-ing, or "the fact that".',
      },
      vocab: [
        { en: 'despite', ipa: '/dɪˈspaɪt/', vi: 'mặc dù (+ Danh từ / V-ing)', example: 'Despite the heavy rain, the concert went ahead.', exampleVi: 'Mặc dù trời mưa to, buổi hòa nhạc vẫn diễn ra.' },
        { en: 'in spite of', ipa: '/ɪn spaɪt ʌv/', vi: 'mặc dù (+ Danh từ / V-ing)', example: 'In spite of feeling nervous, she spoke clearly.', exampleVi: 'Mặc dù thấy hồi hộp, cô ấy vẫn nói rất rõ ràng.' },
        { en: 'however', ipa: '/haʊˈev.ɚ/', vi: 'tuy nhiên (đầu câu mới + dấu phẩy)', example: 'The plan is risky; however, the reward is huge.', exampleVi: 'Kế hoạch khá rủi ro; tuy nhiên, phần thưởng rất lớn.' },
        { en: 'on the other hand', ipa: '/ɑːn ði ˈʌð.ɚ hænd/', vi: 'mặt khác', example: 'City life is convenient. On the other hand, it is noisy.', exampleVi: 'Cuộc sống thành thị tiện lợi. Mặt khác, nó khá ồn ào.' },
      ],
      patterns: [
        {
          en: 'Despite [noun / V-ing], [main clause].',
          vi: 'Mặc dù [danh từ / việc gì], [kết quả chính].',
        },
        {
          en: '[Sentence 1]. However, [Sentence 2].',
          vi: '[Câu 1]. Tuy nhiên, [Câu 2].',
        },
      ],
      pronunciation: [
        {
          sound: 'despite /dɪˈspaɪt/ · however /haʊˈev.ɚ/',
          ipa: '/dɪˈspaɪt · haʊˈevɚ/',
          tip: { vi: '"Despite" nhấn âm hai /ˈspaɪt/; "however" nhấn âm hai /ˈev/.', en: 'Stress the second syllable in both "de-SPITE" and "how-EV-er".' },
          example: 'Despite the cost · However, we tried',
        },
      ],
      audioLines: [
        'Despite the tight deadline, our team delivered the website on schedule.',
        'In spite of working remotely, we communicate very smoothly.',
        'The hotel was pricey; however, the location saved us two hours of travel every day.',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu mẫu và tự đặt 1 câu dùng "Despite + V-ing".', en: 'Listen to the 3 lines and make 1 sentence with "Despite + V-ing".' },
      ],
      voicePromptEn: 'Despite the heavy traffic, I arrived early; however, the meeting started late.',
      voicePromptVi: 'Mặc dù kẹt xe nặng, tôi vẫn tới sớm; tuy nhiên cuộc họp lại bắt đầu muộn.',
      nextDayTeaser: { vi: 'Ngày 2: Bổ sung ý chuyên nghiệp: in addition, furthermore, besides!', en: 'Day 2: Addition linkers in discussions!' },
    },
    {
      dayNumber: 2,
      slug: 'addition-in-addition-moreover',
      title: { vi: 'Bổ sung ý: in addition, furthermore, besides', en: 'Adding Points: in addition, furthermore, besides' },
      subtitle: { vi: 'Xếp lớp lập luận thuyết phục trong họp và thuyết trình', en: 'Layer arguments persuasively in meetings and talks' },
      goal: {
        vi: 'Thay thế "and also" lặp đi lặp lại bằng "in addition", "moreover", "besides".',
        en: 'Replace repetitive "and also" with polished addition linkers.',
      },
      intro: {
        vi: 'Để bài nói B1 có sức nặng, khi muốn thêm lý do thứ hai hay thứ ba, hãy dùng "In addition to + Noun/V-ing", "Furthermore," (hơn nữa), hoặc "Besides," (ngoài ra thì - thân mật hơn).',
        en: 'Elevate your B1 arguments with "In addition to...", "Furthermore,", and "Besides," instead of overusing "and also".',
      },
      vocab: [
        { en: 'in addition', ipa: '/ɪn əˈdɪʃ.ən/', vi: 'ngoài ra, thêm vào đó', example: 'In addition, the new plan cuts costs by ten percent.', exampleVi: 'Thêm vào đó, kế hoạch mới cắt giảm chi phí 10%.' },
        { en: 'in addition to', ipa: '/ɪn əˈdɪʃ.ən tuː/', vi: 'bên cạnh (+ Danh từ / V-ing)', example: 'In addition to English, he speaks Japanese.', exampleVi: 'Bên cạnh tiếng Anh, anh ấy còn nói tiếng Nhật.' },
        { en: 'furthermore', ipa: '/ˈfɜːr.ðɚ.mɔːr/', vi: 'hơn nữa (trang trọng)', example: 'Furthermore, customers prefer faster delivery.', exampleVi: 'Hơn nữa, khách hàng thích giao hàng nhanh hơn.' },
        { en: 'besides', ipa: '/bɪˈsaɪdz/', vi: 'ngoài ra, vả lại (giao tiếp tự nhiên)', example: 'I am too tired to go out; besides, it is raining.', exampleVi: 'Mình mệt quá không đi chơi đâu; vả lại trời đang mưa.' },
      ],
      patterns: [
        {
          en: 'In addition to [noun / V-ing], [main clause].',
          vi: 'Bên cạnh [điều gì], [mệnh đề chính].',
        },
      ],
      pronunciation: [
        {
          sound: 'in addition /ɪn əˈdɪʃ.ən/ · furthermore /ˈfɜːr.ðɚ.mɔːr/',
          ipa: '/ɪnəˈdɪʃən · ˈfɜːrðɚmɔːr/',
          tip: { vi: 'Nối "in" sang "addition" thành /ɪnəˈdɪʃən/, nhấn âm ở "DI".', en: 'Link "in" into "addition" and stress "DI": in-uh-DISH-uhn.' },
          example: 'in addition to that · furthermore',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Claire', text: 'Should we rent the office near the subway or the one in the suburbs?' },
        { speaker: 'B', speakerLabel: 'David', text: 'Definitely the subway one. It saves commute time; in addition, clients can find us easily.' },
        { speaker: 'A', speakerLabel: 'Claire', text: 'True, though the rent is slightly higher.' },
        { speaker: 'B', speakerLabel: 'David', text: 'True, but besides the great location, it includes free meeting rooms.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm Listening Quiz.', en: 'Listen to the dialogue and finish the Listening Quiz.' },
      ],
      voicePromptEn: 'In addition to saving time, the new system is much easier to use.',
      voicePromptVi: 'Bên cạnh việc tiết kiệm thời gian, hệ thống mới còn dễ sử dụng hơn nhiều.',
      nextDayTeaser: { vi: 'Ngày 3: Nguyên nhân & Kết quả: as a result, therefore, due to!', en: 'Day 3: Cause and effect linkers!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng dựa vào hội thoại.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w164d2-q1',
            question: { vi: 'Lợi ích thứ hai của văn phòng gần tàu điện ngầm mà David nêu là gì?', en: 'What second benefit of the subway office does David mention?' },
            options: ['Lower rent', 'Clients can find them easily', 'Free parking'],
            correctIndex: 1,
            explanation: { vi: 'David nói: "in addition, clients can find us easily."', en: 'Clients can find them easily.' },
          },
          {
            id: 'w164d2-q2',
            question: { vi: 'Ngoài vị trí đẹp, văn phòng đó còn bao gồm gì?', en: 'Besides the great location, what does the office include?' },
            options: ['Free lunch', 'Free meeting rooms', '24/7 security'],
            correctIndex: 1,
            explanation: { vi: 'David nói: "besides the great location, it includes free meeting rooms."', en: 'Free meeting rooms.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'cause-and-effect-as-a-result',
      title: { vi: 'Nguyên nhân & Kết quả: as a result, therefore, due to', en: 'Cause & Effect: as a result, therefore, due to' },
      subtitle: { vi: 'Giải thích hệ quả logic như người bản xứ', en: 'Connect causes and outcomes logically' },
      goal: {
        vi: 'Dùng "as a result", "therefore", và "due to + Noun" để giải thích nguyên nhân–kết quả mạch lạc.',
        en: 'Use "as a result", "therefore", and "due to" to explain cause and effect.',
      },
      intro: {
        vi: 'Thay vì chỉ dùng "so" và "because", hãy nâng cấp câu nói với "due to + Danh từ" (do...) và "as a result," / "therefore," (kết quả là / do đó).',
        en: 'Upgrade from basic "so" and "because" to "due to + Noun", "as a result,", and "therefore,".',
      },
      vocab: [
        { en: 'as a result', ipa: '/æz ə rɪˈzʌlt/', vi: 'kết quả là', example: 'Sales doubled; as a result, we hired two more staff.', exampleVi: 'Doanh số tăng gấp đôi; kết quả là chúng tôi tuyển thêm hai nhân sự.' },
        { en: 'therefore', ipa: '/ˈðer.fɔːr/', vi: 'do đó, vì vậy', example: 'The road is flooded; therefore, we took the highway.', exampleVi: 'Đường bị ngập; do đó chúng tôi đi đường cao tốc.' },
        { en: 'due to', ipa: '/duː tuː/', vi: 'do, bởi vì (+ Danh từ)', example: 'The flight was delayed due to thick fog.', exampleVi: 'Chuyến bay bị trễ do sương mù dày đặc.' },
        { en: 'consequently', ipa: '/ˈkɑːn.sə.kwent.li/', vi: 'hệ quả là', example: 'He skipped practice; consequently, he lost the match.', exampleVi: 'Anh ấy bỏ tập; hệ quả là thua trận.' },
      ],
      patterns: [
        {
          en: '[Event] happened due to [noun]. As a result, [outcome].',
          vi: '[Sự việc] xảy ra do [danh từ]. Kết quả là, [hệ quả].',
        },
      ],
      pronunciation: [
        {
          sound: 'as a result /æz ə rɪˈzʌlt/ · therefore /ˈðer.fɔːr/',
          ipa: '/æzə rɪˈzʌlt · ˈðerfɔːr/',
          tip: { vi: 'Đọc liền "as a" thành /əzə/ và nhấn ở "-ZULT".', en: 'Link "as a" smoothly and stress "-SULT" in "re-SULT".' },
          example: 'as a result · due to · therefore',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Paul', text: 'Why did the outdoor market close early today?' },
        { speaker: 'B', speakerLabel: 'Mei', text: 'It closed at two due to a sudden thunderstorm.' },
        { speaker: 'A', speakerLabel: 'Paul', text: 'Oh no! Did the vendors lose much business?' },
        { speaker: 'B', speakerLabel: 'Mei', text: 'A bit, yes. As a result, the organizers are adding an indoor hall next month.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời Listening Quiz.', en: 'Listen to the dialogue and finish the Listening Quiz.' },
      ],
      voicePromptEn: 'Due to the power outage, our server went down; as a result, we postponed the launch.',
      voicePromptVi: 'Do mất điện, máy chủ bị sập; kết quả là chúng tôi phải hoãn ngày ra mắt.',
      nextDayTeaser: { vi: 'Ngày 4: Làm rõ & Tóm tắt ý: for instance, in other words, overall!', en: 'Day 4: Examples and summarizing linkers!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng dựa vào hội thoại.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w164d3-q1',
            question: { vi: 'Chợ ngoài trời đóng cửa sớm do nguyên nhân gì?', en: 'Why did the outdoor market close early?' },
            options: ['Low attendance', 'A sudden thunderstorm', 'A street repair'],
            correctIndex: 1,
            explanation: { vi: 'Mei nói: "due to a sudden thunderstorm."', en: 'Due to a sudden thunderstorm.' },
          },
          {
            id: 'w164d3-q2',
            question: { vi: 'Kết quả là ban tổ chức sẽ làm gì vào tháng tới?', en: 'As a result, what are the organizers doing next month?' },
            options: ['Canceling the market', 'Adding an indoor hall', 'Lowering ticket prices'],
            correctIndex: 1,
            explanation: { vi: 'Mei nói: "As a result, the organizers are adding an indoor hall next month."', en: 'Adding an indoor hall.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'examples-and-summaries',
      title: { vi: 'Ví dụ & Tổng kết: for instance, in other words, overall', en: 'Examples & Summaries: for instance, in other words' },
      subtitle: { vi: 'Dẫn chứng thuyết phục và chốt hạ quan điểm rõ ràng', en: 'Give concrete examples and wrap up your point' },
      goal: {
        vi: 'Dùng "for instance", "in other words", và "overall" để trình bày ý kiến mạch lạc.',
        en: 'Use "for instance", "in other words", and "overall" to structure opinions.',
      },
      intro: {
        vi: 'Khi muốn người nghe hiểu ngay ý bạn, hãy đưa ví dụ bằng "for instance," (chẳng hạn như), diễn giải lại bằng "in other words," (nói cách khác), và chốt bằng "overall," (nhìn chung).',
        en: 'Make your points crystal clear with "for instance,", "in other words,", and "overall,".',
      },
      vocab: [
        { en: 'for instance', ipa: '/fɔːr ˈɪn.stəns/', vi: 'chẳng hạn như, ví dụ như', example: 'Small habits help—for instance, reading ten pages a day.', exampleVi: 'Thói quen nhỏ rất có ích—chẳng hạn như đọc 10 trang sách mỗi ngày.' },
        { en: 'in other words', ipa: '/ɪn ˈʌð.ɚ wɜːrdz/', vi: 'nói cách khác', example: 'In other words, quality matters more than speed.', exampleVi: 'Nói cách khác, chất lượng quan trọng hơn tốc độ.' },
        { en: 'overall', ipa: '/ˌoʊ.vɚˈɑːl/', vi: 'nhìn chung, tổng thể', example: 'Overall, the new schedule works well for everyone.', exampleVi: 'Nhìn chung, lịch trình mới ổn với tất cả mọi người.' },
      ],
      patterns: [
        {
          en: '[Main claim]. For instance, [example]. Overall, [summary].',
          vi: '[Ý chính]. Chẳng hạn như [ví dụ]. Nhìn chung, [tóm tắt].',
        },
      ],
      pronunciation: [
        {
          sound: 'for instance /fɚ ˈɪn.stəns/ · overall /ˌoʊ.vɚˈɑːl/',
          ipa: '/fɚˈɪnstəns · ˌoʊvɚˈɑːl/',
          tip: { vi: 'Nhấn âm đầu ở "IN-stance" và âm cuối ở "o-ver-ALL".', en: 'Stress IN-stance and o-ver-ALL.' },
          example: 'for instance · in other words · overall',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Nick', text: 'How did the new flexible-hours trial go?' },
        { speaker: 'B', speakerLabel: 'Tara', text: 'Overall, it was a big success! People felt much less rushed.' },
        { speaker: 'A', speakerLabel: 'Nick', text: 'Did productivity stay the same?' },
        { speaker: 'B', speakerLabel: 'Tara', text: 'Actually, it improved. For instance, our support team cleared tickets twenty percent faster.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm Listening Quiz.', en: 'Listen to the dialogue and finish the Listening Quiz.' },
      ],
      voicePromptEn: 'Overall, remote work boosts focus; for instance, I finish reports twice as fast.',
      voicePromptVi: 'Nhìn chung làm việc từ xa giúp tăng tập trung; chẳng hạn tôi hoàn thành báo cáo nhanh gấp đôi.',
      nextDayTeaser: { vi: 'Ngày 5: Nêu quan điểm 1 phút có cấu trúc từ nối hoàn chỉnh!', en: 'Day 5: 1-minute structured opinion talk!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng dựa vào hội thoại.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w164d4-q1',
            question: { vi: 'Nhìn chung, đợt thử nghiệm giờ làm việc linh hoạt thế nào?', en: 'Overall, how did the flexible-hours trial go?' },
            options: ['It caused delays', 'It was a big success', 'It had mixed results'],
            correctIndex: 1,
            explanation: { vi: 'Tara nói: "Overall, it was a big success!"', en: 'It was a big success.' },
          },
          {
            id: 'w164d4-q2',
            question: { vi: 'Tara đưa ra ví dụ gì về năng suất?', en: 'What example of productivity does Tara give?' },
            options: ['Fewer sick days', 'Support cleared tickets 20% faster', 'Shorter team meetings'],
            correctIndex: 1,
            explanation: { vi: 'Tara nói: "For instance, our support team cleared tickets twenty percent faster."', en: 'Support cleared tickets 20% faster.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'week164-structured-opinion',
      title: { vi: 'Tổng hợp: Trình bày quan điểm 1 phút chuẩn B1', en: 'Review: 1-Minute Structured Opinion' },
      subtitle: { vi: 'Dẫn dắt mượt mà với despite, in addition, as a result, overall', en: 'Link contrast, addition, cause, and summary smoothly' },
      goal: {
        vi: 'Trình bày 1 quan điểm 60 giây có đủ mở ý, bổ sung, phản biện nhẹ và kết luận.',
        en: 'Deliver a 60-second opinion using 4+ advanced linking words.',
      },
      intro: {
        vi: 'Từ nối là "keo dán" biến các câu đơn lẻ thành một bài nói B1 chuyên nghiệp, có trọng lượng.',
        en: 'Linking words are the glue that turns separate sentences into a cohesive B1 argument.',
      },
      vocab: [
        { en: 'public transit', ipa: '/ˈpʌb.lɪk ˈtræn.zɪt/', vi: 'giao thông công cộng', example: 'Investing in public transit reduces traffic.', exampleVi: 'Đầu tư vào giao thông công cộng giúp giảm kẹt xe.' },
      ],
      patterns: [
        {
          en: 'Despite [challenge], [point]. In addition, [point 2]. As a result, [outcome]. Overall, [summary].',
          vi: 'Mặc dù [thách thức], [ý 1]. Thêm vào đó, [ý 2]. Kết quả là, [hệ quả]. Nhìn chung, [tóm tắt].',
        },
      ],
      pronunciation: [
        {
          sound: 'Pausing right after linking words',
          ipa: '/ɪn əˈdɪʃən | æz ə rɪˈzʌlt/',
          tip: { vi: 'Ngừng nửa nhịp sau từ nối (Despite..., In addition..., Overall...) để nhấn mạnh cấu trúc.', en: 'Pause a half-beat after sentence linkers for clarity.' },
          example: 'In addition, ... · As a result, ... · Overall, ...',
        },
      ],
      audioLines: [
        'I strongly support expanding bike lanes and metro lines in big cities.',
        'Despite the high upfront cost, better public transit saves commuters hours every week.',
        'In addition, fewer cars on the road means cleaner air; for instance, many European cities saw pollution drop.',
        'As a result, neighborhoods become safer and more pleasant. Overall, it is a smart long-term investment.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu và thu âm quan điểm 60 giây của bạn về một chủ đề quen thuộc.', en: 'Listen to the model and record your 60-second opinion.' },
      ],
      voicePromptEn: 'Despite the cost, public transit saves time; in addition, it cuts pollution. Overall, it is worth it.',
      voicePromptVi: 'Mặc dù tốn kém, giao thông công cộng tiết kiệm thời gian; thêm vào đó còn giảm ô nhiễm. Nhìn chung rất đáng đầu tư.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill chọn nhanh từ nối chuẩn ngữ pháp!', en: 'Day 6: Linking Words Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'week164-speed-drill',
      title: { vi: 'Phản xạ nhanh: Từ nối nâng cao', en: 'Speed Drill: Advanced Linking Words' },
      subtitle: { vi: 'Nối câu đối lập, bổ sung & kết quả trong 4–5 giây', en: 'Link contrast, addition, and results in 4–5 seconds' },
      goal: {
        vi: 'Phản xạ đúng ngữ pháp với despite, due to, in addition, as a result.',
        en: 'Use linking words with accurate grammar under time pressure.',
      },
      intro: {
        vi: 'Chú ý: dùng danh từ hoặc V-ing sau "despite" và "due to"!',
        en: 'Remember: use a noun or -ing verb after "despite" and "due to"!',
      },
      vocab: [
        { en: 'exhaustion', ipa: '/ɪɡˈzɔːs.tʃən/', vi: 'sự kiệt sức', example: 'Despite his exhaustion, he smiled.', exampleVi: 'Mặc dù kiệt sức, anh ấy vẫn mỉm cười.' },
      ],
      patterns: [
        {
          en: 'Despite + [noun/V-ing]... / Due to + [noun]...',
          vi: 'Mặc dù... / Do...',
        },
      ],
      pronunciation: [
        {
          sound: 'despite · due to · as a result',
          ipa: '/dɪˈspaɪt · duː tuː/',
          tip: { vi: 'Đọc rõ ràng từ nối để người nghe bắt được mạch logic.', en: 'Articulate linkers clearly to signpost your logic.' },
          example: 'Despite the delay · As a result',
        },
      ],
      audioLines: [
        'Why was the match postponed? It was postponed due to heavy rain!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill.', en: 'Complete all 5 Speed Drill prompts.' },
      ],
      voicePromptEn: 'Despite the rain, we went hiking; as a result, our shoes got muddy.',
      voicePromptVi: 'Mặc dù trời mưa, chúng tôi vẫn đi leo núi; kết quả là giày bị lấm bùn.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai thuyết phục quản lý về đề xuất làm việc linh hoạt!', en: 'Day 7: Role-play pitching a proposal to your manager!' },
      speedDrill: [
        {
          id: 'w164-sd1',
          questionEn: 'It rained heavily, but the festival still happened. Connect with "Despite".',
          questionVi: 'Trời mưa to nhưng lễ hội vẫn diễn ra. Nối câu dùng "Despite".',
          responseSeconds: 4,
          modelAnswerEn: 'Despite the heavy rain, the festival still went ahead.',
          hintVi: 'Dùng "Despite the heavy rain,...".',
        },
        {
          id: 'w164-sd2',
          questionEn: 'Our sales grew 30%, so we opened a second branch. Connect with "As a result".',
          questionVi: 'Doanh số tăng 30% nên chúng tôi mở chi nhánh thứ hai. Nối bằng "As a result".',
          responseSeconds: 5,
          modelAnswerEn: 'Our sales grew thirty percent; as a result, we opened a second branch.',
          hintVi: 'Dùng "; as a result,...".',
        },
        {
          id: 'w164-sd3',
          questionEn: 'Why was your flight delayed? (Use "due to" + noun)',
          questionVi: 'Tại sao chuyến bay của bạn bị trễ? (Dùng "due to" + danh từ)',
          responseSeconds: 4,
          modelAnswerEn: 'My flight was delayed due to a technical issue.',
          hintVi: 'Dùng "due to + danh từ".',
        },
        {
          id: 'w164-sd4',
          questionEn: 'Give one extra benefit of cycling to work using "In addition".',
          questionVi: 'Nêu thêm một lợi ích của việc đạp xe đi làm dùng "In addition".',
          responseSeconds: 5,
          modelAnswerEn: 'Cycling saves money; in addition, it keeps you fit.',
          hintVi: 'Dùng "; in addition,...".',
        },
        {
          id: 'w164-sd5',
          questionEn: 'Give a quick example of a healthy daily habit using "For instance".',
          questionVi: 'Đưa 1 ví dụ về thói quen tốt hằng ngày dùng "For instance".',
          responseSeconds: 4,
          modelAnswerEn: 'Small habits help—for instance, drinking water right after waking up.',
          hintVi: 'Dùng "for instance,...".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week164-roleplay',
      title: { vi: 'Nhập vai: Trình bày đề xuất với Trưởng phòng Elena', en: 'Role-Play: Pitching a Proposal to Elena' },
      subtitle: { vi: 'Bảo vệ quan điểm thuyết phục bằng từ nối nâng cao', en: 'Present a structured proposal using advanced linkers' },
      goal: {
        vi: 'Hoàn thành 8 lượt trình bày và phản hồi câu hỏi phản biện dùng từ nối Tuần 164.',
        en: 'Complete an 8-turn pitch using Week 164 linking words.',
      },
      intro: {
        vi: 'Bạn đang đề xuất với trưởng phòng Elena về việc áp dụng "No-Meeting Wednesdays" (Thứ Tư không họp) để đội ngũ tập trung làm việc sâu.',
        en: 'You are pitching "No-Meeting Wednesdays" to your manager Elena so the team gets deeper focus time.',
      },
      vocab: [
        { en: 'deep work', ipa: '/diːp wɜːrk/', vi: 'làm việc tập trung sâu', example: 'Engineers need uninterrupted deep work.', exampleVi: 'Kỹ sư cần thời gian làm việc tập trung sâu không bị ngắt quãng.' },
      ],
      patterns: [
        {
          en: 'Despite [concern], [benefit]. In addition, ... As a result, ...',
          vi: 'Mặc dù [lo ngại], [lợi ích]. Thêm vào đó, ... Kết quả là, ...',
        },
      ],
      pronunciation: [
        {
          sound: 'Clear signposting in pitches',
          ipa: '/dɪˈspaɪt · ɪn əˈdɪʃən · ˌoʊvɚˈɑːl/',
          tip: { vi: 'Nhấn nhẹ các từ nối để người nghe dễ theo dõi từng luận điểm.', en: 'Give linkers subtle emphasis to guide your listener.' },
          example: 'Despite · In addition · As a result · Overall',
        },
      ],
      audioLines: [
        'Despite some concerns, a no-meeting day boosts focus; as a result, we finish tasks faster.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Elena và tự chấm điểm.', en: 'Complete the 8-turn role-play with Elena and self-rate.' },
      ],
      voicePromptEn: 'In addition to reducing stress, it gives us deep work time; overall, it boosts productivity.',
      voicePromptVi: 'Bên cạnh việc giảm căng thẳng, nó giúp ta có thời gian làm việc sâu; nhìn chung giúp tăng năng suất.',
      nextDayTeaser: { vi: 'Tuần 165: Thành ngữ & Cách nói tự nhiên của người bản xứ!', en: 'Week 165: Everyday Idioms & Natural Expressions!' },
      rolePlay: {
        scenario: { vi: 'Đề xuất chính sách "Thứ Tư không họp" với trưởng phòng Elena.', en: 'Pitching a "No-Meeting Wednesday" trial to manager Elena.' },
        partnerName: 'Elena',
        learnerRole: 'Thành viên đề xuất (Team Proposer)',
        lines: [
          { speaker: 'partner', en: 'Thanks for setting up this chat! Tell me more about your "No-Meeting Wednesday" idea.', vi: 'Cảm ơn bạn đã hẹn trao đổi! Kể thêm cho mình về ý tưởng "Thứ Tư không họp" đi.' },
          { speaker: 'learner', en: 'Thanks, Elena! Currently, people lose focus due to frequent short calls; as a result, big tasks get delayed.', vi: 'Cảm ơn Elena! Hiện tại mọi người hay mất tập trung do nhiều cuộc gọi ngắn; kết quả là việc lớn bị chậm.', hint: { vi: 'Dùng "due to" và "as a result".', en: 'Use "due to" and "as a result".' } },
          { speaker: 'partner', en: 'I see that. However, what if an urgent client issue comes up on a Wednesday?', vi: 'Mình hiểu. Tuy nhiên, nếu thứ Tư có việc khẩn của khách hàng thì sao?' },
          { speaker: 'learner', en: 'Good point! Despite the no-meeting rule, urgent client calls can still happen—it only applies to internal syncs.', vi: 'Ý rất hay! Mặc dù có quy tắc không họp, các cuộc gọi khẩn với khách vẫn diễn ra bình thường—chỉ áp dụng cho họp nội bộ thôi.', hint: { vi: 'Dùng "Despite + noun".', en: 'Use "Despite + noun".' } },
          { speaker: 'partner', en: 'That makes sense. Are there any other benefits we should expect?', vi: 'Nghe hợp lý đấy. Còn lợi ích nào khác nữa không?' },
          { speaker: 'learner', en: 'Yes! In addition to deeper focus, team stress will drop. For instance, another branch saw fewer overtime hours.', vi: 'Có chứ! Bên cạnh việc tập trung sâu hơn, áp lực nhóm sẽ giảm. Chẳng hạn, một chi nhánh khác đã giảm hẳn giờ làm thêm.', hint: { vi: 'Dùng "In addition to" và "For instance".', en: 'Use "In addition to" and "For instance".' } },
          { speaker: 'partner', en: 'Sounds promising! Let us test it for one month and review the results.', vi: 'Nghe hứa hẹn đấy! Hãy thử nghiệm một tháng rồi xem kết quả nhé.' },
          { speaker: 'learner', en: 'Awesome! Overall, I am confident this trial will help everyone work smarter.', vi: 'Tuyệt vời! Nhìn chung, mình tin đợt thử nghiệm này sẽ giúp mọi người làm việc hiệu quả hơn.', hint: { vi: 'Dùng "Overall".', en: 'Use "Overall".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w164-c1', label: { vi: 'Dùng đúng ngữ pháp sau despite / due to / in addition to', en: 'Accurate grammar after linkers' }, description: { vi: 'Dùng danh từ hoặc V-ing chuẩn, không dùng "despite of".', en: 'Used nouns/V-ing accurately without "despite of".' }, maxPoints: 5 },
        { id: 'w164-c2', label: { vi: 'Kết hợp đa dạng từ nối nguyên nhân, bổ sung, tóm tắt', en: 'Varied linkers across turns' }, description: { vi: 'Dùng tự nhiên due to, as a result, despite, for instance, overall.', en: 'Integrated all linker categories smoothly.' }, maxPoints: 5 },
        { id: 'w164-c3', label: { vi: 'Ngắt nghỉ hợp lý sau từ nối', en: 'Clear pausing and signposting' }, description: { vi: 'Giữ mạch trình bày thuyết phục.', en: 'Persuasive, well-paced delivery.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_165 = buildWeekLessons({
  weekNumber: 165,
  level: 'Level A2→B1',
  weekTitleVi: 'Thành ngữ & Cách nói tự nhiên của người bản xứ',
  weekTitleEn: 'Everyday Idioms & Natural Expressions',
  days: [
    {
      dayNumber: 1,
      slug: 'idioms-agreement-and-decisions',
      title: { vi: 'Thành ngữ đồng thuận & quyết định: on the same page', en: 'Idioms for Decisions: on the same page, call it a day' },
      subtitle: { vi: 'Hiểu và dùng 5 thành ngữ công sở–đời sống phổ biến nhất', en: 'Master 5 high-frequency everyday idioms' },
      goal: {
        vi: 'Hiểu đúng nghĩa bóng và ngữ cảnh dùng 5 thành ngữ giao tiếp tự nhiên của người bản xứ.',
        en: 'Use 5 common idioms in the right tone and context.',
      },
      intro: {
        vi: 'Ở trình độ B1, thành ngữ (idioms) giúp bạn hiểu phim ảnh, podcast và đồng nghiệp bản xứ nói chuyện hàng ngày mà không bị "đơ" khi nghe nghĩa đen.',
        en: 'Everyday idioms unlock natural movies, podcasts, and casual office banter so you never get stuck on literal meanings.',
      },
      vocab: [
        { en: 'on the same page', ipa: '/ɑːn ðə seɪm peɪdʒ/', vi: 'đồng thuận, hiểu giống nhau', example: 'Let us have a quick chat to make sure we are on the same page.', exampleVi: 'Hãy trao đổi nhanh để đảm bảo chúng ta hiểu thống nhất với nhau.' },
        { en: 'call it a day', ipa: '/kɔːl ɪt ə deɪ/', vi: 'nghỉ tay, kết thúc ngày làm việc', example: 'We have done plenty today—let us call it a day.', exampleVi: 'Hôm nay làm nhiều rồi—nghỉ tay thôi nào.' },
        { en: 'piece of cake', ipa: '/piːs ʌv keɪk/', vi: 'dễ như ăn bánh, quá đơn giản', example: 'After practicing all week, the quiz was a piece of cake.', exampleVi: 'Sau khi luyện cả tuần, bài kiểm tra dễ như ăn bánh.' },
        { en: 'in the long run', ipa: '/ɪn ðə lɔːŋ rʌn/', vi: 'về lâu về dài', example: 'Buying quality shoes saves money in the long run.', exampleVi: 'Mua giày tốt sẽ tiết kiệm tiền về lâu dài.' },
        { en: 'break the ice', ipa: '/breɪk ði aɪs/', vi: 'phá tan sự ngại ngùng ban đầu', example: 'A quick game helped break the ice at the workshop.', exampleVi: 'Một trò chơi nhỏ giúp phá tan bầu không khí ngại ngùng ở hội thảo.' },
      ],
      patterns: [
        {
          en: 'Let us [make sure we are on the same page / call it a day].',
          vi: 'Hãy [đảm bảo chúng ta thống nhất / nghỉ tay kết thúc hôm nay] nhé.',
        },
      ],
      pronunciation: [
        {
          sound: 'call it a day /kɔːl ɪɾə deɪ/ · piece of cake /piːsə keɪk/',
          ipa: '/kɔːlɪɾə deɪ · piːsə keɪk/',
          tip: { vi: 'Đọc lướt "of" thành /ə/ và nối "call it a" thành /kɔːlɪɾə/.', en: 'Reduce "of" to /ə/ and link "call it a" smoothly.' },
          example: 'call it a day · piece of cake · break the ice',
        },
      ],
      audioLines: [
        'We played a fun trivia game to break the ice with the new interns.',
        'Once everyone was on the same page, setting up the schedule was a piece of cake.',
        'It is almost six o clock—let us call it a day and continue tomorrow.',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu mẫu và tập đọc nối âm "call it a day", "piece of cake".', en: 'Listen to the 3 lines and practice smooth linking.' },
      ],
      voicePromptEn: 'Once we got on the same page, the task was a piece of cake, so we called it a day early.',
      voicePromptVi: 'Một khi đã thống nhất quan điểm, việc đó dễ như ăn bánh nên tụi mình nghỉ sớm.',
      nextDayTeaser: { vi: 'Ngày 2: Thành ngữ về cảm xúc & tình huống: under the weather, play it by ear!', en: 'Day 2: Mood and flexibility idioms!' },
    },
    {
      dayNumber: 2,
      slug: 'idioms-mood-and-flexibility',
      title: { vi: 'Thành ngữ cảm xúc & linh hoạt: under the weather, play it by ear', en: 'Mood & Flexibility: under the weather, play it by ear' },
      subtitle: { vi: 'Nói khéo khi thấy mệt, bận hoặc chưa chốt lịch cứng', en: 'Express feeling unwell or staying flexible naturally' },
      goal: {
        vi: 'Nghe hiểu và dùng tự nhiên các thành ngữ về sức khỏe nhẹ, sự linh hoạt và tình huống bất ngờ.',
        en: 'Understand and use idioms for mood, health, and flexibility.',
      },
      intro: {
        vi: 'Khi hơi mệt nhẹ, người bản xứ hay nói "I am feeling a bit under the weather". Khi chưa chốt giờ cụ thể, họ nói "Let us play it by ear" (tùy cơ ứng biến nhé).',
        en: 'Say "under the weather" when feeling slightly unwell, and "play it by ear" when keeping plans flexible.',
      },
      vocab: [
        { en: 'under the weather', ipa: '/ˈʌn.dɚ ðə ˈweð.ɚ/', vi: 'hơi mệt, không được khỏe lắm', example: 'I am feeling a bit under the weather today, so I will rest.', exampleVi: 'Hôm nay tôi thấy hơi mệt trong người nên sẽ nghỉ ngơi.' },
        { en: 'play it by ear', ipa: '/pleɪ ɪt baɪ ɪr/', vi: 'tùy cơ ứng biến, tới đâu hay tới đó', example: 'We do not have a strict plan—let us just play it by ear.', exampleVi: 'Chúng ta chưa có kế hoạch cứng—cứ tùy cơ ứng biến nhé.' },
        { en: 'hang in there', ipa: '/hæŋ ɪn ðer/', vi: 'cố lên, kiên trì thêm chút nữa', example: 'Exams are almost over—hang in there!', exampleVi: 'Sắp thi xong rồi—cố lên nhé!' },
        { en: 'out of the blue', ipa: '/aʊt ʌv ðə bluː/', vi: 'bất thình lình, từ đâu rơi xuống', example: 'An old friend texted me out of the blue.', exampleVi: 'Một người bạn cũ tự dưng nhắn tin cho tôi.' },
      ],
      patterns: [
        {
          en: 'I am feeling [a bit under the weather], so let us [play it by ear].',
          vi: 'Mình thấy [hơi mệt một chút], nên cứ [tùy cơ ứng biến] nhé.',
        },
      ],
      pronunciation: [
        {
          sound: 'play it by ear /pleɪ ɪt baɪ ɪr/ · out of the blue /aʊɾəv ðə bluː/',
          ipa: '/pleɪɪt baɪ ɪr · aʊɾə ðə bluː/',
          tip: { vi: 'Bật nhẹ /t/ trong "out" thành /ɾ/ nối sang "of" đọc lướt.', en: 'Flap /t/ in "out" and reduce "of" to /ə/.' },
          example: 'out of the blue · under the weather',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Jules', text: 'Are we still going hiking tomorrow morning?' },
        { speaker: 'B', speakerLabel: 'Sam', text: 'I am feeling a little under the weather tonight, so let us play it by ear in the morning.' },
        { speaker: 'A', speakerLabel: 'Jules', text: 'Totally fine! Oh, by the way, Mia called me out of the blue and might join if we go.' },
        { speaker: 'B', speakerLabel: 'Sam', text: 'Oh nice! Tell her I will text her by eight a.m.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm Listening Quiz.', en: 'Listen to the dialogue and finish the Listening Quiz.' },
      ],
      voicePromptEn: 'I am a bit under the weather today, so let us play weekend plans by ear.',
      voicePromptVi: 'Hôm nay mình hơi mệt trong người, nên kế hoạch cuối tuần cứ tùy cơ ứng biến nhé.',
      nextDayTeaser: { vi: 'Ngày 3: Thành ngữ về tiền bạc, thời gian & nỗ lực!', en: 'Day 3: Time, money, and effort idioms!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng dựa vào hội thoại.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w165d2-q1',
            question: { vi: 'Tại sao Sam muốn tùy cơ ứng biến cho buổi leo núi sáng mai?', en: 'Why does Sam want to play tomorrow’s hike by ear?' },
            options: ['The weather forecast is bad', 'He is feeling a bit under the weather', 'He has to work'],
            correctIndex: 1,
            explanation: { vi: 'Sam nói: "I am feeling a little under the weather tonight."', en: 'He is feeling under the weather.' },
          },
          {
            id: 'w165d2-q2',
            question: { vi: 'Ai vừa bất ngờ gọi cho Jules?', en: 'Who called Jules out of the blue?' },
            options: ['His boss', 'Mia', 'Sam’s brother'],
            correctIndex: 1,
            explanation: { vi: 'Jules nói: "Mia called me out of the blue."', en: 'Mia called out of the blue.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'idioms-effort-and-timing',
      title: { vi: 'Thành ngữ về nỗ lực & thời điểm: hit the nail on the head', en: 'Effort & Timing: hit the nail on the head, go the extra mile' },
      subtitle: { vi: 'Khen ngợi tinh tế và nói đúng trọng tâm', en: 'Compliment effort and pinpoint ideas naturally' },
      goal: {
        vi: 'Dùng thành ngữ khen ngợi sự cố gắng hoặc xác nhận ai đó nói quá chuẩn.',
        en: 'Use idioms to praise effort and confirm spot-on ideas.',
      },
      intro: {
        vi: 'Khi đồng nghiệp nói đúng trúng phóc vấn đề, hãy khen: "You hit the nail on the head!" Khi ai đó làm vượt mong đợi, hãy nói: "She always goes the extra mile."',
        en: 'When someone nails the exact point, say "You hit the nail on the head!" When someone exceeds expectations, say "They go the extra mile."',
      },
      vocab: [
        { en: 'hit the nail on the head', ipa: '/hɪt ðə neɪl ɑːn ðə hed/', vi: 'nói trúng phóc, đoán đúng trọng tâm', example: 'You hit the nail on the head with that comment.', exampleVi: 'Bạn nói trúng phóc vấn đề với nhận xét đó đấy.' },
        { en: 'go the extra mile', ipa: '/ɡoʊ ði ˈek.strə maɪl/', vi: 'cố gắng vượt mức mong đợi', example: 'Our support team always goes the extra mile for clients.', exampleVi: 'Đội ngũ hỗ trợ luôn nỗ lực hết mình vì khách hàng.' },
        { en: 'in the nick of time', ipa: '/ɪn ðə nɪk ʌv taɪm/', vi: 'vừa kịp lúc (phút chót)', example: 'We reached the gate in the nick of time.', exampleVi: 'Chúng tôi tới cửa lên máy bay vừa kịp phút chót.' },
        { en: 'cost an arm and a leg', ipa: '/kɔːst æn ɑːrm ænd ə leɡ/', vi: 'đắt cắt cổ', example: 'Renting downtown costs an arm and a leg.', exampleVi: 'Thuê nhà ở trung tâm đắt cắt cổ.' },
      ],
      patterns: [
        {
          en: 'You really [hit the nail on the head]—we should [go the extra mile] on this.',
          vi: 'Bạn thực sự [nói trúng phóc]—chúng ta nên [nỗ lực thêm chút nữa] cho việc này.',
        },
      ],
      pronunciation: [
        {
          sound: 'an arm and a leg /ən ɑːrm ən ə leɡ/',
          ipa: '/ənɑːrmənə leɡ/',
          tip: { vi: '"And" đọc lướt nhẹ thành /ən/ trong cụm thành ngữ.', en: 'Reduce "and" to /ən/ in fixed phrases.' },
          example: 'an arm and a leg · in the nick of time',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Rachel', text: 'Why are customers leaving such great reviews for our new café?' },
        { speaker: 'B', speakerLabel: 'Minh', text: 'Honestly, the baristas go the extra mile to remember regular orders.' },
        { speaker: 'A', speakerLabel: 'Rachel', text: 'You hit the nail on the head! Personal service makes all the difference.' },
        { speaker: 'B', speakerLabel: 'Minh', text: 'Totally—and our prices do not cost an arm and a leg either!' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời Listening Quiz.', en: 'Listen to the dialogue and finish the Listening Quiz.' },
      ],
      voicePromptEn: 'You hit the nail on the head—going the extra mile for clients pays off in the long run.',
      voicePromptVi: 'Bạn nói trúng phóc rồi—nỗ lực thêm một chút vì khách hàng luôn xứng đáng về lâu dài.',
      nextDayTeaser: { vi: 'Ngày 4: Cách đáp tự nhiên: Sounds good, Fair enough, Long story short!', en: 'Day 4: Natural conversational reactions!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng dựa vào hội thoại.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w165d3-q1',
            question: { vi: 'Theo Minh, tại sao khách hàng đánh giá tốt quán cà phê mới?', en: 'According to Minh, why are customers leaving great reviews?' },
            options: ['Free Wi-Fi', 'Baristas go the extra mile remembering orders', 'Live music on weekends'],
            correctIndex: 1,
            explanation: { vi: 'Minh nói: "the baristas go the extra mile to remember regular orders."', en: 'Baristas go the extra mile.' },
          },
          {
            id: 'w165d3-q2',
            question: { vi: 'Minh nhận xét gì về giá cả của quán?', en: 'What does Minh say about the prices?' },
            options: ['They are very expensive', 'They do not cost an arm and a leg', 'They went up recently'],
            correctIndex: 1,
            explanation: { vi: 'Minh nói: "our prices do not cost an arm and a leg either!"', en: 'They are reasonable / do not cost an arm and a leg.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'natural-conversational-fillers',
      title: { vi: 'Phản hồi tự nhiên: Fair enough, Long story short', en: 'Natural Reactions: Fair enough, Long story short' },
      subtitle: { vi: 'Mở đầu, tóm tắt và đồng tình tự nhiên như người bản xứ', en: 'React, summarize, and keep conversations flowing' },
      goal: {
        vi: 'Dùng các cụm giao tiếp ngắn giúp hội thoại bớt cứng và tự nhiên hơn hẳn.',
        en: 'Use short conversational expressions to sound natural and engaged.',
      },
      intro: {
        vi: 'Người bản xứ rất ít nói "I understand your reason" mà nói "Fair enough". Thay vì "To summarize briefly", họ nói "Long story short".',
        en: 'Native speakers say "Fair enough" instead of "I accept your point", and "Long story short" instead of "To summarize".',
      },
      vocab: [
        { en: 'fair enough', ipa: '/fer ɪˈnʌf/', vi: 'nghe hợp lý đấy, chấp nhận được', example: 'You need to rest before tomorrow’s flight—fair enough.', exampleVi: 'Bạn cần nghỉ ngơi trước chuyến bay ngày mai—hợp lý thôi.' },
        { en: 'long story short', ipa: '/lɔːŋ ˈstɔːr.i ʃɔːrt/', vi: 'nói ngắn gọn lại là', example: 'Long story short, we missed the bus and walked home.', exampleVi: 'Nói ngắn gọn là tụi mình lỡ xe buýt và đi bộ về.' },
        { en: 'makes sense', ipa: '/meɪks sens/', vi: 'nghe có lý đấy', example: 'That makes sense—thanks for explaining.', exampleVi: 'Nghe có lý đấy—cảm ơn bạn đã giải thích.' },
        { en: 'no wonder', ipa: '/noʊ ˈwʌn.dɚ/', vi: 'hèn gì, thảo nào', example: 'You slept only four hours? No wonder you are tired!', exampleVi: 'Bạn ngủ có 4 tiếng thôi á? Thảo nào trông mệt thế!' },
      ],
      patterns: [
        {
          en: 'Long story short, [outcome]. / No wonder [reaction]!',
          vi: 'Nói ngắn gọn là [kết quả]. / Thảo nào [phản ứng]!',
        },
      ],
      pronunciation: [
        {
          sound: 'fair enough /fer ɪˈnʌf/ · no wonder /noʊ ˈwʌn.dɚ/',
          ipa: '/ferɪˈnʌf · noʊ ˈwʌndɚ/',
          tip: { vi: 'Nối /r/ cuối "fair" sang "enough" (/ferɪˈnʌf/).', en: 'Link /r/ in "fair" smoothly into "enough".' },
          example: 'fair enough · makes sense · no wonder',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Tom', text: 'Sorry I am half an hour late—my bike had a flat tire, and then it started pouring!' },
        { speaker: 'B', speakerLabel: 'Linh', text: 'Oh no! No wonder you look drenched!' },
        { speaker: 'A', speakerLabel: 'Tom', text: 'Yeah, long story short, I pushed my bike to a repair shop and took a cab here.' },
        { speaker: 'B', speakerLabel: 'Linh', text: 'Fair enough! Grab a seat and order a hot tea first.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm Listening Quiz.', en: 'Listen to the dialogue and finish the Listening Quiz.' },
      ],
      voicePromptEn: 'Long story short, we fixed the bug in the nick of time—no wonder everyone cheered!',
      voicePromptVi: 'Nói ngắn gọn là tụi mình sửa lỗi kịp phút chót—thảo nào ai cũng reo hò!',
      nextDayTeaser: { vi: 'Ngày 5: Kể chuyện 1 phút dùng mượt thành ngữ đời sống!', en: 'Day 5: 1-minute idiom story!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng dựa vào hội thoại.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w165d4-q1',
            question: { vi: 'Tại sao Tom đến muộn nửa tiếng?', en: 'Why was Tom 30 minutes late?' },
            options: ['He overslept', 'His bike had a flat tire and it rained', 'He went to the wrong café'],
            correctIndex: 1,
            explanation: { vi: 'Tom nói: "my bike had a flat tire, and then it started pouring!"', en: 'Flat tire and heavy rain.' },
          },
          {
            id: 'w165d4-q2',
            question: { vi: 'Cuối cùng Tom đã đến quán bằng cách nào?', en: 'How did Tom finally get to the café?' },
            options: ['He took a cab', 'He walked', 'He rode his bike'],
            correctIndex: 0,
            explanation: { vi: 'Tom nói: "pushed my bike to a repair shop and took a cab here."', en: 'He took a cab.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'week165-idiom-story',
      title: { vi: 'Tổng hợp: Kể chuyện 1 phút tự nhiên như người bản xứ', en: 'Review: 1-Minute Natural Idiom Story' },
      subtitle: { vi: 'Ghép 5+ thành ngữ và phản hồi tự nhiên vào câu chuyện', en: 'Weave 5+ idioms into a casual story' },
      goal: {
        vi: 'Kể liền mạch 1 phút về một ngày đáng nhớ dùng tự nhiên các thành ngữ Tuần 165.',
        en: 'Tell a 1-minute story using Week 165 idioms naturally.',
      },
      intro: {
        vi: 'Bí quyết dùng thành ngữ hay là KHÔNG nhồi nhét quá đà—chỉ cần 4–5 cụm đặt đúng chỗ là bài nói đã rất tự nhiên.',
        en: 'The secret to idioms is natural placement—4 to 5 well-placed idioms make your speech shine.',
      },
      vocab: [
        { en: 'smooth sailing', ipa: '/smuːð ˈseɪ.lɪŋ/', vi: 'thuận buồm xuôi gió', example: 'After Monday, the rest of the week was smooth sailing.', exampleVi: 'Sau thứ Hai, cả tuần còn lại thuận buồm xuôi gió.' },
      ],
      patterns: [
        {
          en: 'Out of the blue, ... Long story short, ... Once we were on the same page, it was a piece of cake!',
          vi: 'Bất ngờ là, ... Nói ngắn gọn là, ... Một khi đã thống nhất, mọi việc dễ như ăn bánh!',
        },
      ],
      pronunciation: [
        {
          sound: 'Natural stress on idioms',
          ipa: '/piːsə keɪk · nɪkəv taɪm/',
          tip: { vi: 'Nhấn vào từ khóa chính của thành ngữ (CAKE, HEAD, TIME, BLUE).', en: 'Stress the content anchor of each idiom (CAKE, HEAD, TIME, BLUE).' },
          example: 'piece of CAKE · nick of TIME · out of the BLUE',
        },
      ],
      audioLines: [
        'Last Friday started out tough because I was feeling a bit under the weather.',
        'Out of the blue, a client asked for an urgent slide deck before five p.m.',
        'Long story short, my teammate went the extra mile to help me pull the numbers together.',
        'Once we got on the same page, finishing the slides was a piece of cake, and we sent it in the nick of time!',
      ],
      missionSteps: [
        { vi: 'Nghe câu chuyện mẫu và thu âm phiên bản 60 giây của bạn.', en: 'Listen to the sample story and record your 60-second version.' },
      ],
      voicePromptEn: 'Out of the blue we got an urgent task, but once we were on the same page, it was a piece of cake.',
      voicePromptVi: 'Bất ngờ tụi mình nhận được việc gấp, nhưng khi đã thống nhất thì mọi thứ dễ như ăn bánh.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ thành ngữ trong 4–5 giây!', en: 'Day 6: Idioms Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'week165-speed-drill',
      title: { vi: 'Phản xạ nhanh: Thành ngữ & Cách nói tự nhiên', en: 'Speed Drill: Everyday Idioms' },
      subtitle: { vi: 'Bật ngay thành ngữ đúng ngữ cảnh trong 4–5 giây', en: 'Pick and say the right idiom in 4–5 seconds' },
      goal: {
        vi: 'Phản xạ nhanh bằng thành ngữ thay cho câu diễn đạt dài dòng.',
        en: 'Respond concisely with natural idioms.',
      },
      intro: {
        vi: 'Đọc tình huống và bật ngay câu phản hồi dùng thành ngữ phù hợp!',
        en: 'Read each situation and respond with the matching idiom!',
      },
      vocab: [
        { en: 'wrap up', ipa: '/ræp ʌp/', vi: 'kết thúc', example: 'Let us call it a day.', exampleVi: 'Nghỉ tay thôi.' },
      ],
      patterns: [
        {
          en: 'It was a piece of cake! / Let us play it by ear.',
          vi: 'Dễ như ăn bánh! / Cứ tùy cơ ứng biến nhé.',
        },
      ],
      pronunciation: [
        {
          sound: 'call it a day · hit the nail on the head',
          ipa: '/kɔːlɪɾə deɪ/',
          tip: { vi: 'Đọc liền cả cụm thành ngữ như một từ dài.', en: 'Say each idiom as one smooth rhythmic chunk.' },
          example: 'call it a day · fair enough',
        },
      ],
      audioLines: [
        'How was the test? It was a piece of cake!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill.', en: 'Complete all 5 Speed Drill prompts.' },
      ],
      voicePromptEn: 'That makes sense—let us play it by ear tomorrow and call it a day now.',
      voicePromptVi: 'Nghe hợp lý đấy—mai cứ tùy cơ ứng biến, còn giờ nghỉ tay thôi.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai trò chuyện cà phê với người bạn bản xứ Liam!', en: 'Day 7: Role-play casual catch-up with Liam!' },
      speedDrill: [
        {
          id: 'w165-sd1',
          questionEn: 'It is 6 p.m. and everyone is tired. Suggest stopping work for today.',
          questionVi: 'Đã 6 giờ chiều và mọi người đều mệt. Đề nghị nghỉ tay thôi.',
          responseSeconds: 4,
          modelAnswerEn: 'We have done great work today—let us call it a day!',
          hintVi: 'Dùng "call it a day".',
        },
        {
          id: 'w165-sd2',
          questionEn: 'Your friend asks if the driving test was hard, but you found it super easy.',
          questionVi: 'Bạn hỏi thi lái xe có khó không, nhưng bạn thấy cực dễ.',
          responseSeconds: 4,
          modelAnswerEn: 'Honestly, it was a piece of cake!',
          hintVi: 'Dùng "a piece of cake".',
        },
        {
          id: 'w165-sd3',
          questionEn: 'Your friend hasn’t decided where to eat on Saturday yet. Suggest staying flexible.',
          questionVi: 'Bạn chưa chốt thứ Bảy ăn ở đâu. Đề nghị cứ tùy cơ ứng biến.',
          responseSeconds: 4,
          modelAnswerEn: 'No rush—let us just play it by ear on Saturday.',
          hintVi: 'Dùng "play it by ear".',
        },
        {
          id: 'w165-sd4',
          questionEn: 'Your teammate just explained the exact root cause of a problem. Agree!',
          questionVi: 'Đồng đội vừa chỉ ra đúng trúng phóc nguyên nhân vấn đề. Tán thành ngay!',
          responseSeconds: 4,
          modelAnswerEn: 'You hit the nail on the head!',
          hintVi: 'Dùng "hit the nail on the head".',
        },
        {
          id: 'w165-sd5',
          questionEn: 'You caught the last train with only 15 seconds left. How do you describe it?',
          questionVi: 'Bạn lên kịp chuyến tàu cuối khi chỉ còn 15 giây. Bạn kể thế nào?',
          responseSeconds: 4,
          modelAnswerEn: 'I caught the last train in the nick of time!',
          hintVi: 'Dùng "in the nick of time".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week165-roleplay',
      title: { vi: 'Nhập vai: Tám chuyện cuối tuần cùng Liam', en: 'Role-Play: Casual Catch-Up with Liam' },
      subtitle: { vi: 'Dùng thành ngữ và cách phản hồi tự nhiên trong 8 lượt', en: 'Blend idioms and natural reactions across 8 turns' },
      goal: {
        vi: 'Trò chuyện tự nhiên 8 lượt với Liam sử dụng đúng ngữ cảnh các thành ngữ Tuần 165.',
        en: 'Have an 8-turn natural catch-up using Week 165 idioms accurately.',
      },
      intro: {
        vi: 'Bạn và Liam ngồi cà phê cuối tuần kể chuyện công việc và dự định sắp tới.',
        en: 'You and Liam are catching up over weekend coffee about work and upcoming plans.',
      },
      vocab: [
        { en: 'catch a break', ipa: '/kætʃ ə breɪk/', vi: 'gặp may, được nghỉ ngơi chút', example: 'Hope you catch a break soon!', exampleVi: 'Hy vọng bạn sớm được nghỉ ngơi!' },
      ],
      patterns: [
        {
          en: 'Long story short... / Fair enough! / Let us play it by ear.',
          vi: 'Nói ngắn gọn là... / Nghe hợp lý đấy! / Cứ tùy cơ ứng biến nhé.',
        },
      ],
      pronunciation: [
        {
          sound: 'Casual connected idioms',
          ipa: '/ferɪˈnʌf · piːsə keɪk/',
          tip: { vi: 'Giữ giọng tự nhiên, thoải mái như nói chuyện với bạn thân.', en: 'Keep a relaxed, friendly tone.' },
          example: 'no wonder · fair enough · call it a day',
        },
      ],
      audioLines: [
        'Long story short, we finished in the nick of time, so let us play this weekend by ear!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Liam và tự chấm điểm.', en: 'Complete the 8-turn role-play with Liam and self-rate.' },
      ],
      voicePromptEn: 'No wonder you are tired! Hang in there, and let us call it a day early tomorrow.',
      voicePromptVi: 'Thảo nào bạn mệt thế! Cố lên nhé, mai mình nghỉ tay sớm thôi.',
      nextDayTeaser: { vi: 'Tuần 166: Checkpoint 15 · Ôn tập tổng hợp Tuần 157–165!', en: 'Week 166: Checkpoint 15 · Weeks 157–165 Review!' },
      rolePlay: {
        scenario: { vi: 'Gặp gỡ cuối tuần trò chuyện thoải mái cùng bạn thân Liam.', en: 'Casual weekend coffee catch-up with friend Liam.' },
        partnerName: 'Liam',
        learnerRole: 'Bạn thân (Close Friend)',
        lines: [
          { speaker: 'partner', en: 'Hey! You look way more relaxed today than on Wednesday. Survive the big launch?', vi: 'Này! Trông bạn hôm nay thư giãn hơn hẳn hôm thứ Tư đấy. Vượt qua đợt ra mắt lớn rồi à?' },
          { speaker: 'learner', en: 'Yes! Long story short, we fixed the final bug in the nick of time on Thursday night.', vi: 'Ừ! Nói ngắn gọn là tối thứ Năm tụi mình sửa xong lỗi cuối vừa kịp phút chót luôn.', hint: { vi: 'Dùng "Long story short" và "in the nick of time".', en: 'Use "Long story short" and "in the nick of time".' } },
          { speaker: 'partner', en: 'No wonder you were offline all Friday! Did you take the day off to rest?', vi: 'Thảo nào thứ Sáu thấy bạn mất hút! Bạn xin nghỉ để nghỉ ngơi à?' },
          { speaker: 'learner', en: 'Yeah, I was feeling a bit under the weather, so I decided to call it a day early and sleep.', vi: 'Ừ, mình thấy hơi mệt trong người nên quyết định nghỉ sớm để ngủ bù.', hint: { vi: 'Dùng "under the weather" và "call it a day".', en: 'Use "under the weather" and "call it a day".' } },
          { speaker: 'partner', en: 'Fair enough! By the way, an old college friend texted me out of the blue about a dinner next Saturday.', vi: 'Hợp lý quá! À, một bạn đại học cũ tự dưng nhắn tin rủ đi ăn tối thứ Bảy tới.' },
          { speaker: 'learner', en: 'Oh fun! Are you thinking of going to that Italian place downtown, or does it cost an arm and a leg?', vi: 'Ồ vui thế! Bạn tính đi quán Ý ở trung tâm hay chỗ đó đắt cắt cổ?', hint: { vi: 'Dùng "cost an arm and a leg".', en: 'Use "cost an arm and a leg".' } },
          { speaker: 'partner', en: 'Yeah, that place is pricey. Maybe we should pick a casual spot so everyone is happy.', vi: 'Ừ chỗ đó hơi đắt thật. Chắc chọn quán bình dân chút cho ai cũng thoải mái.' },
          { speaker: 'learner', en: 'You hit the nail on the head! Let us play it by ear until Wednesday and confirm then.', vi: 'Bạn nói trúng phóc luôn! Cứ tùy cơ ứng biến tới thứ Tư rồi chốt nhé.', hint: { vi: 'Dùng "hit the nail on the head" và "play it by ear".', en: 'Use "hit the nail on the head" and "play it by ear".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w165-c1', label: { vi: 'Dùng đúng ngữ cảnh 5+ thành ngữ Tuần 165', en: 'Accurate context for 5+ idioms' }, description: { vi: 'Dùng tự nhiên long story short, in the nick of time, under the weather, hit the nail on the head, play it by ear.', en: 'Used target idioms naturally in context.' }, maxPoints: 5 },
        { id: 'w165-c2', label: { vi: 'Phản hồi tự nhiên với fair enough / no wonder', en: 'Natural conversational reactions' }, description: { vi: 'Giữ mạch trò chuyện sống động.', en: 'Kept dialogue natural and engaging.' }, maxPoints: 5 },
        { id: 'w165-c3', label: { vi: 'Nối âm mượt và nhấn đúng từ khóa thành ngữ', en: 'Smooth linking and idiom stress' }, description: { vi: 'Không đọc rời rạc từng từ.', en: 'Delivered idioms as smooth chunks.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_166 = buildWeekLessons({
  weekNumber: 166,
  level: 'Level A2→B1',
  weekTitleVi: 'Checkpoint 15 · Ôn tập Tuần 157–165',
  weekTitleEn: 'Checkpoint 15 · Weeks 157–165 Review',
  days: [
    {
      dayNumber: 1,
      slug: 'checkpoint15-phrasal-verbs-prepositions',
      title: { vi: 'Ôn tập 1: Cụm động từ & Giới từ đi kèm (Tuần 157–159)', en: 'Review 1: Phrasal Verbs & Dependent Prepositions' },
      subtitle: { vi: 'Tổng hợp take off, follow up, interested in, depend on', en: 'Consolidate Weeks 157–159 accuracy' },
      goal: {
        vi: 'Hệ thống lại cụm động từ đời sống, công sở và cặp tính từ/động từ + giới từ.',
        en: 'Review everyday/workplace phrasal verbs and dependent prepositions.',
      },
      intro: {
        vi: 'Chào mừng đến Checkpoint 15! Hôm nay chúng ta kiểm tra lại phản xạ với cụm động từ tách được, cụm công sở và giới từ đi kèm (Tuần 157–159).',
        en: 'Welcome to Checkpoint 15! Day 1 consolidates phrasal verbs and dependent prepositions from Weeks 157–159.',
      },
      vocab: [
        { en: 'figure out', ipa: '/ˈfɪɡ.jɚ aʊt/', vi: 'tìm ra cách giải quyết', example: 'We figured it out together.', exampleVi: 'Chúng tôi đã cùng nhau tìm ra cách giải quyết.' },
        { en: 'follow up', ipa: '/ˈfɑː.loʊ ʌp/', vi: 'theo dõi tiếp sau đó', example: 'I will follow up with the team tomorrow.', exampleVi: 'Tôi sẽ theo dõi lại với nhóm vào ngày mai.' },
        { en: 'responsible for', ipa: '/rɪˈspɑːn.sə.bəl fɔːr/', vi: 'chịu trách nhiệm cho', example: 'She is responsible for client onboarding.', exampleVi: 'Cô ấy chịu trách nhiệm hướng dẫn khách hàng mới.' },
        { en: 'depend on', ipa: '/dɪˈpend ɑːn/', vi: 'phụ thuộc vào', example: 'Our launch depends on final testing.', exampleVi: 'Ngày ra mắt phụ thuộc vào kiểm thử cuối.' },
      ],
      patterns: [
        {
          en: 'I am responsible for [V-ing], and I will [look into it / follow up] before we wrap up.',
          vi: 'Tôi chịu trách nhiệm [làm gì], và tôi sẽ [xem xét / theo dõi] trước khi kết thúc.',
        },
      ],
      pronunciation: [
        {
          sound: 'figure it out · responsible for · depend on',
          ipa: '/ˈfɪɡjɚ ɪɾaʊt · dɪˈpendɑːn/',
          tip: { vi: 'Nối phụ âm cuối sang nguyên âm đầu để câu nói trôi chảy.', en: 'Link final consonants into initial vowels smoothly.' },
          example: 'figure it out · depend on · wrap it up',
        },
      ],
      audioLines: [
        'I am responsible for sorting out client issues and following up on weekly feedback.',
        'At first I was worried about taking on too much, but my teammates stepped in to back me up.',
        'Success depends on staying focused and never giving up.',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu tổng hợp và tự kiểm tra lại vị trí đại từ "it/them".', en: 'Listen to the 3 summary lines and verify pronoun placement.' },
      ],
      voicePromptEn: 'I am responsible for following up with clients, and I will sort it out today.',
      voicePromptVi: 'Tôi chịu trách nhiệm theo dõi lại với khách hàng và sẽ giải quyết xong trong hôm nay.',
      nextDayTeaser: { vi: 'Ngày 2: Ôn tập Mệnh đề quan hệ & Quá khứ hoàn thành (Tuần 160–161)!', en: 'Day 2: Non-defining clauses & Past Perfect review!' },
    },
    {
      dayNumber: 2,
      slug: 'checkpoint15-clauses-past-perfect',
      title: { vi: 'Ôn tập 2: Mệnh đề quan hệ & Quá khứ hoàn thành', en: 'Review 2: Relative Clauses & Past Perfect' },
      subtitle: { vi: 'Ghép mượt ", who / which" và "had + V3 before..."', en: 'Combine non-defining clauses with Past Perfect storytelling' },
      goal: {
        vi: 'Nghe và sử dụng chuẩn mệnh đề không xác định cùng quá khứ hoàn thành trong kể chuyện.',
        en: 'Use non-defining clauses and Past Perfect accurately in stories.',
      },
      intro: {
        vi: 'Ngày 2 ôn lại Tuần 160–161: chèn thông tin phụ với ", who / which / where" và sắp xếp sự kiện trước–sau với "had + V3".',
        en: 'Day 2 reviews Weeks 160–161: parenthetical clauses and Past Perfect sequencing.',
      },
      vocab: [
        { en: 'by the time', ipa: '/baɪ ðə taɪm/', vi: 'vào lúc mà', example: 'By the time we got there, the show had started.', exampleVi: 'Vào lúc chúng tôi tới, chương trình đã bắt đầu rồi.' },
        { en: 'which means', ipa: '/wɪtʃ miːnz/', vi: 'điều đó có nghĩa là', example: 'We finished early, which means we can relax.', exampleVi: 'Chúng tôi xong sớm, điều đó có nghĩa là có thể thư giãn.' },
      ],
      patterns: [
        {
          en: '[Person], who [extra info], told me they had already [V3].',
          vi: '[Ai đó], người mà [thông tin thêm], bảo tôi rằng họ đã [làm gì] rồi.',
        },
      ],
      pronunciation: [
        {
          sound: 'Comma pause + "\'d" contraction',
          ipa: '/maɪ ˈkɑːliːɡ | huː lɪvz hɪr | sed ʃiːd left/',
          tip: { vi: 'Ngắt nhẹ ở dấu phẩy và rút gọn "had" thành "\'d".', en: 'Pause lightly at commas and contract "had" to "\'d".' },
          example: 'My friend, who arrived early, said she’d ordered coffee.',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Daniel', text: 'Did you meet Sarah, who just transferred from our Tokyo office?' },
        { speaker: 'B', speakerLabel: 'Linh', text: 'Yes! By the time I arrived at the café, she had already ordered drinks for both of us.' },
        { speaker: 'A', speakerLabel: 'Daniel', text: 'How thoughtful! Did she find an apartment yet?' },
        { speaker: 'B', speakerLabel: 'Linh', text: 'She did—right near the park, which means she can walk to work every day.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm Listening Quiz.', en: 'Listen to the dialogue and finish the Listening Quiz.' },
      ],
      voicePromptEn: 'My colleague, who flew in yesterday, told me she had already visited the old quarter.',
      voicePromptVi: 'Đồng nghiệp của tôi, người mới bay tới hôm qua, bảo tôi cô ấy đã đi thăm phố cổ rồi.',
      nextDayTeaser: { vi: 'Ngày 3: Ôn tập Tương lai tiếp diễn & Điều kiện loại 3 (Tuần 162–163)!', en: 'Day 3: Future Continuous & Third Conditional review!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng dựa vào hội thoại.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w166d2-q1',
            question: { vi: 'Khi Linh tới quán cà phê, Sarah đã làm gì rồi?', en: 'What had Sarah already done by the time Linh arrived?' },
            options: ['Paid the bill and left', 'Ordered drinks for both of them', 'Called Daniel'],
            correctIndex: 1,
            explanation: { vi: 'Linh nói: "she had already ordered drinks for both of us."', en: 'She had ordered drinks for both of them.' },
          },
          {
            id: 'w166d2-q2',
            question: { vi: 'Việc căn hộ gần công viên có nghĩa là gì với Sarah?', en: 'What does living near the park mean for Sarah?' },
            options: ['She can walk to work every day', 'She has lower rent', 'She needs a car'],
            correctIndex: 0,
            explanation: { vi: 'Linh nói: "which means she can walk to work every day."', en: 'She can walk to work every day.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'checkpoint15-future-and-third-conditional',
      title: { vi: 'Ôn tập 3: Tương lai tiếp diễn & Điều kiện loại 3', en: 'Review 3: Future Continuous & Third Conditional' },
      subtitle: { vi: 'Nhìn về phía trước (will be + V-ing) & rút kinh nghiệm quá khứ', en: 'Balance future plans with past reflections' },
      goal: {
        vi: 'Phân biệt và sử dụng linh hoạt thì Tương lai tiếp diễn cùng Điều kiện loại 3.',
        en: 'Contrast Future Continuous plans with Third Conditional reflections.',
      },
      intro: {
        vi: 'Ngày 3 kết hợp hai trục thời gian đối lập: quá khứ giả định (If I had known, I would have...) và tương lai đang diễn ra (This time next month, I will be...).',
        en: 'Day 3 pairs two opposite time frames: past hypotheticals (If I had...) and future in progress (will be + V-ing).',
      },
      vocab: [
        { en: 'plan on', ipa: '/plæn ɑːn/', vi: 'dự định', example: 'I plan on taking a certification next quarter.', exampleVi: 'Tôi dự định thi chứng chỉ vào quý tới.' },
        { en: 'should have', ipa: '/ˈʃʊd.əv/', vi: 'đáng lẽ nên', example: 'I should have started preparing earlier.', exampleVi: 'Đáng lẽ tôi nên chuẩn bị sớm hơn.' },
      ],
      patterns: [
        {
          en: 'If I had [V3] earlier, I would have [V3]. Still, this time next year, I will be [V-ing].',
          vi: 'Nếu lúc trước tôi [làm gì] sớm hơn, tôi đã... Dù vậy, giờ này năm sau tôi sẽ đang...',
        },
      ],
      pronunciation: [
        {
          sound: 'would’ve · should’ve · I’ll be',
          ipa: '/ˈwʊdəv · ˈʃʊdəv · aɪl biː/',
          tip: { vi: 'Giữ rõ sự khác biệt giữa "I\'ll be" (tương lai) và "I\'d / would\'ve" (quá khứ).', en: 'Keep "I\'ll be" distinct from "I\'d / would\'ve".' },
          example: 'would’ve saved · I’ll be working',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Marcus', text: 'Looking back, is there anything you would have changed about last year?' },
        { speaker: 'B', speakerLabel: 'Elena', text: 'If I had known how helpful networking was, I would have attended more meetups.' },
        { speaker: 'A', speakerLabel: 'Marcus', text: 'Makes sense! What about next year?' },
        { speaker: 'B', speakerLabel: 'Elena', text: 'This time next year, I will be leading our new mentorship group and speaking at two conferences!' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm Listening Quiz.', en: 'Listen to the dialogue and finish the Listening Quiz.' },
      ],
      voicePromptEn: 'If I had started earlier, I would have saved time; next month, I will be launching the project.',
      voicePromptVi: 'Nếu bắt đầu sớm hơn tôi đã tiết kiệm được thời gian; tháng tới tôi sẽ đang triển khai dự án.',
      nextDayTeaser: { vi: 'Ngày 4: Ôn tập Từ nối nâng cao & Thành ngữ (Tuần 164–165)!', en: 'Day 4: Linking words & idioms review!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng dựa vào hội thoại.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w166d3-q1',
            question: { vi: 'Elena nói giá mà năm ngoái cô ấy làm gì nhiều hơn?', en: 'What does Elena say she would have done more last year?' },
            options: ['Taken more vacations', 'Attended more meetups', 'Changed jobs'],
            correctIndex: 1,
            explanation: { vi: 'Elena nói: "I would have attended more meetups."', en: 'Attended more meetups.' },
          },
          {
            id: 'w166d3-q2',
            question: { vi: 'Giờ này năm sau Elena sẽ đang làm gì?', en: 'What will Elena be doing this time next year?' },
            options: ['Studying abroad', 'Leading a mentorship group and speaking at conferences', 'Retiring early'],
            correctIndex: 1,
            explanation: { vi: 'Elena nói: "leading our new mentorship group and speaking at two conferences."', en: 'Leading a mentorship group and speaking at two conferences.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'checkpoint15-linkers-and-idioms',
      title: { vi: 'Ôn tập 4: Từ nối nâng cao & Thành ngữ bản xứ', en: 'Review 4: Linking Words & Everyday Idioms' },
      subtitle: { vi: 'Kết hợp despite, as a result với on the same page, play it by ear', en: 'Blend formal linkers with natural idioms' },
      goal: {
        vi: 'Nghe hiểu và kết hợp mượt từ nối logic với thành ngữ giao tiếp tự nhiên.',
        en: 'Combine logical linkers with everyday idioms smoothly.',
      },
      intro: {
        vi: 'Ngày 4 kết nối Tuần 164 và 165: lập luận chặt chẽ với "despite / in addition / as a result" nhưng vẫn giữ giọng điệu thân thiện bằng thành ngữ.',
        en: 'Day 4 blends structured linkers (despite, as a result) with warm, natural idioms.',
      },
      vocab: [
        { en: 'despite', ipa: '/dɪˈspaɪt/', vi: 'mặc dù (+ Danh từ/V-ing)', example: 'Despite the rush, we stayed calm.', exampleVi: 'Mặc dù vội, chúng tôi vẫn giữ bình tĩnh.' },
        { en: 'as a result', ipa: '/æz ə rɪˈzʌlt/', vi: 'kết quả là', example: 'As a result, the launch went smoothly.', exampleVi: 'Kết quả là buổi ra mắt diễn ra suôn sẻ.' },
        { en: 'on the same page', ipa: '/ɑːn ðə seɪm peɪdʒ/', vi: 'đồng thuận, thống nhất', example: 'Everyone is finally on the same page.', exampleVi: 'Cuối cùng mọi người cũng thống nhất với nhau.' },
      ],
      patterns: [
        {
          en: 'Despite [issue], we got on the same page; as a result, [outcome] was a piece of cake.',
          vi: 'Mặc dù [vấn đề], chúng tôi đã thống nhất được; kết quả là [việc đó] dễ như ăn bánh.',
        },
      ],
      pronunciation: [
        {
          sound: 'despite · as a result · on the same page',
          ipa: '/dɪˈspaɪt · æzə rɪˈzʌlt/',
          tip: { vi: 'Giữ nhịp điệu tự tin khi chuyển từ từ nối sang thành ngữ.', en: 'Keep smooth rhythm transitioning from linkers to idioms.' },
          example: 'Despite the delay · on the same page',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Chloe', text: 'How did the client workshop go yesterday?' },
        { speaker: 'B', speakerLabel: 'Ben', text: 'Honestly, despite starting twenty minutes late due to traffic, it went great!' },
        { speaker: 'A', speakerLabel: 'Chloe', text: 'Glad to hear! Did both teams agree on the timeline?' },
        { speaker: 'B', speakerLabel: 'Ben', text: 'Yes! Once we got on the same page, finalizing the schedule was a piece of cake.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm Listening Quiz.', en: 'Listen to the dialogue and finish the Listening Quiz.' },
      ],
      voicePromptEn: 'Despite the late start, we got on the same page; as a result, the rest was a piece of cake.',
      voicePromptVi: 'Mặc dù bắt đầu muộn, chúng tôi đã thống nhất được; kết quả là phần còn lại dễ như ăn bánh.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói tổng hợp B1 90 giây qua toàn bộ Module 8!', en: 'Day 5: 90-second Module 8 B1 Capstone Talk!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng dựa vào hội thoại.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w166d4-q1',
            question: { vi: 'Buổi workshop hôm qua gặp trục trặc gì lúc đầu?', en: 'What hiccup happened at the start of yesterday’s workshop?' },
            options: ['The projector broke', 'It started 20 minutes late due to traffic', 'The client canceled'],
            correctIndex: 1,
            explanation: { vi: 'Ben nói: "despite starting twenty minutes late due to traffic."', en: 'It started 20 minutes late due to traffic.' },
          },
          {
            id: 'w166d4-q2',
            question: { vi: 'Sau khi hai nhóm thống nhất (on the same page), việc chốt lịch trình thế nào?', en: 'Once both teams were on the same page, how was finalizing the schedule?' },
            options: ['Still very difficult', 'A piece of cake', 'Postponed until next week'],
            correctIndex: 1,
            explanation: { vi: 'Ben nói: "finalizing the schedule was a piece of cake."', en: 'It was a piece of cake.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'checkpoint15-capstone-monologue',
      title: { vi: 'Tổng hợp Checkpoint 15: Bài nói B1 hoàn chỉnh', en: 'Checkpoint 15 Capstone: Full B1 Talk' },
      subtitle: { vi: 'Kết hợp đủ 9 tuần kiến thức trong một bài nói tự nhiên', en: 'Synthesize all Module 8 structures in one cohesive talk' },
      goal: {
        vi: 'Trình bày bài nói 60–90 giây mạch lạc dùng cụm động từ, giới từ, mệnh đề quan hệ, quá khứ hoàn thành, tương lai tiếp diễn, từ nối và thành ngữ.',
        en: 'Deliver a cohesive 60–90 second talk integrating Module 8 structures.',
      },
      intro: {
        vi: 'Đây là bài tổng duyệt B1 của cả Module 8! Nghe bài mẫu để thấy cách các cấu trúc Tuần 157–165 hòa quyện tự nhiên trong cùng một câu chuyện.',
        en: 'Your Module 8 B1 showcase! Listen to how Weeks 157–165 blend seamlessly in one natural talk.',
      },
      vocab: [
        { en: 'milestone', ipa: '/ˈmaɪl.stoʊn/', vi: 'cột mốc quan trọng', example: 'Reaching B1 fluency is a huge milestone.', exampleVi: 'Đạt độ trôi chảy B1 là một cột mốc lớn.' },
      ],
      patterns: [
        {
          en: 'Looking back, if I had..., I would have... Despite..., I am proud of... This time next year, I will be...',
          vi: 'Nhìn lại, nếu lúc đó tôi..., thì tôi đã... Mặc dù..., tôi tự hào về... Giờ này năm sau tôi sẽ đang...',
        },
      ],
      pronunciation: [
        {
          sound: 'Connected speech & natural pacing',
          ipa: '/ɪn ˈhɑːɪndsaɪt | dɪˈspaɪt/',
          tip: { vi: 'Giữ nhịp nói ổn định, ngắt nghỉ đúng chỗ ở dấu phẩy và từ nối.', en: 'Maintain steady pacing with clear pauses at commas and linkers.' },
          example: 'in hindsight · despite · overall',
        },
      ],
      audioLines: [
        'A year ago, I almost gave up on speaking English fluently because I was afraid of making mistakes.',
        'By the time I joined this routine, I had already tried three apps without much success.',
        'However, my mentor, who always goes the extra mile, helped me figure out a daily speaking habit.',
        'Despite my busy schedule, I focused on practicing every morning; as a result, my confidence grew fast.',
        'If I hadn’t stayed consistent, I wouldn’t have reached this milestone! This time next year, I will be leading meetings in English.',
      ],
      missionSteps: [
        { vi: 'Nghe bài tổng duyệt mẫu 2 lần.', en: 'Listen to the capstone model twice.' },
        { vi: 'Tự thu âm bài nói 60–90 giây về hành trình và mục tiêu của chính bạn.', en: 'Record your own 60–90 second Module 8 capstone talk.' },
      ],
      voicePromptEn: 'Despite a busy schedule, I never gave up; as a result, this time next year I will be speaking confidently.',
      voicePromptVi: 'Mặc dù lịch trình bận rộn, tôi đã không bỏ cuộc; kết quả là giờ này năm sau tôi sẽ đang nói tự tin.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill tổng hợp toàn bộ Module 8!', en: 'Day 6: Comprehensive Module 8 Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'checkpoint15-speed-drill',
      title: { vi: 'Phản xạ tổng hợp: Checkpoint 15 Speed Drill', en: 'Checkpoint 15 Speed Drill: Mixed B1' },
      subtitle: { vi: 'Phản xạ linh hoạt 5 cấu trúc trọng tâm trong 4–5 giây', en: 'Switch smoothly across 5 Module 8 structures in 4–5 seconds' },
      goal: {
        vi: 'Chuyển đổi nhanh giữa cụm động từ, giới từ, mệnh đề quan hệ, điều kiện loại 3 và từ nối.',
        en: 'Switch rapidly across Module 8 grammar and vocabulary.',
      },
      intro: {
        vi: '5 câu hỏi tổng hợp toàn bộ Tuần 157–165. Sẵn sàng bật phản xạ B1 nhé!',
        en: '5 rapid-fire prompts covering Weeks 157–165. Let us test your B1 reflexes!',
      },
      vocab: [
        { en: 'stay consistent', ipa: '/steɪ kənˈsɪs.tənt/', vi: 'giữ sự đều đặn', example: 'Staying consistent pays off.', exampleVi: 'Giữ sự đều đặn luôn mang lại trái ngọt.' },
      ],
      patterns: [
        {
          en: 'Mix: Phrasal verbs + Prepositions + Clauses + Conditionals + Linkers',
          vi: 'Phối hợp linh hoạt các cấu trúc đã học',
        },
      ],
      pronunciation: [
        {
          sound: 'Fast accurate switching',
          ipa: '/ˈfɪɡjɚ ɪɾaʊt · ˈwʊdəv/',
          tip: { vi: 'Giữ tốc độ vừa phải nhưng chắc chắn đúng ngữ pháp.', en: 'Keep a steady pace with clean grammar.' },
          example: 'sorted it out · would’ve stayed · despite',
        },
      ],
      audioLines: [
        'We sorted it out in the nick of time, and now everyone is on the same page!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành cả 5 câu Speed Drill tổng hợp.', en: 'Complete all 5 mixed Speed Drill prompts.' },
      ],
      voicePromptEn: 'I am proud of figuring it out, and despite the delay, we finished in the nick of time.',
      voicePromptVi: 'Tôi tự hào vì đã tìm ra cách giải quyết, và mặc dù bị trễ, chúng tôi vẫn xong kịp phút chót.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai tổng kết Checkpoint 15 với cố vấn Alex!', en: 'Day 7: Checkpoint 15 Capstone Role-Play with Alex!' },
      speedDrill: [
        {
          id: 'w166-sd1',
          questionEn: 'A client reported a bug. Reassure them using a phrasal verb + "it".',
          questionVi: 'Khách hàng báo lỗi. Trấn an họ dùng cụm động từ tách được + "it".',
          responseSeconds: 4,
          modelAnswerEn: 'Do not worry—I will look into it and sort it out right away.',
          hintVi: 'Dùng "look into it" hoặc "sort it out".',
        },
        {
          id: 'w166-sd2',
          questionEn: 'What are you responsible for, and what are you good at?',
          questionVi: 'Bạn chịu trách nhiệm việc gì và giỏi việc gì? (dùng đúng giới từ + V-ing)',
          responseSeconds: 5,
          modelAnswerEn: 'I am responsible for training new staff and good at solving tricky problems.',
          hintVi: 'Dùng "responsible for + V-ing" và "good at + V-ing".',
        },
        {
          id: 'w166-sd3',
          questionEn: 'You didn’t set an alarm, so you missed the 7 a.m. train. Use 3rd Conditional.',
          questionVi: 'Bạn không đặt báo thức nên lỡ chuyến tàu 7 giờ sáng. Dùng Điều kiện loại 3.',
          responseSeconds: 5,
          modelAnswerEn: 'If I had set an alarm, I would have caught the seven a.m. train.',
          hintVi: 'Dùng "If I had set..., I would have caught...".',
        },
        {
          id: 'w166-sd4',
          questionEn: 'What will you be doing this time next year?',
          questionVi: 'Giờ này năm sau bạn sẽ đang làm gì? (Dùng Tương lai tiếp diễn)',
          responseSeconds: 4,
          modelAnswerEn: 'This time next year, I will be working on bigger international projects.',
          hintVi: 'Dùng "I will be + V-ing".',
        },
        {
          id: 'w166-sd5',
          questionEn: 'Connect "heavy rain" and "we enjoyed the trip" using "Despite".',
          questionVi: 'Nối "mưa to" và "chúng tôi vẫn tận hưởng chuyến đi" dùng "Despite".',
          responseSeconds: 4,
          modelAnswerEn: 'Despite the heavy rain, we really enjoyed the trip.',
          hintVi: 'Dùng "Despite the heavy rain,...".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'checkpoint15-roleplay',
      title: { vi: 'Nhập vai Checkpoint 15: Tổng kết B1 cùng Cố vấn Alex', en: 'Checkpoint 15 Role-Play: B1 Review with Mentor Alex' },
      subtitle: { vi: 'Phỏng vấn tổng hợp 8 lượt ứng dụng trọn vẹn Module 8', en: '8-turn capstone chat integrating all Module 8 skills' },
      goal: {
        vi: 'Chứng minh khả năng giao tiếp B1 tự tin qua 8 lượt hội thoại tổng hợp kiến thức Tuần 157–165.',
        en: 'Demonstrate confident B1 fluency across an 8-turn capstone conversation.',
      },
      intro: {
        vi: 'Chúc mừng bạn đã đi hết Module 8! Trong buổi trò chuyện tổng kết với cố vấn Alex, hãy phối hợp tự nhiên cụm động từ, giới từ, mệnh đề quan hệ, điều kiện loại 3, tương lai tiếp diễn, từ nối và thành ngữ.',
        en: 'Congrats on completing Module 8! In this capstone check-in with mentor Alex, showcase everything from Weeks 157–165.',
      },
      vocab: [
        { en: 'pay off', ipa: '/peɪ ɔːf/', vi: 'được đền đáp xứng đáng', example: 'All your hard work is paying off.', exampleVi: 'Mọi nỗ lực của bạn đang được đền đáp xứng đáng.' },
      ],
      patterns: [
        {
          en: 'All Module 8 structures combined naturally',
          vi: 'Phối hợp tự nhiên toàn bộ cấu trúc Module 8',
        },
      ],
      pronunciation: [
        {
          sound: 'Confident B1 connected speech',
          ipa: '/peɪ ɔːf · ˈwʊdəv · dɪˈspaɪt/',
          tip: { vi: 'Giữ tốc độ tự nhiên, ngắt nghỉ hợp lý và nhấn đúng trọng tâm.', en: 'Keep natural pacing, clear pauses, and confident stress.' },
          example: 'paying off · on the same page · despite',
        },
      ],
      audioLines: [
        'Despite a few close calls, all our hard work paid off, and we are ready for the next level!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai tổng kết với Alex và tự đánh giá.', en: 'Complete the 8-turn capstone role-play with Alex and self-rate.' },
      ],
      voicePromptEn: 'Despite the challenges, my hard work paid off, and next year I will be using English daily.',
      voicePromptVi: 'Mặc dù có nhiều thử thách, nỗ lực của tôi đã được đền đáp và năm tới tôi sẽ dùng tiếng Anh hằng ngày.',
      nextDayTeaser: { vi: 'Hoàn thành Module 8! Sẵn sàng bước vào chặng B1 nâng cao tiếp theo!', en: 'Module 8 Complete! Ready for the next B1 milestone!' },
      rolePlay: {
        scenario: { vi: 'Buổi trò chuyện tổng kết chặng đường B1 cùng cố vấn học tập Alex.', en: 'End-of-module B1 review chat with mentor Alex.' },
        partnerName: 'Alex',
        learnerRole: 'Học viên B1 (B1 Learner)',
        lines: [
          { speaker: 'partner', en: 'Congrats on reaching Checkpoint 15! Looking back at the past nine weeks, how do you feel about your progress?', vi: 'Chúc mừng bạn đã tới Checkpoint 15! Nhìn lại 9 tuần qua, bạn thấy tiến bộ của mình thế nào?' },
          { speaker: 'learner', en: 'I am really proud of staying consistent! Despite a busy job, I never gave up on daily practice.', vi: 'Mình rất tự hào vì đã giữ được sự đều đặn! Dù công việc bận, mình chưa từng bỏ cuộc với việc luyện tập hằng ngày.', hint: { vi: 'Dùng "proud of", "Despite" và "gave up".', en: 'Use "proud of", "Despite", and "gave up".' } },
          { speaker: 'partner', en: 'That is awesome. What was the hardest challenge you had to deal with along the way?', vi: 'Tuyệt vời. Thử thách lớn nhất bạn phải xử lý trong suốt chặng vừa rồi là gì?' },
          { speaker: 'learner', en: 'At first, I was worried about phrasal verbs, which used to confuse me—but once I figured them out, it became a piece of cake.', vi: 'Ban đầu mình hơi lo về cụm động từ, thứ từng làm mình rối—nhưng khi hiểu ra rồi thì dễ như ăn bánh.', hint: { vi: 'Dùng "worried about", ", which ..." và "a piece of cake".', en: 'Use "worried about", ", which ...", and "a piece of cake".' } },
          { speaker: 'partner', en: 'Haha, love that! Is there anything you would have done differently if you had started earlier?', vi: 'Haha thích thế! Có điều gì bạn sẽ làm khác đi nếu được bắt đầu sớm hơn không?' },
          { speaker: 'learner', en: 'Yes! If I had known how helpful recording myself was, I would have started speaking aloud much sooner.', vi: 'Có chứ! Giá mà mình biết việc tự thu âm hữu ích thế nào, mình đã tập nói thành tiếng sớm hơn nhiều rồi.', hint: { vi: 'Dùng Điều kiện loại 3 "If I had known..., I would have...".', en: 'Use Third Conditional.' } },
          { speaker: 'partner', en: 'Great takeaway. And where do you see yourself using English this time next year?', vi: 'Bài học rất hay. Vậy giờ này năm sau bạn hình dung mình sẽ đang dùng tiếng Anh ở đâu?' },
          { speaker: 'learner', en: 'This time next year, I will be leading client calls comfortably; in addition, I plan on traveling abroad!', vi: 'Giờ này năm sau, mình sẽ đang dẫn dắt các cuộc gọi khách hàng một cách thoải mái; thêm vào đó, mình dự định đi du lịch nước ngoài nữa!', hint: { vi: 'Dùng "will be + V-ing", "in addition" và "plan on".', en: 'Use Future Continuous, "in addition", and "plan on".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w166-c1', label: { vi: 'Phối hợp chuẩn các cấu trúc Module 8 (cụm động từ, giới từ, mệnh đề, Loại 3, TLTD)', en: 'Integrated Module 8 grammar accurately' }, description: { vi: 'Dùng đúng ngữ pháp xuyên suốt 8 lượt.', en: 'Used target structures cleanly across turns.' }, maxPoints: 5 },
        { id: 'w166-c2', label: { vi: 'Dùng mượt từ nối (despite, in addition) và thành ngữ (piece of cake)', en: 'Blended linkers and idioms naturally' }, description: { vi: 'Diễn đạt tự nhiên, có chiều sâu B1.', en: 'Natural, idiomatic B1 expression.' }, maxPoints: 5 },
        { id: 'w166-c3', label: { vi: 'Phát âm rõ ràng, nối âm và ngữ điệu tự tin', en: 'Clear pronunciation and confident B1 delivery' }, description: { vi: 'Nói trôi chảy, làm chủ nhịp điệu.', en: 'Fluent, confident pacing.' }, maxPoints: 5 },
      ],
    },
  ],
});

export const WEEKS_162_TO_166: LessonDay[] = [
  ...WEEK_162,
  ...WEEK_163,
  ...WEEK_164,
  ...WEEK_165,
  ...WEEK_166,
];
