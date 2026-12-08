import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_34 = buildWeekLessons({
  weekNumber: 34,
  level: 'Level A1 Daily',
  weekTitleVi: 'Điện thoại & Đặt lịch hẹn nâng cao',
  weekTitleEn: 'Phone Calls & Appointments (A1)',
  days: [
    {
      dayNumber: 1,
      slug: 'booking-appointment',
      title: { vi: 'Gọi điện đặt lịch hẹn (I’d like to book…)', en: 'Booking an Appointment by Phone' },
      subtitle: { vi: 'appointment, available, confirm, reschedule, on Friday', en: 'Book appointments politely on the phone' },
      goal: {
        vi: 'Gọi điện xin đặt lịch hẹn vào ngày giờ cụ thể thật rõ ràng.',
        en: 'Book an appointment with a clear date and time.',
      },
      intro: {
        vi: 'Nâng cấp từ A0: không chỉ nghe máy, tuần 34 giúp bạn chủ động gọi điện đặt lịch khám, hẹn gặp khách hoặc dời lịch qua điện thoại!',
        en: 'Level up from A0: initiate phone calls to book, confirm, and reschedule appointments smoothly!',
      },
      vocab: [
        { en: 'appointment', ipa: '/əˈpɔɪnt.mənt/', vi: 'cuộc hẹn', example: "I'd like to make an appointment." },
        { en: 'available', ipa: '/əˈveɪ.lə.bəl/', vi: 'rảnh / còn trống lịch', example: 'Are you available on Thursday?' },
        { en: 'confirm', ipa: '/kənˈfɝːm/', vi: 'xác nhận', example: 'I am calling to confirm our meeting.' },
        { en: 'reschedule', ipa: '/ˌriːˈskedʒ.uːl/', vi: 'dời lịch', example: 'Could we reschedule to Friday?' },
        { en: 'works for me', ipa: '/wɝːks fɔːr miː/', vi: 'phù hợp với tôi', example: '10 a.m. works for me!' },
      ],
      patterns: [
        {
          en: "Hello, I'd like to make an appointment for [Friday morning], please.",
          vi: 'Xin chào, tôi muốn đặt một cuộc hẹn vào [sáng thứ Sáu] ạ.',
        },
      ],
      pronunciation: [
        {
          sound: 'appointment /əˈpɔɪnt.mənt/ · reschedule /ˌriːˈskedʒ.uːl/',
          tip: { vi: 'Appointment nhấn POIN (ơ-POIN-mờnt). Available nhấn VEI (ơ-VÂY-lơ-bồ).', en: 'Stress POIN in ap-POINT-ment and VEI in a-VAIL-able.' },
          example: 'appointment · available · confirm · reschedule',
        },
      ],
      audioLines: [
        "Hello, I'd like to make an appointment for a dental checkup this Friday.",
        'Are you available at 10 a.m. or 2 p.m.?',
        '10 a.m. works for me, thank you!',
        "Great, I'll confirm your booking for Friday at 10.",
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và trả lời câu hỏi kiểm tra.', en: 'Listen and answer the check below.' },
        { vi: 'Thu âm câu xin đặt lịch hẹn cho sáng thứ Sáu.', en: 'Record yourself booking a Friday morning appointment.' },
      ],
      voicePromptEn: "Hello, I'd like to make an appointment for Friday morning. 10 a.m. works for me!",
      voicePromptVi: 'Xin chào, tôi muốn đặt lịch hẹn vào sáng thứ Sáu. 10 giờ sáng phù hợp với tôi ạ!',
      nextDayTeaser: { vi: 'Ngày 2: Nghe cuộc gọi dời lịch hẹn & chép chính tả!', en: 'Day 2: Rescheduling phone call listening!' },
      listeningQuiz: {
        instruction: { vi: 'Khách hàng chọn giờ hẹn nào?', en: 'Which time does the caller choose?' },
        items: [
          {
            id: 'w34d1-q1',
            question: { vi: 'Cuộc hẹn được chốt vào mấy giờ thứ Sáu?', en: 'What time is the Friday appointment?' },
            options: ['9 giờ sáng', '10 giờ sáng', '2 giờ chiều'],
            correctIndex: 1,
            explanation: { vi: 'Audio nói: "10 a.m. works for me, thank you!"', en: 'Friday at 10 a.m.' },
          },
        ],
      },
    },
    {
      dayNumber: 2,
      slug: 'reschedule-phone-listening',
      title: { vi: 'Nghe sâu: Cuộc gọi dời lịch hẹn', en: 'Deep Listening: Rescheduling by Phone' },
      subtitle: { vi: 'Nghe bắt ngày giờ mới & thông tin xác nhận qua điện thoại', en: 'Catch new dates, times & confirmations by ear' },
      goal: {
        vi: 'Nghe chuẩn xác giờ mới khi đối phương xin dời lịch qua điện thoại.',
        en: 'Catch rescheduled dates and times accurately without seeing faces.',
      },
      intro: {
        vi: 'Nghe cuộc gọi của khách hàng xin đổi lịch từ thứ Ba sang thứ Tư nhé!',
        en: 'Listen to a caller moving an appointment from Tuesday to Wednesday!',
      },
      vocab: [
        { en: 'something came up', ipa: '/ˈsʌm.θɪŋ keɪm ʌp/', vi: 'có việc đột xuất', example: 'Sorry, something came up on Tuesday.' },
        { en: 'instead', ipa: '/ɪnˈsted/', vi: 'thay vào đó', example: 'Can we meet on Wednesday instead?' },
      ],
      patterns: [
        {
          en: 'Something came up on [Tuesday]. Could we move it to [Wednesday] instead?',
          vi: 'Hôm [thứ Ba] mình có việc đột xuất. Mình dời sang [thứ Tư] thay thế được không?',
        },
      ],
      pronunciation: [
        {
          sound: 'instead /ɪnˈsted/',
          tip: { vi: 'Nhấn âm 2 STED: in-STÉT.', en: 'Stress STED in in-STEAD.' },
          example: 'something came up · instead · Wednesday',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Good morning, Green Clinic. How may I help you?' },
        { speaker: 'B', text: 'Hi, I have an appointment tomorrow at 2 p.m., but something came up.' },
        { speaker: 'B', text: 'Could we reschedule to Thursday at 3:30 p.m. instead?' },
        { speaker: 'A', text: 'Let me check… Yes, Thursday at 3:30 p.m. is open. Confirmed!' },
      ],
      missionSteps: [
        { vi: 'Nghe 3 lần và trả lời câu hỏi kiểm tra.', en: 'Listen 3 times and complete the check.' },
      ],
      voicePromptEn: 'Hi, something came up tomorrow. Could we reschedule to Thursday at 3:30 p.m. instead?',
      voicePromptVi: 'Chào bạn, ngày mai mình có việc đột xuất. Mình dời sang thứ Năm lúc 3:30 chiều được không?',
      nextDayTeaser: { vi: 'Ngày 3: Xác nhận lại thông tin (Spelling & Numbers) qua điện thoại!', en: 'Day 3: Confirming names & phone numbers!' },
      listeningQuiz: {
        instruction: { vi: 'Lịch hẹn mới được chốt vào lúc nào?', en: 'When is the new appointment?' },
        items: [
          {
            id: 'w34d2-q1',
            question: { vi: 'Giờ hẹn mới là khi nào?', en: 'What is the rescheduled time?' },
            options: ['Thứ Tư lúc 2 giờ chiều', 'Thứ Năm lúc 3:30 chiều', 'Thứ Sáu lúc 10 giờ sáng'],
            correctIndex: 1,
            explanation: { vi: 'Lễ tân xác nhận: "Yes, Thursday at 3:30 p.m. is open. Confirmed!"', en: 'Thursday at 3:30 p.m.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'confirming-details-phone',
      title: { vi: 'Xác nhận tên & số điện thoại qua máy', en: 'Confirming Names & Numbers on the Phone' },
      subtitle: { vi: 'Could you spell that? / Let me repeat that / Double-check', en: 'Verify spelling and numbers clearly' },
      goal: {
        vi: 'Biết đọc lại số điện thoại, đánh vần tên và xác nhận lại thông tin cho chắc.',
        en: 'Repeat numbers and spell names clearly on phone calls.',
      },
      intro: {
        vi: 'Khi nghe điện thoại, đừng ngại nói "Could you repeat that, please?" hoặc tự đọc lại để xác nhận cho chuẩn 100%!',
        en: 'Never hesitate to ask "Could you repeat that, please?" or read numbers back to confirm!',
      },
      vocab: [
        { en: 'spell', ipa: '/spel/', vi: 'đánh vần', example: 'Could you spell your last name?' },
        { en: 'repeat', ipa: '/rɪˈpiːt/', vi: 'nhắc lại', example: 'Could you repeat that, please?' },
      ],
      patterns: [
        {
          en: 'Let me repeat that to be sure: [Thursday at 3:30], right?',
          vi: 'Để mình nhắc lại cho chắc nhé: [thứ Năm lúc 3:30], đúng không?',
        },
      ],
      pronunciation: [
        {
          sound: 'repeat /rɪˈpiːt/ · spell /spel/',
          tip: { vi: 'Repeat nhấn âm 2 PEAT: ri-PIIT.', en: 'Stress PEAT in re-PEAT.' },
          example: 'spell · repeat · confirm · right',
        },
      ],
      audioLines: [
        'Could you spell your name, please? Yes, M-I-N-H.',
        'Let me repeat your number: 090-555-0123. Is that right?',
      ],
      missionSteps: [
        { vi: 'Thu âm đánh vần tên của chính bạn và đọc số điện thoại rõ từng cụm.', en: 'Record spelling your name and reading a phone number.' },
      ],
      voicePromptEn: 'My name is Minh, M-I-N-H. Let me repeat: Thursday at 3:30 p.m., right?',
      voicePromptVi: 'Tên tôi là Minh, M-I-N-H. Để tôi nhắc lại: thứ Năm lúc 3:30 chiều, đúng không?',
      nextDayTeaser: { vi: 'Ngày 4: Mở đầu & kết thúc cuộc gọi chuyên nghiệp!', en: 'Day 4: Polite phone greetings & closings!' },
    },
    {
      dayNumber: 4,
      slug: 'phone-etiquette',
      title: { vi: 'Mở đầu & Kết thúc cuộc gọi tự nhiên', en: 'Natural Phone Openings & Closings' },
      subtitle: { vi: 'Speaking / Calling about… / Thanks for your time!', en: 'Sound warm and clear on phone calls' },
      goal: {
        vi: 'Mở đầu nêu ngay lý do gọi và chào kết thúc lịch sự.',
        en: 'State your purpose clearly and close a call politely.',
      },
      intro: {
        vi: 'Chỉ 2 câu mẫu mở đầu và kết thúc giúp cuộc gọi bằng tiếng Anh của bạn gãy gọn ngay từ giây đầu tiên!',
        en: 'Two crisp frames for opening and closing any phone call!',
      },
      vocab: [
        { en: "I'm calling about…", ipa: '/aɪm ˈkɔː.lɪŋ əˈbaʊt/', vi: 'Tôi gọi về việc…', example: "I'm calling about our meeting." },
        { en: 'Thanks for your time', ipa: '/θæŋks fɔːr jʊr taɪm/', vi: 'Cảm ơn thời gian của bạn', example: 'Thanks for your time, goodbye!' },
      ],
      patterns: [
        {
          en: "Hi, this is [Minh]. I'm calling about [our Friday appointment].",
          vi: 'Xin chào, tôi là [Minh]. Tôi gọi về [lịch hẹn thứ Sáu].',
        },
      ],
      pronunciation: [
        {
          sound: 'calling about',
          tip: { vi: 'Nối mượt calling‿about.', en: 'Link calling‿about smoothly.' },
          example: 'calling about · thanks for your time',
        },
      ],
      audioLines: [
        "Hi, this is Minh. I'm calling about my appointment tomorrow.",
        'Everything is clear now. Thanks for your time, goodbye!',
      ],
      missionSteps: [
        { vi: 'Thu âm phần mở đầu + kết thúc cuộc gọi.', en: 'Record a clean phone opening and closing.' },
      ],
      voicePromptEn: "Hello, this is Minh. I'm calling about my Friday appointment. Thanks for your time!",
      voicePromptVi: 'Xin chào, tôi là Minh. Tôi gọi về lịch hẹn thứ Sáu. Cảm ơn thời gian của bạn!',
      nextDayTeaser: { vi: 'Ngày 5: Thực hành trọn vẹn 1 cuộc gọi đặt lịch!', en: 'Day 5: Full appointment call practice!' },
    },
    {
      dayNumber: 5,
      slug: 'full-appointment-call',
      title: { vi: 'Nối trọn 1 cuộc gọi đặt & xác nhận lịch hẹn', en: 'Full Appointment Call Practice' },
      subtitle: { vi: 'Chào → Nêu lý do → Chốt giờ → Xác nhận → Chào tạm biệt', en: '5-step phone booking flow' },
      goal: {
        vi: 'Tự nói trọn vẹn phía người gọi điện đặt lịch.',
        en: 'Handle the caller side of a full booking call.',
      },
      intro: {
        vi: 'Ghép 5 bước của một cuộc gọi đặt lịch thành 1 đoạn liền mạch!',
        en: 'Combine the 5 steps of a booking call smoothly!',
      },
      vocab: [
        { en: 'That works well', ipa: '/ðæt wɝːks wel/', vi: 'Giờ đó rất ổn', example: '2 p.m.? That works well for me.' },
      ],
      patterns: [
        {
          en: "Hello, this is […]. I'd like to book […]. [10 a.m.] works well. Thank you!",
          vi: 'Xin chào, tôi là […]. Tôi muốn đặt […]. [10 giờ sáng] rất ổn. Cảm ơn!',
        },
      ],
      pronunciation: [
        {
          sound: 'works well',
          tip: { vi: 'Giữ rõ âm /ks/ ở works trước well.', en: 'Keep /ks/ crisp in works before well.' },
          example: 'works well · confirmed · goodbye',
        },
      ],
      audioLines: [
        "Good morning, this is An. I'd like to make an appointment for Tuesday morning.",
        '10:30 a.m. works well for me. Thank you so much for your help!',
      ],
      missionSteps: [
        { vi: 'Thu âm lời gọi đặt lịch hoàn chỉnh.', en: 'Record your complete booking call.' },
      ],
      voicePromptEn: "Good morning, this is An. I'd like to book an appointment for Tuesday at 10:30 a.m. Thank you!",
      voicePromptVi: 'Chào buổi sáng, tôi là An. Tôi muốn đặt lịch hẹn vào thứ Ba lúc 10:30 sáng. Cảm ơn!',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill điện thoại & dời lịch!', en: 'Day 6: Phone Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'week34-drill',
      title: { vi: 'Phản xạ nhanh Đặt & Dời lịch qua điện thoại', en: 'Speed Drill: Phone Appointments' },
      subtitle: { vi: 'Trả lời tình huống gọi điện trong 4–5 giây', en: '4-second phone booking reflexes' },
      goal: {
        vi: 'Phản xạ nhanh khi lễ tân hỏi giờ rảnh và xác nhận lịch.',
        en: 'Respond rapidly to receptionist questions.',
      },
      intro: {
        vi: '4 tình huống gọi điện nhanh — bật phản xạ trả lời ngay!',
        en: '4 quick phone call prompts—answer right away!',
      },
      vocab: [
        { en: 'No problem', ipa: '/noʊ ˈprɑː.bləm/', vi: 'Không vấn đề gì', example: 'Friday instead? No problem!' },
      ],
      patterns: [
        {
          en: '[10 a.m.] works for me!',
          vi: '[10 giờ sáng] phù hợp với tôi!',
        },
      ],
      pronunciation: [
        {
          sound: 'No problem',
          tip: { vi: 'Nhấn âm PRÁ: nâu PRÁ-blờm.', en: 'Stress PROB in NO PROB-lem.' },
          example: 'No problem · works for me · available',
        },
      ],
      audioLines: [
        'Are you available at 10 a.m.? Yes, 10 a.m. works for me!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 4 câu Speed Drill.', en: 'Finish all 4 Speed Drill prompts.' },
      ],
      voicePromptEn: 'Could we reschedule to Thursday at 2 p.m. instead? That works for me!',
      voicePromptVi: 'Mình dời sang thứ Năm lúc 2 giờ chiều được không? Giờ đó phù hợp với mình!',
      nextDayTeaser: { vi: 'Ngày 7: Đóng vai gọi điện đặt lịch hẹn thực chiến!', en: 'Day 7: Phone Booking Role-Play!' },
      speedDrill: [
        { id: 'w34-sd1', promptEn: 'How can I help you today?', promptVi: 'Lễ tân hỏi: Tôi có thể giúp gì cho bạn?', sampleAnswerEn: "I'd like to make an appointment, please.", sampleAnswerVi: 'Tôi muốn đặt một lịch hẹn ạ.', targetSeconds: 4 },
        { id: 'w34-sd2', promptEn: 'Is Friday at 10 a.m. okay for you?', promptVi: 'Thứ Sáu lúc 10 giờ sáng có ổn với bạn không?', sampleAnswerEn: 'Yes, 10 a.m. works for me!', sampleAnswerVi: 'Có ạ, 10 giờ sáng rất ổn!', targetSeconds: 4 },
        { id: 'w34-sd3', promptEn: 'Ask to move Tuesday’s meeting to Wednesday.', promptVi: 'Xin dời lịch thứ Ba sang thứ Tư.', sampleAnswerEn: 'Could we reschedule to Wednesday instead?', sampleAnswerVi: 'Mình dời sang thứ Tư được không?', targetSeconds: 5 },
        { id: 'w34-sd4', promptEn: 'Ask the caller to repeat the time.', promptVi: 'Hỏi người gọi nhắc lại giờ hẹn.', sampleAnswerEn: 'Could you repeat that, please?', sampleAnswerVi: 'Bạn nhắc lại giúp mình được không?', targetSeconds: 4 },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week34-roleplay',
      title: { vi: 'Nhập vai: Gọi điện đặt & xác nhận lịch hẹn', en: 'Role-Play: Booking by Phone' },
      subtitle: { vi: 'Hội thoại 4 lượt với lễ tân phòng khám / văn phòng', en: '4-turn phone appointment dialogue' },
      goal: {
        vi: 'Gọi điện đặt lịch, chọn giờ và xác nhận rõ ràng.',
        en: 'Book, choose a slot, and confirm by phone.',
      },
      intro: {
        vi: 'Đóng vai gọi điện cho lễ tân Rachel để đặt lịch hẹn tuần này nhé!',
        en: 'Call receptionist Rachel to book your appointment this week!',
      },
      vocab: [
        { en: 'See you on Friday!', ipa: '/siː juː ɑːn ˈfraɪ.deɪ/', vi: 'Hẹn gặp vào thứ Sáu!', example: 'Confirmed! See you on Friday.' },
      ],
      patterns: [
        {
          en: "I'd like to book an appointment. [10 a.m.] works for me.",
          vi: 'Tôi muốn đặt lịch hẹn. [10 giờ sáng] phù hợp với tôi.',
        },
      ],
      pronunciation: [
        {
          sound: 'on Friday',
          tip: { vi: 'Nhớ dùng giới từ ON trước thứ trong tuần.', en: 'Always use ON before days of the week.' },
          example: 'on Friday · works for me · confirmed',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Good morning, City Clinic. Rachel speaking!' },
        { speaker: 'B', text: "Hi Rachel, this is Minh. I'd like to book an appointment this week." },
        { speaker: 'A', text: 'Sure! Are you available on Friday at 10 a.m.?' },
        { speaker: 'B', text: 'Yes, Friday at 10 a.m. works for me. Thank you!' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành đóng vai với Rachel và tự đánh giá.', en: 'Complete the role-play and self-rate.' },
      ],
      voicePromptEn: "Hi Rachel, I'd like to book an appointment. Friday at 10 a.m. works for me!",
      voicePromptVi: 'Chào Rachel, tôi muốn đặt lịch hẹn. Thứ Sáu 10 giờ sáng phù hợp với tôi ạ!',
      nextDayTeaser: { vi: 'Tuần 35: Mô tả & So sánh người – vật (-er / more…)!', en: 'Week 35: Describing & Comparing!' },
      rolePlay: {
        scenario: { vi: 'Gọi điện đặt lịch hẹn với lễ tân Rachel.', en: 'Calling receptionist Rachel to book an appointment.' },
        partnerName: 'Rachel',
        learnerRole: 'Người gọi điện (Caller)',
        lines: [
          { speaker: 'partner', en: 'Good morning, Sunny Office! How can I help you?', vi: 'Chào buổi sáng, Sunny Office nghe ạ! Tôi giúp gì được cho bạn?' },
          { speaker: 'learner', en: "Hi, I'd like to make an appointment for Friday morning.", vi: 'Chào bạn, tôi muốn đặt lịch hẹn vào sáng thứ Sáu.' },
          { speaker: 'partner', en: 'Let me check… Is 10:30 a.m. good for you?', vi: 'Để tôi kiểm tra… 10:30 sáng có tiện cho bạn không?' },
          { speaker: 'learner', en: 'Yes, 10:30 a.m. works for me! Thanks for your help.', vi: 'Vâng, 10:30 sáng rất ổn ạ! Cảm ơn bạn nhiều.' },
        ],
      },
      rubricCriteria: [
          { id: 'w34-c1', label: { vi: 'Dùng lịch sự I’d like to make an appointment', en: 'Used I’d like to make an appointment' }, description: { vi: 'Tự đánh giá mức độ trôi chảy khi thực hành.', en: 'Self-assess your fluency during practice.' }, maxPoints: 5 },
          { id: 'w34-c2', label: { vi: 'Chốt đúng giờ & ngày bằng works for me', en: 'Confirmed slot clearly with works for me' }, description: { vi: 'Tự đánh giá mức độ trôi chảy khi thực hành.', en: 'Self-assess your fluency during practice.' }, maxPoints: 5 },
        ],
    },
  ],
});

const WEEK_35 = buildWeekLessons({
  weekNumber: 35,
  level: 'Level A1 Daily',
  weekTitleVi: 'Mô tả & So sánh người – vật',
  weekTitleEn: 'Describing & Comparing',
  days: [
    {
      dayNumber: 1,
      slug: 'comparatives-short',
      title: { vi: 'So sánh hơn với tính từ ngắn (-er than)', en: 'Short Comparatives (-er than)' },
      subtitle: { vi: 'bigger, smaller, faster, cheaper, warmer, busier', en: 'Compare two places or things with -er than' },
      goal: {
        vi: 'So sánh 2 thành phố, 2 món đồ bằng tính từ ngắn thêm -er + than.',
        en: 'Compare two places or items with -er than.',
      },
      intro: {
        vi: 'Để so sánh 2 thứ bằng tính từ ngắn (1 âm tiết như big, fast, cheap), chỉ cần thêm -er + than: "Ho Chi Minh City is bigger than Da Lat."',
        en: 'To compare two things with short adjectives, add -er + than: "bigger than", "faster than", "cheaper than"!',
      },
      vocab: [
        { en: 'bigger than', ipa: '/ˈbɪɡ.ɚ ðæn/', vi: 'lớn hơn', example: 'Hanoi is bigger than Da Lat.' },
        { en: 'cheaper than', ipa: '/ˈtʃiː.pɚ ðæn/', vi: 'rẻ hơn', example: 'The bus is cheaper than a taxi.' },
        { en: 'faster than', ipa: '/ˈfæs.tɚ ðæn/', vi: 'nhanh hơn', example: 'A plane is faster than a train.' },
        { en: 'quieter than', ipa: '/ˈkwaɪ.ə.t̬ɚ ðæn/', vi: 'yên tĩnh hơn', example: 'My hometown is quieter than the city.' },
        { en: 'warmer / cooler', ipa: '/ˈwɔːr.mɚ/ · /ˈkuː.lɚ/', vi: 'ấm hơn / mát hơn', example: 'Da Lat is cooler than Saigon.' },
      ],
      patterns: [
        {
          en: '[City A] is [cooler and quieter] than [City B].',
          vi: '[Thành phố A] [mát hơn và yên tĩnh hơn] [Thành phố B].',
        },
      ],
      pronunciation: [
        {
          sound: '-er than /ɚ ðən/',
          tip: { vi: 'Than đọc nhẹ là /ðən/ (đờn), không nhấn mạnh.', en: 'Keep "than" light as /ðən/.' },
          example: 'bigger than · cheaper than · cooler than',
        },
      ],
      audioLines: [
        'Ho Chi Minh City is bigger and busier than Da Lat.',
        'Da Lat is cooler and quieter than Ho Chi Minh City.',
        'Taking the bus is cheaper than taking a taxi.',
        'Going by plane is much faster than going by train.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và trả lời câu hỏi kiểm tra.', en: 'Listen and complete the quiz.' },
        { vi: 'Thu âm 2 câu so sánh 2 thành phố hoặc 2 phương tiện.', en: 'Record 2 comparisons of cities or transport.' },
      ],
      voicePromptEn: 'Da Lat is cooler and quieter than Ho Chi Minh City. Taking a plane is faster than a train.',
      voicePromptVi: 'Đà Lạt mát hơn và yên tĩnh hơn TP.HCM. Đi máy bay nhanh hơn đi tàu.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe so sánh 2 căn hộ & 2 quán cà phê!', en: 'Day 2: Comparing two apartments listening!' },
      listeningQuiz: {
        instruction: { vi: 'Theo audio, Đà Lạt thế nào so với TP.HCM?', en: 'How does Da Lat compare to Ho Chi Minh City?' },
        items: [
          {
            id: 'w35d1-q1',
            question: { vi: 'Đà Lạt như thế nào?', en: 'What is Da Lat like?' },
            options: ['Lớn hơn và ồn ào hơn', 'Mát hơn và yên tĩnh hơn', 'Đắt hơn'],
            correctIndex: 1,
            explanation: { vi: 'Audio nói: "Da Lat is cooler and quieter than Ho Chi Minh City."', en: 'Cooler and quieter.' },
          },
        ],
      },
    },
    {
      dayNumber: 2,
      slug: 'comparing-places-listening',
      title: { vi: 'Nghe sâu: So sánh 2 lựa chọn (more… than / better)', en: 'Deep Listening: Comparing Two Choices' },
      subtitle: { vi: 'more comfortable, more convenient, better, worse', en: 'Hear long-adjective comparisons & better/worse' },
      goal: {
        vi: 'Nghe hiểu so sánh tính từ dài (more + adj + than) và bất quy tắc (better).',
        en: 'Understand more… than and irregular better/worse.',
      },
      intro: {
        vi: 'Với tính từ dài (2–3 âm tiết trở lên như comfortable, expensive, convenient), ta không thêm -er mà đặt MORE phía trước!',
        en: 'For longer adjectives (comfortable, expensive, convenient), put MORE in front instead of -er!',
      },
      vocab: [
        { en: 'more comfortable', ipa: '/mɔːr ˈkʌm.fɚ.t̬ə.bəl/', vi: 'thoải mái hơn', example: 'The new sofa is more comfortable.' },
        { en: 'more expensive', ipa: '/mɔːr ɪkˈspen.sɪv/', vi: 'đắt hơn', example: 'That hotel is more expensive.' },
        { en: 'better than', ipa: '/ˈbet̬.ɚ ðæn/', vi: 'tốt hơn', example: 'This café is better than that one.' },
      ],
      patterns: [
        {
          en: 'Option A is [more comfortable], and the coffee is [better].',
          vi: 'Lựa chọn A [thoải mái hơn], và cà phê cũng [ngon hơn].',
        },
      ],
      pronunciation: [
        {
          sound: 'comfortable /ˈkʌm.fɚ.t̬ə.bəl/',
          tip: { vi: 'Đọc gọn 3–4 nhịp: CĂM-fơ-tơ-bồ (không đọc "com-pho-tây-bồ").', en: 'Stress COM: KUMF-ter-bul.' },
          example: 'more comfortable · more expensive · better',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Which apartment do you like better, A or B?' },
        { speaker: 'B', text: 'Apartment A is smaller, but it is quieter and closer to work.' },
        { speaker: 'A', text: 'What about Apartment B?' },
        { speaker: 'B', text: 'Apartment B is more modern, but it is also more expensive.' },
      ],
      missionSteps: [
        { vi: 'Nghe 3 lượt và trả lời câu hỏi.', en: 'Listen 3 times and answer the check.' },
      ],
      voicePromptEn: 'Apartment A is quieter and closer to work, while Apartment B is more modern and more expensive.',
      voicePromptVi: 'Căn hộ A yên tĩnh hơn và gần chỗ làm hơn, còn căn hộ B hiện đại hơn nhưng đắt hơn.',
      nextDayTeaser: { vi: 'Ngày 3: So sánh người & tính cách (taller, friendlier)!', en: 'Day 3: Describing & comparing people!' },
      listeningQuiz: {
        instruction: { vi: 'Căn hộ B có ưu và nhược điểm gì?', en: 'What are the pros and cons of Apartment B?' },
        items: [
          {
            id: 'w35d2-q1',
            question: { vi: 'Căn hộ B như thế nào?', en: 'What is Apartment B like?' },
            options: ['Nhỏ hơn nhưng rẻ hơn', 'Hiện đại hơn nhưng đắt hơn', 'Yên tĩnh hơn và gần chỗ làm'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói: "Apartment B is more modern, but it is also more expensive."', en: 'More modern, but more expensive.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'comparing-people',
      title: { vi: 'Mô tả & So sánh ngoại hình – tính cách', en: 'Describing & Comparing People' },
      subtitle: { vi: 'taller, younger, friendlier, more patient', en: 'Compare two family members or friends kindly' },
      goal: {
        vi: 'So sánh nhẹ nhàng 2 thành viên trong gia đình hoặc bạn bè.',
        en: 'Compare two friends or family members naturally.',
      },
      intro: {
        vi: 'Thử áp dụng vào chính gia đình bạn: ai cao hơn, ai trầm tính hơn, ai hài hước hơn!',
        en: 'Practice comparing two people you know well!',
      },
      vocab: [
        { en: 'taller / shorter', ipa: '/ˈtɔː.lɚ/ · /ˈʃɔːr.tɚ/', vi: 'cao hơn / thấp hơn', example: 'My brother is taller than me.' },
        { en: 'friendlier', ipa: '/ˈfrend.li.ɚ/', vi: 'thân thiện hơn', example: 'She is friendlier than anyone.' },
        { en: 'more patient', ipa: '/mɔːr ˈpeɪ.ʃənt/', vi: 'kiên nhẫn hơn', example: 'My mom is more patient than my dad.' },
      ],
      patterns: [
        {
          en: 'My [brother] is [taller] than me, and my [mom] is [more patient].',
          vi: '[Anh trai] mình [cao hơn] mình, còn [mẹ] mình [kiên nhẫn hơn].',
        },
      ],
      pronunciation: [
        {
          sound: 'patient /ˈpeɪ.ʃənt/',
          tip: { vi: 'Âm -tient đọc là /ʃənt/: PÂY-shờnt.', en: 'Pronounce -tient as /ʃənt/: PAY-shunt.' },
          example: 'taller · friendlier · more patient',
        },
      ],
      audioLines: [
        'My younger brother is taller than me now!',
        'My sister is funnier and more outgoing, while I am quieter.',
      ],
      missionSteps: [
        { vi: 'Thu âm 2 câu so sánh 2 người trong gia đình hoặc bạn bè.', en: 'Record 2 sentences comparing two people you know.' },
      ],
      voicePromptEn: 'My brother is taller than me, and my sister is friendlier and funnier than me.',
      voicePromptVi: 'Anh trai mình cao hơn mình, còn chị gái mình thân thiện và hài hước hơn mình.',
      nextDayTeaser: { vi: 'Ngày 4: Chọn lựa giữa 2 món đồ / 2 sản phẩm!', en: 'Day 4: Comparing two products!' },
    },
    {
      dayNumber: 4,
      slug: 'comparing-products',
      title: { vi: 'So sánh 2 sản phẩm để chọn mua', en: 'Comparing Products & Making a Choice' },
      subtitle: { vi: 'lighter, better quality, easier to use', en: 'Compare options when shopping' },
      goal: {
        vi: 'Nêu được lý do chọn món A thay vì món B.',
        en: 'Explain why you prefer one option over another.',
      },
      intro: {
        vi: 'Khi mua điện thoại, laptop hay quần áo, kỹ năng so sánh giúp bạn giải thích rõ ràng vì sao mình chọn món nào!',
        en: 'When shopping, comparisons explain clearly why you choose A over B!',
      },
      vocab: [
        { en: 'lighter', ipa: '/ˈlaɪ.t̬ɚ/', vi: 'nhẹ hơn', example: 'This laptop is lighter than my old one.' },
        { en: 'easier', ipa: '/ˈiː.zi.ɚ/', vi: 'dễ hơn', example: 'This app is easier to use.' },
      ],
      patterns: [
        {
          en: "I'll choose this one because it is [lighter] and [easier to use].",
          vi: 'Mình chọn cái này vì nó [nhẹ hơn] và [dễ dùng hơn].',
        },
      ],
      pronunciation: [
        {
          sound: 'easier /ˈiː.zi.ɚ/',
          tip: { vi: 'Đọc mượt 3 nhịp: I-zi-ờ.', en: 'Smooth 3 syllables: EE-zee-er.' },
          example: 'lighter · easier · better · cheaper',
        },
      ],
      audioLines: [
        'This backpack is lighter and more comfortable than the black one.',
        'That phone is cheaper, and the camera is better!',
      ],
      missionSteps: [
        { vi: 'Thu âm 2 câu so sánh 2 món đồ bạn đang dùng.', en: 'Record 2 comparisons of items you use.' },
      ],
      voicePromptEn: 'My new phone is lighter, faster, and easier to use than my old one.',
      voicePromptVi: 'Điện thoại mới của mình nhẹ hơn, nhanh hơn và dễ dùng hơn cái cũ.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói so sánh 2 thành phố trong 1 phút!', en: 'Day 5: Compare two cities in 1 minute!' },
    },
    {
      dayNumber: 5,
      slug: 'compare-two-cities',
      title: { vi: 'Bài nói 1 phút: So sánh 2 thành phố', en: '1-Minute Talk: Comparing Two Cities' },
      subtitle: { vi: 'Kết hợp -er than, more… than và ý kiến cá nhân', en: 'Compare weather, pace, food, and cost' },
      goal: {
        vi: 'Nói liền mạch 5–6 câu so sánh 2 thành phố bạn biết.',
        en: 'Compare two cities smoothly in 5–6 sentences.',
      },
      intro: {
        vi: 'Hãy so sánh 2 nơi bạn yêu thích (ví dụ: Hà Nội và Đà Nẵng, hoặc quê bạn và thành phố lớn)!',
        en: 'Compare two places you know well (e.g., Hanoi vs Da Nang, or your hometown vs a big city)!',
      },
      vocab: [
        { en: 'on the other hand', ipa: '/ɑːn ði ˈʌð.ɚ hænd/', vi: 'mặt khác', example: 'On the other hand, Da Nang is quieter.' },
      ],
      patterns: [
        {
          en: '[City A] is [bigger and busier] than [City B]. On the other hand, [City B] is [cleaner and more relaxing].',
          vi: '[Thành phố A] [lớn và nhộn nhịp hơn] [Thành phố B]. Mặt khác, [Thành phố B] [sạch và thư giãn hơn].',
        },
      ],
      pronunciation: [
        {
          sound: 'on the other hand',
          tip: { vi: 'Nối the‿other thành "đi-Á-đờ".', en: 'Pronounce "the" as /ði/ before "other".' },
          example: 'on the other hand · busier · relaxing',
        },
      ],
      audioLines: [
        'Ho Chi Minh City is bigger and more exciting than Da Lat.',
        'On the other hand, Da Lat is cooler, greener, and much quieter.',
        'I like both cities, depending on the season!',
      ],
      missionSteps: [
        { vi: 'Thu âm bài nói 1 phút so sánh 2 thành phố.', en: 'Record your 1-minute city comparison.' },
      ],
      voicePromptEn: 'Ho Chi Minh City is bigger and busier than Da Lat. On the other hand, Da Lat is cooler and quieter.',
      voicePromptVi: 'TP.HCM lớn và nhộn nhịp hơn Đà Lạt. Mặt khác, Đà Lạt mát mẻ và yên tĩnh hơn.',
      nextDayTeaser: { vi: 'Ngày 6: Phản xạ nhanh so sánh hơn!', en: 'Day 6: Comparatives Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'week35-drill',
      title: { vi: 'Phản xạ nhanh So sánh hơn', en: 'Speed Drill: Comparatives' },
      subtitle: { vi: '-er than vs more… than vs better', en: 'Compare two items in under 4 seconds' },
      goal: {
        vi: 'Bật ngay dạng so sánh đúng cho cả tính từ ngắn và dài.',
        en: 'Pick -er vs more… accurately at speed.',
      },
      intro: {
        vi: '4 câu hỏi so sánh nhanh — bật miệng trả lời ngay nhé!',
        en: '4 quick comparison prompts—answer aloud!',
      },
      vocab: [
        { en: 'worse', ipa: '/wɝːs/', vi: 'tệ hơn', example: 'The traffic today is worse than yesterday.' },
      ],
      patterns: [
        {
          en: '[A] is [faster / more convenient] than [B].',
          vi: '[A] [nhanh hơn / tiện hơn] [B].',
        },
      ],
      pronunciation: [
        {
          sound: 'worse /wɝːs/',
          tip: { vi: 'Tròn môi /w/, uốn lưỡi /ɝː/ rồi xì nhẹ /s/.', en: 'Finish worse with a clean /s/.' },
          example: 'worse · better · faster · more expensive',
        },
      ],
      audioLines: [
        'Which is faster, a plane or a train? A plane is much faster!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 4 câu Speed Drill.', en: 'Complete all 4 Speed Drill prompts.' },
      ],
      voicePromptEn: 'A plane is faster than a train, and a bus is cheaper than a taxi.',
      voicePromptVi: 'Máy bay nhanh hơn tàu hỏa, và xe buýt rẻ hơn taxi.',
      nextDayTeaser: { vi: 'Ngày 7: Đóng vai tư vấn chọn quán / chọn chỗ ở!', en: 'Day 7: Comparing Choices Role-Play!' },
      speedDrill: [
        { id: 'w35-sd1', promptEn: 'Which is faster: a plane or a train?', promptVi: 'Máy bay hay tàu hỏa nhanh hơn?', sampleAnswerEn: 'A plane is faster than a train.', sampleAnswerVi: 'Máy bay nhanh hơn tàu hỏa.', targetSeconds: 4 },
        { id: 'w35-sd2', promptEn: 'Which is cheaper: a bus or a taxi?', promptVi: 'Xe buýt hay taxi rẻ hơn?', sampleAnswerEn: 'A bus is cheaper than a taxi.', sampleAnswerVi: 'Xe buýt rẻ hơn taxi.', targetSeconds: 4 },
        { id: 'w35-sd3', promptEn: 'Compare your hometown with a big city.', promptVi: 'So sánh quê bạn với thành phố lớn.', sampleAnswerEn: 'My hometown is quieter and cooler.', sampleAnswerVi: 'Quê mình yên tĩnh và mát hơn.', targetSeconds: 5 },
        { id: 'w35-sd4', promptEn: 'Is your English better now than 3 months ago?', promptVi: 'Tiếng Anh hiện tại có tốt hơn 3 tháng trước không?', sampleAnswerEn: 'Yes, it is much better now!', sampleAnswerVi: 'Có chứ, tốt hơn nhiều rồi!', targetSeconds: 4 },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week35-roleplay',
      title: { vi: 'Nhập vai: Bàn bạc chọn quán ăn / địa điểm', en: 'Role-Play: Comparing Two Places' },
      subtitle: { vi: 'So sánh 2 lựa chọn và chốt nơi phù hợp nhất', en: '4-turn comparison & decision dialogue' },
      goal: {
        vi: 'Biết đưa ra ưu nhược điểm bằng câu so sánh để chốt chọn chỗ đi.',
        en: 'Compare two places naturally to make a group decision.',
      },
      intro: {
        vi: 'Cùng người bạn Maya chọn xem tối nay nên đi quán A hay quán B nhé!',
        en: 'Help your friend Maya decide between Place A and Place B!',
      },
      vocab: [
        { en: "Let's go with…", ipa: '/lets ɡoʊ wɪð/', vi: 'Chọn … đi', example: "Let's go with the quieter café!" },
      ],
      patterns: [
        {
          en: "Place A is [closer and cheaper], so let's go with Place A.",
          vi: 'Chỗ A [gần hơn và rẻ hơn], nên tụi mình chọn chỗ A đi.',
        },
      ],
      pronunciation: [
        {
          sound: "Let's go with…",
          tip: { vi: 'Nhấn GO và giữ âm cuối /ð/ nhẹ ở with.', en: 'Keep "with" crisp at the end.' },
          example: "Let's go with · closer · quieter",
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Should we go to the new café or the corner coffee shop?' },
        { speaker: 'B', text: 'The new café is bigger, but the corner shop is quieter and cheaper.' },
        { speaker: 'A', text: 'Good point! And the coffee there is better too.' },
        { speaker: 'B', text: "True! Let's go with the corner shop." },
      ],
      missionSteps: [
        { vi: 'Hoàn thành đóng vai với Maya và tự đánh giá.', en: 'Finish the role-play and self-assess.' },
      ],
      voicePromptEn: "The corner café is quieter, closer, and cheaper, so let's go with that one!",
      voicePromptVi: 'Quán góc phố yên tĩnh hơn, gần hơn và rẻ hơn, nên mình chọn quán đó đi!',
      nextDayTeaser: { vi: 'Tuần 36: Tuần cuối cùng · Tổng kết & Tốt nghiệp CEFR A1!', en: 'Week 36: Final Review & CEFR A1 Graduation!' },
      rolePlay: {
        scenario: { vi: 'Cùng Maya chọn giữa 2 quán ăn trưa.', en: 'Deciding between two lunch spots with Maya.' },
        partnerName: 'Maya',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Where should we eat lunch—the food court or the noodle shop?', vi: 'Trưa nay ăn đâu đây — khu ẩm thực hay quán mì?' },
          { speaker: 'learner', en: 'The noodle shop is closer and cheaper than the food court.', vi: 'Quán mì gần hơn và rẻ hơn khu ẩm thực.' },
          { speaker: 'partner', en: 'True! Is it quieter too?', vi: 'Đúng rồi! Ở đó có yên tĩnh hơn không?' },
          { speaker: 'learner', en: "Yes, much quieter! Let's go with the noodle shop.", vi: 'Có, yên tĩnh hơn nhiều! Chọn quán mì đi.' },
        ],
      },
      rubricCriteria: [
          { id: 'w35-c1', label: { vi: 'Dùng đúng -er than cho từ ngắn và more… than cho từ dài', en: 'Used -er than and more… than accurately' }, description: { vi: 'Tự đánh giá mức độ trôi chảy khi thực hành.', en: 'Self-assess your fluency during practice.' }, maxPoints: 5 },
          { id: 'w35-c2', label: { vi: 'Dùng được better / worse khi so sánh', en: 'Used better/worse naturally' }, description: { vi: 'Tự đánh giá mức độ trôi chảy khi thực hành.', en: 'Self-assess your fluency during practice.' }, maxPoints: 5 },
        ],
    },
  ],
});

const WEEK_36 = buildWeekLessons({
  weekNumber: 36,
  level: 'Level A1 Daily',
  weekTitleVi: 'Tổng kết & Kiểm tra tốt nghiệp A1',
  weekTitleEn: 'Final Review & CEFR A1 Test',
  days: [
    {
      dayNumber: 1,
      slug: 'a1-final-vocab-review',
      title: { vi: 'Tổng ôn 1: Chủ đề Bản thân, Gia đình & Thói quen', en: 'A1 Review 1: Self, Family & Daily Life' },
      subtitle: { vi: 'Ôn lại mạch nói tự tin về bản thân và gia đình (Tuần 13–18)', en: 'Consolidate Weeks 13–18 core fluency' },
      goal: {
        vi: 'Giới thiệu bản thân, gia đình và thói quen hằng ngày thật tự nhiên.',
        en: 'Speak smoothly about yourself, family, and routines.',
      },
      intro: {
        vi: 'Chúc mừng bạn đã đi tới Tuần 36 — tuần tốt nghiệp chặng A1 Daily! Hôm nay ôn lại 100% mạch nói về bản thân, gia đình và thói quen.',
        en: 'Congrats on reaching Week 36—your CEFR A1 graduation week! Today we review self, family, and daily routines.',
      },
      vocab: [
        { en: 'proud of', ipa: '/praʊd əv/', vi: 'tự hào về', example: 'I am proud of my progress.' },
        { en: 'every single day', ipa: '/ˈev.ri ˈsɪŋ.ɡəl deɪ/', vi: 'mỗi ngày', example: 'I practiced English every single day.' },
      ],
      patterns: [
        {
          en: 'I live in […], work as […], and usually […].',
          vi: 'Mình sống ở […], làm […], và thường […].',
        },
      ],
      pronunciation: [
        {
          sound: 'proud of /praʊd əv/',
          tip: { vi: 'Nối mượt proud‿of.', en: 'Link proud‿of smoothly.' },
          example: 'proud of · progress · every day',
        },
      ],
      audioLines: [
        'Hi! My name is An, and I live in Ho Chi Minh City with my family.',
        'I work at an office, and every evening I practice English for 20 minutes.',
        'I am really proud of my progress!',
      ],
      missionSteps: [
        { vi: 'Nghe đoạn mẫu và làm bài kiểm tra tổng hợp.', en: 'Listen and complete the review check.' },
        { vi: 'Thu âm 3 câu giới thiệu bản thân + gia đình + thói quen.', en: 'Record 3 sentences about yourself, family, and routine.' },
      ],
      voicePromptEn: 'Hi, I live in Vietnam with my family. Every day I practice English, and I am proud of my progress!',
      voicePromptVi: 'Chào bạn, mình sống ở Việt Nam cùng gia đình. Mỗi ngày mình luyện tiếng Anh và rất tự hào về tiến bộ của mình!',
      nextDayTeaser: { vi: 'Ngày 2: Bài nghe tổng hợp tốt nghiệp A1 (3 chủ đề)!', en: 'Day 2: A1 Graduation Listening Check!' },
      listeningQuiz: {
        instruction: { vi: 'Người nói luyện tiếng Anh mỗi tối bao lâu?', en: 'How long does the speaker practice each evening?' },
        items: [
          {
            id: 'w36d1-q1',
            question: { vi: 'Thời lượng luyện tiếng Anh mỗi tối là bao lâu?', en: 'How many minutes per evening?' },
            options: ['10 phút', '20 phút', '60 phút'],
            correctIndex: 1,
            explanation: { vi: 'Audio nói: "...every evening I practice English for 20 minutes."', en: '20 minutes.' },
          },
        ],
      },
    },
    {
      dayNumber: 2,
      slug: 'a1-graduation-listening',
      title: { vi: 'Kiểm tra Nghe tổng hợp chuẩn CEFR A1', en: 'CEFR A1 Final Listening Check' },
      subtitle: { vi: 'Nghe hiểu câu chuyện gộp Quá khứ, Hiện tại & Tương lai', en: 'Understand a multi-tense A1 story by ear' },
      goal: {
        vi: 'Nghe bắt được thông tin chính trong đoạn nói dài 45–60 giây.',
        en: 'Catch key details in a 45–60 second A1 talk.',
      },
      intro: {
        vi: 'Nghe một đoạn chia sẻ đầy đủ của học viên A1 về hành trình học và kế hoạch sắp tới!',
        en: 'Listen to a complete A1 story combining past, present, and future!',
      },
      vocab: [
        { en: 'confident', ipa: '/ˈkɑːn.fə.dənt/', vi: 'tự tin', example: 'Now I feel much more confident!' },
        { en: 'keep going', ipa: '/kiːp ˈɡoʊ.ɪŋ/', vi: 'tiếp tục cố gắng', example: "I'm going to keep going!" },
      ],
      patterns: [
        {
          en: 'Six months ago I [couldn’t speak]. Now I am [more confident], and next year I’m going to […].',
          vi: '6 tháng trước mình [chưa nói được]. Giờ mình [tự tin hơn], và năm tới mình sẽ […].',
        },
      ],
      pronunciation: [
        {
          sound: 'confident /ˈkɑːn.fə.dənt/',
          tip: { vi: 'Nhấn âm đầu CON: CON-fơ-đờnt.', en: 'Stress CON in CON-fi-dent.' },
          example: 'confident · keep going · progress',
        },
      ],
      audioLines: [
        'Nine months ago, I started learning English from zero.',
        'At first, I was shy and could only say a few words.',
        'Last month, I ordered food in English and talked on the phone for work!',
        "Now I feel much more confident, and next month I'm going to start Level A2.",
      ],
      missionSteps: [
        { vi: 'Nghe 3 lần và trả lời câu hỏi kiểm tra tốt nghiệp.', en: 'Listen 3 times and answer the graduation check.' },
      ],
      voicePromptEn: "Nine months ago I started from zero. Now I feel much more confident, and I'm going to keep going!",
      voicePromptVi: '9 tháng trước mình bắt đầu từ con số 0. Giờ mình tự tin hơn nhiều và sẽ tiếp tục tiến lên!',
      nextDayTeaser: { vi: 'Ngày 3: Tổng ôn toàn bộ tình huống Đời sống & Công sở!', en: 'Day 3: Life & Workplace Survival Review!' },
      listeningQuiz: {
        instruction: { vi: 'Tháng trước người nói đã làm được việc gì bằng tiếng Anh?', en: 'What did the speaker do in English last month?' },
        items: [
          {
            id: 'w36d2-q1',
            question: { vi: 'Tháng trước người nói đã làm gì?', en: 'What happened last month?' },
            options: ['Đi thi đại học', 'Gọi đồ ăn và nghe điện thoại công việc bằng tiếng Anh', 'Chuyển sang nước ngoài sống'],
            correctIndex: 1,
            explanation: { vi: 'Audio nói: "Last month, I ordered food in English and talked on the phone for work!"', en: 'Ordered food and talked on the phone for work.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'a1-survival-review',
      title: { vi: 'Tổng ôn 2: Tình huống Đời sống & Công sở', en: 'A1 Review 2: Everyday & Work Situations' },
      subtitle: { vi: 'Gọi món · Chỉ đường · Hiệu thuốc · Nhờ vả · Đặt lịch', en: 'Review café, directions, health, work & phone' },
      goal: {
        vi: 'Phản xạ trôi chảy cả 5 tình huống giao tiếp thiết yếu của trình độ A1.',
        en: 'Navigate all 5 core A1 everyday & workplace scenarios.',
      },
      intro: {
        vi: 'Ôn nhanh 5 câu "bảo bối" cho 5 tình huống thực tế hay gặp nhất!',
        en: 'Review 5 essential survival lines for real life!',
      },
      vocab: [
        { en: 'Excuse me', ipa: '/ɪkˈskjuːz miː/', vi: 'Xin lỗi / Cho mình hỏi', example: 'Excuse me, how do I get to the station?' },
      ],
      patterns: [
        {
          en: "I'd like… / Could you…? / You should… / Let's go with…",
          vi: 'Tôi muốn… / Bạn giúp tôi… / Bạn nên… / Chọn cái này đi…',
        },
      ],
      pronunciation: [
        {
          sound: 'Excuse me /ɪkˈskjuːz miː/',
          tip: { vi: 'Giữ âm /z/ nhẹ ở cuối excuse.', en: 'Keep /z/ soft in excuse.' },
          example: "Excuse me · I'd like · Could you",
        },
      ],
      audioLines: [
        "Hi, I'd like an iced coffee, please.",
        'Excuse me, where is the nearest subway station?',
        'Could you please check this file by 3 p.m.?',
      ],
      missionSteps: [
        { vi: 'Đọc to và thu âm 3 câu tình huống trên thật tự nhiên.', en: 'Record the 3 survival lines naturally.' },
      ],
      voicePromptEn: "I'd like an iced coffee, please. Could you check this file? Let's meet at 10 a.m.!",
      voicePromptVi: 'Cho mình một cà phê đá nhé. Bạn kiểm tra giúp file này được không? Hẹn gặp lúc 10 giờ sáng nhé!',
      nextDayTeaser: { vi: 'Ngày 4: Kiểm tra ngữ pháp lõi A1 (Hiện tại – Quá khứ – Tương lai – So sánh)!', en: 'Day 4: A1 Core Grammar Check!' },
    },
    {
      dayNumber: 4,
      slug: 'a1-grammar-synthesis',
      title: { vi: 'Tổng ôn 3: 4 trụ cột ngữ pháp A1', en: 'A1 Review 3: 4 Grammar Pillars' },
      subtitle: { vi: 'Hiện tại đơn · Tiếp diễn · Quá khứ · Tương lai & So sánh', en: 'Present, continuous, past, future & comparatives' },
      goal: {
        vi: 'Nói đúng cấu trúc cả 4 thì và câu so sánh trong giao tiếp thật.',
        en: 'Apply all 4 tenses and comparatives accurately.',
      },
      intro: {
        vi: 'Kiểm tra lại toàn bộ 4 trụ cột ngữ pháp đã học qua 36 tuần bằng 4 câu nói gọn!',
        en: 'Verify all 4 grammar pillars in 4 crisp spoken sentences!',
      },
      vocab: [
        { en: 'compared to', ipa: '/kəmˈperd tuː/', vi: 'so với', example: 'My English is better compared to last year.' },
      ],
      patterns: [
        {
          en: 'I usually […]. Right now I am […]. Yesterday I […]. Next week I am going to […].',
          vi: 'Thường ngày mình […]. Ngay lúc này mình đang […]. Hôm qua mình […]. Tuần tới mình sẽ […].',
        },
      ],
      pronunciation: [
        {
          sound: 'compared to',
          tip: { vi: 'Nhấn âm PERD: còm-PERD tu.', en: 'Stress PARED in com-PARED.' },
          example: 'usually · right now · yesterday · next week',
        },
      ],
      audioLines: [
        'Usually I study in the evening.',
        'Right now I am speaking English out loud.',
        'Yesterday I practiced for 20 minutes, and tomorrow I am going to review my Error Bank!',
      ],
      missionSteps: [
        { vi: 'Thu âm 4 câu tự nói về bản thân qua 4 mốc thời gian.', en: 'Record 4 personal sentences across all 4 frames.' },
      ],
      voicePromptEn: 'Usually I drink coffee. Right now I am practicing English. Yesterday I called my friend. Next week I am going to start Level A2.',
      voicePromptVi: 'Thường ngày mình uống cà phê. Bây giờ mình đang luyện tiếng Anh. Hôm qua mình gọi cho bạn. Tuần tới mình sẽ học lên A2.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói tốt nghiệp 3 phút chuẩn CEFR A1!', en: 'Day 5: 3-Minute CEFR A1 Graduation Speech!' },
    },
    {
      dayNumber: 5,
      slug: 'a1-3min-graduation-speech',
      title: { vi: 'Bài nói tốt nghiệp CEFR A1 (2–3 phút)', en: 'CEFR A1 Graduation Speech (2–3 Min)' },
      subtitle: { vi: 'Bản thân · Gia đình · Công việc · Chuyến đi · Kế hoạch lên A2', en: 'Self, family, work, travel & future plans' },
      goal: {
        vi: 'Hoàn thành bài nói tổng kết 2–3 phút tự tin không cần nhìn script.',
        en: 'Deliver a confident 2–3 minute A1 graduation speech.',
      },
      intro: {
        vi: 'Khoảnh khắc tuyệt vời nhất của hành trình 36 tuần: tự tin nói tiếng Anh 2–3 phút liền mạch về cuộc sống của chính bạn!',
        en: 'The highlight of your 36-week journey: speaking smoothly for 2–3 minutes about your own life!',
      },
      vocab: [
        { en: 'journey', ipa: '/ˈdʒɝː.ni/', vi: 'hành trình', example: 'This learning journey was amazing.' },
      ],
      patterns: [
        {
          en: "My name is […]. I'm from […]. In my free time I like […]. Last month I […]. Next year I'm going to […].",
          vi: 'Mình tên là […]. Mình đến từ […]. Lúc rảnh mình thích […]. Tháng trước mình […]. Năm tới mình sẽ […].',
        },
      ],
      pronunciation: [
        {
          sound: 'journey /ˈdʒɝː.ni/',
          tip: { vi: 'Bật nhẹ /dʒ/ ở đầu: CHƠ-ni.', en: 'Start with a crisp /dʒ/: JUR-nee.' },
          example: 'journey · confident · family · future',
        },
      ],
      audioLines: [
        'Hello everyone! My name is An, and I live in Vietnam with my family.',
        'I work at an office, and in my free time I enjoy music and walking in the park.',
        'Last year, I took a wonderful trip to Da Lat with my friends.',
        "My English is much better now compared to nine months ago, and I'm going to keep learning to Level A2!",
      ],
      missionSteps: [
        { vi: 'Thu âm bài nói tốt nghiệp của bạn để lưu vào bảng đối chiếu!', en: 'Record your graduation talk to save for comparison!' },
      ],
      voicePromptEn: "Hello! My name is An, and I live in Vietnam. I work at an office and enjoy walking in the park. Last year I took a trip with my friends, and next year I'm going to study Level A2!",
      voicePromptVi: 'Xin chào! Mình tên là An, sống ở Việt Nam. Mình làm văn phòng và thích đi dạo công viên. Năm ngoái mình đi du lịch cùng bạn, và năm tới mình sẽ học tiếp lên A2!',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill tổng lực tốt nghiệp A1!', en: 'Day 6: Final A1 Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'week36-drill',
      title: { vi: 'Speed Drill Tốt nghiệp A1 (4 chủ đề)', en: 'Final A1 Graduation Speed Drill' },
      subtitle: { vi: 'Trả lời tức thì cả Hiện tại, Quá khứ, Tương lai & So sánh', en: 'Rapid-fire graduation drill across all A1 topics' },
      goal: {
        vi: 'Vượt qua 4 câu hỏi phỏng vấn nhanh chuẩn A1 dưới 5 giây/câu.',
        en: 'Pass all 4 A1 rapid interview prompts under 5 seconds each.',
      },
      intro: {
        vi: 'Bài kiểm tra phản xạ cuối cùng của Level A1 — tự tin lên nhé!',
        en: 'Your final Level A1 reflex check—you’ve got this!',
      },
      vocab: [
        { en: 'ready', ipa: '/ˈred.i/', vi: 'sẵn sàng', example: "I'm ready for Level A2!" },
      ],
      patterns: [
        {
          en: "I'm ready for [the next level]!",
          vi: 'Mình đã sẵn sàng cho [chặng tiếp theo]!',
        },
      ],
      pronunciation: [
        {
          sound: 'ready /ˈred.i/',
          tip: { vi: 'Nhấn âm đầu RE: RÉ-đi.', en: 'Stress READ in READ-y.' },
          example: 'ready · confident · better',
        },
      ],
      audioLines: [
        "Congratulations! You are ready for Level A2!",
      ],
      missionSteps: [
        { vi: 'Hoàn thành cả 4 câu Speed Drill tốt nghiệp.', en: 'Complete all 4 graduation Speed Drill prompts.' },
      ],
      voicePromptEn: "I started from zero, practiced every day, and now I'm ready for Level A2!",
      voicePromptVi: 'Mình bắt đầu từ con số 0, luyện tập mỗi ngày và giờ đã sẵn sàng cho Level A2!',
      nextDayTeaser: { vi: 'Ngày 7: Phỏng vấn tốt nghiệp CEFR A1!', en: 'Day 7: CEFR A1 Graduation Interview!' },
      speedDrill: [
        { id: 'w36-sd1', promptEn: 'Tell me about your family in one sentence.', promptVi: 'Giới thiệu gia đình bạn trong 1 câu.', sampleAnswerEn: 'I live with my parents and my younger sister.', sampleAnswerVi: 'Mình sống với bố mẹ và em gái.', targetSeconds: 4 },
        { id: 'w36-sd2', promptEn: 'What did you do last weekend?', promptVi: 'Cuối tuần trước bạn làm gì?', sampleAnswerEn: 'I went to a café and met my friend.', sampleAnswerVi: 'Mình đi quán cà phê và gặp bạn.', targetSeconds: 4 },
        { id: 'w36-sd3', promptEn: 'What are you going to do next month?', promptVi: 'Tháng tới bạn định làm gì?', sampleAnswerEn: "I'm going to start Level A2 English.", sampleAnswerVi: 'Mình định bắt đầu học tiếng Anh A2.', targetSeconds: 5 },
        { id: 'w36-sd4', promptEn: 'Compare your English today with Day 1.', promptVi: 'So sánh tiếng Anh hôm nay với Ngày 1.', sampleAnswerEn: 'My English is much better and faster now!', sampleAnswerVi: 'Tiếng Anh của mình giờ tốt hơn và nhanh hơn nhiều!', targetSeconds: 5 },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week36-roleplay',
      title: { vi: 'Tốt nghiệp A1: Trò chuyện tổng kết 4 lượt', en: 'CEFR A1 Graduation Chat' },
      subtitle: { vi: 'Trò chuyện tự nhiên kết hợp cả quá khứ, hiện tại & tương lai', en: '4-turn A1 graduation conversation' },
      goal: {
        vi: 'Hoàn thành chặng A0 → A1 (36 tuần) với hội thoại tự tin!',
        en: 'Graduate from the 36-week A0 → A1 roadmap with confidence!',
      },
      intro: {
        vi: 'Chúc mừng bạn! Hãy trò chuyện buổi tổng kết cùng người hướng dẫn Taylor và tự đánh dấu hoàn thành Level A1 nhé!',
        en: 'Congratulations! Complete your final chat with Taylor and celebrate finishing Level A1!',
      },
      vocab: [
        { en: 'Congratulations!', ipa: '/kənˌɡrætʃ.əˈleɪ.ʃənz/', vi: 'Chúc mừng bạn!', example: 'Congratulations on finishing Level A1!' },
      ],
      patterns: [
        {
          en: "Thank you! I'm proud of my progress and ready for Level A2.",
          vi: 'Cảm ơn! Mình tự hào về tiến bộ của mình và sẵn sàng lên A2.',
        },
      ],
      pronunciation: [
        {
          sound: 'Congratulations!',
          tip: { vi: 'Nhấn âm LAI: còn-gra-chơ-LÂY-shờnz.', en: 'Stress LA in con-grat-u-LA-tions.' },
          example: 'Congratulations · proud of · ready',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Congratulations on reaching Week 36! How do you feel?' },
        { speaker: 'B', text: 'Thank you! I feel much more confident compared to Day 1.' },
        { speaker: 'A', text: 'What was your favorite topic, and what are you going to do next?' },
        { speaker: 'B', text: "I loved the travel stories! Next, I'm going to keep practicing into Level A2." },
      ],
      missionSteps: [
        { vi: 'Hoàn thành hội thoại tốt nghiệp và tự chấm bảng Rubric cuối chặng A1!', en: 'Complete the graduation chat and final A1 Rubric!' },
      ],
      voicePromptEn: "Thank you! I feel much more confident now, and I'm going to keep practicing into Level A2!",
      voicePromptVi: 'Cảm ơn! Giờ mình thấy tự tin hơn nhiều rồi, và mình sẽ tiếp tục luyện lên Level A2!',
      nextDayTeaser: { vi: 'Hoàn thành trọn vẹn 36 tuần A0 → A1! Sẵn sàng bước vào A2.', en: '36-week A0 → A1 Roadmap complete! Ready for A2.' },
      rolePlay: {
        scenario: { vi: 'Buổi trò chuyện tốt nghiệp Level A1 cùng Taylor.', en: 'CEFR A1 graduation chat with Taylor.' },
        partnerName: 'Taylor',
        learnerRole: 'Học viên tốt nghiệp A1 (A1 Graduate)',
        lines: [
          { speaker: 'partner', en: 'Congratulations on reaching Week 36! How do you feel today?', vi: 'Chúc mừng bạn đã đến Tuần 36! Hôm nay bạn thấy thế nào?' },
          { speaker: 'learner', en: 'Thank you! I feel proud and much more confident now.', vi: 'Cảm ơn bạn! Mình thấy tự hào và tự tin hơn nhiều rồi.' },
          { speaker: 'partner', en: 'Awesome! What are you going to do next with your English?', vi: 'Tuyệt vời! Sắp tới bạn định làm gì tiếp với tiếng Anh?' },
          { speaker: 'learner', en: "I'm going to practice every day and move up to Level A2!", vi: 'Mình sẽ luyện mỗi ngày và học tiếp lên Level A2!' },
        ],
      },
      rubricCriteria: [
          { id: 'w36-c1', label: { vi: 'Nói trôi chảy cả 3 thì (Hiện tại – Quá khứ – Tương lai)', en: 'Spoke smoothly across present, past & future' }, description: { vi: 'Tự đánh giá mức độ trôi chảy khi thực hành.', en: 'Self-assess your fluency during practice.' }, maxPoints: 5 },
          { id: 'w36-c2', label: { vi: 'Tự tin giao tiếp các tình huống hằng ngày & công việc chuẩn A1', en: 'Confident in core A1 daily & work situations' }, description: { vi: 'Tự đánh giá mức độ trôi chảy khi thực hành.', en: 'Self-assess your fluency during practice.' }, maxPoints: 5 },
        ],
    },
  ],
});

export const WEEKS_34_TO_36: LessonDay[] = [
  ...WEEK_34,
  ...WEEK_35,
  ...WEEK_36,
];
