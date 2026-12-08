import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_47 = buildWeekLessons({
  weekNumber: 47,
  level: 'Level A1→A2',
  weekTitleVi: 'Kể chuyện cuối tuần dài',
  weekTitleEn: 'Storytelling in the Past: ago, last, in 2023',
  days: [
    {
      dayNumber: 1,
      slug: 'time-markers-past-story',
      title: { vi: 'Mốc thời gian kể chuyện (ago, last, in 2023)', en: 'Past Time Markers: ago, last, in 2023' },
      subtitle: { vi: 'two days ago, last weekend, in 2023, long weekend, road trip', en: 'Anchor your past stories clearly in time' },
      goal: {
        vi: 'Mở đầu câu chuyện quá khứ bằng mốc thời gian rõ ràng với ago, last và in + năm.',
        en: 'Open a past story with clear time markers using ago, last, and in + year.',
      },
      intro: {
        vi: 'Bước sang Level A1→A2, bạn sẽ không chỉ nói một câu rời rạc mà kể thành câu chuyện hoàn chỉnh! Hôm nay ta học 3 mốc thời gian vàng để mở đầu câu chuyện.',
        en: 'Welcome to Level A1→A2! Today you learn the three golden time markers to anchor any past story.',
      },
      vocab: [
        { en: 'ago', ipa: '/əˈɡoʊ/', vi: 'cách đây', example: 'I went to Da Lat two months ago.' },
        { en: 'last weekend', ipa: '/læst ˈwiːk.end/', vi: 'cuối tuần trước', example: 'Last weekend, we drove to the beach.' },
        { en: 'long weekend', ipa: '/lɔːŋ ˈwiːk.end/', vi: 'kỳ nghỉ cuối tuần dài', example: 'We had a three-day long weekend.' },
        { en: 'road trip', ipa: '/ˈroʊd trɪp/', vi: 'chuyến đi phượt bằng ô tô', example: 'Our road trip was exhausting but fun.' },
        { en: 'in 2023', ipa: '/ɪn ˌtwen.ti ˈtwen.ti θriː/', vi: 'vào năm 2023', example: 'I visited Japan in 2023.' },
      ],
      patterns: [
        {
          en: '[Two weeks ago], I went on a [road trip] with my friends.',
          vi: '[Hai tuần trước], tôi đã đi [phượt] cùng bạn bè.',
        },
        {
          en: 'Last [summer], we stayed in a small town by the sea.',
          vi: 'Mùa [hè] năm ngoái, chúng tôi ở tại một thị trấn nhỏ ven biển.',
        },
      ],
      pronunciation: [
        {
          sound: 'ago /əˈɡoʊ/ · road /roʊd/',
          tip: {
            vi: 'Âm /oʊ/ trong a-GO và ROAD tròn môi nhẹ ở cuối (gâu, râu-đ), không đọc là "a-go" cứng.',
            en: 'Round your lips at the end of /oʊ/ in a-GO and ROAD.',
          },
          example: 'two days ago · road trip · last weekend',
        },
      ],
      audioLines: [
        'Last weekend, my friends and I went on a short road trip.',
        'We left the city three days ago at six in the morning.',
        'I first visited that beach town in 2023.',
        'It was a long weekend, so we had plenty of time to relax.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và trả lời câu hỏi kiểm tra.', en: 'Listen to the 4 lines and answer the quiz.' },
        { vi: 'Thu âm 2 câu kể về một chuyến đi gần đây dùng ago hoặc last.', en: 'Record 2 sentences about a recent trip using ago or last.' },
      ],
      voicePromptEn: 'Last weekend, I went on a road trip. I visited that place two years ago.',
      voicePromptVi: 'Cuối tuần trước mình đã đi phượt. Mình từng đến nơi đó cách đây hai năm.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe sâu – Kể lại chuỗi sự việc theo thứ tự!', en: 'Day 2: Deep Listening – Sequencing events!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn mốc thời gian đúng.', en: 'Listen and pick the correct time marker.' },
        items: [
          {
            id: 'w47d1-q1',
            question: { vi: 'Người nói lần đầu đến thị trấn biển đó khi nào?', en: 'When did the speaker first visit the beach town?' },
            options: ['Three days ago', 'Last weekend', 'In 2023'],
            correctIndex: 2,
            explanation: { vi: 'Câu 3 nói: "I first visited that beach town in 2023."', en: 'Line 3 states: "I first visited that beach town in 2023."' },
          },
        ],
      },
    },
    {
      dayNumber: 2,
      slug: 'sequencing-past-events',
      title: { vi: 'Nghe sâu: Kể chuyện theo trình tự (First, Then, Finally)', en: 'Deep Listening: Sequencing a Story' },
      subtitle: { vi: 'first, then, after that, finally, get lost', en: 'Connect past events smoothly in order' },
      goal: {
        vi: 'Nghe hiểu và nắm bắt trình tự sự việc trong một câu chuyện cuối tuần.',
        en: 'Follow the exact sequence of events in a weekend story.',
      },
      intro: {
        vi: 'Muốn người nghe không bị rối khi bạn kể chuyện, hãy dùng các từ nối trình tự: First → Then → After that → Finally.',
        en: 'Keep your listener engaged by connecting events with First, Then, After that, and Finally.',
      },
      vocab: [
        { en: 'first', ipa: '/fɝːst/', vi: 'đầu tiên là', example: 'First, we stopped for iced coffee.' },
        { en: 'after that', ipa: '/ˈæf.tɚ ðæt/', vi: 'sau đó', example: 'After that, we walked along the river.' },
        { en: 'get lost', ipa: '/ɡet lɔːst/', vi: 'bị lạc đường', example: 'We got lost near the old market.' },
        { en: 'finally', ipa: '/ˈfaɪ.nəl.i/', vi: 'cuối cùng thì', example: 'Finally, we found our hotel at 8 p.m.' },
      ],
      patterns: [
        {
          en: 'First, we [rented bikes]. Then, we [rode to the lake]. Finally, we [had dinner].',
          vi: 'Đầu tiên, tụi mình [thuê xe đạp]. Rồi tụi mình [đạp ra hồ]. Cuối cùng, tụi mình [ăn tối].',
        },
      ],
      pronunciation: [
        {
          sound: 'first /fɝːst/ · finally /ˈfaɪ.nəl.i/',
          tip: {
            vi: 'Đừng quên âm cuối /st/ trong FIRST. Finally đọc 3 âm tiết rõ: FAI-nờ-li.',
            en: 'Keep the /st/ ending in FIRST; pronounce FIN-al-ly in three clear beats.',
          },
          example: 'first · after that · got lost · finally',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'How was your long weekend in Ninh Binh?' },
        { speaker: 'B', text: 'It was unforgettable! First, we took a boat tour early in the morning.' },
        { speaker: 'B', text: 'Then, we rented bicycles and got lost in a small village.' },
        { speaker: 'A', text: 'Oh no! How did you get back?' },
        { speaker: 'B', text: 'A kind farmer showed us the way. Finally, we made it back before sunset.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại 2 lần và trả lời 2 câu hỏi trình tự.', en: 'Listen twice and answer the 2 sequence questions.' },
      ],
      voicePromptEn: 'First, we took a boat tour. Then, we got lost. Finally, a farmer helped us.',
      voicePromptVi: 'Đầu tiên tụi mình đi thuyền. Sau đó bị lạc. Cuối cùng có bác nông dân giúp.',
      nextDayTeaser: { vi: 'Ngày 3: Động từ bất quy tắc hay gặp khi kể chuyện!', en: 'Day 3: Must-know irregular verbs in stories!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn trình tự đúng.', en: 'Listen and choose the correct event order.' },
        items: [
          {
            id: 'w47d2-q1',
            question: { vi: 'Việc gì xảy ra NGAY SAU KHI họ đi thuyền?', en: 'What happened right after the boat tour?' },
            options: ['Họ ăn tối tại khách sạn', 'Họ thuê xe đạp và bị lạc', 'Họ về thẳng thành phố'],
            correctIndex: 1,
            explanation: { vi: 'Nhân vật B nói: "Then, we rented bicycles and got lost in a small village."', en: 'Speaker B says they rented bikes and got lost.' },
          },
          {
            id: 'w47d2-q2',
            question: { vi: 'Ai đã chỉ đường giúp họ?', en: 'Who showed them the way back?' },
            options: ['Một cảnh sát', 'Một bác nông dân tốt bụng', 'Nhân viên khách sạn'],
            correctIndex: 1,
            explanation: { vi: '"A kind farmer showed us the way."', en: 'A kind farmer helped them.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'irregular-verbs-storytelling',
      title: { vi: 'Động từ bất quy tắc khi kể chuyện (went, saw, took, felt)', en: 'Irregular Verbs in Stories' },
      subtitle: { vi: 'went, saw, took, felt, spent, woke up', en: 'Tell vivid past stories without hesitation' },
      goal: {
        vi: 'Dùng trôi chảy 6 động từ bất quy tắc phổ biến nhất trong văn kể chuyện.',
        en: 'Use 6 high-frequency irregular past verbs naturally in stories.',
      },
      intro: {
        vi: 'Khi kể chuyện cuối tuần, 80% câu của bạn sẽ xoay quanh vài động từ quen thuộc: đi (went), thấy (saw), chụp ảnh (took), cảm thấy (felt), dành thời gian (spent).',
        en: 'Most weekend stories rely on a core set of irregular verbs: went, saw, took, felt, spent, and woke up.',
      },
      vocab: [
        { en: 'woke up', ipa: '/woʊk ʌp/', vi: 'đã thức dậy', example: 'We woke up at 5 a.m. to catch the sunrise.' },
        { en: 'took photos', ipa: '/tʊk ˈfoʊ.toʊz/', vi: 'đã chụp ảnh', example: 'I took dozens of photos on the bridge.' },
        { en: 'felt', ipa: '/felt/', vi: 'đã cảm thấy', example: 'I felt completely refreshed after the trip.' },
        { en: 'spent', ipa: '/spent/', vi: 'đã dành (thời gian/tiền)', example: 'We spent two hours at the night market.' },
        { en: 'saw', ipa: '/sɔː/', vi: 'đã nhìn thấy', example: 'We saw a rainbow over the valley.' },
      ],
      patterns: [
        {
          en: 'We woke up early, [saw the sunrise], and [took lots of photos].',
          vi: 'Tụi mình dậy sớm, [ngắm bình minh] và [chụp rất nhiều ảnh].',
        },
        {
          en: 'I spent [the whole afternoon] at [the museum] and felt [inspired].',
          vi: 'Mình đã dành [cả buổi chiều] ở [bảo tàng] và cảm thấy [đầy cảm hứng].',
        },
      ],
      pronunciation: [
        {
          sound: 'saw /sɔː/ · took /tʊk/ · felt /felt/',
          tip: {
            vi: 'TOOK đọc ngắn gọn /tʊk/ (giống look), không kéo dài thành "túc". FELT có âm /t/ bật nhẹ cuối.',
            en: 'Keep TOOK short like "book", and tap the final /t/ in FELT.',
          },
          example: 'woke up · took photos · felt · spent',
        },
      ],
      audioLines: [
        'On Sunday morning, we woke up at 5:30.',
        'We walked up the hill and saw the sunrise over the clouds.',
        'I took so many photos with my phone.',
        'We spent the rest of the day resting, and everyone felt happy.',
      ],
      missionSteps: [
        { vi: 'Nghe và chọn động từ quá khứ đúng.', en: 'Listen and pick the right irregular verb.' },
        { vi: 'Đọc to 4 câu kể lại buổi sáng chủ nhật.', en: 'Read aloud the 4 Sunday morning sentences.' },
      ],
      voicePromptEn: 'We woke up early, saw the sunrise, took photos, and felt amazing.',
      voicePromptVi: 'Tụi mình dậy sớm, ngắm bình minh, chụp ảnh và cảm thấy tuyệt vời.',
      nextDayTeaser: { vi: 'Ngày 4: Cảm xúc & Bình luận về câu chuyện (What a surprise!)', en: 'Day 4: Reacting & commenting on past stories!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe audio và trả lời câu hỏi.', en: 'Listen and answer the questions.' },
        items: [
          {
            id: 'w47d3-q1',
            question: { vi: 'Họ thức dậy lúc mấy giờ sáng Chủ nhật?', en: 'What time did they wake up on Sunday?' },
            options: ['5:00', '5:30', '6:30'],
            correctIndex: 1,
            explanation: { vi: 'Audio nói: "On Sunday morning, we woke up at 5:30."', en: 'They woke up at 5:30.' },
          },
          {
            id: 'w47d3-q2',
            question: { vi: 'Họ đã làm gì trên đồi?', en: 'What did they do on the hill?' },
            options: ['Ngắm bình minh trên mây', 'Ăn sáng tại quán cà phê', 'Thuê xe máy'],
            correctIndex: 0,
            explanation: { vi: '"We walked up the hill and saw the sunrise over the clouds."', en: 'They saw the sunrise over the clouds.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'reacting-to-stories',
      title: { vi: 'Nghe sâu: Phản hồi & Bày tỏ cảm xúc khi nghe chuyện', en: 'Deep Listening: Reacting to Stories' },
      subtitle: { vi: 'unforgettable, exhausted, worth it, No way!, Sounds amazing', en: 'Keep conversations alive with natural reactions' },
      goal: {
        vi: 'Hiểu và dùng các câu cảm thán tự nhiên khi nghe bạn bè kể chuyện.',
        en: 'Understand and use natural reactions when listening to someone’s story.',
      },
      intro: {
        vi: 'Kể chuyện hay chỉ là một nửa; biết phản hồi đúng lúc ("No way!", "Was it worth it?") giúp bạn giao tiếp tự nhiên như người bản xứ.',
        en: 'Great storytelling is two-way: reacting naturally keeps the conversation flowing.',
      },
      vocab: [
        { en: 'unforgettable', ipa: '/ˌʌn.fɚˈɡet̬.ə.bəl/', vi: 'khó quên', example: 'The concert was unforgettable.' },
        { en: 'exhausted', ipa: '/ɪɡˈzɑː.stɪd/', vi: 'kiệt sức', example: 'I was exhausted after the hike.' },
        { en: 'worth it', ipa: '/wɝːθ ɪt/', vi: 'đáng công / bõ công', example: 'The climb was hard, but totally worth it.' },
        { en: 'No way!', ipa: '/noʊ weɪ/', vi: 'Thật á! / Không thể tin nổi!', example: 'You met your old teacher there? No way!' },
      ],
      patterns: [
        {
          en: 'We were [exhausted], but the view was totally [worth it]!',
          vi: 'Tụi mình [kiệt sức] luôn, nhưng cảnh đẹp hoàn toàn [bõ công]!',
        },
        {
          en: 'No way! What happened next?',
          vi: 'Thật á! Rồi chuyện gì xảy ra tiếp theo?',
        },
      ],
      pronunciation: [
        {
          sound: 'worth it /wɝːθ ɪt/ · exhausted /ɪɡˈzɑː.stɪd/',
          tip: {
            vi: 'WORTH có âm /θ/ đặt nhẹ đầu lưỡi giữa hai răng, nối sang IT thành "wơ-thịt".',
            en: 'Link the /θ/ in WORTH smoothly into IT: "wor-thit".',
          },
          example: 'worth it · exhausted · unforgettable',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Did you enjoy your trip to Ha Giang last month?' },
        { speaker: 'B', text: 'Yes! We rode motorbikes for six hours a day. I was exhausted.' },
        { speaker: 'A', text: 'Six hours? No way! Was it worth it?' },
        { speaker: 'B', text: 'One hundred percent worth it. The mountains were unforgettable.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và hoàn thành bài kiểm tra.', en: 'Listen to the dialogue and complete the quiz.' },
      ],
      voicePromptEn: 'We rode for six hours and felt exhausted, but it was totally worth it!',
      voicePromptVi: 'Tụi mình chạy xe 6 tiếng mệt lử, nhưng hoàn toàn bõ công!',
      nextDayTeaser: { vi: 'Ngày 5: Ghép thành câu chuyện cuối tuần 4 câu hoàn chỉnh!', en: 'Day 5: Tell a complete 4-sentence weekend story!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án chính xác.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w47d4-q1',
            question: { vi: 'Họ chạy xe máy bao nhiêu tiếng mỗi ngày?', en: 'How many hours a day did they ride?' },
            options: ['4 tiếng', '5 tiếng', '6 tiếng'],
            correctIndex: 2,
            explanation: { vi: '"We rode motorbikes for six hours a day."', en: 'Six hours a day.' },
          },
          {
            id: 'w47d4-q2',
            question: { vi: 'Người B cảm thấy chuyến đi thế nào?', en: 'How did Speaker B feel about the trip?' },
            options: ['Mệt nhưng rất đáng công', 'Chán và không muốn quay lại', 'Quá đắt đỏ'],
            correctIndex: 0,
            explanation: { vi: '"I was exhausted... One hundred percent worth it."', en: 'Exhausted, yet 100% worth it.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'full-weekend-narrative',
      title: { vi: 'Ghép mạch: Kể trọn vẹn câu chuyện cuối tuần dài', en: 'Putting It Together: A Full Weekend Story' },
      subtitle: { vi: 'Mở đầu (ago/last) + Trình tự (First/Then) + Cảm xúc (worth it)', en: 'Combine time markers, sequence & feelings' },
      goal: {
        vi: 'Kể liền mạch một câu chuyện cuối tuần 4–5 câu có đầu, thân và kết.',
        en: 'Deliver a smooth 4–5 sentence weekend story with beginning, middle, and end.',
      },
      intro: {
        vi: 'Hôm nay bạn ghép toàn bộ công cụ Tuần 47 lại: Mốc thời gian + Trình tự + Động từ bất quy tắc + Cảm xúc kết thúc.',
        en: 'Today you combine every tool from Week 47 into one cohesive mini-story.',
      },
      vocab: [
        { en: 'by the lake', ipa: '/baɪ ðə leɪk/', vi: 'bên bờ hồ', example: 'We had a picnic by the lake.' },
        { en: 'on the way back', ipa: '/ɑːn ðə weɪ bæk/', vi: 'trên đường về', example: 'On the way back, it started to rain.' },
        { en: 'cheer up', ipa: '/tʃɪr ʌp/', vi: 'vui lên / phấn chấn lên', example: 'Hot soup cheered us up.' },
      ],
      patterns: [
        {
          en: 'Last [holiday], we went to [Da Lat]. First, we [visited a farm]. On the way back, [it rained], but we still had a great time.',
          vi: 'Kỳ [nghỉ] vừa rồi, tụi mình đi [Đà Lạt]. Đầu tiên tụi mình [thăm nông trại]. Trên đường về [trời mưa], nhưng vẫn rất vui.',
        },
      ],
      pronunciation: [
        {
          sound: 'on the way back',
          tip: {
            vi: 'Đọc liền cụm "on-thờ-wây-bæk", nhấn nhẹ vào WAY và BACK.',
            en: 'Say "on the WAY BACK" as one smooth phrase, stressing WAY and BACK.',
          },
          example: 'by the lake · on the way back · cheer up',
        },
      ],
      audioLines: [
        'Three weeks ago, I had a long weekend in Da Lat with my cousin.',
        'First, we drank hot soy milk and walked around Xuan Huong Lake.',
        'Then, we rode to a pine forest and took tons of photos.',
        'On the way back, it rained heavily, so we were soaking wet.',
        'Still, it was an unforgettable trip and totally worth it!',
      ],
      missionSteps: [
        { vi: 'Nghe câu chuyện mẫu 5 câu và nhắc lại theo nhịp.', en: 'Listen to the 5-line story and shadow the rhythm.' },
        { vi: 'Thu âm câu chuyện cuối tuần của riêng bạn.', en: 'Record your own weekend story.' },
      ],
      voicePromptEn: 'Two weeks ago, I went to Da Lat. First, we walked by the lake. On the way back, it rained, but it was worth it!',
      voicePromptVi: 'Hai tuần trước mình đi Đà Lạt. Đầu tiên tụi mình đi dạo bên hồ. Trên đường về trời mưa, nhưng vẫn rất đáng!',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill – Phản xạ kể chuyện quá khứ trong 5 giây!', en: 'Day 6: Speed Drill – Past storytelling in 5 seconds!' },
    },
    {
      dayNumber: 6,
      slug: 'week47-speed-drill',
      title: { vi: 'Speed Drill: Phản xạ kể chuyện quá khứ', en: 'Speed Drill: Past Storytelling' },
      subtitle: { vi: 'Trả lời nhanh 4 câu hỏi về chuyến đi & cuối tuần', en: '4 rapid-fire prompts about past trips' },
      goal: {
        vi: 'Phản xạ nói mốc thời gian, trình tự và cảm xúc quá khứ dưới 5 giây.',
        en: 'Respond with past time markers, sequence, and feelings in under 5 seconds.',
      },
      intro: {
        vi: 'Không nghĩ ngợi lâu! Đọc tình huống và bật ngay câu trả lời có thì quá khứ chuẩn xác.',
        en: 'Think fast! Respond to each prompt with clear past-tense storytelling.',
      },
      vocab: [
        { en: 'a few days ago', ipa: '/ə fjuː deɪz əˈɡoʊ/', vi: 'vài ngày trước', example: 'I got back a few days ago.' },
        { en: 'highlight', ipa: '/ˈhaɪ.laɪt/', vi: 'điểm nhấn đáng nhớ nhất', example: 'The boat ride was the highlight.' },
      ],
      patterns: [
        {
          en: 'The highlight of my trip was [watching the sunset].',
          vi: 'Điểm nhấn của chuyến đi là [ngắm hoàng hôn].',
        },
      ],
      pronunciation: [
        {
          sound: 'highlight /ˈhaɪ.laɪt/',
          tip: {
            vi: 'Nhấn âm đầu HAI: HAI-lai-t.',
            en: 'Stress HIGH in HIGH-light.',
          },
          example: 'highlight · a few days ago · worth it',
        },
      ],
      audioLines: [
        'Last weekend, I went camping. It was exhausting, but totally worth it!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành cả 4 lượt Speed Drill đúng thời gian.', en: 'Complete all 4 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'Two weeks ago, I went to the mountains. The highlight was the sunrise!',
      voicePromptVi: 'Hai tuần trước mình lên núi. Điểm nhấn là lúc ngắm bình minh!',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai kể chuyện cuối tuần dài với bạn đồng nghiệp!', en: 'Day 7: Role-play telling your coworker about your long weekend!' },
      speedDrill: [
        { id: 'w47-sd1', promptEn: 'When did you last take a trip?', promptVi: 'Lần gần nhất bạn đi du lịch là khi nào?', sampleAnswerEn: 'I went to Da Nang two months ago.', sampleAnswerVi: 'Mình đi Đà Nẵng cách đây hai tháng.', targetSeconds: 4 },
        { id: 'w47-sd2', promptEn: 'What did you do first on your last day off?', promptVi: 'Ngày nghỉ vừa rồi việc đầu tiên bạn làm là gì?', sampleAnswerEn: 'First, I slept in and drank iced coffee.', sampleAnswerVi: 'Đầu tiên mình ngủ nướng rồi uống cà phê đá.', targetSeconds: 5 },
        { id: 'w47-sd3', promptEn: 'Did anything unexpected happen?', promptVi: 'Có chuyện gì bất ngờ xảy ra không?', sampleAnswerEn: 'Yes, we got lost on the way back!', sampleAnswerVi: 'Có, tụi mình bị lạc trên đường về!', targetSeconds: 4 },
        { id: 'w47-sd4', promptEn: 'Was the long trip worth it?', promptVi: 'Chuyến đi xa đó có đáng công không?', sampleAnswerEn: 'I was exhausted, but it was totally worth it.', sampleAnswerVi: 'Mệt lắm nhưng hoàn toàn bõ công.', targetSeconds: 5 },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week47-roleplay',
      title: { vi: 'Nhập vai: Kể chuyện cuối tuần dài tại văn phòng', en: 'Role-Play: Sharing Your Long Weekend' },
      subtitle: { vi: 'Hội thoại 4 lượt với đồng nghiệp Emma', en: '4-turn storytelling chat with coworker Emma' },
      goal: {
        vi: 'Kể lại kỳ nghỉ cuối tuần dài tự nhiên với mốc thời gian, trình tự và cảm xúc.',
        en: 'Share your long weekend story naturally with time markers, sequence, and feelings.',
      },
      intro: {
        vi: 'Sáng thứ Hai gặp đồng nghiệp Emma ở quầy cà phê. Hãy kể cô ấy nghe về chuyến đi cuối tuần dài vừa rồi nhé!',
        en: 'It’s Monday morning by the coffee machine. Tell your coworker Emma all about your long weekend!',
      },
      vocab: [
        { en: 'sounds amazing', ipa: '/saʊndz əˈmeɪ.zɪŋ/', vi: 'nghe tuyệt quá', example: 'A beach road trip? Sounds amazing!' },
      ],
      patterns: [
        {
          en: 'Last weekend, I [went to Vung Tau]. First, we [swam], and finally we [ate seafood].',
          vi: 'Cuối tuần rồi mình [đi Vũng Tàu]. Đầu tiên tụi mình [bơi], cuối cùng [ăn hải sản].',
        },
      ],
      pronunciation: [
        {
          sound: 'sounds amazing',
          tip: {
            vi: 'Nối âm /z/ của SOUNDS sang AMAZING: "sao-dzờ-MÂY-zing".',
            en: 'Link the /z/ in SOUNDS into a-MAZ-ing.',
          },
          example: 'sounds amazing · last weekend · worth it',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Morning! How was your long weekend?' },
        { speaker: 'B', text: 'It was great! Three days ago, I went on a road trip to Phan Thiet.' },
        { speaker: 'A', text: 'Nice! What did you do there?' },
        { speaker: 'B', text: 'First, we visited the sand dunes. Then, we got lost looking for dinner, but a local helped us!' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 4 lượt nhập vai cùng Emma và tự chấm điểm.', en: 'Finish the 4-turn role-play with Emma and self-rate.' },
      ],
      voicePromptEn: 'Last weekend, I went on a road trip. First, we saw the beach. It was unforgettable!',
      voicePromptVi: 'Cuối tuần trước mình đi phượt. Đầu tiên tụi mình ra biển. Thật khó quên!',
      nextDayTeaser: { vi: 'Tuần 48: Chuyện đang xảy ra thì có việc xen vào (was/were + V-ing)!', en: 'Week 48: Past Continuous – When things interrupted!' },
      rolePlay: {
        scenario: { vi: 'Trò chuyện sáng thứ Hai với đồng nghiệp Emma về cuối tuần dài.', en: 'Monday morning coffee chat with coworker Emma about your long weekend.' },
        partnerName: 'Emma',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Hey! You look refreshed. How was your long weekend?', vi: 'Chào! Trông bạn tươi tỉnh quá. Cuối tuần dài vừa rồi thế nào?' },
          { speaker: 'learner', en: 'It was awesome! Three days ago, I went on a road trip with friends.', vi: 'Tuyệt lắm! Cách đây 3 ngày mình đi phượt cùng bạn bè.' },
          { speaker: 'partner', en: 'No way! Where did you go and what did you do?', vi: 'Thật á! Bạn đi đâu và làm gì thế?' },
          { speaker: 'learner', en: 'We went to the mountains. First, we woke up early to see the sunrise, and it was totally worth it!', vi: 'Tụi mình lên núi. Đầu tiên tụi mình dậy sớm ngắm bình minh, hoàn toàn bõ công luôn!' },
        ],
      },
      rubricCriteria: [
        { id: 'w47-c1', label: { vi: 'Dùng đúng mốc thời gian (ago / last / in 2023)', en: 'Used past time markers (ago / last / in 2023)' }, description: { vi: 'Mở đầu câu chuyện rõ ràng về thời điểm.', en: 'Anchored the story clearly in time.' }, maxPoints: 5 },
        { id: 'w47-c2', label: { vi: 'Kể mạch lạc với First / Then / Finally và cảm xúc', en: 'Sequenced events & shared feelings naturally' }, description: { vi: 'Kết nối được ít nhất 2 sự việc và nêu cảm nhận.', en: 'Connected at least 2 events and shared a feeling.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_48 = buildWeekLessons({
  weekNumber: 48,
  level: 'Level A1→A2',
  weekTitleVi: 'Chuyện đang xảy ra thì có việc xen vào',
  weekTitleEn: 'Past Continuous: was/were + V-ing + when/while',
  days: [
    {
      dayNumber: 1,
      slug: 'was-were-ving-background',
      title: { vi: 'Khung cảnh đang diễn ra (was / were + V-ing)', en: 'Setting the Scene: was / were + V-ing' },
      subtitle: { vi: 'I was walking, we were eating, raining heavily, at that moment', en: 'Describe an action in progress in the past' },
      goal: {
        vi: 'Dùng was/were + V-ing để tả hành động đang diễn ra tại một thời điểm trong quá khứ.',
        en: 'Use was/were + V-ing to describe an ongoing action at a past moment.',
      },
      intro: {
        vi: 'Khi kể chuyện, ngoài việc liệt kê "tôi đã làm A", bạn cần tả bối cảnh "lúc đó tôi đang làm A". Công thức rất gọn: I/he/she + was + V-ing; you/we/they + were + V-ing.',
        en: 'Make your stories cinematic by setting the background scene with was/were + V-ing.',
      },
      vocab: [
        { en: 'was walking', ipa: '/wəz ˈwɔː.kɪŋ/', vi: 'đang đi bộ', example: 'I was walking home at 6 p.m.' },
        { en: 'were having dinner', ipa: '/wɚ ˈhæv.ɪŋ ˈdɪn.ɚ/', vi: 'đang ăn tối', example: 'We were having dinner when you called.' },
        { en: 'raining heavily', ipa: '/ˈreɪ.nɪŋ ˈhev.əl.i/', vi: 'đang mưa rất to', example: 'It was raining heavily outside.' },
        { en: 'at that moment', ipa: '/æt ðæt ˈmoʊ.mənt/', vi: 'vào đúng lúc đó', example: 'At that moment, the lights went out.' },
      ],
      patterns: [
        {
          en: 'At [8 p.m. last night], I was [watching a movie] at home.',
          vi: 'Vào [8 giờ tối qua], tôi đang [xem phim] ở nhà.',
        },
        {
          en: 'They were [waiting for the bus] in the rain.',
          vi: 'Họ đang [đợi xe buýt] dưới trời mưa.',
        },
      ],
      pronunciation: [
        {
          sound: 'was /wəz/ · were /wɚ/',
          tip: {
            vi: 'Trong câu thường, WAS đọc lướt nhẹ là "wơz", WERE đọc là "wơ" (không đọc nặng "oát / que").',
            en: 'In natural speech, reduce WAS to /wəz/ and WERE to /wɚ/.',
          },
          example: 'I was walking · We were eating',
        },
      ],
      audioLines: [
        'At 7 p.m. yesterday, I was cooking dinner in the kitchen.',
        'My sister was talking on the phone in the living room.',
        'Outside, it was raining heavily.',
        'At that moment, our neighbor knocked on the door.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mô tả bối cảnh và làm bài tập nhỏ.', en: 'Listen to the 4 scene-setting lines and complete the quiz.' },
        { vi: 'Thu âm 2 câu nói bạn đang làm gì lúc 8 giờ tối qua.', en: 'Record what you were doing at 8 p.m. last night.' },
      ],
      voicePromptEn: 'At 8 p.m. last night, I was studying English, and it was raining outside.',
      voicePromptVi: 'Lúc 8 giờ tối qua mình đang học tiếng Anh, ngoài trời thì đang mưa.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe sâu – Đang làm gì thì có việc xen vào (when)!', en: 'Day 2: Deep Listening – Interruptions with WHEN!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn hoạt động đúng.', en: 'Listen and choose the correct ongoing action.' },
        items: [
          {
            id: 'w48d1-q1',
            question: { vi: 'Lúc 7 giờ tối qua, người nói đang làm gì?', en: 'What was the speaker doing at 7 p.m. yesterday?' },
            options: ['Đang nói chuyện điện thoại', 'Đang nấu bữa tối', 'Đang dắt chó đi dạo'],
            correctIndex: 1,
            explanation: { vi: '"At 7 p.m. yesterday, I was cooking dinner in the kitchen."', en: 'Cooking dinner in the kitchen.' },
          },
        ],
      },
    },
    {
      dayNumber: 2,
      slug: 'interruption-with-when',
      title: { vi: 'Nghe sâu: Đang làm thì có việc xen vào (when + V2)', en: 'Deep Listening: Interruptions with WHEN' },
      subtitle: { vi: 'was/were + V-ing + when + Past Simple', en: 'Combine ongoing actions with sudden events' },
      goal: {
        vi: 'Phân biệt hành động nền (đang xảy ra) và hành động xen vào (ngắn, bất ngờ) khi nghe.',
        en: 'Distinguish the background action from the interrupting event when listening.',
      },
      intro: {
        vi: 'Công thức kinh điển: Hành động dài đang diễn ra (was/were + V-ing) + WHEN + Hành động ngắn cắt ngang (V2/ed). Ví dụ: I was sleeping when my alarm rang.',
        en: 'Classic structure: Background action (was/were + V-ing) + WHEN + sudden event (Past Simple).',
      },
      vocab: [
        { en: 'power went out', ipa: '/ˈpaʊ.ɚ went aʊt/', vi: 'bị mất điện', example: 'The power went out while we were watching TV.' },
        { en: 'dropped', ipa: '/drɑːpt/', vi: 'làm rơi', example: 'I dropped my keys when I was running.' },
        { en: 'rang', ipa: '/ræŋ/', vi: 'đã reo (chuông/điện thoại)', example: 'My phone rang when I was driving.' },
        { en: 'suddenly', ipa: '/ˈsʌd.ən.li/', vi: 'đột nhiên', example: 'Suddenly, a dog ran across the street.' },
      ],
      patterns: [
        {
          en: 'I was [taking a shower] when [my phone rang].',
          vi: 'Tôi đang [tắm] thì [điện thoại reo].',
        },
        {
          en: 'We were [working on the report] when [the power went out].',
          vi: 'Tụi mình đang [làm báo cáo] thì [mất điện].',
        },
      ],
      pronunciation: [
        {
          sound: 'dropped /drɑːpt/ · suddenly /ˈsʌd.ən.li/',
          tip: {
            vi: 'DROPPED có đuôi -ed đọc là /t/: "đráp-t". SUDDENLY nhấn âm đầu: SẮ-đần-li.',
            en: 'Pronounce the -ed in DROPPED as /t/; stress SUD in SUD-den-ly.',
          },
          example: 'dropped · rang · power went out · suddenly',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Why didn’t you finish the presentation last night?' },
        { speaker: 'B', text: 'I was typing the last slide when the power went out!' },
        { speaker: 'A', text: 'Oh no! Did you lose your work?' },
        { speaker: 'B', text: 'Luckily, no. I was using cloud save, so everything stayed safe.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu hỏi phân biệt hành động.', en: 'Listen and answer the 2 comprehension questions.' },
      ],
      voicePromptEn: 'I was typing the last slide when the power went out!',
      voicePromptVi: 'Mình đang gõ slide cuối cùng thì bị mất điện!',
      nextDayTeaser: { vi: 'Ngày 3: Dùng WHILE cho hai việc song song hoặc hành động dài!', en: 'Day 3: Using WHILE for parallel or ongoing actions!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen and pick the correct answer.' },
        items: [
          {
            id: 'w48d2-q1',
            question: { vi: 'Người B đang làm gì ngay trước khi mất điện?', en: 'What was Speaker B doing right before the power went out?' },
            options: ['Đang xem phim', 'Đang gõ slide cuối cùng', 'Đang gọi điện cho sếp'],
            correctIndex: 1,
            explanation: { vi: '"I was typing the last slide when the power went out!"', en: 'Typing the last slide.' },
          },
          {
            id: 'w48d2-q2',
            question: { vi: 'Vì sao dữ liệu của người B không bị mất?', en: 'Why wasn’t Speaker B’s work lost?' },
            options: ['Vì dùng lưu trữ đám mây', 'Vì pin laptop còn đầy', 'Vì đã gửi email trước đó'],
            correctIndex: 0,
            explanation: { vi: '"I was using cloud save, so everything stayed safe."', en: 'Speaker B was using cloud save.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'while-parallel-actions',
      title: { vi: 'Hai việc song song với WHILE', en: 'Parallel Actions with WHILE' },
      subtitle: { vi: 'while + was/were + V-ing, meanwhile, bump into', en: 'Describe two actions happening at the same time' },
      goal: {
        vi: 'Dùng WHILE để nối hai hành động cùng đang diễn ra hoặc đặt trước hành động dài.',
        en: 'Use WHILE to introduce an ongoing action or connect two simultaneous actions.',
      },
      intro: {
        vi: 'Mẹo nhớ nhanh: sau WHEN thường là hành động ngắn (V2), còn sau WHILE luôn là hành động dài đang diễn ra (was/were + V-ing)!',
        en: 'Quick rule: WHEN usually introduces the short interruption; WHILE introduces the ongoing action.',
      },
      vocab: [
        { en: 'while', ipa: '/waɪl/', vi: 'trong khi', example: 'While I was waiting, I checked my email.' },
        { en: 'bump into', ipa: '/bʌmp ˈɪn.tuː/', vi: 'tình cờ gặp', example: 'I bumped into an old friend at the mall.' },
        { en: 'meanwhile', ipa: '/ˈmiːn.waɪl/', vi: 'trong lúc đó', example: 'I cooked; meanwhile, he set the table.' },
      ],
      patterns: [
        {
          en: 'While I was [waiting for my coffee], I [bumped into my old classmate].',
          vi: 'Trong lúc mình đang [đợi cà phê], mình [tình cờ gặp bạn học cũ].',
        },
        {
          en: 'While she was [driving], I was [checking the map].',
          vi: 'Trong khi cô ấy đang [lái xe], mình đang [xem bản đồ].',
        },
      ],
      pronunciation: [
        {
          sound: 'while /waɪl/ · bump into /bʌmp ˈɪn.tuː/',
          tip: {
            vi: 'WHILE đọc tròn môi /w/ rồi kéo nhẹ /aɪl/ (quai-ồ). BUMP INTO nối âm /p/ sang IN: "băm-PIN-tu".',
            en: 'Link the /p/ in BUMP into INTO: "bum-pin-to".',
          },
          example: 'while · bump into · meanwhile',
        },
      ],
      audioLines: [
        'While I was standing in line at the bakery, I bumped into my neighbor.',
        'She was buying croissants for her kids.',
        'Meanwhile, my husband was waiting in the car outside.',
        'We chatted for five minutes while the rain was pouring down.',
      ],
      missionSteps: [
        { vi: 'Nghe và làm bài kiểm tra phân biệt when / while.', en: 'Listen and complete the quiz.' },
        { vi: 'Đọc to 2 câu mẫu dùng while.', en: 'Read aloud 2 sentences using while.' },
      ],
      voicePromptEn: 'While I was waiting in line, I bumped into an old friend!',
      voicePromptVi: 'Trong lúc đang xếp hàng thì mình tình cờ gặp một người bạn cũ!',
      nextDayTeaser: { vi: 'Ngày 4: Nghe sâu – Giải thích lý do lỡ hẹn bằng Past Continuous!', en: 'Day 4: Deep Listening – Explaining missed calls & delays!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe audio và trả lời câu hỏi.', en: 'Listen and answer the questions.' },
        items: [
          {
            id: 'w48d3-q1',
            question: { vi: 'Người nói tình cờ gặp hàng xóm ở đâu?', en: 'Where did the speaker bump into their neighbor?' },
            options: ['Ở trạm xe buýt', 'Ở tiệm bánh', 'Ở siêu thị'],
            correctIndex: 1,
            explanation: { vi: '"While I was standing in line at the bakery, I bumped into my neighbor."', en: 'At the bakery.' },
          },
          {
            id: 'w48d3-q2',
            question: { vi: 'Chồng của người nói đang làm gì lúc đó?', en: 'What was the speaker’s husband doing meanwhile?' },
            options: ['Đang mua bánh sừng bò', 'Đang đợi trong ô tô bên ngoài', 'Đang gọi điện thoại'],
            correctIndex: 1,
            explanation: { vi: '"Meanwhile, my husband was waiting in the car outside."', en: 'Waiting in the car outside.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'explaining-why-missed',
      title: { vi: 'Nghe sâu: Giải thích lý do lỡ cuộc gọi / trễ giờ', en: 'Deep Listening: Explaining Why You Missed a Call' },
      subtitle: { vi: 'Sorry I missed your call, I was…, in the middle of', en: 'Give polite, natural excuses using Past Continuous' },
      goal: {
        vi: 'Nghe hiểu và tự giải thích lý do bạn không nghe máy hoặc đến muộn.',
        en: 'Understand and give natural reasons for missing a call or arriving late.',
      },
      intro: {
        vi: 'Khi gọi lại cho ai đó, câu mở đầu tự nhiên nhất là: "Sorry I missed your call. I was + V-ing!"',
        en: 'When returning a call, the most natural opener is: "Sorry I missed your call. I was + V-ing!"',
      },
      vocab: [
        { en: 'missed your call', ipa: '/mɪst jʊr kɔːl/', vi: 'lỡ cuộc gọi của bạn', example: 'Sorry I missed your call earlier.' },
        { en: 'in the middle of', ipa: '/ɪn ðə ˈmɪd.əl əv/', vi: 'đang dở tay / giữa chừng', example: 'I was in the middle of a meeting.' },
        { en: 'stuck in traffic', ipa: '/stʌk ɪn ˈtræf.ɪk/', vi: 'bị kẹt xe', example: 'I was stuck in traffic for 40 minutes.' },
        { en: 'on silent', ipa: '/ɑːn ˈsaɪ.lənt/', vi: 'để chế độ im lặng', example: 'My phone was on silent.' },
      ],
      patterns: [
        {
          en: 'Sorry I missed your call. I was [in the middle of a meeting] when you rang.',
          vi: 'Xin lỗi mình lỡ cuộc gọi của bạn. Lúc bạn gọi mình đang [họp dở].',
        },
      ],
      pronunciation: [
        {
          sound: 'missed /mɪst/ · stuck /stʌk/',
          tip: {
            vi: 'MISSED kết thúc bằng âm /st/ ("mít-st"), không đọc là "mít-sịt".',
            en: 'MISSED ends in /st/ (one syllable), not "mis-sed".',
          },
          example: 'missed your call · stuck in traffic · on silent',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hey Tuan, I tried calling you around 3 p.m.' },
        { speaker: 'B', text: 'Sorry I missed your call! I was driving in heavy rain and my phone was on silent.' },
        { speaker: 'A', text: 'No worries. Did you make it to the client’s office on time?' },
        { speaker: 'B', text: 'Barely! I was stuck in traffic for half an hour before it cleared up.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu hỏi.', en: 'Listen and answer the 2 questions.' },
      ],
      voicePromptEn: 'Sorry I missed your call! I was driving and my phone was on silent.',
      voicePromptVi: 'Xin lỗi mình lỡ cuộc gọi của bạn! Lúc đó mình đang lái xe và điện thoại để im lặng.',
      nextDayTeaser: { vi: 'Ngày 5: Kể lại một tình huống bất ngờ hài hước!', en: 'Day 5: Tell a funny unexpected moment!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn lý do đúng.', en: 'Listen and pick the right reasons.' },
        items: [
          {
            id: 'w48d4-q1',
            question: { vi: 'Vì sao Tuấn lỡ cuộc gọi lúc 3 giờ chiều?', en: 'Why did Tuan miss the 3 p.m. call?' },
            options: ['Đang họp với khách hàng', 'Đang lái xe dưới mưa và máy để im lặng', 'Đang ngủ quên'],
            correctIndex: 1,
            explanation: { vi: '"I was driving in heavy rain and my phone was on silent."', en: 'Driving in heavy rain with his phone on silent.' },
          },
          {
            id: 'w48d4-q2',
            question: { vi: 'Tuấn bị kẹt xe bao lâu?', en: 'How long was Tuan stuck in traffic?' },
            options: ['15 phút', '30 phút', '1 tiếng'],
            correctIndex: 1,
            explanation: { vi: '"half an hour" = 30 phút.', en: 'Half an hour (30 minutes).' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'funny-interruption-story',
      title: { vi: 'Ghép mạch: Kể một sự cố bất ngờ', en: 'Putting It Together: An Unexpected Moment' },
      subtitle: { vi: 'Bối cảnh (was/were + V-ing) + Sự cố (when + V2) + Kết quả', en: 'Scene + Interruption + Outcome' },
      goal: {
        vi: 'Kể một tình huống bất ngờ dài 4 câu kết hợp mượt mà Past Continuous và Past Simple.',
        en: 'Tell a 4-sentence unexpected story blending Past Continuous and Past Simple.',
      },
      intro: {
        vi: 'Một câu chuyện hay luôn có cú twist nhỏ! Hãy ghép: Bối cảnh đang diễn ra → Việc bất ngờ xen vào → Cách bạn xử lý.',
        en: 'Every good story has a twist: ongoing background → sudden interruption → how it ended.',
      },
      vocab: [
        { en: 'spill', ipa: '/spɪl/', vi: 'làm đổ (nước/cà phê)', example: 'I spilled coffee on my shirt.' },
        { en: 'bark', ipa: '/bɑːrk/', vi: 'sủa (chó)', example: 'A dog started barking loudly.' },
        { en: 'luckily', ipa: '/ˈlʌk.əl.i/', vi: 'may mắn là', example: 'Luckily, I had an extra shirt in my bag.' },
      ],
      patterns: [
        {
          en: 'I was [walking into the office] when [I spilled coffee on my shirt]. Luckily, [I had a spare one].',
          vi: 'Mình đang [bước vào văn phòng] thì [làm đổ cà phê lên áo]. May mà [mình có áo dự phòng].',
        },
      ],
      pronunciation: [
        {
          sound: 'luckily /ˈlʌk.əl.i/',
          tip: {
            vi: 'Đọc nhanh 3 âm tiết: LẮ-kờ-li, nhấn mạnh âm đầu LẮ.',
            en: 'Stress LUCK in LUCK-i-ly.',
          },
          example: 'spill · bark · luckily',
        },
      ],
      audioLines: [
        'Yesterday morning, I was rushing to catch the 8 a.m. train.',
        'While I was holding my iced coffee, someone bumped into me.',
        'I spilled half of it on my white shirt right before my meeting!',
        'Luckily, there was a clothing shop near the station, so I bought a new shirt in five minutes.',
      ],
      missionSteps: [
        { vi: 'Nghe câu chuyện 4 câu và luyện đọc theo.', en: 'Listen to the 4-line story and practice reading aloud.' },
      ],
      voicePromptEn: 'While I was holding my coffee, someone bumped into me and I spilled it!',
      voicePromptVi: 'Trong lúc mình đang cầm ly cà phê thì có người va vào làm đổ mất!',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill – Phản xạ ghép when / while!', en: 'Day 6: Speed Drill – Reacting with when & while!' },
    },
    {
      dayNumber: 6,
      slug: 'week48-speed-drill',
      title: { vi: 'Speed Drill: Phản xạ Past Continuous', en: 'Speed Drill: Past Continuous' },
      subtitle: { vi: '4 tình huống ghép hành động đang xảy ra & việc xen vào', en: '4 rapid prompts with was/were + V-ing' },
      goal: {
        vi: 'Phản xạ nói đúng cấu trúc was/were + V-ing + when/while trong 4–5 giây.',
        en: 'Produce was/were + V-ing + when/while smoothly in 4–5 seconds.',
      },
      intro: {
        vi: 'Bật nhanh câu trả lời theo đúng tình huống thực tế bên dưới nhé!',
        en: 'Respond quickly to each real-life situation below!',
      },
      vocab: [
        { en: 'take a nap', ipa: '/teɪk ə næp/', vi: 'ngủ trưa ngắn', example: 'I was taking a nap when you texted.' },
      ],
      patterns: [
        {
          en: 'I was [taking a nap] when [the delivery arrived].',
          vi: 'Mình đang [chợp mắt] thì [shipper tới].',
        },
      ],
      pronunciation: [
        {
          sound: 'take a nap',
          tip: {
            vi: 'Nối TAKE + A thành "tây-kờ": "tây-kờ-næp".',
            en: 'Link TAKE into A smoothly: "take-a-nap".',
          },
          example: 'taking a nap · stuck in traffic',
        },
      ],
      audioLines: [
        'I was taking a nap when the delivery driver called me.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 4 lượt Speed Drill trong thời gian quy định.', en: 'Complete all 4 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'I was cooking dinner when the power went out!',
      voicePromptVi: 'Mình đang nấu cơm tối thì bị mất điện!',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai kể lại một sự cố nhỏ trên đường đi làm!', en: 'Day 7: Role-play explaining a small morning mishap!' },
      speedDrill: [
        { id: 'w48-sd1', promptEn: 'What were you doing at 9 p.m. last night?', promptVi: 'Lúc 9 giờ tối qua bạn đang làm gì?', sampleAnswerEn: 'I was watching a movie with my family.', sampleAnswerVi: 'Mình đang xem phim cùng gia đình.', targetSeconds: 4 },
        { id: 'w48-sd2', promptEn: 'Why did you miss my call?', promptVi: 'Sao lúc nãy bạn không nghe máy?', sampleAnswerEn: 'Sorry, I was in the middle of a meeting.', sampleAnswerVi: 'Xin lỗi, lúc đó mình đang họp dở.', targetSeconds: 4 },
        { id: 'w48-sd3', promptEn: 'Say you were walking when it started to rain.', promptVi: 'Nói: Bạn đang đi bộ thì trời bắt đầu mưa.', sampleAnswerEn: 'I was walking home when it started to rain.', sampleAnswerVi: 'Mình đang đi bộ về nhà thì trời bắt đầu mưa.', targetSeconds: 5 },
        { id: 'w48-sd4', promptEn: 'Say you bumped into a friend while shopping.', promptVi: 'Nói: Trong lúc đang mua sắm, bạn tình cờ gặp một người bạn.', sampleAnswerEn: 'While I was shopping, I bumped into an old friend.', sampleAnswerVi: 'Trong lúc đang mua sắm, mình tình cờ gặp bạn cũ.', targetSeconds: 5 },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week48-roleplay',
      title: { vi: 'Nhập vai: Giải thích lý do đến muộn & Kể sự cố', en: 'Role-Play: Explaining What Happened' },
      subtitle: { vi: 'Hội thoại 4 lượt với trưởng nhóm Alex', en: '4-turn chat with team lead Alex' },
      goal: {
        vi: 'Giải thích lý do lỡ cuộc gọi/đến muộn bằng Past Continuous và kể ngắn gọn sự cố xen vào.',
        en: 'Explain a delay using Past Continuous and describe the interrupting event.',
      },
      intro: {
        vi: 'Bạn vừa chạy vào văn phòng muộn 15 phút và lỡ cuộc gọi của trưởng nhóm Alex. Hãy giải thích rõ ràng và tự nhiên nhé!',
        en: 'You just arrived 15 minutes late and missed Alex’s call. Explain what happened clearly!',
      },
      vocab: [
        { en: 'on my way', ipa: '/ɑːn maɪ weɪ/', vi: 'trên đường đi', example: 'I was on my way here.' },
      ],
      patterns: [
        {
          en: 'Sorry I’m late. While I was [riding here], [it started raining heavily].',
          vi: 'Xin lỗi mình tới trễ. Trong lúc đang [chạy xe tới đây], [trời mưa xối xả].',
        },
      ],
      pronunciation: [
        {
          sound: 'on my way',
          tip: {
            vi: 'Nhấn nhẹ vào WAY: "on mai WÂY".',
            en: 'Stress WAY in "on my WAY".',
          },
          example: 'on my way · stuck in traffic · missed your call',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hey! Everything okay? I called you ten minutes ago.' },
        { speaker: 'B', text: 'Sorry I missed your call! I was riding my motorbike when it started raining heavily.' },
        { speaker: 'A', text: 'Oh no! Did you get stuck in traffic too?' },
        { speaker: 'B', text: 'Yes, I was waiting at a red light for ages, but I’m ready for the meeting now.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 4 lượt đóng vai với Alex và tự đánh giá.', en: 'Finish the 4-turn role-play with Alex and self-rate.' },
      ],
      voicePromptEn: 'Sorry I missed your call! I was riding to work when it started raining heavily.',
      voicePromptVi: 'Xin lỗi mình lỡ cuộc gọi của bạn! Mình đang chạy xe đi làm thì trời mưa to.',
      nextDayTeaser: { vi: 'Tuần 49: Tuổi thơ & Thói quen ngày xưa (used to)!', en: 'Week 49: Childhood & Used To!' },
      rolePlay: {
        scenario: { vi: 'Giải thích với trưởng nhóm Alex lý do bạn đến muộn và lỡ cuộc gọi.', en: 'Explaining to team lead Alex why you arrived late and missed a call.' },
        partnerName: 'Alex',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Hey! We were waiting for you. Did you get my call?', vi: 'Này! Tụi mình đang đợi bạn đấy. Bạn có nhận được cuộc gọi của mình không?' },
          { speaker: 'learner', en: 'Sorry I missed your call! I was driving here when my phone ran out of battery.', vi: 'Xin lỗi mình lỡ cuộc gọi! Mình đang lái xe tới đây thì điện thoại hết pin.' },
          { speaker: 'partner', en: 'Ah, got it. Was the traffic bad this morning?', vi: 'À hiểu rồi. Sáng nay đường có kẹt lắm không?' },
          { speaker: 'learner', en: 'Yes! While I was turning onto Main Street, I got stuck in traffic for twenty minutes.', vi: 'Có chứ! Lúc mình đang rẽ vào đường chính thì bị kẹt xe mất 20 phút.' },
        ],
      },
      rubricCriteria: [
        { id: 'w48-c1', label: { vi: 'Dùng đúng was/were + V-ing để tả bối cảnh', en: 'Used was/were + V-ing for background action' }, description: { vi: 'Nêu rõ hành động đang diễn ra lúc sự cố xảy ra.', en: 'Clearly stated what was in progress.' }, maxPoints: 5 },
        { id: 'w48-c2', label: { vi: 'Kết nối mượt mà với when / while', en: 'Connected events smoothly with when / while' }, description: { vi: 'Phân biệt đúng hành động dài và hành động xen vào.', en: 'Combined ongoing and interrupting events accurately.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_49 = buildWeekLessons({
  weekNumber: 49,
  level: 'Level A1→A2',
  weekTitleVi: 'Tuổi thơ & Thói quen ngày xưa',
  weekTitleEn: 'Childhood & Used To',
  days: [
    {
      dayNumber: 1,
      slug: 'used-to-affirmative',
      title: { vi: 'Ngày xưa tôi từng… (used to + V)', en: 'Past Habits with Used To' },
      subtitle: { vi: 'used to, grow up, primary school, ride a bike, play outside', en: 'Talk about childhood habits that changed' },
      goal: {
        vi: 'Dùng "used to + V" để kể những thói quen thời thơ ấu nay không còn nữa.',
        en: 'Use "used to + verb" to describe childhood habits you no longer do.',
      },
      intro: {
        vi: 'Để nói về thói quen ngày xưa (nhưng giờ không làm nữa), tiếng Anh dùng cực gọn: S + used to + V nguyên mẫu. Nhớ nhé: không thêm -ing hay -ed sau to!',
        en: 'To talk about things you regularly did in the past but don’t do anymore, use: subject + used to + base verb.',
      },
      vocab: [
        { en: 'used to', ipa: '/ˈjuːst tə/', vi: 'đã từng (thói quen xưa)', example: 'I used to play soccer every afternoon.' },
        { en: 'grow up', ipa: '/ɡroʊ ʌp/', vi: 'lớn lên', example: 'I grew up in a quiet town.' },
        { en: 'primary school', ipa: '/ˈpraɪ.mer.i skuːl/', vi: 'trường tiểu học', example: 'In primary school, I walked to class.' },
        { en: 'play outside', ipa: '/pleɪ ˌaʊtˈsaɪd/', vi: 'chơi ngoài trời', example: 'Kids used to play outside until dark.' },
      ],
      patterns: [
        {
          en: 'When I was a kid, I used to [ride my bike] after school.',
          vi: 'Hồi còn nhỏ, tôi từng hay [đạp xe] sau giờ học.',
        },
        {
          en: 'We used to [live in a small house] near [the river].',
          vi: 'Ngày xưa nhà tôi từng [sống trong căn nhà nhỏ] gần [bờ sông].',
        },
      ],
      pronunciation: [
        {
          sound: 'used to /ˈjuːst tə/',
          tip: {
            vi: 'Đọc nối thành "IU-stơ" (âm /d/ câm, /s/ đọc rõ, không đọc "iu-zợt tu").',
            en: 'Pronounce USED TO as /ˈjuːst tə/ ("yoos-tuh"), not "yoozd too".',
          },
          example: 'used to play · used to live · grow up',
        },
      ],
      audioLines: [
        'I grew up in a small town near the coast.',
        'When I was in primary school, I used to walk to school with my friends.',
        'After class, we used to play outside until 6 p.m.',
        'Now I live in a big city, and I miss those simple days.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu về tuổi thơ và trả lời câu hỏi.', en: 'Listen to the 4 childhood lines and answer the quiz.' },
        { vi: 'Thu âm 2 câu kể thói quen hồi nhỏ dùng used to.', en: 'Record 2 childhood habits using used to.' },
      ],
      voicePromptEn: 'When I was a kid, I used to play outside and ride my bike every day.',
      voicePromptVi: 'Hồi còn nhỏ mình hay chơi ngoài trời và đạp xe mỗi ngày.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe sâu – Hồi xưa không thích / không làm gì (didn’t use to)!', en: 'Day 2: Deep Listening – Things we didn’t use to do!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn thông tin đúng về tuổi thơ của người nói.', en: 'Listen and choose the right childhood detail.' },
        items: [
          {
            id: 'w49d1-q1',
            question: { vi: 'Hồi tiểu học, người nói thường đến trường bằng cách nào?', en: 'How did the speaker get to primary school?' },
            options: ['Đi xe buýt', 'Đi bộ cùng bạn bè', 'Bố mẹ chở bằng xe máy'],
            correctIndex: 1,
            explanation: { vi: '"I used to walk to school with my friends."', en: 'Walked to school with friends.' },
          },
        ],
      },
    },
    {
      dayNumber: 2,
      slug: 'didnt-use-to-and-questions',
      title: { vi: 'Nghe sâu: Hồi xưa KHÔNG hay làm gì (didn’t use to)', en: 'Deep Listening: Didn’t Use To & Questions' },
      subtitle: { vi: 'didn’t use to, Did you use to…?, smartphone, cartoon', en: 'Compare life then vs. life now' },
      goal: {
        vi: 'Nghe hiểu câu phủ định (didn’t use to) và câu hỏi (Did you use to…?) về tuổi thơ.',
        en: 'Understand negative statements and questions with use to.',
      },
      intro: {
        vi: 'Lưu ý chính tả nhỏ: khi có trợ động từ did / didn’t, chữ "used" bỏ chữ d thành "use to": I didn’t use to like coffee. Did you use to watch cartoons?',
        en: 'Grammar tip: after did or didn’t, drop the -d: "didn’t use to" and "Did you use to…?"',
      },
      vocab: [
        { en: 'didn’t use to', ipa: '/ˈdɪd.ənt ˈjuːs tə/', vi: 'ngày xưa từng không', example: 'I didn’t use to drink coffee.' },
        { en: 'cartoon', ipa: '/kɑːrˈtuːn/', vi: 'phim hoạt hình', example: 'We watched cartoons every Saturday morning.' },
        { en: 'have a smartphone', ipa: '/hæv ə ˈsmɑːrt.foʊn/', vi: 'có điện thoại thông minh', example: 'Kids didn’t use to have smartphones.' },
        { en: 'board game', ipa: '/ˈbɔːrd ɡeɪm/', vi: 'trò chơi cờ bàn', example: 'We played board games when it rained.' },
      ],
      patterns: [
        {
          en: 'Did you use to [watch cartoons] on weekends? — Yes, I did! / No, I didn’t.',
          vi: 'Hồi nhỏ bạn có hay [xem hoạt hình] cuối tuần không? — Có chứ! / Không.',
        },
        {
          en: 'We didn’t use to [have smartphones], so we [played board games].',
          vi: 'Ngày xưa tụi mình không [có smartphone], nên tụi mình [chơi cờ bàn].',
        },
      ],
      pronunciation: [
        {
          sound: 'cartoon /kɑːrˈtuːn/ · didn’t use to',
          tip: {
            vi: 'CARTOON nhấn âm 2 TUN: ka-TUN. Phát âm "didn’t use to" vẫn giống "đí-đần iu-stơ".',
            en: 'Stress TOON in car-TOON; "use to" still sounds like "yoos-tuh".',
          },
          example: 'cartoon · board game · didn’t use to',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Did you use to have a smartphone when you were ten?' },
        { speaker: 'B', text: 'No, I didn’t! We didn’t use to have Wi-Fi at home either.' },
        { speaker: 'A', text: 'Really? What did you do for fun?' },
        { speaker: 'B', text: 'I used to watch cartoons on TV and play board games with my brother.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu hỏi kiểm tra.', en: 'Listen and answer the 2 quiz questions.' },
      ],
      voicePromptEn: 'We didn’t use to have smartphones, so we used to play board games.',
      voicePromptVi: 'Ngày xưa tụi mình không có điện thoại thông minh nên hay chơi cờ bàn.',
      nextDayTeaser: { vi: 'Ngày 3: So sánh Xưa và Nay (used to vs. now)!', en: 'Day 3: Contrasting Then vs. Now!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and pick the correct answer.' },
        items: [
          {
            id: 'w49d2-q1',
            question: { vi: 'Hồi 10 tuổi, người B có điện thoại thông minh không?', en: 'Did Speaker B have a smartphone at age ten?' },
            options: ['Có, dùng để chơi game', 'Không, thậm chí nhà còn chưa có Wi-Fi', 'Có nhưng chỉ dùng cuối tuần'],
            correctIndex: 1,
            explanation: { vi: '"No, I didn’t! We didn’t use to have Wi-Fi at home either."', en: 'No smartphone and no Wi-Fi at home.' },
          },
          {
            id: 'w49d2-q2',
            question: { vi: 'Người B từng chơi gì cùng anh/em trai?', en: 'What did Speaker B use to play with their brother?' },
            options: ['Trò chơi cờ bàn (board games)', 'Đá bóng ngoài công viên', 'Chơi điện tử'],
            correctIndex: 0,
            explanation: { vi: '"play board games with my brother."', en: 'Board games.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'then-versus-now',
      title: { vi: 'So sánh Xưa và Nay (used to… but now…)', en: 'Then vs. Now: How Things Changed' },
      subtitle: { vi: 'but now, nowadays, shy, outgoing, junk food', en: 'Contrast your past self with who you are today' },
      goal: {
        vi: 'Nói được sự thay đổi của bản thân hoặc quê hương bằng cặp "used to… but now…".',
        en: 'Contrast past habits or traits with the present using "used to… but now…".',
      },
      intro: {
        vi: 'Mẫu câu cực hay khi phỏng vấn hoặc làm quen bạn mới: kể một nét tính cách hoặc thói quen cũ rồi đối chiếu với hiện tại!',
        en: 'A favorite A2 conversation pattern: share a past habit or trait, then contrast it with today.',
      },
      vocab: [
        { en: 'shy', ipa: '/ʃaɪ/', vi: 'nhút nhát / ngại ngùng', example: 'I used to be very shy in class.' },
        { en: 'outgoing', ipa: '/ˌaʊtˈɡoʊ.ɪŋ/', vi: 'cởi mở / hướng ngoại', example: 'Now I’m much more outgoing.' },
        { en: 'junk food', ipa: '/ˈdʒʌŋk fuːd/', vi: 'đồ ăn vặt không lành mạnh', example: 'I used to eat a lot of junk food.' },
        { en: 'nowadays', ipa: '/ˈnaʊ.ə.deɪz/', vi: 'ngày nay / dạo này', example: 'Nowadays, I prefer home-cooked meals.' },
      ],
      patterns: [
        {
          en: 'I used to [be very shy], but nowadays I’m [more confident].',
          vi: 'Ngày xưa mình từng [rất nhút nhát], nhưng dạo này mình [tự tin hơn nhiều].',
        },
        {
          en: 'I used to [stay up late], but now I [go to bed at 10 p.m.].',
          vi: 'Trước đây mình hay [thức khuya], nhưng giờ mình [ngủ lúc 10 giờ tối].',
        },
      ],
      pronunciation: [
        {
          sound: 'shy /ʃaɪ/ · nowadays /ˈnaʊ.ə.deɪz/',
          tip: {
            vi: 'SHY bắt đầu bằng âm /ʃ/ chu môi nhẹ ("sai" có hơi gió). NOWADAYS nhấn âm đầu NAO.',
            en: 'Use a soft /ʃ/ ("sh") in SHY; stress NOW in NOW-a-days.',
          },
          example: 'shy · outgoing · junk food · nowadays',
        },
      ],
      audioLines: [
        'When I was a teenager, I used to be super shy.',
        'I didn’t use to speak much in front of new people.',
        'I also used to eat junk food almost every night.',
        'Nowadays, I cook healthy food and enjoy meeting new coworkers!',
      ],
      missionSteps: [
        { vi: 'Nghe audio và làm 2 câu trắc nghiệm.', en: 'Listen and complete the 2 quiz items.' },
        { vi: 'Nói to 1 câu so sánh Xưa và Nay của chính bạn.', en: 'Say 1 sentence comparing your past and present.' },
      ],
      voicePromptEn: 'I used to be shy and eat junk food, but nowadays I am more outgoing.',
      voicePromptVi: 'Ngày xưa mình từng nhút nhát và hay ăn đồ ăn vặt, nhưng giờ mình cởi mở hơn rồi.',
      nextDayTeaser: { vi: 'Ngày 4: Nghe sâu – Kỷ niệm đáng nhớ về quê hương & gia đình!', en: 'Day 4: Deep Listening – Hometown & family memories!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w49d3-q1',
            question: { vi: 'Hồi thiếu niên, tính cách của người nói thế nào?', en: 'What was the speaker like as a teenager?' },
            options: ['Rất hướng ngoại', 'Rất nhút nhát', 'Rất thích nấu ăn'],
            correctIndex: 1,
            explanation: { vi: '"When I was a teenager, I used to be super shy."', en: 'Super shy.' },
          },
          {
            id: 'w49d3-q2',
            question: { vi: 'Hiện tại người nói có thói quen ăn uống ra sao?', en: 'What is the speaker’s eating habit nowadays?' },
            options: ['Vẫn ăn đồ ăn vặt mỗi tối', 'Nấu đồ ăn lành mạnh', 'Chỉ ăn ngoài hàng'],
            correctIndex: 1,
            explanation: { vi: '"Nowadays, I cook healthy food..."', en: 'Cooks healthy food.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'hometown-memories-listening',
      title: { vi: 'Nghe sâu: Kỷ niệm quê hương & gia đình', en: 'Deep Listening: Hometown Memories' },
      subtitle: { vi: 'hometown, neighborhood, grandmother, peaceful, change', en: 'Follow stories about how places have changed' },
      goal: {
        vi: 'Nghe hiểu cuộc trò chuyện về sự thay đổi của khu phố hoặc quê hương.',
        en: 'Understand conversations about how a neighborhood or hometown has changed.',
      },
      intro: {
        vi: 'Không chỉ nói về con người, "used to" còn dùng rất hay để tả một nơi chốn ngày xưa trông như thế nào.',
        en: 'Use "used to" not only for habits, but also to describe how places looked in the past.',
      },
      vocab: [
        { en: 'neighborhood', ipa: '/ˈneɪ.bɚ.hʊd/', vi: 'khu phố / xóm', example: 'Our neighborhood used to be very quiet.' },
        { en: 'peaceful', ipa: '/ˈpiːs.fəl/', vi: 'yên bình', example: 'My grandmother’s village was peaceful.' },
        { en: 'there used to be', ipa: '/ðer ˈjuːst tə biː/', vi: 'ngày xưa từng có', example: 'There used to be a big park here.' },
      ],
      patterns: [
        {
          en: 'There used to be [a small market] here, but now there’s [a shopping mall].',
          vi: 'Ngày xưa chỗ này từng có [một cái chợ nhỏ], nhưng giờ thành [trung tâm thương mại] rồi.',
        },
      ],
      pronunciation: [
        {
          sound: 'neighborhood /ˈneɪ.bɚ.hʊd/ · peaceful /ˈpiːs.fəl/',
          tip: {
            vi: 'NEIGHBORHOOD nhấn âm đầu NÂY: NÂY-bờ-hút. PEACEFUL nhấn âm PÍT.',
            en: 'Stress NEIGH in NEIGH-bor-hood and PEACE in PEACE-ful.',
          },
          example: 'neighborhood · peaceful · there used to be',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Is this your old neighborhood?' },
        { speaker: 'B', text: 'Yes! It changed so much. There used to be a quiet rice field right here.' },
        { speaker: 'A', text: 'No way! Now there are tall apartment buildings everywhere.' },
        { speaker: 'B', text: 'Right. My grandmother used to grow vegetables in her yard, and it felt so peaceful.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu hỏi.', en: 'Listen and answer the 2 questions.' },
      ],
      voicePromptEn: 'There used to be a quiet park here, and my neighborhood felt so peaceful.',
      voicePromptVi: 'Ngày xưa chỗ này từng có công viên yên tĩnh, khu phố của mình rất bình yên.',
      nextDayTeaser: { vi: 'Ngày 5: Kể lại một kỷ niệm tuổi thơ ấm áp!', en: 'Day 5: Share a warm childhood memory!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w49d4-q1',
            question: { vi: 'Ngày xưa ở chỗ đó từng có gì?', en: 'What used to be in that spot?' },
            options: ['Một cánh đồng lúa yên tĩnh', 'Một siêu thị lớn', 'Một nhà ga'],
            correctIndex: 0,
            explanation: { vi: '"There used to be a quiet rice field right here."', en: 'A quiet rice field.' },
          },
          {
            id: 'w49d4-q2',
            question: { vi: 'Bà của người B ngày xưa từng làm gì trong sân?', en: 'What did Speaker B’s grandmother use to do in her yard?' },
            options: ['Nuôi gà', 'Trồng rau', 'Bán tạp hóa'],
            correctIndex: 1,
            explanation: { vi: '"My grandmother used to grow vegetables in her yard..."', en: 'Grow vegetables.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'childhood-story-synthesis',
      title: { vi: 'Ghép mạch: Kể về tuổi thơ & sự thay đổi', en: 'Putting It Together: Childhood & Change' },
      subtitle: { vi: 'Nơi lớn lên + Thói quen xưa + Điểm khác biệt hiện tại', en: 'Where you grew up + Past habits + Present contrast' },
      goal: {
        vi: 'Nói trôi chảy đoạn giới thiệu 4 câu về tuổi thơ và sự thay đổi của bản thân.',
        en: 'Speak a smooth 4-sentence story about your childhood and how things changed.',
      },
      intro: {
        vi: 'Hãy ghép mọi mảnh ghép Tuần 49 thành một đoạn chia sẻ thật ấm áp về tuổi thơ của bạn nhé.',
        en: 'Put all Week 49 pieces together into a warm, natural story about your childhood.',
      },
      vocab: [
        { en: 'favorite memory', ipa: '/ˈfeɪ.vɚ.ɪt ˈmem.ɚ.i/', vi: 'kỷ niệm yêu thích nhất', example: 'My favorite memory is flying kites.' },
        { en: 'fly a kite', ipa: '/flaɪ ə kaɪt/', vi: 'thả diều', example: 'We used to fly kites in the summer.' },
      ],
      patterns: [
        {
          en: 'I grew up in [a small village]. My favorite memory is [flying kites] with my cousins.',
          vi: 'Mình lớn lên ở [một ngôi làng nhỏ]. Kỷ niệm mình thích nhất là [thả diều] cùng anh chị em họ.',
        },
      ],
      pronunciation: [
        {
          sound: 'memory /ˈmem.ɚ.i/ · kite /kaɪt/',
          tip: {
            vi: 'MEMORY nhấn âm đầu ME: ME-mờ-ri. KITE bật nhẹ âm /t/ cuối.',
            en: 'Stress MEM in MEM-o-ry and tap the final /t/ in KITE.',
          },
          example: 'favorite memory · fly a kite',
        },
      ],
      audioLines: [
        'I grew up in Hue in a big family.',
        'When I was young, we didn’t use to have air conditioning or tablets.',
        'Every summer, my cousins and I used to fly kites by the river.',
        'Nowadays, everyone is busy with work, but those memories still make me smile.',
      ],
      missionSteps: [
        { vi: 'Nghe đoạn mẫu và thu âm câu chuyện tuổi thơ của bạn.', en: 'Listen and record your own childhood story.' },
      ],
      voicePromptEn: 'I grew up in a small town. I used to fly kites with my friends every summer!',
      voicePromptVi: 'Mình lớn lên ở một thị trấn nhỏ. Mùa hè nào mình cũng thả diều với bạn bè!',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill – Phản xạ nhanh với used to!', en: 'Day 6: Speed Drill – Rapid responses with used to!' },
    },
    {
      dayNumber: 6,
      slug: 'week49-speed-drill',
      title: { vi: 'Speed Drill: Tuổi thơ & Thói quen xưa', en: 'Speed Drill: Childhood & Used To' },
      subtitle: { vi: '4 câu hỏi nhanh về thói quen ngày xưa & hiện tại', en: '4 rapid prompts about past vs. present habits' },
      goal: {
        vi: 'Phản xạ đúng used to / didn’t use to trong 4–5 giây.',
        en: 'Respond accurately with used to / didn’t use to in 4–5 seconds.',
      },
      intro: {
        vi: 'Nhớ quy tắc: khẳng định dùng used to, phủ định dùng didn’t use to. Bắt đầu nào!',
        en: 'Remember: used to in statements, didn’t use to in negatives. Let’s go!',
      },
      vocab: [
        { en: 'stay up late', ipa: '/steɪ ʌp leɪt/', vi: 'thức khuya', example: 'I used to stay up late playing games.' },
      ],
      patterns: [
        {
          en: 'I used to [stay up late], but now I [sleep early].',
          vi: 'Trước đây mình hay [thức khuya], giờ thì [ngủ sớm].',
        },
      ],
      pronunciation: [
        {
          sound: 'stay up late',
          tip: {
            vi: 'Nối STAY + UP nhẹ nhàng: "stây-ắp lây-t".',
            en: 'Link STAY into UP smoothly.',
          },
          example: 'stay up late · used to',
        },
      ],
      audioLines: [
        'I used to watch cartoons every morning, but now I listen to podcasts.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành cả 4 câu Speed Drill.', en: 'Complete all 4 Speed Drill prompts.' },
      ],
      voicePromptEn: 'I didn’t use to drink coffee, but now I drink it every morning!',
      voicePromptVi: 'Ngày xưa mình từng không uống cà phê, nhưng giờ sáng nào cũng uống!',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai trò chuyện về tuổi thơ với bạn mới!', en: 'Day 7: Role-play sharing childhood memories!' },
      speedDrill: [
        { id: 'w49-sd1', promptEn: 'What did you use to do after school as a kid?', promptVi: 'Hồi nhỏ sau giờ học bạn hay làm gì?', sampleAnswerEn: 'I used to play outside with my neighbors.', sampleAnswerVi: 'Mình hay chơi ngoài trời với mấy bạn hàng xóm.', targetSeconds: 4 },
        { id: 'w49-sd2', promptEn: 'Name one thing you didn’t use to like, but love now.', promptVi: 'Kể 1 thứ ngày xưa bạn không thích nhưng giờ lại mê.', sampleAnswerEn: 'I didn’t use to like coffee, but now I love it.', sampleAnswerVi: 'Ngày xưa mình không thích cà phê, nhưng giờ mê lắm.', targetSeconds: 5 },
        { id: 'w49-sd3', promptEn: 'How did your neighborhood use to look?', promptVi: 'Khu phố của bạn ngày xưa trông thế nào?', sampleAnswerEn: 'There used to be a big park near my house.', sampleAnswerVi: 'Ngày xưa gần nhà mình từng có một công viên lớn.', targetSeconds: 5 },
        { id: 'w49-sd4', promptEn: 'Did you use to be shy or outgoing?', promptVi: 'Hồi nhỏ bạn nhút nhát hay hướng ngoại?', sampleAnswerEn: 'I used to be shy, but now I’m more outgoing.', sampleAnswerVi: 'Hồi nhỏ mình nhút nhát, nhưng giờ cởi mở hơn rồi.', targetSeconds: 4 },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week49-roleplay',
      title: { vi: 'Nhập vai: Ôn kỷ niệm tuổi thơ cùng bạn mới', en: 'Role-Play: Talking About Childhood' },
      subtitle: { vi: 'Hội thoại 4 lượt cùng Leo về ngày xưa và hiện tại', en: '4-turn nostalgic chat with Leo' },
      goal: {
        vi: 'Trao đổi tự nhiên về nơi lớn lên, thói quen tuổi thơ và sự thay đổi hiện tại.',
        en: 'Chat naturally about where you grew up, childhood habits, and how things changed.',
      },
      intro: {
        vi: 'Bạn và Leo đang ngồi uống trà chiều và kể cho nhau nghe chuyện hồi nhỏ. Hãy dùng used to và didn’t use to thật tự nhiên nhé!',
        en: 'You and Leo are chatting over tea about growing up. Share your childhood habits naturally!',
      },
      vocab: [
        { en: 'good old days', ipa: '/ɡʊd oʊld deɪz/', vi: 'những ngày xưa tươi đẹp', example: 'Ah, the good old days!' },
      ],
      patterns: [
        {
          en: 'I grew up in [a quiet town]. We used to [ride bikes], and we didn’t use to [have smartphones].',
          vi: 'Mình lớn lên ở [thị trấn yên tĩnh]. Tụi mình hay [đạp xe] và ngày đó không [có smartphone].',
        },
      ],
      pronunciation: [
        {
          sound: 'good old days',
          tip: {
            vi: 'Đọc nối GOOD + OLD thành "gút-đâu-đâyz".',
            en: 'Link GOOD into OLD smoothly.',
          },
          example: 'good old days · used to · didn’t use to',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Where did you grow up?' },
        { speaker: 'B', text: 'I grew up in a small town. It used to be super quiet.' },
        { speaker: 'A', text: 'Nice! What did you use to do for fun?' },
        { speaker: 'B', text: 'We didn’t use to have smartphones, so we used to fly kites and play outside.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 4 lượt đóng vai cùng Leo và tự đánh giá.', en: 'Complete the 4-turn role-play with Leo and self-rate.' },
      ],
      voicePromptEn: 'I grew up in a quiet town. We used to play outside every afternoon!',
      voicePromptVi: 'Mình lớn lên ở thị trấn yên tĩnh. Chiều nào tụi mình cũng chơi ngoài trời!',
      nextDayTeaser: { vi: 'Tuần 50: Trải nghiệm lần đầu (Have you ever…?)!', en: 'Week 50: Present Perfect Experiences – Have you ever…?' },
      rolePlay: {
        scenario: { vi: 'Trò chuyện cùng Leo về tuổi thơ và những thói quen ngày xưa.', en: 'Chatting with Leo about childhood and how life used to be.' },
        partnerName: 'Leo',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Hey! Where did you grow up? Did you live in a big city?', vi: 'Này! Bạn lớn lên ở đâu thế? Hồi nhỏ bạn sống ở thành phố lớn à?' },
          { speaker: 'learner', en: 'No, I grew up in a small town. There used to be a lot of trees and a quiet river.', vi: 'Không, mình lớn lên ở thị trấn nhỏ. Ngày xưa có nhiều cây và một con sông yên tĩnh.' },
          { speaker: 'partner', en: 'Sounds lovely! What did you use to do after school?', vi: 'Nghe thích thế! Sau giờ học bạn hay làm gì?' },
          { speaker: 'learner', en: 'We didn’t use to have smartphones, so we used to ride bikes and play outside. Now I live in the city!', vi: 'Ngày đó tụi mình không có smartphone nên hay đạp xe và chơi ngoài trời. Giờ thì mình sống ở thành phố rồi!' },
        ],
      },
      rubricCriteria: [
        { id: 'w49-c1', label: { vi: 'Dùng đúng used to / didn’t use to', en: 'Used "used to" and "didn’t use to" accurately' }, description: { vi: 'Phát âm và dùng đúng dạng động từ nguyên mẫu sau used to.', en: 'Used base verbs correctly after used to.' }, maxPoints: 5 },
        { id: 'w49-c2', label: { vi: 'So sánh được ngày xưa và hiện tại', en: 'Contrasted past habits with present life' }, description: { vi: 'Nêu được ít nhất 1 điểm thay đổi so với bây giờ.', en: 'Included at least 1 contrast with now.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_50 = buildWeekLessons({
  weekNumber: 50,
  level: 'Level A1→A2',
  weekTitleVi: 'Trải nghiệm lần đầu',
  weekTitleEn: 'Present Perfect Experiences: Have you ever…?',
  days: [
    {
      dayNumber: 1,
      slug: 'have-you-ever-basics',
      title: { vi: 'Bạn đã từng… bao giờ chưa? (Have you ever…?)', en: 'Asking About Life Experiences: Have you ever…?' },
      subtitle: { vi: 'Have you ever, been to, tried, ridden, never', en: 'Ask and answer about life experiences' },
      goal: {
        vi: 'Hỏi và trả lời về trải nghiệm trong đời bằng "Have you ever + V3?" và "Yes, I have / No, I haven’t".',
        en: 'Ask and answer about life experiences with "Have you ever + past participle?"',
      },
      intro: {
        vi: 'Chào mừng đến với thì Hiện tại Hoàn thành (Present Perfect)! Khi muốn hỏi "Bạn đã từng làm X trong đời bao giờ chưa?" (không quan trọng lúc nào), ta dùng: Have you ever + V3?',
        en: 'Welcome to Present Perfect! Use "Have you ever + past participle?" to ask about life experiences without a specific time.',
      },
      vocab: [
        { en: 'been to', ipa: '/bɪn tuː/', vi: 'đã từng đến (và đã về)', example: 'Have you ever been to Korea?' },
        { en: 'tried', ipa: '/traɪd/', vi: 'đã từng thử', example: 'I have tried Thai street food.' },
        { en: 'ridden', ipa: '/ˈrɪd.ən/', vi: 'đã từng cưỡi / đi (xe)', example: 'Have you ever ridden a horse?' },
        { en: 'never', ipa: '/ˈnev.ɚ/', vi: 'chưa từng bao giờ', example: 'I’ve never seen snow in real life.' },
      ],
      patterns: [
        {
          en: 'Have you ever [been to Japan]? — Yes, I have! / No, I’ve never [been there].',
          vi: 'Bạn đã từng [đến Nhật] bao giờ chưa? — Rồi! / Chưa, mình chưa từng [đến đó].',
        },
      ],
      pronunciation: [
        {
          sound: 'I’ve /aɪv/ · ever /ˈev.ɚ/ · been /bɪn/',
          tip: {
            vi: 'I’VE đọc gọn 1 âm /aɪv/ (ai-v nhẹ). BEEN đọc ngắn giống "bin", không kéo dài thành "biin".',
            en: 'Keep I’VE as one smooth syllable (/aɪv/) and BEEN short like "bin".',
          },
          example: 'Have you ever · I’ve never · been to',
        },
      ],
      audioLines: [
        'Have you ever been to another country?',
        'Yes, I have! I’ve been to Thailand and Singapore.',
        'Have you ever tried spicy street food at midnight?',
        'No, I haven’t. I’ve never tried really spicy food!',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và làm bài kiểm tra.', en: 'Listen to the 4 lines and complete the quiz.' },
        { vi: 'Thu âm 1 câu hỏi "Have you ever…?" và tự trả lời.', en: 'Record 1 "Have you ever…?" question and answer.' },
      ],
      voicePromptEn: 'Have you ever been to Japan? No, I’ve never been there, but I’ve tried sushi!',
      voicePromptVi: 'Bạn từng đến Nhật chưa? Mình chưa từng đến đó, nhưng mình đã ăn thử sushi rồi!',
      nextDayTeaser: { vi: 'Ngày 2: Nghe sâu – Hỏi về trải nghiệm ăn uống & du lịch!', en: 'Day 2: Deep Listening – Travel & food experiences!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w50d1-q1',
            question: { vi: 'Người trả lời đã từng đến những nước nào?', en: 'Which countries has the speaker been to?' },
            options: ['Nhật Bản và Hàn Quốc', 'Thái Lan và Singapore', 'Chưa từng đi nước ngoài'],
            correctIndex: 1,
            explanation: { vi: '"I’ve been to Thailand and Singapore."', en: 'Thailand and Singapore.' },
          },
        ],
      },
    },
    {
      dayNumber: 2,
      slug: 'travel-food-experiences-listening',
      title: { vi: 'Nghe sâu: Trải nghiệm du lịch & ẩm thực lạ', en: 'Deep Listening: Travel & Food Experiences' },
      subtitle: { vi: 'solo trip, local dish, once, twice, bucket list', en: 'Catch experience details and how many times' },
      goal: {
        vi: 'Nghe hiểu cuộc trò chuyện hỏi về những trải nghiệm lần đầu và số lần đã thử.',
        en: 'Understand conversations about first-time experiences and frequency (once, twice).',
      },
      intro: {
        vi: 'Khi nói trải nghiệm, người bản xứ hay thêm số lần: once (1 lần), twice (2 lần), a few times (vài lần).',
        en: 'People often add how many times they’ve done something: once, twice, or a few times.',
      },
      vocab: [
        { en: 'solo trip', ipa: '/ˈsoʊ.loʊ trɪp/', vi: 'chuyến đi du lịch một mình', example: 'Have you ever taken a solo trip?' },
        { en: 'once', ipa: '/wʌns/', vi: 'một lần', example: 'I’ve been camping once.' },
        { en: 'twice', ipa: '/twaɪs/', vi: 'hai lần', example: 'I’ve visited Hoi An twice.' },
        { en: 'bucket list', ipa: '/ˈbʌk.ɪt lɪst/', vi: 'danh sách việc muốn làm trong đời', example: 'Seeing snow is on my bucket list.' },
      ],
      patterns: [
        {
          en: 'Have you ever [taken a solo trip]? — Yes, [once], and it was amazing!',
          vi: 'Bạn đã từng [đi du lịch một mình] bao giờ chưa? — Rồi, [một lần], và tuyệt lắm!',
        },
      ],
      pronunciation: [
        {
          sound: 'once /wʌns/ · twice /twaɪs/',
          tip: {
            vi: 'Đừng quên âm /s/ ở cuối cả ONCE ("oăn-s") và TWICE ("tờ-quai-s").',
            en: 'Keep the final /s/ crisp in both ONCE and TWICE.',
          },
          example: 'solo trip · once · twice · bucket list',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Have you ever taken a solo trip?' },
        { speaker: 'B', text: 'Yes, I’ve done it twice! Once to Da Lat and once to Bangkok.' },
        { speaker: 'A', text: 'Wow, I’ve never traveled alone. Was it scary?' },
        { speaker: 'B', text: 'A little at first, but you meet so many friendly people!' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu hỏi.', en: 'Listen and answer the 2 questions.' },
      ],
      voicePromptEn: 'I’ve taken a solo trip twice, and seeing snow is still on my bucket list.',
      voicePromptVi: 'Mình đã đi du lịch một mình hai lần rồi, còn ngắm tuyết vẫn nằm trong danh sách ước mơ.',
      nextDayTeaser: { vi: 'Ngày 3: Chuyển mượt từ Present Perfect sang Past Simple!', en: 'Day 3: Switching from Present Perfect to Past Simple!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and pick the right answer.' },
        items: [
          {
            id: 'w50d2-q1',
            question: { vi: 'Người B đã đi du lịch một mình mấy lần?', en: 'How many times has Speaker B taken a solo trip?' },
            options: ['1 lần', '2 lần', 'Chưa từng'],
            correctIndex: 1,
            explanation: { vi: '"Yes, I’ve done it twice!"', en: 'Twice.' },
          },
          {
            id: 'w50d2-q2',
            question: { vi: 'Người A từng đi du lịch một mình chưa?', en: 'Has Speaker A ever traveled alone?' },
            options: ['Chưa từng', 'Đã đi một lần', 'Đi mỗi năm'],
            correctIndex: 0,
            explanation: { vi: '"Wow, I’ve never traveled alone."', en: 'Never.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'perfect-to-past-follow-up',
      title: { vi: 'Công thức vàng: Hỏi Have you ever → Kể chi tiết bằng V2', en: 'Golden Combo: Present Perfect → Past Simple' },
      subtitle: { vi: 'Have you ever…? → Yes, I went there in 2022', en: 'Start with experience, then give specific details' },
      goal: {
        vi: 'Biết cách mở đầu bằng Present Perfect rồi chuyển sang Past Simple để kể thời gian và chi tiết.',
        en: 'Open with Present Perfect, then switch to Past Simple for specific time and details.',
      },
      intro: {
        vi: 'Đây là bí quyết nói tự nhiên chuẩn A2: Câu 1 hỏi/đáp trải nghiệm chung (Have you ever…?), Câu 2 kể cụ thể hồi nào & ra sao (When did you…? / I went there last year).',
        en: 'Key A2 fluency trick: introduce the experience in Present Perfect, then switch to Past Simple for when and how it happened.',
      },
      vocab: [
        { en: 'broken a bone', ipa: '/ˈbroʊ.kən ə boʊn/', vi: 'từng bị gãy xương', example: 'Have you ever broken a bone?' },
        { en: 'lost your wallet', ipa: '/lɔːst jʊr ˈwɑː.lɪt/', vi: 'từng làm mất ví', example: 'I’ve lost my wallet once.' },
        { en: 'met a celebrity', ipa: '/met ə səˈleb.rə.t̬i/', vi: 'từng gặp người nổi tiếng', example: 'She has met a famous singer.' },
      ],
      patterns: [
        {
          en: 'Have you ever [lost your wallet]? — Yes, I have. It [happened two years ago at the airport].',
          vi: 'Bạn từng [mất ví] chưa? — Rồi. Chuyện đó [xảy ra cách đây 2 năm ở sân bay].',
        },
      ],
      pronunciation: [
        {
          sound: 'broken /ˈbroʊ.kən/ · celebrity /səˈleb.rə.t̬i/',
          tip: {
            vi: 'BROKEN nhấn âm đầu BRÂU. CELEBRITY nhấn âm 2 LE: sờ-LE-brờ-ti.',
            en: 'Stress BRO in BRO-ken and LEB in ce-LEB-ri-ty.',
          },
          example: 'broken a bone · lost my wallet · met a celebrity',
        },
      ],
      audioLines: [
        'Have you ever lost something important while traveling?',
        'Yes, I have! I lost my passport once.',
        'Oh really? When did that happen?',
        'It happened in 2022. I left it on a train, but the staff found it for me!',
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm 2 câu kiểm tra.', en: 'Listen and complete the 2 quiz questions.' },
        { vi: 'Tập chuyển từ "Yes, I have" sang một câu quá khứ kể thời điểm.', en: 'Practice following "Yes, I have" with a Past Simple detail.' },
      ],
      voicePromptEn: 'Yes, I have! I lost my wallet once. It happened two years ago at a cafe.',
      voicePromptVi: 'Rồi! Mình từng mất ví một lần. Chuyện xảy ra cách đây hai năm ở quán cà phê.',
      nextDayTeaser: { vi: 'Ngày 4: Nghe sâu – Những trải nghiệm "lần đầu tiên" đáng nhớ!', en: 'Day 4: Deep Listening – Memorable first-time experiences!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn chi tiết đúng.', en: 'Listen and choose the right detail.' },
        items: [
          {
            id: 'w50d3-q1',
            question: { vi: 'Người trả lời từng làm mất món đồ gì?', en: 'What did the speaker once lose?' },
            options: ['Điện thoại', 'Hộ chiếu (passport)', 'Ví tiền'],
            correctIndex: 1,
            explanation: { vi: '"I lost my passport once."', en: 'Their passport.' },
          },
          {
            id: 'w50d3-q2',
            question: { vi: 'Chuyện đó xảy ra vào năm nào?', en: 'When did it happen?' },
            options: ['2020', '2022', '2024'],
            correctIndex: 1,
            explanation: { vi: '"It happened in 2022."', en: 'In 2022.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'first-time-memories-listening',
      title: { vi: 'Nghe sâu: Kể về lần đầu tiên (first time)', en: 'Deep Listening: The First Time I…' },
      subtitle: { vi: 'for the first time, nervous, proud, give a speech', en: 'Understand stories about milestone firsts' },
      goal: {
        vi: 'Nghe hiểu cảm xúc và diễn biến của một trải nghiệm lần đầu tiên trong đời.',
        en: 'Understand the feelings and outcome of a first-time milestone.',
      },
      intro: {
        vi: 'Trải nghiệm lần đầu luôn đáng nhớ: lần đầu thuyết trình bằng tiếng Anh, lần đầu sống xa nhà, lần đầu đi máy bay!',
        en: 'First-time milestones are great conversation starters: first flight, first presentation, first time living alone.',
      },
      vocab: [
        { en: 'for the first time', ipa: '/fɔːr ðə fɝːst taɪm/', vi: 'lần đầu tiên', example: 'I flew on a plane for the first time.' },
        { en: 'give a speech', ipa: '/ɡɪv ə spiːtʃ/', vi: 'phát biểu / thuyết trình', example: 'Have you ever given a speech in English?' },
        { en: 'nervous', ipa: '/ˈnɝː.vəs/', vi: 'hồi hộp / lo lắng', example: 'I was super nervous at first.' },
        { en: 'proud', ipa: '/praʊd/', vi: 'tự hào', example: 'I felt really proud of myself.' },
      ],
      patterns: [
        {
          en: 'The first time I [gave a speech in English], I felt [nervous], but then I felt [proud].',
          vi: 'Lần đầu tiên mình [thuyết trình bằng tiếng Anh], mình thấy [hồi hộp], nhưng sau đó rất [tự hào].',
        },
      ],
      pronunciation: [
        {
          sound: 'nervous /ˈnɝː.vəs/ · proud /praʊd/',
          tip: {
            vi: 'NERVOUS nhấn âm đầu NƠ: NƠ-vợt-s. PROUD đọc tròn âm /aʊ/: pờ-RAO-đ.',
            en: 'Stress NER in NER-vous; end PROUD with a clear /d/.',
          },
          example: 'for the first time · nervous · proud',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Have you ever given a presentation in English at work?' },
        { speaker: 'B', text: 'Yes, I did it for the first time last month!' },
        { speaker: 'A', text: 'How did it go? Were you nervous?' },
        { speaker: 'B', text: 'My hands were shaking at first, but everyone clapped at the end. I felt so proud!' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu hỏi.', en: 'Listen and answer the 2 questions.' },
      ],
      voicePromptEn: 'I gave a presentation in English for the first time last month and felt so proud!',
      voicePromptVi: 'Tháng trước mình lần đầu thuyết trình bằng tiếng Anh và thấy rất tự hào!',
      nextDayTeaser: { vi: 'Ngày 5: Chia sẻ những điều đã làm & chưa từng làm trong danh sách ước mơ!', en: 'Day 5: Sharing your bucket list!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w50d4-q1',
            question: { vi: 'Người B lần đầu thuyết trình bằng tiếng Anh khi nào?', en: 'When did Speaker B give their first English presentation?' },
            options: ['Tuần trước', 'Tháng trước', 'Năm ngoái'],
            correctIndex: 1,
            explanation: { vi: '"Yes, I did it for the first time last month!"', en: 'Last month.' },
          },
          {
            id: 'w50d4-q2',
            question: { vi: 'Lúc cuối buổi thuyết trình, mọi người đã làm gì?', en: 'What did everyone do at the end?' },
            options: ['Vỗ tay khen ngợi', 'Đặt rất nhiều câu hỏi khó', 'Rời phòng ngay'],
            correctIndex: 0,
            explanation: { vi: '"everyone clapped at the end."', en: 'Everyone clapped.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'bucket-list-story',
      title: { vi: 'Ghép mạch: Danh sách trải nghiệm (Done vs. Never)', en: 'Putting It Together: My Bucket List' },
      subtitle: { vi: 'I’ve already tried… / I’ve never… / Hopefully one day!', en: 'Share what you’ve done and what you dream of doing' },
      goal: {
        vi: 'Nói trôi chảy 4 câu về một trải nghiệm đã làm và một trải nghiệm bạn muốn thử trong tương lai.',
        en: 'Speak 4 smooth sentences about one experience you’ve had and one on your bucket list.',
      },
      intro: {
        vi: 'Kết hợp Present Perfect (I’ve tried / I’ve never) với Past Simple (chi tiết) và một câu ước mơ tương lai!',
        en: 'Blend Present Perfect (I’ve tried / I’ve never), Past Simple details, and a future wish.',
      },
      vocab: [
        { en: 'go snorkeling', ipa: '/ɡoʊ ˈsnɔːr.kəl.ɪŋ/', vi: 'lặn ngắm san hô bằng ống thở', example: 'I’ve been snorkeling once.' },
        { en: 'hopefully', ipa: '/ˈhoʊp.fəl.i/', vi: 'hy vọng là', example: 'Hopefully, I’ll see snow next winter.' },
      ],
      patterns: [
        {
          en: 'I’ve [been snorkeling] once—I [did it in Phu Quoc]. I’ve never [seen snow], so hopefully one day!',
          vi: 'Mình từng [lặn ngắm san hô] một lần ở [Phú Quốc]. Mình chưa từng [thấy tuyết], hy vọng một ngày nào đó sẽ được!',
        },
      ],
      pronunciation: [
        {
          sound: 'hopefully /ˈhoʊp.fəl.i/',
          tip: {
            vi: 'Nhấn âm đầu HÔUP: HÔUP-fờ-li.',
            en: 'Stress HOPE in HOPE-ful-ly.',
          },
          example: 'snorkeling · hopefully · never',
        },
      ],
      audioLines: [
        'I love trying new things whenever I travel.',
        'I’ve been snorkeling once—I tried it in Nha Trang two years ago.',
        'It was scary for two minutes, then I saw colorful fish everywhere!',
        'I’ve never seen real snow, so that’s still at the top of my bucket list.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và thu âm danh sách trải nghiệm của bạn.', en: 'Listen and record your own mini bucket list.' },
      ],
      voicePromptEn: 'I’ve been snorkeling once in Nha Trang. I’ve never seen snow, so hopefully one day!',
      voicePromptVi: 'Mình từng lặn ngắm san hô một lần ở Nha Trang. Mình chưa từng thấy tuyết, hy vọng một ngày nào đó!',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill – Phản xạ Have you ever…?!', en: 'Day 6: Speed Drill – Have you ever…?' },
    },
    {
      dayNumber: 6,
      slug: 'week50-speed-drill',
      title: { vi: 'Speed Drill: Trải nghiệm lần đầu', en: 'Speed Drill: Life Experiences' },
      subtitle: { vi: '4 câu hỏi nhanh với Have you ever…?', en: '4 rapid-fire experience prompts' },
      goal: {
        vi: 'Trả lời nhanh Yes, I have / No, I’ve never kèm 1 chi tiết ngắn trong 4–5 giây.',
        en: 'Answer with Yes, I have / No, I’ve never plus a short detail in 4–5 seconds.',
      },
      intro: {
        vi: 'Đừng chỉ trả lời mỗi Yes/No! Tập phản xạ thêm ngay "once", "never", hoặc "last year" phía sau.',
        en: 'Go beyond Yes/No—add "once", "never", or a quick Past Simple detail.',
      },
      vocab: [
        { en: 'camped', ipa: '/kæmpt/', vi: 'đã cắm trại', example: 'I’ve camped in the forest twice.' },
      ],
      patterns: [
        {
          en: 'Yes, I have—I [did it last year]. / No, I’ve never [tried that].',
          vi: 'Rồi, mình [làm hồi năm ngoái]. / Chưa, mình chưa từng [thử].',
        },
      ],
      pronunciation: [
        {
          sound: 'camped /kæmpt/',
          tip: {
            vi: 'Đọc gọn 1 âm tiết: "kæm-pt".',
            en: 'Say CAMPED as one crisp syllable ending in /pt/.',
          },
          example: 'camped · tried · never',
        },
      ],
      audioLines: [
        'Have you ever camped overnight? Yes, I’ve done it twice!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 4 lượt Speed Drill.', en: 'Complete all 4 Speed Drill prompts.' },
      ],
      voicePromptEn: 'No, I’ve never been to Europe, but I’ve visited Singapore twice.',
      voicePromptVi: 'Chưa, mình chưa từng đi châu Âu, nhưng mình đã đến Singapore hai lần.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai trò chuyện về những trải nghiệm đáng nhớ!', en: 'Day 7: Role-play sharing bucket-list experiences!' },
      speedDrill: [
        { id: 'w50-sd1', promptEn: 'Have you ever traveled alone?', promptVi: 'Bạn đã từng đi du lịch một mình chưa?', sampleAnswerEn: 'Yes, I’ve done it once. I went to Da Lat.', sampleAnswerVi: 'Rồi, mình đi một lần rồi. Mình đi Đà Lạt.', targetSeconds: 5 },
        { id: 'w50-sd2', promptEn: 'Have you ever met a famous person?', promptVi: 'Bạn từng gặp người nổi tiếng bao giờ chưa?', sampleAnswerEn: 'No, I’ve never met a celebrity.', sampleAnswerVi: 'Chưa, mình chưa từng gặp người nổi tiếng.', targetSeconds: 4 },
        { id: 'w50-sd3', promptEn: 'Have you ever tried really spicy food?', promptVi: 'Bạn từng thử đồ ăn siêu cay chưa?', sampleAnswerEn: 'Yes, I have! I tried it in Thailand.', sampleAnswerVi: 'Rồi! Mình từng thử ở Thái Lan.', targetSeconds: 4 },
        { id: 'w50-sd4', promptEn: 'What is one thing you’ve never done?', promptVi: 'Kể 1 việc bạn chưa từng làm trong đời.', sampleAnswerEn: 'I’ve never seen snow in real life.', sampleAnswerVi: 'Mình chưa từng thấy tuyết ngoài đời thật.', targetSeconds: 4 },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week50-roleplay',
      title: { vi: 'Nhập vai: Chia sẻ trải nghiệm "Lần đầu tiên"', en: 'Role-Play: Have You Ever…?' },
      subtitle: { vi: 'Hội thoại 4 lượt cùng bạn mới Maya', en: '4-turn experience swap with Maya' },
      goal: {
        vi: 'Hỏi và trả lời tự nhiên về trải nghiệm trong đời, kết hợp chuyển sang Past Simple khi kể chi tiết.',
        en: 'Ask and answer about life experiences and follow up with Past Simple details.',
      },
      intro: {
        vi: 'Bạn và Maya đang chơi trò hỏi đáp "Have you ever…?" trong buổi giao lưu cuối tuần. Hãy chia sẻ thật tự nhiên nhé!',
        en: 'You and Maya are playing a friendly "Have you ever…?" chat at a weekend meetup.',
      },
      vocab: [
        { en: 'definitely', ipa: '/ˈdef.ən.ət.li/', vi: 'chắc chắn rồi', example: 'You should definitely try it!' },
      ],
      patterns: [
        {
          en: 'Have you ever [been camping]? — Yes, I [went last summer].',
          vi: 'Bạn từng [đi cắm trại] chưa? — Rồi, mình [đi hồi hè năm ngoái].',
        },
      ],
      pronunciation: [
        {
          sound: 'definitely /ˈdef.ən.ət.li/',
          tip: {
            vi: 'Nhấn âm đầu ĐE: ĐE-fờ-nợt-li.',
            en: 'Stress DEF in DEF-i-nite-ly.',
          },
          example: 'definitely · Have you ever · I’ve never',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Have you ever been camping in the mountains?' },
        { speaker: 'B', text: 'Yes, I have! I went for the first time last year.' },
        { speaker: 'A', text: 'Cool! Have you ever seen snow?' },
        { speaker: 'B', text: 'No, I’ve never seen snow, so it’s on my bucket list!' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 4 lượt nhập vai cùng Maya và tự chấm điểm.', en: 'Finish the 4-turn role-play with Maya and self-rate.' },
      ],
      voicePromptEn: 'Yes, I have! I tried it for the first time last year. I’ve never seen snow though!',
      voicePromptVi: 'Rồi! Mình thử lần đầu hồi năm ngoái. Nhưng mình chưa từng thấy tuyết!',
      nextDayTeaser: { vi: 'Tuần 51: Việc vừa mới hoặc đã làm xong (just / already / yet)!', en: 'Week 51: Present Perfect with just, already & yet!' },
      rolePlay: {
        scenario: { vi: 'Trò chuyện làm quen cùng Maya về những trải nghiệm lần đầu.', en: 'Icebreaker chat with Maya about life experiences and bucket lists.' },
        partnerName: 'Maya',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Hey! Have you ever taken a solo trip somewhere new?', vi: 'Chào bạn! Bạn đã từng đi du lịch một mình tới nơi mới chưa?' },
          { speaker: 'learner', en: 'Yes, I have! I went to Da Lat by myself two years ago.', vi: 'Rồi! Mình tự đi Đà Lạt một mình cách đây hai năm.' },
          { speaker: 'partner', en: 'Awesome! Was it scary at first? And what’s something you’ve never done?', vi: 'Tuyệt thế! Lúc đầu có sợ không? Còn việc gì bạn chưa từng làm?' },
          { speaker: 'learner', en: 'I was nervous at first, then felt proud. I’ve never seen snow—hopefully one day!', vi: 'Lúc đầu hơi run, sau thấy tự hào lắm. Mình chưa từng thấy tuyết—hy vọng một ngày nào đó!' },
        ],
      },
      rubricCriteria: [
        { id: 'w50-c1', label: { vi: 'Dùng đúng Have you ever / I’ve + V3 / I’ve never', en: 'Used Present Perfect for experiences accurately' }, description: { vi: 'Phân biệt đúng V3 (been, tried, seen) khi nói trải nghiệm.', en: 'Used correct past participles.' }, maxPoints: 5 },
        { id: 'w50-c2', label: { vi: 'Chuyển sang Past Simple khi kể thời điểm cụ thể', en: 'Switched to Past Simple for specific details' }, description: { vi: 'Kèm được mốc thời gian hoặc cảm xúc quá khứ.', en: 'Added when it happened and how it felt.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_51 = buildWeekLessons({
  weekNumber: 51,
  level: 'Level A1→A2',
  weekTitleVi: 'Việc vừa mới hoặc đã làm xong',
  weekTitleEn: 'Present Perfect: just / already / yet',
  days: [
    {
      dayNumber: 1,
      slug: 'just-already-basics',
      title: { vi: 'Vừa mới xong & Đã xong rồi (just / already)', en: 'Just & Already in Daily Updates' },
      subtitle: { vi: 'I’ve just…, I’ve already…, sent the email, arrived', en: 'Give crisp updates on what just happened or is already done' },
      goal: {
        vi: 'Dùng "just" cho việc vừa mới xảy ra tức thì và "already" cho việc đã làm xong trước dự kiến.',
        en: 'Use "just" for very recent actions and "already" for tasks completed earlier than expected.',
      },
      intro: {
        vi: 'Ở công sở và đời sống, hai từ này giúp bạn báo cáo tiến độ cực gọn: "I’ve just arrived" (Tôi vừa mới tới) và "I’ve already sent it" (Tôi đã gửi rồi).',
        en: 'At work and at home, "just" and "already" give instant clarity: "I’ve just arrived" and "I’ve already sent it."',
      },
      vocab: [
        { en: 'just', ipa: '/dʒʌst/', vi: 'vừa mới', example: 'I’ve just finished my lunch.' },
        { en: 'already', ipa: '/ɔːlˈred.i/', vi: 'đã … rồi', example: 'I’ve already booked the tickets.' },
        { en: 'sent the email', ipa: '/sent ði ˈiː.meɪl/', vi: 'đã gửi email', example: 'I’ve already sent the email to the team.' },
        { en: 'arrived', ipa: '/əˈraɪvd/', vi: 'đã tới nơi', example: 'She has just arrived at the office.' },
      ],
      patterns: [
        {
          en: 'I’ve just [arrived at the station].',
          vi: 'Mình vừa mới [tới nhà ga] xong.',
        },
        {
          en: 'Don’t worry, I’ve already [paid the bill].',
          vi: 'Đừng lo, mình đã [thanh toán hóa đơn] rồi.',
        },
      ],
      pronunciation: [
        {
          sound: 'just /dʒʌst/ · already /ɔːlˈred.i/',
          tip: {
            vi: 'ALREADY nhấn âm 2 RE: o-RE-đi. Đặt JUST và ALREADY ngay giữa have/has và V3.',
            en: 'Stress READ in al-READ-y; place both words between have/has and the past participle.',
          },
          example: 'I’ve just arrived · I’ve already sent it',
        },
      ],
      audioLines: [
        'Hi! I’ve just arrived at the cafe. Where are you?',
        'I’m on my way! Have you ordered yet?',
        'Yes, I’ve already ordered two iced lattes for us.',
        'Awesome, I’ve just parked my bike outside.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và trả lời câu hỏi kiểm tra.', en: 'Listen to the 4 lines and complete the quiz.' },
        { vi: 'Thu âm 2 câu cập nhật dùng just và already.', en: 'Record 2 status updates using just and already.' },
      ],
      voicePromptEn: 'I’ve just arrived at the office, and I’ve already checked my emails.',
      voicePromptVi: 'Mình vừa mới tới văn phòng và đã kiểm tra email rồi.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe sâu – Việc chưa làm xong với YET!', en: 'Day 2: Deep Listening – Not yet & Have you… yet?' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w51d1-q1',
            question: { vi: 'Người nói đã gọi đồ uống chưa?', en: 'Has the speaker ordered drinks yet?' },
            options: ['Chưa, đang đợi bạn', 'Rồi, đã gọi 2 ly latte đá', 'Vừa mới hủy đơn'],
            correctIndex: 1,
            explanation: { vi: '"I’ve already ordered two iced lattes for us."', en: 'Already ordered two iced lattes.' },
          },
        ],
      },
    },
    {
      dayNumber: 2,
      slug: 'yet-questions-negatives',
      title: { vi: 'Nghe sâu: Hỏi & Báo chưa xong với YET', en: 'Deep Listening: Using YET in Questions & Negatives' },
      subtitle: { vi: 'Have you… yet?, I haven’t… yet, Not yet, pack my bag', en: 'Ask if something is done and say what’s still pending' },
      goal: {
        vi: 'Nghe hiểu và dùng YET ở cuối câu hỏi và câu phủ định.',
        en: 'Understand and place YET at the end of questions and negative sentences.',
      },
      intro: {
        vi: 'Khác với just/already đứng giữa câu, YET luôn đứng ở CUỐI câu hỏi ("Bạn làm xong chưa?") và câu phủ định ("Tôi chưa làm"). Câu trả lời ngắn gọn nhất là: "Not yet!"',
        en: 'YET goes at the END of questions and negatives: "Have you finished yet?" / "Not yet!"',
      },
      vocab: [
        { en: 'yet', ipa: '/jet/', vi: 'chưa (cuối câu hỏi/phủ định)', example: 'Have you packed your bag yet?' },
        { en: 'Not yet', ipa: '/nɑːt jet/', vi: 'Vẫn chưa', example: 'Are you ready? — Not yet!' },
        { en: 'pack my bag', ipa: '/pæk maɪ bæɡ/', vi: 'xếp đồ vào vali/túi', example: 'I haven’t packed my bag yet.' },
        { en: 'check in', ipa: '/tʃek ɪn/', vi: 'làm thủ tục (sân bay/khách sạn)', example: 'Have you checked in online yet?' },
      ],
      patterns: [
        {
          en: 'Have you [finished the report] yet? — No, I haven’t [finished it] yet.',
          vi: 'Bạn đã [làm xong báo cáo] chưa? — Chưa, mình vẫn chưa [xong].',
        },
      ],
      pronunciation: [
        {
          sound: 'yet /jet/ · Not yet',
          tip: {
            vi: 'YET có âm /j/ nhẹ ở đầu (như yes) và âm /t/ cuối. Đừng đọc thành "dét".',
            en: 'Start YET with a soft /j/ glide like "yes" and tap the final /t/.',
          },
          example: 'Have you checked in yet? · Not yet!',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Our flight is tomorrow morning! Have you packed your bag yet?' },
        { speaker: 'B', text: 'Not yet! I’ve just finished work, so I’ll pack tonight.' },
        { speaker: 'A', text: 'Okay, what about online check-in? Have you done that yet?' },
        { speaker: 'B', text: 'Yes, I’ve already checked in and downloaded our boarding passes!' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu hỏi kiểm tra.', en: 'Listen and answer the 2 quiz questions.' },
      ],
      voicePromptEn: 'I haven’t packed my bag yet, but I’ve already checked in online.',
      voicePromptVi: 'Mình vẫn chưa xếp đồ, nhưng mình đã check-in online rồi.',
      nextDayTeaser: { vi: 'Ngày 3: Cập nhật tiến độ công việc tại văn phòng!', en: 'Day 3: Office progress updates!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và kiểm tra việc nào đã xong / chưa xong.', en: 'Listen and check what is done vs. pending.' },
        items: [
          {
            id: 'w51d2-q1',
            question: { vi: 'Người B đã xếp đồ vào túi chưa?', en: 'Has Speaker B packed their bag yet?' },
            options: ['Đã xếp xong từ sáng', 'Chưa, tối nay mới xếp', 'Đang xếp dở'],
            correctIndex: 1,
            explanation: { vi: '"Not yet! I’ve just finished work, so I’ll pack tonight."', en: 'Not yet—will pack tonight.' },
          },
          {
            id: 'w51d2-q2',
            question: { vi: 'Người B đã làm gì rồi?', en: 'What has Speaker B already done?' },
            options: ['Đặt taxi ra sân bay', 'Check-in online và tải thẻ lên máy bay', 'Mua quà lưu niệm'],
            correctIndex: 1,
            explanation: { vi: '"I’ve already checked in and downloaded our boarding passes!"', en: 'Checked in and downloaded boarding passes.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'work-progress-updates',
      title: { vi: 'Cập nhật tiến độ công việc (just / already / yet)', en: 'Work Progress Updates' },
      subtitle: { vi: 'update the file, reply to, print, schedule a meeting', en: 'Report what’s done and what’s left at work' },
      goal: {
        vi: 'Báo cáo tiến độ công việc ngắn gọn, chuyên nghiệp bằng just, already và yet.',
        en: 'Give crisp, professional task updates using just, already, and yet.',
      },
      intro: {
        vi: 'Trong cuộc họp 5 phút buổi sáng (daily stand-up), 3 từ just / already / yet giúp bạn báo cáo cực kỳ chuyên nghiệp.',
        en: 'In a quick morning stand-up, just, already, and yet make your status updates crystal clear.',
      },
      vocab: [
        { en: 'replied to', ipa: '/rɪˈplaɪd tuː/', vi: 'đã trả lời (email/tin nhắn)', example: 'I’ve already replied to the client.' },
        { en: 'updated', ipa: '/ˈʌp.deɪ.t̬ɪd/', vi: 'đã cập nhật', example: 'She has just updated the spreadsheet.' },
        { en: 'printed', ipa: '/ˈprɪn.tɪd/', vi: 'đã in ra', example: 'I haven’t printed the handouts yet.' },
        { en: 'deadline', ipa: '/ˈded.laɪn/', vi: 'hạn chót', example: 'We met the deadline!' },
      ],
      patterns: [
        {
          en: 'I’ve already [updated the file] and [replied to the client], but I haven’t [printed it] yet.',
          vi: 'Mình đã [cập nhật file] và [trả lời khách] rồi, nhưng vẫn chưa [in ra].',
        },
      ],
      pronunciation: [
        {
          sound: 'updated /ˈʌp.deɪ.t̬ɪd/ · printed /ˈprɪn.tɪd/',
          tip: {
            vi: 'Đuôi -ed sau /t/ hoặc /d/ đọc thành âm /ɪd/: "ắp-ĐÂY-tịt", "PRIN-tịt".',
            en: 'Pronounce -ed as /ɪd/ after t or d: up-DA-ted, PRIN-ted.',
          },
          example: 'updated · printed · replied to · deadline',
        },
      ],
      audioLines: [
        'Good morning! Here is my update for today.',
        'I’ve already replied to the client’s email from yesterday.',
        'I’ve just updated the budget file and shared it with Alex.',
        'I haven’t scheduled tomorrow’s meeting yet, but I’ll do it before noon.',
      ],
      missionSteps: [
        { vi: 'Nghe bản tin cập nhật công việc và làm 2 câu trắc nghiệm.', en: 'Listen to the work update and answer 2 questions.' },
        { vi: 'Đọc to 3 câu báo cáo tiến độ.', en: 'Read aloud the 3 progress update lines.' },
      ],
      voicePromptEn: 'I’ve already replied to the client and just updated the file, but I haven’t printed it yet.',
      voicePromptVi: 'Mình đã trả lời khách hàng và vừa cập nhật file xong, nhưng vẫn chưa in.',
      nextDayTeaser: { vi: 'Ngày 4: Nghe sâu – Chuẩn bị cho bữa tiệc / chuyến đi!', en: 'Day 4: Deep Listening – Party & trip checklist!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w51d3-q1',
            question: { vi: 'Người nói vừa mới làm xong việc gì?', en: 'What has the speaker just done?' },
            options: ['Đặt lịch họp ngày mai', 'Cập nhật file ngân sách và chia sẻ với Alex', 'In tài liệu'],
            correctIndex: 1,
            explanation: { vi: '"I’ve just updated the budget file and shared it with Alex."', en: 'Updated and shared the budget file.' },
          },
          {
            id: 'w51d3-q2',
            question: { vi: 'Việc gì vẫn chưa làm xong?', en: 'What hasn’t been done yet?' },
            options: ['Trả lời email khách hàng', 'Đặt lịch họp ngày mai', 'Gửi file cho Alex'],
            correctIndex: 1,
            explanation: { vi: '"I haven’t scheduled tomorrow’s meeting yet..."', en: 'Scheduling tomorrow’s meeting.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'checklist-dialogue-listening',
      title: { vi: 'Nghe sâu: Kiểm tra danh sách việc cần làm', en: 'Deep Listening: Checking Off a To-Do List' },
      subtitle: { vi: 'groceries, clean up, pick up, almost done', en: 'Coordinate chores and errands smoothly' },
      goal: {
        vi: 'Nghe bắt nhanh các đầu việc đã xong (already/just) và chưa xong (yet) giữa hai người.',
        en: 'Track completed vs. pending tasks in a fast-paced checklist dialogue.',
      },
      intro: {
        vi: 'Khi hai người cùng chuẩn bị cho một sự kiện (tiệc tối, dọn nhà, đi chơi), mẫu câu hỏi "Have you… yet?" xuất hiện liên tục!',
        en: 'When two people split a to-do list, "Have you… yet?" keeps everything organized.',
      },
      vocab: [
        { en: 'groceries', ipa: '/ˈɡroʊ.sɚ.iz/', vi: 'đồ ăn / thực phẩm mua ở siêu thị', example: 'I’ve already bought the groceries.' },
        { en: 'pick up', ipa: '/pɪk ʌp/', vi: 'ghé lấy / đón', example: 'Have you picked up the cake yet?' },
        { en: 'almost done', ipa: '/ˈɔːl.moʊst dʌn/', vi: 'gần xong rồi', example: 'Dinner is almost done!' },
      ],
      patterns: [
        {
          en: 'Have you [picked up the cake] yet? — Yes, I’ve just [put it in the fridge].',
          vi: 'Bạn đã [lấy bánh kem] chưa? — Rồi, mình vừa mới [bỏ vào tủ lạnh] xong.',
        },
      ],
      pronunciation: [
        {
          sound: 'groceries /ˈɡroʊ.sɚ.iz/ · almost /ˈɔːl.moʊst/',
          tip: {
            vi: 'GROCERIES đọc 3 âm tiết: GRÂU-sờ-ri-z. ALMOST nhấn âm đầu O.',
            en: 'Say GRO-cer-ies in 3 syllables and stress AL in AL-most.',
          },
          example: 'groceries · pick up · almost done',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Our guests are coming in thirty minutes! Are we ready?' },
        { speaker: 'B', text: 'Almost! I’ve already cleaned the living room and bought the groceries.' },
        { speaker: 'A', text: 'Great! Have you picked up the birthday cake yet?' },
        { speaker: 'B', text: 'Oops, not yet! Can you grab it? I’ve just started cooking the pasta.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu hỏi.', en: 'Listen and answer the 2 questions.' },
      ],
      voicePromptEn: 'I’ve already cleaned the living room, but I haven’t picked up the cake yet!',
      voicePromptVi: 'Mình đã dọn phòng khách rồi, nhưng vẫn chưa đi lấy bánh kem!',
      nextDayTeaser: { vi: 'Ngày 5: Tổng hợp bản tin cập nhật trạng thái hoàn chỉnh!', en: 'Day 5: Complete status update!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w51d4-q1',
            question: { vi: 'Khách sẽ đến sau bao lâu nữa?', en: 'When are the guests arriving?' },
            options: ['15 phút nữa', '30 phút nữa', '1 tiếng nữa'],
            correctIndex: 1,
            explanation: { vi: '"Our guests are coming in thirty minutes!"', en: 'In thirty minutes.' },
          },
          {
            id: 'w51d4-q2',
            question: { vi: 'Việc nào vẫn chưa làm?', en: 'Which task hasn’t been done yet?' },
            options: ['Dọn phòng khách', 'Mua đồ siêu thị', 'Lấy bánh sinh nhật'],
            correctIndex: 2,
            explanation: { vi: '"Have you picked up the birthday cake yet? — Oops, not yet!"', en: 'Picking up the birthday cake.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'status-update-synthesis',
      title: { vi: 'Ghép mạch: Báo cáo việc vừa xong, đã xong & chưa xong', en: 'Putting It Together: Full Status Update' },
      subtitle: { vi: 'Kết hợp nhuần nhuyễn just + already + yet', en: 'Combine just, already & yet in one breath' },
      goal: {
        vi: 'Nói liền mạch 4 câu cập nhật tình hình chuẩn bị cho một chuyến đi hoặc dự án.',
        en: 'Deliver a 4-sentence update combining just, already, and yet.',
      },
      intro: {
        vi: 'Hãy ghép cả 3 từ khóa Tuần 51 vào cùng một đoạn nói tự nhiên: vừa làm gì (just), đã xong gì (already), còn gì chưa làm (yet).',
        en: 'Blend all three Week 51 markers into one smooth update: just, already, and yet.',
      },
      vocab: [
        { en: 'book a taxi', ipa: '/bʊk ə ˈtæk.si/', vi: 'đặt xe taxi', example: 'I’ve just booked a taxi to the airport.' },
        { en: 'water the plants', ipa: '/ˈwɔː.tɚ ðə plænts/', vi: 'tưới cây', example: 'I haven’t watered the plants yet.' },
      ],
      patterns: [
        {
          en: 'I’ve already [locked the back door], and I’ve just [booked a taxi]. I haven’t [turned off the AC] yet.',
          vi: 'Mình đã [khóa cửa sau] rồi, và vừa mới [đặt taxi] xong. Mình vẫn chưa [tắt điều hòa].',
        },
      ],
      pronunciation: [
        {
          sound: 'water the plants',
          tip: {
            vi: 'Động từ WATER (tưới nước) đọc giống danh từ: "WÓ-tờ" (US: "WÓ-đờ").',
            en: 'Pronounce the verb WATER with a soft flap /d/ in US English.',
          },
          example: 'book a taxi · water the plants',
        },
      ],
      audioLines: [
        'We’re leaving for the airport in ten minutes!',
        'I’ve already packed my suitcase and checked in online.',
        'I’ve just booked a taxi, and it’s arriving in three minutes.',
        'Wait—I haven’t watered the plants yet! Give me one second.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và thu âm phần cập nhật của riêng bạn.', en: 'Listen and record your own 3-marker update.' },
      ],
      voicePromptEn: 'I’ve already packed my bag and just booked a taxi, but I haven’t watered the plants yet!',
      voicePromptVi: 'Mình đã xếp vali và vừa đặt taxi rồi, nhưng vẫn chưa tưới cây!',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill – Phản xạ just / already / yet!', en: 'Day 6: Speed Drill – Just, already & yet!' },
    },
    {
      dayNumber: 6,
      slug: 'week51-speed-drill',
      title: { vi: 'Speed Drill: Việc vừa mới & đã làm xong', en: 'Speed Drill: Just, Already & Yet' },
      subtitle: { vi: '4 câu phản xạ nhanh cập nhật tiến độ', en: '4 rapid progress-update prompts' },
      goal: {
        vi: 'Phản xạ đúng vị trí just / already (giữa câu) và yet (cuối câu) trong 4–5 giây.',
        en: 'Place just/already mid-sentence and yet at the end in 4–5 seconds.',
      },
      intro: {
        vi: 'Bật nhanh câu trả lời theo đúng tình huống gợi ý nhé!',
        en: 'Give a crisp update for each prompt!',
      },
      vocab: [
        { en: 'charge my phone', ipa: '/tʃɑːrdʒ maɪ foʊn/', vi: 'sạc pin điện thoại', example: 'I haven’t charged my phone yet.' },
      ],
      patterns: [
        {
          en: 'I’ve just [finished] / I’ve already [done it] / I haven’t [done it] yet.',
          vi: 'Mình vừa mới [xong] / Mình đã [làm rồi] / Mình vẫn chưa [làm].',
        },
      ],
      pronunciation: [
        {
          sound: 'charge /tʃɑːrdʒ/',
          tip: {
            vi: 'Bật rõ âm /tʃ/ đầu và /dʒ/ cuối: "chaa-j".',
            en: 'Keep both the /tʃ/ start and /dʒ/ ending clear in CHARGE.',
          },
          example: 'charge my phone · already · yet',
        },
      ],
      audioLines: [
        'Have you eaten lunch yet? Yes, I’ve just finished!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 4 lượt Speed Drill đúng giờ.', en: 'Finish all 4 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'I’ve just finished lunch, and I’ve already sent the email!',
      voicePromptVi: 'Mình vừa mới ăn trưa xong và đã gửi email rồi!',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai rà soát công việc trước giờ họp / chuyến đi!', en: 'Day 7: Role-play checking off tasks!' },
      speedDrill: [
        { id: 'w51-sd1', promptEn: 'Have you had lunch yet? (Say you finished 2 minutes ago)', promptVi: 'Bạn ăn trưa chưa? (Nói bạn vừa mới ăn xong)', sampleAnswerEn: 'Yes, I’ve just finished lunch.', sampleAnswerVi: 'Rồi, mình vừa mới ăn trưa xong.', targetSeconds: 4 },
        { id: 'w51-sd2', promptEn: 'Don’t forget to send the email! (Say it’s already done)', promptVi: 'Nhớ gửi email nhé! (Nói bạn đã gửi rồi)', sampleAnswerEn: 'Don’t worry, I’ve already sent it.', sampleAnswerVi: 'Đừng lo, mình đã gửi rồi.', targetSeconds: 4 },
        { id: 'w51-sd3', promptEn: 'Are you ready for the trip? (Say you haven’t packed yet)', promptVi: 'Bạn sẵn sàng đi du lịch chưa? (Nói chưa xếp đồ)', sampleAnswerEn: 'Not yet! I haven’t packed my bag yet.', sampleAnswerVi: 'Chưa! Mình vẫn chưa xếp đồ.', targetSeconds: 5 },
        { id: 'w51-sd4', promptEn: 'Ask your friend if they have booked the tickets.', promptVi: 'Hỏi bạn mình đã đặt vé chưa.', sampleAnswerEn: 'Have you booked the tickets yet?', sampleAnswerVi: 'Bạn đã đặt vé chưa?', targetSeconds: 4 },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week51-roleplay',
      title: { vi: 'Nhập vai: Rà soát danh sách việc trước giờ khởi hành', en: 'Role-Play: Pre-Trip Checklist' },
      subtitle: { vi: 'Hội thoại 4 lượt cùng bạn đồng hành Sam', en: '4-turn checklist chat with travel buddy Sam' },
      goal: {
        vi: 'Phối hợp kiểm tra tiến độ bằng just, already và yet một cách tự nhiên.',
        en: 'Coordinate a pre-trip checklist naturally using just, already, and yet.',
      },
      intro: {
        vi: 'Chỉ còn 1 tiếng nữa là ra sân bay! Bạn và Sam đang rà soát lại mọi thứ trước khi khóa cửa.',
        en: 'One hour before heading to the airport! Check off the last items with Sam.',
      },
      vocab: [
        { en: 'all set', ipa: '/ɔːl set/', vi: 'xong xuôi hết cả rồi', example: 'We’re all set to go!' },
      ],
      patterns: [
        {
          en: 'I’ve already [checked in], and I’ve just [booked the taxi]. I haven’t [locked the door] yet.',
          vi: 'Mình đã [check-in] rồi và vừa [đặt taxi] xong. Mình chưa [khóa cửa].',
        },
      ],
      pronunciation: [
        {
          sound: 'all set',
          tip: {
            vi: 'Đọc rõ ràng dứt khoát: "o-SÉT".',
            en: 'Say "all SET" crisply.',
          },
          example: 'all set · already · just · yet',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Are we ready to leave? Have you checked in online yet?' },
        { speaker: 'B', text: 'Yes, I’ve already checked in and saved our passes.' },
        { speaker: 'A', text: 'Nice! What about the taxi?' },
        { speaker: 'B', text: 'I’ve just booked it! I haven’t grabbed my sunglasses yet—give me a second.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 4 lượt đóng vai với Sam và tự đánh giá.', en: 'Complete the 4-turn role-play with Sam and self-rate.' },
      ],
      voicePromptEn: 'I’ve already checked in and just booked the taxi. I haven’t grabbed my sunglasses yet!',
      voicePromptVi: 'Mình đã check-in rồi và vừa mới đặt taxi. Mình chưa lấy kính râm!',
      nextDayTeaser: { vi: 'Tuần 52: Khoảng thời gian gắn bó (for / since / How long…?)!', en: 'Week 52: Duration with for, since & How long…?' },
      rolePlay: {
        scenario: { vi: 'Cùng bạn đồng hành Sam kiểm tra đồ đạc trước khi ra sân bay.', en: 'Doing a final pre-trip check with travel buddy Sam.' },
        partnerName: 'Sam',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Hey! The flight is in three hours. Have you packed your bag yet?', vi: 'Này! 3 tiếng nữa bay rồi. Bạn đã xếp xong túi chưa?' },
          { speaker: 'learner', en: 'Yes, I’ve already packed my bag and checked in online!', vi: 'Rồi, mình đã xếp xong túi và check-in online luôn rồi!' },
          { speaker: 'partner', en: 'Awesome! What about the ride to the airport? Have you booked a taxi yet?', vi: 'Tuyệt! Thế còn xe ra sân bay? Bạn đặt taxi chưa?' },
          { speaker: 'learner', en: 'I’ve just booked it! Wait—I haven’t watered the plants yet, give me one minute!', vi: 'Mình vừa mới đặt xong! Khoan—mình chưa tưới cây, đợi mình một phút nhé!' },
        ],
      },
      rubricCriteria: [
        { id: 'w51-c1', label: { vi: 'Dùng đúng vị trí just / already / yet', en: 'Placed just, already & yet accurately' }, description: { vi: 'just/already giữa câu; yet cuối câu hỏi/phủ định.', en: 'Mid-sentence for just/already; end-of-sentence for yet.' }, maxPoints: 5 },
        { id: 'w51-c2', label: { vi: 'Phản hồi tự nhiên, rõ ràng tình trạng công việc', en: 'Gave clear, natural task updates' }, description: { vi: 'Nêu rõ việc đã xong và việc còn lại.', en: 'Clearly stated what is done and pending.' }, maxPoints: 5 },
      ],
    },
  ],
});

export const WEEKS_47_TO_51: LessonDay[] = [
  ...WEEK_47,
  ...WEEK_48,
  ...WEEK_49,
  ...WEEK_50,
  ...WEEK_51,
];
