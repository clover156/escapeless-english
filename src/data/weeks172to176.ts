import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_172 = buildWeekLessons({
  weekNumber: 172,
  level: 'Level A2→B1',
  weekTitleVi: 'Nghe hiểu tốc độ tự nhiên không phụ đề',
  weekTitleEn: 'Natural-Pace Listening Without Subtitles',
  days: [
    {
      dayNumber: 1,
      slug: 'w172-connected-speech-reductions',
      title: { vi: 'Giải mã nối âm & Nuốt âm tự nhiên (Connected Speech)', en: 'Decoding Connected Speech & Natural Reductions' },
      subtitle: { vi: 'gonna, wanna, kinda, sort of, could’ve, didja', en: 'Understand fast native rhythm without subtitles' },
      goal: {
        vi: 'Nhận diện các cụm rút gọn và nối âm phổ biến trong giao tiếp tốc độ tự nhiên để không bị "đứng hình" khi tắt phụ đề.',
        en: 'Recognize common reductions and linking patterns in fast, unscripted speech.',
      },
      intro: {
        vi: 'Lý do lớn nhất khiến bạn nghe hiểu khi đọc chữ nhưng lại "mù" khi tắt phụ đề là vì người bản xứ nối và rút gọn các từ chức năng rất nhanh ("going to" → "gonna", "did you" → "didja"). Tuần này giúp tai bạn quen tốc độ thật!',
        en: 'Fast speech feels hard without subtitles mostly because function words shrink and link together. This week trains your ear for natural speed.',
      },
      vocab: [
        { en: 'reduction', ipa: '/rɪˈdʌk.ʃən/', vi: 'sự rút gọn âm', example: 'Reductions like "wanna" happen naturally in casual talk.', exampleVi: 'Sự rút gọn âm như "wanna" xảy ra tự nhiên khi nói chuyện thân mật.' },
        { en: 'catch the gist', ipa: '/kætʃ ðə dʒɪst/', vi: 'nắm được ý chính', example: 'Even at fast speed, focus on catching the gist first.', exampleVi: 'Dù tốc độ nhanh, hãy tập trung nắm ý chính trước.' },
        { en: 'content words', ipa: '/ˈkɑːn.tent wɜːrdz/', vi: 'từ mang nghĩa chính (danh, động, tính từ)', example: 'Native speakers stress content words and speed past small words.', exampleVi: 'Người bản xứ nhấn mạnh từ mang nghĩa và lướt qua từ nhỏ.' },
        { en: 'clarify', ipa: '/ˈkler.ə.faɪ/', vi: 'làm rõ lại', example: 'Do not hesitate to clarify if someone speaks too fast.', exampleVi: 'Đừng ngại hỏi làm rõ nếu ai đó nói quá nhanh.' },
      ],
      patterns: [
        {
          en: 'Sorry, I didn’t quite catch that—did you mean [guess]?',
          vi: 'Xin lỗi, mình chưa nghe rõ lắm—ý bạn là [đoán ý] phải không?',
          note: { vi: 'Cách hỏi lại tự nhiên như người bản xứ, không cần nói "What?" cộc lốc.', en: 'A natural way to confirm what you heard without sounding abrupt.' },
        },
      ],
      pronunciation: [
        {
          sound: 'could’ve /ˈkʊd.əv/',
          ipa: '/ˈkʊd.əv/',
          tip: { vi: 'Đọc nối liền thành KUD-əv (không đọc tách rời "could have" khi nói nhanh).', en: 'Blend smoothly into KUD-uhv in natural speech.' },
          example: 'could’ve · should’ve · going to → gonna',
        },
      ],
      audioSpeed: 1.05,
      audioLines: [
        'Hey, are you gonna grab lunch right now, or do you wanna wait until twelve-thirty?',
        'I kinda need to finish this email first, so I could’ve sworn the meeting started at one.',
        'No worries—we’ll sort of play it by ear and head downstairs in twenty minutes.',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu tốc độ tự nhiên (1.05x) một lần không nhìn chữ, sau đó kiểm tra lại.', en: 'Listen to the 3 fast lines once without reading, then check.' },
      ],
      voicePromptEn: 'Sorry, I did not quite catch that—did you mean we are meeting at twelve-thirty instead of one?',
      voicePromptVi: 'Xin lỗi, mình chưa nghe rõ lắm—ý bạn là mình họp lúc 12:30 thay vì 1 giờ phải không?',
      nextDayTeaser: { vi: 'Ngày 2: Nghe hội thoại nhanh tại quán cà phê & văn phòng!', en: 'Day 2: Fast casual office & café listening!' },
    },
    {
      dayNumber: 2,
      slug: 'w172-fast-office-banter',
      title: { vi: 'Nghe tốc độ thật: Trao đổi nhanh ở văn phòng', en: 'Natural Pace: Quick Office Check-Ins' },
      subtitle: { vi: 'wrap up, head out, touch base, swing by, last-minute', en: 'Catch key updates in fast workplace chats' },
      goal: {
        vi: 'Nghe hiểu thông tin giờ giấc, thay đổi kế hoạch trong đoạn hội thoại nhanh không phụ đề.',
        en: 'Catch schedule changes and action items in fast-paced office conversations.',
      },
      intro: {
        vi: 'Khi đồng nghiệp trao đổi ở hành lang, họ dùng rất nhiều cụm động từ (phrasal verbs) với tốc độ nhanh. Hãy tập trung bắt từ khóa hành động và thời gian!',
        en: 'Hallway chats move fast and use lots of phrasal verbs. Lock onto the action verbs and times!',
      },
      vocab: [
        { en: 'wrap up', ipa: '/ræp ʌp/', vi: 'hoàn tất, khép lại', example: 'Let us wrap up the slides before four.', exampleVi: 'Hãy hoàn tất slide trước 4 giờ nhé.' },
        { en: 'touch base', ipa: '/tʌtʃ beɪs/', vi: 'liên hệ, trao đổi nhanh lại', example: 'I will touch base with you tomorrow morning.', exampleVi: 'Sáng mai mình sẽ trao đổi nhanh lại với bạn.' },
        { en: 'swing by', ipa: '/swɪŋ baɪ/', vi: 'ghé qua nhanh', example: 'Can you swing by my desk after lunch?', exampleVi: 'Sau bữa trưa bạn ghé qua bàn mình một chút được không?' },
      ],
      patterns: [
        {
          en: 'Just a quick heads-up: [change], so let’s [action].',
          vi: 'Báo nhanh một chút: [thay đổi], nên mình hãy [hành động] nhé.',
        },
      ],
      pronunciation: [
        {
          sound: 'wrap up /ræp ʌp/',
          ipa: '/ræp ʌp/',
          tip: { vi: 'Chữ "w" câm, nối /p/ sang "up": ræ-PUP.', en: 'Silent "w", link /p/ into "up": ra-PUP.' },
          example: 'wrap up · touch base · swing by',
        },
      ],
      audioSpeed: 1.05,
      audioLines: [
        { speaker: 'A', speakerLabel: 'Chris', text: 'Hey, got a sec? Just a quick heads-up—the client pushed our call from three to four-fifteen.' },
        { speaker: 'B', speakerLabel: 'An', text: 'Oh, good to know! That actually gives me time to wrap up the budget sheet.' },
        { speaker: 'A', speakerLabel: 'Chris', text: 'Awesome. Swing by my desk around three-thirty so we can touch base before joining.' },
        { speaker: 'B', speakerLabel: 'An', text: 'Will do—see you at three-thirty!' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại tốc độ nhanh và làm bài quiz 3 câu.', en: 'Listen at natural speed and complete the 3-question quiz.' },
      ],
      voicePromptEn: 'Just a quick heads-up—the client pushed our call to four-fifteen, so swing by my desk at three-thirty to touch base.',
      voicePromptVi: 'Báo nhanh chút—khách dời cuộc gọi sang 4:15, nên 3:30 ghé bàn mình trao đổi nhanh nhé.',
      nextDayTeaser: { vi: 'Ngày 3: Nghe thông báo công cộng & loa sân bay/ga tàu!', en: 'Day 3: Listening to fast public announcements!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại nhanh và chọn chi tiết đúng.', en: 'Listen and choose the accurate details.' },
        items: [
          {
            id: 'w172d2-q1',
            question: { vi: 'Cuộc gọi với khách hàng bị dời sang mấy giờ?', en: 'What time was the client call moved to?' },
            options: ['3:00', '3:30', '4:15'],
            correctIndex: 2,
            explanation: { vi: 'Khách hàng dời cuộc gọi từ 3:00 sang 4:15.', en: 'Pushed from three to four-fifteen.' },
          },
          {
            id: 'w172d2-q2',
            question: { vi: 'An tranh thủ làm gì nhờ có thêm thời gian?', en: 'What will An finish with the extra time?' },
            options: ['The budget sheet', 'The lunch order', 'A travel booking'],
            correctIndex: 0,
            explanation: { vi: 'An có thời gian hoàn tất bảng ngân sách ("wrap up the budget sheet").', en: 'Wrap up the budget sheet.' },
          },
          {
            id: 'w172d2-q3',
            question: { vi: 'Hai người hẹn gặp nhau lúc mấy giờ để trao đổi nhanh?', en: 'When will they touch base before the call?' },
            options: ['3:15', '3:30', '4:00'],
            correctIndex: 1,
            explanation: { vi: 'Chris hẹn An ghé bàn lúc 3:30.', en: 'Around three-thirty.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'w172-fast-announcements',
      title: { vi: 'Nghe thông báo nhanh ở sân bay, tàu điện & sự kiện', en: 'Fast Public Announcements & Gate Changes' },
      subtitle: { vi: 'departing, platform, boarding, relocate, due to', en: 'Filter noise and catch critical numbers' },
      goal: {
        vi: 'Bắt chính xác số cổng (gate), số sân ga (platform) và giờ khởi hành mới trong thông báo nhanh.',
        en: 'Extract gate numbers, platforms, and updated times from fast announcements.',
      },
      intro: {
        vi: 'Loa thông báo ở sân bay hay ga tàu thường nói rất nhanh và có tiếng vang. Bí quyết là chỉ tập trung tai vào 3 từ khóa: "Gate / Platform", "Delayed / Moved", và con số đi kèm.',
        en: 'Public announcements are fast. Train your ear to lock onto "Gate/Platform", "Delayed/Moved", and the numbers.',
      },
      vocab: [
        { en: 'relocate', ipa: '/ˌriːˈloʊ.keɪt/', vi: 'chuyển địa điểm', example: 'The workshop has been relocated to Hall B.', exampleVi: 'Hội thảo đã được chuyển sang Hội trường B.' },
        { en: 'platform', ipa: '/ˈplæt.fɔːrm/', vi: 'sân ga (tàu hỏa/tàu điện)', example: 'The express train departs from platform nine.', exampleVi: 'Tàu tốc hành khởi hành từ sân ga số 9.' },
        { en: 'shortly', ipa: '/ˈʃɔːrt.li/', vi: 'chẳng bao lâu nữa, ngay sau đây', example: 'Boarding for Group B will begin shortly.', exampleVi: 'Nhóm B sẽ lên máy bay ngay sau đây.' },
      ],
      patterns: [
        {
          en: 'Attention passengers: [flight/train] has moved from [old] to [new].',
          vi: 'Xin lưu ý quý khách: [chuyến bay/tàu] đã chuyển từ [cũ] sang [mới].',
        },
      ],
      pronunciation: [
        {
          sound: 'relocate /ˌriːˈloʊ.keɪt/',
          ipa: '/ˌriːˈloʊ.keɪt/',
          tip: { vi: 'Nhấn âm hai: ree-LOH-keit.', en: 'Stress the second syllable: ree-LOH-kate.' },
          example: 'relocate · platform · shortly',
        },
      ],
      audioSpeed: 1.05,
      audioLines: [
        'Attention passengers on Flight VN-402 to Osaka: your departure gate has changed from Gate 14 to Gate 22.',
        'Boarding will begin shortly at ten-twenty, twenty minutes ahead of the original schedule.',
        'Please proceed directly to Gate 22 with your passport and boarding pass ready.',
      ],
      missionSteps: [
        { vi: 'Nghe thông báo một lượt và trả lời 3 câu hỏi bắt thông tin.', en: 'Listen to the announcement once and answer the 3 detail questions.' },
      ],
      voicePromptEn: 'Attention passengers, Flight 402 has relocated from Gate 14 to Gate 22, and boarding begins at ten-twenty.',
      voicePromptVi: 'Xin lưu ý quý khách, chuyến bay 402 đã chuyển từ Cổng 14 sang Cổng 22, và giờ lên máy bay bắt đầu lúc 10:20.',
      nextDayTeaser: { vi: 'Ngày 4: Nghe podcast ngắn 2 giọng nói chồng ý tự nhiên!', en: 'Day 4: Listening to natural two-speaker podcast banter!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe thông báo và chọn số liệu chính xác.', en: 'Listen and choose the exact announcement details.' },
        items: [
          {
            id: 'w172d3-q1',
            question: { vi: 'Chuyến bay đổi sang cổng số mấy?', en: 'Which gate was the flight moved to?' },
            options: ['Gate 14', 'Gate 20', 'Gate 22'],
            correctIndex: 2,
            explanation: { vi: 'Đổi từ Cổng 14 sang Cổng 22.', en: 'Changed from Gate 14 to Gate 22.' },
          },
          {
            id: 'w172d3-q2',
            question: { vi: 'Giờ lên máy bay bắt đầu lúc mấy giờ?', en: 'What time does boarding begin?' },
            options: ['10:00', '10:20', '10:40'],
            correctIndex: 1,
            explanation: { vi: 'Lên máy bay lúc 10:20, sớm hơn 20 phút so với lịch cũ.', en: 'At ten-twenty.' },
          },
          {
            id: 'w172d3-q3',
            question: { vi: 'Hành khách cần chuẩn bị sẵn giấy tờ gì?', en: 'What should passengers have ready?' },
            options: ['Hotel voucher', 'Passport and boarding pass', 'Baggage receipt'],
            correctIndex: 1,
            explanation: { vi: 'Hộ chiếu và thẻ lên máy bay ("passport and boarding pass").', en: 'Passport and boarding pass.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'w172-podcast-natural-pace',
      title: { vi: 'Nghe podcast đời sống tốc độ tự nhiên', en: 'Natural-Pace Podcast Listening' },
      subtitle: { vi: 'you know, basically, turns out, worth a try', en: 'Follow unscripted storytelling and fillers' },
      goal: {
        vi: 'Quen với các từ đệm tự nhiên ("you know", "basically", "turns out") trong podcast và hội thoại thật mà không bị phân tâm.',
        en: 'Stay focused on core meaning even when speakers use natural fillers like "basically" and "turns out".',
      },
      intro: {
        vi: 'Trong podcast hay đời thật, người nói hay chen "you know", "I mean", "turns out". Đừng cố dịch các từ đệm này—chúng chỉ là nhịp thở giúp bạn có thêm 0.5 giây xử lý thông tin!',
        en: 'Real speakers use fillers like "you know" and "basically." Do not translate them—use them as micro-pauses to process the main point!',
      },
      vocab: [
        { en: 'turns out', ipa: '/tɜːrnz aʊt/', vi: 'hóa ra là', example: 'Turns out, cooking simple meals takes only fifteen minutes.', exampleVi: 'Hóa ra nấu bữa ăn đơn giản chỉ mất 15 phút.' },
        { en: 'basically', ipa: '/ˈbeɪ.sɪ.kli/', vi: 'về cơ bản là', example: 'Basically, I just needed a better morning routine.', exampleVi: 'Về cơ bản, tôi chỉ cần một thói quen buổi sáng tốt hơn.' },
        { en: 'worth a try', ipa: '/wɜːrθ ə traɪ/', vi: 'đáng để thử', example: 'A digital detox on Sundays is definitely worth a try.', exampleVi: 'Cai màn hình vào Chủ Nhật chắc chắn đáng để thử.' },
      ],
      patterns: [
        {
          en: 'I thought [expectation], but turns out [reality].',
          vi: 'Tôi cứ tưởng [kỳ vọng], nhưng hóa ra [thực tế].',
        },
      ],
      pronunciation: [
        {
          sound: 'basically /ˈbeɪ.sɪ.kli/',
          ipa: '/ˈbeɪ.sɪ.kli/',
          tip: { vi: 'Trong giọng nói tự nhiên thường rút gọn còn 3 âm tiết: BAY-sik-li.', en: 'In natural speech, it reduces to 3 syllables: BAY-sik-lee.' },
          example: 'basically · turns out · worth a try',
        },
      ],
      audioSpeed: 1.05,
      audioLines: [
        { speaker: 'A', speakerLabel: 'Host', text: 'So you tried leaving your phone outside the bedroom for a whole month. How did that go?' },
        { speaker: 'B', speakerLabel: 'Guest', text: 'Honestly, the first three nights were weird—I kept reaching for it. But turns out, I fell asleep twenty minutes faster.' },
        { speaker: 'A', speakerLabel: 'Host', text: 'No way! Did you buy an old-school alarm clock?' },
        { speaker: 'B', speakerLabel: 'Guest', text: 'Yeah, basically a ten-dollar digital clock. Totally worth a try if you scroll too late.' },
      ],
      missionSteps: [
        { vi: 'Nghe đoạn podcast tốc độ tự nhiên và trả lời 3 câu quiz.', en: 'Listen to the podcast clip at natural pace and complete the quiz.' },
      ],
      voicePromptEn: 'I thought sleeping without my phone nearby would feel weird, but turns out I fell asleep much faster.',
      voicePromptVi: 'Tôi cứ tưởng ngủ không để điện thoại cạnh giường sẽ thấy lạ, nhưng hóa ra tôi ngủ nhanh hơn hẳn.',
      nextDayTeaser: { vi: 'Ngày 5: Kỹ thuật Shadowing bắt kịp tốc độ người bản xứ!', en: 'Day 5: Shadowing at natural native speed!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe podcast và chọn đáp án đúng.', en: 'Listen to the podcast and choose the correct answer.' },
        items: [
          {
            id: 'w172d4-q1',
            question: { vi: 'Khách mời đã thử thách gì trong một tháng?', en: 'What experiment did the guest try for a month?' },
            options: ['Waking up at 5 a.m.', 'Leaving the phone outside the bedroom', 'Deleting social media'],
            correctIndex: 1,
            explanation: { vi: 'Để điện thoại bên ngoài phòng ngủ suốt một tháng.', en: 'Leaving their phone outside the bedroom.' },
          },
          {
            id: 'w172d4-q2',
            question: { vi: 'Kết quả bất ngờ sau 3 đêm đầu là gì?', en: 'What happened after the first three nights?' },
            options: ['They fell asleep 20 minutes faster', 'They overslept every day', 'They bought a new phone'],
            correctIndex: 0,
            explanation: { vi: 'Hóa ra họ ngủ nhanh hơn tới 20 phút.', en: 'They fell asleep twenty minutes faster.' },
          },
          {
            id: 'w172d4-q3',
            question: { vi: 'Họ dùng gì để báo thức thay điện thoại?', en: 'What did they use instead of a phone alarm?' },
            options: ['A smartwatch', 'A $10 digital alarm clock', 'A roommate'],
            correctIndex: 1,
            explanation: { vi: 'Một chiếc đồng hồ báo thức điện tử giá 10 đô.', en: 'A ten-dollar digital clock.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'w172-natural-pace-shadowing',
      title: { vi: 'Shadowing tốc độ tự nhiên & Ngữ điệu nhấn từ khóa', en: 'Natural-Pace Shadowing & Content-Word Stress' },
      subtitle: { vi: 'Nhấn từ mang nghĩa, lướt từ nối', en: 'Match native rhythm and reductions' },
      goal: {
        vi: 'Nói theo đoạn audio tốc độ tự nhiên bằng cách nhấn đúng các từ mang nghĩa và lướt nhẹ các từ chức năng.',
        en: 'Shadow natural-speed audio by stressing content words and reducing function words.',
      },
      intro: {
        vi: 'Khi bạn nói đúng nhịp nhấn–lướt của tiếng Anh, tai bạn cũng tự động nghe bắt nhanh hơn gấp đôi!',
        en: 'When your mouth produces natural stress-timed rhythm, your ears decode fast speech twice as easily.',
      },
      vocab: [
        { en: 'rhythm', ipa: '/ˈrɪð.əm/', vi: 'nhịp điệu', example: 'English rhythm relies on stressed content words.', exampleVi: 'Nhịp điệu tiếng Anh dựa vào các từ mang nghĩa được nhấn mạnh.' },
      ],
      patterns: [
        {
          en: 'Turns out, [result], so it is definitely worth a try.',
          vi: 'Hóa ra là [kết quả], nên việc đó chắc chắn đáng thử đấy.',
        },
      ],
      pronunciation: [
        {
          sound: 'rhythm /ˈrɪð.əm/',
          ipa: '/ˈrɪð.əm/',
          tip: { vi: 'Chữ "h" đầu câm, đọc /ð/ rung nhẹ: RITH-əm.', en: 'Silent "h", voiced /ð/: RITH-uhm.' },
          example: 'rhythm · basically · gonna',
        },
      ],
      audioSpeed: 1.05,
      audioLines: [
        'I was gonna take the bus today, but turns out the subway is twice as fast.',
        'Basically, if you leave ten minutes earlier, you avoid the whole crowd.',
        'If I didn’t catch something, I just politely ask them to repeat the time.',
      ],
      missionSteps: [
        { vi: 'Nghe và đọc đuổi (shadow) theo 3 câu tốc độ tự nhiên.', en: 'Listen and shadow the 3 natural-speed sentences.' },
      ],
      voicePromptEn: 'I was gonna take the bus, but turns out the subway is twice as fast if you leave ten minutes earlier.',
      voicePromptVi: 'Tôi định đi xe buýt, nhưng hóa ra tàu điện nhanh gấp đôi nếu đi sớm hơn 10 phút.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill xác nhận lại thông tin khi nghe nhanh!', en: 'Day 6: Speed Drill clarifying fast speech!' },
    },
    {
      dayNumber: 6,
      slug: 'w172-clarification-speed-drill',
      title: { vi: 'Speed Drill: Phản xạ hỏi lại & Tóm ý khi nghe nhanh', en: 'Speed Drill: Clarifying & Confirming Fast Speech' },
      subtitle: { vi: '5 tình huống hỏi xác nhận lịch sự', en: 'Confirm numbers, times, and plans naturally' },
      goal: {
        vi: 'Phản xạ hỏi xác nhận lại giờ giấc, địa điểm hoặc ý chính một cách tự nhiên khi đối phương nói nhanh.',
        en: 'Confirm times, places, and key points politely when someone speaks quickly.',
      },
      intro: {
        vi: 'Không ai hiểu 100% mọi câu nói nhanh ngay lập tức—người bản xứ cũng hay hỏi lại! Hãy phản xạ thật tự nhiên trong 5–6 giây.',
        en: 'Even native speakers ask for clarification sometimes. Respond naturally within 5–6 seconds!',
      },
      vocab: [
        { en: 'just to confirm', ipa: '/dʒʌst tuː kənˈfɜːrm/', vi: 'để xác nhận lại cho chắc', example: 'Just to confirm, we are meeting at Gate 22, right?', exampleVi: 'Để xác nhận lại cho chắc, mình gặp ở Cổng 22 đúng không?' },
      ],
      patterns: [
        {
          en: 'Just to confirm, did you say [detail A] or [detail B]?',
          vi: 'Để xác nhận lại cho chắc, bạn vừa nói [chi tiết A] hay [chi tiết B]?',
        },
      ],
      pronunciation: [
        {
          sound: 'confirm /kənˈfɜːrm/',
          ipa: '/kənˈfɜːrm/',
          tip: { vi: 'Nhấn âm hai: kən-FURM.', en: 'Stress the second syllable: kuhn-FURM.' },
          example: 'confirm · clarify · catch',
        },
      ],
      audioLines: [
        'Sorry, I did not quite catch the room number—was it 304 or 314?',
        'Just to confirm, the call moved to four-fifteen, right?',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill xác nhận thông tin.', en: 'Complete all 5 clarification Speed Drill prompts.' },
      ],
      voicePromptEn: 'Just to confirm, did you say the train leaves from platform nine at ten-twenty?',
      voicePromptVi: 'Để xác nhận lại cho chắc, bạn nói tàu rời sân ga số 9 lúc 10:20 phải không?',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai nghe & xử lý cuộc gọi nhanh từ đồng nghiệp!', en: 'Day 7: Fast-paced coworker call role-play!' },
      speedDrill: [
        {
          id: 'w172-sd1',
          questionEn: 'A coworker speaks too fast about a meeting time. Ask politely to confirm.',
          questionVi: 'Đồng nghiệp nói quá nhanh về giờ họp. Hãy hỏi xác nhận lịch sự.',
          responseSeconds: 5,
          modelAnswerEn: 'Sorry, I did not quite catch that—did you say the meeting is at three-thirty or four-fifteen?',
          hintVi: 'Dùng "Sorry, I did not quite catch that—did you say...?".',
        },
        {
          id: 'w172-sd2',
          questionEn: 'Confirm a gate number you heard over a noisy airport speaker.',
          questionVi: 'Xác nhận lại số cổng bạn vừa nghe qua loa sân bay ồn ào.',
          responseSeconds: 5,
          modelAnswerEn: 'Just to confirm, did Flight 402 move to Gate 22?',
          hintVi: 'Dùng "Just to confirm,...".',
        },
        {
          id: 'w172-sd3',
          questionEn: 'Ask a fast speaker to slow down slightly in a polite way.',
          questionVi: 'Nhờ người nói nhanh nói chậm lại một chút thật lịch sự.',
          responseSeconds: 5,
          modelAnswerEn: 'Could you say that one more time a bit more slowly so I get every detail right?',
          hintVi: 'Dùng "Could you say that one more time...".',
        },
        {
          id: 'w172-sd4',
          questionEn: 'Summarize what you heard when someone said: "Let’s wrap up the slides and touch base at 3."',
          questionVi: 'Xác nhận lại ý khi nghe: "Wrap up the slides and touch base at 3."',
          responseSeconds: 6,
          modelAnswerEn: 'Got it—so I will finish the slides and check in with you at three o’clock.',
          hintVi: 'Diễn đạt lại ngắn gọn bằng "Got it—so...".',
        },
        {
          id: 'w172-sd5',
          questionEn: 'React naturally when a friend says leaving their phone outside helped them sleep faster.',
          questionVi: 'Phản hồi tự nhiên khi bạn kể bỏ điện thoại ngoài phòng giúp ngủ nhanh hơn.',
          responseSeconds: 5,
          modelAnswerEn: 'No way! Turns out a simple habit change really works—definitely worth a try.',
          hintVi: 'Dùng "Turns out" và "worth a try".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'w172-fast-call-roleplay',
      title: { vi: 'Nhập vai: Cuộc gọi tốc độ tự nhiên với Chris', en: 'Role-Play: Fast-Paced Call with Chris' },
      subtitle: { vi: '8 lượt nghe bắt & xác nhận thay đổi lịch sự kiện', en: '8-turn natural-speed coordination call' },
      goal: {
        vi: 'Nghe hiểu thông tin thay đổi nhanh qua điện thoại, hỏi xác nhận lại đúng chi tiết và chốt hành động.',
        en: 'Catch fast schedule updates over a call, clarify details naturally, and confirm next steps.',
      },
      intro: {
        vi: 'Đồng nghiệp Chris đang gọi từ hội trường sự kiện rất vội để báo đổi phòng, đổi giờ và nhờ bạn gửi tài liệu. Hãy nghe kỹ và xác nhận lại thật chắc!',
        en: 'Chris is calling in a hurry from a conference venue with room and time updates. Catch every detail and confirm!',
      },
      vocab: [
        { en: 'double-check', ipa: '/ˌdʌb.əlˈtʃek/', vi: 'kiểm tra lại lần hai', example: 'Let me double-check the room number with you.', exampleVi: 'Để mình kiểm tra lại số phòng với bạn nhé.' },
        { en: 'on my way', ipa: '/ɑːn maɪ weɪ/', vi: 'đang trên đường tới', example: 'I am on my way to Hall B right now.', exampleVi: 'Mình đang trên đường tới Hội trường B đây.' },
      ],
      patterns: [
        {
          en: 'Got it—just to double-check, [detail 1] and [detail 2], right?',
          vi: 'Rõ rồi—để kiểm tra lại cho chắc, [chi tiết 1] và [chi tiết 2] đúng không?',
        },
      ],
      pronunciation: [
        {
          sound: 'double-check /ˌdʌb.əlˈtʃek/',
          ipa: '/ˌdʌb.əlˈtʃek/',
          tip: { vi: 'Nhấn mạnh âm "check": dub-əl-CHEK.', en: 'Stress "check": dub-uhl-CHEK.' },
          example: 'double-check · confirm · on my way',
        },
      ],
      audioSpeed: 1.05,
      audioLines: [
        'Just to confirm, the workshop relocated to Room 305 and starts at two-fifteen.',
        'I will wrap up the handouts and swing by before two.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt gọi điện tốc độ tự nhiên với Chris.', en: 'Complete the 8-turn fast call with Chris.' },
      ],
      voicePromptEn: 'Got it—just to double-check, we are moving to Room 305 at two-fifteen, and you need the handouts by one-thirty.',
      voicePromptVi: 'Rõ rồi—kiểm tra lại cho chắc nhé, mình chuyển sang Phòng 305 lúc 2:15 và bạn cần tài liệu phát tay trước 1:30.',
      nextDayTeaser: { vi: 'Tuần 173: Mô phỏng họp dự án quốc tế chuẩn B1!', en: 'Week 173: International Project Meeting Simulation!' },
      rolePlay: {
        scenario: { vi: 'Cuộc gọi gấp từ đồng nghiệp Chris tại hội thảo để cập nhật thay đổi phòng và lịch trình.', en: 'Hurried phone call from coworker Chris at a conference with schedule updates.' },
        partnerName: 'Chris',
        learnerRole: 'Điều phối viên sự kiện (Event Coordinator)',
        lines: [
          { speaker: 'partner', en: 'Hey! Sorry to talk fast—I’m walking into the venue. Quick heads-up: our afternoon workshop got relocated from Room 201 to Room 305.', vi: 'Chào bạn! Xin lỗi mình nói hơi nhanh—đang đi vào hội trường. Báo gấp nhé: buổi workshop chiều nay chuyển từ Phòng 201 sang Phòng 305.' },
          { speaker: 'learner', en: 'Got it—just to confirm, did you say Room 305 instead of 201?', vi: 'Mình nghe rồi—để xác nhận lại cho chắc, bạn nói Phòng 305 thay vì 201 đúng không?', hint: { vi: 'Xác nhận lại số phòng mới bằng "Just to confirm...".', en: 'Confirm the new room number.' } },
          { speaker: 'partner', en: 'Yep, 305! Also, the keynote ran long, so we’re pushing our start time from two to two-fifteen.', vi: 'Đúng rồi, 305! À, bài phát biểu chính kéo dài nên mình dời giờ bắt đầu từ 2 giờ sang 2:15.' },
          { speaker: 'learner', en: 'Two-fifteen makes sense. Should I still swing by with the printed handouts around one-thirty?', vi: '2:15 hợp lý đấy. Mình vẫn ghé qua mang tài liệu in sẵn lúc khoảng 1:30 nhé?', hint: { vi: 'Dùng "swing by" để xác nhận giờ mang tài liệu.', en: 'Use "swing by" to confirm handout delivery.' } },
          { speaker: 'partner', en: 'Actually, could you drop them off at one-forty-five? I wanna touch base with the sound tech first.', vi: 'Thực ra bạn mang qua lúc 1:45 được không? Mình muốn trao đổi nhanh với bên kỹ thuật âm thanh trước.' },
          { speaker: 'learner', en: 'Sure thing—one-forty-five at Room 305. Anything else I should wrap up before heading over?', vi: 'Chắc chắn rồi—1:45 tại Phòng 305. Còn việc gì mình cần hoàn tất trước khi qua không?', hint: { vi: 'Dùng "wrap up" để hỏi việc còn lại.', en: 'Use "wrap up" to ask about remaining tasks.' } },
          { speaker: 'partner', en: 'Just email the updated room number to our three guest speakers so nobody goes to 201.', vi: 'Chỉ cần email số phòng mới cho 3 diễn giả khách mời để không ai đi nhầm sang 201.' },
          { speaker: 'learner', en: 'On it right now! I will send that email and see you at one-forty-five.', vi: 'Mình làm ngay đây! Mình sẽ gửi email đó và gặp bạn lúc 1:45.', hint: { vi: 'Chốt hành động rõ ràng và hẹn giờ gặp.', en: 'Confirm the action and meeting time.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w172-c1', label: { vi: 'Bắt đúng số phòng & khung giờ thay đổi', en: 'Caught updated room and times' }, description: { vi: 'Xác nhận chuẩn Room 305, 2:15 và 1:45.', en: 'Accurately confirmed Room 305, 2:15, and 1:45.' }, maxPoints: 5 },
        { id: 'w172-c2', label: { vi: 'Hỏi xác nhận tự nhiên khi nghe nhanh', en: 'Natural clarification phrasing' }, description: { vi: 'Dùng mượt "Just to confirm", "swing by", "wrap up".', en: 'Used natural confirmation and phrasal verbs.' }, maxPoints: 5 },
        { id: 'w172-c3', label: { vi: 'Tốc độ phản hồi gọn, đúng trọng tâm', en: 'Concise, responsive pacing' }, description: { vi: 'Không ngập ngừng lâu, giữ nhịp cuộc gọi nhanh.', en: 'Matched the brisk pace of the call.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_173 = buildWeekLessons({
  weekNumber: 173,
  level: 'Level A2→B1',
  weekTitleVi: 'Mô phỏng họp dự án quốc tế',
  weekTitleEn: 'International Project Meeting Simulation',
  days: [
    {
      dayNumber: 1,
      slug: 'w173-opening-and-agenda',
      title: { vi: 'Mở đầu cuộc họp, Nêu mục tiêu & Cập nhật tiến độ', en: 'Opening Meetings, Agendas & Progress Updates' },
      subtitle: { vi: 'agenda, on track, ahead of schedule, milestone, blocker', en: 'Lead or join international project calls clearly' },
      goal: {
        vi: 'Biết cách mở đầu cuộc họp dự án, điểm qua chương trình họp (agenda) và báo cáo tiến độ ngắn gọn.',
        en: 'Open a project meeting, state the agenda, and give a concise status update.',
      },
      intro: {
        vi: 'Trong họp dự án quốc tế, 2 phút đầu tiên quyết định cuộc họp có đi đúng hướng hay không. Hãy nắm bộ từ vựng chuẩn: "agenda", "on track", "milestone", "blocker".',
        en: 'The first two minutes set the tone of an international meeting. Master core terms: agenda, on track, milestone, and blocker.',
      },
      vocab: [
        { en: 'agenda', ipa: '/əˈdʒen.də/', vi: 'chương trình cuộc họp', example: 'We have three items on today’s agenda.', exampleVi: 'Chúng ta có ba mục trong chương trình họp hôm nay.' },
        { en: 'on track', ipa: '/ɑːn træk/', vi: 'đúng tiến độ', example: 'The design phase is on track for Friday.', exampleVi: 'Giai đoạn thiết kế đang đúng tiến độ cho thứ Sáu.' },
        { en: 'milestone', ipa: '/ˈmaɪl.stoʊn/', vi: 'cột mốc quan trọng', example: 'Launching the beta version is our next big milestone.', exampleVi: 'Ra mắt bản thử nghiệm là cột mốc lớn tiếp theo.' },
        { en: 'blocker', ipa: '/ˈblɑː.kɚ/', vi: 'vướng mắc, rào cản tiến độ', example: 'Our only blocker is waiting for legal approval.', exampleVi: 'Vướng mắc duy nhất của chúng tôi là đang chờ duyệt pháp lý.' },
      ],
      patterns: [
        {
          en: 'Thanks for joining. Today’s goal is to [goal], and we have [number] items on the agenda.',
          vi: 'Cảm ơn mọi người đã tham gia. Mục tiêu hôm nay là [mục tiêu], và ta có [số] mục cần bàn.',
        },
        {
          en: 'From my side, [task] is on track, though our main blocker is [issue].',
          vi: 'Về phía tôi, [công việc] đang đúng tiến độ, tuy nhiên vướng mắc chính là [vấn đề].',
        },
      ],
      pronunciation: [
        {
          sound: 'agenda /əˈdʒen.də/',
          ipa: '/əˈdʒen.də/',
          tip: { vi: 'Nhấn âm hai với âm /dʒ/: ə-JEN-də.', en: 'Stress the second syllable: uh-JEN-duh.' },
          example: 'agenda · milestone · blocker',
        },
      ],
      audioLines: [
        'Thanks everyone for joining across time zones. Today we will review our Q3 launch timeline.',
        'From the marketing side, our campaign assets are on track for Thursday.',
        'Our only blocker is final sign-off on the pricing page.',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu mẫu họp dự án và tập báo cáo tiến độ nhóm của bạn.', en: 'Listen to the 3 meeting lines and practice a status update.' },
      ],
      voicePromptEn: 'Thanks for joining. From my side, the user testing phase is on track, and our only blocker is final server access.',
      voicePromptVi: 'Cảm ơn mọi người đã tham gia. Về phía tôi, giai đoạn kiểm thử người dùng đang đúng tiến độ, vướng mắc duy nhất là quyền truy cập máy chủ.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe họp nhóm đa quốc gia bàn giải pháp gỡ vướng!', en: 'Day 2: Listening to an international team solve a blocker!' },
    },
    {
      dayNumber: 2,
      slug: 'w173-solving-blockers-in-meetings',
      title: { vi: 'Thảo luận vướng mắc & Đề xuất giải pháp trong cuộc họp', en: 'Discussing Blockers & Proposing Solutions' },
      subtitle: { vi: 'dependency, bottleneck, push back, workaround, reassign', en: 'Follow multi-speaker project discussions' },
      goal: {
        vi: 'Nghe hiểu các thành viên từ nhiều bộ phận trao đổi về rủi ro trễ hạn và thống nhất phương án xử lý.',
        en: 'Follow cross-functional teammates discussing delays and agreeing on a workaround.',
      },
      intro: {
        vi: 'Khi có sự cố trong dự án, họp quốc tế không đi tìm người đổ lỗi mà tìm "workaround" (giải pháp tạm thời) và điều chỉnh "timeline".',
        en: 'International meetings focus on workarounds and timeline adjustments rather than blame.',
      },
      vocab: [
        { en: 'workaround', ipa: '/ˈwɜːrk.ə.raʊnd/', vi: 'giải pháp tạm thời / cách xử lý vòng', example: 'Let us use a manual workaround until the API is ready.', exampleVi: 'Hãy dùng giải pháp tạm thời thủ công cho tới khi API sẵn sàng.' },
        { en: 'push back', ipa: '/pʊʃ bæk/', vi: 'lùi lịch lại', example: 'We may need to push back the launch by three days.', exampleVi: 'Có thể ta cần lùi ngày ra mắt lại ba ngày.' },
        { en: 'dependency', ipa: '/dɪˈpen.dən.si/', vi: 'phần việc phụ thuộc vào nhóm khác', example: 'Testing has a direct dependency on backend setup.', exampleVi: 'Việc kiểm thử phụ thuộc trực tiếp vào phần cài đặt backend.' },
      ],
      patterns: [
        {
          en: 'Since [blocker], I propose we either [option A] or [option B].',
          vi: 'Vì [vướng mắc], tôi đề xuất chúng ta hoặc [phương án A] hoặc [phương án B].',
        },
      ],
      pronunciation: [
        {
          sound: 'workaround /ˈwɜːrk.ə.raʊnd/',
          ipa: '/ˈwɜːrk.ə.raʊnd/',
          tip: { vi: 'Nhấn âm đầu: WURK-ə-raund.', en: 'Stress the first syllable: WURK-uh-round.' },
          example: 'workaround · dependency · push back',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Lead (Tokyo)', text: 'Quick check—how is the payment integration looking for Friday’s release?' },
        { speaker: 'B', speakerLabel: 'Dev (Hanoi)', text: 'To be honest, we hit a blocker with the sandbox key, so full automation needs two extra days.' },
        { speaker: 'A', speakerLabel: 'Lead (Tokyo)', text: 'Got it. Should we push back the release to Monday, or is there a workaround?' },
        { speaker: 'B', speakerLabel: 'Dev (Hanoi)', text: 'We can release on Friday using manual invoice approval as a temporary workaround, then switch on automation Monday.' },
      ],
      missionSteps: [
        { vi: 'Nghe cuộc họp và làm bài trắc nghiệm 3 câu.', en: 'Listen to the project call and complete the 3-question quiz.' },
      ],
      voicePromptEn: 'We hit a small blocker, so I propose using a temporary workaround on Friday and enabling full automation on Monday.',
      voicePromptVi: 'Chúng tôi gặp một vướng mắc nhỏ, nên tôi đề xuất dùng giải pháp tạm thời vào thứ Sáu và bật tự động hóa hoàn toàn vào thứ Hai.',
      nextDayTeaser: { vi: 'Ngày 3: Ngắt lời lịch sự & Xin phát biểu trong cuộc họp online!', en: 'Day 3: Polite interrupting & taking the floor on video calls!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe cuộc họp và chọn đáp án đúng.', en: 'Listen to the meeting and choose the correct answer.' },
        items: [
          {
            id: 'w173d2-q1',
            question: { vi: 'Nhóm kỹ thuật ở Hà Nội gặp vướng mắc gì?', en: 'What blocker did the Hanoi dev team hit?' },
            options: ['A server crash', 'An issue with the sandbox key', 'A missing designer'],
            correctIndex: 1,
            explanation: { vi: 'Họ gặp vướng mắc với khóa thử nghiệm ("the sandbox key").', en: 'They hit a blocker with the sandbox key.' },
          },
          {
            id: 'w173d2-q2',
            question: { vi: 'Tự động hóa hoàn toàn cần thêm bao nhiêu ngày?', en: 'How many extra days does full automation need?' },
            options: ['One extra day', 'Two extra days', 'One week'],
            correctIndex: 1,
            explanation: { vi: 'Cần thêm hai ngày ("two extra days").', en: 'Two extra days.' },
          },
          {
            id: 'w173d2-q3',
            question: { vi: 'Giải pháp tạm thời cho thứ Sáu là gì?', en: 'What workaround is proposed for Friday?' },
            options: ['Canceling the release', 'Manual invoice approval', 'Switching vendors'],
            correctIndex: 1,
            explanation: { vi: 'Dùng duyệt hóa đơn thủ công vào thứ Sáu rồi bật tự động hóa vào thứ Hai.', en: 'Manual invoice approval as a temporary workaround.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'w173-taking-the-floor-politely',
      title: { vi: 'Xin phát biểu & Chuyển lượt nói lịch sự trên Zoom/Meet', en: 'Taking the Floor & Handing Over Politely' },
      subtitle: { vi: 'jump in, build on, hand over, wrap up, mute', en: 'Speak up confidently in remote meetings' },
      goal: {
        vi: 'Biết cách xen vào đóng góp ý kiến lịch sự khi mọi người đang nói nhanh và chuyển lượt cho đồng nghiệp.',
        en: 'Jump into fast group calls politely and hand the floor over to teammates.',
      },
      intro: {
        vi: 'Họp online với nhiều đầu cầu rất dễ bị "chậm chân" không chen vào nói được. Chỉ cần 2 câu đệm lịch sự dưới đây, bạn sẽ dễ dàng lấy quyền phát biểu.',
        en: 'It is easy to get talked over on group video calls. Two polite phrases help you take the floor smoothly.',
      },
      vocab: [
        { en: 'jump in', ipa: '/dʒʌmp ɪn/', vi: 'tham gia góp ý nhanh', example: 'May I jump in with one quick point here?', exampleVi: 'Tôi xin phép góp thêm một ý nhanh ở đây được không?' },
        { en: 'build on', ipa: '/bɪld ɑːn/', vi: 'bổ sung, phát triển thêm từ ý ai đó', example: 'To build on Priya’s idea, we could test it in one market first.', exampleVi: 'Để bổ sung cho ý của Priya, ta có thể thử ở một thị trường trước.' },
        { en: 'hand over', ipa: '/hænd ˈoʊ.vɚ/', vi: 'chuyển lượt, bàn giao phần trình bày', example: 'I will now hand over to Ken for the budget update.', exampleVi: 'Giờ tôi xin chuyển lời cho Ken cập nhật phần ngân sách.' },
      ],
      patterns: [
        {
          en: 'Sorry to jump in—just to build on [name]’s point, [your idea].',
          vi: 'Xin lỗi cho tôi xen ngang một chút—bổ sung thêm ý của [tên], [ý của bạn].',
        },
      ],
      pronunciation: [
        {
          sound: 'hand over /hænd ˈoʊ.vɚ/',
          ipa: '/hænd ˈoʊ.vɚ/',
          tip: { vi: 'Nối âm /d/ sang "over": hæn-DOH-vər.', en: 'Link /d/ into "over": han-DOH-ver.' },
          example: 'hand over · jump in · build on',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Priya', text: 'If we launch in all five countries at once, support tickets might spike.' },
        { speaker: 'B', speakerLabel: 'You', text: 'Sorry to jump in—to build on Priya’s point, we could pilot in two countries first.' },
        { speaker: 'A', speakerLabel: 'Priya', text: 'Great idea! That cuts our risk in half. Let me hand over to Alex for the timeline.' },
      ],
      missionSteps: [
        { vi: 'Nghe đoạn họp và trả lời 3 câu trắc nghiệm.', en: 'Listen to the meeting clip and complete the 3-question quiz.' },
      ],
      voicePromptEn: 'Sorry to jump in—to build on Priya’s point, launching in two countries first will cut our support risk in half.',
      voicePromptVi: 'Xin lỗi cho tôi góp ý nhanh—bổ sung cho ý của Priya, ra mắt ở hai nước trước sẽ giảm một nửa rủi ro hỗ trợ.',
      nextDayTeaser: { vi: 'Ngày 4: Chốt Action Items & Người phụ trách cuối cuộc họp!', en: 'Day 4: Confirming Action Items & Owners at the end!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w173d3-q1',
            question: { vi: 'Priya lo ngại điều gì nếu ra mắt ở cả 5 nước cùng lúc?', en: 'What does Priya worry about if they launch in all five countries at once?' },
            options: ['Higher shipping fees', 'Support tickets might spike', 'Software bugs'],
            correctIndex: 1,
            explanation: { vi: 'Số lượng yêu cầu hỗ trợ (support tickets) có thể tăng vọt.', en: 'Support tickets might spike.' },
          },
          {
            id: 'w173d3-q2',
            question: { vi: 'Bạn đã đề xuất giải pháp gì?', en: 'What solution did you propose?' },
            options: ['Pilot in two countries first', 'Delay by six months', 'Hire ten agents'],
            correctIndex: 0,
            explanation: { vi: 'Thử nghiệm ở hai quốc gia trước.', en: 'Pilot in two countries first.' },
          },
          {
            id: 'w173d3-q3',
            question: { vi: 'Priya chuyển lượt cho Alex để nói về phần nào?', en: 'Why does Priya hand over to Alex?' },
            options: ['The budget', 'The timeline', 'The design'],
            correctIndex: 1,
            explanation: { vi: 'Để Alex trình bày phần tiến độ thời gian ("timeline").', en: 'For the timeline.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'w173-action-items-recap',
      title: { vi: 'Chốt Action Items, Deadline & Người phụ trách', en: 'Wrapping Up: Action Items, Owners & Deadlines' },
      subtitle: { vi: 'action item, take the lead, by EOD, follow-up, recap', en: 'End meetings with crystal-clear next steps' },
      goal: {
        vi: 'Nghe hiểu và tóm tắt được ai làm việc gì, hạn chót khi nào ở 2 phút cuối cuộc họp.',
        en: 'Capture and confirm who owns each task and when it is due.',
      },
      intro: {
        vi: 'Cuộc họp quốc tế hay nhất là cuộc họp kết thúc bằng bản tóm tắt 30 giây: Việc gì – Ai làm – Bao giờ xong.',
        en: 'Great meetings end with a 30-second recap: What, Who, and By When.',
      },
      vocab: [
        { en: 'action item', ipa: '/ˈæk.ʃən ˈaɪ.təm/', vi: 'đầu việc cần làm sau họp', example: 'Let us review our three action items before logging off.', exampleVi: 'Hãy rà lại ba đầu việc cần làm trước khi rời cuộc họp.' },
        { en: 'take the lead', ipa: '/teɪk ðə liːd/', vi: 'đứng ra phụ trách chính', example: 'I can take the lead on drafting the client email.', exampleVi: 'Tôi có thể đứng ra phụ trách soạn email cho khách hàng.' },
        { en: 'by EOD', ipa: '/baɪ ˌiː.oʊˈdiː/', vi: 'trước cuối ngày làm việc', example: 'Please share the updated deck by EOD Thursday.', exampleVi: 'Vui lòng gửi bản slide cập nhật trước cuối ngày thứ Năm.' },
      ],
      patterns: [
        {
          en: 'To recap, [Name] will [task] by [deadline], and I will take the lead on [task 2].',
          vi: 'Tóm lại, [Tên] sẽ [việc] trước [hạn], và tôi sẽ phụ trách chính [việc 2].',
        },
      ],
      pronunciation: [
        {
          sound: 'recap /ˈriː.kæp/',
          ipa: '/ˈriː.kæp/',
          tip: { vi: 'Danh từ nhấn âm đầu: REE-kæp.', en: 'As a noun, stress the first syllable: REE-cap.' },
          example: 'recap · action item · take the lead',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Lead', text: 'Before we wrap up, let me recap our action items.' },
        { speaker: 'A', speakerLabel: 'Lead', text: 'Minh will send the updated timeline by EOD Wednesday, and Priya will confirm the two pilot countries by Friday noon.' },
        { speaker: 'B', speakerLabel: 'Minh', text: 'Confirmed! I will also post the meeting notes in our team channel right after this call.' },
      ],
      missionSteps: [
        { vi: 'Nghe phần chốt họp và hoàn thành bài quiz 3 câu.', en: 'Listen to the meeting recap and complete the 3-question quiz.' },
      ],
      voicePromptEn: 'To recap, I will take the lead on the updated timeline and share it with everyone by EOD Wednesday.',
      voicePromptVi: 'Tóm lại, tôi sẽ phụ trách phần tiến độ cập nhật và gửi cho mọi người trước cuối ngày thứ Tư.',
      nextDayTeaser: { vi: 'Ngày 5: Nói mượt phần trình bày dự án 45 giây không vấp!', en: 'Day 5: Delivering a smooth 45-second project update!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đúng người phụ trách và hạn chót.', en: 'Listen and match the right owner and deadline.' },
        items: [
          {
            id: 'w173d4-q1',
            question: { vi: 'Minh sẽ gửi tiến độ cập nhật khi nào?', en: 'When will Minh send the updated timeline?' },
            options: ['By EOD Wednesday', 'By Friday noon', 'Next Monday'],
            correctIndex: 0,
            explanation: { vi: 'Minh gửi trước cuối ngày thứ Tư ("by EOD Wednesday").', en: 'By EOD Wednesday.' },
          },
          {
            id: 'w173d4-q2',
            question: { vi: 'Priya phụ trách việc gì?', en: 'What is Priya responsible for?' },
            options: ['Sending meeting notes', 'Confirming the two pilot countries', 'Updating the budget'],
            correctIndex: 1,
            explanation: { vi: 'Priya xác nhận hai quốc gia thử nghiệm trước trưa thứ Sáu.', en: 'Confirming the two pilot countries.' },
          },
          {
            id: 'w173d4-q3',
            question: { vi: 'Minh sẽ đăng ghi chú cuộc họp ở đâu?', en: 'Where will Minh post the meeting notes?' },
            options: ['In the team channel', 'On the company website', 'By postal mail'],
            correctIndex: 0,
            explanation: { vi: 'Minh sẽ đăng trên kênh chat của nhóm ngay sau cuộc họp.', en: 'In the team channel.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'w173-45s-project-update',
      title: { vi: 'Trình bày cập nhật dự án 45 giây chuẩn quốc tế', en: 'The 45-Second International Project Update' },
      subtitle: { vi: 'Status → Blocker → Solution → Next Step', en: 'Sound clear and executive-ready on global calls' },
      goal: {
        vi: 'Trình bày báo cáo tiến độ trong 45 giây đủ 4 ý: Trạng thái → Vướng mắc → Giải pháp → Bước tiếp theo.',
        en: 'Deliver a 45-second update covering Status, Blocker, Solution, and Next Step.',
      },
      intro: {
        vi: 'Trên các cuộc gọi toàn cầu, đồng nghiệp đánh giá cao người nói ngắn gọn, rõ cấu trúc và tôn trọng thời gian của cả nhóm.',
        en: 'Global teams value updates that are structured, concise, and respectful of everyone’s time.',
      },
      vocab: [
        { en: 'status update', ipa: '/ˈstæt.əs ˈʌp.deɪt/', vi: 'báo cáo trạng thái hiện tại', example: 'Here is a quick status update from the Vietnam team.', exampleVi: 'Đây là báo cáo trạng thái nhanh từ nhóm Việt Nam.' },
      ],
      patterns: [
        {
          en: 'From our side, [milestone] is on track. One blocker is [issue], so we suggest [solution]. Next, we will [action] by [date].',
          vi: 'Về phía chúng tôi, [cột mốc] đang đúng tiến độ. Một vướng mắc là [vấn đề], nên tôi đề xuất [giải pháp]. Tiếp theo, chúng tôi sẽ [hành động] trước [ngày].',
        },
      ],
      pronunciation: [
        {
          sound: 'status /ˈstæt.əs/',
          ipa: '/ˈstæt.əs/',
          tip: { vi: 'Ở Mỹ đọc phổ biến là STAT-əs (hoặc STAY-təs).', en: 'Commonly pronounced STAT-uhs in US business English.' },
          example: 'status · milestone · deadline',
        },
      ],
      audioLines: [
        'Here is a quick status update from our team.',
        'The mobile checkout design is on track and approved by QA.',
        'Our only blocker is waiting on translation review for three screens.',
        'As a workaround, we can launch English first and add local text by Friday.',
        'Next, I will take the lead on sharing the test link by EOD today.',
      ],
      missionSteps: [
        { vi: 'Đọc theo 5 câu báo cáo tiến độ với nhịp độ rõ ràng, dứt khoát.', en: 'Shadow the 5-line update with crisp, confident pacing.' },
      ],
      voicePromptEn: 'Our mobile design is on track. Our only blocker is translation review, so we can launch English first and update Friday.',
      voicePromptVi: 'Thiết kế di động đang đúng tiến độ. Vướng mắc duy nhất là rà soát bản dịch, nên ta có thể ra bản tiếng Anh trước và cập nhật vào thứ Sáu.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ họp dự án quốc tế!', en: 'Day 6: Speed Drill for international meeting reflexes!' },
    },
    {
      dayNumber: 6,
      slug: 'w173-meeting-speed-drill',
      title: { vi: 'Speed Drill: Phản xạ họp dự án quốc tế', en: 'Speed Drill: Global Meeting Reflexes' },
      subtitle: { vi: '5 tình huống phát biểu trên cuộc gọi dự án', en: 'Speak up clearly under meeting pressure' },
      goal: {
        vi: 'Phản xạ ngay trong 6 giây để mở họp, báo vướng mắc, xin phát biểu hoặc chốt đầu việc.',
        en: 'Respond in 6 seconds to open calls, flag blockers, jump in, and recap action items.',
      },
      intro: {
        vi: 'Đừng ngại im lặng trên cuộc họp quốc tế nữa—hãy luyện bật ngay các mẫu câu họp chuẩn!',
        en: 'Never stay silent on global calls—practice firing off clear meeting phrases instantly!',
      },
      vocab: [
        { en: 'sign-off', ipa: '/ˈsaɪn.ɑːf/', vi: 'sự phê duyệt cuối cùng', example: 'We are waiting on final sign-off from finance.', exampleVi: 'Chúng tôi đang chờ phê duyệt cuối từ bộ phận tài chính.' },
      ],
      patterns: [
        {
          en: 'I can take the lead on [task] and have it ready by [time].',
          vi: 'Tôi có thể phụ trách chính [việc] và hoàn thành trước [giờ].',
        },
      ],
      pronunciation: [
        {
          sound: 'sign-off /ˈsaɪn.ɑːf/',
          ipa: '/ˈsaɪn.ɑːf/',
          tip: { vi: 'Chữ "g" câm: SAIN-off.', en: 'Silent "g": SINE-off.' },
          example: 'sign-off · blocker · recap',
        },
      ],
      audioLines: [
        'May I jump in with a quick status update?',
        'To recap, I will take the lead on the test link by EOD.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill họp dự án.', en: 'Complete all 5 project meeting Speed Drill prompts.' },
      ],
      voicePromptEn: 'To build on your point, we can pilot the feature with ten users first and review results on Friday.',
      voicePromptVi: 'Bổ sung cho ý của bạn, ta có thể thử nghiệm tính năng với 10 người dùng trước và xem kết quả vào thứ Sáu.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai họp dự án đa quốc gia 8 lượt!', en: 'Day 7: 8-turn International Project Meeting Simulation!' },
      speedDrill: [
        {
          id: 'w173-sd1',
          questionEn: 'Open a project meeting and state there are two items on the agenda.',
          questionVi: 'Mở đầu cuộc họp dự án và nêu có 2 mục trong chương trình họp.',
          responseSeconds: 6,
          modelAnswerEn: 'Thanks everyone for joining. We have two items on today’s agenda: our launch timeline and current blockers.',
          hintVi: 'Dùng "Thanks everyone for joining" và "agenda".',
        },
        {
          id: 'w173-sd2',
          questionEn: 'Report that your part is on track, except you are waiting on legal sign-off.',
          questionVi: 'Báo phần việc của bạn đúng tiến độ, chỉ đang chờ duyệt pháp lý.',
          responseSeconds: 6,
          modelAnswerEn: 'From my side, the campaign is on track, and our only blocker is final sign-off from legal.',
          hintVi: 'Dùng "on track" và "blocker".',
        },
        {
          id: 'w173-sd3',
          questionEn: 'Politely jump in to build on a teammate’s idea.',
          questionVi: 'Xin phép góp ý lịch sự để bổ sung ý tưởng của đồng nghiệp.',
          responseSeconds: 5,
          modelAnswerEn: 'Sorry to jump in—to build on your point, we could test a small pilot first.',
          hintVi: 'Dùng "Sorry to jump in" và "to build on...".',
        },
        {
          id: 'w173-sd4',
          questionEn: 'Propose a temporary workaround so the Friday release stays on schedule.',
          questionVi: 'Đề xuất giải pháp tạm thời để bản phát hành thứ Sáu không bị trễ.',
          responseSeconds: 6,
          modelAnswerEn: 'As a temporary workaround, we can approve invoices manually on Friday and automate them Monday.',
          hintVi: 'Dùng "temporary workaround".',
        },
        {
          id: 'w173-sd5',
          questionEn: 'Volunteer to take the lead on sending the recap notes by EOD.',
          questionVi: 'Xung phong phụ trách gửi biên bản tóm tắt trước cuối ngày.',
          responseSeconds: 5,
          modelAnswerEn: 'I can take the lead on sending the action items and meeting notes by EOD today.',
          hintVi: 'Dùng "take the lead" và "by EOD".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'w173-project-meeting-roleplay',
      title: { vi: 'Nhập vai: Họp dự án quốc tế cùng Quản lý Sofia', en: 'Role-Play: International Project Meeting' },
      subtitle: { vi: '8 lượt họp dự án bàn tiến độ, vướng mắc & action items', en: '8-turn global project sync with Sofia' },
      goal: {
        vi: 'Tham gia trọn vẹn cuộc họp dự án quốc tế 8 lượt: báo cáo tiến độ, đề xuất workaround và chốt action items.',
        en: 'Complete an 8-turn international project sync covering status, workaround, and action items.',
      },
      intro: {
        vi: 'Bạn đang họp trực tuyến với Quản lý dự án Sofia (London) để rà soát kế hoạch ra mắt tuần tới. Hãy báo cáo rõ ràng và chủ động đề xuất giải pháp!',
        en: 'You are in a live sync with Project Lead Sofia (London) reviewing next week’s launch. Report clearly and propose solutions!',
      },
      vocab: [
        { en: 'rollout', ipa: '/ˈroʊl.aʊt/', vi: 'đợt triển khai, ra mắt', example: 'Our phased rollout starts next Tuesday.', exampleVi: 'Đợt triển khai theo giai đoạn bắt đầu vào thứ Ba tới.' },
      ],
      patterns: [
        {
          en: 'To recap, I will [task] by [deadline] and keep the team posted.',
          vi: 'Tóm lại, tôi sẽ [việc] trước [hạn] và cập nhật liên tục cho cả nhóm.',
        },
      ],
      pronunciation: [
        {
          sound: 'rollout /ˈroʊl.aʊt/',
          ipa: '/ˈroʊl.aʊt/',
          tip: { vi: 'Nhấn âm đầu: ROHL-out.', en: 'Stress the first syllable: ROHL-out.' },
          example: 'rollout · milestone · sign-off',
        },
      ],
      audioLines: [
        'From our side, testing is on track, though our main blocker is final translation sign-off.',
        'I propose a phased rollout so we launch on time without delays.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt họp dự án quốc tế với Sofia và tự chấm điểm.', en: 'Complete the 8-turn project meeting with Sofia and self-rate.' },
      ],
      voicePromptEn: 'From our side, testing is on track, and as a workaround we can launch the English version first while finishing translations.',
      voicePromptVi: 'Về phía chúng tôi, kiểm thử đang đúng tiến độ, và giải pháp tạm là ra mắt bản tiếng Anh trước trong khi hoàn tất bản dịch.',
      nextDayTeaser: { vi: 'Tuần 174: Tổng ôn Nghe–Nói 90 tuần B1 · Phần 1!', en: 'Week 174: Full B1 Listening & Speaking Review Part 1!' },
      rolePlay: {
        scenario: { vi: 'Cuộc họp dự án quốc tế trực tuyến cùng Quản lý dự án Sofia chuẩn bị ra mắt sản phẩm.', en: 'International project sync with Project Lead Sofia ahead of a product launch.' },
        partnerName: 'Sofia',
        learnerRole: 'Trưởng nhóm vận hành (Operations Lead)',
        lines: [
          { speaker: 'partner', en: 'Hi everyone, thanks for joining! Today’s agenda covers our Tuesday rollout and any blockers. How are things looking from your side?', vi: 'Chào mọi người, cảm ơn đã tham gia! Chương trình họp hôm nay gồm lịch ra mắt thứ Ba và các vướng mắc. Phía bạn tình hình thế nào rồi?' },
          { speaker: 'learner', en: 'Thanks, Sofia. Overall, our setup and user testing are on track, and we hit our QA milestone yesterday.', vi: 'Cảm ơn Sofia. Nhìn chung phần cài đặt và kiểm thử người dùng đang đúng tiến độ, hôm qua tụi mình đã đạt cột mốc QA.', hint: { vi: 'Dùng "on track" và "milestone".', en: 'Use "on track" and "milestone".' } },
          { speaker: 'partner', en: 'Great news! Do you have any blockers before Tuesday’s launch?', vi: 'Tin tốt đấy! Bạn có vướng mắc nào trước buổi ra mắt thứ Ba không?' },
          { speaker: 'learner', en: 'Yes, one blocker—we are still waiting on legal sign-off for the updated privacy notice.', vi: 'Có một vướng mắc—tụi mình vẫn đang chờ phê duyệt pháp lý cho thông báo bảo mật mới.', hint: { vi: 'Nêu rõ "blocker" và "sign-off".', en: 'Mention the blocker and sign-off.' } },
          { speaker: 'partner', en: 'Hmm, that could delay us. Do you see a workaround if legal needs another forty-eight hours?', vi: 'Ừm, việc đó có thể làm trễ lịch. Bạn có thấy giải pháp tạm thời nào nếu pháp lý cần thêm 48 giờ không?' },
          { speaker: 'learner', en: 'Sorry to jump in with a quick idea—we could keep the current approved notice for Tuesday and push the updated text in Friday’s patch.', vi: 'Xin lỗi góp ý nhanh một chút—ta có thể giữ thông báo đã duyệt hiện tại cho thứ Ba rồi cập nhật bản mới vào bản vá thứ Sáu.', hint: { vi: 'Đề xuất một "workaround" thực tế.', en: 'Propose a practical workaround.' } },
          { speaker: 'partner', en: 'That is a smart workaround! Could you take the lead on confirming that with legal today?', vi: 'Giải pháp tạm thông minh đấy! Bạn đứng ra phụ trách xác nhận việc đó với bên pháp lý hôm nay nhé?' },
          { speaker: 'learner', en: 'I will take the lead on that and share the action items in our channel by EOD today.', vi: 'Mình sẽ phụ trách việc đó và gửi lại các đầu việc trên kênh nhóm trước cuối ngày hôm nay.', hint: { vi: 'Chốt "take the lead" và "by EOD".', en: 'Confirm with "take the lead" and "by EOD".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w173-c1', label: { vi: 'Báo cáo đủ Trạng thái – Vướng mắc – Giải pháp', en: 'Covered Status, Blocker & Workaround' }, description: { vi: 'Nêu rõ milestone, blocker và phương án giữ đúng lịch.', en: 'Reported progress, flagged blocker, and proposed a workaround.' }, maxPoints: 5 },
        { id: 'w173-c2', label: { vi: 'Dùng chuẩn từ vựng họp quốc tế', en: 'Used international meeting vocabulary' }, description: { vi: 'Dùng tự nhiên on track, sign-off, take the lead, by EOD.', en: 'Applied meeting terminology accurately.' }, maxPoints: 5 },
        { id: 'w173-c3', label: { vi: 'Chốt Action Items rõ ràng cuối họp', en: 'Confirmed clear action items' }, description: { vi: 'Nêu rõ người làm và hạn chót cụ thể.', en: 'Stated owner and deadline clearly.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_174 = buildWeekLessons({
  weekNumber: 174,
  level: 'Level A2→B1',
  weekTitleVi: 'Tổng ôn Nghe–Nói 90 tuần B1 · Phần 1',
  weekTitleEn: 'Full B1 Listening & Speaking Review Part 1',
  days: [
    {
      dayNumber: 1,
      slug: 'w174-review-everyday-and-travel',
      title: { vi: 'Tổng ôn 1: Đời sống hằng ngày, Du lịch & Xử lý sự cố', en: 'Review 1: Daily Life, Travel & Emergencies' },
      subtitle: { vi: 'Kết hợp thì quá khứ, tương lai & yêu cầu lịch sự', en: 'Refresh core everyday B1 fluency' },
      goal: {
        vi: 'Hệ thống lại phản xạ nói trôi chảy về thói quen, trải nghiệm du lịch và xử lý sự cố khẩn cấp.',
        en: 'Consolidate B1 speaking fluency across daily routines, travel plans, and emergencies.',
      },
      intro: {
        vi: 'Chào mừng đến tuần Tổng ôn Phần 1! Trong 2 tuần 174–175, bạn sẽ xâu chuỗi toàn bộ kỹ năng B1 đã học từ giao tiếp đời sống đến công việc để sẵn sàng cho kỳ thi tốt nghiệp Tuần 176.',
        en: 'Welcome to Review Part 1! Weeks 174–175 bring together every B1 skill you built so you feel 100% ready for Week 176 Graduation.',
      },
      vocab: [
        { en: 'smoothly', ipa: '/ˈsmuːð.li/', vi: 'suôn sẻ, trôi chảy', example: 'Despite the rain, our weekend trip went smoothly.', exampleVi: 'Dù trời mưa, chuyến đi cuối tuần của chúng tôi vẫn suôn sẻ.' },
        { en: 'make sure', ipa: '/meɪk ʃʊr/', vi: 'đảm bảo, kiểm tra cho chắc', example: 'Make sure you keep a digital copy of your passport.', exampleVi: 'Hãy đảm bảo bạn giữ một bản sao điện tử của hộ chiếu.' },
        { en: 'unexpected', ipa: '/ˌʌn.ɪkˈspek.tɪd/', vi: 'bất ngờ, ngoài dự kiến', example: 'We handled an unexpected gate change without stress.', exampleVi: 'Chúng tôi xử lý việc đổi cổng bất ngờ mà không căng thẳng.' },
      ],
      patterns: [
        {
          en: 'Even when [unexpected problem] happened, I managed to [solution] smoothly.',
          vi: 'Ngay cả khi [sự cố bất ngờ] xảy ra, tôi vẫn xoay xở [giải pháp] một cách suôn sẻ.',
        },
      ],
      pronunciation: [
        {
          sound: 'smoothly /ˈsmuːð.li/',
          ipa: '/ˈsmuːð.li/',
          tip: { vi: 'Âm /ð/ rung nhẹ trước /li/: SMOOTH-li.', en: 'Voice the /ð/ before /li/: SMOOTH-lee.' },
          example: 'smoothly · unexpected · make sure',
        },
      ],
      audioLines: [
        'Last month I traveled to Singapore for a three-day client workshop.',
        'Even though my first flight was delayed, I rebooked quickly and notified the hotel.',
        'Everything went smoothly after that, and we wrapped up the workshop ahead of schedule.',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu mẫu và kể lại một chuyến đi hoặc tình huống xử lý sự cố của bạn.', en: 'Listen to the 3 lines and retell a real trip or hiccup you handled.' },
      ],
      voicePromptEn: 'Even though my flight was delayed, I rebooked smoothly and still arrived in time for the morning workshop.',
      voicePromptVi: 'Mặc dù chuyến bay bị trễ, tôi đã đổi vé suôn sẻ và vẫn đến kịp buổi hội thảo sáng.',
      nextDayTeaser: { vi: 'Ngày 2: Tổng ôn Nghe hiểu tốc độ tự nhiên (Đời sống & Dịch vụ)!', en: 'Day 2: Natural-speed listening review (Daily & Service)!' },
    },
    {
      dayNumber: 2,
      slug: 'w174-listening-review-service',
      title: { vi: 'Tổng ôn Nghe 1: Hội thoại Dịch vụ & Du lịch tốc độ thật', en: 'Listening Review 1: Service & Travel Situations' },
      subtitle: { vi: 'Đặt lịch, đổi vé, hoàn tiền & yêu cầu hỗ trợ', en: 'Verify B1 listening accuracy without subtitles' },
      goal: {
        vi: 'Nghe hiểu chính xác chi tiết số liệu, điều kiện và phương án giải quyết trong hội thoại dịch vụ.',
        en: 'Catch exact numbers, conditions, and solutions in natural-pace service dialogues.',
      },
      intro: {
        vi: 'Bài nghe hôm nay tổng hợp tình huống đổi phòng khách sạn và gia hạn dịch vụ—hãy nghe kỹ các con số và điều kiện đi kèm.',
        en: 'Today’s listening combines hotel adjustments and booking terms—listen closely for numbers and conditions.',
      },
      vocab: [
        { en: 'late checkout', ipa: '/leɪt ˈtʃek.aʊt/', vi: 'trả phòng muộn', example: 'Could I request a late checkout until two p.m.?', exampleVi: 'Tôi có thể yêu cầu trả phòng muộn đến 2 giờ chiều không?' },
        { en: 'complimentary', ipa: '/ˌkɑːm.pləˈmen.tɚ.i/', vi: 'miễn phí (tặng kèm)', example: 'Breakfast is complimentary for loyalty members.', exampleVi: 'Bữa sáng được miễn phí cho thành viên thân thiết.' },
      ],
      patterns: [
        {
          en: 'We can offer [option A] for free, or [option B] for a small fee.',
          vi: 'Chúng tôi có thể hỗ trợ [lựa chọn A] miễn phí, hoặc [lựa chọn B] với một khoản phí nhỏ.',
        },
      ],
      pronunciation: [
        {
          sound: 'complimentary /ˌkɑːm.pləˈmen.tɚ.i/',
          ipa: '/ˌkɑːm.pləˈmen.tɚ.i/',
          tip: { vi: 'Nhấn âm ba -MEN-: kom-plə-MEN-tər-i.', en: 'Stress -MEN-: kom-pluh-MEN-tuh-ree.' },
          example: 'complimentary · checkout · loyalty',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Guest', text: 'Hi, my return flight got moved to six p.m. Is a late checkout available tomorrow?' },
        { speaker: 'B', speakerLabel: 'Front Desk', text: 'We can give you a complimentary checkout until one p.m., or until four p.m. for thirty dollars.' },
        { speaker: 'A', speakerLabel: 'Guest', text: 'One p.m. complimentary works great—I can store my suitcase here after that, right?' },
        { speaker: 'B', speakerLabel: 'Front Desk', text: 'Yes, luggage storage is free all afternoon.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu trắc nghiệm.', en: 'Listen and answer the 3 comprehension questions.' },
      ],
      voicePromptEn: 'Since my flight moved to six p.m., a complimentary late checkout until one p.m. works great.',
      voicePromptVi: 'Vì chuyến bay dời sang 6 giờ tối, trả phòng muộn miễn phí đến 1 giờ chiều là quá ổn rồi.',
      nextDayTeaser: { vi: 'Ngày 3: Tổng ôn Nghe 2 — Tranh luận & Tóm tắt tin tức!', en: 'Day 3: Listening Review 2 — Debates & News Summaries!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn thông tin chính xác.', en: 'Listen and choose the correct details.' },
        items: [
          {
            id: 'w174d2-q1',
            question: { vi: 'Chuyến bay về của khách bị dời sang mấy giờ?', en: 'What time was the guest’s return flight moved to?' },
            options: ['1:00 p.m.', '4:00 p.m.', '6:00 p.m.'],
            correctIndex: 2,
            explanation: { vi: 'Chuyến bay về dời sang 6 giờ chiều.', en: 'Moved to six p.m.' },
          },
          {
            id: 'w174d2-q2',
            question: { vi: 'Trả phòng muộn miễn phí được đến mấy giờ?', en: 'Until what time is late checkout complimentary?' },
            options: ['1:00 p.m.', '2:00 p.m.', '4:00 p.m.'],
            correctIndex: 0,
            explanation: { vi: 'Miễn phí đến 1 giờ chiều (còn 4 giờ chiều thì mất 30 đô).', en: 'Complimentary until one p.m.' },
          },
          {
            id: 'w174d2-q3',
            question: { vi: 'Khách có mất phí gửi hành lý buổi chiều không?', en: 'Is there a fee for afternoon luggage storage?' },
            options: ['Yes, $30', 'No, it is free', 'Only for big bags'],
            correctIndex: 1,
            explanation: { vi: 'Gửi hành lý buổi chiều hoàn toàn miễn phí.', en: 'Luggage storage is free all afternoon.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'w174-listening-review-opinions',
      title: { vi: 'Tổng ôn Nghe 2: Nắm quan điểm & Tóm tắt ý chính', en: 'Listening Review 2: Opinions & Main Takeaways' },
      subtitle: { vi: 'Lắng nghe lập luận hai chiều ở trình độ B1', en: 'Track arguments and counterarguments effortlessly' },
      goal: {
        vi: 'Phân biệt chính xác quan điểm đồng tình, phản biện và kết luận chung trong cuộc thảo luận B1.',
        en: 'Identify agreement, counterpoints, and shared conclusions in a B1 discussion.',
      },
      intro: {
        vi: 'Hãy nghe cuộc trao đổi ngắn về xu hướng học trực tuyến (online learning) và bắt trọn 3 ý: Ưu điểm, Hạn chế, Kết luận.',
        en: 'Listen to a discussion on online learning and catch the benefit, drawback, and final takeaway.',
      },
      vocab: [
        { en: 'self-paced', ipa: '/ˌselfˈpeɪst/', vi: 'tự điều chỉnh tốc độ học', example: 'Self-paced courses fit busy work schedules well.', exampleVi: 'Các khóa học tự điều chỉnh tốc độ rất hợp với lịch làm việc bận rộn.' },
        { en: 'accountability', ipa: '/əˌkaʊn.təˈbɪl.ə.ti/', vi: 'tính kỷ luật / sự cam kết thực hiện', example: 'Study partners add accountability to online learning.', exampleVi: 'Bạn học cùng giúp tăng tính kỷ luật khi học trực tuyến.' },
      ],
      patterns: [
        {
          en: 'The biggest plus is [benefit], though you still need [solution] to stay consistent.',
          vi: 'Điểm cộng lớn nhất là [lợi ích], dù bạn vẫn cần [giải pháp] để duy trì đều đặn.',
        },
      ],
      pronunciation: [
        {
          sound: 'accountability /əˌkaʊn.təˈbɪl.ə.ti/',
          ipa: '/əˌkaʊn.təˈbɪl.ə.ti/',
          tip: { vi: 'Trọng âm chính ở -BIL-: ə-kaun-tə-BIL-ə-ti.', en: 'Main stress on -BIL-: uh-koun-tuh-BIL-uh-tee.' },
          example: 'accountability · self-paced · consistent',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Linh', text: 'Self-paced online courses are amazing because you can learn after work without commuting.' },
        { speaker: 'B', speakerLabel: 'Tom', text: 'I see your point. Having said that, many learners quit halfway because there is no accountability.' },
        { speaker: 'A', speakerLabel: 'Linh', text: 'True! Adding a weekly live check-in solves that—you get flexibility plus real human support.' },
      ],
      missionSteps: [
        { vi: 'Nghe và hoàn thành bài trắc nghiệm 3 câu.', en: 'Listen and complete the 3-question quiz.' },
      ],
      voicePromptEn: 'Self-paced courses offer great flexibility; having said that, a weekly live check-in adds the accountability learners need.',
      voicePromptVi: 'Khóa học tự điều chỉnh tốc độ mang lại sự linh hoạt lớn; tuy nhiên, buổi kiểm tra trực tiếp hằng tuần giúp tăng tính kỷ luật mà người học cần.',
      nextDayTeaser: { vi: 'Ngày 4: Tổng ôn Nghe 3 — Phỏng vấn STAR & Họp dự án!', en: 'Day 4: Listening Review 3 — STAR & Project Meetings!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe thảo luận và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w174d3-q1',
            question: { vi: 'Ưu điểm của khóa học self-paced theo Linh là gì?', en: 'What benefit of self-paced courses does Linh mention?' },
            options: ['They are always free', 'Learning after work without commuting', 'No homework'],
            correctIndex: 1,
            explanation: { vi: 'Có thể học sau giờ làm mà không cần đi lại.', en: 'Learning after work without commuting.' },
          },
          {
            id: 'w174d3-q2',
            question: { vi: 'Tại sao theo Tom nhiều người bỏ dở khóa online?', en: 'Why does Tom say many learners quit halfway?' },
            options: ['Lack of accountability', 'Slow internet', 'Hard exams'],
            correctIndex: 0,
            explanation: { vi: 'Vì thiếu tính kỷ luật / người đồng hành nhắc nhở ("no accountability").', en: 'Because there is no accountability.' },
          },
          {
            id: 'w174d3-q3',
            question: { vi: 'Giải pháp kết hợp được nêu ra là gì?', en: 'What combined solution is suggested?' },
            options: ['Only reading textbooks', 'Adding a weekly live check-in', 'Studying five hours a day'],
            correctIndex: 1,
            explanation: { vi: 'Thêm buổi gặp trực tiếp hằng tuần ("weekly live check-in").', en: 'Adding a weekly live check-in.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'w174-listening-review-work',
      title: { vi: 'Tổng ôn Nghe 3: Phỏng vấn STAR & Họp công việc', en: 'Listening Review 3: Interviews & Workplace Syncs' },
      subtitle: { vi: 'Bắt trọn số liệu thành tựu & action items', en: 'Verify workplace B1 comprehension' },
      goal: {
        vi: 'Nghe hiểu mượt mà đoạn trao đổi công việc có cả số liệu thành tựu lẫn bước hành động tiếp theo.',
        en: 'Understand workplace updates containing measurable metrics and next steps.',
      },
      intro: {
        vi: 'Bài nghe cuối của Phần 1 kết hợp ngôn ngữ phỏng vấn STAR và họp dự án—hãy chú ý các con số và người phụ trách.',
        en: 'This review blends STAR results and project syncs—track the numbers and owners.',
      },
      vocab: [
        { en: 'response time', ipa: '/rɪˈspɑːns taɪm/', vi: 'thời gian phản hồi', example: 'We cut average response time from four hours to one.', exampleVi: 'Chúng tôi giảm thời gian phản hồi trung bình từ 4 giờ xuống 1 giờ.' },
      ],
      patterns: [
        {
          en: 'By [action], we cut [metric] by [percent], and next we will [next step].',
          vi: 'Nhờ [hành động], chúng tôi giảm [chỉ số] được [phần trăm], và tiếp theo sẽ [bước kế].',
        },
      ],
      pronunciation: [
        {
          sound: 'average /ˈæv.ɚ.ɪdʒ/',
          ipa: '/ˈæv.ɚ.ɪdʒ/',
          tip: { vi: 'Đọc gọn 2 âm tiết trong nói nhanh: AV-rij.', en: 'Often reduced to 2 syllables: AV-rij.' },
          example: 'average · response time · metric',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Manager', text: 'How did the new support template perform this month?' },
        { speaker: 'B', speakerLabel: 'Staff', text: 'Really well! By grouping common questions, we cut average response time by forty percent.' },
        { speaker: 'A', speakerLabel: 'Manager', text: 'Impressive! Could you share that template with the Jakarta team by Friday?' },
        { speaker: 'B', speakerLabel: 'Staff', text: 'Sure—I will take the lead on onboarding them Thursday afternoon.' },
      ],
      missionSteps: [
        { vi: 'Nghe và hoàn thành bài trắc nghiệm 3 câu.', en: 'Listen and complete the 3-question quiz.' },
      ],
      voicePromptEn: 'By grouping common questions into a template, we cut average response time by forty percent.',
      voicePromptVi: 'Nhờ gom các câu hỏi thường gặp vào mẫu chuẩn, chúng tôi giảm 40% thời gian phản hồi trung bình.',
      nextDayTeaser: { vi: 'Ngày 5: Tổng ôn Nói liền mạch 1 phút không vấp!', en: 'Day 5: 1-minute continuous B1 speaking review!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w174d4-q1',
            question: { vi: 'Mẫu hỗ trợ mới giúp giảm thời gian phản hồi bao nhiêu?', en: 'How much did the new template cut response time?' },
            options: ['20%', '30%', '40%'],
            correctIndex: 2,
            explanation: { vi: 'Giảm thời gian phản hồi trung bình tới 40%.', en: 'By forty percent.' },
          },
          {
            id: 'w174d4-q2',
            question: { vi: 'Quản lý nhờ chia sẻ mẫu đó cho đội nào?', en: 'Which team should receive the template?' },
            options: ['The Tokyo team', 'The Jakarta team', 'The London team'],
            correctIndex: 1,
            explanation: { vi: 'Đội ở Jakarta ("the Jakarta team").', en: 'The Jakarta team.' },
          },
          {
            id: 'w174d4-q3',
            question: { vi: 'Nhân viên hẹn sẽ hướng dẫn đội kia vào lúc nào?', en: 'When will the staff member onboard them?' },
            options: ['Thursday afternoon', 'Friday morning', 'Next Monday'],
            correctIndex: 0,
            explanation: { vi: 'Vào chiều thứ Năm ("Thursday afternoon").', en: 'Thursday afternoon.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'w174-one-minute-fluency-bridge',
      title: { vi: 'Tổng ôn Nói: Nối ý 60 giây mạch lạc chuẩn B1', en: 'Speaking Review: 60-Second Coherent Answers' },
      subtitle: { vi: 'Kết hợp Kể chuyện + Quan điểm + Kết luận', en: 'Speak smoothly for a full minute' },
      goal: {
        vi: 'Giữ nhịp nói liên tục 4–5 câu có từ nối chuyển ý rõ ràng mà không bị ngắt quãng giữa chừng.',
        en: 'Sustain a 4–5 sentence B1 response using smooth linking words.',
      },
      intro: {
        vi: 'Bí quyết nói 60 giây không bị "bí" là luôn bám khung 3 phần: Mở ý → Giải thích/Ví dụ → Chốt lại.',
        en: 'To speak for 60 seconds without freezing, follow 3 steps: Opening → Reason/Example → Wrap-up.',
      },
      vocab: [
        { en: 'in the long run', ipa: '/ɪn ðə lɔːŋ rʌn/', vi: 'về lâu dài', example: 'Daily twenty-minute practice pays off in the long run.', exampleVi: 'Luyện 20 phút mỗi ngày sẽ có kết quả tốt về lâu dài.' },
      ],
      patterns: [
        {
          en: 'From my experience, [point]. For instance, [example]. In the long run, [conclusion].',
          vi: 'Theo kinh nghiệm của tôi, [ý chính]. Ví dụ, [ví dụ]. Về lâu dài, [kết luận].',
        },
      ],
      pronunciation: [
        {
          sound: 'experience /ɪkˈspɪr.i.əns/',
          ipa: '/ɪkˈspɪr.i.əns/',
          tip: { vi: 'Nhấn âm hai: ik-SPIR-i-əns.', en: 'Stress the second syllable: ik-SPEER-ee-uhns.' },
          example: 'experience · in the long run · smoothly',
        },
      ],
      audioLines: [
        'From my experience, building a small daily habit works much better than studying only on weekends.',
        'For instance, listening to a ten-minute podcast every morning kept my ear sharp all year.',
        'Even on busy days, doing just five minutes keeps the momentum alive.',
        'In the long run, consistency always beats intensity.',
      ],
      missionSteps: [
        { vi: 'Đọc theo 4 câu mẫu và thử tự nói 4 câu về thói quen học tiếng Anh của bạn.', en: 'Shadow the 4 lines and speak 4 lines about your own learning habit.' },
      ],
      voicePromptEn: 'From my experience, short daily practice works better than weekend cramming. In the long run, consistency beats intensity.',
      voicePromptVi: 'Theo kinh nghiệm của tôi, luyện ngắn mỗi ngày hiệu quả hơn học dồn cuối tuần. Về lâu dài, sự đều đặn thắng cường độ.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill tổng ôn phản xạ nhanh Phần 1!', en: 'Day 6: Part 1 Mixed Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'w174-review-part1-speed-drill',
      title: { vi: 'Speed Drill Tổng ôn Phần 1: Đời sống, Du lịch & Ý kiến', en: 'Speed Drill Review Part 1: Mixed Prompts' },
      subtitle: { vi: '5 câu hỏi tổng hợp phản xạ nhanh', en: 'Switch smoothly across everyday B1 topics' },
      goal: {
        vi: 'Chuyển đổi linh hoạt giữa 5 chủ đề: thói quen, sự cố du lịch, tranh luận, tóm tắt và xác nhận thông tin.',
        en: 'Switch effortlessly across routines, travel issues, polite debates, summaries, and clarifications.',
      },
      intro: {
        vi: 'Bài kiểm tra phản xạ tổng hợp đầu tiên! Hãy trả lời ngay khi thấy câu hỏi.',
        en: 'Your first mixed B1 reflex drill! Respond as soon as each prompt appears.',
      },
      vocab: [
        { en: 'flexible', ipa: '/ˈflek.sə.bəl/', vi: 'linh hoạt', example: 'Staying flexible helps during unexpected travel changes.', exampleVi: 'Giữ sự linh hoạt giúp ích khi lịch đi lại thay đổi bất ngờ.' },
      ],
      patterns: [
        {
          en: 'I see your point; however, in the long run [view].',
          vi: 'Tôi hiểu ý bạn; tuy nhiên, về lâu dài [quan điểm].',
        },
      ],
      pronunciation: [
        {
          sound: 'flexible /ˈflek.sə.bəl/',
          ipa: '/ˈflek.sə.bəl/',
          tip: { vi: 'Nhấn âm đầu: FLEK-sə-bəl.', en: 'Stress the first syllable: FLEK-suh-buhl.' },
          example: 'flexible · smoothly · consistent',
        },
      ],
      audioLines: [
        'Despite the delay, I rebooked smoothly.',
        'In the long run, daily practice builds real confidence.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành cả 5 câu Speed Drill tổng ôn Phần 1.', en: 'Complete all 5 mixed Part 1 Speed Drill prompts.' },
      ],
      voicePromptEn: 'I see your point about long study sessions; however, in the long run, twenty minutes a day is easier to keep up.',
      voicePromptVi: 'Tôi hiểu ý bạn về việc học phiên dài; tuy nhiên, về lâu dài, 20 phút mỗi ngày dễ duy trì hơn.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai tổng hợp Đời sống & Công tác Phần 1!', en: 'Day 7: Mixed Travel & Lifestyle Role-Play!' },
      speedDrill: [
        {
          id: 'w174-sd1',
          questionEn: 'Describe how you handled an unexpected travel delay recently.',
          questionVi: 'Kể cách bạn xử lý một lần trễ chuyến đi gần đây.',
          responseSeconds: 6,
          modelAnswerEn: 'My first flight was delayed, so I asked the agent to rebook me and messaged my hotel right away.',
          hintVi: 'Dùng "delayed", "rebook" và kết quả.',
        },
        {
          id: 'w174-sd2',
          questionEn: 'Respond politely to someone who says online courses never work.',
          questionVi: 'Phản biện lịch sự khi có người bảo học online chẳng bao giờ hiệu quả.',
          responseSeconds: 6,
          modelAnswerEn: 'I see your point about staying motivated; having said that, adding a weekly check-in makes online courses work well.',
          hintVi: 'Dùng "I see your point" + "Having said that".',
        },
        {
          id: 'w174-sd3',
          questionEn: 'Ask a hotel receptionist for a late checkout and luggage storage.',
          questionVi: 'Hỏi lễ tân khách sạn xin trả phòng muộn và gửi hành lý.',
          responseSeconds: 6,
          modelAnswerEn: 'My flight is at six p.m.—could I request a complimentary late checkout or leave my bag here?',
          hintVi: 'Dùng "late checkout" và "complimentary".',
        },
        {
          id: 'w174-sd4',
          questionEn: 'Summarize in one sentence why daily 15-minute practice works.',
          questionVi: 'Tóm tắt trong 1 câu vì sao luyện 15 phút mỗi ngày lại hiệu quả.',
          responseSeconds: 5,
          modelAnswerEn: 'Put simply, short daily practice builds momentum and pays off in the long run.',
          hintVi: 'Dùng "Put simply" và "in the long run".',
        },
        {
          id: 'w174-sd5',
          questionEn: 'Clarify a fast speaker’s instruction about meeting at 2:15 in Room 305.',
          questionVi: 'Xác nhận lại chỉ dẫn nhanh về cuộc họp lúc 2:15 ở Phòng 305.',
          responseSeconds: 5,
          modelAnswerEn: 'Just to confirm, did you say we are meeting at two-fifteen in Room 305?',
          hintVi: 'Dùng "Just to confirm, did you say...?".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'w174-review-part1-roleplay',
      title: { vi: 'Nhập vai Tổng ôn 1: Trò chuyện cùng bạn quốc tế Alex', en: 'Role-Play Review 1: Catching Up with Alex' },
      subtitle: { vi: '8 lượt hội thoại tổng hợp chuyến đi, thói quen & quan điểm', en: '8-turn mixed B1 conversation with Alex' },
      goal: {
        vi: 'Duy trì cuộc trò chuyện tự nhiên 8 lượt kết hợp kể chuyện chuyến đi, tóm tắt một bài viết và nêu quan điểm lịch sự.',
        en: 'Hold an 8-turn B1 conversation covering a trip hiccup, an article takeaway, and a polite opinion.',
      },
      intro: {
        vi: 'Bạn gặp lại người bạn quốc tế Alex ở quán cà phê sau chuyến công tác. Hãy kể chuyện chuyến đi, chia sẻ một ý hay vừa đọc và trao đổi quan điểm thật tự nhiên!',
        en: 'You are catching up with your international friend Alex at a café after a business trip. Share your trip story, an article takeaway, and your opinion!',
      },
      vocab: [
        { en: 'catch up', ipa: '/kætʃ ʌp/', vi: 'hàn huyên, cập nhật tình hình', example: 'It is great to finally catch up over coffee.', exampleVi: 'Thật tuyệt khi cuối cùng cũng được ngồi hàn huyên bên ly cà phê.' },
      ],
      patterns: [
        {
          en: 'Actually, I just read an article about [topic]—put simply, [takeaway].',
          vi: 'À, mình vừa đọc một bài báo về [chủ đề]—nói đơn giản thì [ý chính].',
        },
      ],
      pronunciation: [
        {
          sound: 'catch up /kætʃ ʌp/',
          ipa: '/kætʃ ʌp/',
          tip: { vi: 'Nối /tʃ/ sang "up": kæ-CHUP.', en: 'Link /tʃ/ into "up": ka-CHUP.' },
          example: 'catch up · smoothly · in the long run',
        },
      ],
      audioLines: [
        'Despite a small flight delay, the trip went smoothly overall.',
        'Put simply, short daily breaks boost focus much more than working nonstop.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt trò chuyện tổng hợp với Alex và tự đánh giá.', en: 'Complete the 8-turn review chat with Alex and self-rate.' },
      ],
      voicePromptEn: 'It is great to catch up! Despite a small flight delay, my trip went smoothly and the workshop finished early.',
      voicePromptVi: 'Rất vui được gặp lại! Dù chuyến bay trễ một chút, chuyến đi của mình vẫn suôn sẻ và hội thảo kết thúc sớm.',
      nextDayTeaser: { vi: 'Tuần 175: Tổng ôn Nghe–Nói 90 tuần B1 · Phần 2 (Công việc & Học thuật)!', en: 'Week 175: Full B1 Review Part 2 (Work & Academic)!' },
      rolePlay: {
        scenario: { vi: 'Ngồi cà phê hàn huyên với bạn quốc tế Alex sau chuyến công tác vừa qua.', en: 'Coffee catch-up with international friend Alex after a recent business trip.' },
        partnerName: 'Alex',
        learnerRole: 'Bạn thân (Close Friend)',
        lines: [
          { speaker: 'partner', en: 'Hey! Good to finally catch up! How was your business trip last week?', vi: 'Chào bạn! Vui quá cuối cùng cũng gặp nhau! Chuyến công tác tuần trước thế nào?' },
          { speaker: 'learner', en: 'Great to see you! Overall it went smoothly, even though my morning flight had an unexpected delay.', vi: 'Vui được gặp bạn! Nhìn chung mọi thứ suôn sẻ, dù chuyến bay sáng của mình bị trễ ngoài dự kiến.', hint: { vi: 'Dùng "smoothly" và "unexpected delay".', en: 'Use "smoothly" and "unexpected delay".' } },
          { speaker: 'partner', en: 'Oh no! How did you handle it without missing your afternoon session?', vi: 'Ôi! Bạn xoay xở thế nào để không lỡ buổi chiều?' },
          { speaker: 'learner', en: 'I rebooked right away, emailed my manager a backup plan, and asked the hotel for a complimentary late checkout on the last day.', vi: 'Mình đổi vé ngay, gửi email phương án dự phòng cho sếp và xin khách sạn trả phòng muộn miễn phí vào ngày cuối.', hint: { vi: 'Kể gọn 2–3 hành động đã làm.', en: 'Summarize 2–3 concrete actions.' } },
          { speaker: 'partner', en: 'Smart move! By the way, are you still doing that twenty-minute morning study routine?', vi: 'Xử lý khéo đấy! À, bạn vẫn giữ thói quen học 20 phút mỗi sáng chứ?' },
          { speaker: 'learner', en: 'Yes! I actually read an article about micro-habits—put simply, twenty consistent minutes a day beats cramming on weekends.', vi: 'Vẫn chứ! Mình mới đọc bài báo về thói quen nhỏ—nói đơn giản, 20 phút đều đặn mỗi ngày hiệu quả hơn học dồn cuối tuần.', hint: { vi: 'Dùng "put simply" để tóm ý.', en: 'Use "put simply" to summarize.' } },
          { speaker: 'partner', en: 'True, though I still feel like weekend sessions let you go deeper.', vi: 'Đúng, nhưng mình vẫn thấy học cuối tuần giúp đi sâu hơn.' },
          { speaker: 'learner', en: 'I see your point; having said that, in the long run, daily consistency is much easier to maintain.', vi: 'Mình hiểu ý bạn; tuy nhiên, về lâu dài, duy trì đều đặn mỗi ngày dễ giữ nhịp hơn nhiều.', hint: { vi: 'Dùng "I see your point; having said that..." và "in the long run".', en: 'Use polite disagreement + "in the long run".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w174-c1', label: { vi: 'Kết hợp tự nhiên kể chuyện & nêu quan điểm', en: 'Blended storytelling and opinions' }, description: { vi: 'Chuyển mượt từ kể sự cố chuyến đi sang tóm tắt và tranh luận nhẹ.', en: 'Transitioned smoothly across topics.' }, maxPoints: 5 },
        { id: 'w174-c2', label: { vi: 'Dùng đúng từ nối & cụm B1 đã ôn', en: 'Used reviewed B1 connectors' }, description: { vi: 'Dùng chuẩn smoothly, put simply, having said that, in the long run.', en: 'Applied review vocabulary naturally.' }, maxPoints: 5 },
        { id: 'w174-c3', label: { vi: 'Phát âm rõ & ngữ điệu trò chuyện tự nhiên', en: 'Clear pronunciation and natural tone' }, description: { vi: 'Ngắt nghỉ hợp lý, tự tin.', en: 'Natural rhythm and confidence.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_175 = buildWeekLessons({
  weekNumber: 175,
  level: 'Level A2→B1',
  weekTitleVi: 'Tổng ôn Nghe–Nói 90 tuần B1 · Phần 2',
  weekTitleEn: 'Full B1 Listening & Speaking Review Part 2',
  days: [
    {
      dayNumber: 1,
      slug: 'w175-review-career-and-meetings',
      title: { vi: 'Tổng ôn 2: Phỏng vấn STAR, Họp dự án & Lập luận B1', en: 'Review 2: STAR Interviews, Meetings & Arguments' },
      subtitle: { vi: 'Kết nối kỹ năng công việc chuẩn bị tốt nghiệp B1', en: 'Polish workplace and structured B1 speaking' },
      goal: {
        vi: 'Hệ thống lại toàn bộ kỹ năng B1 chuyên sâu: kể thành tựu STAR, báo cáo họp dự án và lập luận 150 từ.',
        en: 'Consolidate STAR storytelling, project sync updates, and structured opinion delivery.',
      },
      intro: {
        vi: 'Tuần 175 là bước chạy đà cuối cùng trước bài Kiểm tra tốt nghiệp Tuần 176. Hôm nay bạn ôn lại bộ khung nói mạch lạc cho môi trường làm việc quốc tế.',
        en: 'Week 175 is your final warm-up before Week 176 Graduation. Today we polish structured speaking for global workplaces.',
      },
      vocab: [
        { en: 'structured', ipa: '/ˈstrʌk.tʃɚd/', vi: 'có cấu trúc, mạch lạc', example: 'A structured answer makes you sound calm and prepared.', exampleVi: 'Câu trả lời có cấu trúc giúp bạn nghe bình tĩnh và chuẩn bị kỹ.' },
        { en: 'impact', ipa: '/ˈɪm.pækt/', vi: 'tác động, ảnh hưởng', example: 'Always highlight the measurable impact of your work.', exampleVi: 'Luôn nhấn mạnh tác động đo lường được từ công việc của bạn.' },
        { en: 'collaborative', ipa: '/kəˈlæb.ɚ.ə.tɪv/', vi: 'mang tính hợp tác', example: 'We keep a collaborative tone even during tough meetings.', exampleVi: 'Chúng tôi giữ giọng điệu hợp tác ngay cả trong cuộc họp khó.' },
      ],
      patterns: [
        {
          en: 'To give a structured example, [S+T], so I [A], which had [impact].',
          vi: 'Để đưa một ví dụ mạch lạc, [S+T], nên tôi đã [A], tạo ra [tác động].',
        },
      ],
      pronunciation: [
        {
          sound: 'structured /ˈstrʌk.tʃɚd/',
          ipa: '/ˈstrʌk.tʃɚd/',
          tip: { vi: 'Âm giữa /tʃ/ và âm cuối /d/: STRUK-chərd.', en: 'Middle /tʃ/ and final /d/: STRUK-cherd.' },
          example: 'structured · impact · collaborative',
        },
      ],
      audioLines: [
        'In my previous role, our client onboarding took five days.',
        'I streamlined the welcome guide and automated two reminder emails.',
        'That cut onboarding time to two days and boosted client satisfaction scores.',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu mẫu và tập kể lại một thành tựu công việc có cấu trúc STAR.', en: 'Listen to the 3 lines and practice one structured STAR achievement.' },
      ],
      voicePromptEn: 'I streamlined our client welcome guide and automated two emails, which cut onboarding time from five days to two.',
      voicePromptVi: 'Tôi đã tinh gọn tài liệu chào mừng khách hàng và tự động hóa hai email, giúp giảm thời gian hội nhập từ 5 ngày xuống 2 ngày.',
      nextDayTeaser: { vi: 'Ngày 2: Tổng ôn Nghe — Phỏng vấn hành vi tốc độ tự nhiên!', en: 'Day 2: Listening Review — Behavioral Interview!' },
    },
    {
      dayNumber: 2,
      slug: 'w175-listening-review-star',
      title: { vi: 'Tổng ôn Nghe: Phỏng vấn STAR & Số liệu tác động', en: 'Listening Review: STAR Answers & Impact Metrics' },
      subtitle: { vi: 'Bắt trọn S-T-A-R và con số kết quả', en: 'Track Situation, Action, and Result cleanly' },
      goal: {
        vi: 'Nghe một câu trả lời phỏng vấn hoàn chỉnh và xác định đúng vấn đề, hành động và kết quả số liệu.',
        en: 'Identify the problem, action, and measurable result in a full B1 interview answer.',
      },
      intro: {
        vi: 'Hãy nghe ứng viên trả lời câu hỏi về việc cải thiện quy trình làm việc nhóm và chọn 3 đáp án chính xác.',
        en: 'Listen to a candidate describe improving a team workflow and answer 3 questions.',
      },
      vocab: [
        { en: 'efficiency', ipa: '/ɪˈfɪʃ.ən.si/', vi: 'hiệu suất', example: 'The checklist improved team efficiency right away.', exampleVi: 'Danh sách kiểm tra giúp cải thiện hiệu suất nhóm ngay lập tức.' },
        { en: 'error rate', ipa: '/ˈer.ɚ reɪt/', vi: 'tỷ lệ sai sót', example: 'Our error rate dropped from ten percent to under two.', exampleVi: 'Tỷ lệ sai sót giảm từ 10% xuống dưới 2%.' },
      ],
      patterns: [
        {
          en: 'By introducing [solution], we reduced [error rate] from [A] to [B].',
          vi: 'Nhờ áp dụng [giải pháp], chúng tôi giảm [tỷ lệ lỗi] từ [A] xuống [B].',
        },
      ],
      pronunciation: [
        {
          sound: 'error rate /ˈer.ɚ reɪt/',
          ipa: '/ˈer.ɚ reɪt/',
          tip: { vi: 'Đọc rõ "error": ER-ər.', en: 'Pronounce "error" clearly: ER-er.' },
          example: 'error rate · efficiency · checklist',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Interviewer', text: 'Tell me about a process you improved in your last job.' },
        { speaker: 'B', speakerLabel: 'Candidate', text: 'Our weekly invoice check had a ten percent error rate because three people edited the same file.' },
        { speaker: 'B', speakerLabel: 'Candidate', text: 'I set up a shared template with locked formulas and assigned one final reviewer each Friday.' },
        { speaker: 'B', speakerLabel: 'Candidate', text: 'Within a month, our error rate dropped to under two percent and saved four hours a week.' },
      ],
      missionSteps: [
        { vi: 'Nghe đoạn phỏng vấn và trả lời 3 câu quiz.', en: 'Listen to the interview clip and complete the 3-question quiz.' },
      ],
      voicePromptEn: 'By locking the template formulas and assigning one reviewer, our error rate dropped from ten percent to under two.',
      voicePromptVi: 'Nhờ khóa công thức mẫu và phân một người rà soát, tỷ lệ lỗi giảm từ 10% xuống dưới 2%.',
      nextDayTeaser: { vi: 'Ngày 3: Tổng ôn Nghe — Họp dự án & Quyết định phương án!', en: 'Day 3: Listening Review — Project Decisions!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w175d2-q1',
            question: { vi: 'Nguyên nhân gây lỗi ban đầu ở bảng hóa đơn là gì?', en: 'What caused the original invoice errors?' },
            options: ['Slow computers', 'Three people editing the same file', 'Missing client emails'],
            correctIndex: 1,
            explanation: { vi: 'Ba người cùng chỉnh một tệp gây ra tỷ lệ lỗi 10%.', en: 'Three people edited the same file.' },
          },
          {
            id: 'w175d2-q2',
            question: { vi: 'Ứng viên đã làm gì để sửa lỗi?', en: 'What did the candidate do to fix it?' },
            options: ['Hired a new accountant', 'Locked formulas and assigned one Friday reviewer', 'Stopped using spreadsheets'],
            correctIndex: 1,
            explanation: { vi: 'Khóa công thức trên mẫu chung và phân một người rà soát mỗi thứ Sáu.', en: 'Set up locked formulas and assigned one final reviewer.' },
          },
          {
            id: 'w175d2-q3',
            question: { vi: 'Kết quả đạt được sau một tháng là gì?', en: 'What was the result within a month?' },
            options: ['Error rate dropped under 2% and saved 4 hours/week', 'Sales doubled', 'Zero meetings needed'],
            correctIndex: 0,
            explanation: { vi: 'Tỷ lệ lỗi giảm dưới 2% và tiết kiệm 4 giờ mỗi tuần.', en: 'Error rate dropped under 2% and saved 4 hours a week.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'w175-listening-review-meeting',
      title: { vi: 'Tổng ôn Nghe: Họp dự án & Chốt Action Items', en: 'Listening Review: Project Sync & Action Items' },
      subtitle: { vi: 'Bắt trọn vướng mắc, giải pháp & hạn chót', en: 'Follow rapid workplace decision-making' },
      goal: {
        vi: 'Nghe một đoạn họp nhóm 4 câu và nắm chính xác giải pháp thay thế cùng người phụ trách.',
        en: 'Capture the chosen workaround, owner, and deadline from a project sync.',
      },
      intro: {
        vi: 'Bài nghe này mô phỏng phần thảo luận chốt phương án trước giờ ra mắt—hãy nghe thật kỹ xem ai làm gì và khi nào xong.',
        en: 'This clip simulates a pre-launch decision call—track who owns what and by when.',
      },
      vocab: [
        { en: 'fallback', ipa: '/ˈfɔːl.bæk/', vi: 'phương án dự phòng', example: 'Let us keep the static page ready as a fallback.', exampleVi: 'Hãy chuẩn bị sẵn trang tĩnh làm phương án dự phòng.' },
      ],
      patterns: [
        {
          en: 'Let’s keep [option A] as a fallback while [Name] finishes [task] by [time].',
          vi: 'Hãy giữ [phương án A] làm dự phòng trong khi [Tên] hoàn tất [việc] trước [giờ].',
        },
      ],
      pronunciation: [
        {
          sound: 'fallback /ˈfɔːl.bæk/',
          ipa: '/ˈfɔːl.bæk/',
          tip: { vi: 'Nhấn âm đầu: FALL-bæk.', en: 'Stress the first syllable: FALL-back.' },
          example: 'fallback · workaround · EOD',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Lead', text: 'The video banner is still loading slowly on mobile. Do we delay?' },
        { speaker: 'B', speakerLabel: 'Designer', text: 'No need—let us use a crisp static image as a fallback for Tuesday, and I will optimize the video by Thursday noon.' },
        { speaker: 'A', speakerLabel: 'Lead', text: 'Perfect. I will update the launch checklist and share it with marketing by EOD.' },
      ],
      missionSteps: [
        { vi: 'Nghe cuộc họp và hoàn thành bài trắc nghiệm 3 câu.', en: 'Listen and complete the 3-question quiz.' },
      ],
      voicePromptEn: 'Let us use a crisp static image as a fallback for Tuesday while I optimize the video by Thursday noon.',
      voicePromptVi: 'Hãy dùng ảnh tĩnh sắc nét làm phương án dự phòng cho thứ Ba trong khi tôi tối ưu video trước trưa thứ Năm.',
      nextDayTeaser: { vi: 'Ngày 4: Tổng ôn Nghe — Tóm tắt bài báo & Ý kiến 150 từ!', en: 'Day 4: Listening Review — Article Summaries & Opinions!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w175d3-q1',
            question: { vi: 'Vấn đề kỹ thuật đang gặp phải là gì?', en: 'What technical issue are they facing?' },
            options: ['Broken checkout button', 'Video banner loading slowly on mobile', 'Missing logo'],
            correctIndex: 1,
            explanation: { vi: 'Banner video tải chậm trên điện thoại.', en: 'The video banner is loading slowly on mobile.' },
          },
          {
            id: 'w175d3-q2',
            question: { vi: 'Phương án dự phòng cho thứ Ba là gì?', en: 'What is the fallback for Tuesday?' },
            options: ['Delay the launch', 'Use a static image', 'Remove the homepage'],
            correctIndex: 1,
            explanation: { vi: 'Dùng ảnh tĩnh sắc nét làm phương án dự phòng.', en: 'Use a crisp static image as a fallback.' },
          },
          {
            id: 'w175d3-q3',
            question: { vi: 'Nhà thiết kế hẹn tối ưu xong video khi nào?', en: 'When will the designer finish optimizing the video?' },
            options: ['By Tuesday morning', 'By Thursday noon', 'By EOD today'],
            correctIndex: 1,
            explanation: { vi: 'Trước 12 giờ trưa thứ Năm ("by Thursday noon").', en: 'By Thursday noon.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'w175-listening-review-summary',
      title: { vi: 'Tổng ôn Nghe: Tóm tắt bài báo & Lập luận cân bằng', en: 'Listening Review: Article Briefs & Balanced Views' },
      subtitle: { vi: 'Fact vs. Opinion & Kết luận súc tích', en: 'Verify critical listening at B1 level' },
      goal: {
        vi: 'Nghe một đoạn tóm tắt bài báo ngắn và phân biệt chính xác số liệu với nhận định cá nhân.',
        en: 'Distinguish study data from personal opinions in a spoken article summary.',
      },
      intro: {
        vi: 'Hãy nghe bản tin ngắn về xu hướng đi làm bằng tàu điện và trả lời 3 câu hỏi kiểm tra.',
        en: 'Listen to a short brief on commuter rail trends and answer 3 questions.',
      },
      vocab: [
        { en: 'ridership', ipa: '/ˈraɪ.dɚ.ʃɪp/', vi: 'lượng hành khách sử dụng', example: 'Metro ridership grew by eighteen percent this year.', exampleVi: 'Lượng hành khách đi tàu điện tăng 18% trong năm nay.' },
      ],
      patterns: [
        {
          en: 'According to the report, [fact], though the writer notes [caveat].',
          vi: 'Theo báo cáo, [sự thật], mặc dù tác giả lưu ý rằng [lưu ý].',
        },
      ],
      pronunciation: [
        {
          sound: 'ridership /ˈraɪ.dɚ.ʃɪp/',
          ipa: '/ˈraɪ.dɚ.ʃɪp/',
          tip: { vi: 'Nhấn âm đầu: RAI-dər-ship.', en: 'Stress the first syllable: RYE-der-ship.' },
          example: 'ridership · according to · overall',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Host', text: 'What is the main takeaway from today’s transit article?' },
        { speaker: 'B', speakerLabel: 'Analyst', text: 'According to city data, metro ridership jumped eighteen percent after contactless tap-to-pay launched.' },
        { speaker: 'B', speakerLabel: 'Analyst', text: 'However, the author argues that suburban feeder buses still need more frequent schedules.' },
      ],
      missionSteps: [
        { vi: 'Nghe và hoàn thành bài trắc nghiệm 3 câu.', en: 'Listen and complete the 3-question quiz.' },
      ],
      voicePromptEn: 'According to city data, metro ridership jumped eighteen percent after contactless payment launched.',
      voicePromptVi: 'Theo số liệu thành phố, lượng khách đi tàu điện tăng 18% sau khi triển khai thanh toán một chạm.',
      nextDayTeaser: { vi: 'Ngày 5: Nói hoàn chỉnh bài thuyết trình ngắn 60 giây!', en: 'Day 5: Delivering a polished 60-second mini-talk!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w175d4-q1',
            question: { vi: 'Lượng khách đi tàu điện tăng bao nhiêu phần trăm?', en: 'By how much did metro ridership jump?' },
            options: ['8%', '18%', '28%'],
            correctIndex: 1,
            explanation: { vi: 'Tăng 18% ("eighteen percent").', en: 'Eighteen percent.' },
          },
          {
            id: 'w175d4-q2',
            question: { vi: 'Điều gì thúc đẩy lượng khách tăng?', en: 'What triggered the ridership jump?' },
            options: ['Contactless tap-to-pay', 'Free coffee', 'New seats'],
            correctIndex: 0,
            explanation: { vi: 'Sau khi ra mắt thanh toán không tiếp xúc một chạm.', en: 'After contactless tap-to-pay launched.' },
          },
          {
            id: 'w175d4-q3',
            question: { vi: 'Tác giả cho rằng điểm nào vẫn cần cải thiện?', en: 'What does the author argue still needs improvement?' },
            options: ['Ticket prices', 'Suburban feeder bus schedules', 'Station lighting'],
            correctIndex: 1,
            explanation: { vi: 'Các tuyến xe buýt kết nối ngoại ô cần tần suất dày hơn.', en: 'Suburban feeder buses need more frequent schedules.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'w175-mini-presentation-60s',
      title: { vi: 'Tổng ôn Nói: Bài nói 60 giây chuẩn cấu trúc B1', en: 'Speaking Review: 60-Second Structured Mini-Talk' },
      subtitle: { vi: 'Mở ý – 2 luận điểm – Nhượng bộ – Kết luận', en: 'Deliver a persuasive B1 opinion speech aloud' },
      goal: {
        vi: 'Trình bày một quan điểm hoàn chỉnh trong 60 giây với cấu trúc tương đương đoạn văn 150 từ.',
        en: 'Deliver a 60-second spoken opinion matching the depth of a 150-word paragraph.',
      },
      intro: {
        vi: 'Nói và viết ở trình độ B1 dùng chung một bộ khung tư duy. Hãy nghe bài nói mẫu 5 câu và luyện đọc thật truyền cảm!',
        en: 'B1 speaking and writing share the same logical skeleton. Shadow this 5-sentence mini-talk with clear emphasis!',
      },
      vocab: [
        { en: 'equal opportunity', ipa: '/ˈiː.kwəl ˌɑːp.ɚˈtuː.nə.ti/', vi: 'cơ hội bình đẳng', example: 'Public parks offer equal opportunity for everyone to exercise.', exampleVi: 'Công viên công cộng mang lại cơ hội tập thể dục bình đẳng cho mọi người.' },
      ],
      patterns: [
        {
          en: 'In my opinion, [view]. First, [reason 1]. Furthermore, [reason 2]. Even though [concession], ultimately [conclusion].',
          vi: 'Theo tôi, [quan điểm]. Thứ nhất, [lý do 1]. Hơn nữa, [lý do 2]. Dù [nhượng bộ], xét cho cùng [kết luận].',
        },
      ],
      pronunciation: [
        {
          sound: 'opportunity /ˌɑːp.ɚˈtuː.nə.ti/',
          ipa: '/ˌɑːp.ɚˈtuː.nə.ti/',
          tip: { vi: 'Nhấn âm ba: op-ər-TOO-nə-ti.', en: 'Stress the third syllable: op-er-TOO-nuh-tee.' },
          example: 'opportunity · furthermore · ultimately',
        },
      ],
      audioLines: [
        'In my opinion, cities should invest in safer bike lanes for two main reasons.',
        'First of all, dedicated lanes protect riders and reduce morning traffic jams.',
        'Furthermore, cycling gives commuters an affordable and healthy way to travel.',
        'Even though building lanes takes road space, fewer cars benefit everyone.',
        'Ultimately, bike-friendly cities are cleaner, quieter, and more enjoyable to live in.',
      ],
      missionSteps: [
        { vi: 'Đọc theo 5 câu mẫu và tự thu âm một bài nói 60 giây tương tự.', en: 'Shadow the 5 lines and record your own 60-second mini-talk.' },
      ],
      voicePromptEn: 'In my opinion, cities should invest in bike lanes because they cut traffic and keep commuting affordable.',
      voicePromptVi: 'Theo tôi, thành phố nên đầu tư làn xe đạp vì giúp giảm kẹt xe và giữ chi phí đi lại hợp lý.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill Tổng ôn Phần 2 (Công việc & Học thuật)!', en: 'Day 6: Part 2 Mixed Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'w175-review-part2-speed-drill',
      title: { vi: 'Speed Drill Tổng ôn Phần 2: Phỏng vấn, Họp & Lập luận', en: 'Speed Drill Review Part 2: Work & Arguments' },
      subtitle: { vi: '5 câu hỏi phản xạ tổng hợp chặng cuối', en: 'Final reflex warm-up before graduation' },
      goal: {
        vi: 'Phản xạ dứt khoát các tình huống phỏng vấn STAR, họp dự án và nêu quan điểm B1 trong 6 giây.',
        en: 'Handle STAR, meeting, and opinion prompts within 6 seconds.',
      },
      intro: {
        vi: 'Đây là vòng chạy nước rút trước Tuần 176! Hãy trả lời rõ ràng, tự tin và có cấu trúc.',
        en: 'Your final sprint before Week 176 Graduation! Speak clearly, concisely, and with structure.',
      },
      vocab: [
        { en: 'confident', ipa: '/ˈkɑːn.fə.dənt/', vi: 'tự tin', example: 'Preparation makes you sound calm and confident.', exampleVi: 'Sự chuẩn bị giúp bạn nghe bình tĩnh và tự tin.' },
      ],
      patterns: [
        {
          en: 'As a result, [measurable outcome] and [next step].',
          vi: 'Kết quả là [thành quả đo lường được] và [bước tiếp theo].',
        },
      ],
      pronunciation: [
        {
          sound: 'confident /ˈkɑːn.fə.dənt/',
          ipa: '/ˈkɑːn.fə.dənt/',
          tip: { vi: 'Nhấn âm đầu: KON-fə-dənt.', en: 'Stress the first syllable: KON-fuh-duhnt.' },
          example: 'confident · structured · measurable',
        },
      ],
      audioLines: [
        'We cut errors from ten percent to under two percent.',
        'I will take the lead on sending the summary by EOD.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill Tổng ôn Phần 2.', en: 'Complete all 5 Part 2 review Speed Drill prompts.' },
      ],
      voicePromptEn: 'I took ownership of the error, fixed it within ten minutes, and built a checklist to prevent it again.',
      voicePromptVi: 'Tôi đã nhận trách nhiệm về lỗi đó, sửa trong 10 phút và tạo danh sách kiểm tra để tránh lặp lại.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai tổng hợp Họp dự án & Phỏng vấn Phần 2!', en: 'Day 7: Workplace & Project Review Role-Play!' },
      speedDrill: [
        {
          id: 'w175-sd1',
          questionEn: 'Give a quick STAR result for improving a team process.',
          questionVi: 'Nêu nhanh kết quả STAR khi bạn cải thiện một quy trình nhóm.',
          responseSeconds: 6,
          modelAnswerEn: 'I created a shared template with locked formulas, which cut errors from ten percent to under two.',
          hintVi: 'Nêu hành động + con số kết quả.',
        },
        {
          id: 'w175-sd2',
          questionEn: 'Propose a fallback when a video banner loads too slowly before launch.',
          questionVi: 'Đề xuất phương án dự phòng khi banner video tải quá chậm trước giờ ra mắt.',
          responseSeconds: 6,
          modelAnswerEn: 'Let us use a crisp static image as a fallback for Tuesday and optimize the video by Thursday.',
          hintVi: 'Dùng "fallback" và nêu mốc thời gian.',
        },
        {
          id: 'w175-sd3',
          questionEn: 'Give a topic sentence and one reason for why cities need bike lanes.',
          questionVi: 'Nêu câu chủ đề và 1 lý do vì sao thành phố cần làn đường xe đạp.',
          responseSeconds: 6,
          modelAnswerEn: 'In my opinion, cities need safer bike lanes because they protect riders and reduce morning traffic.',
          hintVi: 'Dùng "In my opinion... because...".',
        },
        {
          id: 'w175-sd4',
          questionEn: 'Summarize a report showing metro ridership rose 18% after tap-to-pay launched.',
          questionVi: 'Tóm tắt báo cáo cho thấy lượng khách tàu điện tăng 18% sau khi có thanh toán một chạm.',
          responseSeconds: 6,
          modelAnswerEn: 'According to the report, metro ridership rose eighteen percent after contactless payment launched.',
          hintVi: 'Dùng "According to the report...".',
        },
        {
          id: 'w175-sd5',
          questionEn: 'Close a team meeting by volunteering to send the action items by EOD.',
          questionVi: 'Kết thúc cuộc họp nhóm bằng cách nhận gửi action items trước cuối ngày.',
          responseSeconds: 5,
          modelAnswerEn: 'Before we wrap up, I will take the lead on posting our action items in the channel by EOD.',
          hintVi: 'Dùng "wrap up", "take the lead", "by EOD".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'w175-review-part2-roleplay',
      title: { vi: 'Nhập vai Tổng ôn 2: Trao đổi công việc với Quản lý Daniel', en: 'Role-Play Review 2: Performance & Project Check-In' },
      subtitle: { vi: '8 lượt tổng hợp STAR, tiến độ dự án & đề xuất giải pháp', en: '8-turn workplace review with Manager Daniel' },
      goal: {
        vi: 'Thể hiện phong thái chuyên nghiệp chuẩn B1 trong buổi trao đổi 1-1 với quản lý: báo thành tựu STAR, xử lý vướng mắc và chốt bước tiếp theo.',
        en: 'Demonstrate B1 workplace fluency in a 1-on-1 check-in covering STAR impact, blockers, and next steps.',
      },
      intro: {
        vi: 'Buổi tổng ôn nhập vai cuối cùng trước kỳ thi tốt nghiệp! Bạn đang họp 1-1 với Quản lý Daniel để điểm lại thành tích quý vừa qua và kế hoạch tuần tới.',
        en: 'Your final review role-play before graduation! Meet 1-on-1 with Manager Daniel to review quarterly impact and next week’s plan.',
      },
      vocab: [
        { en: 'quarter', ipa: '/ˈkwɔːr.tɚ/', vi: 'quý (3 tháng)', example: 'Our team hit every target this quarter.', exampleVi: 'Nhóm chúng tôi đã đạt mọi mục tiêu trong quý này.' },
      ],
      patterns: [
        {
          en: 'One highlight this quarter was when [STAR story].',
          vi: 'Một điểm sáng trong quý này là khi [câu chuyện STAR].',
        },
      ],
      pronunciation: [
        {
          sound: 'quarter /ˈkwɔːr.tɚ/',
          ipa: '/ˈkwɔːr.tɚ/',
          tip: { vi: 'Đọc rõ cụm /kw/: KWOR-tər.', en: 'Keep /kw/ crisp: KWOR-ter.' },
          example: 'quarter · highlight · fallback',
        },
      ],
      audioLines: [
        'One highlight this quarter was streamlining our client checklist, which cut errors under two percent.',
        'For next week’s launch, we have a solid fallback ready just in case.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt họp 1-1 với Daniel và tự đánh giá theo 3 tiêu chí.', en: 'Complete the 8-turn 1-on-1 with Daniel and self-rate.' },
      ],
      voicePromptEn: 'One highlight this quarter was streamlining our checklist, which cut errors under two percent and saved four hours weekly.',
      voicePromptVi: 'Một điểm sáng quý này là tinh gọn danh sách kiểm tra, giúp giảm lỗi xuống dưới 2% và tiết kiệm 4 giờ mỗi tuần.',
      nextDayTeaser: { vi: 'Tuần 176: Tổng kết & Kiểm tra tốt nghiệp CEFR B1!', en: 'Week 176: Final Review & CEFR B1 Graduation Test!' },
      rolePlay: {
        scenario: { vi: 'Buổi trao đổi 1-1 cuối quý với Quản lý Daniel về thành tựu và kế hoạch dự án sắp tới.', en: 'Quarterly 1-on-1 check-in with Manager Daniel on achievements and upcoming project plans.' },
        partnerName: 'Daniel',
        learnerRole: 'Nhân viên chủ chốt (Team Member)',
        lines: [
          { speaker: 'partner', en: 'Hey! Thanks for making time for our quarterly check-in. What is one achievement you are proudest of this quarter?', vi: 'Chào bạn! Cảm ơn đã thu xếp buổi trao đổi cuối quý. Một thành tựu bạn tự hào nhất quý này là gì?' },
          { speaker: 'learner', en: 'One highlight was streamlining our weekly invoice check—I locked the template formulas and cut our error rate from ten percent to under two.', vi: 'Một điểm sáng là tinh gọn khâu kiểm tra hóa đơn tuần—tôi khóa công thức mẫu và giảm tỷ lệ lỗi từ 10% xuống dưới 2%.', hint: { vi: 'Kể gọn theo STAR kèm con số kết quả.', en: 'Use a concise STAR story with numbers.' } },
          { speaker: 'partner', en: 'That saved the team so much rework! How is next Tuesday’s product rollout looking?', vi: 'Việc đó giúp nhóm đỡ phải làm lại rất nhiều! Đợt ra mắt thứ Ba tới tiến triển sao rồi?' },
          { speaker: 'learner', en: 'Overall it is on track. Our only small blocker is a slow video banner on mobile, so we prepared a static image as a fallback.', vi: 'Nhìn chung đang đúng tiến độ. Vướng mắc nhỏ duy nhất là banner video tải chậm trên điện thoại, nên tụi mình đã chuẩn bị ảnh tĩnh làm phương án dự phòng.', hint: { vi: 'Dùng "on track", "blocker" và "fallback".', en: 'Use "on track", "blocker", and "fallback".' } },
          { speaker: 'partner', en: 'Smart fallback! Some folks on the marketing team think we should delay the whole launch until the video is ready. What do you think?', vi: 'Phương án dự phòng hay đấy! Vài bạn bên marketing nghĩ ta nên hoãn cả buổi ra mắt tới khi video xong. Bạn nghĩ sao?' },
          { speaker: 'learner', en: 'I see their point about wanting everything perfect; having said that, launching on time with a clean fallback keeps momentum strong.', vi: 'Mình hiểu ý các bạn muốn mọi thứ hoàn hảo; tuy nhiên, ra mắt đúng hạn với phương án dự phòng gọn gàng sẽ giữ đà tốt hơn.', hint: { vi: 'Phản biện lịch sự bằng "I see their point; having said that...".', en: 'Use polite disagreement phrasing.' } },
          { speaker: 'partner', en: 'Agreed. Could you brief the marketing lead and confirm the timeline?', vi: 'Đồng ý. Bạn trao đổi nhanh với trưởng nhóm marketing và xác nhận lại tiến độ nhé?' },
          { speaker: 'learner', en: 'Definitely—I will take the lead on that and share the action items in our channel by EOD.', vi: 'Chắc chắn rồi—mình sẽ phụ trách việc đó và gửi các đầu việc trên kênh nhóm trước cuối ngày.', hint: { vi: 'Dùng "take the lead" và "by EOD".', en: 'Use "take the lead" and "by EOD".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w175-c1', label: { vi: 'Trả lời có cấu trúc STAR & số liệu rõ ràng', en: 'Structured STAR answer with metrics' }, description: { vi: 'Nêu rõ hành động và kết quả giảm lỗi dưới 2%.', en: 'Stated clear action and measurable impact.' }, maxPoints: 5 },
        { id: 'w175-c2', label: { vi: 'Xử lý vướng mắc & phản biện lịch sự', en: 'Handled blockers and polite debate' }, description: { vi: 'Dùng mượt fallback, I see your point, having said that.', en: 'Combined meeting and debate phrases smoothly.' }, maxPoints: 5 },
        { id: 'w175-c3', label: { vi: 'Chủ động chốt đầu việc & thời hạn', en: 'Proactive action-item closing' }, description: { vi: 'Nhận trách nhiệm rõ ràng với mốc EOD.', en: 'Confirmed ownership and deadline.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_176 = buildWeekLessons({
  weekNumber: 176,
  level: 'Level A2→B1',
  weekTitleVi: 'Tổng kết & Kiểm tra tốt nghiệp CEFR B1',
  weekTitleEn: 'Final Review & CEFR B1 Graduation Test',
  days: [
    {
      dayNumber: 1,
      slug: 'w176-graduation-roadmap-check',
      title: { vi: 'Điểm danh 6 năng lực cốt lõi CEFR B1 trước giờ G', en: 'Pre-Test Check: 6 Core CEFR B1 Competencies' },
      subtitle: { vi: 'Nghe không phụ đề · STAR · Tranh luận · Tóm tắt · Họp · Viết 150 từ', en: 'Final readiness warm-up for graduation' },
      goal: {
        vi: 'Rà soát 6 năng lực cốt lõi của chuẩn CEFR B1 và khởi động tâm thế tự tin trước các bài kiểm tra tốt nghiệp.',
        en: 'Review the 6 core CEFR B1 competencies and build confidence for the graduation assessments.',
      },
      intro: {
        vi: 'Chúc mừng bạn đã đi tới Tuần 176—tuần cuối cùng của lộ trình! Từ A0 đến B1 là một hành trình đáng tự hào. Tuần này gồm 3 ngày kiểm tra Nghe tốt nghiệp (Ngày 2–4), 1 ngày tổng hợp Nói (Ngày 5), Speed Drill tốt nghiệp (Ngày 6) và Phỏng vấn/Mô phỏng tốt nghiệp toàn diện (Ngày 7).',
        en: 'Congratulations on reaching Week 176—your final week! You will complete 3 B1 listening exams (Days 2–4), a speaking synthesis (Day 5), Graduation Speed Drill (Day 6), and the Final B1 Graduation Assessment (Day 7).',
      },
      vocab: [
        { en: 'milestone', ipa: '/ˈmaɪl.stoʊn/', vi: 'cột mốc đáng nhớ', example: 'Completing CEFR B1 is a major personal milestone.', exampleVi: 'Hoàn thành chuẩn CEFR B1 là một cột mốc cá nhân lớn.' },
        { en: 'proficiency', ipa: '/prəˈfɪʃ.ən.si/', vi: 'năng lực thành thạo', example: 'You have built practical B1 proficiency for work and travel.', exampleVi: 'Bạn đã xây dựng năng lực B1 thực tế cho công việc và du lịch.' },
        { en: 'independent user', ipa: '/ˌɪn.dɪˈpen.dənt ˈjuː.zɚ/', vi: 'người sử dụng ngôn ngữ độc lập (chuẩn B1)', example: 'At CEFR B1, you become an independent English user.', exampleVi: 'Ở mức CEFR B1, bạn trở thành người dùng tiếng Anh độc lập.' },
      ],
      patterns: [
        {
          en: 'I can now handle [situation] independently and express my views clearly.',
          vi: 'Giờ đây tôi có thể tự xử lý [tình huống] độc lập và diễn đạt quan điểm rõ ràng.',
        },
      ],
      pronunciation: [
        {
          sound: 'proficiency /prəˈfɪʃ.ən.si/',
          ipa: '/prəˈfɪʃ.ən.si/',
          tip: { vi: 'Âm giữa là /ʃ/: prə-FISH-ən-si.', en: 'Middle /ʃ/: pruh-FISH-uhn-see.' },
          example: 'proficiency · independent · milestone',
        },
      ],
      audioLines: [
        'Over ninety weeks, you progressed from basic greetings to independent B1 communication.',
        'You can now handle travel emergencies, share STAR stories, debate politely, and join global meetings.',
        'Take a deep breath, trust your training, and enjoy your graduation week!',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu khởi động và nói to mục tiêu tốt nghiệp của bạn.', en: 'Listen to the 3 warm-up lines and state your graduation goal aloud.' },
      ],
      voicePromptEn: 'I am ready for the CEFR B1 graduation test. I can handle travel, interviews, and global meetings independently.',
      voicePromptVi: 'Tôi đã sẵn sàng cho bài kiểm tra tốt nghiệp CEFR B1. Tôi có thể tự xử lý du lịch, phỏng vấn và họp quốc tế độc lập.',
      nextDayTeaser: { vi: 'Ngày 2: Kiểm tra Nghe tốt nghiệp Phần 1 — Tốc độ tự nhiên & Đời sống!', en: 'Day 2: B1 Graduation Listening Part 1 — Natural-Pace Daily & Travel!' },
    },
    {
      dayNumber: 2,
      slug: 'w176-grad-listening-part1',
      title: { vi: 'Kiểm tra Nghe tốt nghiệp 1: Đời sống & Sự cố du lịch', en: 'Graduation Listening Test 1: Daily & Travel Speed' },
      subtitle: { vi: 'Tốc độ tự nhiên không phụ đề · 3 câu chuẩn B1', en: 'Natural-pace listening comprehension test' },
      goal: {
        vi: 'Đạt 3/3 câu đúng khi nghe hội thoại tốc độ tự nhiên về xử lý sự cố công tác.',
        en: 'Score 3/3 on a natural-pace dialogue about resolving a business travel issue.',
      },
      intro: {
        vi: 'Bài kiểm tra Nghe số 1 chạy ở tốc độ tự nhiên (1.05x). Hãy nghe kỹ các chi tiết thay đổi lịch trình và yêu cầu hỗ trợ!',
        en: 'Graduation Listening Test 1 runs at natural pace (1.05x). Catch every schedule change and support detail!',
      },
      vocab: [
        { en: 'standby', ipa: '/ˈstænd.baɪ/', vi: 'danh sách chờ chuyến bay', example: 'The agent placed me on standby for the five p.m. flight.', exampleVi: 'Nhân viên xếp tôi vào danh sách chờ cho chuyến 5 giờ chiều.' },
      ],
      patterns: [
        {
          en: 'Just to confirm, [detail A] is covered, and [detail B] will be sent by [time].',
          vi: 'Để xác nhận lại, [chi tiết A] được hỗ trợ, còn [chi tiết B] sẽ gửi trước [giờ].',
        },
      ],
      pronunciation: [
        {
          sound: 'standby /ˈstænd.baɪ/',
          ipa: '/ˈstænd.baɪ/',
          tip: { vi: 'Nhấn âm đầu: STAND-bai.', en: 'Stress the first syllable: STAND-by.' },
          example: 'standby · voucher · itinerary',
        },
      ],
      audioSpeed: 1.05,
      audioLines: [
        { speaker: 'A', speakerLabel: 'Traveler', text: 'Excuse me, my train to the airport got delayed, so I just missed check-in for the two p.m. flight.' },
        { speaker: 'B', speakerLabel: 'Agent', text: 'Let me check. I can put you on standby for the four-thirty flight, or confirm a seat on the seven p.m. one with a meal voucher.' },
        { speaker: 'A', speakerLabel: 'Traveler', text: 'Please confirm the seven p.m. seat so I can join my client call from the lounge—and can I get an itemized receipt?' },
        { speaker: 'B', speakerLabel: 'Agent', text: 'Sure thing. I will email your new itinerary and itemized receipt right away.' },
      ],
      missionSteps: [
        { vi: 'Nghe một lượt tốc độ tự nhiên và hoàn thành 3 câu kiểm tra.', en: 'Listen once at natural speed and complete the 3 test questions.' },
      ],
      voicePromptEn: 'Please confirm the seven p.m. flight so I can take my client call from the lounge, and email me an itemized receipt.',
      voicePromptVi: 'Làm ơn xác nhận chuyến 7 giờ tối để tôi họp khách hàng từ phòng chờ, và gửi email hóa đơn chi tiết giúp tôi nhé.',
      nextDayTeaser: { vi: 'Ngày 3: Kiểm tra Nghe tốt nghiệp Phần 2 — Tranh luận & Tóm tắt tin tức!', en: 'Day 3: B1 Graduation Listening Part 2 — Debate & News!' },
      listeningQuiz: {
        instruction: { vi: 'Bài kiểm tra Nghe tốt nghiệp 1: Chọn đáp án chính xác.', en: 'Graduation Listening Test 1: Choose the accurate answer.' },
        items: [
          {
            id: 'w176d2-q1',
            question: { vi: 'Tại sao hành khách bị lỡ giờ làm thủ tục chuyến 2 giờ chiều?', en: 'Why did the traveler miss check-in for the 2 p.m. flight?' },
            options: ['Lost passport', 'Airport train was delayed', 'Wrong terminal'],
            correctIndex: 1,
            explanation: { vi: 'Tàu ra sân bay bị trễ ("my train to the airport got delayed").', en: 'Their train to the airport got delayed.' },
          },
          {
            id: 'w176d2-q2',
            question: { vi: 'Hành khách chọn phương án nào?', en: 'Which option does the traveler choose?' },
            options: ['Standby at 4:30 p.m.', 'Confirmed seat at 7:00 p.m.', 'Canceling the trip'],
            correctIndex: 1,
            explanation: { vi: 'Chọn xác nhận chắc chắn chỗ lúc 7 giờ tối để kịp gọi khách hàng.', en: 'Confirmed seat on the 7 p.m. flight.' },
          },
          {
            id: 'w176d2-q3',
            question: { vi: 'Nhân viên sẽ gửi gì qua email ngay lập tức?', en: 'What will the agent email right away?' },
            options: ['A hotel map', 'New itinerary and itemized receipt', 'Baggage tag'],
            correctIndex: 1,
            explanation: { vi: 'Lịch trình mới và hóa đơn chi tiết ("new itinerary and itemized receipt").', en: 'New itinerary and itemized receipt.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'w176-grad-listening-part2',
      title: { vi: 'Kiểm tra Nghe tốt nghiệp 2: Tranh luận & Tóm tắt bài báo', en: 'Graduation Listening Test 2: Debate & Article Brief' },
      subtitle: { vi: 'Phân biệt Fact, Opinion & Kết luận chung', en: 'Test critical B1 listening comprehension' },
      goal: {
        vi: 'Đạt 3/3 câu đúng khi nghe đoạn thảo luận phân tích số liệu và quan điểm trái chiều.',
        en: 'Score 3/3 on a B1 discussion combining article statistics and balanced opinions.',
      },
      intro: {
        vi: 'Bài kiểm tra Nghe số 2 đánh giá khả năng tách số liệu thực tế khỏi quan điểm cá nhân và nắm kết luận cuối cùng.',
        en: 'Graduation Listening Test 2 checks your ability to separate facts from opinions and catch the final takeaway.',
      },
      vocab: [
        { en: 'mixed results', ipa: '/mɪkst rɪˈzʌlts/', vi: 'kết quả trái chiều / vừa có lợi vừa có hạn chế', example: 'The study showed mixed results for open-plan offices.', exampleVi: 'Nghiên cứu cho thấy kết quả trái chiều với văn phòng mở.' },
      ],
      patterns: [
        {
          en: 'While [statistic] looks promising, the author warns that [drawback].',
          vi: 'Trong khi [số liệu] có vẻ khả quan, tác giả cảnh báo rằng [hạn chế].',
        },
      ],
      pronunciation: [
        {
          sound: 'mixed results /mɪkst rɪˈzʌlts/',
          ipa: '/mɪkst rɪˈzʌlts/',
          tip: { vi: 'Bật rõ cụm /kst/ ở cuối "mixed": mikst.', en: 'Pronounce the /kst/ ending on "mixed".' },
          example: 'mixed results · statistic · takeaway',
        },
      ],
      audioSpeed: 1.05,
      audioLines: [
        { speaker: 'A', speakerLabel: 'Linh', text: 'Did you read the article on quiet hours at work?' },
        { speaker: 'B', speakerLabel: 'Mark', text: 'Yes! According to the survey, teams with two "no-meeting" mornings a week finished deep tasks twenty-two percent faster.' },
        { speaker: 'A', speakerLabel: 'Linh', text: 'Nice! Though the writer argues that sales teams still need quick daily check-ins for urgent client leads.' },
        { speaker: 'B', speakerLabel: 'Mark', text: 'True—so overall, quiet mornings work best for focused project work rather than urgent support.' },
      ],
      missionSteps: [
        { vi: 'Nghe và hoàn thành 3 câu kiểm tra Nghe tốt nghiệp 2.', en: 'Listen and complete the 3 Graduation Listening Test 2 questions.' },
      ],
      voicePromptEn: 'According to the survey, no-meeting mornings boosted deep work by twenty-two percent, though urgent teams still need quick check-ins.',
      voicePromptVi: 'Theo khảo sát, các buổi sáng không họp giúp hoàn thành việc chuyên sâu nhanh hơn 22%, dù nhóm xử lý gấp vẫn cần trao đổi nhanh.',
      nextDayTeaser: { vi: 'Ngày 4: Kiểm tra Nghe tốt nghiệp Phần 3 — Phỏng vấn STAR & Họp quốc tế!', en: 'Day 4: B1 Graduation Listening Part 3 — STAR & Global Meeting!' },
      listeningQuiz: {
        instruction: { vi: 'Bài kiểm tra Nghe tốt nghiệp 2: Chọn đáp án đúng.', en: 'Graduation Listening Test 2: Choose the correct answer.' },
        items: [
          {
            id: 'w176d3-q1',
            question: { vi: 'Nhóm áp dụng 2 buổi sáng không họp hoàn thành việc sâu nhanh hơn bao nhiêu?', en: 'How much faster did teams finish deep tasks with two no-meeting mornings?' },
            options: ['12%', '22%', '32%'],
            correctIndex: 1,
            explanation: { vi: 'Nhanh hơn 22% ("twenty-two percent faster").', en: 'Twenty-two percent faster.' },
          },
          {
            id: 'w176d3-q2',
            question: { vi: 'Theo tác giả, nhóm nào vẫn cần trao đổi nhanh mỗi ngày?', en: 'Which team does the writer say still needs quick daily check-ins?' },
            options: ['Design teams', 'Sales teams', 'HR teams'],
            correctIndex: 1,
            explanation: { vi: 'Nhóm kinh doanh ("sales teams") cho các khách hàng gấp.', en: 'Sales teams.' },
          },
          {
            id: 'w176d3-q3',
            question: { vi: 'Kết luận chung của Mark là gì?', en: 'What is Mark’s overall conclusion?' },
            options: ['Ban all meetings', 'Quiet mornings work best for focused project work', 'Work only in the afternoon'],
            correctIndex: 1,
            explanation: { vi: 'Buổi sáng yên tĩnh hợp nhất cho công việc dự án cần tập trung.', en: 'Quiet mornings work best for focused project work.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'w176-grad-listening-part3',
      title: { vi: 'Kiểm tra Nghe tốt nghiệp 3: Phỏng vấn & Họp dự án', en: 'Graduation Listening Test 3: Interview & Project Sync' },
      subtitle: { vi: 'Kiểm tra cuối phần Nghe hiểu công việc chuẩn B1', en: 'Final B1 workplace listening check' },
      goal: {
        vi: 'Đạt 3/3 câu đúng khi nghe đoạn hội thoại phỏng vấn/họp dự án có cả thành tựu, rủi ro và hành động tiếp theo.',
        en: 'Score 3/3 on a workplace update covering STAR results, blockers, and action items.',
      },
      intro: {
        vi: 'Bài kiểm tra Nghe số 3 là chặng cuối của kỹ năng Nghe tốt nghiệp—hãy tập trung bắt trọn S-T-A-R và Action Item!',
        en: 'Graduation Listening Test 3 is your final listening exam—track the STAR outcome and final action item!',
      },
      vocab: [
        { en: 'rollout plan', ipa: '/ˈroʊl.aʊt plæn/', vi: 'kế hoạch triển khai', example: 'We finalized the rollout plan for all three regions.', exampleVi: 'Chúng tôi đã chốt kế hoạch triển khai cho cả ba khu vực.' },
      ],
      patterns: [
        {
          en: 'To wrap up, [Name] will [action] by [deadline].',
          vi: 'Để khép lại, [Tên] sẽ [hành động] trước [hạn chót].',
        },
      ],
      pronunciation: [
        {
          sound: 'finalized /ˈfaɪ.nəl.aɪzd/',
          ipa: '/ˈfaɪ.nəl.aɪzd/',
          tip: { vi: 'Âm cuối /zd/: FAI-nəl-aizd.', en: 'End cleanly with /zd/: FY-nuhl-ized.' },
          example: 'finalized · rollout plan · milestone',
        },
      ],
      audioSpeed: 1.05,
      audioLines: [
        { speaker: 'A', speakerLabel: 'Director', text: 'Before we close, how did last quarter’s regional training go?' },
        { speaker: 'B', speakerLabel: 'Lead', text: 'Great—we noticed new hires needed faster tool setup, so I built a thirty-minute video guide that cut setup time by half.' },
        { speaker: 'A', speakerLabel: 'Director', text: 'Awesome impact! Can you share that guide with the Manila office before Friday noon?' },
        { speaker: 'B', speakerLabel: 'Lead', text: 'Yes, I will take the lead on emailing them the link and hosting a short Q&A Thursday morning.' },
      ],
      missionSteps: [
        { vi: 'Nghe và hoàn thành 3 câu kiểm tra Nghe tốt nghiệp 3.', en: 'Listen and complete the 3 Graduation Listening Test 3 questions.' },
      ],
      voicePromptEn: 'I built a thirty-minute video guide that cut setup time by half, and I will share it with Manila before Friday noon.',
      voicePromptVi: 'Tôi đã làm video hướng dẫn 30 phút giúp giảm một nửa thời gian cài đặt, và tôi sẽ gửi cho văn phòng Manila trước trưa thứ Sáu.',
      nextDayTeaser: { vi: 'Ngày 5: Tổng hợp Nói tốt nghiệp — Bài nói 60 giây hoàn chỉnh!', en: 'Day 5: Graduation Speaking Synthesis — 60-Second Showcase!' },
      listeningQuiz: {
        instruction: { vi: 'Bài kiểm tra Nghe tốt nghiệp 3: Chọn đáp án đúng.', en: 'Graduation Listening Test 3: Choose the correct answer.' },
        items: [
          {
            id: 'w176d4-q1',
            question: { vi: 'Video hướng dẫn mới dài bao nhiêu phút và giúp giảm thời gian cài đặt bao nhiêu?', en: 'How long was the video guide and how much setup time did it cut?' },
            options: ['15 minutes, cut by 25%', '30 minutes, cut by half (50%)', '60 minutes, cut by 10%'],
            correctIndex: 1,
            explanation: { vi: 'Video dài 30 phút và giảm một nửa thời gian cài đặt ("cut setup time by half").', en: 'A 30-minute guide that cut setup time by half.' },
          },
          {
            id: 'w176d4-q2',
            question: { vi: 'Tài liệu này cần gửi cho văn phòng nào?', en: 'Which office should receive the guide?' },
            options: ['Manila office', 'Bangkok office', 'Seoul office'],
            correctIndex: 0,
            explanation: { vi: 'Văn phòng Manila ("the Manila office").', en: 'The Manila office.' },
          },
          {
            id: 'w176d4-q3',
            question: { vi: 'Người trưởng nhóm sẽ tổ chức buổi hỏi đáp (Q&A) khi nào?', en: 'When will the lead host the short Q&A?' },
            options: ['Wednesday afternoon', 'Thursday morning', 'Friday noon'],
            correctIndex: 1,
            explanation: { vi: 'Sáng thứ Năm ("Thursday morning").', en: 'Thursday morning.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'w176-grad-speaking-showcase',
      title: { vi: 'Trình bày tốt nghiệp: Bài nói B1 60 giây toàn diện', en: 'Graduation Showcase: 60-Second B1 Reflection' },
      subtitle: { vi: 'Kể hành trình học + Thành tựu + Mục tiêu tiếp theo', en: 'Deliver your proudest 60-second English talk' },
      goal: {
        vi: 'Trình bày lưu loát bài nói tốt nghiệp 60 giây kết hợp quá khứ, hiện tại và dự định tương lai chuẩn B1.',
        en: 'Deliver a fluent 60-second graduation talk blending past progress, present skills, and future goals.',
      },
      intro: {
        vi: 'Hãy nhìn lại chặng đường 90 tuần của bạn và nói thành tiếng bằng chính giọng tiếng Anh tự tin nhất!',
        en: 'Reflect on your journey and speak your proudest 60-second graduation reflection aloud!',
      },
      vocab: [
        { en: 'confident', ipa: '/ˈkɑːn.fə.dənt/', vi: 'tự tin', example: 'I feel much more confident speaking in international calls.', exampleVi: 'Tôi thấy tự tin hơn nhiều khi nói trong các cuộc gọi quốc tế.' },
        { en: 'goal', ipa: '/ɡoʊl/', vi: 'mục tiêu', example: 'My next goal is to apply this B1 English at work every day.', exampleVi: 'Mục tiêu tiếp theo của tôi là dùng tiếng Anh B1 này tại nơi làm việc mỗi ngày.' },
      ],
      patterns: [
        {
          en: 'When I started, [past]. Through consistent practice, I can now [present]. Next, I plan to [future].',
          vi: 'Khi mới bắt đầu, [quá khứ]. Nhờ luyện tập đều đặn, giờ tôi có thể [hiện tại]. Tiếp theo, tôi dự định [tương lai].',
        },
      ],
      pronunciation: [
        {
          sound: 'independent /ˌɪn.dɪˈpen.dənt/',
          ipa: '/ˌɪn.dɪˈpen.dənt/',
          tip: { vi: 'Nhấn âm ba -PEN-: in-di-PEN-dənt.', en: 'Stress -PEN-: in-di-PEN-duhnt.' },
          example: 'independent · confident · goal',
        },
      ],
      audioLines: [
        'When I started this journey, speaking English felt intimidating and I hesitated on every sentence.',
        'Through consistent daily practice, I built real listening and speaking habits step by step.',
        'Today, I can handle travel situations, share STAR stories in interviews, and join project meetings.',
        'Next, I plan to keep using English every week as an independent B1 speaker.',
      ],
      missionSteps: [
        { vi: 'Đọc theo 4 câu mẫu và thu âm bài nói tốt nghiệp của riêng bạn.', en: 'Shadow the 4 lines and record your own graduation reflection.' },
      ],
      voicePromptEn: 'Through consistent daily practice, I progressed to an independent B1 speaker ready for interviews, travel, and global meetings.',
      voicePromptVi: 'Nhờ luyện tập đều đặn mỗi ngày, tôi đã tiến bộ thành người nói B1 độc lập sẵn sàng cho phỏng vấn, du lịch và họp quốc tế.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill Tốt nghiệp CEFR B1!', en: 'Day 6: CEFR B1 Graduation Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'w176-grad-speed-drill',
      title: { vi: 'Speed Drill Tốt nghiệp CEFR B1', en: 'CEFR B1 Graduation Speed Drill' },
      subtitle: { vi: '5 thử thách phản xạ toàn diện cuối khóa', en: 'Final 5-prompt B1 fluency test' },
      goal: {
        vi: 'Vượt qua 5 câu hỏi phản xạ tốc độ cao đại diện cho 5 kỹ năng cốt lõi của chuẩn CEFR B1.',
        en: 'Pass 5 rapid-fire prompts covering all core CEFR B1 competencies.',
      },
      intro: {
        vi: '5 câu hỏi cuối cùng trong phần Speed Drill—hãy trả lời dứt khoát, rõ ý và tự tin như một người dùng B1 thực thụ!',
        en: 'Your final 5 Speed Drill prompts—respond crisply and confidently like an independent B1 speaker!',
      },
      vocab: [
        { en: 'fluently', ipa: '/ˈfluː.ənt.li/', vi: 'trôi chảy, lưu loát', example: 'You can now express everyday and work ideas fluently.', exampleVi: 'Giờ bạn có thể diễn đạt các ý đời sống và công việc trôi chảy.' },
      ],
      patterns: [
        {
          en: 'In short, [main point], and [action/outcome].',
          vi: 'Nói ngắn gọn, [ý chính], và [hành động/kết quả].',
        },
      ],
      pronunciation: [
        {
          sound: 'fluently /ˈfluː.ənt.li/',
          ipa: '/ˈfluː.ənt.li/',
          tip: { vi: 'Nhấn âm đầu: FLOO-ənt-li.', en: 'Stress the first syllable: FLOO-uhnt-lee.' },
          example: 'fluently · independently · milestone',
        },
      ],
      audioLines: [
        'I streamlined our workflow and cut setup time by half.',
        'I see your point; having said that, a pilot program is safer.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành cả 5 câu Speed Drill Tốt nghiệp.', en: 'Complete all 5 Graduation Speed Drill prompts.' },
      ],
      voicePromptEn: 'I am proud to complete CEFR B1—I can now summarize articles, handle emergencies, and lead meeting updates fluently.',
      voicePromptVi: 'Tôi tự hào hoàn thành CEFR B1—giờ tôi có thể tóm tắt bài báo, xử lý sự cố và cập nhật cuộc họp trôi chảy.',
      nextDayTeaser: { vi: 'Ngày 7: Bài thi Nói tốt nghiệp toàn diện CEFR B1!', en: 'Day 7: Final CEFR B1 Graduation Speaking Exam!' },
      speedDrill: [
        {
          id: 'w176-sd1',
          questionEn: 'STAR Interview: Share one measurable achievement from your work or studies.',
          questionVi: 'Phỏng vấn STAR: Nêu một thành tựu đo lường được trong công việc/học tập.',
          responseSeconds: 6,
          modelAnswerEn: 'I created a thirty-minute onboarding video guide that cut new-hire setup time by fifty percent.',
          hintVi: 'Nêu hành động + con số kết quả.',
        },
        {
          id: 'w176-sd2',
          questionEn: 'Polite Debate: Respond to someone who says four-day workweeks hurt customer support.',
          questionVi: 'Tranh luận lịch sự: Phản hồi ý kiến tuần 4 ngày làm hại hỗ trợ khách hàng.',
          responseSeconds: 6,
          modelAnswerEn: 'I see your point about Friday coverage; having said that, rotating schedules solve that while preventing burnout.',
          hintVi: 'Dùng "I see your point; having said that...".',
        },
        {
          id: 'w176-sd3',
          questionEn: 'Travel Emergency: You missed your flight check-in because your train was delayed.',
          questionVi: 'Sự cố du lịch: Bạn lỡ giờ làm thủ tục bay vì tàu ra sân bay trễ.',
          responseSeconds: 6,
          modelAnswerEn: 'My airport train was delayed, so I missed check-in. Could you rebook me on the next flight with an itemized receipt?',
          hintVi: 'Nêu lý do + yêu cầu rebook & receipt.',
        },
        {
          id: 'w176-sd4',
          questionEn: 'Article Summary: Summarize why two no-meeting mornings a week help teams.',
          questionVi: 'Tóm tắt bài báo: Tóm tắt vì sao 2 buổi sáng không họp giúp ích cho nhóm.',
          responseSeconds: 6,
          modelAnswerEn: 'According to the survey, no-meeting mornings helped teams finish deep tasks twenty-two percent faster.',
          hintVi: 'Dùng "According to the survey...".',
        },
        {
          id: 'w176-sd5',
          questionEn: 'Project Meeting: Flag a blocker, offer a fallback, and take the lead on the next step.',
          questionVi: 'Họp dự án: Báo 1 vướng mắc, đưa phương án dự phòng và nhận trách nhiệm bước tiếp theo.',
          responseSeconds: 7,
          modelAnswerEn: 'Our video banner is slow, so let us use a static image as a fallback, and I will take the lead on updating marketing by EOD.',
          hintVi: 'Kết hợp fallback + take the lead + by EOD.',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'w176-b1-graduation-exam',
      title: { vi: 'Bài thi Tốt nghiệp CEFR B1: Mô phỏng Đa tình huống', en: 'CEFR B1 Graduation Exam: Multi-Scenario Assessment' },
      subtitle: { vi: '8 lượt đánh giá tốt nghiệp cùng Giám khảo Maya', en: '8-turn final CEFR B1 graduation assessment' },
      goal: {
        vi: 'Vượt qua bài thi Nói tốt nghiệp 8 lượt bao quát toàn bộ năng lực B1: phỏng vấn STAR, xử lý tình huống, tóm tắt & tranh luận lịch sự.',
        en: 'Pass the 8-turn CEFR B1 Graduation Exam covering STAR, problem-solving, summarizing, and polite debate.',
      },
      intro: {
        vi: 'Chào mừng bạn đến với Bài thi Tốt nghiệp CEFR B1 cùng Giám khảo Maya! Hãy bình tĩnh, dùng trọn vẹn cấu trúc và từ vựng bạn đã tích lũy suốt 90 tuần để chinh phục chứng nhận tốt nghiệp B1.',
        en: 'Welcome to your CEFR B1 Graduation Exam with Examiner Maya! Stay calm, use the structures you mastered, and finish strong!',
      },
      vocab: [
        { en: 'graduation', ipa: '/ˌɡrædʒ.uˈeɪ.ʃən/', vi: 'lễ tốt nghiệp / sự hoàn thành khóa học', example: 'Congratulations on reaching your B1 graduation!', exampleVi: 'Chúc mừng bạn đã chạm mốc tốt nghiệp B1!' },
        { en: 'well-rounded', ipa: '/ˌwelˈraʊn.dɪd/', vi: 'toàn diện', example: 'You showed well-rounded B1 speaking skills today.', exampleVi: 'Hôm nay bạn đã thể hiện kỹ năng nói B1 toàn diện.' },
      ],
      patterns: [
        {
          en: 'Thank you! Looking back, [STAR / opinion / summary], and ultimately [conclusion].',
          vi: 'Cảm ơn cô/chị! Nhìn lại thì [STAR / quan điểm / tóm tắt], và xét cho cùng [kết luận].',
        },
      ],
      pronunciation: [
        {
          sound: 'graduation /ˌɡrædʒ.uˈeɪ.ʃən/',
          ipa: '/ˌɡrædʒ.uˈeɪ.ʃən/',
          tip: { vi: 'Âm giữa /dʒ/ (giờ) và trọng âm ở -AY-: graj-oo-AY-shən.', en: 'Middle /dʒ/ and stress on -AY-: graj-oo-AY-shuhn.' },
          example: 'graduation · well-rounded · proficiency',
        },
      ],
      audioLines: [
        'Welcome to your CEFR B1 graduation assessment!',
        'You handled STAR storytelling, travel problem-solving, article summaries, and polite debate with confidence.',
        'Congratulations on graduating as an independent CEFR B1 English speaker!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt thi Nói tốt nghiệp cùng Giám khảo Maya và tự chấm điểm tổng kết.', en: 'Complete the 8-turn graduation exam with Examiner Maya and self-rate.' },
      ],
      voicePromptEn: 'Thank you for this journey! I am proud to graduate at CEFR B1 and keep using English confidently every day.',
      voicePromptVi: 'Cảm ơn hành trình này! Tôi tự hào tốt nghiệp chuẩn CEFR B1 và sẽ tiếp tục dùng tiếng Anh tự tin mỗi ngày.',
      nextDayTeaser: { vi: 'Chúc mừng bạn đã tốt nghiệp toàn bộ lộ trình CEFR B1! Hãy tiếp tục duy trì thói quen nghe nói mỗi ngày nhé!', en: 'Congratulations on graduating CEFR B1! Keep using your English every day!' },
      rolePlay: {
        scenario: { vi: 'Bài thi Nói Tốt nghiệp CEFR B1 toàn diện gồm 4 chặng câu hỏi cùng Giám khảo Maya.', en: 'Comprehensive CEFR B1 Graduation Speaking Exam with Examiner Maya.' },
        partnerName: 'Maya',
        learnerRole: 'Thí sinh tốt nghiệp B1 (B1 Graduation Candidate)',
        lines: [
          { speaker: 'partner', en: 'Welcome to your CEFR B1 graduation speaking exam! First, tell me a quick STAR story about a time you solved a problem or improved a process.', vi: 'Chào mừng bạn đến với bài thi nói tốt nghiệp CEFR B1! Đầu tiên, hãy kể nhanh một câu chuyện STAR về lần bạn giải quyết vấn đề hoặc cải thiện quy trình.' },
          { speaker: 'learner', en: 'Thank you! In my previous role, new hires spent too long on setup, so I built a short video guide that cut onboarding time by fifty percent.', vi: 'Cảm ơn chị! Ở công việc trước, nhân viên mới mất quá nhiều thời gian cài đặt, nên tôi làm video hướng dẫn ngắn giúp giảm 50% thời gian hội nhập.', hint: { vi: 'Dùng S-T-A-R gọn và nêu con số kết quả.', en: 'Use concise STAR with a measurable result.' } },
          { speaker: 'partner', en: 'Great measurable result! Next, imagine your airport train was delayed and you missed flight check-in right before a client meeting. What would you say?', vi: 'Kết quả đo lường rất tốt! Tiếp theo, giả sử tàu ra sân bay bị trễ khiến bạn lỡ giờ làm thủ tục ngay trước cuộc họp khách hàng. Bạn sẽ nói gì?' },
          { speaker: 'learner', en: 'I would ask the agent to rebook me on the next flight with an itemized receipt, and message my manager with a virtual-call backup plan.', vi: 'Tôi sẽ nhờ nhân viên đổi sang chuyến kế tiếp kèm hóa đơn chi tiết, đồng thời nhắn cho quản lý phương án dự phòng họp trực tuyến.', hint: { vi: 'Kết hợp giải pháp sân bay + báo sếp backup plan.', en: 'Combine rebooking + updating your manager.' } },
          { speaker: 'partner', en: 'Very calm under pressure! Now, summarize in two sentences why "no-meeting mornings" or "15-minute cities" are trending.', vi: 'Rất bình tĩnh dưới áp lực! Giờ hãy tóm tắt trong 2 câu vì sao "buổi sáng không họp" hoặc "đô thị 15 phút" đang thành xu hướng.' },
          { speaker: 'learner', en: 'Put simply, no-meeting mornings protect focused work—according to a recent survey, teams finished deep tasks twenty-two percent faster.', vi: 'Nói đơn giản, buổi sáng không họp bảo vệ thời gian làm việc tập trung—theo khảo sát gần đây, các nhóm hoàn thành việc chuyên sâu nhanh hơn 22%.', hint: { vi: 'Dùng "Put simply" và "According to...".', en: 'Use "Put simply" and "According to...".' } },
          { speaker: 'partner', en: 'Impressive! Finally, some people think AI makes workers less creative. Do you agree?', vi: 'Ấn tượng đấy! Cuối cùng, có người cho rằng AI khiến người lao động kém sáng tạo hơn. Bạn có đồng ý không?' },
          { speaker: 'learner', en: 'I see their point if people rely on it blindly; having said that, as long as we double-check output and apply critical thinking, AI is a helpful tool.', vi: 'Tôi hiểu ý đó nếu mọi người phụ thuộc mù quáng; tuy nhiên, miễn là ta kiểm tra lại và dùng tư duy phản biện, AI là công cụ rất hữu ích.', hint: { vi: 'Dùng phản biện lịch sự + điều kiện cân bằng.', en: 'Use polite disagreement + a balanced condition.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w176-c1', label: { vi: 'Hoàn thành trọn vẹn 4 năng lực B1 (STAR, Sự cố, Tóm tắt, Tranh luận)', en: 'Mastered all 4 B1 speaking tasks' }, description: { vi: 'Trả lời đúng trọng tâm, đủ ý và có số liệu/ví dụ.', en: 'Addressed STAR, emergency, summary, and debate accurately.' }, maxPoints: 5 },
        { id: 'w176-c2', label: { vi: 'Từ vựng & cấu trúc câu chuẩn CEFR B1', en: 'CEFR B1 vocabulary and grammar range' }, description: { vi: 'Dùng tự nhiên các từ nối chuyển ý, thì quá khứ/hiện tại và câu nhượng bộ.', en: 'Used varied B1 connectors and structures accurately.' }, maxPoints: 5 },
        { id: 'w176-c3', label: { vi: 'Độ trôi chảy, phát âm & sự tự tin tốt nghiệp', en: 'Fluency, pronunciation & confidence' }, description: { vi: 'Nói liền mạch, phát âm rõ âm cuối và giữ phong thái độc lập B1.', en: 'Smooth delivery and confident B1 presence.' }, maxPoints: 5 },
      ],
    },
  ],
});

export const WEEKS_172_TO_176: LessonDay[] = [
  ...WEEK_172,
  ...WEEK_173,
  ...WEEK_174,
  ...WEEK_175,
  ...WEEK_176,
];
