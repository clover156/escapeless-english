import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_92 = buildWeekLessons({
  weekNumber: 92,
  level: 'Level A2→B1',
  weekTitleVi: 'Hàng xóm & Đời sống cộng đồng',
  weekTitleEn: 'Neighbors & Community Life',
  days: [
    {
      dayNumber: 1,
      slug: 'meeting-new-neighbors-small-talk',
      title: { vi: 'Làm quen hàng xóm mới & Trò chuyện thân thiện', en: 'Meeting Neighbors & Friendly Small Talk' },
      subtitle: { vi: 'move in, next door, get to know, lend a hand, local spot', en: 'Build warm connections in your building or street' },
      goal: {
        vi: 'Chủ động chào hỏi, giới thiệu bản thân với hàng xóm mới và hỏi thăm các tiện ích quanh khu ở.',
        en: 'Greet new neighbors warmly, introduce yourself, and ask for local recommendations.',
      },
      intro: {
        vi: 'Sống ở một khu phố mới sẽ dễ chịu hơn rất nhiều khi bạn biết chào hỏi hàng xóm tự nhiên. Ngày 1 giúp bạn mở lời thân thiện mà không gượng gạo.',
        en: 'Living somewhere new feels much warmer when you know how to strike up friendly chats with your neighbors.',
      },
      vocab: [
        { en: 'next door', ipa: '/nekst dɔːr/', vi: 'ngay nhà bên cạnh', example: 'I just moved into the apartment right next door.', exampleVi: 'Tôi vừa dọn vào căn hộ ngay bên cạnh.' },
        { en: 'move in', ipa: '/muːv ɪn/', vi: 'dọn vào ở', example: 'We moved in over the weekend and are still unpacking.', exampleVi: 'Chúng tôi mới dọn vào cuối tuần và vẫn đang dỡ đồ.' },
        { en: 'get to know', ipa: '/ɡet tuː noʊ/', vi: 'làm quen, tìm hiểu', example: 'It is nice to finally get to know people on this floor.', exampleVi: 'Thật vui khi cuối cùng cũng được làm quen mọi người ở tầng này.' },
        { en: 'lend a hand', ipa: '/lend ə hænd/', vi: 'giúp một tay', example: 'Let me know if you ever need someone to lend a hand.', exampleVi: 'Cứ báo tôi nếu khi nào bạn cần người giúp một tay nhé.' },
        { en: 'local spot', ipa: '/ˈloʊ.kəl spɑːt/', vi: 'quán quen địa phương', example: 'Do you have a favorite local spot for morning coffee?', exampleVi: 'Bạn có quán quen nào gần đây để uống cà phê sáng không?' },
        { en: 'welcoming', ipa: '/ˈwel.kəm.ɪŋ/', vi: 'niềm nở, thân thiện', example: 'Everyone in this building has been super welcoming.', exampleVi: 'Mọi người trong tòa nhà này đều rất niềm nở.' },
      ],
      patterns: [
        {
          en: 'Hi! I just [moved in next door]. I wanted to [say hello] and [get to know] the neighbors.',
          vi: 'Chào bạn! Mình vừa [dọn vào nhà bên cạnh]. Mình muốn [chào hỏi] và [làm quen] với hàng xóm.',
        },
        {
          en: 'If you ever need someone to [lend a hand] or [collect a package], just let me know.',
          vi: 'Nếu khi nào bạn cần ai đó [giúp một tay] hoặc [nhận hộ bưu kiện], cứ nhắn mình nhé.',
        },
      ],
      pronunciation: [
        {
          sound: 'next door /nekst dɔːr/',
          ipa: '/nekst dɔːr/',
          tip: { vi: 'Âm /t/ trong "next" thường giảm nhẹ trước /d/: neks-DOR.', en: 'The /t/ in "next" softens before "door": neks-DOR.' },
          example: 'next door · move in · lend a hand',
        },
      ],
      audioLines: [
        'Hi there! I am Linh—I just moved into 5C right next door.',
        'Everyone here has been so welcoming so far.',
        'We are still unpacking boxes, though it is nice to finally get to know people on this floor.',
        'By the way, do you have a favorite local spot for groceries or coffee around here?',
        'If you ever need someone to lend a hand with packages, feel free to knock!',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu, chú ý giọng điệu cởi mở, thân thiện.', en: 'Listen to the 5 lines, noting the warm, open tone.' },
        { vi: 'Thu âm 2–3 câu tự giới thiệu như khi bạn mới chuyển tới khu nhà mới.', en: 'Record 2–3 sentences introducing yourself to a new neighbor.' },
      ],
      voicePromptEn: 'Hi! I just moved in next door. Do you have a favorite local spot for coffee around here?',
      voicePromptVi: 'Chào bạn! Mình vừa dọn vào nhà bên cạnh. Gần đây bạn có quán cà phê quen nào không?',
      nextDayTeaser: { vi: 'Ngày 2: Nhờ vả hàng xóm khéo léo & Nhận bưu kiện hộ!', en: 'Day 2: Asking neighbors for small favors politely!' },
    },
    {
      dayNumber: 2,
      slug: 'asking-neighbors-for-favors',
      title: { vi: 'Nhờ vả khéo léo & Đáp lại thiện chí', en: 'Asking Neighbors for Small Favors' },
      subtitle: { vi: 'Would you mind...?, keep an eye on, package, spare key, return the favor', en: 'Make polite requests without feeling awkward' },
      goal: {
        vi: 'Dùng cấu trúc lịch sự ("Would you mind + V-ing?", "Could I ask a quick favor?") khi nhờ hàng xóm trông nhà hoặc nhận hàng.',
        en: 'Use polite structures to ask neighbors for favors like collecting packages or watching a pet.',
      },
      intro: {
        vi: 'Trong đời sống cộng đồng, nhờ nhau nhận giúp gói hàng hay tưới giúp chậu cây khi đi vắng là chuyện thường. Dùng đúng mẫu câu lịch sự giúp cả hai đều thoải mái.',
        en: 'Asking a neighbor to grab a package or water plants builds trust when phrased politely.',
      },
      vocab: [
        { en: 'keep an eye on', ipa: '/kiːp ən aɪ ɑːn/', vi: 'để mắt trông chừng giúp', example: 'Could you keep an eye on our mailbox while we are away?', exampleVi: 'Bạn để mắt trông giúp hòm thư khi bọn mình đi vắng được không?' },
        { en: 'package', ipa: '/ˈpæk.ɪdʒ/', vi: 'bưu kiện, gói hàng', example: 'A package is arriving tomorrow afternoon.', exampleVi: 'Chiều mai có một gói hàng giao tới.' },
        { en: 'out of town', ipa: '/aʊt əv taʊn/', vi: 'đi vắng, ra khỏi thành phố', example: 'I will be out of town for three days this week.', exampleVi: 'Tuần này mình sẽ đi công tác xa ba ngày.' },
        { en: 'return the favor', ipa: '/rɪˈtɝːn ðə ˈfeɪ.vɚ/', vi: 'đáp lễ, giúp lại lần sau', example: 'Let me return the favor whenever you travel!', exampleVi: 'Khi nào bạn đi du lịch cứ để mình giúp lại nhé!' },
        { en: 'hesitate', ipa: '/ˈhez.ə.teɪt/', vi: 'ngần ngại', example: 'Do not hesitate to text me if anything comes up.', exampleVi: 'Đừng ngần ngại nhắn cho mình nếu có việc gì nhé.' },
      ],
      patterns: [
        {
          en: 'Would you mind [collecting a package] for me while I am [out of town]?',
          vi: 'Bạn có phiền [nhận hộ gói hàng] giúp mình khi mình [đi vắng] không?',
          note: { vi: 'Sau "Would you mind" luôn dùng V-ing; trả lời đồng ý thường là "Not at all!" (Không phiền chút nào!).', en: '"Would you mind + V-ing?" is answered with "Not at all!" to say yes.' },
        },
        {
          en: 'I really appreciate it—I would be happy to [return the favor] anytime.',
          vi: 'Mình cảm ơn nhiều lắm—lúc nào cần mình rất sẵn lòng [giúp lại].',
        },
      ],
      pronunciation: [
        {
          sound: 'hesitate /ˈhez.ə.teɪt/',
          ipa: '/ˈhez.ə.teɪt/',
          tip: { vi: 'Nhấn âm đầu HEZ với âm /z/: HÉZ-ờ-teit.', en: 'Stress HEZ with a voiced /z/: HEZ-uh-tayt.' },
          example: 'hesitate · package · keep an eye on',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hey, David! Sorry to bother you—could I ask a quick favor?' },
        { speaker: 'B', text: 'Sure, what is up?' },
        { speaker: 'A', text: 'I will be out of town until Thursday. Would you mind keeping an eye on a package arriving tomorrow?' },
        { speaker: 'B', text: 'Not at all! Just leave your apartment number in a text and I will hold it for you.' },
        { speaker: 'A', text: 'Thanks so much! I will definitely return the favor next time you are away.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm bài quiz.', en: 'Listen to the dialogue and complete the quiz.' },
        { vi: 'Luyện nói câu nhờ với "Would you mind + V-ing?".', en: 'Practice asking a favor with "Would you mind + V-ing?".' },
      ],
      voicePromptEn: 'Would you mind keeping an eye on my package while I am out of town? I will return the favor anytime!',
      voicePromptVi: 'Bạn có phiền trông giúp gói hàng khi mình đi vắng không? Lúc nào mình sẽ giúp lại ngay!',
      nextDayTeaser: { vi: 'Ngày 3: Nhắc khéo chuyện tiếng ồn & quy định chung cư!', en: 'Day 3: Addressing noise and shared space rules politely!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w92d2-q1',
            question: { vi: 'Người A đi vắng đến khi nào?', en: 'How long will Speaker A be out of town?' },
            options: ['Until Monday', 'Until Thursday', 'For two weeks'],
            correctIndex: 1,
            explanation: { vi: 'Người A đi vắng đến thứ Năm.', en: 'Speaker A will be out of town until Thursday.' },
          },
          {
            id: 'w92d2-q2',
            question: { vi: 'Người B cần làm gì khi đồng ý giúp?', en: 'What does Speaker B agree to do?' },
            options: ['Water the plants', 'Hold a package arriving tomorrow', 'Feed a cat'],
            correctIndex: 1,
            explanation: { vi: 'Nhận và giữ hộ gói hàng giao tới ngày mai.', en: 'Hold a package arriving tomorrow.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'noise-shared-spaces-etiquette',
      title: { vi: 'Nhắc khéo về tiếng ồn & Không gian chung', en: 'Noise & Shared Space Etiquette' },
      subtitle: { vi: 'quiet hours, considerate, hallway, turn down, bring up', en: 'Address minor building issues calmly and respectfully' },
      goal: {
        vi: 'Nhắc nhở hàng xóm về tiếng ồn hoặc không gian chung một cách khéo léo, giữ hòa khí.',
        en: 'Bring up noise or shared-space concerns politely without creating tension.',
      },
      intro: {
        vi: 'Khi hàng xóm bật nhạc to lúc khuya hay để đồ chắn lối đi, cách mở lời quyết định 90% phản ứng của họ. Dùng "I hate to bring this up, but..." giúp giảm căng thẳng ngay lập tức.',
        en: 'How you bring up a noise issue shapes the outcome. Softeners like "I hate to bring this up, but..." keep things friendly.',
      },
      vocab: [
        { en: 'quiet hours', ipa: '/ˈkwaɪ.ət ˈaʊ.ɚz/', vi: 'giờ yên tĩnh (thường sau 10 giờ tối)', example: 'Our building has quiet hours starting at ten p.m.', exampleVi: 'Tòa nhà mình có giờ yên tĩnh bắt đầu từ 10 giờ tối.' },
        { en: 'considerate', ipa: '/kənˈsɪd.ɚ.ət/', vi: 'tinh tế, biết nghĩ cho người khác', example: 'Thank you for being so considerate about the hallway.', exampleVi: 'Cảm ơn bạn đã rất ý tứ giữ gọn hành lang chung.' },
        { en: 'turn down', ipa: '/tɝːn daʊn/', vi: 'vặn nhỏ (âm lượng)', example: 'Could you turn down the speaker a little after ten?', exampleVi: 'Bạn vặn nhỏ loa xuống một chút sau 10 giờ được không?' },
        { en: 'carry', ipa: '/ˈker.i/', vi: 'vang vọng, truyền âm đi xa', example: 'Sound really carries through these thin walls at night.', exampleVi: 'Ban đêm âm thanh vang qua bức tường mỏng này rõ lắm.' },
        { en: 'bring up', ipa: '/brɪŋ ʌp/', vi: 'đề cập tới (một vấn đề)', example: 'I wanted to bring up the trash schedule nicely.', exampleVi: 'Tôi muốn nhắc khéo về lịch đổ rác một cách nhẹ nhàng.' },
      ],
      patterns: [
        {
          en: 'I hate to [bring this up], but [sound carries] really easily through the walls.',
          vi: 'Mình ngại [phải nhắc chuyện này], nhưng [âm thanh vang] qua tường khá rõ.',
        },
        {
          en: 'Would you mind [turning the music down] a bit during [quiet hours]?',
          vi: 'Bạn có phiền [vặn nhỏ nhạc] một chút trong [giờ yên tĩnh] không?',
        },
      ],
      pronunciation: [
        {
          sound: 'considerate /kənˈsɪd.ɚ.ət/',
          ipa: '/kənˈsɪd.ɚ.ət/',
          tip: { vi: 'Nhấn âm 2 SID: kần-SÍ-đờ-rật.', en: 'Stress SID: kuhn-SID-er-uht.' },
          example: 'considerate · quiet hours · turn down',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hey, Mark! Got a quick second?' },
        { speaker: 'B', text: 'Sure, what is going on?' },
        { speaker: 'A', text: 'I hate to bring this up, but sound really carries through our shared wall late at night.' },
        { speaker: 'B', text: 'Oh, I am so sorry! Was my TV too loud yesterday?' },
        { speaker: 'A', text: 'Just after eleven—I have early calls. Would you mind turning it down a bit during quiet hours?' },
        { speaker: 'B', text: 'Of course! Thanks for telling me directly. I will definitely be more considerate.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời quiz.', en: 'Listen to the conversation and complete the quiz.' },
        { vi: 'Luyện nói câu nhắc khéo với tông giọng bình tĩnh, không trách móc.', en: 'Practice the polite reminder with a calm, non-accusatory tone.' },
      ],
      voicePromptEn: 'I hate to bring this up, but sound carries through the walls. Could you turn it down during quiet hours?',
      voicePromptVi: 'Mình ngại nhắc chuyện này, nhưng âm thanh vang qua tường rõ lắm. Bạn vặn nhỏ lại vào giờ yên tĩnh được không?',
      nextDayTeaser: { vi: 'Ngày 4: Tham gia hoạt động cộng đồng & tình nguyện khu phố!', en: 'Day 4: Joining neighborhood events and community volunteering!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn câu trả lời đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w92d3-q1',
            question: { vi: 'Vấn đề người A nhắc tới là gì?', en: 'What issue does Speaker A bring up?' },
            options: ['Trash in the hallway', 'Sound carrying through the shared wall late at night', 'Parking in the wrong spot'],
            correctIndex: 1,
            explanation: { vi: 'Âm thanh TV vang qua tường chung sau 11 giờ đêm.', en: 'Sound from the TV carrying through the wall after 11 p.m.' },
          },
          {
            id: 'w92d3-q2',
            question: { vi: 'Mark phản ứng thế nào?', en: 'How does Mark react?' },
            options: ['He gets defensive', 'He apologizes and thanks Speaker A for telling him directly', 'He ignores it'],
            correctIndex: 1,
            explanation: { vi: 'Mark xin lỗi và cảm ơn vì đã nói thẳng nhẹ nhàng.', en: 'Mark apologizes and appreciates the direct, polite feedback.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'community-events-volunteering',
      title: { vi: 'Hoạt động cộng đồng & Gắn kết khu phố', en: 'Community Events & Volunteering' },
      subtitle: { vi: 'community, pitch in, clean-up, organize, sense of belonging', en: 'Talk about contributing to your local neighborhood' },
      goal: {
        vi: 'Trao đổi về các sự kiện khu phố, câu lạc bộ địa phương hoặc hoạt động thiện nguyện.',
        en: 'Discuss neighborhood gatherings, local clubs, and community volunteering.',
      },
      intro: {
        vi: 'Cộng đồng không chỉ là nơi ở mà còn là sự gắn kết (sense of belonging). Hôm nay bạn học cách rủ hàng xóm cùng tham gia sự kiện khu phố.',
        en: 'A neighborhood becomes a community when people pitch in together. Today covers inviting others to local events.',
      },
      vocab: [
        { en: 'pitch in', ipa: '/pɪtʃ ɪn/', vi: 'chung tay góp sức', example: 'Thirty residents pitched in to plant trees along the street.', exampleVi: 'Ba mươi cư dân đã chung tay trồng cây dọc con phố.' },
        { en: 'sense of belonging', ipa: '/sens əv bɪˈlɔːŋ.ɪŋ/', vi: 'cảm giác thuộc về một cộng đồng', example: 'Weekend markets create a real sense of belonging.', exampleVi: 'Chợ phiên cuối tuần tạo nên cảm giác gắn kết thực sự.' },
        { en: 'clean-up', ipa: '/ˈkliːn.ʌp/', vi: 'buổi dọn dẹp vệ sinh chung', example: 'We are hosting a park clean-up this Saturday morning.', exampleVi: 'Sáng thứ Bảy này tụi mình tổ chức dọn vệ sinh công viên.' },
        { en: 'resident', ipa: '/ˈrez.ə.dənt/', vi: 'cư dân', example: 'All residents are welcome to bring a dish to the potluck.', exampleVi: 'Tất cả cư dân đều được chào đón mang một món tới tiệc chung.' },
        { en: 'spread the word', ipa: '/spred ðə wɝːd/', vi: 'nhắn truyền tai, lan tỏa thông tin', example: 'Could you help spread the word on the building chat?', exampleVi: 'Bạn nhắn truyền thông tin lên nhóm chat tòa nhà giúp nhé?' },
      ],
      patterns: [
        {
          en: 'We are organizing a [park clean-up] this Saturday—would you like to [pitch in]?',
          vi: 'Tụi mình đang tổ chức [buổi dọn công viên] thứ Bảy này—bạn có muốn [chung tay] không?',
        },
        {
          en: 'Events like that really build a [sense of belonging] among [residents].',
          vi: 'Những sự kiện như vậy thực sự tạo nên [sự gắn kết] giữa [các cư dân].',
        },
      ],
      pronunciation: [
        {
          sound: 'resident /ˈrez.ə.dənt/',
          ipa: '/ˈrez.ə.dənt/',
          tip: { vi: 'Nhấn âm đầu REZ với âm /z/: RÉZ-ờ-đầnt.', en: 'Stress REZ with a voiced /z/: REZ-uh-duhnt.' },
          example: 'resident · pitch in · spread the word',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hey! Did you see the flyer in the elevator about the neighborhood potluck?' },
        { speaker: 'B', text: 'I did! Are you planning to go?' },
        { speaker: 'A', text: 'Yes, I am bringing spring rolls. It is a great way for residents to get to know each other.' },
        { speaker: 'B', text: 'Totally—stuff like that builds a real sense of belonging. I will pitch in and bring drinks!' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và hoàn thành quiz.', en: 'Listen and complete the quiz.' },
        { vi: 'Nói 2 câu rủ một người hàng xóm tham gia hoạt động cuối tuần.', en: 'Say 2 sentences inviting a neighbor to a local event.' },
      ],
      voicePromptEn: 'We are organizing a neighborhood clean-up this Saturday—would you like to pitch in?',
      voicePromptVi: 'Tụi mình đang tổ chức dọn vệ sinh khu phố thứ Bảy này—bạn có muốn chung tay không?',
      nextDayTeaser: { vi: 'Ngày 5: Nói 1–2 phút về khu phố & đời sống hàng xóm lý tưởng!', en: 'Day 5: 1–2 minute talk on neighbors and community life!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w92d4-q1',
            question: { vi: 'Tờ rơi trong thang máy thông báo sự kiện gì?', en: 'What event is on the elevator flyer?' },
            options: ['A building inspection', 'A neighborhood potluck', 'A yard sale'],
            correctIndex: 1,
            explanation: { vi: 'Tiệc chung (potluck) của khu phố.', en: 'A neighborhood potluck.' },
          },
          {
            id: 'w92d4-q2',
            question: { vi: 'Người B sẽ đóng góp món gì?', en: 'What will Speaker B bring?' },
            options: ['Spring rolls', 'Drinks', 'Paper plates'],
            correctIndex: 1,
            explanation: { vi: 'Người A mang chả giò/gỏi cuốn, người B mang đồ uống.', en: 'Speaker B will bring drinks.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'week92-monologue-review',
      title: { vi: 'Tổng hợp: Đời sống cộng đồng trong 90 giây', en: 'Review: 90-Second Community Life Talk' },
      subtitle: { vi: 'Hàng xóm thân thiện, giúp đỡ nhau & giữ gìn không gian chung', en: 'Unscripted monologue on neighborhood life' },
      goal: {
        vi: 'Trình bày 1–2 phút về khu phố bạn đang sống, mối quan hệ với hàng xóm và cách giữ cộng đồng văn minh.',
        en: 'Speak for 1–2 minutes about your neighborhood, neighbors, and community spirit.',
      },
      intro: {
        vi: 'Kết nối toàn bộ ý Tuần 92: chào hỏi làm quen → giúp đỡ qua lại → tôn trọng giờ yên tĩnh → gắn kết cộng đồng.',
        en: 'Pull together Week 92: greeting neighbors, helping out, respecting quiet hours, and community events.',
      },
      vocab: [
        { en: 'close-knit', ipa: '/ˌkloʊsˈnɪt/', vi: 'gắn bó khăng khít', example: 'I grew up in a very close-knit neighborhood.', exampleVi: 'Tôi lớn lên trong một khu phố rất gắn bó khăng khít.' },
      ],
      patterns: [
        {
          en: 'A good community starts with [small gestures] like [lending a hand] and [being considerate during quiet hours].',
          vi: 'Một cộng đồng tốt bắt đầu từ [những cử chỉ nhỏ] như [giúp nhau một tay] và [ý tứ trong giờ yên tĩnh].',
        },
      ],
      pronunciation: [
        {
          sound: 'close-knit · considerate · welcoming',
          ipa: '/ˌkloʊsˈnɪt · kənˈsɪd.ɚ.ət · ˈwel.kəm.ɪŋ/',
          tip: { vi: 'Âm "k" trong "knit" câm hoàn toàn: klous-NIT.', en: 'The "k" in "knit" is silent: klohs-NIT.' },
          example: 'close-knit · considerate · welcoming',
        },
      ],
      audioLines: [
        'I really believe that good neighbors make any apartment feel like home.',
        'When I moved in next door, my neighbors were super welcoming and shared their favorite local spots.',
        'We often help each other out—for instance, keeping an eye on packages when someone is out of town.',
        'At the same time, everyone is considerate about quiet hours after ten p.m.',
        'Last month, twenty residents pitched in for a street clean-up, which created a real sense of belonging.',
        'Even in a big city, small gestures can build a close-knit community.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần.', en: 'Listen to the model twice.' },
        { vi: 'Thu âm 60–90 giây kể về khu phố hoặc hàng xóm của bạn.', en: 'Record 60–90 seconds about your own neighborhood.' },
      ],
      voicePromptEn: 'Good neighbors lend a hand with packages, respect quiet hours, and build a close-knit community.',
      voicePromptVi: 'Hàng xóm tốt giúp nhau nhận bưu kiện, tôn trọng giờ yên tĩnh và tạo nên một cộng đồng gắn kết.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill xử lý các tình huống hàng xóm!', en: 'Day 6: Speed Drill on neighborly situations!' },
    },
    {
      dayNumber: 6,
      slug: 'week92-speed-drill',
      title: { vi: 'Phản xạ nhanh: Hàng xóm & Cộng đồng', en: 'Speed Drill: Neighbors & Community' },
      subtitle: { vi: 'Mở lời, nhờ vả và nhắc khéo trong 4–5 giây', en: 'Polite, natural responses in 4–5 seconds' },
      goal: {
        vi: 'Phản xạ lịch sự trong các tình huống giao tiếp hằng ngày với hàng xóm.',
        en: 'Respond politely in everyday neighbor interactions.',
      },
      intro: {
        vi: 'Giữ giọng thân thiện, dùng đúng cụm lịch sự như "Would you mind...", "I hate to bring this up, but...".',
        en: 'Keep a warm tone and use polite softeners!',
      },
      vocab: [
        { en: 'drop by', ipa: '/drɑːp baɪ/', vi: 'ghé qua chơi chốc lát', example: 'Feel free to drop by anytime!', exampleVi: 'Lúc nào rảnh cứ ghé qua chơi nhé!' },
      ],
      patterns: [
        {
          en: 'Would you mind [V-ing]? / I hate to bring this up, but...',
          vi: 'Bạn có phiền [làm gì] không? / Mình ngại nhắc chuyện này, nhưng...',
        },
      ],
      pronunciation: [
        {
          sound: 'drop by · pitch in · next door',
          ipa: '/drɑːp baɪ · pɪtʃ ɪn · nekst dɔːr/',
          tip: { vi: 'Nối "pitch in" (/pɪtʃ_ɪn/).', en: 'Link "pitch in" smoothly.' },
          example: 'drop by · pitch in · next door',
        },
      ],
      audioLines: [
        'Hi, I just moved in next door! Feel free to drop by if you ever need anything.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng thời gian.', en: 'Complete all 5 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'Not at all! I would be happy to keep an eye on your package while you are away.',
      voicePromptVi: 'Không phiền chút nào! Mình rất sẵn lòng trông giúp gói hàng khi bạn đi vắng.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai trò chuyện với hàng xóm vừa nhờ nhận hàng vừa nhắc khéo!', en: 'Day 7: Role-play chatting with a neighbor!' },
      speedDrill: [
        {
          id: 'w92-sd1',
          questionEn: 'How do you introduce yourself to a neighbor on your first day?',
          questionVi: 'Ngày đầu tiên chuyển tới, bạn tự giới thiệu với hàng xóm thế nào?',
          responseSeconds: 4,
          modelAnswerEn: 'Hi! I just moved in next door and wanted to say hello.',
          hintVi: 'Dùng "just moved in next door".',
        },
        {
          id: 'w92-sd2',
          questionEn: 'How do you ask a neighbor to hold a package for you?',
          questionVi: 'Bạn nhờ hàng xóm giữ hộ gói hàng thế nào?',
          responseSeconds: 5,
          modelAnswerEn: 'Would you mind keeping an eye on a package while I am out of town?',
          hintVi: 'Dùng "Would you mind keeping an eye on...".',
        },
        {
          id: 'w92-sd3',
          questionEn: 'A neighbor says "Would you mind grabbing my mail?" How do you say yes?',
          questionVi: 'Hàng xóm hỏi "Bạn có phiền lấy giúp thư không?" Bạn đồng ý thế nào?',
          responseSeconds: 4,
          modelAnswerEn: 'Not at all! I would be happy to help.',
          hintVi: 'Nhớ trả lời "Not at all!" chứ không phải "Yes".',
        },
        {
          id: 'w92-sd4',
          questionEn: 'How do you politely ask a neighbor to lower their music after 11 p.m.?',
          questionVi: 'Bạn nhắc khéo hàng xóm vặn nhỏ nhạc sau 11 giờ đêm thế nào?',
          responseSeconds: 5,
          modelAnswerEn: 'I hate to bring this up, but sound carries easily—could you turn it down during quiet hours?',
          hintVi: 'Dùng "I hate to bring this up, but..." và "quiet hours".',
        },
        {
          id: 'w92-sd5',
          questionEn: 'How do you invite a neighbor to a building clean-up?',
          questionVi: 'Bạn rủ hàng xóm tham gia buổi dọn dẹp tòa nhà thế nào?',
          responseSeconds: 4,
          modelAnswerEn: 'We are organizing a clean-up this Saturday—would you like to pitch in?',
          hintVi: 'Dùng "pitch in".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week92-roleplay',
      title: { vi: 'Nhập vai: Trò chuyện cùng hàng xóm tầng trên', en: 'Role-Play: Neighborly Chat & Favor' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng hàng xóm Noah', en: '8-turn hallway conversation with neighbor Noah' },
      goal: {
        vi: 'Vừa chào hỏi làm quen, vừa nhờ giữ bưu kiện và nhắc khéo chuyện tiếng ồn mà vẫn giữ không khí vui vẻ.',
        en: 'Greet your neighbor, ask a favor, and mention a minor noise issue warmly.',
      },
      intro: {
        vi: 'Bạn gặp Noah (hàng xóm căn hộ bên cạnh) ở hành lang. Hai người trò chuyện về khu phố, nhờ nhận hàng và nhắc nhẹ chuyện tiếng ồn tối qua.',
        en: 'You bump into your neighbor Noah in the hallway. Catch up, ask a small favor, and gently mention last night’s noise.',
      },
      vocab: [
        { en: 'bump into', ipa: '/bʌmp ˈɪn.tuː/', vi: 'tình cờ chạm mặt', example: 'I always bump into Noah by the elevator.', exampleVi: 'Tôi hay tình cờ gặp Noah ở chỗ thang máy.' },
      ],
      patterns: [
        {
          en: 'By the way, I hate to bring this up, but [could you turn it down after ten]?',
          vi: 'À nhân tiện, mình hơi ngại nhắc chuyện này, nhưng [bạn vặn nhỏ chút sau 10 giờ được không]?',
        },
      ],
      pronunciation: [
        {
          sound: 'bump into · considerate · return the favor',
          ipa: '/bʌmp ˈɪn.tuː · kənˈsɪd.ɚ.ət · rɪˈtɝːn ðə ˈfeɪ.vɚ/',
          tip: { vi: 'Nối "bump into" (/bʌmp_ˈɪn.tuː/).', en: 'Link "bump into" smoothly.' },
          example: 'bump into · considerate · return the favor',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hey! Good to bump into you. How is your first week going?' },
        { speaker: 'B', text: 'Really well! Everyone here has been so welcoming.' },
        { speaker: 'A', text: 'Glad to hear it! Let me know if you ever need anything.' },
        { speaker: 'B', text: 'Actually, would you mind keeping an eye on a package tomorrow afternoon?' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Noah và tự chấm điểm.', en: 'Complete the 8-turn role-play with Noah and self-rate.' },
      ],
      voicePromptEn: 'Would you mind keeping an eye on a package tomorrow? I would be happy to return the favor!',
      voicePromptVi: 'Ngày mai bạn trông giúp mình gói hàng được không? Khi nào cần mình sẵn lòng giúp lại ngay!',
      nextDayTeaser: { vi: 'Tuần 93: Giải quyết bất đồng nhẹ nhàng (Handling Disagreements)!', en: 'Week 93: Handling Disagreements Calmly!' },
      rolePlay: {
        scenario: { vi: 'Gặp hàng xóm Noah ở hành lang, làm quen, nhờ nhận hàng và nhắc khéo giờ yên tĩnh.', en: 'Hallway chat with neighbor Noah: small talk, favor, and gentle noise reminder.' },
        partnerName: 'Noah',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Hey there! Good to bump into you—you just moved in next door, right?', vi: 'Chào bạn! May quá gặp bạn ở đây—bạn mới dọn vào căn bên cạnh đúng không?' },
          { speaker: 'learner', en: 'Yes! I moved in over the weekend. Everyone has been so welcoming so far.', vi: 'Đúng rồi! Mình mới dọn vào cuối tuần qua. Mọi người ở đây đều rất thân thiện.', hint: { vi: 'Xác nhận và dùng "welcoming".', en: 'Confirm and use "welcoming".' } },
          { speaker: 'partner', en: 'Awesome. Have you found any good local spots for dinner or coffee yet?', vi: 'Tuyệt quá. Bạn đã tìm được quán quen nào ngon để ăn tối hay uống cà phê chưa?' },
          { speaker: 'learner', en: 'Not yet, actually! Also, would you mind keeping an eye on a package for me tomorrow while I am out of town?', vi: 'Thực ra là chưa! À nhân tiện, ngày mai mình đi vắng, bạn có phiền trông giúp mình một gói hàng được không?', hint: { vi: 'Trả lời rồi nhờ khéo bằng "Would you mind...".', en: 'Answer and ask politely using "Would you mind...".' } },
          { speaker: 'partner', en: 'Not at all! Just text me your apartment number and I will hold onto it.', vi: 'Không phiền chút nào! Nhắn số phòng cho mình, mình giữ hộ cho.' },
          { speaker: 'learner', en: 'Thanks so much—I will definitely return the favor anytime! By the way, I hate to bring this up, but sound carries through the wall late at night.', vi: 'Cảm ơn nhiều lắm—khi nào cần mình sẽ giúp lại ngay! À nhân tiện mình ngại nhắc chuyện này, nhưng đêm khuya âm thanh vang qua tường rõ lắm.', hint: { vi: 'Cảm ơn + dùng "I hate to bring this up, but...".', en: 'Thank Noah and soften the reminder with "I hate to bring this up".' } },
          { speaker: 'partner', en: 'Oh, thanks for telling me! Was my music too loud last night? I will turn it down after ten.', vi: 'Ồ cảm ơn bạn đã nói! Tối qua nhạc mình bật to quá à? Mình sẽ vặn nhỏ sau 10 giờ nhé.' },
          { speaker: 'learner', en: 'I really appreciate you being so considerate! See you at Saturday’s community potluck?', vi: 'Cảm ơn bạn đã rất tinh tế thông cảm! Hẹn gặp bạn ở tiệc chung khu phố thứ Bảy này nhé?', hint: { vi: 'Dùng "considerate" và rủ tham gia hoạt động chung.', en: 'Use "considerate" and mention the community event.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w92-c1', label: { vi: 'Nhờ vả lịch sự đúng cấu trúc', en: 'Polite favor request' }, description: { vi: 'Dùng chuẩn "Would you mind + V-ing?" và "return the favor".', en: 'Used "Would you mind + V-ing?" naturally.' }, maxPoints: 5 },
        { id: 'w92-c2', label: { vi: 'Nhắc khéo tiếng ồn mà vẫn giữ thiện chí', en: 'Tactful noise reminder' }, description: { vi: 'Dùng từ làm mềm ("I hate to bring this up", "considerate").', en: 'Used softeners without sounding harsh.' }, maxPoints: 5 },
        { id: 'w92-c3', label: { vi: 'Giọng thân thiện, tự nhiên', en: 'Warm, natural tone' }, description: { vi: 'Ngữ điệu cởi mở, nối âm mượt.', en: 'Friendly pacing and smooth linking.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_93 = buildWeekLessons({
  weekNumber: 93,
  level: 'Level A2→B1',
  weekTitleVi: 'Giải quyết bất đồng nhẹ nhàng',
  weekTitleEn: 'Handling Disagreements Calmly',
  days: [
    {
      dayNumber: 1,
      slug: 'disagreeing-without-conflict',
      title: { vi: 'Bày tỏ bất đồng mà không gây căng thẳng', en: 'Disagreeing Without Creating Tension' },
      subtitle: { vi: 'see your point, perspective, on the other hand, respectful, fair', en: 'Acknowledge the other person before sharing your view' },
      goal: {
        vi: 'Dùng các cụm công nhận ý kiến đối phương trước khi đưa ra góc nhìn trái chiều một cách điềm tĩnh.',
        en: 'Acknowledge someone’s perspective before offering a different viewpoint calmly.',
      },
      intro: {
        vi: 'Trình độ B1 không chỉ là nói "I disagree". Bí quyết giao tiếp khéo là công nhận phần hợp lý của đối phương trước ("I see your point, though...").',
        en: 'At B1, disagreeing smoothly starts by validating what makes sense in the other person’s view before sharing yours.',
      },
      vocab: [
        { en: 'see your point', ipa: '/siː jʊr pɔɪnt/', vi: 'hiểu ý / góc nhìn của bạn', example: 'I see your point about the cost, though quality matters too.', exampleVi: 'Mình hiểu ý bạn về chi phí, nhưng chất lượng cũng rất quan trọng.' },
        { en: 'perspective', ipa: '/pɚˈspek.tɪv/', vi: 'góc nhìn, quan điểm', example: 'From my perspective, launching next week feels rushed.', exampleVi: 'Từ góc nhìn của mình, ra mắt tuần tới có vẻ hơi gấp.' },
        { en: 'on the other hand', ipa: '/ɑːn ði ˈʌð.ɚ hænd/', vi: 'mặt khác', example: 'Email is fast; on the other hand, a quick call prevents misunderstandings.', exampleVi: 'Email thì nhanh; mặt khác, gọi điện nhanh giúp tránh hiểu lầm.' },
        { en: 'fair enough', ipa: '/fer ɪˈnʌf/', vi: 'nghe cũng có lý đấy', example: 'Fair enough—let us look at both options carefully.', exampleVi: 'Nghe cũng có lý đấy—hãy cùng xem kỹ cả hai phương án.' },
        { en: 'misunderstanding', ipa: '/ˌmɪs.ʌn.dɚˈstæn.dɪŋ/', vi: 'sự hiểu lầm', example: 'A five-minute chat cleared up the whole misunderstanding.', exampleVi: 'Cuộc nói chuyện 5 phút đã giải tỏa toàn bộ hiểu lầm.' },
      ],
      patterns: [
        {
          en: 'I [see your point] about [X]; [on the other hand], from my [perspective]...',
          vi: 'Mình [hiểu ý bạn] về [X]; [mặt khác], từ [góc nhìn] của mình thì...',
        },
        {
          en: 'I get where you are coming from, though I feel [a bit differently].',
          vi: 'Mình hiểu xuất phát điểm của bạn, nhưng mình lại nghĩ [hơi khác một chút].',
        },
      ],
      pronunciation: [
        {
          sound: 'perspective /pɚˈspek.tɪv/',
          ipa: '/pɚˈspek.tɪv/',
          tip: { vi: 'Nhấn âm 2 SPEK: pờ-SPÉK-tiv.', en: 'Stress SPEK: per-SPEK-tiv.' },
          example: 'perspective · fair enough · misunderstanding',
        },
      ],
      audioLines: [
        'In team discussions, people rarely agree on every detail right away.',
        'Instead of saying "You are wrong," try starting with "I see your point."',
        'You can then add, "From my perspective, we might need more time to test this."',
        'Using phrases like "on the other hand" keeps the focus on ideas, not personal attacks.',
        'Most disagreements fade quickly when both sides feel heard.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu, chú ý tông giọng điềm tĩnh.', en: 'Listen to the 5 lines, noting the calm, respectful tone.' },
        { vi: 'Thu âm 2 câu bất đồng nhẹ nhàng dùng "I see your point, though...".', en: 'Record 2 sentences disagreeing politely using "I see your point, though...".' },
      ],
      voicePromptEn: 'I see your point about saving time; on the other hand, from my perspective, quality comes first.',
      voicePromptVi: 'Mình hiểu ý bạn về việc tiết kiệm thời gian; mặt khác, từ góc nhìn của mình, chất lượng vẫn là trên hết.',
      nextDayTeaser: { vi: 'Ngày 2: Dùng câu "I-statements" khi góp ý để không gây phòng thủ!', en: 'Day 2: Using "I-statements" to give feedback without blame!' },
    },
    {
      dayNumber: 2,
      slug: 'using-i-statements-not-blame',
      title: { vi: 'Góp ý bằng "I-statements" thay vì đổ lỗi', en: 'Using "I-Statements" Instead of Blame' },
      subtitle: { vi: 'feel frustrated, clarify, intent, assume, constructive', en: 'Focus on the impact rather than attacking the person' },
      goal: {
        vi: 'Nghe hiểu và áp dụng cấu trúc "I felt... when..." để nêu vấn đề rõ ràng mà không làm người nghe phòng thủ.',
        en: 'Use "I felt... when..." statements to express concerns constructively without blaming.',
      },
      intro: {
        vi: 'Nói "You always ignore my messages!" dễ làm đối phương nổi nóng. Đổi sang "I felt stressed when I didn’t hear back" giúp họ sẵn sàng lắng nghe hơn hẳn.',
        en: 'Starting with "You always..." triggers defensiveness. Switching to "I felt..." keeps the conversation constructive.',
      },
      vocab: [
        { en: 'frustrated', ipa: '/ˈfrʌs.treɪ.t̬ɪd/', vi: 'bực bội, nản lòng', example: 'I felt frustrated when the plan changed without a heads-up.', exampleVi: 'Tôi thấy bực bội khi kế hoạch đổi mà không báo trước.' },
        { en: 'assume', ipa: '/əˈsuːm/', vi: 'cho rằng, tự suy đoán', example: 'Let us not assume—it is better to ask directly.', exampleVi: 'Đừng tự suy đoán—hỏi thẳng vẫn tốt hơn.' },
        { en: 'clarify', ipa: '/ˈkler.ə.faɪ/', vi: 'làm rõ', example: 'Could we clarify who is responsible for sending the summary?', exampleVi: 'Mình làm rõ xem ai phụ trách gửi bản tóm tắt nhé?' },
        { en: 'constructive', ipa: '/kənˈstrʌk.tɪv/', vi: 'mang tính xây dựng', example: 'She gave me constructive feedback after the rehearsal.', exampleVi: 'Cô ấy góp ý rất mang tính xây dựng sau buổi tổng duyệt.' },
        { en: 'heads-up', ipa: '/ˈhedz.ʌp/', vi: 'lời báo trước', example: 'A quick heads-up before changing the schedule helps a lot.', exampleVi: 'Báo trước một tiếng trước khi đổi lịch giúp ích rất nhiều.' },
      ],
      patterns: [
        {
          en: 'I felt [a bit frustrated] when [the deadline shifted] without [a quick heads-up].',
          vi: 'Mình thấy [hơi hụt hẫng/bực] khi [hạn chót thay đổi] mà không có [lời báo trước].',
        },
        {
          en: 'I did not want to [assume], so I wanted to [clarify] what happened.',
          vi: 'Mình không muốn [tự suy đoán], nên muốn [làm rõ] xem chuyện gì đã xảy ra.',
        },
      ],
      pronunciation: [
        {
          sound: 'frustrated /ˈfrʌs.treɪ.t̬ɪd/',
          ipa: '/ˈfrʌs.treɪ.t̬ɪd/',
          tip: { vi: 'Nhấn âm đầu FRUS: FRẮS-trei-địd (đọc đủ âm /r/ ở cả hai âm tiết đầu).', en: 'Stress FRUS: FRUS-tray-tid.' },
          example: 'frustrated · clarify · constructive',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hey, Leo, do you have two minutes to talk about yesterday’s client call?' },
        { speaker: 'B', text: 'Sure—did something go wrong?' },
        { speaker: 'A', text: 'I felt a bit caught off guard when the pricing changed mid-call without a heads-up.' },
        { speaker: 'B', text: 'Oh, I did not realize! I assumed you had seen my morning email.' },
        { speaker: 'A', text: 'Got it—I missed that thread. Let us clarify with a quick text next time so we stay aligned.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời quiz.', en: 'Listen to the conversation and complete the quiz.' },
        { vi: 'Nói 2 câu dùng "I felt... when..." thay cho lời trách móc.', en: 'Say 2 sentences using "I felt... when..." instead of blaming.' },
      ],
      voicePromptEn: 'I felt a bit frustrated when the plan changed without a heads-up. Let us clarify next time.',
      voicePromptVi: 'Mình thấy hơi bực một chút khi kế hoạch đổi mà không báo trước. Lần sau mình làm rõ sớm nhé.',
      nextDayTeaser: { vi: 'Ngày 3: Tìm điểm chung & Thỏa hiệp đôi bên cùng có lợi!', en: 'Day 3: Finding common ground and compromising!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w93d2-q1',
            question: { vi: 'Tại sao người A thấy bị bất ngờ trong cuộc gọi khách hàng?', en: 'Why did Speaker A feel caught off guard?' },
            options: ['The client hung up', 'The pricing changed mid-call without a heads-up', 'The internet dropped'],
            correctIndex: 1,
            explanation: { vi: 'Giá thay đổi giữa cuộc gọi mà người A chưa được báo trước.', en: 'The pricing changed mid-call without a heads-up.' },
          },
          {
            id: 'w93d2-q2',
            question: { vi: 'Hai người thống nhất giải pháp gì cho lần sau?', en: 'What do they agree to do next time?' },
            options: ['Cancel client calls', 'Clarify with a quick text to stay aligned', 'Send longer emails'],
            correctIndex: 1,
            explanation: { vi: 'Nhắn tin nhanh để làm rõ và đồng bộ trước.', en: 'Clarify with a quick text to stay aligned.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'finding-common-ground-compromise',
      title: { vi: 'Tìm điểm chung & Thỏa hiệp hợp lý', en: 'Finding Common Ground & Compromising' },
      subtitle: { vi: 'common ground, meet halfway, compromise, priority, win-win', en: 'Move from disagreement to a practical solution' },
      goal: {
        vi: 'Đề xuất phương án thỏa hiệp ("meet halfway") để giải quyết bế tắc trong công việc hoặc gia đình.',
        en: 'Propose practical compromises ("meet halfway") to resolve stalemates.',
      },
      intro: {
        vi: 'Sau khi hai bên đã nói rõ quan điểm, bước tiếp theo là tìm điểm chung (common ground) và nhường nhau một bước (meet halfway).',
        en: 'Once both sides feel heard, the next step is finding common ground and meeting halfway.',
      },
      vocab: [
        { en: 'common ground', ipa: '/ˈkɑː.mən ɡraʊnd/', vi: 'điểm chung', example: 'Even with different styles, we found common ground on the goal.', exampleVi: 'Dù phong cách khác nhau, tụi mình vẫn tìm được điểm chung về mục tiêu.' },
        { en: 'meet halfway', ipa: '/miːt ˈhæf.weɪ/', vi: 'nhượng bộ nhau một nửa, thỏa hiệp', example: 'Can we meet halfway on the budget?', exampleVi: 'Mình có thể nhượng bộ nhau một nửa về ngân sách không?' },
        { en: 'compromise', ipa: '/ˈkɑːm.prə.maɪz/', vi: 'sự thỏa hiệp / thỏa hiệp', example: 'A good compromise leaves both people reasonably happy.', exampleVi: 'Một sự thỏa hiệp tốt giúp cả hai bên đều thấy hợp lý.' },
        { en: 'middle ground', ipa: '/ˈmɪd.əl ɡraʊnd/', vi: 'phương án dung hòa ở giữa', example: 'There has to be a middle ground between speed and perfection.', exampleVi: 'Chắc chắn có phương án dung hòa giữa tốc độ và sự hoàn hảo.' },
        { en: 'move forward', ipa: '/muːv ˈfɔːr.wɚd/', vi: 'tiếp tục tiến lên, chốt phương án triển khai', example: 'Are we both comfortable moving forward with this plan?', exampleVi: 'Cả hai đều thoải mái triển khai tiếp theo kế hoạch này chứ?' },
      ],
      patterns: [
        {
          en: 'We both want [the best result], so maybe we can [meet halfway] by [trying Option B first].',
          vi: 'Cả hai đều muốn [kết quả tốt nhất], nên có lẽ mình có thể [thỏa hiệp] bằng cách [thử phương án B trước].',
        },
        {
          en: 'Would that be a fair [compromise] so we can [move forward]?',
          vi: 'Như vậy có phải là [thỏa hiệp] hợp lý để mình [triển khai tiếp] không?',
        },
      ],
      pronunciation: [
        {
          sound: 'compromise /ˈkɑːm.prə.maɪz/',
          ipa: '/ˈkɑːm.prə.maɪz/',
          tip: { vi: 'Nhấn âm đầu KOM: KÓM-prờ-maiz (âm cuối /z/).', en: 'Stress KOM: KOM-pruh-mize.' },
          example: 'compromise · common ground · halfway',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I really think we should host the team dinner downtown, while you prefer somewhere near the office.' },
        { speaker: 'B', text: 'Right—my main concern is traffic for people commuting home.' },
        { speaker: 'A', text: 'Fair enough! We both want everyone to show up relaxed. What if we meet halfway?' },
        { speaker: 'B', text: 'Like a restaurant near the central metro line? That sounds like a great compromise!' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm bài quiz.', en: 'Listen and complete the quiz.' },
        { vi: 'Đưa ra 1 đề xuất thỏa hiệp bằng "meet halfway" hoặc "middle ground".', en: 'Propose one compromise using "meet halfway" or "middle ground".' },
      ],
      voicePromptEn: 'We both want the same goal, so let us meet halfway and find a fair compromise.',
      voicePromptVi: 'Cả hai đều hướng tới cùng một mục tiêu, nên hãy nhường nhau một bước và tìm thỏa hiệp hợp lý.',
      nextDayTeaser: { vi: 'Ngày 4: Hạ nhiệt căng thẳng & Xin lỗi chân thành khi cần!', en: 'Day 4: De-escalating tension and apologizing sincerely!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w93d3-q1',
            question: { vi: 'Mối bận tâm chính của người B về địa điểm ăn tối là gì?', en: 'What is Speaker B’s main concern?' },
            options: ['Food prices', 'Traffic for people commuting home', 'Noise level'],
            correctIndex: 1,
            explanation: { vi: 'Giao thông cho mọi người trên đường về nhà.', en: 'Traffic for people commuting home.' },
          },
          {
            id: 'w93d3-q2',
            question: { vi: 'Phương án dung hòa hai người chốt là gì?', en: 'What compromise do they agree on?' },
            options: ['Ordering pizza at the office', 'A restaurant near the central metro line', 'Canceling the dinner'],
            correctIndex: 1,
            explanation: { vi: 'Một nhà hàng gần tuyến tàu trung tâm.', en: 'A restaurant near the central metro line.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'deescalating-and-sincere-apology',
      title: { vi: 'Hạ nhiệt căng thẳng & Khép lại bất đồng', en: 'De-Escalating Tension & Closing Smoothly' },
      subtitle: { vi: 'take a step back, own up to, clear the air, no hard feelings, appreciate', en: 'Calm heated moments and rebuild goodwill' },
      goal: {
        vi: 'Biết cách tạm dừng khi cuộc nói chuyện căng thẳng, nhận phần trách nhiệm của mình và khép lại êm đẹp.',
        en: 'De-escalate heated moments, take accountability, and clear the air.',
      },
      intro: {
        vi: 'Đôi khi điều khôn ngoan nhất là lùi lại một nhịp ("take a step back") hoặc nói thẳng "clear the air" để không giữ ấm ức trong lòng.',
        en: 'Sometimes the smartest move is taking a step back or clearing the air so resentment does not linger.',
      },
      vocab: [
        { en: 'clear the air', ipa: '/klɪr ði er/', vi: 'giải tỏa khúc mắc, nói cho rõ để nhẹ lòng', example: 'I wanted to talk today just to clear the air.', exampleVi: 'Hôm nay mình muốn nói chuyện để hai bên giải tỏa khúc mắc.' },
        { en: 'take a step back', ipa: '/teɪk ə step bæk/', vi: 'lùi lại một bước (để bình tĩnh nhìn lại)', example: 'Let us take a step back and look at the bigger picture.', exampleVi: 'Hãy lùi lại một bước và nhìn vào bức tranh tổng thể.' },
        { en: 'no hard feelings', ipa: '/noʊ hɑːrd ˈfiː.lɪŋz/', vi: 'không giận dỗi, không để bụng nhé', example: 'Thanks for being honest—no hard feelings at all!', exampleVi: 'Cảm ơn vì đã thẳng thắn—không giận gì đâu nhé!' },
        { en: 'on the same page', ipa: '/ɑːn ðə seɪm peɪdʒ/', vi: 'cùng chung suy nghĩ, hiểu thống nhất', example: 'I am glad we are back on the same page.', exampleVi: 'Mừng là hai đứa đã thống nhất lại với nhau.' },
        { en: 'take responsibility', ipa: '/teɪk rɪˌspɑːn.səˈbɪl.ə.t̬i/', vi: 'nhận trách nhiệm', example: 'I take responsibility for missing that message.', exampleVi: 'Mình nhận trách nhiệm vì đã sót tin nhắn đó.' },
      ],
      patterns: [
        {
          en: 'I wanted to [clear the air]—I [take responsibility] for my part in the misunderstanding.',
          vi: 'Mình muốn [giải tỏa khúc mắc]—mình [nhận trách nhiệm] cho phần thiếu sót của mình.',
        },
        {
          en: 'I am glad we are [back on the same page]. [No hard feelings]!',
          vi: 'Mừng là tụi mình đã [hiểu thống nhất lại]. [Không để bụng gì đâu nhé]!',
        },
      ],
      pronunciation: [
        {
          sound: 'responsibility /rɪˌspɑːn.səˈbɪl.ə.t̬i/',
          ipa: '/rɪˌspɑːn.səˈbɪl.ə.t̬i/',
          tip: { vi: 'Nhấn chính vào âm BIL: ri-spon-sờ-BÍL-ờ-đi.', en: 'Primary stress on BIL: rih-spon-suh-BIL-uh-tee.' },
          example: 'responsibility · clear the air · same page',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hey, thanks for meeting me. I wanted to clear the air after yesterday’s tense meeting.' },
        { speaker: 'B', text: 'I appreciate that. Things got heated, so taking a step back helped.' },
        { speaker: 'A', text: 'I take responsibility for interrupting you—I was stressed about the deadline.' },
        { speaker: 'B', text: 'And I could have explained my data more clearly. No hard feelings—glad we are on the same page now!' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm bài quiz.', en: 'Listen and complete the quiz.' },
        { vi: 'Nói to 2 câu khép lại bất đồng bằng "clear the air" và "on the same page".', en: 'Say 2 sentences using "clear the air" and "on the same page".' },
      ],
      voicePromptEn: 'Thanks for clearing the air with me. No hard feelings—I am glad we are on the same page!',
      voicePromptVi: 'Cảm ơn bạn đã giải tỏa khúc mắc cùng mình. Không để bụng đâu—mừng là tụi mình đã thống nhất!',
      nextDayTeaser: { vi: 'Ngày 5: Nói 1–2 phút về cách bạn giải quyết bất đồng trưởng thành!', en: 'Day 5: 1–2 minute talk on handling disagreements calmly!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w93d4-q1',
            question: { vi: 'Người A nhận trách nhiệm về điều gì?', en: 'What does Speaker A take responsibility for?' },
            options: ['Missing a flight', 'Interrupting during the meeting', 'Deleting a file'],
            correctIndex: 1,
            explanation: { vi: 'Người A nhận lỗi vì đã ngắt lời trong cuộc họp.', en: 'Interrupting during the tense meeting.' },
          },
          {
            id: 'w93d4-q2',
            question: { vi: 'Cuộc trò chuyện kết thúc với tâm thế thế nào?', en: 'How does the conversation end?' },
            options: ['Still angry', 'On the same page with no hard feelings', 'Postponed'],
            correctIndex: 1,
            explanation: { vi: 'Cả hai đều thoải mái, không để bụng và đã thống nhất.', en: 'On the same page with no hard feelings.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'week93-monologue-review',
      title: { vi: 'Tổng hợp: Nghệ thuật xử lý bất đồng', en: 'Review: 90-Second Conflict Resolution Talk' },
      subtitle: { vi: 'Lắng nghe → Nói góc nhìn → Thỏa hiệp → Giữ thiện chí', en: 'Unscripted monologue on calm communication' },
      goal: {
        vi: 'Trình bày 1–2 phút về cách xử lý một bất đồng thực tế hoặc nguyên tắc giao tiếp của bạn.',
        en: 'Speak for 1–2 minutes on resolving a disagreement or your principles for calm communication.',
      },
      intro: {
        vi: 'Ghép 4 bước của Tuần 93 thành một bài chia sẻ sâu sắc, rõ ràng.',
        en: 'Combine all four steps of Week 93 into a clear, thoughtful monologue.',
      },
      vocab: [
        { en: 'keep cool', ipa: '/kiːp kuːl/', vi: 'giữ bình tĩnh', example: 'Keeping cool helps you listen much better.', exampleVi: 'Giữ bình tĩnh giúp bạn lắng nghe tốt hơn nhiều.' },
      ],
      patterns: [
        {
          en: 'Whenever a disagreement comes up, I try to [see the other person’s point], use ["I-statements"], and [meet halfway].',
          vi: 'Mỗi khi có bất đồng, tôi cố gắng [hiểu góc nhìn đối phương], dùng [câu chủ ngữ "I"], và [nhường nhau một bước].',
        },
      ],
      pronunciation: [
        {
          sound: 'perspective · compromise · frustrated',
          ipa: '/pɚˈspek.tɪv · ˈkɑːm.prə.maɪz · ˈfrʌs.treɪ.t̬ɪd/',
          tip: { vi: 'Giữ nhịp nói chậm rãi, đĩnh đạc.', en: 'Keep a steady, measured pace.' },
          example: 'perspective · compromise · frustrated',
        },
      ],
      audioLines: [
        'Disagreements are normal in any team or friendship, yet how we handle them matters most.',
        'When tension rises, I try to keep cool and listen before jumping to conclusions.',
        'Starting with "I see your point" shows respect even when I have a different perspective.',
        'Instead of blaming someone, I use "I-statements" to explain how a situation affected me.',
        'Then we look for common ground and try to meet halfway with a fair compromise.',
        'At the end of the day, clearing the air keeps relationships stronger than winning an argument.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần.', en: 'Listen to the model twice.' },
        { vi: 'Thu âm 60–90 giây về cách bạn xử lý bất đồng.', en: 'Record 60–90 seconds on how you handle disagreements.' },
      ],
      voicePromptEn: 'I see your point, and I want to find common ground so we can move forward with no hard feelings.',
      voicePromptVi: 'Mình hiểu ý bạn, và mình muốn tìm điểm chung để cả hai tiếp tục tiến tới mà không để bụng gì.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ hạ nhiệt & thỏa hiệp!', en: 'Day 6: Speed Drill on calm disagreement!' },
    },
    {
      dayNumber: 6,
      slug: 'week93-speed-drill',
      title: { vi: 'Phản xạ nhanh: Xử lý bất đồng', en: 'Speed Drill: Calm Disagreements' },
      subtitle: { vi: 'Bật câu khéo léo trong 4–5 giây', en: 'Tactful responses in 4–5 seconds' },
      goal: {
        vi: 'Phản xạ nhanh bằng ngôn ngữ tôn trọng, tránh công kích cá nhân.',
        en: 'Respond tactfully under pressure without sounding defensive.',
      },
      intro: {
        vi: 'Mỗi tình huống chỉ có 4–5 giây—hãy dùng ngay các cụm mở đầu mềm mỏng!',
        en: 'You have 4–5 seconds—reach straight for respectful softeners!',
      },
      vocab: [
        { en: 'agree to disagree', ipa: '/əˈɡriː tuː ˌdɪs.əˈɡriː/', vi: 'tôn trọng sự khác biệt quan điểm', example: 'On personal taste, we can simply agree to disagree.', exampleVi: 'Về gu cá nhân thì mình cứ tôn trọng khác biệt của nhau thôi.' },
      ],
      patterns: [
        {
          en: 'I see your point; on the other hand, ... / Let us meet halfway.',
          vi: 'Mình hiểu ý bạn; mặt khác, ... / Hãy thỏa hiệp ở giữa nhé.',
        },
      ],
      pronunciation: [
        {
          sound: 'agree to disagree · fair enough',
          ipa: '/əˈɡriː tuː ˌdɪs.əˈɡriː · fer ɪˈnʌf/',
          tip: { vi: 'Nhấn nhẹ "fair enough" ở cuối để thể hiện sự công tâm.', en: 'Give "fair enough" a warm, even tone.' },
          example: 'agree to disagree · fair enough',
        },
      ],
      audioLines: [
        'I see your point about the cost; on the other hand, safety has to come first!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng thời gian.', en: 'Complete all 5 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'Let us take a step back and look for common ground so we can move forward.',
      voicePromptVi: 'Hãy lùi lại một bước và tìm điểm chung để chúng ta có thể tiếp tục triển khai.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai giải quyết bất đồng kế hoạch với đồng nghiệp!', en: 'Day 7: Role-play resolving a plan disagreement with a coworker!' },
      speedDrill: [
        {
          id: 'w93-sd1',
          questionEn: 'A teammate suggests a rushed plan. How do you disagree politely?',
          questionVi: 'Đồng nghiệp đề xuất kế hoạch quá gấp. Bạn phản đối khéo thế nào?',
          responseSeconds: 5,
          modelAnswerEn: 'I see your point about speed; on the other hand, from my perspective we need more testing.',
          hintVi: 'Dùng "I see your point" + "from my perspective".',
        },
        {
          id: 'w93-sd2',
          questionEn: 'How do you express frustration without blaming the other person?',
          questionVi: 'Bạn nói ra sự bực bội mà không đổ lỗi thế nào?',
          responseSeconds: 5,
          modelAnswerEn: 'I felt frustrated when the schedule changed without a quick heads-up.',
          hintVi: 'Dùng "I felt frustrated when... without a heads-up".',
        },
        {
          id: 'w93-sd3',
          questionEn: 'How do you propose a compromise when you are stuck?',
          questionVi: 'Bạn đề xuất thỏa hiệp thế nào khi hai bên đang bế tắc?',
          responseSeconds: 4,
          modelAnswerEn: 'We both want a great event, so let us meet halfway on the budget.',
          hintVi: 'Dùng "meet halfway".',
        },
        {
          id: 'w93-sd4',
          questionEn: 'What do you say to clear the air after a tense chat?',
          questionVi: 'Bạn nói gì để giải tỏa khúc mắc sau một cuộc trao đổi căng thẳng?',
          responseSeconds: 4,
          modelAnswerEn: 'I wanted to clear the air and make sure we are back on the same page.',
          hintVi: 'Dùng "clear the air" và "on the same page".',
        },
        {
          id: 'w93-sd5',
          questionEn: 'Your friend apologizes sincerely. How do you respond?',
          questionVi: 'Bạn bè xin lỗi chân thành. Bạn đáp lại thế nào?',
          responseSeconds: 4,
          modelAnswerEn: 'I appreciate your honesty—no hard feelings at all!',
          hintVi: 'Dùng "no hard feelings".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week93-roleplay',
      title: { vi: 'Nhập vai: Giải quyết bất đồng kế hoạch nhóm', en: 'Role-Play: Resolving a Team Disagreement' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng đồng nghiệp Maya', en: '8-turn calm resolution with coworker Maya' },
      goal: {
        vi: 'Thể hiện trọn vẹn kỹ năng lắng nghe, dùng "I-statements", tìm điểm chung và khép lại êm đẹp.',
        en: 'Validate concerns, use I-statements, propose a compromise, and end on good terms.',
      },
      intro: {
        vi: 'Bạn và đồng nghiệp Maya đang bất đồng về cách phân chia ngân sách và lịch chạy sự kiện. Hãy giữ bình tĩnh và tìm phương án dung hòa nhé!',
        en: 'You and coworker Maya disagree on event timing and budget. Stay calm and find common ground.',
      },
      vocab: [
        { en: 'win-win', ipa: '/ˌwɪnˈwɪn/', vi: 'đôi bên cùng có lợi', example: 'Splitting the budget in two phases is a win-win.', exampleVi: 'Chia ngân sách làm hai giai đoạn là phương án đôi bên cùng lợi.' },
      ],
      patterns: [
        {
          en: 'I get where you are coming from; at the same time, [a middle ground] could be...',
          vi: 'Mình hiểu xuất phát điểm của bạn; đồng thời, [phương án ở giữa] có thể là...',
        },
      ],
      pronunciation: [
        {
          sound: 'win-win · common ground · compromise',
          ipa: '/ˌwɪnˈwɪn · ˈkɑː.mən ɡraʊnd · ˈkɑːm.prə.maɪz/',
          tip: { vi: 'Giữ âm điệu bình tĩnh, hợp tác.', en: 'Maintain a calm, collaborative tone.' },
          example: 'win-win · common ground · compromise',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I still think we should launch the campaign this Friday.' },
        { speaker: 'B', text: 'I see your point about catching the weekend crowd; on the other hand, our graphics are not ready.' },
        { speaker: 'A', text: 'Fair enough. What if we meet halfway and post a teaser Friday, then launch fully Monday?' },
        { speaker: 'B', text: 'That is a win-win! Glad we are on the same page.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Maya và tự chấm điểm.', en: 'Complete the 8-turn role-play with Maya and self-rate.' },
      ],
      voicePromptEn: 'I see your point about timing. Let us meet halfway so both teams feel good moving forward.',
      voicePromptVi: 'Mình hiểu ý bạn về thời gian. Hãy nhường nhau một bước để cả hai nhóm đều thoải mái triển khai.',
      nextDayTeaser: { vi: 'Tuần 94: Cột mốc cuộc đời & Sự kiện gia đình (Life Milestones)!', en: 'Week 94: Life Milestones & Celebrations!' },
      rolePlay: {
        scenario: { vi: 'Trao đổi giải quyết bất đồng về lịch ra mắt dự án với đồng nghiệp Maya.', en: 'Resolving a disagreement over project launch timing with coworker Maya.' },
        partnerName: 'Maya',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Hey, thanks for hopping on. Honestly, I still think we should launch the new website this Friday.', vi: 'Chào bạn, cảm ơn đã trao đổi. Thật lòng mình vẫn nghĩ nên ra mắt website mới thứ Sáu này.' },
          { speaker: 'learner', en: 'I see your point about hitting this week’s target; on the other hand, from my perspective, the mobile layout still needs testing.', vi: 'Mình hiểu ý bạn về việc đạt chỉ tiêu tuần này; mặt khác, từ góc nhìn của mình thì giao diện điện thoại vẫn cần kiểm tra thêm.', hint: { vi: 'Dùng "I see your point", "on the other hand", "from my perspective".', en: 'Acknowledge Maya’s point, then share your perspective.' } },
          { speaker: 'partner', en: 'Well, I felt frustrated yesterday when the testing took longer than we planned.', vi: 'Ừ, hôm qua mình hơi nản khi khâu kiểm tra kéo dài hơn dự kiến.' },
          { speaker: 'learner', en: 'Fair enough—I take responsibility for not giving you a heads-up earlier when we found those bugs.', vi: 'Nghe cũng hợp lý—mình nhận trách nhiệm vì đã không báo trước cho bạn sớm hơn khi phát hiện lỗi.', hint: { vi: 'Dùng "Fair enough", "take responsibility", "heads-up".', en: 'Validate and take accountability with "heads-up".' } },
          { speaker: 'partner', en: 'Thanks for saying that. Still, we cannot push the whole thing back two weeks.', vi: 'Cảm ơn bạn đã nói vậy. Nhưng mình không thể lùi cả dự án lại hai tuần được.' },
          { speaker: 'learner', en: 'We both want a smooth launch, so let us meet halfway: what if we launch the main pages Monday after one final check?', vi: 'Cả hai đều muốn ra mắt suôn sẻ, nên mình thỏa hiệp ở giữa nhé: thứ Hai ra mắt các trang chính sau một lượt kiểm tra cuối được không?', hint: { vi: 'Dùng "meet halfway" để đề xuất phương án chung.', en: 'Propose a compromise using "meet halfway".' } },
          { speaker: 'partner', en: 'Monday morning after a final check sounds like a very fair compromise.', vi: 'Sáng thứ Hai sau lượt kiểm tra cuối nghe là một thỏa hiệp rất hợp lý đấy.' },
          { speaker: 'learner', en: 'Awesome! I am glad we cleared the air and are back on the same page. No hard feelings!', vi: 'Tuyệt! Mừng là tụi mình đã giải tỏa khúc mắc và thống nhất lại. Không để bụng gì nhé!', hint: { vi: 'Dùng "clear the air", "on the same page", "no hard feelings".', en: 'Close warmly using "clear the air" and "no hard feelings".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w93-c1', label: { vi: 'Công nhận ý kiến đối phương trước khi phản biện', en: 'Validated before disagreeing' }, description: { vi: 'Dùng được "I see your point", "Fair enough", "from my perspective".', en: 'Acknowledged partner’s view smoothly.' }, maxPoints: 5 },
        { id: 'w93-c2', label: { vi: 'Đề xuất thỏa hiệp & giải tỏa căng thẳng', en: 'Proposed compromise & cleared the air' }, description: { vi: 'Dùng "meet halfway", "take responsibility", "on the same page".', en: 'Moved toward a win-win resolution.' }, maxPoints: 5 },
        { id: 'w93-c3', label: { vi: 'Giọng bình tĩnh, không đổ lỗi', en: 'Calm, non-defensive tone' }, description: { vi: 'Phát âm rõ ràng, ngữ điệu xây dựng.', en: 'Constructive tone and clear articulation.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_94 = buildWeekLessons({
  weekNumber: 94,
  level: 'Level A2→B1',
  weekTitleVi: 'Cột mốc cuộc đời & Sự kiện gia đình',
  weekTitleEn: 'Life Milestones & Celebrations',
  days: [
    {
      dayNumber: 1,
      slug: 'major-life-milestones-vocab',
      title: { vi: 'Những cột mốc lớn trong đời', en: 'Talking About Major Life Milestones' },
      subtitle: { vi: 'milestone, graduate, get engaged, promotion, housewarming', en: 'Share meaningful personal and family achievements' },
      goal: {
        vi: 'Kể và hỏi thăm về các cột mốc đáng nhớ: tốt nghiệp, thăng chức, đính hôn, tân gia, kỷ niệm ngày cưới.',
        en: 'Describe and ask about milestones like graduation, promotions, engagements, and housewarmings.',
      },
      intro: {
        vi: 'Trong các cuộc trò chuyện thân thiết, chia sẻ niềm vui về những cột mốc cuộc đời (life milestones) giúp gắn kết mọi người. Ngày 1 cung cấp trọn bộ từ vựng chuẩn.',
        en: 'Sharing big life milestones brings people closer. Day 1 equips you with natural vocabulary for life’s biggest moments.',
      },
      vocab: [
        { en: 'milestone', ipa: '/ˈmaɪl.stoʊn/', vi: 'cột mốc quan trọng', example: 'Buying our first home was a huge milestone for the family.', exampleVi: 'Mua căn nhà đầu tiên là một cột mốc lớn của cả gia đình.' },
        { en: 'graduate', ipa: '/ˈɡrædʒ.u.eɪt/', vi: 'tốt nghiệp', example: 'My younger sister is graduating from university next month.', exampleVi: 'Em gái tôi sẽ tốt nghiệp đại học vào tháng tới.' },
        { en: 'get engaged', ipa: '/ɡet ɪnˈɡeɪdʒd/', vi: 'đính hôn', example: 'They got engaged during their autumn trip to Kyoto.', exampleVi: 'Họ đã đính hôn trong chuyến du lịch mùa thu ở Kyoto.' },
        { en: 'promotion', ipa: '/prəˈmoʊ.ʃən/', vi: 'sự thăng chức', example: 'He threw a small dinner to celebrate his promotion.', exampleVi: 'Anh ấy tổ chức một bữa tối nhỏ để ăn mừng việc thăng chức.' },
        { en: 'housewarming', ipa: '/ˈhaʊsˌwɔːr.mɪŋ/', vi: 'tiệc tân gia', example: 'We are hosting a casual housewarming party this Sunday.', exampleVi: 'Chủ Nhật này tụi mình tổ chức tiệc tân gia nhẹ nhàng.' },
        { en: 'anniversary', ipa: '/ˌæn.əˈvɝː.sɚ.i/', vi: 'lễ kỷ niệm (ngày cưới, thành lập)', example: 'My parents are celebrating their thirtieth wedding anniversary.', exampleVi: 'Bố mẹ tôi sắp kỷ niệm 30 năm ngày cưới.' },
      ],
      patterns: [
        {
          en: 'A huge [milestone] for me was when I [graduated / got promoted].',
          vi: 'Một [cột mốc] lớn đối với tôi là khi tôi [tốt nghiệp / được thăng chức].',
        },
        {
          en: 'We are throwing a small [housewarming] to celebrate [moving into our new place].',
          vi: 'Tụi mình đang tổ chức một buổi [tân gia] nhỏ để mừng [dọn vào nhà mới].',
        },
      ],
      pronunciation: [
        {
          sound: 'anniversary /ˌæn.əˈvɝː.sɚ.i/',
          ipa: '/ˌæn.əˈvɝː.sɚ.i/',
          tip: { vi: 'Nhấn âm 3 VER: a-nờ-VỚR-sờ-ri.', en: 'Stress VER: an-uh-VER-suh-ree.' },
          example: 'anniversary · milestone · promotion',
        },
      ],
      audioLines: [
        'This year has been full of exciting milestones for my family and friends.',
        'In May, my cousin graduated with honors after four years of hard work.',
        'Last month, my best friend got engaged and is already planning an outdoor wedding.',
        'At work, I finally earned a promotion to senior coordinator.',
        'Next weekend, my parents are celebrating their twenty-fifth wedding anniversary with a big family dinner.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu và chú ý trọng âm các từ "anniversary", "promotion", "graduate".', en: 'Listen to the 5 lines, noting stress on milestone words.' },
        { vi: 'Thu âm 2–3 câu về một cột mốc đáng nhớ của bạn hoặc gia đình.', en: 'Record 2–3 sentences about a milestone in your life or family.' },
      ],
      voicePromptEn: 'A huge milestone for our family was celebrating my parents’ twenty-fifth wedding anniversary.',
      voicePromptVi: 'Một cột mốc lớn của gia đình tôi là tổ chức kỷ niệm 25 năm ngày cưới của bố mẹ.',
      nextDayTeaser: { vi: 'Ngày 2: Lời chúc mừng ấm áp & Phản hồi tự nhiên!', en: 'Day 2: Warm congratulations & natural responses!' },
    },
    {
      dayNumber: 2,
      slug: 'congratulations-and-toasts',
      title: { vi: 'Chúc mừng chân thành & Nâng ly chúc tụng', en: 'Warm Congratulations & Short Toasts' },
      subtitle: { vi: 'well-deserved, thrilled for you, raise a glass, proud of, wish you the best', en: 'Celebrate others with heartfelt English expressions' },
      goal: {
        vi: 'Nói lời chúc mừng tự nhiên, chân thành vượt ra khỏi câu "Congratulations!" đơn điệu.',
        en: 'Offer heartfelt congratulations and short celebratory toasts beyond basic phrases.',
      },
      intro: {
        vi: 'Khi bạn bè báo tin vui, một câu chúc cụ thể như "That is so well-deserved!" hay "I am thrilled for you!" nghe ấm áp hơn rất nhiều.',
        en: 'When someone shares good news, phrases like "That is so well-deserved!" or "I am thrilled for you!" feel genuinely warm.',
      },
      vocab: [
        { en: 'well-deserved', ipa: '/ˌwel.dɪˈzɝːvd/', vi: 'hoàn toàn xứng đáng', example: 'Congrats on the award—it is so well-deserved!', exampleVi: 'Chúc mừng giải thưởng nhé—hoàn toàn xứng đáng luôn!' },
        { en: 'thrilled', ipa: '/θrɪld/', vi: 'vui mừng khôn xiết', example: 'I am thrilled for you both!', exampleVi: 'Mình mừng cho cả hai bạn quá đi!' },
        { en: 'raise a glass', ipa: '/reɪz ə ɡlæs/', vi: 'nâng ly chúc mừng', example: 'Let us raise a glass to your new chapter!', exampleVi: 'Nào cùng nâng ly chúc mừng chương mới của bạn!' },
        { en: 'new chapter', ipa: '/nuː ˈtʃæp.tɚ/', vi: 'chương mới (trong cuộc đời)', example: 'Moving abroad is an exciting new chapter.', exampleVi: 'Chuyển ra nước ngoài là một chương mới đầy hứng khởi.' },
        { en: 'pay off', ipa: '/peɪ ɔːf/', vi: 'được đền đáp xứng đáng', example: 'All those late nights finally paid off!', exampleVi: 'Bao đêm thức khuya cuối cùng cũng được đền đáp rồi!' },
      ],
      patterns: [
        {
          en: 'I am so [thrilled for you]! Your hard work really [paid off]—it is [well-deserved].',
          vi: 'Mình [mừng cho bạn quá]! Nỗ lực của bạn thực sự [được đền đáp]—hoàn toàn [xứng đáng].',
        },
        {
          en: 'Let us [raise a glass] to [your new chapter] and wish you [all the best]!',
          vi: 'Cùng [nâng ly] chúc mừng [chương mới của bạn] và chúc bạn [mọi điều tốt đẹp nhất]!',
        },
      ],
      pronunciation: [
        {
          sound: 'thrilled /θrɪld/',
          ipa: '/θrɪld/',
          tip: { vi: 'Đặt đầu lưỡi giữa hai răng cho âm /θ/ rồi cuộn nhẹ sang /r/: THRILD.', en: 'Start with tongue between teeth for /θ/ into /r/: THRILD.' },
          example: 'thrilled · well-deserved · new chapter',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Guess what? I just got accepted into the master’s program!' },
        { speaker: 'B', text: 'No way! I am so thrilled for you! All those months of studying really paid off.' },
        { speaker: 'A', text: 'Thank you! I still cannot believe it.' },
        { speaker: 'B', text: 'It is completely well-deserved. Let us grab dinner tonight and raise a glass to your new chapter!' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm bài quiz.', en: 'Listen and complete the quiz.' },
        { vi: 'Luyện nói lời chúc mừng với ngữ điệu hào hứng, chân thành.', en: 'Practice the congratulatory lines with genuine warmth.' },
      ],
      voicePromptEn: 'I am so thrilled for you! Your hard work paid off—let us raise a glass to your new chapter!',
      voicePromptVi: 'Mình mừng cho bạn quá! Nỗ lực của bạn đã được đền đáp—cùng nâng ly chúc mừng chương mới nhé!',
      nextDayTeaser: { vi: 'Ngày 3: Truyền thống gia đình & Kể về một buổi họp mặt!', en: 'Day 3: Family traditions & describing a gathering!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w94d2-q1',
            question: { vi: 'Người A vừa nhận được tin vui gì?', en: 'What good news did Speaker A share?' },
            options: ['Got a new car', 'Got accepted into a master’s program', 'Won a lottery'],
            correctIndex: 1,
            explanation: { vi: 'Người A vừa trúng tuyển chương trình thạc sĩ.', en: 'Speaker A got accepted into a master’s program.' },
          },
          {
            id: 'w94d2-q2',
            question: { vi: 'Hai người định làm gì tối nay để ăn mừng?', en: 'How do they plan to celebrate tonight?' },
            options: ['Grab dinner and raise a glass', 'Go to the airport', 'Study together'],
            correctIndex: 0,
            explanation: { vi: 'Đi ăn tối và nâng ly chúc mừng chương mới.', en: 'Grab dinner and raise a glass to the new chapter.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'family-traditions-gatherings',
      title: { vi: 'Truyền thống gia đình & Buổi sum họp', en: 'Family Traditions & Gatherings' },
      subtitle: { vi: 'get-together, tradition, pass down, nostalgic, catch up', en: 'Describe meaningful family customs and celebrations' },
      goal: {
        vi: 'Mô tả được một truyền thống gia đình hoặc dịp sum họp (Tết, lễ kỷ niệm, sinh nhật) bằng tiếng Anh tự nhiên.',
        en: 'Describe a family tradition or holiday gathering naturally in English.',
      },
      intro: {
        vi: 'Khi giao lưu với bạn bè quốc tế, câu hỏi "How does your family celebrate...?" rất hay xuất hiện. Hôm nay bạn học cách kể sống động về truyền thống gia đình.',
        en: 'International friends love hearing about family traditions. Today you learn to describe gatherings vividly.',
      },
      vocab: [
        { en: 'get-together', ipa: '/ˈɡet.təˌɡeð.ɚ/', vi: 'buổi họp mặt thân mật', example: 'We have a big family get-together every Lunar New Year.', exampleVi: 'Mỗi dịp Tết Nguyên Đán nhà tôi đều có buổi sum họp lớn.' },
        { en: 'tradition', ipa: '/trəˈdɪʃ.ən/', vi: 'truyền thống', example: 'Making sticky rice cakes together is our favorite tradition.', exampleVi: 'Cùng nhau gói bánh chưng là truyền thống yêu thích của nhà tôi.' },
        { en: 'pass down', ipa: '/pæs daʊn/', vi: 'truyền lại (qua các thế hệ)', example: 'That soup recipe was passed down from my grandmother.', exampleVi: 'Công thức nấu súp đó được bà ngoại truyền lại.' },
        { en: 'nostalgic', ipa: '/nɑːˈstæl.dʒɪk/', vi: 'hoài niệm, bồi hồi nhớ lại', example: 'Looking at old photo albums always makes me nostalgic.', exampleVi: 'Xem lại album ảnh cũ luôn làm tôi thấy bồi hồi.' },
        { en: 'reunite', ipa: '/ˌriː.juːˈnaɪt/', vi: 'đoàn tụ, sum vầy', example: 'Relatives travel from all over the country to reunite.', exampleVi: 'Họ hàng từ khắp nơi đều về đoàn tụ.' },
      ],
      patterns: [
        {
          en: 'Every year, our family [reunites] for a [get-together] where we [keep an old tradition alive].',
          vi: 'Mỗi năm gia đình tôi [đoàn tụ] trong một [buổi sum họp] để cùng [giữ gìn truyền thống xưa].',
        },
        {
          en: 'That recipe has been [passed down] for generations, and it always makes us feel [nostalgic].',
          vi: 'Công thức đó được [truyền lại] qua nhiều thế hệ và luôn khiến cả nhà thấy [bồi hồi].',
        },
      ],
      pronunciation: [
        {
          sound: 'nostalgic /nɑːˈstæl.dʒɪk/',
          ipa: '/nɑːˈstæl.dʒɪk/',
          tip: { vi: 'Nhấn âm 2 STAL: na-STÁL-jik.', en: 'Stress STAL: nah-STAL-jik.' },
          example: 'nostalgic · tradition · reunite',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'What is your favorite family celebration of the year?' },
        { speaker: 'B', text: 'Definitely our Lunar New Year get-together! Relatives reunite from three different cities.' },
        { speaker: 'A', text: 'Do you have any special traditions?' },
        { speaker: 'B', text: 'Yes, we cook a special meal using a recipe passed down from my grandma, then share stories over tea—it always feels warm and nostalgic.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và hoàn thành quiz.', en: 'Listen and complete the quiz.' },
        { vi: 'Nói 2 câu kể về một truyền thống gia đình bạn yêu thích.', en: 'Say 2 sentences about a family tradition you love.' },
      ],
      voicePromptEn: 'Our favorite tradition is our family get-together, where we cook recipes passed down from my grandma.',
      voicePromptVi: 'Truyền thống yêu thích của nhà tôi là buổi sum họp gia đình, nơi cả nhà nấu món ăn bà truyền lại.',
      nextDayTeaser: { vi: 'Ngày 4: Mời khách, chọn quà & Viết lời chúc sự kiện!', en: 'Day 4: Inviting guests, choosing gifts, and writing event wishes!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w94d3-q1',
            question: { vi: 'Dịp họp mặt yêu thích nhất của người B là khi nào?', en: 'What is Speaker B’s favorite family celebration?' },
            options: ['A summer beach trip', 'The Lunar New Year get-together', 'Graduation day'],
            correctIndex: 1,
            explanation: { vi: 'Buổi sum họp Tết Nguyên Đán.', en: 'The Lunar New Year get-together.' },
          },
          {
            id: 'w94d3-q2',
            question: { vi: 'Họ thường làm gì cùng nhau trong dịp đó?', en: 'What do they do together?' },
            options: ['Cook a recipe passed down from grandma and share stories', 'Watch movies in silence', 'Go shopping all day'],
            correctIndex: 0,
            explanation: { vi: 'Nấu món ăn theo công thức của bà và kể chuyện bên tách trà.', en: 'Cook a recipe passed down from grandma and share stories over tea.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'invitations-gifts-and-rsvp',
      title: { vi: 'Mời dự tiệc, Chọn quà & Phản hồi lời mời', en: 'Invitations, Gifts & Thoughtful RSVPs' },
      subtitle: { vi: 'RSVP, thoughtful gift, wouldn’t miss it, pitch in for, host', en: 'Handle party invitations and gift ideas smoothly' },
      goal: {
        vi: 'Mời bạn bè dự sự kiện quan trọng, xác nhận tham dự (RSVP) và bàn bạc chọn quà tặng tinh tế.',
        en: 'Invite friends to celebrations, RSVP warmly, and coordinate thoughtful gifts.',
      },
      intro: {
        vi: 'Khi nhận được thiệp mời tân gia hay kỷ niệm, bạn cần biết cách phản hồi lịch sự (RSVP) và hỏi ý kiến bạn bè để góp tiền mua một món quà ý nghĩa.',
        en: 'Knowing how to RSVP warmly and coordinate a group gift makes every celebration effortless.',
      },
      vocab: [
        { en: 'RSVP', ipa: '/ˌɑːr.es.viːˈpiː/', vi: 'xác nhận có tham dự hay không', example: 'Please RSVP by Wednesday so we can reserve enough seats.', exampleVi: 'Vui lòng xác nhận tham dự trước thứ Tư để tụi mình đặt đủ chỗ nhé.' },
        { en: 'wouldn’t miss it', ipa: '/ˈwʊd.ənt mɪs ɪt/', vi: 'chắc chắn sẽ không bỏ lỡ', example: 'Count me in—I wouldn’t miss your housewarming for the world!', exampleVi: 'Tính mình vào nhé—mình chắc chắn không bỏ lỡ tiệc tân gia của bạn đâu!' },
        { en: 'thoughtful', ipa: '/ˈθɔːt.fəl/', vi: 'chu đáo, tinh tế', example: 'A framed photo is such a thoughtful anniversary gift.', exampleVi: 'Một bức ảnh lồng khung là món quà kỷ niệm thật tinh tế.' },
        { en: 'split the cost', ipa: '/splɪt ðə kɑːst/', vi: 'chia đều chi phí', example: 'Why don’t we split the cost of an espresso machine for them?', exampleVi: 'Hay tụi mình góp tiền mua tặng họ một máy pha cà phê nhé?' },
        { en: 'host', ipa: '/hoʊst/', vi: 'chủ tiệc / đứng ra tổ chức', example: 'Thank you for hosting such a warm evening!', exampleVi: 'Cảm ơn bạn đã tổ chức một buổi tối thật ấm áp!' },
      ],
      patterns: [
        {
          en: 'Count me in—I [wouldn’t miss it]! Should I bring [anything] or [split the cost] of a gift?',
          vi: 'Tính mình vào nhé—mình [chắc chắn không bỏ lỡ đâu]! Mình có cần mang [gì] hay [góp tiền mua quà] không?',
        },
      ],
      pronunciation: [
        {
          sound: 'thoughtful /ˈθɔːt.fəl/',
          ipa: '/ˈθɔːt.fəl/',
          tip: { vi: 'Âm đầu /θ/ vô thanh rõ: THÓT-fồl.', en: 'Clear voiceless /θ/: THAWT-fuhl.' },
          example: 'thoughtful · RSVP · wouldn’t miss it',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hey! Are you going to Minh and Lan’s housewarming party this Saturday?' },
        { speaker: 'B', text: 'Of course! I already RSVPed—I wouldn’t miss it.' },
        { speaker: 'A', text: 'Same here! A few of us want to split the cost of a thoughtful gift, like a nice coffee maker. Are you in?' },
        { speaker: 'B', text: 'Count me in! That is super practical for their new place.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm bài quiz.', en: 'Listen and complete the quiz.' },
        { vi: 'Nói to 2 câu xác nhận tham dự tiệc và gợi ý góp mua quà.', en: 'Say 2 sentences confirming an RSVP and suggesting a group gift.' },
      ],
      voicePromptEn: 'Count me in—I wouldn’t miss it! Let us split the cost of a thoughtful gift together.',
      voicePromptVi: 'Tính mình vào nhé—mình không bỏ lỡ đâu! Tụi mình cùng góp tiền mua một món quà tinh tế nhé.',
      nextDayTeaser: { vi: 'Ngày 5: Nói 1–2 phút về một cột mốc đáng nhớ trong đời!', en: 'Day 5: 1–2 minute talk about a meaningful life milestone!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w94d4-q1',
            question: { vi: 'Họ đang bàn về bữa tiệc gì?', en: 'What party are they talking about?' },
            options: ['A graduation party', 'A housewarming party', 'A retirement party'],
            correctIndex: 1,
            explanation: { vi: 'Tiệc tân gia (housewarming party) của Minh và Lan.', en: 'Minh and Lan’s housewarming party.' },
          },
          {
            id: 'w94d4-q2',
            question: { vi: 'Nhóm bạn định góp tiền mua quà gì?', en: 'What group gift do they plan to split the cost of?' },
            options: ['A dining table', 'A coffee maker', 'A television'],
            correctIndex: 1,
            explanation: { vi: 'Một chiếc máy pha cà phê (coffee maker).', en: 'A nice coffee maker.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'week94-monologue-review',
      title: { vi: 'Tổng hợp: Kể về một cột mốc đáng nhớ', en: 'Review: 90-Second Milestone Story' },
      subtitle: { vi: 'Sự kiện → Cảm xúc → Ý nghĩa đọng lại', en: 'Unscripted monologue on a personal or family milestone' },
      goal: {
        vi: 'Kể liền mạch 1–2 phút về một cột mốc hoặc buổi sum họp đáng nhớ của bản thân hoặc gia đình.',
        en: 'Deliver a 1–2 minute story about a meaningful milestone or family celebration.',
      },
      intro: {
        vi: 'Hãy chọn một sự kiện thật của bạn (tốt nghiệp, thăng chức, tân gia, Tết sum họp) và kể lại với đầy đủ cảm xúc!',
        en: 'Pick a real milestone—graduation, promotion, housewarming, or family reunion—and tell the story with warmth.',
      },
      vocab: [
        { en: 'unforgettable', ipa: '/ˌʌn.fɚˈɡet.ə.bəl/', vi: 'không thể nào quên', example: 'That evening was truly unforgettable.', exampleVi: 'Buổi tối hôm đó thực sự không thể nào quên.' },
      ],
      patterns: [
        {
          en: 'One of the most [unforgettable] milestones for me was... Everyone [reunited] to [celebrate]...',
          vi: 'Một trong những cột mốc [khó quên] nhất với tôi là... Mọi người đã [sum họp] để [chúc mừng]...',
        },
      ],
      pronunciation: [
        {
          sound: 'unforgettable · milestone · anniversary',
          ipa: '/ˌʌn.fɚˈɡet.ə.bəl · ˈmaɪl.stoʊn · ˌæn.əˈvɝː.sɚ.i/',
          tip: { vi: 'Nhấn âm 3 GET trong "unforgettable": ân-fờ-GÉT-ờ-bồl.', en: 'Stress GET in "unforgettable".' },
          example: 'unforgettable · milestone · anniversary',
        },
      ],
      audioLines: [
        'One of my favorite family milestones happened last autumn when my parents celebrated their thirtieth anniversary.',
        'My siblings and I secretly organized a small get-together and invited their closest friends.',
        'Relatives reunited from different cities, and we cooked a traditional meal passed down from my grandmother.',
        'During dinner, I raised a glass and thanked them for everything they had sacrificed for us.',
        'Seeing their surprised smiles made me feel both proud and nostalgic.',
        'It was an unforgettable evening that reminded us how precious family time really is.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần.', en: 'Listen to the model twice.' },
        { vi: 'Thu âm 60–90 giây kể về một cột mốc đáng nhớ của bạn.', en: 'Record 60–90 seconds about your own memorable milestone.' },
      ],
      voicePromptEn: 'My parents’ thirtieth anniversary was an unforgettable milestone where our whole family reunited.',
      voicePromptVi: 'Lễ kỷ niệm 30 năm ngày cưới của bố mẹ là một cột mốc khó quên khi cả gia đình tôi sum họp.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill chúc mừng, mời tiệc & kể truyền thống!', en: 'Day 6: Speed Drill on milestones and celebrations!' },
    },
    {
      dayNumber: 6,
      slug: 'week94-speed-drill',
      title: { vi: 'Phản xạ nhanh: Cột mốc & Chúc mừng', en: 'Speed Drill: Milestones & Wishes' },
      subtitle: { vi: 'Chúc mừng ấm áp & nhận lời mời trong 4–5 giây', en: 'Warm, natural replies in 4–5 seconds' },
      goal: {
        vi: 'Phản xạ nhanh khi nghe tin vui từ bạn bè hoặc nhận lời mời dự tiệc.',
        en: 'Respond warmly to good news, invitations, and tradition questions.',
      },
      intro: {
        vi: 'Nói với năng lượng vui tươi, tự nhiên như đang trò chuyện thật với bạn thân!',
        en: 'Bring genuine warmth and energy to every reply!',
      },
      vocab: [
        { en: 'count me in', ipa: '/kaʊnt miː ɪn/', vi: 'tính tôi vào nhé (chắc chắn tham gia)', example: 'A weekend barbecue? Count me in!', exampleVi: 'Tiệc nướng cuối tuần à? Tính mình một suất nhé!' },
      ],
      patterns: [
        {
          en: 'I am thrilled for you! / Count me in—I wouldn’t miss it!',
          vi: 'Mình mừng cho bạn quá! / Tính mình vào nhé—mình không bỏ lỡ đâu!',
        },
      ],
      pronunciation: [
        {
          sound: 'count me in · well-deserved',
          ipa: '/kaʊnt miː ɪn · ˌwel.dɪˈzɝːvd/',
          tip: { vi: 'Nhấn rõ "in" ở cuối "count me in".', en: 'Stress "in" at the end of "count me in".' },
          example: 'count me in · well-deserved',
        },
      ],
      audioLines: [
        'You got promoted? That is so well-deserved—let us raise a glass this weekend!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng thời gian.', en: 'Complete all 5 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'That is so well-deserved! Count me in for the celebration—I wouldn’t miss it.',
      voicePromptVi: 'Hoàn toàn xứng đáng luôn! Tính mình một suất dự tiệc nhé—mình không bỏ lỡ đâu.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai chúc mừng & chuẩn bị tiệc cho bạn thân!', en: 'Day 7: Role-play celebrating a friend’s big milestone!' },
      speedDrill: [
        {
          id: 'w94-sd1',
          questionEn: 'Your friend just got a big promotion. How do you congratulate them?',
          questionVi: 'Bạn thân vừa được thăng chức lớn. Bạn chúc mừng thế nào?',
          responseSeconds: 4,
          modelAnswerEn: 'I am so thrilled for you! Your hard work really paid off—it is well-deserved.',
          hintVi: 'Dùng "thrilled", "paid off", "well-deserved".',
        },
        {
          id: 'w94-sd2',
          questionEn: 'You are invited to a housewarming party. How do you RSVP yes?',
          questionVi: 'Bạn được mời dự tiệc tân gia. Bạn xác nhận tham dự thế nào?',
          responseSeconds: 4,
          modelAnswerEn: 'Count me in! I wouldn’t miss your housewarming for anything.',
          hintVi: 'Dùng "Count me in" và "wouldn’t miss".',
        },
        {
          id: 'w94-sd3',
          questionEn: 'What is a thoughtful gift idea for an anniversary?',
          questionVi: 'Gợi ý một món quà tinh tế cho lễ kỷ niệm?',
          responseSeconds: 4,
          modelAnswerEn: 'Why don’t we split the cost of a framed photo or a nice dinner voucher?',
          hintVi: 'Dùng "split the cost".',
        },
        {
          id: 'w94-sd4',
          questionEn: 'Describe one family tradition you love.',
          questionVi: 'Kể ngắn gọn một truyền thống gia đình bạn yêu thích.',
          responseSeconds: 5,
          modelAnswerEn: 'Every New Year, our family reunites to cook recipes passed down from my grandparents.',
          hintVi: 'Dùng "reunite" và "passed down".',
        },
        {
          id: 'w94-sd5',
          questionEn: 'Give a short one-sentence toast at a friend’s celebration.',
          questionVi: 'Nói một câu chúc ngắn khi nâng ly tại tiệc của bạn.',
          responseSeconds: 4,
          modelAnswerEn: 'Let us raise a glass to your new chapter and wish you all the best!',
          hintVi: 'Dùng "raise a glass" và "new chapter".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week94-roleplay',
      title: { vi: 'Nhập vai: Chúc mừng & Lên kế hoạch tiệc cột mốc', en: 'Role-Play: Celebrating a Big Milestone' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng người bạn Chloe', en: '8-turn celebration chat with Chloe' },
      goal: {
        vi: 'Chia sẻ tin vui, chúc mừng chân thành, bàn quà tặng và kể về truyền thống ăn mừng.',
        en: 'Celebrate good news, coordinate a gift, and share celebration traditions with Chloe.',
      },
      intro: {
        vi: 'Bạn gặp Chloe sau khi cô ấy vừa nhận tin thăng chức và chuẩn bị làm tiệc nhỏ cuối tuần. Hãy chúc mừng và bàn kế hoạch cùng nhau nhé!',
        en: 'Your friend Chloe just got promoted and is planning a small get-together. Congratulate her and help plan!',
      },
      vocab: [
        { en: 'toast', ipa: '/toʊst/', vi: 'lời chúc nâng ly', example: 'Can I make a quick toast before we eat?', exampleVi: 'Trước khi ăn cho mình nâng ly chúc một câu nhé?' },
      ],
      patterns: [
        {
          en: 'I am thrilled for you! Should we [raise a glass] at [your place] this Saturday?',
          vi: 'Mình mừng cho bạn quá! Thứ Bảy này tụi mình [nâng ly] ở [nhà bạn] nhé?',
        },
      ],
      pronunciation: [
        {
          sound: 'thrilled · promotion · unforgettable',
          ipa: '/θrɪld · prəˈmoʊ.ʃən · ˌʌn.fɚˈɡet.ə.bəl/',
          tip: { vi: 'Giữ năng lượng vui tươi, nhấn mạnh các từ cảm xúc.', en: 'Keep an upbeat, celebratory tone.' },
          example: 'thrilled · promotion · unforgettable',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Guess what? I finally got that promotion I applied for!' },
        { speaker: 'B', text: 'No way! I am so thrilled for you—it is completely well-deserved!' },
        { speaker: 'A', text: 'Thanks! I am hosting a small get-together on Saturday to celebrate.' },
        { speaker: 'B', text: 'Count me in! I wouldn’t miss it.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Chloe và tự chấm điểm.', en: 'Complete the 8-turn role-play with Chloe and self-rate.' },
      ],
      voicePromptEn: 'I am thrilled for you! Count me in for Saturday—let us raise a glass to your new chapter!',
      voicePromptVi: 'Mình mừng cho bạn quá! Thứ Bảy tính mình một suất nhé—cùng nâng ly chúc mừng chương mới!',
      nextDayTeaser: { vi: 'Tuần 95: Du lịch tự túc & Xử lý sự cố sân bay!', en: 'Week 95: Independent Travel & Airport Issues!' },
      rolePlay: {
        scenario: { vi: 'Chúc mừng bạn thân Chloe vừa thăng chức và bàn kế hoạch tiệc cuối tuần.', en: 'Congratulating friend Chloe on her promotion and planning the celebration.' },
        partnerName: 'Chloe',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Hey! I have huge news—I just got the promotion to team lead!', vi: 'Này! Có tin cực vui đây—mình vừa được thăng chức lên trưởng nhóm rồi!' },
          { speaker: 'learner', en: 'No way! I am so thrilled for you, Chloe! All your hard work really paid off—it is well-deserved.', vi: 'Thật á! Mình mừng cho Chloe quá! Bao công sức của bạn đã được đền đáp—hoàn toàn xứng đáng luôn.', hint: { vi: 'Dùng "thrilled", "paid off", "well-deserved".', en: 'Use "thrilled", "paid off", and "well-deserved".' } },
          { speaker: 'partner', en: 'Thank you so much! I am hosting a casual get-together at my place this Saturday—can you make it?', vi: 'Cảm ơn bạn nhiều! Thứ Bảy này mình làm tiệc nhỏ tại nhà—bạn qua được chứ?' },
          { speaker: 'learner', en: 'Count me in! I wouldn’t miss it for the world. Should I bring anything or help you host?', vi: 'Tính mình vào nhé! Mình chắc chắn không bỏ lỡ đâu. Mình có cần mang gì hay phụ bạn chuẩn bị không?', hint: { vi: 'Dùng "Count me in" và "wouldn’t miss it".', en: 'Confirm enthusiastically with "Count me in".' } },
          { speaker: 'partner', en: 'Just bring yourself! Though if you want, you could bring dessert—my family always loves homemade sweets.', vi: 'Cứ tới vui là chính! Hoặc nếu thích bạn mang thêm món tráng miệng nhé—nhà mình mê đồ ngọt lắm.' },
          { speaker: 'learner', en: 'Deal! I will make a mango dessert using a recipe passed down from my mom. A few of us might also split the cost of a small gift.', vi: 'Chốt luôn! Mình sẽ làm món tráng miệng xoài theo công thức mẹ truyền lại. Tụi mình cũng định góp mua tặng bạn món quà nhỏ nữa.', hint: { vi: 'Dùng "passed down" hoặc "split the cost".', en: 'Mention "passed down" or "split the cost".' } },
          { speaker: 'partner', en: 'You guys are way too thoughtful! It feels like such a big milestone.', vi: 'Mọi người chu đáo quá đi! Cảm giác đúng là một cột mốc lớn thật.' },
          { speaker: 'learner', en: 'It really is! I cannot wait to raise a glass to your new chapter on Saturday!', vi: 'Đúng thế! Mong tới thứ Bảy quá để cùng nâng ly chúc mừng chương mới của bạn!', hint: { vi: 'Dùng "raise a glass" và "new chapter".', en: 'Close with "raise a glass" and "new chapter".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w94-c1', label: { vi: 'Chúc mừng tự nhiên, giàu cảm xúc', en: 'Warm, natural congratulations' }, description: { vi: 'Dùng được "thrilled", "well-deserved", "paid off", "new chapter".', en: 'Used heartfelt celebratory phrases.' }, maxPoints: 5 },
        { id: 'w94-c2', label: { vi: 'Nhận lời mời & trao đổi chuẩn bị chu đáo', en: 'Enthusiastic RSVP & thoughtful planning' }, description: { vi: 'Dùng "count me in", "wouldn’t miss it", "passed down" hoặc "split the cost".', en: 'RSVPed warmly and offered help.' }, maxPoints: 5 },
        { id: 'w94-c3', label: { vi: 'Ngữ điệu vui tươi, phát âm rõ', en: 'Upbeat tone & clear pronunciation' }, description: { vi: 'Phát âm rõ "thrilled", "milestone", "thoughtful".', en: 'Clear /θ/ and lively delivery.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_95 = buildWeekLessons({
  weekNumber: 95,
  level: 'Level A2→B1',
  weekTitleVi: 'Du lịch tự túc & Xử lý sự cố sân bay',
  weekTitleEn: 'Independent Travel & Airport Issues',
  days: [
    {
      dayNumber: 1,
      slug: 'airport-delays-missed-connections',
      title: { vi: 'Chuyến bay bị hoãn & Lỡ chuyến nối', en: 'Flight Delays & Missed Connections' },
      subtitle: { vi: 'delayed, connecting flight, rebook, boarding pass, layover', en: 'Handle schedule changes calmly at the airport counter' },
      goal: {
        vi: 'Trao đổi rõ ràng với nhân viên hãng bay khi chuyến bay bị hoãn/hủy và yêu cầu đặt lại chuyến nối.',
        en: 'Communicate clearly with airline staff to rebook after a delay or missed connection.',
      },
      intro: {
        vi: 'Đi du lịch tự túc rất tự do, nhưng đôi khi gặp cảnh chuyến bay trễ (delayed) làm lỡ chuyến nối (connecting flight). Ngày 1 giúp bạn xử lý bình tĩnh tại quầy vé.',
        en: 'Independent travel comes with occasional flight delays. Day 1 teaches you how to rebook calmly at the counter.',
      },
      vocab: [
        { en: 'connecting flight', ipa: '/kəˈnek.tɪŋ flaɪt/', vi: 'chuyến bay nối chuyến', example: 'If we leave an hour late, I will miss my connecting flight.', exampleVi: 'Nếu cất cánh muộn một tiếng, tôi sẽ lỡ chuyến bay nối chuyến mất.' },
        { en: 'rebook', ipa: '/ˌriːˈbʊk/', vi: 'đặt lại (vé/chuyến bay)', example: 'Could you rebook me on the next available flight?', exampleVi: 'Bạn đặt lại giúp tôi sang chuyến bay gần nhất còn chỗ được không?' },
        { en: 'layover', ipa: '/ˈleɪ.oʊ.vɚ/', vi: 'thời gian quá cảnh chờ nối chuyến', example: 'We have a three-hour layover in Singapore.', exampleVi: 'Chúng tôi có ba tiếng quá cảnh ở Singapore.' },
        { en: 'boarding pass', ipa: '/ˈbɔːr.dɪŋ pæs/', vi: 'thẻ lên máy bay', example: 'Please keep your boarding pass handy at the gate.', exampleVi: 'Vui lòng giữ sẵn thẻ lên máy bay ở cửa ra tàu bay.' },
        { en: 'voucher', ipa: '/ˈvaʊ.tʃɚ/', vi: 'phiếu hỗ trợ (ăn uống/khách sạn)', example: 'Since the delay is over four hours, do you provide meal vouchers?', exampleVi: 'Vì chuyến bay hoãn hơn 4 tiếng, hãng có cấp phiếu ăn uống không ạ?' },
        { en: 'itinerary', ipa: '/aɪˈtɪn.ɚ.er.i/', vi: 'lịch trình chuyến đi', example: 'Here is my itinerary with the confirmation code.', exampleVi: 'Đây là lịch trình kèm mã xác nhận của tôi ạ.' },
      ],
      patterns: [
        {
          en: 'My first flight was [delayed], so I missed my [connecting flight]. Could you [rebook] me?',
          vi: 'Chuyến đầu của tôi bị [hoãn], nên tôi lỡ [chuyến nối]. Bạn [đặt lại vé] giúp tôi được không?',
        },
        {
          en: 'Is there a [meal or hotel voucher] available during this [layover]?',
          vi: 'Trong thời gian [chờ quá cảnh] này hãng có hỗ trợ [phiếu ăn hoặc khách sạn] không ạ?',
        },
      ],
      pronunciation: [
        {
          sound: 'itinerary /aɪˈtɪn.ɚ.er.i/',
          ipa: '/aɪˈtɪn.ɚ.er.i/',
          tip: { vi: 'Nhấn âm 2 TIN: ai-TÍN-ơ-re-ri.', en: 'Stress TIN: eye-TIN-uh-rer-ee.' },
          example: 'itinerary · layover · voucher',
        },
      ],
      audioLines: [
        'Excuse me, my incoming flight from Hanoi was delayed by two hours.',
        'Because of that, I missed my connecting flight to Tokyo.',
        'Here is my itinerary and boarding pass.',
        'Could you rebook me on the earliest flight tomorrow morning at no extra charge?',
        'Also, since the overnight layover is long, does the airline provide a hotel voucher?',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu tại quầy hãng bay.', en: 'Listen to the 5 airline counter lines.' },
        { vi: 'Thu âm 2 câu yêu cầu đặt lại chuyến bay nối chuyến.', en: 'Record 2 sentences requesting a rebooking for a missed connection.' },
      ],
      voicePromptEn: 'My first flight was delayed, so I missed my connecting flight. Could you rebook me on the next one?',
      voicePromptVi: 'Chuyến bay đầu của tôi bị hoãn nên tôi lỡ chuyến nối. Bạn đặt lại giúp tôi sang chuyến tiếp theo được không?',
      nextDayTeaser: { vi: 'Ngày 2: Báo mất hành lý ký gửi tại quầy Lost & Found!', en: 'Day 2: Reporting lost or delayed luggage!' },
    },
    {
      dayNumber: 2,
      slug: 'lost-delayed-luggage-claim',
      title: { vi: 'Báo thất lạc hành lý & Theo dõi giao trả', en: 'Reporting Lost or Delayed Luggage' },
      subtitle: { vi: 'baggage claim, suitcase, tag, file a report, deliver', en: 'Handle missing luggage calmly at the airport' },
      goal: {
        vi: 'Khai báo hành lý thất lạc, mô tả đặc điểm vali và cung cấp địa chỉ khách sạn để hãng giao lại.',
        en: 'File a missing-baggage report, describe your suitcase, and arrange delivery.',
      },
      intro: {
        vi: 'Đứng ở băng chuyền (baggage claim) mà mãi không thấy vali thật sự rất lo. Ngày 2 giúp bạn xử lý gọn gàng để nhận lại đồ nhanh nhất.',
        en: 'Seeing an empty baggage carousel is stressful. Day 2 walks you through filing a clear report so your bag reaches you quickly.',
      },
      vocab: [
        { en: 'baggage claim', ipa: '/ˈbæɡ.ɪdʒ kleɪm/', vi: 'khu vực nhận hành lý ký gửi', example: 'My bag never came out at baggage claim.', exampleVi: 'Túi của tôi không thấy ra ở khu nhận hành lý.' },
        { en: 'luggage tag', ipa: '/ˈlʌɡ.ɪdʒ tæɡ/', vi: 'thẻ hành lý (dán mã vạch)', example: 'Do you still have the luggage tag on your ticket?', exampleVi: 'Bạn vẫn còn giữ cuống thẻ hành lý trên vé chứ?' },
        { en: 'file a report', ipa: '/faɪl ə rɪˈpɔːrt/', vi: 'lập biên bản / khai báo sự cố', example: 'We need to file a missing baggage report right away.', exampleVi: 'Chúng ta cần lập biên bản thất lạc hành lý ngay.' },
        { en: 'hard-shell', ipa: '/ˈhɑːrd.ʃel/', vi: 'vỏ cứng (vali nhựa cứng)', example: 'It is a medium dark-blue hard-shell suitcase.', exampleVi: 'Đó là chiếc vali vỏ cứng cỡ vừa màu xanh đậm.' },
        { en: 'essential', ipa: '/ɪˈsen.ʃəl/', vi: 'đồ thiết yếu', example: 'Can I get reimbursed for essential toiletries tonight?', exampleVi: 'Tối nay tôi có được hoàn tiền mua đồ vệ sinh thiết yếu không?' },
      ],
      patterns: [
        {
          en: 'My [suitcase] did not arrive on flight [VN302]. Here is my [luggage tag].',
          vi: '[Vali] của tôi không tới cùng chuyến bay [VN302]. Đây là [thẻ hành lý] của tôi.',
        },
        {
          en: 'Once you locate it, could you [deliver it to my hotel]?',
          vi: 'Khi tìm thấy, hãng có thể [giao thẳng tới khách sạn của tôi] không?',
        },
      ],
      pronunciation: [
        {
          sound: 'luggage /ˈlʌɡ.ɪdʒ/ · baggage /ˈbæɡ.ɪdʒ/',
          ipa: '/ˈlʌɡ.ɪdʒ · ˈbæɡ.ɪdʒ/',
          tip: { vi: 'Cả hai từ đều kết thúc bằng âm /ɪdʒ/: LẮG-ij, BÁG-ij.', en: 'Both end in /-ɪdʒ/: LUG-ij and BAG-ij.' },
          example: 'luggage · baggage claim · suitcase',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Excuse me, everyone else left baggage claim, and my suitcase never came out.' },
        { speaker: 'B', text: 'I am sorry to hear that. May I see your boarding pass and luggage tag?' },
        { speaker: 'A', text: 'Sure, here they are. It is a medium navy-blue hard-shell suitcase with a red ribbon.' },
        { speaker: 'B', text: 'Let us file a report right now. Where are you staying so we can deliver it once it arrives?' },
        { speaker: 'A', text: 'I am at the Harbour Hotel. Also, does the airline cover essential toiletries tonight?' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm bài quiz.', en: 'Listen to the dialogue and complete the quiz.' },
        { vi: 'Tập mô tả chiếc vali của bạn bằng 2 tính từ (màu sắc, kích cỡ, chất liệu).', en: 'Practice describing your suitcase using size, color, and material.' },
      ],
      voicePromptEn: 'My suitcase did not arrive at baggage claim. It is a medium black hard-shell bag—here is my luggage tag.',
      voicePromptVi: 'Vali của tôi không tới khu nhận hành lý. Đó là vali vỏ cứng cỡ vừa màu đen—đây là thẻ hành lý của tôi.',
      nextDayTeaser: { vi: 'Ngày 3: Sự cố nhận phòng khách sạn & Tự tin đi lại ở thành phố lạ!', en: 'Day 3: Hotel check-in issues and navigating a new city!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn thông tin chính xác.', en: 'Listen and choose the correct details.' },
        items: [
          {
            id: 'w95d2-q1',
            question: { vi: 'Chiếc vali bị thất lạc trông như thế nào?', en: 'What does the missing suitcase look like?' },
            options: ['Large black soft bag', 'Medium navy-blue hard-shell suitcase with a red ribbon', 'Small yellow backpack'],
            correctIndex: 1,
            explanation: { vi: 'Vali vỏ cứng cỡ vừa màu xanh navy có buộc ruy băng đỏ.', en: 'A medium navy-blue hard-shell suitcase with a red ribbon.' },
          },
          {
            id: 'w95d2-q2',
            question: { vi: 'Hành khách yêu cầu giao vali về đâu khi tìm thấy?', en: 'Where should the airline deliver the bag?' },
            options: ['To the airport counter', 'To the Harbour Hotel', 'To their home address'],
            correctIndex: 1,
            explanation: { vi: 'Giao về khách sạn Harbour Hotel.', en: 'To the Harbour Hotel.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'hotel-issues-and-city-navigation',
      title: { vi: 'Xử lý sự cố khách sạn & Di chuyển tự túc', en: 'Hotel Mix-Ups & Getting Around' },
      subtitle: { vi: 'reservation, double-booked, switch rooms, transit pass, directions', en: 'Solve accommodation and local transport hiccups smoothly' },
      goal: {
        vi: 'Xử lý bình tĩnh khi đặt phòng bị nhầm, phòng ồn/chưa dọn và hỏi đường/vé đi lại địa phương.',
        en: 'Handle hotel reservation mix-ups and ask for local transit advice.',
      },
      intro: {
        vi: 'Đến nơi muộn mà khách sạn báo nhầm phòng hay phòng gần thang máy quá ồn? Ngày 3 giúp bạn yêu cầu đổi phòng khéo léo mà hiệu quả.',
        en: 'Arriving tired to a noisy room or booking mix-up? Day 3 helps you request a room switch politely and firmly.',
      },
      vocab: [
        { en: 'reservation', ipa: '/ˌrez.ɚˈveɪ.ʃən/', vi: 'đặt chỗ, đặt phòng trước', example: 'I have a confirmed reservation under the name Nguyen.', exampleVi: 'Tôi có đặt phòng đã xác nhận dưới tên Nguyễn.' },
        { en: 'switch rooms', ipa: '/swɪtʃ ruːmz/', vi: 'đổi phòng', example: 'Would it be possible to switch to a quieter room?', exampleVi: 'Có thể đổi giúp tôi sang một phòng yên tĩnh hơn được không?' },
        { en: 'double-booked', ipa: '/ˌdʌb.əlˈbʊkt/', vi: 'bị đặt trùng hai khách cùng một phòng', example: 'It looks like our room type was double-booked tonight.', exampleVi: 'Có vẻ loại phòng của chúng tôi tối nay bị đặt trùng rồi.' },
        { en: 'upgrade', ipa: '/ˈʌp.ɡreɪd/', vi: 'nâng hạng (phòng/ghế)', example: 'Since our room was not ready, they offered a free upgrade.', exampleVi: 'Vì phòng chưa sẵn sàng nên họ đã nâng hạng phòng miễn phí cho tôi.' },
        { en: 'day pass', ipa: '/ˈdeɪ pæs/', vi: 'vé đi lại không giới hạn trong ngày', example: 'Is it cheaper to buy a day pass for the metro?', exampleVi: 'Mua vé ngày đi tàu điện ngầm có rẻ hơn không?' },
      ],
      patterns: [
        {
          en: 'I have a [confirmed reservation], yet [the room is right by the elevator]. Would it be possible to [switch rooms]?',
          vi: 'Tôi có [đặt phòng đã xác nhận], nhưng [phòng ngay sát thang máy]. Có thể [đổi phòng] giúp tôi được không?',
        },
      ],
      pronunciation: [
        {
          sound: 'reservation /ˌrez.ɚˈveɪ.ʃən/',
          ipa: '/ˌrez.ɚˈveɪ.ʃən/',
          tip: { vi: 'Nhấn âm 3 VAY: re-zờ-VÂY-shần.', en: 'Stress VAY: rez-er-VAY-shuhn.' },
          example: 'reservation · switch rooms · upgrade',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Good evening! I have a confirmed reservation for three nights under Tran.' },
        { speaker: 'B', text: 'Welcome! Let me check... oh, I see your booking, though our standard king rooms are double-booked tonight.' },
        { speaker: 'A', text: 'Oh, I see. Is there another quiet room available?' },
        { speaker: 'B', text: 'We can offer you a complimentary upgrade to a deluxe room on the top floor!' },
        { speaker: 'A', text: 'That would be wonderful—thank you! By the way, where can I buy a transit day pass?' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời quiz.', en: 'Listen and complete the quiz.' },
        { vi: 'Nói 2 câu yêu cầu đổi phòng yên tĩnh hơn một cách lịch sự.', en: 'Practice politely asking to switch to a quieter room.' },
      ],
      voicePromptEn: 'I have a confirmed reservation, yet the room is quite noisy. Would it be possible to switch rooms?',
      voicePromptVi: 'Tôi có đặt phòng đã xác nhận, nhưng phòng khá ồn. Có thể đổi phòng giúp tôi được không?',
      nextDayTeaser: { vi: 'Ngày 4: Mẹo du lịch tự túc an toàn & Bảo hiểm du lịch!', en: 'Day 4: Smart solo travel habits & travel insurance!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w95d3-q1',
            question: { vi: 'Khách sạn gặp vấn đề gì với phòng của khách?', en: 'What happened with the guest’s room?' },
            options: ['The AC was broken', 'Standard king rooms were double-booked', 'The booking was canceled'],
            correctIndex: 1,
            explanation: { vi: 'Loại phòng Standard King bị đặt trùng tối nay.', en: 'Standard king rooms were double-booked tonight.' },
          },
          {
            id: 'w95d3-q2',
            question: { vi: 'Khách sạn giải quyết thế nào?', en: 'How did the hotel solve it?' },
            options: ['Offered a free upgrade to a deluxe room on the top floor', 'Sent the guest to another hotel', 'Charged extra'],
            correctIndex: 0,
            explanation: { vi: 'Nâng hạng miễn phí lên phòng Deluxe tầng trên cùng.', en: 'Offered a complimentary upgrade to a top-floor deluxe room.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'smart-independent-travel-tips',
      title: { vi: 'Kinh nghiệm du lịch tự túc an toàn & linh hoạt', en: 'Smart & Flexible Independent Travel' },
      subtitle: { vi: 'travel insurance, back up, flexible, offline map, blend in', en: 'Share practical travel tips and handle surprises' },
      goal: {
        vi: 'Chia sẻ kinh nghiệm du lịch tự túc: mua bảo hiểm, sao lưu giấy tờ, linh hoạt khi thời tiết xấu.',
        en: 'Share practical tips on travel insurance, document backups, and staying flexible.',
      },
      intro: {
        vi: 'Du lịch tự túc giúp bạn chủ động mọi thứ, miễn là có kế hoạch dự phòng (backup plan). Ngày 4 tổng hợp những cụm từ rất hay dùng khi bàn về mẹo đi chơi.',
        en: 'Independent travel is rewarding when you have a smart backup plan. Today covers practical travel-prep language.',
      },
      vocab: [
        { en: 'travel insurance', ipa: '/ˈtræv.əl ɪnˈʃʊr.əns/', vi: 'bảo hiểm du lịch', example: 'Never skip travel insurance—it covers medical issues and lost bags.', exampleVi: 'Đừng bao giờ bỏ qua bảo hiểm du lịch—nó bảo vệ khi ốm đau hoặc mất hành lý.' },
        { en: 'back up', ipa: '/bæk ʌp/', vi: 'sao lưu (tài liệu, ảnh)', example: 'Always back up a photo of your passport in the cloud.', exampleVi: 'Luôn sao lưu ảnh chụp hộ chiếu trên đám mây.' },
        { en: 'flexible', ipa: '/ˈflek.sə.bəl/', vi: 'linh hoạt', example: 'Keeping a flexible schedule helps when rain ruins outdoor plans.', exampleVi: 'Giữ lịch trình linh hoạt rất hữu ích khi trời mưa làm hỏng kế hoạch ngoài trời.' },
        { en: 'carry-on', ipa: '/ˈker.i.ɑːn/', vi: 'hành lý xách tay', example: 'Packing a spare outfit in your carry-on saves you if luggage is delayed.', exampleVi: 'Để sẵn một bộ đồ dự phòng trong hành lý xách tay sẽ cứu bạn nếu ký gửi bị trễ.' },
        { en: 'go with the flow', ipa: '/ɡoʊ wɪð ðə floʊ/', vi: 'tùy cơ ứng biến, thoải mái theo tình huống', example: 'When a train gets delayed, it is best to go with the flow.', exampleVi: 'Khi tàu bị trễ, tốt nhất là cứ bình tĩnh tùy cơ ứng biến.' },
      ],
      patterns: [
        {
          en: 'One smart habit for independent travel is to [keep essentials in your carry-on] in case [your bag is delayed].',
          vi: 'Một thói quen thông minh khi đi tự túc là [để đồ thiết yếu trong hành lý xách tay] phòng khi [vali bị trễ].',
        },
      ],
      pronunciation: [
        {
          sound: 'insurance /ɪnˈʃʊr.əns/',
          ipa: '/ɪnˈʃʊr.əns/',
          tip: { vi: 'Nhấn âm 2 SHUR: in-SHÚR-ầns.', en: 'Stress SHUR: in-SHUR-uhns.' },
          example: 'travel insurance · flexible · carry-on',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'You travel solo a lot—what is your top tip for avoiding airport headaches?' },
        { speaker: 'B', text: 'First, always pack one change of clothes and chargers in your carry-on.' },
        { speaker: 'A', text: 'Smart! Anything else?' },
        { speaker: 'B', text: 'Get travel insurance, back up your passport online, and stay flexible so delays do not ruin your mood.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và hoàn thành quiz.', en: 'Listen and complete the quiz.' },
        { vi: 'Nói 2 mẹo du lịch tự túc của riêng bạn.', en: 'Share 2 of your own independent travel tips aloud.' },
      ],
      voicePromptEn: 'Always pack essentials in your carry-on, get travel insurance, and stay flexible if plans change.',
      voicePromptVi: 'Luôn để đồ thiết yếu trong hành lý xách tay, mua bảo hiểm du lịch và giữ sự linh hoạt nếu kế hoạch đổi.',
      nextDayTeaser: { vi: 'Ngày 5: Nói 1–2 phút về một sự cố du lịch & cách xử lý!', en: 'Day 5: 1–2 minute talk on handling a travel hiccup!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w95d4-q1',
            question: { vi: 'Người B khuyên nên để gì trong hành lý xách tay?', en: 'What does Speaker B recommend packing in a carry-on?' },
            options: ['Souvenirs', 'One change of clothes and chargers', 'Heavy boots'],
            correctIndex: 1,
            explanation: { vi: 'Một bộ quần áo thay và dây sạc.', en: 'One change of clothes and chargers.' },
          },
          {
            id: 'w95d4-q2',
            question: { vi: 'Ngoài ra người B khuyên sao lưu giấy tờ gì?', en: 'What document should you back up online?' },
            options: ['Your passport', 'Hotel menus', 'Bus tickets'],
            correctIndex: 0,
            explanation: { vi: 'Sao lưu ảnh hộ chiếu trực tuyến.', en: 'Back up your passport online.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'week95-monologue-review',
      title: { vi: 'Tổng hợp: Xử lý sự cố & Kinh nghiệm du lịch', en: 'Review: 90-Second Travel & Airport Story' },
      subtitle: { vi: 'Sự cố → Cách làm việc với quầy → Bài học rút ra', en: 'Unscripted monologue on independent travel' },
      goal: {
        vi: 'Kể liền mạch 1–2 phút về một chuyến đi tự túc hoặc cách bạn xử lý sự cố sân bay/khách sạn.',
        en: 'Speak for 1–2 minutes about an independent trip or handling an airport/hotel issue.',
      },
      intro: {
        vi: 'Kết hợp kỹ năng kể chuyện quá khứ (Tuần 89) với từ vựng sân bay Tuần 95 để kể lại một trải nghiệm du lịch hoàn chỉnh!',
        en: 'Combine Week 89 storytelling with Week 95 travel vocabulary for a vivid travel narrative.',
      },
      vocab: [
        { en: 'smooth sailing', ipa: '/smuːð ˈseɪ.lɪŋ/', vi: 'thuận buồm xuôi gió', example: 'After we rebooked, the rest of the trip was smooth sailing.', exampleVi: 'Sau khi đặt lại được vé, phần còn lại của chuyến đi suôn sẻ hẳn.' },
      ],
      patterns: [
        {
          en: 'My flight was [delayed], so I [rebooked at the counter], and after that it was [smooth sailing].',
          vi: 'Chuyến bay bị [hoãn], nên tôi [đặt lại vé ở quầy], và sau đó mọi thứ [suôn sẻ].',
        },
      ],
      pronunciation: [
        {
          sound: 'itinerary · connecting flight · baggage claim',
          ipa: '/aɪˈtɪn.ɚ.er.i · kəˈnek.tɪŋ flaɪt · ˈbæɡ.ɪdʒ kleɪm/',
          tip: { vi: 'Đọc rõ từng cụm từ khóa du lịch.', en: 'Articulate key travel phrases clearly.' },
          example: 'itinerary · connecting flight · baggage claim',
        },
      ],
      audioLines: [
        'I love independent travel, even though airport surprises happen from time to time.',
        'Last winter, my first flight was delayed by three hours, so I missed my connecting flight.',
        'Instead of panicking, I went straight to the airline counter with my itinerary and boarding pass.',
        'The agent kindly rebooked me on the next flight and even gave me a meal voucher.',
        'Thankfully, I had packed essentials in my carry-on and backed up my passport online.',
        'After that quick detour, the rest of my vacation was completely smooth sailing!',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần.', en: 'Listen to the model twice.' },
        { vi: 'Thu âm 60–90 giây về một chuyến đi tự túc hoặc sự cố bạn từng xử lý.', en: 'Record 60–90 seconds about an independent trip or travel hiccup.' },
      ],
      voicePromptEn: 'When my flight was delayed, I rebooked at the counter and had essentials ready in my carry-on.',
      voicePromptVi: 'Khi chuyến bay bị hoãn, tôi đặt lại vé ở quầy và đã chuẩn bị sẵn đồ thiết yếu trong hành lý xách tay.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill xử lý tình huống sân bay & khách sạn!', en: 'Day 6: Speed Drill on airport & hotel issues!' },
    },
    {
      dayNumber: 6,
      slug: 'week95-speed-drill',
      title: { vi: 'Phản xạ nhanh: Sự cố sân bay & khách sạn', en: 'Speed Drill: Travel Troubleshooting' },
      subtitle: { vi: 'Giải quyết sự cố trong 4–5 giây', en: 'Clear, calm requests in 4–5 seconds' },
      goal: {
        vi: 'Phản xạ nhanh tại quầy vé, khu nhận hành lý và lễ tân khách sạn.',
        en: 'Respond swiftly at airline counters, baggage claim, and hotel desks.',
      },
      intro: {
        vi: 'Giữ bình tĩnh, nói rõ vấn đề + yêu cầu cụ thể trong 1–2 câu ngắn!',
        en: 'Stay calm and state the problem plus your exact request!',
      },
      vocab: [
        { en: 'earliest', ipa: '/ˈɝː.li.ɪst/', vi: 'sớm nhất', example: 'Please put me on the earliest flight.', exampleVi: 'Vui lòng xếp cho tôi chuyến sớm nhất.' },
      ],
      patterns: [
        {
          en: 'Could you [rebook me / file a report / switch rooms]?',
          vi: 'Bạn có thể [đặt lại vé / lập biên bản / đổi phòng] giúp tôi được không?',
        },
      ],
      pronunciation: [
        {
          sound: 'earliest · voucher · luggage tag',
          ipa: '/ˈɝː.li.ɪst · ˈvaʊ.tʃɚ · ˈlʌɡ.ɪdʒ tæɡ/',
          tip: { vi: 'Âm /ɝː/ trong "earliest" kéo dài rõ: ỚR-li-ịst.', en: 'Keep /ɝː/ clear in "earliest".' },
          example: 'earliest · voucher · luggage tag',
        },
      ],
      audioLines: [
        'I missed my connecting flight—could you rebook me on the earliest flight out?',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng thời gian.', en: 'Complete all 5 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'My suitcase did not arrive—here is my luggage tag so we can file a report.',
      voicePromptVi: 'Vali của tôi chưa tới—đây là thẻ hành lý để mình lập biên bản nhé.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai xử lý lỡ chuyến & mất hành lý tại sân bay!', en: 'Day 7: Role-play handling a missed connection & lost bag!' },
      speedDrill: [
        {
          id: 'w95-sd1',
          questionEn: 'You missed your connecting flight because of a delay. What do you say at the counter?',
          questionVi: 'Bạn lỡ chuyến nối vì chuyến đầu bị trễ. Bạn nói gì ở quầy?',
          responseSeconds: 5,
          modelAnswerEn: 'My first flight was delayed, so I missed my connecting flight. Could you rebook me?',
          hintVi: 'Dùng "delayed", "connecting flight", "rebook".',
        },
        {
          id: 'w95-sd2',
          questionEn: 'Your layover is overnight due to a delay. What do you ask?',
          questionVi: 'Bạn phải chờ quá cảnh qua đêm do trễ chuyến. Bạn hỏi gì?',
          responseSeconds: 4,
          modelAnswerEn: 'Does the airline provide a hotel or meal voucher for this layover?',
          hintVi: 'Dùng "voucher" và "layover".',
        },
        {
          id: 'w95-sd3',
          questionEn: 'Your suitcase is missing at baggage claim. What do you say?',
          questionVi: 'Vali của bạn không thấy ở băng chuyền. Bạn nói gì?',
          responseSeconds: 5,
          modelAnswerEn: 'My suitcase did not arrive at baggage claim—I need to file a report. Here is my luggage tag.',
          hintVi: 'Dùng "baggage claim", "file a report", "luggage tag".',
        },
        {
          id: 'w95-sd4',
          questionEn: 'Your hotel room is noisy by the elevator. How do you ask to change?',
          questionVi: 'Phòng khách sạn ngay sát thang máy quá ồn. Bạn xin đổi phòng thế nào?',
          responseSeconds: 5,
          modelAnswerEn: 'I have a confirmed reservation, yet my room is noisy—could we switch to a quieter room?',
          hintVi: 'Dùng "reservation" và "switch".',
        },
        {
          id: 'w95-sd5',
          questionEn: 'Give one smart packing tip for independent travelers.',
          questionVi: 'Nêu một mẹo sắp xếp hành lý thông minh cho người đi tự túc.',
          responseSeconds: 4,
          modelAnswerEn: 'Always pack essential items and a spare outfit in your carry-on.',
          hintVi: 'Dùng "essential" và "carry-on".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week95-roleplay',
      title: { vi: 'Nhập vai: Xử lý sự cố tại quầy sân bay', en: 'Role-Play: Airport Counter Troubleshooting' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng nhân viên sân bay Daniel', en: '8-turn airport counter interaction with Daniel' },
      goal: {
        vi: 'Giải quyết trọn vẹn cả hai vấn đề: đặt lại chuyến nối bị lỡ và báo thất lạc hành lý kèm giao về khách sạn.',
        en: 'Rebook a missed connection and report a missing bag with hotel delivery.',
      },
      intro: {
        vi: 'Chuyến bay đầu của bạn bị trễ 2 tiếng khiến bạn lỡ chuyến nối, lại thêm vali chưa thấy đâu. Hãy bình tĩnh làm việc với nhân viên Daniel nhé!',
        en: 'Your first flight arrived two hours late, causing a missed connection—and your bag is missing. Work calmly with airline agent Daniel.',
      },
      vocab: [
        { en: 'confirmation', ipa: '/ˌkɑːn.fɚˈmeɪ.ʃən/', vi: 'mã xác nhận / sự xác nhận', example: 'Here is my booking confirmation number.', exampleVi: 'Đây là mã xác nhận đặt vé của tôi ạ.' },
      ],
      patterns: [
        {
          en: 'Could you [rebook me on the earliest flight] and [deliver my bag to the hotel]?',
          vi: 'Bạn [đặt lại cho tôi chuyến sớm nhất] và [giao vali về khách sạn] giúp tôi được không?',
        },
      ],
      pronunciation: [
        {
          sound: 'confirmation · itinerary · connecting flight',
          ipa: '/ˌkɑːn.fɚˈmeɪ.ʃən · aɪˈtɪn.ɚ.er.i · kəˈnek.tɪŋ flaɪt/',
          tip: { vi: 'Nói rõ mã số, tên khách sạn với tốc độ vừa phải.', en: 'Slow down slightly when giving booking details.' },
          example: 'confirmation · itinerary · connecting flight',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Next in line, please! How can I help you today?' },
        { speaker: 'B', text: 'Hi! My flight was delayed, so I missed my connecting flight. Here is my boarding pass.' },
        { speaker: 'A', text: 'Let me check the next flight for you. Anything else?' },
        { speaker: 'B', text: 'Yes, my suitcase did not come out at baggage claim, so I need to file a report too.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Daniel và tự chấm điểm.', en: 'Complete the 8-turn role-play with Daniel and self-rate.' },
      ],
      voicePromptEn: 'Could you rebook me on the earliest flight and send my suitcase to my hotel once it arrives?',
      voicePromptVi: 'Bạn đặt lại giúp tôi chuyến sớm nhất và gửi vali về khách sạn khi tìm thấy được không?',
      nextDayTeaser: { vi: 'Tuần 96: Checkpoint 8 · Tổng ôn tập Tuần 87–95!', en: 'Week 96: Checkpoint 8 · Weeks 87–95 Review!' },
      rolePlay: {
        scenario: { vi: 'Làm việc với nhân viên sân bay Daniel để đặt lại chuyến nối và báo mất hành lý.', en: 'Working with airport agent Daniel to rebook a missed connection and report a missing bag.' },
        partnerName: 'Daniel',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Hello! Welcome to the transfer desk. How can I assist you?', vi: 'Xin chào! Chào mừng tới quầy nối chuyến. Tôi giúp gì được cho bạn?' },
          { speaker: 'learner', en: 'Hi! My incoming flight was delayed by two hours, so I missed my connecting flight. Here is my itinerary and boarding pass.', vi: 'Chào anh! Chuyến bay đến của tôi bị hoãn 2 tiếng nên tôi lỡ chuyến nối. Đây là lịch trình và thẻ lên máy bay của tôi.', hint: { vi: 'Dùng "delayed", "connecting flight", "itinerary", "boarding pass".', en: 'Explain the delay and hand over your documents.' } },
          { speaker: 'partner', en: 'I see that. I can rebook you on the 7:30 a.m. flight tomorrow—does that work?', vi: 'Tôi thấy rồi. Tôi có thể đặt lại cho bạn chuyến 7:30 sáng mai—có ổn không?' },
          { speaker: 'learner', en: 'Yes, please! Since it is an overnight layover, does the airline provide a hotel and meal voucher?', vi: 'Vâng được ạ! Vì phải chờ quá cảnh qua đêm, hãng có hỗ trợ phiếu khách sạn và ăn uống không ạ?', hint: { vi: 'Hỏi về "layover" và "voucher".', en: 'Ask about a hotel/meal "voucher" for the overnight "layover".' } },
          { speaker: 'partner', en: 'Absolutely, I am printing both vouchers for you now. Is there anything else?', vi: 'Chắc chắn rồi, tôi đang in cả hai phiếu cho bạn đây. Còn việc gì nữa không?' },
          { speaker: 'learner', en: 'Actually, yes—my suitcase never arrived at baggage claim, so I need to file a report. Here is my luggage tag.', vi: 'Dạ còn—vali của tôi không tới khu nhận hành lý, nên tôi cần lập biên bản. Đây là thẻ hành lý của tôi.', hint: { vi: 'Dùng "baggage claim", "file a report", "luggage tag".', en: 'Report the missing bag and show your luggage tag.' } },
          { speaker: 'partner', en: 'Got it. Can you describe the bag and tell me where to deliver it?', vi: 'Rõ rồi. Bạn mô tả chiếc vali và cho biết địa chỉ giao trả nhé?' },
          { speaker: 'learner', en: 'It is a medium black hard-shell suitcase. Please deliver it to the airport hotel listed on my voucher—luckily I have essentials in my carry-on!', vi: 'Đó là vali vỏ cứng cỡ vừa màu đen. Vui lòng giao về khách sạn sân bay trên phiếu giúp tôi—may mà tôi để sẵn đồ thiết yếu trong hành lý xách tay rồi!', hint: { vi: 'Mô tả vali + nhắc "carry-on" và "essentials".', en: 'Describe the bag, give delivery info, and mention your carry-on.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w95-c1', label: { vi: 'Đặt lại chuyến nối & hỏi quyền lợi hỗ trợ', en: 'Rebooked flight & asked for vouchers' }, description: { vi: 'Dùng chuẩn "connecting flight", "rebook", "layover", "voucher".', en: 'Handled the missed connection smoothly.' }, maxPoints: 5 },
        { id: 'w95-c2', label: { vi: 'Khai báo hành lý thất lạc đầy đủ thông tin', en: 'Complete missing-luggage report' }, description: { vi: 'Mô tả rõ vali, đưa luggage tag và địa chỉ giao trả.', en: 'Described bag clearly and arranged delivery.' }, maxPoints: 5 },
        { id: 'w95-c3', label: { vi: 'Bình tĩnh, lịch sự & phát âm rõ từ khóa', en: 'Calm, polite tone & clear keywords' }, description: { vi: 'Phát âm rõ "itinerary", "baggage", "reservation".', en: 'Clear pronunciation under travel pressure.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_96 = buildWeekLessons({
  weekNumber: 96,
  level: 'Level A2→B1',
  weekTitleVi: 'Checkpoint 8 · Ôn tập Tuần 87–95',
  weekTitleEn: 'Checkpoint 8 · Weeks 87–95 Review',
  days: [
    {
      dayNumber: 1,
      slug: 'checkpoint8-work-life-and-intro-review',
      title: { vi: 'Ôn tập 1: Cân bằng cuộc sống & Giới thiệu chuyên sâu', en: 'Review 1: Work-Life Balance & Deep Intro' },
      subtitle: { vi: 'Tuần 87–88: Ranh giới công việc, nền tảng & mục tiêu', en: 'Consolidate Weeks 87–88 fluency' },
      goal: {
        vi: 'Kết nối mượt mà phần giới thiệu bản thân chuyên sâu với cách bạn giữ cân bằng công việc.',
        en: 'Blend your in-depth introduction with how you maintain work-life balance.',
      },
      intro: {
        vi: 'Chào mừng đến với Checkpoint 8! Tuần 96 giúp bạn hệ thống lại toàn bộ Module 1 (Tuần 87–95) để tự tin nói tiếng Anh B1 trong đời sống và công việc.',
        en: 'Welcome to Checkpoint 8! This week brings together everything from Weeks 87–95 into confident B1 communication.',
      },
      vocab: [
        { en: 'well-rounded', ipa: '/ˌwelˈraʊn.dɪd/', vi: 'toàn diện, cân bằng nhiều mặt', example: 'Good boundaries help me live a more well-rounded life.', exampleVi: 'Ranh giới tốt giúp tôi sống cân bằng và toàn diện hơn.' },
        { en: 'specialize in', ipa: '/ˈspeʃ.əl.aɪz ɪn/', vi: 'chuyên sâu về', example: 'I specialize in digital operations and team training.', exampleVi: 'Tôi chuyên sâu về vận hành số và đào tạo nhóm.' },
        { en: 'at full capacity', ipa: '/æt fʊl kəˈpæs.ə.t̬i/', vi: 'đang kín tải', example: 'I am at full capacity until Friday.', exampleVi: 'Tôi đang kín tải đến thứ Sáu.' },
        { en: 'unplug', ipa: '/ʌnˈplʌɡ/', vi: 'ngắt kết nối thiết bị', example: 'Unplugging after dinner improves my sleep.', exampleVi: 'Ngắt kết nối sau bữa tối giúp giấc ngủ tốt hơn.' },
        { en: 'long-term', ipa: '/ˌlɔːŋˈtɝːm/', vi: 'dài hạn', example: 'My long-term goal is a sustainable career.', exampleVi: 'Mục tiêu dài hạn của tôi là một sự nghiệp bền vững.' },
      ],
      patterns: [
        {
          en: 'I am [based in] [city], [specialize in] [field], and to avoid [burning out], I [set boundaries].',
          vi: 'Tôi [sống làm việc tại] [thành phố], [chuyên về] [lĩnh vực], và để tránh [kiệt sức], tôi [đặt ranh giới].',
        },
      ],
      pronunciation: [
        {
          sound: 'originally · capacity · sustainable',
          ipa: '/əˈrɪdʒ.ən.əl.i · kəˈpæs.ə.t̬i · səˈsteɪ.nə.bəl/',
          tip: { vi: 'Giữ trọng âm chuẩn ở âm tiết thứ 2 cho cả ba từ.', en: 'Keep second-syllable stress crisp on all three words.' },
          example: 'originally · capacity · sustainable',
        },
      ],
      audioLines: [
        'In a nutshell, I am originally from Da Nang and currently specialize in product design.',
        'I am passionate about building useful tools, yet I also protect my work-life balance.',
        'When my week feels overwhelming, I prioritize sleep and mute notifications after seven.',
        'If someone asks for extra work at full capacity, I politely suggest a realistic deadline.',
        'In the long run, staying well-rounded keeps my creativity sharp.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu tổng hợp Tuần 87–88.', en: 'Listen to the 5 synthesis lines from Weeks 87–88.' },
        { vi: 'Thu âm 3 câu kết hợp giới thiệu bản thân + thói quen cân bằng.', en: 'Record 3 sentences combining your intro and balance habits.' },
      ],
      voicePromptEn: 'I am based in Saigon and specialize in marketing, and I unplug after seven to avoid burning out.',
      voicePromptVi: 'Tôi làm việc tại Sài Gòn, chuyên về marketing, và ngắt kết nối sau 7 giờ để tránh kiệt sức.',
      nextDayTeaser: { vi: 'Ngày 2: Ôn tập kể chuyện 3 thì quá khứ & Bộ ba used to!', en: 'Day 2: Reviewing 3 past tenses & used to / be used to / get used to!' },
    },
    {
      dayNumber: 2,
      slug: 'checkpoint8-past-tenses-and-used-to',
      title: { vi: 'Ôn tập 2: 3 thì quá khứ & Thích nghi thay đổi', en: 'Review 2: Narrative Tenses & Adapting' },
      subtitle: { vi: 'Tuần 89–90: Kể chuyện kết hợp thích nghi cái mới', en: 'Combine Weeks 89–90 grammar smoothly' },
      goal: {
        vi: 'Nghe hiểu và vận dụng trôi chảy 3 thì quá khứ cùng bộ ba used to / be used to / get used to.',
        en: 'Use all three past tenses and used to / be used to / get used to accurately.',
      },
      intro: {
        vi: 'Hôm nay chúng ta kiểm tra hai trụ cột ngữ pháp quan trọng nhất của Module 1: kể chuyện quá khứ và nói về sự thích nghi.',
        en: 'Today reinforces Module 1’s two core grammar pillars: narrative tenses and adapting to change.',
      },
      vocab: [
        { en: 'by the time', ipa: '/baɪ ðə taɪm/', vi: 'vào lúc mà', example: 'By the time I arrived, the bus had already left.', exampleVi: 'Lúc tôi tới nơi thì xe buýt đã chạy mất rồi.' },
        { en: 'turned out', ipa: '/tɝːnd aʊt/', vi: 'hóa ra là', example: 'It turned out that I had checked the wrong platform.', exampleVi: 'Hóa ra là tôi đã xem nhầm sân ga.' },
        { en: 'get used to', ipa: '/ɡet ˈjuːst tuː/', vi: 'dần quen với', example: 'It took two months to get used to living alone.', exampleVi: 'Mất hai tháng để quen dần với việc sống một mình.' },
        { en: 'second nature', ipa: '/ˌsek.ənd ˈneɪ.tʃɚ/', vi: 'thành thói quen tự nhiên', example: 'Cooking at home is second nature to me now.', exampleVi: 'Nấu ăn ở nhà giờ đã thành thói quen tự nhiên của tôi rồi.' },
        { en: 'in hindsight', ipa: '/ɪn ˈhaɪnd.saɪt/', vi: 'nghĩ lại thì', example: 'In hindsight, moving cities taught me to be adaptable.', exampleVi: 'Nghĩ lại thì việc chuyển thành phố giúp tôi linh hoạt hơn.' },
      ],
      patterns: [
        {
          en: 'I used to [V], so when I moved, I was [V-ing] when I realized I had [V3]. Now I am used to [V-ing].',
          vi: 'Trước đây tôi từng..., nên khi chuyển đi, tôi đang... thì nhận ra đã... Giờ tôi quen với việc... rồi.',
        },
      ],
      pronunciation: [
        {
          sound: 'used to · had already · relieved',
          ipa: '/ˈjuːs.tə · hæd ɔːlˈred.i · rɪˈliːvd/',
          tip: { vi: 'Đọc mượt "used to" (/ˈjuːs.tə/) và bật nhẹ âm /d/ cuối "relieved".', en: 'Keep "used to" smooth and finish "relieved" with /d/.' },
          example: 'used to · had already · relieved',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'You seem completely used to living in Hanoi now!' },
        { speaker: 'B', text: 'I am! Though back then, I used to get lost every week.' },
        { speaker: 'A', text: 'Really? Tell me about one time!' },
        { speaker: 'B', text: 'During week one, I was rushing to work when I realized I had taken the wrong bus—thankfully a kind resident helped me out!' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời quiz kiểm tra ngữ pháp.', en: 'Listen and complete the grammar-check quiz.' },
        { vi: 'Nói 2 câu dùng "used to" và "had already + V3".', en: 'Say 2 sentences using "used to" and "had already + V3".' },
      ],
      voicePromptEn: 'I was rushing to work when I realized I had taken the wrong bus, but now I am used to the routes.',
      voicePromptVi: 'Tôi đang vội đi làm thì nhận ra mình bắt nhầm xe buýt, nhưng giờ tôi quen các tuyến đường rồi.',
      nextDayTeaser: { vi: 'Ngày 3: Ôn tập Thuê nhà, Hàng xóm & Giải quyết bất đồng!', en: 'Day 3: Reviewing Renting, Neighbors & Disagreements!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w96d2-q1',
            question: { vi: 'Hồi mới chuyển tới Hà Nội, người B hay gặp chuyện gì?', en: 'What used to happen to Speaker B back in week one?' },
            options: ['Getting lost every week', 'Missing flights', 'Forgetting keys'],
            correctIndex: 0,
            explanation: { vi: 'Trước đây hay bị lạc đường mỗi tuần.', en: 'Speaker B used to get lost every week.' },
          },
          {
            id: 'w96d2-q2',
            question: { vi: 'Chuyện gì đã xảy ra trước khi người B nhận ra trên đường đi làm?', en: 'What had Speaker B done while rushing to work?' },
            options: ['Left lunch at home', 'Taken the wrong bus', 'Dropped a phone'],
            correctIndex: 1,
            explanation: { vi: 'Đã bắt nhầm chuyến xe buýt.', en: 'Speaker B had taken the wrong bus.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'checkpoint8-housing-community-conflict',
      title: { vi: 'Ôn tập 3: Thuê nhà, Hàng xóm & Bất đồng', en: 'Review 3: Housing, Neighbors & Disagreements' },
      subtitle: { vi: 'Tuần 91–93: Hợp đồng, cộng đồng & thỏa hiệp khéo', en: 'Consolidate Weeks 91–93 practical skills' },
      goal: {
        vi: 'Giải quyết tốt các tình huống đời sống quanh chỗ ở: hỏi hợp đồng, nhờ hàng xóm và xử lý bất đồng êm đẹp.',
        en: 'Navigate housing, neighborly requests, and calm disagreements smoothly.',
      },
      intro: {
        vi: 'Từ việc kiểm tra tiện ích, tiền cọc đến nhắc khéo tiếng ồn hay tìm điểm chung—đây là những kỹ năng sống thực tế nhất của Module 1.',
        en: 'From checking utilities and deposits to calming disagreements, these are the everyday life skills of Module 1.',
      },
      vocab: [
        { en: 'utilities', ipa: '/juːˈtɪl.ə.t̬iz/', vi: 'tiện ích (điện, nước, net)', example: 'Are utilities included in the lease?', exampleVi: 'Tiện ích đã bao gồm trong hợp đồng chưa?' },
        { en: 'notice period', ipa: '/ˈnoʊ.t̬ɪs ˈpɪr.i.əd/', vi: 'thời gian báo trước', example: 'The lease has a thirty-day notice period.', exampleVi: 'Hợp đồng quy định báo trước 30 ngày.' },
        { en: 'considerate', ipa: '/kənˈsɪd.ɚ.ət/', vi: 'tinh tế, biết nghĩ cho người khác', example: 'Thank you for being considerate during quiet hours.', exampleVi: 'Cảm ơn bạn đã ý tứ trong giờ yên tĩnh.' },
        { en: 'meet halfway', ipa: '/miːt ˈhæf.weɪ/', vi: 'nhường nhau một bước, thỏa hiệp', example: 'Let us meet halfway on the maintenance schedule.', exampleVi: 'Mình thỏa hiệp ở giữa về lịch bảo trì nhé.' },
        { en: 'clear the air', ipa: '/klɪr ði er/', vi: 'giải tỏa khúc mắc', example: 'A quick chat helped us clear the air.', exampleVi: 'Cuộc trò chuyện ngắn giúp tụi mình giải tỏa khúc mắc.' },
      ],
      patterns: [
        {
          en: 'I see your point about [the repair schedule]; on the other hand, [could we meet halfway on Tuesday]?',
          vi: 'Tôi hiểu ý bạn về [lịch sửa chữa]; mặt khác, [mình thống nhất vào thứ Ba được không]?',
        },
      ],
      pronunciation: [
        {
          sound: 'utilities · considerate · compromise',
          ipa: '/juːˈtɪl.ə.t̬iz · kənˈsɪd.ɚ.ət · ˈkɑːm.prə.maɪz/',
          tip: { vi: 'Nhấn đúng trọng âm từng từ khóa.', en: 'Keep stress accurate on each key term.' },
          example: 'utilities · considerate · compromise',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hey, I hate to bring this up, but the hallway bike rack is blocking our doorway.' },
        { speaker: 'B', text: 'Oh, I see your point! I assumed there was enough space, though I understand it is tight.' },
        { speaker: 'A', text: 'Could we meet halfway and move it near the stairs?' },
        { speaker: 'B', text: 'Fair enough—thanks for telling me kindly so we can clear the air!' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm bài quiz.', en: 'Listen and complete the quiz.' },
        { vi: 'Nói 2 câu nhắc khéo và đề xuất thỏa hiệp.', en: 'Practice a polite reminder and a compromise.' },
      ],
      voicePromptEn: 'I see your point, so let us meet halfway and clear the air with no hard feelings.',
      voicePromptVi: 'Mình hiểu ý bạn, nên hãy nhường nhau một bước và giải tỏa khúc mắc để không ai để bụng nhé.',
      nextDayTeaser: { vi: 'Ngày 4: Ôn tập Cột mốc cuộc đời & Sự cố sân bay!', en: 'Day 4: Reviewing Milestones & Airport Troubleshooting!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w96d3-q1',
            question: { vi: 'Vấn đề hai hàng xóm đang trao đổi là gì?', en: 'What issue are the neighbors discussing?' },
            options: ['Loud music', 'A bike rack blocking the doorway', 'A broken elevator'],
            correctIndex: 1,
            explanation: { vi: 'Giá để xe đạp ở hành lang chắn lối cửa ra vào.', en: 'A hallway bike rack blocking the doorway.' },
          },
          {
            id: 'w96d3-q2',
            question: { vi: 'Họ thống nhất phương án gì?', en: 'What compromise do they agree on?' },
            options: ['Moving the rack near the stairs', 'Throwing the rack away', 'Calling the police'],
            correctIndex: 0,
            explanation: { vi: 'Chuyển giá để xe ra gần cầu thang.', en: 'Moving the bike rack near the stairs.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'checkpoint8-milestones-and-travel',
      title: { vi: 'Ôn tập 4: Cột mốc gia đình & Du lịch tự túc', en: 'Review 4: Milestones & Independent Travel' },
      subtitle: { vi: 'Tuần 94–95: Chúc mừng, truyền thống & xử lý sự cố sân bay', en: 'Consolidate Weeks 94–95 fluency' },
      goal: {
        vi: 'Chuyển đổi linh hoạt giữa ngữ cảnh vui vẻ (chúc mừng cột mốc) và ngữ cảnh xử lý sự cố (sân bay/khách sạn).',
        en: 'Switch smoothly between celebratory conversations and calm travel troubleshooting.',
      },
      intro: {
        vi: 'Chặng cuối phần ôn tập kết nối Tuần 94 và 95—từ việc nâng ly chúc mừng đến xoay xở khi lỡ chuyến bay trên đường đi dự tiệc!',
        en: 'Today connects Weeks 94 and 95—handling a flight delay on your way to a family celebration!',
      },
      vocab: [
        { en: 'milestone', ipa: '/ˈmaɪl.stoʊn/', vi: 'cột mốc', example: 'Graduating was a huge milestone.', exampleVi: 'Tốt nghiệp là một cột mốc lớn.' },
        { en: 'well-deserved', ipa: '/ˌwel.dɪˈzɝːvd/', vi: 'hoàn toàn xứng đáng', example: 'Your promotion is so well-deserved!', exampleVi: 'Việc thăng chức của bạn hoàn toàn xứng đáng!' },
        { en: 'connecting flight', ipa: '/kəˈnek.tɪŋ flaɪt/', vi: 'chuyến bay nối', example: 'I missed my connecting flight.', exampleVi: 'Tôi bị lỡ chuyến bay nối.' },
        { en: 'rebook', ipa: '/ˌriːˈbʊk/', vi: 'đặt lại vé', example: 'Could you rebook me on the earliest flight?', exampleVi: 'Bạn đặt lại giúp tôi chuyến sớm nhất được không?' },
        { en: 'baggage claim', ipa: '/ˈbæɡ.ɪdʒ kleɪm/', vi: 'khu nhận hành lý', example: 'My bag did not arrive at baggage claim.', exampleVi: 'Túi của tôi không tới khu nhận hành lý.' },
      ],
      patterns: [
        {
          en: 'I am flying out for [a family anniversary], yet I missed my [connecting flight]—could you [rebook me]?',
          vi: 'Tôi đang bay đi dự [lễ kỷ niệm gia đình], nhưng lại lỡ [chuyến nối]—bạn [đặt lại vé] giúp tôi được không?',
        },
      ],
      pronunciation: [
        {
          sound: 'anniversary · itinerary · thrilled',
          ipa: '/ˌæn.əˈvɝː.sɚ.i · aɪˈtɪn.ɚ.er.i · θrɪld/',
          tip: { vi: 'Nhấn đúng âm 3 của "anniversary" và âm 2 của "itinerary".', en: 'Stress VER in "anniversary" and TIN in "itinerary".' },
          example: 'anniversary · itinerary · thrilled',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Excuse me, I am flying to my sister’s wedding, and my delayed flight caused me to miss my connection!' },
        { speaker: 'B', text: 'Let us get you there! I can rebook you on the next flight leaving in ninety minutes.' },
        { speaker: 'A', text: 'What a relief—thank you so much! I wouldn’t miss this milestone for the world.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm bài quiz.', en: 'Listen and complete the quiz.' },
        { vi: 'Nói 2 câu vừa giải thích lý do quan trọng vừa yêu cầu đặt lại vé.', en: 'Practice explaining your trip’s importance and asking to rebook.' },
      ],
      voicePromptEn: 'I am traveling for a family milestone and missed my connecting flight—could you rebook me on the next one?',
      voicePromptVi: 'Tôi đang đi dự cột mốc gia đình nhưng lỡ chuyến nối—bạn đặt lại giúp tôi chuyến tiếp theo được không?',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói tổng kết Checkpoint 8 (2 phút tự do)!', en: 'Day 5: Checkpoint 8 2-minute synthesis monologue!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w96d4-q1',
            question: { vi: 'Hành khách đang bay đi dự sự kiện gì?', en: 'What event is the traveler flying to?' },
            options: ['A job interview', 'Their sister’s wedding', 'A housewarming'],
            correctIndex: 1,
            explanation: { vi: 'Đám cưới của chị/em gái.', en: 'Their sister’s wedding.' },
          },
          {
            id: 'w96d4-q2',
            question: { vi: 'Chuyến bay mới sẽ cất cánh sau bao lâu?', en: 'When does the rebooked flight leave?' },
            options: ['In ninety minutes', 'Tomorrow night', 'In five hours'],
            correctIndex: 0,
            explanation: { vi: 'Cất cánh sau 90 phút nữa.', en: 'Leaving in ninety minutes.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'checkpoint8-monologue-review',
      title: { vi: 'Tổng kết Checkpoint 8: Nói 2 phút chuẩn B1', en: 'Checkpoint 8: 2-Minute B1 Synthesis Talk' },
      subtitle: { vi: 'Giới thiệu → Thích nghi → Câu chuyện → Mục tiêu', en: 'Full unscripted B1 personal reflection' },
      goal: {
        vi: 'Nói liên tục 90–120 giây kết nối nền tảng cá nhân, khả năng thích nghi, một kỷ niệm thực tế và định hướng sắp tới.',
        en: 'Speak continuously for 90–120 seconds weaving background, adaptation, a real story, and goals.',
      },
      intro: {
        vi: 'Đây là bài nói tổng kết Module 1! Hãy xem đây như phần trả lời phỏng vấn hoặc trò chuyện sâu với một người bạn quốc tế.',
        en: 'This is your Module 1 capstone talk! Imagine answering an international friend or interviewer who truly wants to know your story.',
      },
      vocab: [
        { en: 'looking ahead', ipa: '/ˈlʊk.ɪŋ əˈhed/', vi: 'hướng về phía trước', example: 'Looking ahead, I feel ready for bigger challenges.', exampleVi: 'Hướng về phía trước, tôi thấy sẵn sàng cho những thử thách lớn hơn.' },
      ],
      patterns: [
        {
          en: 'I am originally from..., I got used to..., one memorable moment was when..., and looking ahead, I aim to...',
          vi: 'Tôi quê gốc ở..., tôi đã quen dần với..., một khoảnh khắc đáng nhớ là khi..., và hướng tới tương lai, tôi đặt mục tiêu...',
        },
      ],
      pronunciation: [
        {
          sound: 'originally · adaptable · sustainable · looking ahead',
          ipa: '/əˈrɪdʒ.ən.əl.i · əˈdæp.tə.bəl · səˈsteɪ.nə.bəl · ˈlʊk.ɪŋ əˈhed/',
          tip: { vi: 'Giữ nhịp thở đều, ngắt câu rõ ràng giữa các phần.', en: 'Breathe steadily and pause cleanly between sections.' },
          example: 'originally · adaptable · sustainable · looking ahead',
        },
      ],
      audioLines: [
        'Hi! I am Linh, originally from Hue, and currently based in Ho Chi Minh City.',
        'I have a background in design and specialize in creating simple, user-friendly apps.',
        'Moving to a big city was a major milestone, and it took time to get used to the fast pace and rent a place on my own.',
        'Along the way, I learned to set clear boundaries so I do not burn out—I unplug after seven and prioritize sleep.',
        'One memorable lesson happened when I missed a connecting flight last year; staying calm helped me rebook smoothly.',
        'Looking ahead, I aim to stay adaptable, build a close-knit community, and keep growing sustainably.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần để nắm mạch liên kết 4 phần.', en: 'Listen twice to hear how all four parts connect.' },
        { vi: 'Thu âm bài nói 90–120 giây không nhìn chữ của chính bạn.', en: 'Record your own 90–120 second unscripted capstone talk.' },
      ],
      voicePromptEn: 'I am based in Saigon, I got used to a fast pace by setting clear boundaries, and looking ahead I aim to keep growing.',
      voicePromptVi: 'Tôi sống ở Sài Gòn, đã quen nhịp sống nhanh nhờ đặt ranh giới rõ ràng, và hướng tới tương lai tôi đặt mục tiêu tiếp tục phát triển.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill tổng hợp toàn bộ Tuần 87–95!', en: 'Day 6: Comprehensive Speed Drill for Weeks 87–95!' },
    },
    {
      dayNumber: 6,
      slug: 'checkpoint8-speed-drill',
      title: { vi: 'Phản xạ nhanh: Tổng hợp Module 1', en: 'Speed Drill: Checkpoint 8 Mix' },
      subtitle: { vi: '5 tình huống đa chủ đề trong 4–5 giây', en: '5 mixed-topic B1 prompts in 4–5 seconds' },
      goal: {
        vi: 'Chuyển mạch tức thì giữa các chủ đề: công việc, quá khứ, thích nghi, bất đồng và sân bay.',
        en: 'Switch effortlessly across work-life balance, past tenses, adaptation, conflict, and travel.',
      },
      intro: {
        vi: 'Thử thách tổng hợp! Mỗi câu hỏi đến từ một tuần khác nhau trong Module 1.',
        en: 'Mixed challenge! Each question comes from a different week in Module 1.',
      },
      vocab: [
        { en: 'stay grounded', ipa: '/steɪ ˈɡraʊn.dɪd/', vi: 'giữ vững tâm lý, bình tĩnh thực tế', example: 'Clear routines help me stay grounded.', exampleVi: 'Thói quen rõ ràng giúp tôi giữ tâm lý vững vàng.' },
      ],
      patterns: [
        {
          en: 'Use the exact B1 cue for each situation without hesitating.',
          vi: 'Bật ngay cấu trúc B1 tương ứng cho từng tình huống không ngập ngừng.',
        },
      ],
      pronunciation: [
        {
          sound: 'boundaries · used to · compromise · rebook',
          ipa: '/ˈbaʊn.dɚ.iz · ˈjuːs.tə · ˈkɑːm.prə.maɪz · ˌriːˈbʊk/',
          tip: { vi: 'Phát âm dứt khoát từ khóa chính ở mỗi câu.', en: 'Hit the key content words crisply.' },
          example: 'boundaries · used to · compromise · rebook',
        },
      ],
      audioLines: [
        'From setting boundaries to rebooking flights, you now have real-world B1 English ready!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành cả 5 câu Speed Drill đa chủ đề.', en: 'Complete all 5 mixed-topic Speed Drill prompts.' },
      ],
      voicePromptEn: 'I set clear boundaries, stay adaptable to change, and handle travel surprises calmly.',
      voicePromptVi: 'Tôi đặt ranh giới rõ ràng, giữ sự linh hoạt trước thay đổi và bình tĩnh xử lý sự cố du lịch.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai tổng hợp Checkpoint 8!', en: 'Day 7: Checkpoint 8 comprehensive role-play!' },
      speedDrill: [
        {
          id: 'w96-sd1',
          questionEn: 'How do you politely decline extra work when you are at full capacity?',
          questionVi: 'Bạn từ chối khéo thêm việc lúc đang kín tải thế nào?',
          responseSeconds: 5,
          modelAnswerEn: 'I would love to help, but I am at full capacity until Thursday—could we push back the deadline?',
          hintVi: 'Tuần 87: "at full capacity" + "push back".',
        },
        {
          id: 'w96-sd2',
          questionEn: 'Why were you relieved when you finally got to the station?',
          questionVi: 'Tại sao bạn thấy nhẹ nhõm khi tới được nhà ga?',
          responseSeconds: 5,
          modelAnswerEn: 'Because I thought I had missed the train, yet it turned out it had been delayed!',
          hintVi: 'Tuần 89: dùng "had + V3" và "turned out".',
        },
        {
          id: 'w96-sd3',
          questionEn: 'Compare a habit you used to have with what you are used to now.',
          questionVi: 'So sánh một thói quen từng có với điều bạn đã quen hiện nay.',
          responseSeconds: 5,
          modelAnswerEn: 'I used to stay up past midnight, but now I am used to waking up early.',
          hintVi: 'Tuần 90: "used to + V" vs "be used to + V-ing".',
        },
        {
          id: 'w96-sd4',
          questionEn: 'How do you resolve a disagreement with a neighbor or coworker calmly?',
          questionVi: 'Bạn giải quyết bất đồng với hàng xóm hoặc đồng nghiệp nhẹ nhàng thế nào?',
          responseSeconds: 5,
          modelAnswerEn: 'I see their point first, share my perspective, and suggest meeting halfway.',
          hintVi: 'Tuần 93: "see your point", "perspective", "meet halfway".',
        },
        {
          id: 'w96-sd5',
          questionEn: 'What do you say at the airport if your bag is missing?',
          questionVi: 'Bạn nói gì ở sân bay nếu hành lý bị thất lạc?',
          responseSeconds: 5,
          modelAnswerEn: 'My suitcase did not arrive at baggage claim—I need to file a report with my luggage tag.',
          hintVi: 'Tuần 95: "baggage claim", "file a report", "luggage tag".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'checkpoint8-roleplay',
      title: { vi: 'Nhập vai Tổng kết: Trò chuyện cùng cố vấn Emma', en: 'Checkpoint 8 Role-Play: Life & Travel Catch-Up' },
      subtitle: { vi: 'Hội thoại 8 lượt tổng hợp toàn bộ Module 1', en: '8-turn capstone conversation with Emma' },
      goal: {
        vi: 'Vận dụng tổng hợp kỹ năng giới thiệu, thích nghi, kể chuyện, giữ ranh giới và xử lý sự cố trong một cuộc hội thoại tự nhiên.',
        en: 'Demonstrate B1 fluency across background, adaptation, storytelling, boundaries, and travel.',
      },
      intro: {
        vi: 'Chúc mừng bạn đã đi hết chặng đầu tiên của Level A2→B1! Trong buổi trò chuyện tổng kết với Emma, hãy tự tin dùng những cấu trúc bạn đã làm chủ từ Tuần 87–95 nhé.',
        en: 'Congratulations on completing Module 1 of Level A2→B1! Have a natural, confident capstone conversation with Emma.',
      },
      vocab: [
        { en: 'come a long way', ipa: '/kʌm ə lɔːŋ weɪ/', vi: 'đã tiến bộ một chặng đường dài', example: 'You have come a long way since last year!', exampleVi: 'Bạn đã tiến bộ một chặng đường dài từ năm ngoái tới giờ!' },
      ],
      patterns: [
        {
          en: 'I have [come a long way]—I am used to [V-ing], I [set boundaries], and I can handle [surprises] calmly.',
          vi: 'Tôi đã [đi được một chặng đường dài]—tôi đã quen với..., tôi [đặt ranh giới] và xử lý [tình huống bất ngờ] rất bình tĩnh.',
        },
      ],
      pronunciation: [
        {
          sound: 'come a long way · milestone · perspective',
          ipa: '/kʌm ə lɔːŋ weɪ · ˈmaɪl.stoʊn · pɚˈspek.tɪv/',
          tip: { vi: 'Nói với nhịp độ tự tin, tự nhiên như người dùng B1 thực thụ.', en: 'Speak with steady, confident B1 pacing.' },
          example: 'come a long way · milestone · perspective',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'You have come a long way this year! How is life in the new apartment?' },
        { speaker: 'B', text: 'Thank you! I am finally used to the commute, and my neighbors are super welcoming.' },
        { speaker: 'A', text: 'And how was your recent trip despite the airport delay?' },
        { speaker: 'B', text: 'Thankfully I stayed calm, rebooked my connection, and made it right in time for the celebration!' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai tổng kết với Emma và tự chấm điểm.', en: 'Complete the 8-turn Checkpoint 8 role-play with Emma and self-rate.' },
      ],
      voicePromptEn: 'I have come a long way—I am used to my new routine, set healthy boundaries, and handle surprises calmly.',
      voicePromptVi: 'Tôi đã tiến bộ rất nhiều—tôi quen với lịch sinh hoạt mới, đặt ranh giới lành mạnh và bình tĩnh xử lý bất ngờ.',
      nextDayTeaser: { vi: 'Sẵn sàng bước sang Module 2 (Tuần 97): Giao tiếp công việc & Thảo luận sâu hơn!', en: 'Ready for Module 2 (Week 97): Deeper workplace & everyday fluency!' },
      rolePlay: {
        scenario: { vi: 'Buổi trò chuyện tổng kết chặng A2→B1 cùng Emma về công việc, chỗ ở, thích nghi và chuyến đi vừa qua.', en: 'Capstone catch-up with Emma covering work-life balance, housing, adaptation, and travel.' },
        partnerName: 'Emma',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Hey! It feels like you have come a long way over the past few months. How is work-life balance going?', vi: 'Chào bạn! Cảm giác vài tháng qua bạn đã tiến bộ rất nhiều. Việc cân bằng công việc và cuộc sống dạo này sao rồi?' },
          { speaker: 'learner', en: 'Much better, Emma! I set clear boundaries after seven and unplug before bed so I do not burn out.', vi: 'Tốt hơn nhiều rồi Emma! Mình đặt ranh giới rõ ràng sau 7 giờ tối và ngắt kết nối trước khi ngủ để không bị kiệt sức.', hint: { vi: 'Tuần 87: dùng "set boundaries", "unplug", "burn out".', en: 'Use Week 87 balance phrases.' } },
          { speaker: 'partner', en: 'Smart! And how are you settling into the new apartment and neighborhood?', vi: 'Thông minh đấy! Thế bạn ổn định ở căn hộ mới và khu phố mới thế nào rồi?' },
          { speaker: 'learner', en: 'I am getting used to the commute now! The lease has fair utilities, and my neighbors are welcoming—we even had a small disagreement about hallway space, met halfway, and cleared the air.', vi: 'Giờ mình đang dần quen với việc đi lại rồi! Hợp đồng có tiền tiện ích hợp lý, hàng xóm cũng thân thiện—bọn mình từng hơi bất đồng về chỗ hành lang, rồi thỏa hiệp ở giữa và giải tỏa hết rồi.', hint: { vi: 'Tuần 90–93: kết hợp "getting used to", "utilities", "meet halfway", "clear the air".', en: 'Blend adaptation, housing, and calm resolution.' } },
          { speaker: 'partner', en: 'That is real maturity! Didn’t you also fly home for a big family milestone recently?', vi: 'Trưởng thành thật sự! Gần đây bạn cũng bay về dự một cột mốc gia đình lớn đúng không?' },
          { speaker: 'learner', en: 'Yes, my parents’ anniversary! Funny story—I was rushing through the airport when I realized my first flight was delayed, so I missed my connecting flight.', vi: 'Đúng rồi, lễ kỷ niệm của bố mẹ mình! Chuyện hài lắm—lúc đang vội ở sân bay thì mình nhận ra chuyến đầu bị hoãn, thế là lỡ luôn chuyến nối.', hint: { vi: 'Tuần 89 + 94 + 95: dùng 3 thì quá khứ và từ vựng sân bay.', en: 'Combine narrative tenses with milestone & flight terms.' } },
          { speaker: 'partner', en: 'No way! How did you handle it in time for the celebration?', vi: 'Thật á! Bạn xoay xở thế nào để kịp dự tiệc?' },
          { speaker: 'learner', en: 'Thankfully I stayed calm, asked the agent to rebook me on the earliest flight, and arrived right in time to raise a glass with everyone!', vi: 'May quá mình giữ bình tĩnh, nhờ nhân viên đặt lại chuyến sớm nhất, và tới kịp lúc để nâng ly chúc mừng cùng cả nhà!', hint: { vi: 'Dùng "Thankfully", "rebook", "raise a glass".', en: 'Close with "rebook" and "raise a glass".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w96-c1', label: { vi: 'Kết hợp nhuần nhuyễn từ vựng Tuần 87–95', en: 'Integrated Weeks 87–95 vocabulary' }, description: { vi: 'Dùng tự nhiên các cụm về ranh giới, thích nghi, nhà ở, bất đồng và du lịch.', en: 'Naturally used terms across all Module 1 themes.' }, maxPoints: 5 },
        { id: 'w96-c2', label: { vi: 'Vận dụng chuẩn ngữ pháp B1 (3 thì quá khứ & used to)', en: 'Accurate B1 grammar control' }, description: { vi: 'Kể chuyện quá khứ mạch lạc và dùng đúng "getting used to".', en: 'Smooth past narrative and adaptation structures.' }, maxPoints: 5 },
        { id: 'w96-c3', label: { vi: 'Tốc độ, nối âm & sự tự tin cấp độ B1', en: 'B1 fluency, linking & confidence' }, description: { vi: 'Trả lời liền mạch, biểu cảm tự nhiên.', en: 'Cohesive, expressive delivery.' }, maxPoints: 5 },
      ],
    },
  ],
});

export const WEEKS_92_TO_96: LessonDay[] = [
  ...WEEK_92,
  ...WEEK_93,
  ...WEEK_94,
  ...WEEK_95,
  ...WEEK_96,
];
