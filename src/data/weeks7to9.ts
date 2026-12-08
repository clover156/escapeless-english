import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_7 = buildWeekLessons({
  weekNumber: 7,
  level: 'Level A0',
  weekTitleVi: 'Nhờ vả, Mượn đồ & Xin phép ở Văn phòng',
  weekTitleEn: 'Office Requests, Favors & Permission',
  days: [
    {
      dayNumber: 1,
      slug: 'polite-office-requests',
      title: { vi: 'Nhờ đồng nghiệp giúp lịch sự', en: 'Polite Requests with Can you…?' },
      subtitle: { vi: 'Can you help me / print this / check this email / send this file?', en: 'Can you help me / print / check / send, please?' },
      goal: {
        vi: 'Biết nhờ đồng nghiệp in tài liệu, kiểm tra email hoặc gửi file thật lịch sự với Can you… please?',
        en: 'Make polite office requests using Can you… please?',
      },
      intro: {
        vi: 'Ở văn phòng, thay vì nói trống không "Print this!", chỉ cần thêm "Can you… please?" là câu nói lập tức mềm mại và chuyên nghiệp hơn hẳn. Hôm nay mình tập 4 lời nhờ hay dùng nhất mỗi ngày nhé!',
        en: 'At work, adding "Can you… please?" turns a blunt command into a polite, professional request.',
      },
      vocab: [
        { en: 'help me', ipa: '/help miː/', vi: 'giúp mình', example: 'Can you help me, please?' },
        { en: 'print this document', ipa: '/prɪnt ðɪs ˈdɑː.kjə.mənt/', vi: 'in tài liệu này', example: 'Can you print this document?' },
        { en: 'check this email', ipa: '/tʃek ðɪs ˈiː.meɪl/', vi: 'kiểm tra email này', example: 'Can you check this email for me?' },
        { en: 'send this file', ipa: '/send ðɪs faɪl/', vi: 'gửi file này', example: 'Can you send this file today?' },
        { en: 'sure / no problem', ipa: '/ʃʊr/ · /noʊ ˈprɑːb.ləm/', vi: 'chắc chắn rồi / không vấn đề gì', example: 'Sure, no problem!' },
      ],
      patterns: [
        {
          en: 'Can you [action], please?',
          vi: 'Bạn [làm giúp mình việc này] được không?',
          note: { vi: 'Nếu thân thiết hoặc muốn trang trọng hơn chút, thêm "for me" ở cuối.', en: 'Add "for me" or "please" for extra warmth.' },
        },
      ],
      pronunciation: [
        {
          sound: 'Can you → /kən juː/',
          tip: {
            vi: 'Trong câu hỏi, "Can" đọc lướt nhẹ thành /kən/, nhấn rõ vào động từ chính (HELP, PRINT, CHECK, SEND).',
            en: 'Reduce "can" to /kən/ and stress the action verb (HELP, PRINT, SEND).',
          },
          example: 'Can you PRINT this document, please?',
        },
      ],
      audioLines: [
        'Excuse me, can you help me for a minute?',
        'Can you print this document, please?',
        'Can you check this email for me?',
        'Can you send this file before lunch?',
        'Sure! No problem at all.',
      ],
      missionSteps: [
        { vi: 'Nghe và nhại theo 5 câu, giữ chữ "please" thật nhẹ nhàng ở cuối câu.', en: 'Shadow all 5 lines with a friendly tone on "please".' },
        { vi: 'Thu âm 2 lời nhờ bạn hay dùng nhất ở chỗ làm.', en: 'Record 2 requests you use most often at work.' },
      ],
      voicePromptEn: 'Excuse me, can you check this email for me? And can you send this file, please?',
      voicePromptVi: 'Xin lỗi, bạn kiểm tra giúp mình email này và gửi file này được không?',
      nextDayTeaser: {
        vi: 'Ngày 2: Cách mượn bút, sạc điện thoại và đáp lại "Here you are!" cực tự nhiên.',
        en: 'Day 2: Borrowing pens, phone chargers, and replying "Here you are!"',
      },
    },
    {
      dayNumber: 2,
      slug: 'borrowing-office-items',
      title: { vi: 'Mượn đồ dùng văn phòng', en: 'Borrowing Items at Work' },
      subtitle: { vi: 'Can I borrow a pen / charger / stapler? — Sure, here you are!', en: 'Can I borrow…? — Sure, here you are!' },
      goal: {
        vi: 'Mượn đồ dùng văn phòng đúng cách bằng "Can I borrow…?" và đáp lại khi cho mượn.',
        en: 'Ask to borrow everyday items and hand them over politely.',
      },
      intro: {
        vi: 'Điện thoại sắp hết pin hay quên mang bút? Chỉ cần "Can I borrow your…?" là đồng nghiệp sẵn lòng đưa ngay! Lưu ý nhớ phân biệt borrow (đi mượn) nhé.',
        en: 'Phone battery low or missing a pen? "Can I borrow your…?" solves it politely.',
      },
      vocab: [
        { en: 'borrow', ipa: '/ˈbɑːr.oʊ/', vi: 'mượn', example: 'Can I borrow your pen?' },
        { en: 'phone charger', ipa: '/foʊn ˈtʃɑːr.dʒɚ/', vi: 'cục sạc điện thoại', example: 'Can I borrow your phone charger?' },
        { en: 'stapler', ipa: '/ˈsteɪ.plɚ/', vi: 'cái bấm kim', example: 'Do you have a stapler?' },
        { en: 'here you are', ipa: '/hɪr juː ɑːr/', vi: 'của bạn đây', example: 'Sure, here you are.' },
        { en: 'return', ipa: '/rɪˈtɝːn/', vi: 'trả lại', example: 'I will return it soon.' },
      ],
      patterns: [
        {
          en: 'Can I borrow your [item]?',
          vi: 'Mình mượn [món đồ] của bạn một lát được không?',
          note: { vi: 'Đáp lại khi đưa đồ: "Sure! Here you are."', en: 'Reply when handing it over: "Sure! Here you are."' },
        },
      ],
      pronunciation: [
        {
          sound: '/ˈbɑːr.oʊ/',
          tip: {
            vi: 'Đọc borrow tròn miệng ở âm đầu "bo-râu", không đọc thành "bo-rơ".',
            en: 'Finish borrow with a clear /oʊ/ sound: BAR-oh.',
          },
          example: 'borrow · charger · stapler',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Linh', text: 'Hey, my phone is almost dead. Can I borrow your phone charger?' },
        { speaker: 'B', speakerLabel: 'Nam', text: 'Sure! Here you are.' },
        { speaker: 'A', speakerLabel: 'Linh', text: 'Thanks! And can I borrow a stapler too?' },
        { speaker: 'B', speakerLabel: 'Nam', text: 'Of course. Take it!' },
        { speaker: 'A', speakerLabel: 'Linh', text: 'Thank you. I will return them in ten minutes.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và nhại lại các câu mượn đồ + đáp "Sure! Here you are."', en: 'Shadow both asking to borrow and replying "Sure! Here you are."' },
        { vi: 'Thu âm mượn 1 món đồ và hẹn trả lại sau 10 phút.', en: 'Record borrowing 1 item and promising to return it soon.' },
      ],
      voicePromptEn: 'Excuse me, can I borrow your phone charger? Thank you, I will return it in ten minutes.',
      voicePromptVi: 'Xin lỗi, mình mượn cục sạc điện thoại được không? Cảm ơn, 10 phút nữa mình trả nhé.',
      nextDayTeaser: {
        vi: 'Ngày 3: Xin phép sếp hoặc đồng nghiệp (về sớm, tham gia họp, nghỉ giải lao).',
        en: 'Day 3: Asking permission to leave early, join a meeting, or take a break.',
      },
    },
    {
      dayNumber: 3,
      slug: 'asking-permission',
      title: { vi: 'Xin phép lịch sự ở chỗ làm', en: 'Asking Permission Politely' },
      subtitle: { vi: 'Can I leave early / join the meeting / take a break?', en: 'Can I leave early / join the meeting / take a break?' },
      goal: {
        vi: 'Biết xin phép về sớm, tham gia cuộc họp hoặc nghỉ tay 5 phút thật tự nhiên.',
        en: 'Ask permission politely for common workplace moments.',
      },
      intro: {
        vi: 'Cùng một cấu trúc "Can I…?" cực dễ, hôm nay bạn mở rộng sang tình huống xin phép: xin về sớm một chút, xin vào họp cùng, hay xin nghỉ giải lao vài phút.',
        en: 'Using the same simple "Can I…?" pattern, practice asking permission at work today.',
      },
      vocab: [
        { en: 'leave early', ipa: '/liːv ˈɝː.li/', vi: 'về sớm', example: 'Can I leave early today?' },
        { en: 'join the meeting', ipa: '/dʒɔɪn ðə ˈmiː.t̬ɪŋ/', vi: 'tham gia cuộc họp', example: 'Can I join the meeting?' },
        { en: 'take a break', ipa: '/teɪk ə breɪk/', vi: 'nghỉ giải lao', example: 'Can I take a short break?' },
        { en: 'sit here', ipa: '/sɪt hɪr/', vi: 'ngồi ở đây', example: 'Can I sit here?' },
        { en: 'go ahead', ipa: '/ɡoʊ əˈhed/', vi: 'cứ tự nhiên nhé / cứ làm đi', example: 'Yes, go ahead!' },
      ],
      patterns: [
        {
          en: 'Can I [action] today?',
          vi: 'Hôm nay mình [làm việc này] được không?',
          note: { vi: 'Khi đồng ý, người bản xứ rất hay nói "Yes, go ahead!" hoặc "Of course!"', en: 'Friendly yes: "Yes, go ahead!" or "Of course!"' },
        },
      ],
      pronunciation: [
        {
          sound: 'Nối âm go ahead',
          tip: {
            vi: 'Đọc nối nhẹ "go-wơ-hét" với trọng âm rơi vào HEAD.',
            en: 'Link smoothly: go-a-HEAD.',
          },
          example: 'Yes, go ahead! · Take a break.',
        },
      ],
      audioLines: [
        'Excuse me, can I sit here?',
        'Yes, of course. Go ahead!',
        'Can I join the meeting at 2 PM?',
        'Can I take a five-minute break?',
        'Can I leave thirty minutes early today? I have a doctor appointment.',
      ],
      missionSteps: [
        { vi: 'Nghe audio và làm câu hỏi kiểm tra nhanh bên dưới.', en: 'Listen and answer the quick check below.' },
        { vi: 'Thu âm 2 câu xin phép dùng "Can I…?".', en: 'Record 2 permission questions using "Can I…?".' },
      ],
      voicePromptEn: 'Can I join the meeting at 2 PM? And can I leave early today?',
      voicePromptVi: 'Mình tham gia cuộc họp lúc 2 giờ chiều được không? Và hôm nay mình xin về sớm được không?',
      nextDayTeaser: {
        vi: 'Ngày 4: Chủ động đề nghị giúp đỡ người khác ("Can I help you?") và cách cảm ơn tinh tế!',
        en: 'Day 4: Offering help ("Can I help you?") and thanking warmly!',
      },
      listeningQuiz: {
        instruction: { vi: 'Nghe câu cuối trong audio và chọn lý do người nói xin về sớm:', en: 'Listen to the last line—why are they asking to leave early?' },
        items: [
          {
            id: 'w7d3-q1',
            question: { vi: 'Người nói xin về sớm 30 phút vì sao?', en: 'Why do they want to leave 30 minutes early?' },
            options: ['Đi đón bạn ở sân bay', 'Có lịch hẹn bác sĩ', 'Bị kẹt xe'],
            correctIndex: 1,
            explanation: { vi: 'Audio nói: "I have a doctor appointment." (Có hẹn bác sĩ).', en: 'They have a doctor appointment.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'offering-help',
      title: { vi: 'Đề nghị giúp đỡ & Cảm ơn lịch sự', en: 'Offering Help & Responding Warmly' },
      subtitle: { vi: 'Can I help you? — That\'s very kind of you / No, thank you, I\'m OK', en: 'Can I help you? — That\'s very kind of you / I\'m OK' },
      goal: {
        vi: 'Chủ động ngỏ lời giúp đồng nghiệp và biết cách nhận lời hoặc từ chối khéo léo.',
        en: 'Offer help proactively and accept or decline gracefully.',
      },
      intro: {
        vi: 'Thấy đồng nghiệp bê chồng tài liệu nặng hay đang loay hoay với máy in, bạn mở lời thế nào cho ghi điểm tuyệt đối? Hôm nay mình học bộ câu cho và nhận sự giúp đỡ nhé!',
        en: 'Spotted a colleague carrying heavy files? Learn how to offer help—and how to accept or politely decline.',
      },
      vocab: [
        { en: 'carry', ipa: '/ˈker.i/', vi: 'mang, vác, bê', example: 'Can I help you carry that?' },
        { en: 'kind', ipa: '/kaɪnd/', vi: 'tử tế, tốt bụng', example: "That's very kind of you." },
        { en: "I'm OK", ipa: '/aɪm oʊˈkeɪ/', vi: 'mình ổn / mình tự lo được', example: "No, thank you. I'm OK." },
        { en: 'let me help', ipa: '/let miː help/', vi: 'để mình giúp cho', example: 'Let me help you with that.' },
      ],
      patterns: [
        {
          en: 'Can I help you with [that / the files]?',
          vi: 'Để mình giúp bạn [việc đó / đống tài liệu] nhé?',
          note: { vi: 'Nhận lời: "Yes, please! That\'s very kind of you." · Từ chối khéo: "No, thank you. I\'m OK."', en: 'Accept warmly or decline gently with "I\'m OK."' },
        },
      ],
      pronunciation: [
        {
          sound: 'Nối âm kind of you',
          tip: {
            vi: 'Đọc mượt "kind-əv-you", tránh tách rời quá cứng.',
            en: 'Link "kind of you" smoothly together.',
          },
          example: "That's very kind of you!",
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Linh', text: 'Oh, those boxes look heavy. Can I help you carry them?' },
        { speaker: 'B', speakerLabel: 'Nam', text: "Yes, please! That's very kind of you." },
        { speaker: 'A', speakerLabel: 'Linh', text: 'Do you need a cup of coffee too?' },
        { speaker: 'B', speakerLabel: 'Nam', text: "No, thank you. I'm OK!" },
      ],
      missionSteps: [
        { vi: 'Đọc to cả 2 vai để thuộc cả cách ngỏ lời lẫn cách cảm ơn / từ chối khéo.', en: 'Practice both offering help and responding.' },
        { vi: 'Thu âm nói 1 câu đề nghị giúp và 1 câu đáp lại thật ấm áp.', en: 'Record one offer of help and one warm response.' },
      ],
      voicePromptEn: "Can I help you with those files? Yes, please! That's very kind of you.",
      voicePromptVi: 'Mình giúp bạn bê chỗ tài liệu đó nhé? Có, cảm ơn nhé! Bạn thật tốt bụng.',
      nextDayTeaser: {
        vi: 'Ngày 5: Ghép trọn tình huống nhờ vả & mượn đồ một buổi sáng ở văn phòng!',
        en: 'Day 5: Combine requests, borrowing, and offers into one morning at work!',
      },
    },
    {
      dayNumber: 5,
      slug: 'full-office-requests',
      title: { vi: 'Ghép trọn: Một buổi sáng ở văn phòng', en: 'Full Office Requests Assembly' },
      subtitle: { vi: 'Kết hợp nhờ vả, mượn sạc điện thoại và cảm ơn đồng nghiệp', en: 'Combine requests, borrowing a charger, and offering help' },
      goal: {
        vi: 'Xử lý mượt mà cả 3 tình huống: nhờ việc, mượn đồ và giúp lại đồng nghiệp trong một đoạn nói.',
        en: 'Handle requesting, borrowing, and offering help smoothly in one flow.',
      },
      intro: {
        vi: 'Sáng nay điện thoại bạn sắp sập nguồn, lại cần in gấp tài liệu trước cuộc họp! Mình cùng ghép tất cả các mẫu câu Tuần 7 thành một kịch bản văn phòng siêu thật nhé.',
        en: 'Your phone is dying and you need a document printed before the meeting! Let’s assemble all of Week 7.',
      },
      vocab: [
        { en: 'running out of battery', ipa: '/ˈrʌn.ɪŋ aʊt əv ˈbæt̬.ɚ.i/', vi: 'sắp hết pin', example: 'My phone is running out of battery.' },
        { en: 'before the meeting', ipa: '/bɪˈfɔːr ðə ˈmiː.t̬ɪŋ/', vi: 'trước cuộc họp', example: 'Can you print it before the meeting?' },
      ],
      patterns: [
        {
          en: 'My phone is running out of battery. Can I borrow your charger?',
          vi: 'Điện thoại mình sắp hết pin rồi. Cho mình mượn cục sạc được không?',
          note: { vi: 'Nêu lý do ngắn trước khi nhờ luôn giúp câu nói tự nhiên và dễ thương hơn.', en: 'Giving a quick reason first sounds super natural.' },
        },
      ],
      pronunciation: [
        {
          sound: 'running out of',
          tip: {
            vi: 'Nối nhẹ "run-ning out-əv" theo nhịp tự nhiên của người Mỹ.',
            en: 'Link "running out of" smoothly.',
          },
          example: 'My phone is running out of battery.',
        },
      ],
      audioLines: [
        'Hi! My phone is running out of battery. Can I borrow your phone charger?',
        'Thank you so much! I will return it right after lunch.',
        'Also, can you check this email for me before the meeting?',
        'And can I join the 2 PM meeting with your team?',
        "Oh, you look busy! Can I help you print those documents?",
      ],
      missionSteps: [
        { vi: 'Nghe audio 2 lượt và nhại theo từng câu cho trơn miệng.', en: 'Listen twice and shadow each sentence smoothly.' },
        { vi: 'Thu âm lại ít nhất 3 câu nhờ/mượn/đề nghị giúp không cần nhìn màn hình.', en: 'Record at least 3 lines without looking at the script.' },
      ],
      voicePromptEn: 'My phone is running out of battery. Can I borrow your charger? Also, can you check this email for me, please?',
      voicePromptVi: 'Điện thoại mình sắp hết pin. Cho mình mượn sạc nhé? Bạn cũng xem giúp mình email này được không?',
      nextDayTeaser: {
        vi: 'Ngày 6: Phản xạ siêu tốc các lời nhờ vả và mượn đồ văn phòng!',
        en: 'Day 6: Office favors & requests Speed Drill!',
      },
    },
    {
      dayNumber: 6,
      slug: 'office-requests-drill',
      title: { vi: 'Luyện phản xạ nhanh: Nhờ vả & Đáp lại', en: 'Speed Drill: Office Requests' },
      subtitle: { vi: 'Nghe đồng nghiệp nhờ hoặc hỏi mượn và đáp lại trong 3–4 giây', en: 'Respond naturally to colleague requests in 3–4 seconds' },
      goal: {
        vi: 'Phản hồi tự nhiên, ấm áp với 5 tình huống nhờ vả và đề nghị giúp đỡ ở công ty.',
        en: 'Respond warmly and accurately to 5 office request prompts.',
      },
      intro: {
        vi: 'Không chỉ biết đi nhờ, bạn còn cần phản xạ trả lời cực duyên khi người khác nhờ hoặc đề nghị giúp mình nữa! Vào bài Speed Q&A hôm nay ngay thôi.',
        en: 'Great communicators respond smoothly too! Run today’s 5-prompt Speed Drill.',
      },
      vocab: [
        { en: 'of course', ipa: '/əv kɔːrs/', vi: 'tất nhiên rồi', example: 'Yes, of course!' },
        { en: 'in a minute', ipa: '/ɪn ə ˈmɪn.ɪt/', vi: 'trong một phút nữa / lát nữa nhé', example: 'Sure, I will send it in a minute.' },
      ],
      patterns: [
        {
          en: 'Sure! I will [action] right now.',
          vi: 'Được chứ! Mình sẽ [làm] ngay bây giờ.',
          note: { vi: 'Cực kỳ ghi điểm khi đồng nghiệp nhờ gửi file hay kiểm tra email.', en: 'Reliable and professional reply to any coworker.' },
        },
      ],
      pronunciation: [
        {
          sound: 'Sure /ʃʊr/',
          tip: {
            vi: 'Đọc tròn môi "shua" có cong nhẹ chữ r cuối, nghe rất tự nhiên và nhiệt tình.',
            en: 'Round lips for /ʃ/ and curl gently into /r/ in sure.',
          },
          example: 'Sure, no problem! · Of course!',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Đồng nghiệp', text: 'Can I borrow your pen for a second?', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Đồng nghiệp', text: 'Can you send me that file before 3 PM?', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Đồng nghiệp', text: 'Can I help you carry those documents?', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Đồng nghiệp', text: 'Can I take a quick five-minute break?', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Đồng nghiệp', text: 'Do you want some tea or coffee?', pauseAfterSec: 4 },
      ],
      missionSteps: [
        { vi: 'Hoàn thành Speed Q&A Drill 2 vòng để phản xạ dưới 3 giây.', en: 'Complete 2 rounds of the Speed Drill.' },
        { vi: 'Thu âm tự nói 3 câu phản hồi ngắn gọn, lịch sự.', en: 'Record 3 crisp, polite responses.' },
      ],
      voicePromptEn: "Sure, here you are! No problem, I will send it right now. Yes, please, that's very kind of you!",
      voicePromptVi: 'Được chứ, của bạn đây! Không sao, mình gửi ngay. Vâng, cảm ơn bạn tốt bụng quá!',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai nhờ đồng nghiệp in tài liệu & mượn sạc điện thoại!',
        en: 'Day 7: Office Favors Role-Play with colleague Sarah!',
      },
      speedDrill: [
        {
          id: 'w7-sd-1',
          promptEn: 'Excuse me, can I borrow your pen?',
          promptVi: 'Xin lỗi, mình mượn cây bút của bạn được không?',
          sampleAnswerEn: 'Sure! Here you are.',
          sampleAnswerVi: 'Được chứ! Của bạn đây.',
          targetSeconds: 3,
        },
        {
          id: 'w7-sd-2',
          promptEn: 'Can you send this file to me today?',
          promptVi: 'Bạn gửi file này cho mình hôm nay được không?',
          sampleAnswerEn: 'Yes, no problem! I will send it in a minute.',
          sampleAnswerVi: 'Không vấn đề! Lát nữa mình gửi ngay.',
          targetSeconds: 4,
        },
        {
          id: 'w7-sd-3',
          promptEn: 'Those boxes look heavy. Can I help you?',
          promptVi: 'Mấy thùng đó trông nặng quá. Mình giúp bạn nhé?',
          sampleAnswerEn: "Yes, please! That's very kind of you.",
          sampleAnswerVi: 'Vâng, cảm ơn! Bạn thật tốt bụng.',
          targetSeconds: 4,
        },
        {
          id: 'w7-sd-4',
          promptEn: 'Can I join the meeting at 2 PM?',
          promptVi: 'Mình tham gia buổi họp lúc 2 giờ chiều được không?',
          sampleAnswerEn: 'Of course! Go ahead.',
          sampleAnswerVi: 'Tất nhiên rồi! Cứ tham gia nhé.',
          targetSeconds: 3,
        },
        {
          id: 'w7-sd-5',
          promptEn: 'Do you need a cup of coffee?',
          promptVi: 'Bạn có cần một ly cà phê không?',
          sampleAnswerEn: "No, thank you. I'm OK.",
          sampleAnswerVi: 'Không, cảm ơn bạn. Mình ổn rồi.',
          targetSeconds: 3,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'office-favors-roleplay',
      title: { vi: 'Đóng vai: Nhờ vả & Hỗ trợ tại văn phòng', en: 'Role-Play: Office Favors' },
      subtitle: { vi: 'Mượn cục sạc khi hết pin, nhờ kiểm tra email cùng Sarah', en: 'Borrow a charger & ask Sarah to review an email' },
      goal: {
        vi: 'Tự tin mở lời mượn đồ, nhờ việc và đón nhận sự giúp đỡ trong hội thoại thực tế.',
        en: 'Navigate real workplace favors and polite exchanges smoothly.',
      },
      intro: {
        vi: 'Tình huống rất quen ở công sở: điện thoại bạn sắp sập nguồn mà lại cần nhờ Sarah xem gấp một email quan trọng. Nhập vai trò chuyện với Sarah và chấm điểm Tuần 7 nhé!',
        en: 'Classic office moment: your battery is dying and you need Sarah’s quick eyes on an email. Jump into the role-play!',
      },
      vocab: [
        { en: 'dead battery', ipa: '/ded ˈbæt̬.ɚ.i/', vi: 'hết sạch pin', example: 'My phone is dead.' },
        { en: 'appreciate it', ipa: '/əˈpriː.ʃi.eɪt ɪt/', vi: 'rất cảm kích / cảm ơn nhiều', example: 'I really appreciate it!' },
      ],
      patterns: [
        {
          en: 'Thank you so much. I really appreciate it!',
          vi: 'Cảm ơn bạn nhiều lắm. Mình thật sự rất biết ơn!',
          note: { vi: 'Cách cảm ơn cực chuyên nghiệp khi ai đó giúp mình ở công ty.', en: 'Warm, professional thank-you at work.' },
        },
      ],
      pronunciation: [
        {
          sound: 'appreciate /əˈpriː.ʃi.eɪt/',
          tip: {
            vi: 'Nhấn mạnh âm PRI kéo dài: ơ-PRI-shi-ết.',
            en: 'Stress the second syllable: uh-PREE-shee-ate.',
          },
          example: 'I really appreciate it!',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Sarah', text: 'Hey! You look a bit worried. Can I help you?' },
        { speaker: 'B', speakerLabel: 'Bạn', text: 'My phone is running out of battery. Can I borrow your charger?' },
        { speaker: 'A', speakerLabel: 'Sarah', text: 'Sure, here you are! Anything else?' },
        { speaker: 'B', speakerLabel: 'Bạn', text: 'Can you check this email for me, please? I really appreciate it!' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành Interactive Role-Play cùng Sarah.', en: 'Complete the Interactive Role-Play with Sarah.' },
        { vi: 'Chấm điểm Tuần 7 để mở sang Tuần 8 — Báo cáo tiến độ công việc!', en: 'Complete the Week 7 rubric to unlock Week 8!' },
      ],
      voicePromptEn: 'My phone is running out of battery. Can I borrow your charger? Also, can you check this email for me? I really appreciate it!',
      voicePromptVi: 'Điện thoại mình sắp hết pin. Cho mình mượn cục sạc nhé? Bạn kiểm tra giúp mình email này với. Cảm ơn bạn nhiều!',
      nextDayTeaser: {
        vi: 'Tuần 8: Báo cáo công việc hằng ngày (xong rồi / đang làm / hẹn mấy giờ xong)!',
        en: 'Week 8: Basic Office Reporting & Task Updates!',
      },
      rolePlay: {
        scenario: {
          vi: 'Trước giờ họp 15 phút, điện thoại bạn sắp hết pin và bạn cần nhờ đồng nghiệp Sarah hỗ trợ gấp.',
          en: '15 minutes before a meeting, your phone is dying and you ask colleague Sarah for quick help.',
        },
        partnerName: 'Sarah',
        lines: [
          {
            speaker: 'partner',
            en: 'Hey! You look busy before the meeting. Can I help you with anything?',
            vi: 'Này! Bạn trông có vẻ bận trước giờ họp. Mình giúp gì được không?',
          },
          {
            speaker: 'learner',
            en: 'My phone is running out of battery. Can I borrow your phone charger?',
            vi: 'Điện thoại mình sắp hết pin rồi. Mình mượn cục sạc của bạn được không?',
            hint: { vi: 'Nói sắp hết pin + mượn cục sạc', en: 'Mention low battery + borrow charger' },
          },
          {
            speaker: 'partner',
            en: 'Sure, here you are! Do you need help with those papers too?',
            vi: 'Được chứ, của bạn đây! Bạn có cần giúp chỗ giấy tờ đó không?',
          },
          {
            speaker: 'learner',
            en: 'Yes, please! Can you print this document for me?',
            vi: 'Có ạ! Bạn in giúp mình tài liệu này được không?',
            hint: { vi: 'Nhờ in tài liệu với Can you... please?', en: 'Ask her to print the document' },
          },
          {
            speaker: 'partner',
            en: 'No problem at all! I will print it right now.',
            vi: 'Không vấn đề gì! Mình đi in ngay đây.',
          },
          {
            speaker: 'learner',
            en: "That's very kind of you. I really appreciate it!",
            vi: 'Bạn thật tốt bụng. Mình rất cảm kích!',
            hint: { vi: 'Cảm ơn thật ấm áp', en: 'Thank her warmly' },
          },
        ],
      },
    },
  ],
});

const WEEK_8 = buildWeekLessons({
  weekNumber: 8,
  level: 'Level A0',
  weekTitleVi: 'Báo cáo Công việc & Tiến độ hằng ngày',
  weekTitleEn: 'Basic Office Reporting & Tasks',
  days: [
    {
      dayNumber: 1,
      slug: 'daily-work-tasks',
      title: { vi: '4 đầu việc văn phòng quen thuộc nhất', en: '4 Core Daily Work Tasks' },
      subtitle: { vi: 'Check emails, make a report, have a meeting, call a client', en: 'Check emails, make a report, have a meeting, call a client' },
      goal: {
        vi: 'Nói trôi chảy 4 đầu việc cốt lõi bạn làm mỗi ngày ở công ty.',
        en: 'Describe your 4 core daily tasks at work effortlessly.',
      },
      intro: {
        vi: 'Sang Tuần 8, bạn sẽ biết cách cập nhật tiến độ công việc với sếp và đồng nghiệp bằng tiếng Anh ngắn gọn, súc tích mà cực kỳ đáng tin cậy. Ngày 1 bắt đầu bằng 4 đầu việc ai đi làm cũng gặp!',
        en: 'Week 8 equips you to give crisp, reliable task updates at work—starting with 4 daily essentials.',
      },
      vocab: [
        { en: 'check emails', ipa: '/tʃek ˈiː.meɪlz/', vi: 'kiểm tra email', example: 'I check emails every morning.' },
        { en: 'make a report', ipa: '/meɪk ə rɪˈpɔːrt/', vi: 'làm báo cáo', example: 'I need to make a weekly report.' },
        { en: 'have a meeting', ipa: '/hæv ə ˈmiː.t̬ɪŋ/', vi: 'có cuộc họp', example: 'We have a meeting at 10 AM.' },
        { en: 'call a client', ipa: '/kɑːl ə ˈklaɪ.ənt/', vi: 'gọi điện cho khách hàng', example: 'I will call a client this afternoon.' },
        { en: 'task', ipa: '/tæsk/', vi: 'nhiệm vụ / đầu việc', example: 'I have three tasks today.' },
      ],
      patterns: [
        {
          en: 'Today, I need to [work task].',
          vi: 'Hôm nay mình cần [làm đầu việc này].',
          note: { vi: 'Mở đầu cực gọn cho buổi họp đầu ngày (daily standup).', en: 'Ideal opener for morning standups.' },
        },
      ],
      pronunciation: [
        {
          sound: 'client /ˈklaɪ.ənt/',
          tip: {
            vi: 'Đọc rõ 2 nhịp "CLAI-ơnt" (nhấn âm đầu) và giữ âm /t/ nhẹ cuối từ.',
            en: 'Two clear beats: KLY-unt.',
          },
          example: 'client · report · task',
        },
      ],
      audioLines: [
        'Every morning, I check emails first.',
        'At 10 AM, I have a meeting with my team.',
        'After lunch, I need to make a sales report.',
        'At 3 PM, I will call a client.',
        'I have four main tasks today.',
      ],
      missionSteps: [
        { vi: 'Nghe audio và nhại theo 4 cụm đầu việc công sở.', en: 'Listen and shadow all 4 work-task chunks.' },
        { vi: 'Thu âm liệt kê 3 việc chính bạn cần làm hôm nay.', en: 'Record 3 main tasks on your plate today.' },
      ],
      voicePromptEn: 'Today, I need to check emails, have a meeting at 10 AM, and make a report.',
      voicePromptVi: 'Hôm nay mình cần kiểm tra email, họp lúc 10 giờ sáng và làm một bản báo cáo.',
      nextDayTeaser: {
        vi: 'Ngày 2: Cách nói "Xong rồi!", "Chưa xong" và "Đang làm dở" cực chuẩn!',
        en: 'Day 2: Saying "Done!", "Not yet", and "I\'m working on it!"',
      },
    },
    {
      dayNumber: 2,
      slug: 'task-status-updates',
      title: { vi: 'Cập nhật trạng thái: Xong rồi hay Đang làm?', en: 'Status Updates: Done or Working On It?' },
      subtitle: { vi: 'Finish the task, done, not yet & I\'m working on it', en: 'Finish the task, done, not yet & working on it' },
      goal: {
        vi: 'Trả lời rõ ràng khi sếp hỏi tiến độ: đã xong, sắp xong hay đang xử lý.',
        en: 'Give clear status updates when asked about a task.',
      },
      intro: {
        vi: 'Khi sếp nhắn "Is the report ready?", bạn chỉ cần đúng 3 cụm thần thánh: "It\'s done!", "Almost done!" hoặc "Not yet, I\'m working on it." Ngắn, thật thà và cực kỳ chuyên nghiệp!',
        en: 'Three golden status phrases handle 90% of manager check-ins: "It\'s done", "Almost done", and "I\'m working on it".',
      },
      vocab: [
        { en: 'done', ipa: '/dʌn/', vi: 'xong rồi', example: 'The report is done.' },
        { en: 'almost done', ipa: '/ˈɑːl.moʊst dʌn/', vi: 'sắp xong rồi', example: "I'm almost done." },
        { en: 'not yet', ipa: '/nɑːt jet/', vi: 'vẫn chưa xong', example: 'Not yet, sorry.' },
        { en: 'working on it', ipa: '/ˈwɝː.kɪŋ ɑːn ɪt/', vi: 'đang làm dở nó đây', example: "I'm working on it right now." },
        { en: 'finish', ipa: '/ˈfɪn.ɪʃ/', vi: 'hoàn thành', example: 'I finished the task.' },
      ],
      patterns: [
        {
          en: "Not yet, I'm working on it right now.",
          vi: 'Vẫn chưa xong ạ, mình đang làm ngay đây.',
          note: { vi: 'Trả lời như vậy tạo cảm giác chủ động hơn hẳn so với chỉ nói "No".', en: 'Sounds proactive and dependable compared to a plain "No".' },
        },
      ],
      pronunciation: [
        {
          sound: 'finish /ˈfɪn.ɪʃ/',
          tip: {
            vi: 'Đừng quên âm gió /ʃ/ cuối từ finish và âm /n/ gọn trong done (/dʌn/).',
            en: 'End finish with a crisp /ʃ/ and done with /n/.',
          },
          example: 'finish · done · almost done',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Quản lý', text: 'Did you check the client emails?' },
        { speaker: 'B', speakerLabel: 'Linh', text: 'Yes, that task is done!' },
        { speaker: 'A', speakerLabel: 'Quản lý', text: 'Great! How about the weekly report?' },
        { speaker: 'B', speakerLabel: 'Linh', text: "Not yet, I'm working on it right now. I'm almost done." },
      ],
      missionSteps: [
        { vi: 'Nghe và đọc to các câu báo tiến độ (done / almost done / working on it).', en: 'Shadow each progress phrase aloud.' },
        { vi: 'Thu âm cập nhật 1 việc bạn đã xong và 1 việc đang làm dở.', en: 'Record 1 completed task and 1 task in progress.' },
      ],
      voicePromptEn: "The emails are done. For the weekly report, not yet—I'm working on it and I'm almost done.",
      voicePromptVi: 'Email thì xong rồi. Còn báo cáo tuần thì chưa, mình đang làm và sắp xong rồi.',
      nextDayTeaser: {
        vi: 'Ngày 3: Chốt mốc thời gian hoàn thành (at 3 PM, tomorrow, by Friday)!',
        en: 'Day 3: Committing to deadlines (at 3 PM, tomorrow, by Friday)!',
      },
    },
    {
      dayNumber: 3,
      slug: 'deadlines-when-ready',
      title: { vi: 'Hẹn giờ xong & Hạn chót (Deadline)', en: 'Deadlines & When It Will Be Ready' },
      subtitle: { vi: 'When will it be ready? — At 3 PM / tomorrow / by Friday', en: 'When will it be ready? — At 3 PM / by Friday' },
      goal: {
        vi: 'Trả lời chính xác hạn hoàn thành bằng giới từ "at" (giờ) và "by" (trước hạn chót).',
        en: 'Give clear ETAs using "at" (exact time) and "by" (deadline).',
      },
      intro: {
        vi: 'Ở môi trường công sở quốc tế, từ "by" cực kỳ giá trị! "By Friday" có nghĩa là "chậm nhất là trước thứ Sáu (xong sớm hơn càng tốt)". Hôm nay mình tập chốt deadline thật rõ ràng nhé!',
        en: 'In international workplaces, "by" means "on or before" ("by 3 PM", "by Friday"). Master clean ETAs today.',
      },
      vocab: [
        { en: 'ready', ipa: '/ˈred.i/', vi: 'sẵn sàng / xong xuôi', example: 'When will it be ready?' },
        { en: 'by Friday', ipa: '/baɪ ˈfraɪ.deɪ/', vi: 'trước / chậm nhất là thứ Sáu', example: 'It will be ready by Friday.' },
        { en: 'by 3 PM', ipa: '/baɪ θriː ˌpiːˈem/', vi: 'trước 3 giờ chiều', example: 'I will send it by 3 PM.' },
        { en: 'tomorrow morning', ipa: '/təˈmɑːr.oʊ ˈmɔːr.nɪŋ/', vi: 'sáng mai', example: 'It will be ready tomorrow morning.' },
      ],
      patterns: [
        {
          en: 'It will be ready by [time / day].',
          vi: 'Nó sẽ xong trước [giờ / ngày].',
          note: { vi: 'Rút gọn tự nhiên khi nói: "It\'ll be ready by 3 PM."', en: 'Natural spoken contraction: "It\'ll be ready by 3 PM."' },
        },
      ],
      pronunciation: [
        {
          sound: 'ready /ˈred.i/',
          tip: {
            vi: 'Đọc rõ phụ âm đầu /r/ cong lưỡi nhẹ: RE-đi.',
            en: 'Curl your tongue slightly for the /r/ in RE-dy.',
          },
          example: 'When will it be ready? · By Friday.',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Quản lý', text: 'When will the sales report be ready?' },
        { speaker: 'B', speakerLabel: 'Linh', text: 'It will be ready by 3 PM today.' },
        { speaker: 'A', speakerLabel: 'Quản lý', text: 'And when can you send the client email?' },
        { speaker: 'B', speakerLabel: 'Linh', text: 'I will send it tomorrow morning, before 10 AM.' },
        { speaker: 'A', speakerLabel: 'Quản lý', text: 'Perfect! Please finish the presentation by Friday.' },
      ],
      missionSteps: [
        { vi: 'Nghe audio và trả lời câu hỏi kiểm tra deadline bên dưới.', en: 'Listen and answer the deadline check below.' },
        { vi: 'Thu âm hẹn 2 mốc hoàn thành dùng "by 3 PM" và "by Friday".', en: 'Record 2 deadline commitments using "by".' },
      ],
      voicePromptEn: 'The report will be ready by 3 PM today, and I will finish the presentation by Friday.',
      voicePromptVi: 'Báo cáo sẽ xong trước 3 giờ chiều nay, và mình sẽ hoàn thành bài thuyết trình trước thứ Sáu.',
      nextDayTeaser: {
        vi: 'Ngày 4: Cách báo có trục trặc nhỏ, xin lỗi lịch sự và xin thêm 10 phút!',
        en: 'Day 4: Reporting a small delay, apologizing, and asking for 10 more minutes!',
      },
      listeningQuiz: {
        instruction: { vi: 'Nghe lại đoạn trên và chọn đúng mốc thời gian:', en: 'Match the deadlines you heard:' },
        items: [
          {
            id: 'w8d3-q1',
            question: { vi: 'Báo cáo doanh số (sales report) khi nào xong?', en: 'When will the sales report be ready?' },
            options: ['Sáng mai lúc 10 giờ', 'Trước 3 giờ chiều hôm nay', 'Trước thứ Sáu'],
            correctIndex: 1,
            explanation: { vi: 'Linh trả lời: "It will be ready by 3 PM today."', en: 'Linh says: "It will be ready by 3 PM today."' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'reporting-small-delays',
      title: { vi: 'Báo có trục trặc nhỏ & Xin thêm thời gian', en: 'Reporting a Small Delay' },
      subtitle: { vi: 'A small problem, delay, I\'m sorry, please give me 10 minutes', en: 'A small problem, delay, I\'m sorry & give me 10 minutes' },
      goal: {
        vi: 'Bình tĩnh thông báo sự cố nhỏ, xin lỗi gọn gàng và xin thêm một khoảng thời gian cụ thể.',
        en: 'Calmly flag a small issue, apologize, and ask for a specific extra time.',
      },
      intro: {
        vi: 'Đi làm đôi lúc gặp sự cố nhỏ như lỗi mạng hay thiếu số liệu là chuyện hết sức bình thường. Điều quan trọng là báo sớm và cho sếp biết bạn cần thêm bao nhiêu phút!',
        en: 'Small hiccups happen at every job. Communicating early with a clear new ETA builds huge trust.',
      },
      vocab: [
        { en: 'a small problem', ipa: '/ə smɑːl ˈprɑːb.ləm/', vi: 'một trục trặc nhỏ', example: 'There is a small problem with the file.' },
        { en: 'delay', ipa: '/dɪˈleɪ/', vi: 'sự chậm trễ', example: 'Sorry for the delay.' },
        { en: 'give me 10 minutes', ipa: '/ɡɪv miː ten ˈmɪn.ɪts/', vi: 'cho mình thêm 10 phút', example: 'Please give me ten more minutes.' },
        { en: 'update', ipa: '/ˈʌp.deɪt/', vi: 'cập nhật', example: 'I will update you soon.' },
      ],
      patterns: [
        {
          en: "I'm sorry for the delay. Please give me [10 minutes].",
          vi: 'Mình xin lỗi vì sự chậm trễ. Cho mình xin thêm [10 phút] nhé.',
          note: { vi: 'Luôn gắn con số cụ thể (10 minutes / one hour) để người nghe yên tâm.', en: 'Always include a concrete time estimate.' },
        },
      ],
      pronunciation: [
        {
          sound: 'delay /dɪˈleɪ/',
          tip: {
            vi: 'Nhấn âm thứ 2: đi-LÂY, không đọc là ĐÌ-lây nhé.',
            en: 'Stress the second syllable: di-LAY.',
          },
          example: 'Sorry for the delay.',
        },
      ],
      audioLines: [
        "Hi! I'm sorry for the delay.",
        'There is a small problem with the sales file.',
        'Please give me ten more minutes.',
        'I am checking the numbers right now.',
        'I will update you as soon as it is ready.',
      ],
      missionSteps: [
        { vi: 'Nghe audio và nhại theo giọng bình tĩnh, rõ ràng.', en: 'Shadow all 5 sentences in a calm, confident tone.' },
        { vi: 'Thu âm câu xin lỗi vì chậm trễ và hẹn gửi lại sau 15 phút.', en: 'Record an apology for a short delay and ask for 15 minutes.' },
      ],
      voicePromptEn: "I'm sorry for the delay. There is a small problem with the file. Please give me ten more minutes.",
      voicePromptVi: 'Mình xin lỗi vì chậm trễ. Có một trục trặc nhỏ với file. Cho mình thêm 10 phút nhé.',
      nextDayTeaser: {
        vi: 'Ngày 5: Ghép trọn bài báo cáo tiến độ buổi sáng dài 1 phút cho nhóm!',
        en: 'Day 5: Deliver a complete 1-minute morning work update!',
      },
    },
    {
      dayNumber: 5,
      slug: 'full-office-report',
      title: { vi: 'Ghép trọn: Bản cập nhật công việc 1 phút', en: 'Full 1-Minute Work Status Report' },
      subtitle: { vi: 'Việc đã xong + việc đang làm + mốc hoàn thành + lưu ý nhỏ', en: 'Done + in progress + deadline + small heads-up' },
      goal: {
        vi: 'Tự tin báo cáo nhanh tiến độ trong cuộc họp đầu ngày bằng 5–6 câu gãy gọn.',
        en: 'Give a crisp 5–6 sentence standup update without reading notes.',
      },
      intro: {
        vi: 'Công thức họp standup chuẩn quốc tế chỉ có 3 dòng: Hôm qua xong gì → Hôm nay làm gì → Khi nào xong. Mình ráp thử bài mẫu và biến thành bài nói thật của bạn hôm nay nhé!',
        en: 'The international standup formula has 3 beats: What’s done → What’s in progress → When it’ll be ready.',
      },
      vocab: [
        { en: 'morning update', ipa: '/ˈmɔːr.nɪŋ ˈʌp.deɪt/', vi: 'báo cáo cập nhật buổi sáng', example: 'Here is my morning update.' },
        { en: 'on track', ipa: '/ɑːn træk/', vi: 'đúng tiến độ', example: 'Everything is on track.' },
      ],
      patterns: [
        {
          en: "Here is my update: [task A] is done. Now I'm working on [task B], and it will be ready by [time].",
          vi: 'Cập nhật của mình đây: [việc A] đã xong. Giờ mình đang làm [việc B], và sẽ xong trước [giờ].',
          note: { vi: 'Thuộc khung này là bạn tự tin dự mọi buổi họp nhóm bằng tiếng Anh!', en: 'Master this frame and you’re ready for any team standup!' },
        },
      ],
      pronunciation: [
        {
          sound: 'Nhịp báo cáo rõ ràng',
          tip: {
            vi: 'Ngắt nghỉ rõ giữa 3 ý: First,… / Next,… / Finally,… để sếp và đồng nghiệp nắm ngay.',
            en: 'Use crisp transitions—First,… Next,… Finally,…—so your team follows effortlessly.',
          },
          example: 'First, the emails are done. Next, I am working on the report.',
        },
      ],
      audioLines: [
        'Good morning everyone! Here is my update for today.',
        'First, I checked all the client emails—that task is done.',
        'Next, I am working on the weekly report right now.',
        'There was a small problem with the numbers, so sorry for the short delay.',
        'It will be ready by 3 PM today.',
        'After that, I will call our client before 5 PM. Everything else is on track!',
      ],
      missionSteps: [
        { vi: 'Nghe 2 lần rồi nhại theo nối liền cả bài cập nhật buổi sáng.', en: 'Listen twice and shadow the complete morning update.' },
        { vi: 'Thu âm bản báo cáo công việc thật của chính bạn hôm nay (4–6 câu).', en: 'Record your own real 4–6 sentence work update.' },
      ],
      voicePromptEn: "Good morning! Here is my update. First, the emails are done. Now I'm working on the weekly report, and it will be ready by 3 PM.",
      voicePromptVi: 'Chào buổi sáng! Cập nhật của mình: Email đã xong. Giờ mình đang làm báo cáo tuần, sẽ xong trước 3 giờ chiều.',
      nextDayTeaser: {
        vi: 'Ngày 6: Phản xạ nhanh trả lời sếp hỏi tiến độ từng đầu việc!',
        en: 'Day 6: Manager check-in Speed Drill!',
      },
    },
    {
      dayNumber: 6,
      slug: 'office-report-drill',
      title: { vi: 'Luyện phản xạ nhanh: Báo cáo tiến độ', en: 'Speed Drill: Task Check-In' },
      subtitle: { vi: 'Trả lời gọn 5 câu hỏi kiểm tra tiến độ của quản lý', en: 'Answer 5 quick manager check-in questions' },
      goal: {
        vi: 'Nghe câu hỏi tiến độ là bật ngay trạng thái và giờ hoàn thành trong 4 giây.',
        en: 'Give crisp status + deadline answers within 4 seconds.',
      },
      intro: {
        vi: 'Quản lý đi ngang qua bàn làm việc hỏi nhanh mấy đầu việc! Bạn cứ bình tĩnh bật Speed Q&A Drill và trả lời ngắn gọn, rõ mốc thời gian nhé.',
        en: 'Your manager stops by your desk for a quick status check. Answer each prompt calmly and clearly!',
      },
      vocab: [
        { en: 'any issues', ipa: '/ˈen.i ˈɪʃ.uːz/', vi: 'có vấn đề gì không', example: 'Are there any issues?' },
        { en: 'all good', ipa: '/ɑːl ɡʊd/', vi: 'mọi thứ đều ổn', example: 'No, everything is all good!' },
      ],
      patterns: [
        {
          en: 'No issues, everything is on track.',
          vi: 'Không có vấn đề gì ạ, mọi thứ đúng tiến độ.',
          note: { vi: 'Câu trả lời ngắn mà cực kỳ chuyên nghiệp.', en: 'Concise and reassuring.' },
        },
      ],
      pronunciation: [
        {
          sound: 'issues /ˈɪʃ.uːz/',
          tip: {
            vi: 'Đọc là I-shuz với âm /ʃ/ mềm và âm /z/ cuối.',
            en: 'Pronounce with /ʃ/ and final /z/: ISH-ooz.',
          },
          example: 'Any issues? · No issues!',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Quản lý', text: 'Did you finish the client emails?', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Quản lý', text: 'How is the weekly report going?', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Quản lý', text: 'When will it be ready?', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Quản lý', text: 'Are there any problems or delays?', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Quản lý', text: 'What is your next task today?', pauseAfterSec: 4 },
      ],
      missionSteps: [
        { vi: 'Hoàn thành Speed Q&A Drill 2 vòng để bật phản xạ dưới 4 giây.', en: 'Complete 2 rounds of the Speed Drill.' },
        { vi: 'Thu âm trả lời 3 câu hỏi tiến độ liền mạch.', en: 'Record answers to 3 progress prompts in a row.' },
      ],
      voicePromptEn: "Yes, the emails are done. I'm working on the report now, and it will be ready by 3 PM. No issues!",
      voicePromptVi: 'Vâng, email xong rồi. Mình đang làm báo cáo, sẽ xong trước 3 giờ chiều. Không có vấn đề gì!',
      nextDayTeaser: {
        vi: 'Ngày 7: Đóng vai họp cập nhật tiến độ 1-1 với quản lý David!',
        en: 'Day 7: 1-on-1 Status Meeting Role-Play with David!',
      },
      speedDrill: [
        {
          id: 'w8-sd-1',
          promptEn: 'Did you check the client emails this morning?',
          promptVi: 'Sáng nay bạn kiểm tra email khách hàng chưa?',
          sampleAnswerEn: 'Yes, that task is done!',
          sampleAnswerVi: 'Rồi ạ, việc đó xong rồi!',
          targetSeconds: 3,
        },
        {
          id: 'w8-sd-2',
          promptEn: 'Is the weekly report finished?',
          promptVi: 'Báo cáo tuần xong chưa bạn?',
          sampleAnswerEn: "Not yet, I'm working on it right now.",
          sampleAnswerVi: 'Chưa ạ, mình đang làm ngay đây.',
          targetSeconds: 4,
        },
        {
          id: 'w8-sd-3',
          promptEn: 'When will the report be ready?',
          promptVi: 'Khi nào báo cáo sẽ xong?',
          sampleAnswerEn: 'It will be ready by 3 PM today.',
          sampleAnswerVi: 'Nó sẽ xong trước 3 giờ chiều nay.',
          targetSeconds: 4,
        },
        {
          id: 'w8-sd-4',
          promptEn: 'Are there any delays?',
          promptVi: 'Có bị chậm trễ gì không?',
          sampleAnswerEn: 'A small problem with the numbers—please give me ten more minutes.',
          sampleAnswerVi: 'Có trục trặc nhỏ với số liệu—cho mình thêm 10 phút nhé.',
          targetSeconds: 5,
        },
        {
          id: 'w8-sd-5',
          promptEn: 'What will you do after the report?',
          promptVi: 'Xong báo cáo thì bạn sẽ làm gì tiếp?',
          sampleAnswerEn: 'I will call our client this afternoon.',
          sampleAnswerVi: 'Chiều nay mình sẽ gọi cho khách hàng.',
          targetSeconds: 4,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'status-meeting-roleplay',
      title: { vi: 'Đóng vai: Họp cập nhật tiến độ với Quản lý', en: 'Role-Play: Quick Status Meeting' },
      subtitle: { vi: 'Báo cáo việc xong, việc đang làm và xin thêm 10 phút cùng David', en: 'Report progress and handle a brief delay with David' },
      goal: {
        vi: 'Hoàn thành mượt mà một buổi cập nhật công việc 1-1 bằng tiếng Anh.',
        en: 'Lead your part of a real 1-on-1 status check smoothly.',
      },
      intro: {
        vi: 'Đã đến buổi chốt Tuần 8! Hôm nay quản lý David gọi bạn trao đổi nhanh 2 phút về các đầu việc trong ngày. Vào Role-Play nói thật tự tin rồi chấm điểm tuần nhé!',
        en: 'Time to wrap Week 8! Manager David wants a 2-minute check-in on today’s tasks. Ace the role-play!',
      },
      vocab: [
        { en: 'keep me posted', ipa: '/kiːp miː ˈpoʊ.stɪd/', vi: 'nhớ cập nhật cho mình biết nhé', example: 'Great, keep me posted!' },
        { en: 'will do', ipa: '/wɪl duː/', vi: 'mình sẽ làm ngay / rõ rồi ạ', example: 'Sure, will do!' },
      ],
      patterns: [
        {
          en: 'Sure, I will update you by [time].',
          vi: 'Vâng, mình sẽ cập nhật lại trước [giờ].',
          note: { vi: 'Câu chốt cực kỳ đáng tin cậy sau mỗi buổi họp.', en: 'Reliable sign-off after any check-in.' },
        },
      ],
      pronunciation: [
        {
          sound: 'keep me posted',
          tip: {
            vi: 'Đọc rõ "pâu-stịt" ở posted (vì kết thúc bằng âm /t/).',
            en: 'Pronounce posted with two beats: POH-stid.',
          },
          example: 'Keep me posted! · Will do!',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'David', text: 'Hi! Do you have a minute for a quick status update?' },
        { speaker: 'B', speakerLabel: 'Bạn', text: 'Sure! First, I finished checking the client emails.' },
        { speaker: 'A', speakerLabel: 'David', text: 'Great! When will the weekly report be ready?' },
        { speaker: 'B', speakerLabel: 'Bạn', text: "I'm almost done—there is a small problem, so please give me ten more minutes." },
      ],
      missionSteps: [
        { vi: 'Hoàn thành Interactive Role-Play cùng quản lý David.', en: 'Finish the Interactive Role-Play with David.' },
        { vi: 'Chấm điểm Tuần 8 để bước sang Tuần 9 — Nghe gọi điện thoại bằng tiếng Anh!', en: 'Complete the Week 8 rubric to unlock Week 9!' },
      ],
      voicePromptEn: "First, the emails are done. I'm working on the report now, and it will be ready by 3 PM. I will update you soon!",
      voicePromptVi: 'Đầu tiên, email đã xong. Giờ mình đang làm báo cáo, sẽ xong trước 3 giờ chiều. Mình sẽ cập nhật sớm!',
      nextDayTeaser: {
        vi: 'Tuần 9: Nghe gọi điện thoại, để lại lời nhắn & Cột mốc kiểm tra Tuần 1–9!',
        en: 'Week 9: Phone Calls, Messages & Weeks 1–9 Milestone!',
      },
      rolePlay: {
        scenario: {
          vi: 'Quản lý David hỏi nhanh tiến độ công việc trong ngày của bạn trước khi anh ấy vào họp.',
          en: 'Manager David asks for a quick progress update on your tasks before his next meeting.',
        },
        partnerName: 'David',
        lines: [
          {
            speaker: 'partner',
            en: 'Hi! Can you give me a quick update on your tasks today?',
            vi: 'Chào bạn! Bạn cập nhật nhanh giúp mình tiến độ công việc hôm nay nhé?',
          },
          {
            speaker: 'learner',
            en: 'Sure! First, I finished checking all the client emails.',
            vi: 'Vâng ạ! Đầu tiên, mình đã kiểm tra xong toàn bộ email khách hàng.',
            hint: { vi: 'Báo 1 việc đã xong (done / finished)', en: 'Report 1 completed task' },
          },
          {
            speaker: 'partner',
            en: 'Awesome! How about the weekly report? Is it ready?',
            vi: 'Tuyệt! Thế còn báo cáo tuần thì sao? Xong chưa bạn?',
          },
          {
            speaker: 'learner',
            en: "Not yet, I'm working on it right now. Sorry for the short delay.",
            vi: 'Chưa xong ạ, mình đang làm ngay đây. Xin lỗi vì chậm một chút ạ.',
            hint: { vi: 'Nói chưa xong + đang làm + xin lỗi nhẹ', en: 'Say not yet + working on it + brief apology' },
          },
          {
            speaker: 'partner',
            en: 'No worries! When will it be ready?',
            vi: 'Không sao đâu! Khi nào thì xong nhỉ?',
          },
          {
            speaker: 'learner',
            en: 'It will be ready by 3 PM today. After that, I will call our client.',
            vi: 'Nó sẽ xong trước 3 giờ chiều nay ạ. Sau đó mình sẽ gọi cho khách hàng.',
            hint: { vi: 'Chốt giờ bằng "by 3 PM" + việc tiếp theo', en: 'Give ETA with "by..." + next task' },
          },
          {
            speaker: 'partner',
            en: 'Sounds great. Keep me posted!',
            vi: 'Nghe tốt lắm. Có gì cập nhật cho mình biết nhé!',
          },
          {
            speaker: 'learner',
            en: 'Will do! Thank you, David.',
            vi: 'Vâng, mình rõ rồi! Cảm ơn David.',
          },
        ],
      },
    },
  ],
});

const WEEK_9 = buildWeekLessons({
  weekNumber: 9,
  level: 'Level A0',
  weekTitleVi: 'Nghe gọi Điện thoại, Nhắn tin & Cột mốc Tuần 1–9',
  weekTitleEn: 'Phone Calls, Messages & W1–W9 Milestone',
  days: [
    {
      dayNumber: 1,
      slug: 'answering-phone-calls',
      title: { vi: 'Nhấc máy & Xưng tên trên điện thoại', en: 'Answering the Phone Professionally' },
      subtitle: { vi: 'Hello, this is…, Who is calling?, Hold on, One moment please', en: 'Hello, this is…, Who is calling?, Hold on' },
      goal: {
        vi: 'Nhấc máy xưng tên chuẩn tiếng Anh ("This is…", không nói "I am…") và biết hẹn người gọi chờ một lát.',
        en: 'Answer phone calls naturally using "This is…" and put callers on hold politely.',
      },
      intro: {
        vi: 'Nghe điện thoại bằng tiếng Anh là thử thách "tim đập chân run" của rất nhiều người vì không thấy mặt nhau! Đừng lo, bí quyết là thuộc nằm lòng 4 câu mở màn siêu chuẩn hôm nay — chỉ cần bắt máy là bật ra ngay.',
        en: 'Phone calls feel intimidating without facial cues—until you own these 4 automatic opening lines!',
      },
      vocab: [
        { en: 'this is [Name]', ipa: '/ðɪs ɪz/', vi: 'đây là [Tên] đang nghe', example: 'Hello, this is Linh speaking.' },
        { en: 'Who is calling?', ipa: '/huː ɪz ˈkɑː.lɪŋ/', vi: 'Ai đang gọi thế ạ?', example: 'May I ask who is calling?' },
        { en: 'hold on', ipa: '/hoʊld ɑːn/', vi: 'chờ máy một chút', example: 'Please hold on a second.' },
        { en: 'one moment, please', ipa: '/wʌn ˈmoʊ.mənt pliːz/', vi: 'vui lòng chờ một lát', example: 'One moment, please.' },
        { en: 'speaking', ipa: '/ˈspiː.kɪŋ/', vi: 'đang nghe máy đây', example: 'This is Linh speaking.' },
      ],
      patterns: [
        {
          en: 'Hello, this is [Name] speaking. How can I help you?',
          vi: 'Alo, [Tên] đang nghe ạ. Mình có thể giúp gì cho bạn?',
          note: { vi: 'Trên điện thoại, luôn dùng "This is..." thay vì "I am...".', en: 'On the phone, always say "This is..." instead of "I am...".' },
        },
      ],
      pronunciation: [
        {
          sound: 'Hold on → /hoʊl-dɑːn/',
          tip: {
            vi: 'Nối âm /d/ sang "on" thành "hâu-đon" nghe cực tự nhiên và mềm mại.',
            en: 'Link the /d/ smoothly into on: hold-on.',
          },
          example: 'Please hold on. · One moment, please.',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Linh', text: 'Hello, this is Linh speaking. How can I help you?' },
        { speaker: 'B', speakerLabel: 'Khách', text: 'Hi Linh, this is Mark from Design Team.' },
        { speaker: 'A', speakerLabel: 'Linh', text: 'Oh, hi Mark! Please hold on one moment.' },
        { speaker: 'B', speakerLabel: 'Khách', text: 'Sure, no problem.' },
      ],
      missionSteps: [
        { vi: 'Nghe audio rồi tập cầm điện thoại lên nói câu "Hello, this is [Tên bạn] speaking."', en: 'Hold your phone and practice "Hello, this is [Your Name] speaking."' },
        { vi: 'Thu âm 2 câu: nhấc máy xưng tên và mời người gọi chờ một chút.', en: 'Record answering a call and asking the caller to hold on.' },
      ],
      voicePromptEn: 'Hello, this is Linh speaking. May I ask who is calling? Please hold on one moment.',
      voicePromptVi: 'Alo, Linh đang nghe ạ. Xin hỏi ai đang gọi vậy ạ? Vui lòng giữ máy một lát nhé.',
      nextDayTeaser: {
        vi: 'Ngày 2: Để lại lời nhắn và nhờ gọi lại ("Please call me back")!',
        en: 'Day 2: Leaving a message and asking for a callback!',
      },
    },
    {
      dayNumber: 2,
      slug: 'leaving-a-message',
      title: { vi: 'Để lại lời nhắn & Nhờ gọi lại', en: 'Leaving a Message & Callbacks' },
      subtitle: { vi: 'Leave a message, please call me back & Got it', en: 'Leave a message, please call me back & Got it' },
      goal: {
        vi: 'Biết để lại lời nhắn ngắn gọn khi người mình cần gặp không nghe máy.',
        en: 'Leave a clear, short message when someone is unavailable.',
      },
      intro: {
        vi: 'Gọi cho đồng nghiệp hoặc khách hàng mà họ bận không nhấc máy? Chỉ cần để lại 2 thông tin: tên bạn + nhờ gọi lại khi rảnh. Gọn nhẹ và lịch sự tuyệt đối!',
        en: 'Missed the person you called? Leave two clear pieces of info: your name and a callback request.',
      },
      vocab: [
        { en: 'leave a message', ipa: '/liːv ə ˈmes.ɪdʒ/', vi: 'để lại lời nhắn', example: 'Can I leave a message?' },
        { en: 'call me back', ipa: '/kɑːl miː bæk/', vi: 'gọi lại cho mình', example: 'Please ask him to call me back.' },
        { en: 'got it', ipa: '/ˈɡɑːt̬.ɪt/', vi: 'mình hiểu rồi / đã ghi nhận', example: 'Got it, thank you!' },
        { en: 'phone number', ipa: '/foʊn ˈnʌm.bɚ/', vi: 'số điện thoại', example: 'Here is my phone number.' },
      ],
      patterns: [
        {
          en: 'Please ask [him / her] to call me back.',
          vi: 'Nhờ bạn nhắn [anh ấy / chị ấy] gọi lại cho mình nhé.',
          note: { vi: 'Khi nghe xong lời nhắn, xác nhận ngắn gọn: "Got it! I will tell him."', en: 'Confirm cleanly: "Got it! I will tell him."' },
        },
      ],
      pronunciation: [
        {
          sound: 'Got it → /ˈɡɑː.t̬ɪt/',
          tip: {
            vi: 'Giọng Mỹ đọc nối "got it" thành "go-địt" rất nhẹ và gọn.',
            en: 'US flap-t links "got it" smoothly: GAH-dit.',
          },
          example: 'Got it! · Call me back.',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Khách', text: 'Can I leave a message for Nam?' },
        { speaker: 'B', speakerLabel: 'Linh', text: 'Yes, of course! Go ahead.' },
        { speaker: 'A', speakerLabel: 'Khách', text: 'This is David. Please ask him to call me back this afternoon.' },
        { speaker: 'B', speakerLabel: 'Linh', text: 'Got it! Does he have your phone number?' },
        { speaker: 'A', speakerLabel: 'Khách', text: 'Yes, he does. Thank you very much!' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và nhại theo cả câu để lại lời nhắn lẫn câu "Got it!"', en: 'Shadow both leaving a message and confirming with "Got it!"' },
        { vi: 'Thu âm 1 lời nhắn ngắn xưng tên bạn và nhờ người kia gọi lại.', en: 'Record a short callback message with your own name.' },
      ],
      voicePromptEn: 'Can I leave a message? This is Linh. Please ask him to call me back this afternoon.',
      voicePromptVi: 'Mình để lại lời nhắn được không? Đây là Linh. Nhắn anh ấy gọi lại cho mình chiều nay nhé.',
      nextDayTeaser: {
        vi: 'Ngày 3: Xin gặp ai đó ("Can I speak to…?") và cách báo đồng nghiệp đang họp!',
        en: 'Day 3: Asking to speak to someone & saying they are in a meeting!',
      },
    },
    {
      dayNumber: 3,
      slug: 'can-i-speak-to',
      title: { vi: 'Xin gặp ai đó & Báo đang bận họp', en: 'Asking to Speak to Someone' },
      subtitle: { vi: 'Can I speak to…? — He is in a meeting. Can I take a message?', en: 'Can I speak to…? — In a meeting / Can I take a message?' },
      goal: {
        vi: 'Mở lời xin gặp đúng người và biết hỗ trợ ghi lại lời nhắn khi đồng nghiệp đang họp.',
        en: 'Ask for the right person and offer to take a message professionally.',
      },
      intro: {
        vi: 'Khi gọi đến số bàn công ty, câu đầu tiên luôn là "Can I speak to…?". Và nếu bạn là người nghe máy giùm khi sếp đang họp, câu ghi điểm nhất là "He is in a meeting. Can I take a message?"',
        en: 'Master both sides of an office transfer: "Can I speak to…?" and "He is in a meeting. Can I take a message?"',
      },
      vocab: [
        { en: 'speak to', ipa: '/spiːk tuː/', vi: 'nói chuyện với', example: 'Can I speak to Ms. Hoa, please?' },
        { en: 'in a meeting', ipa: '/ɪn ə ˈmiː.t̬ɪŋ/', vi: 'đang trong cuộc họp', example: 'Sorry, she is in a meeting right now.' },
        { en: 'take a message', ipa: '/teɪk ə ˈmes.ɪdʒ/', vi: 'ghi lại lời nhắn', example: 'Can I take a message?' },
        { en: 'not at his desk', ipa: '/nɑːt æt hɪz desk/', vi: 'không có ở bàn làm việc', example: 'He is not at his desk right now.' },
      ],
      patterns: [
        {
          en: 'Sorry, [he/she] is in a meeting right now. Can I take a message?',
          vi: 'Xin lỗi, hiện tại [anh/chị ấy] đang họp. Mình ghi lại lời nhắn giúp bạn nhé?',
          note: { vi: 'Phân biệt nhanh: khách "leave a message", người nghe máy "take a message".', en: 'Caller leaves a message; receiver takes a message.' },
        },
      ],
      pronunciation: [
        {
          sound: 'speak /spiːk/',
          tip: {
            vi: 'Đọc rõ âm /iː/ dài và bật nhẹ âm /k/ cuối từ speak.',
            en: 'Hold the long /iː/ and finish with a crisp /k/ in speak.',
          },
          example: 'Can I speak to Hoa, please?',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Linh', text: 'Hello, ABC Office. Linh speaking.' },
        { speaker: 'B', speakerLabel: 'Khách', text: 'Hi, can I speak to Mr. Nam, please?' },
        { speaker: 'A', speakerLabel: 'Linh', text: 'I am sorry, he is in a meeting right now. Can I take a message?' },
        { speaker: 'B', speakerLabel: 'Khách', text: 'Yes, please tell him Sarah called about the schedule.' },
        { speaker: 'A', speakerLabel: 'Linh', text: 'Got it, Sarah. I will let him know right after his meeting.' },
      ],
      missionSteps: [
        { vi: 'Nghe audio và làm câu kiểm tra nghe hiểu bên dưới.', en: 'Listen and complete the listening check below.' },
        { vi: 'Thu âm câu báo đồng nghiệp đang họp và đề nghị ghi lại lời nhắn.', en: 'Record saying a colleague is in a meeting and offering to take a message.' },
      ],
      voicePromptEn: 'Hi, can I speak to Mr. Nam, please? Sorry, he is in a meeting right now. Can I take a message?',
      voicePromptVi: 'Chào bạn, cho mình nói chuyện với anh Nam nhé? Xin lỗi, anh ấy đang họp. Mình ghi lời nhắn giúp nhé?',
      nextDayTeaser: {
        vi: 'Ngày 4: Xử lý khi bị gọi nhầm số hoặc đang bận không nghe máy được!',
        en: 'Day 4: Handling wrong numbers and busy moments politely!',
      },
      listeningQuiz: {
        instruction: { vi: 'Nghe đoạn điện thoại trên và chọn thông tin đúng:', en: 'Pick the accurate detail from the call:' },
        items: [
          {
            id: 'w9d3-q1',
            question: { vi: 'Tại sao anh Nam không thể nghe máy lúc này?', en: 'Why can’t Mr. Nam answer right now?' },
            options: ['Anh ấy đang nghỉ phép', 'Anh ấy đang trong cuộc họp', 'Anh ấy ra ngoài ăn trưa'],
            correctIndex: 1,
            explanation: { vi: 'Linh nói: "He is in a meeting right now."', en: 'Linh says he is in a meeting right now.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'wrong-number-busy',
      title: { vi: 'Xử lý gọi nhầm số & Báo đang bận', en: 'Wrong Numbers & Calling Back Later' },
      subtitle: { vi: 'Wrong number, sorry about that, busy right now & call you later', en: 'Wrong number, sorry about that & call you later' },
      goal: {
        vi: 'Xử lý khéo léo hai tình huống bất ngờ trên điện thoại: gọi nhầm số và đang bận không tiện nói chuyện.',
        en: 'Handle wrong numbers and busy-right-now calls gracefully.',
      },
      intro: {
        vi: 'Nhỡ ai đó gọi nhầm số hoặc điện thoại reo đúng lúc bạn đang bận tay? Mấy câu siêu ngắn hôm nay sẽ giúp bạn xử lý trong 5 giây thật lịch sự!',
        en: 'Wrong number or bad timing? These quick, polite lines handle both in 5 seconds.',
      },
      vocab: [
        { en: 'wrong number', ipa: '/rɑːŋ ˈnʌm.bɚ/', vi: 'nhầm số rồi', example: 'Sorry, I think you have the wrong number.' },
        { en: 'sorry about that', ipa: '/ˈsɑːr.i əˈbaʊt ðæt/', vi: 'xin lỗi về chuyện đó nhé', example: 'Oh, sorry about that!' },
        { en: 'busy right now', ipa: '/ˈbɪz.i raɪt naʊ/', vi: 'bây giờ đang bận', example: "I'm a bit busy right now." },
        { en: 'call you later', ipa: '/kɑːl juː ˈleɪ.t̬ɚ/', vi: 'gọi lại cho bạn sau', example: 'Can I call you back later?' },
      ],
      patterns: [
        {
          en: "I'm sorry, I'm a bit busy right now. Can I call you back later?",
          vi: 'Xin lỗi nhé, hiện giờ mình hơi bận. Lát nữa mình gọi lại cho bạn được không?',
          note: { vi: 'Rất lịch sự khi đang họp hoặc đang lái xe.', en: 'Polite when driving or in a meeting.' },
        },
      ],
      pronunciation: [
        {
          sound: 'Âm w câm trong wrong',
          tip: {
            vi: 'Từ wrong đọc là /rɑːŋ/, chữ "w" ở đầu hoàn toàn câm nhé!',
            en: 'The "w" in wrong is silent: /rɑːŋ/.',
          },
          example: 'wrong number · sorry about that',
        },
      ],
      audioLines: [
        'Hello? Sorry, I think you have the wrong number.',
        'Oh, sorry about that! Have a good day.',
        "Hi Tom! I'm a bit busy right now.",
        'Can I call you back in twenty minutes?',
        'Great, talk to you soon!',
      ],
      missionSteps: [
        { vi: 'Nghe audio và đọc to câu báo nhầm số và câu hẹn gọi lại sau.', en: 'Shadow both the wrong-number line and callback line.' },
        { vi: 'Thu âm nói khi bạn đang bận và hẹn gọi lại sau 15 phút.', en: 'Record saying you are busy and will call back in 15 minutes.' },
      ],
      voicePromptEn: "Hi! I'm a bit busy right now. Can I call you back in fifteen minutes? Talk to you soon!",
      voicePromptVi: 'Chào bạn! Giờ mình hơi bận một chút. 15 phút nữa mình gọi lại cho bạn nhé? Nói chuyện sau nha!',
      nextDayTeaser: {
        vi: 'Ngày 5: Ghép trọn 1 cuộc điện thoại công việc hoàn chỉnh từ Alo đến Tạm biệt!',
        en: 'Day 5: Put together a complete office phone call from Hello to Goodbye!',
      },
    },
    {
      dayNumber: 5,
      slug: 'full-phone-call',
      title: { vi: 'Ghép trọn: Một cuộc điện thoại công việc', en: 'Full Work Phone Call Assembly' },
      subtitle: { vi: 'Nghe máy → Hỏi tên → Báo đồng nghiệp đang họp → Ghi lời nhắn', en: 'Answer → Identify → Explain meeting → Take a message' },
      goal: {
        vi: 'Thực hiện trôi chảy cả 5 bước của một cuộc gọi công sở chuyên nghiệp.',
        en: 'Handle all 5 beats of a smooth business phone call.',
      },
      intro: {
        vi: 'Hôm nay mình ghép toàn bộ các câu Ngày 1–4 thành một cuộc điện thoại công việc chuẩn chỉnh 100%. Mẹo nhỏ: hãy mỉm cười khi nói chuyện điện thoại — giọng nói nghe ấm áp hơn hẳn đấy!',
        en: 'Combine Days 1–4 into one polished phone call. Pro tip: smiling while speaking actually warms up your voice!',
      },
      vocab: [
        { en: 'bad connection', ipa: '/bæd kəˈnek.ʃən/', vi: 'sóng yếu / tín hiệu kém', example: 'Sorry, it is a bad connection.' },
        { en: 'repeat that', ipa: '/rɪˈpiːt ðæt/', vi: 'nhắc lại điều đó', example: 'Could you repeat that, please?' },
      ],
      patterns: [
        {
          en: 'Sorry, could you repeat your name, please?',
          vi: 'Xin lỗi, bạn có thể nhắc lại tên giúp mình không?',
          note: { vi: 'Cực kỳ hữu ích khi nghe không rõ qua điện thoại!', en: 'Lifesaver whenever phone audio gets fuzzy!' },
        },
      ],
      pronunciation: [
        {
          sound: 'repeat /rɪˈpiːt/',
          tip: {
            vi: 'Nhấn âm 2 kéo dài: ri-PÍT.',
            en: 'Stress the second syllable: ri-PEET.',
          },
          example: 'Could you repeat that, please?',
        },
      ],
      audioLines: [
        'Hello, ABC Office, this is Linh speaking. How can I help you?',
        'One moment, please. May I ask who is calling?',
        'Oh, hi David! Sorry, Mr. Nam is in a meeting right now.',
        'Can I take a message for him?',
        'Got it! Ask him to call you back before 4 PM.',
        'Thank you for calling, David. Have a great day!',
      ],
      missionSteps: [
        { vi: 'Nghe audio 2 lần, nhắm mắt thử cảm nhận như đang nghe điện thoại thật.', en: 'Listen twice with your eyes closed like a real call.' },
        { vi: 'Thu âm trọn vẹn 5–6 câu tiếp nhận cuộc gọi công việc của bạn.', en: 'Record your full 5–6 line receptionist/colleague call flow.' },
      ],
      voicePromptEn: 'Hello, this is Linh speaking. Sorry, Mr. Nam is in a meeting right now. Can I take a message? Got it, thank you for calling!',
      voicePromptVi: 'Alo, Linh đang nghe ạ. Xin lỗi anh Nam đang họp. Mình ghi lời nhắn nhé? Rõ rồi, cảm ơn bạn đã gọi!',
      nextDayTeaser: {
        vi: 'Ngày 6: Phản xạ nghe–nói điện thoại KHÔNG nhìn chữ!',
        en: 'Day 6: Voice-only Phone Speed Drill!',
      },
    },
    {
      dayNumber: 6,
      slug: 'phone-speed-drill',
      title: { vi: 'Luyện phản xạ nhanh: Nghe gọi Điện thoại', en: 'Voice-Only Phone Speed Drill' },
      subtitle: { vi: 'Tập nghe đầu dây bên kia và bật câu trả lời trong 4 giây', en: 'Answer incoming phone lines in 4 seconds' },
      goal: {
        vi: 'Tăng sự tự tin khi chỉ nghe giọng nói mà không có hình ảnh hỗ trợ.',
        en: 'Build real phone confidence using audio cues alone.',
      },
      intro: {
        vi: 'Thử thách "nhắm mắt nghe điện thoại"! Đừng nhìn văn bản vội — bấm nghe từng câu ở Speed Q&A Drill bên dưới rồi bật miệng trả lời như đang cầm máy thật nhé.',
        en: 'Challenge: don’t peek at the text first! Tap play on each Speed Drill line and respond as if your phone just rang.',
      },
      vocab: [
        { en: 'talk to you soon', ipa: '/tɑːk tuː juː suːn/', vi: 'nói chuyện lại sớm nhé', example: 'Okay, talk to you soon!' },
      ],
      patterns: [
        {
          en: 'Thank you for calling. Talk to you soon!',
          vi: 'Cảm ơn bạn đã gọi. Nói chuyện lại sớm nhé!',
          note: { vi: 'Câu cúp máy thân thiện và chuyên nghiệp.', en: 'Warm, natural way to wrap up any call.' },
        },
      ],
      pronunciation: [
        {
          sound: 'Nói chậm rõ khi gọi điện',
          tip: {
            vi: 'Qua điện thoại dễ mất âm cuối — nhớ đọc rõ tên riêng và số giờ (3 PM, 4 PM).',
            en: 'Keep names and times extra clear over phone audio.',
          },
          example: 'Before FOUR PM. · Talk to you SOON!',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Người gọi', text: 'Hello? Who is speaking, please?', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Người gọi', text: 'Hi, can I speak to Ms. Hoa?', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Người gọi', text: 'Can I leave a message for her?', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Người gọi', text: 'Please ask her to call me back at 4 PM.', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Người gọi', text: 'Sorry, is this Pizza House?', pauseAfterSec: 4 },
      ],
      missionSteps: [
        { vi: 'Chạy đủ 2 vòng Speed Q&A Drill không nhìn chữ trước.', en: 'Run 2 voice-only rounds of the Speed Drill.' },
        { vi: 'Thu âm lại câu bạn thích nhất để tự nghe chất giọng điện thoại của mình!', en: 'Record your favorite response and listen back to your phone voice!' },
      ],
      voicePromptEn: 'Hello, this is Linh speaking. Sorry, Hoa is in a meeting. Can I take a message? Got it, thank you!',
      voicePromptVi: 'Alo, Linh đang nghe. Xin lỗi Hoa đang họp. Mình ghi lời nhắn nhé? Đã rõ, cảm ơn bạn!',
      nextDayTeaser: {
        vi: 'Ngày 7: Cột mốc Tuần 1–9 — Đóng vai điện thoại & ôn tổng hợp siêu thú vị!',
        en: 'Day 7: Weeks 1–9 Milestone Role-Play & Progress Check!',
      },
      speedDrill: [
        {
          id: 'w9-sd-1',
          promptEn: 'Hello? Who is speaking, please?',
          promptVi: 'Alo? Xin hỏi ai đang nghe máy vậy ạ?',
          sampleAnswerEn: 'Hello, this is Linh speaking. How can I help you?',
          sampleAnswerVi: 'Alo, Linh đang nghe ạ. Mình giúp gì được cho bạn?',
          targetSeconds: 4,
        },
        {
          id: 'w9-sd-2',
          promptEn: 'Hi, can I speak to Mr. Nam?',
          promptVi: 'Chào bạn, cho mình gặp anh Nam được không?',
          sampleAnswerEn: 'Sorry, he is in a meeting right now. Can I take a message?',
          sampleAnswerVi: 'Xin lỗi, anh ấy đang họp. Mình ghi lời nhắn giúp bạn nhé?',
          targetSeconds: 4,
        },
        {
          id: 'w9-sd-3',
          promptEn: 'Please tell him to call me back before 5 PM.',
          promptVi: 'Nhắn anh ấy gọi lại cho mình trước 5 giờ chiều nhé.',
          sampleAnswerEn: 'Got it! I will tell him right after the meeting.',
          sampleAnswerVi: 'Đã rõ! Mình sẽ nhắn ngay sau buổi họp.',
          targetSeconds: 4,
        },
        {
          id: 'w9-sd-4',
          promptEn: 'Sorry, is this the Coffee Shop?',
          promptVi: 'Xin lỗi, đây có phải Quán Cà Phê không ạ?',
          sampleAnswerEn: 'Oh, sorry—I think you have the wrong number.',
          sampleAnswerVi: 'Ồ xin lỗi—hình như bạn gọi nhầm số rồi ạ.',
          targetSeconds: 4,
        },
        {
          id: 'w9-sd-5',
          promptEn: 'Hey, are you free to talk right now?',
          promptVi: 'Này, giờ bạn có rảnh nói chuyện không?',
          sampleAnswerEn: "Sorry, I'm a bit busy right now. Can I call you back later?",
          sampleAnswerVi: 'Xin lỗi, giờ mình hơi bận. Lát mình gọi lại sau nhé?',
          targetSeconds: 4,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'phone-milestone-roleplay',
      title: { vi: 'Đóng vai & Cột mốc Tuần 1–9', en: 'Role-Play & Weeks 1–9 Milestone' },
      subtitle: { vi: 'Tiếp nhận cuộc gọi từ khách hàng Mark & tổng kết chặng 9 tuần', en: 'Handle a real client call with Mark & celebrate 9 weeks' },
      goal: {
        vi: 'Tự tin nghe gọi điện thoại bằng tiếng Anh và nhìn lại bước tiến lớn từ Tuần 1 đến Tuần 9.',
        en: 'Complete an unscripted client call and celebrate your 9-week milestone.',
      },
      intro: {
        vi: 'Thật đáng tự hào — bạn đã đi trọn 9 tuần đầu tiên! Hôm nay bạn đóng vai nghe cuộc gọi từ khách hàng Mark khi quản lý đang họp, ghi lời nhắn và hẹn gọi lại thật chuyên nghiệp nhé.',
        en: 'Huge milestone — 9 full weeks completed! Take an incoming call from client Mark while your manager is in a meeting.',
      },
      vocab: [
        { en: 'let him know', ipa: '/let hɪm noʊ/', vi: 'nhắn / báo cho anh ấy biết', example: 'I will let him know right away.' },
      ],
      patterns: [
        {
          en: 'I will let [him / her] know as soon as the meeting finishes.',
          vi: 'Mình sẽ nhắn [anh/chị ấy] ngay khi buổi họp kết thúc.',
          note: { vi: 'Câu kết cuộc gọi tạo ấn tượng siêu chu đáo.', en: 'Leaves a super professional impression.' },
        },
      ],
      pronunciation: [
        {
          sound: 'Ngữ điệu chuyên nghiệp qua điện thoại',
          tip: {
            vi: 'Giữ nhịp nói điềm tĩnh, rõ chữ và nhấn nhẹ các từ khóa (MEETING, MESSAGE, 4 PM).',
            en: 'Stay calm and clear, highlighting key words like MEETING, MESSAGE, and 4 PM.',
          },
          example: 'Thank you for calling, Mark!',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Mark', text: 'Hello, can I speak to Mr. David, please?' },
        { speaker: 'B', speakerLabel: 'Bạn', text: 'Hello, this is Linh speaking. Sorry, David is in a meeting right now.' },
        { speaker: 'A', speakerLabel: 'Mark', text: 'Oh, I see. Can I leave a message?' },
        { speaker: 'B', speakerLabel: 'Bạn', text: 'Of course! Go ahead.' },
        { speaker: 'A', speakerLabel: 'Mark', text: 'This is Mark. Please ask him to call me back before 4 PM.' },
        { speaker: 'B', speakerLabel: 'Bạn', text: 'Got it, Mark! I will let him know right after the meeting.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành Interactive Role-Play cuộc gọi cùng Mark.', en: 'Finish the Interactive Phone Role-Play with Mark.' },
        { vi: 'Tự chấm điểm cột mốc Tuần 9 trước khi bước vào 3 tuần nước rút cuối Level A0 (Tuần 10–12)!', en: 'Score your Week 9 milestone before the final 3 weeks of Level A0!' },
      ],
      voicePromptEn: 'Hello, this is Linh speaking. Sorry, David is in a meeting right now. Can I take a message? Got it, I will let him know!',
      voicePromptVi: 'Alo, Linh đang nghe ạ. Xin lỗi David đang họp. Mình ghi lời nhắn nhé? Rõ rồi, mình sẽ nhắn anh ấy ngay!',
      nextDayTeaser: {
        vi: 'Tuần 10: Đặt lịch họp, hẹn gặp & Dời lịch cực mượt!',
        en: 'Week 10: Scheduling Meetings & Rescheduling Smoothly!',
      },
      rolePlay: {
        scenario: {
          vi: 'Điện thoại văn phòng reo. Khách hàng Mark gọi muốn gặp quản lý David nhưng David đang bận họp.',
          en: 'The office phone rings. Client Mark asks for manager David, who is currently in a meeting.',
        },
        partnerName: 'Mark',
        lines: [
          {
            speaker: 'partner',
            en: 'Hello! Good morning. Can I speak to Mr. David, please?',
            vi: 'Alo! Chào buổi sáng. Cho tôi nói chuyện với anh David được không?',
          },
          {
            speaker: 'learner',
            en: 'Hello, this is Linh speaking. Sorry, David is in a meeting right now.',
            vi: 'Alo, mình đang nghe ạ. Xin lỗi, hiện tại David đang họp ạ.',
            hint: { vi: 'Xưng tên bằng "This is..." + báo đang họp', en: 'Use "This is..." + say he is in a meeting' },
          },
          {
            speaker: 'partner',
            en: 'Ah, I see. When will he be free?',
            vi: 'À, tôi hiểu rồi. Khi nào anh ấy rảnh nhỉ?',
          },
          {
            speaker: 'learner',
            en: 'His meeting finishes at 3 PM. Can I take a message?',
            vi: 'Buổi họp của anh ấy xong lúc 3 giờ chiều. Mình ghi lời nhắn giúp nhé?',
            hint: { vi: 'Báo giờ xong + hỏi "Can I take a message?"', en: 'Share finish time + offer to take a message' },
          },
          {
            speaker: 'partner',
            en: 'Yes, please! This is Mark. Please ask him to call me back before 4 PM.',
            vi: 'Vâng, nhờ bạn nhé! Tôi là Mark. Nhắn anh ấy gọi lại cho tôi trước 4 giờ chiều nhé.',
          },
          {
            speaker: 'learner',
            en: 'Got it, Mark! I will let him know right after his meeting. Thank you for calling!',
            vi: 'Đã rõ, Mark! Mình sẽ nhắn anh ấy ngay sau cuộc họp. Cảm ơn bạn đã gọi!',
            hint: { vi: 'Xác nhận "Got it!" + cảm ơn đã gọi', en: 'Confirm with "Got it!" + thank him for calling' },
          },
        ],
      },
    },
  ],
});

export const WEEKS_7_TO_9: LessonDay[] = [...WEEK_7, ...WEEK_8, ...WEEK_9];
