import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_42 = buildWeekLessons({
  weekNumber: 42,
  level: 'Level A1→A2',
  weekTitleVi: 'Nhà cửa & Việc vặt trong nhà',
  weekTitleEn: 'Household Chores & Home Maintenance',
  days: [
    {
      dayNumber: 1,
      slug: 'daily-household-chores',
      title: { vi: 'Việc nhà hằng ngày: Do the dishes, Vacuum & Laundry', en: 'Daily Chores: Dishes, Vacuuming & Laundry' },
      subtitle: { vi: 'do the laundry, take out the trash, vacuum, wipe down, fold', en: 'Talk about housework clearly' },
      goal: {
        vi: 'Nói chính xác các việc vặt trong nhà và phân biệt cụm "do" vs "make" trong việc nhà.',
        en: 'Describe common household chores accurately using natural collocations.',
      },
      intro: {
        vi: 'Trong tiếng Anh, việc nhà thường đi theo cụm cố định: "do the dishes", "do the laundry", "make the bed", "take out the trash". Tuần 42 giúp bạn nói trơn tru cả việc dọn dẹp lẫn báo hỏng đồ!',
        en: 'Chores follow fixed collocations: do the dishes, do the laundry, make the bed, take out the trash. Master them this week!',
      },
      vocab: [
        { en: 'do the laundry', ipa: '/duː ðə ˈlɑːn.dri/', vi: 'giặt quần áo', example: 'I usually do the laundry on Saturday mornings.', exampleVi: 'Tôi thường giặt quần áo vào sáng thứ Bảy.' },
        { en: 'do the dishes', ipa: '/duː ðə ˈdɪʃ.ɪz/', vi: 'rửa bát đĩa', example: 'If you cook, I will do the dishes.', exampleVi: 'Nếu bạn nấu cơm thì tôi sẽ rửa bát.' },
        { en: 'take out the trash', ipa: '/teɪk aʊt ðə træʃ/', vi: 'đi đổ rác', example: 'Do not forget to take out the trash tonight.', exampleVi: 'Đừng quên đi đổ rác tối nay nhé.' },
        { en: 'vacuum', ipa: '/ˈvæk.juːm/', vi: 'hút bụi', example: 'I need to vacuum the living room rug.', exampleVi: 'Tôi cần hút bụi tấm thảm phòng khách.' },
        { en: 'wipe down', ipa: '/waɪp daʊn/', vi: 'lau sạch (bề mặt bàn, bếp)', example: 'I always wipe down the kitchen counter after cooking.', exampleVi: 'Tôi luôn lau sạch mặt bếp sau khi nấu ăn.' },
        { en: 'fold', ipa: '/foʊld/', vi: 'gấp (quần áo)', example: 'I hate folding clean clothes!', exampleVi: 'Tôi ghét gấp quần áo sạch lắm!' },
      ],
      patterns: [
        {
          en: 'I [usually / need to] [do the laundry] and [take out the trash] on [weekends].',
          vi: 'Tôi [thường / cần] [giặt đồ] và [đổ rác] vào [cuối tuần].',
        },
        {
          en: 'Could you [wipe down the table] while I [do the dishes]?',
          vi: 'Bạn [lau bàn] giúp mình trong lúc mình [rửa bát] được không?',
        },
      ],
      pronunciation: [
        {
          sound: 'laundry /ˈlɑːn.dri/ · vacuum /ˈvæk.juːm/',
          ipa: '/ˈlɑːn.dri · ˈvæk.juːm/',
          tip: { vi: 'Laundry nhấn LÓN: LÓN-đri; vacuum nhấn VÆK: VÆK-yùm.', en: 'Stress LAUN in LAUN-dree and VAC in VAC-yoom.' },
          example: 'do the laundry · vacuum · wipe down',
        },
      ],
      audioLines: [
        'Sunday morning is my main cleaning time at home.',
        'First, I make the bed and put a load of clothes in to do the laundry.',
        'Then, I do the dishes and wipe down the kitchen counters.',
        'After that, I vacuum the living room and fold the clean clothes.',
        'Finally, I take out the trash before relaxing in the afternoon.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu và để ý các cụm động từ việc nhà.', en: 'Listen to the 5 chore lines and note the collocations.' },
        { vi: 'Thu âm 3 việc nhà bạn hay làm nhất vào cuối tuần.', en: 'Record 3 chores you usually do on weekends.' },
      ],
      voicePromptEn: 'On Sundays, I usually do the laundry, vacuum the living room, and take out the trash.',
      voicePromptVi: 'Vào Chủ Nhật, tôi thường giặt quần áo, hút bụi phòng khách và đi đổ rác.',
      nextDayTeaser: { vi: 'Ngày 2: Chia việc nhà với bạn cùng phòng hoặc người thân!', en: 'Day 2: Splitting chores with roommates or family!' },
    },
    {
      dayNumber: 2,
      slug: 'splitting-chores-fairly',
      title: { vi: 'Phân chia Việc nhà & Nhắc nhở Nhẹ nhàng', en: 'Splitting Chores & Polite Reminders' },
      subtitle: { vi: 'your turn, take turns, put away, sweep, tidy up', en: 'Divide housework fairly with roommates or family' },
      goal: {
        vi: 'Nghe hiểu cách phân chia việc nhà theo lượt ("take turns") và nhắc nhở lịch sự.',
        en: 'Understand chore rotations ("take turns") and polite household reminders.',
      },
      intro: {
        vi: 'Ở chung nhà với bạn cùng phòng hay gia đình, biết cách chia việc bằng "take turns" (thay phiên nhau) và "It is your turn to..." sẽ giúp mọi người vui vẻ hơn hẳn!',
        en: 'Sharing a home runs smoother when you use "take turns" and polite reminders like "Would you mind...?".',
      },
      vocab: [
        { en: 'take turns', ipa: '/teɪk tɝːnz/', vi: 'thay phiên nhau, luân phiên', example: 'We take turns cooking dinner every night.', exampleVi: 'Chúng tôi thay phiên nhau nấu bữa tối mỗi đêm.' },
        { en: 'put away', ipa: '/pʊt əˈweɪ/', vi: 'cất gọn vào chỗ cũ', example: 'Please put away your shoes by the door.', exampleVi: 'Hãy cất gọn giày dép ở cửa nhé.' },
        { en: 'tidy up', ipa: '/ˈtaɪ.di ʌp/', vi: 'dọn dẹp gọn gàng', example: 'Let us tidy up before guests arrive.', exampleVi: 'Hãy dọn dẹp gọn gàng trước khi khách tới.' },
        { en: 'sweep', ipa: '/swiːp/', vi: 'quét (nhà, sân)', example: 'I will sweep the kitchen floor.', exampleVi: 'Tôi sẽ quét sàn bếp.' },
        { en: 'run the dishwasher', ipa: '/rʌn ðə ˈdɪʃˌwɑː.ʃɚ/', vi: 'bật máy rửa bát', example: 'Can you run the dishwasher tonight?', exampleVi: 'Tối nay bạn bật máy rửa bát giúp nhé?' },
      ],
      patterns: [
        {
          en: 'We take turns [taking out the trash], and today it is [my / your] turn.',
          vi: 'Chúng tôi thay phiên nhau [đổ rác], và hôm nay tới lượt [tôi / bạn].',
        },
        {
          en: 'Would you mind [sweeping the floor] while I [tidy up]?',
          vi: 'Bạn có phiền [quét sàn] trong lúc mình [dọn gọn] không?',
        },
      ],
      pronunciation: [
        {
          sound: 'put away /pʊt əˈweɪ/ · tidy up /ˈtaɪ.di ʌp/',
          ipa: '/pʊt əˈweɪ · ˈtaɪ.di ʌp/',
          tip: { vi: 'Nối mượt "pu-tə-way" và "tai-dee-yup".', en: 'Link smoothly: "pu-tuh-way" and "tie-dee-yup".' },
          example: 'put away · tidy up · take turns',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hey Sam, our friends are coming over at seven. Can we tidy up a bit?' },
        { speaker: 'B', text: 'Sure! What should I do first?' },
        { speaker: 'A', text: 'Would you mind taking out the trash and sweeping the hallway?' },
        { speaker: 'B', text: 'No problem at all. What about the kitchen?' },
        { speaker: 'A', text: 'I will wipe down the counters and put away the clean dishes.' },
        { speaker: 'B', text: 'Deal! Let us get it done in twenty minutes.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại chia việc nhà và trả lời 3 câu hỏi.', en: 'Listen to the chore dialogue and answer 3 questions.' },
        { vi: 'Nói 2 câu nhờ người khác làm một việc nhà thật lịch sự.', en: 'Record 2 polite chore requests.' },
      ],
      voicePromptEn: 'We take turns doing the dishes. Would you mind taking out the trash while I tidy up?',
      voicePromptVi: 'Chúng tôi thay phiên nhau rửa bát. Bạn đổ rác giúp mình trong lúc mình dọn dẹp nhé?',
      nextDayTeaser: { vi: 'Ngày 3: Báo hỏng đồ trong nhà (vòi nước rỉ, đèn cháy, điều hòa)!', en: 'Day 3: Reporting home repairs & maintenance issues!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại phân chia việc nhà và chọn đáp án đúng.', en: 'Listen and choose the correct answers.' },
        items: [
          {
            id: 'w42d2-q1',
            question: { vi: 'Tại sao hai người cần dọn dẹp nhà?', en: 'Why do they need to tidy up?' },
            options: ['The landlord is visiting', 'Friends are coming over at 7', 'It is laundry day'],
            correctIndex: 1,
            explanation: { vi: 'Người A nói: "our friends are coming over at seven."', en: 'Friends are coming over at 7.' },
          },
          {
            id: 'w42d2-q2',
            question: { vi: 'Sam nhận làm những việc gì?', en: 'Which chores does Sam agree to do?' },
            options: ['Wipe down counters and put away dishes', 'Take out the trash and sweep the hallway', 'Vacuum the rug'],
            correctIndex: 1,
            explanation: { vi: 'Người A nhờ Sam: "taking out the trash and sweeping the hallway".', en: 'Taking out the trash and sweeping the hallway.' },
          },
          {
            id: 'w42d2-q3',
            question: { vi: 'Họ dự định dọn xong trong bao lâu?', en: 'How long do they plan to take?' },
            options: ['20 minutes', '30 minutes', 'An hour'],
            correctIndex: 0,
            explanation: { vi: 'Sam nói: "Let us get it done in twenty minutes."', en: '20 minutes.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'reporting-home-repairs',
      title: { vi: 'Báo hỏng đồ & Gọi Thợ sửa chữa', en: 'Reporting Home Repairs & Maintenance' },
      subtitle: { vi: 'leaking, clogged, broken, out of order, landlord, technician', en: 'Explain household problems clearly' },
      goal: {
        vi: 'Mô tả sự cố hỏng hóc trong nhà (rò nước, nghẹt cống, mất điện, điều hòa hỏng) để gọi thợ hoặc báo chủ nhà.',
        en: 'Describe common home repair issues clearly to a landlord or technician.',
      },
      intro: {
        vi: 'Khi vòi nước bị rỉ ("leaking") hay bồn rửa bị nghẹt ("clogged"), bạn không cần từ vựng kỹ thuật phức tạp—chỉ cần 5 tính từ cốt lõi là báo sửa được ngay!',
        en: 'You do not need technical jargon for home repairs—just 5 core words like leaking, clogged, and broken.',
      },
      vocab: [
        { en: 'leaking', ipa: '/ˈliː.kɪŋ/', vi: 'bị rò rỉ (nước)', example: 'The kitchen faucet is leaking.', exampleVi: 'Vòi nước bếp đang bị rò rỉ.' },
        { en: 'clogged', ipa: '/klɑːɡd/', vi: 'bị tắc, nghẹt (ống nước/bồn rửa)', example: 'The bathroom sink is clogged.', exampleVi: 'Bồn rửa nhà tắm bị tắc rồi.' },
        { en: 'not working', ipa: '/nɑːt ˈwɝː.kɪŋ/', vi: 'không hoạt động, hỏng', example: 'The air conditioner is not working properly.', exampleVi: 'Máy điều hòa hoạt động không bình thường.' },
        { en: 'landlord', ipa: '/ˈlænd.lɔːrd/', vi: 'chủ nhà (cho thuê)', example: 'I called the landlord to fix the heater.', exampleVi: 'Tôi đã gọi chủ nhà đến sửa máy sưởi.' },
        { en: 'fix / repair', ipa: '/fɪks · rɪˈper/', vi: 'sửa chữa', example: 'Can someone come fix it tomorrow?', exampleVi: 'Ngày mai có ai qua sửa được không ạ?' },
      ],
      patterns: [
        {
          en: 'Hi, the [sink / faucet] in my apartment is [clogged / leaking].',
          vi: 'Chào bạn, [bồn rửa / vòi nước] trong căn hộ của tôi bị [tắc / rò rỉ].',
        },
        {
          en: 'Could you send a [technician] to [fix] it [tomorrow morning]?',
          vi: 'Bạn cử [thợ kỹ thuật] tới [sửa] vào [sáng mai] được không?',
        },
      ],
      pronunciation: [
        {
          sound: 'clogged /klɑːɡd/ · leaking /ˈliː.kɪŋ/',
          ipa: '/klɑːɡd · ˈliː.kɪŋ/',
          tip: { vi: 'Clogged chỉ đọc 1 âm tiết KLÓGD, không đọc là cló-gịt.', en: 'Clogged is ONE syllable: KLOGD.' },
          example: 'clogged · leaking · landlord',
        },
      ],
      audioLines: [
        'Hello, building maintenance? This is Minh in Apartment 4B.',
        'I wanted to let you know that my bathroom sink is clogged.',
        'Also, the pipe underneath is leaking a little bit onto the floor.',
        'Oh, thanks for letting us know! Can a technician come by tomorrow at ten a.m.?',
        'Yes, ten a.m. works for me. I will be home all morning.',
      ],
      missionSteps: [
        { vi: 'Nghe cuộc gọi báo sửa chữa và làm bài kiểm tra.', en: 'Listen to the maintenance call and complete the quiz.' },
        { vi: 'Thu âm câu báo sự cố vòi nước rò rỉ hoặc bồn rửa bị tắc.', en: 'Record yourself reporting a leaking faucet or clogged sink.' },
      ],
      voicePromptEn: 'Hi, the bathroom sink in Apartment 4B is clogged and leaking. Could a technician fix it tomorrow?',
      voicePromptVi: 'Chào bạn, bồn rửa nhà tắm ở căn hộ 4B bị tắc và rò nước. Mai thợ kỹ thuật qua sửa được không?',
      nextDayTeaser: { vi: 'Ngày 4: Bảo trì định kỳ & sắp xếp đồ đạc trong nhà!', en: 'Day 4: Home maintenance & organizing!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe cuộc gọi và chọn đáp án đúng.', en: 'Listen to the call and choose the right answer.' },
        items: [
          {
            id: 'w42d3-q1',
            question: { vi: 'Căn hộ 4B gặp sự cố gì?', en: 'What is the problem in Apartment 4B?' },
            options: ['The AC is broken', 'The bathroom sink is clogged and leaking', 'The front door is stuck'],
            correctIndex: 1,
            explanation: { vi: 'Người gọi nói: "my bathroom sink is clogged. Also, the pipe underneath is leaking".', en: 'Bathroom sink is clogged and leaking.' },
          },
          {
            id: 'w42d3-q2',
            question: { vi: 'Thợ kỹ thuật hẹn qua lúc mấy giờ?', en: 'When can the technician come by?' },
            options: ['Tonight at 7 p.m.', 'Tomorrow at 10 a.m.', 'Friday afternoon'],
            correctIndex: 1,
            explanation: { vi: 'Nhân viên hỏi: "Can a technician come by tomorrow at ten a.m.?"', en: 'Tomorrow at 10 a.m.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'home-upkeep-organizing',
      title: { vi: 'Bảo trì Định kỳ & Giữ Nhà Gọn gàng', en: 'Home Upkeep & Decluttering' },
      subtitle: { vi: 'replace, battery, lightbulb, declutter, donate', en: 'Keep your home running smoothly' },
      goal: {
        vi: 'Nói về các việc bảo trì nhỏ tự làm ở nhà như thay bóng đèn, thay pin, dọn bớt đồ cũ.',
        en: 'Talk about small DIY upkeep like changing bulbs, batteries, and decluttering.',
      },
      intro: {
        vi: 'Không phải hỏng gì cũng gọi thợ! Thay bóng đèn ("replace the lightbulb"), kiểm tra pin, hay dọn bớt đồ ít dùng ("declutter") là những chủ đề rất hay gặp khi trò chuyện về nhà cửa.',
        en: 'Talk about everyday upkeep like replacing lightbulbs, checking batteries, and decluttering old items.',
      },
      vocab: [
        { en: 'replace', ipa: '/rɪˈpleɪs/', vi: 'thay thế (cái mới)', example: 'I need to replace the kitchen lightbulb.', exampleVi: 'Tôi cần thay bóng đèn nhà bếp.' },
        { en: 'burned out', ipa: '/bɝːnd aʊt/', vi: 'bị cháy (bóng đèn)', example: 'The hallway lightbulb burned out.', exampleVi: 'Bóng đèn hành lang bị cháy rồi.' },
        { en: 'declutter', ipa: '/diːˈklʌt.ɚ/', vi: 'dọn bớt đồ đạc bừa bộn', example: 'We plan to declutter the closet this weekend.', exampleVi: 'Chúng tôi định dọn bớt tủ quần áo cuối tuần này.' },
        { en: 'donate', ipa: '/ˈdoʊ.neɪt/', vi: 'quyên góp, tặng lại', example: 'I will donate clothes I no longer wear.', exampleVi: 'Tôi sẽ tặng lại những quần áo không mặc nữa.' },
        { en: 'tools', ipa: '/tuːlz/', vi: 'dụng cụ sửa chữa', example: 'Do you have any tools like a screwdriver?', exampleVi: 'Bạn có dụng cụ nào như tua-vít không?' },
      ],
      patterns: [
        {
          en: 'The [lightbulb] burned out, so I need to replace it.',
          vi: '[Bóng đèn] bị cháy rồi, nên tôi cần thay cái mới.',
        },
        {
          en: 'I am going to [declutter] my room and [donate] old [books/clothes].',
          vi: 'Tôi sẽ [dọn gọn] phòng và [tặng] bớt [sách/quần áo] cũ.',
        },
      ],
      pronunciation: [
        {
          sound: 'replace /rɪˈpleɪs/ · donate /ˈdoʊ.neɪt/',
          ipa: '/rɪˈpleɪs · ˈdoʊ.neɪt/',
          tip: { vi: 'Replace nhấn PLACE; donate nhấn DO.', en: 'Stress PLACE in re-PLACE; stress DO in DO-nate.' },
          example: 'replace · burned out · declutter · donate',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Why is the hallway so dark?' },
        { speaker: 'B', text: 'The lightbulb burned out yesterday. I am going to replace it after lunch.' },
        { speaker: 'A', text: 'Oh, and what are those big boxes in the living room?' },
        { speaker: 'B', text: 'I finally decided to declutter my closet! I am going to donate two bags of old clothes.' },
        { speaker: 'A', text: 'That is awesome. It makes the apartment feel so much bigger.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu hỏi kiểm tra.', en: 'Listen to the dialogue and answer 2 quiz questions.' },
        { vi: 'Thu âm 2 câu dùng "replace" và "declutter / donate".', en: 'Record 2 sentences using "replace" and "declutter / donate".' },
      ],
      voicePromptEn: 'The hallway lightbulb burned out, so I will replace it. Then I will declutter my closet and donate old clothes.',
      voicePromptVi: 'Bóng đèn hành lang cháy rồi nên tôi sẽ thay. Sau đó tôi sẽ dọn tủ và tặng bớt quần áo cũ.',
      nextDayTeaser: { vi: 'Ngày 5: Nói liền mạch 1 phút về cách bạn giữ nhà cửa sạch gọn!', en: 'Day 5: 1-minute talk on keeping your home tidy!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w42d4-q1',
            question: { vi: 'Tại sao hành lang lại tối?', en: 'Why is the hallway dark?' },
            options: ['The power is out', 'The lightbulb burned out', 'The curtains are closed'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói: "The lightbulb burned out yesterday."', en: 'The lightbulb burned out.' },
          },
          {
            id: 'w42d4-q2',
            question: { vi: 'Người B định làm gì với hai túi quần áo cũ?', en: 'What is Speaker B going to do with two bags of old clothes?' },
            options: ['Throw them in the trash', 'Donate them', 'Sell them online'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói: "I am going to donate two bags of old clothes."', en: 'Donate them.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'week42-monologue-review',
      title: { vi: 'Tổng hợp & Nói 1 phút về Việc nhà & Bảo trì', en: 'Review & 1-Minute Home & Chores Talk' },
      subtitle: { vi: 'Kể lịch dọn nhà và một lần xử lý hỏng hóc ở nhà', en: 'Talk about your cleaning routine and a home fix' },
      goal: {
        vi: 'Trình bày 1 phút về thói quen dọn dẹp nhà cửa và cách giải quyết khi đồ đạc bị hỏng.',
        en: 'Speak smoothly for 1 minute about cleaning routines and handling a home repair.',
      },
      intro: {
        vi: 'Ghép các cụm việc nhà (do the dishes, vacuum, take out the trash) và từ báo sửa chữa (leaking, clogged, replace) thành bài nói 60 giây nhé.',
        en: 'Combine chore collocations and repair words into a smooth 60-second talk.',
      },
      vocab: [
        { en: 'spotless', ipa: '/ˈspɑːt.ləs/', vi: 'sạch không tì vết', example: 'After two hours, the kitchen was spotless.', exampleVi: 'Sau hai tiếng, căn bếp sạch bong kin kít.' },
      ],
      patterns: [
        {
          en: 'On [weekends], I usually [do the laundry] and [vacuum]. Recently, my [sink] was [leaking], so I [called the landlord].',
          vi: 'Vào [cuối tuần], tôi thường [giặt đồ] và [hút bụi]. Gần đây [bồn rửa] bị [rò nước], nên tôi đã [gọi chủ nhà].',
        },
      ],
      pronunciation: [
        {
          sound: 'spotless · take out the trash',
          ipa: '/ˈspɑːt.ləs · teɪk aʊt ðə træʃ/',
          tip: { vi: 'Nối mượt "tai-kaut-thə-trash".', en: 'Link "take out" smoothly: "tay-kowt".' },
          example: 'spotless · take out the trash · do the dishes',
        },
      ],
      audioLines: [
        'I try to keep my apartment tidy by doing small chores every day.',
        'Every evening, I do the dishes, wipe down the kitchen counter, and take out the trash.',
        'On Saturday mornings, I do the laundry and vacuum the living room.',
        'Last week, my bathroom sink got clogged, so I called the landlord to send a technician.',
        'He fixed it in twenty minutes, and now everything at home works smoothly again.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần.', en: 'Listen to the model talk twice.' },
        { vi: 'Thu âm 1 phút kể về việc nhà hằng tuần của bạn.', en: 'Record a 1-minute talk about your weekly chores.' },
      ],
      voicePromptEn: 'Every evening I do the dishes and wipe down the counter. On weekends I do the laundry and vacuum.',
      voicePromptVi: 'Mỗi tối tôi rửa bát và lau mặt bếp. Cuối tuần tôi giặt quần áo và hút bụi.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill chia việc nhà & báo hỏng đồ!', en: 'Day 6: Speed Drill on chores & repairs!' },
    },
    {
      dayNumber: 6,
      slug: 'week42-speed-drill',
      title: { vi: 'Phản xạ nhanh: Việc nhà & Báo sửa chữa', en: 'Speed Drill: Chores & Home Repairs' },
      subtitle: { vi: 'Trả lời nhanh các câu hỏi về dọn nhà và sự cố', en: 'Respond fast about chores and home issues' },
      goal: {
        vi: 'Bật chuẩn cụm động từ việc nhà và mô tả hỏng hóc trong 4–5 giây.',
        en: 'Produce chore collocations and repair phrases within 4–5 seconds.',
      },
      intro: {
        vi: '5 câu phản xạ nhanh về việc nhà và báo hỏng đồ! Nhớ dùng đúng "do the dishes", "take out the trash", "clogged", "leaking".',
        en: '5 quick prompts on housework and repairs! Watch your collocations.',
      },
      vocab: [
        { en: 'clogged', ipa: '/klɑːɡd/', vi: 'bị tắc', example: 'The sink is clogged.', exampleVi: 'Bồn rửa bị tắc rồi.' },
      ],
      patterns: [
        {
          en: 'The [item] is [leaking / clogged / burned out].',
          vi: '[Món đồ] bị [rò nước / tắc / cháy] rồi.',
        },
      ],
      pronunciation: [
        {
          sound: 'clogged · laundry · vacuum',
          ipa: '/klɑːɡd · ˈlɑːn.dri · ˈvæk.juːm/',
          tip: { vi: 'Clogged đọc gọn 1 âm tiết.', en: 'Keep clogged to one crisp syllable.' },
          example: 'clogged · laundry · vacuum',
        },
      ],
      audioLines: [
        'Whose turn is it to take out the trash? It is my turn today!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành cả 5 câu Speed Drill.', en: 'Complete all 5 Speed Drill prompts.' },
      ],
      voicePromptEn: 'I usually do the laundry on Saturdays, and my kitchen sink is leaking today.',
      voicePromptVi: 'Tôi thường giặt đồ vào thứ Bảy, và hôm nay bồn rửa bếp nhà tôi bị rò nước.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai gọi chủ nhà / thợ sửa chữa đến kiểm tra căn hộ!', en: 'Day 7: Role-play calling the landlord for repairs!' },
      speedDrill: [
        {
          id: 'w42-sd1',
          questionEn: 'What chores do you usually do after dinner?',
          questionVi: 'Sau bữa tối bạn thường làm việc nhà gì?',
          responseSeconds: 4,
          modelAnswerEn: 'I usually do the dishes and wipe down the kitchen counter.',
          hintVi: 'Dùng "do the dishes" và "wipe down".',
        },
        {
          id: 'w42-sd2',
          questionEn: 'How do you and your family or roommates split chores?',
          questionVi: 'Bạn và gia đình/bạn cùng phòng chia việc nhà thế nào?',
          responseSeconds: 5,
          modelAnswerEn: 'We take turns cooking dinner and taking out the trash.',
          hintVi: 'Dùng "take turns + V-ing".',
        },
        {
          id: 'w42-sd3',
          questionEn: 'Report that your kitchen faucet is leaking.',
          questionVi: 'Báo với chủ nhà là vòi nước bếp đang bị rò rỉ.',
          responseSeconds: 4,
          modelAnswerEn: 'Hi, my kitchen faucet is leaking. Could someone fix it?',
          hintVi: 'Dùng "is leaking".',
        },
        {
          id: 'w42-sd4',
          questionEn: 'Report that the bathroom sink is clogged.',
          questionVi: 'Báo là bồn rửa nhà tắm bị tắc.',
          responseSeconds: 4,
          modelAnswerEn: 'The bathroom sink is clogged and will not drain.',
          hintVi: 'Dùng "is clogged".',
        },
        {
          id: 'w42-sd5',
          questionEn: 'What do you need to do when a lightbulb burns out?',
          questionVi: 'Khi bóng đèn bị cháy bạn cần làm gì?',
          responseSeconds: 4,
          modelAnswerEn: 'I need to replace it with a new lightbulb.',
          hintVi: 'Dùng "replace it".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week42-roleplay',
      title: { vi: 'Nhập vai: Báo Sửa chữa với Quản lý Tòa nhà', en: 'Role-Play: Calling Building Maintenance' },
      subtitle: { vi: 'Hội thoại 8 lượt báo sự cố & hẹn giờ thợ qua sửa', en: '8-turn maintenance call with Elena' },
      goal: {
        vi: 'Báo rõ ràng hai sự cố trong nhà, chốt giờ thợ đến sửa và hỏi về việc tự thay bóng đèn.',
        en: 'Report home repair issues clearly and schedule a technician visit.',
      },
      intro: {
        vi: 'Căn hộ của bạn vừa gặp sự cố vòi nước và bồn rửa. Hãy gọi cho quản lý tòa nhà Elena để đặt lịch sửa chữa nhé!',
        en: 'Your apartment has a sink and faucet issue. Call building manager Elena to schedule a repair!',
      },
      vocab: [
        { en: 'stop by', ipa: '/stɑːp baɪ/', vi: 'ghé qua', example: 'The technician can stop by at 2 p.m.', exampleVi: 'Thợ kỹ thuật có thể ghé qua lúc 2 giờ chiều.' },
      ],
      patterns: [
        {
          en: 'The [sink] is [clogged] and the [faucet] is [leaking]. Can a technician stop by [tomorrow]?',
          vi: '[Bồn rửa] bị [tắc] và [vòi nước] bị [rò]. Ngày mai thợ kỹ thuật ghé qua được không?',
        },
      ],
      pronunciation: [
        {
          sound: 'stop by · technician',
          ipa: '/stɑːp baɪ · tekˈnɪʃ.ən/',
          tip: { vi: 'Technician nhấn NISH: tek-NÍ-shần.', en: 'Stress NISH in tech-NI-cian.' },
          example: 'stop by · technician · clogged',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hello, Oakwood Apartments management. Elena speaking!' },
        { speaker: 'B', text: 'Hi Elena, this is Minh in Apartment 3A. My kitchen sink is clogged.' },
        { speaker: 'A', text: 'Oh, sorry to hear that! Is anything else wrong?' },
        { speaker: 'B', text: 'Yes, the faucet is leaking a bit too. Could a technician stop by tomorrow?' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Elena và tự đánh giá.', en: 'Complete the 8-turn role-play with Elena and self-rate.' },
      ],
      voicePromptEn: 'Hi Elena, my kitchen sink is clogged and the faucet is leaking. Tomorrow at 10 a.m. works for me.',
      voicePromptVi: 'Chào Elena, bồn rửa bếp nhà tôi bị tắc và vòi nước bị rò. Ngày mai 10 giờ sáng phù hợp với tôi.',
      nextDayTeaser: { vi: 'Tuần 43: Mô tả ngoại hình & tính cách con người!', en: 'Week 43: Describing Appearance & Personality!' },
      rolePlay: {
        scenario: { vi: 'Gọi điện báo sự cố căn hộ và hẹn lịch thợ sửa chữa với quản lý Elena.', en: 'Reporting apartment issues and scheduling repairs with manager Elena.' },
        partnerName: 'Elena',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Hello, Oakwood Apartments! Elena speaking. How can I help you?', vi: 'Alô, Chung cư Oakwood nghe ạ! Tôi là Elena. Tôi giúp gì được cho bạn?' },
          { speaker: 'learner', en: 'Hi Elena, this is Apartment 3A. My bathroom sink is clogged and the pipe is leaking.', vi: 'Chào Elena, tôi ở căn hộ 3A. Bồn rửa nhà tắm bị tắc và ống nước đang bị rò rỉ.', hint: { vi: 'Dùng "clogged" và "leaking".', en: 'Use "clogged" and "leaking".' } },
          { speaker: 'partner', en: 'Oh no! Thanks for reporting that right away. Is the air conditioner working okay?', vi: 'Ôi thế à! Cảm ơn bạn đã báo ngay. Máy điều hòa vẫn chạy ổn chứ?' },
          { speaker: 'learner', en: 'Yes, the AC works fine, though the hallway lightbulb burned out. Should I replace it myself?', vi: 'Vâng, điều hòa vẫn ổn, chỉ có bóng đèn hành lang bị cháy. Tôi tự thay được không?', hint: { vi: 'Dùng "burned out" và "replace".', en: 'Use "burned out" and "replace".' } },
          { speaker: 'partner', en: 'The technician can replace that too! Are you available tomorrow morning at 10 a.m.?', vi: 'Thợ kỹ thuật thay giúp bạn luôn được! Sáng mai lúc 10 giờ bạn có ở nhà không?' },
          { speaker: 'learner', en: 'Yes, 10 a.m. works for me! I will be home doing the laundry.', vi: 'Có ạ, 10 giờ sáng rất ổn! Lúc đó tôi ở nhà giặt quần áo.', hint: { vi: 'Dùng "works for me" và một việc nhà.', en: 'Use "works for me" and a chore.' } },
          { speaker: 'partner', en: 'Perfect. Please clear the area under the sink before he arrives.', vi: 'Tuyệt vời. Bạn dọn trống khu vực dưới bồn rửa trước khi anh ấy tới nhé.' },
          { speaker: 'learner', en: 'Will do! I will tidy up and put away everything tonight. Thanks, Elena!', vi: 'Chắc chắn rồi! Tối nay tôi sẽ dọn gọn và cất hết đồ ra. Cảm ơn Elena nhé!', hint: { vi: 'Dùng "tidy up" và "put away".', en: 'Use "tidy up" and "put away".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w42-c1', label: { vi: 'Mô tả chính xác sự cố (clogged, leaking, burned out)', en: 'Described repair issues accurately' }, description: { vi: 'Dùng đúng từ vựng hỏng hóc và thay thế.', en: 'Used clogged, leaking, burned out, replace.' }, maxPoints: 5 },
        { id: 'w42-c2', label: { vi: 'Dùng tự nhiên các cụm việc nhà (do the laundry, tidy up, put away)', en: 'Used household chore phrases naturally' }, description: { vi: 'Ghép đúng động từ với danh từ việc nhà.', en: 'Accurate chore collocations.' }, maxPoints: 5 },
        { id: 'w42-c3', label: { vi: 'Chốt giờ hẹn rõ ràng và lịch sự', en: 'Confirmed appointment politely' }, description: { vi: 'Xác nhận thời gian có mặt ở nhà.', en: 'Confirmed availability clearly.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_43 = buildWeekLessons({
  weekNumber: 43,
  level: 'Level A1→A2',
  weekTitleVi: 'Tính cách & Ngoại hình',
  weekTitleEn: 'Describing Appearance & Personality',
  days: [
    {
      dayNumber: 1,
      slug: 'describing-appearance-features',
      title: { vi: 'Mô tả Ngoại hình: Tóc, Chiều cao & Phong cách', en: 'Describing Appearance: Hair, Height & Style' },
      subtitle: { vi: 'medium-height, curly hair, glasses, beard, look like', en: 'Describe people clearly and politely' },
      goal: {
        vi: 'Mô tả ngoại hình một người bạn hoặc đồng nghiệp bằng các tính từ tự nhiên và lịch sự.',
        en: 'Describe someone’s height, hair, and features politely and naturally.',
      },
      intro: {
        vi: 'Khi muốn nhận ra ai đó ở sân bay hoặc kể về một người bạn mới, hãy nắm cấu trúc: "She has + [hair/eyes]" và "He is + [height/build], wearing + [glasses/jacket]".',
        en: 'Use "has + hair/eyes" and "is + height, wearing + glasses/clothes" to describe anyone clearly.',
      },
      vocab: [
        { en: 'medium-height', ipa: '/ˈmiː.di.əm haɪt/', vi: 'cao trung bình', example: 'He is medium-height with short black hair.', exampleVi: 'Anh ấy cao trung bình và để tóc đen ngắn.' },
        { en: 'curly hair', ipa: '/ˈkɝː.li her/', vi: 'tóc xoăn', example: 'My sister has long curly hair.', exampleVi: 'Chị gái tôi có mái tóc xoăn dài.' },
        { en: 'shoulder-length', ipa: '/ˈʃoʊl.dɚ leŋθ/', vi: 'dài ngang vai (tóc)', example: 'She has shoulder-length brown hair.', exampleVi: 'Cô ấy có mái tóc nâu dài ngang vai.' },
        { en: 'wear glasses', ipa: '/wer ˈɡlæs.ɪz/', vi: 'đeo kính', example: 'Does your new manager wear glasses?', exampleVi: 'Quản lý mới của bạn có đeo kính không?' },
        { en: 'beard', ipa: '/bɪrd/', vi: 'râu quai nón / râu cằm', example: 'He has a neat short beard.', exampleVi: 'Anh ấy để râu ngắn gọn gàng.' },
        { en: 'look like', ipa: '/lʊk laɪk/', vi: 'trông giống như', example: 'What does your cousin look like?', exampleVi: 'Anh họ bạn trông như thế nào?' },
      ],
      patterns: [
        {
          en: '[She] is [medium-height] and has [shoulder-length curly hair].',
          vi: '[Cô ấy] cao [trung bình] và có [mái tóc xoăn ngang vai].',
        },
        {
          en: '[He] wears [glasses] and has a [short beard].',
          vi: '[Anh ấy] đeo [kính] và để [râu ngắn].',
        },
      ],
      pronunciation: [
        {
          sound: 'beard /bɪrd/ vs. bird /bɝːd/',
          ipa: '/bɪrd · bɝːd/',
          tip: { vi: 'Beard (râu) đọc có âm "ia": BIA-đ; bird (con chim) đọc là BỚ-đ.', en: 'Beard has an /ɪə/ glide (BEERD); bird has /ɝː/ (BURD).' },
          example: 'beard · curly hair · wear glasses',
        },
      ],
      audioLines: [
        'I am meeting my friend Anna at the train station, but she is running late.',
        'Could you help me look out for her? She is medium-height and has a warm smile.',
        'She has shoulder-length curly brown hair and wears round glasses.',
        'Today she is wearing a light blue denim jacket and carrying a black backpack.',
        'Oh, wait—I think I see her right near the ticket booth!',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mô tả ngoại hình và chú ý phân biệt "is" vs "has".', en: 'Listen to the 5 lines and note "is" vs. "has".' },
        { vi: 'Thu âm 3 câu mô tả ngoại hình của một người bạn thân.', en: 'Record 3 sentences describing a close friend.' },
      ],
      voicePromptEn: 'My friend is medium-height with shoulder-length curly hair, and she wears round glasses.',
      voicePromptVi: 'Bạn tôi cao trung bình, tóc xoăn ngang vai và đeo kính tròn.',
      nextDayTeaser: { vi: 'Ngày 2: Mô tả tính cách: "outgoing", "reliable", "easygoing"!', en: 'Day 2: Personality traits: outgoing, reliable & easygoing!' },
    },
    {
      dayNumber: 2,
      slug: 'personality-traits-positive',
      title: { vi: 'Tính cách Tích cực: Hòa đồng, Đáng tin & Dễ gần', en: 'Positive Personality Traits' },
      subtitle: { vi: 'outgoing, easygoing, reliable, thoughtful, sense of humor', en: 'Describe character beyond just "nice"' },
      goal: {
        vi: 'Dùng từ vựng phong phú thay cho "nice" hay "good" khi khen tính cách ai đó.',
        en: 'Go beyond "nice" and describe personality traits naturally.',
      },
      intro: {
        vi: 'Thay vì lúc nào cũng nói "He is very nice", hãy nâng cấp lên "He is easygoing and super reliable" (dễ tính và cực kỳ đáng tin cậy)!',
        en: 'Upgrade from "very nice" to specific traits like "easygoing", "reliable", and "thoughtful".',
      },
      vocab: [
        { en: 'outgoing', ipa: '/ˌaʊtˈɡoʊ.ɪŋ/', vi: 'hòa đồng, hướng ngoại', example: 'Maria is very outgoing and makes friends easily.', exampleVi: 'Maria rất hòa đồng và dễ kết bạn.' },
        { en: 'easygoing', ipa: '/ˌiː.ziˈɡoʊ.ɪŋ/', vi: 'dễ tính, thoải mái', example: 'My roommate is super easygoing.', exampleVi: 'Bạn cùng phòng của tôi cực kỳ dễ tính.' },
        { en: 'reliable', ipa: '/rɪˈlaɪ.ə.bəl/', vi: 'đáng tin cậy', example: 'You can count on Ken—he is very reliable.', exampleVi: 'Bạn có thể tin tưởng Ken—anh ấy rất đáng tin.' },
        { en: 'thoughtful', ipa: '/ˈθɑːt.fəl/', vi: 'chu đáo, tinh tế', example: 'That was so thoughtful of you to bring tea!', exampleVi: 'Bạn thật chu đáo khi mang trà tới!' },
        { en: 'sense of humor', ipa: '/sens əv ˈhjuː.mɚ/', vi: 'khiếu hài hước', example: 'She has a great sense of humor.', exampleVi: 'Cô ấy có khiếu hài hước tuyệt vời.' },
      ],
      patterns: [
        {
          en: 'What is [he/she] like? — [She] is [easygoing] and has a great [sense of humor].',
          vi: '[Anh ấy/Cô ấy] là người thế nào? — [Cô ấy] rất [dễ tính] và có [khiếu hài hước].',
          note: { vi: '"What is she like?" hỏi về TÍNH CÁCH; "What does she look like?" hỏi về NGOẠI HÌNH.', en: '"What is she like?" asks about personality; "What does she look like?" asks about appearance.' },
        },
      ],
      pronunciation: [
        {
          sound: 'reliable /rɪˈlaɪ.ə.bəl/ · thoughtful /ˈθɑːt.fəl/',
          ipa: '/rɪˈlaɪ.ə.bəl · ˈθɑːt.fəl/',
          tip: { vi: 'Reliable nhấn LAI: ri-LAI-ơ-bồ; thoughtful bắt đầu bằng âm /θ/.', en: 'Stress LIE in re-LI-a-ble; start thoughtful with /θ/.' },
          example: 'reliable · thoughtful · easygoing',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'So, how is your new teammate, Kevin?' },
        { speaker: 'B', text: 'He is great! He is really easygoing, so working together feels effortless.' },
        { speaker: 'A', text: 'Is he quiet or outgoing?' },
        { speaker: 'B', text: 'Pretty outgoing! He also has a great sense of humor and makes everyone laugh.' },
        { speaker: 'A', text: 'That sounds awesome. Is he reliable with deadlines too?' },
        { speaker: 'B', text: 'Definitely. He always finishes his part on time.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi kiểm tra.', en: 'Listen to the conversation and answer 3 questions.' },
        { vi: 'Thu âm 2 câu mô tả tính cách của đồng nghiệp hoặc bạn thân.', en: 'Record 2 sentences describing a coworker or friend.' },
      ],
      voicePromptEn: 'My teammate is easygoing and reliable, and he has a great sense of humor.',
      voicePromptVi: 'Đồng đội của tôi rất dễ tính, đáng tin cậy và có khiếu hài hước tuyệt vời.',
      nextDayTeaser: { vi: 'Ngày 3: Nói khéo về khuyết điểm & sự khác biệt tính cách!', en: 'Day 3: Talking tactfully about weaknesses & contrasts!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại về Kevin và chọn đáp án đúng.', en: 'Listen to the chat about Kevin and choose the right answer.' },
        items: [
          {
            id: 'w43d2-q1',
            question: { vi: 'Tại sao làm việc với Kevin lại thấy thoải mái?', en: 'Why does working with Kevin feel effortless?' },
            options: ['He is very quiet', 'He is really easygoing', 'He works from home'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói: "He is really easygoing, so working together feels effortless."', en: 'He is really easygoing.' },
          },
          {
            id: 'w43d2-q2',
            question: { vi: 'Kevin làm mọi người cười nhờ điều gì?', en: 'What makes everyone laugh around Kevin?' },
            options: ['His great sense of humor', 'His funny glasses', 'His coffee stories'],
            correctIndex: 0,
            explanation: { vi: 'Người B nói: "He also has a great sense of humor and makes everyone laugh."', en: 'His great sense of humor.' },
          },
          {
            id: 'w43d2-q3',
            question: { vi: 'Kevin có đáng tin cậy về hạn chót công việc không?', en: 'Is Kevin reliable with deadlines?' },
            options: ['Not always', 'Yes, he finishes on time', 'He is often late'],
            correctIndex: 1,
            explanation: { vi: 'Người B khẳng định: "Definitely. He always finishes his part on time."', en: 'Yes, he always finishes on time.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'tactful-personality-contrasts',
      title: { vi: 'Nói khéo về Khuyết điểm & So sánh Tính cách', en: 'Tactful Traits & Personality Contrasts' },
      subtitle: { vi: 'reserved, stubborn, impatient, a bit, tend to', en: 'Soften negative traits politely' },
      goal: {
        vi: 'Dùng "a bit", "sometimes", "tend to" để nói về nhược điểm một cách tinh tế, không nặng lời.',
        en: 'Use softeners like "a bit" and "tend to" to mention flaws tactfully.',
      },
      intro: {
        vi: 'Khi nói về điểm yếu của bản thân hoặc người khác (ví dụ hơi bướng hay hơi thiếu kiên nhẫn), người bản xứ luôn đệm thêm "a bit" hoặc "tend to be" để nghe nhẹ nhàng hơn.',
        en: 'Soften traits like "stubborn" or "impatient" with "a bit" or "tend to be" so you sound polite and balanced.',
      },
      vocab: [
        { en: 'reserved', ipa: '/rɪˈzɝːvd/', vi: 'kín đáo, ít nói lúc mới gặp', example: 'He is a bit reserved at first, then very friendly.', exampleVi: 'Ban đầu anh ấy hơi kín đáo, sau đó rất thân thiện.' },
        { en: 'impatient', ipa: '/ɪmˈpeɪ.ʃənt/', vi: 'thiếu kiên nhẫn, hay sốt ruột', example: 'I tend to get impatient in slow traffic.', exampleVi: 'Tôi hay bị sốt ruột khi kẹt xe chậm.' },
        { en: 'stubborn', ipa: '/ˈstʌb.ɚn/', vi: 'bướng bỉnh, cứng đầu', example: 'She can be a little stubborn sometimes.', exampleVi: 'Thỉnh thoảng cô ấy hơi bướng một chút.' },
        { en: 'organized', ipa: '/ˈɔːr.ɡə.naɪzd/', vi: 'ngăn nắp, có tổ chức', example: 'Unlike me, my sister is super organized.', exampleVi: 'Khác với tôi, chị gái tôi cực kỳ ngăn nắp.' },
        { en: 'tend to', ipa: '/tend tuː/', vi: 'có xu hướng (làm gì)', example: 'I tend to overthink small details.', exampleVi: 'Tôi hay suy nghĩ quá nhiều về tiểu tiết.' },
      ],
      patterns: [
        {
          en: 'At first [he] seems [reserved], but once you know [him], [he] is [very warm].',
          vi: 'Ban đầu trông [anh ấy] hơi [kín đáo], nhưng quen rồi thì [rất ấm áp].',
        },
        {
          en: 'I tend to be a bit [impatient], though I am working on it.',
          vi: 'Tôi có xu hướng hơi [sốt ruột] một chút, dù tôi đang cố sửa.',
        },
      ],
      pronunciation: [
        {
          sound: 'reserved /rɪˈzɝːvd/ · stubborn /ˈstʌb.ɚn/',
          ipa: '/rɪˈzɝːvd · ˈstʌb.ɚn/',
          tip: { vi: 'Reserved nhấn ZERVD; stubborn nhấn STUB.', en: 'Stress ZERVD in re-SERVED; stress STUB in STUB-born.' },
          example: 'reserved · stubborn · impatient',
        },
      ],
      audioLines: [
        'My brother and I have completely opposite personalities.',
        'I am pretty outgoing and love chatting with new people right away.',
        'My brother, on the other hand, is a bit reserved at first.',
        'He is super organized and reliable, though he can be slightly stubborn.',
        'As for me, I tend to be a little impatient, so we actually balance each other out!',
      ],
      missionSteps: [
        { vi: 'Nghe đoạn so sánh hai anh em và trả lời câu hỏi.', en: 'Listen to the sibling comparison and complete the quiz.' },
        { vi: 'Nói 2 câu về một điểm mạnh và một điểm bạn đang cố sửa bằng "a bit / tend to".', en: 'Speak 2 sentences about a strength and a flaw using "a bit / tend to".' },
      ],
      voicePromptEn: 'At first I seem a bit reserved, and I tend to be slightly impatient, though I am very reliable.',
      voicePromptVi: 'Ban đầu trông tôi hơi kín đáo và hay sốt ruột một chút, nhưng tôi rất đáng tin cậy.',
      nextDayTeaser: { vi: 'Ngày 4: Ấn tượng đầu tiên & Nói về người giống nhau!', en: 'Day 4: First impressions & family resemblance!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe đoạn mẫu và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w43d3-q1',
            question: { vi: 'Người anh trai của người nói có tính cách thế nào lúc mới gặp?', en: 'How is the speaker’s brother at first?' },
            options: ['Super talkative', 'A bit reserved', 'Impatient'],
            correctIndex: 1,
            explanation: { vi: 'Audio nói: "My brother, on the other hand, is a bit reserved at first."', en: 'A bit reserved at first.' },
          },
          {
            id: 'w43d3-q2',
            question: { vi: 'Bản thân người nói có xu hướng gì?', en: 'What does the speaker tend to be?' },
            options: ['Slightly stubborn', 'A little impatient', 'Very reserved'],
            correctIndex: 1,
            explanation: { vi: 'Audio nói: "I tend to be a little impatient".', en: 'A little impatient.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'first-impressions-resemblance',
      title: { vi: 'Ấn tượng Đầu tiên & Giống ai trong Gia đình', en: 'First Impressions & Resemblance' },
      subtitle: { vi: 'take after, first impression, get along with, approachable', en: 'Talk about who you take after and why' },
      goal: {
        vi: 'Kể bạn giống bố hay mẹ ("take after") về ngoại hình hoặc tính cách, và nói về ấn tượng ban đầu.',
        en: 'Talk about family resemblance ("take after") and first impressions.',
      },
      intro: {
        vi: 'Cụm "take after" (giống ai về nét mặt hoặc tính nết) và "get along well with" (hòa hợp với ai) cực kỳ phổ biến trong giao tiếp hằng ngày.',
        en: 'Use "take after" for family traits and "get along with" to describe great relationships.',
      },
      vocab: [
        { en: 'take after', ipa: '/teɪk ˈæf.tɚ/', vi: 'giống (bố/mẹ/người thân)', example: 'I take after my mom in personality.', exampleVi: 'Tôi giống mẹ ở tính cách.' },
        { en: 'approachable', ipa: '/əˈproʊ.tʃə.bəl/', vi: 'dễ gần, cởi mở', example: 'Our new manager seems very approachable.', exampleVi: 'Quản lý mới của chúng tôi trông rất dễ gần.' },
        { en: 'get along with', ipa: '/ɡet əˈlɑːŋ wɪð/', vi: 'hòa hợp, hợp tính với', example: 'We get along well with each other.', exampleVi: 'Chúng tôi rất hợp tính nhau.' },
        { en: 'warm', ipa: '/wɔːrm/', vi: 'ấm áp, thân thiện', example: 'She gave everyone a warm welcome.', exampleVi: 'Cô ấy chào đón mọi người rất ấm áp.' },
        { en: 'in common', ipa: '/ɪn ˈkɑː.mən/', vi: 'điểm chung', example: 'We have a lot in common.', exampleVi: 'Chúng tôi có rất nhiều điểm chung.' },
      ],
      patterns: [
        {
          en: 'People say I [look like my dad], but I [take after my mom] in personality.',
          vi: 'Mọi người bảo tôi [giống bố], nhưng tính cách lại [giống mẹ].',
        },
        {
          en: 'We get along really well because we have [a lot in common].',
          vi: 'Chúng tôi rất hợp nhau vì có [nhiều điểm chung].',
        },
      ],
      pronunciation: [
        {
          sound: 'approachable /əˈproʊ.tʃə.bəl/',
          ipa: '/əˈproʊ.tʃə.bəl/',
          tip: { vi: 'Nhấn âm PROACH: ơ-PRÔU-chờ-bồ.', en: 'Stress PROACH: uh-PROH-chuh-buhl.' },
          example: 'approachable · take after · get along with',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Have you met our new neighbor, Claire?' },
        { speaker: 'B', text: 'Yes! My first impression was that she is super warm and approachable.' },
        { speaker: 'A', text: 'Nice! What does she look like?' },
        { speaker: 'B', text: 'She is tall with short wavy hair and wears bright red glasses.' },
        { speaker: 'A', text: 'Do you two get along well?' },
        { speaker: 'B', text: 'Definitely—we have a lot in common, especially cooking and hiking!' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại về hàng xóm mới và làm bài kiểm tra.', en: 'Listen to the neighbor chat and complete the quiz.' },
        { vi: 'Thu âm 2 câu nói bạn giống bố hay mẹ ở điểm nào.', en: 'Record 2 sentences about who you take after.' },
      ],
      voicePromptEn: 'People say I look like my dad, but I take after my mom because we are both easygoing.',
      voicePromptVi: 'Mọi người bảo tôi giống bố, nhưng tôi giống mẹ ở chỗ cả hai đều dễ tính.',
      nextDayTeaser: { vi: 'Ngày 5: Nói liền mạch 1 phút mô tả một người bạn ngưỡng mộ!', en: 'Day 5: 1-minute talk describing someone you admire!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại về Claire và chọn đáp án đúng.', en: 'Listen to the dialogue about Claire and pick the right answer.' },
        items: [
          {
            id: 'w43d4-q1',
            question: { vi: 'Ấn tượng đầu tiên về Claire là gì?', en: 'What was the first impression of Claire?' },
            options: ['A bit reserved', 'Super warm and approachable', 'Slightly stubborn'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói: "she is super warm and approachable."', en: 'Super warm and approachable.' },
          },
          {
            id: 'w43d4-q2',
            question: { vi: 'Họ có điểm chung sở thích nào?', en: 'What do they have in common?' },
            options: ['Cooking and hiking', 'Swimming and reading', 'Movies and music'],
            correctIndex: 0,
            explanation: { vi: 'Người B nói: "we have a lot in common, especially cooking and hiking!"', en: 'Cooking and hiking.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'week43-monologue-review',
      title: { vi: 'Tổng hợp & Mô tả một Người bạn Quý mến (1 phút)', en: 'Review & 1-Minute Person Description' },
      subtitle: { vi: 'Kết hợp ngoại hình + tính cách + lý do hợp nhau', en: 'Blend appearance, personality, and shared interests' },
      goal: {
        vi: 'Nói liền mạch 1 phút mô tả ngoại hình và tính cách của một người thân hoặc bạn bè.',
        en: 'Deliver a 1-minute description covering both appearance and personality.',
      },
      intro: {
        vi: 'Một bài mô tả người hay luôn có đủ 3 phần: ngoại hình nổi bật, tính cách chính (kèm ví dụ), và cảm nhận khi ở cạnh họ.',
        en: 'A great description covers 3 parts: key appearance, core personality traits, and why you enjoy being around them.',
      },
      vocab: [
        { en: 'down-to-earth', ipa: '/ˌdaʊn.tuːˈɝːθ/', vi: 'chân chất, gần gũi, thực tế', example: 'Even though she is successful, she is very down-to-earth.', exampleVi: 'Dù thành công nhưng cô ấy rất gần gũi, chân chất.' },
      ],
      patterns: [
        {
          en: 'One person I really admire is [name]. Physically, [he/she] is... Personality-wise, [he/she] is...',
          vi: 'Một người tôi rất quý mến là [tên]. Về ngoại hình, [anh/cô ấy]... Về tính cách, [anh/cô ấy]...',
        },
      ],
      pronunciation: [
        {
          sound: 'down-to-earth · sense of humor',
          ipa: '/ˌdaʊn.tuːˈɝːθ · sens əv ˈhjuː.mɚ/',
          tip: { vi: 'Nhấn EARTH ở cuối cụm down-to-earth.', en: 'Stress EARTH at the end of down-to-EARTH.' },
          example: 'down-to-earth · sense of humor · approachable',
        },
      ],
      audioLines: [
        'One of my favorite people is my older cousin, Linh.',
        'She is medium-height with shoulder-length curly hair, and she always wears round glasses.',
        'At first, she seems a bit reserved, but once you talk to her, she is super warm and approachable.',
        'She is very reliable and thoughtful, and she has a great sense of humor.',
        'We get along really well because we have a lot in common and love trying new cafés together.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần.', en: 'Listen to the model description twice.' },
        { vi: 'Thu âm 1 phút mô tả một người bạn thân hoặc người thân của bạn.', en: 'Record a 1-minute talk describing a friend or family member.' },
      ],
      voicePromptEn: 'My cousin is medium-height with curly hair. She is thoughtful, reliable, and has a great sense of humor.',
      voicePromptVi: 'Chị họ tôi cao trung bình và tóc xoăn. Chị ấy chu đáo, đáng tin cậy và rất hài hước.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phân biệt "look like" vs "be like" trong 4 giây!', en: 'Day 6: Speed Drill on appearance & personality!' },
    },
    {
      dayNumber: 6,
      slug: 'week43-speed-drill',
      title: { vi: 'Phản xạ nhanh: Ngoại hình & Tính cách', en: 'Speed Drill: Appearance & Personality' },
      subtitle: { vi: 'Phân biệt nhanh "What does he look like?" vs "What is he like?"', en: 'Respond fast to appearance and character questions' },
      goal: {
        vi: 'Trả lời đúng trọng tâm câu hỏi ngoại hình hay tính cách chỉ trong 4–5 giây.',
        en: 'Answer appearance vs. personality questions accurately in 4–5 seconds.',
      },
      intro: {
        vi: 'Mẹo cực nhanh: nghe thấy "LOOK like" → tả mắt, tóc, kính, chiều cao. Nghe thấy "BE like" → tả tính cách!',
        en: 'Quick tip: "LOOK like" = hair, height, glasses. "BE like" = personality traits!',
      },
      vocab: [
        { en: 'easygoing', ipa: '/ˌiː.ziˈɡoʊ.ɪŋ/', vi: 'dễ tính', example: 'She is very easygoing.', exampleVi: 'Cô ấy rất dễ tính.' },
      ],
      patterns: [
        {
          en: 'He/She has [hair] and wears [glasses]. / He/She is [outgoing and reliable].',
          vi: 'Anh/Cô ấy có [tóc] và đeo [kính]. / Anh/Cô ấy [hòa đồng và đáng tin].',
        },
      ],
      pronunciation: [
        {
          sound: 'beard · reliable · reserved',
          ipa: '/bɪrd · rɪˈlaɪ.ə.bəl · rɪˈzɝːvd/',
          tip: { vi: 'Phân biệt rõ "beard" (râu) và "bird" (chim).', en: 'Keep "beard" /bɪrd/ distinct from "bird" /bɝːd/.' },
          example: 'beard · reliable · reserved',
        },
      ],
      audioLines: [
        'What is your best friend like? She is thoughtful, outgoing, and super reliable!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill.', en: 'Complete all 5 Speed Drill prompts.' },
      ],
      voicePromptEn: 'He is medium-height with a short beard, and he is very easygoing and reliable.',
      voicePromptVi: 'Anh ấy cao trung bình, để râu ngắn, và rất dễ tính, đáng tin cậy.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai mô tả người bạn sắp đón ở sân bay!', en: 'Day 7: Role-play describing a friend at the airport!' },
      speedDrill: [
        {
          id: 'w43-sd1',
          questionEn: 'What does your best friend look like?',
          questionVi: 'Bạn thân của bạn trông ngoại hình như thế nào?',
          responseSeconds: 5,
          modelAnswerEn: 'She is medium-height with shoulder-length hair and wears glasses.',
          hintVi: 'Tả NGOẠI HÌNH (cao, tóc, kính).',
        },
        {
          id: 'w43-sd2',
          questionEn: 'What is your best friend like?',
          questionVi: 'Bạn thân của bạn có tính cách như thế nào?',
          responseSeconds: 5,
          modelAnswerEn: 'She is easygoing, thoughtful, and has a great sense of humor.',
          hintVi: 'Tả TÍNH CÁCH (easygoing, reliable, outgoing...).',
        },
        {
          id: 'w43-sd3',
          questionEn: 'Who do you take after in your family?',
          questionVi: 'Trong gia đình bạn giống ai nhất?',
          responseSeconds: 4,
          modelAnswerEn: 'I take after my mom in personality because we are both calm.',
          hintVi: 'Dùng "I take after...".',
        },
        {
          id: 'w43-sd4',
          questionEn: 'Mention one small weakness tactfully using "a bit" or "tend to".',
          questionVi: 'Nói khéo một nhược điểm nhỏ của bản thân dùng "a bit" hoặc "tend to".',
          responseSeconds: 5,
          modelAnswerEn: 'I tend to be a bit impatient when I am stuck in traffic.',
          hintVi: 'Dùng "tend to be a bit...".',
        },
        {
          id: 'w43-sd5',
          questionEn: 'Why do you get along well with your favorite coworker or friend?',
          questionVi: 'Tại sao bạn hợp với người bạn hoặc đồng nghiệp yêu thích?',
          responseSeconds: 5,
          modelAnswerEn: 'We get along well because we have a lot in common and he is reliable.',
          hintVi: 'Dùng "get along well" và "have a lot in common".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week43-roleplay',
      title: { vi: 'Nhập vai: Mô tả Đồng nghiệp mới & Đón bạn', en: 'Role-Play: Describing Someone New' },
      subtitle: { vi: 'Hội thoại 8 lượt mô tả ngoại hình và tính cách đồng nghiệp mới', en: '8-turn chat with coworker Hannah' },
      goal: {
        vi: 'Mô tả rõ ngoại hình để nhận diện người và chia sẻ nhận xét về tính cách.',
        en: 'Describe someone’s appearance clearly and share balanced personality impressions.',
      },
      intro: {
        vi: 'Đồng nghiệp mới tên David sắp qua văn phòng của bạn, nhưng Hannah chưa gặp anh ấy bao giờ. Hãy mô tả ngoại hình và tính cách của David giúp Hannah nhé!',
        en: 'New colleague David is visiting your office, and Hannah has never met him. Describe what he looks like and what he is like!',
      },
      vocab: [
        { en: 'easy to spot', ipa: '/ˈiː.zi tuː spɑːt/', vi: 'dễ nhận ra', example: 'With his bright blue backpack, he is easy to spot.', exampleVi: 'Với chiếc balo xanh nổi bật, anh ấy rất dễ nhận ra.' },
      ],
      patterns: [
        {
          en: 'He is [tall] with [curly hair], and personality-wise he is [approachable and reliable].',
          vi: 'Anh ấy [cao], [tóc xoăn], còn về tính cách thì rất [dễ gần và đáng tin].',
        },
      ],
      pronunciation: [
        {
          sound: 'easy to spot · approachable',
          ipa: '/ˈiː.zi tuː spɑːt · əˈproʊ.tʃə.bəl/',
          tip: { vi: 'Nhấn PROACH trong approachable.', en: 'Stress PROACH in ap-PROACH-a-ble.' },
          example: 'easy to spot · approachable · medium-height',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hey! I am going downstairs to meet David. What does he look like?' },
        { speaker: 'B', text: 'He is medium-height with short curly hair and a neat beard.' },
        { speaker: 'A', text: 'Got it. And what is he like? Is he easy to talk to?' },
        { speaker: 'B', text: 'Yes! He seems a bit reserved at first, but he is super thoughtful and reliable.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Hannah và tự đánh giá.', en: 'Complete the 8-turn role-play with Hannah and self-rate.' },
      ],
      voicePromptEn: 'He is medium-height with a neat beard and glasses. He is super approachable and reliable.',
      voicePromptVi: 'Anh ấy cao trung bình, để râu gọn và đeo kính. Anh ấy rất dễ gần và đáng tin cậy.',
      nextDayTeaser: { vi: 'Tuần 44: Diễn tả cảm xúc, tâm trạng & biết cách đồng cảm!', en: 'Week 44: Feelings, Moods & Empathy!' },
      rolePlay: {
        scenario: { vi: 'Mô tả ngoại hình và tính cách của đồng nghiệp mới David cho Hannah.', en: 'Describing new colleague David’s appearance and personality to Hannah.' },
        partnerName: 'Hannah',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Hey! I need to pick up David from the lobby, but I have never met him. What does he look like?', vi: 'Này! Mình phải xuống sảnh đón David mà chưa gặp anh ấy bao giờ. Trông anh ấy thế nào?' },
          { speaker: 'learner', en: 'He is medium-height with short curly hair, a neat beard, and he wears glasses.', vi: 'Anh ấy cao trung bình, tóc xoăn ngắn, để râu gọn gàng và có đeo kính.', hint: { vi: 'Dùng "medium-height", "curly hair", "beard", "wears glasses".', en: 'Describe height, hair, beard, and glasses.' } },
          { speaker: 'partner', en: 'Okay, that should make him easy to spot! Is he wearing anything bright?', vi: 'Ồ thế thì dễ nhận ra rồi! Anh ấy có mặc đồ gì nổi bật không?' },
          { speaker: 'learner', en: 'He usually wears a navy blue jacket and carries a brown leather bag.', vi: 'Anh ấy thường mặc áo khoác xanh navy và mang túi da màu nâu.', hint: { vi: 'Nêu thêm trang phục hoặc phụ kiện.', en: 'Mention clothing or a bag.' } },
          { speaker: 'partner', en: 'Great! And what is he like? We are working on a project together next week.', vi: 'Tuyệt! Thế tính cách anh ấy thế nào? Tuần sau tụi mình làm chung dự án đấy.' },
          { speaker: 'learner', en: 'At first he is a bit reserved, but once you chat, he is very warm, approachable, and reliable.', vi: 'Ban đầu anh ấy hơi kín đáo một chút, nhưng nói chuyện rồi thì rất ấm áp, dễ gần và đáng tin.', hint: { vi: 'Dùng "reserved at first", "approachable", "reliable".', en: 'Use "reserved at first", "approachable", and "reliable".' } },
          { speaker: 'partner', en: 'That sounds wonderful. Does he have a good sense of humor too?', vi: 'Nghe tuyệt quá. Anh ấy có khiếu hài hước không?' },
          { speaker: 'learner', en: 'Yes, he has a great sense of humor! You two will get along really well.', vi: 'Có chứ, anh ấy hài hước lắm! Hai người sẽ rất hợp nhau đấy.', hint: { vi: 'Dùng "sense of humor" và "get along really well".', en: 'Use "sense of humor" and "get along really well".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w43-c1', label: { vi: 'Mô tả rõ ngoại hình (chiều cao, tóc, kính/râu)', en: 'Described appearance clearly' }, description: { vi: 'Dùng đúng "is + adj" và "has + noun".', en: 'Used "is" and "has" accurately.' }, maxPoints: 5 },
        { id: 'w43-c2', label: { vi: 'Mô tả tính cách đa dạng, biết nói khéo', en: 'Varied & tactful personality words' }, description: { vi: 'Dùng "a bit reserved", "approachable", "reliable", "sense of humor".', en: 'Used softeners and rich personality traits.' }, maxPoints: 5 },
        { id: 'w43-c3', label: { vi: 'Phát âm chuẩn "beard", "approachable", "reliable"', en: 'Clear key word pronunciation' }, description: { vi: 'Không nhầm beard/bird, nhấn đúng trọng âm.', en: 'Clear beard vowel and word stress.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_44 = buildWeekLessons({
  weekNumber: 44,
  level: 'Level A1→A2',
  weekTitleVi: 'Cảm xúc & Tâm trạng',
  weekTitleEn: 'Feelings, Moods & Empathy',
  days: [
    {
      dayNumber: 1,
      slug: 'expressing-feelings-beyond-happy-sad',
      title: { vi: 'Cảm xúc Tinh tế: Nâng cấp khỏi "Happy / Sad"', en: 'Nuanced Feelings Beyond Happy & Sad' },
      subtitle: { vi: 'relieved, overwhelmed, thrilled, frustrated, exhausted', en: 'Express exact moods naturally' },
      goal: {
        vi: 'Dùng 6 tính từ cảm xúc chuẩn xác thay cho "happy", "sad", "tired".',
        en: 'Replace basic words with exact mood adjectives like relieved, thrilled, and overwhelmed.',
      },
      intro: {
        vi: 'Thay vì lúc nào cũng "I am tired" hay "I am happy", người bản xứ dùng "exhausted" (kiệt sức), "relieved" (nhẹ nhõm), "overwhelmed" (quá tải), "thrilled" (phấn khích)!',
        en: 'Move beyond "happy", "sad", and "tired" with natural A2 mood words like relieved, overwhelmed, and thrilled.',
      },
      vocab: [
        { en: 'relieved', ipa: '/rɪˈliːvd/', vi: 'nhẹ nhõm, thở phào', example: 'I was so relieved when I passed the test.', exampleVi: 'Tôi nhẹ cả người khi thi đỗ.' },
        { en: 'overwhelmed', ipa: '/ˌoʊ.vɚˈwelmd/', vi: 'choáng ngợp, quá tải', example: 'I feel a bit overwhelmed with work this week.', exampleVi: 'Tuần này tôi thấy hơi quá tải với công việc.' },
        { en: 'thrilled', ipa: '/θrɪld/', vi: 'vui sướng, phấn khích', example: 'We are thrilled about the new baby!', exampleVi: 'Chúng tôi vô cùng vui mừng đón em bé!' },
        { en: 'frustrated', ipa: '/ˈfrʌs.treɪ.tɪd/', vi: 'bực bội, nản lòng (vì việc không trôi)', example: 'He felt frustrated when the laptop froze.', exampleVi: 'Anh ấy thấy bực bội khi máy tính bị đơ.' },
        { en: 'exhausted', ipa: '/ɪɡˈzɑːs.tɪd/', vi: 'kiệt sức, mệt nhoài', example: 'After the long flight, I was completely exhausted.', exampleVi: 'Sau chuyến bay dài, tôi kiệt sức hoàn toàn.' },
        { en: 'anxious', ipa: '/ˈæŋk.ʃəs/', vi: 'bồn chồn, lo lắng', example: 'I always feel anxious before a job interview.', exampleVi: 'Tôi luôn thấy bồn chồn trước buổi phỏng vấn.' },
      ],
      patterns: [
        {
          en: 'I feel [relieved / overwhelmed] because [reason].',
          vi: 'Tôi cảm thấy [nhẹ nhõm / quá tải] vì [lý do].',
        },
        {
          en: 'I am [thrilled] about [the trip], though I am a bit [anxious] about [flying].',
          vi: 'Tôi rất [phấn khích] về [chuyến đi], dù hơi [lo lắng] chuyện [đi máy bay].',
        },
      ],
      pronunciation: [
        {
          sound: 'relieved /rɪˈliːvd/ · exhausted /ɪɡˈzɑːs.tɪd/',
          ipa: '/rɪˈliːvd · ɪɡˈzɑːs.tɪd/',
          tip: { vi: 'Relieved đọc gọn âm cuối /vd/: ri-LÍVD; exhausted nhấn ZÓS: ig-ZÓS-tịd.', en: 'Keep /vd/ crisp in re-LIEVED; stress ZAUS in ex-HAUST-ed.' },
          example: 'relieved · exhausted · overwhelmed',
        },
      ],
      audioLines: [
        'This week has been an emotional rollercoaster for me!',
        'On Monday, I felt completely overwhelmed by all my deadlines.',
        'By Wednesday, I was frustrated because my internet kept dropping.',
        'Thankfully, I finished everything on Thursday and felt so relieved!',
        'Now it is Friday, and I am exhausted—but thrilled about my weekend trip.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu và để ý ngữ điệu lên xuống theo cảm xúc.', en: 'Listen to the 5 lines and notice the emotional tone.' },
        { vi: 'Thu âm 2 câu kể cảm xúc của bạn tuần này dùng từ mới.', en: 'Record 2 sentences about your feelings this week.' },
      ],
      voicePromptEn: 'I felt overwhelmed on Monday, but I was so relieved when I finished my work on time.',
      voicePromptVi: 'Thứ Hai tôi thấy hơi quá tải, nhưng tôi đã rất nhẹ nhõm khi hoàn thành công việc đúng hạn.',
      nextDayTeaser: { vi: 'Ngày 2: Phân biệt "-ed" vs "-ing" (bored vs boring) & Nghe tâm sự!', en: 'Day 2: -ed vs. -ing feelings & listening to a friend!' },
    },
    {
      dayNumber: 2,
      slug: 'ed-vs-ing-empathy-listening',
      title: { vi: 'Phân biệt -ed / -ing & Lắng nghe Tâm sự', en: '-ed vs. -ing Adjectives & Active Listening' },
      subtitle: { vi: 'exhausting vs exhausted, exciting vs excited, Cheer up!', en: 'Never confuse "bored" and "boring"' },
      goal: {
        vi: 'Phân biệt chính xác tính từ đuôi -ed (cảm nhận của mình) và -ing (tính chất sự việc) khi nghe và nói.',
        en: 'Distinguish -ed feelings from -ing situations accurately in conversation.',
      },
      intro: {
        vi: 'Quy tắc vàng: "-ED" là cảm xúc BÊN TRONG bạn ("I am bored" = tôi chán); "-ING" là thứ GÂY RA cảm xúc đó ("The movie is boring" = bộ phim chán).',
        en: 'Golden rule: "-ED" = how YOU feel; "-ING" = what CAUSES the feeling.',
      },
      vocab: [
        { en: 'exhausting', ipa: '/ɪɡˈzɑːs.tɪŋ/', vi: 'gây mệt mỏi, vắt kiệt sức', example: 'Moving to a new house is exhausting!', exampleVi: 'Chuyển nhà mới thật sự mệt nhoài!' },
        { en: 'frustrating', ipa: '/ˈfrʌs.treɪ.tɪŋ/', vi: 'gây ức chế, bực mình', example: 'Waiting in a long line is so frustrating.', exampleVi: 'Xếp hàng dài thật sự rất bực mình.' },
        { en: 'disappointed', ipa: '/ˌdɪs.əˈpɔɪn.tɪd/', vi: 'thất vọng', example: 'I was disappointed that the concert got canceled.', exampleVi: 'Tôi thấy thất vọng vì buổi hòa nhạc bị hủy.' },
        { en: 'cheer up', ipa: '/tʃɪr ʌp/', vi: 'vui lên đi, phấn chấn lên', example: 'Let us grab ice cream to cheer you up!', exampleVi: 'Đi ăn kem cho bạn vui lên nhé!' },
        { en: 'in a good mood', ipa: '/ɪn ə ɡʊd mʊd/', vi: 'đang có tâm trạng tốt', example: 'Sunny weather puts me in a good mood.', exampleVi: 'Trời nắng làm tâm trạng tôi rất tốt.' },
      ],
      patterns: [
        {
          en: 'The [project] was [exhausting], so I feel [exhausted] right now.',
          vi: '[Dự án] đó thật [mệt mỏi], nên giờ tôi thấy [kiệt sức].',
        },
        {
          en: 'I am sorry to hear that—no wonder you feel [frustrated / disappointed]!',
          vi: 'Rất tiếc khi nghe vậy—hèn gì bạn thấy [bực bội / thất vọng]!',
        },
      ],
      pronunciation: [
        {
          sound: 'disappointed /ˌdɪs.əˈpɔɪn.tɪd/',
          ipa: '/ˌdɪs.əˈpɔɪn.tɪd/',
          tip: { vi: 'Nhấn âm POIN: đi-sơ-POIN-tịd.', en: 'Stress POIN: dis-uh-POIN-tid.' },
          example: 'disappointed · exhausting · frustrating',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hey Leo, you look a little down today. Everything okay?' },
        { speaker: 'B', text: 'Honestly, I am a bit disappointed. I did not get the apartment I wanted.' },
        { speaker: 'A', text: 'Oh no, I am so sorry to hear that! Apartment hunting is exhausting.' },
        { speaker: 'B', text: 'It really is! And the whole process has been so frustrating.' },
        { speaker: 'A', text: 'Totally understandable. Let me buy you coffee to help cheer you up!' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi kiểm tra.', en: 'Listen to the conversation and answer 3 questions.' },
        { vi: 'Đặt 2 câu phân biệt "exhausting / exhausted" hoặc "frustrating / frustrated".', en: 'Make 2 sentences contrasting -ing and -ed adjectives.' },
      ],
      voicePromptEn: 'Apartment hunting is exhausting, so I feel exhausted and a bit disappointed today.',
      voicePromptVi: 'Việc tìm căn hộ thật mệt mỏi, nên hôm nay tôi thấy kiệt sức và hơi thất vọng.',
      nextDayTeaser: { vi: 'Ngày 3: Cách an ủi, đồng cảm & động viên bạn bè thật tự nhiên!', en: 'Day 3: Showing empathy & encouraging friends!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen and choose the correct answers.' },
        items: [
          {
            id: 'w44d2-q1',
            question: { vi: 'Tại sao Leo thấy thất vọng hôm nay?', en: 'Why does Leo feel disappointed today?' },
            options: ['He lost his keys', 'He did not get the apartment he wanted', 'He failed a test'],
            correctIndex: 1,
            explanation: { vi: 'Leo nói: "I did not get the apartment I wanted."', en: 'He did not get the apartment he wanted.' },
          },
          {
            id: 'w44d2-q2',
            question: { vi: 'Người A nhận xét việc tìm nhà thế nào?', en: 'How does Speaker A describe apartment hunting?' },
            options: ['Exciting', 'Exhausting', 'Easy'],
            correctIndex: 1,
            explanation: { vi: 'Người A nói: "Apartment hunting is exhausting."', en: 'Exhausting.' },
          },
          {
            id: 'w44d2-q3',
            question: { vi: 'Người A đề nghị làm gì để giúp Leo vui lên?', en: 'What does Speaker A offer to cheer Leo up?' },
            options: ['Help him pack', 'Buy him coffee', 'Call the landlord'],
            correctIndex: 1,
            explanation: { vi: 'Người A nói: "Let me buy you coffee to help cheer you up!"', en: 'Buy him coffee.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'empathy-encouragement-phrases',
      title: { vi: 'Lời Đồng cảm & Động viên Tự nhiên', en: 'Empathy & Encouraging Words' },
      subtitle: { vi: 'That makes sense, Hang in there, You got this, take it easy', en: 'Support friends with natural English' },
      goal: {
        vi: 'Phản hồi đầy đồng cảm khi bạn bè chia sẻ tin buồn, căng thẳng hoặc tin vui.',
        en: 'Respond warmly with empathy when friends share stress, bad news, or good news.',
      },
      intro: {
        vi: 'Khi bạn bè than mệt, đừng chỉ nói "Don’t be sad"! Hãy dùng những câu cực tự nhiên như "That makes total sense", "Hang in there!", hay "You’ve got this!".',
        en: 'Skip textbook "Don’t be sad!" and use warm, real phrases like "That makes sense", "Hang in there!", and "You’ve got this!".',
      },
      vocab: [
        { en: 'Hang in there!', ipa: '/hæŋ ɪn ðer/', vi: 'Cố gắng lên nhé! (vượt qua giai đoạn khó)', example: 'Only two more days until Friday—hang in there!', exampleVi: 'Chỉ còn hai ngày nữa là tới thứ Sáu—cố lên nhé!' },
        { en: 'You’ve got this!', ipa: '/juːv ɡɑːt ðɪs/', vi: 'Bạn làm được mà!', example: 'Do not worry about the speech—you’ve got this!', exampleVi: 'Đừng lo về bài phát biểu—bạn làm được mà!' },
        { en: 'That makes sense.', ipa: '/ðæt meɪks sens/', vi: 'Điều đó dễ hiểu thôi / hợp lý mà.', example: 'No wonder you are tired—that makes total sense.', exampleVi: 'Hèn gì bạn mệt—nghe rất hợp lý.' },
        { en: 'take it easy', ipa: '/teɪk ɪt ˈiː.zi/', vi: 'nghỉ ngơi thư giãn, đừng quá sức', example: 'Take it easy tonight and get some rest.', exampleVi: 'Tối nay nghỉ ngơi thư giãn đi nhé.' },
        { en: 'grateful', ipa: '/ˈɡreɪt.fəl/', vi: 'biết ơn, trân trọng', example: 'I am so grateful for your support.', exampleVi: 'Tôi rất biết ơn sự ủng hộ của bạn.' },
      ],
      patterns: [
        {
          en: 'I totally understand why you feel [stressed]. [Hang in there / Take it easy]!',
          vi: 'Mình hoàn toàn hiểu tại sao bạn thấy [căng thẳng]. [Cố lên / Nghỉ ngơi chút nhé]!',
        },
        {
          en: 'I am so [happy / proud] for you! You worked hard for this.',
          vi: 'Mình rất [mừng / tự hào] cho bạn! Bạn đã cố gắng nhiều cho việc này mà.',
        },
      ],
      pronunciation: [
        {
          sound: 'grateful /ˈɡreɪt.fəl/ · Hang in there',
          ipa: '/ˈɡreɪt.fəl · hæŋ ɪn ðer/',
          tip: { vi: 'Grateful nhấn GREAT: GRÊIT-fồ; nối mượt "hang-in-there".', en: 'Stress GREAT in GRATE-ful; link "hang-in-there".' },
          example: 'grateful · Hang in there · You’ve got this',
        },
      ],
      audioLines: [
        'I have a big presentation tomorrow, and I am feeling really nervous.',
        'That makes sense—public speaking makes almost everyone anxious!',
        'Thanks for understanding. I just hope I do not forget my lines.',
        'You prepared so well! You’ve got this! Just take it easy tonight and sleep early.',
        'I am really grateful to have a friend like you.',
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại động viên và làm bài kiểm tra.', en: 'Listen to the encouraging chat and complete the quiz.' },
        { vi: 'Thu âm 2 câu động viên bạn trước kỳ thi hoặc phỏng vấn.', en: 'Record 2 encouraging lines for a friend before an interview.' },
      ],
      voicePromptEn: 'That makes total sense! You prepared so well—you’ve got this! Take it easy tonight.',
      voicePromptVi: 'Điều đó dễ hiểu thôi! Bạn đã chuẩn bị kỹ rồi—bạn làm được mà! Tối nay nghỉ ngơi đi nhé.',
      nextDayTeaser: { vi: 'Ngày 4: Nói về cách bạn giải tỏa căng thẳng & giữ tinh thần tốt!', en: 'Day 4: Stress relief & boosting your mood!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w44d3-q1',
            question: { vi: 'Tại sao người nói đầu tiên thấy lo lắng?', en: 'Why does the first speaker feel nervous?' },
            options: ['They have a big presentation tomorrow', 'They lost their notes', 'They missed a flight'],
            correctIndex: 0,
            explanation: { vi: 'Câu đầu nói: "I have a big presentation tomorrow, and I am feeling really nervous."', en: 'A big presentation tomorrow.' },
          },
          {
            id: 'w44d3-q2',
            question: { vi: 'Người bạn khuyên làm gì tối nay?', en: 'What does the friend advise doing tonight?' },
            options: ['Practice until midnight', 'Take it easy and sleep early', 'Drink more coffee'],
            correctIndex: 1,
            explanation: { vi: 'Người bạn khuyên: "Just take it easy tonight and sleep early."', en: 'Take it easy and sleep early.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'stress-relief-self-care',
      title: { vi: 'Giải tỏa Căng thẳng & Chăm sóc Tinh thần', en: 'Stress Relief & Lifting Your Mood' },
      subtitle: { vi: 'clear my head, vent, boost my mood, recharge, stressed out', en: 'Talk about what helps you recharge' },
      goal: {
        vi: 'Kể những cách bạn dùng để giảm stress, nạp lại năng lượng và cải thiện tâm trạng.',
        en: 'Describe how you manage stress, recharge, and lift your mood.',
      },
      intro: {
        vi: 'Ai cũng có ngày mệt mỏi! Học cách nói "clear my head" (giải tỏa đầu óc) hay "recharge my batteries" (nạp lại năng lượng) để trò chuyện sâu hơn với bạn bè.',
        en: 'Share how you bounce back from tough days using phrases like "clear my head" and "recharge".',
      },
      vocab: [
        { en: 'stressed out', ipa: '/strest aʊt/', vi: 'căng thẳng tột độ', example: 'I get stressed out when everything happens at once.', exampleVi: 'Tôi hay bị căng thẳng khi mọi thứ ập đến cùng lúc.' },
        { en: 'clear my head', ipa: '/klɪr maɪ hed/', vi: 'làm đầu óc thư thái, thông thoáng', example: 'A short walk helps me clear my head.', exampleVi: 'Đi bộ một đoạn giúp đầu óc tôi thông thoáng hơn.' },
        { en: 'recharge', ipa: '/riːˈtʃɑːrdʒ/', vi: 'nạp lại năng lượng', example: 'I need a quiet Sunday to recharge.', exampleVi: 'Tôi cần một ngày Chủ Nhật yên tĩnh để nạp lại năng lượng.' },
        { en: 'vent', ipa: '/vent/', vi: 'trút bầu tâm sự, xả stress', example: 'Thanks for letting me vent for a minute.', exampleVi: 'Cảm ơn vì đã nghe mình trút bầu tâm sự một chút.' },
        { en: 'lift my mood', ipa: '/lɪft maɪ mʊd/', vi: 'nâng tâm trạng lên, làm vui hơn', example: 'Good music always lifts my mood.', exampleVi: 'Âm nhạc hay luôn làm tâm trạng tôi khá hơn.' },
      ],
      patterns: [
        {
          en: 'Whenever I feel [stressed out], I [go for a walk] to [clear my head].',
          vi: 'Mỗi khi thấy [căng thẳng], tôi thường [đi dạo] để [thư thái đầu óc].',
        },
        {
          en: 'Talking to [a friend] really helps [lift my mood] and [recharge].',
          vi: 'Trò chuyện với [một người bạn] thực sự giúp [tâm trạng tốt hơn] và [nạp lại năng lượng].',
        },
      ],
      pronunciation: [
        {
          sound: 'stressed out /strest aʊt/ · recharge /riːˈtʃɑːrdʒ/',
          ipa: '/strest aʊt · riːˈtʃɑːrdʒ/',
          tip: { vi: 'Nối mượt "stres-tout"; recharge nhấn CHARGE.', en: 'Link "stressed-out"; stress CHARGE in re-CHARGE.' },
          example: 'stressed out · clear my head · recharge',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'You seem much happier today than yesterday!' },
        { speaker: 'B', text: 'I really am! Yesterday I was so stressed out from work.' },
        { speaker: 'A', text: 'What did you do to turn your mood around?' },
        { speaker: 'B', text: 'I left my phone at home, went for a walk in the park to clear my head, and called my sister to vent.' },
        { speaker: 'A', text: 'That sounds like the best way to recharge!' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm bài kiểm tra.', en: 'Listen to the dialogue and complete the quiz.' },
        { vi: 'Thu âm 2 câu kể cách bạn hay làm để xả stress.', en: 'Record 2 sentences about how you recharge.' },
      ],
      voicePromptEn: 'Whenever I feel stressed out, I go for a walk to clear my head and recharge.',
      voicePromptVi: 'Mỗi khi thấy căng thẳng, tôi đi dạo để đầu óc thư thái và nạp lại năng lượng.',
      nextDayTeaser: { vi: 'Ngày 5: Nói liền mạch 1 phút về cảm xúc & cách giữ cân bằng!', en: 'Day 5: 1-minute talk on moods & recharging!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w44d4-q1',
            question: { vi: 'Hôm qua người B cảm thấy thế nào?', en: 'How did Speaker B feel yesterday?' },
            options: ['Thrilled', 'Stressed out from work', 'Bored'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói: "Yesterday I was so stressed out from work."', en: 'Stressed out from work.' },
          },
          {
            id: 'w44d4-q2',
            question: { vi: 'Người B đã làm gì để tâm trạng khá hơn?', en: 'What did Speaker B do to lift their mood?' },
            options: ['Walked in the park and called their sister', 'Watched TV all night', 'Worked extra hours'],
            correctIndex: 0,
            explanation: { vi: 'Người B nói: "went for a walk in the park to clear my head, and called my sister to vent."', en: 'Walked in the park and called their sister.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'week44-monologue-review',
      title: { vi: 'Tổng hợp & Nói 1 phút về Tâm trạng & Nạp năng lượng', en: 'Review & 1-Minute Moods & Self-Care Talk' },
      subtitle: { vi: 'Kể lại một ngày áp lực và cách bạn vượt qua', en: 'Share a stressful day and how you bounced back' },
      goal: {
        vi: 'Nói liền mạch 1 phút sử dụng đúng tính từ -ed/-ing và các cụm từ nạp năng lượng.',
        en: 'Speak smoothly for 1 minute using -ed/-ing adjectives and mood phrases.',
      },
      intro: {
        vi: 'Kết hợp "overwhelmed", "exhausting", "relieved", "clear my head", "recharge" vào một câu chuyện thật gần gũi nhé.',
        en: 'Weave "overwhelmed", "exhausting", "relieved", and "recharge" into a relatable 1-minute story.',
      },
      vocab: [
        { en: 'peaceful', ipa: '/ˈpiːs.fəl/', vi: 'bình yên, thanh thản', example: 'Sitting by the lake made me feel peaceful.', exampleVi: 'Ngồi bên hồ làm tôi thấy rất bình yên.' },
      ],
      patterns: [
        {
          en: 'Earlier this week, I felt [overwhelmed] because [reason]. To [clear my head], I [activity], and afterward I felt [relieved / peaceful].',
          vi: 'Đầu tuần tôi thấy [quá tải] vì [lý do]. Để [thư thái đầu óc], tôi [hoạt động], và sau đó thấy [nhẹ nhõm / bình yên].',
        },
      ],
      pronunciation: [
        {
          sound: 'peaceful · relieved · overwhelmed',
          ipa: '/ˈpiːs.fəl · rɪˈliːvd · ˌoʊ.vɚˈwelmd/',
          tip: { vi: 'Giữ rõ âm cuối /d/ ở relieved và overwhelmed.', en: 'Keep final /d/ clear in relieved and overwhelmed.' },
          example: 'peaceful · relieved · overwhelmed',
        },
      ],
      audioLines: [
        'Earlier this week, I felt really overwhelmed because I had three deadlines in two days.',
        'The whole week felt exhausting, and I was a bit anxious about finishing on time.',
        'When I finally sent the last email on Thursday, I was so relieved!',
        'To recharge, I went for a quiet walk without my phone to clear my head.',
        'Listening to calm music really lifted my mood, and now I feel peaceful and ready for the weekend.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần.', en: 'Listen to the model story twice.' },
        { vi: 'Thu âm 1 phút kể về một tuần bận rộn và cách bạn nạp lại năng lượng.', en: 'Record a 1-minute talk about a busy week and how you recharged.' },
      ],
      voicePromptEn: 'I felt overwhelmed earlier this week, but once I finished my work I was so relieved and went for a walk to recharge.',
      voicePromptVi: 'Đầu tuần tôi thấy hơi quá tải, nhưng khi xong việc tôi nhẹ cả người và đi dạo để nạp lại năng lượng.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill chia sẻ cảm xúc & đáp lại lời đồng cảm!', en: 'Day 6: Speed Drill on moods & empathy!' },
    },
    {
      dayNumber: 6,
      slug: 'week44-speed-drill',
      title: { vi: 'Phản xạ nhanh: Cảm xúc & Đồng cảm', en: 'Speed Drill: Feelings & Empathy' },
      subtitle: { vi: 'Bật nhanh lời hỏi thăm và động viên tự nhiên', en: 'Respond warmly to feelings within 4–5 seconds' },
      goal: {
        vi: 'Phản xạ tức thì với các tình huống tâm trạng của bản thân và bạn bè.',
        en: 'React naturally to your own and others’ moods within 4–5 seconds.',
      },
      intro: {
        vi: '5 câu phản xạ nhanh về cảm xúc! Nhớ dùng "relieved", "exhausted", "Hang in there", "You’ve got this".',
        en: '5 quick prompts on feelings and empathy! Use rich mood words.',
      },
      vocab: [
        { en: 'relieved', ipa: '/rɪˈliːvd/', vi: 'nhẹ nhõm', example: 'I am so relieved!', exampleVi: 'Tôi nhẹ cả người!' },
      ],
      patterns: [
        {
          en: 'I feel [relieved / thrilled] because... / That makes sense—[You’ve got this]!',
          vi: 'Tôi thấy [nhẹ nhõm / phấn khích] vì... / Dễ hiểu mà—[Bạn làm được mà]!',
        },
      ],
      pronunciation: [
        {
          sound: 'thrilled · anxious · exhausted',
          ipa: '/θrɪld · ˈæŋk.ʃəs · ɪɡˈzɑːs.tɪd/',
          tip: { vi: 'Anxious đọc là ÁNGK-shờs.', en: 'Pronounce anxious as ANK-shuhs.' },
          example: 'thrilled · anxious · exhausted',
        },
      ],
      audioLines: [
        'I have a big test tomorrow! You prepared well—you’ve got this!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill.', en: 'Complete all 5 Speed Drill prompts.' },
      ],
      voicePromptEn: 'I am exhausted after work, so I am going to take it easy tonight and recharge.',
      voicePromptVi: 'Đi làm về tôi kiệt sức rồi, nên tối nay tôi sẽ nghỉ ngơi và nạp lại năng lượng.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai lắng nghe & động viên người bạn đang stress!', en: 'Day 7: Role-play comforting & cheering up a friend!' },
      speedDrill: [
        {
          id: 'w44-sd1',
          questionEn: 'How did you feel when you finally finished a hard task?',
          questionVi: 'Bạn cảm thấy thế nào khi cuối cùng cũng xong một việc khó?',
          responseSeconds: 4,
          modelAnswerEn: 'I felt completely relieved and proud of myself!',
          hintVi: 'Dùng "relieved".',
        },
        {
          id: 'w44-sd2',
          questionEn: 'Your friend says: "I have a job interview tomorrow and I am anxious." Encourage them!',
          questionVi: 'Bạn của bạn nói ngày mai phỏng vấn và rất lo lắng. Hãy động viên bạn ấy!',
          responseSeconds: 5,
          modelAnswerEn: 'That makes total sense! You prepared well—you’ve got this!',
          hintVi: 'Dùng "That makes sense" và "You’ve got this!".',
        },
        {
          id: 'w44-sd3',
          questionEn: 'Describe a long, tiring workday using both -ing and -ed.',
          questionVi: 'Mô tả một ngày làm việc dài mệt mỏi dùng cả -ing và -ed.',
          responseSeconds: 5,
          modelAnswerEn: 'Today was exhausting, so I feel completely exhausted now.',
          hintVi: 'Dùng "exhausting" và "exhausted".',
        },
        {
          id: 'w44-sd4',
          questionEn: 'What do you do to clear your head when you feel overwhelmed?',
          questionVi: 'Bạn làm gì để đầu óc thư thái khi thấy quá tải?',
          responseSeconds: 5,
          modelAnswerEn: 'I go for a walk without my phone to clear my head and recharge.',
          hintVi: 'Dùng "clear my head" hoặc "recharge".',
        },
        {
          id: 'w44-sd5',
          questionEn: 'What puts you in a good mood on a rainy day?',
          questionVi: 'Điều gì làm tâm trạng bạn tốt lên vào một ngày mưa?',
          responseSeconds: 4,
          modelAnswerEn: 'Hot tea and good music always lift my mood.',
          hintVi: 'Dùng "lift my mood" hoặc "in a good mood".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week44-roleplay',
      title: { vi: 'Nhập vai: Lắng nghe & Động viên Bạn thân', en: 'Role-Play: Cheering Up a Friend' },
      subtitle: { vi: 'Hội thoại 8 lượt tâm sự, đồng cảm và rủ đi thư giãn', en: '8-turn supportive coffee chat with Nora' },
      goal: {
        vi: 'Thể hiện sự đồng cảm tinh tế, động viên bạn vượt qua tuần căng thẳng và rủ đi giải tỏa.',
        en: 'Listen empathetically, encourage a stressed friend, and suggest a mood-boosting plan.',
      },
      intro: {
        vi: 'Bạn thân Nora đang hơi xuống tinh thần vì tuần làm việc quá tải và một kế hoạch bị hủy. Hãy lắng nghe và giúp Nora vui lên nhé!',
        en: 'Your close friend Nora is feeling down after an overwhelming week. Listen warmly and help lift her mood!',
      },
      vocab: [
        { en: 'count on me', ipa: '/kaʊnt ɑːn miː/', vi: 'tin tưởng / dựa vào mình nhé', example: 'You can always count on me.', exampleVi: 'Bạn luôn có thể tin tưởng dựa vào mình.' },
      ],
      patterns: [
        {
          en: 'No wonder you feel [exhausted]. Let us [grab coffee] to [clear our heads].',
          vi: 'Hèn gì bạn thấy [kiệt sức]. Mình đi [uống cà phê] cho [thư thái đầu óc] nhé.',
        },
      ],
      pronunciation: [
        {
          sound: 'count on me · cheer up',
          ipa: '/kaʊnt ɑːn miː · tʃɪr ʌp/',
          tip: { vi: 'Nối mượt "coun-ton-me" và "chee-rup".', en: 'Link "coun-ton-me" and "chee-rup".' },
          example: 'count on me · cheer up · take it easy',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hey! Thanks for meeting me for coffee. I have had such an exhausting week.' },
        { speaker: 'B', text: 'Of course! You look a bit overwhelmed—do you want to vent about it?' },
        { speaker: 'A', text: 'Yes, my project got delayed, so I feel really frustrated.' },
        { speaker: 'B', text: 'That makes total sense. Hang in there—let us take it easy tonight!' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Nora và tự đánh giá.', en: 'Complete the 8-turn role-play with Nora and self-rate.' },
      ],
      voicePromptEn: 'That makes total sense! Hang in there—let us go for a walk to clear your head and lift your mood.',
      voicePromptVi: 'Điều đó dễ hiểu thôi! Cố lên nhé—mình đi dạo cho thư thái đầu óc và vui lên nào.',
      nextDayTeaser: { vi: 'Tuần 45: Thăm nhà bạn bè, mang quà & trò chuyện ở tiệc nhỏ!', en: 'Week 45: Visiting Friends & Small Parties!' },
      rolePlay: {
        scenario: { vi: 'Gặp gỡ cà phê, lắng nghe và động viên bạn thân Nora đang bị quá tải.', en: 'Having coffee to listen to and cheer up your stressed friend Nora.' },
        partnerName: 'Nora',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Hey! Thanks for meeting me. Honestly, I feel totally overwhelmed this week.', vi: 'Chào bạn! Cảm ơn vì đã gặp mình. Thật lòng tuần này mình thấy quá tải kinh khủng.' },
          { speaker: 'learner', en: 'I am sorry to hear that! Do you want to vent about what happened?', vi: 'Rất tiếc khi nghe vậy! Bạn có muốn tâm sự xem chuyện gì đã xảy ra không?', hint: { vi: 'Dùng "I am sorry to hear that" và "vent".', en: 'Use "I am sorry to hear that" and "vent".' } },
          { speaker: 'partner', en: 'My client changed the deadline at the last minute, and it is so frustrating!', vi: 'Khách hàng đổi hạn chót vào phút chót, thật sự rất ức chế!' },
          { speaker: 'learner', en: 'That makes total sense! No wonder you feel frustrated and exhausted.', vi: 'Quá dễ hiểu luôn! Hèn gì bạn thấy bực bội và kiệt sức.', hint: { vi: 'Dùng "That makes total sense" và "frustrated / exhausted".', en: 'Use "That makes total sense" and mood words.' } },
          { speaker: 'partner', en: 'And on top of that, I have a big presentation on Monday, so I am pretty anxious.', vi: 'Đã thế thứ Hai mình lại có buổi thuyết trình lớn nên khá lo lắng.' },
          { speaker: 'learner', en: 'Hang in there! You always prepare well, so you’ve got this!', vi: 'Cố lên nhé! Bạn lúc nào cũng chuẩn bị rất kỹ mà, bạn làm được thôi!', hint: { vi: 'Dùng "Hang in there!" và "You’ve got this!".', en: 'Use "Hang in there!" and "You’ve got this!".' } },
          { speaker: 'partner', en: 'Thanks, I really needed to hear that. I am so grateful for you!', vi: 'Cảm ơn bạn, mình rất cần nghe câu đó. Biết ơn bạn lắm!' },
          { speaker: 'learner', en: 'Anytime! Let us take it easy tonight and go for a walk to clear your head and recharge.', vi: 'Lúc nào cũng sẵn sàng! Tối nay mình nghỉ ngơi đi dạo cho thư thái đầu óc và nạp lại năng lượng nhé.', hint: { vi: 'Dùng "take it easy", "clear your head", "recharge".', en: 'Use "take it easy", "clear your head", and "recharge".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w44-c1', label: { vi: 'Dùng đúng từ vựng cảm xúc & -ed/-ing', en: 'Accurate mood & -ed/-ing words' }, description: { vi: 'Dùng tự nhiên overwhelmed, frustrated, exhausted, anxious.', en: 'Used overwhelmed, frustrated, exhausted, anxious naturally.' }, maxPoints: 5 },
        { id: 'w44-c2', label: { vi: 'Thể hiện sự đồng cảm & động viên chân thành', en: 'Warm empathy and encouragement' }, description: { vi: 'Dùng "That makes sense", "Hang in there", "You’ve got this".', en: 'Used natural empathy and encouragement phrases.' }, maxPoints: 5 },
        { id: 'w44-c3', label: { vi: 'Đề xuất cách thư giãn hợp lý (clear head, recharge)', en: 'Suggested helpful mood-boosting ideas' }, description: { vi: 'Rủ đi dạo, nghỉ ngơi tự nhiên.', en: 'Suggested relaxing activities naturally.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_45 = buildWeekLessons({
  weekNumber: 45,
  level: 'Level A1→A2',
  weekTitleVi: 'Thăm hỏi & Tiệc tùng nhỏ',
  weekTitleEn: 'Visiting Friends & Small Parties',
  days: [
    {
      dayNumber: 1,
      slug: 'visiting-a-friend-arriving',
      title: { vi: 'Đến chơi Nhà bạn & Tặng Quà nhỏ', en: 'Arriving at a Friend’s Place & Host Gifts' },
      subtitle: { vi: 'make yourself at home, brought, take off shoes, lovely place', en: 'Arrive politely and compliment your host' },
      goal: {
        vi: 'Chào hỏi khi đến nhà bạn chơi, tặng món quà nhỏ (trái cây, bánh, đồ uống) và khen ngôi nhà lịch sự.',
        en: 'Arrive at a friend’s home politely, offer a small gift, and compliment their place.',
      },
      intro: {
        vi: 'Đi thăm nhà bạn ở nước ngoài, đừng quên mang một món quà nhỏ ("a little something") như hộp bánh hay chai nước ép, và hỏi xem có cần cởi giày không nhé!',
        en: 'When visiting a friend’s home, bring a small host gift, ask about shoes, and compliment their space warmly.',
      },
      vocab: [
        { en: 'make yourself at home', ipa: '/meɪk jɚˈself æt hoʊm/', vi: 'cứ tự nhiên như ở nhà nhé', example: 'Come on in and make yourself at home!', exampleVi: 'Vào nhà đi và cứ tự nhiên như ở nhà nhé!' },
        { en: 'lovely place', ipa: '/ˈlʌv.li pleɪs/', vi: 'ngôi nhà/căn hộ rất đẹp', example: 'You have such a lovely place!', exampleVi: 'Nhà bạn đẹp và ấm cúng quá!' },
        { en: 'brought', ipa: '/brɑːt/', vi: 'đã mang theo (quá khứ của bring)', example: 'I brought some fresh fruit for everyone.', exampleVi: 'Mình có mang ít trái cây tươi cho mọi người.' },
        { en: 'take off my shoes', ipa: '/teɪk ɑːf maɪ ʃuːz/', vi: 'cởi giày', example: 'Should I take off my shoes at the door?', exampleVi: 'Mình có cần cởi giày ở cửa không?' },
        { en: 'cozy', ipa: '/ˈkoʊ.zi/', vi: 'ấm cúng, dễ chịu', example: 'Your living room feels so cozy.', exampleVi: 'Phòng khách nhà bạn ấm cúng quá.' },
      ],
      patterns: [
        {
          en: 'Thanks for having me! I brought [some pastries] for [dessert].',
          vi: 'Cảm ơn đã mời mình nhé! Mình có mang [ít bánh ngọt] để [tráng miệng].',
        },
        {
          en: 'You have such a [lovely / cozy] place! Should I [take off my shoes]?',
          vi: 'Nhà bạn [đẹp / ấm cúng] quá! Mình có cần [cởi giày] không?',
        },
      ],
      pronunciation: [
        {
          sound: 'brought /brɑːt/ · cozy /ˈkoʊ.zi/',
          ipa: '/brɑːt · ˈkoʊ.zi/',
          tip: { vi: 'Brought đọc như BRÓT (không đọc âm g/h). Cozy đọc KÔU-zi.', en: 'Brought rhymes with caught (silent gh); cozy has voiced /z/.' },
          example: 'brought · cozy · make yourself at home',
        },
      ],
      audioLines: [
        'Hey! So glad you could make it! Come on in and make yourself at home.',
        'Thanks for having me! I brought some mango pastries from the bakery.',
        'Oh, you did not have to! Thank you so much—let me put them in the kitchen.',
        'You have such a lovely, cozy apartment! Should I take off my shoes here?',
        'Yes, please—there are slippers right by the door. Can I get you anything to drink?',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu khi vừa bước vào nhà bạn.', en: 'Listen to the 5 arrival lines.' },
        { vi: 'Thu âm câu cảm ơn lời mời, tặng quà nhỏ và hỏi cởi giày.', en: 'Record yourself thanking the host, offering a gift, and asking about shoes.' },
      ],
      voicePromptEn: 'Thanks for having me! I brought some pastries. You have such a lovely place—should I take off my shoes?',
      voicePromptVi: 'Cảm ơn đã mời mình! Mình có mang ít bánh ngọt. Nhà bạn đẹp quá—mình cởi giày ở đây nhé?',
      nextDayTeaser: { vi: 'Ngày 2: Bắt chuyện & làm quen tại bữa tiệc nhỏ ("How do you know...?")!', en: 'Day 2: Small talk & mingling at a party!' },
    },
    {
      dayNumber: 2,
      slug: 'party-small-talk-mingling',
      title: { vi: 'Bắt chuyện & Làm quen ở Tiệc nhỏ', en: 'Party Small Talk & Making Connections' },
      subtitle: { vi: 'How do you know...?, mingle, grab a bite, catch up', en: 'Start friendly conversations at gatherings' },
      goal: {
        vi: 'Nghe hiểu và tự tin bắt chuyện với người mới quen tại tiệc sinh nhật hoặc họp mặt bạn bè.',
        en: 'Start and maintain friendly small talk with new people at a small party.',
      },
      intro: {
        vi: 'Ở tiệc nhỏ có người lạ thì mở lời thế nào? Câu hỏi "vua" luôn là: "Hi, I’m [Name]. How do you know [the host]?" (Bạn quen chủ nhà thế nào vậy?).',
        en: 'The easiest icebreaker at any party: "Hi, I’m [Name]. How do you know [the host]?"',
      },
      vocab: [
        { en: 'How do you know…?', ipa: '/haʊ duː juː noʊ/', vi: 'Bạn quen … thế nào vậy?', example: 'How do you know Sarah?', exampleVi: 'Bạn quen Sarah thế nào vậy?' },
        { en: 'grab a bite', ipa: '/ɡræb ə baɪt/', vi: 'ăn nhẹ một chút', example: 'Let us grab a bite from the snack table.', exampleVi: 'Ra bàn đồ ăn nhẹ lấy chút gì ăn đi.' },
        { en: 'catch up', ipa: '/kætʃ ʌp/', vi: 'hàn huyên, hỏi thăm chuyện gần đây', example: 'It is so good to catch up with you!', exampleVi: 'Lâu rồi mới hàn huyên với bạn vui quá!' },
        { en: 'host', ipa: '/hoʊst/', vi: 'chủ nhà / người tổ chức tiệc', example: 'Sarah is a wonderful host.', exampleVi: 'Sarah là một chủ nhà tuyệt vời.' },
        { en: 'for ages', ipa: '/fɔːr ˈeɪ.dʒɪz/', vi: 'lâu lắm rồi', example: 'I have not seen you for ages!', exampleVi: 'Lâu lắm rồi không gặp bạn!' },
      ],
      patterns: [
        {
          en: 'Hi, I am [Minh]. How do you know [Sarah]?',
          vi: 'Chào bạn, mình là [Minh]. Bạn quen [Sarah] thế nào vậy?',
        },
        {
          en: 'We [went to college together / work in the same office]. What about you?',
          vi: 'Tụi mình [học đại học cùng nhau / làm cùng văn phòng]. Còn bạn thì sao?',
        },
      ],
      pronunciation: [
        {
          sound: 'grab a bite · for ages',
          ipa: '/ɡræb ə baɪt · fɔːr ˈeɪ.dʒɪz/',
          tip: { vi: 'Nối mượt "græ-bə-bite" và "fə-rAY-jiz".', en: 'Link "gra-buh-bite" and "fo-ray-jiz".' },
          example: 'grab a bite · for ages · catch up',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hi there! I am Daniel. How do you know Sarah?' },
        { speaker: 'B', text: 'Hi Daniel! I am Linh. Sarah and I work in the same marketing team.' },
        { speaker: 'A', text: 'Oh, nice! I went to college with her years ago.' },
        { speaker: 'B', text: 'Small world! Have you tried the spring rolls yet? Sarah made them herself.' },
        { speaker: 'A', text: 'Not yet—let us go grab a bite and chat!' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại làm quen và trả lời 3 câu hỏi.', en: 'Listen to the party chat and answer 3 questions.' },
        { vi: 'Thu âm câu tự giới thiệu và hỏi người đối diện quen chủ nhà thế nào.', en: 'Record your party icebreaker.' },
      ],
      voicePromptEn: 'Hi! I am Linh. How do you know Sarah? We work in the same office.',
      voicePromptVi: 'Chào bạn! Mình là Linh. Bạn quen Sarah thế nào vậy? Tụi mình làm cùng văn phòng.',
      nextDayTeaser: { vi: 'Ngày 3: Mời bạn bè dùng đồ ăn, đồ uống & khen món ngon!', en: 'Day 3: Offering food/drinks & complimenting the host!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen and choose the correct answers.' },
        items: [
          {
            id: 'w45d2-q1',
            question: { vi: 'Linh quen Sarah bằng cách nào?', en: 'How does Linh know Sarah?' },
            options: ['From college', 'They work in the same marketing team', 'They are neighbors'],
            correctIndex: 1,
            explanation: { vi: 'Linh nói: "Sarah and I work in the same marketing team."', en: 'They work in the same marketing team.' },
          },
          {
            id: 'w45d2-q2',
            question: { vi: 'Daniel quen Sarah từ khi nào?', en: 'How does Daniel know Sarah?' },
            options: ['From college years ago', 'From work', 'From the gym'],
            correctIndex: 0,
            explanation: { vi: 'Daniel nói: "I went to college with her years ago."', en: 'From college years ago.' },
          },
          {
            id: 'w45d2-q3',
            question: { vi: 'Ai đã làm món chả giò (spring rolls)?', en: 'Who made the spring rolls?' },
            options: ['Daniel', 'Linh', 'Sarah'],
            correctIndex: 2,
            explanation: { vi: 'Linh nói: "Sarah made them herself."', en: 'Sarah made them herself.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'hosting-offering-complimenting',
      title: { vi: 'Mời Khách dùng Đồ & Khen Món ngon', en: 'Offering Refreshments & Complimenting Food' },
      subtitle: { vi: 'help yourself, refill, homemade, recipe, stuffed', en: 'Be a warm host or an appreciative guest' },
      goal: {
        vi: 'Mời khách tự nhiên lấy đồ ăn, hỏi thêm đồ uống và khen món ăn của chủ nhà thật khéo.',
        en: 'Offer food and drinks warmly as a host, and compliment homemade dishes as a guest.',
      },
      intro: {
        vi: 'Khi làm chủ nhà, hãy nói "Help yourself to..." (cứ tự nhiên lấy nhé). Khi làm khách, khen "Is this homemade? Could I get the recipe?" sẽ khiến chủ nhà cực kỳ vui!',
        en: 'Hosts say "Help yourself to...", and guests win hearts with "Is this homemade? It is delicious!"',
      },
      vocab: [
        { en: 'help yourself', ipa: '/help jɚˈself/', vi: 'cứ tự nhiên dùng nhé (không cần ngại)', example: 'Please help yourself to snacks and drinks!', exampleVi: 'Cứ tự nhiên dùng bánh kẹo và đồ uống nhé!' },
        { en: 'homemade', ipa: '/ˌhoʊmˈmeɪd/', vi: 'tự làm ở nhà', example: 'This lemonade tastes amazing—is it homemade?', exampleVi: 'Nước chanh này ngon quá—bạn tự pha ở nhà à?' },
        { en: 'recipe', ipa: '/ˈres.ə.pi/', vi: 'công thức nấu ăn', example: 'You have to share the recipe with me!', exampleVi: 'Bạn nhất định phải chia sẻ công thức cho mình nhé!' },
        { en: 'stuffed', ipa: '/stʌft/', vi: 'no căng bụng', example: 'Everything was so good, I am completely stuffed!', exampleVi: 'Món nào cũng ngon, mình no căng bụng rồi!' },
        { en: 'refill', ipa: '/ˈriː.fɪl/', vi: 'rót thêm / châm thêm (đồ uống)', example: 'Can I get you a refill on your tea?', exampleVi: 'Mình rót thêm trà cho bạn nhé?' },
      ],
      patterns: [
        {
          en: 'Please help yourself to [the snacks]! Would you like a [refill]?',
          vi: 'Cứ tự nhiên dùng [đồ ăn nhẹ] nhé! Bạn có muốn [rót thêm nước] không?',
        },
        {
          en: 'This [cake] is amazing! Is it [homemade]? I would love the [recipe].',
          vi: '[Bánh] này ngon quá! Có phải [tự làm] không? Cho mình xin [công thức] nhé.',
        },
      ],
      pronunciation: [
        {
          sound: 'recipe /ˈres.ə.pi/',
          ipa: '/ˈres.ə.pi/',
          tip: { vi: 'Đọc đủ 3 âm tiết: RÉ-sờ-pi (không đọc là ri-saip).', en: 'Three syllables: RES-uh-pee.' },
          example: 'recipe · homemade · help yourself',
        },
      ],
      audioLines: [
        'Everyone, dinner is ready! Please help yourself to the pasta and salad.',
        'Wow, this pasta sauce tastes incredible! Is it homemade?',
        'Yes, I made it from scratch this afternoon. Glad you like it!',
        'You have to give me the recipe later. Can I get a refill on water, please?',
        'Of course! And save some room—we still have mango pastries for dessert.',
      ],
      missionSteps: [
        { vi: 'Nghe đoạn trò chuyện bàn tiệc và làm bài kiểm tra.', en: 'Listen to the dinner party chat and complete the quiz.' },
        { vi: 'Thu âm câu khen món ăn tự làm và xin công thức.', en: 'Record a compliment asking for a recipe.' },
      ],
      voicePromptEn: 'This pasta is amazing—is it homemade? You have to share the recipe with me!',
      voicePromptVi: 'Món mì này ngon tuyệt—bạn tự nấu ở nhà à? Cho mình xin công thức với nhé!',
      nextDayTeaser: { vi: 'Ngày 4: Mời tiệc, nhận lời / từ chối khéo & chào tạm biệt!', en: 'Day 4: Invitations, polite declines & saying goodbye!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w45d3-q1',
            question: { vi: 'Khách khen món nào ngon và hỏi xin công thức?', en: 'Which dish does the guest compliment and ask the recipe for?' },
            options: ['The salad', 'The pasta sauce', 'The mango pastries'],
            correctIndex: 1,
            explanation: { vi: 'Khách nói: "this pasta sauce tastes incredible! Is it homemade?"', en: 'The pasta sauce.' },
          },
          {
            id: 'w45d3-q2',
            question: { vi: 'Món tráng miệng là gì?', en: 'What is for dessert?' },
            options: ['Ice cream', 'Mango pastries', 'Fruit salad'],
            correctIndex: 1,
            explanation: { vi: 'Chủ nhà nói: "we still have mango pastries for dessert."', en: 'Mango pastries.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'invitations-leaving-politely',
      title: { vi: 'Mời Tiệc, Từ chối Khéo & Chào ra về', en: 'Invitations, Polite Declines & Saying Goodbye' },
      subtitle: { vi: 'throw a party, love to, rain check, head out, get home safely', en: 'Accept, decline, and leave gatherings gracefully' },
      goal: {
        vi: 'Mời bạn đến tiệc nhỏ, từ chối khéo khi bận ("rain check") và chào ra về lịch sự.',
        en: 'Invite friends, decline politely when busy, and say goodbye gracefully.',
      },
      intro: {
        vi: 'Không thể đi tiệc thì nói sao cho khéo? Cụm "Can I take a rain check?" (hẹn dịp khác nhé) vừa tự nhiên vừa giữ tình cảm!',
        en: 'Need to skip an invite? "I would love to, but... Can I take a rain check?" sounds warm and polite.',
      },
      vocab: [
        { en: 'throw a party', ipa: '/θroʊ ə ˈpɑːr.ti/', vi: 'tổ chức một bữa tiệc', example: 'We are throwing a small dinner party on Saturday.', exampleVi: 'Chúng tôi tổ chức một bữa tiệc tối nhỏ vào thứ Bảy.' },
        { en: 'rain check', ipa: '/ˈreɪn tʃek/', vi: 'lời hẹn dịp khác (khi lần này bận)', example: 'Sorry I cannot make it—can I take a rain check?', exampleVi: 'Tiếc quá mình không đi được—hẹn dịp khác nhé?' },
        { en: 'head out', ipa: '/hed aʊt/', vi: 'xin phép ra về, lên đường', example: 'It is getting late, so I should head out.', exampleVi: 'Muộn rồi nên mình xin phép về trước nhé.' },
        { en: 'text me when you get home', ipa: '/tekst miː wen juː ɡet hoʊm/', vi: 'về đến nhà nhắn cho mình nhé', example: 'Text me when you get home safely!', exampleVi: 'Về nhà an toàn rồi nhắn cho mình nhé!' },
        { en: 'do this again soon', ipa: '/duː ðɪs əˈɡen suːn/', vi: 'sớm gặp lại nhau thế này nữa nhé', example: 'Let us definitely do this again soon!', exampleVi: 'Nhất định sớm tụ tập thế này nữa nhé!' },
      ],
      patterns: [
        {
          en: 'I would love to come, but [I already have plans]. Can I take a [rain check]?',
          vi: 'Mình rất muốn tới, nhưng [mình có hẹn trước rồi]. Hẹn [dịp khác] nhé?',
        },
        {
          en: 'Thank you so much for a wonderful evening! I should [head out] now.',
          vi: 'Cảm ơn nhiều vì buổi tối tuyệt vời! Giờ mình xin phép [ra về] nhé.',
        },
      ],
      pronunciation: [
        {
          sound: 'head out /hed aʊt/ · rain check /ˈreɪn tʃek/',
          ipa: '/hed aʊt · ˈreɪn tʃek/',
          tip: { vi: 'Nối mượt "he-dout"; giữ rõ /tʃ/ ở check.', en: 'Link "he-dout"; keep /tʃ/ crisp in check.' },
          example: 'head out · rain check · throw a party',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Are you leaving already? It is only ten!' },
        { speaker: 'B', text: 'Yeah, I have an early morning tomorrow, so I should head out now.' },
        { speaker: 'A', text: 'Totally understand! Thanks again for bringing those delicious pastries.' },
        { speaker: 'B', text: 'Thank you for hosting! Everything was amazing—let us do this again soon.' },
        { speaker: 'A', text: 'For sure! Text me when you get home safely!' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại chào ra về và trả lời câu hỏi.', en: 'Listen to the goodbye dialogue and answer the quiz.' },
        { vi: 'Thu âm câu chào tạm biệt và cảm ơn chủ nhà.', en: 'Record yourself saying goodbye and thanking the host.' },
      ],
      voicePromptEn: 'I should head out now because I have an early morning. Thanks for hosting—let us do this again soon!',
      voicePromptVi: 'Mình phải về đây vì sáng mai dậy sớm. Cảm ơn đã tiếp đón—sớm gặp lại nhau nhé!',
      nextDayTeaser: { vi: 'Ngày 5: Nói liền mạch 1 phút kể về một buổi họp mặt vui!', en: 'Day 5: 1-minute talk about a fun gathering!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w45d4-q1',
            question: { vi: 'Tại sao người B phải về lúc 10 giờ?', en: 'Why does Speaker B need to head out at 10?' },
            options: ['They have an early morning tomorrow', 'They missed the last bus', 'They feel sick'],
            correctIndex: 0,
            explanation: { vi: 'Người B nói: "I have an early morning tomorrow, so I should head out now."', en: 'Has an early morning tomorrow.' },
          },
          {
            id: 'w45d4-q2',
            question: { vi: 'Chủ nhà dặn người B làm gì khi về?', en: 'What does the host ask Speaker B to do?' },
            options: ['Bring dessert next time', 'Text when they get home safely', 'Call tomorrow morning'],
            correctIndex: 1,
            explanation: { vi: 'Chủ nhà dặn: "Text me when you get home safely!"', en: 'Text when they get home safely.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'week45-monologue-review',
      title: { vi: 'Tổng hợp & Kể về một Buổi Tiệc nhỏ (1 phút)', en: 'Review & 1-Minute Gathering Story' },
      subtitle: { vi: 'Từ lúc đến nhà bạn, ăn uống đến lúc chào ra về', en: 'From arriving with a gift to saying goodbye' },
      goal: {
        vi: 'Kể liền mạch 1 phút về một lần đi thăm bạn hoặc dự tiệc nhỏ tại nhà.',
        en: 'Deliver a smooth 1-minute story about visiting a friend or attending a small party.',
      },
      intro: {
        vi: 'Ghép toàn bộ từ vựng tuần 45 (brought, lovely place, catch up, homemade, head out) vào bài kể chuyện 60 giây nhé.',
        en: 'Combine Week 45 phrases (brought, lovely place, catch up, homemade, head out) into a 60-second story.',
      },
      vocab: [
        { en: 'blast', ipa: '/blæst/', vi: 'khoảng thời gian cực kỳ vui', example: 'We had a blast at the dinner party!', exampleVi: 'Chúng tôi đã có một bữa tiệc tối vui hết nấc!' },
      ],
      patterns: [
        {
          en: 'Last weekend, [friend] threw a small party. I brought [gift]. We caught up, ate [homemade food], and had a blast!',
          vi: 'Cuối tuần trước, [bạn] tổ chức tiệc nhỏ. Tôi mang [quà]. Chúng tôi hàn huyên, ăn [đồ tự nấu] và vui hết nấc!',
        },
      ],
      pronunciation: [
        {
          sound: 'had a blast · homemade',
          ipa: '/hæd ə blæst · ˌhoʊmˈmeɪd/',
          tip: { vi: 'Nối mượt "ha-də-blast".', en: 'Link "ha-duh-blast" smoothly.' },
          example: 'had a blast · homemade · head out',
        },
      ],
      audioLines: [
        'Last Saturday, my friend Sarah threw a small dinner party at her new apartment.',
        'I brought a box of mango pastries, and when I arrived she told me to make myself at home.',
        'Her place is so cozy, and I met two of her college friends there.',
        'We grabbed a bite, caught up for hours, and loved her homemade pasta.',
        'I had to head out around ten, but we had a blast and promised to do it again soon.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần.', en: 'Listen to the model story twice.' },
        { vi: 'Thu âm 1 phút kể về một buổi họp mặt hoặc thăm nhà bạn gần đây.', en: 'Record a 1-minute talk about a recent visit or small party.' },
      ],
      voicePromptEn: 'Last Saturday, my friend threw a small party. I brought pastries, we caught up over homemade food, and we had a blast!',
      voicePromptVi: 'Thứ Bảy trước bạn tôi tổ chức tiệc nhỏ. Tôi mang bánh ngọt, chúng tôi hàn huyên bên đồ ăn tự nấu và rất vui!',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill ứng xử khéo khi đi thăm bạn & dự tiệc!', en: 'Day 6: Speed Drill for visiting & parties!' },
    },
    {
      dayNumber: 6,
      slug: 'week45-speed-drill',
      title: { vi: 'Phản xạ nhanh: Thăm nhà & Tiệc nhỏ', en: 'Speed Drill: Visiting & Parties' },
      subtitle: { vi: 'Phản xạ lịch sự trong vai khách và chủ nhà', en: 'Respond warmly as a guest or host in 4–5 seconds' },
      goal: {
        vi: 'Bật nhanh câu chào hỏi, bắt chuyện, khen món ăn và chào tạm biệt.',
        en: 'Respond naturally when arriving, mingling, complimenting, and leaving.',
      },
      intro: {
        vi: '5 tình huống tiệc nhỏ quen thuộc! Trả lời tự nhiên và ấm áp trong 4–5 giây nhé.',
        en: '5 classic social situations! Respond warmly within 4–5 seconds.',
      },
      vocab: [
        { en: 'rain check', ipa: '/ˈreɪn tʃek/', vi: 'hẹn dịp khác', example: 'Can I take a rain check?', exampleVi: 'Hẹn dịp khác nhé?' },
      ],
      patterns: [
        {
          en: 'Thanks for having me! / How do you know [host]?',
          vi: 'Cảm ơn đã mời mình! / Bạn quen [chủ nhà] thế nào vậy?',
        },
      ],
      pronunciation: [
        {
          sound: 'recipe · brought · cozy',
          ipa: '/ˈres.ə.pi · brɑːt · ˈkoʊ.zi/',
          tip: { vi: 'Đọc đủ 3 âm tiết cho "recipe".', en: 'Keep all 3 syllables in "recipe".' },
          example: 'recipe · brought · cozy',
        },
      ],
      audioLines: [
        'Thanks for having me! I brought some fruit for everyone.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành cả 5 câu Speed Drill.', en: 'Complete all 5 Speed Drill prompts.' },
      ],
      voicePromptEn: 'Thanks for having me! You have a lovely place. I should head out now—let us do this again soon!',
      voicePromptVi: 'Cảm ơn đã mời mình! Nhà bạn đẹp quá. Mình xin phép về đây—sớm gặp lại nhau nhé!',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai dự tiệc tân gia / tiệc tối tại nhà bạn!', en: 'Day 7: Role-play at a friend’s dinner party!' },
      speedDrill: [
        {
          id: 'w45-sd1',
          questionEn: 'Your friend opens the door and says: "Welcome! Come on in!"',
          questionVi: 'Bạn mở cửa chào đón: "Chào mừng bạn! Vào nhà đi!"',
          responseSeconds: 4,
          modelAnswerEn: 'Thanks for having me! I brought some pastries for dessert.',
          hintVi: 'Cảm ơn và đưa món quà nhỏ bằng "I brought...".',
        },
        {
          id: 'w45-sd2',
          questionEn: 'Start small talk with a friendly guest you have never met.',
          questionVi: 'Bắt chuyện với một vị khách thân thiện bạn chưa từng gặp.',
          responseSeconds: 4,
          modelAnswerEn: 'Hi! I am Minh. How do you know Sarah?',
          hintVi: 'Dùng "How do you know...?"',
        },
        {
          id: 'w45-sd3',
          questionEn: 'Compliment the host’s homemade dish and ask for the recipe.',
          questionVi: 'Khen món ăn chủ nhà tự làm và xin công thức.',
          responseSeconds: 5,
          modelAnswerEn: 'This pasta is amazing—is it homemade? Could I get the recipe?',
          hintVi: 'Dùng "homemade" và "recipe".',
        },
        {
          id: 'w45-sd4',
          questionEn: 'Politely decline a party invitation because you already have plans.',
          questionVi: 'Từ chối khéo lời mời tiệc vì bạn đã có lịch trước.',
          responseSeconds: 5,
          modelAnswerEn: 'I would love to, but I already have plans. Can I take a rain check?',
          hintVi: 'Dùng "rain check".',
        },
        {
          id: 'w45-sd5',
          questionEn: 'Say goodbye politely because you need to wake up early tomorrow.',
          questionVi: 'Chào ra về lịch sự vì sáng mai phải dậy sớm.',
          responseSeconds: 5,
          modelAnswerEn: 'I should head out now because I have an early morning. Thanks for hosting!',
          hintVi: 'Dùng "head out".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week45-roleplay',
      title: { vi: 'Nhập vai: Dự Tiệc tối nhỏ tại Nhà Bạn', en: 'Role-Play: Visiting Olivia’s Dinner Party' },
      subtitle: { vi: 'Hội thoại 8 lượt từ lúc đến nhà, ăn uống đến chào về', en: '8-turn dinner party dialogue with Olivia' },
      goal: {
        vi: 'Giao tiếp tự nhiên, lịch sự xuyên suốt một buổi thăm nhà và tiệc tối nhỏ.',
        en: 'Navigate arriving, complimenting food, catching up, and leaving a dinner party warmly.',
      },
      intro: {
        vi: 'Bạn được mời đến căn hộ mới của Olivia dự bữa tiệc tối nhỏ. Hãy mang quà, khen nhà, khen đồ ăn và chào ra về thật khéo nhé!',
        en: 'You are invited to Olivia’s new apartment for a small dinner party. Arrive warmly, enjoy the food, and say goodbye gracefully!',
      },
      vocab: [
        { en: 'housewarming', ipa: '/ˈhaʊsˌwɔːr.mɪŋ/', vi: 'tiệc tân gia', example: 'Thanks for inviting me to your housewarming!', exampleVi: 'Cảm ơn đã mời mình đến tiệc tân gia!' },
      ],
      patterns: [
        {
          en: 'Thanks for having me! You have such a [lovely place].',
          vi: 'Cảm ơn đã mời mình! Nhà bạn [đẹp và ấm cúng] quá.',
        },
      ],
      pronunciation: [
        {
          sound: 'housewarming · lovely place',
          ipa: '/ˈhaʊsˌwɔːr.mɪŋ · ˈlʌv.li pleɪs/',
          tip: { vi: 'Nhấn âm đầu HOUSE trong housewarming.', en: 'Stress HOUSE in HOUSE-warm-ing.' },
          example: 'housewarming · lovely place · homemade',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hey! Welcome to my new place! Come on in and make yourself at home.' },
        { speaker: 'B', text: 'Thanks for having me, Olivia! I brought some fresh fruit and tea.' },
        { speaker: 'A', text: 'Aww, thank you! Please help yourself to some snacks while I finish dinner.' },
        { speaker: 'B', text: 'You have such a cozy apartment! Should I take off my shoes?' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Olivia và tự đánh giá.', en: 'Complete the 8-turn role-play with Olivia and self-rate.' },
      ],
      voicePromptEn: 'Thanks for having me! I brought some fruit. Your homemade soup is delicious—let us do this again soon!',
      voicePromptVi: 'Cảm ơn đã mời mình! Mình có mang ít trái cây. Súp bạn tự nấu ngon lắm—sớm gặp lại nhau nhé!',
      nextDayTeaser: { vi: 'Tuần 46: Checkpoint 4 · Ôn tập tổng hợp Tuần 37–45!', en: 'Week 46: Checkpoint 4 · Weeks 37–45 Review!' },
      rolePlay: {
        scenario: { vi: 'Dự tiệc tân gia nhỏ tại căn hộ mới của bạn thân Olivia.', en: 'Attending a small housewarming dinner at your friend Olivia’s place.' },
        partnerName: 'Olivia',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Hey! So glad you made it! Come on in and make yourself at home.', vi: 'Chào bạn! Mừng bạn tới chơi! Vào nhà đi và cứ tự nhiên như ở nhà nhé.' },
          { speaker: 'learner', en: 'Thanks for having me! I brought some mango pastries for everyone. Should I take off my shoes?', vi: 'Cảm ơn đã mời mình! Mình có mang ít bánh xoài cho mọi người. Mình cởi giày ở cửa nhé?', hint: { vi: 'Dùng "Thanks for having me", "brought", "take off my shoes".', en: 'Thank Olivia, offer your gift, and ask about shoes.' } },
          { speaker: 'partner', en: 'Yes, please! Thank you so much for the pastries. What do you think of the new apartment?', vi: 'Ừ, cởi ở đây nhé! Cảm ơn món bánh nhiều lắm. Bạn thấy căn hộ mới thế nào?' },
          { speaker: 'learner', en: 'You have such a lovely, cozy place! I really like the living room.', vi: 'Nhà bạn đẹp và ấm cúng quá! Mình rất thích phòng khách này.', hint: { vi: 'Khen bằng "lovely / cozy place".', en: 'Compliment with "lovely / cozy place".' } },
          { speaker: 'partner', en: 'Thanks! Please help yourself to drinks, and try the pasta I made.', vi: 'Cảm ơn nhé! Cứ tự nhiên lấy đồ uống, và thử món mì Ý mình mới nấu đi.' },
          { speaker: 'learner', en: 'Wow, this pasta is delicious—is it homemade? You have to share the recipe!', vi: 'Chà, món mì này ngon quá—bạn tự nấu à? Nhất định cho mình xin công thức nhé!', hint: { vi: 'Dùng "homemade" và "recipe".', en: 'Use "homemade" and "recipe".' } },
          { speaker: 'partner', en: 'I will text it to you tomorrow! Would you like a refill on your tea?', vi: 'Mai mình nhắn công thức cho! Mình rót thêm trà cho bạn nhé?' },
          { speaker: 'learner', en: 'I am good, thanks—I am completely stuffed! I should head out now, but we had a blast!', vi: 'Mình đủ rồi, cảm ơn—no căng bụng luôn! Giờ mình xin phép về trước, tối nay vui lắm!', hint: { vi: 'Dùng "stuffed", "head out", "had a blast".', en: 'Use "stuffed", "head out", and "had a blast".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w45-c1', label: { vi: 'Chào hỏi, tặng quà & khen nhà lịch sự', en: 'Warm arrival, gift & compliment' }, description: { vi: 'Dùng "Thanks for having me", "brought", "lovely place".', en: 'Used arrival and compliment phrases naturally.' }, maxPoints: 5 },
        { id: 'w45-c2', label: { vi: 'Khen đồ ăn & tương tác tự nhiên trong tiệc', en: 'Complimented food & mingled naturally' }, description: { vi: 'Dùng "homemade", "recipe", "help yourself".', en: 'Used homemade, recipe, and party phrases.' }, maxPoints: 5 },
        { id: 'w45-c3', label: { vi: 'Chào ra về khéo léo, giữ kết nối', en: 'Graceful goodbye' }, description: { vi: 'Dùng "head out", "stuffed", "had a blast".', en: 'Closed the evening warmly.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_46 = buildWeekLessons({
  weekNumber: 46,
  level: 'Level A1→A2',
  weekTitleVi: 'Checkpoint 4 · Ôn tập Tuần 37–45',
  weekTitleEn: 'Checkpoint 4 · Weeks 37–45 Review',
  days: [
    {
      dayNumber: 1,
      slug: 'checkpoint4-routines-schedules',
      title: { vi: 'Ôn tập 1: Thói quen & Lịch trình (Tuần 37–38)', en: 'Review 1: Routines & Schedules (Weeks 37–38)' },
      subtitle: { vi: 'usually, every other day, in/on/at, until vs by, double-booked', en: 'Lock in frequency and time prepositions' },
      goal: {
        vi: 'Hệ thống lại toàn bộ trạng từ tần suất và giới từ thời gian trong một cuộc trao đổi lịch.',
        en: 'Review frequency adverbs and time prepositions in real scheduling contexts.',
      },
      intro: {
        vi: 'Chào mừng đến Checkpoint 4! Ba ngày đầu tuần 46 sẽ giúp bạn ôn sâu và nối liền kiến thức của cả 9 tuần vừa qua (Tuần 37–45) trước khi bước vào chặng tiếp theo.',
        en: 'Welcome to Checkpoint 4! Let us consolidate everything from Weeks 37 to 45 with targeted listening, speaking, and rapid drills.',
      },
      vocab: [
        { en: 'every other day', ipa: '/ˈev.ri ˈʌð.ɚ deɪ/', vi: 'cách ngày', example: 'I work out every other day.', exampleVi: 'Tôi tập thể dục cách ngày.' },
        { en: 'double-booked', ipa: '/ˌdʌb.əlˈbʊkt/', vi: 'trùng lịch', example: 'I am double-booked at 2 p.m.', exampleVi: 'Tôi bị trùng lịch lúc 2 giờ chiều.' },
        { en: 'by (a deadline)', ipa: '/baɪ/', vi: 'muộn nhất là, trước lúc', example: 'Please reply by Friday.', exampleVi: 'Vui lòng phản hồi trước thứ Sáu.' },
        { en: 'until', ipa: '/ənˈtɪl/', vi: 'cho đến tận lúc', example: 'I will stay until 6 p.m.', exampleVi: 'Tôi sẽ ở lại đến 6 giờ chiều.' },
        { en: 'cut back on', ipa: '/kʌt bæk ɑːn/', vi: 'cắt giảm', example: 'I am cutting back on sugar.', exampleVi: 'Tôi đang cắt giảm đường.' },
      ],
      patterns: [
        {
          en: 'I usually [verb] on [weekdays] at [time], and I finish my tasks by [5 p.m.].',
          vi: 'Ngày thường tôi hay [làm gì] lúc [giờ], và hoàn thành việc trước [5 giờ chiều].',
        },
        {
          en: 'I am double-booked until [noon], so let us move it to [3 p.m.] instead.',
          vi: 'Tôi trùng lịch đến [trưa], nên mình dời sang [3 giờ chiều] nhé.',
        },
      ],
      pronunciation: [
        {
          sound: 'usually · schedule · until',
          ipa: '/ˈjuː.ʒu.ə.li · ˈskedʒ.uːl · ənˈtɪl/',
          tip: { vi: 'Kiểm tra lại /ʒ/ trong usually và SKÉ-jùl trong schedule.', en: 'Check /ʒ/ in usually and SKED-jool in schedule.' },
          example: 'usually · schedule · until',
        },
      ],
      audioLines: [
        'On weekdays, I usually wake up at six thirty and go jogging every other day.',
        'I am double-booked on Tuesday morning, so I moved my client call up to Monday at three.',
        'I need to send the final slides by four p.m., and I will stay at my desk until six.',
        'Nowadays, I am trying to cut back on coffee and sleep in a little on Sundays.',
      ],
      missionSteps: [
        { vi: 'Nghe đoạn tổng hợp Tuần 37–38.', en: 'Listen to the Weeks 37–38 review block.' },
        { vi: 'Thu âm 3 câu dùng "usually", "until" và "by".', en: 'Record 3 sentences using "usually", "until", and "by".' },
      ],
      voicePromptEn: 'I usually work out every other day. Today I will stay until 6 p.m., and I will finish the report by 4.',
      voicePromptVi: 'Tôi thường tập thể dục cách ngày. Hôm nay tôi ở lại đến 6 giờ chiều và sẽ xong báo cáo trước 4 giờ.',
      nextDayTeaser: { vi: 'Ngày 2: Ôn tập Mua sắm, Nhà hàng & Giao thông (Tuần 39–41)!', en: 'Day 2: Review Shopping, Dining & Transit (Weeks 39–41)!' },
    },
    {
      dayNumber: 2,
      slug: 'checkpoint4-shopping-dining-transit',
      title: { vi: 'Ôn tập 2: Mua sắm, Nhà hàng & Tàu xe (Tuần 39–41)', en: 'Review 2: Shopping, Dining & Transit (Weeks 39–41)' },
      subtitle: { vi: 'size up, receipt, reservation, on the side, round-trip, transfer', en: 'Handle everyday errands in one smooth flow' },
      goal: {
        vi: 'Nghe hiểu chuỗi tình huống thực tế ngoài phố: đi tàu, mua đồ và ăn nhà hàng.',
        en: 'Follow connected real-world errands across transit, shopping, and dining.',
      },
      intro: {
        vi: 'Hôm nay hãy ghép 3 chủ đề dịch vụ (Tuần 39–41) vào một ngày đi chơi cuối tuần: bắt tàu vào trung tâm, đổi size áo và ăn tối nhà hàng!',
        en: 'Combine transit, shopping, and dining into one realistic Saturday outing!',
      },
      vocab: [
        { en: 'round-trip', ipa: '/ˌraʊndˈtrɪp/', vi: 'vé khứ hồi', example: 'One round-trip ticket, please.', exampleVi: 'Cho một vé khứ hồi ạ.' },
        { en: 'transfer', ipa: '/ˈtræns.fɝː/', vi: 'chuyển tuyến', example: 'Transfer at Park Street.', exampleVi: 'Chuyển tuyến tại ga Park Street.' },
        { en: 'a size up', ipa: '/ə saɪz ʌp/', vi: 'lớn hơn một cỡ', example: 'Do you have this in a size up?', exampleVi: 'Có cỡ lớn hơn một size không?' },
        { en: 'receipt', ipa: '/rɪˈsiːt/', vi: 'hóa đơn', example: 'Keep the receipt to exchange it.', exampleVi: 'Giữ hóa đơn để đổi hàng nhé.' },
        { en: 'split the bill', ipa: '/splɪt ðə bɪl/', vi: 'chia hóa đơn', example: 'Can we split the bill?', exampleVi: 'Mình chia hóa đơn được không?' },
      ],
      patterns: [
        {
          en: 'I took the [Blue Line], transferred at [Park Street], and got off near [the mall].',
          vi: 'Tôi đi [Tuyến Xanh dương], chuyển tuyến ở [Park Street] và xuống gần [trung tâm mua sắm].',
        },
        {
          en: 'We had a [reservation for two], ordered [salmon] with [sauce on the side], and [split the bill].',
          vi: 'Chúng tôi [đặt bàn 2 người], gọi [cá hồi] để [sốt riêng], và [chia hóa đơn].',
        },
      ],
      pronunciation: [
        {
          sound: 'receipt · platform · reservation',
          ipa: '/rɪˈsiːt · ˈplæt.fɔːrm · ˌrez.ɚˈveɪ.ʃən/',
          tip: { vi: 'Nhớ âm p câm trong receipt.', en: 'Keep "p" silent in receipt.' },
          example: 'receipt · platform · reservation',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'How was your Saturday downtown?' },
        { speaker: 'B', text: 'Busy but fun! I bought a round-trip ticket and transferred at Park Street.' },
        { speaker: 'A', text: 'Did you exchange that jacket?' },
        { speaker: 'B', text: 'Yes, I brought my receipt and swapped it for a size up—it fits great now!' },
        { speaker: 'B', text: 'Afterward, we had dinner at Bistro Green, got the dressing on the side, and split the bill.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi ôn tập.', en: 'Listen to the review dialogue and answer 3 questions.' },
        { vi: 'Thu âm 2 câu tóm tắt lại buổi đi chơi của người B.', en: 'Record a 2-sentence summary of Speaker B’s Saturday.' },
      ],
      voicePromptEn: 'I took the train, exchanged my jacket for a size up with my receipt, and split the bill at dinner.',
      voicePromptVi: 'Tôi đi tàu, mang hóa đơn đi đổi áo khoác lớn hơn một size, và chia hóa đơn bữa tối.',
      nextDayTeaser: { vi: 'Ngày 3: Ôn tập Nhà cửa, Tính cách, Cảm xúc & Tiệc nhỏ (Tuần 42–45)!', en: 'Day 3: Review Home, Personality, Feelings & Parties (Weeks 42–45)!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen and choose the correct answers.' },
        items: [
          {
            id: 'w46d2-q1',
            question: { vi: 'Người B mua loại vé tàu nào?', en: 'What kind of train ticket did Speaker B buy?' },
            options: ['One-way ticket', 'Round-trip ticket', 'Weekly pass'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói: "I bought a round-trip ticket and transferred at Park Street."', en: 'A round-trip ticket.' },
          },
          {
            id: 'w46d2-q2',
            question: { vi: 'Người B đổi chiếc áo khoác sang cỡ nào?', en: 'What did Speaker B swap the jacket for?' },
            options: ['A size down', 'A different color', 'A size up'],
            correctIndex: 2,
            explanation: { vi: 'Người B nói: "swapped it for a size up—it fits great now!"', en: 'A size up.' },
          },
          {
            id: 'w46d2-q3',
            question: { vi: 'Họ thanh toán bữa tối ở Bistro Green thế nào?', en: 'How did they pay at Bistro Green?' },
            options: ['Separate checks', 'Split the bill', 'Store credit'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói: "and split the bill."', en: 'They split the bill.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'checkpoint4-home-people-feelings',
      title: { vi: 'Ôn tập 3: Nhà cửa, Con người & Tiệc nhỏ (Tuần 42–45)', en: 'Review 3: Home, People, Moods & Parties (Weeks 42–45)' },
      subtitle: { vi: 'clogged, reliable, overwhelmed, relieved, homemade, head out', en: 'Connect home life, feelings, and friendships' },
      goal: {
        vi: 'Nghe và sử dụng linh hoạt từ vựng về việc nhà, tính cách, cảm xúc và thăm hỏi bạn bè.',
        en: 'Use home, personality, mood, and party vocabulary flexibly together.',
      },
      intro: {
        vi: 'Ôn lại chặng 42–45: từ việc sửa bồn rửa bị nghẹt, cảm thấy quá tải, đến việc được một người bạn đáng tin cậy mời tới tiệc tối ấm cúng!',
        en: 'Review Weeks 42–45: from clogged sinks and feeling overwhelmed to cheering up at a reliable friend’s cozy party!',
      },
      vocab: [
        { en: 'clogged', ipa: '/klɑːɡd/', vi: 'bị tắc, nghẹt', example: 'The sink was clogged this morning.', exampleVi: 'Sáng nay bồn rửa bị tắc.' },
        { en: 'reliable', ipa: '/rɪˈlaɪ.ə.bəl/', vi: 'đáng tin cậy', example: 'He is thoughtful and reliable.', exampleVi: 'Anh ấy chu đáo và đáng tin.' },
        { en: 'overwhelmed', ipa: '/ˌoʊ.vɚˈwelmd/', vi: 'quá tải', example: 'I felt overwhelmed earlier.', exampleVi: 'Lúc trước tôi thấy quá tải.' },
        { en: 'relieved', ipa: '/rɪˈliːvd/', vi: 'nhẹ nhõm', example: 'I was relieved when it got fixed.', exampleVi: 'Khi sửa xong tôi nhẹ cả người.' },
        { en: 'homemade', ipa: '/ˌhoʊmˈmeɪd/', vi: 'tự làm ở nhà', example: 'We enjoyed homemade soup.', exampleVi: 'Chúng tôi thưởng thức súp tự nấu.' },
      ],
      patterns: [
        {
          en: 'I felt [overwhelmed] when [the sink clogged], but [friend] is so [thoughtful]—we had [homemade] dinner and I felt [relieved].',
          vi: 'Tôi thấy [quá tải] khi [bồn rửa bị tắc], nhưng [bạn] rất [chu đáo]—tụi mình ăn tối [tự nấu] và tôi thấy [nhẹ nhõm].',
        },
      ],
      pronunciation: [
        {
          sound: 'clogged · relieved · recipe',
          ipa: '/klɑːɡd · rɪˈliːvd · ˈres.ə.pi/',
          tip: { vi: 'Giữ gọn 1 âm tiết cho clogged và đủ 3 âm tiết cho recipe.', en: 'One syllable for clogged; three for recipe.' },
          example: 'clogged · relieved · recipe',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'You look much more relaxed tonight! Yesterday you seemed so stressed out.' },
        { speaker: 'B', text: 'I was! My kitchen sink was clogged, and I felt completely overwhelmed.' },
        { speaker: 'A', text: 'Did the technician fix it?' },
        { speaker: 'B', text: 'Yes! I was so relieved. Then my friend Maya—who is super thoughtful and easygoing—invited me over.' },
        { speaker: 'B', text: 'I brought pastries, we had homemade soup, and it really lifted my mood!' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu hỏi ôn tập.', en: 'Listen to the review dialogue and answer 2 questions.' },
        { vi: 'Thu âm 2 câu kể về một người bạn giúp bạn vui lên.', en: 'Record 2 sentences about a friend who lifted your mood.' },
      ],
      voicePromptEn: 'When my sink got clogged, I felt overwhelmed. Once it was fixed, I was so relieved and went to a cozy dinner.',
      voicePromptVi: 'Khi bồn rửa bị tắc tôi thấy quá tải. Sửa xong tôi nhẹ cả người và đi ăn tối ấm cúng với bạn.',
      nextDayTeaser: { vi: 'Ngày 4: Kiểm tra Nghe Tổng hợp Checkpoint 4!', en: 'Day 4: Checkpoint 4 Comprehensive Listening Quiz!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w46d3-q1',
            question: { vi: 'Hôm qua điều gì làm người B thấy quá tải?', en: 'What made Speaker B feel overwhelmed yesterday?' },
            options: ['A delayed train', 'A clogged kitchen sink', 'A burned-out lightbulb'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói: "My kitchen sink was clogged, and I felt completely overwhelmed."', en: 'A clogged kitchen sink.' },
          },
          {
            id: 'w46d3-q2',
            question: { vi: 'Tính cách của Maya được mô tả thế nào?', en: 'How is Maya described?' },
            options: ['Reserved and stubborn', 'Thoughtful and easygoing', 'Impatient and loud'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói: "Maya—who is super thoughtful and easygoing".', en: 'Thoughtful and easygoing.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'checkpoint4-listening-challenge',
      title: { vi: 'Thử thách Nghe Tổng hợp Tuần 37–45', en: 'Checkpoint 4: Comprehensive Listening Challenge' },
      subtitle: { vi: 'Nghe hiểu đoạn hội thoại dài pha trộn nhiều chủ đề', en: 'Catch details across multiple everyday topics' },
      goal: {
        vi: 'Nghe bắt chính xác chi tiết trong một hội thoại dài kết hợp lịch trình, mua sắm, tàu xe và cảm xúc.',
        en: 'Catch key details in a multi-topic A2 conversation.',
      },
      intro: {
        vi: 'Bài nghe hôm nay giống hệt tốc độ giao tiếp thật khi hai người bạn hỏi thăm nhau về cả tuần vừa qua. Nghe kỹ và chọn đúng cả 3 câu nhé!',
        en: 'Today’s dialogue blends multiple topics at natural speed. Listen carefully and ace all 3 questions!',
      },
      vocab: [
        { en: 'hectic', ipa: '/ˈhek.tɪk/', vi: 'bận rộn, quay cuồng', example: 'This week has been hectic!', exampleVi: 'Tuần này bận quay cuồng luôn!' },
        { en: 'smoothly', ipa: '/ˈsmuːð.li/', vi: 'suôn sẻ, trôi chảy', example: 'Everything went smoothly in the end.', exampleVi: 'Cuối cùng mọi thứ đều diễn ra suôn sẻ.' },
      ],
      patterns: [
        {
          en: 'At first it was [hectic / exhausting], but in the end everything went [smoothly].',
          vi: 'Ban đầu hơi [bận rộn / mệt mỏi], nhưng cuối cùng mọi thứ đều [suôn sẻ].',
        },
      ],
      pronunciation: [
        {
          sound: 'hectic /ˈhek.tɪk/ · smoothly /ˈsmuːð.li/',
          ipa: '/ˈhek.tɪk · ˈsmuːð.li/',
          tip: { vi: 'Smoothly có âm /ð/ rung nhẹ ở giữa: SMÚTH-li.', en: 'Use voiced /ð/ in the middle of smoothly.' },
          example: 'hectic · smoothly · relieved',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hey! How has your week been? You seemed pretty busy.' },
        { speaker: 'B', text: 'It was hectic! On Tuesday, my train was delayed, so I ran ten minutes late for a meeting.' },
        { speaker: 'A', text: 'Oh no, that sounds frustrating. Did you still finish your tasks by Friday?' },
        { speaker: 'B', text: 'Yes, I stayed until six on Thursday and wrapped everything up smoothly.' },
        { speaker: 'B', text: 'Then on Saturday I bought a new shirt on sale, and tonight I am throwing a small dinner party!' },
        { speaker: 'A', text: 'I am thrilled for you! I will bring some homemade dessert.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại tối đa 2 lần và làm bài kiểm tra 3 câu.', en: 'Listen up to twice and complete the 3-question quiz.' },
        { vi: 'Nhại lại 2 câu bất kỳ với ngữ điệu tự nhiên.', en: 'Shadow 2 lines with natural rhythm.' },
      ],
      voicePromptEn: 'It was a hectic week, but I wrapped everything up by Friday and everything went smoothly!',
      voicePromptVi: 'Tuần này bận quay cuồng, nhưng tôi hoàn tất mọi việc trước thứ Sáu và mọi thứ đều suôn sẻ!',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói 2 phút tổng hợp Tuần 37–45!', en: 'Day 5: 2-minute Checkpoint 4 fluency talk!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe kỹ và chọn đáp án chính xác nhất.', en: 'Listen carefully and choose the best answer.' },
        items: [
          {
            id: 'w46d4-q1',
            question: { vi: 'Tại sao người B bị trễ họp 10 phút vào thứ Ba?', en: 'Why was Speaker B 10 minutes late on Tuesday?' },
            options: ['Overslept', 'The train was delayed', 'Double-booked'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói: "On Tuesday, my train was delayed".', en: 'The train was delayed.' },
          },
          {
            id: 'w46d4-q2',
            question: { vi: 'Thứ Năm người B ở lại làm đến mấy giờ?', en: 'Until what time did Speaker B stay on Thursday?' },
            options: ['Until 5 p.m.', 'Until 6 p.m.', 'Until 7 p.m.'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói: "I stayed until six on Thursday".', en: 'Until 6 p.m.' },
          },
          {
            id: 'w46d4-q3',
            question: { vi: 'Tối nay người B tổ chức sự kiện gì?', en: 'What is Speaker B hosting tonight?' },
            options: ['A small dinner party', 'A book club', 'A movie night'],
            correctIndex: 0,
            explanation: { vi: 'Người B nói: "tonight I am throwing a small dinner party!"', en: 'A small dinner party.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'checkpoint4-two-minute-talk',
      title: { vi: 'Nói liền mạch 1–2 phút: Tuần vừa qua của tôi', en: 'Checkpoint 4: 2-Minute Unscripted Talk' },
      subtitle: { vi: 'Kết nối thói quen, lịch trình, việc nhà & cảm xúc', en: 'Speak freely for 1–2 minutes across Module 1 topics' },
      goal: {
        vi: 'Nói liền mạch 1–2 phút không nhìn kịch bản, kết hợp ít nhất 4 chủ điểm từ Tuần 37–45.',
        en: 'Deliver a 1–2 minute unscripted talk weaving at least 4 topics from Weeks 37–45.',
      },
      intro: {
        vi: 'Thử thách vàng của Checkpoint 4! Hãy nghe bài mẫu gần 2 phút, ghi chú 4 từ khóa chính của riêng bạn, rồi thu âm câu chuyện của chính bạn nhé.',
        en: 'Your Checkpoint 4 fluency milestone! Listen to the model, jot down 4 personal keywords, and record your 1–2 minute talk.',
      },
      vocab: [
        { en: 'overall', ipa: '/ˌoʊ.vɚˈɑːl/', vi: 'nhìn chung, tổng thể', example: 'Overall, it was a great week.', exampleVi: 'Nhìn chung đó là một tuần tuyệt vời.' },
      ],
      patterns: [
        {
          en: 'Usually my week is... However, this week... In the end, I felt [relieved] and [recharged].',
          vi: 'Thường tuần của tôi... Tuy nhiên tuần này... Cuối cùng tôi thấy [nhẹ nhõm] và [nạp lại năng lượng].',
        },
      ],
      pronunciation: [
        {
          sound: 'overall · however · in the end',
          ipa: '/ˌoʊ.vɚˈɑːl · haʊˈev.ɚ · ɪn ði end/',
          tip: { vi: 'Dùng các từ nối này để bài nói dài có nhịp nghỉ tự nhiên.', en: 'Use linking words as natural breathing pauses.' },
          example: 'overall · however · in the end',
        },
      ],
      audioLines: [
        'Overall, my weekdays follow a steady routine: I usually wake up at six thirty and exercise every other day.',
        'However, this week was pretty hectic because I was double-booked on Wednesday and had to finish a report by Thursday.',
        'On top of that, my kitchen sink got clogged, which made me feel a bit overwhelmed and frustrated.',
        'Thankfully, a reliable technician fixed it on Friday morning, and I was so relieved.',
        'On Saturday, I took the subway downtown, bought a shirt on sale, and went to a cozy dinner party at a friend’s place.',
        'We had homemade food, caught up for hours, and I finally felt completely recharged!',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu và nhẩm theo khung 4 ý: Thói quen → Sự cố → Cách xử lý → Cuối tuần.', en: 'Listen and follow the 4-part frame: Routine → Issue → Fix → Weekend.' },
        { vi: 'Thu âm bài nói 1–2 phút không nhìn chữ.', en: 'Record your 1–2 minute unscripted talk.' },
      ],
      voicePromptEn: 'Overall, my week was hectic, but I finished my tasks by Friday, fixed a leak at home, and had a blast at a friend’s party.',
      voicePromptVi: 'Nhìn chung tuần của tôi khá bận, nhưng tôi xong việc trước thứ Sáu, sửa xong chỗ rò nước và dự tiệc rất vui.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill tổng hợp toàn bộ Tuần 37–45!', en: 'Day 6: Comprehensive Speed Drill (Weeks 37–45)!' },
    },
    {
      dayNumber: 6,
      slug: 'checkpoint4-speed-drill',
      title: { vi: 'Phản xạ nhanh Tổng hợp: Tuần 37–45', en: 'Checkpoint 4: Master Speed Drill' },
      subtitle: { vi: '5 câu hỏi bất ngờ phủ khắp 9 tuần học', en: '5 surprise questions across Weeks 37–45' },
      goal: {
        vi: 'Chuyển chủ đề liên tục trong 4–5 giây mà không bị khựng hay quên từ.',
        en: 'Switch seamlessly between topics within 4–5 seconds.',
      },
      intro: {
        vi: 'Mỗi câu là một chủ đề khác nhau từ Tuần 37 đến 45. Sẵn sàng phản xạ thật nhanh nào!',
        en: 'Each prompt jumps to a different topic from Weeks 37–45. Stay sharp and reply fast!',
      },
      vocab: [
        { en: 'switch gears', ipa: '/swɪtʃ ɡɪrz/', vi: 'chuyển sang chủ đề/nhịp khác', example: 'Let us switch gears to weekend plans.', exampleVi: 'Hãy chuyển sang kế hoạch cuối tuần nhé.' },
      ],
      patterns: [
        {
          en: 'I [usually / by / size up / clogged / relieved]...',
          vi: 'Phản xạ nhanh đúng từ khóa trọng tâm của từng tuần.',
        },
      ],
      pronunciation: [
        {
          sound: 'usually · receipt · clogged · relieved',
          ipa: '/ˈjuː.ʒu.ə.li · rɪˈsiːt · klɑːɡd · rɪˈliːvd/',
          tip: { vi: 'Giữ phát âm sạch cả khi phải nói nhanh.', en: 'Keep pronunciation clean even at speed.' },
          example: 'usually · receipt · clogged · relieved',
        },
      ],
      audioLines: [
        'Ready? Let us switch gears quickly across all nine weeks!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill tổng hợp.', en: 'Complete all 5 master Speed Drill prompts.' },
      ],
      voicePromptEn: 'I work out three times a week, finish work by 5 p.m., and always keep my receipt when shopping.',
      voicePromptVi: 'Tôi tập thể dục ba lần một tuần, xong việc trước 5 giờ chiều và luôn giữ hóa đơn khi mua sắm.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai Tốt nghiệp Chặng 1 (Tuần 37–46)!', en: 'Day 7: Checkpoint 4 Final Role-Play!' },
      speedDrill: [
        {
          id: 'w46-sd1',
          questionEn: 'How often do you cook at home, and when do you finish work?',
          questionVi: 'Bạn nấu ăn ở nhà thường xuyên thế nào, và mấy giờ xong việc?',
          responseSeconds: 5,
          modelAnswerEn: 'I usually cook four times a week, and I wrap up work by 6 p.m.',
          hintVi: 'Kết hợp trạng từ tần suất + "by 6 p.m.".',
        },
        {
          id: 'w46-sd2',
          questionEn: 'At a store, the shirt is too tight. What do you ask?',
          questionVi: 'Ở cửa hàng áo hơi chật. Bạn hỏi nhân viên thế nào?',
          responseSeconds: 4,
          modelAnswerEn: 'It is a bit too tight. Do you have this in a size up?',
          hintVi: 'Dùng "too tight" và "a size up".',
        },
        {
          id: 'w46-sd3',
          questionEn: 'At a restaurant, ask for sauce on the side and split the bill.',
          questionVi: 'Ở nhà hàng, xin sốt để riêng và đề nghị chia hóa đơn.',
          responseSeconds: 5,
          modelAnswerEn: 'Could I have the sauce on the side, and can we split the bill?',
          hintVi: 'Dùng "on the side" và "split the bill".',
        },
        {
          id: 'w46-sd4',
          questionEn: 'Tell your landlord the sink is clogged and ask when a technician can come.',
          questionVi: 'Báo chủ nhà bồn rửa bị tắc và hỏi khi nào thợ qua được.',
          responseSeconds: 5,
          modelAnswerEn: 'My sink is clogged. Could a technician stop by tomorrow morning?',
          hintVi: 'Dùng "clogged" và "technician".',
        },
        {
          id: 'w46-sd5',
          questionEn: 'Describe your best friend’s personality and why you get along.',
          questionVi: 'Mô tả tính cách bạn thân và lý do hai bạn hợp nhau.',
          responseSeconds: 5,
          modelAnswerEn: 'She is easygoing and reliable, and we have a lot in common.',
          hintVi: 'Dùng "easygoing / reliable" và "in common".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'checkpoint4-final-roleplay',
      title: { vi: 'Nhập vai Tổng hợp: Một ngày Cuối tuần Hoàn hảo', en: 'Checkpoint 4 Role-Play: Catching Up on Everything' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng bạn thân Sophie tổng kết chặng 37–45', en: '8-turn catch-up conversation with Sophie' },
      goal: {
        vi: 'Trò chuyện tự nhiên xuyên suốt nhiều chủ đề: lịch trình, đi tàu, mua sắm, sửa nhà và cảm xúc.',
        en: 'Sustain an 8-turn natural conversation weaving routines, errands, moods, and party plans.',
      },
      intro: {
        vi: 'Chúc mừng bạn đã đi hết Module 1 (Tuần 37–46)! Hãy ngồi cà phê hàn huyên cùng Sophie và chứng tỏ sự tự tin A1→A2 của bạn nhé.',
        en: 'Congrats on reaching Checkpoint 4! Sit down with Sophie for a catch-up and show off your A1→A2 fluency.',
      },
      vocab: [
        { en: 'milestone', ipa: '/ˈmaɪl.stoʊn/', vi: 'cột mốc đáng nhớ', example: 'Finishing this module is a big milestone!', exampleVi: 'Hoàn thành chặng này là một cột mốc lớn!' },
      ],
      patterns: [
        {
          en: 'My week was [hectic], but I [handled it] and now I am [thrilled] for tonight!',
          vi: 'Tuần của mình hơi [bận], nhưng mình đã [xử lý xong] và giờ rất [háo hức] cho tối nay!',
        },
      ],
      pronunciation: [
        {
          sound: 'milestone · thrilled · homemade',
          ipa: '/ˈmaɪl.stoʊn · θrɪld · ˌhoʊmˈmeɪd/',
          tip: { vi: 'Giữ âm /θ/ rõ ở thrilled và nối câu mượt mà.', en: 'Keep /θ/ clear in thrilled and link smoothly.' },
          example: 'milestone · thrilled · homemade',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hey! I have not seen you for ages! How have you been?' },
        { speaker: 'B', text: 'So good to catch up, Sophie! My week was hectic, though I am relieved it is Saturday.' },
        { speaker: 'A', text: 'Tell me about it! Did you take the train here?' },
        { speaker: 'B', text: 'Yes, I topped up my transit card and got a round-trip ticket. Everything ran on schedule!' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai tổng hợp với Sophie và tự đánh giá.', en: 'Complete the 8-turn Checkpoint 4 role-play with Sophie and self-rate.' },
      ],
      voicePromptEn: 'So good to catch up! I had a hectic week, fixed a leak at home, and now I am thrilled for tonight’s dinner party!',
      voicePromptVi: 'Vui quá được gặp lại nhau! Tuần rồi mình bận rộn, sửa xong chỗ rò nước ở nhà và giờ rất háo hức cho tiệc tối nay!',
      nextDayTeaser: { vi: 'Chúc mừng hoàn thành Checkpoint 4! Sẵn sàng cho Tuần 47!', en: 'Checkpoint 4 complete! Ready for Week 47!' },
      rolePlay: {
        scenario: { vi: 'Ngồi cà phê hàn huyên cuối tuần cùng bạn thân Sophie, ôn lại đủ các chủ đề Tuần 37–45.', en: 'Weekend coffee catch-up with friend Sophie covering Weeks 37–45 topics.' },
        partnerName: 'Sophie',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Hey! I have not seen you for ages! How has your routine been lately?', vi: 'Chào bạn! Lâu lắm rồi mới gặp! Dạo này lịch sinh hoạt của bạn thế nào?' },
          { speaker: 'learner', en: 'So good to catch up! I usually work out three times a week, though this week was hectic.', vi: 'Gặp lại vui quá! Mình thường tập thể dục ba lần một tuần, dù tuần này khá bận rộn.', hint: { vi: 'Dùng tần suất + "hectic".', en: 'Mention frequency and "hectic".' } },
          { speaker: 'partner', en: 'Oh really? What happened? You look relieved to be here now!', vi: 'Thế à? Có chuyện gì thế? Giờ trông bạn nhẹ nhõm hẳn rồi!' },
          { speaker: 'learner', en: 'My kitchen sink was clogged and I was double-booked on Thursday, so I felt overwhelmed. Now everything is fixed!', vi: 'Bồn rửa bếp bị tắc và thứ Năm mình bị trùng lịch nên thấy hơi quá tải. Giờ sửa xong hết rồi!', hint: { vi: 'Dùng "clogged", "double-booked", "overwhelmed".', en: 'Use "clogged", "double-booked", and "overwhelmed".' } },
          { speaker: 'partner', en: 'Glad it worked out! By the way, I love your jacket—is it new?', vi: 'Mừng là mọi thứ ổn thỏa! À áo khoác đẹp thế—mới mua hả?' },
          { speaker: 'learner', en: 'Thanks! I got it on sale yesterday. The medium was too tight, so I swapped it for a size up.', vi: 'Cảm ơn! Mình mua giảm giá hôm qua đấy. Cỡ M hơi chật nên mình đổi lên một size.', hint: { vi: 'Dùng "on sale", "too tight", "size up".', en: 'Use "on sale", "too tight", and "size up".' } },
          { speaker: 'partner', en: 'Nice bargain! Are you still coming to my small dinner party at 7 p.m. tonight?', vi: 'Hời quá! Tối nay lúc 7 giờ bạn vẫn qua tiệc tối nhỏ nhà mình chứ?' },
          { speaker: 'learner', en: 'Of course! I will bring some pastries, and I am thrilled to try your homemade pasta!', vi: 'Chắc chắn rồi! Mình sẽ mang ít bánh ngọt, và rất háo hức thử món mì Ý tự nấu của bạn!', hint: { vi: 'Dùng "bring / brought", "thrilled", "homemade".', en: 'Use "bring", "thrilled", and "homemade".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w46-c1', label: { vi: 'Kết hợp trôi chảy tần suất, lịch trình & sự cố (Tuần 37–42)', en: 'Combined routines, schedules & chores smoothly' }, description: { vi: 'Dùng chuẩn "three times a week", "double-booked", "clogged".', en: 'Used frequency, scheduling, and repair phrases.' }, maxPoints: 5 },
        { id: 'w46-c2', label: { vi: 'Dùng tự nhiên từ vựng mua sắm, cảm xúc & tiệc (Tuần 39–45)', en: 'Used shopping, mood & party phrases naturally' }, description: { vi: 'Dùng "on sale", "size up", "overwhelmed", "thrilled", "homemade".', en: 'Blended shopping, feeling, and party vocabulary.' }, maxPoints: 5 },
        { id: 'w46-c3', label: { vi: 'Phản xạ tự tin, phát âm rõ & ngữ điệu tự nhiên', en: 'Confident fluency and clear pronunciation' }, description: { vi: 'Nối âm mượt và duy trì nhịp hội thoại A1→A2.', en: 'Smooth linking and natural A1→A2 rhythm.' }, maxPoints: 5 },
      ],
    },
  ],
});

export const WEEKS_42_TO_46: LessonDay[] = [
  ...WEEK_42,
  ...WEEK_43,
  ...WEEK_44,
  ...WEEK_45,
  ...WEEK_46,
];
