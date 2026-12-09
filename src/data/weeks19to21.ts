import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_19 = buildWeekLessons({
  weekNumber: 19,
  level: 'Level A1 Daily',
  weekTitleVi: 'Checkpoint 1 — Ôn tập & Kiểm tra Tuần 13–18',
  weekTitleEn: 'Checkpoint 1 — Weeks 13–18 Review & Test',
  days: [
    {
      dayNumber: 1,
      slug: 'cp1-shadow-tricky-audio',
      title: { vi: 'Nghe & Nhại lại 6 mẫu âm hay vấp (Tuần 13–18)', en: 'Re-Listen & Shadow Tricky Sounds (W13–W18)' },
      subtitle: { vi: 'Chỉnh tận gốc /ð/, đuôi -s, don\'t/doesn\'t, -teen/-ty và there is/are', en: 'Fix /ð/, -s endings, do/does, -teen/-ty & there is/are' },
      goal: {
        vi: 'Nghe lại và nhại chuẩn 6 câu đại diện cho 6 chủ đề lớn từ Tuần 13 đến Tuần 18.',
        en: 'Shadow 6 signature sentences spanning Weeks 13–18 at natural speed.',
      },
      intro: {
        vi: 'Chào mừng bạn đến với CHECKPOINT 1 (Tuần 19)! Tuần ôn tập này cực kỳ quan trọng vì giúp bạn khóa chặt toàn bộ 6 tuần đầu A1 trước khi tăng tốc tiếp. Ngày 1 mình tập trung chỉnh phát âm và độ mượt của 6 câu kinh điển nhất nhé!',
        en: 'Welcome to CHECKPOINT 1! Today locks in pronunciation and smooth rhythm across Weeks 13–18.',
      },
      vocab: [
        { en: 'mother / brother', ipa: '/ˈmʌð.ɚ/ · /ˈbrʌð.ɚ/', vi: 'mẹ / anh em trai (âm /ð/)', example: 'My brother lives in Da Nang.' },
        { en: "doesn't / always", ipa: '/ˈdʌz.ənt/ · /ˈɑːl.weɪz/', vi: 'không (he/she) / luôn luôn', example: "She doesn't drink coffee at night." },
        { en: 'nineteen / ninety', ipa: '/ˌnaɪnˈtiːn/ · /ˈnaɪn.t̬i/', vi: '19 / 90', example: 'Is it nineteen or ninety dollars?' },
        { en: 'there is / there are', ipa: '/ðer ɪz/ · /ðer ɑːr/', vi: 'có (1 cái / nhiều cái)', example: 'There are two shelves in my room.' },
      ],
      patterns: [
        {
          en: "My older brother lives in Ho Chi Minh City, and she doesn't stay up late.",
          vi: 'Anh trai mình sống ở TP.HCM, còn cô ấy không thức khuya.',
          note: {
            vi: 'Quy trình 3 nhịp: Nghe chậm 0.85x → Nghe thường 1.0x → Nói không nhìn chữ. Đừng bỏ qua âm cuối -s và âm /ð/!',
            en: '3-step rhythm: listen at 0.85x, then 1.0x, then speak without notes. Keep -s endings and /ð/ clear!',
          },
        },
      ],
      pronunciation: [
        {
          sound: 'Tổng kiểm tra 4 điểm phát âm',
          tip: {
            vi: '1) /ð/ trong mother/there · 2) đuôi -s trong lives/works · 3) trọng âm fifTEEN vs FIFty · 4) comfortable (3 nhịp).',
            en: 'Check: /ð/, he/she -s, -teen/-ty stress, and 3-beat comfortable.',
          },
          example: 'My mother lives… · fifteen vs fifty · comfortable',
        },
      ],
      audioLines: [
        'My older brother lives in Ho Chi Minh City and works as an engineer.',
        "She usually gets up at six-thirty, and she doesn't stay up late.",
        'On Wednesday evenings, I always go to yoga at half past six.',
        "I'd like a bowl of beef noodles and an iced tea with less sugar, please.",
        'Normally those sneakers cost one hundred forty dollars, but today they are ninety.',
        'In my bedroom, there is a cozy bed and a desk between the shelf and the window.',
      ],
      missionSteps: [
        { vi: 'Nghe và nhại 6 câu trên ở tốc độ 1.0x (mỗi câu 2 lần).', en: 'Shadow all 6 sentences twice at 1.0x speed.' },
        { vi: 'Thu âm đọc trọn 6 câu rồi nghe lại tự chấm xem câu nào đã mượt 100%!', en: 'Record all 6 lines and listen back to spot any remaining slips.' },
      ],
      voicePromptEn: "My brother lives in Ho Chi Minh City. She doesn't stay up late. I'd like iced tea with less sugar. In my room, there is a desk next to the window.",
      voicePromptVi: 'Anh mình sống ở TP.HCM. Cô ấy không thức khuya. Cho mình trà đá ít đường. Trong phòng có bàn cạnh cửa sổ.',
      nextDayTeaser: {
        vi: 'Ngày 2: Tổng ôn kho từ vựng & cụm câu vàng Tuần 13–18!',
        en: 'Day 2: Core Vocabulary & Chunks Review (W13–W18)!',
      },
    },
    {
      dayNumber: 2,
      slug: 'cp1-vocab-chunk-review',
      title: { vi: 'Tổng ôn Từ vựng & Cụm câu vàng (Tuần 13–18)', en: 'Core Vocabulary & Chunks Review (W13–W18)' },
      subtitle: { vi: 'Kết nối 6 chủ đề: Gia đình · Thói quen · Lịch tuần · Quán ăn · Mua sắm · Nhà cửa', en: 'Connect all 6 topics into natural everyday chunks' },
      goal: {
        vi: 'Gợi nhớ chủ động các cụm câu thực tế nhất từ 6 tuần vừa qua mà không cần học vẹt từ rời.',
        en: 'Actively recall high-frequency spoken chunks across all 6 topics.',
      },
      intro: {
        vi: 'Khoa học trí nhớ chứng minh: ôn lại đúng thời điểm giúp bạn giữ 80% từ vựng lâu dài! Hôm nay mình lướt lại những cụm vàng đáng nhớ nhất của cả 6 chủ đề Tuần 13–18.',
        en: 'Spaced review locks vocabulary into long-term memory! Refresh the highest-value chunks from Weeks 13–18 today.',
      },
      vocab: [
        { en: 'in her free time', ipa: '/ɪn hɚ friː taɪm/', vi: 'khi cô ấy rảnh (W13)', example: 'In her free time, she reads books.' },
        { en: 'early bird / twice a week', ipa: '/ˈɝː.li bɝːd/ · /twaɪs ə wiːk/', vi: 'người dậy sớm / 2 lần tuần (W14–15)', example: 'I exercise twice a week.' },
        { en: 'for here or to go / on sale', ipa: '/fɔːr hɪr/ · /ɑːn seɪl/', vi: 'ăn tại chỗ hay mang về / giảm giá (W16–17)', example: 'Are these sneakers on sale?' },
        { en: 'cozy / right downstairs', ipa: '/ˈkoʊ.zi/ · /raɪt ˌdaʊnˈsterz/', vi: 'ấm cúng / ngay dưới nhà (W18)', example: 'There is a café right downstairs.' },
      ],
      patterns: [
        {
          en: 'On Wednesday evenings, I always grab iced coffee with less sugar right downstairs.',
          vi: 'Tối thứ Tư mình luôn mua cà phê đá ít đường ngay dưới nhà.',
          note: {
            vi: 'Mỗi chủ đề chỉ cần nhớ 2 cụm xương sống ("on Wednesday evenings", "with less sugar", "right downstairs") là đủ mở cả cuộc hội thoại!',
            en: 'Speak in ready-made chunks for instant fluency.',
          },
        },
      ],
      pronunciation: [
        {
          sound: 'Nối âm tự nhiên trong cụm',
          tip: {
            vi: 'Đọc mỗi cụm như một từ dài liền mạch: "twice-a-week", "twenty-percent-off", "for-here-or-to-go".',
            en: 'Say each chunk as one smooth breath group.',
          },
          example: 'twice a week · twenty percent off · right downstairs',
        },
      ],
      audioLines: [
        'My close friend Lan is a nurse, and she loves reading books in her free time.',
        "I'm an early bird, so I usually exercise twice a week before work.",
        'On Saturday mornings, I always grab an iced coffee with less sugar.',
        'Last weekend, I bought a great backpack—it was twenty percent off!',
        'I live in a cozy apartment, and there is a local restaurant right downstairs.',
      ],
      missionSteps: [
        { vi: 'Nghe audio 2 lượt và nhại theo nhịp nối mượt của từng cụm.', en: 'Listen twice and shadow every smooth chunk.' },
        { vi: 'Chọn 3 cụm bạn thích nhất và tự đặt 3 câu thật về đời sống của bạn để thu âm.', en: 'Pick 3 favorite chunks and record 3 real sentences about your life.' },
      ],
      voicePromptEn: "I'm an early bird and I exercise twice a week. I live in a cozy apartment with a café right downstairs, and I always order iced coffee with less sugar.",
      voicePromptVi: 'Mình là người dậy sớm, tập thể dục 2 lần một tuần. Mình sống ở căn hộ ấm cúng có quán cà phê ngay dưới nhà và luôn gọi cà phê đá ít đường.',
      nextDayTeaser: {
        vi: 'Ngày 3: Bài kiểm tra Nghe hiểu tự chấm Checkpoint 1 (Tuần 13–18)!',
        en: 'Day 3: Checkpoint 1 Self-Graded Listening Test!',
      },
    },
    {
      dayNumber: 3,
      slug: 'cp1-listening-test',
      title: { vi: 'Bài kiểm tra Nghe hiểu Checkpoint 1', en: 'Checkpoint 1: Listening Comprehension Test' },
      subtitle: { vi: 'Nghe đoạn tổng hợp về Mai & kiểm tra độ hiểu không nhìn chữ', en: 'Full multi-topic listening check without peeking' },
      goal: {
        vi: 'Nghe hiểu trọn vẹn một đoạn nói 1 phút kết hợp 6 chủ đề (gia đình, lịch tuần, ăn uống, giá cả, nhà cửa) và đạt tối thiểu 3/4 câu đúng.',
        en: 'Understand a complete 1-minute multi-topic monologue and score at least 3/4.',
      },
      intro: {
        vi: 'Giờ kiểm tra đôi tai của bạn sau 6 tuần luyện nghe A1! Hãy bấm nghe đoạn kể của Mai 2 lần KHÔNG nhìn chữ trước, rồi trả lời 4 câu hỏi trắc nghiệm bên dưới nhé — bạn sẽ bất ngờ với sự tiến bộ của mình đấy!',
        en: 'Time to test your ears after 6 weeks! Listen to Mai twice WITHOUT looking at the text, then answer all 4 questions below.',
      },
      vocab: [
        { en: 'checkpoint', ipa: '/ˈtʃek.pɔɪnt/', vi: 'điểm kiểm tra tiến độ', example: 'Welcome to Checkpoint One!' },
        { en: 'progress', ipa: '/ˈprɑː.ɡres/', vi: 'sự tiến bộ', example: 'You made huge progress!' },
      ],
      patterns: [
        {
          en: 'My name is Mai, and I live next to a quiet park in Da Nang.',
          vi: 'Mình tên Mai, sống cạnh một công viên yên tĩnh ở Đà Nẵng.',
          note: {
            vi: 'Chiến thuật nghe: Nghe ý chính (Lần 1) → Nghe chi tiết số liệu & ngày giờ (Lần 2) → Kiểm tra kết quả. Tập trung vào từ khóa chính!',
            en: 'Listen for main ideas first, then numbers and days—focus on key stressed words!',
          },
        },
      ],
      pronunciation: [
        {
          sound: 'Nghe bắt từ khóa mang trọng âm',
          tip: {
            vi: 'Trong tiếng Anh, những từ mang thông tin chính (tên, số, thứ, món ăn, vị trí) luôn được đọc to và rõ hơn.',
            en: 'Content words (names, numbers, days, places) always carry stronger stress.',
          },
          example: 'NURSE · TWICE a week · SIXTY dollars · NEXT to the park',
        },
      ],
      audioLines: [
        'Hi everyone! My name is Mai, and I live in a small apartment next to a quiet park in Da Nang.',
        'My older brother Long lives in Ho Chi Minh City—he works as an engineer, and he calls our parents every Sunday evening.',
        'From Monday to Friday, I start work at half past eight and finish at five-thirty. I go to yoga twice a week, on Tuesday and Thursday nights.',
        'My favorite dinner spot is a noodle shop right downstairs—I always order beef noodles and iced tea with less sugar.',
        'Last Saturday, I bought a new black backpack on sale for sixty dollars, and now it sits right next to my desk!',
      ],
      missionSteps: [
        { vi: 'Nghe trọn đoạn audio trên 2 lần KHÔNG xem script.', en: 'Listen twice without looking at the script.' },
        { vi: 'Hoàn thành cả 4 câu hỏi kiểm tra Nghe hiểu bên dưới và xem điểm của bạn!', en: 'Complete all 4 listening questions below!' },
      ],
      voicePromptEn: 'Mai lives next to a quiet park in Da Nang. She goes to yoga on Tuesday and Thursday nights, and she bought a backpack on sale for sixty dollars.',
      voicePromptVi: 'Mai sống cạnh công viên yên tĩnh ở Đà Nẵng, tập yoga tối thứ Ba và thứ Năm, và mới mua ba lô giảm giá 60 đô.',
      nextDayTeaser: {
        vi: 'Ngày 4: Phòng khám sửa nhanh 3 lỗi ngữ pháp hay gặp nhất (V-s, do/does, there is/are)!',
        en: 'Day 4: Grammar Fix Clinic (V-s, do/does, there is/are)!',
      },
      listeningQuiz: {
        instruction: { vi: 'Bài kiểm tra Nghe hiểu Checkpoint 1 (4 câu) — chọn đáp án chính xác nhất:', en: 'Checkpoint 1 Listening Test (4 questions):' },
        items: [
          {
            id: 'w19d3-q1',
            question: { vi: '1. Căn hộ của Mai nằm ở vị trí nào?', en: '1. Where is Mai’s apartment located?' },
            options: ['Đối diện siêu thị', 'Cạnh một công viên yên tĩnh ở Đà Nẵng', 'Ở trung tâm TP.HCM'],
            correctIndex: 1,
            explanation: { vi: 'Mai nói: "next to a quiet park in Da Nang."', en: 'Next to a quiet park in Da Nang.' },
          },
          {
            id: 'w19d3-q2',
            question: { vi: '2. Mai đi tập yoga vào những tối nào?', en: '2. Which nights does Mai go to yoga?' },
            options: ['Thứ Hai & Thứ Tư', 'Thứ Ba & Thứ Năm', 'Thứ Sáu & Thứ Bảy'],
            correctIndex: 1,
            explanation: { vi: 'Mai nói: "twice a week, on Tuesday and Thursday nights."', en: 'Tuesday and Thursday nights.' },
          },
          {
            id: 'w19d3-q3',
            question: { vi: '3. Mai hay gọi đồ uống gì ở quán phở dưới nhà?', en: '3. What drink does Mai always order downstairs?' },
            options: ['Nước cam không đá', 'Cà phê sữa', 'Trà đá ít đường'],
            correctIndex: 2,
            explanation: { vi: 'Mai nói: "iced tea with less sugar."', en: 'Iced tea with less sugar.' },
          },
          {
            id: 'w19d3-q4',
            question: { vi: '4. Chiếc ba lô đen Mai mua giảm giá bao nhiêu tiền?', en: '4. How much was Mai’s black backpack on sale?' },
            options: ['$16', '$60', '$64'],
            correctIndex: 1,
            explanation: { vi: 'Mai nói: "on sale for sixty dollars" ($60).', en: '$60 (sixty dollars).' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'cp1-grammar-clinic',
      title: { vi: 'Phòng khám Ngữ pháp Checkpoint 1', en: 'Checkpoint 1: Grammar Fix Clinic' },
      subtitle: { vi: 'Chữa dứt điểm 3 lỗi kinh điển: He/She + V-s · Do/Does · There is/are', en: 'Fix the top 3 A1 slips once and for all' },
      goal: {
        vi: 'Phát hiện và sửa ngay lập tức 3 lỗi ngữ pháp phổ biến nhất khi nói tiếng Anh ở trình độ A1.',
        en: 'Spot and self-correct the top 3 A1 grammar mistakes instantly.',
      },
      intro: {
        vi: 'Ở Checkpoint 1, mình cùng kiểm tra xem 3 lỗi hay gặp nhất của người Việt đã biến mất khỏi phản xạ nói của bạn chưa nhé: 1) Quên -s cho He/She · 2) Nhầm do/does · 3) Nói "In my room have..." thay vì "There is/are".',
        en: 'Let’s make sure the 3 classic A1 slips are gone for good: missing he/she -s, do/does mix-ups, and "have" instead of "there is/are".',
      },
      vocab: [
        { en: 'She works / She doesn’t work', ipa: '/ʃiː wɝːks/', vi: 'Cô ấy làm / không làm', example: "She works hard, and she doesn't complain." },
        { en: 'Does he live…?', ipa: '/dʌz hiː lɪv/', vi: 'Anh ấy có sống…?', example: 'Does he live near here?' },
        { en: 'There are two chairs', ipa: '/ðer ɑːr tuː tʃerz/', vi: 'Có hai cái ghế', example: 'There are two chairs in my kitchen.' },
      ],
      patterns: [
        {
          template: "She doesn't + [base verb] (not 'don't likes')",
          en: "She doesn't like coffee, and she doesn't stay up late.",
          vi: 'Cô ấy không thích cà phê và không thức khuya.',
          note: {
            vi: 'Chỉ gắn -s một chỗ duy nhất (hoặc ở động từ chính, hoặc ở does/doesn’t — tránh nói "She don\'t likes coffee").',
            en: 'One -s per clause—never double up!',
          },
        },
      ],
      pronunciation: [
        {
          sound: 'Đọc chắc 3 cấu trúc đúng',
          tip: {
            vi: 'Đọc to 3 câu đúng nhiều lần để tai quen cảm giác "nghe là thấy đúng ngay".',
            en: 'Say the correct forms aloud until wrong ones sound odd to your ear.',
          },
          example: "She doesn't like… · Does he work…? · There is a…",
        },
      ],
      audioLines: [
        'My sister lives in Hanoi, and she works at a hospital.',
        "She doesn't drink coffee, and she doesn't stay up late.",
        'Does your brother play football on weekends? — Yes, he does.',
        'Do you have any vegetarian dishes? — Yes, we have some great salads.',
        'There is a wooden table and there are four chairs in our dining room.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành bài kiểm tra sửa lỗi ngữ pháp Checkpoint 1 bên dưới.', en: 'Complete the Checkpoint 1 grammar fix quiz below.' },
        { vi: 'Thu âm đọc to 5 câu chuẩn ở audio trên thật tự tin.', en: 'Record all 5 accurate sentences aloud.' },
      ],
      voicePromptEn: "My sister lives in Hanoi. She doesn't drink coffee. Does your brother work in an office? There is a desk and two chairs in my room.",
      voicePromptVi: 'Chị mình sống ở Hà Nội, không uống cà phê. Anh bạn có làm văn phòng không? Trong phòng mình có một bàn và hai ghế.',
      nextDayTeaser: {
        vi: 'Ngày 5: Bài nói tổng hợp 2 phút (Bản thân + Gia đình + Thói quen + Nhà cửa)!',
        en: 'Day 5: Your First 2-Minute Combined Speech!',
      },
      listeningQuiz: {
        instruction: { vi: 'Chọn phương án ĐÚNG ngữ pháp 100% cho mỗi câu:', en: 'Pick the 100% grammatically accurate sentence:' },
        items: [
          {
            id: 'w19d4-q1',
            question: { vi: '1. Sửa câu: "My father don\'t works on Sunday."', en: '1. Fix: "My father don\'t works on Sunday."' },
            options: [
              "My father doesn't works on Sunday.",
              "My father doesn't work on Sunday.",
              "My father don't work on Sunday.",
            ],
            correctIndex: 1,
            explanation: { vi: 'My father (he) dùng doesn\'t + work (nguyên mẫu).', en: 'He takes doesn’t + base verb work.' },
          },
          {
            id: 'w19d4-q2',
            question: { vi: '2. Sửa câu: "In my apartment have two bedrooms and some nice balcony."', en: '2. Fix: "In my apartment have two bedrooms..."' },
            options: [
              'There are two bedrooms and a nice balcony in my apartment.',
              'There is two bedrooms and a nice balcony in my apartment.',
              'My apartment there are two bedrooms.',
            ],
            correctIndex: 0,
            explanation: { vi: 'Dùng "There are two bedrooms" (số nhiều) + "a nice balcony" (đếm được số ít).', en: 'Use "There are two bedrooms and a nice balcony."' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'cp1-two-min-speech',
      title: { vi: 'Bài nói tổng hợp 2 phút đầu tiên của bạn!', en: 'Your First 2-Minute Combined Speech!' },
      subtitle: { vi: 'Bản thân → Gia đình → Lịch tuần → Ẩm thực → Nhà cửa không nhìn chữ', en: 'Combine self, family, routine, food & home into 2 minutes' },
      goal: {
        vi: 'Chinh phục cột mốc lớn của Checkpoint 1: nói liền mạch 1,5–2 phút kết nối 5 chủ đề mà không đọc script!',
        en: 'Hit the Checkpoint 1 milestone: speak smoothly for 1.5–2 minutes across 5 topics unscripted!',
      },
      intro: {
        vi: 'Từ bài nói 1 phút ở Tuần 13, hôm nay bạn chính thức nâng tầm lên BÀI NÓI 2 PHÚT! Đừng lo bị bí ý — chỉ cần đi qua 4 trạm cực quen thuộc: 1) Mình & Gia đình · 2) Lịch tuần · 3) Món yêu thích · 4) Căn phòng của mình.',
        en: 'Step up from 1 minute to 2 full minutes! Just cruise through 4 familiar stops: You & Family → Weekly Routine → Favorite Food → Your Home.',
      },
      vocab: [
        { en: 'first of all', ipa: '/fɝːst əv ɑːl/', vi: 'đầu tiên là', example: 'First of all, let me introduce myself.' },
        { en: 'about my routine', ipa: '/əˈbaʊt maɪ ruːˈtiːn/', vi: 'còn về lịch trình của mình', example: 'About my routine, I work on weekdays.' },
        { en: 'finally', ipa: '/ˈfaɪ.nəl.i/', vi: 'cuối cùng là', example: 'Finally, I love my cozy apartment.' },
      ],
      patterns: [
        {
          en: 'First of all,… About my routine,… On weekends,… Finally, about my home,…',
          vi: 'Khung 4 từ chuyển ý giúp bài nói 2 phút cực kỳ mạch lạc và chuyên nghiệp!',
          note: { vi: 'Chỉ cần nhìn 4 cụm nối này trên giấy nháp là nói trơn tuột 2 phút.', en: 'Keep just these 4 signposts on paper as your cue card.' },
        },
      ],
      pronunciation: [
        {
          sound: 'Nhịp thở khi nói dài 2 phút',
          tip: {
            vi: 'Đừng chạy nước rút! Nghỉ nhẹ 1 giây sau mỗi đoạn chuyển ý để não chuẩn bị câu tiếp theo thật bình tĩnh.',
            en: 'Take a calm 1-second breath at each transition—never rush!',
          },
          example: 'First of all, // ... About my routine, // ... Finally, // ...',
        },
      ],
      audioLines: [
        'Hello! Let me share a little bit about my life in two minutes.',
        'First of all, my name is Linh, and I have a small family—my parents live in Da Nang and my brother works as an engineer in Ho Chi Minh City.',
        'About my weekly routine, I work from Monday to Friday from eight-thirty to five-thirty, and I always practice English for thirty minutes every night.',
        'Twice a week, I exercise in the evening, and I never drink coffee at night.',
        'For food, my favorite spot is a local noodle shop downstairs—I usually order beef noodles and iced tea with less sugar.',
        'Finally, I live in a cozy one-bedroom apartment with a sunny balcony and a quiet park right across the street. Thank you for listening!',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần, chú ý cách chuyển ý mượt giữa 4 phần.', en: 'Listen twice and note the 4 smooth transitions.' },
        { vi: 'Bật nút Thu âm và nói bài tổng hợp 1,5–2 phút về cuộc sống thật của chính bạn không nhìn chữ!', en: 'Record your own 1.5–2 minute unscripted talk about your real life!' },
      ],
      voicePromptEn: 'First of all, I am Linh and I have a small family. From Monday to Friday, I work at my office and study English every evening. My favorite food is beef noodles, and I live in a cozy apartment near a park.',
      voicePromptVi: 'Đầu tiên mình là Linh, gia đình nhỏ. Từ T2–T6 mình đi làm và học tiếng Anh mỗi tối. Món ruột là phở bò và mình sống trong căn hộ ấm cúng gần công viên.',
      nextDayTeaser: {
        vi: 'Ngày 6: Phản xạ nhanh Tổng duyệt Checkpoint 1 (xuyên suốt Tuần 13–18)!',
        en: 'Day 6: Checkpoint 1 Rapid-Fire Speed Drill!',
      },
    },
    {
      dayNumber: 6,
      slug: 'cp1-speed-drill',
      title: { vi: 'Tổng duyệt phản xạ: Checkpoint 1 (Tuần 13–18)', en: 'Checkpoint 1: Rapid Recall Speed Drill' },
      subtitle: { vi: '6 câu hỏi tốc độ thật kiểm tra đủ 6 chủ đề A1 đầu tiên', en: '6 real-speed prompts across Weeks 13–18' },
      goal: {
        vi: 'Trả lời trôi chảy, đúng ngữ pháp cả 6 câu hỏi xuyên suốt Tuần 13–18 trong 4–5 giây mỗi câu.',
        en: 'Answer 6 mixed A1 prompts accurately within 4–5 seconds each.',
      },
      intro: {
        vi: 'Thử thách phản xạ tổng hợp Checkpoint 1! 6 câu hỏi sẽ nhảy liên tiếp từ gia đình → thói quen → tần suất → gọi món → mua sắm → tả phòng. Xem bạn bật miệng mượt cỡ nào nhé!',
        en: 'Checkpoint 1 rapid-fire! Questions jump across all 6 topics—let your trained instincts take over!',
      },
      vocab: [
        { en: 'smooth / natural', ipa: '/smuːð/ · /ˈnætʃ.ɚ.əl/', vi: 'trôi chảy / tự nhiên', example: 'Your English sounds much more natural!' },
      ],
      patterns: [
        {
          en: 'My close friend Lan is a nurse, and she lives in Thu Duc.',
          vi: 'Bạn thân Lan là y tá và cô ấy sống ở Thủ Đức.',
          note: {
            vi: 'Công thức trả lời nhanh: Nghe từ hỏi → Chốt đúng thì/cấu trúc → Thêm 1 chi tiết nhỏ. Luôn nói cả câu trọn vẹn!',
            en: 'Catch the question word, lock in the right tense, and add one concrete detail in a full sentence.',
          },
        },
      ],
      pronunciation: [
        {
          sound: 'Kiểm tra âm cuối đều tay',
          tip: {
            vi: 'Dù trả lời nhanh vẫn giữ rõ âm cuối của works, lives, twice, these, there is.',
            en: 'Keep ending sounds crisp even at full speaking speed.',
          },
          example: 'lives · doesn\'t · twice · these · there\'s',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Checkpoint 1', text: 'Tell me one thing about your mother, father, or close friend.', pauseAfterSec: 5 },
        { speaker: 'A', speakerLabel: 'Checkpoint 1', text: 'What is something you never do on weekdays?', pauseAfterSec: 5 },
        { speaker: 'A', speakerLabel: 'Checkpoint 1', text: 'How often do you exercise or practice English?', pauseAfterSec: 5 },
        { speaker: 'A', speakerLabel: 'Checkpoint 1', text: 'At a café, how do you order your favorite drink politely?', pauseAfterSec: 5 },
        { speaker: 'A', speakerLabel: 'Checkpoint 1', text: 'Ask the price of two pairs of sneakers on a far shelf.', pauseAfterSec: 5 },
        { speaker: 'A', speakerLabel: 'Checkpoint 1', text: 'Describe two things in your bedroom right now.', pauseAfterSec: 5 },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 2 vòng Speed Q&A Drill Checkpoint 1 bên dưới.', en: 'Run 2 rounds of the Checkpoint 1 Speed Drill.' },
        { vi: 'Đánh dấu lại câu nào bạn thấy tiến bộ rõ rệt nhất so với 6 tuần trước!', en: 'Notice how much faster you answer compared to 6 weeks ago!' },
      ],
      voicePromptEn: "My friend Lan is a nurse in Thu Duc. I never drink coffee at night. I study English every day. I'd like iced tea with less sugar. How much are those sneakers? There is a desk next to my window.",
      voicePromptVi: 'Bạn Lan là y tá ở Thủ Đức. Mình không bao giờ uống cà phê tối. Mình học tiếng Anh mỗi ngày. Cho trà đá ít đường. Đôi giày kia bao nhiêu? Có cái bàn cạnh cửa sổ.',
      nextDayTeaser: {
        vi: 'Ngày 7: Hội thoại Đánh giá Checkpoint 1 & Bảng điểm hoàn thành chặng 1 Level A1!',
        en: 'Day 7: Checkpoint 1 Speaking Assessment Role-Play!',
      },
      speedDrill: [
        {
          id: 'w19-sd-1',
          promptEn: 'What does your close friend or sibling do?',
          promptVi: 'Bạn thân hoặc anh/chị/em bạn làm nghề gì?',
          sampleAnswerEn: 'My close friend Lan is a nurse. She lives in Thu Duc.',
          sampleAnswerVi: 'Bạn thân Lan là y tá. Cô ấy sống ở Thủ Đức.',
          targetSeconds: 4,
        },
        {
          id: 'w19-sd-2',
          promptEn: 'Does your friend like coffee or tea?',
          promptVi: 'Bạn ấy thích cà phê hay trà?',
          sampleAnswerEn: "She likes coffee, but she doesn't like beer.",
          sampleAnswerVi: 'Cô ấy thích cà phê nhưng không thích bia.',
          targetSeconds: 4,
        },
        {
          id: 'w19-sd-3',
          promptEn: 'How often do you practice English?',
          promptVi: 'Bạn luyện tiếng Anh bao lâu một lần?',
          sampleAnswerEn: 'I always study English every evening at nine o’clock.',
          sampleAnswerVi: 'Mình luôn học tiếng Anh mỗi tối lúc 9 giờ.',
          targetSeconds: 4,
        },
        {
          id: 'w19-sd-4',
          promptEn: 'Are you ready to order your lunch?',
          promptVi: 'Bạn sẵn sàng gọi bữa trưa chưa?',
          sampleAnswerEn: "Yes! I'd like some beef noodles and an iced tea with less sugar.",
          sampleAnswerVi: 'Vâng! Cho mình phở bò và trà đá ít đường.',
          targetSeconds: 4,
        },
        {
          id: 'w19-sd-5',
          promptEn: 'How do you ask the price of those sneakers over there?',
          promptVi: 'Hỏi giá đôi giày thể thao đằng kia thế nào?',
          sampleAnswerEn: 'Excuse me, how much are those sneakers? Are they on sale?',
          sampleAnswerVi: 'Xin lỗi, đôi giày kia bao nhiêu? Có đang giảm giá không?',
          targetSeconds: 4,
        },
        {
          id: 'w19-sd-6',
          promptEn: 'What is in your favorite room at home?',
          promptVi: 'Trong căn phòng bạn thích nhất ở nhà có gì?',
          sampleAnswerEn: 'There is a cozy bed, a desk next to the window, and lots of books.',
          sampleAnswerVi: 'Có giường ấm cúng, bàn cạnh cửa sổ và rất nhiều sách.',
          targetSeconds: 5,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'cp1-speaking-roleplay',
      title: { vi: 'Đóng vai Đánh giá: Checkpoint 1 (Tuần 13–18)', en: 'Checkpoint 1: Speaking Assessment Role-Play' },
      subtitle: { vi: 'Trò chuyện tự nhiên nhiều chủ đề cùng Alex & Chốt bảng điểm Checkpoint 1', en: 'Multi-topic chat with Alex & Checkpoint 1 Rubric' },
      goal: {
        vi: 'Vượt qua Checkpoint 1 tự tin (đạt ≥ 8/10 điểm) để bước sang nửa sau hành trình A1!',
        en: 'Pass Checkpoint 1 confidently (8+/10) and step into Weeks 20–25!',
      },
      intro: {
        vi: 'Chúc mừng bạn đã đi trọn chặng đầu của Level A1 Daily! Hôm nay hãy ngồi trò chuyện thật tự nhiên với Alex qua đủ các chủ đề từ gia đình, lịch tuần, gọi món đến căn hộ mới, sau đó tự chấm điểm Checkpoint 1 nhé!',
        en: 'Celebrate finishing the first half of A1 Daily! Have an effortless multi-topic chat with Alex and complete your Checkpoint 1 scorecard.',
      },
      vocab: [
        { en: 'milestone', ipa: '/ˈmaɪl.stoʊn/', vi: 'cột mốc quan trọng', example: 'Checkpoint One is a huge milestone!' },
      ],
      patterns: [
        {
          en: 'I feel much more confident listening and speaking now!',
          vi: 'Giờ mình thấy tự tin nghe và nói hơn trước rất nhiều rồi!',
          note: { vi: 'Ghi nhận từng bước tiến nhỏ sẽ giúp bạn đi cực xa!', en: 'Celebrate your progress—momentum builds fluency!' },
        },
      ],
      pronunciation: [
        {
          sound: 'Trò chuyện tự nhiên',
          tip: {
            vi: 'Đừng cố đọc thuộc lòng — cứ trả lời thật thoải mái bằng chính câu chuyện đời thực của bạn!',
            en: 'Don’t memorize scripts—answer naturally using your real life!',
          },
          example: 'Checkpoint 1 Complete!',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Alex', text: 'Hey! Good to see you at this café! What would you like to order?' },
        { speaker: 'B', speakerLabel: 'Bạn', text: "I'd like an iced coffee with less sugar and some water, please." },
        { speaker: 'A', speakerLabel: 'Alex', text: 'Nice! How is your weekly schedule these days, and how is your family?' },
        { speaker: 'B', speakerLabel: 'Bạn', text: 'Pretty busy! I work from Monday to Friday and visit my parents on Sunday. My brother lives in Ho Chi Minh City.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành Interactive Role-Play Checkpoint 1 cùng Alex.', en: 'Complete the Checkpoint 1 Role-Play with Alex.' },
        { vi: 'Chấm bảng điểm Checkpoint 1 (thang 10) để bước sang Tuần 20 — Hỏi đường & Đi lại ngoài phố!', en: 'Score your Checkpoint 1 rubric to unlock Week 20!' },
      ],
      voicePromptEn: "I'd like an iced coffee with less sugar. I work from Monday to Friday and exercise twice a week. My apartment is cozy with a nice café right downstairs!",
      voicePromptVi: 'Cho mình cà phê đá ít đường. Mình làm T2–T6, tập thể dục 2 lần tuần. Căn hộ ấm cúng có quán cà phê ngay dưới nhà!',
      nextDayTeaser: {
        vi: 'Tuần 20: Hỏi đường & Đi lại trong thành phố (mệnh lệnh, at the corner, past, across from)!',
        en: 'Week 20: Street Directions & Getting Around Town!',
      },
      rolePlay: {
        scenario: {
          vi: 'Buổi gặp cuối tuần với Alex tại một quán cà phê — tổng duyệt tự nhiên tất cả kỹ năng Tuần 13–18.',
          en: 'Weekend catch-up with Alex at a café covering all skills from Weeks 13–18.',
        },
        partnerName: 'Alex',
        lines: [
          {
            speaker: 'partner',
            en: 'Hey! Great to see you! Are you ready to order something to drink?',
            vi: 'Chào bạn! Vui quá gặp lại! Bạn muốn gọi đồ uống gì chưa?',
          },
          {
            speaker: 'learner',
            en: "Yes! I'd like an iced tea with less sugar and some still water, please.",
            vi: 'Rồi! Cho mình một trà đá ít đường và ít nước lọc nhé.',
            hint: { vi: 'Gọi món lịch sự với I\'d like + some/a', en: 'Order politely using I\'d like' },
          },
          {
            speaker: 'partner',
            en: 'Good choice! By the way, how is your family doing? Where does your brother or sister live?',
            vi: 'Chọn ngon đấy! À gia đình bạn dạo này sao rồi? Anh/chị/em bạn sống ở đâu?',
          },
          {
            speaker: 'learner',
            en: 'Everyone is great! My brother lives in Ho Chi Minh City and works as an engineer.',
            vi: 'Mọi người đều khỏe! Anh trai mình sống ở TP.HCM và làm kỹ sư.',
            hint: { vi: 'Nhớ đuôi -s ở lives, works!', en: 'Remember -s on lives and works!' },
          },
          {
            speaker: 'partner',
            en: 'Awesome! How often do you exercise or relax during the week?',
            vi: 'Tuyệt! Trong tuần bạn có hay tập thể dục hay thư giãn không?',
          },
          {
            speaker: 'learner',
            en: 'I exercise twice a week on Tuesday and Thursday evenings, and I always rest on Sunday.',
            vi: 'Mình tập thể dục 2 lần một tuần vào tối thứ Ba và thứ Năm, còn Chủ nhật luôn nghỉ ngơi.',
            hint: { vi: 'Dùng twice a week + on + always', en: 'Use frequency + on + always' },
          },
          {
            speaker: 'partner',
            en: 'And how do you like your new apartment? Is there anything nice nearby?',
            vi: 'Còn căn hộ mới bạn thấy sao? Gần đó có chỗ nào hay không?',
          },
          {
            speaker: 'learner',
            en: 'I love it! It is cozy, and there is a quiet park and a great noodle shop right downstairs.',
            vi: 'Mình thích lắm! Rất ấm cúng, ngay dưới nhà có công viên yên tĩnh và quán phở ngon nữa.',
            hint: { vi: 'Dùng There is / There are tả khu nhà', en: 'Use There is / There are' },
          },
        ],
      },
    },
  ],
});

const WEEK_20 = buildWeekLessons({
  weekNumber: 20,
  level: 'Level A1 Daily',
  weekTitleVi: 'Hỏi đường & Đi lại trong thành phố',
  weekTitleEn: 'Asking Directions & Getting Around',
  days: [
    {
      dayNumber: 1,
      slug: 'city-places-directions',
      title: { vi: 'Địa điểm ngoài phố & Cụm chỉ đường cốt lõi', en: 'City Landmarks & Direction Verbs' },
      subtitle: { vi: 'Bank, bus stop, station, market, turn left/right, go straight', en: 'Key city spots & blind listening recognition' },
      goal: {
        vi: 'Nghe nhận diện nhanh các địa điểm quen thuộc trong thành phố và hướng di chuyển cơ bản.',
        en: 'Recognize key city landmarks and basic navigation directions by ear.',
      },
      intro: {
        vi: 'Bước vào Tuần 20 — mở ra chặng 2 của Level A1! Ở Tuần 5 bạn đã chỉ đường trong văn phòng, giờ mình ra hẳn ngoài phố: trạm xe buýt, ga tàu, ngân hàng, chợ và cách chỉ đường từ nhà tới công ty cực rành mạch!',
        en: 'Welcome to Week 20! Take your navigation skills onto city streets—bus stops, train stations, banks, markets, and real routes.',
      },
      vocab: [
        { en: 'bus stop / train station', ipa: '/bʌs stɑːp/ · /treɪn ˈsteɪ.ʃən/', vi: 'trạm xe buýt / ga tàu', example: 'The bus stop is near the bank.' },
        { en: 'bank / pharmacy', ipa: '/bæŋk/ · /ˈfɑːr.mə.si/', vi: 'ngân hàng / nhà thuốc', example: 'Is there a pharmacy nearby?' },
        { en: 'market / supermarket', ipa: '/ˈmɑːr.kɪt/ · /ˈsuː.pɚˌmɑːr.kɪt/', vi: 'chợ / siêu thị', example: 'Walk past the local market.' },
        { en: 'traffic light / intersection', ipa: '/ˈtræf.ɪk laɪt/ · /ˌɪn.t̬ɚˈsek.ʃən/', vi: 'đèn giao thông / ngã tư', example: 'Turn right at the traffic light.' },
        { en: 'go straight / turn left', ipa: '/ɡoʊ streɪt/ · /tɝːn left/', vi: 'đi thẳng / rẽ trái', example: 'Go straight for two blocks.' },
      ],
      patterns: [
        {
          en: 'Go straight for [two blocks], then turn [right] at the [traffic light].',
          vi: 'Đi thẳng khoảng [2 dãy nhà], rồi rẽ [phải] ở chỗ [đèn giao thông].',
          note: { vi: '"Block" (dãy phố giữa 2 ngã tư) là đơn vị chỉ đường người Mỹ dùng liên tục!', en: '"Blocks" is the most common US street distance unit!' },
        },
      ],
      pronunciation: [
        {
          sound: 'pharmacy /ˈfɑːr.mə.si/ · station /ˈsteɪ.ʃən/',
          tip: {
            vi: 'Chữ ph trong pharmacy đọc là /f/: FA-mơ-si. Station nhấn âm đầu STÂY-shần.',
            en: 'ph = /f/ in FAR-muh-see; stress STAY in STAY-shun.',
          },
          example: 'pharmacy · train station · traffic light',
        },
      ],
      audioLines: [
        'Go straight down this street for two blocks.',
        'Turn left at the traffic light next to the bank.',
        'Walk past the local market and the pharmacy.',
        'The bus stop is right in front of the supermarket.',
        'The train station is about ten minutes away on foot.',
        'You can also take bus number twelve to get downtown.',
      ],
      missionSteps: [
        { vi: 'Nghe lần 1 không nhìn chữ và làm bài kiểm tra định vị bên dưới.', en: 'Listen blindly and complete the city-map quiz below.' },
        { vi: 'Nhại theo 6 câu 2 vòng rồi thu âm chỉ đường 2 bước từ nhà bạn ra cửa hàng gần nhất.', en: 'Shadow 2 rounds and record 2-step directions near your home.' },
      ],
      voicePromptEn: 'Go straight for two blocks, turn left at the traffic light, and walk past the bank. The bus stop is in front of the supermarket.',
      voicePromptVi: 'Đi thẳng 2 dãy phố, rẽ trái ở đèn đỏ, đi qua ngân hàng. Trạm xe buýt ở ngay trước siêu thị.',
      nextDayTeaser: {
        vi: 'Ngày 2: Nghe chỉ đường trên bản đồ thành phố & chép chính tả 5 câu!',
        en: 'Day 2: City Map Directions listening & 5-line dictation!',
      },
      listeningQuiz: {
        instruction: { vi: 'Nghe 6 câu trên và bắt đúng vị trí địa điểm:', en: 'Match the street locations from the audio:' },
        items: [
          {
            id: 'w20d1-q1',
            question: { vi: 'Trạm xe buýt (bus stop) nằm ở đâu?', en: 'Where is the bus stop?' },
            options: ['Sau chợ địa phương', 'Ngay trước siêu thị', 'Cạnh ga tàu'],
            correctIndex: 1,
            explanation: { vi: 'Câu 4 nói: "The bus stop is right in front of the supermarket."', en: 'Right in front of the supermarket.' },
          },
          {
            id: 'w20d1-q2',
            question: { vi: 'Đi bộ ra ga tàu mất bao lâu?', en: 'How long does it take to walk to the train station?' },
            options: ['5 phút', '10 phút', '20 phút'],
            correctIndex: 1,
            explanation: { vi: 'Câu 5 nói: "about ten minutes away on foot."', en: 'About 10 minutes on foot.' },
          },
        ],
      },
    },
    {
      dayNumber: 2,
      slug: 'map-directions-dictation',
      title: { vi: 'Nghe chỉ đường trên bản đồ & Chép chính tả', en: 'Map Directions (Listening & Dictation)' },
      subtitle: { vi: 'Nghe dò đường từ khách sạn ra bưu điện & quán cà phê + chép 5 câu', en: 'Follow a walking route by ear + 5-line dictation' },
      goal: {
        vi: 'Nghe hiểu chỉ dẫn đường đi nhiều bước có các từ nối (first, then, past, across from) và chép chính tả chuẩn.',
        en: 'Follow multi-step street directions by ear and dictate 5 lines cleanly.',
      },
      intro: {
        vi: 'Khi du lịch nước ngoài, người dân bản địa thường chỉ đường khá liền mạch. Hôm nay bạn tập nghe một lộ trình thực tế từ khách sạn ra bảo tàng và tiệm bánh — cứ tưởng tượng mình đang cầm bản đồ dò theo từng bước nhé!',
        en: 'Follow a real walking route from a hotel to a museum and bakery—picture every turn as you listen!',
      },
      vocab: [
        { en: 'across from', ipa: '/əˈkrɑːs frʌm/', vi: 'đối diện bên kia đường', example: 'The bakery is across from the museum.' },
        { en: 'at the corner', ipa: '/æt ðə ˈkɔːr.nɚ/', vi: 'ở ngay góc phố', example: 'Turn right at the corner.' },
        { en: 'walk past', ipa: '/wɑːk pæst/', vi: 'đi ngang qua', example: 'Walk past the post office.' },
        { en: 'post office / museum', ipa: '/poʊst ˈɑː.fɪs/ · /mjuːˈziː.əm/', vi: 'bưu điện / bảo tàng', example: 'The museum is on Main Street.' },
      ],
      patterns: [
        {
          en: 'Walk past the [bank], and the [café] is across from the [park].',
          vi: 'Đi ngang qua [ngân hàng], rồi [quán cà phê] ở đối diện [công viên].',
          note: { vi: '"Across from" là cách nói "đối diện bên kia đường" cực phổ biến ở Mỹ!', en: '"Across from" is the #1 US phrase for opposite side of the street!' },
        },
      ],
      pronunciation: [
        {
          sound: 'museum /mjuːˈziː.əm/',
          tip: {
            vi: 'Nhấn âm giữa ZI: miu-ZI-ầm.',
            en: 'Stress the middle beat: myoo-ZEE-um.',
          },
          example: 'across from · walk past · at the corner',
        },
      ],
      audioLines: [
        'To get to the museum from our hotel, walk out the front door and turn right.',
        'Go straight along Oak Street for three minutes until you see a big bank at the corner.',
        'Turn left at the corner and walk past the post office.',
        'Keep going for one more block—do not turn right at the small alley.',
        'You will see the museum on your left, right across from a famous bakery!',
      ],
      missionSteps: [
        { vi: 'Nghe 2 lần không nhìn chữ và làm câu hỏi kiểm tra đường đi bên dưới.', en: 'Listen twice blindly and check the route below.' },
        { vi: 'Chép chính tả từng câu 1–5 rồi đối chiếu script.', en: 'Dictate lines 1–5 and check against the script.' },
      ],
      voicePromptEn: 'Turn right outside the hotel, go straight to the bank at the corner, turn left, and walk past the post office. The museum is across from the bakery.',
      voicePromptVi: 'Ra khỏi khách sạn rẽ phải, đi thẳng tới ngân hàng ở góc phố, rẽ trái và đi qua bưu điện. Bảo tàng ở đối diện tiệm bánh.',
      nextDayTeaser: {
        vi: 'Ngày 3: Câu mệnh lệnh khẳng định & phủ định (Turn left · Don\'t turn right) + giới từ chuyển động!',
        en: 'Day 3: Imperatives (Turn / Don\'t turn) & movement prepositions!',
      },
      listeningQuiz: {
        instruction: { vi: 'Dò lại đường đi vừa nghe và chọn đáp án đúng:', en: 'Check the route details you heard:' },
        items: [
          {
            id: 'w20d2-q1',
            question: { vi: 'Đến ngân hàng ở góc phố (at the corner), bạn cần rẽ hướng nào?', en: 'Which way do you turn at the bank on the corner?' },
            options: ['Rẽ phải', 'Rẽ trái', 'Quay ngược lại'],
            correctIndex: 1,
            explanation: { vi: 'Câu 3 nói: "Turn left at the corner and walk past the post office."', en: 'Turn left at the corner.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'imperatives-movement',
      title: { vi: 'Câu mệnh lệnh & Giới từ chuyển động', en: 'Imperatives & Prepositions of Movement' },
      subtitle: { vi: 'Turn left · Don\'t turn right · go along · cross the street · past · across from', en: 'Give crisp do/don’t street instructions' },
      goal: {
        vi: 'Dùng đúng câu mệnh lệnh (động từ nguyên mẫu đầu câu / Don\'t + V) và 4 cụm chuyển động chuẩn Mỹ.',
        en: 'Use imperatives and movement prepositions accurately when guiding people.',
      },
      intro: {
        vi: 'Chỉ đường trong tiếng Anh cực kỳ gọn: không cần chủ ngữ "You", cứ đặt thẳng động từ lên đầu (Go straight! Cross the street!) và nếu muốn nhắc đừng đi nhầm thì thêm "Don\'t…" (Don\'t cross the bridge!).',
        en: 'Imperatives are super crisp: start right with the verb (Turn left! Cross the street!) or "Don\'t…" to prevent wrong turns.',
      },
      vocab: [
        { en: 'cross the street', ipa: '/krɑːs ðə striːt/', vi: 'băng qua đường', example: 'Cross the street at the traffic light.' },
        { en: 'go along', ipa: '/ɡoʊ əˈlɑːŋ/', vi: 'đi dọc theo', example: 'Go along the river for five minutes.' },
        { en: 'bridge / roundabout', ipa: '/brɪdʒ/ · /ˈraʊnd.ə.baʊt/', vi: 'cây cầu / vòng xoay', example: "Don't cross the bridge." },
        { en: 'on foot / by bus', ipa: '/ɑːn fʊt/ · /baɪ bʌs/', vi: 'đi bộ / bằng xe buýt', example: 'It is easy to go on foot.' },
      ],
      patterns: [
        {
          en: "Cross the street, walk past the [market], and don't turn [right].",
          vi: 'Băng qua đường, đi ngang qua [chợ], và đừng rẽ [phải] nhé.',
          note: { vi: 'Ghi nhớ: đi bộ là ON foot (không dùng by foot!), còn mọi xe cộ là BY bus/motorbike/taxi.', en: 'ON foot, BY bus/car/motorbike/train!' },
        },
      ],
      pronunciation: [
        {
          sound: 'cross /krɑːs/ · bridge /brɪdʒ/',
          tip: {
            vi: 'Đọc rõ âm /s/ cuối cross và âm /dʒ/ cuối bridge.',
            en: 'Sharp /s/ in cross and voiced /dʒ/ in bridge.',
          },
          example: 'cross the street · go along · on foot',
        },
      ],
      audioLines: [
        'Walk along this road until you see the bridge.',
        "Don't cross the bridge—turn left right before it.",
        'Cross the street at the traffic light so it is safe.',
        'Go past the pharmacy and stop at the corner.',
        'You can go there on foot, or take a taxi if it rains.',
      ],
      missionSteps: [
        { vi: 'Nghe audio và làm câu hỏi kiểm tra giới từ bên dưới.', en: 'Listen and complete the direction check below.' },
        { vi: 'Thu âm 3 câu mệnh lệnh chỉ đường (có ít nhất 1 câu nhắc "Don\'t…").', en: 'Record 3 direction imperatives including one "Don\'t…".' },
      ],
      voicePromptEn: "Go along this road, cross the street at the traffic light, and walk past the pharmacy. Don't cross the bridge!",
      voicePromptVi: 'Đi dọc con đường này, băng qua đường ở đèn đỏ và đi qua nhà thuốc. Đừng qua cầu nhé!',
      nextDayTeaser: {
        vi: 'Ngày 4: Hỏi đường & hỏi thời gian di chuyển với "How do I get to…?" & "How long does it take?"!',
        en: 'Day 4: "How do I get to…?" & "How long does it take?" (6s Q&A)!',
      },
      listeningQuiz: {
        instruction: { vi: 'Chọn câu nói hoàn toàn tự nhiên và chuẩn ngữ pháp về phương tiện & chỉ đường:', en: 'Pick the natural and accurate travel sentence:' },
        items: [
          {
            id: 'w20d3-q1',
            question: { vi: 'Muốn nói "Đừng qua cầu — bạn có thể đi bộ tới ngân hàng đối diện công viên":', en: 'Which option is 100% accurate?' },
            options: [
              "No cross the bridge—go by foot to the bank across the park.",
              "Don't cross the bridge—you can go on foot to the bank across from the park.",
              "Don't crossing the bridge—go in foot to the bank.",
            ],
            correctIndex: 1,
            explanation: { vi: 'Mệnh lệnh phủ định "Don\'t cross", đi bộ là "on foot", đối diện là "across from".', en: '"Don\'t cross", "on foot", and "across from".' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'how-long-does-it-take',
      title: { vi: 'Hỏi đường & Hỏi mất bao lâu (6 giây)', en: 'Asking Routes & Travel Time (6s Pauses)' },
      subtitle: { vi: 'How do I get to…? · How long does it take? · It takes about 15 minutes', en: 'Essential street Q&A with 6s response pauses' },
      goal: {
        vi: 'Hỏi đường lịch sự và trả lời chính xác thời gian di chuyển bằng mẫu câu "It takes about… minutes".',
        en: 'Ask directions politely and answer travel time using "It takes about…".',
      },
      intro: {
        vi: 'Khi người khác hỏi "How long does it take to get to the airport?" (Đi ra sân bay mất bao lâu?), công thức vàng duy nhất bạn cần là "It takes about [20 minutes] by [taxi/motorbike]." Luyện phản xạ 6 giây ngay nhé!',
        en: 'One golden formula answers every travel-time question: "It takes about [X minutes] by [transport]."',
      },
      vocab: [
        { en: 'How do I get to…?', ipa: '/haʊ duː aɪ ɡet tuː/', vi: 'Làm sao để đi tới…?', example: 'Excuse me, how do I get to the station?' },
        { en: 'How long does it take?', ipa: '/haʊ lɑːŋ dʌz ɪt teɪk/', vi: 'Đi mất bao lâu?', example: 'How long does it take on foot?' },
        { en: 'It takes about…', ipa: '/ɪt teɪks əˈbaʊt/', vi: 'Mất khoảng…', example: 'It takes about fifteen minutes by motorbike.' },
        { en: 'traffic jam', ipa: '/ˈtræf.ɪk dʒæm/', vi: 'kẹt xe / tắc đường', example: 'There is a traffic jam at 5 PM.' },
      ],
      patterns: [
        {
          en: 'It takes about [15 minutes] [by motorbike / on foot].',
          vi: 'Đi [xe máy / đi bộ] mất khoảng [15 phút].',
          note: { vi: 'Nhớ âm -s ở "It takes" nhé!', en: 'Always remember the -s in "It takes"!' },
        },
      ],
      pronunciation: [
        {
          sound: 'takes about → /teɪk-sə-baʊt/',
          tip: {
            vi: 'Nối âm mượt "tếch-sơ-bao" nghe siêu chuẩn giọng Mỹ!',
            en: 'Link smoothly: tayk-suh-BOWT.',
          },
          example: 'It takes about twenty minutes.',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Du khách', text: 'Excuse me, how do I get to the nearest convenience store from your home?', pauseAfterSec: 6 },
        { speaker: 'A', speakerLabel: 'Du khách', text: 'How long does it take to walk there?', pauseAfterSec: 6 },
        { speaker: 'A', speakerLabel: 'Du khách', text: 'How do you usually get to work or school?', pauseAfterSec: 6 },
        { speaker: 'A', speakerLabel: 'Du khách', text: 'How long does your daily commute take?', pauseAfterSec: 6 },
        { speaker: 'A', speakerLabel: 'Du khách', text: 'Is there usually heavy traffic in the morning?', pauseAfterSec: 6 },
      ],
      missionSteps: [
        { vi: 'Trả lời to vào mỗi khoảng nghỉ 6 giây, chú ý bật rõ "It takes about…".', en: 'Answer every 6s pause using "It takes about…".' },
        { vi: 'Thu âm kể quãng đường và thời gian bạn đi làm / đi học mỗi ngày.', en: 'Record how you commute and how long it takes.' },
      ],
      voicePromptEn: 'I usually go to work by motorbike. It takes about twenty minutes, or thirty minutes when there is a traffic jam.',
      voicePromptVi: 'Mình thường đi làm bằng xe máy. Mất khoảng 20 phút, hoặc 30 phút nếu kẹt xe.',
      nextDayTeaser: {
        vi: 'Ngày 5: Bài mẫu 1 phút chỉ đường từ nhà bạn tới công ty hoặc quán cà phê yêu thích!',
        en: 'Day 5: 1-minute talk describing your route from home to work!',
      },
    },
    {
      dayNumber: 5,
      slug: 'route-home-to-work-1-min',
      title: { vi: 'Chỉ đường từ nhà tới công ty (1 phút)', en: 'Directions from Home to Work (1 Minute)' },
      subtitle: { vi: 'Bài mẫu 2 tốc độ: Phương tiện → Thời gian → 3 bước đường đi → Điểm mốc', en: '2-speed model: Transport → Time → 3 route steps → Landmark' },
      goal: {
        vi: 'Chỉ rõ tuyến đường hằng ngày của bạn trong 1 phút không nhìn chữ.',
        en: 'Explain your daily route from home to work smoothly in 1 minute.',
      },
      intro: {
        vi: 'Hôm nay bạn tự hướng dẫn quãng đường quen thuộc nhất đời mình: từ nhà tới chỗ làm (hoặc quán cà phê ruột)! Chỉ cần nêu phương tiện, thời gian ("It takes…") và 3 bước ngoặt chính là trọn 1 phút cực tự nhiên.',
        en: 'Describe the route you know by heart—home to work! Include transport, travel time, and 3 clear turns.',
      },
      vocab: [
        { en: 'rush hour', ipa: '/rʌʃ aʊr/', vi: 'giờ cao điểm', example: 'Traffic is slow during rush hour.' },
        { en: 'easy to find', ipa: '/ˈiː.zi tuː faɪnd/', vi: 'rất dễ tìm', example: 'My office building is very easy to find.' },
      ],
      patterns: [
        {
          en: 'My office is easy to find. First,… Then,… Finally, it is across from…',
          vi: 'Văn phòng mình rất dễ tìm. Đầu tiên,… Sau đó,… Cuối cùng nó đối diện…',
          note: { vi: 'Cực kỳ rõ ràng và lịch sự khi chỉ đường cho bạn bè hoặc khách hàng.', en: 'Crystal-clear route structure for friends or clients.' },
        },
      ],
      pronunciation: [
        {
          sound: 'rush hour /rʌʃ aʊr/',
          tip: {
            vi: 'Chữ h trong hour câm hoàn toàn — đọc nối "rơ-shao-ơ".',
            en: 'Silent h in hour: RUSH-ow-er.',
          },
          example: 'during rush hour · easy to find',
        },
      ],
      audioLines: [
        'Every weekday morning, I go from my apartment to my office by motorbike.',
        'It usually takes about twenty minutes, or thirty minutes during rush hour.',
        'First, I leave my building, turn right at the corner, and go straight along the main road.',
        'After two traffic lights, I cross a small bridge and walk or ride past a busy local market.',
        'Then I turn left at the big bank and go straight for one more block.',
        'My office building is on the right, across from a green park—it is very easy to find!',
      ],
      missionSteps: [
        { vi: 'Nghe & nhại 2 tốc độ (0.85x và 1.0x).', en: 'Shadow at 0.85x and 1.0x.' },
        { vi: 'Thu âm bài nói 1 phút chỉ đường thật từ nhà bạn đến công ty hoặc nơi bạn hay lui tới!', en: 'Record your own 1-minute route from home to work!' },
      ],
      voicePromptEn: 'I go to work by motorbike and it takes about twenty minutes. First, I turn right at the corner and go straight past the market. My office is on the right, across from a park.',
      voicePromptVi: 'Mình đi làm bằng xe máy mất khoảng 20 phút. Đầu tiên rẽ phải ở góc phố, đi thẳng qua chợ. Văn phòng ở bên phải, đối diện công viên.',
      nextDayTeaser: {
        vi: 'Ngày 6: Phản xạ siêu nhanh chỉ đường ngoài phố!',
        en: 'Day 6: Street Directions Speed Drill!',
      },
    },
    {
      dayNumber: 6,
      slug: 'street-directions-drill',
      title: { vi: 'Luyện phản xạ nhanh: Chỉ đường & Đi lại', en: 'Speed Drill: Street Directions' },
      subtitle: { vi: 'Giúp du khách hỏi đường ngoài phố trong vòng 4–5 giây', en: 'Guide a lost tourist cleanly within 4–5 seconds' },
      goal: {
        vi: 'Bật ngay hướng dẫn ngắn gọn, rõ điểm mốc và thời gian đi bộ khi có người nước ngoài hỏi đường.',
        en: 'Give clear directions and walking times on the spot.',
      },
      intro: {
        vi: 'Đang đi dạo ngoài phố bỗng có du khách hỏi đường bằng tiếng Anh — không còn ngại nữa! Chạy Speed Drill 5 câu hôm nay để bạn tự tin giúp đỡ mọi vị khách phương xa nhé.',
        en: 'A traveler stops you on the street for directions—handle all 5 prompts effortlessly!',
      },
      vocab: [
        { en: "You can't miss it", ipa: '/juː kænt mɪs ɪt/', vi: 'Rất dễ thấy, không lạc được đâu', example: "It's a big blue building—you can't miss it!" },
      ],
      patterns: [
        {
          en: "It's right across from the bank—you can't miss it!",
          vi: 'Nó ngay đối diện ngân hàng—bạn nhìn thấy ngay, không nhầm được đâu!',
          note: { vi: 'Câu kết chỉ đường siêu bản xứ!', en: 'Classic native-sounding closing line for directions!' },
        },
      ],
      pronunciation: [
        {
          sound: "can't miss it",
          tip: {
            vi: 'Nối nhẹ "mi-sịt" ở cuối: you can\'t MI-sit.',
            en: 'Link smoothly: you can’t MIS-it.',
          },
          example: "You can't miss it!",
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Du khách', text: 'Excuse me, how do I get to the nearest pharmacy?', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Du khách', text: 'Should I turn left or right at the traffic light?', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Du khách', text: 'How long does it take to walk to the train station?', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Du khách', text: 'Where is the bus stop for downtown?', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Du khách', text: 'Is it better to go on foot or by taxi?', pauseAfterSec: 4 },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 2 vòng Speed Q&A Drill bên dưới.', en: 'Run 2 rounds of the Speed Drill.' },
        { vi: 'Thu âm lại 3 câu chỉ đường kèm câu kết "You can\'t miss it!"', en: 'Record 3 directions ending with "You can\'t miss it!"' },
      ],
      voicePromptEn: "Go straight for two blocks and turn left at the traffic light. It takes about five minutes on foot. It's across from the bank—you can't miss it!",
      voicePromptVi: 'Đi thẳng 2 dãy phố rồi rẽ trái ở đèn đỏ. Đi bộ mất khoảng 5 phút. Đối diện ngân hàng—dễ thấy lắm!',
      nextDayTeaser: {
        vi: 'Ngày 7: Đóng vai chỉ đường cho du khách ngoài phố & chấm điểm Tuần 20!',
        en: 'Day 7: Street Map Role-Play with a Traveler!',
      },
      speedDrill: [
        {
          id: 'w20-sd-1',
          promptEn: 'Excuse me, where is the nearest bank?',
          promptVi: 'Xin lỗi, ngân hàng gần nhất ở đâu ạ?',
          sampleAnswerEn: 'Go straight for one block and turn right at the corner.',
          sampleAnswerVi: 'Đi thẳng 1 dãy phố rồi rẽ phải ở góc đường.',
          targetSeconds: 4,
        },
        {
          id: 'w20-sd-2',
          promptEn: 'How long does it take to walk there?',
          promptVi: 'Đi bộ tới đó mất bao lâu ạ?',
          sampleAnswerEn: 'It takes about five minutes on foot.',
          sampleAnswerVi: 'Đi bộ mất khoảng 5 phút nhé.',
          targetSeconds: 4,
        },
        {
          id: 'w20-sd-3',
          promptEn: 'Should I cross the bridge?',
          promptVi: 'Tôi có cần đi qua cầu không?',
          sampleAnswerEn: "No, don't cross the bridge—turn left right before it.",
          sampleAnswerVi: 'Không, đừng qua cầu—rẽ trái ngay trước cầu nhé.',
          targetSeconds: 4,
        },
        {
          id: 'w20-sd-4',
          promptEn: 'Where is the bus stop?',
          promptVi: 'Trạm xe buýt ở chỗ nào vậy?',
          sampleAnswerEn: "It's across from the supermarket. You can't miss it!",
          sampleAnswerVi: 'Nó ở đối diện siêu thị. Rất dễ thấy luôn!',
          targetSeconds: 4,
        },
        {
          id: 'w20-sd-5',
          promptEn: 'How long does it take to get to the airport by taxi?',
          promptVi: 'Đi taxi ra sân bay mất bao lâu?',
          sampleAnswerEn: 'It takes about thirty minutes, or forty-five during rush hour.',
          sampleAnswerVi: 'Mất khoảng 30 phút, hoặc 45 phút vào giờ cao điểm.',
          targetSeconds: 5,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'street-map-roleplay',
      title: { vi: 'Đóng vai: Chỉ đường cho du khách nước ngoài', en: 'Role-Play: Helping a Traveler Find Their Way' },
      subtitle: { vi: 'Hướng dẫn du khách Sam tìm chợ trung tâm & trạm xe buýt', en: 'Guide traveler Sam to the central market & bus stop' },
      goal: {
        vi: 'Tự tin chỉ đường nhiều bước, nhắc tránh rẽ nhầm và báo thời gian đi bộ cho người nước ngoài.',
        en: 'Guide a stranger clearly using imperatives, landmarks, and travel times.',
      },
      intro: {
        vi: 'Du khách Sam đang cầm bản đồ tìm đường ra chợ trung tâm và nhà thuốc gần nhất. Hãy nhập vai giúp Sam thật nhiệt tình và tự chấm điểm Tuần 20 nhé!',
        en: 'Traveler Sam looks a little lost looking for the central market and a pharmacy. Help Sam out and score Week 20!',
      },
      vocab: [
        { en: 'enjoy your trip', ipa: '/ɪnˈdʒɔɪ jʊr trɪp/', vi: 'chúc bạn chuyến đi vui vẻ', example: 'You are welcome! Enjoy your trip!' },
      ],
      patterns: [
        {
          en: "You're welcome! Enjoy your trip!",
          vi: 'Không có gì đâu! Chúc bạn có chuyến đi vui vẻ nhé!',
          note: { vi: 'Lời chào ấm áp khiến du khách nhớ mãi lòng hiếu khách của bạn.', en: 'Warm, memorable farewell for any traveler.' },
        },
      ],
      pronunciation: [
        {
          sound: 'Nhịp chỉ đường chậm rãi',
          tip: {
            vi: 'Đọc rõ các từ mốc (traffic light, bank, market, across from) để du khách dễ nhớ.',
            en: 'Keep landmarks crisp and unhurried so travelers catch every turn.',
          },
          example: 'Go straight, // turn left at the bank, // you can’t miss it!',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Sam', text: 'Excuse me! Sorry to bother you—how do I get to the central market?' },
        { speaker: 'B', speakerLabel: 'Bạn', text: 'No problem! Go straight for two blocks and turn left at the traffic light.' },
        { speaker: 'A', speakerLabel: 'Sam', text: 'Got it! How long does it take on foot?' },
        { speaker: 'B', speakerLabel: 'Bạn', text: "It takes about eight minutes. Walk past the bank—it's across from the park. You can't miss it!" },
      ],
      missionSteps: [
        { vi: 'Hoàn thành Interactive Role-Play cùng du khách Sam.', en: 'Finish the Interactive Role-Play with Sam.' },
        { vi: 'Tự chấm điểm Tuần 20 trước khi sang Tuần 21: Khả năng & Kỹ năng (can / can\'t)!', en: 'Complete the Week 20 rubric!' },
      ],
      voicePromptEn: "Go straight for two blocks, turn left at the traffic light, and walk past the bank. It takes about eight minutes on foot—you can't miss it!",
      voicePromptVi: 'Đi thẳng 2 dãy phố, rẽ trái ở đèn đỏ và đi qua ngân hàng. Đi bộ mất khoảng 8 phút—dễ thấy lắm!',
      nextDayTeaser: {
        vi: 'Tuần 21: Khả năng & Kỹ năng với can / can\'t (phân biệt chuẩn /kən/ và /kænt/)!',
        en: 'Week 21: Abilities & Skills — Mastering can vs can\'t!',
      },
      rolePlay: {
        scenario: {
          vi: 'Du khách Sam hỏi bạn đường đi bộ tới chợ trung tâm và trạm xe buýt.',
          en: 'Traveler Sam asks you for walking directions to the central market and the bus stop.',
        },
        partnerName: 'Sam',
        lines: [
          {
            speaker: 'partner',
            en: 'Excuse me! Sorry to bother you—how do I get to the central market from here?',
            vi: 'Xin lỗi! Làm phiền bạn chút—từ đây đi tới chợ trung tâm thế nào ạ?',
          },
          {
            speaker: 'learner',
            en: 'No problem! Go straight for two blocks and turn left at the traffic light.',
            vi: 'Không sao đâu! Bạn đi thẳng 2 dãy phố rồi rẽ trái ở chỗ đèn giao thông nhé.',
            hint: { vi: 'Dùng mệnh lệnh Go straight + turn left/right', en: 'Use Go straight + turn left/right' },
          },
          {
            speaker: 'partner',
            en: 'Okay, turn left at the traffic light. Should I cross the bridge after that?',
            vi: 'Ok, rẽ trái ở đèn đỏ. Sau đó tôi có cần qua cầu không?',
          },
          {
            speaker: 'learner',
            en: "No, don't cross the bridge! Walk past the bank, and the market is across from the park.",
            vi: 'Không, đừng qua cầu nhé! Đi ngang qua ngân hàng là thấy chợ ở đối diện công viên.',
            hint: { vi: 'Nhắc "Don\'t cross..." + walk past + across from', en: 'Say "Don\'t cross..." + landmarks' },
          },
          {
            speaker: 'partner',
            en: 'Awesome! How long does it take to walk there?',
            vi: 'Tuyệt vời! Đi bộ tới đó mất khoảng bao lâu nhỉ?',
          },
          {
            speaker: 'learner',
            en: "It takes about ten minutes on foot. You can't miss it!",
            vi: 'Đi bộ mất khoảng 10 phút. Dễ thấy lắm, không lạc được đâu!',
            hint: { vi: 'Dùng "It takes about... on foot"', en: 'Use "It takes about... on foot"' },
          },
          {
            speaker: 'partner',
            en: 'Thank you so much for your help!',
            vi: 'Cảm ơn bạn đã giúp rất nhiều!',
          },
          {
            speaker: 'learner',
            en: "You're welcome! Enjoy your trip!",
            vi: 'Không có gì đâu! Chúc bạn chuyến đi vui vẻ nhé!',
          },
        ],
      },
    },
  ],
});

const WEEK_21 = buildWeekLessons({
  weekNumber: 21,
  level: 'Level A1 Daily',
  weekTitleVi: 'Khả năng & Kỹ năng (Can / Can\'t)',
  weekTitleEn: 'Abilities & Skills (Can / Can\'t)',
  days: [
    {
      dayNumber: 1,
      slug: 'skill-verbs-can',
      title: { vi: 'Từ vựng Kỹ năng đời sống & Công việc', en: 'Everyday & Workplace Skills' },
      subtitle: { vi: 'Cook, drive, swim, speak, type, use Excel & nghe nhận diện', en: 'Core skill verbs & blind listening recognition' },
      goal: {
        vi: 'Gọi tên và nói trôi chảy 8 kỹ năng phổ biến nhất trong đời sống lẫn phỏng vấn xin việc.',
        en: 'Recognize and talk about 8 common personal and job skills.',
      },
      intro: {
        vi: 'Tuần 21 tập trung vào một cặp từ cực dễ dùng nhưng rất hay nghe nhầm: CAN và CAN\'T! Không chỉ nói về nấu ăn, lái xe, bơi lội, cuối tuần bạn sẽ tự tin bước vào buổi phỏng vấn xin việc đơn giản bằng tiếng Anh nữa đấy!',
        en: 'Week 21 trains both your ears and voice on CAN vs CAN\'T—leading up to a simple English job interview on Day 7!',
      },
      vocab: [
        { en: 'drive a car', ipa: '/draɪv ə kɑːr/', vi: 'lái xe ô tô', example: 'I can drive a motorbike, but I cannot drive a car.' },
        { en: 'swim / ride a bike', ipa: '/swɪm/ · /raɪd ə baɪk/', vi: 'bơi / đi xe đạp', example: 'Can you swim well?' },
        { en: 'cook Vietnamese food', ipa: '/kʊk/', vi: 'nấu món Việt', example: 'I can cook simple meals.' },
        { en: 'speak English', ipa: '/spiːk ˈɪŋ.ɡlɪʃ/', vi: 'nói tiếng Anh', example: 'I can speak basic English.' },
        { en: 'use Excel / type fast', ipa: '/juːz ɪkˈsel/ · /taɪp fæst/', vi: 'dùng Excel / gõ máy nhanh', example: 'She can use Excel very well.' },
        { en: 'design slides', ipa: '/dɪˈzaɪn slaɪdz/', vi: 'thiết kế slide thuyết trình', example: 'He can design clean slides.' },
      ],
      patterns: [
        {
          en: 'I can [skill A] well, and I can also [skill B].',
          vi: 'Mình có thể [kỹ năng A] khá tốt, và cũng biết [kỹ năng B].',
          note: { vi: 'Sau "can" và "can\'t" động từ luôn giữ nguyên mẫu cho mọi ngôi (he can swim — không thêm -s!).', en: 'Never add -s after can/can\'t ("He can swim", never "cans" or "swims").' },
        },
      ],
      pronunciation: [
        {
          sound: 'use /juːz/ · Excel /ɪkˈsel/',
          tip: {
            vi: 'Động từ use kết thúc bằng âm rung /z/ (yuz). Excel nhấn âm 2: ik-SEL.',
            en: 'Verb "use" ends in /z/; Excel stresses the second syllable: ik-SEL.',
          },
          example: 'use Excel · type fast · design slides',
        },
      ],
      audioLines: [
        'I can cook Vietnamese food pretty well.',
        'I can ride a motorbike, and I can also swim.',
        'At work, I can type fast and use Excel for daily reports.',
        'I can write clear emails in English.',
        'I can design simple slides for team meetings.',
        "I can't drive a car yet, but I want to learn next year!",
      ],
      missionSteps: [
        { vi: 'Nghe lần 1 không nhìn chữ và làm bài kiểm tra kỹ năng bên dưới.', en: 'Listen blindly and finish the skills check below.' },
        { vi: 'Thu âm nói 3 kỹ năng bạn làm được ("I can…") và 1 kỹ năng bạn chưa biết ("I can\'t… yet").', en: 'Record 3 things you can do and 1 thing you can’t do yet.' },
      ],
      voicePromptEn: "I can use Excel, type fast, and cook simple meals. I can't drive a car yet, but I want to learn!",
      voicePromptVi: 'Mình dùng được Excel, gõ máy nhanh và nấu các món đơn giản. Mình chưa biết lái ô tô nhưng muốn học!',
      nextDayTeaser: {
        vi: 'Ngày 2: Nghe kể về kỹ năng của 3 nhân vật (Minh, Lan, Vy) & chép chính tả!',
        en: 'Day 2: 3 People’s Skills listening & 5-sentence dictation!',
      },
      listeningQuiz: {
        instruction: { vi: 'Nghe 6 câu trên và chọn kỹ năng người nói CHƯA làm được:', en: 'Which skill can the speaker NOT do yet?' },
        items: [
          {
            id: 'w21d1-q1',
            question: { vi: 'Người nói chưa làm được kỹ năng nào?', en: 'What can’t the speaker do yet?' },
            options: ['Dùng Excel làm báo cáo', 'Lái xe ô tô', 'Bơi lội'],
            correctIndex: 1,
            explanation: { vi: 'Câu 6 nói: "I can\'t drive a car yet."', en: 'They can’t drive a car yet.' },
          },
        ],
      },
    },
    {
      dayNumber: 2,
      slug: 'three-peoples-skills',
      title: { vi: 'Kỹ năng của 3 người bạn (Nghe chi tiết & Chép chính tả)', en: "Three People's Skills (Listening & Dictation)" },
      subtitle: { vi: 'Nghe phân biệt ai làm được gì, ai không làm được gì + chép 5 câu', en: 'Match who can/can’t do what + 5-line dictation' },
      goal: {
        vi: 'Nghe bắt chuẩn khả năng của 3 nhân vật khác nhau, chép chính tả chính xác và kể lại.',
        en: 'Track abilities across 3 speakers, dictate 5 lines, and summarize.',
      },
      intro: {
        vi: 'Ba đồng nghiệp Minh, Lan và Vy mỗi người có một thế mạnh riêng — và cũng có việc họ bó tay! Hãy nghe thật tinh xem ai làm được việc gì nhé.',
        en: 'Three coworkers—Minh, Lan, and Vy—each have unique strengths and weak spots. Listen closely!',
      },
      vocab: [
        { en: 'a little bit', ipa: '/ə ˈlɪt̬.əl bɪt/', vi: 'một chút ít', example: 'She can speak a little bit of Japanese.' },
        { en: 'play the guitar', ipa: '/pleɪ ðə ɡɪˈtɑːr/', vi: 'chơi đàn ghi-ta', example: 'Minh can play the guitar.' },
        { en: 'at all', ipa: '/æt ɑːl/', vi: 'hoàn toàn không (dùng cuối câu phủ định)', example: "He can't cook at all!" },
      ],
      patterns: [
        {
          en: "He can [play the guitar] really well, but he can't [cook] at all!",
          vi: 'Anh ấy [chơi ghi-ta] rất giỏi, nhưng lại hoàn toàn không biết [nấu ăn]!',
          note: { vi: 'Cụm "at all" ở cuối câu phủ định nghe siêu tự nhiên!', en: '"...at all" adds natural emphasis to negatives!' },
        },
      ],
      pronunciation: [
        {
          sound: 'guitar /ɡɪˈtɑːr/ · at all /ə-tɑːl/',
          tip: {
            vi: 'Guitar nhấn âm 2 (gi-TA). "At all" nối mượt thành "ơ-tol".',
            en: 'Stress TAR in gi-TAR; link "at all" into uh-TALL.',
          },
          example: "play the guitar · can't cook at all",
        },
      ],
      audioLines: [
        'In our small office, everyone has very different skills.',
        "Minh can design websites and play the guitar well, but he can't cook at all!",
        'Lan is great with numbers—she can use Excel fast and speak two languages.',
        "However, Lan can't swim, so she is taking swimming lessons on weekends.",
        "Vy can drive a car, cook amazing noodles, and organize events, though she can't sing very well.",
      ],
      missionSteps: [
        { vi: 'Nghe 2 lần không nhìn chữ và trả lời 2 câu kiểm tra chi tiết bên dưới.', en: 'Listen twice blindly and answer the 2 questions below.' },
        { vi: 'Chép chính tả từng câu 1–5 rồi kiểm tra lại script.', en: 'Dictate lines 1–5 and check against the text.' },
      ],
      voicePromptEn: "Minh can design websites and play the guitar, but he can't cook. Lan can use Excel well, and Vy can drive a car and cook great noodles.",
      voicePromptVi: 'Minh thiết kế web và chơi ghi-ta giỏi nhưng không biết nấu ăn. Lan dùng Excel giỏi, còn Vy biết lái ô tô và nấu phở ngon.',
      nextDayTeaser: {
        vi: 'Ngày 3: Bài luyện tai phân biệt chuẩn xác CAN (/kən/) và CAN\'T (/kænt/) giọng Mỹ!',
        en: 'Day 3: Ear-training clinic — US CAN (/kən/) vs CAN\'T (/kænt/)!',
      },
      listeningQuiz: {
        instruction: { vi: 'Kiểm tra kỹ năng của Minh, Lan và Vy:', en: 'Match the right person to each skill:' },
        items: [
          {
            id: 'w21d2-q1',
            question: { vi: 'Ai đang đi học bơi vào cuối tuần vì chưa biết bơi?', en: 'Who is taking swimming lessons on weekends?' },
            options: ['Minh', 'Lan', 'Vy'],
            correctIndex: 1,
            explanation: { vi: 'Câu 4 nói: "Lan can\'t swim, so she is taking swimming lessons on weekends."', en: 'Lan can’t swim yet.' },
          },
          {
            id: 'w21d2-q2',
            question: { vi: 'Ai biết lái xe ô tô (drive a car)?', en: 'Who can drive a car?' },
            options: ['Minh', 'Lan', 'Vy'],
            correctIndex: 2,
            explanation: { vi: 'Câu 5 nói: "Vy can drive a car, cook amazing noodles..."', en: 'Vy can drive a car.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'can-vs-cant-ear-training',
      title: { vi: "Phân biệt chuẩn giọng Mỹ: Can (/kən/) vs Can't (/kænt/)", en: "US Ear Training: Can (/kən/) vs Can't (/kænt/)" },
      subtitle: { vi: 'Bí mật nghe phát hiện ngay "có thể" hay "không thể" dù người Mỹ nuốt âm t!', en: 'Spot can vs can’t instantly even when the /t/ is soft!' },
      goal: {
        vi: 'Nghe phân biệt chính xác 100% can (đọc lướt nhẹ /kən/) và can\'t (đọc nhấn rõ nguyên âm /æ/ dài).',
        en: 'Distinguish reduced /kən/ from stressed /kænt/ by ear and voice.',
      },
      intro: {
        vi: 'Bí mật lớn nhất của tiếng Anh Mỹ: người Mỹ KHÔNG đọc rõ chữ "t" ở cuối can\'t, nên nếu bạn chỉ canh chữ "t" sẽ hay bị nghe nhầm! Thay vào đó hãy nghe NHỊP VÀ NGUYÊN ÂM: "can" đọc lướt siêu nhẹ thành "kơn" (I kơn SWIM), còn "can\'t" luôn nhấn mạnh, mở rộng miệng nguyên âm /æ/ (I KÆN(t) swim)!',
        en: 'Big US pronunciation secret: listen to the vowel & rhythm, not just the /t/! Positive "can" is quick & weak ("I k’n SWIM"); negative "can\'t" is stressed & open ("I KÆNT swim")!',
      },
      vocab: [
        { en: 'I can swim', ipa: '/aɪ kən swɪm/', vi: 'Mình biết bơi (nhấn vào SWIM)', example: 'I can SWIM pretty well.' },
        { en: "I can't swim", ipa: '/aɪ kænt swɪm/', vi: 'Mình không biết bơi (nhấn vào CAN\'T)', example: "I CAN'T swim at all." },
        { en: 'pretty well', ipa: '/ˈprɪt̬.i wel/', vi: 'khá giỏi / khá tốt', example: 'I can type pretty well.' },
      ],
      patterns: [
        {
          template: "I can [VERB] (light /kən/) · I CAN'T [verb] (stressed /kænt/)",
          en: "I can swim pretty well, but I can't drive yet.",
          vi: 'Mình biết bơi khá tốt, nhưng mình chưa biết lái xe.',
          note: {
            vi: 'Khẳng định nhấn vào động từ (I kən SWIM); phủ định nhấn rõ chữ CAN’T (I KÆNT drive) — áp dụng mẹo này người nước ngoài sẽ hiểu ngay 100%!',
            en: 'Stress the verb for positive "can", and stress "CAN’T" for negative—native speakers will never mishear you!',
          },
        },
      ],
      pronunciation: [
        {
          sound: '/kən/ vs /kænt/',
          tip: {
            vi: 'Đọc thử cặp đôi này thật to: "I k’n COOK" (nhanh nhẹ ở can) vs "I KÆN(t) cook" (kéo rõ âm æ ở can\'t).',
            en: 'Contrast out loud: "I k’n COOK" vs "I KÆNT cook".',
          },
          example: "I can COOK. · I CAN'T cook.",
        },
      ],
      audioLines: [
        'I can speak English, and I can write short emails.',
        "I can't speak French yet.",
        'She can drive a motorbike, so she gets to work fast.',
        "He can't use Excel very well, so he is learning it now.",
        'We can finish this report before 4 PM.',
        "Sorry, I can't join the meeting at 2 PM today.",
      ],
      missionSteps: [
        { vi: 'Nghe thật kỹ 6 câu trên, chú ý nguyên âm ngắn /kən/ và nguyên âm mở /kænt/.', en: 'Listen closely to the rhythm difference in all 6 lines.' },
        { vi: 'Làm bài luyện tai bên dưới rồi thu âm đọc 3 cặp khẳng định / phủ định cho thật rõ nét!', en: 'Finish the ear-training quiz and record 3 can/can’t pairs!' },
      ],
      voicePromptEn: "I can swim, but I can't drive a car. I can use Excel, but I can't play the guitar.",
      voicePromptVi: 'Mình biết bơi nhưng không biết lái ô tô. Mình dùng được Excel nhưng không biết chơi ghi-ta.',
      nextDayTeaser: {
        vi: 'Ngày 4: Hỏi–đáp phản xạ 6 giây "Can you…?" — Yes, I can / No, I can\'t!',
        en: 'Day 4: 6-second Q&A with "Can you…?"!',
      },
      listeningQuiz: {
        instruction: { vi: 'Kiểm tra nguyên tắc trọng âm & cấu trúc can / can\'t:', en: 'Test your US can vs can’t knowledge:' },
        items: [
          {
            id: 'w21d3-q1',
            question: { vi: 'Trong tiếng Anh Mỹ, dấu hiệu rõ nhất để phân biệt "I can swim" và "I can\'t swim" là gì?', en: 'In US English, what is the clearest clue between "I can swim" and "I can\'t swim"?' },
            options: [
              'Chữ "can" đọc lướt nhẹ /kən/ (nhấn động từ SWIM), còn "can\'t" nhấn rõ nguyên âm /æ/ dài.',
              'Cả hai đều đọc giống hệt nhau hoàn toàn.',
              'Phải thêm -s sau động từ ở câu phủ định.',
            ],
            correctIndex: 0,
            explanation: { vi: 'Đúng rồi! "I kən SWIM" vs "I KÆNT swim".', en: 'Exact! Weak /kən/ + stressed verb vs stressed /kænt/!' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'can-you-qa-6s',
      title: { vi: 'Hỏi–Đáp "Can you…?" (Khoảng nghỉ 6 giây)', en: 'Asking "Can you…?" (6s Pause Drill)' },
      subtitle: { vi: 'Yes, I can (pretty well) / No, I can\'t (yet, but I want to learn!)', en: 'Warm, confident skill answers in 6 seconds' },
      goal: {
        vi: 'Trả lời tự nhiên câu hỏi về năng lực kèm mức độ (very well / a little / not yet) — cực hữu ích khi phỏng vấn!',
        en: 'Answer ability questions smoothly with skill levels (very well, a little, not yet).',
      },
      intro: {
        vi: 'Mẹo phỏng vấn cực hay: nếu chưa biết một kỹ năng nào đó, thay vì nói cụt "No, I can\'t", hãy nói "Not yet, but I\'m learning it!" hoặc "I can use it a little, and I learn fast!" — ghi điểm tuyệt đối luôn!',
        en: 'Interview pro tip: instead of a flat "No, I can\'t", try "Not yet, but I\'m a fast learner!"',
      },
      vocab: [
        { en: 'fast learner', ipa: '/fæst ˈlɝː.nɚ/', vi: 'người học nhanh', example: "I'm a fast learner!" },
        { en: 'not yet', ipa: '/nɑːt jet/', vi: 'chưa (nhưng sẽ biết)', example: "Not yet, but I'm practicing." },
        { en: 'work in a team', ipa: '/wɝːk ɪn ə tiːm/', vi: 'làm việc nhóm', example: 'I can work well in a team.' },
      ],
      patterns: [
        {
          en: "Yes, I can [use Excel] very well. / Not yet, but I'm a fast learner!",
          vi: 'Có ạ, mình [dùng Excel] rất tốt. / Hiện chưa, nhưng mình học rất nhanh!',
          note: { vi: 'Câu trả lời cực tích cực cho cả đời sống lẫn phỏng vấn.', en: 'Positive, confident phrasing for work and life.' },
        },
      ],
      pronunciation: [
        {
          sound: 'learner /ˈlɝː.nɚ/',
          tip: {
            vi: 'Đọc rõ 2 âm r nhẹ: LƠ-nơ.',
            en: 'Smooth US /r/: LER-ner.',
          },
          example: "I'm a fast learner! · I can work well in a team.",
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Phỏng vấn', text: 'Can you use Microsoft Excel or Google Sheets?', pauseAfterSec: 6 },
        { speaker: 'A', speakerLabel: 'Phỏng vấn', text: 'Can you speak and write emails in English?', pauseAfterSec: 6 },
        { speaker: 'A', speakerLabel: 'Phỏng vấn', text: 'Can you work well in a team?', pauseAfterSec: 6 },
        { speaker: 'A', speakerLabel: 'Phỏng vấn', text: 'Can you cook, swim, or drive a car?', pauseAfterSec: 6 },
        { speaker: 'A', speakerLabel: 'Phỏng vấn', text: 'What is one skill you want to learn this year?', pauseAfterSec: 6 },
      ],
      missionSteps: [
        { vi: 'Tận dụng 6 giây khoảng nghỉ sau mỗi câu để trả lời to rõ theo phong cách tích cực.', en: 'Answer every 6s pause aloud with upbeat confidence.' },
        { vi: 'Thu âm 4 câu trả lời về kỹ năng thật của bạn.', en: 'Record 4 real answers about your skills.' },
      ],
      voicePromptEn: "Yes, I can use Excel well and work well in a team. I can speak basic English, and I'm practicing every day to improve!",
      voicePromptVi: 'Vâng, mình dùng Excel tốt và làm việc nhóm tốt. Mình nói được tiếng Anh cơ bản và đang luyện mỗi ngày để giỏi hơn!',
      nextDayTeaser: {
        vi: 'Ngày 5: Bài giới thiệu kỹ năng bản thân trong 1 phút (dùng được ngay khi phỏng vấn)!',
        en: 'Day 5: 1-minute Personal & Work Skills Pitch!',
      },
    },
    {
      dayNumber: 5,
      slug: 'personal-skills-1-min',
      title: { vi: 'Giới thiệu kỹ năng bản thân (1 phút)', en: 'My Personal & Work Skills (1 Minute)' },
      subtitle: { vi: 'Bài mẫu 2 tốc độ: Kỹ năng công việc → Kỹ năng đời sống → Kỹ năng đang học', en: '2-speed model: Job skills → Life skills → What I’m learning' },
      goal: {
        vi: 'Trình bày điểm mạnh và kỹ năng của bản thân trong 1 phút thật tự tin không cần nhìn chữ.',
        en: 'Present your work and personal skills smoothly in 1 unscripted minute.',
      },
      intro: {
        vi: 'Dù phỏng vấn việc mới hay giới thiệu trong buổi gặp gỡ quốc tế, bài nói 1 phút hôm nay là "tấm danh thiếp bằng giọng nói" siêu ấn tượng của bạn!',
        en: 'Think of today’s 1-minute talk as your spoken business card—clear, humble, and confident!',
      },
      vocab: [
        { en: 'organized', ipa: '/ˈɔːr.ɡə.naɪzd/', vi: 'ngăn nắp, có tổ chức', example: 'I am very organized at work.' },
        { en: 'improve', ipa: '/ɪmˈpruːv/', vi: 'cải thiện, tiến bộ hơn', example: 'I want to improve my English.' },
      ],
      patterns: [
        {
          en: "At work, I can… In daily life, I can… Right now, I'm learning to…",
          vi: 'Trong công việc, mình có thể… Ngoài đời, mình biết… Hiện tại mình đang học…',
          note: { vi: 'Bố cục 3 phần cực chuyên nghiệp và dễ nhớ!', en: 'Polished 3-part structure for any introduction!' },
        },
      ],
      pronunciation: [
        {
          sound: 'improve /ɪmˈpruːv/',
          tip: {
            vi: 'Nhấn âm 2 kéo dài /uː/ và chạm nhẹ răng trên môi dưới tạo âm /v/ cuối: im-PRÚV.',
            en: 'Stress the second syllable and voice the final /v/: im-PROOV.',
          },
          example: 'improve my English · organized',
        },
      ],
      audioLines: [
        'Hi! Let me share a few of my work and personal skills.',
        'At work, I am very organized—I can use Excel, type fast, and prepare weekly reports on time.',
        'I can also work well in a team and communicate politely with clients by email.',
        'In daily life, I can cook healthy Vietnamese meals and ride a motorbike anywhere in the city.',
        "Right now, I can speak basic English, and I'm studying every day to improve my listening.",
        "I can't drive a car yet, but I'm a fast learner and plan to learn next year!",
      ],
      missionSteps: [
        { vi: 'Nghe & nhại 2 tốc độ (0.85x và 1.0x).', en: 'Shadow at 0.85x and 1.0x.' },
        { vi: 'Thu âm bài giới thiệu kỹ năng thật dài 1 phút của chính bạn không nhìn chữ!', en: 'Record your own 1-minute skills pitch without reading!' },
      ],
      voicePromptEn: "At work, I can use Excel, make reports, and work well in a team. In daily life, I can cook Vietnamese food. Right now, I'm improving my English every day!",
      voicePromptVi: 'Trong công việc mình biết dùng Excel, làm báo cáo và làm việc nhóm tốt. Ngoài đời mình biết nấu đồ Việt. Hiện mình đang trau dồi tiếng Anh mỗi ngày!',
      nextDayTeaser: {
        vi: 'Ngày 6: Phản xạ siêu tốc Can / Can\'t!',
        en: 'Day 6: Can / Can\'t Speed Drill!',
      },
    },
    {
      dayNumber: 6,
      slug: 'can-cant-speed-drill',
      title: { vi: "Luyện phản xạ nhanh: Can & Can't", en: "Speed Drill: Can & Can't" },
      subtitle: { vi: 'Bật nhanh câu trả lời kỹ năng đúng nhịp /kən/ và /kænt/ trong 4 giây', en: '5 rapid skill questions with crisp can/can’t contrast' },
      goal: {
        vi: 'Phản hồi dứt khoát, rõ nhịp /kən/ và /kænt/ cho cả câu hỏi công việc và đời sống.',
        en: 'Answer 5 skill questions clearly with natural US can/can’t rhythm.',
      },
      intro: {
        vi: 'Trước khi vào phỏng vấn thử vào Ngày 7, mình cùng chạy 2 vòng Speed Q&A Drill để phản xạ "Yes, I can / No, I can\'t" bật ra thật nhanh và tự tin nhé!',
        en: 'Warm up for tomorrow’s mock interview with 2 rapid rounds of skill Q&A!',
      },
      vocab: [
        { en: 'handle pressure', ipa: '/ˈhæn.dəl ˈpreʃ.ɚ/', vi: 'chịu được áp lực', example: 'Yes, I can handle deadlines well.' },
      ],
      patterns: [
        {
          en: 'Yes, I can—I do it every day at work.',
          vi: 'Có chứ, ngày nào ở công ty mình cũng làm việc đó.',
          note: { vi: 'Thêm bằng chứng thực tế giúp câu trả lời đáng tin cậy gấp đôi.', en: 'Adding a quick proof makes any answer twice as convincing.' },
        },
      ],
      pronunciation: [
        {
          sound: 'Giữ rõ contrast /kən/ vs /kænt/',
          tip: {
            vi: 'Đừng quên: khẳng định nhấn động từ, phủ định nhấn CAN\'T!',
            en: 'Affirmative stresses the verb; negative stresses CAN\'T!',
          },
          example: "I can USE Excel. · I CAN'T drive yet.",
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Phỏng vấn', text: 'Can you use Excel for weekly reports?', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Phỏng vấn', text: 'Can you write simple emails in English?', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Phỏng vấn', text: 'Can you drive a car?', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Phỏng vấn', text: 'Can you cook Vietnamese food?', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Phỏng vấn', text: 'Can you start next Monday if needed?', pauseAfterSec: 4 },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 2 vòng Speed Q&A Drill bên dưới.', en: 'Run 2 rounds of the Speed Drill.' },
        { vi: 'Thu âm 3 câu trả lời phỏng vấn ngắn gọn, chắc chắn nhất của bạn.', en: 'Record your 3 sharpest interview-ready replies.' },
      ],
      voicePromptEn: "Yes, I can use Excel well. Yes, I can write simple emails in English. I can't drive a car yet, but I'm a fast learner!",
      voicePromptVi: 'Có ạ, mình dùng Excel tốt và viết được email tiếng Anh cơ bản. Mình chưa lái được ô tô nhưng mình học rất nhanh!',
      nextDayTeaser: {
        vi: 'Ngày 7: Đóng vai Phỏng vấn xin việc đơn giản bằng tiếng Anh cùng chị Hannah!',
        en: 'Day 7: Simple English Job Interview Role-Play with Hannah!',
      },
      speedDrill: [
        {
          id: 'w21-sd-1',
          promptEn: 'Can you use Excel and make weekly reports?',
          promptVi: 'Bạn có dùng được Excel và làm báo cáo tuần không?',
          sampleAnswerEn: 'Yes, I can! I use Excel every day at work.',
          sampleAnswerVi: 'Có ạ! Ngày nào đi làm mình cũng dùng Excel.',
          targetSeconds: 4,
        },
        {
          id: 'w21-sd-2',
          promptEn: 'Can you communicate with clients in English?',
          promptVi: 'Bạn có giao tiếp với khách hàng bằng tiếng Anh được không?',
          sampleAnswerEn: 'Yes, I can handle basic emails and calls, and I am improving every day.',
          sampleAnswerVi: 'Có ạ, mình xử lý được email và cuộc gọi cơ bản, và đang tiến bộ mỗi ngày.',
          targetSeconds: 5,
        },
        {
          id: 'w21-sd-3',
          promptEn: 'Can you design presentation slides?',
          promptVi: 'Bạn có thiết kế slide thuyết trình được không?',
          sampleAnswerEn: 'Yes, I can design clean, simple slides pretty well.',
          sampleAnswerVi: 'Có ạ, mình thiết kế slide đơn giản, gọn gàng khá tốt.',
          targetSeconds: 4,
        },
        {
          id: 'w21-sd-4',
          promptEn: 'Can you speak a third language, like Japanese or French?',
          promptVi: 'Bạn có nói được ngoại ngữ thứ 3 như tiếng Nhật hay Pháp không?',
          sampleAnswerEn: "No, I can't yet, but I'm a fast learner!",
          sampleAnswerVi: 'Hiện chưa ạ, nhưng mình học rất nhanh!',
          targetSeconds: 4,
        },
        {
          id: 'w21-sd-5',
          promptEn: 'Can you work well in a team?',
          promptVi: 'Bạn có làm việc nhóm tốt không?',
          sampleAnswerEn: 'Yes, I can! I really enjoy helping my teammates.',
          sampleAnswerVi: 'Có chứ! Mình rất thích hỗ trợ đồng đội.',
          targetSeconds: 4,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'job-interview-roleplay',
      title: { vi: 'Đóng vai: Phỏng vấn xin việc bằng tiếng Anh', en: 'Role-Play: Simple Job Interview' },
      subtitle: { vi: 'Trả lời nhà tuyển dụng Hannah về kỹ năng công việc & chấm điểm Tuần 21', en: 'Answer recruiter Hannah’s skill questions & Week 21 rubric' },
      goal: {
        vi: 'Tự tin vượt qua 4 câu hỏi phỏng vấn bằng tiếng Anh về năng lực cá nhân và thái độ học hỏi.',
        en: 'Ace a friendly 4-question English job interview confidently.',
      },
      intro: {
        vi: 'Một cột mốc cực kỳ phấn khích: buổi phỏng vấn tiếng Anh đầu tiên của bạn! Nhà tuyển dụng Hannah rất thân thiện — hãy trả lời tự tin bằng những gì bạn đã luyện suốt Tuần 21 rồi tự chấm điểm nhé!',
        en: 'Exciting milestone: your first simple English job interview! Friendly recruiter Hannah wants to hear your skills—go shine!',
      },
      vocab: [
        { en: 'strengths', ipa: '/streŋθs/', vi: 'điểm mạnh', example: 'My main strengths are organization and teamwork.' },
      ],
      patterns: [
        {
          en: 'Thank you for the opportunity! I look forward to hearing from you.',
          vi: 'Cảm ơn chị đã dành cơ hội phỏng vấn! Em rất mong nhận được phản hồi từ chị.',
          note: { vi: 'Câu kết phỏng vấn chuẩn chỉnh quốc tế!', en: 'Polished, classic interview sign-off!' },
        },
      ],
      pronunciation: [
        {
          sound: 'Giọng phỏng vấn tự tin',
          tip: {
            vi: 'Nói chậm rãi, mỉm cười, giữ rõ nhịp "I can…" và "Not yet, but I\'m a fast learner!"',
            en: 'Stay poised, smile, and keep can / can’t super clear.',
          },
          example: 'Thank you for your time today!',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Hannah', text: 'Welcome! Thanks for coming in today. Can you tell me what skills you can bring to our team?' },
        { speaker: 'B', speakerLabel: 'Bạn', text: 'Thank you, Hannah! I am organized—I can use Excel, write reports, and work well in a team.' },
        { speaker: 'A', speakerLabel: 'Hannah', text: 'Great! Can you speak English with international clients?' },
        { speaker: 'B', speakerLabel: 'Bạn', text: "Yes, I can handle daily emails and basic calls, and I'm practicing every day to improve!" },
      ],
      missionSteps: [
        { vi: 'Hoàn thành Interactive Role-Play phỏng vấn cùng Hannah.', en: 'Finish the Interactive Interview Role-Play with Hannah.' },
        { vi: 'Tự chấm điểm Tuần 21 trên thang 10 để sang Tuần 22: Sở thích & Thời gian rảnh!', en: 'Complete the Week 21 rubric!' },
      ],
      voicePromptEn: "Thank you, Hannah! I can use Excel, make reports, and work well in a team. I can handle basic English emails and calls, and I'm a fast learner!",
      voicePromptVi: 'Cảm ơn Hannah! Mình biết dùng Excel, làm báo cáo và làm việc nhóm tốt. Mình xử lý được email và cuộc gọi tiếng Anh cơ bản và học rất nhanh!',
      nextDayTeaser: {
        vi: 'Tuần 22: Sở thích & Thời gian rảnh (like/love/enjoy/hate + V-ing & why – because)!',
        en: 'Week 22: Hobbies & Free Time (like/love/enjoy + V-ing & because)!',
      },
      rolePlay: {
        scenario: {
          vi: 'Bạn đang tham gia một buổi phỏng vấn ngắn bằng tiếng Anh với nhà tuyển dụng Hannah cho vị trí văn phòng.',
          en: 'You are in a friendly English job interview with recruiter Hannah for an office role.',
        },
        partnerName: 'Hannah',
        lines: [
          {
            speaker: 'partner',
            en: 'Hello! Welcome, and thanks for meeting with me today. Can you tell me about your main office skills?',
            vi: 'Xin chào! Cảm ơn bạn đã đến hôm nay. Bạn có thể chia sẻ về các kỹ năng văn phòng chính của mình không?',
          },
          {
            speaker: 'learner',
            en: 'Hi Hannah, thank you! I can use Excel well, type fast, and prepare weekly reports on time.',
            vi: 'Chào Hannah, cảm ơn chị! Mình dùng Excel tốt, gõ máy nhanh và làm báo cáo tuần đúng hạn.',
            hint: { vi: 'Kể 2–3 kỹ năng công việc dùng "I can..."', en: 'Share 2–3 office skills using "I can..."' },
          },
          {
            speaker: 'partner',
            en: 'That’s great! Can you communicate with international clients in English?',
            vi: 'Tuyệt vời! Bạn có thể giao tiếp với khách hàng quốc tế bằng tiếng Anh không?',
          },
          {
            speaker: 'learner',
            en: "Yes, I can write clear emails and handle basic phone calls, and I'm studying every day to improve.",
            vi: 'Có ạ, mình có thể viết email rõ ràng, nghe điện thoại cơ bản và đang học mỗi ngày để tốt hơn nữa.',
            hint: { vi: 'Nói những gì bạn làm được + tinh thần cầu tiến', en: 'Share what you can do + how you are improving' },
          },
          {
            speaker: 'partner',
            en: 'I love that attitude! Can you design slides or use any design tools?',
            vi: 'Mình rất thích tinh thần đó! Bạn có biết thiết kế slide hay công cụ thiết kế nào không?',
          },
          {
            speaker: 'learner',
            en: "I can make clean, simple slides. I can't use advanced design tools yet, but I'm a fast learner!",
            vi: 'Mình làm được slide đơn giản, gọn gàng. Mình chưa rành phần mềm thiết kế nâng cao nhưng mình học rất nhanh!',
            hint: { vi: 'Kể điều biết làm + dùng "Not yet, but I\'m a fast learner!"', en: 'Combine can + can\'t yet + fast learner' },
          },
          {
            speaker: 'partner',
            en: 'Wonderful! We will get back to you later this week. Do you have any questions?',
            vi: 'Tuyệt lắm! Tụi mình sẽ phản hồi bạn vào cuối tuần này. Bạn có câu hỏi nào không?',
          },
          {
            speaker: 'learner',
            en: 'No, everything is clear. Thank you so much for your time today, Hannah!',
            vi: 'Không ạ, mọi thứ đều rất rõ rồi. Cảm ơn chị đã dành thời gian hôm nay, Hannah!',
          },
        ],
      },
    },
  ],
});

export const WEEKS_19_TO_21: LessonDay[] = [...WEEK_19, ...WEEK_20, ...WEEK_21];
