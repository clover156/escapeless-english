import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_52 = buildWeekLessons({
  weekNumber: 52,
  level: 'Level A1→A2',
  weekTitleVi: 'Khoảng thời gian gắn bó',
  weekTitleEn: 'Present Perfect: for / since / How long…?',
  days: [
    {
      dayNumber: 1,
      slug: 'for-vs-since-basics',
      title: { vi: 'Bao lâu rồi? Dùng FOR và SINCE cho chuẩn', en: 'For vs. Since: Talking About Duration' },
      subtitle: { vi: 'for three years, since 2021, live here, work at', en: 'Say how long you have lived, worked, or studied somewhere' },
      goal: {
        vi: 'Phân biệt rạch ròi FOR (khoảng thời gian) và SINCE (mốc thời gian bắt đầu).',
        en: 'Distinguish FOR (length of time) from SINCE (starting point).',
      },
      intro: {
        vi: 'Người Việt hay nhầm "tôi sống ở đây 3 năm rồi" bằng thì hiện tại đơn. Tiếng Anh chuẩn A2 dùng Present Perfect: "I’ve lived here FOR three years" hoặc "SINCE 2023"!',
        en: 'For things that started in the past and are still true today, use Present Perfect + FOR (duration) or SINCE (start point).',
      },
      vocab: [
        { en: 'for', ipa: '/fɔːr/', vi: 'được (khoảng thời gian)', example: 'I’ve lived in Ho Chi Minh City for five years.' },
        { en: 'since', ipa: '/sɪns/', vi: 'kể từ (mốc thời gian)', example: 'I’ve worked here since 2022.' },
        { en: 'known', ipa: '/noʊn/', vi: 'đã quen biết', example: 'We’ve known each other for ten years.' },
        { en: 'studied', ipa: '/ˈstʌd.id/', vi: 'đã học', example: 'She has studied English since March.' },
      ],
      patterns: [
        {
          en: 'I’ve lived in [Da Nang] for [four years].',
          vi: 'Mình đã sống ở [Đà Nẵng] được [4 năm] rồi.',
        },
        {
          en: 'I’ve worked at [this company] since [2021].',
          vi: 'Mình đã làm ở [công ty này] từ năm [2021].',
        },
      ],
      pronunciation: [
        {
          sound: 'since /sɪns/ · known /noʊn/',
          tip: {
            vi: 'SINCE kết thúc bằng /ns/ ("xin-s"), không đọc thành "xai". KNOWN âm k đầu câm: "nôn".',
            en: 'End SINCE with /ns/, and keep the k silent in KNOWN (/noʊn/).',
          },
          example: 'for five years · since 2022 · known',
        },
      ],
      audioLines: [
        'I’ve lived in this apartment for three years.',
        'I’ve worked as a designer since 2021.',
        'My best friend and I have known each other since high school.',
        'I’ve studied English for six months, and I feel much more confident now!',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và hoàn thành bài kiểm tra.', en: 'Listen to the 4 lines and complete the quiz.' },
        { vi: 'Thu âm 2 câu giới thiệu bạn sống/làm việc ở đâu dùng for và since.', en: 'Record 2 sentences about your home/work using for and since.' },
      ],
      voicePromptEn: 'I’ve lived in my city for five years, and I’ve worked at my job since 2023.',
      voicePromptVi: 'Mình đã sống ở thành phố này được 5 năm và làm công việc hiện tại từ năm 2023.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe sâu – Đặt câu hỏi với How long have you…?!', en: 'Day 2: Deep Listening – Asking How long have you…?' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w52d1-q1',
            question: { vi: 'Người nói đã làm nghề thiết kế từ khi nào?', en: 'Since when has the speaker worked as a designer?' },
            options: ['Từ năm 2020', 'Từ năm 2021', 'Được 6 tháng'],
            correctIndex: 1,
            explanation: { vi: '"I’ve worked as a designer since 2021."', en: 'Since 2021.' },
          },
        ],
      },
    },
    {
      dayNumber: 2,
      slug: 'how-long-questions-listening',
      title: { vi: 'Nghe sâu: Hỏi thăm với How long have you…?', en: 'Deep Listening: How Long Have You…?' },
      subtitle: { vi: 'How long have you…?, for ages, since last summer, own', en: 'Ask and answer duration questions naturally' },
      goal: {
        vi: 'Nghe hiểu câu hỏi "How long have you…?" và bắt chính xác khoảng thời gian trả lời.',
        en: 'Understand "How long have you…?" questions and catch exact durations.',
      },
      intro: {
        vi: 'Khi muốn hỏi ai đó đã làm việc/học/sở hữu thứ gì bao lâu rồi, dùng: How long have you + V3? (Đừng dùng "How long do you…?" nhé!).',
        en: 'Always use "How long have you + past participle?" when asking about duration up to now.',
      },
      vocab: [
        { en: 'How long', ipa: '/haʊ lɔːŋ/', vi: 'bao lâu rồi', example: 'How long have you had this dog?' },
        { en: 'for ages', ipa: '/fɔːr ˈeɪ.dʒɪz/', vi: 'lâu lắm rồi', example: 'I haven’t seen him for ages!' },
        { en: 'had', ipa: '/hæd/', vi: 'đã có / sở hữu', example: 'I’ve had this laptop for two years.' },
        { en: 'since last year', ipa: '/sɪns læst jɪr/', vi: 'từ năm ngoái', example: 'I’ve played badminton since last year.' },
      ],
      patterns: [
        {
          en: 'How long have you [had your car]? — I’ve had it [for three years].',
          vi: 'Bạn [mua chiếc xe này] bao lâu rồi? — Mình có nó [được 3 năm] rồi.',
        },
      ],
      pronunciation: [
        {
          sound: 'How long have you',
          tip: {
            vi: 'Đọc lướt "have you" nhẹ nhàng: "hao lóng hơ-viu".',
            en: 'Keep "have you" light and connected: "how LONG have-you".',
          },
          example: 'How long have you lived here? · for ages',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I love your acoustic guitar! How long have you played it?' },
        { speaker: 'B', text: 'Thanks! I’ve played the guitar for about four years.' },
        { speaker: 'A', text: 'Wow, how long have you known your music teacher?' },
        { speaker: 'B', text: 'We’ve known each other since 2022. He’s super patient.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu hỏi kiểm tra.', en: 'Listen and answer the 2 quiz questions.' },
      ],
      voicePromptEn: 'How long have you lived in this city? I’ve lived here for four years!',
      voicePromptVi: 'Bạn sống ở thành phố này bao lâu rồi? Mình sống ở đây được bốn năm rồi!',
      nextDayTeaser: { vi: 'Ngày 3: Gặp lại bạn cũ – I haven’t seen you for ages!', en: 'Day 3: Catching up – Haven’t seen you for ages!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn khoảng thời gian đúng.', en: 'Listen and choose the correct duration.' },
        items: [
          {
            id: 'w52d2-q1',
            question: { vi: 'Người B đã chơi đàn guitar được bao lâu?', en: 'How long has Speaker B played the guitar?' },
            options: ['Khoảng 2 năm', 'Khoảng 4 năm', 'Từ năm 2022'],
            correctIndex: 1,
            explanation: { vi: '"I’ve played the guitar for about four years."', en: 'For about four years.' },
          },
          {
            id: 'w52d2-q2',
            question: { vi: 'Người B quen thầy dạy nhạc từ khi nào?', en: 'Since when has Speaker B known their music teacher?' },
            options: ['Từ năm 2022', 'Từ hồi cấp 3', 'Được 4 năm'],
            correctIndex: 0,
            explanation: { vi: '"We’ve known each other since 2022."', en: 'Since 2022.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'catching-up-for-since',
      title: { vi: 'Gặp lại bạn cũ: Lâu quá không gặp!', en: 'Catching Up: Haven’t Seen You in Ages' },
      subtitle: { vi: 'haven’t seen you, since college, for months, stay in touch', en: 'Reconnect with old friends using Present Perfect' },
      goal: {
        vi: 'Dùng câu phủ định với for/since để hỏi thăm khi lâu ngày mới gặp lại.',
        en: 'Use negative Present Perfect with for/since when reconnecting with someone.',
      },
      intro: {
        vi: 'Gặp lại người quen lâu ngày, câu mở đầu ấm áp nhất là: "I haven’t seen you for ages!" hoặc "I haven’t been back here since 2020!"',
        en: 'Reconnecting with someone? Open warmly with "I haven’t seen you for ages!"',
      },
      vocab: [
        { en: 'since college', ipa: '/sɪns ˈkɑː.lɪdʒ/', vi: 'từ hồi đại học', example: 'I haven’t seen Linh since college.' },
        { en: 'stay in touch', ipa: '/steɪ ɪn tʌtʃ/', vi: 'giữ liên lạc', example: 'Let’s stay in touch!' },
        { en: 'for a long time', ipa: '/fɔːr ə lɔːŋ taɪm/', vi: 'một thời gian dài', example: 'We haven’t talked for a long time.' },
      ],
      patterns: [
        {
          en: 'I haven’t [seen you] since [our graduation]! How have you been?',
          vi: 'Mình chưa [gặp lại bạn] từ hồi [tốt nghiệp]! Dạo này bạn sao rồi?',
        },
      ],
      pronunciation: [
        {
          sound: 'college /ˈkɑː.lɪdʒ/ · touch /tʌtʃ/',
          tip: {
            vi: 'COLLEGE nhấn âm đầu KO: KO-lịt-j. TOUCH có âm /tʃ/ cuối ("tắt-ch").',
            en: 'Stress COL in COL-lege; finish TOUCH with a clear /tʃ/.',
          },
          example: 'since college · stay in touch · for ages',
        },
      ],
      audioLines: [
        'Hey Minh! I haven’t seen you for ages!',
        'I know! We haven’t met since college—almost three years ago.',
        'How long have you been in Hanoi?',
        'I’ve been back here for six months. Let’s grab coffee and stay in touch!',
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu hỏi.', en: 'Listen and answer the 2 questions.' },
        { vi: 'Đọc to lời chào gặp lại bạn cũ.', en: 'Read aloud the reunion greeting.' },
      ],
      voicePromptEn: 'I haven’t seen you for ages! How long have you lived in Hanoi?',
      voicePromptVi: 'Lâu lắm rồi không gặp bạn! Bạn sống ở Hà Nội bao lâu rồi?',
      nextDayTeaser: { vi: 'Ngày 4: Nghe sâu – Giới thiệu bản thân & kinh nghiệm làm việc!', en: 'Day 4: Deep Listening – Work & hobby background!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w52d3-q1',
            question: { vi: 'Hai người bạn đã không gặp nhau từ khi nào?', en: 'Since when haven’t the two friends met?' },
            options: ['Từ hồi cấp 2', 'Từ hồi đại học', 'Từ tháng trước'],
            correctIndex: 1,
            explanation: { vi: '"We haven’t met since college—almost three years ago."', en: 'Since college.' },
          },
          {
            id: 'w52d3-q2',
            question: { vi: 'Minh đã quay lại Hà Nội được bao lâu?', en: 'How long has Minh been back in Hanoi?' },
            options: ['3 tháng', '6 tháng', '3 năm'],
            correctIndex: 1,
            explanation: { vi: '"I’ve been back here for six months."', en: 'For six months.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'work-hobby-duration-listening',
      title: { vi: 'Nghe sâu: Chia sẻ kinh nghiệm & sở thích gắn bó lâu năm', en: 'Deep Listening: Work & Hobbies Over Time' },
      subtitle: { vi: 'experience, run a cafe, since the pandemic, loyal', en: 'Understand duration in work and hobby stories' },
      goal: {
        vi: 'Nghe hiểu thông tin về thâm niên công việc và thời gian theo đuổi sở thích.',
        en: 'Catch details about work tenure and long-term hobbies.',
      },
      intro: {
        vi: 'Trong buổi networking hoặc phỏng vấn, câu hỏi "How long have you been in this field?" rất hay gặp!',
        en: 'At networking events or interviews, "How long have you…?" comes up all the time!',
      },
      vocab: [
        { en: 'run a business', ipa: '/rʌn ə ˈbɪz.nəs/', vi: 'điều hành một cửa hàng/công ty', example: 'She has run a bakery since 2020.' },
        { en: 'full-time', ipa: '/ˈfʊl.taɪm/', vi: 'toàn thời gian', example: 'I’ve worked full-time for two years.' },
        { en: 'passion', ipa: '/ˈpæʃ.ən/', vi: 'niềm đam mê', example: 'Cooking has been my passion since childhood.' },
      ],
      patterns: [
        {
          en: 'I’ve [run this coffee shop] since [2020], and I’ve [loved coffee] for [ten years].',
          vi: 'Mình đã [mở quán cà phê này] từ năm [2020], và mình [mê cà phê] được [10 năm] rồi.',
        },
      ],
      pronunciation: [
        {
          sound: 'business /ˈbɪz.nəs/ · passion /ˈpæʃ.ən/',
          tip: {
            vi: 'BUSINESS chỉ có 2 âm tiết: BÍZ-nợt-s (không đọc "bi-zi-nét"). PASSION đọc PÆ-shần.',
            en: 'BUSINESS has 2 syllables ("BIZ-ness"), not 3.',
          },
          example: 'run a business · full-time · passion',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Your coffee shop is so cozy! How long have you run this place?' },
        { speaker: 'B', text: 'Thank you! I’ve run it since 2021, so almost five years now.' },
        { speaker: 'A', text: 'Have you always worked in the food industry?' },
        { speaker: 'B', text: 'Yes, I’ve been a barista full-time for eight years. Coffee is my passion!' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu hỏi.', en: 'Listen and answer the 2 questions.' },
      ],
      voicePromptEn: 'I’ve worked full-time for two years, and photography has been my passion since college!',
      voicePromptVi: 'Mình đã làm toàn thời gian được 2 năm, còn nhiếp ảnh là đam mê từ hồi đại học!',
      nextDayTeaser: { vi: 'Ngày 5: Giới thiệu bản thân qua những cột mốc thời gian!', en: 'Day 5: Your timeline introduction!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w52d4-q1',
            question: { vi: 'Chủ quán đã mở quán cà phê này từ khi nào?', en: 'Since when has the owner run this coffee shop?' },
            options: ['Từ năm 2018', 'Từ năm 2021', 'Được 8 năm'],
            correctIndex: 1,
            explanation: { vi: '"I’ve run it since 2021..."', en: 'Since 2021.' },
          },
          {
            id: 'w52d4-q2',
            question: { vi: 'Người B đã làm barista toàn thời gian được bao lâu?', en: 'How long has Speaker B been a full-time barista?' },
            options: ['5 năm', '8 năm', '10 năm'],
            correctIndex: 1,
            explanation: { vi: '"I’ve been a barista full-time for eight years."', en: 'For eight years.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'timeline-self-intro',
      title: { vi: 'Ghép mạch: Tự giới thiệu bằng cột mốc for & since', en: 'Putting It Together: Timeline Bio' },
      subtitle: { vi: 'Nơi ở (for) + Công việc (since) + Sở thích (for/since)', en: 'City + Work + Hobby duration' },
      goal: {
        vi: 'Nói trôi chảy đoạn giới thiệu bản thân 4 câu nêu rõ thời gian gắn bó với nơi ở, công việc và sở thích.',
        en: 'Deliver a 4-sentence personal bio highlighting how long you’ve lived, worked, and pursued a hobby.',
      },
      intro: {
        vi: 'Hãy ghép cả for và since vào một đoạn giới thiệu bản thân cực kỳ tự tin và chuyên nghiệp!',
        en: 'Combine for and since into a natural, confident personal introduction.',
      },
      vocab: [
        { en: 'originally from', ipa: '/əˈrɪdʒ.ən.əl.i frʌm/', vi: 'quê gốc ở', example: 'I’m originally from Can Tho.' },
      ],
      patterns: [
        {
          en: 'I’m originally from [Hue], but I’ve lived in [Saigon] for [six years]. I’ve worked in [marketing] since [2022].',
          vi: 'Quê mình ở [Huế], nhưng mình đã sống ở [Sài Gòn] được [6 năm]. Mình làm [marketing] từ [2022].',
        },
      ],
      pronunciation: [
        {
          sound: 'originally /əˈrɪdʒ.ən.əl.i/',
          tip: {
            vi: 'Nhấn âm 2 RI: ơ-RÍ-jờ-nờ-li.',
            en: 'Stress RIG in o-RIG-i-nal-ly.',
          },
          example: 'originally from · for six years · since 2022',
        },
      ],
      audioLines: [
        'Hi everyone, I’m Linh! I’m originally from Da Nang.',
        'I’ve lived in Ho Chi Minh City for four years now.',
        'I’ve worked as an accountant at a tech company since 2023.',
        'In my free time, I’ve practiced yoga for two years—it helps me stay calm!',
      ],
      missionSteps: [
        { vi: 'Nghe đoạn mẫu 4 câu và thu âm bản giới thiệu của chính bạn.', en: 'Listen to the 4-line bio and record your own.' },
      ],
      voicePromptEn: 'I’m originally from Da Nang, but I’ve lived here for four years and worked since 2023.',
      voicePromptVi: 'Mình quê ở Đà Nẵng, nhưng đã sống ở đây được 4 năm và đi làm từ năm 2023.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill – Phản xạ for vs. since!', en: 'Day 6: Speed Drill – For vs. Since!' },
    },
    {
      dayNumber: 6,
      slug: 'week52-speed-drill',
      title: { vi: 'Speed Drill: Khoảng thời gian (for / since)', en: 'Speed Drill: For, Since & How Long' },
      subtitle: { vi: '4 câu phản xạ nhanh về thời gian gắn bó', en: '4 rapid-fire duration prompts' },
      goal: {
        vi: 'Chọn đúng for hoặc since và trả lời câu hỏi How long trong 4–5 giây.',
        en: 'Pick for or since accurately and answer How long questions in 4–5 seconds.',
      },
      intro: {
        vi: 'Mẹo nhanh: thấy con số khoảng thời gian (3 years, 2 months) → FOR; thấy mốc bắt đầu (2021, Monday, college) → SINCE!',
        en: 'Quick cue: length of time → FOR; starting point → SINCE!',
      },
      vocab: [
        { en: 'since January', ipa: '/sɪns ˈdʒæn.ju.er.i/', vi: 'từ tháng Một', example: 'I’ve taken this class since January.' },
      ],
      patterns: [
        {
          en: 'I’ve [done it] for [two years] / since [2023].',
          vi: 'Mình đã [làm việc đó] được [2 năm] / từ năm [2023].',
        },
      ],
      pronunciation: [
        {
          sound: 'January /ˈdʒæn.ju.er.i/',
          tip: {
            vi: 'Nhấn âm đầu JÆ: JÆ-niu-e-ri.',
            en: 'Stress JAN in JAN-u-ar-y.',
          },
          example: 'since January · for two years',
        },
      ],
      audioLines: [
        'How long have you studied English? For about a year!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 4 lượt Speed Drill.', en: 'Complete all 4 Speed Drill prompts.' },
      ],
      voicePromptEn: 'I’ve known my best friend for ten years, and I’ve studied English since January.',
      voicePromptVi: 'Mình quen bạn thân được 10 năm và học tiếng Anh từ tháng Một.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai trò chuyện làm quen & hỏi thăm thời gian gắn bó!', en: 'Day 7: Role-play catching up with a friend!' },
      speedDrill: [
        { id: 'w52-sd1', promptEn: 'How long have you lived in your current home?', promptVi: 'Bạn sống ở nhà hiện tại bao lâu rồi?', sampleAnswerEn: 'I’ve lived here for three years.', sampleAnswerVi: 'Mình sống ở đây được ba năm rồi.', targetSeconds: 4 },
        { id: 'w52-sd2', promptEn: 'How long have you studied English? (Use "since")', promptVi: 'Bạn học tiếng Anh bao lâu rồi? (Dùng "since")', sampleAnswerEn: 'I’ve studied English since last year.', sampleAnswerVi: 'Mình học tiếng Anh từ năm ngoái.', targetSeconds: 4 },
        { id: 'w52-sd3', promptEn: 'How long have you known your best friend?', promptVi: 'Bạn quen bạn thân bao lâu rồi?', sampleAnswerEn: 'We’ve known each other since high school.', sampleAnswerVi: 'Tụi mình quen nhau từ hồi cấp 3.', targetSeconds: 5 },
        { id: 'w52-sd4', promptEn: 'Ask a new coworker how long they have worked here.', promptVi: 'Hỏi đồng nghiệp mới xem họ làm ở đây bao lâu rồi.', sampleAnswerEn: 'How long have you worked here?', sampleAnswerVi: 'Bạn làm việc ở đây bao lâu rồi?', targetSeconds: 4 },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week52-roleplay',
      title: { vi: 'Nhập vai: Trò chuyện làm quen tại sự kiện', en: 'Role-Play: Getting to Know Someone' },
      subtitle: { vi: 'Hội thoại 4 lượt với đồng nghiệp mới Chloe', en: '4-turn networking chat with Chloe' },
      goal: {
        vi: 'Hỏi và trả lời tự nhiên về thời gian sống, làm việc và theo đuổi sở thích bằng for / since / How long.',
        en: 'Ask and answer duration questions naturally using for, since, and How long.',
      },
      intro: {
        vi: 'Bạn gặp Chloe tại một buổi giao lưu cuối tuần. Hãy hỏi thăm xem cô ấy sống ở đây bao lâu và chia sẻ về bạn nhé!',
        en: 'You meet Chloe at a weekend meetup. Ask how long she’s been in town and share your own timeline!',
      },
      vocab: [
        { en: 'time flies', ipa: '/taɪm flaɪz/', vi: 'thời gian trôi nhanh thật', example: 'Five years already? Time flies!' },
      ],
      patterns: [
        {
          en: 'How long have you [lived here]? — I’ve [lived here] for [four years] / since [2022].',
          vi: 'Bạn [sống ở đây] bao lâu rồi? — Mình [sống ở đây] được [4 năm] / từ năm [2022].',
        },
      ],
      pronunciation: [
        {
          sound: 'time flies',
          tip: {
            vi: 'FLIES kết thúc bằng âm /z/: "tai-mờ fờ-lai-z".',
            en: 'End FLIES with a voiced /z/.',
          },
          example: 'time flies · How long have you · since 2022',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hi! Are you new to this city? How long have you lived here?' },
        { speaker: 'B', text: 'I’ve lived here for three years, since 2023!' },
        { speaker: 'A', text: 'Nice! And how long have you worked in your current job?' },
        { speaker: 'B', text: 'I’ve worked there for two years. Time flies!' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 4 lượt nhập vai cùng Chloe và tự chấm điểm.', en: 'Finish the 4-turn role-play with Chloe and self-rate.' },
      ],
      voicePromptEn: 'I’ve lived here for three years, and I’ve worked at my company since 2023!',
      voicePromptVi: 'Mình sống ở đây được 3 năm và làm ở công ty hiện tại từ năm 2023!',
      nextDayTeaser: { vi: 'Tuần 53: Sự cố nhỏ & Cách xử lý (Small Mishaps)!', en: 'Week 53: Small Mishaps & Problem Solving!' },
      rolePlay: {
        scenario: { vi: 'Làm quen với đồng nghiệp mới Chloe tại buổi giao lưu.', en: 'Chatting with new coworker Chloe at a casual meetup.' },
        partnerName: 'Chloe',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Hi! I’m Chloe. How long have you lived in this city?', vi: 'Chào bạn! Mình là Chloe. Bạn sống ở thành phố này bao lâu rồi?' },
          { speaker: 'learner', en: 'Nice to meet you! I’ve lived here for four years, since 2022.', vi: 'Rất vui được gặp bạn! Mình sống ở đây được 4 năm rồi, từ năm 2022.' },
          { speaker: 'partner', en: 'Oh cool! How long have you been at this company?', vi: 'Ồ thích thế! Bạn làm ở công ty này bao lâu rồi?' },
          { speaker: 'learner', en: 'I’ve worked here for two years. How about you? Have you been here long?', vi: 'Mình làm ở đây được 2 năm rồi. Còn bạn thì sao? Bạn tới đây lâu chưa?' },
        ],
      },
      rubricCriteria: [
        { id: 'w52-c1', label: { vi: 'Phân biệt chính xác for (khoảng) và since (mốc)', en: 'Used for and since accurately' }, description: { vi: 'Không nhầm lẫn giữa số năm/tháng và mốc năm/sự kiện.', en: 'Matched durations with for and start points with since.' }, maxPoints: 5 },
        { id: 'w52-c2', label: { vi: 'Đặt câu hỏi How long have you…? đúng ngữ pháp', en: 'Asked How long have you…? naturally' }, description: { vi: 'Dùng đúng cấu trúc Present Perfect khi hỏi thời gian.', en: 'Used Present Perfect in duration questions.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_53 = buildWeekLessons({
  weekNumber: 53,
  level: 'Level A1→A2',
  weekTitleVi: 'Sự cố nhỏ & Cách xử lý',
  weekTitleEn: 'Small Mishaps & Problem Solving',
  days: [
    {
      dayNumber: 1,
      slug: 'everyday-mishaps-vocab',
      title: { vi: 'Báo sự cố đời thường (dead battery, flat tire, locked out)', en: 'Naming Everyday Mishaps' },
      subtitle: { vi: 'dead battery, flat tire, locked out, left behind, broken', en: 'Explain small daily emergencies clearly' },
      goal: {
        vi: 'Gọi tên 5 sự cố nhỏ hay gặp nhất và nhờ giúp đỡ ngắn gọn.',
        en: 'Name 5 common everyday mishaps and ask for quick help.',
      },
      intro: {
        vi: 'Hết pin điện thoại, thủng lốp xe, hay khóa trái cửa ngoài nhà—ai cũng từng gặp! Hôm nay bạn học cách diễn đạt ngắn gọn, rõ ràng để xử lý ngay.',
        en: 'Dead phone, flat tire, locked out—it happens to everyone! Learn clear phrases to explain the problem fast.',
      },
      vocab: [
        { en: 'dead battery', ipa: '/ded ˈbæt̬.ɚ.i/', vi: 'hết sạch pin', example: 'My phone has a dead battery.' },
        { en: 'flat tire', ipa: '/flæt ˈtaɪr/', vi: 'xẹp lốp / thủng lốp', example: 'I got a flat tire on the way here.' },
        { en: 'locked out', ipa: '/lɑːkt aʊt/', vi: 'bị khóa ở ngoài (quên chìa)', example: 'I’m locked out of my apartment!' },
        { en: 'left behind', ipa: '/left bɪˈhaɪnd/', vi: 'để quên lại', example: 'I left my charger behind at the office.' },
        { en: 'charger', ipa: '/ˈtʃɑːr.dʒɚ/', vi: 'cục sạc', example: 'Could I borrow your charger?' },
      ],
      patterns: [
        {
          en: 'I think I [got a flat tire]. Could you help me [find a repair shop]?',
          vi: 'Hình như mình [bị thủng lốp] rồi. Bạn giúp mình [tìm tiệm sửa xe] được không?',
        },
        {
          en: 'My phone is [dead] and I [left my charger behind].',
          vi: 'Điện thoại mình [sập nguồn] rồi mà mình lại [để quên sạc].',
        },
      ],
      pronunciation: [
        {
          sound: 'battery /ˈbæt̬.ɚ.i/ · tire /ˈtaɪr/',
          tip: {
            vi: 'BATTERY đọc 3 âm tiết: BÆ-đờ-ri. TIRE có âm /aɪɚ/: "tai-ơ".',
            en: 'Say BAT-ter-y in 3 syllables and glide smoothly through TIRE.',
          },
          example: 'dead battery · flat tire · locked out',
        },
      ],
      audioLines: [
        'Oh no, my phone has a dead battery!',
        'I left my charger behind at home this morning.',
        'Excuse me, could I borrow a charger for ten minutes?',
        'Also, I think my bike has a flat tire—is there a repair shop nearby?',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và trả lời câu hỏi kiểm tra.', en: 'Listen to the 4 lines and complete the quiz.' },
        { vi: 'Thu âm 2 câu báo sự cố và xin giúp đỡ.', en: 'Record 2 sentences reporting a mishap and asking for help.' },
      ],
      voicePromptEn: 'My phone has a dead battery, and I left my charger behind. Could I borrow yours?',
      voicePromptVi: 'Điện thoại mình hết sạch pin mà mình để quên sạc rồi. Cho mình mượn sạc của bạn được không?',
      nextDayTeaser: { vi: 'Ngày 2: Nghe sâu – Gọi hỗ trợ khi bị khóa cửa hoặc hỏng đồ!', en: 'Day 2: Deep Listening – Calling for help!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn sự cố đúng.', en: 'Listen and choose the correct mishap.' },
        items: [
          {
            id: 'w53d1-q1',
            question: { vi: 'Người nói để quên thứ gì ở nhà sáng nay?', en: 'What did the speaker leave behind at home?' },
            options: ['Chìa khóa nhà', 'Cục sạc điện thoại', 'Ví tiền'],
            correctIndex: 1,
            explanation: { vi: '"I left my charger behind at home this morning."', en: 'Their charger.' },
          },
        ],
      },
    },
    {
      dayNumber: 2,
      slug: 'calling-for-help-listening',
      title: { vi: 'Nghe sâu: Gọi hỗ trợ & Mô tả vấn đề', en: 'Deep Listening: Asking for Help in a Mishap' },
      subtitle: { vi: 'doesn’t work, leak, maintenance, right away', en: 'Understand repair and support conversations' },
      goal: {
        vi: 'Nghe hiểu thông tin chi tiết khi báo hỏng hóc và hẹn giờ sửa chữa.',
        en: 'Catch problem details and repair times in a help-desk or landlord call.',
      },
      intro: {
        vi: 'Khi điều hòa không chạy, vòi nước bị rò, hoặc thẻ từ không mở được cửa—bạn cần mô tả ngắn gọn "X doesn’t work" và nghe xem bao lâu có người xử lý.',
        en: 'When something breaks, state it clearly ("The AC isn’t working") and catch when help will arrive.',
      },
      vocab: [
        { en: 'doesn’t work', ipa: '/ˈdʌz.ənt wɝːk/', vi: 'không hoạt động / bị hỏng', example: 'The Wi-Fi doesn’t work.' },
        { en: 'leak', ipa: '/liːk/', vi: 'bị rò rỉ (nước)', example: 'There’s a water leak under the sink.' },
        { en: 'maintenance', ipa: '/ˈmeɪn.tən.əns/', vi: 'bộ phận bảo trì', example: 'I’ll send maintenance up right away.' },
        { en: 'right away', ipa: '/ˌraɪt əˈweɪ/', vi: 'ngay lập tức', example: 'We’ll fix it right away.' },
      ],
      patterns: [
        {
          en: 'Excuse me, [the air conditioner] isn’t working properly. Could someone [check it]?',
          vi: 'Xin lỗi, [máy lạnh] đang không chạy bình thường. Có ai [kiểm tra giúp] được không?',
        },
      ],
      pronunciation: [
        {
          sound: 'maintenance /ˈmeɪn.tən.əns/ · leak /liːk/',
          tip: {
            vi: 'MAINTENANCE nhấn âm đầu MÂN: MÂN-tờ-nần-s. LEAK đọc /iː/ dài ("liik").',
            en: 'Stress MAIN in MAIN-te-nance; hold the long /iː/ in LEAK.',
          },
          example: 'doesn’t work · water leak · maintenance · right away',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Building management, how can I help you?' },
        { speaker: 'B', text: 'Hi, this is Minh in Room 402. There’s a small leak under my kitchen sink.' },
        { speaker: 'A', text: 'Thanks for letting us know. Is it leaking a lot?' },
        { speaker: 'B', text: 'Just a slow drip, but I put a bucket under it. Can maintenance come today?' },
        { speaker: 'A', text: 'Yes, our technician will be there at 2 p.m. right away.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu hỏi.', en: 'Listen and answer the 2 questions.' },
      ],
      voicePromptEn: 'Hi, there’s a small leak under the sink. Can maintenance check it today?',
      voicePromptVi: 'Chào bạn, dưới bồn rửa có chỗ bị rò nước nhẹ. Bảo trì kiểm tra hôm nay được không?',
      nextDayTeaser: { vi: 'Ngày 3: Xin lỗi & Đề xuất giải pháp (Let me fix that!)', en: 'Day 3: Apologizing & Offering Solutions!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w53d2-q1',
            question: { vi: 'Sự cố ở phòng 402 là gì?', en: 'What is the problem in Room 402?' },
            options: ['Điều hòa hỏng', 'Bồn rửa bếp bị rò nước nhẹ', 'Mất chìa khóa phòng'],
            correctIndex: 1,
            explanation: { vi: '"There’s a small leak under my kitchen sink."', en: 'A small leak under the kitchen sink.' },
          },
          {
            id: 'w53d2-q2',
            question: { vi: 'Kỹ thuật viên sẽ đến lúc mấy giờ?', en: 'What time will the technician arrive?' },
            options: ['1 giờ chiều', '2 giờ chiều', '4 giờ chiều'],
            correctIndex: 1,
            explanation: { vi: '"our technician will be there at 2 p.m."', en: 'At 2 p.m.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'offering-solutions-phrases',
      title: { vi: 'Đề xuất cách xử lý (How about…? / Let’s…)', en: 'Offering Practical Solutions' },
      subtitle: { vi: 'How about…?, I can lend you, replace, figure it out', en: 'Stay calm and suggest quick fixes' },
      goal: {
        vi: 'Dùng các mẫu câu đề xuất giải pháp tích cực khi bản thân hoặc người khác gặp sự cố.',
        en: 'Suggest practical solutions calmly when a problem happens.',
      },
      intro: {
        vi: 'Gặp sự cố không đáng sợ bằng việc không biết nói gì tiếp theo! Hãy dùng "How about + V-ing?" hoặc "I can…" để đưa ra phương án xử lý.',
        en: 'Turn mishaps into teamwork with calm solution phrases like "How about…?" and "We can figure it out."',
      },
      vocab: [
        { en: 'figure it out', ipa: '/ˈfɪɡ.jɚ ɪt aʊt/', vi: 'tìm ra cách giải quyết', example: 'Don’t panic, we’ll figure it out.' },
        { en: 'lend', ipa: '/lend/', vi: 'cho mượn', example: 'I can lend you my power bank.' },
        { en: 'power bank', ipa: '/ˈpaʊ.ɚ bæŋk/', vi: 'sạc dự phòng', example: 'Luckily, I brought a power bank.' },
        { en: 'replace', ipa: '/rɪˈpleɪs/', vi: 'đổi cái mới / thay thế', example: 'The café replaced my spilled drink.' },
      ],
      patterns: [
        {
          en: 'Don’t worry, we’ll [figure it out]. How about [using my power bank]?',
          vi: 'Đừng lo, tụi mình sẽ [xử lý được thôi]. Hay là [dùng tạm sạc dự phòng của mình] nhé?',
        },
      ],
      pronunciation: [
        {
          sound: 'figure it out · replace /rɪˈpleɪs/',
          tip: {
            vi: 'Nối cụm FIGURE IT OUT: "fi-gơ-rịt-ao-t". REPLACE nhấn âm 2 PLÂY.',
            en: 'Link "fig-ure-it-out" smoothly; stress PLACE in re-PLACE.',
          },
          example: 'figure it out · power bank · replace',
        },
      ],
      audioLines: [
        'Uh-oh, my laptop won’t turn on before the meeting!',
        'Don’t worry, we’ll figure it out.',
        'How about using my tablet to show your slides?',
        'That’s a lifesaver! Thank you so much.',
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu hỏi.', en: 'Listen and answer the 2 questions.' },
        { vi: 'Đọc to câu đề xuất giải pháp.', en: 'Read aloud the solution offer.' },
      ],
      voicePromptEn: 'Don’t worry, we’ll figure it out! How about using my power bank for now?',
      voicePromptVi: 'Đừng lo, mình sẽ xử lý được thôi! Hay là dùng tạm sạc dự phòng của mình nhé?',
      nextDayTeaser: { vi: 'Ngày 4: Nghe sâu – Đổi trả hoặc báo nhầm đơn hàng!', en: 'Day 4: Deep Listening – Wrong order & quick exchange!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn giải pháp được đưa ra.', en: 'Listen and pick the suggested solution.' },
        items: [
          {
            id: 'w53d3-q1',
            question: { vi: 'Sự cố là gì?', en: 'What is the problem?' },
            options: ['Máy chiếu bị mờ', 'Laptop không bật lên được', 'Quên file bài thuyết trình'],
            correctIndex: 1,
            explanation: { vi: '"my laptop won’t turn on before the meeting!"', en: 'The laptop won’t turn on.' },
          },
          {
            id: 'w53d3-q2',
            question: { vi: 'Giải pháp là gì?', en: 'What is the solution?' },
            options: ['Dời buổi họp sang ngày mai', 'Dùng tạm máy tính bảng để chiếu slide', 'In slide ra giấy'],
            correctIndex: 1,
            explanation: { vi: '"How about using my tablet to show your slides?"', en: 'Using a tablet to show the slides.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'wrong-order-refund-listening',
      title: { vi: 'Nghe sâu: Giao nhầm đơn & Xin đổi lại lịch sự', en: 'Deep Listening: Fixing a Wrong Order' },
      subtitle: { vi: 'wrong order, receipt, swap, no extra charge', en: 'Handle service mistakes politely and clearly' },
      goal: {
        vi: 'Nghe hiểu cách xử lý khi quán/cửa hàng giao nhầm món hoặc sai đơn.',
        en: 'Understand polite exchanges when fixing a wrong order or service mistake.',
      },
      intro: {
        vi: 'Khi nhận nhầm món hoặc đồ bị lỗi, giọng điệu lịch sự + câu nói rõ ràng ("I ordered X, but I got Y") luôn giúp bạn được hỗ trợ nhanh nhất.',
        en: 'Stay polite and specific ("I ordered X, but I got Y") to get mistakes fixed fast.',
      },
      vocab: [
        { en: 'wrong order', ipa: '/rɔːŋ ˈɔːr.dɚ/', vi: 'nhầm đơn hàng', example: 'Sorry, I think I got the wrong order.' },
        { en: 'receipt', ipa: '/rɪˈsiːt/', vi: 'hóa đơn', example: 'Here is my receipt.' },
        { en: 'no extra charge', ipa: '/noʊ ˈek.strə tʃɑːrdʒ/', vi: 'không tính thêm phí', example: 'We’ll remake it at no extra charge.' },
      ],
      patterns: [
        {
          en: 'Excuse me, I ordered [an iced latte], but I received [hot tea]. Could I swap it?',
          vi: 'Xin lỗi, mình gọi [latte đá] nhưng lại nhận được [trà nóng]. Mình đổi lại được không?',
        },
      ],
      pronunciation: [
        {
          sound: 'receipt /rɪˈsiːt/ · wrong /rɔːŋ/',
          tip: {
            vi: 'RECEIPT có chữ p câm: đọc là "rì-XÍT" (nhấn âm 2). WRONG có âm w câm.',
            en: 'Keep the p silent in re-CEIPT (/rɪˈsiːt/) and the w silent in WRONG.',
          },
          example: 'wrong order · receipt · no extra charge',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Excuse me, I think there’s a mix-up with my order.' },
        { speaker: 'B', text: 'Oh, I’m so sorry! Let me check your receipt.' },
        { speaker: 'A', text: 'I ordered chicken noodles without chili, but this one is super spicy.' },
        { speaker: 'B', text: 'My apologies! We’ll make a fresh bowl for you right away at no extra charge.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu hỏi.', en: 'Listen and answer the 2 questions.' },
      ],
      voicePromptEn: 'Excuse me, I ordered chicken noodles without chili, but this one is spicy. Could I swap it?',
      voicePromptVi: 'Xin lỗi, mình gọi mì gà không ớt nhưng tô này cay quá. Cho mình đổi lại được không?',
      nextDayTeaser: { vi: 'Ngày 5: Kể lại một sự cố nhỏ và cách bạn xử lý thành công!', en: 'Day 5: Tell how you solved a small mishap!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w53d4-q1',
            question: { vi: 'Đơn hàng bị nhầm chỗ nào?', en: 'What was wrong with the order?' },
            options: ['Thiếu đồ uống', 'Khách gọi không ớt nhưng món lại rất cay', 'Tính sai tiền'],
            correctIndex: 1,
            explanation: { vi: '"I ordered chicken noodles without chili, but this one is super spicy."', en: 'Ordered without chili, got a spicy bowl.' },
          },
          {
            id: 'w53d4-q2',
            question: { vi: 'Nhân viên xử lý thế nào?', en: 'How did the staff solve it?' },
            options: ['Hoàn tiền 50%', 'Làm lại tô mới ngay và không tính thêm phí', 'Đề nghị khách ăn tạm'],
            correctIndex: 1,
            explanation: { vi: '"We’ll make a fresh bowl for you right away at no extra charge."', en: 'Made a fresh bowl at no extra charge.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'problem-solving-narrative',
      title: { vi: 'Ghép mạch: Kể lại một sự cố nhỏ & cách giải quyết', en: 'Putting It Together: Mishap & Solution' },
      subtitle: { vi: 'Sự cố (what happened) + Xử lý (how we fixed it)', en: 'Problem + Action + Calm Result' },
      goal: {
        vi: 'Kể liền mạch 4 câu về một sự cố nhỏ và cách bạn xử lý ổn thỏa.',
        en: 'Tell a 4-sentence story about a small mishap and how you resolved it.',
      },
      intro: {
        vi: 'Ghép kỹ năng kể chuyện quá khứ với từ vựng xử lý sự cố để kể lại một tình huống "suýt thì toang nhưng vẫn ổn"!',
        en: 'Combine storytelling and problem-solving vocabulary to share a small mishap you handled well.',
      },
      vocab: [
        { en: 'spare key', ipa: '/sper kiː/', vi: 'chìa khóa dự phòng', example: 'My roommate had a spare key.' },
        { en: 'sorted out', ipa: '/ˈsɔːr.tɪd aʊt/', vi: 'đã giải quyết ổn thỏa', example: 'Everything was sorted out in 20 minutes.' },
      ],
      patterns: [
        {
          en: 'Yesterday I [locked myself out], so I [called my roommate]. Luckily, he had [a spare key], and we sorted it out!',
          vi: 'Hôm qua mình [bị khóa trái cửa ngoài], nên mình [gọi bạn cùng phòng]. May mà bạn ấy có [chìa dự phòng] nên ổn thỏa hết!',
        },
      ],
      pronunciation: [
        {
          sound: 'spare key · sorted out',
          tip: {
            vi: 'Nối SORTED + OUT thành "so-tịt-đao-t".',
            en: 'Link SORT-ed into OUT smoothly.',
          },
          example: 'spare key · sorted out · right away',
        },
      ],
      audioLines: [
        'Yesterday evening, I locked myself out of my apartment.',
        'I left my keys on the kitchen table, and my phone only had 5% battery!',
        'Luckily, I remembered my neighbor had a spare key.',
        'Everything was sorted out in ten minutes, and I learned my lesson!',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và thu âm lại câu chuyện sự cố của bạn.', en: 'Listen and record your own mishap-and-fix story.' },
      ],
      voicePromptEn: 'I locked myself out yesterday, but my neighbor had a spare key, so we sorted it out!',
      voicePromptVi: 'Hôm qua mình bị khóa ở ngoài, may hàng xóm có chìa dự phòng nên xử lý xong xuôi!',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill – Phản xạ báo sự cố trong 5 giây!', en: 'Day 6: Speed Drill – Handling mishaps fast!' },
    },
    {
      dayNumber: 6,
      slug: 'week53-speed-drill',
      title: { vi: 'Speed Drill: Xử lý sự cố nhỏ', en: 'Speed Drill: Small Mishaps' },
      subtitle: { vi: '4 tình huống phản xạ báo lỗi & nhờ hỗ trợ', en: '4 rapid problem-solving prompts' },
      goal: {
        vi: 'Phản xạ nói rõ sự cố và đề xuất giải pháp trong 4–5 giây.',
        en: 'State a mishap clearly and propose a fix in 4–5 seconds.',
      },
      intro: {
        vi: 'Giữ bình tĩnh và nói thật rõ vấn đề của bạn trong mỗi tình huống nhé!',
        en: 'Stay calm and state each problem clearly!',
      },
      vocab: [
        { en: 'broken screen', ipa: '/ˈbroʊ.kən skriːn/', vi: 'vỡ màn hình', example: 'My phone has a broken screen.' },
      ],
      patterns: [
        {
          en: 'Excuse me, [the Wi-Fi doesn’t work]. Could you [help me check it]?',
          vi: 'Xin lỗi, [Wi-Fi không vào được]. Bạn [kiểm tra giúp mình] được không?',
        },
      ],
      pronunciation: [
        {
          sound: 'broken screen',
          tip: {
            vi: 'SCREEN bắt đầu bằng cụm 3 phụ âm /skr/: "s-kờ-riin".',
            en: 'Keep the /skr/ cluster crisp in SCREEN.',
          },
          example: 'broken screen · dead battery',
        },
      ],
      audioLines: [
        'My phone has a dead battery. Could I borrow your charger?',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 4 lượt Speed Drill.', en: 'Finish all 4 Speed Drill prompts.' },
      ],
      voicePromptEn: 'Excuse me, the Wi-Fi doesn’t work. Could you help me check it?',
      voicePromptVi: 'Xin lỗi, Wi-Fi không hoạt động. Bạn kiểm tra giúp mình được không?',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai xử lý sự cố với lễ tân / quản lý!', en: 'Day 7: Role-play solving a small mishap!' },
      speedDrill: [
        { id: 'w53-sd1', promptEn: 'Your phone battery is at 1%. Ask a coworker for help.', promptVi: 'Điện thoại sắp sập nguồn. Nhờ đồng nghiệp giúp.', sampleAnswerEn: 'My phone has a dead battery. Could I borrow your charger?', sampleAnswerVi: 'Máy mình hết pin rồi. Cho mình mượn sạc được không?', targetSeconds: 5 },
        { id: 'w53-sd2', promptEn: 'The coffee shop gave you hot coffee instead of iced coffee.', promptVi: 'Quán đưa nhầm cà phê nóng thay vì cà phê đá.', sampleAnswerEn: 'Excuse me, I ordered iced coffee, not hot. Could I swap it?', sampleAnswerVi: 'Xin lỗi, mình gọi cà phê đá chứ không phải nóng. Đổi giúp mình nhé?', targetSeconds: 5 },
        { id: 'w53-sd3', promptEn: 'Report that the air conditioner in your room doesn’t work.', promptVi: 'Báo máy lạnh trong phòng không chạy.', sampleAnswerEn: 'Hi, the air conditioner in my room doesn’t work.', sampleAnswerVi: 'Chào bạn, máy lạnh phòng mình không hoạt động.', targetSeconds: 4 },
        { id: 'w53-sd4', promptEn: 'Reassure a stressed friend whose laptop froze.', promptVi: 'Trấn an bạn khi laptop của họ bị đơ.', sampleAnswerEn: 'Don’t worry, we’ll figure it out!', sampleAnswerVi: 'Đừng lo, tụi mình sẽ xử lý được thôi!', targetSeconds: 4 },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week53-roleplay',
      title: { vi: 'Nhập vai: Báo sự cố & Tìm cách xử lý', en: 'Role-Play: Solving a Small Mishap' },
      subtitle: { vi: 'Hội thoại 4 lượt cùng nhân viên hỗ trợ Ben', en: '4-turn problem-solving chat with Ben' },
      goal: {
        vi: 'Trình bày rõ ràng sự cố, lịch sự yêu cầu hỗ trợ và xác nhận phương án xử lý.',
        en: 'Explain a mishap clearly, ask for help politely, and confirm the solution.',
      },
      intro: {
        vi: 'Bạn đang ở văn phòng chung (coworking space) thì gặp sự cố: Wi-Fi không vào được và bạn để quên sạc. Hãy trao đổi với nhân viên Ben nhé!',
        en: 'You’re at a coworking space—the Wi-Fi isn’t working and your laptop is low on battery. Talk to staff member Ben!',
      },
      vocab: [
        { en: 'appreciate it', ipa: '/əˈpriː.ʃi.eɪt ɪt/', vi: 'rất cảm kích / cảm ơn nhiều', example: 'Thanks, I really appreciate it!' },
      ],
      patterns: [
        {
          en: 'Hi Ben, [the Wi-Fi doesn’t work] and I [left my charger behind]. Could you help?',
          vi: 'Chào Ben, [Wi-Fi không vào được] mà mình lại [để quên sạc]. Bạn giúp mình nhé?',
        },
      ],
      pronunciation: [
        {
          sound: 'appreciate /əˈpriː.ʃi.eɪt/',
          tip: {
            vi: 'Nhấn âm 2 PRI: ơ-PRI-shi-ây-t.',
            en: 'Stress PRE in ap-PRE-ci-ate.',
          },
          example: 'appreciate it · doesn’t work · figure it out',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hi there! How can I help you today?' },
        { speaker: 'B', text: 'Hi Ben, the Wi-Fi on the second floor doesn’t work, and I left my charger behind.' },
        { speaker: 'A', text: 'No problem! You can use our guest network, and I can lend you a spare charger.' },
        { speaker: 'B', text: 'That’s a huge help—I really appreciate it!' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 4 lượt nhập vai cùng Ben và tự chấm điểm.', en: 'Finish the 4-turn role-play with Ben and self-rate.' },
      ],
      voicePromptEn: 'Hi Ben, the Wi-Fi doesn’t work and I left my charger behind. Could you help?',
      voicePromptVi: 'Chào Ben, Wi-Fi không vào được mà mình để quên cục sạc rồi. Bạn giúp mình nhé?',
      nextDayTeaser: { vi: 'Tuần 54: Đặt phòng khách sạn & Check-in!', en: 'Week 54: Hotel Check-In & Stays!' },
      rolePlay: {
        scenario: { vi: 'Nhờ nhân viên Ben ở coworking space xử lý sự cố Wi-Fi và mượn sạc.', en: 'Asking coworking staff member Ben to help with broken Wi-Fi and a forgotten charger.' },
        partnerName: 'Ben',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Hi! Welcome to the coworking space. Everything okay?', vi: 'Chào bạn! Chào mừng đến coworking space. Mọi thứ ổn cả chứ?' },
          { speaker: 'learner', en: 'Hi Ben, actually the Wi-Fi in this room doesn’t work, and my phone has a dead battery.', vi: 'Chào Ben, thật ra Wi-Fi phòng này không chạy, còn điện thoại mình thì hết sạch pin.' },
          { speaker: 'partner', en: 'Oh, sorry about that! Let me reset the router, and I can lend you a power bank.', vi: 'Ồ xin lỗi bạn! Để mình khởi động lại bộ phát và cho bạn mượn sạc dự phòng nhé.' },
          { speaker: 'learner', en: 'Thank you so much! I really appreciate it.', vi: 'Cảm ơn bạn nhiều lắm! Mình rất cảm kích.' },
        ],
      },
      rubricCriteria: [
        { id: 'w53-c1', label: { vi: 'Mô tả rõ ràng sự cố gặp phải', en: 'Described the mishap clearly' }, description: { vi: 'Nêu đúng vấn đề (doesn’t work / dead battery / left behind).', en: 'Named the exact issue clearly.' }, maxPoints: 5 },
        { id: 'w53-c2', label: { vi: 'Giao tiếp lịch sự, bình tĩnh và cảm ơn đúng lúc', en: 'Stayed polite and confirmed the solution' }, description: { vi: 'Hỏi nhờ hỗ trợ lịch sự và phản hồi tự nhiên.', en: 'Asked politely and responded warmly.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_54 = buildWeekLessons({
  weekNumber: 54,
  level: 'Level A1→A2',
  weekTitleVi: 'Đặt phòng khách sạn & Check-in',
  weekTitleEn: 'Hotel Check-In & Stays',
  days: [
    {
      dayNumber: 1,
      slug: 'hotel-checkin-basics',
      title: { vi: 'Làm thủ tục nhận phòng (Check-in & Reservation)', en: 'Hotel Check-In Essentials' },
      subtitle: { vi: 'reservation, check in, ID / passport, key card, elevator', en: 'Check into a hotel smoothly in English' },
      goal: {
        vi: 'Tự tin báo tên đặt phòng, đưa giấy tờ tùy thân và hỏi thông tin cơ bản khi check-in.',
        en: 'Give your reservation name, show ID, and ask basic check-in questions.',
      },
      intro: {
        vi: 'Khi bước tới quầy lễ tân khách sạn nước ngoài, bạn chỉ cần 3 cụm từ cốt lõi là nhận phòng trơn tru từ đầu đến cuối!',
        en: 'At any hotel front desk, these core phrases get you checked in smoothly in under a minute.',
      },
      vocab: [
        { en: 'reservation', ipa: '/ˌrez.ɚˈveɪ.ʃən/', vi: 'đặt phòng trước', example: 'I have a reservation under Minh Tran.' },
        { en: 'key card', ipa: '/ˈkiː kɑːrd/', vi: 'thẻ từ mở phòng', example: 'Here is your key card for Room 508.' },
        { en: 'included', ipa: '/ɪnˈkluː.dɪd/', vi: 'đã bao gồm', example: 'Is breakfast included?' },
        { en: 'Wi-Fi password', ipa: '/ˈwaɪ.faɪ ˈpæs.wɝːd/', vi: 'mật khẩu Wi-Fi', example: 'What’s the Wi-Fi password, please?' },
      ],
      patterns: [
        {
          en: 'Hello, I’d like to check in. I have a reservation under [Nguyen].',
          vi: 'Xin chào, tôi muốn nhận phòng. Tôi có đặt phòng dưới tên [Nguyễn].',
        },
        {
          en: 'Is [breakfast] included, and what time is [check-out]?',
          vi: 'Có bao gồm [bữa sáng] không ạ, và mấy giờ [trả phòng]?',
        },
      ],
      pronunciation: [
        {
          sound: 'reservation /ˌrez.ɚˈveɪ.ʃən/ · included /ɪnˈkluː.dɪd/',
          tip: {
            vi: 'RESERVATION nhấn âm 3 VÂY: re-zơ-VÂY-shần. INCLUDED nhấn âm 2 CLU.',
            en: 'Stress VA in res-er-VA-tion and CLU in in-CLU-ded.',
          },
          example: 'reservation · key card · included',
        },
      ],
      audioLines: [
        'Good afternoon! I’d like to check in, please.',
        'I have a reservation under the name Linh Pham for two nights.',
        'Here is my passport. Is breakfast included with this room?',
        'Also, could you tell me the Wi-Fi password and check-out time?',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và trả lời câu hỏi kiểm tra.', en: 'Listen to the 4 lines and complete the quiz.' },
        { vi: 'Thu âm câu xin check-in dưới tên của bạn.', en: 'Record yourself checking in under your own name.' },
      ],
      voicePromptEn: 'Hello, I’d like to check in. I have a reservation under my name. Is breakfast included?',
      voicePromptVi: 'Xin chào, tôi muốn nhận phòng. Tôi có đặt phòng dưới tên mình. Có bao gồm bữa sáng không ạ?',
      nextDayTeaser: { vi: 'Ngày 2: Nghe sâu – Cuộc hội thoại check-in thực tế với lễ tân!', en: 'Day 2: Deep Listening – Full front-desk check-in!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn thông tin đúng.', en: 'Listen and choose the correct detail.' },
        items: [
          {
            id: 'w54d1-q1',
            question: { vi: 'Khách đặt phòng trong bao nhiêu đêm?', en: 'How many nights is the reservation for?' },
            options: ['1 đêm', '2 đêm', '3 đêm'],
            correctIndex: 1,
            explanation: { vi: '"I have a reservation under the name Linh Pham for two nights."', en: 'For two nights.' },
          },
        ],
      },
    },
    {
      dayNumber: 2,
      slug: 'front-desk-dialogue-listening',
      title: { vi: 'Nghe sâu: Nghe hướng dẫn của lễ tân khi nhận phòng', en: 'Deep Listening: Front-Desk Instructions' },
      subtitle: { vi: 'on the fifth floor, elevator, served from, check-out', en: 'Catch room numbers, breakfast hours, and check-out time' },
      goal: {
        vi: 'Nghe bắt chuẩn xác số phòng, tầng lầu, giờ ăn sáng và giờ trả phòng từ lễ tân.',
        en: 'Catch room number, floor, breakfast hours, and check-out time from the receptionist.',
      },
      intro: {
        vi: 'Lễ tân thường nói rất nhanh hàng loạt thông tin: số phòng, tầng mấy, thang máy ở đâu, mấy giờ ăn sáng. Hãy luyện tai bắt đúng 4 con số này!',
        en: 'Receptionists often share room number, floor, breakfast hours, and check-out time all at once. Train your ear to catch every detail!',
      },
      vocab: [
        { en: 'on the fifth floor', ipa: '/ɑːn ðə fɪfθ flɔːr/', vi: 'ở tầng 5', example: 'Your room is on the fifth floor.' },
        { en: 'elevator', ipa: '/ˈel.ə.veɪ.t̬ɚ/', vi: 'thang máy', example: 'The elevator is right around the corner.' },
        { en: 'served from', ipa: '/sɝːvd frʌm/', vi: 'được phục vụ từ (mấy giờ)', example: 'Breakfast is served from 6:30 to 10.' },
        { en: 'deposit', ipa: '/dɪˈpɑː.zɪt/', vi: 'tiền đặt cọc', example: 'We need a small refundable deposit.' },
      ],
      patterns: [
        {
          en: 'Your room is [504] on the [fifth floor]. Breakfast is served from [7 to 10 a.m.].',
          vi: 'Phòng của bạn là [504] ở [tầng 5]. Bữa sáng phục vụ từ [7 đến 10 giờ sáng].',
        },
      ],
      pronunciation: [
        {
          sound: 'fifth /fɪfθ/ · elevator /ˈel.ə.veɪ.t̬ɚ/',
          tip: {
            vi: 'ELEVATOR nhấn âm đầu E: E-lờ-vây-đờ. FIFTH kết thúc bằng /fθ/ nhẹ.',
            en: 'Stress EL in EL-e-va-tor.',
          },
          example: 'fifth floor · elevator · served from · deposit',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Welcome to Sunrise Hotel! You’re in Room 608 on the sixth floor.' },
        { speaker: 'B', text: 'Thank you. Where is the elevator?' },
        { speaker: 'A', text: 'Just to your left. Breakfast is served from 6:30 to 9:30 a.m. on the second floor.' },
        { speaker: 'B', text: 'Got it. And what time is check-out tomorrow?' },
        { speaker: 'A', text: 'Check-out is at 12 noon. Enjoy your stay!' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu hỏi thông tin.', en: 'Listen and answer the 2 detail questions.' },
      ],
      voicePromptEn: 'Got it, Room 608 on the sixth floor. What time is check-out tomorrow?',
      voicePromptVi: 'Rõ rồi ạ, phòng 608 ở tầng 6. Ngày mai mấy giờ trả phòng ạ?',
      nextDayTeaser: { vi: 'Ngày 3: Yêu cầu thêm tiện ích & Đổi phòng lịch sự!', en: 'Day 3: Room requests & polite upgrades!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn thông tin đúng.', en: 'Listen and choose the right details.' },
        items: [
          {
            id: 'w54d2-q1',
            question: { vi: 'Bữa sáng được phục vụ ở tầng mấy?', en: 'Which floor is breakfast served on?' },
            options: ['Tầng 1', 'Tầng 2', 'Tầng 6'],
            correctIndex: 1,
            explanation: { vi: '"Breakfast is served from 6:30 to 9:30 a.m. on the second floor."', en: 'On the second floor.' },
          },
          {
            id: 'w54d2-q2',
            question: { vi: 'Giờ trả phòng (check-out) là mấy giờ?', en: 'What time is check-out?' },
            options: ['11 giờ trưa', '12 giờ trưa', '1 giờ chiều'],
            correctIndex: 1,
            explanation: { vi: '"Check-out is at 12 noon."', en: 'At 12 noon.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'hotel-requests-and-preferences',
      title: { vi: 'Yêu cầu thêm đồ & Xin check-out muộn', en: 'Hotel Requests & Late Check-Out' },
      subtitle: { vi: 'extra towel, quiet room, late check-out, store luggage', en: 'Ask politely for extra items or special requests' },
      goal: {
        vi: 'Biết cách xin thêm khăn tắm, đổi phòng yên tĩnh, gửi hành lý hoặc xin trả phòng muộn.',
        en: 'Politely ask for extra towels, a quieter room, luggage storage, or late check-out.',
      },
      intro: {
        vi: 'Ở khách sạn, đừng ngại hỏi lịch sự bằng "Could I possibly…?" hoặc "Would it be possible to…?"—nghe vừa sang vừa dễ được đồng ý!',
        en: 'Polite hotel requests with "Could I have…?" or "Is it possible to…?" work wonders!',
      },
      vocab: [
        { en: 'extra towel', ipa: '/ˈek.strə ˈtaʊ.əl/', vi: 'thêm khăn tắm', example: 'Could we have two extra towels, please?' },
        { en: 'quiet room', ipa: '/ˈkwaɪ.ət ruːm/', vi: 'phòng yên tĩnh', example: 'I’d prefer a quiet room away from the street.' },
        { en: 'late check-out', ipa: '/leɪt ˈtʃek.aʊt/', vi: 'trả phòng muộn', example: 'Is late check-out available until 2 p.m.?' },
        { en: 'store my luggage', ipa: '/stɔːr maɪ ˈlʌɡ.ɪdʒ/', vi: 'gửi hành lý', example: 'Can I store my luggage here after check-out?' },
      ],
      patterns: [
        {
          en: 'Could I have [two extra towels] sent to [Room 608], please?',
          vi: 'Cho tôi xin thêm [hai chiếc khăn tắm] lên [phòng 608] được không ạ?',
        },
        {
          en: 'Would it be possible to [store my luggage] until [5 p.m.]?',
          vi: 'Tôi có thể [gửi hành lý] tới [5 giờ chiều] được không ạ?',
        },
      ],
      pronunciation: [
        {
          sound: 'towel /ˈtaʊ.əl/ · luggage /ˈlʌɡ.ɪdʒ/',
          tip: {
            vi: 'TOWEL đọc 2 nhịp nhẹ: "tao-ồ". LUGGAGE nhấn âm đầu LẮ: LẮ-gịt-j (không đếm số nhiều "luggages").',
            en: 'Say TOW-el in two beats; LUGGAGE is always uncountable.',
          },
          example: 'extra towel · quiet room · store my luggage',
        },
      ],
      audioLines: [
        'Excuse me, could I request a quiet room on a higher floor?',
        'Also, could you send one extra pillow and two towels to Room 608?',
        'Tomorrow my flight is at 8 p.m. Is late check-out available?',
        'If not, can I store my luggage at the front desk after noon?',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu yêu cầu và trả lời 2 câu hỏi.', en: 'Listen to the 4 requests and answer 2 questions.' },
        { vi: 'Đọc to 2 mẫu câu xin gửi hành lý và thêm khăn.', en: 'Read aloud the luggage and extra towel requests.' },
      ],
      voicePromptEn: 'Is late check-out available? If not, can I store my luggage until 5 p.m.?',
      voicePromptVi: 'Có thể trả phòng muộn không ạ? Nếu không, tôi gửi hành lý tới 5 giờ chiều được không?',
      nextDayTeaser: { vi: 'Ngày 4: Nghe sâu – Đặt phòng qua điện thoại hoặc báo sự cố phòng!', en: 'Day 4: Deep Listening – Booking & fixing room issues!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w54d3-q1',
            question: { vi: 'Khách muốn xin thêm những đồ gì lên phòng 608?', en: 'What extra items did the guest request for Room 608?' },
            options: ['1 gối và 2 khăn tắm', '2 gối và 1 chai nước', 'Bàn ủi và máy sấy'],
            correctIndex: 0,
            explanation: { vi: '"send one extra pillow and two towels to Room 608"', en: 'One extra pillow and two towels.' },
          },
          {
            id: 'w54d3-q2',
            question: { vi: 'Chuyến bay ngày mai của khách lúc mấy giờ?', en: 'What time is the guest’s flight tomorrow?' },
            options: ['12 giờ trưa', '5 giờ chiều', '8 giờ tối'],
            correctIndex: 2,
            explanation: { vi: '"Tomorrow my flight is at 8 p.m."', en: 'At 8 p.m.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'hotel-booking-and-issues',
      title: { vi: 'Nghe sâu: Đặt phòng & Xử lý trục trặc ở khách sạn', en: 'Deep Listening: Booking & Room Issues' },
      subtitle: { vi: 'double bed, sea view, noisy, switch rooms', en: 'Handle hotel preferences and room changes' },
      goal: {
        vi: 'Nghe hiểu yêu cầu loại phòng (giường đôi, view biển) và cách xin đổi phòng khi có trục trặc.',
        en: 'Understand room-type preferences and polite room-change requests.',
      },
      intro: {
        vi: 'Phòng hơi ồn hay điều hòa kêu to? Bạn hoàn toàn có thể gọi xuống lễ tân xin đổi phòng lịch sự!',
        en: 'Room too noisy or AC rattling? Ask politely to switch rooms!',
      },
      vocab: [
        { en: 'double bed', ipa: '/ˈdʌb.əl bed/', vi: 'giường đôi lớn', example: 'I booked a room with a double bed.' },
        { en: 'switch rooms', ipa: '/swɪtʃ ruːmz/', vi: 'đổi phòng', example: 'Could we switch rooms if possible?' },
        { en: 'noisy', ipa: '/ˈnɔɪ.zi/', vi: 'ồn ào', example: 'The street outside is a bit noisy.' },
      ],
      patterns: [
        {
          en: 'I’m sorry to bother you, but my room is [too noisy]. Is it possible to [switch rooms]?',
          vi: 'Xin lỗi đã làm phiền, nhưng phòng tôi hơi [ồn]. Tôi có thể [đổi phòng] được không?',
        },
      ],
      pronunciation: [
        {
          sound: 'noisy /ˈnɔɪ.zi/ · switch /swɪtʃ/',
          tip: {
            vi: 'NOISY có âm /z/ ở giữa: "noi-zi". SWITCH kết thúc bằng /tʃ/: "s-quít-ch".',
            en: 'Voice the /z/ in NOI-sy and finish SWITCH with /tʃ/.',
          },
          example: 'double bed · switch rooms · noisy',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Front desk speaking. How may I help you?' },
        { speaker: 'B', text: 'Hi, I’m in Room 201. The street outside is quite noisy, and I have an early flight.' },
        { speaker: 'A', text: 'I understand. Would you like to switch to a quieter room at the back?' },
        { speaker: 'B', text: 'Yes, please! Preferably with a double bed if you have one.' },
        { speaker: 'A', text: 'Certainly. I’ll bring the new key card for Room 412 right up.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu hỏi.', en: 'Listen and answer the 2 questions.' },
      ],
      voicePromptEn: 'Sorry to bother you, my room is quite noisy. Could I switch to a quieter room?',
      voicePromptVi: 'Xin lỗi làm phiền bạn, phòng mình hơi ồn. Mình đổi sang phòng yên tĩnh hơn được không?',
      nextDayTeaser: { vi: 'Ngày 5: Hoàn thiện hội thoại check-in & check-out trọn vẹn!', en: 'Day 5: Complete hotel stay dialogue!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w54d4-q1',
            question: { vi: 'Vì sao khách muốn đổi phòng 201?', en: 'Why did the guest want to leave Room 201?' },
            options: ['Phòng không có điều hòa', 'Đường bên ngoài khá ồn', 'Giường quá nhỏ'],
            correctIndex: 1,
            explanation: { vi: '"The street outside is quite noisy, and I have an early flight."', en: 'The street outside was noisy.' },
          },
          {
            id: 'w54d4-q2',
            question: { vi: 'Phòng mới có số bao nhiêu?', en: 'What is the new room number?' },
            options: ['305', '412', '502'],
            correctIndex: 1,
            explanation: { vi: '"I’ll bring the new key card for Room 412 right up."', en: 'Room 412.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'hotel-stay-review',
      title: { vi: 'Ghép mạch: Trọn bộ hội thoại Check-in đến Check-out', en: 'Putting It Together: Check-In to Check-Out' },
      subtitle: { vi: 'Check-in + Hỏi tiện ích + Check-out & Gửi hành lý', en: 'Check-in, amenities, and check-out flow' },
      goal: {
        vi: 'Nói trôi chảy 4 câu bao quát từ lúc nhận phòng đến lúc trả phòng khách sạn.',
        en: 'Speak 4 smooth sentences covering hotel check-in, amenities, and check-out.',
      },
      intro: {
        vi: 'Hãy ghép tất cả các câu hỏi thiết yếu tại khách sạn thành một chuỗi liền mạch để sẵn sàng cho chuyến đi nước ngoài tiếp theo!',
        en: 'Put all essential hotel phrases together so you’re ready for your next trip abroad.',
      },
      vocab: [
        { en: 'check out', ipa: '/ˈtʃek.aʊt/', vi: 'trả phòng khách sạn', example: 'I’d like to check out of Room 412.' },
      ],
      patterns: [
        {
          en: 'I’d like to check out of [Room 412]. Everything was great! Can I [store my luggage] until [4 p.m.]?',
          vi: 'Tôi muốn trả phòng [412]. Mọi thứ đều tuyệt vời! Tôi [gửi hành lý] đến [4 giờ chiều] được không?',
        },
      ],
      pronunciation: [
        {
          sound: 'check out /ˈtʃek.aʊt/',
          tip: {
            vi: 'Nối CHECK + OUT thành "chéc-kao-t".',
            en: 'Link CHECK into OUT smoothly.',
          },
          example: 'check in · check out · store my luggage',
        },
      ],
      audioLines: [
        'Hi, I have a reservation under Tran for three nights.',
        'Is breakfast included, and what’s the Wi-Fi password?',
        'Everything in the room was wonderful—thank you!',
        'I’d like to check out now, and could I store my luggage until 3 p.m.?',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và thu âm phần thực hành.', en: 'Listen to the 4 lines and record your practice.' },
      ],
      voicePromptEn: 'I’d like to check out now. Everything was great! Can I store my luggage until 3 p.m.?',
      voicePromptVi: 'Tôi muốn trả phòng bây giờ. Mọi thứ đều tuyệt! Tôi gửi hành lý tới 3 giờ chiều được không?',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill – Phản xạ nhanh tại quầy lễ tân!', en: 'Day 6: Speed Drill – Hotel front-desk speed!' },
    },
    {
      dayNumber: 6,
      slug: 'week54-speed-drill',
      title: { vi: 'Speed Drill: Phản xạ tại khách sạn', en: 'Speed Drill: Hotel Check-In & Stays' },
      subtitle: { vi: '4 tình huống giao tiếp nhanh với lễ tân', en: '4 rapid hotel front-desk prompts' },
      goal: {
        vi: 'Phản xạ hỏi thông tin và đưa yêu cầu tại khách sạn trong 4–5 giây.',
        en: 'Ask hotel questions and make requests in 4–5 seconds.',
      },
      intro: {
        vi: 'Tưởng tượng bạn đang đứng trước quầy lễ tân khách sạn ở nước ngoài—bật câu trả lời ngay nhé!',
        en: 'Imagine you’re at a hotel front desk abroad—respond right away!',
      },
      vocab: [
        { en: 'pool', ipa: '/puːl/', vi: 'hồ bơi', example: 'What time does the pool close?' },
      ],
      patterns: [
        {
          en: 'I have a reservation under [my name]. Is [breakfast] included?',
          vi: 'Tôi có đặt phòng dưới tên [tôi]. Có bao gồm [bữa sáng] không?',
        },
      ],
      pronunciation: [
        {
          sound: 'pool /puːl/',
          tip: {
            vi: 'Đọc /uː/ dài rồi uốn nhẹ đầu lưỡi lên âm /l/: "puul".',
            en: 'Hold the long /uː/ and finish with a clear /l/.',
          },
          example: 'pool · key card · reservation',
        },
      ],
      audioLines: [
        'Hi, I have a reservation under Minh for two nights.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành cả 4 lượt Speed Drill.', en: 'Finish all 4 Speed Drill prompts.' },
      ],
      voicePromptEn: 'I have a reservation under my name. What’s the Wi-Fi password, please?',
      voicePromptVi: 'Tôi có đặt phòng dưới tên mình. Cho tôi xin mật khẩu Wi-Fi nhé?',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai check-in khách sạn thực chiến!', en: 'Day 7: Hotel Check-In Role-Play!' },
      speedDrill: [
        { id: 'w54-sd1', promptEn: 'Tell the receptionist you have a booking under your name.', promptVi: 'Nói với lễ tân bạn có đặt phòng dưới tên mình.', sampleAnswerEn: 'Hi, I have a reservation under Minh.', sampleAnswerVi: 'Chào bạn, tôi có đặt phòng dưới tên Minh.', targetSeconds: 4 },
        { id: 'w54-sd2', promptEn: 'Ask if breakfast is included and what the Wi-Fi password is.', promptVi: 'Hỏi xem có bao gồm bữa sáng và mật khẩu Wi-Fi là gì.', sampleAnswerEn: 'Is breakfast included, and what’s the Wi-Fi password?', sampleAnswerVi: 'Có bao gồm bữa sáng không và mật khẩu Wi-Fi là gì ạ?', targetSeconds: 5 },
        { id: 'w54-sd3', promptEn: 'Ask for two extra towels for your room.', promptVi: 'Xin thêm 2 cái khăn tắm cho phòng của bạn.', sampleAnswerEn: 'Could I have two extra towels, please?', sampleAnswerVi: 'Cho tôi xin thêm hai cái khăn tắm nhé?', targetSeconds: 4 },
        { id: 'w54-sd4', promptEn: 'Ask to leave your bags at the desk after check-out.', promptVi: 'Xin gửi hành lý ở quầy sau khi trả phòng.', sampleAnswerEn: 'Can I store my luggage here until 4 p.m.?', sampleAnswerVi: 'Tôi gửi hành lý ở đây tới 4 giờ chiều được không?', targetSeconds: 5 },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week54-roleplay',
      title: { vi: 'Nhập vai: Làm thủ tục Check-in khách sạn', en: 'Role-Play: Checking Into a Hotel' },
      subtitle: { vi: 'Hội thoại 4 lượt cùng lễ tân Hannah', en: '4-turn check-in with receptionist Hannah' },
      goal: {
        vi: 'Hoàn tất thủ tục check-in, hỏi thông tin bữa sáng/Wi-Fi và đưa ra một yêu cầu lịch sự.',
        en: 'Complete check-in, ask about breakfast/Wi-Fi, and make a polite room request.',
      },
      intro: {
        vi: 'Bạn vừa đáp chuyến bay đến Singapore và bước tới quầy lễ tân gặp Hannah. Hãy check-in thật tự tin nhé!',
        en: 'You just landed in Singapore and walked up to the front desk. Check in smoothly with Hannah!',
      },
      vocab: [
        { en: 'enjoy your stay', ipa: '/ɪnˈdʒɔɪ jʊr steɪ/', vi: 'chúc quý khách kỳ nghỉ vui vẻ', example: 'Thank you, enjoy your stay!' },
      ],
      patterns: [
        {
          en: 'I have a reservation under [my name]. Could I also request [a quiet room]?',
          vi: 'Tôi đặt phòng dưới tên [mình]. Tôi xin [phòng yên tĩnh] được không?',
        },
      ],
      pronunciation: [
        {
          sound: 'enjoy your stay',
          tip: {
            vi: 'ENJOY nhấn âm 2 JOI: in-JOI.',
            en: 'Stress JOY in en-JOY.',
          },
          example: 'enjoy your stay · reservation · key card',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Good afternoon! Welcome to Harbor Hotel. How can I help you?' },
        { speaker: 'B', text: 'Hi! I’d like to check in. I have a reservation under Nguyen for three nights.' },
        { speaker: 'A', text: 'Got it! Here is your key card for Room 705. Breakfast is served from 7 to 10.' },
        { speaker: 'B', text: 'Thanks! Could I also ask for the Wi-Fi password and an extra towel?' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 4 lượt nhập vai cùng Hannah và tự đánh giá.', en: 'Finish the 4-turn role-play with Hannah and self-rate.' },
      ],
      voicePromptEn: 'Hi, I’d like to check in under my name. Is breakfast included, and what’s the Wi-Fi password?',
      voicePromptVi: 'Chào bạn, tôi muốn nhận phòng dưới tên mình. Có bao gồm bữa sáng không và mật khẩu Wi-Fi là gì ạ?',
      nextDayTeaser: { vi: 'Tuần 55: Tham quan & Địa điểm du lịch (Museums & Tours)!', en: 'Week 55: Sightseeing, Museums & Tours!' },
      rolePlay: {
        scenario: { vi: 'Check-in khách sạn tại quầy lễ tân với nhân viên Hannah.', en: 'Checking into a hotel at the front desk with receptionist Hannah.' },
        partnerName: 'Hannah',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Good afternoon! Welcome to Bayview Hotel. Checking in?', vi: 'Chào buổi chiều! Chào mừng đến Bayview Hotel. Bạn muốn nhận phòng phải không?' },
          { speaker: 'learner', en: 'Yes, please! I have a reservation under my name for two nights. Here’s my passport.', vi: 'Vâng ạ! Tôi có đặt phòng dưới tên mình 2 đêm. Đây là hộ chiếu của tôi.' },
          { speaker: 'partner', en: 'Thank you! You’re in Room 504 on the fifth floor. Any questions?', vi: 'Cảm ơn bạn! Bạn ở phòng 504 tầng 5 nhé. Bạn có câu hỏi nào không?' },
          { speaker: 'learner', en: 'Is breakfast included, and could I also get the Wi-Fi password and a quiet room if possible?', vi: 'Có bao gồm bữa sáng không ạ, và cho tôi xin mật khẩu Wi-Fi với phòng yên tĩnh nếu có nhé?' },
        ],
      },
      rubricCriteria: [
        { id: 'w54-c1', label: { vi: 'Báo tên đặt phòng & check-in trôi chảy', en: 'Checked in clearly with reservation details' }, description: { vi: 'Dùng đúng mẫu I have a reservation under…', en: 'Used "I have a reservation under…" smoothly.' }, maxPoints: 5 },
        { id: 'w54-c2', label: { vi: 'Hỏi đủ thông tin cần thiết (bữa sáng/Wi-Fi/yêu cầu)', en: 'Asked practical stay questions politely' }, description: { vi: 'Hỏi lịch sự về bữa sáng, Wi-Fi hoặc yêu cầu thêm.', en: 'Asked politely about amenities or preferences.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_55 = buildWeekLessons({
  weekNumber: 55,
  level: 'Level A1→A2',
  weekTitleVi: 'Tham quan & Địa điểm du lịch',
  weekTitleEn: 'Sightseeing, Museums & Tours',
  days: [
    {
      dayNumber: 1,
      slug: 'tickets-opening-hours',
      title: { vi: 'Mua vé tham quan & Hỏi giờ mở cửa', en: 'Buying Tickets & Asking Opening Hours' },
      subtitle: { vi: 'admission, ticket office, audio guide, opening hours, adult', en: 'Buy museum/attraction tickets smoothly' },
      goal: {
        vi: 'Mua vé tham quan, hỏi giá vé, giờ đóng cửa và thuê thiết bị thuyết minh (audio guide).',
        en: 'Buy attraction tickets, check closing times, and ask for an audio guide.',
      },
      intro: {
        vi: 'Đi bảo tàng hay khu di tích ở nước ngoài, bạn sẽ dùng ngay các câu hỏi về giá vé, giờ đóng cửa và bản đồ hướng dẫn!',
        en: 'At museums and landmarks, knowing how to buy tickets and ask about hours makes sightseeing effortless.',
      },
      vocab: [
        { en: 'admission', ipa: '/ədˈmɪʃ.ən/', vi: 'vé vào cổng / phí vào cửa', example: 'How much is admission for one adult?' },
        { en: 'audio guide', ipa: '/ˈɔː.di.oʊ ɡaɪd/', vi: 'tai nghe thuyết minh tự động', example: 'Do you have an audio guide in English?' },
        { en: 'closing time', ipa: '/ˈkloʊ.zɪŋ taɪm/', vi: 'giờ đóng cửa', example: 'What’s the closing time today?' },
        { en: 'exhibition', ipa: '/ˌek.səˈbɪʃ.ən/', vi: 'triển lãm', example: 'The photography exhibition is on level 2.' },
      ],
      patterns: [
        {
          en: 'Two adult tickets, please. Does that include [the special exhibition]?',
          vi: 'Cho tôi hai vé người lớn ạ. Vé này có bao gồm [khu triển lãm đặc biệt] không?',
        },
        {
          en: 'What time do you close today, and do you have [an audio guide]?',
          vi: 'Hôm nay mấy giờ đóng cửa ạ, và ở đây có [tai nghe thuyết minh] không?',
        },
      ],
      pronunciation: [
        {
          sound: 'admission /ədˈmɪʃ.ən/ · exhibition /ˌek.səˈbɪʃ.ən/',
          tip: {
            vi: 'ADMISSION nhấn âm 2 MI: ợt-MI-shần. EXHIBITION nhấn âm 3 BI: ek-sờ-BI-shần.',
            en: 'Stress MI in ad-MIS-sion and BI in ex-hi-BI-tion.',
          },
          example: 'admission · audio guide · exhibition',
        },
      ],
      audioLines: [
        'Hi, two adult tickets for the museum, please.',
        'Does admission include the rooftop garden?',
        'Do you have an audio guide or a map I can take?',
        'Thanks! And what time does the museum close today?',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và trả lời câu hỏi kiểm tra.', en: 'Listen to the 4 lines and complete the quiz.' },
        { vi: 'Thu âm câu hỏi mua vé và hỏi giờ đóng cửa.', en: 'Record yourself buying tickets and asking closing hours.' },
      ],
      voicePromptEn: 'Two adult tickets, please. Do you have an audio guide, and what time do you close?',
      voicePromptVi: 'Cho mình hai vé người lớn ạ. Ở đây có tai nghe thuyết minh không và mấy giờ đóng cửa?',
      nextDayTeaser: { vi: 'Ngày 2: Nghe sâu – Hướng dẫn viên & Quy định trong bảo tàng!', en: 'Day 2: Deep Listening – Tour guide & museum rules!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w55d1-q1',
            question: { vi: 'Khách hỏi mua bao nhiêu vé người lớn?', en: 'How many adult tickets did the visitor ask for?' },
            options: ['1 vé', '2 vé', '4 vé'],
            correctIndex: 1,
            explanation: { vi: '"Hi, two adult tickets for the museum, please."', en: 'Two adult tickets.' },
          },
        ],
      },
    },
    {
      dayNumber: 2,
      slug: 'tour-guide-rules-listening',
      title: { vi: 'Nghe sâu: Nghe hướng dẫn tham quan & Nội quy', en: 'Deep Listening: Guided Tours & Rules' },
      subtitle: { vi: 'guided tour, flash photography, meet back at, departure', en: 'Follow tour schedules and attraction rules' },
      goal: {
        vi: 'Nghe hiểu giờ tập trung, thời lượng tour và những điều được/không được phép (chụp ảnh không flash).',
        en: 'Catch meeting times, tour duration, and rules like no flash photography.',
      },
      intro: {
        vi: 'Khi đi tour ghép hoặc tham quan bảo tàng, việc nghe đúng "mấy giờ tập trung lại ở đâu" rất quan trọng để khỏi bị lạc đoàn!',
        en: 'On a guided tour, catching the meeting time and rules keeps the whole trip stress-free.',
      },
      vocab: [
        { en: 'guided tour', ipa: '/ˈɡaɪ.dɪd tʊr/', vi: 'tour có hướng dẫn viên', example: 'The next guided tour starts at 10:30.' },
        { en: 'flash photography', ipa: '/flæʃ fəˈtɑː.ɡrə.fi/', vi: 'chụp ảnh có đèn flash', example: 'Flash photography is not allowed.' },
        { en: 'meet back', ipa: '/miːt bæk/', vi: 'tập trung quay lại', example: 'Let’s meet back at the main gate at 4.' },
      ],
      patterns: [
        {
          en: 'Photos are allowed, but [no flash photography], please.',
          vi: 'Được phép chụp ảnh, nhưng vui lòng [không bật đèn flash].',
        },
        {
          en: 'Let’s meet back [at the entrance] in [forty-five minutes].',
          vi: 'Chúng ta tập trung lại [ở cổng chính] sau [45 phút] nữa nhé.',
        },
      ],
      pronunciation: [
        {
          sound: 'photography /fəˈtɑː.ɡrə.fi/ · tour /tʊr/',
          tip: {
            vi: 'PHOTOGRAPHY nhấn âm 2 TA: phờ-TA-grờ-fi (khác với PHOTO nhấn âm 1).',
            en: 'Stress TOG in pho-TOG-ra-phy (unlike PHO-to).',
          },
          example: 'guided tour · flash photography · meet back',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Welcome everyone! Our guided tour of the Old Palace takes about one hour.' },
        { speaker: 'B', text: 'Excuse me, are we allowed to take photos inside?' },
        { speaker: 'A', text: 'Yes, you can take photos, but please turn off your flash—no flash photography.' },
        { speaker: 'A', text: 'After the tour, you’ll have free time. Please meet back at the fountain at 3:30 p.m.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu hỏi.', en: 'Listen and answer the 2 questions.' },
      ],
      voicePromptEn: 'Are we allowed to take photos inside? Where should we meet back after the tour?',
      voicePromptVi: 'Bên trong có được chụp ảnh không ạ? Sau tour tụi mình tập trung lại ở đâu?',
      nextDayTeaser: { vi: 'Ngày 3: Xin gợi ý địa điểm đẹp từ người bản xứ!', en: 'Day 3: Asking locals for sightseeing tips!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w55d2-q1',
            question: { vi: 'Quy định chụp ảnh bên trong là gì?', en: 'What is the rule for taking photos inside?' },
            options: ['Cấm chụp ảnh hoàn toàn', 'Được chụp nhưng không dùng đèn flash', 'Chỉ được chụp ở sân ngoài'],
            correctIndex: 1,
            explanation: { vi: '"you can take photos, but please turn off your flash"', en: 'Photos allowed, no flash.' },
          },
          {
            id: 'w55d2-q2',
            question: { vi: 'Đoàn sẽ tập trung lại ở đâu lúc 3:30 chiều?', en: 'Where should everyone meet back at 3:30 p.m.?' },
            options: ['Ở cổng chính', 'Ở đài phun nước (fountain)', 'Ở quầy bán vé'],
            correctIndex: 1,
            explanation: { vi: '"Please meet back at the fountain at 3:30 p.m."', en: 'At the fountain.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'asking-locals-recommendations',
      title: { vi: 'Hỏi người địa phương gợi ý chỗ chơi hay', en: 'Asking Locals for Recommendations' },
      subtitle: { vi: 'worth visiting, hidden gem, crowded, viewpoint, must-see', en: 'Find the best spots beyond tourist traps' },
      goal: {
        vi: 'Hỏi được gợi ý địa điểm đáng đi, quán đẹp, hoặc góc ngắm cảnh từ người địa phương.',
        en: 'Ask locals for must-see spots, hidden gems, and the best times to visit.',
      },
      intro: {
        vi: 'Cách du lịch thú vị nhất là hỏi người bản địa: "What’s worth visiting around here?" hay "Any hidden gems?"',
        en: 'Discover the best spots by asking locals: "What’s worth visiting?" or "Do you know any hidden gems?"',
      },
      vocab: [
        { en: 'worth visiting', ipa: '/wɝːθ ˈvɪz.ɪ.t̬ɪŋ/', vi: 'đáng để ghé thăm', example: 'The night market is definitely worth visiting.' },
        { en: 'hidden gem', ipa: '/ˈhɪd.ən dʒem/', vi: 'địa điểm đẹp ít người biết', example: 'This rooftop cafe is a hidden gem!' },
        { en: 'crowded', ipa: '/ˈkraʊ.dɪd/', vi: 'đông đúc', example: 'It gets crowded after 5 p.m.' },
        { en: 'viewpoint', ipa: '/ˈvjuː.pɔɪnt/', vi: 'điểm ngắm toàn cảnh', example: 'The viewpoint looks over the whole bay.' },
      ],
      patterns: [
        {
          en: 'What’s [worth visiting] around here? I’d love to see [a quiet viewpoint], not somewhere too [crowded].',
          vi: 'Quanh đây có chỗ nào [đáng đi] không bạn? Mình thích [điểm ngắm cảnh yên tĩnh], đừng [đông] quá.',
        },
      ],
      pronunciation: [
        {
          sound: 'crowded /ˈkraʊ.dɪd/ · gem /dʒem/',
          tip: {
            vi: 'CROWDED đọc "cờ-RAO-địt". GEM đọc âm /dʒ/ nhẹ: "jem".',
            en: 'Say CROW-ded with two clear syllables and start GEM with /dʒ/.',
          },
          example: 'worth visiting · hidden gem · crowded · viewpoint',
        },
      ],
      audioLines: [
        'Excuse me, is the old temple worth visiting this afternoon?',
        'Yes, it’s a must-see! Just go before 4 p.m. before it gets crowded.',
        'Do you know any hidden gems nearby for sunset?',
        'There’s a small viewpoint behind the park—locals love it!',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và trả lời 2 câu hỏi.', en: 'Listen and answer the 2 questions.' },
        { vi: 'Đọc to câu hỏi xin gợi ý địa điểm ít đông.', en: 'Read aloud the request for a quiet spot.' },
      ],
      voicePromptEn: 'What’s worth visiting around here? Do you know any hidden gems for sunset?',
      voicePromptVi: 'Quanh đây có chỗ nào đáng tham quan không? Bạn biết góc nào ít người biết để ngắm hoàng hôn không?',
      nextDayTeaser: { vi: 'Ngày 4: Nghe sâu – Đặt tour tham quan nửa ngày!', en: 'Day 4: Deep Listening – Booking a half-day tour!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w55d3-q1',
            question: { vi: 'Nên đến ngôi chùa cổ trước mấy giờ để tránh đông?', en: 'Before what time should you visit the old temple?' },
            options: ['Trước 2 giờ chiều', 'Trước 4 giờ chiều', 'Sau 6 giờ tối'],
            correctIndex: 1,
            explanation: { vi: '"Just go before 4 p.m. before it gets crowded."', en: 'Before 4 p.m.' },
          },
          {
            id: 'w55d3-q2',
            question: { vi: 'Góc ngắm hoàng hôn ít người biết nằm ở đâu?', en: 'Where is the hidden gem for sunset?' },
            options: ['Trên sân thượng khách sạn', 'Phía sau công viên', 'Ngay cạnh bến xe buýt'],
            correctIndex: 1,
            explanation: { vi: '"There’s a small viewpoint behind the park..."', en: 'Behind the park.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'booking-city-tour-listening',
      title: { vi: 'Nghe sâu: Đặt tour tham quan & Điểm đón khách', en: 'Deep Listening: Booking a Sightseeing Tour' },
      subtitle: { vi: 'half-day tour, pick-up, hop-on hop-off, per person', en: 'Confirm tour prices, pick-up points, and schedules' },
      goal: {
        vi: 'Nghe hiểu thông tin giá tour, thời gian đón và lịch trình tour tham quan thành phố.',
        en: 'Understand tour prices, hotel pick-up times, and itineraries.',
      },
      intro: {
        vi: 'Khi đặt city tour hoặc river cruise tại quầy du lịch, bạn cần nghe kỹ: giá mỗi người (per person), có đón tận khách sạn không (hotel pick-up), và mấy giờ về.',
        en: 'At a tour desk, listen closely for price per person, hotel pick-up time, and return time.',
      },
      vocab: [
        { en: 'per person', ipa: '/pɝː ˈpɝː.sən/', vi: 'mỗi người', example: 'The boat tour is 25 dollars per person.' },
        { en: 'hotel pick-up', ipa: '/hoʊˈtel ˈpɪk.ʌp/', vi: 'đón tại khách sạn', example: 'Does the tour include hotel pick-up?' },
        { en: 'highlight', ipa: '/ˈhaɪ.laɪt/', vi: 'điểm nổi bật', example: 'The floating market is the tour highlight.' },
      ],
      patterns: [
        {
          en: 'How much is the [half-day tour] per person, and does it include [hotel pick-up]?',
          vi: '[Tour nửa ngày] giá bao nhiêu một người ạ, và có bao gồm [đón tại khách sạn] không?',
        },
      ],
      pronunciation: [
        {
          sound: 'per person /pɝː ˈpɝː.sən/',
          tip: {
            vi: 'PER đọc nhẹ /pɚ/, PERSON nhấn âm đầu PƠ: "pờ PƠ-sần".',
            en: 'Keep PER light and stress PER in PER-son.',
          },
          example: 'per person · hotel pick-up · half-day tour',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hi! I’m interested in the half-day river tour tomorrow morning.' },
        { speaker: 'B', text: 'Great choice! It’s 30 dollars per person, including lunch and a local guide.' },
        { speaker: 'A', text: 'Does it include hotel pick-up?' },
        { speaker: 'B', text: 'Yes! Our van will pick you up at 8:15 a.m. and drop you back around 1:30 p.m.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu hỏi.', en: 'Listen and answer the 2 questions.' },
      ],
      voicePromptEn: 'How much is the half-day tour per person, and does it include hotel pick-up?',
      voicePromptVi: 'Tour nửa ngày giá bao nhiêu một người ạ, và có đón tại khách sạn không?',
      nextDayTeaser: { vi: 'Ngày 5: Kể lại một buổi tham quan đáng nhớ!', en: 'Day 5: Describe a great sightseeing day!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn thông tin đúng.', en: 'Listen and pick the right details.' },
        items: [
          {
            id: 'w55d4-q1',
            question: { vi: 'Giá tour nửa ngày là bao nhiêu mỗi người?', en: 'How much is the half-day tour per person?' },
            options: ['20 đô la', '25 đô la', '30 đô la'],
            correctIndex: 2,
            explanation: { vi: '"It’s 30 dollars per person, including lunch and a local guide."', en: '30 dollars per person.' },
          },
          {
            id: 'w55d4-q2',
            question: { vi: 'Xe sẽ đón khách lúc mấy giờ sáng?', en: 'What time is hotel pick-up?' },
            options: ['8:00 sáng', '8:15 sáng', '8:30 sáng'],
            correctIndex: 1,
            explanation: { vi: '"Our van will pick you up at 8:15 a.m."', en: 'At 8:15 a.m.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'sightseeing-review-story',
      title: { vi: 'Ghép mạch: Review một địa điểm du lịch bạn từng đến', en: 'Putting It Together: Recommending a Place' },
      subtitle: { vi: 'Địa điểm + Lý do đáng đi + Mẹo nhỏ tránh đông', en: 'Place + Why it’s worth visiting + Insider tip' },
      goal: {
        vi: 'Nói trôi chảy 4 câu giới thiệu và đánh giá một điểm tham quan cho bạn bè.',
        en: 'Deliver a 4-sentence recommendation for a museum, tour, or landmark.',
      },
      intro: {
        vi: 'Hãy kết hợp "I’ve been to…" (Tuần 50) với từ vựng tham quan Tuần 55 để review một điểm đến thật hấp dẫn!',
        en: 'Blend Present Perfect ("I’ve been to…") with Week 55 sightseeing vocabulary to recommend a great place.',
      },
      vocab: [
        { en: 'skip the line', ipa: '/skɪp ðə laɪn/', vi: 'không phải xếp hàng chờ', example: 'Book online to skip the line!' },
      ],
      patterns: [
        {
          en: 'I’ve been to [the War Remnants Museum]. It’s definitely [worth visiting]—just [book online] to skip the line!',
          vi: 'Mình từng đi [Bảo tàng Chứng tích Chiến tranh] rồi. Rất [đáng đi]—nhớ [đặt vé online] để khỏi xếp hàng!',
        },
      ],
      pronunciation: [
        {
          sound: 'skip the line',
          tip: {
            vi: 'Đọc gọn SKI-pờ-thờ-lai-n.',
            en: 'Say "SKIP the LINE" with stress on SKIP and LINE.',
          },
          example: 'skip the line · worth visiting · audio guide',
        },
      ],
      audioLines: [
        'If you visit Hanoi, the Temple of Literature is definitely worth visiting!',
        'I’ve been there twice, and the architecture is peaceful and historic.',
        'I recommend getting an audio guide so you can learn the stories.',
        'Go around 8 a.m. to skip the line and avoid the afternoon crowd!',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và thu âm lời khuyên du lịch của bạn.', en: 'Listen and record your own travel recommendation.' },
      ],
      voicePromptEn: 'That museum is definitely worth visiting! Go early to skip the line and get an audio guide.',
      voicePromptVi: 'Bảo tàng đó rất đáng đi! Hãy đi sớm để khỏi xếp hàng và thuê tai nghe thuyết minh nhé.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill – Phản xạ nhanh khi đi tham quan!', en: 'Day 6: Speed Drill – Sightseeing & tours!' },
    },
    {
      dayNumber: 6,
      slug: 'week55-speed-drill',
      title: { vi: 'Speed Drill: Tham quan & Du lịch', en: 'Speed Drill: Sightseeing & Tours' },
      subtitle: { vi: '4 tình huống phản xạ mua vé, hỏi giờ & xin gợi ý', en: '4 rapid sightseeing prompts' },
      goal: {
        vi: 'Phản xạ mua vé, hỏi quy định chụp ảnh và xin gợi ý chỗ đẹp trong 4–5 giây.',
        en: 'Ask about tickets, photo rules, and local tips in 4–5 seconds.',
      },
      intro: {
        vi: 'Đứng trước quầy vé bảo tàng hoặc hỏi người bản xứ—bạn bật câu trả lời ngay nhé!',
        en: 'At the ticket counter or chatting with a local—respond fast!',
      },
      vocab: [
        { en: 'student discount', ipa: '/ˈstuː.dənt ˈdɪs.kaʊnt/', vi: 'giảm giá sinh viên', example: 'Do you offer a student discount?' },
      ],
      patterns: [
        {
          en: 'Two tickets, please. Do you have [an audio guide]?',
          vi: 'Cho hai vé ạ. Ở đây có [tai nghe thuyết minh] không?',
        },
      ],
      pronunciation: [
        {
          sound: 'discount /ˈdɪs.kaʊnt/',
          tip: {
            vi: 'Danh từ DISCOUNT nhấn âm đầu DIS: ĐÍS-kao-nt.',
            en: 'Stress DIS in the noun DIS-count.',
          },
          example: 'student discount · audio guide',
        },
      ],
      audioLines: [
        'Two adult tickets, please. What time do you close today?',
      ],
      missionSteps: [
        { vi: 'Hoàn thành cả 4 lượt Speed Drill.', en: 'Finish all 4 Speed Drill prompts.' },
      ],
      voicePromptEn: 'Two adult tickets, please. Are we allowed to take photos inside?',
      voicePromptVi: 'Cho mình hai vé người lớn ạ. Bên trong có được chụp ảnh không?',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai mua vé & hỏi thông tin tại quầy bảo tàng!', en: 'Day 7: Role-play at a museum ticket desk!' },
      speedDrill: [
        { id: 'w55-sd1', promptEn: 'Buy 2 adult tickets and ask for an audio guide.', promptVi: 'Mua 2 vé người lớn và hỏi có tai nghe thuyết minh không.', sampleAnswerEn: 'Two adult tickets, please. Do you have an audio guide?', sampleAnswerVi: 'Cho hai vé người lớn ạ. Ở đây có tai nghe thuyết minh không?', targetSeconds: 5 },
        { id: 'w55-sd2', promptEn: 'Ask if you are allowed to take photos inside.', promptVi: 'Hỏi xem bên trong có được phép chụp ảnh không.', sampleAnswerEn: 'Are we allowed to take photos inside?', sampleAnswerVi: 'Bên trong có được chụp ảnh không ạ?', targetSeconds: 4 },
        { id: 'w55-sd3', promptEn: 'Ask a local for a quiet place worth visiting.', promptVi: 'Hỏi người địa phương một nơi yên tĩnh đáng ghé thăm.', sampleAnswerEn: 'What’s worth visiting around here that isn’t too crowded?', sampleAnswerVi: 'Quanh đây có chỗ nào đáng đi mà không quá đông không?', targetSeconds: 5 },
        { id: 'w55-sd4', promptEn: 'Ask if the tour includes hotel pick-up.', promptVi: 'Hỏi xem tour có bao gồm đón tại khách sạn không.', sampleAnswerEn: 'Does the tour include hotel pick-up?', sampleAnswerVi: 'Tour có bao gồm đón tại khách sạn không ạ?', targetSeconds: 4 },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week55-roleplay',
      title: { vi: 'Nhập vai: Mua vé & Hỏi thông tin tại bảo tàng', en: 'Role-Play: At the Museum Ticket Desk' },
      subtitle: { vi: 'Hội thoại 4 lượt cùng nhân viên quầy vé Clara', en: '4-turn ticket desk chat with Clara' },
      goal: {
        vi: 'Mua vé tham quan, hỏi giờ đóng cửa/quy định chụp ảnh và xin gợi ý góc đẹp từ nhân viên.',
        en: 'Buy tickets, check rules and closing time, and ask for a recommendation.',
      },
      intro: {
        vi: 'Bạn vừa tới Bảo tàng Nghệ thuật Thành phố và đang đứng trước quầy vé gặp nhân viên Clara.',
        en: 'You just arrived at the City Art Museum. Chat with Clara at the ticket desk!',
      },
      vocab: [
        { en: 'must-see', ipa: '/ˈmʌst siː/', vi: 'nhất định phải xem', example: 'The rooftop sculpture garden is a must-see!' },
      ],
      patterns: [
        {
          en: 'Two adult tickets, please. What time do you close, and is there anything [must-see]?',
          vi: 'Cho hai vé người lớn ạ. Mấy giờ đóng cửa và có khu nào [nhất định phải xem] không?',
        },
      ],
      pronunciation: [
        {
          sound: 'must-see',
          tip: {
            vi: 'Đọc nối mượt: "mắt-st-si".',
            en: 'Say "MUST-see" with clear stress on MUST.',
          },
          example: 'must-see · audio guide · flash photography',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Welcome to the City Art Museum! How can I help you?' },
        { speaker: 'B', text: 'Hi, two adult tickets, please. Do you have an audio guide in English?' },
        { speaker: 'A', text: 'Yes, it’s free with your ticket! We close at 6 p.m., and please no flash photography.' },
        { speaker: 'B', text: 'Got it! Is there any must-see exhibition today?' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 4 lượt nhập vai cùng Clara và tự chấm điểm.', en: 'Complete the 4-turn role-play with Clara and self-rate.' },
      ],
      voicePromptEn: 'Two adult tickets, please. Do you have an audio guide, and what’s the must-see exhibition?',
      voicePromptVi: 'Cho hai vé người lớn ạ. Có tai nghe thuyết minh không và triển lãm nào đáng xem nhất ạ?',
      nextDayTeaser: { vi: 'Tuần 56: Checkpoint 5 · Ôn tập tổng hợp Tuần 47–55!', en: 'Week 56: Checkpoint 5 · Past & Present Perfect Review!' },
      rolePlay: {
        scenario: { vi: 'Mua vé và hỏi thông tin tham quan tại quầy bảo tàng cùng Clara.', en: 'Buying tickets and asking for tips at the museum desk with Clara.' },
        partnerName: 'Clara',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Hello! Welcome to the National Museum. How many tickets would you like?', vi: 'Xin chào! Chào mừng đến Bảo tàng Quốc gia. Bạn muốn mua mấy vé ạ?' },
          { speaker: 'learner', en: 'Two adult tickets, please! Also, do you have an audio guide in English?', vi: 'Cho tôi hai vé người lớn ạ! Ở đây có tai nghe thuyết minh tiếng Anh không?' },
          { speaker: 'partner', en: 'Yes, right over there! We close at 5:30 p.m. today, and no flash photography inside.', vi: 'Có ạ, ngay bên kia! Hôm nay chúng tôi đóng cửa lúc 5:30 chiều, và bên trong không bật flash nhé.' },
          { speaker: 'learner', en: 'Got it, thanks! What’s the highlight or must-see room here?', vi: 'Mình rõ rồi, cảm ơn bạn! Phòng nào là điểm nhấn nhất định phải xem ở đây?' },
        ],
      },
      rubricCriteria: [
        { id: 'w55-c1', label: { vi: 'Mua vé & hỏi thông tin (audio guide / giờ đóng cửa) rõ ràng', en: 'Bought tickets and checked hours/guides clearly' }, description: { vi: 'Dùng đúng từ vựng tham quan bảo tàng.', en: 'Used sightseeing vocabulary accurately.' }, maxPoints: 5 },
        { id: 'w55-c2', label: { vi: 'Xin gợi ý điểm nhấn (must-see / worth visiting) tự nhiên', en: 'Asked for local highlights naturally' }, description: { vi: 'Biết hỏi thêm thông tin để trải nghiệm trọn vẹn hơn.', en: 'Asked a follow-up question for a better visit.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_56 = buildWeekLessons({
  weekNumber: 56,
  level: 'Level A1→A2',
  weekTitleVi: 'Checkpoint 5 · Ôn tập Tuần 47–55',
  weekTitleEn: 'Checkpoint 5 · Past & Present Perfect Review',
  days: [
    {
      dayNumber: 1,
      slug: 'checkpoint5-past-vs-continuous',
      title: { vi: 'Ôn tập 1: Kể chuyện quá khứ & Việc xen vào (W47–48)', en: 'Review 1: Past Stories & Interruptions (W47–48)' },
      subtitle: { vi: 'ago / last / in 2023 + was/were + V-ing + when/while', en: 'Anchor stories in time and blend ongoing + sudden events' },
      goal: {
        vi: 'Hệ thống lại cách mở đầu câu chuyện quá khứ (ago/last) và ghép hành động đang xảy ra với việc xen vào (when/while).',
        en: 'Review past time markers and combine Past Continuous with Past Simple interruptions.',
      },
      intro: {
        vi: 'Chào mừng đến Checkpoint 5! Trong 5 ngày đầu tuần 56, ta ôn chắc từng mảng từ Tuần 47–55 trước khi bước vào bài kiểm tra tổng hợp.',
        en: 'Welcome to Checkpoint 5! Review every core skill from Weeks 47–55 before your final challenge.',
      },
      vocab: [
        { en: 'meanwhile', ipa: '/ˈmiːn.waɪl/', vi: 'trong lúc đó', example: 'I was packing; meanwhile, he called a taxi.' },
        { en: 'worth it', ipa: '/wɝːθ ɪt/', vi: 'đáng công', example: 'We got wet, but the view was worth it.' },
      ],
      patterns: [
        {
          en: '[Two weeks ago], while I was [walking to the station], [I bumped into an old friend].',
          vi: '[Hai tuần trước], trong lúc mình đang [đi bộ ra ga], [mình tình cờ gặp bạn cũ].',
        },
      ],
      pronunciation: [
        {
          sound: 'was /wəz/ · were /wɚ/ · ago /əˈɡoʊ/',
          tip: {
            vi: 'Giữ nhịp tự nhiên: đọc lướt was/were, nhấn rõ động từ chính và mốc thời gian.',
            en: 'Keep was/were light and stress the main verb and time marker.',
          },
          example: 'two weeks ago · was walking · bumped into',
        },
      ],
      audioLines: [
        'Last month, I went on a road trip with my sister.',
        'First, we drove to the coast and saw the sunrise.',
        'While we were taking photos, it suddenly started to rain.',
        'We got soaked, but the trip was unforgettable and totally worth it!',
      ],
      missionSteps: [
        { vi: 'Nghe lại mẫu kể chuyện và trả lời câu hỏi ôn tập.', en: 'Listen to the review story and answer the quiz.' },
        { vi: 'Thu âm 2 câu kể lại một kỷ niệm có dùng when hoặc while.', en: 'Record 2 sentences about a past event using when or while.' },
      ],
      voicePromptEn: 'Last month, while I was walking by the lake, it started to rain, but it was worth it!',
      voicePromptVi: 'Tháng trước, trong lúc mình đang đi dạo bên hồ thì trời mưa, nhưng vẫn rất đáng!',
      nextDayTeaser: { vi: 'Ngày 2: Ôn tập 2 – Tuổi thơ (used to) & Trải nghiệm (Have you ever…?)!', en: 'Day 2: Review 2 – Used to & Have you ever…?' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w56d1-q1',
            question: { vi: 'Trời bắt đầu mưa đúng lúc họ đang làm gì?', en: 'What were they doing when it started to rain?' },
            options: ['Đang lái xe lên đèo', 'Đang chụp ảnh', 'Đang ăn sáng'],
            correctIndex: 1,
            explanation: { vi: '"While we were taking photos, it suddenly started to rain."', en: 'Taking photos.' },
          },
        ],
      },
    },
    {
      dayNumber: 2,
      slug: 'checkpoint5-usedto-ever',
      title: { vi: 'Nghe sâu Ôn tập 2: Used to & Have you ever…? (W49–50)', en: 'Review 2: Used To & Life Experiences (W49–50)' },
      subtitle: { vi: 'used to / didn’t use to + Have you ever…? / never', en: 'Distinguish past habits from life experiences' },
      goal: {
        vi: 'Phân biệt rõ thói quen cũ (used to—giờ không còn) và trải nghiệm trong đời (Have you ever…?).',
        en: 'Contrast past habits (used to) with life experiences (Present Perfect).',
      },
      intro: {
        vi: 'Nhiều bạn hay nhầm: "Ngày xưa hay làm" dùng USED TO; "Từng làm một lần trong đời chưa" dùng HAVE YOU EVER!',
        en: 'Past habit that stopped → USED TO. Life experience at any time → HAVE YOU EVER.',
      },
      vocab: [
        { en: 'used to', ipa: '/ˈjuːst tə/', vi: 'đã từng (thói quen xưa)', example: 'I used to live in a small town.' },
        { en: 'been to', ipa: '/bɪn tuː/', vi: 'đã từng đến', example: 'I’ve been to Da Lat twice.' },
      ],
      patterns: [
        {
          en: 'I used to [be shy], but now I’m [outgoing]. Have you ever [traveled solo]?',
          vi: 'Ngày xưa mình từng [nhút nhát], giờ thì [cởi mở] hơn. Bạn từng [du lịch một mình] chưa?',
        },
      ],
      pronunciation: [
        {
          sound: 'used to /ˈjuːst tə/ · I’ve never /aɪv ˈnev.ɚ/',
          tip: {
            vi: 'USED TO đọc "iu-stơ". I’VE NEVER đọc gọn "ai-v NE-vơ".',
            en: 'Keep USED TO as "yoos-tuh" and I’VE crisp.',
          },
          example: 'used to · didn’t use to · Have you ever',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Did you use to travel much when you were a kid?' },
        { speaker: 'B', text: 'No, we didn’t use to travel far. We used to visit my grandparents every summer.' },
        { speaker: 'A', text: 'Have you ever taken a solo trip as an adult?' },
        { speaker: 'B', text: 'Yes, I’ve done it twice! Once to Chiang Mai and once to Hoi An.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại ôn tập và trả lời 2 câu hỏi.', en: 'Listen to the review dialogue and answer 2 questions.' },
      ],
      voicePromptEn: 'I didn’t use to travel much, but now I’ve taken a solo trip twice!',
      voicePromptVi: 'Ngày xưa mình ít đi xa, nhưng giờ mình đã đi du lịch một mình hai lần rồi!',
      nextDayTeaser: { vi: 'Ngày 3: Ôn tập 3 – Just / Already / Yet & For / Since (W51–52)!', en: 'Day 3: Review 3 – Just, Already, Yet, For & Since!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w56d2-q1',
            question: { vi: 'Hồi nhỏ gia đình người B thường làm gì vào mùa hè?', en: 'What did Speaker B’s family use to do every summer?' },
            options: ['Đi du lịch nước ngoài', 'Về thăm ông bà', 'Đi cắm trại trên núi'],
            correctIndex: 1,
            explanation: { vi: '"We used to visit my grandparents every summer."', en: 'Visited grandparents.' },
          },
          {
            id: 'w56d2-q2',
            question: { vi: 'Người B đã từng đi du lịch một mình tới đâu?', en: 'Where has Speaker B taken solo trips?' },
            options: ['Chiang Mai và Hội An', 'Bangkok và Đà Lạt', 'Chưa từng đi'],
            correctIndex: 0,
            explanation: { vi: '"Once to Chiang Mai and once to Hoi An."', en: 'Chiang Mai and Hoi An.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'checkpoint5-perfect-markers',
      title: { vi: 'Nghe sâu Ôn tập 3: Just / Already / Yet & For / Since (W51–52)', en: 'Review 3: Present Perfect Time Words (W51–52)' },
      subtitle: { vi: 'just, already, yet, for, since, How long…?', en: 'Master all five Present Perfect time markers' },
      goal: {
        vi: 'Nghe hiểu và dùng chính xác 5 từ khóa Present Perfect: just, already, yet, for, since.',
        en: 'Use and understand all five Present Perfect markers: just, already, yet, for, and since.',
      },
      intro: {
        vi: 'Đây là bộ 5 từ khóa quan trọng nhất của Module 2. Hãy kiểm tra xem bạn đã dùng chuẩn vị trí và ý nghĩa của cả 5 từ chưa nhé!',
        en: 'Master the big five of Module 2: just, already, yet, for, and since.',
      },
      vocab: [
        { en: 'already', ipa: '/ɔːlˈred.i/', vi: 'đã rồi', example: 'I’ve already checked in.' },
        { en: 'since', ipa: '/sɪns/', vi: 'kể từ khi', example: 'I’ve lived here since 2021.' },
      ],
      patterns: [
        {
          en: 'I’ve lived here for [three years]. I’ve just [finished work], and I haven’t [had dinner] yet.',
          vi: 'Mình sống ở đây được [3 năm] rồi. Mình vừa [xong việc], và vẫn chưa [ăn tối].',
        },
      ],
      pronunciation: [
        {
          sound: 'already · just · yet · for · since',
          tip: {
            vi: 'Giữ rõ âm cuối của JUST (/st/), YET (/t/), và SINCE (/ns/).',
            en: 'Keep final consonants crisp in JUST, YET, and SINCE.',
          },
          example: 'just arrived · already sent · not yet · for 3 years · since 2022',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'How long have you worked at this hotel?' },
        { speaker: 'B', text: 'I’ve worked here for four years, since 2022.' },
        { speaker: 'A', text: 'Awesome! Has the guest in Room 302 checked out yet?' },
        { speaker: 'B', text: 'Yes, he has just left! Housekeeping has already cleaned the room.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và hoàn thành 2 câu kiểm tra.', en: 'Listen and complete the 2 quiz items.' },
      ],
      voicePromptEn: 'I’ve worked here since 2022. The guest has just left, and we’ve already cleaned the room!',
      voicePromptVi: 'Mình làm ở đây từ năm 2022. Khách vừa mới rời đi và tụi mình đã dọn phòng xong rồi!',
      nextDayTeaser: { vi: 'Ngày 4: Ôn tập 4 – Sự cố nhỏ, Khách sạn & Tham quan (W53–55)!', en: 'Day 4: Review 4 – Mishaps, Hotels & Sightseeing!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w56d3-q1',
            question: { vi: 'Nhân viên B làm ở khách sạn được bao lâu rồi?', en: 'How long has Staff B worked at the hotel?' },
            options: ['2 năm', '4 năm', '5 năm'],
            correctIndex: 1,
            explanation: { vi: '"I’ve worked here for four years, since 2022."', en: 'For four years.' },
          },
          {
            id: 'w56d3-q2',
            question: { vi: 'Phòng 302 đã được dọn dẹp chưa?', en: 'Has Room 302 been cleaned yet?' },
            options: ['Chưa dọn', 'Đã dọn xong rồi', 'Đang đợi khách trả phòng'],
            correctIndex: 1,
            explanation: { vi: '"Housekeeping has already cleaned the room."', en: 'Already cleaned.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'checkpoint5-travel-mishaps-review',
      title: { vi: 'Nghe sâu Ôn tập 4: Sự cố, Khách sạn & Tham quan (W53–55)', en: 'Review 4: Travel, Hotels & Mishaps (W53–55)' },
      subtitle: { vi: 'reservation, dead battery, audio guide, worth visiting', en: 'Handle real travel situations smoothly' },
      goal: {
        vi: 'Nghe hiểu và phản hồi tự tin trong chuỗi tình huống du lịch thực tế: khách sạn, tham quan và sự cố nhỏ.',
        en: 'Navigate hotel check-in, sightseeing, and minor travel mishaps with confidence.',
      },
      intro: {
        vi: 'Ôn lại toàn bộ tình huống du lịch thực chiến của Tuần 53–55: từ lúc check-in khách sạn, xử lý đồ hỏng đến mua vé bảo tàng.',
        en: 'Bring together all practical travel skills from Weeks 53–55.',
      },
      vocab: [
        { en: 'sort out', ipa: '/sɔːrt aʊt/', vi: 'giải quyết ổn thỏa', example: 'The front desk sorted it out right away.' },
        { en: 'store luggage', ipa: '/stɔːr ˈlʌɡ.ɪdʒ/', vi: 'gửi hành lý', example: 'We stored our luggage at reception.' },
      ],
      patterns: [
        {
          en: 'My room key [doesn’t work], and could I also [store my luggage] after check-out?',
          vi: 'Thẻ phòng của tôi [không mở được], và sau khi trả phòng tôi [gửi hành lý] được không?',
        },
      ],
      pronunciation: [
        {
          sound: 'luggage /ˈlʌɡ.ɪdʒ/ · admission /ədˈmɪʃ.ən/',
          tip: {
            vi: 'Đọc rõ ràng dứt khoát các danh từ dịch vụ khi giao tiếp với nhân viên.',
            en: 'Keep service nouns clear and well-stressed.',
          },
          example: 'reservation · dead battery · audio guide · store luggage',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'How was your weekend trip to the city?' },
        { speaker: 'B', text: 'Great! I checked into a nice hotel, and the museum nearby was definitely worth visiting.' },
        { speaker: 'A', text: 'Did everything go smoothly?' },
        { speaker: 'B', text: 'Mostly! My phone had a dead battery on day two, but the hotel desk lent me a power bank.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu hỏi.', en: 'Listen and answer the 2 questions.' },
      ],
      voicePromptEn: 'The museum was worth visiting! My phone had a dead battery, but the hotel lent me a power bank.',
      voicePromptVi: 'Bảo tàng rất đáng đi! Điện thoại mình bị hết pin nhưng khách sạn cho mượn sạc dự phòng.',
      nextDayTeaser: { vi: 'Ngày 5: Ghép bài nói tổng kết Module 2!', en: 'Day 5: Module 2 Capstone Speech!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w56d4-q1',
            question: { vi: 'Sự cố nhỏ xảy ra vào ngày thứ hai là gì?', en: 'What small mishap happened on day two?' },
            options: ['Bị mất thẻ phòng', 'Điện thoại hết pin', 'Lỡ chuyến xe buýt'],
            correctIndex: 1,
            explanation: { vi: '"My phone had a dead battery on day two..."', en: 'Phone had a dead battery.' },
          },
          {
            id: 'w56d4-q2',
            question: { vi: 'Ai đã giúp xử lý sự cố đó?', en: 'Who helped solve the problem?' },
            options: ['Hướng dẫn viên bảo tàng', 'Quầy lễ tân khách sạn', 'Một người qua đường'],
            correctIndex: 1,
            explanation: { vi: '"the hotel desk lent me a power bank."', en: 'The hotel desk.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'checkpoint5-capstone-speech',
      title: { vi: 'Tổng kết Module 2: Câu chuyện & Trải nghiệm của tôi', en: 'Module 2 Capstone: My Stories & Experiences' },
      subtitle: { vi: 'Quá khứ + Hiện tại hoàn thành + Xử lý tình huống', en: 'Blend past, used to, and Present Perfect seamlessly' },
      goal: {
        vi: 'Nói trọn vẹn một đoạn 5 câu kết hợp nhiều thì (Past Simple, Past Continuous, Used to, Present Perfect).',
        en: 'Speak a 5-sentence capstone combining Past Simple, Past Continuous, Used to, and Present Perfect.',
      },
      intro: {
        vi: 'Chúc mừng bạn đã đi hết 10 tuần của Module 2! Hãy nghe và tự nói bài tổng kết 5 câu thể hiện trọn vẹn năng lực A1→A2 của bạn.',
        en: 'Congratulations on completing Module 2! Deliver a 5-sentence capstone showcasing all your new tenses.',
      },
      vocab: [
        { en: 'confident', ipa: '/ˈkɑːn.fə.dənt/', vi: 'tự tin', example: 'I’ve become much more confident in English.' },
      ],
      patterns: [
        {
          en: 'I used to [be nervous speaking English], but I’ve [practiced for months]. Last week, I [traveled and handled everything] myself!',
          vi: 'Trước đây mình từng [hồi hộp khi nói tiếng Anh], nhưng mình đã [luyện tập nhiều tháng rồi]. Tuần rồi mình [đi du lịch và tự xử lý mọi thứ] luôn!',
        },
      ],
      pronunciation: [
        {
          sound: 'confident /ˈkɑːn.fə.dənt/',
          tip: {
            vi: 'Nhấn âm đầu KON: KON-fờ-đần-t.',
            en: 'Stress CON in CON-fi-dent.',
          },
          example: 'confident · unforgettable · worth it',
        },
      ],
      audioLines: [
        'I’ve studied English at this level for ten weeks now.',
        'I used to feel shy when talking to strangers or hotel staff.',
        'Last weekend, I went on a trip and booked everything in English!',
        'While I was checking in, I even asked for a quiet room and an extra towel.',
        'I haven’t mastered everything yet, but I’ve already come a long way!',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu tổng kết và thu âm phiên bản của chính bạn.', en: 'Listen to the 5 capstone lines and record your own version.' },
      ],
      voicePromptEn: 'I used to be shy, but I’ve practiced for ten weeks and I’ve already become more confident!',
      voicePromptVi: 'Mình từng nhút nhát, nhưng mình đã luyện tập 10 tuần và trở nên tự tin hơn nhiều rồi!',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill Tổng hợp Checkpoint 5!', en: 'Day 6: Checkpoint 5 Rapid-Fire Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'week56-speed-drill',
      title: { vi: 'Speed Drill Checkpoint 5: Phản xạ đa thì', en: 'Checkpoint 5 Speed Drill: Mixed Tenses' },
      subtitle: { vi: '5 câu hỏi phản xạ nhanh ôn toàn bộ Tuần 47–55', en: '5 rapid-fire prompts across Weeks 47–55' },
      goal: {
        vi: 'Chuyển đổi linh hoạt giữa Past Simple, Past Continuous, Used to và Present Perfect trong 4–5 giây.',
        en: 'Switch flexibly between Past Simple, Past Continuous, Used to, and Present Perfect in 4–5 seconds.',
      },
      intro: {
        vi: 'Thử thách tốc độ tổng kết Module 2! Đọc kỹ câu hỏi để chọn đúng thì ngay lập tức nhé.',
        en: 'Module 2 speed challenge! Listen to the cue and pick the right tense immediately.',
      },
      vocab: [
        { en: 'already done', ipa: '/ɔːlˈred.i dʌn/', vi: 'đã làm xong rồi', example: 'I’ve already done my homework.' },
      ],
      patterns: [
        {
          template: 'Used to (past habit) · Was/Were + V-ing (in progress) · Have + V3 (experience)',
          en: "I used to commute by bus, and I've lived here for three years now.",
          vi: 'Ngày xưa mình hay đi làm bằng xe buýt, còn giờ mình đã sống ở đây được ba năm rồi.',
          note: {
            vi: 'Phân biệt nhanh: Used to (thói quen xưa) · Was/Were + V-ing (đang diễn ra) · Have + V3 (trải nghiệm / tiến độ / thời gian).',
            en: 'Switch cleanly between past habits (used to), actions in progress (was/were + V-ing), and life experience (have + V3).',
          },
        },
      ],
      pronunciation: [
        {
          sound: 'already · since · while · used to',
          tip: {
            vi: 'Nói rõ âm cuối để phân biệt chính xác các thì.',
            en: 'Keep endings crisp so your tense choice is unmistakable.',
          },
          example: 'two days ago · was walking · used to · already',
        },
      ],
      audioLines: [
        'I’ve lived here for three years, and I’ve just finished Module 2!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành cả 5 lượt Speed Drill.', en: 'Finish all 5 Speed Drill prompts.' },
      ],
      voicePromptEn: 'I’ve lived here for three years, and I’ve already finished my work today!',
      voicePromptVi: 'Mình sống ở đây được ba năm và hôm nay mình đã làm xong việc rồi!',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai Checkpoint 5 – Cuộc trò chuyện tổng hợp thực chiến!', en: 'Day 7: Checkpoint 5 Role-Play!' },
      speedDrill: [
        { id: 'w56-sd1', promptEn: 'Say what you were doing when it started to rain yesterday.', promptVi: 'Nói hôm qua bạn đang làm gì thì trời bắt đầu mưa.', sampleAnswerEn: 'I was walking home when it started to rain.', sampleAnswerVi: 'Mình đang đi bộ về nhà thì trời bắt đầu mưa.', targetSeconds: 5 },
        { id: 'w56-sd2', promptEn: 'Name one habit you used to have as a child.', promptVi: 'Kể 1 thói quen hồi nhỏ bạn từng có.', sampleAnswerEn: 'I used to watch cartoons every morning.', sampleAnswerVi: 'Hồi nhỏ sáng nào mình cũng xem hoạt hình.', targetSeconds: 4 },
        { id: 'w56-sd3', promptEn: 'Answer: Have you ever been to another country?', promptVi: 'Trả lời: Bạn đã từng đi nước ngoài bao giờ chưa?', sampleAnswerEn: 'Yes, I’ve been to Thailand once.', sampleAnswerVi: 'Rồi, mình từng đi Thái Lan một lần.', targetSeconds: 4 },
        { id: 'w56-sd4', promptEn: 'Answer: How long have you studied English?', promptVi: 'Trả lời: Bạn học tiếng Anh bao lâu rồi?', sampleAnswerEn: 'I’ve studied English for almost a year.', sampleAnswerVi: 'Mình học tiếng Anh được gần một năm rồi.', targetSeconds: 4 },
        { id: 'w56-sd5', promptEn: 'Check into a hotel and ask if breakfast is included.', promptVi: 'Check-in khách sạn và hỏi có bao gồm bữa sáng không.', sampleAnswerEn: 'Hi, I have a reservation under Minh. Is breakfast included?', sampleAnswerVi: 'Chào bạn, mình đặt phòng tên Minh. Có bao gồm bữa sáng không?', targetSeconds: 5 },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week56-roleplay',
      title: { vi: 'Checkpoint 5 Nhập vai: Kể chuyện & Lên kế hoạch thực chiến', en: 'Checkpoint 5 Role-Play: Full Past & Present Perfect Chat' },
      subtitle: { vi: 'Hội thoại 5 lượt tổng hợp với bạn đồng hành Jordan', en: '5-turn capstone conversation with Jordan' },
      goal: {
        vi: 'Vận dụng linh hoạt Past Simple, Past Continuous, Used to, Present Perfect và kỹ năng xử lý tình huống du lịch.',
        en: 'Use Past Simple, Past Continuous, Used to, Present Perfect, and travel skills seamlessly.',
      },
      intro: {
        vi: 'Bài kiểm tra nói cuối Module 2! Bạn gặp Jordan ở sân bay sau một chuyến đi. Hãy chia sẻ trải nghiệm, kể một sự cố nhỏ và khoe tiến độ chuẩn bị của bạn nhé!',
        en: 'Module 2 speaking capstone! Chat with Jordan at the airport about your recent trip, a small mishap, and your plans.',
      },
      vocab: [
        { en: 'come a long way', ipa: '/kʌm ə lɔːŋ weɪ/', vi: 'tiến bộ rất nhiều', example: 'You’ve come a long way!' },
      ],
      patterns: [
        {
          en: 'I’ve just [got back]. While I was [checking in], [a small mishap happened], but we sorted it out!',
          vi: 'Mình vừa [về tới]. Lúc đang [check-in], [có sự cố nhỏ xảy ra], nhưng tụi mình đã xử lý ổn thỏa!',
        },
      ],
      pronunciation: [
        {
          sound: 'come a long way',
          tip: {
            vi: 'Nối COME + A: "căm-mơ long wây".',
            en: 'Link COME into A smoothly.',
          },
          example: 'come a long way · sorted it out · already',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hey! Have you been to Da Nang before, or was this your first time?' },
        { speaker: 'B', text: 'I’ve been there twice, actually! Last weekend I stayed at a great hotel by the beach.' },
        { speaker: 'A', text: 'Awesome! Did everything go smoothly?' },
        { speaker: 'B', text: 'Mostly! While I was walking to the museum, my phone died, but a cafe lent me a charger!' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 lượt nhập vai Checkpoint 5 và tự chấm điểm.', en: 'Complete the 5-turn Checkpoint 5 role-play and self-rate.' },
      ],
      voicePromptEn: 'I’ve been there twice! Last weekend, while I was sightseeing, my phone died, but I sorted it out!',
      voicePromptVi: 'Mình tới đó hai lần rồi! Cuối tuần qua lúc đang đi tham quan thì máy hết pin, nhưng mình xử lý ổn rồi!',
      nextDayTeaser: { vi: 'Hoàn thành Module 2! Sẵn sàng bước vào Module 3 (A2 Giao tiếp & Công việc)!', en: 'Module 2 Complete! Ready for Module 3!' },
      rolePlay: {
        scenario: { vi: 'Trò chuyện tổng hợp sau chuyến đi cùng Jordan tại quán cà phê.', en: 'Catching up with Jordan over coffee after a trip, blending all Module 2 skills.' },
        partnerName: 'Jordan',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Hey! Long time no see—I haven’t seen you for ages! How long have you lived in this neighborhood?', vi: 'Chào bạn! Lâu lắm rồi mới gặp! Bạn sống ở khu này bao lâu rồi?' },
          { speaker: 'learner', en: 'I’ve lived here for three years, since 2023. I used to live in a smaller town.', vi: 'Mình sống ở đây được 3 năm rồi, từ năm 2023. Trước đây mình sống ở thị trấn nhỏ hơn.' },
          { speaker: 'partner', en: 'Nice! Have you taken any fun trips recently?', vi: 'Thích thế! Gần đây bạn có đi du lịch đâu vui không?' },
          { speaker: 'learner', en: 'Yes! Two weeks ago, I went to Hoi An. While I was checking into my hotel, I realized I left my charger behind, but the receptionist lent me one!', vi: 'Có chứ! Hai tuần trước mình đi Hội An. Lúc đang check-in khách sạn thì phát hiện để quên sạc, nhưng lễ tân cho mình mượn luôn!' },
          { speaker: 'partner', en: 'Haha, glad you sorted it out! Have you planned your next trip yet?', vi: 'Haha may mà xử lý ổn! Bạn đã lên kế hoạch cho chuyến tiếp theo chưa?' },
          { speaker: 'learner', en: 'Not yet! I’ve already looked at a few museums, and I’ve never been to Hue—hopefully next month!', vi: 'Vẫn chưa! Mình đã xem thử vài bảo tàng rồi, và mình chưa từng đi Huế—hy vọng tháng sau sẽ đi!' },
        ],
      },
      rubricCriteria: [
        { id: 'w56-c1', label: { vi: 'Kết hợp đúng Past Simple, Past Continuous & Used to', en: 'Blended Past Simple, Past Continuous & Used to' }, description: { vi: 'Kể chuyện quá khứ có mốc thời gian, việc xen vào và thói quen xưa.', en: 'Used time markers, interruptions, and past habits accurately.' }, maxPoints: 5 },
        { id: 'w56-c2', label: { vi: 'Dùng chuẩn Present Perfect (ever / never / just / already / yet / for / since)', en: 'Used Present Perfect markers accurately' }, description: { vi: 'Nêu được thời gian gắn bó, trải nghiệm và tiến độ.', en: 'Expressed duration, experiences, and status naturally.' }, maxPoints: 5 },
        { id: 'w56-c3', label: { vi: 'Xử lý tự nhiên tình huống khách sạn, tham quan & sự cố nhỏ', en: 'Handled hotel, sightseeing & mishap context smoothly' }, description: { vi: 'Giao tiếp tự tin, rõ ràng như chuẩn A1→A2.', en: 'Communicated clearly and confidently.' }, maxPoints: 5 },
      ],
    },
  ],
});

export const WEEKS_52_TO_56: LessonDay[] = [
  ...WEEK_52,
  ...WEEK_53,
  ...WEEK_54,
  ...WEEK_55,
  ...WEEK_56,
];
