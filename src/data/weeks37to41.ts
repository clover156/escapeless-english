import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_37 = buildWeekLessons({
  weekNumber: 37,
  level: 'Level A1→A2',
  weekTitleVi: 'Thói quen & Mức độ thường xuyên',
  weekTitleEn: 'Adverbs of Frequency & Routines',
  days: [
    {
      dayNumber: 1,
      slug: 'frequency-adverbs-core',
      title: { vi: 'Mức độ thường xuyên: Always → Never', en: 'Frequency Scale: Always to Never' },
      subtitle: { vi: 'always, usually, often, sometimes, rarely, never', en: 'Talk about how often you do daily habits' },
      goal: {
        vi: 'Nói trôi chảy mức độ thường xuyên của thói quen hằng ngày và đặt đúng vị trí trạng từ.',
        en: 'Express how often you do daily habits with accurate adverb placement.',
      },
      intro: {
        vi: 'Bước vào chặng A1→A2! Tuần 37 giúp bạn kể thói quen sinh hoạt tự nhiên hơn hẳn: không chỉ "I drink coffee", mà là "I usually drink coffee before work, though I rarely drink it at night."',
        en: 'Welcome to Level A1→A2! This week upgrades your daily routine descriptions using natural frequency adverbs and time expressions.',
      },
      vocab: [
        { en: 'usually', ipa: '/ˈjuː.ʒu.ə.li/', vi: 'thường xuyên (khoảng 80%)', example: 'I usually wake up at 6:30 a.m.', exampleVi: 'Tôi thường thức dậy lúc 6:30 sáng.' },
        { en: 'often', ipa: '/ˈɑːf.ən/', vi: 'hay, thường (khoảng 60–70%)', example: 'We often cook dinner together.', exampleVi: 'Chúng tôi hay nấu bữa tối cùng nhau.' },
        { en: 'sometimes', ipa: '/ˈsʌm.taɪmz/', vi: 'thỉnh thoảng (khoảng 40%)', example: 'Sometimes I take the bus to work.', exampleVi: 'Thỉnh thoảng tôi đi xe buýt đi làm.' },
        { en: 'rarely', ipa: '/ˈrer.li/', vi: 'hiếm khi (khoảng 10%)', example: 'She rarely eats fast food.', exampleVi: 'Cô ấy hiếm khi ăn đồ ăn nhanh.' },
        { en: 'hardly ever', ipa: '/ˈhɑːrd.li ˈev.ɚ/', vi: 'hầu như không bao giờ', example: 'I hardly ever stay up past midnight.', exampleVi: 'Tôi hầu như không bao giờ thức quá nửa đêm.' },
        { en: 'routine', ipa: '/ruːˈtiːn/', vi: 'thói quen hằng ngày', example: 'My morning routine takes thirty minutes.', exampleVi: 'Thói quen buổi sáng của tôi mất 30 phút.' },
      ],
      patterns: [
        {
          en: 'I [usually / rarely] [verb] + [time/place].',
          vi: 'Tôi [thường / hiếm khi] [làm gì] + [vào lúc nào/ở đâu].',
          note: { vi: 'Đặt trạng từ tần suất TRƯỚC động từ thường, nhưng SAU động từ "to be" (am/is/are).', en: 'Place frequency adverbs BEFORE main verbs, but AFTER "to be".' },
        },
        {
          en: 'I am [always / never] [adjective/late] for [work].',
          vi: 'Tôi [luôn / không bao giờ] [tính từ/trễ] [công việc].',
        },
        {
          en: 'How often do you [exercise]?',
          vi: 'Bạn có thường [tập thể dục] không?',
        },
      ],
      pronunciation: [
        {
          sound: 'usually /ˈjuː.ʒu.ə.li/',
          ipa: '/ˈjuː.ʒu.ə.li/',
          tip: { vi: 'Âm giữa là /ʒ/ giống chữ "gi" nhẹ nhưng rung cổ họng: YOO-zhoo-ə-li, không đọc là u-sa-li.', en: 'Use the voiced /ʒ/ sound in the middle: YOO-zhoo-uh-lee.' },
          example: 'usually · rarely · routine',
        },
        {
          sound: 'often /ˈɑːf.ən/',
          ipa: '/ˈɑːf.ən/',
          tip: { vi: 'Âm /t/ thường câm trong giọng Mỹ tự nhiên: ÓF-fần.', en: 'In natural US speech, the "t" is usually silent: OFF-uhn.' },
          example: 'often · sometimes · hardly ever',
        },
      ],
      audioLines: [
        'My morning routine is pretty simple and consistent.',
        'I always wake up at six thirty and drink a glass of warm water.',
        'I usually make coffee at home, so I rarely buy it at a café.',
        'I am never late for work because I leave early.',
        'In the evening, I sometimes go for a walk, and I hardly ever watch TV.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu, chú ý vị trí trạng từ trước động từ thường và sau "am".', en: 'Listen to the 5 lines, noting adverb placement.' },
        { vi: 'Thu âm 3 câu về thói quen buổi sáng của chính bạn.', en: 'Record 3 sentences about your own morning routine.' },
      ],
      voicePromptEn: 'I always wake up at 6:30. I usually make coffee at home, and I am never late for work.',
      voicePromptVi: 'Tôi luôn thức dậy lúc 6:30. Tôi thường tự pha cà phê ở nhà và không bao giờ đi làm muộn.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe phỏng vấn về thói quen tuần & cụm "once/twice a week"!', en: 'Day 2: Listening to weekly habits & "once/twice a week"!' },
    },
    {
      dayNumber: 2,
      slug: 'weekly-frequency-phrases',
      title: { vi: 'Tần suất cụ thể: Once, Twice, Three Times a Week', en: 'Specific Frequency: Once, Twice, Every Day' },
      subtitle: { vi: 'once a week, twice a month, three times a day, every other day', en: 'Give exact numbers for your habits' },
      goal: {
        vi: 'Nghe bắt được số lần lặp lại của thói quen trong tuần hoặc tháng.',
        en: 'Catch exact frequency expressions in conversations.',
      },
      intro: {
        vi: 'Ngoài "often" hay "sometimes", người bản xứ rất hay nói rõ số lần: "twice a week" (hai lần một tuần) hay "every other day" (cách ngày).',
        en: 'Beyond general adverbs, native speakers love exact phrases like "twice a week" and "every other day".',
      },
      vocab: [
        { en: 'once a week', ipa: '/wʌns ə wiːk/', vi: 'một lần một tuần', example: 'I clean my apartment once a week.', exampleVi: 'Tôi dọn căn hộ mỗi tuần một lần.' },
        { en: 'twice a month', ipa: '/twaɪs ə mʌnθ/', vi: 'hai lần một tháng', example: 'We visit my parents twice a month.', exampleVi: 'Chúng tôi về thăm bố mẹ mỗi tháng hai lần.' },
        { en: 'three times a day', ipa: '/θriː taɪmz ə deɪ/', vi: 'ba lần một ngày', example: 'Take this medicine three times a day.', exampleVi: 'Uống thuốc này ngày ba lần nhé.' },
        { en: 'every other day', ipa: '/ˈev.ri ˈʌð.ɚ deɪ/', vi: 'cách ngày (hai ngày một lần)', example: 'I go jogging every other day.', exampleVi: 'Tôi chạy bộ cách ngày.' },
        { en: 'on weekdays', ipa: '/ɑːn ˈwiːk.deɪz/', vi: 'vào các ngày trong tuần (T2–T6)', example: 'I eat lunch at the office on weekdays.', exampleVi: 'Tôi ăn trưa ở văn phòng vào các ngày trong tuần.' },
      ],
      patterns: [
        {
          en: 'I [go to the gym] [three times a week / every other day].',
          vi: 'Tôi [đi tập gym] [ba lần một tuần / cách ngày].',
          note: { vi: 'Cụm chỉ số lần (once a week, twice a month...) luôn đứng ở CUỐI câu.', en: 'Specific frequency phrases go at the END of the sentence.' },
        },
        {
          en: 'On weekdays, I usually [verb], whereas on weekends I [verb].',
          vi: 'Ngày thường tôi hay [làm gì], còn cuối tuần thì tôi [làm gì].',
        },
      ],
      pronunciation: [
        {
          sound: 'once a week /wʌns ə wiːk/',
          ipa: '/wʌns ə wiːk/',
          tip: { vi: 'Nối âm /s/ sang /ə/: "wʌn-sə-week".', en: 'Link /s/ into /ə/: "wun-suh-week".' },
          example: 'once a week · twice a month · three times a day',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'You look so energetic lately! How often do you work out?' },
        { speaker: 'B', text: 'Thanks! I go jogging every other day, usually before breakfast.' },
        { speaker: 'A', text: 'Wow, that is impressive. What about swimming?' },
        { speaker: 'B', text: 'I only go swimming once a week, on Saturday mornings.' },
        { speaker: 'A', text: 'Do you cook at home on weekdays too?' },
        { speaker: 'B', text: 'Mostly yes, though I order delivery twice a week when I work late.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại 2 lần và trả lời 3 câu hỏi kiểm tra.', en: 'Listen twice and answer the 3 comprehension questions.' },
        { vi: 'Nói 2 câu dùng "once a week" và "every other day".', en: 'Speak 2 sentences using "once a week" and "every other day".' },
      ],
      voicePromptEn: 'I go jogging every other day, and I order delivery twice a week when I work late.',
      voicePromptVi: 'Tôi chạy bộ cách ngày và gọi đồ ăn giao tận nơi hai lần một tuần khi làm muộn.',
      nextDayTeaser: { vi: 'Ngày 3: So sánh thói quen xưa & nay ("used to" vs "now")!', en: 'Day 3: Comparing past and present habits!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn thông tin chính xác.', en: 'Listen and choose the correct details.' },
        items: [
          {
            id: 'w37d2-q1',
            question: { vi: 'Người B đi chạy bộ với tần suất thế nào?', en: 'How often does Speaker B go jogging?' },
            options: ['Every day', 'Every other day', 'Once a week'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói: "I go jogging every other day, usually before breakfast."', en: 'Speaker B jogs every other day.' },
          },
          {
            id: 'w37d2-q2',
            question: { vi: 'Người B đi bơi vào lúc nào?', en: 'When does Speaker B go swimming?' },
            options: ['On weekdays', 'Twice a week', 'On Saturday mornings'],
            correctIndex: 2,
            explanation: { vi: 'Người B nói: "I only go swimming once a week, on Saturday mornings."', en: 'Once a week on Saturday mornings.' },
          },
          {
            id: 'w37d2-q3',
            question: { vi: 'Khi nào người B gọi đồ ăn giao tận nơi?', en: 'When does Speaker B order delivery?' },
            options: ['Twice a week when working late', 'Every evening', 'Only on Sundays'],
            correctIndex: 0,
            explanation: { vi: 'Người B nói: "I order delivery twice a week when I work late."', en: 'Twice a week when working late.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'changing-habits-sequences',
      title: { vi: 'Trật tự thói quen & Thay đổi thói quen', en: 'Routine Sequence & Changing Habits' },
      subtitle: { vi: 'first, then, after that, nowadays, cut back on', en: 'Connect your routine steps smoothly' },
      goal: {
        vi: 'Kể chuỗi hành động theo trình tự và nói về thói quen đã thay đổi gần đây.',
        en: 'Describe routine steps in sequence and talk about recent habit changes.',
      },
      intro: {
        vi: 'Để câu chuyện không bị rời rạc, hãy nối các bước bằng "first, then, after that" và dùng "nowadays" để nói về sự thay đổi hiện tại.',
        en: 'Link your daily steps with sequence markers and use "nowadays" to highlight recent changes.',
      },
      vocab: [
        { en: 'nowadays', ipa: '/ˈnaʊ.ə.deɪz/', vi: 'dạo này, ngày nay', example: 'Nowadays, I drink tea instead of soda.', exampleVi: 'Dạo này tôi uống trà thay vì nước ngọt.' },
        { en: 'cut back on', ipa: '/kʌt bæk ɑːn/', vi: 'cắt giảm (đồ ngọt, cà phê...)', example: 'I am trying to cut back on sugar.', exampleVi: 'Tôi đang cố gắng cắt giảm đường.' },
        { en: 'stick to', ipa: '/stɪk tuː/', vi: 'kiên trì theo (kế hoạch/thói quen)', example: 'It is hard to stick to a diet.', exampleVi: 'Rất khó để kiên trì theo chế độ ăn kiêng.' },
        { en: 'skip', ipa: '/skɪp/', vi: 'bỏ qua (bữa ăn, buổi tập)', example: 'I never skip breakfast anymore.', exampleVi: 'Tôi không bao giờ bỏ bữa sáng nữa.' },
        { en: 'wind down', ipa: '/waɪnd daʊn/', vi: 'thư giãn trước khi ngủ', example: 'I read a book to wind down at night.', exampleVi: 'Tôi đọc sách để thư giãn vào buổi tối.' },
      ],
      patterns: [
        {
          en: 'First I [wake up], then I [stretch], and after that I [make breakfast].',
          vi: 'Đầu tiên tôi [thức dậy], sau đó tôi [giãn cơ], và tiếp theo tôi [làm bữa sáng].',
        },
        {
          en: 'Nowadays, I am trying to [cut back on coffee] and [stick to a better schedule].',
          vi: 'Dạo này tôi đang cố [cắt giảm cà phê] và [giữ lịch sinh hoạt tốt hơn].',
        },
      ],
      pronunciation: [
        {
          sound: 'nowadays /ˈnaʊ.ə.deɪz/',
          ipa: '/ˈnaʊ.ə.deɪz/',
          tip: { vi: 'Nhấn âm đầu NOW: NAU-ơ-dâyz, nhớ âm /z/ ở cuối.', en: 'Stress the first syllable NOW and keep the final /z/.' },
          example: 'nowadays · cut back on · wind down',
        },
      ],
      audioLines: [
        'First, I turn off my alarm and open the curtains right away.',
        'Then, I drink a big glass of water and stretch for five minutes.',
        'After that, I make a quick breakfast because I never skip it anymore.',
        'Nowadays, I am trying to cut back on social media before bed.',
        'Instead, I listen to calm music to wind down and stick to my sleep schedule.',
      ],
      missionSteps: [
        { vi: 'Nghe chuỗi thói quen và làm bài kiểm tra trật tự.', en: 'Listen to the routine sequence and complete the quiz.' },
        { vi: 'Kể 3 bước buổi sáng dùng First / Then / After that.', en: 'Describe 3 morning steps using First / Then / After that.' },
      ],
      voicePromptEn: 'First I drink water, then I stretch. Nowadays, I am trying to cut back on sugar.',
      voicePromptVi: 'Đầu tiên tôi uống nước, sau đó tôi giãn cơ. Dạo này tôi đang cố cắt giảm đường.',
      nextDayTeaser: { vi: 'Ngày 4: Thói quen cuối tuần & Lối sống cân bằng!', en: 'Day 4: Weekend routines & work-life balance!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe đoạn mẫu và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w37d3-q1',
            question: { vi: 'Người nói làm gì ngay sau khi tắt báo thức?', en: 'What does the speaker do right after turning off the alarm?' },
            options: ['Checks social media', 'Opens the curtains', 'Makes coffee'],
            correctIndex: 1,
            explanation: { vi: 'Câu đầu nói: "First, I turn off my alarm and open the curtains right away."', en: 'Opens the curtains right away.' },
          },
          {
            id: 'w37d3-q2',
            question: { vi: 'Dạo này người nói đang cố cắt giảm điều gì?', en: 'What is the speaker trying to cut back on?' },
            options: ['Breakfast', 'Calm music', 'Social media before bed'],
            correctIndex: 2,
            explanation: { vi: 'Câu 4: "Nowadays, I am trying to cut back on social media before bed."', en: 'Social media before bed.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'weekend-habits-balance',
      title: { vi: 'Thói quen cuối tuần & Hỏi đáp tự nhiên', en: 'Weekend Habits & Natural Follow-Ups' },
      subtitle: { vi: 'sleep in, catch up on, run errands, hang out, pretty much', en: 'Compare weekday and weekend routines' },
      goal: {
        vi: 'Trò chuyện tự nhiên về sự khác biệt giữa ngày thường và cuối tuần.',
        en: 'Chat naturally about weekday vs. weekend routines.',
      },
      intro: {
        vi: 'Cuối tuần bạn có ngủ nướng ("sleep in") hay đi làm việc vặt ("run errands") không? Hãy học cách kể thật tự nhiên nhé.',
        en: 'Do you sleep in or run errands on weekends? Learn natural expressions to describe your weekend rhythm.',
      },
      vocab: [
        { en: 'sleep in', ipa: '/sliːp ɪn/', vi: 'ngủ nướng', example: 'I love to sleep in on Sunday mornings.', exampleVi: 'Tôi thích ngủ nướng vào sáng Chủ Nhật.' },
        { en: 'run errands', ipa: '/rʌn ˈer.əndz/', vi: 'đi làm việc vặt (mua đồ, gửi đồ...)', example: 'I usually run errands on Saturday afternoon.', exampleVi: 'Tôi thường đi làm việc vặt vào chiều thứ Bảy.' },
        { en: 'catch up on', ipa: '/kætʃ ʌp ɑːn/', vi: 'làm bù / cập nhật (giấc ngủ, việc, tin tức)', example: 'I catch up on sleep over the weekend.', exampleVi: 'Tôi ngủ bù vào cuối tuần.' },
        { en: 'hang out', ipa: '/hæŋ aʊt/', vi: 'đi chơi, tụ tập', example: 'We often hang out at a coffee shop.', exampleVi: 'Chúng tôi hay tụ tập ở quán cà phê.' },
        { en: 'pretty much', ipa: '/ˈprɪt.i mʌtʃ/', vi: 'hầu như, gần như', example: 'That is pretty much my whole weekend.', exampleVi: 'Cuối tuần của tôi gần như chỉ có vậy thôi.' },
      ],
      patterns: [
        {
          en: 'Unlike weekdays, I usually [sleep in] on [weekends].',
          vi: 'Khác với ngày thường, tôi hay [ngủ nướng] vào [cuối tuần].',
        },
        {
          en: 'I tend to [run errands] in the morning and [hang out with friends] later.',
          vi: 'Tôi có xu hướng [làm việc vặt] buổi sáng và [gặp bạn] sau đó.',
        },
      ],
      pronunciation: [
        {
          sound: 'run errands /rʌn ˈer.əndz/',
          ipa: '/rʌn ˈer.əndz/',
          tip: { vi: 'Nối âm /n/ sang /e/: "rʌ-ner-əndz", giữ âm /dz/ cuối.', en: 'Link /n/ into /e/: "ruh-ner-uhndz".' },
          example: 'run errands · sleep in · catch up on',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'What does your typical weekend look like?' },
        { speaker: 'B', text: 'Unlike weekdays, I always sleep in until nine on Saturdays.' },
        { speaker: 'A', text: 'Nice! Do you stay home all day?' },
        { speaker: 'B', text: 'Not really. I usually run errands in the morning, like grocery shopping.' },
        { speaker: 'B', text: 'In the evening, I sometimes hang out with friends or catch up on a good series.' },
        { speaker: 'A', text: 'Sounds like a very balanced weekend!' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời câu hỏi kiểm tra.', en: 'Listen and complete the comprehension check.' },
        { vi: 'Thu âm 2 câu kể về cuối tuần của bạn với "sleep in" hoặc "run errands".', en: 'Record 2 sentences about your weekend.' },
      ],
      voicePromptEn: 'Unlike weekdays, I usually sleep in on Saturdays, then run errands in the afternoon.',
      voicePromptVi: 'Khác với ngày thường, tôi hay ngủ nướng vào thứ Bảy, rồi đi làm việc vặt buổi chiều.',
      nextDayTeaser: { vi: 'Ngày 5: Luyện nói liền mạch 1 phút về lịch trình tuần!', en: 'Day 5: 1-minute unscripted routine monologue!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng dựa vào hội thoại.', en: 'Choose the correct answer based on the dialogue.' },
        items: [
          {
            id: 'w37d4-q1',
            question: { vi: 'Người B ngủ dậy lúc mấy giờ vào thứ Bảy?', en: 'What time does Speaker B wake up on Saturdays?' },
            options: ['6:30 a.m.', '8:00 a.m.', '9:00 a.m.'],
            correctIndex: 2,
            explanation: { vi: 'Người B nói: "I always sleep in until nine on Saturdays."', en: 'Until 9 a.m. on Saturdays.' },
          },
          {
            id: 'w37d4-q2',
            question: { vi: 'Buổi sáng thứ Bảy người B thường làm gì?', en: 'What does Speaker B usually do on Saturday mornings?' },
            options: ['Works out at the gym', 'Runs errands like grocery shopping', 'Visits parents'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói: "I usually run errands in the morning, like grocery shopping."', en: 'Runs errands like grocery shopping.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'week37-monologue-review',
      title: { vi: 'Tổng hợp & Nói liền mạch 1 phút về Thói quen', en: 'Review & 1-Minute Routine Monologue' },
      subtitle: { vi: 'Nối âm tự nhiên & nói không nhìn chữ 60 giây', en: 'Connected speech & 60-second unscripted talk' },
      goal: {
        vi: 'Nói liền mạch 1 phút về thói quen ngày thường và cuối tuần dùng đa dạng trạng từ tần suất.',
        en: 'Deliver a smooth 1-minute talk about weekday and weekend routines.',
      },
      intro: {
        vi: 'Ngày 5 là lúc ghép toàn bộ từ vựng tuần 37 thành một bài nói tự nhiên. Nghe bài mẫu trước, rồi tự nói bằng ý của bạn nhé!',
        en: 'Combine everything from Week 37 into a natural 1-minute monologue. Listen to the model first, then speak in your own words!',
      },
      vocab: [
        { en: 'generally', ipa: '/ˈdʒen.ɚ.ə.li/', vi: 'nhìn chung, thông thường', example: 'Generally, I have a very steady schedule.', exampleVi: 'Nhìn chung, tôi có lịch trình rất ổn định.' },
        { en: 'from time to time', ipa: '/frʌm taɪm tuː taɪm/', vi: 'thỉnh thoảng', example: 'From time to time, I eat out with coworkers.', exampleVi: 'Thỉnh thoảng tôi đi ăn ngoài với đồng nghiệp.' },
      ],
      patterns: [
        {
          en: 'Generally, my weekdays are [busy], so I [always/usually]... On weekends, however, I [sleep in / hang out]...',
          vi: 'Nhìn chung ngày thường tôi khá [bận], nên tôi [luôn/thường]... Tuy nhiên cuối tuần thì tôi [ngủ nướng / đi chơi]...',
        },
      ],
      pronunciation: [
        {
          sound: 'Connected speech: wake up · cut back on · hang out',
          ipa: '/weɪkʌp · kʌt bækɑːn · hæŋaʊt/',
          tip: { vi: 'Nối phụ âm cuối sang nguyên âm đầu để câu trôi chảy, không ngắt từng từ.', en: 'Link final consonants to initial vowels for smooth flow.' },
          example: 'wake up · cut back on · hang out',
        },
      ],
      audioLines: [
        'Generally, I keep a pretty steady routine during the week.',
        'I always wake up at six thirty, drink water, and make breakfast at home.',
        'I usually work from nine to five, and I go to the gym three times a week.',
        'Nowadays, I am trying to cut back on late-night snacks and read before bed.',
        'On weekends, however, I love to sleep in, run a few errands, and hang out with friends.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần ở tốc độ thường.', en: 'Listen to the model monologue twice at normal speed.' },
        { vi: 'Tự thu âm bài nói 60 giây về thói quen của bạn không nhìn kịch bản.', en: 'Record your own 60-second unscripted routine talk.' },
      ],
      voicePromptEn: 'Generally, I keep a steady routine. I usually wake up at 6:30, work out three times a week, and sleep in on weekends.',
      voicePromptVi: 'Nhìn chung tôi giữ lịch sinh hoạt ổn định. Tôi thường dậy lúc 6:30, tập thể dục 3 lần/tuần và ngủ nướng vào cuối tuần.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ 4–5 giây về thói quen!', en: 'Day 6: Rapid-fire Speed Drill on habits!' },
    },
    {
      dayNumber: 6,
      slug: 'week37-speed-drill',
      title: { vi: 'Phản xạ nhanh: Hỏi đáp Mức độ thường xuyên', en: 'Speed Drill: Frequency & Routines' },
      subtitle: { vi: 'Trả lời dứt khoát trong 4–5 giây không ậm ừ', en: 'Respond within 4–5 seconds without hesitation' },
      goal: {
        vi: 'Phản xạ tức thì với các câu hỏi "How often...?" và so sánh ngày thường/cuối tuần.',
        en: 'Answer "How often...?" and routine questions instantly.',
      },
      intro: {
        vi: 'Bật đồng hồ đếm ngược! Trả lời thành câu hoàn chỉnh, đặt trạng từ tần suất đúng chỗ nhé.',
        en: 'Beat the timer! Answer in full sentences with accurate adverb placement.',
      },
      vocab: [
        { en: 'hardly ever', ipa: '/ˈhɑːrd.li ˈev.ɚ/', vi: 'hầu như không bao giờ', example: 'I hardly ever drink soda.', exampleVi: 'Tôi hầu như không bao giờ uống nước ngọt.' },
      ],
      patterns: [
        {
          en: 'I [usually / twice a week] + [verb]...',
          vi: 'Tôi [thường / hai lần một tuần] + [làm gì]...',
        },
      ],
      pronunciation: [
        {
          sound: 'usually · twice a week',
          ipa: '/ˈjuː.ʒu.ə.li · twaɪs ə wiːk/',
          tip: { vi: 'Bật rõ âm /s/ trong "twice" và nối sang "a".', en: 'Keep /s/ clear in "twice" and link to "a".' },
          example: 'usually · twice a week · never',
        },
      ],
      audioLines: [
        'How often do you cook at home? I usually cook five times a week!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành cả 5 câu Speed Drill trong thời gian quy định.', en: 'Complete all 5 Speed Drill prompts within the timer.' },
      ],
      voicePromptEn: 'I usually cook at home, I work out three times a week, and I rarely stay up late.',
      voicePromptVi: 'Tôi thường nấu ăn ở nhà, tập thể dục ba lần một tuần và hiếm khi thức khuya.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai trò chuyện cùng bạn mới về lối sống hằng ngày!', en: 'Day 7: Role-play chatting about daily lifestyles!' },
      speedDrill: [
        {
          id: 'w37-sd1',
          questionEn: 'How often do you wake up before 7 a.m.?',
          questionVi: 'Bạn có hay dậy trước 7 giờ sáng không?',
          responseSeconds: 4,
          modelAnswerEn: 'I usually wake up before 7 a.m. on weekdays, but I sleep in on Sundays.',
          hintVi: 'Dùng "usually" trước "wake up".',
        },
        {
          id: 'w37-sd2',
          questionEn: 'How often do you exercise?',
          questionVi: 'Bạn tập thể dục bao lâu một lần?',
          responseSeconds: 4,
          modelAnswerEn: 'I go jogging three times a week, usually in the morning.',
          hintVi: 'Dùng "once/twice/three times a week" ở cuối câu.',
        },
        {
          id: 'w37-sd3',
          questionEn: 'Are you ever late for work or class?',
          questionVi: 'Bạn có bao giờ đi làm hay đi học muộn không?',
          responseSeconds: 4,
          modelAnswerEn: 'No, I am hardly ever late because I leave home early.',
          hintVi: 'Nhớ đặt "never / hardly ever" SAU "am".',
        },
        {
          id: 'w37-sd4',
          questionEn: 'What habit are you trying to cut back on nowadays?',
          questionVi: 'Dạo này bạn đang cố cắt giảm thói quen nào?',
          responseSeconds: 5,
          modelAnswerEn: 'Nowadays, I am trying to cut back on coffee and sugar.',
          hintVi: 'Dùng cụm "Nowadays, I am trying to cut back on...".',
        },
        {
          id: 'w37-sd5',
          questionEn: 'What do you usually do to wind down at night?',
          questionVi: 'Buổi tối bạn thường làm gì để thư giãn trước khi ngủ?',
          responseSeconds: 5,
          modelAnswerEn: 'I usually read a book or listen to calm music to wind down.',
          hintVi: 'Dùng "usually" + hoạt động thư giãn.',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week37-roleplay',
      title: { vi: 'Nhập vai: Trò chuyện về Lối sống & Thói quen', en: 'Role-Play: Lifestyle & Habits Chat' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng đồng nghiệp mới Maya', en: '8-turn lifestyle conversation with Maya' },
      goal: {
        vi: 'Hỏi đáp tự nhiên về thói quen ngày thường, tần suất tập luyện và cuối tuần.',
        en: 'Discuss weekday habits, exercise frequency, and weekend plans naturally.',
      },
      intro: {
        vi: 'Giờ nghỉ trưa, đồng nghiệp mới Maya bắt chuyện về thói quen sống khỏe. Hãy đối đáp thật tự nhiên nhé!',
        en: 'During lunch break, your new coworker Maya asks about your daily routine and healthy habits.',
      },
      vocab: [
        { en: 'stay consistent', ipa: '/steɪ kənˈsɪs.tənt/', vi: 'duy trì đều đặn', example: 'I try to stay consistent with my workouts.', exampleVi: 'Tôi cố gắng duy trì tập luyện đều đặn.' },
      ],
      patterns: [
        {
          en: 'I usually [verb] on weekdays, and I [verb] [twice a week].',
          vi: 'Ngày thường tôi hay [làm gì], và tôi [làm gì] [hai lần một tuần].',
        },
      ],
      pronunciation: [
        {
          sound: 'consistent /kənˈsɪs.tənt/',
          ipa: '/kənˈsɪs.tənt/',
          tip: { vi: 'Nhấn âm 2 SIS: kần-SÍS-tầnt.', en: 'Stress SIS: kuhn-SIS-tuhnt.' },
          example: 'consistent · usually · weekends',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hey! You always look so fresh in the morning. What is your secret?' },
        { speaker: 'B', text: 'Thanks, Maya! I usually wake up at six thirty and stretch for ten minutes.' },
        { speaker: 'A', text: 'Nice! Do you work out every day too?' },
        { speaker: 'B', text: 'Not every day, just three times a week. Nowadays I am trying to cut back on coffee too.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Maya và tự chấm điểm.', en: 'Complete the 8-turn role-play with Maya and self-rate.' },
      ],
      voicePromptEn: 'I usually wake up at 6:30, work out three times a week, and sleep in on weekends.',
      voicePromptVi: 'Tôi thường dậy lúc 6:30, tập thể dục ba lần một tuần và ngủ nướng vào cuối tuần.',
      nextDayTeaser: { vi: 'Tuần 38: Thời điểm & Lịch trình chuẩn xác với in / on / at / until / during!', en: 'Week 38: Prepositions of Time & Schedules!' },
      rolePlay: {
        scenario: { vi: 'Trò chuyện giờ nghỉ trưa với đồng nghiệp Maya về thói quen sinh hoạt.', en: 'Lunchtime chat with coworker Maya about daily routines.' },
        partnerName: 'Maya',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Hey! You always seem so organized in the morning. What time do you usually wake up?', vi: 'Chào bạn! Sáng nào trông bạn cũng rất gọn gàng năng lượng. Bạn thường dậy lúc mấy giờ thế?' },
          { speaker: 'learner', en: 'I usually wake up at 6:30 a.m. and drink a big glass of water first.', vi: 'Mình thường dậy lúc 6:30 sáng và uống một cốc nước lớn trước tiên.', hint: { vi: 'Dùng "usually" trước động từ.', en: 'Use "usually" before the verb.' } },
          { speaker: 'partner', en: 'That is early! How often do you exercise during the week?', vi: 'Sớm thật đấy! Trong tuần bạn có hay tập thể dục không?' },
          { speaker: 'learner', en: 'I go jogging every other day, and I sometimes swim on Saturday mornings.', vi: 'Mình chạy bộ cách ngày, và thỉnh thoảng đi bơi vào sáng thứ Bảy.', hint: { vi: 'Nêu tần suất cụ thể (three times a week / every other day).', en: 'Give a specific frequency phrase.' } },
          { speaker: 'partner', en: 'Awesome! Are you trying to change any habits nowadays?', vi: 'Tuyệt quá! Dạo này bạn có đang cố thay đổi thói quen nào không?' },
          { speaker: 'learner', en: 'Yes, nowadays I am trying to cut back on sugar and never skip breakfast.', vi: 'Có chứ, dạo này mình đang cố cắt giảm đường và không bao giờ bỏ bữa sáng.', hint: { vi: 'Dùng "nowadays" hoặc "cut back on".', en: 'Use "nowadays" or "cut back on".' } },
          { speaker: 'partner', en: 'Good for you! What do you usually do on weekends to relax?', vi: 'Hay quá! Cuối tuần bạn thường làm gì để thư giãn?' },
          { speaker: 'learner', en: 'I love to sleep in on Sundays, run a few errands, and hang out with friends.', vi: 'Mình thích ngủ nướng vào Chủ Nhật, làm vài việc vặt rồi tụ tập với bạn bè.', hint: { vi: 'Dùng "sleep in", "run errands" hoặc "hang out".', en: 'Use "sleep in", "run errands", or "hang out".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w37-c1', label: { vi: 'Đặt đúng vị trí trạng từ (always, usually, never)', en: 'Accurate adverb placement' }, description: { vi: 'Trước động từ thường, sau động từ "to be".', en: 'Before main verbs, after "to be".' }, maxPoints: 5 },
        { id: 'w37-c2', label: { vi: 'Dùng được cụm tần suất (three times a week / every other day)', en: 'Used specific frequency phrases' }, description: { vi: 'Nói rõ số lần trong tuần/tháng tự nhiên.', en: 'Stated exact weekly/monthly frequency naturally.' }, maxPoints: 5 },
        { id: 'w37-c3', label: { vi: 'Phát âm rõ âm cuối & nối âm cụm từ', en: 'Clear endings and linking' }, description: { vi: 'Nối âm mượt ở "once a week", "run errands", "hang out".', en: 'Smooth linking in multi-word phrases.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_38 = buildWeekLessons({
  weekNumber: 38,
  level: 'Level A1→A2',
  weekTitleVi: 'Thời điểm & Lịch trình',
  weekTitleEn: 'Prepositions of Time & Schedules: in/on/at/until/during',
  days: [
    {
      dayNumber: 1,
      slug: 'in-on-at-time-basics',
      title: { vi: 'Bộ ba In / On / At trong lịch trình', en: 'The Core Trio: In, On, At for Time' },
      subtitle: { vi: 'at 9 a.m., on Monday, in May, in the morning, at night', en: 'Stop mixing up in, on, and at' },
      goal: {
        vi: 'Dùng chuẩn 100% in / on / at khi hẹn lịch, báo giờ họp và nói về các buổi trong ngày.',
        en: 'Use in, on, and at accurately for meetings, dates, and parts of the day.',
      },
      intro: {
        vi: 'Quy tắc kim tự tháp cực dễ nhớ: AT cho giờ cụ thể (nhọn nhất), ON cho ngày & thứ, IN cho tháng/mùa/năm/buổi trong ngày (trừ "at night").',
        en: 'Think of a pyramid: AT for exact times, ON for days and dates, IN for months, years, and parts of the day (except "at night").',
      },
      vocab: [
        { en: 'at noon', ipa: '/æt nuːn/', vi: 'vào lúc 12 giờ trưa', example: 'Let us grab lunch at noon.', exampleVi: 'Hãy đi ăn trưa vào lúc 12 giờ trưa nhé.' },
        { en: 'on schedule', ipa: '/ɑːn ˈskedʒ.uːl/', vi: 'đúng lịch trình', example: 'The train arrived right on schedule.', exampleVi: 'Chuyến tàu đến đúng giờ theo lịch.' },
        { en: 'in advance', ipa: '/ɪn ədˈvæns/', vi: 'trước (đặt trước, báo trước)', example: 'Please book your seat in advance.', exampleVi: 'Vui lòng đặt chỗ trước.' },
        { en: 'on the weekend', ipa: '/ɑːn ðə ˈwiːk.end/', vi: 'vào cuối tuần (tiếng Anh Mỹ)', example: 'I visit my family on the weekend.', exampleVi: 'Tôi thăm gia đình vào cuối tuần.' },
        { en: 'at midnight', ipa: '/æt ˈmɪd.naɪt/', vi: 'vào nửa đêm', example: 'The sale ends at midnight.', exampleVi: 'Chương trình giảm giá kết thúc lúc nửa đêm.' },
      ],
      patterns: [
        {
          en: 'The meeting starts at [9:30 a.m.] on [Tuesday] in [October].',
          vi: 'Cuộc họp bắt đầu lúc [9:30 sáng] vào [thứ Ba] trong [tháng Mười].',
          note: { vi: 'Thứ tự thường gặp: giờ (at) → ngày (on) → tháng/năm (in).', en: 'Common order: exact time (at) → day (on) → month/year (in).' },
        },
        {
          en: 'I work best in the [morning], and I relax at [night].',
          vi: 'Tôi làm việc hiệu quả nhất vào buổi [sáng], và thư giãn vào ban [đêm].',
        },
      ],
      pronunciation: [
        {
          sound: 'schedule /ˈskedʒ.uːl/',
          ipa: '/ˈskedʒ.uːl/',
          tip: { vi: 'Giọng Mỹ đọc là SKÉ-jùl, nhấn âm đầu.', en: 'US pronunciation: SKED-jool, stress on the first syllable.' },
          example: 'schedule · at noon · in advance',
        },
      ],
      audioLines: [
        'Our team always has a quick check-in at nine a.m. on Mondays.',
        'In the morning, I answer emails and plan my tasks.',
        'We usually take a break at noon and grab lunch together.',
        'My dentist appointment is on October fourteenth at three thirty.',
        'I try not to check work messages at night so I can rest well.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu, để ý sự khác biệt giữa at / on / in.', en: 'Listen to the 5 lines and note at / on / in.' },
        { vi: 'Thu âm 2 câu nêu lịch hẹn sắp tới của bạn.', en: 'Record 2 sentences about an upcoming appointment.' },
      ],
      voicePromptEn: 'My meeting is at 9:30 a.m. on Tuesday, and I will book the room in advance.',
      voicePromptVi: 'Cuộc họp của tôi lúc 9:30 sáng thứ Ba, và tôi sẽ đặt phòng trước.',
      nextDayTeaser: { vi: 'Ngày 2: Phân biệt "during" vs "for" vs "until" khi nghe lịch trình!', en: 'Day 2: Listening to "during", "for", and "until"!' },
    },
    {
      dayNumber: 2,
      slug: 'during-until-by-for',
      title: { vi: 'Khoảng thời gian & Hạn chót: During, Until, By, For', en: 'Duration & Deadlines: During, Until, By, For' },
      subtitle: { vi: 'until 5 p.m., by Friday, during the meeting, for two hours', en: 'Never confuse "until" and "by" again' },
      goal: {
        vi: 'Nghe phân biệt hành động kéo dài (until/for) với hạn chót hoàn thành (by).',
        en: 'Distinguish ongoing duration (until/for) from a deadline (by).',
      },
      intro: {
        vi: 'Rất nhiều người nhầm "until" và "by": "until 5 p.m." là làm LIÊN TỤC cho đến 5 giờ; còn "by 5 p.m." là HẠN CHÓT phải xong trước hoặc đúng 5 giờ.',
        en: 'Key difference: "until 5 p.m." means continuing up to 5 p.m., while "by 5 p.m." means finished no later than 5 p.m.',
      },
      vocab: [
        { en: 'until', ipa: '/ənˈtɪl/', vi: 'cho đến tận lúc (liên tục)', example: 'I will be in the office until 6 p.m.', exampleVi: 'Tôi sẽ ở văn phòng cho đến 6 giờ chiều.' },
        { en: 'by (a deadline)', ipa: '/baɪ/', vi: 'muộn nhất là, trước lúc (hạn chót)', example: 'Please send the report by Friday.', exampleVi: 'Vui lòng gửi báo cáo muộn nhất là thứ Sáu.' },
        { en: 'during', ipa: '/ˈdʊr.ɪŋ/', vi: 'trong suốt (một sự kiện/khoảng thời gian)', example: 'No phones during the presentation.', exampleVi: 'Không dùng điện thoại trong suốt buổi thuyết trình.' },
        { en: 'for (duration)', ipa: '/fɔːr/', vi: 'trong khoảng (bao lâu)', example: 'The workshop lasts for two hours.', exampleVi: 'Buổi hội thảo kéo dài trong hai tiếng.' },
        { en: 'from … to …', ipa: '/frʌm … tuː …/', vi: 'từ … đến …', example: 'The bank is open from 8 a.m. to 4 p.m.', exampleVi: 'Ngân hàng mở cửa từ 8 giờ sáng đến 4 giờ chiều.' },
      ],
      patterns: [
        {
          en: 'I will stay here until [5 p.m.], but please finish it by [4:30].',
          vi: 'Tôi sẽ ở đây cho đến [5 giờ], nhưng vui lòng hoàn thành trước [4:30] nhé.',
        },
        {
          en: 'During the [lunch break], I stepped out for [twenty minutes].',
          vi: 'Trong giờ [nghỉ trưa], tôi ra ngoài khoảng [hai mươi phút].',
        },
      ],
      pronunciation: [
        {
          sound: 'during /ˈdʊr.ɪŋ/ · until /ənˈtɪl/',
          ipa: '/ˈdʊr.ɪŋ · ənˈtɪl/',
          tip: { vi: 'Until nhấn âm 2 TIL: ần-TILL, không đọc là ăn-tiu.', en: 'Stress TIL in un-TIL, with a clear /l/ at the end.' },
          example: 'during · until · by Friday',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hi Ben, what does our schedule look like this afternoon?' },
        { speaker: 'B', text: 'We have a client call from two to three p.m.' },
        { speaker: 'A', text: 'Got it. Should I keep my phone silent during the call?' },
        { speaker: 'B', text: 'Yes, please. Also, can you email me the slides by one thirty?' },
        { speaker: 'A', text: 'Sure, I will stay at my desk until five if you need anything else.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi phân biệt during/by/until.', en: 'Listen and answer the 3 comprehension questions.' },
        { vi: 'Đặt 2 câu phân biệt "until" và "by" cho công việc của bạn.', en: 'Make 2 sentences contrasting "until" and "by".' },
      ],
      voicePromptEn: 'I will stay at the office until 6 p.m., and I will send the file by 4 p.m.',
      voicePromptVi: 'Tôi sẽ ở văn phòng cho đến 6 giờ chiều và sẽ gửi tệp trước 4 giờ chiều.',
      nextDayTeaser: { vi: 'Ngày 3: Nói về thay đổi lịch: "postpone", "move up", "running late"!', en: 'Day 3: Schedule changes: postpone, move up, running late!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe kỹ mốc thời gian và chọn đáp án đúng.', en: 'Listen carefully to the time markers and choose the right answer.' },
        items: [
          {
            id: 'w38d2-q1',
            question: { vi: 'Cuộc gọi với khách hàng kéo dài bao lâu?', en: 'How long is the client call?' },
            options: ['From 1:30 to 2:00 p.m.', 'From 2:00 to 3:00 p.m.', 'Until 5:00 p.m.'],
            correctIndex: 1,
            explanation: { vi: 'Ben nói: "We have a client call from two to three p.m."', en: 'From 2:00 to 3:00 p.m.' },
          },
          {
            id: 'w38d2-q2',
            question: { vi: 'Hạn chót gửi slide là mấy giờ?', en: 'What is the deadline to email the slides?' },
            options: ['By 1:30 p.m.', 'By 2:00 p.m.', 'By 5:00 p.m.'],
            correctIndex: 0,
            explanation: { vi: 'Ben hỏi: "can you email me the slides by one thirty?"', en: 'By 1:30 p.m.' },
          },
          {
            id: 'w38d2-q3',
            question: { vi: 'Người A sẽ ngồi ở bàn làm việc đến mấy giờ?', en: 'How long will Speaker A stay at their desk?' },
            options: ['Until 3:00 p.m.', 'For 20 minutes', 'Until 5:00 p.m.'],
            correctIndex: 2,
            explanation: { vi: 'Người A nói: "I will stay at my desk until five."', en: 'Until 5:00 p.m.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'schedule-changes-deadlines',
      title: { vi: 'Thay đổi lịch & Báo trễ lịch sự', en: 'Schedule Changes & Polite Updates' },
      subtitle: { vi: 'postpone, move up, running late, tight schedule, free up', en: 'Handle delays and rescheduling like a pro' },
      goal: {
        vi: 'Thông báo dời lịch, đẩy sớm lịch hoặc báo đến muộn một cách chuyên nghiệp.',
        en: 'Announce delays, postponements, or earlier slots professionally.',
      },
      intro: {
        vi: 'Lịch trình luôn có lúc thay đổi! Học ngay các cụm từ công sở và đời sống cực hay dùng như "running behind" hay "move the meeting up".',
        en: 'Schedules change all the time! Learn practical phrases like "running behind" and "move the meeting up".',
      },
      vocab: [
        { en: 'postpone', ipa: '/poʊstˈpoʊn/', vi: 'hoãn lại (sang giờ/ngày sau)', example: 'We had to postpone the trip until next month.', exampleVi: 'Chúng tôi phải hoãn chuyến đi sang tháng sau.' },
        { en: 'move up', ipa: '/muːv ʌp/', vi: 'đẩy lịch lên sớm hơn', example: 'Can we move the meeting up to 2 p.m.?', exampleVi: 'Mình đẩy cuộc họp lên 2 giờ chiều được không?' },
        { en: 'running late', ipa: '/ˈrʌn.ɪŋ leɪt/', vi: 'đang bị trễ giờ', example: 'Sorry, I am running ten minutes late.', exampleVi: 'Xin lỗi, tôi đang bị trễ 10 phút.' },
        { en: 'tight schedule', ipa: '/taɪt ˈskedʒ.uːl/', vi: 'lịch trình kín mít / gấp', example: 'I have a tight schedule on Thursdays.', exampleVi: 'Thứ Năm lịch của tôi kín mít.' },
        { en: 'free up', ipa: '/friː ʌp/', vi: 'trống lịch ra', example: 'My afternoon just freed up!', exampleVi: 'Buổi chiều của tôi vừa trống lịch rồi!' },
      ],
      patterns: [
        {
          en: 'Sorry, I am running [15 minutes] late due to [traffic].',
          vi: 'Xin lỗi, tôi đang bị trễ [15 phút] vì [kẹt xe].',
        },
        {
          en: 'Since my [3 p.m.] freed up, could we move our call up to [3:00]?',
          vi: 'Vì lịch lúc [3 giờ chiều] vừa trống, mình đẩy cuộc gọi lên [3 giờ] được không?',
        },
      ],
      pronunciation: [
        {
          sound: 'postpone /poʊstˈpoʊn/',
          ipa: '/poʊstˈpoʊn/',
          tip: { vi: 'Nhấn âm 2 PONE: pôust-PÔUN, bật nhẹ /t/ hoặc nối mượt.', en: 'Stress PONE: pohst-POHN.' },
          example: 'postpone · move up · tight schedule',
        },
      ],
      audioLines: [
        'Hi team, I have a quick update on tomorrow’s schedule.',
        'Our morning workshop is postponed until Friday at ten a.m.',
        'That means my afternoon just freed up!',
        'If anyone is available, we can move our project review up to two p.m.',
        'Also, please let me know in advance if you are running late.',
      ],
      missionSteps: [
        { vi: 'Nghe thông báo đổi lịch và làm bài kiểm tra.', en: 'Listen to the schedule update and complete the quiz.' },
        { vi: 'Thu âm câu báo trễ 10 phút và xin đẩy lịch.', en: 'Record a 10-minute delay update.' },
      ],
      voicePromptEn: 'Sorry, I am running ten minutes late. Could we postpone our call until 3:30?',
      voicePromptVi: 'Xin lỗi, tôi đang bị trễ 10 phút. Mình hoãn cuộc gọi đến 3:30 được không?',
      nextDayTeaser: { vi: 'Ngày 4: Lên kế hoạch cuối tuần với "before", "after", "by the time"!', en: 'Day 4: Planning with before, after & by the time!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe thông báo và chọn đáp án đúng.', en: 'Listen to the announcement and pick the right answer.' },
        items: [
          {
            id: 'w38d3-q1',
            question: { vi: 'Buổi workshop buổi sáng được dời sang khi nào?', en: 'When is the morning workshop postponed until?' },
            options: ['Friday at 10 a.m.', 'Tomorrow at 2 p.m.', 'Monday at 9 a.m.'],
            correctIndex: 0,
            explanation: { vi: 'Audio nói: "Our morning workshop is postponed until Friday at ten a.m."', en: 'Friday at 10 a.m.' },
          },
          {
            id: 'w38d3-q2',
            question: { vi: 'Người nói đề nghị đẩy buổi review dự án lên mấy giờ?', en: 'What time does the speaker suggest moving the project review up to?' },
            options: ['10:00 a.m.', '2:00 p.m.', '4:00 p.m.'],
            correctIndex: 1,
            explanation: { vi: 'Audio nói: "we can move our project review up to two p.m."', en: '2:00 p.m.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'before-after-calendar-planning',
      title: { vi: 'Sắp xếp lịch hẹn: Before, After & By the time', en: 'Calendar Planning: Before, After & By the Time' },
      subtitle: { vi: 'available slot, double-booked, fit someone in, confirm', en: 'Coordinate shared calendars smoothly' },
      goal: {
        vi: 'Kiểm tra lịch trống và sắp xếp cuộc hẹn sao cho không bị trùng lịch.',
        en: 'Check open slots and coordinate schedules without double-booking.',
      },
      intro: {
        vi: 'Khi hai người cùng bận, bạn cần biết cách nói "tôi bị trùng lịch" ("double-booked") hoặc "tôi có thể xếp chen vào lúc..." ("fit you in").',
        en: 'When both calendars are busy, use phrases like "double-booked" and "fit you in" to coordinate smoothly.',
      },
      vocab: [
        { en: 'available slot', ipa: '/əˈveɪ.lə.bəl slɑːt/', vi: 'khung giờ còn trống', example: 'My next available slot is at 4 p.m.', exampleVi: 'Khung giờ trống tiếp theo của tôi là 4 giờ chiều.' },
        { en: 'double-booked', ipa: '/ˌdʌb.əlˈbʊkt/', vi: 'bị trùng hai lịch cùng lúc', example: 'Oops, I am double-booked on Thursday morning.', exampleVi: 'Ôi, tôi bị trùng lịch vào sáng thứ Năm rồi.' },
        { en: 'fit someone in', ipa: '/fɪt ˈsʌm.wʌn ɪn/', vi: 'sắp xếp chen lịch cho ai đó', example: 'I can fit you in right after lunch.', exampleVi: 'Tôi có thể xếp lịch cho bạn ngay sau bữa trưa.' },
        { en: 'beforehand', ipa: '/bɪˈfɔːr.hænd/', vi: 'trước đó, chuẩn bị trước', example: 'I will send the agenda beforehand.', exampleVi: 'Tôi sẽ gửi chương trình họp trước đó.' },
        { en: 'reschedule for', ipa: '/ˌriːˈskedʒ.uːl fɔːr/', vi: 'dời lịch sang (ngày/giờ mới)', example: 'Let us reschedule for next Monday.', exampleVi: 'Hãy dời lịch sang thứ Hai tuần tới nhé.' },
      ],
      patterns: [
        {
          en: 'I am double-booked [in the morning], so can I fit you in [after 2 p.m.]?',
          vi: 'Tôi bị trùng lịch [buổi sáng], nên tôi xếp bạn vào [sau 2 giờ chiều] được không?',
        },
        {
          en: 'Before [we meet], I will send the details; after [the call], we can confirm.',
          vi: 'Trước khi [gặp], tôi sẽ gửi chi tiết; sau [cuộc gọi], mình sẽ chốt lại.',
        },
      ],
      pronunciation: [
        {
          sound: 'beforehand /bɪˈfɔːr.hænd/',
          ipa: '/bɪˈfɔːr.hænd/',
          tip: { vi: 'Nhấn âm 2 FOR: bi-FOR-hænd.', en: 'Stress FOR: bih-FOR-hand.' },
          example: 'beforehand · double-booked · available slot',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hey Daniel, do you have an available slot this Wednesday?' },
        { speaker: 'B', text: 'Let me check my calendar… I am double-booked until noon.' },
        { speaker: 'A', text: 'No problem. How about in the afternoon?' },
        { speaker: 'B', text: 'I can fit you in at three thirty for thirty minutes.' },
        { speaker: 'A', text: 'Three thirty works! I will send you the notes beforehand.' },
        { speaker: 'B', text: 'Perfect, see you on Wednesday at three thirty.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại chốt lịch và làm bài kiểm tra.', en: 'Listen to the calendar chat and complete the quiz.' },
        { vi: 'Thu âm câu đề nghị xếp lịch trống vào buổi chiều.', en: 'Record yourself offering an afternoon slot.' },
      ],
      voicePromptEn: 'I am double-booked until noon, but I can fit you in at 3:30 p.m.',
      voicePromptVi: 'Tôi bị trùng lịch đến trưa, nhưng tôi có thể xếp bạn vào lúc 3:30 chiều.',
      nextDayTeaser: { vi: 'Ngày 5: Nói liền mạch 1 phút mô tả lịch trình tuần của bạn!', en: 'Day 5: 1-minute talk about your weekly schedule!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn thông tin đúng.', en: 'Listen and choose the correct information.' },
        items: [
          {
            id: 'w38d4-q1',
            question: { vi: 'Tại sao Daniel không rảnh buổi sáng thứ Tư?', en: 'Why is Daniel unavailable on Wednesday morning?' },
            options: ['He is on vacation', 'He is double-booked until noon', 'He is running late'],
            correctIndex: 1,
            explanation: { vi: 'Daniel nói: "I am double-booked until noon."', en: 'He is double-booked until noon.' },
          },
          {
            id: 'w38d4-q2',
            question: { vi: 'Hai người chốt gặp lúc mấy giờ và trong bao lâu?', en: 'What time and how long is the confirmed meeting?' },
            options: ['3:30 p.m. for 30 minutes', '2:00 p.m. for an hour', '4:00 p.m. for 15 minutes'],
            correctIndex: 0,
            explanation: { vi: 'Daniel nói: "I can fit you in at three thirty for thirty minutes."', en: 'At 3:30 p.m. for 30 minutes.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'week38-monologue-review',
      title: { vi: 'Tổng hợp & Nói 1 phút về Lịch trình Tuần', en: 'Review & 1-Minute Weekly Schedule Talk' },
      subtitle: { vi: 'Ghép chuẩn in / on / at / during / until / by', en: 'Combine time prepositions smoothly in speech' },
      goal: {
        vi: 'Trình bày trọn vẹn lịch trình một ngày hoặc một tuần bận rộn trong 60 giây.',
        en: 'Present a full day or week schedule smoothly in 60 seconds.',
      },
      intro: {
        vi: 'Hãy nghe bài mẫu sử dụng đủ bộ giới từ thời gian (at, on, in, from...to, during, until, by), sau đó tự kể lịch trình của bạn.',
        en: 'Listen to the model using all key time prepositions, then present your own schedule.',
      },
      vocab: [
        { en: 'packed', ipa: '/pækt/', vi: 'dày đặc, bận rộn (lịch)', example: 'My Tuesday is completely packed.', exampleVi: 'Thứ Ba của tôi kín lịch luôn.' },
        { en: 'wrap up', ipa: '/ræp ʌp/', vi: 'hoàn tất, khép lại (công việc)', example: 'I usually wrap up work by 6 p.m.', exampleVi: 'Tôi thường hoàn tất công việc trước 6 giờ tối.' },
      ],
      patterns: [
        {
          en: 'On [Mondays], my day starts at [8 a.m.]. From [9 to 12], I... By [5 p.m.], I wrap up.',
          vi: 'Vào [thứ Hai], ngày của tôi bắt đầu lúc [8 giờ]. Từ [9 đến 12 giờ], tôi... Trước [5 giờ chiều], tôi xong việc.',
        },
      ],
      pronunciation: [
        {
          sound: 'wrap up /ræp ʌp/ · from nine to five',
          ipa: '/ræp ʌp · frʌm naɪn tə faɪv/',
          tip: { vi: 'Chữ "to" trong cụm "from 9 to 5" đọc nhẹ là /tə/: "nayn-tə-faiv".', en: 'Reduce "to" to /tə/ in "from nine to five".' },
          example: 'wrap up · from nine to five · by six',
        },
      ],
      audioLines: [
        'This week, my schedule is pretty packed, especially on Tuesdays and Thursdays.',
        'I start work at eight thirty in the morning and check messages beforehand.',
        'From ten to eleven thirty, I have a team meeting, and I mute my phone during the call.',
        'I try to finish my main tasks by four p.m. so I do not have to stay until seven.',
        'On the weekend, I keep my calendar open so I can rest at night.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu và chú ý các từ in / on / at / during / until / by.', en: 'Listen and notice every time preposition.' },
        { vi: 'Nói 1 phút về lịch trình tuần này của bạn.', en: 'Record a 1-minute talk about your schedule this week.' },
      ],
      voicePromptEn: 'I start at 8:30 in the morning, finish key tasks by 4 p.m., and wrap up before 6.',
      voicePromptVi: 'Tôi bắt đầu lúc 8:30 sáng, xong việc chính trước 4 giờ chiều và kết thúc trước 6 giờ.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill chọn đúng in/on/at/by/until trong 4 giây!', en: 'Day 6: Speed Drill on time prepositions!' },
    },
    {
      dayNumber: 6,
      slug: 'week38-speed-drill',
      title: { vi: 'Phản xạ nhanh: Giới từ Thời gian & Lịch trình', en: 'Speed Drill: Time Prepositions' },
      subtitle: { vi: 'Bật chuẩn at / on / in / by / until trong 4 giây', en: 'Nail at / on / in / by / until in 4 seconds' },
      goal: {
        vi: 'Không còn khựng lại để nghĩ xem dùng "in", "on" hay "at".',
        en: 'Stop hesitating between in, on, at, by, and until.',
      },
      intro: {
        vi: 'Trả lời nhanh 5 câu hỏi lịch trình bên dưới. Nhớ phân biệt "until" (kéo dài tới lúc) và "by" (xong trước lúc).',
        en: 'Answer the 5 schedule prompts fast. Watch the difference between "until" and "by".',
      },
      vocab: [
        { en: 'by Friday', ipa: '/baɪ ˈfraɪ.deɪ/', vi: 'muộn nhất là thứ Sáu', example: 'Send it by Friday.', exampleVi: 'Gửi trước thứ Sáu nhé.' },
      ],
      patterns: [
        {
          en: 'It is at [time] on [day] in [month].',
          vi: 'Nó diễn ra lúc [giờ] vào [thứ/ngày] trong [tháng].',
        },
      ],
      pronunciation: [
        {
          sound: 'at noon · on Monday · in May',
          ipa: '/æt nuːn · ɑːn ˈmʌn.deɪ · ɪn meɪ/',
          tip: { vi: 'Đọc lướt nhẹ giới từ, nhấn vào từ chỉ thời gian phía sau.', en: 'Keep prepositions light and stress the time word.' },
          example: 'at noon · on Monday · in May',
        },
      ],
      audioLines: [
        'When is the deadline? Please send it by Friday at 5 p.m.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng giới từ.', en: 'Complete all 5 Speed Drill prompts with accurate prepositions.' },
      ],
      voicePromptEn: 'The meeting is at 10 a.m. on Wednesday, and I will finish the report by Friday.',
      voicePromptVi: 'Cuộc họp lúc 10 giờ sáng thứ Tư, và tôi sẽ hoàn thành báo cáo trước thứ Sáu.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai sắp xếp lại lịch họp với sếp/đồng nghiệp!', en: 'Day 7: Role-play coordinating a busy schedule!' },
      speedDrill: [
        {
          id: 'w38-sd1',
          questionEn: 'What time do you usually start and finish work?',
          questionVi: 'Bạn thường bắt đầu và kết thúc công việc lúc mấy giờ?',
          responseSeconds: 4,
          modelAnswerEn: 'I usually work from 9 a.m. to 6 p.m. on weekdays.',
          hintVi: 'Dùng "from ... to ..." và "on weekdays".',
        },
        {
          id: 'w38-sd2',
          questionEn: 'When is your next dentist or doctor appointment?',
          questionVi: 'Lịch hẹn bác sĩ/nha sĩ tiếp theo của bạn vào lúc nào?',
          responseSeconds: 5,
          modelAnswerEn: 'My appointment is on Thursday at 2:30 p.m.',
          hintVi: 'Dùng "on + thứ" và "at + giờ".',
        },
        {
          id: 'w38-sd3',
          questionEn: 'When do you need to finish your main task today?',
          questionVi: 'Hôm nay hạn chót bạn phải xong việc chính là mấy giờ?',
          responseSeconds: 4,
          modelAnswerEn: 'I need to finish my main task by 5 p.m.',
          hintVi: 'Hạn chót dùng "by + giờ".',
        },
        {
          id: 'w38-sd4',
          questionEn: 'How long will you stay at the office or library today?',
          questionVi: 'Hôm nay bạn sẽ ở lại văn phòng hoặc thư viện đến mấy giờ?',
          responseSeconds: 4,
          modelAnswerEn: 'I will stay until 6:30 p.m.',
          hintVi: 'Ở lại liên tục đến lúc nào dùng "until".',
        },
        {
          id: 'w38-sd5',
          questionEn: 'What do you never do during a meeting?',
          questionVi: 'Bạn không bao giờ làm gì trong suốt cuộc họp?',
          responseSeconds: 4,
          modelAnswerEn: 'I never check social media during a meeting.',
          hintVi: 'Dùng "during + danh từ".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week38-roleplay',
      title: { vi: 'Nhập vai: Sắp xếp & Dời lịch họp cùng Đồng nghiệp', en: 'Role-Play: Coordinating a Busy Schedule' },
      subtitle: { vi: 'Hội thoại 8 lượt xử lý trùng lịch & chốt hạn chót', en: '8-turn schedule coordination with Alex' },
      goal: {
        vi: 'Thỏa thuận lại giờ họp khi bị trùng lịch và thống nhất hạn chót gửi tài liệu.',
        en: 'Resolve a double-booked slot and agree on a clear deadline.',
      },
      intro: {
        vi: 'Đồng nghiệp Alex muốn hẹn họp gấp nhưng lịch bạn đang kín. Hãy thương lượng khung giờ trống và báo hạn chót gửi slide nhé!',
        en: 'Coworker Alex wants to meet, but your calendar is packed. Negotiate an open slot and confirm the deadline.',
      },
      vocab: [
        { en: 'lock it in', ipa: '/lɑːk ɪt ɪn/', vi: 'chốt lịch luôn', example: 'Let us lock it in for Thursday at 3.', exampleVi: 'Chốt lịch vào thứ Năm lúc 3 giờ nhé.' },
      ],
      patterns: [
        {
          en: 'I am double-booked at [10], so could we move it to [3:30]?',
          vi: 'Tôi bị trùng lịch lúc [10 giờ], mình dời sang [3:30] được không?',
        },
      ],
      pronunciation: [
        {
          sound: 'lock it in /lɑːk ɪt ɪn/',
          ipa: '/lɑːk ɪt ɪn/',
          tip: { vi: 'Nối mượt "lo-ki-tin".', en: 'Link smoothly: "lah-kih-tin".' },
          example: 'lock it in · double-booked · beforehand',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hi! Are you free at ten a.m. tomorrow for a quick project sync?' },
        { speaker: 'B', text: 'Sorry Alex, I am double-booked until noon. Can we do three p.m. instead?' },
        { speaker: 'A', text: 'Three p.m. works! Should I send the slides beforehand?' },
        { speaker: 'B', text: 'Yes, please send them by two p.m. so I can review them.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Alex và tự đánh giá.', en: 'Complete the 8-turn role-play with Alex and self-rate.' },
      ],
      voicePromptEn: 'I am double-booked until noon, so let us lock it in for 3 p.m. Please send the file by 2 p.m.',
      voicePromptVi: 'Tôi bị trùng lịch đến trưa, nên mình chốt 3 giờ chiều nhé. Vui lòng gửi tệp trước 2 giờ chiều.',
      nextDayTeaser: { vi: 'Tuần 39: Mua sắm quần áo, chọn size & đổi trả hàng!', en: 'Week 39: Shopping for Clothes & Sizes!' },
      rolePlay: {
        scenario: { vi: 'Thỏa thuận đổi giờ họp và chốt hạn gửi tài liệu với đồng nghiệp Alex.', en: 'Rescheduling a meeting and setting a deadline with coworker Alex.' },
        partnerName: 'Alex',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Hey! Do you have time to meet tomorrow morning at 10 a.m.?', vi: 'Chào bạn! Sáng mai lúc 10 giờ bạn có rảnh họp một chút không?' },
          { speaker: 'learner', en: 'Sorry Alex, I have a tight schedule in the morning and I am double-booked until noon.', vi: 'Xin lỗi Alex, sáng mai lịch mình kín mít và bị trùng lịch đến trưa mất rồi.', hint: { vi: 'Dùng "tight schedule" hoặc "double-booked".', en: 'Use "tight schedule" or "double-booked".' } },
          { speaker: 'partner', en: 'No worries! What is your next available slot in the afternoon?', vi: 'Không sao! Buổi chiều bạn còn khung giờ trống nào không?' },
          { speaker: 'learner', en: 'I can fit you in at 3:30 p.m. We can talk from 3:30 to 4:00.', vi: 'Mình có thể xếp bạn vào 3:30 chiều. Mình nói chuyện từ 3:30 đến 4:00 nhé.', hint: { vi: 'Dùng "fit you in at..." và "from ... to ...".', en: 'Use "fit you in at..." and "from ... to ...".' } },
          { speaker: 'partner', en: '3:30 works for me. Do you need the report beforehand?', vi: '3:30 ổn với mình. Bạn có cần xem báo cáo trước đó không?' },
          { speaker: 'learner', en: 'Yes, please email it to me by 2 p.m. so I can read it before the call.', vi: 'Có, bạn gửi email cho mình trước 2 giờ chiều để mình đọc trước cuộc gọi nhé.', hint: { vi: 'Dùng "by + giờ" cho hạn chót.', en: 'Use "by + time" for the deadline.' } },
          { speaker: 'partner', en: 'Got it! Also, will you still be in the office until 6 p.m. tomorrow?', vi: 'Rõ rồi! À ngày mai bạn vẫn ở văn phòng đến 6 giờ chiều chứ?' },
          { speaker: 'learner', en: 'Yes, I will be here until 6 p.m. Let us lock it in for 3:30!', vi: 'Ừ, mình ở đây đến 6 giờ chiều. Vậy chốt lịch 3:30 nhé!', hint: { vi: 'Dùng "until 6 p.m." và "lock it in".', en: 'Use "until 6 p.m." and "lock it in".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w38-c1', label: { vi: 'Dùng chuẩn at / on / in / from...to', en: 'Accurate at / on / in / from...to' }, description: { vi: 'Không nhầm giới từ chỉ giờ và ngày.', en: 'Accurate time and day prepositions.' }, maxPoints: 5 },
        { id: 'w38-c2', label: { vi: 'Phân biệt rõ "by" (hạn chót) và "until" (kéo dài)', en: 'Distinguished "by" and "until"' }, description: { vi: 'Dùng đúng ngữ cảnh hẹn tài liệu và thời gian ở lại.', en: 'Used correctly for deadlines vs. duration.' }, maxPoints: 5 },
        { id: 'w38-c3', label: { vi: 'Dùng từ vựng lịch trình tự nhiên (double-booked, fit in)', en: 'Natural scheduling phrases' }, description: { vi: 'Xử lý trùng lịch lịch sự, rõ ràng.', en: 'Handled conflicts politely and clearly.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_39 = buildWeekLessons({
  weekNumber: 39,
  level: 'Level A1→A2',
  weekTitleVi: 'Mua sắm quần áo & Kích cỡ',
  weekTitleEn: 'Shopping for Clothes & Sizes',
  days: [
    {
      dayNumber: 1,
      slug: 'trying-on-clothes-sizes',
      title: { vi: 'Thử đồ & Hỏi kích cỡ (Try on & Sizes)', en: 'Trying On Clothes & Asking for Sizes' },
      subtitle: { vi: 'fitting room, try on, medium, loose, tight, just looking', en: 'Shop comfortably in any clothing store' },
      goal: {
        vi: 'Xin thử đồ, hỏi size lớn hơn/nhỏ hơn và từ chối lịch sự khi chỉ xem hàng.',
        en: 'Ask to try items on, request another size, and browse politely.',
      },
      intro: {
        vi: 'Đi mua quần áo ở nước ngoài không hề khó! Chỉ cần nắm bộ câu hỏi size, phòng thử đồ ("fitting room") và cách nhận xét độ vừa vặn.',
        en: 'Shopping abroad is easy once you know how to ask for the fitting room, different sizes, and describe the fit.',
      },
      vocab: [
        { en: 'fitting room', ipa: '/ˈfɪt.ɪŋ ruːm/', vi: 'phòng thử đồ', example: 'Excuse me, where is the fitting room?', exampleVi: 'Xin lỗi, phòng thử đồ ở đâu ạ?' },
        { en: 'try on', ipa: '/traɪ ɑːn/', vi: 'mặc thử, đi thử', example: 'Can I try this jacket on?', exampleVi: 'Tôi mặc thử chiếc áo khoác này được không?' },
        { en: 'too tight', ipa: '/tuː taɪt/', vi: 'quá chật', example: 'These jeans are a bit too tight.', exampleVi: 'Chiếc quần jeans này hơi chật một chút.' },
        { en: 'too loose', ipa: '/tuː luːs/', vi: 'quá rộng', example: 'The sleeves are too loose on me.', exampleVi: 'Phần tay áo hơi rộng so với tôi.' },
        { en: 'a size up / down', ipa: '/ə saɪz ʌp · daʊn/', vi: 'tăng / giảm một cỡ', example: 'Do you have this in a size up?', exampleVi: 'Bạn có mẫu này cỡ lớn hơn một size không?' },
        { en: 'just looking', ipa: '/dʒʌst ˈlʊk.ɪŋ/', vi: 'chỉ đang xem thôi', example: "I'm just looking, thank you.", exampleVi: 'Tôi chỉ đang xem thôi, cảm ơn bạn.' },
      ],
      patterns: [
        {
          en: 'Do you have this [shirt] in a [medium / size up]?',
          vi: 'Bạn có chiếc [áo sơ mi] này cỡ [M / lớn hơn một size] không?',
        },
        {
          en: 'It is a little too [tight / loose]. Could I try a [smaller / larger] size?',
          vi: 'Nó hơi [chật / rộng] một chút. Tôi thử cỡ [nhỏ hơn / lớn hơn] được không?',
        },
      ],
      pronunciation: [
        {
          sound: 'loose /luːs/ vs. lose /luːz/',
          ipa: '/luːs · luːz/',
          tip: { vi: '"Loose" (rộng) kết thúc bằng âm /s/ gió nhẹ; "lose" (mất) kết thúc bằng /z/ rung cổ.', en: '"Loose" ends with voiceless /s/; "lose" ends with voiced /z/.' },
          example: 'too loose · too tight · fitting room',
        },
      ],
      audioLines: [
        'Hi there! Can I help you find anything today?',
        'No thanks, I am just looking right now.',
        'Actually, I really like this linen shirt. Where is the fitting room?',
        'It is right over there on the left. How does it fit?',
        'The shoulders are a bit too tight. Do you have this in a size up?',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu trong cửa hàng quần áo.', en: 'Listen to the 5 store phrases.' },
        { vi: 'Thu âm câu hỏi phòng thử đồ và xin đổi size lớn hơn.', en: 'Record yourself asking for the fitting room and a size up.' },
      ],
      voicePromptEn: 'Excuse me, where is the fitting room? This shirt is a bit too tight—do you have a size up?',
      voicePromptVi: 'Xin lỗi, phòng thử đồ ở đâu ạ? Chiếc áo này hơi chật, bạn có size lớn hơn một cỡ không?',
      nextDayTeaser: { vi: 'Ngày 2: Nghe hội thoại khen đồ, chọn màu & chất liệu!', en: 'Day 2: Listening to colors, materials & fit feedback!' },
    },
    {
      dayNumber: 2,
      slug: 'colors-materials-fit',
      title: { vi: 'Chất liệu, Màu sắc & Độ vừa vặn', en: 'Materials, Colors & How It Fits' },
      subtitle: { vi: 'cotton, casual, formal, fits great, matches', en: 'Describe style, fabric, and match' },
      goal: {
        vi: 'Nghe hiểu nhân viên tư vấn về chất liệu, màu sắc khác và cách phối đồ.',
        en: 'Understand store staff talking about fabrics, other colors, and styling.',
      },
      intro: {
        vi: 'Không chỉ hỏi size, bạn sẽ nghe xem đồ đó mặc có hợp dáng ("look great on you"), chất vải gì ("cotton", "wool") và có màu khác không.',
        en: 'Go beyond sizes: understand fabric names, color options, and compliments on fit.',
      },
      vocab: [
        { en: 'fit great', ipa: '/fɪt ɡreɪt/', vi: 'vừa vặn tuyệt vời', example: 'That blazer fits you great!', exampleVi: 'Chiếc áo blazer đó vừa với bạn lắm!' },
        { en: 'cotton', ipa: '/ˈkɑː.tən/', vi: 'vải cotton (bông)', example: 'Is this sweater 100% cotton?', exampleVi: 'Áo len này có phải 100% cotton không?' },
        { en: 'casual', ipa: '/ˈkæʒ.u.əl/', vi: 'thoải mái, đời thường', example: 'I need something casual for the weekend.', exampleVi: 'Tôi cần đồ mặc thoải mái cho cuối tuần.' },
        { en: 'in stock', ipa: '/ɪn stɑːk/', vi: 'còn hàng', example: 'We have the navy blue one in stock.', exampleVi: 'Chúng tôi còn hàng màu xanh navy.' },
        { en: 'out of stock', ipa: '/aʊt əv stɑːk/', vi: 'hết hàng', example: 'Sorry, the black one is out of stock.', exampleVi: 'Xin lỗi, màu đen đã hết hàng rồi.' },
      ],
      patterns: [
        {
          en: 'Does this come in [navy blue / another color]?',
          vi: 'Mẫu này có màu [xanh navy / màu khác] không?',
        },
        {
          en: 'It fits [great], and it goes well with [dark jeans].',
          vi: 'Nó vừa [rất đẹp], và phối hợp với [quần jeans tối màu].',
        },
      ],
      pronunciation: [
        {
          sound: 'casual /ˈkæʒ.u.əl/',
          ipa: '/ˈkæʒ.u.əl/',
          tip: { vi: 'Âm giữa là /ʒ/ giống "usually": KÉ-zhoo-ồ.', en: 'Use /ʒ/ in the middle: KAZH-oo-uhl.' },
          example: 'casual · cotton · out of stock',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'How did the medium jacket work out for you?' },
        { speaker: 'B', text: 'It fits great! Is it made of cotton or wool?' },
        { speaker: 'A', text: 'It is a soft cotton blend, very comfortable for casual wear.' },
        { speaker: 'B', text: 'Nice! Does it come in dark green?' },
        { speaker: 'A', text: 'Let me check… Dark green is out of stock in medium, but we have navy blue in stock.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi kiểm tra.', en: 'Listen and answer the 3 comprehension questions.' },
        { vi: 'Nói 2 câu hỏi màu sắc khác và chất liệu vải.', en: 'Ask about another color and fabric.' },
      ],
      voicePromptEn: 'This jacket fits great! Does it come in navy blue, and is it made of cotton?',
      voicePromptVi: 'Áo khoác này vừa lắm! Mẫu này có màu xanh navy không, và có phải vải cotton không?',
      nextDayTeaser: { vi: 'Ngày 3: Săn giảm giá, hỏi giá & thanh toán ("on sale", "receipt")!', en: 'Day 3: Discounts, prices & checkout!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại tại quầy thử đồ và chọn đáp án đúng.', en: 'Listen to the fitting room dialogue and choose the right answer.' },
        items: [
          {
            id: 'w39d2-q1',
            question: { vi: 'Chiếc áo khoác cỡ M làm từ chất liệu gì?', en: 'What is the medium jacket made of?' },
            options: ['100% wool', 'A soft cotton blend', 'Linen'],
            correctIndex: 1,
            explanation: { vi: 'Nhân viên nói: "It is a soft cotton blend, very comfortable for casual wear."', en: 'A soft cotton blend.' },
          },
          {
            id: 'w39d2-q2',
            question: { vi: 'Màu nào đang hết hàng ở cỡ M?', en: 'Which color is out of stock in medium?' },
            options: ['Navy blue', 'Black', 'Dark green'],
            correctIndex: 2,
            explanation: { vi: 'Nhân viên nói: "Dark green is out of stock in medium."', en: 'Dark green is out of stock.' },
          },
          {
            id: 'w39d2-q3',
            question: { vi: 'Màu nào còn hàng?', en: 'Which color is in stock?' },
            options: ['Navy blue', 'Dark green', 'White'],
            correctIndex: 0,
            explanation: { vi: 'Nhân viên nói: "we have navy blue in stock."', en: 'Navy blue is in stock.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'discounts-checkout-returns',
      title: { vi: 'Giảm giá, Thanh toán & Chính sách Đổi trả', en: 'Discounts, Checkout & Return Policies' },
      subtitle: { vi: 'on sale, 20% off, receipt, exchange, refund', en: 'Ask about deals and return rules clearly' },
      goal: {
        vi: 'Hỏi giá sau giảm, giữ hóa đơn và hỏi rõ điều kiện đổi trả hàng.',
        en: 'Ask about discounts, receipts, and exchange or refund policies.',
      },
      intro: {
        vi: 'Mua đồ lỡ về nhà không vừa thì sao? Luôn hỏi trước câu "What is your return policy?" và giữ lại hóa đơn ("receipt") nhé.',
        en: 'Always check the return policy before paying and keep your receipt just in case!',
      },
      vocab: [
        { en: 'on sale', ipa: '/ɑːn seɪl/', vi: 'đang giảm giá', example: 'Are these sneakers on sale?', exampleVi: 'Đôi giày thể thao này có đang giảm giá không?' },
        { en: '20% off', ipa: '/ˈtwen.ti pɚˈsent ɑːf/', vi: 'giảm 20%', example: 'Everything on this rack is 20% off.', exampleVi: 'Tất cả đồ trên giá này đều giảm 20%.' },
        { en: 'receipt', ipa: '/rɪˈsiːt/', vi: 'hóa đơn mua hàng', example: 'Keep your receipt for 14 days.', exampleVi: 'Hãy giữ hóa đơn trong 14 ngày.' },
        { en: 'exchange', ipa: '/ɪksˈtʃeɪndʒ/', vi: 'đổi (sang size/mẫu khác)', example: 'Can I exchange this if it does not fit?', exampleVi: 'Nếu không vừa tôi có thể đổi lại được không?' },
        { en: 'refund', ipa: '/ˈriː.fʌnd/', vi: 'hoàn tiền', example: 'We offer a full refund within 7 days.', exampleVi: 'Chúng tôi hoàn tiền 100% trong vòng 7 ngày.' },
      ],
      patterns: [
        {
          en: 'Is this item [on sale], or is it [full price]?',
          vi: 'Món này đang [giảm giá] hay vẫn [nguyên giá] ạ?',
        },
        {
          en: 'If it does not fit, can I [exchange it] or get a [refund]?',
          vi: 'Nếu không vừa, tôi có thể [đổi hàng] hay được [hoàn tiền] không?',
        },
      ],
      pronunciation: [
        {
          sound: 'receipt /rɪˈsiːt/',
          ipa: '/rɪˈsiːt/',
          tip: { vi: 'Chữ "p" hoàn toàn CÂM! Đọc là ri-SÍT.', en: 'The "p" is completely silent: rih-SEET.' },
          example: 'receipt · exchange · refund',
        },
      ],
      audioLines: [
        'Excuse me, is this sweater on sale today?',
        'Yes! All winter sweaters are thirty percent off at the register.',
        'Awesome, I will take it. What is your return policy?',
        'You can exchange it or get a full refund within fourteen days.',
        'Just make sure you keep the receipt and leave the tags on.',
      ],
      missionSteps: [
        { vi: 'Nghe quy định đổi trả và trả lời câu hỏi kiểm tra.', en: 'Listen to the return policy and complete the quiz.' },
        { vi: 'Đọc to "receipt" 3 lần không phát âm chữ p.', en: 'Say "receipt" 3 times with a silent p.' },
      ],
      voicePromptEn: 'Is this sweater on sale? If it does not fit, can I exchange it with the receipt?',
      voicePromptVi: 'Áo len này có giảm giá không? Nếu không vừa, tôi mang hóa đơn ra đổi được chứ?',
      nextDayTeaser: { vi: 'Ngày 4: Quay lại cửa hàng để đổi size hoặc trả hàng!', en: 'Day 4: Returning or exchanging an item at the counter!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe kỹ điều kiện giảm giá và đổi trả.', en: 'Listen carefully to the discount and return rules.' },
        items: [
          {
            id: 'w39d3-q1',
            question: { vi: 'Áo len mùa đông được giảm bao nhiêu phần trăm?', en: 'How much off are winter sweaters?' },
            options: ['20% off', '30% off', 'Full price'],
            correctIndex: 1,
            explanation: { vi: 'Nhân viên nói: "All winter sweaters are thirty percent off at the register."', en: '30% off at the register.' },
          },
          {
            id: 'w39d3-q2',
            question: { vi: 'Khách cần làm gì để được đổi trả trong 14 ngày?', en: 'What must the customer do to return or exchange within 14 days?' },
            options: ['Pay in cash', 'Keep the receipt and tags on', 'Bring a friend'],
            correctIndex: 1,
            explanation: { vi: 'Nhân viên nhắc: "keep the receipt and leave the tags on."', en: 'Keep the receipt and leave the tags on.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'returning-exchanging-items',
      title: { vi: 'Mang đồ ra quầy Đổi size / Trả hàng', en: 'Returning or Exchanging at the Counter' },
      subtitle: { vi: 'return, shrunk, defective, store credit, tag', en: 'Handle returns politely and clearly' },
      goal: {
        vi: 'Trình bày lý do muốn đổi size hoặc hoàn tiền tại quầy dịch vụ khách hàng.',
        en: 'Explain why you want an exchange or refund politely at the counter.',
      },
      intro: {
        vi: 'Khi mang đồ ra đổi, hãy nói rõ 3 ý: bạn mua khi nào, có vấn đề gì (quá chật, bị lỗi...), và bạn muốn đổi hay hoàn tiền.',
        en: 'At the return counter, state 3 things clearly: when you bought it, what the issue is, and whether you want an exchange or refund.',
      },
      vocab: [
        { en: 'tag', ipa: '/tæɡ/', vi: 'nhãn mác quần áo', example: 'The price tag is still attached.', exampleVi: 'Nhãn giá vẫn còn gắn nguyên.' },
        { en: 'defective', ipa: '/dɪˈfek.tɪv/', vi: 'bị lỗi (sản xuất)', example: 'The zipper on this bag is defective.', exampleVi: 'Khóa kéo của chiếc túi này bị lỗi.' },
        { en: 'store credit', ipa: '/stɔːr ˈkred.ɪt/', vi: 'phiếu mua hàng tại cửa hàng', example: 'We can give you store credit instead.', exampleVi: 'Chúng tôi có thể cấp phiếu mua hàng thay thế.' },
        { en: 'gift receipt', ipa: '/ɡɪft rɪˈsiːt/', vi: 'hóa đơn quà tặng (ẩn giá)', example: 'I received this with a gift receipt.', exampleVi: 'Tôi được tặng món này kèm hóa đơn quà tặng.' },
        { en: 'pick out', ipa: '/pɪk aʊt/', vi: 'chọn ra', example: 'Go ahead and pick out a different size.', exampleVi: 'Bạn cứ ra chọn một size khác đi ạ.' },
      ],
      patterns: [
        {
          en: 'I bought this [yesterday], and I would like to [exchange it for a large].',
          vi: 'Tôi mua món này [hôm qua], và tôi muốn [đổi sang cỡ L].',
        },
        {
          en: 'Here is my [receipt]. Could I get a [refund] back to my card?',
          vi: 'Đây là [hóa đơn] của tôi. Tôi có thể được [hoàn tiền] về thẻ không?',
        },
      ],
      pronunciation: [
        {
          sound: 'exchange /ɪksˈtʃeɪndʒ/',
          ipa: '/ɪksˈtʃeɪndʒ/',
          tip: { vi: 'Nhấn âm 2 CHANGE: iks-CHÊINJ, giữ âm /dʒ/ ở cuối.', en: 'Stress CHANGE: iks-CHAYNJ.' },
          example: 'exchange · defective · store credit',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hi, welcome to Customer Service. How can I help you?' },
        { speaker: 'B', text: 'Hi! I bought these pants two days ago, and I would like to exchange them.' },
        { speaker: 'A', text: 'Sure, is there anything wrong with them?' },
        { speaker: 'B', text: 'No, they are just a bit too tight. Could I get a size up?' },
        { speaker: 'A', text: 'Of course! You have the receipt and the tags are still on. Go pick out the larger size.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại đổi hàng và trả lời câu hỏi.', en: 'Listen to the exchange dialogue and answer the quiz.' },
        { vi: 'Thu âm câu xin đổi sang cỡ lớn hơn kèm hóa đơn.', en: 'Record yourself asking to exchange an item with a receipt.' },
      ],
      voicePromptEn: 'I bought these pants two days ago, and they are too tight. Here is my receipt—could I exchange them?',
      voicePromptVi: 'Tôi mua chiếc quần này hai hôm trước nhưng hơi chật. Đây là hóa đơn, tôi đổi size được không?',
      nextDayTeaser: { vi: 'Ngày 5: Nói liền mạch 1 phút kể lại một lần đi mua sắm!', en: 'Day 5: 1-minute story about shopping for clothes!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w39d4-q1',
            question: { vi: 'Tại sao khách hàng muốn đổi chiếc quần?', en: 'Why does the customer want to exchange the pants?' },
            options: ['The zipper is defective', 'They are a bit too tight', 'Wrong color'],
            correctIndex: 1,
            explanation: { vi: 'Khách nói: "No, they are just a bit too tight. Could I get a size up?"', en: 'They are a bit too tight.' },
          },
          {
            id: 'w39d4-q2',
            question: { vi: 'Nhân viên đề nghị khách làm gì?', en: 'What does the staff member tell the customer to do?' },
            options: ['Wait for store credit', 'Go pick out the larger size', 'Come back tomorrow'],
            correctIndex: 1,
            explanation: { vi: 'Nhân viên nói: "Go pick out the larger size."', en: 'Pick out the larger size.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'week39-monologue-review',
      title: { vi: 'Tổng hợp & Kể chuyện Mua sắm Quần áo (1 phút)', en: 'Review & 1-Minute Shopping Story' },
      subtitle: { vi: 'Nói về gu ăn mặc, size & một lần săn sale thành công', en: 'Talk about style, fit, and a great shopping find' },
      goal: {
        vi: 'Kể tự nhiên 1 phút về phong cách ăn mặc và trải nghiệm mua sắm gần đây.',
        en: 'Speak smoothly for 1 minute about your style and a recent shopping trip.',
      },
      intro: {
        vi: 'Ghép các cụm từ "casual", "try on", "fit great", "on sale" thành câu chuyện mua sắm của riêng bạn nhé.',
        en: 'Combine "casual", "try on", "fit great", and "on sale" into your own 1-minute story.',
      },
      vocab: [
        { en: 'bargain', ipa: '/ˈbɑːr.ɡɪn/', vi: 'món hời (giá rẻ bất ngờ)', example: 'That jacket was a real bargain!', exampleVi: 'Chiếc áo khoác đó đúng là một món hời!' },
      ],
      patterns: [
        {
          en: 'I usually wear [casual clothes]. Last weekend, I tried on [a jacket]. It was [on sale], and it [fit great]!',
          vi: 'Tôi thường mặc [đồ thoải mái]. Cuối tuần trước tôi thử [một chiếc áo khoác]. Nó đang [giảm giá] và [vừa in]!',
        },
      ],
      pronunciation: [
        {
          sound: 'try it on · pick it out',
          ipa: '/traɪ jɪt ɑːn · pɪk ɪt aʊt/',
          tip: { vi: 'Nối cụm động từ: "try-yi-ton", "pi-ki-tout".', en: 'Link phrasal verbs smoothly: "try-yi-ton", "pi-ki-tout".' },
          example: 'try it on · pick it out · on sale',
        },
      ],
      audioLines: [
        'I usually prefer casual, comfortable clothes made of cotton.',
        'Last Saturday, I went to the mall because I needed a new jacket for work.',
        'I picked out a navy blue one and asked where the fitting room was.',
        'The medium was a bit too tight, so I tried on a size up and it fit great!',
        'Best of all, it was thirty percent off, so it was a real bargain. I still kept the receipt just in case.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần.', en: 'Listen to the model story twice.' },
        { vi: 'Thu âm 60 giây kể về món đồ gần nhất bạn mua hoặc thích mặc.', en: 'Record a 60-second talk about a recent clothing purchase.' },
      ],
      voicePromptEn: 'I tried on a medium jacket, but it was too tight. I got a size up on sale—it was a real bargain!',
      voicePromptVi: 'Tôi thử áo khoác cỡ M nhưng hơi chật. Tôi lấy cỡ lớn hơn đang giảm giá—đúng là một món hời!',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ tại cửa hàng quần áo!', en: 'Day 6: Speed Drill in a clothing store!' },
    },
    {
      dayNumber: 6,
      slug: 'week39-speed-drill',
      title: { vi: 'Phản xạ nhanh: Hỏi Size, Giá & Đổi trả', en: 'Speed Drill: Clothes & Sizes' },
      subtitle: { vi: 'Phản xạ nhanh khi nhân viên bán hàng hỏi thăm', en: 'Respond smoothly to store staff' },
      goal: {
        vi: 'Trả lời tức thì các tình huống phổ biến nhất khi mua quần áo.',
        en: 'Handle the most common clothing store questions instantly.',
      },
      intro: {
        vi: 'Tưởng tượng bạn đang đứng giữa cửa hàng thời trang và trả lời nhanh trong 4–5 giây nhé!',
        en: 'Imagine you are in a clothing store and reply within 4–5 seconds!',
      },
      vocab: [
        { en: 'fitting room', ipa: '/ˈfɪt.ɪŋ ruːm/', vi: 'phòng thử đồ', example: 'Where is the fitting room?', exampleVi: 'Phòng thử đồ ở đâu ạ?' },
      ],
      patterns: [
        {
          en: 'Do you have this in [a size up / another color]?',
          vi: 'Bạn có mẫu này [cỡ lớn hơn / màu khác] không?',
        },
      ],
      pronunciation: [
        {
          sound: 'receipt · loose · exchange',
          ipa: '/rɪˈsiːt · luːs · ɪksˈtʃeɪndʒ/',
          tip: { vi: 'Kiểm tra lại âm câm "p" trong receipt và /s/ trong loose.', en: 'Remember silent "p" in receipt and /s/ in loose.' },
          example: 'receipt · loose · exchange',
        },
      ],
      audioLines: [
        'How does it fit? It is a bit too tight—do you have a size up?',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill.', en: 'Complete all 5 Speed Drill prompts.' },
      ],
      voicePromptEn: 'I am just looking, thank you. Actually, do you have this shirt in a medium?',
      voicePromptVi: 'Tôi chỉ đang xem thôi, cảm ơn. À, bạn có áo này cỡ M không?',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai mua áo khoác & hỏi chính sách đổi trả!', en: 'Day 7: Role-play buying a jacket & checking return rules!' },
      speedDrill: [
        {
          id: 'w39-sd1',
          questionEn: 'Hi! Can I help you find anything today?',
          questionVi: 'Nhân viên hỏi: Chào bạn, tôi giúp bạn tìm gì được không?',
          responseSeconds: 4,
          modelAnswerEn: 'No thanks, I am just looking right now.',
          hintVi: 'Từ chối lịch sự bằng "just looking".',
        },
        {
          id: 'w39-sd2',
          questionEn: 'How does that shirt fit? Is it okay?',
          questionVi: 'Áo đó vừa không? Có ổn không bạn?',
          responseSeconds: 4,
          modelAnswerEn: 'It is a bit too tight. Do you have a size up?',
          hintVi: 'Dùng "too tight" và "a size up".',
        },
        {
          id: 'w39-sd3',
          questionEn: 'Ask if this jacket comes in black or navy blue.',
          questionVi: 'Hỏi xem áo khoác này có màu đen hoặc xanh navy không.',
          responseSeconds: 4,
          modelAnswerEn: 'Does this jacket come in black or navy blue?',
          hintVi: 'Dùng "Does this come in...?"',
        },
        {
          id: 'w39-sd4',
          questionEn: 'Ask if the sweater is on sale.',
          questionVi: 'Hỏi xem chiếc áo len có đang giảm giá không.',
          responseSeconds: 4,
          modelAnswerEn: 'Excuse me, is this sweater on sale?',
          hintVi: 'Dùng "on sale".',
        },
        {
          id: 'w39-sd5',
          questionEn: 'Ask about the return policy before paying.',
          questionVi: 'Hỏi về chính sách đổi trả trước khi thanh toán.',
          responseSeconds: 5,
          modelAnswerEn: 'If it does not fit, can I exchange it with the receipt?',
          hintVi: 'Dùng "exchange" và "receipt".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week39-roleplay',
      title: { vi: 'Nhập vai: Mua sắm tại Cửa hàng Thời trang', en: 'Role-Play: Shopping at a Clothing Store' },
      subtitle: { vi: 'Hội thoại 8 lượt chọn size, hỏi màu & chốt đơn', en: '8-turn shopping dialogue with Chloe' },
      goal: {
        vi: 'Tự tin tìm đồ, thử size, hỏi giảm giá và hỏi chính sách đổi trả bằng tiếng Anh.',
        en: 'Browse, try on sizes, ask about sales, and check return policies.',
      },
      intro: {
        vi: 'Bạn đang ở cửa hàng thời trang và nhân viên Chloe rất nhiệt tình hỗ trợ. Hãy chọn được chiếc áo ưng ý nhé!',
        en: 'You are in a clothing store with friendly associate Chloe. Find the right jacket and check out smoothly!',
      },
      vocab: [
        { en: 'ring you up', ipa: '/rɪŋ juː ʌp/', vi: 'tính tiền cho bạn', example: 'I can ring you up right here.', exampleVi: 'Tôi có thể tính tiền cho bạn ngay tại đây.' },
      ],
      patterns: [
        {
          en: 'I will take it! Could I get a [receipt] in case I need to [exchange it]?',
          vi: 'Tôi lấy món này! Cho tôi xin [hóa đơn] phòng khi cần [đổi lại] nhé?',
        },
      ],
      pronunciation: [
        {
          sound: 'ring you up · fitting room',
          ipa: '/rɪŋ juː ʌp · ˈfɪt.ɪŋ ruːm/',
          tip: { vi: 'Nhấn âm FIT trong fitting room.', en: 'Stress FIT in FIT-ting room.' },
          example: 'fitting room · ring you up · receipt',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Welcome in! Let me know if you need a fitting room or another size.' },
        { speaker: 'B', text: 'Thanks! I like this cotton shirt. Do you have it in a medium?' },
        { speaker: 'A', text: 'Sure, here you go. The fitting rooms are right in the back.' },
        { speaker: 'B', text: 'It fits great! Is it on sale today?' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Chloe và tự đánh giá.', en: 'Complete the 8-turn role-play with Chloe and self-rate.' },
      ],
      voicePromptEn: 'Do you have this in a size up? It fits great! I will take it—could I get the receipt?',
      voicePromptVi: 'Bạn có mẫu này lớn hơn một size không? Vừa lắm! Tôi lấy cái này—cho tôi xin hóa đơn nhé?',
      nextDayTeaser: { vi: 'Tuần 40: Đặt bàn, gọi món & xử lý tình huống ở nhà hàng!', en: 'Week 40: Restaurant Reservations & Dining Out!' },
      rolePlay: {
        scenario: { vi: 'Mua áo sơ mi tại cửa hàng thời trang với nhân viên Chloe.', en: 'Buying a shirt at a clothing store with associate Chloe.' },
        partnerName: 'Chloe',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Hi there! Welcome to Urban Style. Are you looking for anything specific today?', vi: 'Chào bạn! Chào mừng đến Urban Style. Hôm nay bạn đang tìm món đồ gì cụ thể không?' },
          { speaker: 'learner', en: 'Hi! I am looking for a casual cotton shirt. Can I try this one on?', vi: 'Chào bạn! Mình đang tìm áo sơ mi cotton mặc thoải mái. Mình mặc thử cái này được không?', hint: { vi: 'Dùng "casual", "cotton" và "try...on".', en: 'Use "casual", "cotton", and "try...on".' } },
          { speaker: 'partner', en: 'Of course! The fitting rooms are right over there on your right.', vi: 'Được chứ! Phòng thử đồ ở ngay bên phải kia ạ.' },
          { speaker: 'learner', en: 'Thanks! Hmm, the medium is a bit too tight. Do you have a size up?', vi: 'Cảm ơn! Ừm, cỡ M hơi chật một chút. Bạn có cỡ lớn hơn một size không?', hint: { vi: 'Dùng "too tight" và "a size up".', en: 'Use "too tight" and "a size up".' } },
          { speaker: 'partner', en: 'Here is a large! How does that one feel?', vi: 'Cỡ L đây ạ! Cái này bạn mặc thấy sao?' },
          { speaker: 'learner', en: 'This one fits great! By the way, is it on sale today?', vi: 'Cái này vừa in luôn! À nhân tiện, hôm nay mẫu này có giảm giá không?', hint: { vi: 'Dùng "fits great" và "on sale".', en: 'Use "fits great" and "on sale".' } },
          { speaker: 'partner', en: 'Yes, it is 20% off! Would you like me to ring you up?', vi: 'Có ạ, đang giảm 20%! Bạn muốn mình tính tiền luôn không?' },
          { speaker: 'learner', en: 'Yes, please! And could I keep the receipt in case I need to exchange it?', vi: 'Vâng, tính tiền giúp mình! Và cho mình giữ hóa đơn phòng khi cần đổi nhé?', hint: { vi: 'Dùng "receipt" và "exchange".', en: 'Use "receipt" and "exchange".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w39-c1', label: { vi: 'Hỏi phòng thử đồ & đổi size tự nhiên', en: 'Asked for fitting room & size changes' }, description: { vi: 'Dùng đúng "try on", "too tight/loose", "size up/down".', en: 'Used try on, fit words, and size requests.' }, maxPoints: 5 },
        { id: 'w39-c2', label: { vi: 'Hỏi giảm giá & chính sách đổi trả rõ ràng', en: 'Checked discounts & return rules' }, description: { vi: 'Dùng "on sale", "receipt", "exchange".', en: 'Used on sale, receipt, and exchange.' }, maxPoints: 5 },
        { id: 'w39-c3', label: { vi: 'Phát âm chuẩn "receipt", "loose", "casual"', en: 'Accurate key word pronunciation' }, description: { vi: 'Không đọc âm p trong receipt, giữ rõ âm cuối.', en: 'Silent p in receipt and clear endings.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_40 = buildWeekLessons({
  weekNumber: 40,
  level: 'Level A1→A2',
  weekTitleVi: 'Đặt bàn & Ăn nhà hàng',
  weekTitleEn: 'Restaurant Reservations & Dining Out',
  days: [
    {
      dayNumber: 1,
      slug: 'booking-a-table',
      title: { vi: 'Đặt bàn trước & Chọn chỗ ngồi', en: 'Making a Reservation & Seating' },
      subtitle: { vi: 'table for four, reservation, patio, booth, dietary', en: 'Book a table with clear preferences' },
      goal: {
        vi: 'Gọi điện hoặc nhắn đặt bàn nhà hàng kèm số người, giờ và vị trí ngồi mong muốn.',
        en: 'Book a restaurant table with party size, time, and seating preference.',
      },
      intro: {
        vi: 'Từ A0 bạn đã biết gọi món cơ bản. Lên A1→A2, bạn sẽ chủ động đặt bàn trước, xin ngồi ngoài trời ("patio") hay bàn ghế nệm ("booth"), và báo dị ứng đồ ăn.',
        en: 'Level up your dining English: reserve a table in advance, request patio or booth seating, and mention dietary needs.',
      },
      vocab: [
        { en: 'reservation', ipa: '/ˌrez.ɚˈveɪ.ʃən/', vi: 'sự đặt bàn / đặt chỗ trước', example: 'I would like to make a reservation for Friday.', exampleVi: 'Tôi muốn đặt bàn cho thứ Sáu.' },
        { en: 'table for (four)', ipa: '/ˈteɪ.bəl fɔːr/', vi: 'bàn cho (4) người', example: 'Do you have a table for four at 7 p.m.?', exampleVi: 'Bạn có bàn cho 4 người lúc 7 giờ tối không?' },
        { en: 'patio', ipa: '/ˈpæt.i.oʊ/', vi: 'khu vực ngoài trời / sân hiên', example: 'Could we sit on the patio?', exampleVi: 'Chúng tôi ngồi ở khu ngoài trời được không?' },
        { en: 'booth', ipa: '/buːθ/', vi: 'bàn có ghế sofa hai bên', example: 'We prefer a quiet booth inside.', exampleVi: 'Chúng tôi thích bàn ghế nệm yên tĩnh bên trong hơn.' },
        { en: 'allergic to', ipa: '/əˈlɝː.dʒɪk tuː/', vi: 'bị dị ứng với', example: 'One of us is allergic to peanuts.', exampleVi: 'Một người trong nhóm tôi bị dị ứng đậu phộng.' },
      ],
      patterns: [
        {
          en: "I'd like to book a table for [four] at [7:30 p.m.] on [Saturday].",
          vi: 'Tôi muốn đặt một bàn cho [4] người lúc [7:30 tối] [thứ Bảy].',
        },
        {
          en: 'If possible, we would prefer [a booth / the patio].',
          vi: 'Nếu được, chúng tôi thích ngồi [bàn ghế nệm / ngoài trời] hơn.',
        },
      ],
      pronunciation: [
        {
          sound: 'reservation /ˌrez.ɚˈveɪ.ʃən/',
          ipa: '/ˌrez.ɚˈveɪ.ʃən/',
          tip: { vi: 'Nhấn âm VEI: re-zờ-VÂY-shần.', en: 'Stress VAY: rez-er-VAY-shuhn.' },
          example: 'reservation · patio · booth',
        },
      ],
      audioLines: [
        'Good evening, Bistro Green. How can I help you?',
        'Hi! I would like to make a reservation for four people this Saturday at seven p.m.',
        'Let me check… Yes, we have availability at seven. Inside or on the patio?',
        'If possible, we would prefer a quiet booth inside.',
        'Got it. Any dietary restrictions or allergies? One guest is allergic to shellfish.',
      ],
      missionSteps: [
        { vi: 'Nghe đoạn đặt bàn mẫu và chú ý cách nêu số người & chỗ ngồi.', en: 'Listen to the booking call and note party size & seating.' },
        { vi: 'Thu âm câu đặt bàn cho 4 người vào tối thứ Bảy.', en: 'Record yourself booking a table for 4 on Saturday.' },
      ],
      voicePromptEn: "I'd like to make a reservation for four at 7 p.m. on Saturday. We prefer a booth inside.",
      voicePromptVi: 'Tôi muốn đặt bàn cho 4 người lúc 7 giờ tối thứ Bảy. Chúng tôi thích bàn ghế nệm bên trong.',
      nextDayTeaser: { vi: 'Ngày 2: Hỏi món đặc biệt, gọi món & yêu cầu chế biến riêng!', en: 'Day 2: Ordering specials & custom requests!' },
    },
    {
      dayNumber: 2,
      slug: 'ordering-specials-dietary',
      title: { vi: 'Hỏi Món Đặc biệt & Yêu cầu Chế biến', en: 'Asking About Specials & Custom Orders' },
      subtitle: { vi: 'specials, recommend, on the side, medium-rare, vegetarian', en: 'Order like a local at any restaurant' },
      goal: {
        vi: 'Nghe nhân viên giới thiệu món đặc biệt và gọi món kèm yêu cầu riêng (ít cay, sốt để riêng...).',
        en: 'Understand daily specials and customize your order politely.',
      },
      intro: {
        vi: 'Đừng chỉ chỉ tay vào thực đơn! Hãy hỏi "What do you recommend?" và dùng cụm "on the side" (để sốt/topping riêng) cực kỳ hữu ích.',
        en: 'Ask "What do you recommend?" and customize dishes with useful phrases like "on the side".',
      },
      vocab: [
        { en: 'recommend', ipa: '/ˌrek.əˈmend/', vi: 'gợi ý, đề xuất', example: 'What dish do you recommend?', exampleVi: 'Bạn gợi ý món nào ngon ạ?' },
        { en: 'on the side', ipa: '/ɑːn ðə saɪd/', vi: 'để riêng ra bên cạnh (sốt, ớt...)', example: 'Could I have the dressing on the side?', exampleVi: 'Cho tôi xin nước sốt để riêng nhé?' },
        { en: 'appetizer', ipa: '/ˈæp.ə.taɪ.zɚ/', vi: 'món khai vị', example: 'Let us share an appetizer first.', exampleVi: 'Hãy gọi chung một món khai vị trước đã.' },
        { en: 'main course', ipa: '/meɪn kɔːrs/', vi: 'món chính', example: 'For my main course, I will have the salmon.', exampleVi: 'Món chính tôi sẽ dùng cá hồi.' },
        { en: 'spicy', ipa: '/ˈspaɪ.si/', vi: 'cay', example: 'Could you make it less spicy?', exampleVi: 'Bạn làm ít cay hơn giúp tôi được không?' },
      ],
      patterns: [
        {
          en: 'What do you recommend? Is the [pasta] very [spicy]?',
          vi: 'Bạn gợi ý món nào? Món [mì Ý] có [cay] lắm không?',
        },
        {
          en: 'I will have the [grilled chicken], with the [sauce] on the side, please.',
          vi: 'Cho tôi gọi [gà nướng], và để [sốt] riêng ra giúp tôi nhé.',
        },
      ],
      pronunciation: [
        {
          sound: 'recommend /ˌrek.əˈmend/ · appetizer /ˈæp.ə.taɪ.zɚ/',
          ipa: '/ˌrek.əˈmend · ˈæp.ə.taɪ.zɚ/',
          tip: { vi: 'Recommend nhấn MEND; appetizer nhấn AP.', en: 'Stress MEND in rec-om-MEND; stress AP in AP-pe-tiz-er.' },
          example: 'recommend · appetizer · on the side',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Are you ready to order, or do you need a few more minutes?' },
        { speaker: 'B', text: 'Almost ready! What do you recommend for the main course?' },
        { speaker: 'A', text: 'Our grilled salmon is very popular today, and the spicy pasta is great too.' },
        { speaker: 'B', text: 'I will have the grilled salmon, please, with the lemon sauce on the side.' },
        { speaker: 'A', text: 'Sure thing. Would you like to start with an appetizer?' },
        { speaker: 'B', text: 'Yes, let us get the garlic bread to share.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại gọi món và trả lời 3 câu hỏi kiểm tra.', en: 'Listen to the ordering dialogue and answer 3 questions.' },
        { vi: 'Thu âm câu gọi món chính kèm yêu cầu "on the side".', en: 'Record an order using "on the side".' },
      ],
      voicePromptEn: 'What do you recommend? I will have the grilled salmon with the sauce on the side, please.',
      voicePromptVi: 'Bạn gợi ý món nào? Cho tôi cá hồi nướng, nước sốt để riêng giúp tôi nhé.',
      nextDayTeaser: { vi: 'Ngày 3: Xử lý sự cố món ăn (lên nhầm món, đồ ăn nguội)!', en: 'Day 3: Handling order mix-ups politely!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn thông tin chính xác.', en: 'Listen and choose the correct details.' },
        items: [
          {
            id: 'w40d2-q1',
            question: { vi: 'Nhân viên gợi ý món chính nào?', en: 'Which main courses does the server recommend?' },
            options: ['Grilled salmon and spicy pasta', 'Steak and salad', 'Soup and burger'],
            correctIndex: 0,
            explanation: { vi: 'Nhân viên nói: "Our grilled salmon is very popular today, and the spicy pasta is great too."', en: 'Grilled salmon and spicy pasta.' },
          },
          {
            id: 'w40d2-q2',
            question: { vi: 'Khách yêu cầu gì với nước sốt chanh?', en: 'What does the customer ask about the lemon sauce?' },
            options: ['Extra sauce on top', 'No sauce at all', 'Sauce on the side'],
            correctIndex: 2,
            explanation: { vi: 'Khách nói: "with the lemon sauce on the side."', en: 'Sauce on the side.' },
          },
          {
            id: 'w40d2-q3',
            question: { vi: 'Họ gọi món khai vị gì để ăn chung?', en: 'What appetizer do they order to share?' },
            options: ['Garlic bread', 'Spring rolls', 'Caesar salad'],
            correctIndex: 0,
            explanation: { vi: 'Khách nói: "let us get the garlic bread to share."', en: 'Garlic bread.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'restaurant-problems-politely',
      title: { vi: 'Xử lý Nhầm món & Góp ý Lịch sự', en: 'Handling Order Mix-Ups Politely' },
      subtitle: { vi: 'actually, missing, undercooked, swap, check on', en: 'Fix food issues calmly without sounding rude' },
      goal: {
        vi: 'Nhờ phục vụ đổi món lên nhầm hoặc kiểm tra món lên chậm một cách lịch sự.',
        en: 'Politely ask servers to fix wrong dishes or check on delayed food.',
      },
      intro: {
        vi: 'Khi món bị lên nhầm hoặc thiếu nước, mở đầu bằng "Excuse me, I hate to bother you, but..." hoặc "Actually, I ordered..." sẽ vừa lịch sự vừa hiệu quả.',
        en: 'Start politely with "Excuse me, I think there was a small mix-up" or "Actually, I ordered..." to get quick help.',
      },
      vocab: [
        { en: 'mix-up', ipa: '/ˈmɪks.ʌp/', vi: 'sự nhầm lẫn', example: 'I think there was a small mix-up with our order.', exampleVi: 'Tôi nghĩ có chút nhầm lẫn với đơn của chúng tôi.' },
        { en: 'missing', ipa: '/ˈmɪs.ɪŋ/', vi: 'bị thiếu', example: 'We are still missing one iced tea.', exampleVi: 'Chúng tôi vẫn còn thiếu một ly trà đá.' },
        { en: 'check on', ipa: '/tʃek ɑːn/', vi: 'kiểm tra giúp (món đang làm tới đâu)', example: 'Could you check on our pasta?', exampleVi: 'Bạn kiểm tra giúp xem món mì của chúng tôi xong chưa?' },
        { en: 'warm up', ipa: '/wɔːrm ʌp/', vi: 'hâm nóng lại', example: 'Could you warm this soup up a little?', exampleVi: 'Bạn hâm nóng giúp tôi bát súp này một chút được không?' },
        { en: 'right away', ipa: '/ˌraɪt əˈweɪ/', vi: 'ngay lập tức', example: 'I will fix that for you right away.', exampleVi: 'Tôi sẽ sửa lại ngay cho bạn ạ.' },
      ],
      patterns: [
        {
          en: 'Excuse me, I think there was a mix-up. I ordered [chicken], not [beef].',
          vi: 'Xin lỗi, tôi nghĩ có chút nhầm lẫn. Tôi gọi [gà], không phải [bò] ạ.',
        },
        {
          en: 'Could you please check on [our drinks]? We are still missing [one water].',
          vi: 'Bạn kiểm tra giúp [đồ uống] nhé? Chúng tôi vẫn thiếu [một ly nước].',
        },
      ],
      pronunciation: [
        {
          sound: 'actually /ˈæk.tʃu.ə.li/',
          ipa: '/ˈæk.tʃu.ə.li/',
          tip: { vi: 'Đọc là ÁK-chù-ə-li, dùng để đính chính nhẹ nhàng.', en: 'Say AK-choo-uh-lee to soften a correction.' },
          example: 'actually · mix-up · right away',
        },
      ],
      audioLines: [
        'Excuse me, whenever you have a moment, could I ask you something?',
        'Of course! How is everything going over here?',
        'Actually, I think there was a small mix-up. I ordered the iced latte, not hot.',
        'Oh, I am so sorry about that! I will bring an iced one right away.',
        'Thank you! Also, could you check on our fries? They might be missing.',
      ],
      missionSteps: [
        { vi: 'Nghe cách báo nhầm món và làm bài kiểm tra.', en: 'Listen to the polite complaint and complete the quiz.' },
        { vi: 'Thu âm câu báo nhầm món lịch sự dùng "Actually" hoặc "mix-up".', en: 'Record a polite correction using "Actually" or "mix-up".' },
      ],
      voicePromptEn: 'Excuse me, I think there was a small mix-up. Actually, I ordered iced coffee, and we are missing one water.',
      voicePromptVi: 'Xin lỗi, tôi nghĩ có chút nhầm lẫn. Thực ra tôi gọi cà phê đá, và chúng tôi thiếu một ly nước.',
      nextDayTeaser: { vi: 'Ngày 4: Xin tính tiền, chia hóa đơn & gói mang về!', en: 'Day 4: Splitting the bill, tipping & takeout boxes!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w40d3-q1',
            question: { vi: 'Đồ uống của khách bị nhầm thế nào?', en: 'What was wrong with the customer’s drink?' },
            options: ['It was too sweet', 'They got hot instead of iced', 'It was spilled'],
            correctIndex: 1,
            explanation: { vi: 'Khách nói: "I ordered the iced latte, not hot."', en: 'Got hot instead of iced.' },
          },
          {
            id: 'w40d3-q2',
            question: { vi: 'Món nào vẫn chưa được mang ra?', en: 'Which item is still missing?' },
            options: ['The fries', 'The soup', 'The salad'],
            correctIndex: 0,
            explanation: { vi: 'Khách hỏi: "could you check on our fries? They might be missing."', en: 'The fries.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'bill-splitting-takeout',
      title: { vi: 'Tính tiền, Chia bill & Gói đồ mang về', en: 'The Bill, Splitting & To-Go Boxes' },
      subtitle: { vi: 'split the bill, separate checks, to-go box, tip, service charge', en: 'Wrap up your meal smoothly' },
      goal: {
        vi: 'Xin hóa đơn, đề nghị chia tiền hoặc thanh toán riêng và xin hộp mang đồ thừa về.',
        en: 'Ask for the check, split the bill, and ask for a to-go box.',
      },
      intro: {
        vi: 'Ăn xong không hết thì đừng ngại xin "a to-go box" nhé! Nếu đi ăn nhóm, hãy biết cách nói "split the bill" (chia đều) hoặc "separate checks" (tính riêng từng người).',
        en: 'Finish your meal smoothly by asking for a to-go box, splitting the bill, or requesting separate checks.',
      },
      vocab: [
        { en: 'split the bill', ipa: '/splɪt ðə bɪl/', vi: 'chia đôi / chia đều hóa đơn', example: 'Can we split the bill between two cards?', exampleVi: 'Chúng tôi chia hóa đơn thanh toán bằng hai thẻ được không?' },
        { en: 'separate checks', ipa: '/ˈsep.ɚ.ət tʃeks/', vi: 'tính hóa đơn riêng từng người', example: 'Could we have separate checks, please?', exampleVi: 'Cho chúng tôi tính hóa đơn riêng được không?' },
        { en: 'to-go box', ipa: '/təˈɡoʊ bɑːks/', vi: 'hộp đựng đồ ăn mang về', example: 'Could I get a to-go box for the rest?', exampleVi: 'Cho tôi xin một hộp mang phần còn lại về nhé?' },
        { en: 'check / bill', ipa: '/tʃek · bɪl/', vi: 'hóa đơn thanh toán', example: 'Excuse me, could we get the check?', exampleVi: 'Xin lỗi, cho chúng tôi xin hóa đơn ạ?' },
        { en: 'included', ipa: '/ɪnˈkluː.dɪd/', vi: 'đã bao gồm', example: 'Is the service charge included?', exampleVi: 'Phí phục vụ đã bao gồm trong hóa đơn chưa?' },
      ],
      patterns: [
        {
          en: 'Could we get the [check] and a [to-go box], please?',
          vi: 'Cho chúng tôi xin [hóa đơn] và một [hộp mang về] được không ạ?',
        },
        {
          en: 'Would it be possible to [split the bill] equally?',
          vi: 'Chúng tôi [chia đều hóa đơn] được không ạ?',
        },
      ],
      pronunciation: [
        {
          sound: 'separate /ˈsep.ɚ.ət/',
          ipa: '/ˈsep.ɚ.ət/',
          tip: { vi: 'Khi là tính từ đọc 3 âm tiết: SÉP-rờt / SÉP-ơ-rờt.', en: 'As an adjective, say SEP-er-uht.' },
          example: 'separate checks · split the bill · to-go box',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Did you enjoy your meal? Can I get you any dessert?' },
        { speaker: 'B', text: 'Everything was delicious, thanks! We are full, though.' },
        { speaker: 'B', text: 'Could we get a to-go box for the leftover pizza and the check, please?' },
        { speaker: 'A', text: 'Sure! Would you like one check or separate checks?' },
        { speaker: 'B', text: 'One check is fine—we will just split the bill on two cards.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại tính tiền và trả lời câu hỏi.', en: 'Listen to the checkout dialogue and answer the quiz.' },
        { vi: 'Thu âm câu xin hộp mang về và chia hóa đơn.', en: 'Record yourself asking for a to-go box and splitting the bill.' },
      ],
      voicePromptEn: 'Everything was delicious! Could we get a to-go box and split the bill on two cards?',
      voicePromptVi: 'Món ăn rất ngon! Cho chúng tôi xin hộp mang về và chia hóa đơn thành hai thẻ nhé?',
      nextDayTeaser: { vi: 'Ngày 5: Review & Kể lại một bữa ăn nhà hàng đáng nhớ!', en: 'Day 5: 1-minute talk about dining out!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w40d4-q1',
            question: { vi: 'Khách có gọi thêm món tráng miệng không?', en: 'Do the customers order dessert?' },
            options: ['Yes, ice cream', 'No, they are full', 'Yes, to go'],
            correctIndex: 1,
            explanation: { vi: 'Khách nói: "We are full, though."', en: 'No, they are full.' },
          },
          {
            id: 'w40d4-q2',
            question: { vi: 'Họ muốn thanh toán hóa đơn thế nào?', en: 'How do they want to pay the bill?' },
            options: ['Separate checks in cash', 'One check, split on two cards', 'Only one person pays'],
            correctIndex: 1,
            explanation: { vi: 'Khách nói: "One check is fine—we will just split the bill on two cards."', en: 'One check split on two cards.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'week40-monologue-review',
      title: { vi: 'Tổng hợp & Kể về Trải nghiệm Nhà hàng (1 phút)', en: 'Review & 1-Minute Dining Out Story' },
      subtitle: { vi: 'Từ đặt bàn, gọi món đến đánh giá trải nghiệm', en: 'From booking a table to reviewing the meal' },
      goal: {
        vi: 'Kể liền mạch 1 phút về một lần đi ăn nhà hàng: đặt bàn, gọi món và nhận xét đồ ăn.',
        en: 'Give a smooth 1-minute review of a restaurant visit.',
      },
      intro: {
        vi: 'Hãy ghép toàn bộ từ vựng tuần 40 vào một bài review ngắn về quán ăn yêu thích của bạn.',
        en: 'Combine Week 40 vocabulary into a short 1-minute review of a restaurant you visited.',
      },
      vocab: [
        { en: 'atmosphere', ipa: '/ˈæt.məs.fɪr/', vi: 'bầu không khí (của quán)', example: 'The restaurant has a cozy atmosphere.', exampleVi: 'Nhà hàng có bầu không khí rất ấm cúng.' },
      ],
      patterns: [
        {
          en: 'Last weekend, we booked a table for [four]. I ordered [dish] with [sauce on the side]. Overall, the atmosphere was [great].',
          vi: 'Cuối tuần trước chúng tôi đặt bàn cho [4 người]. Tôi gọi [món] với [sốt để riêng]. Nhìn chung không khí [rất tuyệt].',
        },
      ],
      pronunciation: [
        {
          sound: 'atmosphere /ˈæt.məs.fɪr/',
          ipa: '/ˈæt.məs.fɪr/',
          tip: { vi: 'Nhấn âm đầu AT: ÁT-mớt-fia.', en: 'Stress AT: AT-muhs-feer.' },
          example: 'atmosphere · reservation · appetizer',
        },
      ],
      audioLines: [
        'Last Friday, I made a reservation for four at a new Italian bistro.',
        'We asked for a quiet booth inside because one friend prefers a calm spot.',
        'Our server recommended the roasted chicken and the mushroom pasta.',
        'Everything tasted fresh, though my friend asked for the dressing on the side.',
        'The atmosphere was cozy, and we split the bill easily at the end.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần.', en: 'Listen to the model review twice.' },
        { vi: 'Thu âm 1 phút kể về một bữa ăn nhà hàng của bạn.', en: 'Record a 1-minute talk about a restaurant visit.' },
      ],
      voicePromptEn: 'Last Friday, I booked a table for four. The server recommended pasta, and we split the bill at the end.',
      voicePromptVi: 'Thứ Sáu tuần trước tôi đặt bàn cho 4 người. Phục vụ gợi ý món mì Ý, và cuối bữa chúng tôi chia đều hóa đơn.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill đặt bàn & gọi món trong 4 giây!', en: 'Day 6: Speed Drill for dining out!' },
    },
    {
      dayNumber: 6,
      slug: 'week40-speed-drill',
      title: { vi: 'Phản xạ nhanh: Đặt bàn & Gọi món Nhà hàng', en: 'Speed Drill: Reservations & Dining' },
      subtitle: { vi: 'Đáp lại nhân viên phục vụ nhanh gọn, lịch sự', en: 'Respond smoothly to restaurant staff' },
      goal: {
        vi: 'Phản xạ nhanh khi đặt bàn, hỏi món, báo nhầm món và xin thanh toán.',
        en: 'Respond instantly during booking, ordering, mix-ups, and payment.',
      },
      intro: {
        vi: '5 tình huống kinh điển ở nhà hàng! Trả lời lịch sự và rõ ràng trong 4–5 giây nhé.',
        en: '5 classic restaurant moments! Reply politely within 4–5 seconds.',
      },
      vocab: [
        { en: 'reservation', ipa: '/ˌrez.ɚˈveɪ.ʃən/', vi: 'đặt bàn trước', example: 'I have a reservation under Minh.', exampleVi: 'Tôi có đặt bàn dưới tên Minh.' },
      ],
      patterns: [
        {
          en: 'Table for [two], please. / Could we get the [check]?',
          vi: 'Cho bàn [2] người ạ. / Cho chúng tôi xin [hóa đơn] nhé?',
        },
      ],
      pronunciation: [
        {
          sound: 'table for two · on the side',
          ipa: '/ˈteɪ.bəl fɔːr tuː · ɑːn ðə saɪd/',
          tip: { vi: 'Nối mượt "on-the-side".', en: 'Keep "on-the-side" smooth as one chunk.' },
          example: 'table for two · on the side · to-go box',
        },
      ],
      audioLines: [
        'Table for how many? A table for four, on the patio if possible.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành cả 5 câu Speed Drill.', en: 'Complete all 5 Speed Drill prompts.' },
      ],
      voicePromptEn: 'A table for four at 7 p.m., please. One guest is allergic to peanuts.',
      voicePromptVi: 'Cho một bàn 4 người lúc 7 giờ tối nhé. Một khách bị dị ứng đậu phộng ạ.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai đi ăn tối tại nhà hàng cùng bạn!', en: 'Day 7: Role-play dining at a restaurant!' },
      speedDrill: [
        {
          id: 'w40-sd1',
          questionEn: 'How many people in your party, and what time would you like?',
          questionVi: 'Lễ tân hỏi: Nhóm bạn mấy người và muốn đặt lúc mấy giờ?',
          responseSeconds: 4,
          modelAnswerEn: 'A table for four at 7:30 p.m., please.',
          hintVi: 'Dùng "A table for [số người] at [giờ]".',
        },
        {
          id: 'w40-sd2',
          questionEn: 'Would you prefer sitting inside or on the patio?',
          questionVi: 'Bạn thích ngồi bên trong hay khu ngoài trời?',
          responseSeconds: 4,
          modelAnswerEn: 'We would prefer a quiet booth inside, please.',
          hintVi: 'Dùng "We would prefer...".',
        },
        {
          id: 'w40-sd3',
          questionEn: 'Ask the server what main course they recommend.',
          questionVi: 'Hỏi phục vụ xem họ gợi ý món chính nào.',
          responseSeconds: 4,
          modelAnswerEn: 'What do you recommend for the main course?',
          hintVi: 'Dùng "What do you recommend...?"',
        },
        {
          id: 'w40-sd4',
          questionEn: 'Tell the server politely that your soup is cold.',
          questionVi: 'Nói lịch sự với phục vụ rằng bát súp hơi nguội.',
          responseSeconds: 5,
          modelAnswerEn: 'Excuse me, could you warm this soup up a little, please?',
          hintVi: 'Dùng "Excuse me, could you warm... up?".',
        },
        {
          id: 'w40-sd5',
          questionEn: 'Ask for the bill and a box for your leftover food.',
          questionVi: 'Xin hóa đơn và một hộp mang phần đồ ăn thừa về.',
          responseSeconds: 5,
          modelAnswerEn: 'Could we get the check and a to-go box, please?',
          hintVi: 'Dùng "the check" và "a to-go box".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week40-roleplay',
      title: { vi: 'Nhập vai: Đặt bàn & Gọi món tại Nhà hàng', en: 'Role-Play: Dining Out at Bistro Green' },
      subtitle: { vi: 'Hội thoại 8 lượt từ nhận bàn đến thanh toán', en: '8-turn full dining experience with Marco' },
      goal: {
        vi: 'Hoàn thành trọn vẹn một bữa ăn nhà hàng: nhận bàn, gọi món tùy chỉnh và thanh toán.',
        en: 'Navigate seating, custom ordering, and paying the bill smoothly.',
      },
      intro: {
        vi: 'Bạn đến nhà hàng Bistro Green dùng bữa tối cùng một người bạn. Phục vụ Marco đang đón tiếp bạn!',
        en: 'You arrive at Bistro Green for dinner with a friend, and server Marco is taking care of your table.',
      },
      vocab: [
        { en: 'under the name', ipa: '/ˈʌn.dɚ ðə neɪm/', vi: 'dưới tên (đặt bàn)', example: 'I have a reservation under the name Linh.', exampleVi: 'Tôi có đặt bàn dưới tên Linh.' },
      ],
      patterns: [
        {
          en: 'I have a reservation under [name] for [two] at [7 p.m.].',
          vi: 'Tôi có đặt bàn dưới tên [tên] cho [2] người lúc [7 giờ tối].',
        },
      ],
      pronunciation: [
        {
          sound: 'under the name · separate checks',
          ipa: '/ˈʌn.dɚ ðə neɪm · ˈsep.ɚ.ət tʃeks/',
          tip: { vi: 'Giữ rõ nhịp khi nối câu.', en: 'Keep steady rhythm across phrases.' },
          example: 'under the name · separate checks · on the side',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Good evening! Welcome to Bistro Green. Do you have a reservation?' },
        { speaker: 'B', text: 'Yes, a table for two at seven p.m. under my name.' },
        { speaker: 'A', text: 'Right this way! Here are your menus. Are you ready to order?' },
        { speaker: 'B', text: 'Almost! What do you recommend? And is the curry very spicy?' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Marco và tự đánh giá.', en: 'Complete the 8-turn role-play with Marco and self-rate.' },
      ],
      voicePromptEn: 'I have a reservation for two. I will have the salmon with the sauce on the side, and separate checks please.',
      voicePromptVi: 'Tôi đặt bàn cho 2 người. Cho tôi cá hồi để sốt riêng, và tính hóa đơn riêng giúp tôi nhé.',
      nextDayTeaser: { vi: 'Tuần 41: Đi tàu điện, xe buýt & mua vé giao thông công cộng!', en: 'Week 41: Public Transport & Buying Tickets!' },
      rolePlay: {
        scenario: { vi: 'Nhận bàn, gọi món và thanh toán tại nhà hàng Bistro Green với phục vụ Marco.', en: 'Check-in, order, and pay at Bistro Green with server Marco.' },
        partnerName: 'Marco',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Good evening! Welcome to Bistro Green. Do you have a reservation with us tonight?', vi: 'Chào buổi tối! Chào mừng đến Bistro Green. Tối nay bạn có đặt bàn trước không ạ?' },
          { speaker: 'learner', en: 'Yes, I have a reservation for two at 7 p.m. If possible, we would prefer a booth.', vi: 'Có ạ, tôi đặt bàn cho 2 người lúc 7 giờ tối. Nếu được cho chúng tôi ngồi bàn ghế nệm nhé.', hint: { vi: 'Dùng "reservation for two" và "prefer a booth".', en: 'Use "reservation for two" and "prefer a booth".' } },
          { speaker: 'partner', en: 'Right this way! Here is a quiet booth. Can I get you started with drinks or an appetizer?', vi: 'Mời đi lối này ạ! Đây là bàn ghế nệm yên tĩnh. Bạn muốn gọi đồ uống hay khai vị trước không?' },
          { speaker: 'learner', en: 'Just water for now, thanks. What do you recommend for the main course?', vi: 'Cho nước lọc trước thôi, cảm ơn. Món chính bạn gợi ý món nào ngon ạ?', hint: { vi: 'Dùng "What do you recommend...?"', en: 'Use "What do you recommend...?"' } },
          { speaker: 'partner', en: 'Our grilled salmon is amazing, and the pasta is great too. Any allergies I should know about?', vi: 'Cá hồi nướng rất ngon, và mì Ý cũng tuyệt lắm. Bạn có dị ứng món nào không?' },
          { speaker: 'learner', en: 'I am allergic to peanuts, so please keep that out. I will have the salmon with the sauce on the side.', vi: 'Tôi dị ứng đậu phộng nên tránh giúp tôi nhé. Cho tôi món cá hồi, nước sốt để riêng ạ.', hint: { vi: 'Dùng "allergic to" và "on the side".', en: 'Use "allergic to" and "on the side".' } },
          { speaker: 'partner', en: 'Got it! Here is your salmon. How was everything tonight?', vi: 'Rõ rồi ạ! Cá hồi của bạn đây. Tối nay mọi thứ thế nào ạ?' },
          { speaker: 'learner', en: 'Everything was delicious! Could we get a to-go box and split the bill, please?', vi: 'Mọi thứ rất ngon! Cho chúng tôi xin một hộp mang về và chia hóa đơn giúp nhé?', hint: { vi: 'Dùng "to-go box" và "split the bill".', en: 'Use "to-go box" and "split the bill".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w40-c1', label: { vi: 'Đặt bàn & nêu rõ số người, chỗ ngồi, dị ứng', en: 'Stated party size, seating & allergies' }, description: { vi: 'Dùng chuẩn "table for...", "booth/patio", "allergic to".', en: 'Used table for, booth/patio, and allergic to.' }, maxPoints: 5 },
        { id: 'w40-c2', label: { vi: 'Gọi món & yêu cầu riêng lịch sự', en: 'Ordered with polite custom requests' }, description: { vi: 'Dùng "What do you recommend?" và "on the side".', en: 'Used recommend and on the side.' }, maxPoints: 5 },
        { id: 'w40-c3', label: { vi: 'Xin hộp mang về & chia hóa đơn tự nhiên', en: 'Handled to-go box & bill splitting' }, description: { vi: 'Dùng "to-go box" và "split the bill / separate checks".', en: 'Used to-go box and split the bill.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_41 = buildWeekLessons({
  weekNumber: 41,
  level: 'Level A1→A2',
  weekTitleVi: 'Giao thông công cộng & Mua vé',
  weekTitleEn: 'Public Transport & Buying Tickets',
  days: [
    {
      dayNumber: 1,
      slug: 'buying-tickets-one-way-round-trip',
      title: { vi: 'Mua vé Tàu/Xe: Một chiều & Khứ hồi', en: 'Buying Tickets: One-Way & Round-Trip' },
      subtitle: { vi: 'one-way, round-trip, platform, fare, transit card', en: 'Buy train, subway, and bus tickets with ease' },
      goal: {
        vi: 'Mua vé một chiều hoặc khứ hồi và hỏi đúng sân ga ("platform") hoặc tuyến xe.',
        en: 'Buy one-way or round-trip tickets and ask for the right platform.',
      },
      intro: {
        vi: 'Khi đi tàu điện hay xe buýt ở nước ngoài, bạn cần nắm chắc cách phân biệt vé một chiều ("one-way"), vé khứ hồi ("round-trip") và thẻ đi lại ("transit card").',
        en: 'Navigate trains and buses smoothly by mastering one-way vs. round-trip tickets, transit cards, and platform numbers.',
      },
      vocab: [
        { en: 'one-way ticket', ipa: '/ˌwʌnˈweɪ ˈtɪk.ɪt/', vi: 'vé một chiều', example: 'One-way ticket to Downtown, please.', exampleVi: 'Cho tôi một vé một chiều đi trung tâm.' },
        { en: 'round-trip', ipa: '/ˌraʊndˈtrɪp/', vi: 'vé khứ hồi (hai chiều)', example: 'Is a round-trip ticket cheaper?', exampleVi: 'Vé khứ hồi có rẻ hơn không?' },
        { en: 'platform', ipa: '/ˈplæt.fɔːrm/', vi: 'sân ga (nơi lên tàu)', example: 'Which platform does the train leave from?', exampleVi: 'Tàu khởi hành từ sân ga nào ạ?' },
        { en: 'fare', ipa: '/fer/', vi: 'giá vé (xe buýt/tàu)', example: 'What is the bus fare to the airport?', exampleVi: 'Giá vé xe buýt ra sân bay bao nhiêu ạ?' },
        { en: 'transit card', ipa: '/ˈtræn.zɪt kɑːrd/', vi: 'thẻ đi phương tiện công cộng', example: 'You can tap your transit card at the gate.', exampleVi: 'Bạn có thể chạm thẻ đi tàu ở cổng.' },
        { en: 'top up', ipa: '/tɑːp ʌp/', vi: 'nạp thêm tiền (vào thẻ)', example: 'Where can I top up my transit card?', exampleVi: 'Tôi nạp thêm tiền vào thẻ ở đâu ạ?' },
      ],
      patterns: [
        {
          en: "I'd like a [round-trip / one-way] ticket to [Central Station], please.",
          vi: 'Cho tôi mua một vé [khứ hồi / một chiều] đến [Ga Trung tâm] ạ.',
        },
        {
          en: 'Which [platform / gate] does the train to [the airport] leave from?',
          vi: 'Tàu đi [sân bay] khởi hành từ [sân ga / cổng] số mấy ạ?',
        },
      ],
      pronunciation: [
        {
          sound: 'platform /ˈplæt.fɔːrm/ · transit /ˈtræn.zɪt/',
          ipa: '/ˈplæt.fɔːrm · ˈtræn.zɪt/',
          tip: { vi: 'Nhấn âm đầu PLAT và TRAN.', en: 'Stress the first syllable in PLAT-form and TRAN-sit.' },
          example: 'platform · transit card · round-trip',
        },
      ],
      audioLines: [
        'Good morning! How can I help you at the ticket counter?',
        'Hi, I would like a round-trip ticket to Central Station, please.',
        'Sure, that is eight dollars. You can also use a transit card if you ride often.',
        'Good to know! Which platform does the next train leave from?',
        'Platform four, right down the stairs. It leaves in six minutes.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu tại quầy vé.', en: 'Listen to the 5 ticket counter lines.' },
        { vi: 'Thu âm câu mua vé khứ hồi và hỏi số sân ga.', en: 'Record yourself buying a round-trip ticket and asking for the platform.' },
      ],
      voicePromptEn: "I'd like a round-trip ticket to Central Station, please. Which platform does the train leave from?",
      voicePromptVi: 'Cho tôi một vé khứ hồi đi Ga Trung tâm ạ. Tàu khởi hành từ sân ga nào thế?',
      nextDayTeaser: { vi: 'Ngày 2: Nghe loa thông báo tại nhà ga ("delayed", "boarding", "transfer")!', en: 'Day 2: Listening to station announcements & transfers!' },
    },
    {
      dayNumber: 2,
      slug: 'transfers-station-announcements',
      title: { vi: 'Nghe thông báo Nhà ga & Chuyển tuyến', en: 'Station Announcements & Transfers' },
      subtitle: { vi: 'transfer, express, local, delayed, final stop', en: 'Catch live train and bus updates by ear' },
      goal: {
        vi: 'Nghe bắt được thông tin đổi tuyến ("transfer"), tàu chậm chuyến ("delayed") và điểm dừng.',
        en: 'Catch transfer stops, delays, and express vs. local trains in announcements.',
      },
      intro: {
        vi: 'Loa thông báo ở ga tàu thường nói rất nhanh. Bí quyết là bắt đúng 3 từ khóa: số tuyến (Line), điểm chuyển (Transfer at), và tình trạng (On time / Delayed).',
        en: 'Station announcements sound fast, so listen for 3 anchors: line name, transfer station, and status (on time or delayed).',
      },
      vocab: [
        { en: 'transfer', ipa: '/ˈtræns.fɝː/', vi: 'chuyển tuyến (tàu/xe)', example: 'Transfer at Union Station for the Blue Line.', exampleVi: 'Chuyển tuyến tại ga Union để sang Tuyến Xanh dương.' },
        { en: 'delayed', ipa: '/dɪˈleɪd/', vi: 'bị trễ chuyến', example: 'The 8:15 train is delayed by ten minutes.', exampleVi: 'Chuyến tàu 8:15 bị trễ 10 phút.' },
        { en: 'express train', ipa: '/ɪkˈspres treɪn/', vi: 'tàu nhanh (ít dừng trạm)', example: 'Take the express train to save time.', exampleVi: 'Hãy đi tàu nhanh để tiết kiệm thời gian.' },
        { en: 'get off', ipa: '/ɡet ɑːf/', vi: 'xuống (tàu/xe buýt)', example: 'Get off at the third stop.', exampleVi: 'Xuống ở trạm thứ ba nhé.' },
        { en: 'final stop', ipa: '/ˈfaɪ.nəl stɑːp/', vi: 'trạm cuối cùng', example: 'Please exit—this is the final stop.', exampleVi: 'Vui lòng xuống tàu—đây là trạm cuối.' },
      ],
      patterns: [
        {
          en: 'Take the [Green Line] for [three stops], then transfer to the [Red Line].',
          vi: 'Đi [Tuyến Xanh lá] qua [ba trạm], rồi chuyển sang [Tuyến Đỏ].',
        },
        {
          en: 'Is this the [express] train, or does it stop at [every station]?',
          vi: 'Đây là tàu [nhanh] hay tàu dừng ở [mọi ga] vậy?',
        },
      ],
      pronunciation: [
        {
          sound: 'delayed /dɪˈleɪd/ · express /ɪkˈspres/',
          ipa: '/dɪˈleɪd · ɪkˈspres/',
          tip: { vi: 'Cả hai đều nhấn âm 2: đi-LÂYĐ, ik-SPRÉS.', en: 'Stress the second syllable in both: dih-LAYD, ik-SPRES.' },
          example: 'delayed · express · transfer',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Attention passengers: the 9:10 express train to Downtown is delayed by ten minutes.' },
        { speaker: 'B', text: 'Oh no! Excuse me, how can I get to the Science Museum without waiting?' },
        { speaker: 'A', text: 'You can take the local Blue Line from Platform 2.' },
        { speaker: 'B', text: 'Do I need to transfer anywhere?' },
        { speaker: 'A', text: 'Yes, get off at Park Street after four stops and transfer to the Green Line.' },
      ],
      missionSteps: [
        { vi: 'Nghe thông báo và trả lời 3 câu hỏi kiểm tra.', en: 'Listen to the announcement and answer 3 questions.' },
        { vi: 'Nhắc lại hướng dẫn chuyển tuyến bằng lời của bạn.', en: 'Repeat the transfer directions in your own words.' },
      ],
      voicePromptEn: 'Take the Blue Line for four stops, get off at Park Street, and transfer to the Green Line.',
      voicePromptVi: 'Đi Tuyến Xanh dương qua bốn trạm, xuống ở ga Park Street rồi chuyển sang Tuyến Xanh lá.',
      nextDayTeaser: { vi: 'Ngày 3: Hỏi đường & hỏi điểm xuống trên xe buýt!', en: 'Day 3: Asking the bus driver & checking your stop!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe thông báo và hội thoại để chọn đáp án đúng.', en: 'Listen to the announcement and dialogue to choose the right answers.' },
        items: [
          {
            id: 'w41d2-q1',
            question: { vi: 'Tàu nhanh 9:10 bị trễ bao lâu?', en: 'How long is the 9:10 express train delayed?' },
            options: ['5 minutes', '10 minutes', '15 minutes'],
            correctIndex: 1,
            explanation: { vi: 'Loa báo: "the 9:10 express train to Downtown is delayed by ten minutes."', en: 'Delayed by 10 minutes.' },
          },
          {
            id: 'w41d2-q2',
            question: { vi: 'Hành khách cần đi tuyến nào từ Platform 2?', en: 'Which line should the passenger take from Platform 2?' },
            options: ['The Green Line', 'The Express Line', 'The local Blue Line'],
            correctIndex: 2,
            explanation: { vi: 'Nhân viên chỉ: "take the local Blue Line from Platform 2."', en: 'The local Blue Line.' },
          },
          {
            id: 'w41d2-q3',
            question: { vi: 'Hành khách cần xuống chuyển tuyến ở đâu?', en: 'Where should the passenger get off to transfer?' },
            options: ['At Park Street after 4 stops', 'At the final stop', 'At Downtown'],
            correctIndex: 0,
            explanation: { vi: 'Nhân viên nói: "get off at Park Street after four stops and transfer to the Green Line."', en: 'At Park Street after 4 stops.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'bus-rides-checking-stops',
      title: { vi: 'Đi Xe buýt & Hỏi Trạm xuống', en: 'Riding the Bus & Checking Your Stop' },
      subtitle: { vi: 'get on, exact change, heading to, next stop, let me know', en: 'Never miss your bus stop' },
      goal: {
        vi: 'Hỏi tài xế hoặc người bên cạnh xem xe có đi đúng hướng và nhắc khi tới trạm.',
        en: 'Confirm the bus direction and ask to be alerted at your stop.',
      },
      intro: {
        vi: 'Lên xe buýt ở thành phố mới rất dễ đi nhầm chiều! Luôn hỏi câu kiểm tra hướng: "Does this bus go to...?" trước khi trả tiền nhé.',
        en: 'It is easy to board the wrong bus direction. Always ask "Does this bus go to...?" before tapping your card.',
      },
      vocab: [
        { en: 'head to', ipa: '/hed tuː/', vi: 'đi về hướng', example: 'Is this bus heading to the city center?', exampleVi: 'Xe buýt này có đi về hướng trung tâm thành phố không?' },
        { en: 'exact change', ipa: '/ɪɡˈzækt tʃeɪndʒ/', vi: 'tiền lẻ đúng số tiền', example: 'You need exact change for the bus.', exampleVi: 'Bạn cần tiền lẻ đúng số tiền để đi xe buýt.' },
        { en: 'next stop', ipa: '/nekst stɑːp/', vi: 'trạm kế tiếp', example: 'My stop is the next stop!', exampleVi: 'Trạm của tôi là trạm kế tiếp rồi!' },
        { en: 'press the button', ipa: '/pres ðə ˈbʌt.ən/', vi: 'bấm nút (xin xuống xe)', example: 'Press the red button before your stop.', exampleVi: 'Bấm nút đỏ trước khi tới trạm nhé.' },
        { en: 'missed my stop', ipa: '/mɪst maɪ stɑːp/', vi: 'bị lỡ trạm xuống', example: 'Oops, I think I missed my stop.', exampleVi: 'Ôi, hình như tôi đi quá trạm rồi.' },
      ],
      patterns: [
        {
          en: 'Does this bus go to [the Art Museum]? Could you let me know when we get there?',
          vi: 'Xe buýt này có đi tới [Bảo tàng Mỹ thuật] không? Tới nơi bác báo giúp cháu nhé?',
        },
        {
          en: 'How many stops until [Central Park]?',
          vi: 'Còn mấy trạm nữa thì tới [Công viên Trung tâm] ạ?',
        },
      ],
      pronunciation: [
        {
          sound: 'exact /ɪɡˈzækt/',
          ipa: '/ɪɡˈzækt/',
          tip: { vi: 'Nhấn âm 2 ZACT: ig-ZÆKT.', en: 'Stress ZACT: ig-ZAKT.' },
          example: 'exact change · next stop · missed my stop',
        },
      ],
      audioLines: [
        'Excuse me, does this bus go to the Art Museum?',
        'Yes, it does! Just tap your transit card here.',
        'Great. Could you let me know when we get close? It is my first time here.',
        'Sure thing, take a seat. It is about five stops from here.',
        'Don’t forget to press the button right after we pass the library!',
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại trên xe buýt và trả lời câu hỏi.', en: 'Listen to the bus ride dialogue and complete the quiz.' },
        { vi: 'Thu âm câu hỏi hướng xe buýt và nhờ báo khi tới trạm.', en: 'Record yourself checking the bus direction.' },
      ],
      voicePromptEn: 'Excuse me, does this bus go to the Art Museum? Could you let me know when we get close?',
      voicePromptVi: 'Xin lỗi, xe buýt này có đi tới Bảo tàng Mỹ thuật không? Gần tới nơi báo giúp tôi nhé?',
      nextDayTeaser: { vi: 'Ngày 4: Xử lý sự cố mất vé, hết tiền thẻ & đi nhầm hướng!', en: 'Day 4: Fixing lost tickets & wrong directions!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại xe buýt và chọn đáp án đúng.', en: 'Listen to the bus dialogue and choose the right answer.' },
        items: [
          {
            id: 'w41d3-q1',
            question: { vi: 'Bảo tàng Mỹ thuật cách đó khoảng mấy trạm?', en: 'About how many stops away is the Art Museum?' },
            options: ['2 stops', '5 stops', '10 stops'],
            correctIndex: 1,
            explanation: { vi: 'Tài xế nói: "It is about five stops from here."', en: 'About 5 stops.' },
          },
          {
            id: 'w41d3-q2',
            question: { vi: 'Hành khách cần bấm nút khi nào?', en: 'When should the passenger press the button?' },
            options: ['Right after passing the library', 'Immediately', 'At the final stop'],
            correctIndex: 0,
            explanation: { vi: 'Tài xế dặn: "press the button right after we pass the library!"', en: 'Right after passing the library.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'transport-troubleshooting',
      title: { vi: 'Xử lý Sự cố: Lỡ tàu, Hết tiền thẻ & Nhầm hướng', en: 'Transport Troubleshooting: Wrong Train & Top-Ups' },
      subtitle: { vi: 'opposite direction, out of balance, machine, valid, validate', en: 'Solve common transit hiccups calmly' },
      goal: {
        vi: 'Hỏi nhân viên nhà ga cách quay lại khi đi nhầm hướng hoặc thẻ không quẹt được.',
        en: 'Ask station staff for help when going the wrong way or having card issues.',
      },
      intro: {
        vi: 'Ai đi tàu điện lần đầu cũng từng đi nhầm chiều ("opposite direction") hoặc thẻ hết tiền ("low balance"). Học ngay cách hỏi để xử lý trong 30 giây!',
        en: 'Everyone boards the wrong direction once in a while! Learn how to ask for help and get back on track quickly.',
      },
      vocab: [
        { en: 'opposite direction', ipa: '/ˈɑː.pə.zɪt dɪˈrek.ʃən/', vi: 'hướng ngược lại', example: 'You need the train in the opposite direction.', exampleVi: 'Bạn cần đi tàu theo hướng ngược lại.' },
        { en: 'low balance', ipa: '/loʊ ˈbæl.əns/', vi: 'số dư thấp (gần hết tiền)', example: 'My transit card has a low balance.', exampleVi: 'Thẻ đi tàu của tôi sắp hết tiền rồi.' },
        { en: 'ticket machine', ipa: '/ˈtɪk.ɪt məˈʃiːn/', vi: 'máy bán vé tự động', example: 'The ticket machine takes both cash and cards.', exampleVi: 'Máy bán vé nhận cả tiền mặt và thẻ.' },
        { en: 'pass', ipa: '/pæs/', vi: 'vé ngày / vé tuần (đi không giới hạn)', example: 'A day pass is cheaper if you ride four times.', exampleVi: 'Vé ngày rẻ hơn nếu bạn đi bốn lượt.' },
        { en: 'on foot', ipa: '/ɑːn fʊt/', vi: 'đi bộ', example: 'From the station, it is five minutes on foot.', exampleVi: 'Từ ga đi bộ mất 5 phút.' },
      ],
      patterns: [
        {
          en: 'I think I took the wrong train. How do I get back to [Central Station]?',
          vi: 'Hình như tôi lên nhầm tàu rồi. Làm sao để quay lại [Ga Trung tâm] ạ?',
        },
        {
          en: 'My card is not working. Could you help me [top it up] at the machine?',
          vi: 'Thẻ của tôi không quẹt được. Bạn giúp tôi [nạp tiền] ở máy được không?',
        },
      ],
      pronunciation: [
        {
          sound: 'opposite /ˈɑː.pə.zɪt/ · direction /dɪˈrek.ʃən/',
          ipa: '/ˈɑː.pə.zɪt · dɪˈrek.ʃən/',
          tip: { vi: 'Opposite nhấn ÁP; direction nhấn RÉK.', en: 'Stress OP in OP-po-zit and REC in di-REC-shuhn.' },
          example: 'opposite direction · ticket machine · day pass',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Excuse me, my transit card did not work at the gate.' },
        { speaker: 'B', text: 'Let me scan it… Oh, you have a low balance. You need two more dollars.' },
        { speaker: 'A', text: 'Aha! Where is the nearest ticket machine to top it up?' },
        { speaker: 'B', text: 'Right next to the exit. Also, if you are riding all day, a day pass is ten dollars.' },
        { speaker: 'A', text: 'A day pass sounds great! Thank you for your help.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại xử lý lỗi thẻ và trả lời câu hỏi.', en: 'Listen to the card issue dialogue and complete the quiz.' },
        { vi: 'Thu âm câu hỏi nhờ giúp nạp tiền hoặc quay lại ga đúng.', en: 'Record yourself asking for help with a transit card.' },
      ],
      voicePromptEn: 'Excuse me, my card has a low balance. Where is the ticket machine to top it up?',
      voicePromptVi: 'Xin lỗi, thẻ của tôi sắp hết tiền. Máy bán vé để nạp thêm tiền ở đâu ạ?',
      nextDayTeaser: { vi: 'Ngày 5: Nói liền mạch 1 phút về cách bạn di chuyển hằng ngày!', en: 'Day 5: 1-minute talk about how you commute!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w41d4-q1',
            question: { vi: 'Tại sao thẻ của hành khách không qua cổng được?', en: 'Why did the passenger’s card not work at the gate?' },
            options: ['It was expired', 'Low balance (needs $2 more)', 'Wrong station'],
            correctIndex: 1,
            explanation: { vi: 'Nhân viên nói: "you have a low balance. You need two more dollars."', en: 'Low balance ($2 more needed).' },
          },
          {
            id: 'w41d4-q2',
            question: { vi: 'Vé ngày (day pass) có giá bao nhiêu?', en: 'How much is a day pass?' },
            options: ['$2', '$8', '$10'],
            correctIndex: 2,
            explanation: { vi: 'Nhân viên nói: "a day pass is ten dollars."', en: '$10.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'week41-monologue-review',
      title: { vi: 'Tổng hợp & Nói 1 phút về Di chuyển & Mua vé', en: 'Review & 1-Minute Commute & Transit Talk' },
      subtitle: { vi: 'Mô tả tuyến đi làm/đi học và mẹo đi phương tiện công cộng', en: 'Describe your commute and transit tips smoothly' },
      goal: {
        vi: 'Kể tự nhiên 1 phút về cách bạn đi lại và hướng dẫn một chặng tàu/xe đơn giản.',
        en: 'Speak smoothly for 1 minute about commuting and giving simple transit directions.',
      },
      intro: {
        vi: 'Ghép "transit card", "transfer", "get off", "platform" vào một bài nói 60 giây thật mạch lạc nhé.',
        en: 'Combine "transit card", "transfer", "get off", and "platform" into a clear 60-second talk.',
      },
      vocab: [
        { en: 'commute', ipa: '/kəˈmjuːt/', vi: 'quãng đường đi làm/đi học hằng ngày', example: 'My morning commute takes forty minutes.', exampleVi: 'Chặng đường đi làm buổi sáng của tôi mất 40 phút.' },
      ],
      patterns: [
        {
          en: 'To get to [work], I take the [subway] from [station], transfer at [stop], and get off at [stop].',
          vi: 'Để đến [chỗ làm], tôi đi [tàu điện] từ [ga], chuyển tuyến ở [trạm] và xuống ở [trạm].',
        },
      ],
      pronunciation: [
        {
          sound: 'commute /kəˈmjuːt/ · get off /ɡet ɑːf/',
          ipa: '/kəˈmjuːt · ɡet ɑːf/',
          tip: { vi: 'Commute nhấn MYOOT: kờ-MIÚT; nối âm "ge-toff".', en: 'Stress MYOOT in com-MUTE; link "ge-toff".' },
          example: 'commute · get off · top up',
        },
      ],
      audioLines: [
        'My daily commute takes about thirty-five minutes by public transport.',
        'I usually top up my transit card on Monday mornings so I never have a low balance.',
        'First, I take the Blue Line from my neighborhood station for five stops.',
        'Then I transfer to the Green Line at Park Street and ride for ten more minutes.',
        'When the train is delayed, I just take the bus instead—it drops me off five minutes from my office on foot.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần.', en: 'Listen to the model commute talk twice.' },
        { vi: 'Thu âm 1 phút kể về cách bạn đi làm/đi học hoặc một chuyến đi tàu.', en: 'Record a 1-minute talk about your commute or a transit trip.' },
      ],
      voicePromptEn: 'My commute takes 35 minutes. I take the Blue Line, transfer at Park Street, and get off near my office.',
      voicePromptVi: 'Tôi đi làm mất 35 phút. Tôi đi Tuyến Xanh dương, chuyển tuyến ở Park Street và xuống gần văn phòng.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill mua vé & hỏi tuyến tàu/xe trong 4 giây!', en: 'Day 6: Speed Drill for public transport!' },
    },
    {
      dayNumber: 6,
      slug: 'week41-speed-drill',
      title: { vi: 'Phản xạ nhanh: Mua vé & Đi Tàu xe', en: 'Speed Drill: Tickets & Transit' },
      subtitle: { vi: 'Phản xạ nhanh tại quầy vé và trên tàu/xe buýt', en: 'Respond fast at ticket counters and stops' },
      goal: {
        vi: 'Trả lời tức thì khi mua vé, hỏi sân ga, chuyển tuyến và kiểm tra trạm.',
        en: 'Reply instantly when buying tickets, checking platforms, and transferring.',
      },
      intro: {
        vi: '5 tình huống giao thông công cộng! Trả lời dứt khoát trong 4–5 giây nhé.',
        en: '5 transit situations! Respond clearly within 4–5 seconds.',
      },
      vocab: [
        { en: 'round-trip', ipa: '/ˌraʊndˈtrɪp/', vi: 'khứ hồi', example: 'One round-trip ticket, please.', exampleVi: 'Cho tôi một vé khứ hồi.' },
      ],
      patterns: [
        {
          en: 'One [round-trip / one-way] ticket to [place], please.',
          vi: 'Cho tôi một vé [khứ hồi / một chiều] đi [nơi], làm ơn.',
        },
      ],
      pronunciation: [
        {
          sound: 'platform · transfer · delayed',
          ipa: '/ˈplæt.fɔːrm · ˈtræns.fɝː · dɪˈleɪd/',
          tip: { vi: 'Nhấn đúng trọng âm để nhân viên nhà ga nghe rõ ngay.', en: 'Clear word stress helps staff understand you immediately.' },
          example: 'platform · transfer · delayed',
        },
      ],
      audioLines: [
        'One-way or round-trip? A round-trip ticket to the airport, please.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill.', en: 'Complete all 5 Speed Drill prompts.' },
      ],
      voicePromptEn: "I'd like a round-trip ticket to Downtown. Which platform does the express train leave from?",
      voicePromptVi: 'Cho tôi vé khứ hồi đi trung tâm. Tàu nhanh khởi hành từ sân ga nào ạ?',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai mua vé & hỏi đường chuyển tuyến tại nhà ga!', en: 'Day 7: Role-play at a busy train station!' },
      speedDrill: [
        {
          id: 'w41-sd1',
          questionEn: 'Ticket agent: One-way or round-trip to Central Station?',
          questionVi: 'Nhân viên hỏi: Bạn mua vé một chiều hay khứ hồi đi Ga Trung tâm?',
          responseSeconds: 4,
          modelAnswerEn: 'A round-trip ticket, please.',
          hintVi: 'Trả lời ngắn gọn kèm "please".',
        },
        {
          id: 'w41-sd2',
          questionEn: 'Ask which platform the next train leaves from.',
          questionVi: 'Hỏi xem chuyến tàu tiếp theo khởi hành từ sân ga nào.',
          responseSeconds: 4,
          modelAnswerEn: 'Which platform does the next train leave from?',
          hintVi: 'Dùng "Which platform...?"',
        },
        {
          id: 'w41-sd3',
          questionEn: 'Ask the bus driver if this bus goes to the airport.',
          questionVi: 'Hỏi tài xế xem xe buýt này có đi ra sân bay không.',
          responseSeconds: 4,
          modelAnswerEn: 'Excuse me, does this bus go to the airport?',
          hintVi: 'Dùng "Does this bus go to...?"',
        },
        {
          id: 'w41-sd4',
          questionEn: 'Tell the staff your transit card is low on balance.',
          questionVi: 'Báo với nhân viên thẻ tàu của bạn sắp hết tiền và hỏi máy nạp.',
          responseSeconds: 5,
          modelAnswerEn: 'My transit card has a low balance. Where can I top it up?',
          hintVi: 'Dùng "low balance" và "top it up".',
        },
        {
          id: 'w41-sd5',
          questionEn: 'Ask if you need to transfer to reach the museum.',
          questionVi: 'Hỏi xem bạn có cần chuyển tuyến để tới bảo tàng không.',
          responseSeconds: 4,
          modelAnswerEn: 'Do I need to transfer anywhere to get to the museum?',
          hintVi: 'Dùng "Do I need to transfer...?"',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week41-roleplay',
      title: { vi: 'Nhập vai: Mua vé & Hỏi tuyến tại Ga Trung tâm', en: 'Role-Play: At the Train Station' },
      subtitle: { vi: 'Hội thoại 8 lượt mua vé, hỏi sân ga & chuyển tuyến', en: '8-turn station counter dialogue with Liam' },
      goal: {
        vi: 'Mua đúng loại vé, hỏi giá vé, sân ga và cách chuyển tuyến trôi chảy.',
        en: 'Buy the right ticket, check platform numbers, and confirm transfers smoothly.',
      },
      intro: {
        vi: 'Bạn đang đứng tại quầy thông tin Ga Trung tâm và muốn đi tới Bảo tàng Lịch sử. Nhân viên Liam sẽ hướng dẫn bạn!',
        en: 'You are at the Central Station ticket booth trying to reach the History Museum. Station agent Liam is ready to help!',
      },
      vocab: [
        { en: 'every ten minutes', ipa: '/ˈev.ri ten ˈmɪn.ɪts/', vi: 'cứ mỗi 10 phút một chuyến', example: 'Trains run every ten minutes.', exampleVi: 'Cứ 10 phút có một chuyến tàu.' },
      ],
      patterns: [
        {
          en: "I'd like a [round-trip] ticket. Do I need to [transfer]?",
          vi: 'Cho tôi vé [khứ hồi]. Tôi có cần [chuyển tuyến] không?',
        },
      ],
      pronunciation: [
        {
          sound: 'every ten minutes · platform three',
          ipa: '/ˈev.ri ten ˈmɪn.ɪts · ˈplæt.fɔːrm θriː/',
          tip: { vi: 'Đọc rõ âm /θ/ trong "three".', en: 'Keep the /θ/ sound clear in "three".' },
          example: 'every ten minutes · platform three · round-trip',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Next in line! How can I help you today?' },
        { speaker: 'B', text: 'Hi! I need to get to the History Museum. Is a day pass better than a round-trip ticket?' },
        { speaker: 'A', text: 'If you are riding more than twice, a day pass is ten dollars and saves money.' },
        { speaker: 'B', text: 'Great, I will take a day pass! Which platform should I go to?' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Liam và tự đánh giá.', en: 'Complete the 8-turn role-play with Liam and self-rate.' },
      ],
      voicePromptEn: "I'd like a day pass, please. Which platform do I use, and do I need to transfer?",
      voicePromptVi: 'Cho tôi một vé ngày nhé. Tôi đi từ sân ga nào và có cần chuyển tuyến không ạ?',
      nextDayTeaser: { vi: 'Tuần 42: Việc nhà & Bảo trì nhà cửa (Chores & Home Maintenance)!', en: 'Week 42: Household Chores & Home Maintenance!' },
      rolePlay: {
        scenario: { vi: 'Mua vé và hỏi đường đi tàu tới bảo tàng tại quầy vé với nhân viên Liam.', en: 'Buying tickets and asking for train directions with station agent Liam.' },
        partnerName: 'Liam',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Good morning! Welcome to Central Station. Where are you heading today?', vi: 'Chào buổi sáng! Chào mừng đến Ga Trung tâm. Hôm nay bạn định đi đâu ạ?' },
          { speaker: 'learner', en: 'Hi! I am heading to the History Museum. Should I get a round-trip ticket or a day pass?', vi: 'Chào bạn! Mình muốn đi Bảo tàng Lịch sử. Mình nên mua vé khứ hồi hay vé ngày nhỉ?', hint: { vi: 'Dùng "heading to", "round-trip" và "day pass".', en: 'Use "heading to", "round-trip", and "day pass".' } },
          { speaker: 'partner', en: 'A round-trip ticket is six dollars, and a day pass is ten. Are you making other stops?', vi: 'Vé khứ hồi 6 đô, còn vé ngày là 10 đô. Bạn có đi thêm chặng nào nữa không?' },
          { speaker: 'learner', en: 'Just there and back, so a round-trip ticket is great! Which platform does the train leave from?', vi: 'Mình chỉ đi và về thôi, nên vé khứ hồi là ổn ạ! Tàu khởi hành từ sân ga nào thế?', hint: { vi: 'Dùng "round-trip ticket" và "Which platform...?"', en: 'Use "round-trip ticket" and "Which platform...?"' } },
          { speaker: 'partner', en: 'Take the Blue Line from Platform 3. Trains run every ten minutes.', vi: 'Bạn đi Tuyến Xanh dương từ Sân ga số 3 nhé. Cứ 10 phút có một chuyến.' },
          { speaker: 'learner', en: 'Got it. Do I need to transfer anywhere, or is it a direct train?', vi: 'Rõ rồi. Mình có cần chuyển tuyến ở đâu không, hay là tàu đi thẳng?', hint: { vi: 'Dùng "transfer".', en: 'Use "transfer".' } },
          { speaker: 'partner', en: 'Transfer at Park Street after three stops, then get off at Museum Square.', vi: 'Chuyển tuyến ở ga Park Street sau ba trạm, rồi xuống ở trạm Museum Square nhé.' },
          { speaker: 'learner', en: 'Thank you so much! By the way, can I also top up my transit card at the machine?', vi: 'Cảm ơn bạn nhiều! À nhân tiện, mình nạp thêm tiền vào thẻ tàu ở máy được chứ?', hint: { vi: 'Dùng "top up" và "transit card".', en: 'Use "top up" and "transit card".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w41-c1', label: { vi: 'Phân biệt & chọn đúng one-way / round-trip / day pass', en: 'Chosen the right ticket type' }, description: { vi: 'Hỏi giá và chọn đúng nhu cầu đi lại.', en: 'Asked fares and picked the right ticket.' }, maxPoints: 5 },
        { id: 'w41-c2', label: { vi: 'Hỏi rõ sân ga (platform) và chuyển tuyến (transfer)', en: 'Asked clearly about platform & transfers' }, description: { vi: 'Xác nhận được tuyến và trạm chuyển.', en: 'Confirmed line and transfer stop.' }, maxPoints: 5 },
        { id: 'w41-c3', label: { vi: 'Phát âm rõ "platform", "transfer", "round-trip"', en: 'Clear transit vocabulary pronunciation' }, description: { vi: 'Nhấn đúng trọng âm và nói trôi chảy.', en: 'Accurate stress and smooth delivery.' }, maxPoints: 5 },
      ],
    },
  ],
});

export const WEEKS_37_TO_41: LessonDay[] = [
  ...WEEK_37,
  ...WEEK_38,
  ...WEEK_39,
  ...WEEK_40,
  ...WEEK_41,
];
