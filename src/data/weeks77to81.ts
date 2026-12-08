import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_77 = buildWeekLessons({
  weekNumber: 77,
  level: 'Level A1→A2',
  weekTitleVi: 'Dự đoán & Kế hoạch chắc chắn',
  weekTitleEn: 'Future Plans & Predictions: might / probably / -ing',
  days: [
    {
      dayNumber: 1,
      slug: 'w77-might-probably-plans',
      title: { vi: 'Có thể vs. Chắc chắn (might / probably / -ing)', en: 'Maybe vs. Definite Plans (might / probably / -ing)' },
      subtitle: { vi: 'might, probably, definitely, present continuous for plans', en: 'Express certainty levels for upcoming plans' },
      goal: {
        vi: 'Phân biệt và nói được mức độ chắc chắn của kế hoạch tương lai bằng might, probably và thì hiện tại tiếp diễn.',
        en: 'Express different degrees of certainty about future plans using might, probably, and present continuous.',
      },
      intro: {
        vi: 'Trong giao tiếp thật, không phải kế hoạch nào cũng 100% chắc chắn. Tuần 77 giúp bạn nói mượt từ "có lẽ sẽ" (might) đến "chắc hẳn là" (probably) và "đã chốt lịch" (I’m meeting…).',
        en: 'In real life, not every plan is 100% fixed. Week 77 helps you express everything from "might" and "probably" to confirmed "-ing" plans.',
      },
      vocab: [
        { en: 'might', ipa: '/maɪt/', vi: 'có lẽ / có thể sẽ (50%)', example: 'I might stay home tonight.' },
        { en: 'probably', ipa: '/ˈprɑː.bə.bli/', vi: 'chắc là / có khả năng cao (~80%)', example: "We'll probably take a taxi." },
        { en: 'definitely', ipa: '/ˈdef.ə.nət.li/', vi: 'chắc chắn 100%', example: "I'm definitely coming to your party." },
        { en: 'weather forecast', ipa: '/ˈweð.ɚ ˈfɔːr.kæst/', vi: 'dự báo thời tiết', example: 'The weather forecast says it might rain.' },
        { en: 'confirm', ipa: '/kənˈfɝːm/', vi: 'xác nhận', example: "I'm meeting Anna at 6—it's confirmed." },
      ],
      patterns: [
        {
          en: "I might [visit my cousin] this weekend, or I'll probably [just relax at home].",
          vi: 'Cuối tuần này có lẽ mình sẽ [thăm anh họ], hoặc chắc là mình sẽ [nghỉ ở nhà thôi].',
        },
        {
          en: "I'm [flying to Da Nang] on Friday morning.",
          vi: 'Sáng thứ Sáu mình [sẽ bay đi Đà Nẵng] (đã chốt vé/lịch).',
        },
      ],
      pronunciation: [
        {
          sound: 'probably /ˈprɑː.bə.bli/ · definitely /ˈdef.ə.nət.li/',
          tip: {
            vi: 'Probably thường đọc nhanh thành PRA-bờ-li (3 âm tiết). Definitely nhấn âm đầu ĐÉ-fơ-nợt-li.',
            en: 'Stress the first syllable in PROB-a-bly and DEF-i-nite-ly.',
          },
          example: 'probably · definitely · might',
        },
      ],
      audioLines: [
        "What are you doing this weekend? I'm meeting my team on Saturday morning.",
        'On Sunday, I might go hiking, depending on the weather.',
        "It'll probably rain in the afternoon, so bring an umbrella.",
        "I'm definitely staying in on Sunday night to rest.",
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và chú ý cách dùng might, probably, và V-ing.', en: 'Listen to the 4 lines and notice might, probably, and -ing.' },
        { vi: 'Thu âm 2 câu về kế hoạch cuối tuần của bạn (1 việc đã chốt, 1 việc chưa chắc).', en: 'Record 2 sentences about your weekend (1 fixed plan, 1 maybe).' },
      ],
      voicePromptEn: "I'm meeting my friends on Saturday, and on Sunday I might stay home. It'll probably rain.",
      voicePromptVi: 'Thứ Bảy mình hẹn gặp bạn, còn Chủ Nhật có lẽ mình ở nhà. Trời chắc là sẽ mưa.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe sâu cuộc trò chuyện bàn kế hoạch cuối tuần!', en: 'Day 2: Listening to weekend planning!' },
    },
    {
      dayNumber: 2,
      slug: 'w77-weekend-predictions-listening',
      title: { vi: 'Nghe sâu: Bàn kế hoạch & dự đoán thời tiết', en: 'Deep Listening: Weekend Plans & Weather' },
      subtitle: { vi: 'Nghe phân biệt việc đã chốt và việc còn phân vân', en: 'Distinguish confirmed plans from uncertain ideas' },
      goal: {
        vi: 'Nghe hiểu được ai chắc chắn đi, ai có thể không đi và lý do dự đoán.',
        en: 'Catch who is definitely going, who might skip, and why.',
      },
      intro: {
        vi: 'Nghe Lan và Tom bàn về chuyến dã ngoại cuối tuần và bắt đúng các từ khóa mức độ chắc chắn nhé!',
        en: 'Listen to Lan and Tom discussing a weekend picnic and catch their certainty cues!',
      },
      vocab: [
        { en: 'picnic', ipa: '/ˈpɪk.nɪk/', vi: 'buổi dã ngoại', example: "We're having a picnic at the park." },
        { en: 'cancel', ipa: '/ˈkæn.səl/', vi: 'hủy bỏ', example: 'We might cancel if it storms.' },
        { en: 'cloudy', ipa: '/ˈklaʊ.di/', vi: 'nhiều mây', example: 'The sky looks really cloudy.' },
      ],
      patterns: [
        {
          en: "I'm not sure yet. I might [join later].",
          vi: 'Mình chưa chắc nữa. Có thể mình sẽ [tham gia sau].',
        },
      ],
      pronunciation: [
        {
          sound: "It'll probably /ˈɪt.əl ˈprɑː.bə.bli/",
          tip: {
            vi: "It'll đọc gọn như 'í-tồ' nối mượt sang probably.",
            en: "Reduce It'll to /ˈɪt.əl/ smoothly before probably.",
          },
          example: "It'll probably rain · It might clear up",
        },
      ],
      audioLines: [
        { speaker: 'A', text: "Hey Tom, are you coming to our picnic on Saturday? We're leaving at 9 a.m." },
        { speaker: 'B', text: "I'm not sure yet. I have a lot of work, so I might join you around noon." },
        { speaker: 'A', text: 'Okay! Also, the forecast says it’ll probably be cloudy, but no rain.' },
        { speaker: 'B', text: 'Great. Then I’ll definitely bring some cold drinks if I come.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại 2–3 lần rồi trả lời câu hỏi trắc nghiệm.', en: 'Listen 2–3 times and answer the quiz.' },
      ],
      voicePromptEn: "I'm not sure yet. I might join around noon, and I'll probably bring drinks.",
      voicePromptVi: 'Mình chưa chắc nữa. Có thể mình đến tầm trưa, và chắc mình sẽ mang đồ uống.',
      nextDayTeaser: { vi: 'Ngày 3: Nghe dự đoán công việc & xu hướng tương lai!', en: 'Day 3: Work & future predictions listening!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe kỹ hội thoại giữa Lan và Tom để chọn đáp án đúng.', en: 'Listen carefully and choose the right answers.' },
        items: [
          {
            id: 'w77d2-q1',
            question: { vi: 'Tom có chắc chắn đi lúc 9 giờ sáng không?', en: 'Is Tom definitely leaving at 9 a.m.?' },
            options: ['Có, anh ấy đã chốt 9 giờ', 'Không, anh ấy có thể tham gia tầm trưa', 'Anh ấy hủy luôn không đi'],
            correctIndex: 1,
            explanation: { vi: 'Tom nói: "I have a lot of work, so I might join you around noon."', en: 'Tom says he might join around noon.' },
          },
          {
            id: 'w77d2-q2',
            question: { vi: 'Dự báo thời tiết thứ Bảy thế nào?', en: 'What does the Saturday forecast say?' },
            options: ['Có bão lớn', 'Trời nắng gắt', 'Chắc là nhiều mây nhưng không mưa'],
            correctIndex: 2,
            explanation: { vi: 'Lan nói: "it’ll probably be cloudy, but no rain."', en: 'Probably cloudy, but no rain.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'w77-future-predictions-listening',
      title: { vi: 'Nghe sâu: Dự đoán công việc & thói quen sắp tới', en: 'Deep Listening: Work & Life Predictions' },
      subtitle: { vi: 'will probably / might not / be + V-ing', en: 'Talk about upcoming changes and schedules' },
      goal: {
        vi: 'Nghe hiểu các dự đoán phủ định (might not, probably won’t) trong ngữ cảnh công việc.',
        en: 'Understand negative predictions (might not, probably won’t) at work.',
      },
      intro: {
        vi: 'Hôm nay bạn luyện nghe câu phủ định: "có thể không" (might not) và "chắc sẽ không" (probably won’t).',
        en: 'Today you practice negative predictions: "might not" and "probably won’t".',
      },
      vocab: [
        { en: 'might not', ipa: '/maɪt nɑːt/', vi: 'có lẽ không', example: 'He might not come to the meeting.' },
        { en: "probably won't", ipa: '/ˈprɑː.bə.bli woʊnt/', vi: 'chắc là sẽ không', example: "I probably won't finish before 6." },
        { en: 'postpone', ipa: '/poʊstˈpoʊn/', vi: 'hoãn lại', example: "We're postponing the launch to next month." },
      ],
      patterns: [
        {
          en: "I might not [attend the call], because I'm [visiting a client] at 3.",
          vi: 'Có lẽ mình không [tham gia cuộc gọi] được, vì lúc 3 giờ mình [đang đi gặp khách].',
        },
      ],
      pronunciation: [
        {
          sound: "won't /woʊnt/ · might not /maɪt nɑːt/",
          tip: {
            vi: "Âm /oʊ/ trong won't tròn môi như 'âu-nờt', tránh nhầm với want (/wɑːnt/).",
            en: "Keep the rounded /oʊ/ in won't so it doesn't sound like want.",
          },
          example: "probably won't · might not",
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Are we launching the new website this Friday?' },
        { speaker: 'B', text: "No, we're postponing it to next Tuesday. The design team might not finish in time." },
        { speaker: 'A', text: 'Got it. Will Mike join our 4 p.m. sync today?' },
        { speaker: 'B', text: "He probably won't make it. He's driving back from the airport at 4." },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời câu hỏi kiểm tra.', en: 'Listen and complete the comprehension quiz.' },
      ],
      voicePromptEn: "We're postponing the launch to Tuesday. Mike probably won't make the 4 p.m. sync.",
      voicePromptVi: 'Chúng ta dời lịch ra mắt sang thứ Ba. Mike chắc sẽ không kịp họp lúc 4 giờ chiều.',
      nextDayTeaser: { vi: 'Ngày 4: Dự đoán kế hoạch cá nhân & du lịch!', en: 'Day 4: Personal & travel predictions!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn thông tin chính xác từ cuộc trao đổi công việc.', en: 'Choose the accurate details from the work chat.' },
        items: [
          {
            id: 'w77d3-q1',
            question: { vi: 'Khi nào trang web mới được ra mắt?', en: 'When is the new website launching?' },
            options: ['Thứ Sáu tuần này', 'Thứ Ba tuần sau', 'Tháng sau'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói: "we\'re postponing it to next Tuesday."', en: 'Postponed to next Tuesday.' },
          },
          {
            id: 'w77d3-q2',
            question: { vi: 'Tại sao Mike chắc không họp lúc 4 giờ?', en: 'Why will Mike probably miss the 4 p.m. sync?' },
            options: ['Anh ấy đang lái xe từ sân bay về', 'Anh ấy bị ốm', 'Anh ấy đang gặp khách'],
            correctIndex: 0,
            explanation: { vi: 'Người B nói: "He\'s driving back from the airport at 4."', en: 'He is driving back from the airport.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'w77-travel-plans-certainty',
      title: { vi: 'Nghe sâu: Lịch trình du lịch & phương án dự phòng', en: 'Deep Listening: Travel Plans & Backups' },
      subtitle: { vi: 'booked, might rent, probably staying', en: 'Talk about confirmed bookings and flexible options' },
      goal: {
        vi: 'Nghe và nói trôi chảy về lịch trình du lịch gồm phần đã đặt trước và phần tùy hứng.',
        en: 'Talk smoothly about booked travel items vs. flexible options.',
      },
      intro: {
        vi: 'Khi kể về chuyến đi sắp tới, bạn luôn có thứ đã đặt (I’m staying at…) và thứ để ngỏ (I might rent…).',
        en: 'When sharing trip plans, combine booked items (I’m staying…) with open ideas (I might rent…).',
      },
      vocab: [
        { en: 'book in advance', ipa: '/bʊk ɪn ədˈvæns/', vi: 'đặt trước', example: 'I booked the hotel in advance.' },
        { en: 'rent a scooter', ipa: '/rent ə ˈskuː.tɚ/', vi: 'thuê xe máy', example: 'We might rent a scooter for a day.' },
        { en: 'flexible', ipa: '/ˈflek.sə.bəl/', vi: 'linh hoạt', example: 'My schedule is pretty flexible.' },
      ],
      patterns: [
        {
          en: "I'm staying near [the beach], and I might [rent a bike] to explore.",
          vi: 'Mình ở gần [biển], và có thể mình sẽ [thuê xe đạp] đi khám phá.',
        },
      ],
      pronunciation: [
        {
          sound: 'flexible /ˈflek.sə.bəl/ · advance /ədˈvæns/',
          tip: {
            vi: 'Advance nhấn âm 2 VANCE (ợt-VÉN-sờ), giữ âm /s/ cuối.',
            en: 'Stress VANCE in ad-VANCE and keep the final /s/.',
          },
          example: 'book in advance · flexible',
        },
      ],
      audioLines: [
        "Next week, I'm flying to Phu Quoc for three days.",
        "I'm staying at a small resort near the night market—it's already booked.",
        'On the second day, I might take a boat tour, or I’ll probably just swim and read.',
        'I want to keep my afternoons flexible.',
      ],
      missionSteps: [
        { vi: 'Nghe đoạn chia sẻ kế hoạch và trả lời câu hỏi.', en: 'Listen to the trip plan and answer the quiz.' },
      ],
      voicePromptEn: "I'm flying to Phu Quoc next week. I might take a boat tour, or I'll probably relax on the beach.",
      voicePromptVi: 'Tuần sau mình bay đi Phú Quốc. Có thể mình đi tour thuyền, hoặc chắc là thư giãn ở bãi biển.',
      nextDayTeaser: { vi: 'Ngày 5: Ghép bài nói 45 giây về kế hoạch tháng tới!', en: 'Day 5: 45-second next-month plan talk!' },
      listeningQuiz: {
        instruction: { vi: 'Kiểm tra chi tiết chuyến đi Phú Quốc.', en: 'Check the Phu Quoc trip details.' },
        items: [
          {
            id: 'w77d4-q1',
            question: { vi: 'Điều gì đã được đặt chắc chắn?', en: 'What is already booked?' },
            options: ['Tour đi thuyền', 'Resort gần chợ đêm', 'Thuê xe máy'],
            correctIndex: 1,
            explanation: { vi: 'Audio nói: "I\'m staying at a small resort near the night market—it\'s already booked."', en: 'The small resort near the night market.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'w77-speaking-next-month',
      title: { vi: 'Nói liền mạch: Kế hoạch & dự đoán tháng tới', en: 'Connected Speech: Next Month’s Plans' },
      subtitle: { vi: 'Kết hợp Hiện tại tiếp diễn + probably + might trong 4 câu', en: 'Blend -ing plans, probably, and might in 4 sentences' },
      goal: {
        vi: 'Tự tin nói một đoạn ngắn 4 câu nêu rõ việc đã chốt, việc khả năng cao và việc có thể làm.',
        en: 'Deliver a smooth 4-sentence update mixing fixed, likely, and possible plans.',
      },
      intro: {
        vi: 'Hôm nay bạn tự lắp ghép 3 tầng chắc chắn thành một bài nói tự nhiên về tháng tới của mình!',
        en: 'Today you combine all 3 certainty levels into one natural mini-talk about next month!',
      },
      vocab: [
        { en: 'depends on', ipa: '/dɪˈpendz ɑːn/', vi: 'tùy thuộc vào', example: 'It depends on my budget.' },
        { en: 'save up', ipa: '/seɪv ʌp/', vi: 'tiết kiệm tiền', example: "I'm saving up for a new laptop." },
      ],
      patterns: [
        {
          en: "Next month, I'm [starting a new course]. I'll probably [study after work], and I might [take a short trip].",
          vi: 'Tháng tới mình [sẽ bắt đầu khóa học mới]. Chắc là mình sẽ [học sau giờ làm], và có thể sẽ [đi chơi ngắn ngày].',
        },
      ],
      pronunciation: [
        {
          sound: 'depends on /dɪˈpendz ɑːn/',
          tip: {
            vi: 'Nối âm /z/ của depends sang on: đi-PEN-zòn.',
            en: 'Link the /z/ in depends into on: de-PENDZ-on.',
          },
          example: 'depends on · save up',
        },
      ],
      audioLines: [
        "Next month, I'm starting an evening English class—I already signed up.",
        "I'll probably practice 20 minutes every morning before work.",
        'On weekends, I might visit my hometown, depending on my schedule.',
        "I'm definitely not working overtime every day anymore!",
      ],
      missionSteps: [
        { vi: 'Thu âm đoạn nói 3–4 câu về tháng tới của bạn.', en: 'Record a 3–4 sentence talk about your next month.' },
      ],
      voicePromptEn: "Next month, I'm starting a new habit. I'll probably practice daily, and I might travel on weekends.",
      voicePromptVi: 'Tháng tới mình bắt đầu thói quen mới. Chắc là mình sẽ luyện hằng ngày, và cuối tuần có thể đi du lịch.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ might / probably / -ing!', en: 'Day 6: Speed Drill on certainty levels!' },
    },
    {
      dayNumber: 6,
      slug: 'w77-speed-drill',
      title: { vi: 'Phản xạ nhanh: Chắc chắn hay Có thể?', en: 'Speed Drill: Certainty & Plans' },
      subtitle: { vi: 'Phản xạ trong 4–5 giây theo mức độ chắc chắn', en: '4–5 second responses by certainty level' },
      goal: {
        vi: 'Bật ngay đúng cấu trúc might / probably / V-ing khi được hỏi về tương lai.',
        en: 'Trigger might, probably, or -ing instantly when asked about plans.',
      },
      intro: {
        vi: 'Trả lời 4 câu hỏi nhanh dưới đây thật tự nhiên nhé!',
        en: 'Answer these 4 quick prompts naturally!',
      },
      vocab: [
        { en: 'up in the air', ipa: '/ʌp ɪn ði er/', vi: 'vẫn còn bỏ ngỏ / chưa chốt', example: 'My Friday plan is still up in the air.' },
      ],
      patterns: [
        {
          en: "I'm [meeting…] / I'll probably […] / I might […].",
          vi: 'Mình đã hẹn […] / Chắc mình sẽ […] / Có lẽ mình sẽ […].',
        },
      ],
      pronunciation: [
        {
          sound: 'probably /ˈprɑː.bə.bli/',
          tip: {
            vi: 'Đặt probably ngay sau will hoặc trước động từ chính.',
            en: 'Place probably right after will (I’ll probably go).',
          },
          example: "I'll probably go · I might stay",
        },
      ],
      audioLines: [
        'Are you free tonight? I might stay home, or I’ll probably grab dinner nearby.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành cả 4 tình huống Speed Drill.', en: 'Complete all 4 Speed Drill prompts.' },
      ],
      voicePromptEn: "I'm meeting a friend at 7, and after that I might watch a movie.",
      voicePromptVi: '7 giờ mình gặp bạn, sau đó có lẽ mình sẽ xem một bộ phim.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai lên kế hoạch cuối tuần cùng đồng nghiệp!', en: 'Day 7: Weekend planning role-play!' },
      speedDrill: [
        { id: 'w77-sd1', promptEn: 'What are you doing tonight? (100% fixed plan)', promptVi: 'Tối nay bạn làm gì? (Kế hoạch đã chốt 100%)', sampleAnswerEn: "I'm having dinner with my family at 7.", sampleAnswerVi: '7 giờ tối nay mình ăn tối với gia đình.', targetSeconds: 5 },
        { id: 'w77-sd2', promptEn: 'Will it rain tomorrow? (About 80% sure)', promptVi: 'Ngày mai trời có mưa không? (Chắc khoảng 80%)', sampleAnswerEn: "It'll probably rain in the afternoon.", sampleAnswerVi: 'Chắc là chiều mai trời sẽ mưa.', targetSeconds: 4 },
        { id: 'w77-sd3', promptEn: 'Are you coming to the gym on Sunday? (50/50)', promptVi: 'Chủ Nhật bạn có đi tập gym không? (50/50 chưa chắc)', sampleAnswerEn: "I'm not sure yet. I might go in the morning.", sampleAnswerVi: 'Mình chưa chắc. Có thể mình đi vào buổi sáng.', targetSeconds: 5 },
        { id: 'w77-sd4', promptEn: 'Will you work late this Friday? (Probably no)', promptVi: 'Thứ Sáu này bạn có làm muộn không? (Chắc là không)', sampleAnswerEn: "I probably won't work late this Friday.", sampleAnswerVi: 'Chắc là thứ Sáu này mình không làm muộn đâu.', targetSeconds: 4 },
      ],
    },
    {
      dayNumber: 7,
      slug: 'w77-roleplay',
      title: { vi: 'Nhập vai: Bàn kế hoạch cuối tuần với bạn', en: 'Role-Play: Planning the Weekend' },
      subtitle: { vi: 'Hội thoại 4 lượt dùng might, probably và V-ing', en: '4-turn dialogue mixing might, probably & -ing' },
      goal: {
        vi: 'Trao đổi kế hoạch cuối tuần tự nhiên, biết từ chối khéo hoặc để ngỏ bằng might.',
        en: 'Discuss weekend plans naturally using fixed and flexible phrases.',
      },
      intro: {
        vi: 'Cùng bạn thân Claire bàn xem thứ Bảy và Chủ Nhật tuần này hai đứa sẽ làm gì nhé!',
        en: 'Chat with your friend Claire about what you are both doing this weekend!',
      },
      vocab: [
        { en: 'keep me posted', ipa: '/kiːp miː ˈpoʊ.stɪd/', vi: 'có gì nhắn báo mình nhé', example: 'Keep me posted if your plan changes!' },
      ],
      patterns: [
        {
          en: "I'm [visiting…] on Saturday, so I might [be free] on Sunday.",
          vi: 'Thứ Bảy mình [đi thăm…], nên Chủ Nhật có lẽ mình [sẽ rảnh].',
        },
      ],
      pronunciation: [
        {
          sound: 'keep me posted',
          tip: {
            vi: 'Posted nhấn âm đầu PỐU-stịt, bật nhẹ /t/ cuối.',
            en: 'Stress PO in POST-ed.',
          },
          example: 'keep me posted · definitely',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hey! What are your plans for this weekend?' },
        { speaker: 'B', text: "On Saturday, I'm helping my parents move, so I'm busy all day." },
        { speaker: 'A', text: 'No worries! What about Sunday afternoon?' },
        { speaker: 'B', text: "I'll probably be free after 2 p.m. We might grab coffee near the lake!" },
      ],
      missionSteps: [
        { vi: 'Hoàn thành đóng vai với Claire và tự chấm điểm.', en: 'Finish the role-play with Claire and self-rate.' },
      ],
      voicePromptEn: "On Saturday I'm busy, but on Sunday I'll probably be free. We might grab coffee!",
      voicePromptVi: 'Thứ Bảy mình bận rồi, nhưng Chủ Nhật chắc mình rảnh. Mình có thể đi uống cà phê!',
      nextDayTeaser: { vi: 'Tuần 78: Câu điều kiện loại 1 (If it rains, I’ll…)!', en: 'Week 78: First Conditional (If it rains, I’ll…)!' },
      rolePlay: {
        scenario: { vi: 'Bàn kế hoạch cuối tuần với bạn thân Claire.', en: 'Planning the weekend with your friend Claire.' },
        partnerName: 'Claire',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Hey! Are you free this Saturday morning? A few of us are going cycling.', vi: 'Này! Sáng thứ Bảy này bạn rảnh không? Nhóm mình định đi đạp xe.' },
          { speaker: 'learner', en: "I'm actually meeting my cousin on Saturday morning, so I can't make it.", vi: 'Thứ Bảy sáng mình hẹn gặp anh họ rồi, nên mình không đi được.' },
          { speaker: 'partner', en: 'Got it! What about Sunday? Do you have anything fixed?', vi: 'Hiểu rồi! Thế còn Chủ Nhật thì sao? Bạn có lịch gì chốt chưa?' },
          { speaker: 'learner', en: "Nothing fixed yet. I'll probably stay in the city, and I might join you for coffee!", vi: 'Chưa chốt gì cả. Chắc mình ở lại thành phố, và có lẽ sẽ gặp bạn uống cà phê!' },
        ],
      },
      rubricCriteria: [
        { id: 'w77-c1', label: { vi: 'Dùng đúng Hiện tại tiếp diễn cho việc đã chốt', en: 'Used -ing for fixed plans' }, description: { vi: 'Tự đánh giá mức độ trôi chảy khi thực hành.', en: 'Self-assess your fluency during practice.' }, maxPoints: 5 },
        { id: 'w77-c2', label: { vi: 'Dùng mượt probably & might cho việc chưa chắc', en: 'Used probably & might naturally' }, description: { vi: 'Tự đánh giá mức độ trôi chảy khi thực hành.', en: 'Self-assess your fluency during practice.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_78 = buildWeekLessons({
  weekNumber: 78,
  level: 'Level A1→A2',
  weekTitleVi: 'Câu điều kiện loại 1',
  weekTitleEn: 'First Conditional: If it rains, I’ll…',
  days: [
    {
      dayNumber: 1,
      slug: 'w78-first-conditional-basics',
      title: { vi: 'Nếu… thì sẽ… (If + Hiện tại, will…)', en: 'If + Present, will… (Real Possibilities)' },
      subtitle: { vi: 'If it rains, I’ll stay home / If I have time, I’ll call you', en: 'Talk about real future possibilities' },
      goal: {
        vi: 'Nói thành thạo câu điều kiện loại 1 cho tình huống có thật ở tương lai.',
        en: 'Use First Conditional accurately for real future situations.',
      },
      intro: {
        vi: 'Quy tắc vàng: mệnh đề sau "If" luôn chia Hiện tại đơn (KHÔNG dùng will sau If!), còn vế kết quả mới dùng "will / ’ll".',
        en: 'Golden rule: use Present Simple after "If" (never "will" after If!), and use "will / ’ll" in the result clause.',
      },
      vocab: [
        { en: 'umbrella', ipa: '/ʌmˈbrel.ə/', vi: 'cái ô / cây dù', example: "If it rains, I'll take an umbrella." },
        { en: 'traffic jam', ipa: '/ˈtræf.ɪk dʒæm/', vi: 'kẹt xe', example: "If there's a traffic jam, we'll be late." },
        { en: 'miss the bus', ipa: '/mɪs ðə bʌs/', vi: 'lỡ xe buýt', example: "If we don't hurry, we'll miss the bus." },
        { en: 'on time', ipa: '/ɑːn taɪm/', vi: 'đúng giờ', example: "If you leave now, you'll arrive on time." },
      ],
      patterns: [
        {
          en: "If [it rains], I'll [take a taxi].",
          vi: 'Nếu [trời mưa], mình sẽ [bắt taxi].',
        },
        {
          en: "If I [have time tonight], I'll [call you].",
          vi: 'Nếu [tối nay có thời gian], mình sẽ [gọi cho bạn].',
        },
      ],
      pronunciation: [
        {
          sound: "If it rains /ɪf ɪt reɪnz/ · I'll /aɪl/",
          tip: {
            vi: "Nối mượt If‿it (i-fịt). Đừng quên âm /l/ nhẹ ở cuối I'll (ai-ồ).",
            en: "Link If‿it smoothly, and keep a light /l/ in I'll.",
          },
          example: "If it rains, I'll stay home",
        },
      ],
      audioLines: [
        "If it rains this afternoon, I'll work from a café near home.",
        "If I finish early, I'll pick up some groceries on the way back.",
        "If we don't leave before 5, we'll hit heavy traffic.",
        "I'll text you as soon as I arrive if you want.",
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và để ý vế If không có will.', en: 'Listen and notice there is no will in the If clause.' },
        { vi: 'Thu âm 2 câu điều kiện của riêng bạn về thời tiết hoặc công việc hôm nay.', en: 'Record 2 First Conditional sentences about your day.' },
      ],
      voicePromptEn: "If it rains today, I'll take a taxi. If I finish early, I'll cook dinner.",
      voicePromptVi: 'Nếu hôm nay trời mưa, mình sẽ đi taxi. Nếu xong việc sớm, mình sẽ nấu bữa tối.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe sâu thương lượng & điều kiện trong cuộc sống!', en: 'Day 2: Listening to everyday deals & conditions!' },
    },
    {
      dayNumber: 2,
      slug: 'w78-deals-conditions-listening',
      title: { vi: 'Nghe sâu: Điều kiện & Phương án dự phòng', en: 'Deep Listening: Backup Plans & Deals' },
      subtitle: { vi: 'If you book today, you’ll get… / If it’s full…', en: 'Catch conditions and outcomes in conversations' },
      goal: {
        vi: 'Nghe hiểu các điều kiện ưu đãi, đặt chỗ và phương án dự phòng.',
        en: 'Understand booking conditions, discounts, and backup options.',
      },
      intro: {
        vi: 'Nghe nhân viên tư vấn giải thích điều kiện đặt tour và cách xử lý nếu thời tiết xấu nhé!',
        en: 'Listen to a travel agent explain booking terms and bad-weather backup plans!',
      },
      vocab: [
        { en: 'discount', ipa: '/ˈdɪs.kaʊnt/', vi: 'giảm giá', example: "If you book today, you'll get a 10% discount." },
        { en: 'refund', ipa: '/ˈriː.fʌnd/', vi: 'hoàn tiền', example: "If the tour is canceled, you'll get a full refund." },
        { en: 'reschedule', ipa: '/ˌriːˈskedʒ.uːl/', vi: 'đổi lịch', example: "We'll reschedule if the sea is rough." },
      ],
      patterns: [
        {
          en: "If you [book online], you'll [save 10%].",
          vi: 'Nếu bạn [đặt trực tuyến], bạn sẽ [tiết kiệm được 10%].',
        },
      ],
      pronunciation: [
        {
          sound: 'discount /ˈdɪs.kaʊnt/ · refund /ˈriː.fʌnd/',
          tip: {
            vi: 'Khi là danh từ, cả discount (ĐÍS-khao-nờt) và refund (RÍ-făn-đờ) đều nhấn âm 1.',
            en: 'As nouns, both DIS-count and RE-fund stress the first syllable.',
          },
          example: '10% discount · full refund',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hi, I want to book the island boat trip for tomorrow. Is there any discount?' },
        { speaker: 'B', text: "Yes! If you book for four people today, you'll get 15% off." },
        { speaker: 'A', text: 'Sounds good. What happens if it rains heavily tomorrow?' },
        { speaker: 'B', text: "If the weather is bad, we'll move your trip to Sunday or give you a full refund." },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu hỏi bên dưới.', en: 'Listen and answer the 2 quiz questions.' },
      ],
      voicePromptEn: "If you book today, you'll get 15% off. If it rains, we'll give you a full refund.",
      voicePromptVi: 'Nếu bạn đặt hôm nay, bạn sẽ được giảm 15%. Nếu trời mưa, chúng tôi sẽ hoàn tiền 100%.',
      nextDayTeaser: { vi: 'Ngày 3: Nghe lời khuyên & cảnh báo với If…!', en: 'Day 3: Advice & warnings with If…!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe kỹ điều kiện giảm giá và hoàn tiền.', en: 'Listen for the discount and refund conditions.' },
        items: [
          {
            id: 'w78d2-q1',
            question: { vi: 'Điều kiện để được giảm 15% là gì?', en: 'How do you get 15% off?' },
            options: ['Đặt trước 1 tuần', 'Đặt cho 4 người ngay hôm nay', 'Thanh toán bằng tiền mặt'],
            correctIndex: 1,
            explanation: { vi: 'Nhân viên nói: "If you book for four people today, you\'ll get 15% off."', en: 'Book for four people today.' },
          },
          {
            id: 'w78d2-q2',
            question: { vi: 'Nếu ngày mai thời tiết xấu thì sao?', en: 'What happens if the weather is bad tomorrow?' },
            options: ['Bị mất tiền cọc', 'Đổi sang Chủ Nhật hoặc hoàn tiền đủ', 'Chuyển sang đi xe buýt'],
            correctIndex: 1,
            explanation: { vi: 'Nhân viên nói: "we\'ll move your trip to Sunday or give you a full refund."', en: 'Move to Sunday or full refund.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'w78-warnings-unless-listening',
      title: { vi: 'Nghe sâu: Lời khuyên, cảnh báo & Nếu không (If… not)', en: 'Deep Listening: Advice & Warnings' },
      subtitle: { vi: 'If you don’t…, you’ll… / Unless…', en: 'Understand warnings and cause-effect advice' },
      goal: {
        vi: 'Nghe hiểu câu điều kiện phủ định dùng để nhắc nhở hoặc cảnh báo nhẹ nhàng.',
        en: 'Catch negative conditionals used for friendly reminders and warnings.',
      },
      intro: {
        vi: 'Khi muốn nhắc ai đó "Nếu không làm X thì sẽ bị Y", tiếng Anh dùng "If you don’t…" rất tự nhiên.',
        en: 'To warn someone gently ("If you don’t do X, Y will happen"), use "If you don’t…" naturally.',
      },
      vocab: [
        { en: 'charge', ipa: '/tʃɑːrdʒ/', vi: 'sạc pin', example: "If you don't charge your phone, it'll die." },
        { en: 'run out of', ipa: '/rʌn aʊt ʌv/', vi: 'hết sạch', example: "We'll run out of gas soon." },
        { en: 'catch a cold', ipa: '/kætʃ ə koʊld/', vi: 'bị cảm lạnh', example: "Wear a jacket, or you'll catch a cold." },
      ],
      patterns: [
        {
          en: "If you don't [wear a coat], you'll [catch a cold].",
          vi: 'Nếu bạn không [mặc áo khoác], bạn sẽ [bị cảm lạnh] đấy.',
        },
      ],
      pronunciation: [
        {
          sound: "If you don't /ɪf juː doʊnt/",
          tip: {
            vi: "Không cần đọc nặng /t/ cuối don't trước phụ âm, đọc lướt 'đôn'.",
            en: "Keep the /t/ in don't soft before a consonant.",
          },
          example: "If you don't hurry · run out of",
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Are we ready to drive to the mountains?' },
        { speaker: 'B', text: "Almost! Wait—if we don't get gas now, we'll run out on the highway." },
        { speaker: 'A', text: 'Good catch. Also, did you pack a jacket?' },
        { speaker: 'B', text: "Yes, the air gets cold at night. If you don't wear one, you'll freeze!" },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời câu hỏi kiểm tra.', en: 'Listen and complete the quiz.' },
      ],
      voicePromptEn: "If we don't get gas now, we'll run out. If you don't wear a jacket, you'll get cold.",
      voicePromptVi: 'Nếu giờ không đổ xăng, chúng ta sẽ hết xăng giữa đường. Nếu không mặc áo khoác, bạn sẽ lạnh đấy.',
      nextDayTeaser: { vi: 'Ngày 4: Đảo vế câu điều kiện & dùng can / should!', en: 'Day 4: Flipping clauses & using can / should!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe 2 lời nhắc trước chuyến đi.', en: 'Listen for the two pre-trip reminders.' },
        items: [
          {
            id: 'w78d3-q1',
            question: { vi: 'Họ cần làm gì ngay trước khi lên cao tốc?', en: 'What do they need to do before the highway?' },
            options: ['Mua đồ ăn', 'Đổ xăng', 'Rửa xe'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói: "if we don\'t get gas now, we\'ll run out on the highway."', en: 'Get gas so they do not run out.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'w78-flipped-conditional-listening',
      title: { vi: 'Nghe sâu: Đảo vế & dùng can / should trong câu điều kiện', en: 'Deep Listening: Flipped Clauses & Modals' },
      subtitle: { vi: 'You can call me if… / If you’re tired, you should…', en: 'Vary your conditional sentences naturally' },
      goal: {
        vi: 'Nghe hiểu câu điều kiện khi vế If đứng ở cuối câu và khi kết hợp với can / should.',
        en: 'Understand conditionals when "if" comes second or uses can/should.',
      },
      intro: {
        vi: 'Không phải lúc nào "If" cũng đứng đầu câu! Khi "if" đứng giữa câu, ta không cần dấu phẩy và nghe rất tự nhiên.',
        en: 'You can put the "if" clause second for variety—and swap "will" for "can" or "should" to give advice!',
      },
      vocab: [
        { en: 'reach out', ipa: '/riːtʃ aʊt/', vi: 'liên hệ', example: 'You can reach out to me if you need help.' },
        { en: 'take a break', ipa: '/teɪk ə breɪk/', vi: 'nghỉ giải lao', example: "If you feel tired, you should take a break." },
      ],
      patterns: [
        {
          en: 'You can [text me] if you [get lost].',
          vi: 'Bạn có thể [nhắn tin cho mình] nếu bạn [bị lạc].',
        },
        {
          en: 'If you [have a headache], you should [drink some water].',
          vi: 'Nếu bạn [đau đầu], bạn nên [uống chút nước].',
        },
      ],
      pronunciation: [
        {
          sound: 'should /ʃʊd/ · reach out /riːtʃ aʊt/',
          tip: {
            vi: 'Should không đọc âm /l/, đọc gọn là /ʃʊd/. Nối reach‿out.',
            en: 'The L in should is silent (/ʃʊd/). Link reach‿out.',
          },
          example: 'you should rest · reach out to me',
        },
      ],
      audioLines: [
        { speaker: 'A', text: "I'm nervous about my first day at the new office tomorrow." },
        { speaker: 'B', text: "Don't worry! You can call me at lunch if you feel stressed." },
        { speaker: 'A', text: 'Thanks! What if I forget someone’s name?' },
        { speaker: 'B', text: 'If you forget a name, you should just smile and ask politely.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và hoàn thành bài kiểm tra.', en: 'Listen and complete the listening check.' },
      ],
      voicePromptEn: 'You can call me if you need help. If you feel stressed, you should take a deep breath.',
      voicePromptVi: 'Bạn có thể gọi mình nếu cần giúp. Nếu thấy căng thẳng, bạn nên hít thở sâu.',
      nextDayTeaser: { vi: 'Ngày 5: Nói về mục tiêu & thói quen bằng câu điều kiện!', en: 'Day 5: Talking about goals with First Conditional!' },
      listeningQuiz: {
        instruction: { vi: 'Người B khuyên gì cho ngày đi làm đầu tiên?', en: 'What advice does Speaker B give?' },
        items: [
          {
            id: 'w78d4-q1',
            question: { vi: 'Nếu quên tên đồng nghiệp thì nên làm gì?', en: 'What should Speaker A do if they forget a name?' },
            options: ['Giả vờ như nhớ', 'Mỉm cười và hỏi lại lịch sự', 'Hỏi người khác sau'],
            correctIndex: 1,
            explanation: { vi: 'Người B khuyên: "If you forget a name, you should just smile and ask politely."', en: 'Smile and ask politely.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'w78-goals-conditional-speaking',
      title: { vi: 'Nói liền mạch: Kế hoạch & Phương án A–B', en: 'Connected Speech: Plan A & Plan B' },
      subtitle: { vi: 'Ghép 3 câu điều kiện để nêu giải pháp chủ động', en: 'Link 3 conditionals to present proactive solutions' },
      goal: {
        vi: 'Trình bày được kế hoạch A và phương án B trong 3–4 câu trôi chảy.',
        en: 'Present Plan A and Plan B smoothly in 3–4 sentences.',
      },
      intro: {
        vi: 'Trong công việc và đời sống, người nói tiếng Anh hay luôn có phương án dự phòng: "Nếu A xảy ra, tôi sẽ làm B."',
        en: 'Great communicators always share a backup plan: "If A happens, I’ll do B."',
      },
      vocab: [
        { en: 'backup plan', ipa: '/ˈbæk.ʌp plæn/', vi: 'phương án dự phòng', example: 'Always have a backup plan.' },
        { en: 'outdoors', ipa: '/ˌaʊtˈdɔːrz/', vi: 'ngoài trời', example: "If it's sunny, we'll eat outdoors." },
      ],
      patterns: [
        {
          en: "If [everything goes well], we'll [meet outside]. If [it rains], we can [move inside].",
          vi: 'Nếu [mọi thứ suôn sẻ], mình sẽ [gặp ngoài trời]. Nếu [trời mưa], mình có thể [chuyển vào trong].',
        },
      ],
      pronunciation: [
        {
          sound: 'backup plan /ˈbæk.ʌp plæn/',
          tip: {
            vi: 'Nối nhẹ chữ k của back sang up: béc-kắp.',
            en: 'Link the /k/ in back to up: BACK-up.',
          },
          example: 'backup plan · outdoors',
        },
      ],
      audioLines: [
        "Here is our plan for Saturday's team lunch.",
        "If the weather is nice, we'll sit outdoors at the garden restaurant.",
        "If it rains, we'll move to the café across the street.",
        "And if anyone arrives late, we'll save a seat for them.",
      ],
      missionSteps: [
        { vi: 'Thu âm 3 câu trình bày phương án A và B cho cuối tuần của bạn.', en: 'Record 3 sentences sharing Plan A and Plan B for your weekend.' },
      ],
      voicePromptEn: "If the weather is nice, I'll go jogging. If it rains, I'll work out at home instead.",
      voicePromptVi: 'Nếu trời đẹp, mình sẽ đi chạy bộ. Nếu trời mưa, mình sẽ tập ở nhà thay thế.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill câu điều kiện loại 1!', en: 'Day 6: First Conditional Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'w78-speed-drill',
      title: { vi: 'Phản xạ nhanh: Nếu… thì sẽ…', en: 'Speed Drill: First Conditional' },
      subtitle: { vi: 'Bật câu điều kiện trong 5 giây không dùng nhầm will sau If', en: '5-second conditionals without putting will after If' },
      goal: {
        vi: 'Phản xạ đúng ngữ pháp If + Hiện tại đơn, will + V trong 5 giây.',
        en: 'Produce accurate First Conditional sentences within 5 seconds.',
      },
      intro: {
        vi: 'Luyện phản xạ nhanh 4 tình huống để không bao giờ nói nhầm "If it will rain" nữa nhé!',
        en: 'Drill 4 rapid prompts so you never accidentally say "If it will rain"!',
      },
      vocab: [
        { en: 'oversleep', ipa: '/ˌoʊ.vɚˈsliːp/', vi: 'ngủ quên', example: "If I oversleep, I'll miss the train." },
      ],
      patterns: [
        {
          en: "If [S + V(s/es)], [S + will / can / should + V].",
          vi: 'Nếu […], thì [sẽ / có thể / nên …].',
        },
      ],
      pronunciation: [
        {
          sound: "If I'm /ɪf aɪm/",
          tip: {
            vi: "Nối mượt If‿I'm (i-phai-m).",
            en: "Link If‿I'm smoothly.",
          },
          example: "If I'm late · If I oversleep",
        },
      ],
      audioLines: [
        "If I miss the bus, I'll take a Grab bike to the office.",
      ],
      missionSteps: [
        { vi: 'Hoàn thành 4 tình huống phản xạ nhanh.', en: 'Finish all 4 Speed Drill prompts.' },
      ],
      voicePromptEn: "If I oversleep tomorrow, I'll take a taxi so I won't be late.",
      voicePromptVi: 'Nếu ngày mai mình ngủ quên, mình sẽ đi taxi để không bị trễ.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai bàn phương án sự kiện!', en: 'Day 7: Event Backup Plan Role-Play!' },
      speedDrill: [
        { id: 'w78-sd1', promptEn: 'What will you do if it rains this evening?', promptVi: 'Nếu tối nay trời mưa bạn sẽ làm gì?', sampleAnswerEn: "If it rains, I'll order food and stay home.", sampleAnswerVi: 'Nếu trời mưa, mình sẽ đặt đồ ăn và ở nhà.', targetSeconds: 5 },
        { id: 'w78-sd2', promptEn: 'What if you finish work early today?', promptVi: 'Nếu hôm nay xong việc sớm thì sao?', sampleAnswerEn: "If I finish early, I'll go to the gym.", sampleAnswerVi: 'Nếu xong sớm, mình sẽ đi tập gym.', targetSeconds: 5 },
        { id: 'w78-sd3', promptEn: 'Warn a friend: no jacket → catch a cold.', promptVi: 'Nhắc bạn: không mặc áo khoác → bị cảm lạnh.', sampleAnswerEn: "If you don't wear a jacket, you'll catch a cold.", sampleAnswerVi: 'Nếu cậu không mặc áo khoác, cậu sẽ bị cảm đấy.', targetSeconds: 5 },
        { id: 'w78-sd4', promptEn: 'Offer help: call me if you get lost.', promptVi: 'Đề nghị giúp: gọi cho mình nếu bị lạc.', sampleAnswerEn: 'You can call me if you get lost.', sampleAnswerVi: 'Bạn có thể gọi cho mình nếu bị lạc nhé.', targetSeconds: 4 },
      ],
    },
    {
      dayNumber: 7,
      slug: 'w78-roleplay',
      title: { vi: 'Nhập vai: Chuẩn bị sự kiện & Phương án dự phòng', en: 'Role-Play: Event Planning & Backups' },
      subtitle: { vi: 'Hội thoại 4 lượt thống nhất phương án A và B', en: '4-turn event planning dialogue' },
      goal: {
        vi: 'Thảo luận kịch bản thời tiết và giải pháp dự phòng trôi chảy bằng câu điều kiện loại 1.',
        en: 'Discuss weather scenarios and backup plans fluently using First Conditional.',
      },
      intro: {
        vi: 'Bạn và đồng nghiệp Ben đang chuẩn bị buổi tiệc nhỏ ngoài trời cho công ty. Cùng chốt phương án nhé!',
        en: 'You and colleague Ben are organizing a small outdoor company gathering. Let’s finalize the backup plan!',
      },
      vocab: [
        { en: 'set up', ipa: '/set ʌp/', vi: 'bày trí / dựng lên', example: "We'll set up the tables at 4 p.m." },
      ],
      patterns: [
        {
          en: "If [it's sunny], we'll [set up outside]. If [not], we'll [use the meeting room].",
          vi: 'Nếu [trời nắng], mình sẽ [bày ngoài trời]. Nếu [không], mình sẽ [dùng phòng họp].',
        },
      ],
      pronunciation: [
        {
          sound: 'set up /set ʌp/',
          tip: {
            vi: 'Nối /t/ của set sang up (ở Mỹ đọc nhẹ như se-đắp).',
            en: 'Flap the /t/ in set‿up like /sedʌp/.',
          },
          example: 'set up · backup plan',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Are we ready for the team party tomorrow?' },
        { speaker: 'B', text: "Yes! If it's sunny, we'll set up the tables in the garden." },
        { speaker: 'A', text: 'What if it starts raining at 5 p.m.?' },
        { speaker: 'B', text: "If it rains, we'll move everything into the big meeting room." },
      ],
      missionSteps: [
        { vi: 'Hoàn thành đóng vai với Ben và tự đánh giá.', en: 'Complete the role-play with Ben and self-rate.' },
      ],
      voicePromptEn: "If it's sunny, we'll set up in the garden. If it rains, we'll move inside.",
      voicePromptVi: 'Nếu trời nắng, mình sẽ bày ở vườn. Nếu trời mưa, mình sẽ chuyển vào trong.',
      nextDayTeaser: { vi: 'Tuần 79: Quy định & Nghĩa vụ (have to / mustn’t / allowed to)!', en: 'Week 79: Rules & Obligations!' },
      rolePlay: {
        scenario: { vi: 'Chuẩn bị buổi tiệc công ty và thống nhất phương án dự phòng với Ben.', en: 'Organizing a company party and backup plan with Ben.' },
        partnerName: 'Ben',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Hey! Everything looks good for Friday’s rooftop party, right?', vi: 'Này! Mọi thứ cho buổi tiệc sân thượng thứ Sáu ổn hết rồi chứ?' },
          { speaker: 'learner', en: "Mostly yes! If the weather stays nice, we'll set up on the rooftop at 5.", vi: 'Gần như xong rồi! Nếu thời tiết đẹp, 5 giờ mình sẽ bày trí trên sân thượng.' },
          { speaker: 'partner', en: 'Smart. What will we do if it suddenly rains?', vi: 'Hay đấy. Thế nếu trời bất chợt mưa thì mình làm sao?' },
          { speaker: 'learner', en: "If it rains, we'll move to the second-floor lounge. And if more people come, we can order extra pizza!", vi: 'Nếu trời mưa, mình sẽ chuyển xuống phòng sinh hoạt tầng 2. Còn nếu đông người hơn, mình có thể đặt thêm pizza!' },
        ],
      },
      rubricCriteria: [
        { id: 'w78-c1', label: { vi: 'Chia đúng If + Hiện tại đơn (không dùng will sau If)', en: 'Used Present Simple after If (no will)' }, description: { vi: 'Tự đánh giá mức độ trôi chảy khi thực hành.', en: 'Self-assess your fluency during practice.' }, maxPoints: 5 },
        { id: 'w78-c2', label: { vi: 'Nêu được phương án dự phòng rõ ràng bằng will / can', en: 'Gave clear backup outcomes with will / can' }, description: { vi: 'Tự đánh giá mức độ trôi chảy khi thực hành.', en: 'Self-assess your fluency during practice.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_79 = buildWeekLessons({
  weekNumber: 79,
  level: 'Level A1→A2',
  weekTitleVi: 'Quy định & Nghĩa vụ',
  weekTitleEn: 'Rules & Obligations: have to / mustn’t / allowed to',
  days: [
    {
      dayNumber: 1,
      slug: 'w79-have-to-mustnt-rules',
      title: { vi: 'Phải làm vs. Cấm làm (have to / mustn’t / don’t have to)', en: 'Obligation vs. Prohibition (have to / mustn’t / don’t have to)' },
      subtitle: { vi: 'have to, don’t have to, mustn’t, allowed to', en: 'Distinguish required, optional, and forbidden rules' },
      goal: {
        vi: 'Phân biệt rạch ròi giữa "không cần phải" (don’t have to) và "cấm không được" (mustn’t).',
        en: 'Clearly distinguish "not necessary" (don’t have to) from "forbidden" (mustn’t).',
      },
      intro: {
        vi: 'Đây là điểm hay nhầm nhất ở A2: "don’t have to" nghĩa là không bắt buộc (làm cũng được, không làm cũng chẳng sao), còn "mustn’t" là CẤM tuyệt đối!',
        en: 'Key A2 distinction: "don’t have to" means optional (no need to), while "mustn’t" means strictly forbidden!',
      },
      vocab: [
        { en: 'have to', ipa: '/ˈhæf.tə/', vi: 'phải (bắt buộc)', example: 'You have to wear a helmet.' },
        { en: "don't have to", ipa: '/doʊnt ˈhæf.tə/', vi: 'không cần phải (tùy ý)', example: "You don't have to wear a suit." },
        { en: "mustn't", ipa: '/ˈmʌs.ənt/', vi: 'không được phép (cấm)', example: "You mustn't smoke in here." },
        { en: 'be allowed to', ipa: '/biː əˈlaʊd tuː/', vi: 'được phép', example: 'Are we allowed to take photos?' },
      ],
      patterns: [
        {
          en: 'You have to [check in early], but you don’t have to [print your ticket].',
          vi: 'Bạn phải [làm thủ tục sớm], nhưng không cần phải [in vé giấy].',
        },
        {
          en: "You mustn't [park here] / You aren't allowed to [bring food inside].",
          vi: 'Bạn không được [đỗ xe ở đây] / Bạn không được phép [mang đồ ăn vào trong].',
        },
      ],
      pronunciation: [
        {
          sound: "have to /ˈhæf.tə/ · mustn't /ˈmʌs.ənt/",
          tip: {
            vi: "Have to khi nói nhanh đọc là HÁF-tờ (âm /f/). Mustn't có chữ t ở giữa bị câm: MÁ-sờnt.",
            en: "Pronounce have to as /ˈhæf.tə/ with /f/. The first t in mustn't is silent: /ˈmʌs.ənt/.",
          },
          example: "have to · don't have to · mustn't",
        },
      ],
      audioLines: [
        'Welcome to our coworking space! Here are a few quick rules.',
        'You have to scan your keycard at the front door.',
        "You don't have to book a desk—just sit anywhere in the open area.",
        "However, you mustn't take loud phone calls in the quiet zone.",
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu nội quy không gian làm việc chung.', en: 'Listen to the 4 coworking space rules.' },
        { vi: 'Thu âm 2 câu về nội quy ở công ty hoặc trường học của bạn.', en: 'Record 2 sentences about rules at your workplace or school.' },
      ],
      voicePromptEn: "At work, we have to arrive before 9, but we don't have to wear a uniform.",
      voicePromptVi: 'Ở chỗ làm, chúng tôi phải đến trước 9 giờ, nhưng không cần phải mặc đồng phục.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe nội quy sân bay & bảo tàng!', en: 'Day 2: Listening to airport & museum rules!' },
    },
    {
      dayNumber: 2,
      slug: 'w79-museum-airport-rules-listening',
      title: { vi: 'Nghe sâu: Quy định tại bảo tàng & điểm tham quan', en: 'Deep Listening: Museum & Venue Rules' },
      subtitle: { vi: 'allowed to, mustn’t, have to leave bags', en: 'Catch what is allowed and what is forbidden' },
      goal: {
        vi: 'Nghe hiểu thông báo quy định tại nơi công cộng (bảo tàng, triển lãm, rạp chiếu).',
        en: 'Understand public venue rules (museums, galleries, theaters).',
      },
      intro: {
        vi: 'Nghe hướng dẫn viên bảo tàng dặn dò khách trước khi vào khu trưng bày nhé!',
        en: 'Listen to a museum guide briefing visitors before entering the gallery!',
      },
      vocab: [
        { en: 'flash', ipa: '/flæʃ/', vi: 'đèn flash máy ảnh', example: "You mustn't use flash photography." },
        { en: 'locker', ipa: '/ˈlɑː.kɚ/', vi: 'tủ khóa giữ đồ', example: 'You have to put big backpacks in a locker.' },
        { en: 'entry fee', ipa: '/ˈen.tri fiː/', vi: 'vé vào cổng', example: 'Students don’t have to pay the entry fee.' },
      ],
      patterns: [
        {
          en: 'Visitors are allowed to [take photos], as long as they [turn off the flash].',
          vi: 'Khách tham quan được phép [chụp ảnh], miễn là [tắt đèn flash].',
        },
      ],
      pronunciation: [
        {
          sound: 'allowed to /əˈlaʊd tə/',
          tip: {
            vi: 'Allowed nhấn âm 2 LAUD (ơ-LAO-đờ), nối nhẹ sang to.',
            en: 'Stress LOUD in al-LOWED.',
          },
          example: 'allowed to · not allowed to',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Excuse me, are we allowed to bring backpacks and water bottles inside?' },
        { speaker: 'B', text: "You have to leave big backpacks in the free lockers, but you can bring water." },
        { speaker: 'A', text: 'Got it. And can I take pictures of the paintings?' },
        { speaker: 'B', text: "Yes, you're allowed to take photos, but you mustn't use flash or touch the art." },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời câu hỏi kiểm tra.', en: 'Listen and answer the quiz.' },
      ],
      voicePromptEn: "You're allowed to take photos, but you mustn't use flash. You have to leave big bags in a locker.",
      voicePromptVi: 'Bạn được phép chụp ảnh, nhưng không được bật flash. Bạn phải gửi balo lớn ở tủ khóa.',
      nextDayTeaser: { vi: 'Ngày 3: Nghe quy định công ty & giờ làm việc!', en: 'Day 3: Office & remote work rules!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đúng những gì được phép và bị cấm tại bảo tàng.', en: 'Identify what is allowed and what is forbidden.' },
        items: [
          {
            id: 'w79d2-q1',
            question: { vi: 'Khách có được mang nước vào không?', en: 'Can visitors bring water inside?' },
            options: ['Không, bị cấm hoàn toàn', 'Có, được mang nước nhưng phải gửi balo lớn', 'Phải mua nước ở quầy'],
            correctIndex: 1,
            explanation: { vi: 'Nhân viên nói: "leave big backpacks in the free lockers, but you can bring water."', en: 'Allowed to bring water, but big backpacks go in lockers.' },
          },
          {
            id: 'w79d2-q2',
            question: { vi: 'Điều gì bị cấm khi chụp ảnh?', en: 'What is forbidden when taking photos?' },
            options: ['Dùng điện thoại', 'Bật đèn flash và chạm vào tranh', 'Chụp ảnh chân dung'],
            correctIndex: 1,
            explanation: { vi: 'Nhân viên nói: "you mustn\'t use flash or touch the art."', en: 'No flash and no touching the art.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'w79-workplace-rules-listening',
      title: { vi: 'Nghe sâu: Nội quy công sở & Làm việc từ xa', en: 'Deep Listening: Office & Remote Work Rules' },
      subtitle: { vi: 'dress code, badge, work from home', en: 'Understand workplace expectations' },
      goal: {
        vi: 'Nghe hiểu các quy định về trang phục, thẻ ra vào và làm việc từ xa.',
        en: 'Understand dress code, badge, and remote work policies.',
      },
      intro: {
        vi: 'Ngày đầu đi làm ở công ty mới, nghe chị HR giới thiệu những gì bắt buộc và những gì thoải mái nhé!',
        en: 'On your first day at a new company, listen to HR explain what is required vs. flexible!',
      },
      vocab: [
        { en: 'dress code', ipa: '/ˈdres koʊd/', vi: 'quy định trang phục', example: 'We have a casual dress code.' },
        { en: 'ID badge', ipa: '/ˌaɪˈdiː bædʒ/', vi: 'thẻ nhân viên', example: 'You have to wear your ID badge.' },
        { en: 'overtime', ipa: '/ˈoʊ.vɚ.taɪm/', vi: 'làm thêm giờ', example: "You don't have to work overtime." },
      ],
      patterns: [
        {
          en: 'Everyone has to [log in by 9], but we don’t have to [wear a tie].',
          vi: 'Mọi người đều phải [đăng nhập trước 9 giờ], nhưng không cần phải [đeo cà vạt].',
        },
      ],
      pronunciation: [
        {
          sound: 'has to /ˈhæs.tə/',
          tip: {
            vi: 'Giống have to đọc thành /f/, thì has to đọc thành /s/: HÁS-tờ.',
            en: 'Pronounce has to with /s/: /ˈhæs.tə/.',
          },
          example: 'has to · have to · dress code',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Welcome to the team! Let me share how things work here.' },
        { speaker: 'B', text: 'Thanks! Do I have to come to the office every day?' },
        { speaker: 'A', text: "No, you don't have to come in on Fridays—everyone can work from home." },
        { speaker: 'B', text: 'Awesome. And is there a strict dress code?' },
        { speaker: 'A', text: "Not really. You just have to wear your ID badge, and you mustn't share your password with anyone." },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm bài kiểm tra.', en: 'Listen and complete the quiz.' },
      ],
      voicePromptEn: "We don't have to go to the office on Fridays, but we have to wear our ID badge.",
      voicePromptVi: 'Thứ Sáu chúng tôi không phải lên văn phòng, nhưng phải đeo thẻ nhân viên.',
      nextDayTeaser: { vi: 'Ngày 4: Hỏi xin phép lịch sự (Are we allowed to…?)!', en: 'Day 4: Asking politely for permission!' },
      listeningQuiz: {
        instruction: { vi: 'Kiểm tra nội quy công ty mới.', en: 'Check the new company policies.' },
        items: [
          {
            id: 'w79d3-q1',
            question: { vi: 'Thứ Sáu nhân viên có phải lên văn phòng không?', en: 'Do employees have to come in on Fridays?' },
            options: ['Có, bắt buộc', 'Không, có thể làm việc tại nhà', 'Chỉ làm nửa ngày'],
            correctIndex: 1,
            explanation: { vi: 'Chị HR nói: "you don\'t have to come in on Fridays—everyone can work from home."', en: 'They can work from home on Fridays.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'w79-asking-permission-listening',
      title: { vi: 'Nghe sâu: Hỏi xin phép & Quy định chung cư / phòng trọ', en: 'Deep Listening: Asking Permission & House Rules' },
      subtitle: { vi: 'Am I allowed to…? / Is it okay if…?', en: 'Ask about rules politely before acting' },
      goal: {
        vi: 'Nghe và hỏi được các quy định sinh hoạt (nuôi thú cưng, giờ yên tĩnh, gửi xe).',
        en: 'Ask and understand house rules (pets, quiet hours, parking).',
      },
      intro: {
        vi: 'Khi đi thuê nhà hoặc ở khách sạn, hỏi trước "Am I allowed to…?" giúp bạn tránh rắc rối không đáng có.',
        en: 'When renting a flat or staying at a hotel, asking "Am I allowed to…?" saves you trouble.',
      },
      vocab: [
        { en: 'quiet hours', ipa: '/ˈkwaɪ.ət aʊrz/', vi: 'giờ giữ yên lặng', example: 'Quiet hours start at 10 p.m.' },
        { en: 'pet-friendly', ipa: '/ˌpetˈfrend.li/', vi: 'cho phép nuôi thú cưng', example: 'Is this building pet-friendly?' },
      ],
      patterns: [
        {
          en: 'Am I allowed to [keep a small cat] in the apartment?',
          vi: 'Tôi có được phép [nuôi một con mèo nhỏ] trong căn hộ không?',
        },
      ],
      pronunciation: [
        {
          sound: 'quiet /ˈkwaɪ.ət/',
          tip: {
            vi: 'Quiet có 2 âm tiết: KHOAI-ợt (tránh đọc thành 1 âm hoặc nhầm với quite /kwaɪt/).',
            en: 'Quiet has two syllables (/ˈkwaɪ.ət/), unlike one-syllable quite (/kwaɪt/).',
          },
          example: 'quiet hours · allowed to',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I really like this apartment. Am I allowed to keep a small cat here?' },
        { speaker: 'B', text: 'Yes, small pets are allowed, so you don’t have to worry about that.' },
        { speaker: 'A', text: 'Great! Are there any rules about noise at night?' },
        { speaker: 'B', text: "Yes, quiet hours are from 10 p.m. to 7 a.m., so you mustn't play loud music." },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại thuê nhà và trả lời câu hỏi.', en: 'Listen to the apartment chat and answer the quiz.' },
      ],
      voicePromptEn: "Am I allowed to keep a cat here? Yes, but you mustn't play loud music after 10 p.m.",
      voicePromptVi: 'Tôi có được nuôi mèo ở đây không? Có, nhưng không được mở nhạc to sau 10 giờ tối.',
      nextDayTeaser: { vi: 'Ngày 5: Nói về quy định ở nơi bạn sống hoặc làm việc!', en: 'Day 5: Explaining rules at your place!' },
      listeningQuiz: {
        instruction: { vi: 'Kiểm tra nội quy căn hộ.', en: 'Check the apartment rules.' },
        items: [
          {
            id: 'w79d4-q1',
            question: { vi: 'Giờ giữ yên lặng bắt đầu từ mấy giờ?', en: 'When do quiet hours start?' },
            options: ['9 giờ tối', '10 giờ tối', '11 giờ tối'],
            correctIndex: 1,
            explanation: { vi: 'Chủ nhà nói: "quiet hours are from 10 p.m. to 7 a.m."', en: 'From 10 p.m. to 7 a.m.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'w79-explaining-rules-speaking',
      title: { vi: 'Nói liền mạch: Giới thiệu nội quy cho người mới', en: 'Connected Speech: Explaining Rules to a Newcomer' },
      subtitle: { vi: 'Ghép have to + don’t have to + mustn’t thật tự nhiên', en: 'Combine have to, don’t have to & mustn’t' },
      goal: {
        vi: 'Giải thích được 3 quy tắc (1 việc phải làm, 1 việc không bắt buộc, 1 việc bị cấm) cho người mới.',
        en: 'Explain 3 rules (must-do, optional, forbidden) to a newcomer.',
      },
      intro: {
        vi: 'Hãy tưởng tượng bạn đang hướng dẫn một bạn mới vào làm hoặc mới chuyển đến khu nhà của bạn!',
        en: 'Imagine welcoming a new colleague or neighbor and explaining the key rules clearly!',
      },
      vocab: [
        { en: 'sign in', ipa: '/saɪn ɪn/', vi: 'ký tên / điểm danh vào', example: 'Guests have to sign in at reception.' },
        { en: 'recycle', ipa: '/ˌriːˈsaɪ.kəl/', vi: 'tái chế / phân loại rác', example: 'We have to recycle plastic bottles.' },
      ],
      patterns: [
        {
          en: "First, you have to […]. Second, you don't have to […]. Finally, you mustn't […].",
          vi: 'Đầu tiên, bạn phải […]. Thứ hai, bạn không cần phải […]. Cuối cùng, bạn không được phép […].',
        },
      ],
      pronunciation: [
        {
          sound: 'sign in /saɪn ɪn/',
          tip: {
            vi: 'Chữ g trong sign câm, nối /n/ sang in: sai-nìn.',
            en: 'The g in sign is silent; link /n/ into in.',
          },
          example: 'sign in · recycle',
        },
      ],
      audioLines: [
        'Welcome to our gym! Let me tell you three simple rules.',
        'First, you have to bring a small towel and wear clean sneakers.',
        "Second, you don't have to book a machine—just wait your turn.",
        "Finally, you mustn't drop heavy weights on the floor.",
      ],
      missionSteps: [
        { vi: 'Thu âm 3 câu hướng dẫn nội quy ở phòng tập, công ty hoặc nhà bạn.', en: 'Record 3 sentences explaining rules at your gym, office, or home.' },
      ],
      voicePromptEn: "First, you have to wear clean shoes. Second, you don't have to bring water. Finally, you mustn't drop weights.",
      voicePromptVi: 'Đầu tiên, bạn phải mang giày sạch. Thứ hai, bạn không cần mang nước. Cuối cùng, không được thả tạ xuống sàn.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phân biệt don’t have to và mustn’t!', en: 'Day 6: Speed Drill on don’t have to vs. mustn’t!' },
    },
    {
      dayNumber: 6,
      slug: 'w79-speed-drill',
      title: { vi: 'Phản xạ nhanh: Phải làm, Không cần, hay Bị cấm?', en: 'Speed Drill: Rules & Obligations' },
      subtitle: { vi: 'Bật đúng have to / don’t have to / mustn’t trong 5 giây', en: '5-second obligation & prohibition reflexes' },
      goal: {
        vi: 'Phản xạ nhanh không bị nhầm giữa don’t have to (tùy ý) và mustn’t (cấm).',
        en: 'React rapidly without mixing up don’t have to and mustn’t.',
      },
      intro: {
        vi: '4 tình huống thực tế — chọn đúng sắc thái quy định trong 5 giây nhé!',
        en: '4 real-life prompts—hit the right rule tone in 5 seconds!',
      },
      vocab: [
        { en: 'seatbelt', ipa: '/ˈsiːt.belt/', vi: 'dây an toàn', example: 'You have to wear a seatbelt.' },
      ],
      patterns: [
        {
          en: "You have to […] / You don't have to […] / You mustn't […].",
          vi: 'Bạn phải […] / Bạn không cần […] / Bạn không được phép […].',
        },
      ],
      pronunciation: [
        {
          sound: "don't have to /doʊnt ˈhæf.tə/",
          tip: {
            vi: 'Nhấn mạnh chữ HÁF để nghe rõ nghĩa không bắt buộc.',
            en: 'Stress HAVE in don’t HAVE to.',
          },
          example: "don't have to · mustn't",
        },
      ],
      audioLines: [
        "In a car, you have to wear a seatbelt, and you mustn't use your phone while driving.",
      ],
      missionSteps: [
        { vi: 'Hoàn thành cả 4 câu Speed Drill.', en: 'Finish all 4 Speed Drill prompts.' },
      ],
      voicePromptEn: "You have to wear a seatbelt, and you mustn't text while driving.",
      voicePromptVi: 'Bạn phải thắt dây an toàn, và không được nhắn tin khi đang lái xe.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai hỏi & giải thích nội quy!', en: 'Day 7: Workplace Orientation Role-Play!' },
      speedDrill: [
        { id: 'w79-sd1', promptEn: 'Rule: Wearing a helmet on a motorbike is required.', promptVi: 'Quy định: Đi xe máy bắt buộc đội mũ bảo hiểm.', sampleAnswerEn: 'You have to wear a helmet on a motorbike.', sampleAnswerVi: 'Bạn phải đội mũ bảo hiểm khi đi xe máy.', targetSeconds: 4 },
        { id: 'w79-sd2', promptEn: 'Rule: No smoking inside the hospital.', promptVi: 'Quy định: Cấm hút thuốc trong bệnh viện.', sampleAnswerEn: "You mustn't smoke inside the hospital.", sampleAnswerVi: 'Bạn không được hút thuốc trong bệnh viện.', targetSeconds: 4 },
        { id: 'w79-sd3', promptEn: 'Rule: Bringing your own laptop is optional.', promptVi: 'Quy định: Không bắt buộc mang laptop riêng.', sampleAnswerEn: "You don't have to bring your own laptop.", sampleAnswerVi: 'Bạn không cần phải mang laptop riêng đâu.', targetSeconds: 5 },
        { id: 'w79-sd4', promptEn: 'Ask politely: Can I park my bike here?', promptVi: 'Hỏi lịch sự: Tôi có được phép đỗ xe ở đây không?', sampleAnswerEn: 'Am I allowed to park my bike here?', sampleAnswerVi: 'Tôi có được phép đỗ xe ở đây không ạ?', targetSeconds: 4 },
      ],
    },
    {
      dayNumber: 7,
      slug: 'w79-roleplay',
      title: { vi: 'Nhập vai: Hướng dẫn bạn mới tại không gian làm việc', en: 'Role-Play: Welcoming a New Member' },
      subtitle: { vi: 'Hội thoại 4 lượt giải thích nội quy rõ ràng, thân thiện', en: '4-turn friendly rules orientation' },
      goal: {
        vi: 'Trả lời trôi chảy câu hỏi của người mới về những việc phải làm, không cần làm và bị cấm.',
        en: 'Answer a newcomer’s questions smoothly using have to, don’t have to, and mustn’t.',
      },
      intro: {
        vi: 'Bạn là quản lý không gian làm việc chung, đang giải đáp thắc mắc cho thành viên mới tên Mia!',
        en: 'You are managing a coworking space and answering questions from a new member named Mia!',
      },
      vocab: [
        { en: 'quiet zone', ipa: '/ˈkwaɪ.ət zoʊn/', vi: 'khu vực yên tĩnh', example: 'This room is a quiet zone.' },
      ],
      patterns: [
        {
          en: "You're allowed to […], and you don't have to […]. Just remember you mustn't […].",
          vi: 'Bạn được phép […], và không cần phải […]. Chỉ nhớ là không được […].',
        },
      ],
      pronunciation: [
        {
          sound: 'quiet zone',
          tip: {
            vi: 'Zone đọc âm /z/ rung nhẹ cổ họng, kéo dài nguyên âm /oʊ/: zôun.',
            en: 'Keep /z/ voiced and /oʊ/ long in zone.',
          },
          example: 'quiet zone · allowed to',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hi! Today is my first day here. Do I have to book a desk every morning?' },
        { speaker: 'B', text: "No, you don't have to book a desk—just pick any open seat." },
        { speaker: 'A', text: 'Nice! Am I allowed to drink coffee at my desk?' },
        { speaker: 'B', text: "Yes, coffee is fine! Just remember you mustn't take loud calls in the quiet zone." },
      ],
      missionSteps: [
        { vi: 'Hoàn thành hội thoại với Mia và tự đánh giá.', en: 'Finish the role-play with Mia and self-rate.' },
      ],
      voicePromptEn: "You don't have to book a desk. You're allowed to drink coffee, but you mustn't make loud calls.",
      voicePromptVi: 'Bạn không cần đặt bàn trước. Bạn được uống cà phê, nhưng không được gọi điện ồn ào.',
      nextDayTeaser: { vi: 'Tuần 80: Đại từ quan hệ cơ bản (who / which / that)!', en: 'Week 80: Relative Clauses (who / which / that)!' },
      rolePlay: {
        scenario: { vi: 'Giải thích nội quy không gian làm việc cho thành viên mới Mia.', en: 'Explaining coworking rules to new member Mia.' },
        partnerName: 'Mia',
        learnerRole: 'Quản lý không gian (Host)',
        lines: [
          { speaker: 'partner', en: 'Hi! It’s my first day at this coworking space. Do I have to sign in every morning?', vi: 'Chào bạn! Hôm nay là ngày đầu mình đến đây. Sáng nào mình cũng phải ký tên vào sổ à?' },
          { speaker: 'learner', en: "No, you don't have to sign in, but you have to tap your keycard at the door.", vi: 'Không, bạn không cần ký tên đâu, nhưng bạn phải quẹt thẻ ở cửa nhé.' },
          { speaker: 'partner', en: 'Got it! Am I allowed to bring my own lunch and use the kitchen?', vi: 'Hiểu rồi! Mình có được mang cơm trưa và dùng bếp không?' },
          { speaker: 'learner', en: "Yes, you're allowed to use the kitchen anytime. Just remember you mustn't leave dirty dishes in the sink!", vi: 'Được chứ, bạn được phép dùng bếp bất cứ lúc nào. Chỉ nhớ là không được để bát đĩa bẩn trong bồn rửa nhé!' },
        ],
      },
      rubricCriteria: [
        { id: 'w79-c1', label: { vi: 'Phân biệt đúng have to và don’t have to', en: 'Distinguished have to vs. don’t have to' }, description: { vi: 'Tự đánh giá mức độ trôi chảy khi thực hành.', en: 'Self-assess your fluency during practice.' }, maxPoints: 5 },
        { id: 'w79-c2', label: { vi: 'Dùng chuẩn allowed to và mustn’t', en: 'Used allowed to & mustn’t accurately' }, description: { vi: 'Tự đánh giá mức độ trôi chảy khi thực hành.', en: 'Self-assess your fluency during practice.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_80 = buildWeekLessons({
  weekNumber: 80,
  level: 'Level A1→A2',
  weekTitleVi: 'Đại từ quan hệ cơ bản',
  weekTitleEn: 'Relative Clauses: who / which / that',
  days: [
    {
      dayNumber: 1,
      slug: 'w80-who-which-that-intro',
      title: { vi: 'Người mà / Vật mà (who / which / that)', en: 'Connecting Ideas with who / which / that' },
      subtitle: { vi: 'a person who…, a place that…, an app which…', en: 'Define people, things, and places clearly' },
      goal: {
        vi: 'Gộp 2 câu ngắn thành 1 câu mượt mà dùng who (cho người), which/that (cho vật, nơi chốn).',
        en: 'Combine two short sentences smoothly using who, which, and that.',
      },
      intro: {
        vi: 'Khi muốn giải thích một từ hoặc nói rõ "người mà…", "cái app mà…", đại từ quan hệ giúp bạn nói tiếng Anh tự nhiên và đỡ cụt hơn hẳn!',
        en: 'Relative clauses let you explain words and specify "the person who…" or "the app that…" without sounding choppy!',
      },
      vocab: [
        { en: 'who', ipa: '/huː/', vi: 'người mà (dùng cho người)', example: 'She is the colleague who helped me.' },
        { en: 'which', ipa: '/wɪtʃ/', vi: 'cái mà (dùng cho vật)', example: 'This is the book which I bought yesterday.' },
        { en: 'that', ipa: '/ðæt/', vi: 'mà (dùng cho cả người và vật trong văn nói)', example: 'I love a café that has fast Wi-Fi.' },
        { en: 'reliable', ipa: '/rɪˈlaɪ.ə.bəl/', vi: 'đáng tin cậy', example: "He's a friend who is always reliable." },
      ],
      patterns: [
        {
          en: 'I know a [person] who [speaks three languages].',
          vi: 'Mình biết một [người] mà [nói được ba thứ tiếng].',
        },
        {
          en: "It's an [app] that [helps you track your budget].",
          vi: 'Đó là một [ứng dụng] mà [giúp bạn theo dõi chi tiêu].',
        },
      ],
      pronunciation: [
        {
          sound: 'who /huː/ · which /wɪtʃ/ · that /ðət/',
          tip: {
            vi: 'Trong câu nói nhanh, that thường đọc nhẹ thành /ðət/ (đợt), không cần nhấn mạnh.',
            en: 'In fast speech, relative "that" is unstressed (/ðət/).',
          },
          example: 'the friend who called · the app that works',
        },
      ],
      audioLines: [
        'I work with a designer who lives in Da Nang.',
        'We use a tool that makes our weekly reports much faster.',
        'Yesterday I visited a museum which had old Vietnamese paintings.',
        'The coffee shop that we tried on Sunday had amazing iced latte.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và để ý cách who/which/that nối 2 ý.', en: 'Listen to the 4 examples and see how who/which/that link ideas.' },
        { vi: 'Thu âm 2 câu mô tả 1 người bạn và 1 đồ vật bạn thích dùng who và that.', en: 'Record 2 sentences describing a friend (who) and an item (that).' },
      ],
      voicePromptEn: 'I have a friend who loves cooking, and I use an app that teaches me new recipes.',
      voicePromptVi: 'Mình có một người bạn rất thích nấu ăn, và mình dùng một ứng dụng dạy các công thức mới.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe đoán đồ vật & nghề nghiệp qua mô tả!', en: 'Day 2: Guessing jobs & objects by description!' },
    },
    {
      dayNumber: 2,
      slug: 'w80-describing-people-things-listening',
      title: { vi: 'Nghe sâu: Mô tả để tìm đúng người & đúng món đồ', en: 'Deep Listening: Identifying People & Things' },
      subtitle: { vi: 'The woman who…, the bag that…', en: 'Catch specific details in relative clauses' },
      goal: {
        vi: 'Nghe bắt đúng đối tượng được nhắc tới thông qua mệnh đề quan hệ.',
        en: 'Identify the exact person or item described via relative clauses.',
      },
      intro: {
        vi: 'Nghe đoạn hội thoại tìm đồ thất lạc và hỏi thăm đồng nghiệp mới để luyện tai bắt mệnh đề quan hệ nhé!',
        en: 'Listen to a lost-and-found and office chat to sharpen your ear for relative clauses!',
      },
      vocab: [
        { en: 'leather', ipa: '/ˈleð.ɚ/', vi: 'bằng da', example: 'The wallet that I lost is brown leather.' },
        { en: 'glasses', ipa: '/ˈɡlæs.ɪz/', vi: 'kính mắt', example: 'The man who wears glasses is our manager.' },
      ],
      patterns: [
        {
          en: 'Do you see the [bag] that [has a blue tag on it]?',
          vi: 'Bạn có thấy cái [túi] mà [có thẻ màu xanh gắn trên đó] không?',
        },
      ],
      pronunciation: [
        {
          sound: 'leather /ˈleð.ɚ/',
          tip: {
            vi: 'Âm /ð/ thè nhẹ đầu lưỡi giữa hai răng: LE-đờr.',
            en: 'Use the voiced /ð/ sound in lea-ther.',
          },
          example: 'leather bag · wears glasses',
        },
      ],
      audioLines: [
        { speaker: 'A', text: "Excuse me, I'm looking for a backpack that I left near the front desk." },
        { speaker: 'B', text: 'We found two bags. Is yours the black one which has a yellow keychain?' },
        { speaker: 'A', text: "Yes, that's it! Also, who should I talk to about the Wi-Fi?" },
        { speaker: 'B', text: 'Talk to Kevin—he’s the IT guy who sits next to the printer.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu hỏi bên dưới.', en: 'Listen and answer the 2 quiz questions.' },
      ],
      voicePromptEn: "I'm looking for the black bag that has a yellow keychain. Talk to the guy who sits by the printer.",
      voicePromptVi: 'Mình đang tìm cái túi đen có móc khóa vàng. Hãy nói chuyện với anh ngồi cạnh máy in.',
      nextDayTeaser: { vi: 'Ngày 3: Nghe giới thiệu quán ăn & địa điểm hay!', en: 'Day 3: Listening to local recommendations!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đúng mô tả chiếc túi và người cần tìm.', en: 'Match the right bag and person.' },
        items: [
          {
            id: 'w80d2-q1',
            question: { vi: 'Chiếc balo của người A có đặc điểm gì?', en: 'What does Speaker A’s backpack have?' },
            options: ['Móc khóa màu xanh', 'Móc khóa màu vàng', 'Thẻ tên màu đỏ'],
            correctIndex: 1,
            explanation: { vi: 'Nhân viên hỏi: "the black one which has a yellow keychain?" và A xác nhận đúng.', en: 'A black bag with a yellow keychain.' },
          },
          {
            id: 'w80d2-q2',
            question: { vi: 'Kevin ngồi ở đâu?', en: 'Where does Kevin sit?' },
            options: ['Gần quầy lễ tân', 'Cạnh máy in', 'Trong phòng họp'],
            correctIndex: 1,
            explanation: { vi: 'Nhân viên nói: "he’s the IT guy who sits next to the printer."', en: 'Next to the printer.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'w80-recommending-places-listening',
      title: { vi: 'Nghe sâu: Gợi ý quán ngon & ứng dụng hữu ích', en: 'Deep Listening: Recommending Places & Apps' },
      subtitle: { vi: 'a place that serves…, an app which tracks…', en: 'Understand recommendations with relative clauses' },
      goal: {
        vi: 'Nghe hiểu lý do tại sao người nói giới thiệu một địa điểm hoặc ứng dụng.',
        en: 'Understand why someone recommends a specific place or app.',
      },
      intro: {
        vi: 'Nghe bạn bè giới thiệu quán ăn trưa và ứng dụng học từ vựng xem điểm nổi bật của từng thứ là gì nhé!',
        en: 'Listen to friends recommending a lunch spot and an app, and catch the key features!',
      },
      vocab: [
        { en: 'vegetarian', ipa: '/ˌvedʒ.əˈter.i.ən/', vi: 'chay / người ăn chay', example: 'It is a café that serves vegetarian food.' },
        { en: 'quiet', ipa: '/ˈkwaɪ.ət/', vi: 'yên tĩnh', example: 'I need a spot that is quiet enough to read.' },
      ],
      patterns: [
        {
          en: 'I know a great [restaurant] that [serves fresh noodles].',
          vi: 'Mình biết một [nhà hàng] rất ngon mà [bán mì tươi].',
        },
      ],
      pronunciation: [
        {
          sound: 'vegetarian /ˌvedʒ.əˈter.i.ən/',
          tip: {
            vi: 'Nhấn âm TE: ve-giơ-TE-ri-ần.',
            en: 'Stress TE in veg-e-TAR-i-an.',
          },
          example: 'vegetarian food · quiet spot',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Do you know a good place for lunch that isn’t too expensive?' },
        { speaker: 'B', text: 'Yeah! Try Green Bowl—it’s a small bistro which makes amazing noodle bowls.' },
        { speaker: 'A', text: 'Sounds tasty. Do they have options for my friend who doesn’t eat meat?' },
        { speaker: 'B', text: 'Definitely! They have three vegetarian dishes that everyone loves.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời câu hỏi kiểm tra.', en: 'Listen and complete the quiz.' },
      ],
      voicePromptEn: "Try Green Bowl—it's a small bistro that makes amazing noodle bowls and vegetarian dishes.",
      voicePromptVi: 'Thử quán Green Bowl đi—đó là quán nhỏ làm mì tô và các món chay rất ngon.',
      nextDayTeaser: { vi: 'Ngày 4: Mẹo giải thích từ vựng khi quên từ tiếng Anh!', en: 'Day 4: Paraphrasing when you forget a word!' },
      listeningQuiz: {
        instruction: { vi: 'Kiểm tra thông tin về quán Green Bowl.', en: 'Check the details about Green Bowl.' },
        items: [
          {
            id: 'w80d3-q1',
            question: { vi: 'Quán Green Bowl có phù hợp với người ăn chay không?', en: 'Is Green Bowl good for someone who doesn’t eat meat?' },
            options: ['Không, chỉ có món thịt', 'Có, có 3 món chay rất được yêu thích', 'Chỉ bán đồ uống'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói: "They have three vegetarian dishes that everyone loves."', en: 'Yes, three popular vegetarian dishes.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'w80-paraphrasing-listening',
      title: { vi: 'Mẹo giao tiếp: Giải thích vòng khi quên từ', en: 'Speaking Hack: Explaining Words You Forget' },
      subtitle: { vi: "It's a thing that… / It's someone who…", en: 'Never get stuck when you forget a vocabulary word' },
      goal: {
        vi: 'Dùng "It’s a thing that…" hoặc "It’s someone who…" để diễn đạt ý khi quên mất từ vựng.',
        en: 'Use "It’s a thing that…" or "It’s someone who…" to keep talking when stuck on a word.',
      },
      intro: {
        vi: 'Quên từ vựng giữa chừng? Đừng im lặng! Hãy mô tả công dụng của nó bằng "It’s a thing that…", người nghe sẽ hiểu ngay!',
        en: 'Forgot a word mid-sentence? Don’t freeze! Describe it with "It’s a thing that…" and your listener will get it!',
      },
      vocab: [
        { en: 'device', ipa: '/dɪˈvaɪs/', vi: 'thiết bị', example: "It's a small device that charges your phone." },
        { en: 'tool', ipa: '/tuːl/', vi: 'dụng cụ / công cụ', example: "It's a kitchen tool which cuts vegetables." },
      ],
      patterns: [
        {
          en: "I forgot the word, but it's a [thing] that [keeps coffee hot].",
          vi: 'Mình quên mất từ đó rồi, nhưng nó là [thứ] mà [giữ cà phê nóng].',
        },
      ],
      pronunciation: [
        {
          sound: 'device /dɪˈvaɪs/',
          tip: {
            vi: 'Device nhấn âm 2 VAIS (đi-VAI-sờ), kết thúc bằng âm /s/.',
            en: 'Stress VICE in de-VICE and end with /s/.',
          },
          example: 'a small device · a kitchen tool',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I need to buy… uh, I forgot the word. It’s a device that boils water quickly.' },
        { speaker: 'B', text: 'Oh, you mean an electric kettle!' },
        { speaker: 'A', text: 'Yes, an electric kettle! And what do you call the person who fixes pipes?' },
        { speaker: 'B', text: "That's a plumber!" },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời câu hỏi kiểm tra.', en: 'Listen and answer the quiz.' },
      ],
      voicePromptEn: "It's a device that boils water quickly. And a plumber is someone who fixes pipes.",
      voicePromptVi: 'Nó là thiết bị đun nước nhanh. Còn thợ sửa ống nước là người sửa các đường ống.',
      nextDayTeaser: { vi: 'Ngày 5: Mô tả người hoặc món đồ yêu thích của bạn!', en: 'Day 5: Describing your favorite person or item!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe xem người A đang mô tả vật gì và nghề gì.', en: 'Identify the item and job being described.' },
        items: [
          {
            id: 'w80d4-q1',
            question: { vi: 'Thiết bị đun nước nhanh được gọi là gì?', en: 'What is the device that boils water quickly?' },
            options: ['A toaster', 'An electric kettle', 'A blender'],
            correctIndex: 1,
            explanation: { vi: 'Người B trả lời: "Oh, you mean an electric kettle!"', en: 'An electric kettle.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'w80-describe-favorite-speaking',
      title: { vi: 'Nói liền mạch: Giới thiệu 1 người & 1 món đồ quan trọng', en: 'Connected Speech: Someone & Something Important' },
      subtitle: { vi: 'Nối 3 câu dùng who và which / that', en: 'Link 3 sentences with who and which / that' },
      goal: {
        vi: 'Nói liền mạch một đoạn ngắn giới thiệu một người bạn quý và một món đồ bạn dùng hằng ngày.',
        en: 'Describe a person you admire and an everyday item using relative clauses.',
      },
      intro: {
        vi: 'Ghép who và that/which để câu chuyện của bạn giàu thông tin mà vẫn cực kỳ gọn gàng!',
        en: 'Combine who and that/which to pack rich detail into clean, natural sentences!',
      },
      vocab: [
        { en: 'headphones', ipa: '/ˈhed.foʊnz/', vi: 'tai nghe chụp đầu', example: 'These are the headphones that I use daily.' },
        { en: 'patient', ipa: '/ˈpeɪ.ʃənt/', vi: 'kiên nhẫn', example: "She's a teacher who is very patient." },
      ],
      patterns: [
        {
          en: 'I admire [my mentor], who [always listens carefully]. My favorite item is [my laptop], which [helps me work anywhere].',
          vi: 'Mình ngưỡng mộ [người hướng dẫn], người mà [luôn lắng nghe kỹ]. Món đồ yêu thích là [laptop], thứ [giúp mình làm việc ở mọi nơi].',
        },
      ],
      pronunciation: [
        {
          sound: 'headphones /ˈhed.foʊnz/',
          tip: {
            vi: 'Đọc rõ âm /z/ cuối ở headphones (hét-phôun-zờ).',
            en: 'Keep the final /z/ in headphones.',
          },
          example: 'headphones · patient',
        },
      ],
      audioLines: [
        "My sister is someone who always gives great advice when I'm stressed.",
        'She works at a clinic that helps young children.',
        'As for things, my noise-canceling headphones are an item that I carry everywhere.',
      ],
      missionSteps: [
        { vi: 'Thu âm 3 câu mô tả 1 người và 1 món đồ của bạn.', en: 'Record 3 sentences describing a person and an item.' },
      ],
      voicePromptEn: "My best friend is someone who always supports me, and my phone is a tool that keeps me organized.",
      voicePromptVi: 'Bạn thân của mình là người luôn ủng hộ mình, còn điện thoại là công cụ giúp mình sắp xếp công việc.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill nối câu với who / which / that!', en: 'Day 6: Relative Clause Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'w80-speed-drill',
      title: { vi: 'Phản xạ nhanh: Gộp câu với who / which / that', en: 'Speed Drill: Relative Clauses' },
      subtitle: { vi: 'Mô tả người và vật trong 5 giây', en: '5-second definitions & descriptions' },
      goal: {
        vi: 'Chọn đúng who (người) hoặc which/that (vật) ngay lập tức khi nói.',
        en: 'Pick who (people) or which/that (things) instantly when speaking.',
      },
      intro: {
        vi: 'Thử tài phản xạ định nghĩa 4 người và vật quen thuộc trong 5 giây!',
        en: 'Define 4 familiar people and objects in 5 seconds each!',
      },
      vocab: [
        { en: 'chef', ipa: '/ʃef/', vi: 'đầu bếp', example: 'A chef is someone who cooks in a restaurant.' },
      ],
      patterns: [
        {
          en: 'A [noun] is someone who […] / something that […].',
          vi: '[Danh từ] là người mà […] / thứ mà […].',
        },
      ],
      pronunciation: [
        {
          sound: 'chef /ʃef/',
          tip: {
            vi: 'Chữ ch trong chef đọc là /ʃ/ (shép), không đọc là /tʃ/.',
            en: 'Pronounce ch in chef as /ʃ/, not /tʃ/.',
          },
          example: 'a chef who cooks · an app that translates',
        },
      ],
      audioLines: [
        'A chef is someone who cooks professionally, and a menu is a list that shows the dishes.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành cả 4 câu Speed Drill.', en: 'Finish all 4 Speed Drill prompts.' },
      ],
      voicePromptEn: 'A nurse is someone who cares for patients, and a passport is a document that you need to travel abroad.',
      voicePromptVi: 'Y tá là người chăm sóc bệnh nhân, còn hộ chiếu là giấy tờ bạn cần để đi nước ngoài.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai giới thiệu quán xá & tìm đồ!', en: 'Day 7: Local Recommendations Role-Play!' },
      speedDrill: [
        { id: 'w80-sd1', promptEn: 'Define "a teacher" using who.', promptVi: 'Định nghĩa "giáo viên" bằng who.', sampleAnswerEn: 'A teacher is someone who helps students learn.', sampleAnswerVi: 'Giáo viên là người giúp học sinh học tập.', targetSeconds: 5 },
        { id: 'w80-sd2', promptEn: 'Define "an umbrella" using that or which.', promptVi: 'Định nghĩa "cái ô" bằng that hoặc which.', sampleAnswerEn: "An umbrella is something that protects you from rain.", sampleAnswerVi: 'Cái ô là thứ bảo vệ bạn khỏi mưa.', targetSeconds: 5 },
        { id: 'w80-sd3', promptEn: 'Recommend a café with good Wi-Fi.', promptVi: 'Gợi ý một quán cà phê có Wi-Fi mạnh.', sampleAnswerEn: 'I know a café that has super fast Wi-Fi.', sampleAnswerVi: 'Mình biết một quán cà phê có Wi-Fi siêu nhanh.', targetSeconds: 5 },
        { id: 'w80-sd4', promptEn: 'Describe a colleague who speaks English well.', promptVi: 'Nhắc đến một đồng nghiệp nói tiếng Anh giỏi.', sampleAnswerEn: 'I have a colleague who speaks English really well.', sampleAnswerVi: 'Mình có một đồng nghiệp nói tiếng Anh rất giỏi.', targetSeconds: 5 },
      ],
    },
    {
      dayNumber: 7,
      slug: 'w80-roleplay',
      title: { vi: 'Nhập vai: Giới thiệu địa điểm & giải thích từ cho bạn nước ngoài', en: 'Role-Play: Describing Places & Items' },
      subtitle: { vi: 'Hội thoại 4 lượt dùng who, which, that tự nhiên', en: '4-turn dialogue using relative clauses naturally' },
      goal: {
        vi: 'Giới thiệu quán ăn, đồng nghiệp hoặc món đồ cho bạn nước ngoài bằng mệnh đề quan hệ.',
        en: 'Describe local spots and things clearly to an international friend.',
      },
      intro: {
        vi: 'Bạn đang dẫn người bạn nước ngoài Leo đi dạo và giới thiệu quán ngon cũng như món ăn địa phương!',
        en: 'You are showing your friend Leo around town and describing great spots and local dishes!',
      },
      vocab: [
        { en: 'specialty', ipa: '/ˈspeʃ.əl.ti/', vi: 'món đặc sản', example: "It's a local specialty that you have to try." },
      ],
      patterns: [
        {
          en: "It's a [dish] that [has grilled pork], and the owner is a [lady] who [has cooked here for 20 years].",
          vi: 'Đó là một [món] mà [có thịt nướng], còn chủ quán là một [cô] đã [nấu ở đây 20 năm].',
        },
      ],
      pronunciation: [
        {
          sound: 'specialty /ˈspeʃ.əl.ti/',
          tip: {
            vi: 'Nhấn âm đầu SPÉ-shồ-ti.',
            en: 'Stress SPE in SPE-cial-ty.',
          },
          example: 'local specialty · owner who',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'This street smells amazing! What is that dish over there?' },
        { speaker: 'B', text: "It's a noodle dish that comes with grilled pork and fresh herbs." },
        { speaker: 'A', text: 'Cool! And who is the friendly lady waving at us?' },
        { speaker: 'B', text: "She's the owner who has run this shop for over 15 years!" },
      ],
      missionSteps: [
        { vi: 'Hoàn thành hội thoại với Leo và tự chấm điểm.', en: 'Finish the role-play with Leo and self-rate.' },
      ],
      voicePromptEn: "It's a noodle dish that comes with grilled pork, and she's the owner who started this shop.",
      voicePromptVi: 'Đó là món bún đi kèm thịt nướng, và cô ấy là chủ quán đã mở tiệm này.',
      nextDayTeaser: { vi: 'Tuần 81: Động từ + V-ing / to-V (enjoy doing vs. decide to do)!', en: 'Week 81: Verb Patterns (enjoy doing vs. decide to do)!' },
      rolePlay: {
        scenario: { vi: 'Dẫn bạn nước ngoài Leo đi ăn và giới thiệu quán ngon bằng who/which/that.', en: 'Showing Leo around and describing food & people.' },
        partnerName: 'Leo',
        learnerRole: 'Hướng dẫn viên địa phương (Local Friend)',
        lines: [
          { speaker: 'partner', en: 'Hey! Thanks for showing me around. Where are we eating tonight?', vi: 'Chào bạn! Cảm ơn đã dẫn mình đi chơi. Tối nay mình ăn ở đâu thế?' },
          { speaker: 'learner', en: "I'm taking you to a street-food spot that makes the best grilled pork noodles!", vi: 'Mình dẫn bạn tới một quán vỉa hè làm món bún thịt nướng ngon nhất khu!' },
          { speaker: 'partner', en: 'Awesome! And is your friend Nam joining us?', vi: 'Tuyệt! Thế bạn Nam của cậu có đi cùng mình không?' },
          { speaker: 'learner', en: "Yes! Nam is the friend who studied in Australia, so he's excited to meet you.", vi: 'Có chứ! Nam là người bạn từng học ở Úc đấy, nên cậu ấy rất háo hức gặp bạn.' },
        ],
      },
      rubricCriteria: [
        { id: 'w80-c1', label: { vi: 'Dùng đúng who cho người và which/that cho vật', en: 'Used who for people & which/that for things' }, description: { vi: 'Tự đánh giá mức độ trôi chảy khi thực hành.', en: 'Self-assess your fluency during practice.' }, maxPoints: 5 },
        { id: 'w80-c2', label: { vi: 'Nối câu tự nhiên, không bị ngắt quãng', en: 'Connected ideas smoothly without choppy pauses' }, description: { vi: 'Tự đánh giá mức độ trôi chảy khi thực hành.', en: 'Self-assess your fluency during practice.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_81 = buildWeekLessons({
  weekNumber: 81,
  level: 'Level A1→A2',
  weekTitleVi: 'Động từ + V-ing / to-V',
  weekTitleEn: 'Verb Patterns: enjoy doing vs. decide to do',
  days: [
    {
      dayNumber: 1,
      slug: 'w81-gerund-vs-infinitive',
      title: { vi: 'Khi nào dùng V-ing, khi nào dùng to-V?', en: 'enjoy doing vs. decide to do' },
      subtitle: { vi: 'enjoy/finish/avoid + V-ing vs. decide/hope/plan + to-V', en: 'Master core A2 verb patterns' },
      goal: {
        vi: 'Nắm chắc nhóm động từ đi với V-ing (enjoy, finish, mind, avoid) và nhóm đi với to-V (decide, hope, plan, promise).',
        en: 'Use V-ing after enjoy/finish/mind/avoid and to-V after decide/hope/plan/promise.',
      },
      intro: {
        vi: 'Trong tiếng Anh, động từ thứ nhất sẽ quyết định động từ thứ hai chia V-ing hay to-V. Nắm 2 nhóm lõi này là bạn tránh được 80% lỗi sai A2!',
        en: 'The first verb controls whether the next verb takes -ing or to-V. Mastering these two core groups fixes 80% of A2 grammar slips!',
      },
      vocab: [
        { en: 'enjoy', ipa: '/ɪnˈdʒɔɪ/', vi: 'thích thú (+ V-ing)', example: 'I enjoy cooking on Sundays.' },
        { en: 'avoid', ipa: '/əˈvɔɪd/', vi: 'tránh (+ V-ing)', example: 'I avoid driving during rush hour.' },
        { en: 'decide', ipa: '/dɪˈsaɪd/', vi: 'quyết định (+ to-V)', example: 'We decided to move to a bigger flat.' },
        { en: 'hope', ipa: '/hoʊp/', vi: 'hy vọng (+ to-V)', example: 'I hope to visit Japan next year.' },
        { en: 'keep', ipa: '/kiːp/', vi: 'tiếp tục (+ V-ing)', example: 'Keep practicing every day!' },
      ],
      patterns: [
        {
          en: 'I enjoy [listening to podcasts], and I avoid [checking email late at night].',
          vi: 'Mình thích [nghe podcast], và mình tránh [kiểm tra email khuya].',
        },
        {
          en: 'I decided to [learn English seriously], and I hope to [speak fluently].',
          vi: 'Mình quyết định [học tiếng Anh nghiêm túc], và hy vọng [nói trôi chảy].',
        },
      ],
      pronunciation: [
        {
          sound: 'avoid /əˈvɔɪd/ · decide /dɪˈsaɪd/',
          tip: {
            vi: 'Cả avoid (ơ-VOI-đờ) và decide (đi-SAI-đờ) đều nhấn âm 2 và giữ âm /d/ nhẹ ở cuối.',
            en: 'Stress the second syllable in a-VOID and de-CIDE.',
          },
          example: 'avoid waiting · decide to go',
        },
      ],
      audioLines: [
        'I really enjoy walking in the park early in the morning.',
        'I avoid drinking coffee after 4 p.m. so I can sleep well.',
        'Last month, I decided to join a local running club.',
        'I hope to finish a 5K race before the end of the year!',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và phân biệt nhóm V-ing với to-V.', en: 'Listen and notice the -ing vs. to-V groups.' },
        { vi: 'Thu âm 2 câu: 1 câu với enjoy/avoid + V-ing và 1 câu với decide/hope + to-V.', en: 'Record 1 sentence with enjoy/avoid + -ing and 1 with decide/hope + to-V.' },
      ],
      voicePromptEn: 'I enjoy reading before bed, and I decided to wake up at 6 a.m. every day.',
      voicePromptVi: 'Mình thích đọc sách trước khi ngủ, và mình quyết định dậy lúc 6 giờ sáng mỗi ngày.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe thói quen & quyết định thay đổi lối sống!', en: 'Day 2: Listening to lifestyle changes!' },
    },
    {
      dayNumber: 2,
      slug: 'w81-lifestyle-habits-listening',
      title: { vi: 'Nghe sâu: Thói quen & Quyết định thay đổi bản thân', en: 'Deep Listening: Habits & Resolutions' },
      subtitle: { vi: 'stop eating, keep exercising, promise to…', en: 'Catch verb patterns in lifestyle conversations' },
      goal: {
        vi: 'Nghe hiểu điều người nói thích, tránh, đã bỏ hoặc quyết định làm.',
        en: 'Understand what speakers enjoy, avoid, quit, or decide to do.',
      },
      intro: {
        vi: 'Nghe hai người bạn chia sẻ về thói quen sức khỏe mới năm nay nhé!',
        en: 'Listen to two friends talking about their new healthy habits!',
      },
      vocab: [
        { en: 'give up', ipa: '/ɡɪv ʌp/', vi: 'từ bỏ (+ V-ing)', example: 'He gave up drinking soda.' },
        { en: 'promise', ipa: '/ˈprɑː.mɪs/', vi: 'hứa (+ to-V)', example: 'I promised to sleep before 11.' },
      ],
      patterns: [
        {
          en: 'I stopped [eating fast food] and started [cooking at home].',
          vi: 'Mình đã ngừng [ăn đồ ăn nhanh] và bắt đầu [nấu ở nhà].',
        },
      ],
      pronunciation: [
        {
          sound: 'promise /ˈprɑː.mɪs/',
          tip: {
            vi: 'Promise nhấn âm 1 PRÁ-mợt-sờ, kết thúc bằng âm /s/.',
            en: 'Stress PROM in PROM-ise and end with /s/.',
          },
          example: 'promise to sleep · give up smoking',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'You look so energetic lately! Did you change your routine?' },
        { speaker: 'B', text: 'Yeah! I decided to stop eating late-night snacks, and I started swimming.' },
        { speaker: 'A', text: 'Nice! Do you enjoy swimming?' },
        { speaker: 'B', text: 'I love it! I also avoid checking my phone in bed, and I promise to keep doing this all year.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời câu hỏi kiểm tra.', en: 'Listen and answer the quiz.' },
      ],
      voicePromptEn: 'I decided to stop eating late snacks, and I avoid checking my phone in bed.',
      voicePromptVi: 'Mình quyết định ngừng ăn vặt khuya, và tránh lướt điện thoại trên giường.',
      nextDayTeaser: { vi: 'Ngày 3: Nghe lời nhờ vả với Would you mind + V-ing…?', en: 'Day 3: Polite requests with Would you mind + -ing!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn những thay đổi mà người B đã áp dụng.', en: 'Identify Speaker B’s new habits.' },
        items: [
          {
            id: 'w81d2-q1',
            question: { vi: 'Người B đã quyết định ngừng làm gì?', en: 'What did Speaker B decide to stop doing?' },
            options: ['Uống cà phê sáng', 'Ăn vặt lúc khuya', 'Đi bơi buổi tối'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói: "I decided to stop eating late-night snacks."', en: 'Stopped eating late-night snacks.' },
          },
          {
            id: 'w81d2-q2',
            question: { vi: 'Người B tránh làm gì trên giường?', en: 'What does Speaker B avoid doing in bed?' },
            options: ['Đọc sách', 'Kiểm tra điện thoại', 'Nghe nhạc'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói: "I also avoid checking my phone in bed."', en: 'Avoids checking their phone in bed.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'w81-polite-mind-listening',
      title: { vi: 'Nghe sâu: Nhờ vả lịch sự (mind + V-ing / offer to-V)', en: 'Deep Listening: Polite Requests & Offers' },
      subtitle: { vi: 'Would you mind helping…? / I offered to drive', en: 'Use mind + -ing and offer/agree + to-V' },
      goal: {
        vi: 'Nghe hiểu lời nhờ vả lịch sự với "mind + V-ing" và lời đề nghị giúp đỡ với "offer + to-V".',
        en: 'Understand polite requests with "mind + -ing" and offers with "offer + to-V".',
      },
      intro: {
        vi: '"Would you mind + V-ing?" là mẫu câu nhờ vả cực kỳ lịch sự trong công sở và giao tiếp hằng ngày.',
        en: '"Would you mind + -ing?" is one of the most polite ways to ask a favor at work or in daily life.',
      },
      vocab: [
        { en: 'mind', ipa: '/maɪnd/', vi: 'phiền (+ V-ing)', example: 'Would you mind closing the window?' },
        { en: 'offer', ipa: '/ˈɑː.fɚ/', vi: 'đề nghị giúp (+ to-V)', example: 'She offered to help me carry the box.' },
        { en: 'agree', ipa: '/əˈɡriː/', vi: 'đồng ý (+ to-V)', example: 'They agreed to meet at 3 p.m.' },
      ],
      patterns: [
        {
          en: 'Would you mind [sending me the file]?',
          vi: 'Bạn có phiền [gửi cho mình tệp đó] không?',
        },
      ],
      pronunciation: [
        {
          sound: 'Would you mind /wʊdʒuː maɪnd/',
          tip: {
            vi: 'Would you thường nối thành "gu-diu" (wʊdʒuː) rất tự nhiên.',
            en: 'Blend Would you into /wʊdʒuː/ naturally.',
          },
          example: 'Would you mind helping · offered to help',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hey Sam, would you mind watching my laptop for two minutes?' },
        { speaker: 'B', text: 'Not at all! By the way, did Lisa agree to join our project?' },
        { speaker: 'A', text: 'Yes, she even offered to design the slides for us.' },
        { speaker: 'B', text: 'That’s awesome. Let’s finish reviewing the notes before 4.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời câu hỏi kiểm tra.', en: 'Listen and complete the quiz.' },
      ],
      voicePromptEn: 'Would you mind sending me the notes? Lisa offered to design the slides.',
      voicePromptVi: 'Bạn có phiền gửi cho mình ghi chú không? Lisa đã đề nghị thiết kế slide giúp chúng ta.',
      nextDayTeaser: { vi: 'Ngày 4: Nghe kế hoạch học tập & nghề nghiệp (plan to / finish + V-ing)!', en: 'Day 4: Study & career plans!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe xem Lisa đã đồng ý làm gì.', en: 'Listen for what Lisa agreed and offered to do.' },
        items: [
          {
            id: 'w81d3-q1',
            question: { vi: 'Lisa đề nghị giúp phần nào của dự án?', en: 'What did Lisa offer to do for the project?' },
            options: ['Viết báo cáo', 'Thiết kế slide', 'Trình bày trước nhóm'],
            correctIndex: 1,
            explanation: { vi: 'Người A nói: "she even offered to design the slides for us."', en: 'She offered to design the slides.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'w81-career-plans-listening',
      title: { vi: 'Nghe sâu: Dự định nghề nghiệp & Kỹ năng mới', en: 'Deep Listening: Career Goals & Learning' },
      subtitle: { vi: 'plan to, learn to, finish doing, miss doing', en: 'Talk about skills and upcoming milestones' },
      goal: {
        vi: 'Nghe hiểu các dự định nghề nghiệp và kỹ năng muốn học bằng đúng dạng động từ.',
        en: 'Understand career plans and learning goals with accurate verb patterns.',
      },
      intro: {
        vi: 'Nghe cuộc trò chuyện phỏng vấn nhẹ nhàng về kế hoạch phát triển bản thân nhé!',
        en: 'Listen to a friendly career chat about learning new skills and future plans!',
      },
      vocab: [
        { en: 'plan to', ipa: '/plæn tuː/', vi: 'dự định (+ to-V)', example: 'I plan to take a coding class.' },
        { en: 'miss', ipa: '/mɪs/', vi: 'nhớ (+ V-ing)', example: 'I miss working with my old team.' },
        { en: 'manage to', ipa: '/ˈmæn.ɪdʒ tuː/', vi: 'xoay xở được (+ to-V)', example: 'I managed to finish on time.' },
      ],
      patterns: [
        {
          en: 'After I finish [studying], I plan to [apply for a marketing job].',
          vi: 'Sau khi [học] xong, mình dự định [ứng tuyển việc marketing].',
        },
      ],
      pronunciation: [
        {
          sound: 'manage to /ˈmæn.ɪdʒ tə/',
          tip: {
            vi: 'Manage nhấn âm đầu MÉ-nịt-chờ.',
            en: 'Stress MAN in MAN-age.',
          },
          example: 'manage to finish · plan to apply',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'What do you plan to do after you finish studying this semester?' },
        { speaker: 'B', text: 'I hope to find an internship in digital marketing.' },
        { speaker: 'A', text: 'Great! Do you enjoy working in big teams?' },
        { speaker: 'B', text: 'Yes, I do. Actually, I miss collaborating in person with classmates.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời câu hỏi kiểm tra.', en: 'Listen and complete the quiz.' },
      ],
      voicePromptEn: 'After I finish studying, I plan to find an internship. I enjoy working in teams.',
      voicePromptVi: 'Sau khi học xong, mình dự định tìm một chỗ thực tập. Mình thích làm việc nhóm.',
      nextDayTeaser: { vi: 'Ngày 5: Kể về sở thích và mục tiêu của bạn!', en: 'Day 5: Sharing your hobbies and goals!' },
      listeningQuiz: {
        instruction: { vi: 'Kiểm tra kế hoạch sau kỳ học của người B.', en: 'Check Speaker B’s post-semester plan.' },
        items: [
          {
            id: 'w81d4-q1',
            question: { vi: 'Người B hy vọng làm gì sau khi học xong?', en: 'What does Speaker B hope to do after finishing?' },
            options: ['Đi du lịch 1 năm', 'Tìm chỗ thực tập digital marketing', 'Mở quán cà phê'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói: "I hope to find an internship in digital marketing."', en: 'Find a digital marketing internship.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'w81-hobbies-goals-speaking',
      title: { vi: 'Nói liền mạch: Sở thích (V-ing) & Mục tiêu (to-V)', en: 'Connected Speech: Hobbies & Goals' },
      subtitle: { vi: 'Ghép 4 câu dùng enjoy, avoid, decide, hope', en: 'Blend enjoy, avoid, decide & hope smoothly' },
      goal: {
        vi: 'Nói trôi chảy 3–4 câu về thói quen yêu thích, điều bạn tránh và mục tiêu sắp tới.',
        en: 'Speak 3–4 smooth sentences about what you enjoy, avoid, and plan to do.',
      },
      intro: {
        vi: 'Hãy ghép cả 4 động từ quen thuộc thành một đoạn giới thiệu bản thân thật tự nhiên!',
        en: 'Combine these 4 high-frequency verbs into a natural personal update!',
      },
      vocab: [
        { en: 'spend time', ipa: '/spend taɪm/', vi: 'dành thời gian (+ V-ing)', example: 'I spend time reading every night.' },
      ],
      patterns: [
        {
          en: 'I enjoy […], and I avoid […]. This year, I decided to […] and I hope to […].',
          vi: 'Mình thích […], và tránh […]. Năm nay, mình quyết định […] và hy vọng […].',
        },
      ],
      pronunciation: [
        {
          sound: 'spend time /spend taɪm/',
          tip: {
            vi: 'Đọc nối nhẹ d và t thành spen-taim.',
            en: 'Blend /d/ into /t/ smoothly in spend time.',
          },
          example: 'spend time reading · decided to learn',
        },
      ],
      audioLines: [
        'In my free time, I enjoy listening to English podcasts and cooking.',
        'I try to avoid staying up past midnight on weekdays.',
        'Recently, I decided to practice speaking for 15 minutes every morning.',
        'I hope to feel totally comfortable in English meetings this year.',
      ],
      missionSteps: [
        { vi: 'Thu âm đoạn 4 câu chia sẻ sở thích và mục tiêu của bạn.', en: 'Record a 4-sentence update on your habits and goals.' },
      ],
      voicePromptEn: 'I enjoy listening to music, and I avoid staying up late. I decided to practice English daily.',
      voicePromptVi: 'Mình thích nghe nhạc, và tránh thức khuya. Mình quyết định luyện tiếng Anh mỗi ngày.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill chia V-ing hay to-V trong 4 giây!', en: 'Day 6: 4-second Verb Pattern Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'w81-speed-drill',
      title: { vi: 'Phản xạ nhanh: V-ing hay to-V?', en: 'Speed Drill: V-ing vs. to-V' },
      subtitle: { vi: 'Chọn đúng dạng động từ sau enjoy, avoid, decide, mind', en: 'Instant V-ing or to-V selection' },
      goal: {
        vi: 'Phản xạ đúng ngay lập tức V-ing hoặc to-V sau các động từ lõi.',
        en: 'Produce the right verb form immediately after core verbs.',
      },
      intro: {
        vi: 'Đọc gợi ý và bật ra câu hoàn chỉnh trong 4–5 giây nhé!',
        en: 'Read each prompt and respond in 4–5 seconds!',
      },
      vocab: [
        { en: 'keep going', ipa: '/kiːp ˈɡoʊ.ɪŋ/', vi: 'tiếp tục cố gắng', example: "Don't stop—keep going!" },
      ],
      patterns: [
        {
          en: 'enjoy / avoid / mind / finish + V-ing · decide / hope / plan / offer + to-V',
          vi: 'Nhóm V-ing vs. Nhóm to-V',
        },
      ],
      pronunciation: [
        {
          sound: 'keep going',
          tip: {
            vi: 'Âm /iː/ trong keep kéo dài nhẹ, rõ âm /ŋ/ cuối going.',
            en: 'Keep /iː/ long in keep and /ŋ/ clean in going.',
          },
          example: 'keep going · finish working',
        },
      ],
      audioLines: [
        'I enjoy learning new words, and I plan to review them tonight.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành cả 4 tình huống Speed Drill.', en: 'Finish all 4 Speed Drill prompts.' },
      ],
      voicePromptEn: 'I enjoy traveling, I avoid driving in traffic, and I hope to visit Japan.',
      voicePromptVi: 'Mình thích đi du lịch, tránh lái xe lúc kẹt xe, và hy vọng được đi Nhật.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai trò chuyện về kế hoạch học tập & thói quen!', en: 'Day 7: Habits & Goals Role-Play!' },
      speedDrill: [
        { id: 'w81-sd1', promptEn: 'Say something you enjoy doing on weekends.', promptVi: 'Nói 1 việc bạn thích làm cuối tuần (dùng enjoy).', sampleAnswerEn: 'I enjoy watching movies and drinking coffee.', sampleAnswerVi: 'Mình thích xem phim và uống cà phê.', targetSeconds: 4 },
        { id: 'w81-sd2', promptEn: 'Say something you decided to do this month.', promptVi: 'Nói 1 việc bạn quyết định làm tháng này (dùng decide).', sampleAnswerEn: 'I decided to exercise three times a week.', sampleAnswerVi: 'Mình quyết định tập thể dục 3 lần một tuần.', targetSeconds: 5 },
        { id: 'w81-sd3', promptEn: 'Ask politely: open the door (use Would you mind).', promptVi: 'Nhờ lịch sự: mở cửa giúp (dùng Would you mind).', sampleAnswerEn: 'Would you mind opening the door, please?', sampleAnswerVi: 'Bạn có phiền mở cửa giúp mình không?', targetSeconds: 4 },
        { id: 'w81-sd4', promptEn: 'Say something you avoid doing at night.', promptVi: 'Nói 1 việc bạn tránh làm vào buổi tối (dùng avoid).', sampleAnswerEn: 'I avoid drinking coffee late at night.', sampleAnswerVi: 'Mình tránh uống cà phê vào tối muộn.', targetSeconds: 4 },
      ],
    },
    {
      dayNumber: 7,
      slug: 'w81-roleplay',
      title: { vi: 'Nhập vai: Chia sẻ thói quen & dự định năm nay', en: 'Role-Play: New Habits & Future Goals' },
      subtitle: { vi: 'Hội thoại 4 lượt dùng mượt V-ing và to-V', en: '4-turn dialogue with V-ing and to-V' },
      goal: {
        vi: 'Trò chuyện tự nhiên về thói quen mới, điều tránh làm và kế hoạch sắp tới.',
        en: 'Chat naturally about new habits, things you avoid, and upcoming plans.',
      },
      intro: {
        vi: 'Gặp lại bạn cũ Noah ở quán cà phê và kể cho nhau nghe dạo này hai bạn thay đổi thói quen gì nhé!',
        en: 'Catch up with your friend Noah at a café and share your new habits and goals!',
      },
      vocab: [
        { en: 'stick to', ipa: '/stɪk tuː/', vi: 'kiên trì theo đuổi', example: 'I hope to stick to this routine.' },
      ],
      patterns: [
        {
          en: 'I decided to […], and I really enjoy […].',
          vi: 'Mình quyết định […], và mình thực sự thích […].',
        },
      ],
      pronunciation: [
        {
          sound: 'stick to /stɪk tə/',
          tip: {
            vi: 'Stick nhấn gọn, nối nhanh sang to.',
            en: 'Keep stick crisp and reduce to.',
          },
          example: 'stick to it · enjoy doing',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Long time no see! What have you been up to?' },
        { speaker: 'B', text: 'I decided to learn cooking, and I really enjoy making dinner at home now.' },
        { speaker: 'A', text: 'Awesome! Any other goals this year?' },
        { speaker: 'B', text: 'I avoid working on Sundays, and I hope to travel more!' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành đóng vai với Noah và tự chấm điểm.', en: 'Complete the role-play with Noah and self-rate.' },
      ],
      voicePromptEn: 'I decided to cook more at home, and I really enjoy trying new recipes.',
      voicePromptVi: 'Mình quyết định nấu ăn ở nhà nhiều hơn, và mình rất thích thử các công thức mới.',
      nextDayTeaser: { vi: 'Tuần 82: Nối ý mượt mà (although, however, because, so)!', en: 'Week 82: Linking Words!' },
      rolePlay: {
        scenario: { vi: 'Cà phê trò chuyện với Noah về thói quen mới và mục tiêu năm nay.', en: 'Catching up with Noah on new habits and goals.' },
        partnerName: 'Noah',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Hey! Good to see you. Have you started any new hobbies lately?', vi: 'Chào cậu! Rất vui được gặp lại. Dạo này cậu có bắt đầu sở thích mới nào không?' },
          { speaker: 'learner', en: 'Yes! I decided to join a yoga class, and I really enjoy stretching after work.', vi: 'Có chứ! Mình quyết định đi tập yoga, và mình rất thích giãn cơ sau giờ làm.' },
          { speaker: 'partner', en: 'That sounds healthy. Do you still work late every night?', vi: 'Nghe lành mạnh đấy. Cậu vẫn làm muộn mỗi tối à?' },
          { speaker: 'learner', en: 'Not anymore! I avoid checking work messages after 7 p.m., and I hope to keep this balance.', vi: 'Không nữa rồi! Mình tránh xem tin nhắn công việc sau 7 giờ tối, và hy vọng giữ được cân bằng này.' },
        ],
      },
      rubricCriteria: [
        { id: 'w81-c1', label: { vi: 'Chia đúng V-ing sau enjoy / avoid', en: 'Used -ing after enjoy / avoid' }, description: { vi: 'Tự đánh giá mức độ trôi chảy khi thực hành.', en: 'Self-assess your fluency during practice.' }, maxPoints: 5 },
        { id: 'w81-c2', label: { vi: 'Chia đúng to-V sau decide / hope', en: 'Used to-V after decide / hope' }, description: { vi: 'Tự đánh giá mức độ trôi chảy khi thực hành.', en: 'Self-assess your fluency during practice.' }, maxPoints: 5 },
      ],
    },
  ],
});

export const WEEKS_77_TO_81: LessonDay[] = [
  ...WEEK_77,
  ...WEEK_78,
  ...WEEK_79,
  ...WEEK_80,
  ...WEEK_81,
];
