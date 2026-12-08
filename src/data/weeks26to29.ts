import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_26 = buildWeekLessons({
  weekNumber: 26,
  level: 'Level A1 Daily',
  weekTitleVi: 'Hôm qua ở đâu? (was / were)',
  weekTitleEn: 'Yesterday — Where Were You?',
  days: [
    {
      dayNumber: 1,
      slug: 'was-were-places',
      title: { vi: 'Từ vựng Nơi chốn & was / were', en: 'Places & Was / Were Basics' },
      subtitle: { vi: 'at home, at work, at a café, yesterday, last night & was / were', en: 'Say where you were yesterday using was and were' },
      goal: {
        vi: 'Nói được hôm qua bạn và bạn bè ở đâu bằng was / were.',
        en: 'State where you and others were yesterday with was and were.',
      },
      intro: {
        vi: 'Chào mừng bạn bước sang chặng mới của A1 Daily: nói về quá khứ! Hôm nay cực nhẹ nhàng: chỉ cần nhớ I/he/she/it dùng WAS, còn you/we/they dùng WERE.',
        en: 'Welcome to past-tense speaking! Today is simple: use WAS with I/he/she/it and WERE with you/we/they.',
      },
      vocab: [
        { en: 'yesterday', ipa: '/ˈjes.tɚ.deɪ/', vi: 'hôm qua', example: 'I was at home yesterday.' },
        { en: 'last night', ipa: '/læst naɪt/', vi: 'tối qua', example: 'We were at a nice café last night.' },
        { en: 'at work', ipa: '/æt wɝːk/', vi: 'ở chỗ làm', example: 'She was at work until 6 p.m.' },
        { en: 'at the gym', ipa: '/æt ðə dʒɪm/', vi: 'ở phòng tập', example: 'They were at the gym.' },
        { en: 'busy / tired', ipa: '/ˈbɪz.i/ · /taɪrd/', vi: 'bận rộn / mệt', example: 'I was really tired last night.' },
      ],
      patterns: [
        {
          en: 'I was [at work] [yesterday afternoon].',
          vi: 'Hôm qua [chiều] tôi ở [chỗ làm].',
          note: { vi: 'was đọc nhẹ là /wəz/ trong câu nói tự nhiên.', en: 'Pronounce unstressed was as /wəz/.' },
        },
        {
          en: 'We were [at a coffee shop] [last night].',
          vi: 'Tối qua chúng tôi ở [quán cà phê].',
          note: { vi: 'you / we / they luôn đi với were (/wɚ/).', en: 'Always pair you/we/they with were.' },
        },
      ],
      pronunciation: [
        {
          sound: 'was /wəz/ · were /wɚ/',
          tip: { vi: 'Không đọc was thành "quất" hay were thành "que". Tròn môi nhẹ /w/ rồi lướt nhanh.', en: 'Start with rounded lips /w/ and keep was/were light.' },
          example: 'was · were · work · yesterday',
        },
      ],
      audioLines: [
        'I was at work all day yesterday.',
        'Last night, I was at home with my family.',
        'Minh and Lan were at the coffee shop around 7 p.m.',
        'We were very busy on Monday morning.',
        'She was tired, so she was in bed early.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu và làm bài kiểm tra nhanh bên dưới.', en: 'Listen to the 5 lines and answer the quick check.' },
        { vi: 'Thu âm 2 câu kể hôm qua bạn ở đâu vào buổi sáng và buổi tối.', en: 'Record 2 sentences saying where you were yesterday morning and evening.' },
      ],
      voicePromptEn: 'Yesterday morning, I was at work. Last night, I was at home with my family.',
      voicePromptVi: 'Sáng hôm qua tôi ở chỗ làm. Tối qua tôi ở nhà với gia đình.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe đoạn hội thoại hỏi thăm cuối tuần & chép chính tả!', en: 'Day 2: Weekend check-in listening & dictation!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe audio trên và chọn đáp án đúng:', en: 'Listen and choose the correct answer:' },
        items: [
          {
            id: 'w26d1-q1',
            question: { vi: 'Minh và Lan đã ở đâu lúc 7 giờ tối?', en: 'Where were Minh and Lan at 7 p.m.?' },
            options: ['Ở phòng tập gym', 'Ở quán cà phê', 'Ở chỗ làm'],
            correctIndex: 1,
            explanation: { vi: 'Audio nói: "Minh and Lan were at the coffee shop around 7 p.m."', en: 'They were at the coffee shop.' },
          },
        ],
      },
    },
    {
      dayNumber: 2,
      slug: 'was-were-listening',
      title: { vi: 'Hôm qua mọi người ở đâu? (Nghe sâu)', en: 'Where Was Everyone? (Deep Listening)' },
      subtitle: { vi: 'Nghe phân biệt was / wasn’t / were / weren’t', en: 'Hear positive and negative past forms clearly' },
      goal: {
        vi: 'Nghe bắt được was / wasn’t / were / weren’t trong hội thoại ngắn.',
        en: 'Distinguish was/wasn’t and were/weren’t in natural speech.',
      },
      intro: {
        vi: 'Hôm nay bạn luyện tai nghe dạng phủ định: wasn’t (không ở) và weren’t (không ở). Nhớ nghe mù lượt 1 trước nhé!',
        en: 'Today you train your ear on negatives: wasn’t and weren’t. Listen without reading first!',
      },
      vocab: [
        { en: "wasn't", ipa: '/ˈwɑː.zənt/', vi: 'đã không (số ít)', example: "He wasn't at the meeting." },
        { en: "weren't", ipa: '/wɝːnt/', vi: 'đã không (số nhiều)', example: "They weren't late." },
        { en: 'late / on time', ipa: '/leɪt/ · /ɑːn taɪm/', vi: 'trễ / đúng giờ', example: 'Sorry, I was a little late.' },
        { en: 'traffic jam', ipa: '/ˈtræf.ɪk dʒæm/', vi: 'tắc đường', example: 'There was a big traffic jam.' },
      ],
      patterns: [
        {
          en: "I wasn't [at the office] yesterday because [I was sick].",
          vi: 'Hôm qua tôi không ở [văn phòng] vì [tôi bị ốm].',
        },
      ],
      pronunciation: [
        {
          sound: "wasn't /ˈwɑː.zənt/ · weren't /wɝːnt/",
          tip: { vi: 'Nhấn rõ âm /z/ và âm cuối /nt/ để người nghe phân biệt với was/were.', en: 'Keep the final /nt/ crisp so negatives stand out.' },
          example: "wasn't · weren't · late · traffic",
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hey Mai, where were you yesterday afternoon? You weren’t at your desk.' },
        { speaker: 'B', text: 'Oh, I wasn’t in the office. I was at a client meeting downtown.' },
        { speaker: 'A', text: 'Was Nam with you?' },
        { speaker: 'B', text: 'No, he wasn’t. He was stuck in a traffic jam.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại 3 lần và trả lời câu hỏi bên dưới.', en: 'Listen 3 times and answer the check below.' },
        { vi: 'Đọc to lại vai B, chú ý âm cuối của wasn’t và weren’t.', en: 'Read role B aloud, keeping wasn’t and weren’t crisp.' },
      ],
      voicePromptEn: "I wasn't in the office yesterday afternoon. I was at a client meeting downtown.",
      voicePromptVi: 'Chiều qua tôi không ở văn phòng. Tôi đi họp với khách hàng ở trung tâm.',
      nextDayTeaser: { vi: 'Ngày 3: Hỏi thăm ai đó bằng Were you…? & Was it…?', en: 'Day 3: Asking Were you…? & Was it…?' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn ý đúng:', en: 'Choose the right answer:' },
        items: [
          {
            id: 'w26d2-q1',
            question: { vi: 'Tại sao Nam không có mặt ở buổi họp?', en: 'Why wasn’t Nam at the meeting?' },
            options: ['Anh ấy bị ốm ở nhà', 'Anh ấy bị kẹt xe', 'Anh ấy đi nhầm văn phòng'],
            correctIndex: 1,
            explanation: { vi: 'Mai nói: "He was stuck in a traffic jam."', en: 'He was stuck in a traffic jam.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'were-you-questions',
      title: { vi: 'Đặt câu hỏi Were you…? / Was it…?', en: 'Asking Were You…? & Was It…?' },
      subtitle: { vi: 'Đảo was/were lên đầu câu để hỏi thăm hôm qua', en: 'Flip was/were to ask about yesterday' },
      goal: {
        vi: 'Hỏi và trả lời Yes/No về quá khứ: Were you…? — Yes, I was.',
        en: 'Ask and answer Yes/No past questions naturally.',
      },
      intro: {
        vi: 'Muốn hỏi hôm qua bạn có bận không, chỉ cần đưa Were lên đầu câu: "Were you busy yesterday?" và lên giọng nhẹ cuối câu!',
        en: 'To ask about yesterday, move Were/Was to the front and lift your tone gently at the end!',
      },
      vocab: [
        { en: 'crowded', ipa: '/ˈkraʊ.dɪd/', vi: 'đông đúc', example: 'Was the restaurant crowded?' },
        { en: 'quiet', ipa: '/ˈkwaɪ.ət/', vi: 'yên tĩnh', example: 'Yes, it was very quiet.' },
        { en: 'fun', ipa: '/fʌn/', vi: 'vui', example: 'Was the party fun?' },
        { en: 'with', ipa: '/wɪð/', vi: 'cùng với', example: 'Who were you with?' },
      ],
      patterns: [
        {
          en: 'Were you [at home] [last night]? — Yes, I was. / No, I wasn’t.',
          vi: '[Tối qua] bạn có ở [nhà] không? — Có. / Không.',
        },
        {
          en: 'Who were you with?',
          vi: 'Bạn đã đi cùng với ai vậy?',
        },
      ],
      pronunciation: [
        {
          sound: 'Were you…? ↗',
          tip: { vi: 'Câu hỏi Yes/No lên giọng nhẹ ở từ cuối câu.', en: 'Use gentle rising intonation at the end of Yes/No questions.' },
          example: 'Were you busy · Was it fun · crowded · quiet',
        },
      ],
      audioLines: [
        'Were you at home last night? Yes, I was.',
        'Was the coffee shop crowded? No, it wasn’t. It was very quiet.',
        'Were they on time for the meeting? Yes, they were.',
        'Who were you with yesterday? I was with my sister.',
      ],
      missionSteps: [
        { vi: 'Nghe và nhại theo ngữ điệu lên giọng ở câu hỏi Yes/No.', en: 'Shadow the rising tone on Yes/No questions.' },
        { vi: 'Thu âm 2 câu hỏi + tự trả lời về tối qua.', en: 'Record 2 questions and answers about last night.' },
      ],
      voicePromptEn: 'Were you busy yesterday? No, I wasn’t. I was with my friend at a quiet café.',
      voicePromptVi: 'Hôm qua bạn có bận không? Không, mình đi cùng bạn ở một quán cà phê yên tĩnh.',
      nextDayTeaser: { vi: 'Ngày 4: Nói về thời tiết & cảm xúc hôm qua (It was sunny / It was great!).', en: 'Day 4: Weather & feelings yesterday!' },
    },
    {
      dayNumber: 4,
      slug: 'was-weather-feelings',
      title: { vi: 'Thời tiết & Cảm xúc hôm qua', en: 'Yesterday’s Weather & Feelings' },
      subtitle: { vi: 'It was sunny / cold / awesome / stressful', en: 'Describe how yesterday felt' },
      goal: {
        vi: 'Nhận xét một ngày đã qua: thời tiết thế nào và cảm xúc ra sao.',
        en: 'Comment on yesterday’s weather and how you felt.',
      },
      intro: {
        vi: 'Khi đồng nghiệp hỏi "How was your weekend?", chỉ cần It was + tính từ là bạn trả lời cực tự nhiên!',
        en: 'When someone asks "How was your weekend?", "It was + adjective" gives an instant natural answer.',
      },
      vocab: [
        { en: 'How was…?', ipa: '/haʊ wəz/', vi: '…thế nào?', example: 'How was your weekend?' },
        { en: 'awesome / great', ipa: '/ˈɔː.səm/ · /ɡreɪt/', vi: 'tuyệt vời', example: 'It was awesome!' },
        { en: 'relaxing', ipa: '/rɪˈlæk.sɪŋ/', vi: 'thư giãn', example: 'Sunday was super relaxing.' },
        { en: 'stressful', ipa: '/ˈstres.fəl/', vi: 'căng thẳng', example: 'Monday was a bit stressful.' },
      ],
      patterns: [
        {
          en: 'How was [your weekend]? — It was [really relaxing].',
          vi: '[Cuối tuần của bạn] thế nào? — [Rất thư giãn].',
        },
      ],
      pronunciation: [
        {
          sound: 'How was /haʊ wəz/',
          tip: { vi: 'Nối mượt How‿was và hạ giọng cuối câu hỏi Wh-.', en: 'Link How‿was smoothly and fall at the end.' },
          example: 'awesome · relaxing · stressful · great',
        },
      ],
      audioLines: [
        'How was your weekend? It was really relaxing!',
        'How was the weather in Da Lat? It was cool and sunny.',
        'Was the meeting stressful? A little, yes.',
        'My Friday was busy, but Saturday was awesome.',
      ],
      missionSteps: [
        { vi: 'Nghe các câu nhận xét và lặp lại theo nhịp.', en: 'Listen and repeat with natural rhythm.' },
        { vi: 'Thu âm trả lời câu hỏi: How was your weekend?', en: 'Record your answer to: How was your weekend?' },
      ],
      voicePromptEn: 'My weekend was really relaxing. The weather was cool and sunny, so I was very happy.',
      voicePromptVi: 'Cuối tuần của mình rất thư giãn. Trời mát và có nắng nên mình thấy rất vui.',
      nextDayTeaser: { vi: 'Ngày 5: Ghép thành đoạn kể 4 câu về ngày hôm qua.', en: 'Day 5: Tell a 4-sentence story about yesterday.' },
    },
    {
      dayNumber: 5,
      slug: 'yesterday-story',
      title: { vi: 'Ghép thành câu chuyện ngắn về hôm qua', en: 'Your Yesterday Mini-Story' },
      subtitle: { vi: 'Nơi chốn + người đi cùng + thời tiết + cảm xúc', en: 'Combine place, company, weather, and mood' },
      goal: {
        vi: 'Nói liền mạch 4–5 câu kể về ngày hôm qua không nhìn chữ.',
        en: 'Speak a smooth 4–5 sentence recap of yesterday.',
      },
      intro: {
        vi: 'Ngày 5 tổng hợp toàn bộ was/were của tuần: sáng ở đâu, trưa với ai, thời tiết sao và buổi tối cảm thấy thế nào.',
        en: 'Day 5 pulls together everything from Week 26 into one smooth mini-story.',
      },
      vocab: [
        { en: 'in the morning', ipa: '/ɪn ðə ˈmɔːr.nɪŋ/', vi: 'vào buổi sáng', example: 'In the morning, I was at work.' },
        { en: 'at noon', ipa: '/æt nuːn/', vi: 'vào buổi trưa', example: 'At noon, I was at a restaurant.' },
        { en: 'after work', ipa: '/ˈæf.tɚ wɝːk/', vi: 'sau giờ làm', example: 'After work, I was at the gym.' },
      ],
      patterns: [
        {
          en: 'In the morning I was [at work], and in the evening I was [at home].',
          vi: 'Buổi sáng tôi ở [chỗ làm], còn buổi tối tôi ở [nhà].',
        },
      ],
      pronunciation: [
        {
          sound: 'in the /ɪn ðə/',
          tip: { vi: 'Đặt nhẹ đầu lưỡi giữa hai răng cho âm /ð/ của the.', en: 'Keep /ð/ in "the" soft and light.' },
          example: 'morning · noon · evening · after work',
        },
      ],
      audioLines: [
        'Yesterday morning, I was at the office. It was a busy morning.',
        'At noon, I was at a small restaurant with my colleague.',
        'The food was delicious and the weather was warm.',
        'Last night, I was at home. I was tired, so I was in bed at 10.',
      ],
      missionSteps: [
        { vi: 'Nghe đoạn mẫu 2 lần rồi tự nói lại lịch hôm qua của bạn.', en: 'Listen twice and retell your own yesterday.' },
      ],
      voicePromptEn: 'Yesterday morning, I was at work. At noon, I was with my friend. Last night, I was at home and it was very relaxing.',
      voicePromptVi: 'Sáng qua tôi ở chỗ làm. Trưa tôi đi cùng bạn. Tối qua tôi ở nhà và rất thư giãn.',
      nextDayTeaser: { vi: 'Ngày 6: Luyện phản xạ nhanh was / were trong 4 giây!', en: 'Day 6: 4-second was/were Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'was-were-drill',
      title: { vi: 'Phản xạ nhanh & Chỉnh phát âm was / were', en: 'Speed Drill: Was / Were' },
      subtitle: { vi: 'Trả lời câu hỏi quá khứ trong 4 giây không ngập ngừng', en: 'Answer past location questions in under 4 seconds' },
      goal: {
        vi: 'Phản xạ tự nhiên với Where were you…? và How was…?',
        en: 'Respond automatically to Where were you…? and How was…?',
      },
      intro: {
        vi: 'Bấm Bắt đầu luyện phản xạ, nghe câu hỏi rồi trả lời to trước khi hết giờ nhé!',
        en: 'Hit Start Drill, listen to each question, and answer aloud before the timer runs out!',
      },
      vocab: [
        { en: 'yesterday evening', ipa: '/ˈjes.tɚ.deɪ ˈiːv.nɪŋ/', vi: 'tối hôm qua', example: 'I was at home yesterday evening.' },
        { en: 'on Sunday', ipa: '/ɑːn ˈsʌn.deɪ/', vi: 'vào Chủ nhật', example: 'We were in the park on Sunday.' },
      ],
      patterns: [
        {
          en: 'Where were you [last night]? — I was [at home].',
          vi: '[Tối qua] bạn ở đâu? — Tôi ở [nhà].',
        },
      ],
      pronunciation: [
        {
          sound: 'was /wəz/ vs wasn’t /ˈwɑː.zənt/',
          tip: { vi: 'Phân biệt rõ câu khẳng định nhẹ và câu phủ định có /nt/.', en: 'Keep affirmative light and negative crisp.' },
          example: "was · wasn't · were · weren't",
        },
      ],
      audioLines: [
        'Where were you yesterday morning? I was at work.',
        'Were you late today? No, I wasn’t. I was on time.',
        'How was the weather? It was sunny and warm.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 4 câu Speed Drill bên dưới.', en: 'Complete all 4 Speed Drill prompts below.' },
      ],
      voicePromptEn: 'Where were you last night? I was at home. Was it relaxing? Yes, it was!',
      voicePromptVi: 'Tối qua bạn ở đâu? Mình ở nhà. Có thoải mái không? Có chứ!',
      nextDayTeaser: { vi: 'Ngày 7: Đóng vai đồng nghiệp hỏi thăm nhau về cuối tuần!', en: 'Day 7: Coworker Weekend Catch-Up Role-Play!' },
      speedDrill: [
        { id: 'w26-sd1', promptEn: 'Where were you yesterday morning?', promptVi: 'Sáng hôm qua bạn ở đâu?', sampleAnswerEn: 'I was at work.', sampleAnswerVi: 'Tôi ở chỗ làm.', targetSeconds: 4 },
        { id: 'w26-sd2', promptEn: 'Were you at home last night?', promptVi: 'Tối qua bạn có ở nhà không?', sampleAnswerEn: 'Yes, I was at home with my family.', sampleAnswerVi: 'Có, tôi ở nhà với gia đình.', targetSeconds: 4 },
        { id: 'w26-sd3', promptEn: 'How was your weekend?', promptVi: 'Cuối tuần của bạn thế nào?', sampleAnswerEn: 'It was really relaxing!', sampleAnswerVi: 'Nó rất thư giãn!', targetSeconds: 4 },
        { id: 'w26-sd4', promptEn: 'Who were you with on Sunday?', promptVi: 'Chủ nhật bạn đi cùng ai?', sampleAnswerEn: 'I was with my best friend.', sampleAnswerVi: 'Tôi đi cùng bạn thân.', targetSeconds: 5 },
      ],
    },
    {
      dayNumber: 7,
      slug: 'was-were-roleplay',
      title: { vi: 'Nhập vai: Hỏi thăm cuối tuần tại văn phòng', en: 'Role-Play: Monday Morning Catch-Up' },
      subtitle: { vi: 'Đóng vai 4 lượt hỏi thăm hôm qua & cuối tuần với đồng nghiệp', en: '4-turn office chat about where you were' },
      goal: {
        vi: 'Trò chuyện tự nhiên 4 lượt về nơi bạn đã đến và cảm giác cuối tuần.',
        en: 'Hold a smooth 4-turn conversation about your weekend.',
      },
      intro: {
        vi: 'Thứ Hai đi làm gặp đồng nghiệp, bạn thử đóng vai hỏi đáp tự nhiên không nhìn script nhé!',
        en: 'Monday morning at the office—practice chatting naturally without reading!',
      },
      vocab: [
        { en: 'Sounds nice!', ipa: '/saʊndz naɪs/', vi: 'Nghe thích thế!', example: 'A quiet café? Sounds nice!' },
        { en: 'How about you?', ipa: '/haʊ əˈbaʊt juː/', vi: 'Còn bạn thì sao?', example: 'I was at home. How about you?' },
      ],
      patterns: [
        {
          en: 'I was [at a café]. How about you?',
          vi: 'Tôi đã ở [quán cà phê]. Còn bạn thì sao?',
        },
      ],
      pronunciation: [
        {
          sound: 'How about you? /haʊ əˈbaʊtʃuː/',
          tip: { vi: 'Nối mượt about‿you nghe tự nhiên như người bản xứ.', en: 'Link about‿you smoothly.' },
          example: 'Sounds nice · How about you · relaxing',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Morning! How was your weekend?' },
        { speaker: 'B', text: 'It was great! On Sunday I was at a quiet café with my sister.' },
        { speaker: 'A', text: 'Sounds nice! Was it crowded?' },
        { speaker: 'B', text: 'No, it wasn’t. How about you? Where were you?' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành đóng vai 2 chiều và tự chấm theo bảng Rubric.', en: 'Complete the role-play and self-rate below.' },
      ],
      voicePromptEn: 'My weekend was great! I was at a quiet café with my sister. How about you?',
      voicePromptVi: 'Cuối tuần của mình rất tuyệt! Mình ở một quán cà phê yên tĩnh với chị gái. Còn bạn thì sao?',
      nextDayTeaser: { vi: 'Tuần 27: Kể việc đã làm với động từ thêm -ed!', en: 'Week 27: Past events with regular -ed verbs!' },
      rolePlay: {
        scenario: { vi: 'Sáng thứ Hai gặp đồng nghiệp Alex ở hành lang văn phòng.', en: 'Monday morning catch-up with coworker Alex.' },
        partnerName: 'Alex',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Hey! Good morning. How was your weekend?', vi: 'Chào buổi sáng! Cuối tuần của bạn thế nào?' },
          { speaker: 'learner', en: 'It was really relaxing! I was at home on Saturday.', vi: 'Rất thư giãn! Thứ Bảy mình ở nhà.', hint: { vi: 'Dùng It was + tính từ', en: 'Use It was + adjective' } },
          { speaker: 'partner', en: 'Nice! And where were you on Sunday evening?', vi: 'Thích nhé! Thế tối Chủ nhật bạn ở đâu?' },
          { speaker: 'learner', en: 'I was at a café with my friend. How about you?', vi: 'Mình ở quán cà phê với bạn. Còn bạn thì sao?' },
        ],
      },
      rubricCriteria: [
          { id: 'w26-c1', label: { vi: 'Dùng đúng was / were (không nhầm sang is/are)', en: 'Used was/were accurately' }, description: { vi: 'Tự đánh giá mức độ trôi chảy khi thực hành.', en: 'Self-assess your fluency during practice.' }, maxPoints: 5 },
          { id: 'w26-c2', label: { vi: 'Lên giọng nhẹ ở câu hỏi Yes/No (Were you…?)', en: 'Used rising tone on Yes/No questions' }, description: { vi: 'Tự đánh giá mức độ trôi chảy khi thực hành.', en: 'Self-assess your fluency during practice.' }, maxPoints: 5 },
        ],
    },
  ],
});

const WEEK_27 = buildWeekLessons({
  weekNumber: 27,
  level: 'Level A1 Daily',
  weekTitleVi: 'Việc đã làm (1) · Động từ có quy tắc (-ed)',
  weekTitleEn: 'Past Events (1) · Regular Verbs',
  days: [
    {
      dayNumber: 1,
      slug: 'regular-ed-verbs',
      title: { vi: 'Động từ quá khứ thêm -ed hằng ngày', en: 'Everyday Regular -ed Verbs' },
      subtitle: { vi: 'worked, cooked, watched, cleaned, stayed, called', en: 'Talk about things you did yesterday with -ed' },
      goal: {
        vi: 'Dùng được 6 động từ thêm -ed quen thuộc để kể việc đã làm hôm qua.',
        en: 'Use 6 common -ed verbs to talk about yesterday.',
      },
      intro: {
        vi: 'Tuần này bạn học cách kể hành động đã làm: chỉ cần thêm -ed vào sau động từ thường (work → worked, cook → cooked)!',
        en: 'This week you learn past actions: just add -ed to regular verbs like work → worked and cook → cooked!',
      },
      vocab: [
        { en: 'worked', ipa: '/wɝːkt/', vi: 'đã làm việc', example: 'I worked until 5 p.m.' },
        { en: 'cooked', ipa: '/kʊkt/', vi: 'đã nấu ăn', example: 'She cooked dinner at home.' },
        { en: 'watched', ipa: '/wɑːtʃt/', vi: 'đã xem', example: 'We watched a funny movie.' },
        { en: 'cleaned', ipa: '/kliːnd/', vi: 'đã dọn dẹp', example: 'He cleaned his room.' },
        { en: 'called', ipa: '/kɔːld/', vi: 'đã gọi điện', example: 'I called my mom last night.' },
        { en: 'stayed', ipa: '/steɪd/', vi: 'đã ở lại', example: 'They stayed home all day.' },
      ],
      patterns: [
        {
          en: 'Yesterday, I [worked] and then I [cooked dinner].',
          vi: 'Hôm qua tôi [làm việc] rồi [nấu bữa tối].',
        },
      ],
      pronunciation: [
        {
          sound: 'worked /t/ · cleaned /d/',
          tip: { vi: 'Không đọc -ed thành "uốc-kịt"! Worked đọc gọn 1 âm /wɝːkt/, cleaned đọc /kliːnd/.', en: 'Keep worked as 1 syllable /wɝːkt/, not work-ed.' },
          example: 'worked · cooked · cleaned · called',
        },
      ],
      audioLines: [
        'Yesterday I worked from 8 to 5.',
        'After work, I cooked a simple dinner at home.',
        'In the evening, I called my parents and watched TV.',
        'My brother cleaned the kitchen for me.',
        'We stayed home and rested early.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu và làm câu hỏi kiểm tra bên dưới.', en: 'Listen and answer the comprehension check.' },
        { vi: 'Thu âm kể 2 việc bạn đã làm tối qua bằng động từ -ed.', en: 'Record 2 things you did last night.' },
      ],
      voicePromptEn: 'Yesterday I worked until 5, cooked dinner, and called my mom.',
      voicePromptVi: 'Hôm qua mình làm việc tới 5 giờ, nấu bữa tối và gọi điện cho mẹ.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe kể lại một buổi tối bận rộn & chép chính tả!', en: 'Day 2: Evening story listening & dictation!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng:', en: 'Listen and choose:' },
        items: [
          {
            id: 'w27d1-q1',
            question: { vi: 'Ai là người đã dọn bếp?', en: 'Who cleaned the kitchen?' },
            options: ['Bố mẹ', 'Anh/em trai của người nói', 'Người nói tự dọn'],
            correctIndex: 1,
            explanation: { vi: 'Audio nói: "My brother cleaned the kitchen for me."', en: 'My brother cleaned the kitchen.' },
          },
        ],
      },
    },
    {
      dayNumber: 2,
      slug: 'past-ed-listening',
      title: { vi: 'Nghe sâu buổi tối hôm qua & Phân biệt /ɪd/', en: 'Evening Story & /ɪd/ Endings' },
      subtitle: { vi: 'visited, wanted, needed, waited + nghe hiểu chi tiết', en: 'Hear -ed pronounced as /ɪd/ after t/d' },
      goal: {
        vi: 'Nghe nhận diện được 3 cách đọc đuôi -ed (/t/, /d/, /ɪd/).',
        en: 'Recognize /t/, /d/, and /ɪd/ endings in spoken English.',
      },
      intro: {
        vi: 'Chỉ khi động từ tận cùng bằng /t/ hoặc /d/ (như visit, want, need, wait), đuôi -ed mới đọc thêm 1 vần /ɪd/ (ví dụ: visited, wanted)!',
        en: 'Only verbs ending in /t/ or /d/ (visit, want, need, wait) add an extra syllable /ɪd/!',
      },
      vocab: [
        { en: 'visited', ipa: '/ˈvɪz.ɪ.tɪd/', vi: 'đã thăm', example: 'I visited my grandma on Sunday.' },
        { en: 'wanted', ipa: '/ˈwɑːn.tɪd/', vi: 'đã muốn', example: 'We wanted to try a new café.' },
        { en: 'needed', ipa: '/ˈniː.dɪd/', vi: 'đã cần', example: 'I needed some rest.' },
        { en: 'waited', ipa: '/ˈweɪ.tɪd/', vi: 'đã chờ đợi', example: 'He waited for 15 minutes.' },
      ],
      patterns: [
        {
          en: 'I [visited] my friend because I [wanted] to catch up.',
          vi: 'Tôi đã [ghé thăm] bạn vì tôi [muốn] trò chuyện hỏi thăm.',
        },
      ],
      pronunciation: [
        {
          sound: '-ted / -ded → /ɪd/',
          tip: { vi: 'Đọc rõ 2–3 vần: vi-zi-tịt, won-tịt, ni-địt.', en: 'Pronounce the extra /ɪd/ syllable after t and d.' },
          example: 'visited · wanted · needed · waited',
        },
      ],
      audioLines: [
        'Last Saturday, I visited my cousin in District 3.',
        'We wanted to drink iced milk coffee, so we walked to a corner shop.',
        'It was busy, so we waited for ten minutes.',
        'We talked, laughed, and practiced English together.',
      ],
      missionSteps: [
        { vi: 'Nghe kỹ và phân biệt từ nào đọc /t/ (walked, talked) và từ nào đọc /ɪd/ (visited, wanted, waited).', en: 'Notice /t/ vs /ɪd/ endings while listening.' },
        { vi: 'Thu âm đọc lại 2 câu cuối rõ âm đuôi.', en: 'Record the last 2 sentences with clear endings.' },
      ],
      voicePromptEn: 'Last Saturday, I visited my cousin. We wanted coffee, so we waited ten minutes and talked happily.',
      voicePromptVi: 'Thứ Bảy vừa rồi tôi ghé thăm anh họ. Tụi tôi muốn uống cà phê nên đợi 10 phút và nói chuyện rất vui.',
      nextDayTeaser: { vi: 'Ngày 3: Nói "tôi đã không làm…" bằng didn’t!', en: 'Day 3: Negative past with didn’t!' },
    },
    {
      dayNumber: 3,
      slug: 'didnt-negatives',
      title: { vi: 'Phủ định quá khứ với didn’t + động từ nguyên mẫu', en: 'Negative Past with Didn’t' },
      subtitle: { vi: 'I didn’t work / didn’t watch / didn’t cook', en: 'Say what you did NOT do yesterday' },
      goal: {
        vi: 'Nói được việc mình đã không làm hôm qua (nhớ: sau didn’t KHÔNG thêm -ed!).',
        en: 'Use didn’t + base verb cleanly without double -ed.',
      },
      intro: {
        vi: 'Quy tắc vàng: đã có DIDN’T gánh quá khứ rồi thì động từ phía sau giữ nguyên mẫu (I didn’t work, không nói didn’t worked!).',
        en: 'Golden rule: didn’t already carries the past tense, so keep the main verb in base form!',
      },
      vocab: [
        { en: "didn't", ipa: '/ˈdɪd.ənt/', vi: 'đã không', example: "I didn't cook yesterday." },
        { en: 'order food', ipa: '/ˈɔːr.dɚ fuːd/', vi: 'đặt đồ ăn', example: 'We ordered food online.' },
        { en: 'stay up late', ipa: '/steɪ ʌp leɪt/', vi: 'thức khuya', example: "I didn't stay up late." },
      ],
      patterns: [
        {
          en: "I didn't [cook] last night—I [ordered] food.",
          vi: 'Tối qua tôi không [nấu ăn] — tôi [đặt] đồ ăn.',
        },
      ],
      pronunciation: [
        {
          sound: "didn't /ˈdɪd.ənt/",
          tip: { vi: 'Đọc gọn 2 nhịp: ĐÍ-đờn(t), nối mượt với động từ sau.', en: 'Keep didn’t crisp and link smoothly into the verb.' },
          example: "didn't work · didn't cook · ordered",
        },
      ],
      audioLines: [
        "I didn't work yesterday because it was Sunday.",
        "She didn't cook dinner—she ordered noodles.",
        "We didn't watch TV; we listened to a podcast.",
        "He didn't stay up late because he needed sleep.",
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu và để ý động từ sau didn’t luôn ở dạng gốc.', en: 'Listen and notice the base verb after didn’t.' },
        { vi: 'Thu âm 1 câu nói về việc bạn đã KHÔNG làm hôm qua.', en: 'Record 1 thing you didn’t do yesterday.' },
      ],
      voicePromptEn: "Last night, I didn't cook dinner. I ordered food and didn't stay up late.",
      voicePromptVi: 'Tối qua mình không nấu cơm. Mình đặt đồ ăn và không thức khuya.',
      nextDayTeaser: { vi: 'Ngày 4: Nối các việc đã làm bằng then & after that!', en: 'Day 4: Connect past actions with then & after that!' },
    },
    {
      dayNumber: 4,
      slug: 'evening-sequence',
      title: { vi: 'Kể trình tự một buổi tối (First, Then, Finally)', en: 'Sequencing an Evening' },
      subtitle: { vi: 'first, then, after that, finally', en: 'Link past actions smoothly' },
      goal: {
        vi: 'Kể lại 3–4 hành động liên tiếp trong một buổi tối dùng từ nối.',
        en: 'Tell a 3–4 step evening sequence using connectors.',
      },
      intro: {
        vi: 'Thay vì nói từng câu rời rạc, thêm First / Then / After that / Finally sẽ giúp câu chuyện của bạn mượt hơn gấp đôi!',
        en: 'Adding First, Then, After that, and Finally turns choppy sentences into a natural story.',
      },
      vocab: [
        { en: 'first', ipa: '/fɝːst/', vi: 'đầu tiên', example: 'First, I finished my emails.' },
        { en: 'then', ipa: '/ðen/', vi: 'sau đó', example: 'Then, I walked home.' },
        { en: 'after that', ipa: '/ˈæf.tɚ ðæt/', vi: 'tiếp theo', example: 'After that, I cooked soup.' },
        { en: 'finally', ipa: '/ˈfaɪ.nəl.i/', vi: 'cuối cùng', example: 'Finally, I listened to music.' },
      ],
      patterns: [
        {
          en: 'First, I [finished work]. Then, I [cooked]. Finally, I [relaxed].',
          vi: 'Đầu tiên tôi [làm xong việc]. Sau đó tôi [nấu ăn]. Cuối cùng tôi [thư giãn].',
        },
      ],
      pronunciation: [
        {
          sound: 'then /ðen/ · finally /ˈfaɪ.nəl.i/',
          tip: { vi: 'Finally nhấn âm đầu FAI: FAI-nờ-li.', en: 'Stress the first syllable in FAI-nuh-lee.' },
          example: 'first · then · after that · finally',
        },
      ],
      audioLines: [
        'Yesterday evening was calm. First, I finished work at 5:30.',
        'Then, I walked to the market for fresh vegetables.',
        'After that, I cooked dinner and cleaned the table.',
        'Finally, I studied English for 20 minutes before bed.',
      ],
      missionSteps: [
        { vi: 'Nghe đoạn mẫu và tập nói lại theo đúng 4 bước.', en: 'Shadow the 4-step evening story.' },
      ],
      voicePromptEn: 'First, I finished work. Then, I cooked dinner. After that, I studied English. Finally, I rested.',
      voicePromptVi: 'Đầu tiên mình làm xong việc. Sau đó mình nấu tối. Tiếp theo mình học tiếng Anh. Cuối cùng mình nghỉ ngơi.',
      nextDayTeaser: { vi: 'Ngày 5: Ôn tập tổng hợp tuần 27!', en: 'Day 5: Week 27 story consolidation!' },
    },
    {
      dayNumber: 5,
      slug: 'week27-story',
      title: { vi: 'Tổng hợp: Kể trọn một buổi tối gần đây', en: 'Review: A Recent Evening' },
      subtitle: { vi: 'Kết hợp -ed, didn’t và từ nối thời gian', en: 'Combine -ed verbs, didn’t, and connectors' },
      goal: {
        vi: 'Kể tự nhiên trong 45–60 giây về một buổi tối gần đây của bạn.',
        en: 'Speak for 45–60 seconds about a recent evening.',
      },
      intro: {
        vi: 'Hôm nay không có từ mới nặng — bạn tập ghép toàn bộ động từ -ed + didn’t để kể chuyện trôi chảy!',
        en: 'No heavy new words today—focus on flowing smoothly from one past action to the next!',
      },
      vocab: [
        { en: 'rested', ipa: '/ˈres.tɪd/', vi: 'đã nghỉ ngơi', example: 'I stayed home and rested.' },
        { en: 'chatted', ipa: '/ˈtʃæt̬.ɪd/', vi: 'đã tán gẫu', example: 'We chatted for an hour.' },
      ],
      patterns: [
        {
          en: "Last night I [stayed home]. I didn't [go out]; I [chatted with my family].",
          vi: 'Tối qua tôi [ở nhà]. Tôi không [ra ngoài]; tôi [nói chuyện với gia đình].',
        },
      ],
      pronunciation: [
        {
          sound: 'rested · chatted (/ɪd/)',
          tip: { vi: 'Nhớ bật nhẹ âm /ɪd/ ở rested và chatted.', en: 'Keep the /ɪd/ ending light and clear.' },
          example: 'rested · chatted · stayed · laughed',
        },
      ],
      audioLines: [
        "Last night I stayed home because I needed rest. I didn't work late.",
        'First, I cooked noodles. After that, I called my best friend and chatted.',
        'Finally, I listened to English audio and practiced for 15 minutes.',
      ],
      missionSteps: [
        { vi: 'Thu âm 4–5 câu kể về tối hôm qua mà không nhìn chữ.', en: 'Record a 4–5 sentence recap of last night without notes.' },
      ],
      voicePromptEn: "Last night I stayed home. I didn't work late. First I cooked, then I called my friend, and finally I studied English.",
      voicePromptVi: 'Tối qua mình ở nhà. Mình không làm muộn. Đầu tiên mình nấu ăn, rồi gọi cho bạn, cuối cùng học tiếng Anh.',
      nextDayTeaser: { vi: 'Ngày 6: Phản xạ nhanh với động từ -ed!', en: 'Day 6: Regular past Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'week27-drill',
      title: { vi: 'Phản xạ nhanh & Luyện phát âm đuôi -ed', en: 'Speed Drill: -ed Endings' },
      subtitle: { vi: 'Phản xạ kể việc đã làm dưới 4 giây', en: 'Snap-answer past actions in under 4 seconds' },
      goal: {
        vi: 'Nói đúng đuôi -ed ở tốc độ giao tiếp bình thường.',
        en: 'Deliver accurate -ed endings at conversational speed.',
      },
      intro: {
        vi: 'Luyện phản xạ nhanh 4 câu hỏi về tối qua!',
        en: 'Practice 4 rapid-fire questions about last night!',
      },
      vocab: [
        { en: 'finished', ipa: '/ˈfɪn.ɪʃt/', vi: 'đã hoàn thành', example: 'I finished my homework.' },
        { en: 'practiced', ipa: '/ˈpræk.tɪst/', vi: 'đã luyện tập', example: 'I practiced speaking.' },
      ],
      patterns: [
        {
          en: 'I [finished] work and [practiced] English.',
          vi: 'Tôi [làm xong] việc và [luyện] tiếng Anh.',
        },
      ],
      pronunciation: [
        {
          sound: 'finished /t/ · practiced /t/',
          tip: { vi: 'Âm cuối /ʃt/ và /st/ gọn nhẹ, không nuốt mất.', en: 'Keep final /t/ audible without adding an extra vowel.' },
          example: 'finished · practiced · cooked · visited',
        },
      ],
      audioLines: [
        'I finished work at 5. Then I practiced English.',
        'I visited my friend and we talked for an hour.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 4 câu Speed Drill bên dưới.', en: 'Finish the 4 Speed Drill prompts.' },
      ],
      voicePromptEn: 'Yesterday I finished work at 5, cooked dinner, and practiced English.',
      voicePromptVi: 'Hôm qua mình xong việc lúc 5 giờ, nấu cơm tối và luyện tiếng Anh.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai kể lại buổi tối với bạn thân!', en: 'Day 7: Friend Catch-Up Role-Play!' },
      speedDrill: [
        { id: 'w27-sd1', promptEn: 'What did you cook last night?', promptVi: 'Tối qua bạn nấu món gì?', sampleAnswerEn: 'I cooked rice and chicken.', sampleAnswerVi: 'Mình nấu cơm và thịt gà.', targetSeconds: 4 },
        { id: 'w27-sd2', promptEn: 'Did you work late yesterday?', promptVi: 'Hôm qua bạn có làm muộn không?', sampleAnswerEn: "No, I didn't work late. I finished at 5.", sampleAnswerVi: 'Không, mình xong việc lúc 5 giờ.', targetSeconds: 5 },
        { id: 'w27-sd3', promptEn: 'Who did you call last night?', promptVi: 'Tối qua bạn gọi cho ai?', sampleAnswerEn: 'I called my mom.', sampleAnswerVi: 'Mình gọi cho mẹ.', targetSeconds: 4 },
        { id: 'w27-sd4', promptEn: 'What did you practice yesterday?', promptVi: 'Hôm qua bạn đã luyện gì?', sampleAnswerEn: 'I practiced English speaking.', sampleAnswerVi: 'Mình luyện nói tiếng Anh.', targetSeconds: 4 },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week27-roleplay',
      title: { vi: 'Nhập vai: Kể chuyện tối qua với bạn', en: 'Role-Play: Last Night Chat' },
      subtitle: { vi: 'Hội thoại 4 lượt tự nhiên về buổi tối hôm qua', en: '4-turn natural chat about last night' },
      goal: {
        vi: 'Dùng trôi chảy động từ -ed và didn’t trong hội thoại.',
        en: 'Use -ed verbs and didn’t smoothly in dialogue.',
      },
      intro: {
        vi: 'Thực hành nói chuyện cùng người bạn Emma về buổi tối hôm qua!',
        en: 'Chat with your friend Emma about how last night went!',
      },
      vocab: [
        { en: 'Nothing special', ipa: '/ˈnʌθ.ɪŋ ˈspeʃ.əl/', vi: 'Không có gì đặc biệt', example: 'Nothing special, I just stayed home.' },
      ],
      patterns: [
        {
          en: 'Nothing special—I just [cooked] and [watched a movie].',
          vi: 'Không có gì đặc biệt — mình chỉ [nấu ăn] và [xem phim].',
        },
      ],
      pronunciation: [
        {
          sound: 'Nothing special /ˈnʌθ.ɪŋ ˈspeʃ.əl/',
          tip: { vi: 'Cụm mở đầu cực tự nhiên khi ai đó hỏi tối qua làm gì.', en: 'Great natural filler when asked about last night.' },
          example: 'Nothing special · stayed home · watched',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hey! What did you do last night?' },
        { speaker: 'B', text: 'Nothing special. I finished work at 6 and cooked dinner.' },
        { speaker: 'A', text: 'Nice! Did you watch TV?' },
        { speaker: 'B', text: "No, I didn't. I called my friend and rested early." },
      ],
      missionSteps: [
        { vi: 'Hoàn thành đóng vai 4 lượt với Emma và tự chấm Rubric.', en: 'Complete the 4-turn role-play and self-assess.' },
      ],
      voicePromptEn: "Nothing special last night. I cooked dinner, didn't watch TV, and rested early.",
      voicePromptVi: 'Tối qua không có gì đặc biệt. Mình nấu ăn, không xem TV và đi ngủ sớm.',
      nextDayTeaser: { vi: 'Tuần 28: Động từ bất quy tắc & câu hỏi Did you…?', en: 'Week 28: Irregular past verbs & Did you…?' },
      rolePlay: {
        scenario: { vi: 'Gặp bạn Emma giờ nghỉ trưa và kể về tối qua.', en: 'Lunch break chat with friend Emma about last night.' },
        partnerName: 'Emma',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Hey! What did you do last night?', vi: 'Này! Tối qua bạn làm gì thế?' },
          { speaker: 'learner', en: 'Nothing special. I cooked dinner and cleaned my room.', vi: 'Không có gì đặc biệt. Mình nấu tối và dọn phòng.' },
          { speaker: 'partner', en: 'Oh, did you stay up late?', vi: 'Ồ, bạn có thức khuya không?' },
          { speaker: 'learner', en: "No, I didn't! I rested early because I needed sleep.", vi: 'Không đâu! Mình nghỉ sớm vì cần ngủ.' },
        ],
      },
      rubricCriteria: [
          { id: 'w27-c1', label: { vi: 'Phát âm gọn đuôi -ed (cooked, cleaned, needed)', en: 'Pronounced -ed endings clearly' }, description: { vi: 'Tự đánh giá mức độ trôi chảy khi thực hành.', en: 'Self-assess your fluency during practice.' }, maxPoints: 5 },
          { id: 'w27-c2', label: { vi: 'Dùng didn’t + động từ nguyên mẫu (không thêm -ed)', en: 'Used didn’t + base verb correctly' }, description: { vi: 'Tự đánh giá mức độ trôi chảy khi thực hành.', en: 'Self-assess your fluency during practice.' }, maxPoints: 5 },
        ],
    },
  ],
});

const WEEK_28 = buildWeekLessons({
  weekNumber: 28,
  level: 'Level A1 Daily',
  weekTitleVi: 'Việc đã làm (2) · Bất quy tắc & Câu hỏi did',
  weekTitleEn: 'Past Events (2) · Irregular Verbs & Did',
  days: [
    {
      dayNumber: 1,
      slug: 'irregular-verbs-top6',
      title: { vi: '6 động từ bất quy tắc dùng nhiều nhất', en: 'Top 6 Everyday Irregular Past Verbs' },
      subtitle: { vi: 'went, had, ate, saw, met, bought', en: 'Speak natural past events with core irregular verbs' },
      goal: {
        vi: 'Thuộc lòng và dùng đúng 6 động từ bất quy tắc siêu phổ biến.',
        en: 'Master the 6 highest-frequency irregular past verbs.',
      },
      intro: {
        vi: 'Một số động từ hay dùng nhất lại không thêm -ed mà đổi hình thức: go → went, have → had, eat → ate, see → saw, meet → met, buy → bought.',
        en: 'The most common English verbs have irregular past forms: go → went, have → had, eat → ate, see → saw, meet → met, buy → bought.',
      },
      vocab: [
        { en: 'went (go)', ipa: '/went/', vi: 'đã đi', example: 'I went to a café on Sunday.' },
        { en: 'had (have)', ipa: '/hæd/', vi: 'đã có / đã ăn', example: 'We had lunch together.' },
        { en: 'ate (eat)', ipa: '/eɪt/', vi: 'đã ăn', example: 'I ate pho for breakfast.' },
        { en: 'saw (see)', ipa: '/sɔː/', vi: 'đã thấy / đã xem', example: 'I saw a great movie.' },
        { en: 'met (meet)', ipa: '/met/', vi: 'đã gặp', example: 'She met an old friend.' },
        { en: 'bought (buy)', ipa: '/bɔːt/', vi: 'đã mua', example: 'He bought a new jacket.' },
      ],
      patterns: [
        {
          en: 'Last weekend, I [went to] [a market] and [bought] [fresh fruit].',
          vi: 'Cuối tuần trước tôi [đi] [chợ] và [mua] [trái cây tươi].',
        },
      ],
      pronunciation: [
        {
          sound: 'ate /eɪt/ · bought /bɔːt/ · saw /sɔː/',
          tip: { vi: 'Bought đọc là /bɔːt/ (giống chữ "bót" tròn môi, không đọc chữ g-h).', en: 'Keep gh silent in bought (/bɔːt/).' },
          example: 'went · had · ate · saw · met · bought',
        },
      ],
      audioLines: [
        'On Saturday morning, I went to the market and bought fresh fruit.',
        'I ate beef pho for breakfast and had an iced coffee.',
        'In the afternoon, I met my best friend at a quiet café.',
        'In the evening, we saw a new comedy movie together.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và trả lời quiz kiểm tra.', en: 'Listen and complete the quiz below.' },
        { vi: 'Thu âm 2 câu dùng went, ate hoặc bought về cuối tuần trước.', en: 'Record 2 sentences using went, ate, or bought.' },
      ],
      voicePromptEn: 'Last weekend, I went to the market, bought fruit, and met my friend for coffee.',
      voicePromptVi: 'Cuối tuần trước mình đi chợ, mua trái cây và gặp bạn đi uống cà phê.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe kể cuối tuần & Chép chính tả!', en: 'Day 2: Weekend story listening & dictation!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe audio và chọn đáp án đúng:', en: 'Choose the right answer:' },
        items: [
          {
            id: 'w28d1-q1',
            question: { vi: 'Buổi sáng người nói đã ăn gì?', en: 'What did the speaker eat for breakfast?' },
            options: ['Bánh mì', 'Phở bò', 'Xôi'],
            correctIndex: 1,
            explanation: { vi: 'Audio nói: "I ate beef pho for breakfast."', en: 'They ate beef pho.' },
          },
        ],
      },
    },
    {
      dayNumber: 2,
      slug: 'weekend-listening-irregular',
      title: { vi: 'Nghe sâu: Cuối tuần của Minh & Nam', en: 'Deep Listening: Minh & Nam’s Weekend' },
      subtitle: { vi: 'Nghe bắt động từ bất quy tắc trong hội thoại thật', en: 'Catch irregular verbs in real conversation' },
      goal: {
        vi: 'Nghe hiểu được ai đã đi đâu, gặp ai và mua gì vào cuối tuần.',
        en: 'Understand where speakers went, who they met, and what they bought.',
      },
      intro: {
        vi: 'Nghe hội thoại 2 giọng và thử bắt xem Nam đã làm gì vào Chủ nhật nhé!',
        en: 'Listen to the 2-speaker dialogue and catch what Nam did on Sunday!',
      },
      vocab: [
        { en: 'took (take)', ipa: '/tʊk/', vi: 'đã chụp / đã bắt (xe)', example: 'We took many photos.' },
        { en: 'got (get)', ipa: '/ɡɑːt/', vi: 'đã nhận / đã về tới', example: 'I got home at 9 p.m.' },
        { en: 'made (make)', ipa: '/meɪd/', vi: 'đã làm / pha', example: 'She made iced tea.' },
      ],
      patterns: [
        {
          en: 'We [took] photos and [got] home around [9 p.m.].',
          vi: 'Chúng tôi [chụp] ảnh và [về] nhà khoảng [9 giờ tối].',
        },
      ],
      pronunciation: [
        {
          sound: 'took /tʊk/ · got /ɡɑːt/',
          tip: { vi: 'Took âm /ʊ/ ngắn gọn, không kéo dài thành "túc".', en: 'Keep /ʊ/ in took short and relaxed.' },
          example: 'took · got · made · went',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hey Nam! Did you have a good weekend?' },
        { speaker: 'B', text: 'Yes! On Sunday I went to the park with my family and took lots of photos.' },
        { speaker: 'A', text: 'Sounds awesome! Where did you eat?' },
        { speaker: 'B', text: 'We had lunch at a small noodle shop and got home around 4 p.m.' },
      ],
      missionSteps: [
        { vi: 'Nghe 3 lần và trả lời câu hỏi kiểm tra.', en: 'Listen 3 times and answer the check.' },
      ],
      voicePromptEn: 'On Sunday I went to the park with my family, took photos, and had lunch together.',
      voicePromptVi: 'Chủ nhật mình đi công viên cùng gia đình, chụp ảnh và ăn trưa cùng nhau.',
      nextDayTeaser: { vi: 'Ngày 3: Đặt câu hỏi Did you…? để hỏi thăm người khác!', en: 'Day 3: Asking Did you…? questions!' },
      listeningQuiz: {
        instruction: { vi: 'Nam về nhà lúc mấy giờ?', en: 'What time did Nam get home?' },
        items: [
          {
            id: 'w28d2-q1',
            question: { vi: 'Nam đã về nhà lúc mấy giờ?', en: 'When did Nam get home?' },
            options: ['Khoảng 2 giờ chiều', 'Khoảng 4 giờ chiều', 'Khoảng 9 giờ tối'],
            correctIndex: 1,
            explanation: { vi: 'Nam nói: "...and got home around 4 p.m."', en: 'He got home around 4 p.m.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'did-you-questions',
      title: { vi: 'Đặt câu hỏi Did you…? & What did you…?', en: 'Past Questions: Did You…? / What Did You…?' },
      subtitle: { vi: 'Hỏi đáp 2 chiều về những việc đã xảy ra', en: 'Ask follow-up questions in the past tense' },
      goal: {
        vi: 'Hỏi lại người đối diện: Did you go…? / What did you eat? / Where did you go?',
        en: 'Ask natural follow-up past questions using did + base verb.',
      },
      intro: {
        vi: 'Giống như didn’t, khi đã đưa DID lên hỏi thì động từ giữ nguyên dạng gốc: "What did you EAT?" (không dùng ate!).',
        en: 'Just like didn’t, once DID is in the question, keep the main verb in base form: "What did you EAT?"',
      },
      vocab: [
        { en: 'Did you…?', ipa: '/ˈdɪdʒuː/', vi: 'Bạn có … không?', example: 'Did you have fun?' },
        { en: 'Where did you go?', ipa: '/wer dɪd juː ɡoʊ/', vi: 'Bạn đã đi đâu?', example: 'Where did you go yesterday?' },
        { en: 'What did you buy?', ipa: '/wʌt dɪd juː baɪ/', vi: 'Bạn đã mua gì?', example: 'What did you buy at the mall?' },
      ],
      patterns: [
        {
          en: 'What did you [do / eat / buy] [yesterday]?',
          vi: '[Hôm qua] bạn đã [làm / ăn / mua] gì?',
        },
      ],
      pronunciation: [
        {
          sound: 'Did you…? → /ˈdɪdʒə/',
          tip: { vi: 'Trong giao tiếp tự nhiên, did‿you hay nối nhẹ thành "đi-chơ".', en: 'Native speakers often link did‿you as /ˈdɪdʒə/.' },
          example: 'Did you go · What did you eat · Where did you go',
        },
      ],
      audioLines: [
        'Did you have a good weekend? Yes, I did!',
        'Where did you go on Sunday? I went to the bookstore.',
        'What did you buy? I bought two English books.',
        'Did you meet anyone? Yes, I met my coworker.',
      ],
      missionSteps: [
        { vi: 'Luyện nối âm "did‿you" khi đọc to 4 câu mẫu.', en: 'Practice linking "did‿you" across all 4 lines.' },
        { vi: 'Thu âm 2 câu hỏi + tự trả lời.', en: 'Record 2 past questions and answers.' },
      ],
      voicePromptEn: 'Where did you go yesterday? I went to the bookstore. What did you buy? I bought a notebook.',
      voicePromptVi: 'Hôm qua bạn đi đâu? Mình đi nhà sách. Bạn mua gì thế? Mình mua một cuốn sổ.',
      nextDayTeaser: { vi: 'Ngày 4: Kể lại cuối tuần vừa rồi (4–5 câu liền mạch).', en: 'Day 4: Weekend Story Builder!' },
    },
    {
      dayNumber: 4,
      slug: 'weekend-recap-builder',
      title: { vi: 'Ghép bài kể cuối tuần với động từ bất quy tắc', en: 'Building Your Weekend Recap' },
      subtitle: { vi: 'went · had · ate · saw · met · got', en: 'Tell your weekend smoothly in 5 sentences' },
      goal: {
        vi: 'Ghép được 5 câu tự nhiên kể lại cuối tuần vừa qua.',
        en: 'Deliver a 5-sentence recap of last weekend.',
      },
      intro: {
        vi: 'Hôm nay bạn tập kể lại cuối tuần của chính mình thật ngắn gọn, đủ mở bài – hoạt động – cảm xúc!',
        en: 'Today you build a short, natural recap of your own weekend!',
      },
      vocab: [
        { en: 'a great time', ipa: '/ə ɡreɪt taɪm/', vi: 'khoảng thời gian tuyệt vời', example: 'We had a great time.' },
        { en: 'took a walk', ipa: '/tʊk ə wɔːk/', vi: 'đã đi dạo', example: 'I took a walk in the park.' },
      ],
      patterns: [
        {
          en: 'On Saturday I [went to…], and on Sunday I [had lunch with…]. We had a great time!',
          vi: 'Thứ Bảy tôi [đi…], còn Chủ nhật tôi [ăn trưa với…]. Tụi tôi đã rất vui!',
        },
      ],
      pronunciation: [
        {
          sound: 'had a /hædə/ · took a /tʊkə/',
          tip: { vi: 'Nối phụ âm cuối với "a": had‿a, took‿a.', en: 'Link final consonants smoothly into "a".' },
          example: 'had a great time · took a walk · went to',
        },
      ],
      audioLines: [
        'Last weekend was fun. On Saturday, I went to a café and met my friend.',
        'We had iced coffee and talked for two hours.',
        'On Sunday, I took a walk in the park and ate dinner with my parents.',
        'We had a great time together!',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu và thu âm phiên bản cuối tuần của riêng bạn.', en: 'Listen and record your own weekend story.' },
      ],
      voicePromptEn: 'Last weekend, I went to a café, met my friend, and had coffee. On Sunday, I ate dinner with my family.',
      voicePromptVi: 'Cuối tuần trước mình đi quán cà phê, gặp bạn và uống cà phê. Chủ nhật mình ăn tối cùng gia đình.',
      nextDayTeaser: { vi: 'Ngày 5: Nối câu hỏi đáp 2 chiều!', en: 'Day 5: Two-way Q&A fluency!' },
    },
    {
      dayNumber: 5,
      slug: 'two-way-past-qa',
      title: { vi: 'Hỏi đáp 2 chiều về cuối tuần', en: 'Two-Way Weekend Q&A' },
      subtitle: { vi: 'Trả lời xong nhớ hỏi ngược lại "And you? / What did you do?"', en: 'Keep conversations going with follow-up questions' },
      goal: {
        vi: 'Không để hội thoại bị cụt: trả lời + hỏi lại đối phương.',
        en: 'Answer and bounce a past question back naturally.',
      },
      intro: {
        vi: 'Bí quyết nói chuyện tự nhiên là không trả lời cộc lốc — luôn thêm một câu hỏi lại như "What about you?" hoặc "Did you go out?".',
        en: 'Great speakers bounce the conversation back with "What about you?" or "Did you go out?"',
      },
      vocab: [
        { en: 'What about you?', ipa: '/wʌt əˈbaʊt juː/', vi: 'Còn bạn thì sao?', example: 'I went to the park. What about you?' },
        { en: 'Did you go anywhere?', ipa: '/dɪd juː ɡoʊ ˈen.i.wer/', vi: 'Bạn có đi đâu không?', example: 'Did you go anywhere special?' },
      ],
      patterns: [
        {
          en: 'I [went to the cinema]. What about you—did you [go anywhere]?',
          vi: 'Mình [đi xem phim]. Còn bạn — bạn có [đi đâu] không?',
        },
      ],
      pronunciation: [
        {
          sound: 'What about you?',
          tip: { vi: 'Nhấn chữ YOU ở cuối khi hỏi ngược lại.', en: 'Put light emphasis on YOU when bouncing the question back.' },
          example: 'What about you · anywhere · went · saw',
        },
      ],
      audioLines: [
        'I stayed home on Saturday and read a book. What about you?',
        'Did you go anywhere on Sunday? Yes, I went to my hometown.',
      ],
      missionSteps: [
        { vi: 'Thu âm 1 câu trả lời + 1 câu hỏi ngược lại.', en: 'Record 1 answer plus 1 bounce-back question.' },
      ],
      voicePromptEn: 'I went to the park on Sunday and took a walk. What about you? Did you go anywhere?',
      voicePromptVi: 'Chủ nhật mình ra công viên đi dạo. Còn bạn thì sao? Bạn có đi đâu không?',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill 6 động từ bất quy tắc!', en: 'Day 6: Irregular Verbs Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'week28-drill',
      title: { vi: 'Phản xạ nhanh 6 động từ bất quy tắc', en: 'Speed Drill: Irregular Past Verbs' },
      subtitle: { vi: 'went · had · ate · saw · met · bought', en: 'Recall irregular past forms in under 4 seconds' },
      goal: {
        vi: 'Không bị nhầm sang thì hiện tại khi trả lời nhanh.',
        en: 'Avoid slipping back into present tense under time pressure.',
      },
      intro: {
        vi: 'Thử thách phản xạ 4 câu hỏi dùng did: nghe xong bật ngay sang went / ate / bought / saw!',
        en: '4 quick prompts—snap straight into went, ate, bought, or saw!',
      },
      vocab: [
        { en: 'drank (drink)', ipa: '/dræŋk/', vi: 'đã uống', example: 'I drank iced coffee.' },
        { en: 'slept (sleep)', ipa: '/slept/', vi: 'đã ngủ', example: 'I slept for 8 hours.' },
      ],
      patterns: [
        {
          en: 'I [ate]… / I [drank]… / I [slept]…',
          vi: 'Tôi đã [ăn]… / đã [uống]… / đã [ngủ]…',
        },
      ],
      pronunciation: [
        {
          sound: 'drank /dræŋk/ · slept /slept/',
          tip: { vi: 'Giữ rõ âm cuối /k/ ở drank và /pt/ ở slept.', en: 'Keep final /k/ and /pt/ clear.' },
          example: 'drank · slept · bought · went',
        },
      ],
      audioLines: [
        'What did you eat? I ate noodles.',
        'What did you drink? I drank green tea.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 4 câu Speed Drill bên dưới.', en: 'Complete the 4 Speed Drill items below.' },
      ],
      voicePromptEn: 'Yesterday I ate noodles, drank green tea, and slept for 8 hours.',
      voicePromptVi: 'Hôm qua mình ăn mì, uống trà xanh và ngủ đủ 8 tiếng.',
      nextDayTeaser: { vi: 'Ngày 7: Đóng vai kể chuyện cuối tuần 2 chiều!', en: 'Day 7: Weekend Story Role-Play!' },
      speedDrill: [
        { id: 'w28-sd1', promptEn: 'Where did you go last Sunday?', promptVi: 'Chủ nhật trước bạn đi đâu?', sampleAnswerEn: 'I went to a quiet café.', sampleAnswerVi: 'Mình đi một quán cà phê yên tĩnh.', targetSeconds: 4 },
        { id: 'w28-sd2', promptEn: 'What did you eat for lunch yesterday?', promptVi: 'Trưa hôm qua bạn ăn gì?', sampleAnswerEn: 'I ate rice and soup.', sampleAnswerVi: 'Mình ăn cơm và canh.', targetSeconds: 4 },
        { id: 'w28-sd3', promptEn: 'Who did you meet last week?', promptVi: 'Tuần trước bạn gặp ai?', sampleAnswerEn: 'I met my old classmate.', sampleAnswerVi: 'Mình gặp bạn học cũ.', targetSeconds: 4 },
        { id: 'w28-sd4', promptEn: 'What did you buy recently?', promptVi: 'Gần đây bạn mới mua gì?', sampleAnswerEn: 'I bought a new shirt.', sampleAnswerVi: 'Mình mới mua một cái áo sơ mi.', targetSeconds: 4 },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week28-roleplay',
      title: { vi: 'Nhập vai: Kể cuối tuần & Hỏi lại bạn bè', en: 'Role-Play: Weekend Catch-Up' },
      subtitle: { vi: 'Hội thoại 4 lượt dùng động từ bất quy tắc', en: '4-turn dialogue with irregular past verbs' },
      goal: {
        vi: 'Kể cuối tuần và hỏi đáp 2 chiều tự nhiên.',
        en: 'Share your weekend and ask follow-up questions.',
      },
      intro: {
        vi: 'Đóng vai cùng Sarah kể về cuối tuần của bạn!',
        en: 'Practice chatting with Sarah about what you both did over the weekend!',
      },
      vocab: [
        { en: 'That sounds fun!', ipa: '/ðæt saʊndz fʌn/', vi: 'Nghe vui quá!', example: 'A new movie? That sounds fun!' },
      ],
      patterns: [
        {
          en: 'I [went to…] and [saw…]. What about you?',
          vi: 'Mình đã [đi…] và [xem…]. Còn bạn thì sao?',
        },
      ],
      pronunciation: [
        {
          sound: 'That sounds fun!',
          tip: { vi: 'Nhấn từ FUN ở cuối câu để thể hiện sự hào hứng.', en: 'Stress FUN to sound genuinely interested.' },
          example: 'That sounds fun · went · saw · met',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hey! What did you do over the weekend?' },
        { speaker: 'B', text: 'I went to the bookstore and bought an English book. Then I met my friend for lunch.' },
        { speaker: 'A', text: 'That sounds fun! Where did you eat?' },
        { speaker: 'B', text: 'We ate at a small noodle shop. What about you?' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành đóng vai với Sarah và tự đánh giá.', en: 'Finish the role-play and self-rate.' },
      ],
      voicePromptEn: 'I went to the bookstore, bought a book, and met my friend for lunch. What about you?',
      voicePromptVi: 'Mình đi nhà sách, mua một cuốn sách và gặp bạn ăn trưa. Còn bạn thì sao?',
      nextDayTeaser: { vi: 'Tuần 29: Kể trọn một chuyến đi & kỳ nghỉ đáng nhớ!', en: 'Week 29: Trips & Holidays!' },
      rolePlay: {
        scenario: { vi: 'Trò chuyện đầu tuần với Sarah về cuối tuần vừa qua.', en: 'Catching up with Sarah on Monday.' },
        partnerName: 'Sarah',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Hey! Did you do anything fun this weekend?', vi: 'Chào bạn! Cuối tuần vừa rồi có làm gì vui không?' },
          { speaker: 'learner', en: 'Yes! I met my friend and we ate lunch together.', vi: 'Có chứ! Mình gặp bạn và tụi mình ăn trưa cùng nhau.' },
          { speaker: 'partner', en: 'Nice! Did you go anywhere after lunch?', vi: 'Thích quá! Sau bữa trưa bạn có đi đâu nữa không?' },
          { speaker: 'learner', en: 'We went to a quiet café and talked. What about you?', vi: 'Tụi mình qua quán cà phê yên tĩnh nói chuyện. Còn bạn thì sao?' },
        ],
      },
      rubricCriteria: [
          { id: 'w28-c1', label: { vi: 'Dùng đúng went / ate / met / bought (không nhầm sang hiện tại)', en: 'Used irregular past verbs accurately' }, description: { vi: 'Tự đánh giá mức độ trôi chảy khi thực hành.', en: 'Self-assess your fluency during practice.' }, maxPoints: 5 },
          { id: 'w28-c2', label: { vi: 'Biết hỏi ngược lại đối phương ("What about you?")', en: 'Bounced a follow-up question back' }, description: { vi: 'Tự đánh giá mức độ trôi chảy khi thực hành.', en: 'Self-assess your fluency during practice.' }, maxPoints: 5 },
        ],
    },
  ],
});

const WEEK_29 = buildWeekLessons({
  weekNumber: 29,
  level: 'Level A1 Daily',
  weekTitleVi: 'Chuyến đi & Kỳ nghỉ',
  weekTitleEn: 'Trips & Holidays',
  days: [
    {
      dayNumber: 1,
      slug: 'travel-words',
      title: { vi: 'Từ vựng Du lịch & Kỳ nghỉ', en: 'Travel & Holiday Essentials' },
      subtitle: { vi: 'trip, beach, mountains, hotel, flight, ticket', en: 'Talk about places you visited on holiday' },
      goal: {
        vi: 'Kể tên nơi đã đi du lịch, đi bằng gì và ở đâu.',
        en: 'Name your destination, transport, and stay.',
      },
      intro: {
        vi: 'Chủ đề ai cũng thích: kể lại một chuyến đi! Hôm nay học 6 từ du lịch cơ bản để ghép câu quá khứ ngay.',
        en: 'Everyone loves travel stories! Learn 6 core travel words and put them into past sentences right away.',
      },
      vocab: [
        { en: 'trip / holiday', ipa: '/trɪp/ · /ˈhɑː.lə.deɪ/', vi: 'chuyến đi / kỳ nghỉ', example: 'We took a trip to Da Nang.' },
        { en: 'beach / mountains', ipa: '/biːtʃ/ · /ˈmaʊn.tənz/', vi: 'bãi biển / vùng núi', example: 'I love relaxing on the beach.' },
        { en: 'hotel', ipa: '/hoʊˈtel/', vi: 'khách sạn', example: 'We stayed at a clean hotel.' },
        { en: 'ticket', ipa: '/ˈtɪk.ɪt/', vi: 'vé (tàu/xe/máy bay)', example: 'I bought the bus ticket online.' },
        { en: 'amazing', ipa: '/əˈmeɪ.zɪŋ/', vi: 'tuyệt vời', example: 'The view was amazing!' },
      ],
      patterns: [
        {
          en: 'Last [summer], I went to [Da Nang] and stayed at [a small hotel].',
          vi: '[Mùa hè] trước tôi đi [Đà Nẵng] và ở [một khách sạn nhỏ].',
        },
      ],
      pronunciation: [
        {
          sound: 'hotel /hoʊˈtel/ · beach /biːtʃ/',
          tip: { vi: 'Hotel nhấn âm 2 (hô-TEL). Beach kéo nhẹ âm /iː/ và bật /tʃ/.', en: 'Stress TEL in ho-TEL; hold /iː/ in beach.' },
          example: 'hotel · beach · mountains · amazing',
        },
      ],
      audioLines: [
        'Last summer, I took a trip to Da Nang with my family.',
        'We bought bus tickets and stayed at a small hotel near the beach.',
        'The weather was sunny and the seafood was amazing!',
        'We took a lot of photos by the sea.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và làm câu hỏi kiểm tra.', en: 'Listen and complete the quiz.' },
        { vi: 'Thu âm kể 1 nơi bạn từng đi du lịch.', en: 'Record 1 place you traveled to.' },
      ],
      voicePromptEn: 'Last summer, I went to Da Nang with my family. We stayed near the beach and the trip was amazing!',
      voicePromptVi: 'Mùa hè trước mình đi Đà Nẵng với gia đình. Tụi mình ở gần biển và chuyến đi rất tuyệt!',
      nextDayTeaser: { vi: 'Ngày 2: Nghe kể chuyến đi Đà Lạt & chép chính tả!', en: 'Day 2: Da Lat trip story & dictation!' },
      listeningQuiz: {
        instruction: { vi: 'Gia đình người nói ở đâu tại Đà Nẵng?', en: 'Where did the family stay in Da Nang?' },
        items: [
          {
            id: 'w29d1-q1',
            question: { vi: 'Họ ở đâu tại Đà Nẵng?', en: 'Where did they stay?' },
            options: ['Ở nhà người quen', 'Ở khách sạn nhỏ gần biển', 'Ở vùng núi'],
            correctIndex: 1,
            explanation: { vi: 'Audio nói: "...stayed at a small hotel near the beach."', en: 'At a small hotel near the beach.' },
          },
        ],
      },
    },
    {
      dayNumber: 2,
      slug: 'dalat-trip-listening',
      title: { vi: 'Chuyến đi Đà Lạt (Nghe sâu & Kể lại)', en: 'A Trip to Da Lat (Deep Listening)' },
      subtitle: { vi: 'Nghe bắt chi tiết phương tiện, thời tiết & hoạt động', en: 'Catch transport, weather & activities in a travel story' },
      goal: {
        vi: 'Nghe hiểu trọn vẹn một câu chuyện du lịch 45 giây.',
        en: 'Understand a 45-second travel story.',
      },
      intro: {
        vi: 'Nghe xem bạn Linh đã đi Đà Lạt bằng gì và làm gì ở đó nhé!',
        en: 'Listen to how Linh traveled to Da Lat and what she did there!',
      },
      vocab: [
        { en: 'by bus / by plane', ipa: '/baɪ bʌs/ · /baɪ pleɪn/', vi: 'bằng xe khách / bằng máy bay', example: 'We went there by bus.' },
        { en: 'scenery / view', ipa: '/ˈsiː.nɚ.i/ · /vjuː/', vi: 'phong cảnh / tầm nhìn', example: 'The mountain view was beautiful.' },
        { en: 'local food', ipa: '/ˈloʊ.kəl fuːd/', vi: 'đồ ăn địa phương', example: 'We tried delicious local food.' },
      ],
      patterns: [
        {
          en: 'We went there by [bus] and tried [local food].',
          vi: 'Chúng tôi đi bằng [xe khách] và thử [đồ ăn địa phương].',
        },
      ],
      pronunciation: [
        {
          sound: 'local /ˈloʊ.kəl/ · view /vjuː/',
          tip: { vi: 'View đọc gọn /vjuː/ (không đọc "viu-ơ").', en: 'Keep view as 1 crisp syllable /vjuː/.' },
          example: 'by bus · by plane · view · local food',
        },
      ],
      audioLines: [
        'Last month, I went to Da Lat with two close friends.',
        'We traveled by night bus and arrived early in the morning.',
        'First, we drank hot soy milk because the air was cool.',
        'Then, we rented motorbikes, saw pine trees, and tried local food at the night market.',
      ],
      missionSteps: [
        { vi: 'Nghe 3 lượt rồi tự tóm tắt lại bằng tiếng Anh.', en: 'Listen 3 times and summarize in your own words.' },
      ],
      voicePromptEn: 'Last month I went to Da Lat by bus. We drank hot soy milk and tried delicious local food.',
      voicePromptVi: 'Tháng trước mình đi Đà Lạt bằng xe khách. Tụi mình uống sữa đậu nành nóng và thử đồ ăn địa phương rất ngon.',
      nextDayTeaser: { vi: 'Ngày 3: Nối câu chuyện du lịch bằng First / Then / After that!', en: 'Day 3: Sequencing travel stories!' },
    },
    {
      dayNumber: 3,
      slug: 'travel-connectors',
      title: { vi: 'Kể chuyện có đầu có đuôi: First, Then, After that', en: 'Sequencing Stories: First, Then, After That' },
      subtitle: { vi: 'Sắp xếp chuyến đi theo trình tự 3 ngày / 3 bước', en: 'Structure a 3-step travel recap' },
      goal: {
        vi: 'Kể lại 1 chuyến đi theo trình tự rõ ràng, không lặp từ "and... and...".',
        en: 'Tell a travel story cleanly without repeating "and... and...".',
      },
      intro: {
        vi: 'Thay vì nối mọi câu bằng "and", hãy dùng cặp First → Then → After that → Finally!',
        en: 'Replace endless "and"s with First → Then → After that → Finally!',
      },
      vocab: [
        { en: 'arrived', ipa: '/əˈraɪvd/', vi: 'đã đến nơi', example: 'We arrived at 7 a.m.' },
        { en: 'checked in', ipa: '/tʃekt ɪn/', vi: 'đã nhận phòng', example: 'We checked in at the hotel.' },
        { en: 'walked around', ipa: '/wɔːkt əˈraʊnd/', vi: 'đi dạo quanh', example: 'We walked around the old town.' },
      ],
      patterns: [
        {
          en: 'First, we [arrived]. Then, we [checked in]. After that, we [walked around].',
          vi: 'Đầu tiên tụi mình [tới nơi]. Sau đó [nhận phòng]. Tiếp theo [đi dạo quanh].',
        },
      ],
      pronunciation: [
        {
          sound: 'checked‿in /tʃekt ɪn/ · walked‿around',
          tip: { vi: 'Nối mượt âm /t/ sang nguyên âm phía sau.', en: 'Link final /t/ smoothly into the next vowel.' },
          example: 'arrived · checked in · walked around',
        },
      ],
      audioLines: [
        'First, we arrived at the airport at 9 a.m.',
        'Then, we took a taxi and checked in at our hotel.',
        'After that, we walked around the old town and ate lunch.',
        'Finally, we watched the sunset on the beach.',
      ],
      missionSteps: [
        { vi: 'Đọc nối âm checked‿in và walked‿around cho tự nhiên.', en: 'Practice linking checked‿in and walked‿around.' },
      ],
      voicePromptEn: 'First, we arrived in the morning. Then, we checked in at the hotel. After that, we walked around and ate local food.',
      voicePromptVi: 'Đầu tiên tụi mình tới vào buổi sáng. Sau đó nhận phòng khách sạn. Tiếp theo đi dạo quanh và ăn món địa phương.',
      nextDayTeaser: { vi: 'Ngày 4: Hỏi thăm chuyến đi của người khác!', en: 'Day 4: Asking about someone’s trip!' },
    },
    {
      dayNumber: 4,
      slug: 'asking-about-trips',
      title: { vi: 'Hỏi thăm chuyến đi của bạn bè', en: 'Asking About Someone’s Trip' },
      subtitle: { vi: 'How was your trip? / How long did you stay? / What was your favorite part?', en: 'Keep travel conversations flowing' },
      goal: {
        vi: 'Hỏi được 3 câu tự nhiên khi bạn bè mới đi du lịch về.',
        en: 'Ask 3 natural questions when a friend returns from a trip.',
      },
      intro: {
        vi: 'Khi bạn bè vừa đi chơi về, chỉ cần 3 câu hỏi này là bạn trò chuyện được cả buổi!',
        en: 'When a friend gets back from a trip, these 3 questions spark a great conversation!',
      },
      vocab: [
        { en: 'How long…?', ipa: '/haʊ lɔːŋ/', vi: 'Bao lâu…?', example: 'How long did you stay?' },
        { en: 'favorite part', ipa: '/ˈfeɪ.vər.ɪt pɑːrt/', vi: 'phần thích nhất', example: 'What was your favorite part?' },
      ],
      patterns: [
        {
          en: 'How long did you stay? — For [3 days].',
          vi: 'Bạn ở đó bao lâu? — Khoảng [3 ngày].',
        },
      ],
      pronunciation: [
        {
          sound: 'favorite /ˈfeɪ.vər.ɪt/',
          tip: { vi: 'Đọc gọn 2–3 nhịp: FÂY-vờ-rịt.', en: 'Stress the first syllable: FAY-vuh-rit.' },
          example: 'How long · favorite part · 3 days',
        },
      ],
      audioLines: [
        'How was your trip to Hoi An? It was wonderful!',
        'How long did you stay there? We stayed for four days.',
        'What was your favorite part? Walking around at night with lanterns!',
      ],
      missionSteps: [
        { vi: 'Thu âm 2 câu hỏi + tự trả lời về chuyến đi yêu thích.', en: 'Record 2 questions and answers about a favorite trip.' },
      ],
      voicePromptEn: 'How long did you stay in Hoi An? For four days. My favorite part was the old town at night.',
      voicePromptVi: 'Bạn ở Hội An bao lâu? 4 ngày. Phần mình thích nhất là phố cổ buổi tối.',
      nextDayTeaser: { vi: 'Ngày 5: Luyện kể chuyến đi đáng nhớ trong 1–2 phút!', en: 'Day 5: 1–2 minute travel story!' },
    },
    {
      dayNumber: 5,
      slug: 'travel-story-2min',
      title: { vi: 'Kể trọn một chuyến đi đáng nhớ (1–2 phút)', en: 'Tell a Memorable Travel Story' },
      subtitle: { vi: 'Mở bài + phương tiện + hoạt động + cảm nhận', en: 'Full 1–2 minute travel narrative' },
      goal: {
        vi: 'Nói liền mạch 6–8 câu kể về một chuyến đi thật của bạn.',
        en: 'Deliver a smooth 6–8 sentence travel story.',
      },
      intro: {
        vi: 'Hãy chọn 1 chuyến đi bạn nhớ nhất (dù gần hay xa) và kể lại liền mạch không nhìn chữ!',
        en: 'Pick one trip you remember well and tell the story smoothly without notes!',
      },
      vocab: [
        { en: 'unforgettable', ipa: '/ˌʌn.fɚˈɡet̬.ə.bəl/', vi: 'khó quên', example: 'It was an unforgettable trip.' },
      ],
      patterns: [
        {
          en: 'My favorite trip was to […]. First, […]. Then, […]. It was unforgettable!',
          vi: 'Chuyến đi mình thích nhất là tới […]. Đầu tiên […]. Sau đó […]. Thật khó quên!',
        },
      ],
      pronunciation: [
        {
          sound: 'unforgettable /ˌʌn.fɚˈɡet̬.ə.bəl/',
          tip: { vi: 'Nhấn mạnh âm GET: ân-fơ-GHÉ-tơ-bồ.', en: 'Stress GET: un-fer-GET-uh-bul.' },
          example: 'unforgettable · wonderful · trip',
        },
      ],
      audioLines: [
        'My favorite trip was to Phu Quoc last year. I went there with my family by plane.',
        'First, we checked in at a cozy hotel near the sea.',
        'Then, we swam, ate fresh seafood, and watched the sunset.',
        'It was an unforgettable holiday!',
      ],
      missionSteps: [
        { vi: 'Thu âm bài kể 1 phút về chuyến đi đáng nhớ của bạn.', en: 'Record a 1-minute story about your memorable trip.' },
      ],
      voicePromptEn: 'My favorite trip was last summer. I went to the beach with my family. First we checked in, then we ate seafood. It was unforgettable!',
      voicePromptVi: 'Chuyến đi mình thích nhất là mùa hè trước. Mình đi biển cùng gia đình. Đầu tiên nhận phòng, sau đó ăn hải sản. Thật khó quên!',
      nextDayTeaser: { vi: 'Ngày 6: Phản xạ nhanh du lịch!', en: 'Day 6: Travel Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'week29-drill',
      title: { vi: 'Phản xạ nhanh chủ đề Du lịch', en: 'Speed Drill: Trips & Holidays' },
      subtitle: { vi: 'Trả lời nhanh câu hỏi về nơi đến, phương tiện & thời gian', en: 'Quick answers on destinations, transport & duration' },
      goal: {
        vi: 'Phản xạ tự nhiên dưới 5 giây cho các câu hỏi du lịch.',
        en: 'Respond in under 5 seconds to travel questions.',
      },
      intro: {
        vi: 'Bấm Bắt đầu luyện phản xạ và trả lời to 4 câu hỏi du lịch!',
        en: 'Hit Start Drill and answer 4 travel questions aloud!',
      },
      vocab: [
        { en: 'by train', ipa: '/baɪ treɪn/', vi: 'bằng tàu hỏa', example: 'We traveled by train.' },
      ],
      patterns: [
        {
          en: 'I went to […] by […] for […] days.',
          vi: 'Mình đi […] bằng […] trong […] ngày.',
        },
      ],
      pronunciation: [
        {
          sound: 'train /treɪn/ · plane /pleɪn/',
          tip: { vi: 'Bật rõ âm /tr/ ở train và /pl/ ở plane.', en: 'Keep /tr/ and /pl/ clusters crisp.' },
          example: 'train · plane · bus · hotel',
        },
      ],
      audioLines: [
        'How did you travel? I went by train.',
        'How long did you stay? For three days.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành cả 4 câu Speed Drill.', en: 'Complete all 4 Speed Drill prompts.' },
      ],
      voicePromptEn: 'I went to Da Nang by plane and stayed for three days.',
      voicePromptVi: 'Mình đi Đà Nẵng bằng máy bay và ở 3 ngày.',
      nextDayTeaser: { vi: 'Ngày 7: Đóng vai kể chuyện du lịch với bạn!', en: 'Day 7: Travel Story Role-Play!' },
      speedDrill: [
        { id: 'w29-sd1', promptEn: 'Where did you go on your last holiday?', promptVi: 'Kỳ nghỉ gần nhất bạn đi đâu?', sampleAnswerEn: 'I went to Da Lat with my friends.', sampleAnswerVi: 'Mình đi Đà Lạt với bạn bè.', targetSeconds: 4 },
        { id: 'w29-sd2', promptEn: 'How did you travel there?', promptVi: 'Bạn đi tới đó bằng gì?', sampleAnswerEn: 'We went by bus.', sampleAnswerVi: 'Tụi mình đi bằng xe khách.', targetSeconds: 4 },
        { id: 'w29-sd3', promptEn: 'How long did you stay?', promptVi: 'Bạn ở đó bao lâu?', sampleAnswerEn: 'We stayed for three days.', sampleAnswerVi: 'Tụi mình ở 3 ngày.', targetSeconds: 4 },
        { id: 'w29-sd4', promptEn: 'What was your favorite part?', promptVi: 'Phần bạn thích nhất là gì?', sampleAnswerEn: 'Eating local food at the night market.', sampleAnswerVi: 'Ăn đồ địa phương ở chợ đêm.', targetSeconds: 5 },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week29-roleplay',
      title: { vi: 'Nhập vai: Kể về kỳ nghỉ vừa qua', en: 'Role-Play: Holiday Stories' },
      subtitle: { vi: 'Hội thoại 4 lượt với bạn đồng nghiệp về chuyến đi', en: '4-turn travel catch-up dialogue' },
      goal: {
        vi: 'Kể chuyến đi và trả lời các câu hỏi tiếp theo trôi chảy.',
        en: 'Narrate a trip and answer follow-up questions smoothly.',
      },
      intro: {
        vi: 'Bạn vừa đi du lịch về, hãy kể cho đồng nghiệp Daniel nghe nhé!',
        en: 'You just got back from a trip—tell your coworker Daniel all about it!',
      },
      vocab: [
        { en: 'Welcome back!', ipa: '/ˈwel.kəm bæk/', vi: 'Chào mừng trở lại!', example: 'Welcome back! How was your trip?' },
      ],
      patterns: [
        {
          en: 'Thanks! First we […], then we […].',
          vi: 'Cảm ơn nhé! Đầu tiên tụi mình […], sau đó […].',
        },
      ],
      pronunciation: [
        {
          sound: 'Welcome back!',
          tip: { vi: 'Nhấn âm đầu WEL: WEL-cờm bắc!', en: 'Stress WEL in WEL-come back!' },
          example: 'Welcome back · stayed · amazing',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Welcome back! How was your holiday?' },
        { speaker: 'B', text: 'Thanks! It was amazing. I went to Da Nang for three days.' },
        { speaker: 'A', text: 'Awesome! Did you stay near the beach?' },
        { speaker: 'B', text: 'Yes, we stayed at a small hotel near the beach and ate great seafood.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành đóng vai với Daniel và tự đánh giá.', en: 'Finish the role-play and self-assess.' },
      ],
      voicePromptEn: 'Thanks! My holiday was amazing. I went to Da Nang for three days and stayed near the beach.',
      voicePromptVi: 'Cảm ơn! Kỳ nghỉ của mình rất tuyệt. Mình đi Đà Nẵng 3 ngày và ở gần biển.',
      nextDayTeaser: { vi: 'Tuần 30: Kế hoạch & Dự định tương lai (going to / will)!', en: 'Week 30: Plans & Future Goals!' },
      rolePlay: {
        scenario: { vi: 'Ngày đầu đi làm lại sau kỳ nghỉ, trò chuyện với Daniel.', en: 'Back at work after a holiday, chatting with Daniel.' },
        partnerName: 'Daniel',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Welcome back! How was your trip?', vi: 'Chào mừng trở lại! Chuyến đi thế nào?' },
          { speaker: 'learner', en: 'Thanks! It was amazing. I went to Da Lat with my family.', vi: 'Cảm ơn! Rất tuyệt. Mình đi Đà Lạt với gia đình.' },
          { speaker: 'partner', en: 'Nice! How long did you stay there?', vi: 'Thích quá! Bạn ở đó bao lâu?' },
          { speaker: 'learner', en: 'We stayed for three days. First we checked in, then we tried local food!', vi: 'Tụi mình ở 3 ngày. Đầu tiên nhận phòng, sau đó thử đồ ăn địa phương!' },
        ],
      },
      rubricCriteria: [
          { id: 'w29-c1', label: { vi: 'Kể chuyến đi có từ nối (First, Then, After that)', en: 'Sequenced story with First/Then/After that' }, description: { vi: 'Tự đánh giá mức độ trôi chảy khi thực hành.', en: 'Self-assess your fluency during practice.' }, maxPoints: 5 },
          { id: 'w29-c2', label: { vi: 'Dùng đúng giới từ by bus/plane, for 3 days', en: 'Used by bus/plane and for 3 days accurately' }, description: { vi: 'Tự đánh giá mức độ trôi chảy khi thực hành.', en: 'Self-assess your fluency during practice.' }, maxPoints: 5 },
        ],
    },
  ],
});

export const WEEKS_26_TO_29: LessonDay[] = [
  ...WEEK_26,
  ...WEEK_27,
  ...WEEK_28,
  ...WEEK_29,
];
