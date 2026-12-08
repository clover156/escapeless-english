import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_10 = buildWeekLessons({
  weekNumber: 10,
  level: 'Level A0',
  weekTitleVi: 'Họp hành & Đặt lịch hẹn',
  weekTitleEn: 'Meetings & Scheduling Appointments',
  days: [
    {
      dayNumber: 1,
      slug: 'checking-availability',
      title: { vi: 'Hỏi lịch rảnh của đồng nghiệp', en: 'Checking Availability' },
      subtitle: { vi: 'Are you free…?, tomorrow morning, this afternoon, next week', en: 'Are you free…?, tomorrow morning, this afternoon, next week' },
      goal: {
        vi: 'Hỏi được đồng nghiệp hoặc đối tác có rảnh vào sáng mai, chiều nay hay tuần tới không.',
        en: 'Ask whether someone is free at specific times naturally.',
      },
      intro: {
        vi: 'Bước vào 3 tuần nước rút cuối Level A0! Tuần 10 xoay quanh kỹ năng đặt lịch họp — điều bạn sẽ dùng hàng tuần ở mọi môi trường làm việc. Bắt đầu bằng câu siêu dễ: "Are you free…?"',
        en: 'Welcome to the final stretch of Level A0! Week 10 starts with asking availability using "Are you free…?"',
      },
      vocab: [
        { en: 'free', ipa: '/friː/', vi: 'rảnh rỗi', example: 'Are you free this afternoon?' },
        { en: 'tomorrow morning', ipa: '/təˈmɑːr.oʊ ˈmɔːr.nɪŋ/', vi: 'sáng mai', example: 'Are you free tomorrow morning?' },
        { en: 'this afternoon', ipa: '/ðɪs ˌæf.tɚˈnuːn/', vi: 'chiều nay', example: 'I am free this afternoon.' },
        { en: 'next week', ipa: '/nekst wiːk/', vi: 'tuần tới', example: 'Let us talk next week.' },
        { en: 'schedule', ipa: '/ˈskedʒ.uːl/', vi: 'lịch trình', example: 'Let me check my schedule.' },
      ],
      patterns: [
        {
          en: 'Are you free [tomorrow morning / at 2 PM]?',
          vi: 'Bạn có rảnh [sáng mai / lúc 2 giờ chiều] không?',
          note: { vi: 'Không cần thêm "in/on" trước tomorrow, this afternoon hay next week.', en: 'No "in/on" before tomorrow, this afternoon, or next week.' },
        },
      ],
      pronunciation: [
        {
          sound: 'schedule /ˈskedʒ.uːl/',
          tip: {
            vi: 'Giọng Mỹ đọc bắt đầu bằng "SKE-ju-ơl" (âm /sk/), rất rõ và gọn.',
            en: 'US English starts with /sk/: SKEJ-ool.',
          },
          example: 'Let me check my schedule.',
        },
      ],
      audioLines: [
        'Hi! Are you free this afternoon?',
        'Are you free tomorrow morning at 10 AM?',
        'Let me check my schedule.',
        'Yes, I am free after 2 PM.',
        'What about next week?',
      ],
      missionSteps: [
        { vi: 'Nghe và nhại theo 5 câu hỏi lịch rảnh.', en: 'Listen and shadow all 5 availability lines.' },
        { vi: 'Thu âm hỏi lịch rảnh cho chiều nay và sáng mai.', en: 'Record asking if someone is free this afternoon or tomorrow morning.' },
      ],
      voicePromptEn: 'Hi! Are you free this afternoon at 2 PM? Or are you free tomorrow morning?',
      voicePromptVi: 'Chào bạn! Chiều nay lúc 2 giờ bạn có rảnh không? Hay sáng mai thì sao?',
      nextDayTeaser: {
        vi: 'Ngày 2: Đề xuất giờ gặp ("Let\'s meet at…", "How about 2 PM?")!',
        en: 'Day 2: Proposing a time ("Let\'s meet at…", "How about 2 PM?")!',
      },
    },
    {
      dayNumber: 2,
      slug: 'proposing-meeting-time',
      title: { vi: 'Đề xuất khung giờ & Đồng ý lịch hẹn', en: 'Proposing a Time & Agreeing' },
      subtitle: { vi: "Let's meet at…, How about 2 PM?, That sounds good", en: "Let's meet at…, How about 2 PM?, That sounds good" },
      goal: {
        vi: 'Đưa ra đề xuất giờ họp lịch sự bằng "How about…?" và đồng ý tự nhiên.',
        en: 'Suggest a meeting time smoothly and agree naturally.',
      },
      intro: {
        vi: 'Sau khi biết bạn kia rảnh, bạn chốt giờ cực nhanh bằng "How about 2 PM?" hoặc "Let\'s meet at 10 AM." Nếu thấy hợp lý, chỉ cần đáp "That sounds good!" hoặc "That works for me!"',
        en: 'Propose times effortlessly with "How about…?" and lock them in with "That works for me!"',
      },
      vocab: [
        { en: "Let's meet at", ipa: '/lets miːt æt/', vi: 'Mình gặp nhau lúc… nhé', example: "Let's meet at 10 AM." },
        { en: 'How about…?', ipa: '/haʊ əˈbaʊt/', vi: 'Còn [giờ/ngày này] thì sao?', example: 'How about 2 PM?' },
        { en: 'That sounds good', ipa: '/ðæt saʊndz ɡʊd/', vi: 'Nghe hợp lý đấy / Nhất trí', example: 'That sounds good to me!' },
        { en: 'works for me', ipa: '/wɝːks fɔːr miː/', vi: 'hợp với lịch của mình', example: '2 PM works for me.' },
      ],
      patterns: [
        {
          en: 'How about [day / time]? — That works for me!',
          vi: '[Ngày / giờ] thì sao? — Giờ đó hợp với mình đấy!',
          note: { vi: '"That works for me" là câu công sở Mỹ dùng nhiều nhất khi chốt lịch!', en: '"That works for me" is the #1 natural scheduling phrase.' },
        },
      ],
      pronunciation: [
        {
          sound: 'How about → /haʊ-ə-baʊt/',
          tip: {
            vi: 'Đọc nối mượt "hau-ơ-bao", nhấn rõ vào giờ phía sau (TWO PM, FRI-day).',
            en: 'Flow "how about" smoothly into the stressed time.',
          },
          example: 'How about TWO PM? · That works for me!',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Linh', text: 'We need to talk about the new project. How about tomorrow at 10 AM?' },
        { speaker: 'B', speakerLabel: 'Nam', text: 'That sounds good! Where should we meet?' },
        { speaker: 'A', speakerLabel: 'Linh', text: "Let's meet in Meeting Room A." },
        { speaker: 'B', speakerLabel: 'Nam', text: 'Great! 10 AM works for me.' },
      ],
      missionSteps: [
        { vi: 'Nghe và nhại theo cách đề xuất giờ và đáp "That works for me!"', en: 'Shadow both proposing a time and saying "That works for me!"' },
        { vi: 'Thu âm đề xuất 1 cuộc gặp lúc 2 giờ chiều ở phòng họp A.', en: 'Record proposing a 2 PM meeting in Meeting Room A.' },
      ],
      voicePromptEn: "How about tomorrow at 2 PM? Let's meet in Meeting Room A. That works for me!",
      voicePromptVi: 'Chiều mai lúc 2 giờ thì sao? Mình gặp ở Phòng họp A nhé. Giờ đó hợp với mình!',
      nextDayTeaser: {
        vi: 'Ngày 3: Khi bạn bị trùng lịch — cách xin dời giờ thật khéo!',
        en: 'Day 3: Politely rescheduling when you are busy!',
      },
    },
    {
      dayNumber: 3,
      slug: 'rescheduling-politely',
      title: { vi: 'Báo bận & Xin dời lịch hẹn', en: 'Saying You Are Busy & Rescheduling' },
      subtitle: { vi: "I'm busy, change the time, How about Friday?, next Monday", en: "I'm busy, change the time & suggest a new slot" },
      goal: {
        vi: 'Từ chối lịch bị trùng một cách lịch sự và lập tức gợi ý khung giờ thay thế.',
        en: 'Decline a clashing time slot politely and propose an alternative.',
      },
      intro: {
        vi: 'Nguyên tắc vàng khi đổi lịch: đừng chỉ nói "I\'m busy!" rồi dừng lại — hãy kèm ngay một lựa chọn mới ("Can we move it to Friday?"). Người nghe sẽ thấy bạn rất chu đáo!',
        en: 'Golden rule of rescheduling: never just say "I\'m busy"—always offer the next open slot right away!',
      },
      vocab: [
        { en: 'reschedule', ipa: '/ˌriːˈskedʒ.uːl/', vi: 'dời lịch hẹn', example: 'Can we reschedule our meeting?' },
        { en: 'change the time', ipa: '/tʃeɪndʒ ðə taɪm/', vi: 'đổi giờ', example: 'Sorry, can we change the time?' },
        { en: 'have another meeting', ipa: '/hæv əˈnʌð.ɚ ˈmiː.t̬ɪŋ/', vi: 'bận một cuộc họp khác', example: 'I have another meeting at 2 PM.' },
        { en: 'next Monday', ipa: '/nekst ˈmʌn.deɪ/', vi: 'thứ Hai tuần tới', example: 'How about next Monday?' },
      ],
      patterns: [
        {
          en: "Sorry, I'm busy at [time]. Can we move it to [new time]?",
          vi: 'Xin lỗi, lúc [giờ cũ] mình bận rồi. Mình dời sang [giờ mới] được không?',
          note: { vi: 'Dùng "move it to..." nghe vừa ngắn vừa cực tự nhiên.', en: '"Move it to..." is super crisp and natural.' },
        },
      ],
      pronunciation: [
        {
          sound: 'reschedule /ˌriːˈskedʒ.uːl/',
          tip: {
            vi: 'Đọc là ri-SKE-ju-ơl, nhấn vào âm SKE.',
            en: 'Stress SKEJ: re-SKEJ-ool.',
          },
          example: 'Can we reschedule? · How about Friday?',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Nam', text: 'Can we meet on Thursday at 2 PM?' },
        { speaker: 'B', speakerLabel: 'Linh', text: "Sorry, I'm busy at 2 PM. I have another meeting." },
        { speaker: 'A', speakerLabel: 'Nam', text: 'No problem! When are you free?' },
        { speaker: 'B', speakerLabel: 'Linh', text: 'Can we move it to Friday morning at 10 AM?' },
        { speaker: 'A', speakerLabel: 'Nam', text: 'Friday at 10 AM works for me!' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm câu hỏi kiểm tra lịch mới bên dưới.', en: 'Listen and check the new meeting slot below.' },
        { vi: 'Thu âm báo bận lúc 2 giờ và đề xuất dời sang sáng thứ Sáu.', en: 'Record saying you are busy at 2 PM and moving it to Friday morning.' },
      ],
      voicePromptEn: "Sorry, I'm busy at 2 PM because I have another meeting. Can we reschedule to Friday at 10 AM?",
      voicePromptVi: 'Xin lỗi, 2 giờ mình bận họp khác rồi. Mình dời sang 10 giờ sáng thứ Sáu được không?',
      nextDayTeaser: {
        vi: 'Ngày 4: Xác nhận lịch hẹn & gửi lời mời lịch (Calendar Invite)!',
        en: 'Day 4: Confirming appointments & sending a calendar invite!',
      },
      listeningQuiz: {
        instruction: { vi: 'Nghe lại hội thoại trên và chọn lịch họp cuối cùng:', en: 'Pick the final agreed meeting time:' },
        items: [
          {
            id: 'w10d3-q1',
            question: { vi: 'Cuối cùng Nam và Linh chốt gặp nhau vào lúc nào?', en: 'When did Nam and Linh agree to meet?' },
            options: ['Thứ Năm lúc 2 giờ chiều', 'Thứ Sáu lúc 10 giờ sáng', 'Thứ Hai tuần tới'],
            correctIndex: 1,
            explanation: { vi: 'Họ chốt: "Friday morning at 10 AM".', en: 'They agreed on Friday morning at 10 AM.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'confirming-calendar-invite',
      title: { vi: 'Xác nhận lịch hẹn & Gửi Calendar Invite', en: 'Confirming & Sending Calendar Invites' },
      subtitle: { vi: 'See you then, Confirmed, Got it & calendar invite', en: 'See you then, Confirmed & calendar invite' },
      goal: {
        vi: 'Chốt gọn lịch họp, xác nhận lại ngày giờ và báo sẽ gửi lời mời qua lịch.',
        en: 'Confirm the agreed time clearly and mention sending a calendar invite.',
      },
      intro: {
        vi: 'Để không bao giờ có chuyện "ơ mình tưởng họp thứ Năm?", bạn luôn chốt lại 1 câu ngắn xác nhận ngày giờ kèm "I\'ll send you a calendar invite. See you then!"',
        en: 'Avoid mix-ups by ending every scheduling chat with a crisp confirmation and "I\'ll send you a calendar invite!"',
      },
      vocab: [
        { en: 'confirmed', ipa: '/kənˈfɝːmd/', vi: 'đã xác nhận', example: 'Friday at 10 AM is confirmed.' },
        { en: 'calendar invite', ipa: '/ˈkæl.ən.dɚ ˈɪn.vaɪt/', vi: 'lời mời họp trên lịch', example: "I'll send a calendar invite." },
        { en: 'see you then', ipa: '/siː juː ðen/', vi: 'hẹn gặp bạn lúc đó nhé', example: 'Great, see you then!' },
        { en: 'on my calendar', ipa: '/ɑːn maɪ ˈkæl.ən.dɚ/', vi: 'đã ghi vào lịch của mình', example: "It's on my calendar." },
      ],
      patterns: [
        {
          en: "I'll send you a calendar invite. See you then!",
          vi: 'Mình sẽ gửi lời mời họp trên lịch nhé. Hẹn gặp bạn lúc đó!',
          note: { vi: 'Cực kỳ chuyên nghiệp và gọn gàng cho cả họp trực tiếp lẫn online.', en: 'Works smoothly for both in-person and online meetings.' },
        },
      ],
      pronunciation: [
        {
          sound: 'calendar /ˈkæl.ən.dɚ/',
          tip: {
            vi: 'Nhấn âm đầu KAL: KA-lơn-đơ.',
            en: 'Stress the first syllable: KAL-un-der.',
          },
          example: 'calendar invite · confirmed · see you then',
        },
      ],
      audioLines: [
        'Great! So Friday at 10 AM is confirmed.',
        "I'll send you a calendar invite right now.",
        'Got it! It is on my calendar.',
        'Thanks! See you then!',
      ],
      missionSteps: [
        { vi: 'Nhại theo 4 câu xác nhận lịch với giọng gọn gàng, chắc chắn.', en: 'Shadow all 4 confirmation lines clearly.' },
        { vi: 'Thu âm chốt lịch thứ Sáu 10 giờ sáng và báo gửi calendar invite.', en: 'Record confirming Friday 10 AM and sending a calendar invite.' },
      ],
      voicePromptEn: "Great! Friday at 10 AM is confirmed. I'll send you a calendar invite right now. See you then!",
      voicePromptVi: 'Tuyệt! 10 giờ sáng thứ Sáu đã chốt nhé. Mình gửi lời mời lịch ngay đây. Hẹn gặp lúc đó!',
      nextDayTeaser: {
        vi: 'Ngày 5: Ghép trọn tình huống đặt lịch & thêm cụm công sở cực hay (quick sync, running late)!',
        en: 'Day 5: Full scheduling assembly + pro phrases (quick sync, running late)!',
      },
    },
    {
      dayNumber: 5,
      slug: 'quick-sync-assembly',
      title: { vi: 'Ghép trọn: Đặt lịch họp nhanh (Quick Sync)', en: 'Full Scheduling Assembly & Quick Sync' },
      subtitle: { vi: 'Quick sync, tight schedule, running late & reschedule', en: 'Quick sync, tight schedule, running late & reschedule' },
      goal: {
        vi: 'Dùng tự nhiên 4 cụm từ văn phòng hiện đại khi hẹn họp nhanh và báo trễ 5 phút.',
        en: 'Use modern workplace collocations to schedule a quick sync smoothly.',
      },
      intro: {
        vi: 'Trong công ty hiện đại, đồng nghiệp hay nói "Let\'s have a quick sync" (họp trao đổi nhanh 10 phút) hoặc "I\'m running 5 minutes late" (mình vào trễ 5 phút). Hôm nay mình ghép toàn bộ Tuần 10 cùng mấy cụm siêu xịn này nhé!',
        en: 'Modern teams love "quick sync" and "running 5 minutes late". Combine them with all of Week 10 today!',
      },
      vocab: [
        { en: 'quick sync', ipa: '/kwɪk sɪŋk/', vi: 'cuộc trao đổi nhanh (5–15 phút)', example: 'Can we have a quick sync today?' },
        { en: 'tight schedule', ipa: '/taɪt ˈskedʒ.uːl/', vi: 'lịch trình dày đặc', example: 'I have a tight schedule today.' },
        { en: 'running late', ipa: '/ˈrʌn.ɪŋ leɪt/', vi: 'đang bị trễ giờ', example: "Sorry, I'm running five minutes late." },
      ],
      patterns: [
        {
          en: "Sorry, I'm running 5 minutes late.",
          vi: 'Xin lỗi nhé, mình sẽ vào trễ khoảng 5 phút.',
          note: { vi: 'Câu nhắn hoặc gọi báo trễ cực lịch sự và tự nhiên.', en: 'The cleanest way to say you are a few minutes behind.' },
        },
      ],
      pronunciation: [
        {
          sound: 'sync /sɪŋk/',
          tip: {
            vi: 'Đọc giống hệt từ sink (/sɪŋk/), có âm /k/ gọn ở cuối.',
            en: 'Pronounced just like "sink" with a crisp /k/.',
          },
          example: 'quick sync · tight schedule · running late',
        },
      ],
      audioLines: [
        'Hi! Can we have a quick sync about the client report?',
        'I have a tight schedule this morning, so how about 3 PM?',
        'If you are busy at 3 PM, we can move it to tomorrow morning.',
        'Awesome! 3 PM is confirmed—I will send you a calendar invite.',
        "Also, sorry in advance if I'm running five minutes late!",
      ],
      missionSteps: [
        { vi: 'Nghe 2 lần rồi nhại theo toàn bộ 5 câu đặt lịch họp nhanh.', en: 'Listen twice and shadow all 5 scheduling lines.' },
        { vi: 'Thu âm hẹn một cuộc họp quick sync và xác nhận gửi calendar invite.', en: 'Record setting up a quick sync and sending a calendar invite.' },
      ],
      voicePromptEn: "Hi! Can we have a quick sync today? How about 3 PM? Awesome, it's confirmed. I'll send you a calendar invite!",
      voicePromptVi: 'Chào bạn! Hôm nay mình họp nhanh một chút được không? 3 giờ chiều thì sao? Tuyệt, chốt nhé, mình gửi lời mời lịch đây!',
      nextDayTeaser: {
        vi: 'Ngày 6: Phản xạ nhanh đặt lịch và dời lịch trong 4 giây!',
        en: 'Day 6: Scheduling & rescheduling Speed Drill!',
      },
    },
    {
      dayNumber: 6,
      slug: 'scheduling-speed-drill',
      title: { vi: 'Luyện phản xạ nhanh: Đặt & Dời lịch họp', en: 'Speed Drill: Scheduling Meetings' },
      subtitle: { vi: 'Nghe đề nghị hẹn họp và chốt hoặc đổi giờ trong 4 giây', en: 'Confirm or reschedule meeting times within 4 seconds' },
      goal: {
        vi: 'Phản xạ tự nhiên với 5 tình huống hỏi lịch, đồng ý, báo bận và gửi lịch hẹn.',
        en: 'Handle 5 scheduling and rescheduling prompts rapidly.',
      },
      intro: {
        vi: 'Đồng nghiệp đang mở lịch Google Calendar và hỏi nhanh mấy khung giờ trống của bạn! Bấm chạy Speed Q&A Drill và bật câu trả lời thật trơn tru nhé.',
        en: 'Your teammate has their calendar open and is throwing out time slots—respond smoothly in under 4 seconds!',
      },
      vocab: [
        { en: 'morning / afternoon', ipa: '/ˈmɔːr.nɪŋ/ · /ˌæf.tɚˈnuːn/', vi: 'buổi sáng / buổi chiều', example: 'Morning works better for me.' },
      ],
      patterns: [
        {
          en: '[Time] works better for me.',
          vi: '[Khung giờ này] tiện cho mình hơn.',
          note: { vi: 'Rất lịch sự khi chọn 1 trong 2 giờ người khác đưa ra.', en: 'Polite when picking between two options.' },
        },
      ],
      pronunciation: [
        {
          sound: 'Nhấn rõ ngày & giờ',
          tip: {
            vi: 'Khi chốt lịch, đọc to và rõ THỨ + GIỜ (FRIDAY at TEN AM) để tránh nhầm lẫn.',
            en: 'Stress the DAY and TIME clearly (FRIDAY at TEN AM).',
          },
          example: 'FRIDAY at TEN AM works for me.',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Đồng nghiệp', text: 'Are you free this afternoon at 2 PM?', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Đồng nghiệp', text: 'Can we have a quick sync tomorrow morning?', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Đồng nghiệp', text: 'Sorry, I have another meeting at 10 AM. When else are you free?', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Đồng nghiệp', text: 'How about Friday at 3 PM?', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Đồng nghiệp', text: 'Will you send the calendar invite?', pauseAfterSec: 4 },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 2 vòng Speed Q&A Drill bên dưới.', en: 'Complete 2 rounds of the Speed Drill.' },
        { vi: 'Thu âm trả lời 3 câu chốt lịch thật nhanh gọn.', en: 'Record 3 crisp scheduling replies.' },
      ],
      voicePromptEn: "Sorry, I'm busy at 2 PM. How about tomorrow at 10 AM? Great, I'll send you a calendar invite. See you then!",
      voicePromptVi: 'Xin lỗi 2 giờ mình bận rồi. 10 giờ sáng mai thì sao? Tuyệt, mình gửi lời mời lịch nhé. Hẹn gặp lúc đó!',
      nextDayTeaser: {
        vi: 'Ngày 7: Đóng vai chốt lịch họp dự án cùng đối tác Sarah!',
        en: 'Day 7: Scheduling a Meeting Role-Play with Sarah!',
      },
      speedDrill: [
        {
          id: 'w10-sd-1',
          promptEn: 'Are you free this afternoon at 2 PM?',
          promptVi: 'Chiều nay lúc 2 giờ bạn có rảnh không?',
          sampleAnswerEn: "Sorry, I'm busy at 2 PM. How about 4 PM?",
          sampleAnswerVi: 'Xin lỗi, 2 giờ mình bận rồi. 4 giờ chiều thì sao?',
          targetSeconds: 4,
        },
        {
          id: 'w10-sd-2',
          promptEn: 'Can we have a quick sync tomorrow morning?',
          promptVi: 'Sáng mai mình họp nhanh một chút được không?',
          sampleAnswerEn: 'Yes! 10 AM works for me.',
          sampleAnswerVi: 'Được chứ! 10 giờ sáng hợp với mình đấy.',
          targetSeconds: 3,
        },
        {
          id: 'w10-sd-3',
          promptEn: 'How about Friday at 3 PM?',
          promptVi: 'Thứ Sáu lúc 3 giờ chiều thì sao?',
          sampleAnswerEn: 'That sounds good! Friday at 3 PM is confirmed.',
          sampleAnswerVi: 'Nghe hợp lý đấy! Chốt 3 giờ chiều thứ Sáu nhé.',
          targetSeconds: 4,
        },
        {
          id: 'w10-sd-4',
          promptEn: 'Can we move our meeting to next Monday?',
          promptVi: 'Mình dời cuộc họp sang thứ Hai tuần tới được không?',
          sampleAnswerEn: 'Sure, no problem! Let me check my schedule.',
          sampleAnswerVi: 'Được chứ, không vấn đề! Để mình xem lịch nhé.',
          targetSeconds: 4,
        },
        {
          id: 'w10-sd-5',
          promptEn: 'Will you send the calendar invite?',
          promptVi: 'Bạn sẽ gửi lời mời họp trên lịch nhé?',
          sampleAnswerEn: "Yes, I'll send it right now. See you then!",
          sampleAnswerVi: 'Vâng, mình gửi ngay bây giờ. Hẹn gặp bạn lúc đó!',
          targetSeconds: 3,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'scheduling-meeting-roleplay',
      title: { vi: 'Đóng vai: Sắp xếp & Dời lịch họp', en: 'Role-Play: Scheduling a Meeting' },
      subtitle: { vi: 'Thỏa thuận khung giờ họp nhanh và gửi lịch cùng Sarah', en: 'Negotiate a meeting slot & confirm with Sarah' },
      goal: {
        vi: 'Tự tin trao đổi, dời lịch bị trùng và chốt giờ họp thành công trong hội thoại thực tế.',
        en: 'Navigate a scheduling conflict and confirm a meeting cleanly.',
      },
      intro: {
        vi: 'Sarah nhắn muốn hẹn họp về dự án mới, nhưng khung giờ đầu tiên lại trùng lịch của bạn! Hãy nhập vai thương lượng lịch mới thật khéo cùng Sarah và chấm điểm Tuần 10 nhé.',
        en: 'Sarah wants a meeting, but her first time slot clashes with yours! Reschedule smoothly and score Week 10.',
      },
      vocab: [
        { en: 'looking forward to it', ipa: '/ˈlʊk.ɪŋ ˈfɔːr.wɚd tuː ɪt/', vi: 'rất mong chờ buổi gặp', example: 'Great, looking forward to it!' },
      ],
      patterns: [
        {
          en: "Let's lock in [day and time]. See you then!",
          vi: 'Chốt [ngày giờ] nhé. Hẹn gặp bạn lúc đó!',
          note: { vi: 'Câu chốt lịch cực tự nhiên.', en: 'Confident, upbeat way to lock in a slot.' },
        },
      ],
      pronunciation: [
        {
          sound: 'Giọng chốt lịch rõ ràng',
          tip: {
            vi: 'Đọc chắc nhịp ngày giờ cuối cùng để cả hai cùng yên tâm.',
            en: 'Repeat the final day and time clearly so both sides are aligned.',
          },
          example: 'Friday at 10 AM is confirmed!',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Sarah', text: 'Hi! Can we have a quick sync tomorrow at 2 PM?' },
        { speaker: 'B', speakerLabel: 'Bạn', text: "Sorry Sarah, I'm busy at 2 PM. I have another meeting." },
        { speaker: 'A', speakerLabel: 'Sarah', text: 'No worries! When are you free?' },
        { speaker: 'B', speakerLabel: 'Bạn', text: 'How about Friday morning at 10 AM?' },
        { speaker: 'A', speakerLabel: 'Sarah', text: 'Friday at 10 AM works for me!' },
        { speaker: 'B', speakerLabel: 'Bạn', text: "Great! I'll send you a calendar invite. See you then!" },
      ],
      missionSteps: [
        { vi: 'Hoàn thành Interactive Role-Play cùng Sarah.', en: 'Complete the Interactive Role-Play with Sarah.' },
        { vi: 'Chấm điểm Tuần 10 để mở sang Tuần 11 — Xử lý sự cố & Xin lỗi chuyên nghiệp!', en: 'Score Week 10 to unlock Week 11!' },
      ],
      voicePromptEn: "Sorry, I'm busy at 2 PM. How about Friday morning at 10 AM? Great, I'll send you a calendar invite. See you then!",
      voicePromptVi: 'Xin lỗi 2 giờ mình bận. 10 giờ sáng thứ Sáu thì sao? Tuyệt, mình sẽ gửi lời mời lịch. Hẹn gặp lúc đó!',
      nextDayTeaser: {
        vi: 'Tuần 11: Báo sự cố văn phòng, Xin lỗi & Xử lý lỗi sai chuyên nghiệp!',
        en: 'Week 11: Office Problems, Complaints & Apologies!',
      },
      rolePlay: {
        scenario: {
          vi: 'Đồng nghiệp Sarah muốn hẹn họp nhanh (quick sync) chiều mai lúc 2 giờ nhưng bạn bị trùng lịch. Hãy cùng thương lượng giờ mới nhé.',
          en: 'Colleague Sarah asks for a quick sync tomorrow at 2 PM, but you have a clash. Reschedule smoothly.',
        },
        partnerName: 'Sarah',
        lines: [
          {
            speaker: 'partner',
            en: 'Hi! Can we have a quick sync about the report tomorrow at 2 PM?',
            vi: 'Chào bạn! Chiều mai lúc 2 giờ mình họp nhanh về báo cáo được không?',
          },
          {
            speaker: 'learner',
            en: "Sorry Sarah, I'm busy at 2 PM. I have another meeting.",
            vi: 'Xin lỗi Sarah, 2 giờ mình bận rồi. Mình có một cuộc họp khác.',
            hint: { vi: 'Báo bận lịch sự + nêu lý do ngắn', en: 'Politely decline + brief reason' },
          },
          {
            speaker: 'partner',
            en: 'Oh, no problem! When are you free instead?',
            vi: 'Ồ không sao đâu! Vậy bạn rảnh lúc nào nhỉ?',
          },
          {
            speaker: 'learner',
            en: 'How about Friday morning at 10 AM? Does that work for you?',
            vi: 'Sáng thứ Sáu lúc 10 giờ thì sao? Giờ đó có hợp với bạn không?',
            hint: { vi: 'Gợi ý khung giờ mới bằng "How about...?"', en: 'Suggest a new time slot' },
          },
          {
            speaker: 'partner',
            en: 'Yes! Friday at 10 AM works great for me.',
            vi: 'Được luôn! 10 giờ sáng thứ Sáu rất hợp với mình.',
          },
          {
            speaker: 'learner',
            en: "Awesome! I'll send you a calendar invite right now. See you then!",
            vi: 'Tuyệt vời! Mình sẽ gửi lời mời họp trên lịch ngay đây. Hẹn gặp lúc đó!',
            hint: { vi: 'Xác nhận + gửi calendar invite + See you then', en: 'Confirm + mention calendar invite' },
          },
        ],
      },
    },
  ],
});

const WEEK_11 = buildWeekLessons({
  weekNumber: 11,
  level: 'Level A0',
  weekTitleVi: 'Báo Sự cố, Sửa lỗi & Xin lỗi lịch sự',
  weekTitleEn: 'Problems, Complaints & Apologies',
  days: [
    {
      dayNumber: 1,
      slug: 'tech-is-broken',
      title: { vi: 'Báo máy móc trục trặc ở văn phòng', en: 'Reporting Broken Office Equipment' },
      subtitle: { vi: "Doesn't work, is broken, the printer & the computer", en: "Doesn't work, is broken, printer & computer" },
      goal: {
        vi: 'Báo được cho bộ phận IT hoặc đồng nghiệp khi máy in, máy tính hay Wi-Fi gặp sự cố.',
        en: 'Report common office equipment issues clearly to IT or colleagues.',
      },
      intro: {
        vi: 'Máy in kẹt giấy, Wi-Fi rớt mạng hay máy tính đơ ngay trước giờ nộp báo cáo! Tuần 11 giúp bạn bình tĩnh mô tả sự cố cực ngắn gọn với "doesn\'t work" và "is broken".',
        en: 'Printer jammed or Wi-Fi down right before a deadline? Today’s 2 phrases—"doesn\'t work" and "is broken"—handle it cleanly.',
      },
      vocab: [
        { en: "doesn't work", ipa: '/ˈdʌz.ənt wɝːk/', vi: 'không hoạt động', example: "The printer doesn't work." },
        { en: 'is broken', ipa: '/ɪz ˈbroʊ.kən/', vi: 'bị hỏng rồi', example: 'My chair is broken.' },
        { en: 'printer', ipa: '/ˈprɪn.t̬ɚ/', vi: 'máy in', example: 'The office printer is broken.' },
        { en: 'computer', ipa: '/kəmˈpjuː.t̬ɚ/', vi: 'máy tính', example: "My computer doesn't work today." },
        { en: 'Wi-Fi', ipa: '/ˈwaɪ.faɪ/', vi: 'mạng Wi-Fi', example: "The Wi-Fi doesn't work in Room A." },
      ],
      patterns: [
        {
          en: "Excuse me, the [device] doesn't work.",
          vi: 'Xin lỗi, cái [thiết bị] không hoạt động ạ.',
          note: { vi: 'Dùng "doesn\'t work" cho 1 thiết bị số ít; nếu hỏng vật lý rõ rệt thì dùng "is broken".', en: 'Use "doesn\'t work" for malfunctioning devices; "is broken" for physical damage.' },
        },
      ],
      pronunciation: [
        {
          sound: "doesn't /ˈdʌz.ənt/",
          tip: {
            vi: 'Đọc rõ âm /z/ ở giữa "ĐƠ-zầnt", không đọc thành "đơ-sần".',
            en: 'Keep the voiced /z/ in doesn’t: DUZ-unt.',
          },
          example: "The printer doesn't work.",
        },
      ],
      audioLines: [
        "Excuse me, the printer doesn't work.",
        "My computer is very slow today.",
        "The Wi-Fi doesn't work in Meeting Room B.",
        'I think this microphone is broken.',
        'Can IT help us check it?',
      ],
      missionSteps: [
        { vi: 'Nghe audio và nhại theo rõ âm /z/ trong "doesn\'t work".', en: 'Shadow all 5 lines with a crisp /z/ in "doesn\'t work".' },
        { vi: 'Thu âm báo 2 sự cố văn phòng bất kỳ (máy in, Wi-Fi hoặc máy tính).', en: 'Record reporting 2 office equipment problems.' },
      ],
      voicePromptEn: "Excuse me, the printer doesn't work, and the Wi-Fi is very slow in Meeting Room B.",
      voicePromptVi: 'Xin lỗi, máy in không hoạt động và Wi-Fi trong Phòng họp B rất chậm ạ.',
      nextDayTeaser: {
        vi: 'Ngày 2: Cách chỉ ra một lỗi sai trong báo cáo thật khéo léo ("There is a mistake")!',
        en: 'Day 2: Pointing out a mistake in a report tactfully!',
      },
    },
    {
      dayNumber: 2,
      slug: 'pointing-out-mistakes',
      title: { vi: 'Chỉ ra lỗi sai thật khéo léo', en: 'Pointing Out Mistakes Tactfully' },
      subtitle: { vi: 'There is a mistake, not correct, in this report & slow', en: 'There is a mistake, not correct & in this report' },
      goal: {
        vi: 'Góp ý khi thấy sai số liệu hoặc sai thông tin mà vẫn giữ không khí làm việc hòa nhã.',
        en: 'Flag an error in a document gently and professionally.',
      },
      intro: {
        vi: 'Thấy một con số bị nhầm trong báo cáo của đồng nghiệp, nói "You are wrong!" thì hơi nặng nề đúng không? Thay vào đó hãy nói "I think there is a small mistake on page 2" — vừa rõ ràng vừa cực tinh tế!',
        en: 'Instead of a harsh "You are wrong!", softening with "I think there is a small mistake here" keeps teamwork smooth.',
      },
      vocab: [
        { en: 'mistake', ipa: '/mɪˈsteɪk/', vi: 'lỗi sai / nhầm lẫn', example: 'There is a small mistake in this report.' },
        { en: 'not correct', ipa: '/nɑːt kəˈrekt/', vi: 'chưa chính xác', example: 'This number is not correct.' },
        { en: 'page', ipa: '/peɪdʒ/', vi: 'trang (tài liệu)', example: 'Please check page two.' },
        { en: 'slow', ipa: '/sloʊ/', vi: 'chậm', example: 'The internet is really slow.' },
      ],
      patterns: [
        {
          en: 'I think there is a small mistake in [this report / this email].',
          vi: 'Mình nghĩ có một lỗi nhỏ trong [báo cáo / email này].',
          note: { vi: 'Cụm "I think… a small mistake" làm mềm lời góp ý cực hiệu quả.', en: '"I think… a small mistake" softens feedback politely.' },
        },
      ],
      pronunciation: [
        {
          sound: 'mistake /mɪˈsteɪk/',
          tip: {
            vi: 'Nhấn âm 2: mis-TẾCH, giữ rõ âm /k/ cuối.',
            en: 'Stress the second syllable: mi-STAYK.',
          },
          example: 'mistake · correct · report',
        },
      ],
      audioLines: [
        'Hi! I checked the weekly report.',
        'I think there is a small mistake on page two.',
        'The total number is not correct.',
        'Also, the email address is missing one letter.',
        'Could you check it before we send it?',
      ],
      missionSteps: [
        { vi: 'Nghe audio và làm bài kiểm tra nghe chi tiết bên dưới.', en: 'Listen and complete the detail check below.' },
        { vi: 'Thu âm câu góp ý nhẹ nhàng về một lỗi nhỏ trong báo cáo.', en: 'Record pointing out a small mistake politely.' },
      ],
      voicePromptEn: 'Hi! I think there is a small mistake on page two. This number is not correct.',
      voicePromptVi: 'Chào bạn! Mình nghĩ có một lỗi nhỏ ở trang 2. Con số này chưa chính xác ạ.',
      nextDayTeaser: {
        vi: 'Ngày 3: Cách xin lỗi chuyên nghiệp & hứa sửa ngay ("I\'m so sorry, I will fix it right away!")',
        en: 'Day 3: Professional apologies & fixing issues right away!',
      },
      listeningQuiz: {
        instruction: { vi: 'Nghe lại audio và chọn đúng vị trí có lỗi:', en: 'Where is the mistake in the report?' },
        items: [
          {
            id: 'w11d2-q1',
            question: { vi: 'Lỗi sai con số tổng nằm ở trang nào?', en: 'Which page has the incorrect total number?' },
            options: ['Trang 1', 'Trang 2', 'Trang cuối cùng'],
            correctIndex: 1,
            explanation: { vi: 'Audio nói: "I think there is a small mistake on page two."', en: 'The speaker says it is on page two.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'apologizing-and-fixing',
      title: { vi: 'Xin lỗi chuyên nghiệp & Sửa ngay lập tức', en: 'Apologizing & Fixing It Right Away' },
      subtitle: { vi: "I'm so sorry, I will fix it right away & check it again", en: "I'm so sorry, I will fix it right away & double-check" },
      goal: {
        vi: 'Nhận lỗi văn minh, cảm ơn người nhắc và cam kết sửa ngay lập tức.',
        en: 'Own a mistake professionally and promise a quick fix.',
      },
      intro: {
        vi: 'Ai đi làm cũng từng gõ nhầm 1 con số — điều khiến mọi người quý trọng bạn là cách phản ứng: "Oh, I\'m so sorry! Thank you for telling me. I will fix it right away."',
        en: 'Everyone slips up sometimes. Owning it with "I\'m so sorry—I will fix it right away" earns instant respect.',
      },
      vocab: [
        { en: "I'm so sorry", ipa: '/aɪm soʊ ˈsɑːr.i/', vi: 'mình rất xin lỗi', example: "Oh, I'm so sorry about that!" },
        { en: 'fix it', ipa: '/fɪks ɪt/', vi: 'sửa nó', example: 'I will fix it right now.' },
        { en: 'right away', ipa: '/raɪt əˈweɪ/', vi: 'ngay lập tức', example: 'I will send the new file right away.' },
        { en: 'check it again', ipa: '/tʃek ɪt əˈɡen/', vi: 'kiểm tra lại lần nữa', example: 'Let me check it again.' },
      ],
      patterns: [
        {
          en: "I'm so sorry about that! I will fix it right away.",
          vi: 'Mình rất xin lỗi về việc đó! Mình sẽ sửa ngay lập tức.',
          note: { vi: 'Thêm "Thank you for catching that!" nghe cực kỳ chuyên nghiệp.', en: 'Adding "Thank you for catching that!" sounds very polished.' },
        },
      ],
      pronunciation: [
        {
          sound: 'fix it → /fɪk-sɪt/',
          tip: {
            vi: 'Nối mượt âm /ks/ của fix sang it thành "fíc-sịt".',
            en: 'Link smoothly: FIK-sit.',
          },
          example: 'I will fix it right away.',
        },
      ],
      audioLines: [
        "Oh, I'm so sorry about that!",
        'Thank you for telling me.',
        'Let me check page two again.',
        'I will fix it right away.',
        'I will send you the updated report in five minutes.',
      ],
      missionSteps: [
        { vi: 'Nghe audio và đọc to câu xin lỗi + cam kết sửa ngay.', en: 'Shadow the apology and fix-it lines.' },
        { vi: 'Thu âm phản hồi khi đồng nghiệp báo có lỗi sai trong file của bạn.', en: 'Record your response when a coworker spots an error.' },
      ],
      voicePromptEn: "Oh, I'm so sorry about that! Thank you for telling me. I will fix it right away and check it again.",
      voicePromptVi: 'Ồ, mình rất xin lỗi về việc đó! Cảm ơn bạn đã báo. Mình sẽ sửa ngay và kiểm tra lại.',
      nextDayTeaser: {
        vi: 'Ngày 4: Hỏi khi nào sửa xong & đáp lại lời cảm ơn ("Thank you for your help — No problem!")',
        en: 'Day 4: Asking when it will be fixed & polite wrap-ups!',
      },
    },
    {
      dayNumber: 4,
      slug: 'follow-up-and-thanks',
      title: { vi: 'Hỏi tiến độ sửa & Cảm ơn sau khi xong', en: 'Following Up & Saying Thanks' },
      subtitle: { vi: 'Can you check it again? When will it be fixed? Thank you for your help!', en: 'When will it be fixed? & Thank you for your help!' },
      goal: {
        vi: 'Hỏi lịch sự khi nào sự cố được khắc phục và cảm ơn chân thành khi mọi thứ đã ổn.',
        en: 'Ask politely for a fix timeline and thank people smoothly.',
      },
      intro: {
        vi: 'Khi báo sự cố cho IT hay nhờ đồng nghiệp sửa file, ta cần hỏi khéo "Khi nào thì xong nhỉ?" rồi kết lại bằng một lời cảm ơn ấm áp. Hôm nay mình học trọn bộ 4 câu này nhé!',
        en: 'Follow up politely on fixes and wrap up warmly once everything is working again.',
      },
      vocab: [
        { en: 'When will it be fixed?', ipa: '/wen wɪl ɪt biː fɪkst/', vi: 'Khi nào thì nó được sửa xong?', example: 'When will the printer be fixed?' },
        { en: 'working now', ipa: '/ˈwɝː.kɪŋ naʊ/', vi: 'hoạt động lại rồi', example: 'Great, it is working now!' },
        { en: 'thank you for your help', ipa: '/θæŋk juː fɔːr jʊr help/', vi: 'cảm ơn sự giúp đỡ của bạn', example: 'Thank you for your help!' },
        { en: 'no problem', ipa: '/noʊ ˈprɑːb.ləm/', vi: 'không có gì đâu', example: 'No problem, anytime!' },
      ],
      patterns: [
        {
          en: 'When will [the printer / it] be fixed?',
          vi: 'Khi nào [máy in / nó] sẽ được sửa xong ạ?',
          note: { vi: 'Cực kỳ lịch sự và rõ ràng khi hỏi bộ phận hỗ trợ.', en: 'Polite and direct when asking IT or support.' },
        },
      ],
      pronunciation: [
        {
          sound: 'fixed /fɪkst/',
          tip: {
            vi: 'Đuôi -ed sau âm /ks/ đọc gọn là /t/: fiks-t (1 âm tiết thôi, không đọc "fíc-xịt").',
            en: 'One crisp syllable: /fɪkst/, ending in /t/.',
          },
          example: 'When will it be fixed?',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Linh', text: 'Excuse me, when will the printer be fixed?' },
        { speaker: 'B', speakerLabel: 'IT', text: 'It will be fixed in about fifteen minutes.' },
        { speaker: 'A', speakerLabel: 'Linh', text: 'Can you check the Wi-Fi in Room A too?' },
        { speaker: 'B', speakerLabel: 'IT', text: 'Sure, I checked it—it is working now!' },
        { speaker: 'A', speakerLabel: 'Linh', text: 'Awesome! Thank you so much for your help.' },
        { speaker: 'B', speakerLabel: 'IT', text: 'No problem at all!' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và chú ý phát âm gọn từ "fixed" (/fɪkst/).', en: 'Listen and nail the crisp /fɪkst/ sound.' },
        { vi: 'Thu âm hỏi khi nào máy in sửa xong và cảm ơn nhân viên IT.', en: 'Record asking when the printer will be fixed and thanking IT.' },
      ],
      voicePromptEn: 'Excuse me, when will the printer be fixed? Thank you so much for your help!',
      voicePromptVi: 'Xin lỗi, khi nào máy in sẽ được sửa xong ạ? Cảm ơn bạn đã giúp đỡ rất nhiều!',
      nextDayTeaser: {
        vi: 'Ngày 5: Ghép trọn tình huống xử lý lỗi văn phòng từ lúc phát hiện tới lúc giải quyết xong!',
        en: 'Day 5: Full office problem-solving flow!',
      },
    },
    {
      dayNumber: 5,
      slug: 'full-problem-solving',
      title: { vi: 'Ghép trọn: Xử lý sự cố văn phòng', en: 'Full Problem-Solving Assembly' },
      subtitle: { vi: 'Báo lỗi → Xin lỗi / Tìm cách sửa → Chốt thời gian → Cảm ơn', en: 'Report → Apologize / Fix → Timeline → Thank you' },
      goal: {
        vi: 'Nói liền mạch 5–6 câu để xử lý gọn một sự cố máy móc hoặc lỗi sai tài liệu.',
        en: 'Handle an office glitch or file error smoothly in 5–6 sentences.',
      },
      intro: {
        vi: 'Hôm nay mình ghép toàn bộ kỹ năng Tuần 11: khi gặp sự cố, bạn vừa biết báo cho IT, vừa biết nhận lỗi và hứa sửa nhanh nếu file của mình có sai sót!',
        en: 'Combine all of Week 11 today: reporting a tech glitch and fixing a report mistake calmly.',
      },
      vocab: [
        { en: 'updated version', ipa: '/ˌʌpˈdeɪ.t̬ɪd ˈvɝː.ʒən/', vi: 'bản đã cập nhật mới', example: 'Here is the updated version.' },
        { en: 'double-check', ipa: '/ˌdʌb.əlˈtʃek/', vi: 'kiểm tra kỹ lại lần hai', example: 'I will double-check all the numbers.' },
      ],
      patterns: [
        {
          en: "I'm so sorry—I'll fix it and send the updated version in 10 minutes.",
          vi: 'Mình rất xin lỗi—mình sẽ sửa và gửi bản cập nhật trong 10 phút nữa.',
          note: { vi: 'Câu xử lý khủng hoảng nhỏ gọn mà cực kỳ chuyên nghiệp.', en: 'Turns any small mistake into a trust-building moment.' },
        },
      ],
      pronunciation: [
        {
          sound: 'double-check',
          tip: {
            vi: 'Đọc chắc 2 nhịp "ĐÂ-bồ-chéc".',
            en: 'Clear rhythm: DUB-ul-chek.',
          },
          example: 'I will double-check it right away.',
        },
      ],
      audioLines: [
        "Hi IT team, the printer on the second floor doesn't work today.",
        'When will it be fixed? We need to print documents for the 2 PM meeting.',
        "Also, Sarah—I'm so sorry about the mistake on page two of the report.",
        'Thank you for telling me. I will double-check all the numbers right away.',
        'I will send you the updated version in ten minutes.',
        'Thank you so much for your help and patience!',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần và nhại theo mượt mà từng câu.', en: 'Listen twice and shadow all 6 lines smoothly.' },
        { vi: 'Thu âm đoạn xử lý sự cố 4–5 câu bằng chính giọng bình tĩnh, tự tin của bạn.', en: 'Record a calm 4–5 sentence problem-solving response.' },
      ],
      voicePromptEn: "I'm so sorry about the mistake on page two. I will fix it right away and double-check all the numbers. Thank you for your help!",
      voicePromptVi: 'Mình rất xin lỗi về lỗi sai ở trang 2. Mình sẽ sửa ngay và kiểm tra kỹ lại toàn bộ số liệu. Cảm ơn bạn đã giúp!',
      nextDayTeaser: {
        vi: 'Ngày 6: Phản xạ nhanh xử lý 5 tình huống lỗi công sở!',
        en: 'Day 6: Office Problem-Solving Speed Drill!',
      },
    },
    {
      dayNumber: 6,
      slug: 'problem-solving-drill',
      title: { vi: 'Luyện phản xạ nhanh: Báo lỗi & Xin lỗi', en: 'Speed Drill: Handling Problems' },
      subtitle: { vi: 'Phản ứng bình tĩnh trong 4 giây trước các sự cố bất ngờ', en: 'Stay calm and respond to 5 glitches in 4 seconds' },
      goal: {
        vi: 'Phản xạ đúng mẫu câu khi bị báo lỗi, hỏng thiết bị hoặc cần hỏi tiến độ sửa.',
        en: 'Respond rapidly and politely to 5 workplace problem prompts.',
      },
      intro: {
        vi: 'Gặp sự cố bất ngờ mà không bị cuống là kỹ năng siêu giá trị! Chạy Speed Q&A Drill hôm nay để luyện phản xạ điềm tĩnh, nói chuẩn trong vòng 4 giây nhé.',
        en: 'Staying calm when things break is a superpower! Practice 5 quick responses today.',
      },
      vocab: [
        { en: 'my mistake', ipa: '/maɪ mɪˈsteɪk/', vi: 'lỗi của mình rồi', example: 'Sorry, my mistake!' },
      ],
      patterns: [
        {
          en: 'Sorry, my mistake! Let me fix it right now.',
          vi: 'Xin lỗi, lỗi của mình! Để mình sửa ngay nhé.',
          note: { vi: 'Ngắn gọn, thẳng thắn và rất được đồng nghiệp đánh giá cao.', en: 'Direct, honest, and respected everywhere.' },
        },
      ],
      pronunciation: [
        {
          sound: 'Giữ giọng điềm tĩnh',
          tip: {
            vi: 'Đừng nói quá dồn dập khi xin lỗi — nói chậm rãi, rõ từng từ "I\'m so sorry" nghe chân thành hơn nhiều.',
            en: 'Slow down slightly on "I\'m so sorry" so it sounds genuinely sincere.',
          },
          example: "I'm so sorry. I will fix it right away.",
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Đồng nghiệp', text: 'Hey, I think there is a mistake in this report.', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Đồng nghiệp', text: 'What is wrong with the printer?', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Đồng nghiệp', text: 'How is the internet in Meeting Room B?', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Đồng nghiệp', text: 'When can you send the updated file?', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Đồng nghiệp', text: 'The Wi-Fi is working now! Anything else?', pauseAfterSec: 4 },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 2 vòng Speed Q&A Drill bên dưới.', en: 'Run 2 rounds of the Speed Drill below.' },
        { vi: 'Thu âm lại 3 câu xử lý lỗi trơn tru nhất của bạn.', en: 'Record your 3 smoothest problem-solving answers.' },
      ],
      voicePromptEn: "Oh, I'm so sorry! My mistake. I will fix it right away and send the updated file in ten minutes.",
      voicePromptVi: 'Ồ mình rất xin lỗi! Lỗi của mình. Mình sẽ sửa ngay và gửi bản cập nhật trong 10 phút nữa.',
      nextDayTeaser: {
        vi: 'Ngày 7: Đóng vai xử lý sự cố máy in & báo cáo cùng đồng nghiệp Tom!',
        en: 'Day 7: Office Problems Role-Play with Tom!',
      },
      speedDrill: [
        {
          id: 'w11-sd-1',
          promptEn: 'Hey, I think there is a mistake on page two.',
          promptVi: 'Này, mình nghĩ có một lỗi nhầm ở trang 2.',
          sampleAnswerEn: "Oh, I'm so sorry! I will fix it right away.",
          sampleAnswerVi: 'Ồ, mình rất xin lỗi! Mình sẽ sửa ngay lập tức.',
          targetSeconds: 4,
        },
        {
          id: 'w11-sd-2',
          promptEn: 'What happened to the printer?',
          promptVi: 'Máy in bị sao vậy bạn?',
          sampleAnswerEn: "The printer doesn't work today. It might be broken.",
          sampleAnswerVi: 'Hôm nay máy in không hoạt động. Có thể nó bị hỏng rồi.',
          targetSeconds: 4,
        },
        {
          id: 'w11-sd-3',
          promptEn: 'When will the updated report be ready?',
          promptVi: 'Khi nào bản báo cáo cập nhật sẽ xong?',
          sampleAnswerEn: 'I will check it again and send it in ten minutes.',
          sampleAnswerVi: 'Mình sẽ kiểm tra lại và gửi trong 10 phút nữa.',
          targetSeconds: 4,
        },
        {
          id: 'w11-sd-4',
          promptEn: 'How is the Wi-Fi in Meeting Room A?',
          promptVi: 'Wi-Fi trong Phòng họp A thế nào bạn?',
          sampleAnswerEn: "It's very slow today. Can IT check it?",
          sampleAnswerVi: 'Hôm nay chậm lắm. Bên IT kiểm tra giúp được không?',
          targetSeconds: 4,
        },
        {
          id: 'w11-sd-5',
          promptEn: 'Good news—the printer is fixed and working now!',
          promptVi: 'Tin vui—máy in sửa xong và chạy lại rồi nhé!',
          sampleAnswerEn: 'Awesome! Thank you so much for your help.',
          sampleAnswerVi: 'Tuyệt quá! Cảm ơn sự giúp đỡ của bạn rất nhiều.',
          targetSeconds: 3,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'office-problems-roleplay',
      title: { vi: 'Đóng vai: Xử lý sự cố nơi làm việc', en: 'Role-Play: Handling Office Problems' },
      subtitle: { vi: 'Sửa lỗi báo cáo & hỏi tình trạng máy in cùng Tom', en: 'Fix a report mistake & check the printer with Tom' },
      goal: {
        vi: 'Xử lý trọn vẹn một cuộc trao đổi sự cố văn phòng bằng giọng lịch sự, chuyên nghiệp.',
        en: 'Resolve a realistic office hiccup calmly and professionally.',
      },
      intro: {
        vi: 'Chỉ còn 1 tuần nữa là bạn tốt nghiệp Level A0 rồi! Hôm nay hãy nhập vai cùng đồng nghiệp Tom để giải quyết lỗi báo cáo và trục trặc máy in thật gọn gàng rồi chấm điểm Tuần 11 nhé.',
        en: 'Just one week left before graduating Level A0! Resolve a report error and printer glitch smoothly with Tom.',
      },
      vocab: [
        { en: 'all fixed', ipa: '/ɑːl fɪkst/', vi: 'đã sửa xong hết rồi', example: 'Great, it is all fixed now!' },
      ],
      patterns: [
        {
          en: 'Thank you for catching that! I will send the fixed version shortly.',
          vi: 'Cảm ơn bạn đã phát hiện giúp! Mình sẽ gửi bản đã sửa ngay.',
          note: { vi: 'Ghi điểm tuyệt đối về tinh thần đồng đội.', en: 'Shows awesome teamwork.' },
        },
      ],
      pronunciation: [
        {
          sound: 'catching that',
          tip: {
            vi: 'Đọc rõ âm /tʃ/ ở catching và âm /ð/ ở that.',
            en: 'Crisp /tʃ/ in catching and voiced /ð/ in that.',
          },
          example: 'Thank you for catching that!',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Tom', text: 'Hey, I checked the report—I think there is a small mistake on page two.' },
        { speaker: 'B', speakerLabel: 'Bạn', text: "Oh, I'm so sorry! Thank you for telling me. I will fix it right away." },
        { speaker: 'A', speakerLabel: 'Tom', text: 'No worries! Also, did you try printing it?' },
        { speaker: 'B', speakerLabel: 'Bạn', text: "Yes, but the printer doesn't work today. When will it be fixed?" },
      ],
      missionSteps: [
        { vi: 'Hoàn thành Interactive Role-Play cùng Tom.', en: 'Finish the Interactive Role-Play with Tom.' },
        { vi: 'Chấm điểm Tuần 11 để mở khóa Tuần 12 — Tuần tốt nghiệp Level A0!', en: 'Score Week 11 to unlock Week 12 — Level A0 Graduation!' },
      ],
      voicePromptEn: "Oh, I'm so sorry about that mistake! I will fix it right away. Also, the printer doesn't work today—thank you for your help!",
      voicePromptVi: 'Ồ, mình rất xin lỗi về lỗi đó! Mình sẽ sửa ngay. Mà hôm nay máy in cũng không chạy—cảm ơn bạn đã giúp nhé!',
      nextDayTeaser: {
        vi: 'Tuần 12: Kế hoạch tương lai & Tổng ôn Tốt nghiệp Level A0!',
        en: 'Week 12: Future Plans & Level A0 Graduation Checkpoint!',
      },
      rolePlay: {
        scenario: {
          vi: 'Tom vừa xem báo cáo của bạn và phát hiện một lỗi số nhỏ, đồng thời máy in văn phòng cũng đang bị lỗi.',
          en: 'Tom spots a small number error in your report, and the office printer is acting up too.',
        },
        partnerName: 'Tom',
        lines: [
          {
            speaker: 'partner',
            en: 'Hi! I checked the weekly report. I think there is a small mistake on page two.',
            vi: 'Chào bạn! Mình vừa xem báo cáo tuần. Mình nghĩ có một lỗi nhỏ ở trang 2.',
          },
          {
            speaker: 'learner',
            en: "Oh, I'm so sorry! Thank you for catching that. I will fix it right away.",
            vi: 'Ồ, mình rất xin lỗi! Cảm ơn bạn đã phát hiện giúp. Mình sẽ sửa ngay lập tức.',
            hint: { vi: 'Xin lỗi + cảm ơn + hứa sửa ngay', en: 'Apologize + thank him + promise to fix right away' },
          },
          {
            speaker: 'partner',
            en: 'No problem at all! When can you send the updated version?',
            vi: 'Không sao đâu! Khi nào bạn gửi bản cập nhật được nhỉ?',
          },
          {
            speaker: 'learner',
            en: 'I will double-check it and send it in ten minutes.',
            vi: 'Mình sẽ kiểm tra kỹ lại và gửi trong 10 phút nữa.',
            hint: { vi: 'Hẹn giờ gửi lại bản mới', en: 'Give a quick timeline' },
          },
          {
            speaker: 'partner',
            en: 'Awesome! By the way, do you need to print copies for the meeting?',
            vi: 'Tuyệt! À mà bạn có cần in bản cứng cho cuộc họp không?',
          },
          {
            speaker: 'learner',
            en: "Yes, but the printer doesn't work today. Do you know when it will be fixed?",
            vi: 'Có chứ, nhưng hôm nay máy in không chạy. Bạn có biết khi nào nó được sửa xong không?',
            hint: { vi: 'Báo máy in hỏng + hỏi khi nào sửa xong', en: 'Mention printer doesn’t work + ask when it will be fixed' },
          },
          {
            speaker: 'partner',
            en: 'IT just checked it—it is working now!',
            vi: 'Bên IT vừa kiểm tra—nó chạy lại rồi đấy!',
          },
          {
            speaker: 'learner',
            en: 'That is great news! Thank you so much for your help, Tom!',
            vi: 'Tin vui quá! Cảm ơn bạn đã giúp rất nhiều nhé, Tom!',
          },
        ],
      },
    },
  ],
});

const WEEK_12 = buildWeekLessons({
  weekNumber: 12,
  level: 'Level A0',
  weekTitleVi: 'Kế hoạch Tương lai & Tổng kết Tốt nghiệp A0',
  weekTitleEn: 'Future Plans & Level A0 Graduation',
  days: [
    {
      dayNumber: 1,
      slug: 'simple-future-will',
      title: { vi: 'Nói về kế hoạch ngày mai với "I will…"', en: 'Talking About Tomorrow with "I will…"' },
      subtitle: { vi: 'Tomorrow, next week, I will… & go to the office', en: 'Tomorrow, next week, I will… & go to the office' },
      goal: {
        vi: 'Nói mạch lạc kế hoạch ngày mai và tuần tới bằng cấu trúc siêu dễ: I will + động từ nguyên mẫu.',
        en: 'Share tomorrow’s and next week’s plans effortlessly with "I will + verb".',
      },
      intro: {
        vi: 'Chào mừng bạn đến với TUẦN 12 — tuần cuối cùng của chặng nền tảng Level A0! Sau khi đã làm chủ Hiện tại (Tuần 1–5) và Quá khứ (Tuần 6), hôm nay bạn hoàn thiện mảnh ghép thứ 3: Tương lai với "I will…"!',
        en: 'Welcome to Week 12 — the grand finale of Level A0! Complete your timeline today with simple future plans using "I will…".',
      },
      vocab: [
        { en: 'tomorrow', ipa: '/təˈmɑːr.oʊ/', vi: 'ngày mai', example: 'Tomorrow, I will go to the office.' },
        { en: 'I will', ipa: '/aɪ wɪl/ · /aɪl/', vi: 'mình sẽ', example: "I'll finish the report tomorrow." },
        { en: 'go to the office', ipa: '/ɡoʊ tuː ðə ˈɑː.fɪs/', vi: 'đến văn phòng', example: 'I will go to the office at 8 AM.' },
        { en: 'next month', ipa: '/nekst mʌnθ/', vi: 'tháng tới', example: 'Next month, I will start Level A1.' },
      ],
      patterns: [
        {
          en: 'Tomorrow, I will [base verb].',
          vi: 'Ngày mai mình sẽ [làm việc này].',
          note: { vi: 'Động từ sau "will" luôn giữ nguyên mẫu — không bao giờ thêm s hay ed!', en: 'Always use the plain base verb after "will".' },
        },
      ],
      pronunciation: [
        {
          sound: "I'll /aɪl/",
          tip: {
            vi: 'Khi nói tự nhiên, "I will" thường rút gọn mượt thành "I\'ll" (/aɪl/) như "ai-ơl".',
            en: 'In natural speech, "I will" contracts smoothly to "I\'ll" (/aɪl/).',
          },
          example: "I'll go to the office. · I'll call you tomorrow.",
        },
      ],
      audioLines: [
        'Tomorrow, I will go to the office early.',
        'At 9 AM, I will check my emails.',
        "In the afternoon, I'll have a meeting with my team.",
        'Next week, I will start a new project.',
        'Next month, I will move up to Level A1!',
      ],
      missionSteps: [
        { vi: 'Nghe audio 2 lượt và nhại theo nhịp nhẹ nhàng của "I will / I\'ll".', en: 'Listen twice and shadow both "I will" and "I\'ll".' },
        { vi: 'Thu âm nói 3 việc bạn sẽ làm vào ngày mai.', en: 'Record 3 things you will do tomorrow.' },
      ],
      voicePromptEn: 'Tomorrow, I will go to the office at 8 AM. I will check emails and have a meeting with my team.',
      voicePromptVi: 'Ngày mai mình sẽ đến văn phòng lúc 8 giờ sáng. Mình sẽ kiểm tra email và họp với nhóm.',
      nextDayTeaser: {
        vi: 'Ngày 2: Hỏi dự định cuối tuần ("What will you do?") — work from home, stay home & relax!',
        en: 'Day 2: Asking weekend plans ("What will you do?")!',
      },
    },
    {
      dayNumber: 2,
      slug: 'weekend-future-plans',
      title: { vi: 'Hỏi & Kể kế hoạch cuối tuần', en: 'Asking & Sharing Weekend Plans' },
      subtitle: { vi: 'What will you do…?, work from home, stay at home & relax', en: 'What will you do…?, work from home & relax' },
      goal: {
        vi: 'Hỏi thăm dự định cuối tuần của đồng nghiệp vào chiều thứ Sáu và kể kế hoạch của mình.',
        en: 'Ask Friday-afternoon weekend plans and share your own naturally.',
      },
      intro: {
        vi: 'Chiều thứ Sáu ở công ty, câu hỏi ai cũng thích nghe nhất là "What will you do this weekend?" Hôm nay mình tập hỏi và kể kế hoạch làm việc tại nhà (work from home) hoặc thư giãn cuối tuần nhé!',
        en: 'Friday afternoon’s favorite question: "What will you do this weekend?" Let’s practice both asking and answering.',
      },
      vocab: [
        { en: 'work from home', ipa: '/wɝːk frʌm hoʊm/', vi: 'làm việc tại nhà', example: 'I will work from home on Friday.' },
        { en: 'stay at home', ipa: '/steɪ æt hoʊm/', vi: 'ở nhà nghỉ ngơi', example: "I'll stay at home on Sunday." },
        { en: 'relax', ipa: '/rɪˈlæks/', vi: 'thư giãn', example: 'I will relax and read a book.' },
        { en: 'this weekend', ipa: '/ðɪs ˈwiːk.end/', vi: 'cuối tuần này', example: 'What will you do this weekend?' },
      ],
      patterns: [
        {
          en: 'What will you do [this weekend / tomorrow]?',
          vi: '[Cuối tuần này / Ngày mai] bạn sẽ làm gì?',
          note: { vi: 'Đảo "will" lên trước "you" là thành câu hỏi ngay!', en: 'Simply place "will" before "you" to form the question.' },
        },
      ],
      pronunciation: [
        {
          sound: 'relax /rɪˈlæks/',
          tip: {
            vi: 'Nhấn âm 2: ri-LÁCS, bật rõ âm /ks/ cuối.',
            en: 'Stress the second syllable: ri-LAKS.',
          },
          example: 'relax · work from home · this weekend',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Linh', text: 'Happy Friday! What will you do this weekend?' },
        { speaker: 'B', speakerLabel: 'Nam', text: 'On Saturday, I will visit my parents. On Sunday, I will stay at home and relax.' },
        { speaker: 'A', speakerLabel: 'Linh', text: 'That sounds great! Will you work from home next Monday?' },
        { speaker: 'B', speakerLabel: 'Nam', text: 'Yes, I will work from home on Monday morning.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và nhại theo câu hỏi "What will you do this weekend?"', en: 'Shadow both asking and answering weekend plans.' },
        { vi: 'Thu âm kể kế hoạch thật cuối tuần này của bạn.', en: 'Record your real plans for this coming weekend.' },
      ],
      voicePromptEn: 'What will you do this weekend? On Saturday, I will see my friends. On Sunday, I will stay at home and relax.',
      voicePromptVi: 'Cuối tuần này bạn sẽ làm gì? Thứ Bảy mình sẽ gặp bạn bè. Chủ nhật mình sẽ ở nhà thư giãn.',
      nextDayTeaser: {
        vi: 'Ngày 3: Chuyến công tác & đi du lịch (business trip, fly to Hanoi, come back)!',
        en: 'Day 3: Business trips & travel plans (fly to Hanoi, come back)!',
      },
    },
    {
      dayNumber: 3,
      slug: 'business-trip-travel',
      title: { vi: 'Nói về chuyến công tác & đi xa', en: 'Business Trips & Travel Plans' },
      subtitle: { vi: 'A business trip, fly to Hanoi, come back & next month', en: 'A business trip, fly to Hanoi & come back' },
      goal: {
        vi: 'Thông báo lịch đi công tác hoặc đi du lịch và ngày trở về cực rõ ràng.',
        en: 'Share travel or business trip dates and return schedules clearly.',
      },
      intro: {
        vi: 'Tháng sau đi công tác Hà Nội hay đi du lịch Đà Nẵng? Chỉ với 4 cụm từ hôm nay, bạn sẽ báo lịch đi và ngày quay lại cho cả team nắm rõ trong 10 giây!',
        en: 'Heading out on a business trip or getaway? Four quick phrases let your whole team know when you leave and return.',
      },
      vocab: [
        { en: 'a business trip', ipa: '/ə ˈbɪz.nɪs trɪp/', vi: 'chuyến công tác', example: 'I have a business trip next week.' },
        { en: 'fly to [city]', ipa: '/flaɪ tuː/', vi: 'bay đến [thành phố]', example: 'I will fly to Hanoi on Tuesday.' },
        { en: 'come back', ipa: '/kʌm bæk/', vi: 'quay trở về', example: 'I will come back on Friday.' },
        { en: 'stay for [3 days]', ipa: '/steɪ fɔːr/', vi: 'ở lại trong [3 ngày]', example: 'I will stay there for three days.' },
      ],
      patterns: [
        {
          en: 'Next week, I will fly to [city] for a business trip and come back on [day].',
          vi: 'Tuần tới mình sẽ bay đi [thành phố] công tác và về vào [thứ].',
          note: { vi: 'Thông tin đầy đủ: khi nào đi + đi đâu + khi nào về.', en: 'Covers when, where, and return day in one clean sentence.' },
        },
      ],
      pronunciation: [
        {
          sound: 'business /ˈbɪz.nɪs/',
          tip: {
            vi: 'Chú ý! Business chỉ đọc 2 âm tiết là BIZ-nịt, KHÔNG đọc 3 âm là "bi-di-nét" nhé!',
            en: 'Two syllables only: BIZ-nis (never three!).',
          },
          example: 'a business trip · fly to Hanoi · come back',
        },
      ],
      audioLines: [
        'Next week, I have a business trip to Hanoi.',
        'I will fly to Hanoi on Tuesday morning.',
        'I will stay there for three days and meet our clients.',
        'I will come back to Ho Chi Minh City on Thursday night.',
        'On Friday, I will work from home.',
      ],
      missionSteps: [
        { vi: 'Nghe audio và làm câu kiểm tra lịch trình chuyến công tác bên dưới.', en: 'Listen and answer the trip-schedule check below.' },
        { vi: 'Thu âm kể một chuyến đi (công tác hoặc du lịch) bạn dự định trong thời gian tới.', en: 'Record an upcoming trip you’d like to take.' },
      ],
      voicePromptEn: 'Next month, I will fly to Hanoi for a business trip. I will stay for three days and come back on Friday.',
      voicePromptVi: 'Tháng tới mình sẽ bay ra Hà Nội công tác. Mình ở đó 3 ngày và về vào thứ Sáu.',
      nextDayTeaser: {
        vi: 'Ngày 4: Tổng ôn trọn bộ 11 tuần Level A0 — nối Hiện tại, Quá khứ & Tương lai!',
        en: 'Day 4: Full Level A0 Review connecting Present, Past & Future!',
      },
      listeningQuiz: {
        instruction: { vi: 'Nghe lại lịch chuyến đi và chọn đáp án đúng:', en: 'Check the business trip details:' },
        items: [
          {
            id: 'w12d3-q1',
            question: { vi: 'Người nói sẽ bay về TP.HCM vào hôm nào?', en: 'When will the speaker come back?' },
            options: ['Sáng thứ Ba', 'Tối thứ Năm', 'Chiều thứ Sáu'],
            correctIndex: 1,
            explanation: { vi: 'Audio nói: "I will come back to Ho Chi Minh City on Thursday night."', en: 'They return on Thursday night.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'a0-comprehensive-review',
      title: { vi: 'Tổng ôn toàn diện Level A0 (Tuần 1–11)', en: 'Level A0 Comprehensive Review (W1–W11)' },
      subtitle: { vi: 'Nối mượt 3 mốc thời gian: Hằng ngày — Cuối tuần trước — Tuần tới', en: 'Connect all 3 tenses: Daily Routine — Last Weekend — Next Week' },
      goal: {
        vi: 'Chuyển đổi linh hoạt giữa Hiện tại đơn, Quá khứ đơn và Tương lai đơn trong cùng một bài nói.',
        en: 'Switch cleanly between Present, Past, and Future in one conversation.',
      },
      intro: {
        vi: 'Hãy dừng lại 5 giây để tự hào về chính mình: từ Tuần 1 chỉ mới học chào hỏi, giờ bạn đã có thể nói chuyện công việc, đi mua sắm, chỉ đường, nghe điện thoại, kể chuyện quá khứ và lên kế hoạch tương lai! Hôm nay mình cùng xâu chuỗi cả 3 thì lại nhé.',
        en: 'Pause and celebrate how far you’ve come! Today we weave Present, Past, and Future into one seamless review.',
      },
      vocab: [
        { en: 'usually', ipa: '/ˈjuː.ʒu.ə.li/', vi: 'thường xuyên (Hiện tại)', example: 'I usually start work at 8:30.' },
        { en: 'last weekend', ipa: '/læst ˈwiːk.end/', vi: 'cuối tuần trước (Quá khứ)', example: 'Last weekend, I visited my parents.' },
        { en: 'next week', ipa: '/nekst wiːk/', vi: 'tuần tới (Tương lai)', example: 'Next week, I will fly to Da Nang.' },
      ],
      patterns: [
        {
          en: 'Every day I [present]. Last weekend I [past]. Next week I will [future].',
          vi: 'Mỗi ngày mình [hiện tại]. Cuối tuần trước mình đã [quá khứ]. Tuần tới mình sẽ [tương lai].',
          note: { vi: 'Đây chính là dấu hiệu bạn đã thực sự tốt nghiệp Level A0!', en: 'Being able to shift across all 3 time frames proves A0 mastery!' },
        },
      ],
      pronunciation: [
        {
          sound: 'Phân biệt rõ 3 mốc thời gian',
          tip: {
            vi: 'Đọc rõ cụm mở đầu (Every day / Last weekend / Next week) để não tự động bật đúng thì động từ phía sau.',
            en: 'Let the time cue (Every day / Last weekend / Next week) trigger the right verb form.',
          },
          example: 'work → worked → will work',
        },
      ],
      audioLines: [
        'Hi! I am Linh, and I live in Ho Chi Minh City.',
        'Every day, I wake up at 6:30, check emails, and work at my office.',
        'Last weekend, I went to a café with my friends and visited my parents.',
        'Yesterday, I finished my weekly report and scheduled a meeting for Friday.',
        'Next week, I will go on a business trip to Hanoi and come back on Thursday.',
      ],
      missionSteps: [
        { vi: 'Nghe 2 lần, chú ý cách động từ đổi mượt qua Hiện tại → Quá khứ → Tương lai.', en: 'Listen twice and notice Present → Past → Future shifts.' },
        { vi: 'Thu âm 3 câu nối tiếp của riêng bạn cho 3 mốc thời gian này!', en: 'Record your own 3-tense mini-story!' },
      ],
      voicePromptEn: 'Every day, I work at my office. Last weekend, I went to a café and saw my friends. Next week, I will start a new level!',
      voicePromptVi: 'Mỗi ngày mình làm việc ở văn phòng. Cuối tuần trước mình đi cà phê gặp bạn. Tuần tới mình sẽ lên chặng mới!',
      nextDayTeaser: {
        vi: 'Ngày 5: Bài thuyết trình Tốt nghiệp Level A0 dài 1 phút không nhìn chữ!',
        en: 'Day 5: Your 1-Minute Level A0 Graduation Pitch!',
      },
    },
    {
      dayNumber: 5,
      slug: 'a0-graduation-pitch',
      title: { vi: 'Bài nói Tốt nghiệp Level A0 (1 phút)', en: '1-Minute Level A0 Graduation Pitch' },
      subtitle: { vi: 'Tự giới thiệu + công việc + chuyện tuần rồi + kế hoạch tuần tới', en: 'Intro + work + last weekend + future plan in 1 minute' },
      goal: {
        vi: 'Nói trôi chảy một bài giới thiệu toàn diện dài 1 phút mà không cần đọc kịch bản.',
        en: 'Deliver a confident 1-minute personal & work pitch without reading.',
      },
      intro: {
        vi: 'Đây là khoảnh khắc cực kỳ đáng nhớ! Bạn sẽ nói liền mạch 1 phút hoàn toàn bằng tiếng Anh về bản thân, công việc, cuối tuần vừa rồi và dự định sắp tới — giống hệt một màn tự giới thiệu ấn tượng trong buổi gặp mặt quốc tế.',
        en: 'Big moment! Put together a proud 1-minute talk covering who you are, your work, last weekend, and what’s next.',
      },
      vocab: [
        { en: 'goal', ipa: '/ɡoʊl/', vi: 'mục tiêu', example: 'My goal is to speak English every day.' },
        { en: 'confident', ipa: '/ˈkɑːn.fə.dənt/', vi: 'tự tin', example: 'I feel more confident now!' },
      ],
      patterns: [
        {
          en: 'Next month, my goal is to [future plan].',
          vi: 'Tháng tới mục tiêu của mình là [kế hoạch].',
          note: { vi: 'Câu kết bài nói cực truyền cảm hứng!', en: 'An inspiring way to close your 1-minute pitch!' },
        },
      ],
      pronunciation: [
        {
          sound: 'Giữ hơi & Nhịp 1 phút',
          tip: {
            vi: 'Đừng vội! Cứ hít thở nhẹ giữa mỗi ý (Giới thiệu // Công việc // Quá khứ // Tương lai) để giọng nghe đĩnh đạc.',
            en: 'Take a relaxed breath between sections so your voice sounds poised.',
          },
          example: 'Hello everyone! // Every day... // Last weekend... // Next month...',
        },
      ],
      audioLines: [
        "Hello everyone! My name is Linh, and I'm from Vietnam.",
        'I work at an office in Ho Chi Minh City. Every morning, I check emails and have meetings with my team.',
        'Last weekend was really nice. I went to a café, saw my friends, and cooked dinner with my family.',
        'This week, I finished my reports and practiced English every day.',
        'Next week, I will fly to Da Nang for a short trip and come back on Sunday.',
        'My goal is to move to Level A1 and feel even more confident speaking English. Thank you!',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lượt, ghi ra giấy 4 từ khóa: Tên/Nghề · Hằng ngày · Tuần rồi · Tuần tới.', en: 'Listen twice and jot down 4 keywords only.' },
        { vi: 'Cất màn hình đi và thu âm bài nói 1 phút tốt nghiệp Level A0 của chính bạn!', en: 'Record your own 1-minute Level A0 graduation pitch without reading!' },
      ],
      voicePromptEn: "Hello! My name is Linh. I work in Ho Chi Minh City. Last weekend, I visited my parents and went to a café. Next week, I will start Level A1!",
      voicePromptVi: 'Xin chào! Mình là Linh, làm việc ở TP.HCM. Cuối tuần rồi mình thăm bố mẹ và đi cà phê. Tuần tới mình sẽ bước vào Level A1!',
      nextDayTeaser: {
        vi: 'Ngày 6: Thử thách phản xạ nhanh Tổng hợp 12 tuần Level A0!',
        en: 'Day 6: Level A0 Rapid Recall & Q&A Checkpoint Drill!',
      },
    },
    {
      dayNumber: 6,
      slug: 'a0-checkpoint-drill',
      title: { vi: 'Tổng duyệt phản xạ: Checkpoint Level A0', en: 'Level A0 Checkpoint Speed Drill' },
      subtitle: { vi: '6 câu hỏi tổng hợp xuyên suốt Tuần 1–12 trong 4 giây mỗi câu', en: '6 rapid questions spanning Weeks 1–12' },
      goal: {
        vi: 'Vượt qua bài kiểm tra phản xạ tổng hợp từ mua sắm, chỉ đường, báo cáo, điện thoại tới tương lai.',
        en: 'Pass a full-spectrum A0 rapid-fire Q&A check.',
      },
      intro: {
        vi: 'Vòng tổng duyệt phản xạ của toàn bộ Level A0! 6 câu hỏi đến từ 6 tình huống khác nhau bạn đã chinh phục suốt 12 tuần qua — hãy thử xem bạn bật miệng nhanh đến đâu nhé!',
        en: 'The ultimate Level A0 speed check! 6 prompts from 6 real-world topics across Weeks 1–12.',
      },
      vocab: [
        { en: 'ready for A1', ipa: '/ˈred.i fɔːr eɪ wʌn/', vi: 'sẵn sàng lên A1', example: 'I am ready for Level A1!' },
      ],
      patterns: [
        {
          en: 'I feel ready for the next level!',
          vi: 'Mình thấy sẵn sàng bước sang chặng tiếp theo rồi!',
          note: { vi: 'Hãy nói to câu này khi hoàn thành đủ 6 câu Speed Drill nhé!', en: 'Say it loud once you finish all 6 prompts!' },
        },
      ],
      pronunciation: [
        {
          sound: 'Phản xạ không dịch ngầm',
          tip: {
            vi: 'Đừng dịch từng từ trong đầu — nghe từ khóa (How much / Where / Did you / Will you) rồi bật ngay cụm quen miệng!',
            en: 'React to the opening cue (How much / Where / Did you / Will you) without translating.',
          },
          example: 'How much…? · Where is…? · What did you…? · What will you…?',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Kiểm tra A0', text: 'Excuse me, how much is this white shirt?', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Kiểm tra A0', text: 'Where is Meeting Room A?', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Kiểm tra A0', text: 'What did you do last weekend?', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Kiểm tra A0', text: 'When will the weekly report be ready?', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Kiểm tra A0', text: 'Are you free for a quick sync tomorrow at 10 AM?', pauseAfterSec: 4 },
        { speaker: 'A', speakerLabel: 'Kiểm tra A0', text: 'What will you do next week?', pauseAfterSec: 4 },
      ],
      missionSteps: [
        { vi: 'Hoàn thành trọn vẹn 6 câu Speed Q&A Checkpoint bên dưới.', en: 'Finish all 6 Checkpoint Speed Drill prompts.' },
        { vi: 'Nếu câu nào còn ngập ngừng quá 5 giây, bấm nghe và nói lại ngay 2 lần nhé.', en: 'Replay any prompt that took over 5 seconds twice.' },
      ],
      voicePromptEn: 'It is twenty-five dollars. Meeting Room A is on the third floor. Last weekend I saw my friends. Next week I will start Level A1!',
      voicePromptVi: 'Áo này 25 đô. Phòng họp A ở tầng 3. Cuối tuần rồi mình gặp bạn. Tuần tới mình sẽ lên Level A1!',
      nextDayTeaser: {
        vi: 'Ngày 7: Hội thoại Tốt nghiệp Level A0 & Mở cánh cửa bước sang Level A1 Daily (Tuần 13)!',
        en: 'Day 7: Level A0 Graduation Role-Play & Unlock Level A1 Daily!',
      },
      speedDrill: [
        {
          id: 'w12-sd-1',
          promptEn: 'Excuse me, how much is this notebook?',
          promptVi: 'Xin lỗi, quyển sổ này bao nhiêu tiền?',
          sampleAnswerEn: "It is fifteen dollars. That's a good price!",
          sampleAnswerVi: '15 đô ạ. Giá tốt đấy!',
          targetSeconds: 4,
        },
        {
          id: 'w12-sd-2',
          promptEn: 'Where is the pantry in our office?',
          promptVi: 'Khu pha trà trong văn phòng ở đâu nhỉ?',
          sampleAnswerEn: 'Go straight and turn left. It is opposite the elevator.',
          sampleAnswerVi: 'Đi thẳng rồi rẽ trái. Nó đối diện thang máy.',
          targetSeconds: 4,
        },
        {
          id: 'w12-sd-3',
          promptEn: 'What did you do last weekend?',
          promptVi: 'Cuối tuần trước bạn đã làm gì?',
          sampleAnswerEn: 'I went to a café, saw my friends, and visited my parents.',
          sampleAnswerVi: 'Mình đi cà phê, gặp bạn bè và thăm bố mẹ.',
          targetSeconds: 4,
        },
        {
          id: 'w12-sd-4',
          promptEn: 'When will the sales report be ready?',
          promptVi: 'Khi nào báo cáo doanh số xong?',
          sampleAnswerEn: 'It will be ready by 3 PM today.',
          sampleAnswerVi: 'Nó sẽ xong trước 3 giờ chiều nay.',
          targetSeconds: 4,
        },
        {
          id: 'w12-sd-5',
          promptEn: 'Can we have a quick sync tomorrow at 10 AM?',
          promptVi: 'Sáng mai 10 giờ mình họp nhanh được không?',
          sampleAnswerEn: "Yes, 10 AM works for me! I'll send a calendar invite.",
          sampleAnswerVi: 'Được chứ, 10 giờ hợp với mình! Mình sẽ gửi lời mời lịch.',
          targetSeconds: 4,
        },
        {
          id: 'w12-sd-6',
          promptEn: 'What will you do next month?',
          promptVi: 'Tháng tới bạn sẽ làm gì?',
          sampleAnswerEn: 'Next month, I will start Level A1 and practice listening every day!',
          sampleAnswerVi: 'Tháng tới mình sẽ học Level A1 và luyện nghe nói mỗi ngày!',
          targetSeconds: 4,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'a0-graduation-roleplay',
      title: { vi: 'Đóng vai Tốt nghiệp Level A0 (Checkpoint)', en: 'Level A0 Graduation Role-Play' },
      subtitle: { vi: 'Hội thoại tổng hợp nhiều tình huống cùng đối tác David & Bảng chấm tốt nghiệp', en: 'Multi-topic unscripted chat with David & A0 Graduation Rubric' },
      goal: {
        vi: 'Hoàn thành xuất sắc hội thoại tốt nghiệp Level A0 và sẵn sàng bước vào Tuần 13 (Level A1 Daily)!',
        en: 'Graduate Level A0 with flying colors and step into Level A1 Daily (Week 13)!',
      },
      intro: {
        vi: 'CHÚC MỪNG BẠN ĐÃ ĐẾN NGÀY CUỐI CÙNG CỦA LEVEL A0! Hôm nay bạn có một cuộc trò chuyện tự nhiên cùng đối tác David: hỏi thăm cuối tuần, cập nhật báo cáo, hẹn lịch họp và kể kế hoạch tuần tới. Làm xong là chính thức lên Level A1 rồi đấy!',
        en: 'CONGRATULATIONS on reaching the final day of Level A0! Have a natural multi-topic chat with David and unlock Level A1 Daily!',
      },
      vocab: [
        { en: 'congratulations', ipa: '/kənˌɡrætʃ.əˈleɪ.ʃənz/', vi: 'chúc mừng nhé', example: 'Congratulations on finishing Level A0!' },
      ],
      patterns: [
        {
          en: 'Thank you! I am excited for the next step.',
          vi: 'Cảm ơn bạn! Mình rất hào hứng với chặng tiếp theo.',
          note: { vi: 'Bạn hoàn toàn xứng đáng tự hào về hành trình 12 tuần qua!', en: 'Be proud of 12 weeks of steady progress!' },
        },
      ],
      pronunciation: [
        {
          sound: 'Tự nhiên & Trọn vẹn',
          tip: {
            vi: 'Đừng lo nếu lỡ vấp 1 từ nhỏ — người giao tiếp giỏi là người luôn giữ nụ cười và nói tiếp thật tự nhiên!',
            en: 'Don’t sweat tiny slips—keep smiling and let the conversation flow!',
          },
          example: 'See you in Level A1!',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'David', text: 'Morning! How was your weekend?' },
        { speaker: 'B', speakerLabel: 'Bạn', text: 'Morning, David! It was relaxing. I visited my parents and went to a café.' },
        { speaker: 'A', speakerLabel: 'David', text: 'Nice! By the way, is the weekly report ready?' },
        { speaker: 'B', speakerLabel: 'Bạn', text: "Almost done! It will be ready by 3 PM today." },
        { speaker: 'A', speakerLabel: 'David', text: 'Awesome. Can we have a quick sync tomorrow at 10 AM?' },
        { speaker: 'B', speakerLabel: 'Bạn', text: "10 AM works for me! Next week I will also fly to Hanoi for a business trip." },
      ],
      missionSteps: [
        { vi: 'Hoàn thành Interactive Role-Play tốt nghiệp cùng David không nhìn gợi ý nếu có thể!', en: 'Complete the Graduation Role-Play with David!' },
        { vi: 'Tự chấm điểm Tốt nghiệp Level A0 rồi mở ngay Tuần 13 — Level A1 Daily nhé!', en: 'Complete your A0 Graduation Rubric and celebrate into Week 13!' },
      ],
      voicePromptEn: "Morning, David! My weekend was great. The report will be ready by 3 PM. Tomorrow at 10 AM works for me, and next week I will start Level A1!",
      voicePromptVi: 'Chào David! Cuối tuần mình rất tuyệt. Báo cáo sẽ xong trước 3 giờ chiều. 10 giờ sáng mai hợp với mình, và tuần tới mình sẽ học Level A1!',
      nextDayTeaser: {
        vi: 'Chào đón bạn lên Level A1 Daily — Tuần 13: Gia đình & Bạn bè (nhịp 30 phút nghe sâu – nói nhiều mỗi ngày)!',
        en: 'Welcome to Level A1 Daily — Week 13: Family & Friends!',
      },
      rolePlay: {
        scenario: {
          vi: 'Buổi gặp sáng thứ Hai cùng quản lý David — tổng hợp đầy đủ 4 kỹ năng Level A0: kể cuối tuần, báo tiến độ, đặt lịch họp và chia sẻ kế hoạch công tác.',
          en: 'Monday morning catch-up with David covering all 4 Level A0 pillars: past weekend, task update, scheduling, and future travel.',
        },
        partnerName: 'David',
        lines: [
          {
            speaker: 'partner',
            en: 'Good morning! How was your weekend?',
            vi: 'Chào buổi sáng! Cuối tuần của bạn thế nào?',
          },
          {
            speaker: 'learner',
            en: 'Morning, David! It was really relaxing. I went to a café and visited my parents.',
            vi: 'Chào David! Cuối tuần rất thư giãn. Mình đi cà phê và thăm bố mẹ.',
            hint: { vi: 'Kể cuối tuần bằng thì quá khứ', en: 'Share last weekend in past tense' },
          },
          {
            speaker: 'partner',
            en: 'Sounds lovely! Quick check—is the client report ready?',
            vi: 'Nghe thích quá! Hỏi nhanh nhé—báo cáo khách hàng xong chưa bạn?',
          },
          {
            speaker: 'learner',
            en: "Not yet, I'm working on it right now. It will be ready by 3 PM today.",
            vi: 'Chưa ạ, mình đang làm ngay đây. Nó sẽ xong trước 3 giờ chiều nay.',
            hint: { vi: 'Cập nhật trạng thái + chốt giờ với "by..."', en: 'Give status + deadline' },
          },
          {
            speaker: 'partner',
            en: 'Great! Can we have a quick sync tomorrow at 10 AM?',
            vi: 'Tuyệt! Sáng mai lúc 10 giờ mình họp nhanh được không?',
          },
          {
            speaker: 'learner',
            en: "10 AM works for me! I'll send you a calendar invite.",
            vi: '10 giờ sáng hợp với mình đấy! Mình sẽ gửi lời mời họp trên lịch nhé.',
            hint: { vi: 'Đồng ý lịch + báo gửi calendar invite', en: 'Confirm + mention calendar invite' },
          },
          {
            speaker: 'partner',
            en: 'Awesome! Any travel plans for next week?',
            vi: 'Tuyệt! Tuần tới bạn có kế hoạch đi đâu không?',
          },
          {
            speaker: 'learner',
            en: 'Yes! Next week I will fly to Hanoi for a business trip and come back on Friday.',
            vi: 'Có ạ! Tuần tới mình sẽ bay đi Hà Nội công tác và về vào thứ Sáu.',
            hint: { vi: 'Nói kế hoạch tương lai dùng "I will..."', en: 'Share future plan with "I will..."' },
          },
        ],
      },
    },
  ],
});

export const WEEKS_10_TO_12: LessonDay[] = [...WEEK_10, ...WEEK_11, ...WEEK_12];
