import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_142 = buildWeekLessons({
  weekNumber: 142,
  level: 'Level A2→B1',
  weekTitleVi: 'Thể thao, Hoạt động ngoài trời & Sở thích sâu',
  weekTitleEn: 'Sports, Outdoors & Deep Hobbies',
  days: [
    {
      dayNumber: 1,
      slug: 'deep-hobbies-and-flow-state',
      title: { vi: 'Sở thích sâu & Trạng thái Tập trung (Flow)', en: 'Deep Hobbies & Getting Into Flow' },
      subtitle: { vi: 'passionate about, flow state, hands-on, decompress, creative outlet', en: 'Explain why deep hobbies beat passive scrolling' },
      goal: {
        vi: 'Phân biệt sở thích thụ động với sở thích có chiều sâu và diễn đạt cảm giác tập trung say mê ("flow state").',
        en: 'Contrast passive screen time with deep hobbies and describe being in a flow state.',
      },
      intro: {
        vi: 'Tuần 142 giúp bạn nâng cấp cách nói về sở thích từ mức cơ bản ("I like playing badminton") lên trình độ B1: mô tả đam mê, hoạt động ngoài trời và lợi ích tinh thần của sở thích sâu.',
        en: 'Week 142 upgrades how you talk about hobbies from basic likes to B1 depth—discussing outdoor adventures, skill-building, and the mental benefits of flow.',
      },
      vocab: [
        { en: 'creative outlet', ipa: '/kriˈeɪ.tɪv ˈaʊt.let/', vi: 'kênh giải tỏa sáng tạo', example: 'Woodworking has become my favorite creative outlet on weekends.', exampleVi: 'Làm mộc đã trở thành kênh giải tỏa sáng tạo yêu thích của tôi vào cuối tuần.' },
        { en: 'flow state', ipa: '/floʊ steɪt/', vi: 'trạng thái dòng chảy (tập trung say mê quên thời gian)', example: 'Painting puts me in a flow state where I lose track of time.', exampleVi: 'Vẽ tranh đưa tôi vào trạng thái tập trung say mê quên cả thời gian.' },
        { en: 'hands-on', ipa: '/ˌhændzˈɑːn/', vi: 'thực hành trực tiếp bằng tay', example: 'After staring at screens all week, I crave a hands-on hobby.', exampleVi: 'Sau cả tuần nhìn màn hình, tôi thèm một sở thích làm bằng tay.' },
        { en: 'lose track of time', ipa: '/luːz træk ʌv taɪm/', vi: 'quên mất thời gian', example: 'I completely lost track of time while fixing up my bike.', exampleVi: 'Tôi quên bẵng thời gian khi đang sửa chiếc xe đạp.' },
      ],
      patterns: [
        {
          en: 'After working on a screen all day, [pottery / gardening] gives me a great hands-on creative outlet.',
          vi: 'Sau cả ngày làm việc trên màn hình, [làm gốm / làm vườn] cho tôi một kênh sáng tạo trực tiếp tuyệt vời.',
        },
        {
          en: 'What I love most about [photography] is that it puts me in a flow state.',
          vi: 'Điều tôi thích nhất ở [nhiếp ảnh] là nó đưa tôi vào trạng thái tập trung say mê.',
        },
      ],
      pronunciation: [
        {
          sound: 'creative outlet /kriˈeɪ.tɪv ˈaʊt.let/',
          ipa: '/kriˈeɪ.tɪv ˈaʊt.let/',
          tip: { vi: 'Nhấn âm 2 AY ở "creative": kri-ÂY-tìv, và âm đầu ở "outlet": AO-lệt.', en: 'Stress AY in "creative" and OUT in "outlet".' },
          example: 'creative outlet · flow state · hands-on',
        },
      ],
      audioLines: [
        'For a long time, my only "hobby" after work was scrolling through short videos.',
        'Eventually, I realized passive scrolling left me more tired than before.',
        'So I picked up pottery as a hands-on creative outlet on Saturday mornings.',
        'Shaping clay puts me right into a flow state where I lose track of time.',
        'Having a deep hobby outside of work genuinely recharges my brain.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu và chú ý các cụm "creative outlet" và "flow state".', en: 'Listen to the 5 lines, noting "creative outlet" and "flow state".' },
        { vi: 'Thu âm 2–3 câu về một sở thích khiến bạn tập trung quên thời gian.', en: 'Record 2–3 sentences about a hobby where you lose track of time.' },
      ],
      voicePromptEn: 'After staring at screens all week, cooking gives me a hands-on creative outlet where I lose track of time.',
      voicePromptVi: 'Sau cả tuần nhìn màn hình, nấu ăn cho tôi một kênh sáng tạo trực tiếp khiến tôi quên cả thời gian.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe hội thoại lập kế hoạch đi bộ đường dài (Hiking) & dã ngoại!', en: 'Day 2: Listening to planning an outdoor hiking trip!' },
    },
    {
      dayNumber: 2,
      slug: 'outdoor-adventures-and-trail-talk',
      title: { vi: 'Hoạt động Ngoài trời: Leo núi, Cắm trại & Thời tiết', en: 'Outdoor Adventures & Trail Preparation' },
      subtitle: { vi: 'trail, stamina, gear, scenic, weather forecast', en: 'Plan outdoor trips and discuss trail conditions' },
      goal: {
        vi: 'Nghe hiểu cuộc trao đổi chuẩn bị đồ dùng, thể lực và xem thời tiết trước chuyến đi ngoài trời.',
        en: 'Understand conversations about planning hikes, checking gear, and preparing for weather.',
      },
      intro: {
        vi: 'Đi leo núi hay cắm trại đòi hỏi chuẩn bị kỹ về cung đường ("trail"), trang bị ("gear") và sức bền ("stamina"). Ngày 2 trang bị bộ từ vựng ngoài trời chuẩn B1.',
        en: 'Hiking and camping require planning trails, gear, and stamina. Day 2 equips you with natural outdoor vocabulary.',
      },
      vocab: [
        { en: 'scenic', ipa: '/ˈsiː.nɪk/', vi: 'có cảnh đẹp, ngoạn mục', example: 'We took the longer, more scenic route along the ridge.', exampleVi: 'Chúng tôi đi tuyến đường dài hơn nhưng cảnh đẹp hơn dọc sườn núi.' },
        { en: 'gear', ipa: '/ɡɪr/', vi: 'trang bị, đồ nghề chuyên dụng', example: 'Make sure you pack lightweight rain gear just in case.', exampleVi: 'Nhớ mang theo áo mưa gọn nhẹ phòng trường hợp cần dùng.' },
        { en: 'steep', ipa: '/stiːp/', vi: 'dốc đứng', example: 'The final kilometer to the summit is pretty steep.', exampleVi: 'Kilômét cuối lên đỉnh khá dốc.' },
        { en: 'soak in', ipa: '/soʊk ɪn/', vi: 'tận hưởng trọn vẹn (cảnh đẹp/không khí)', example: 'We stopped at the peak to soak in the fresh mountain air.', exampleVi: 'Chúng tôi dừng trên đỉnh để tận hưởng không khí núi rừng trong lành.' },
      ],
      patterns: [
        {
          en: 'The trail starts out flat, though the last section gets pretty steep, so pace yourself.',
          vi: 'Đoạn đầu đường mòn khá bằng, nhưng đoạn cuối hơi dốc, nên hãy giữ sức nhé.',
        },
      ],
      pronunciation: [
        {
          sound: 'scenic /ˈsiː.nɪk/',
          ipa: '/ˈsiː.nɪk/',
          tip: { vi: 'Chữ "c" câm sau "s": SI-nịk, kéo dài âm /iː/.', en: 'The "c" is silent: SEE-nik.' },
          example: 'scenic · steep · gear · soak in',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Are you still up for the sunrise hike this Saturday?' },
        { speaker: 'B', text: 'Definitely! How tough is the trail? I am still building up my stamina.' },
        { speaker: 'A', text: 'It is moderate—mostly shaded forest, though the last twenty minutes are steep.' },
        { speaker: 'B', text: 'Good to know. What gear should I bring besides sturdy shoes and water?' },
        { speaker: 'A', text: 'Bring a light windbreaker. The view at the top is super scenic—worth every step!' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm bài quiz.', en: 'Listen and complete the comprehension quiz.' },
        { vi: 'Thu âm 2 câu mô tả một chuyến đi ngoài trời bạn thích.', en: 'Record 2 sentences describing an outdoor trip you enjoy.' },
      ],
      voicePromptEn: 'The last section of the trail is pretty steep, so pack good gear and pace yourself to soak in the scenic view.',
      voicePromptVi: 'Đoạn cuối đường mòn khá dốc, nên hãy mang đồ chuẩn và giữ sức để tận hưởng cảnh đẹp trên đỉnh.',
      nextDayTeaser: { vi: 'Ngày 3: Nghe cách nói về thể thao đồng đội & rèn luyện sức bền!', en: 'Day 3: Listening to team sports & endurance training!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w142d2-q1',
            question: { vi: 'Đặc điểm của cung đường leo núi là gì?', en: 'What is the trail like?' },
            options: ['Completely flat all the way', 'Moderate, with a steep final 20 minutes', 'Closed due to rain'],
            correctIndex: 1,
            explanation: { vi: 'Đường mức vừa phải, 20 phút cuối hơi dốc.', en: 'Moderate overall, with a steep final 20 minutes.' },
          },
          {
            id: 'w142d2-q2',
            question: { vi: 'Người A khuyên mang thêm món đồ gì ngoài giày và nước?', en: 'What extra gear does Speaker A suggest bringing?' },
            options: ['A heavy sleeping bag', 'A light windbreaker', 'Trekking poles only'],
            correctIndex: 1,
            explanation: { vi: 'Mang thêm áo gió nhẹ ("a light windbreaker").', en: 'A light windbreaker.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'team-sports-and-endurance',
      title: { vi: 'Thể thao Đồng đội & Rèn luyện Sức bền', en: 'Team Sports & Building Endurance' },
      subtitle: { vi: 'endurance, sportsmanship, warm up, injury prevention, personal best', en: 'Discuss training progress and playing fairly' },
      goal: {
        vi: 'Nghe hiểu cách trao đổi về tiến độ tập luyện, phòng tránh chấn thương và tinh thần đồng đội.',
        en: 'Understand conversations about training goals, injury prevention, and sportsmanship.',
      },
      intro: {
        vi: 'Dù bạn chơi cầu lông, bóng đá hay chạy marathon, biết cách nói về khởi động ("warm up"), kỷ lục cá nhân ("personal best") và phòng chấn thương rất hữu ích.',
        en: 'Whether you play badminton, soccer, or run, talking about warming up, personal bests, and injury prevention makes sports chats natural.',
      },
      vocab: [
        { en: 'endurance', ipa: '/ɪnˈdʊr.əns/', vi: 'sức bền, độ dẻo dai', example: 'Swimming twice a week really improved my endurance.', exampleVi: 'Bơi hai lần một tuần giúp cải thiện sức bền của tôi rất nhiều.' },
        { en: 'personal best', ipa: '/ˈpɝː.sən.əl best/', vi: 'kỷ lục cá nhân', example: 'I hit a personal best in my 5K run this morning!', exampleVi: 'Sáng nay tôi đạt kỷ lục cá nhân ở cự ly chạy 5km!' },
        { en: 'pull a muscle', ipa: '/pʊl ə ˈmʌs.əl/', vi: 'bị căng/rách cơ nhẹ', example: 'Always warm up properly so you do not pull a muscle.', exampleVi: 'Luôn khởi động kỹ để không bị căng cơ.' },
      ],
      patterns: [
        {
          en: 'I am not aiming to win any trophies; I just want to [beat my personal best] and stay injury-free.',
          vi: 'Tôi không đặt mục tiêu giành cúp; tôi chỉ muốn [vượt kỷ lục cá nhân] và không bị chấn thương.',
        },
      ],
      pronunciation: [
        {
          sound: 'endurance /ɪnˈdʊr.əns/',
          ipa: '/ɪnˈdʊr.əns/',
          tip: { vi: 'Nhấn âm 2 DUR: in-DU-rầns.', en: 'Stress DUR: in-DOOR-uhns.' },
          example: 'endurance · personal best · warm up',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Congrats on finishing the ten-kilometer race! How did it feel?' },
        { speaker: 'B', text: 'Exhausting, but amazing—I actually beat my personal best by three minutes.' },
        { speaker: 'A', text: 'Nice! What helped your endurance the most?' },
        { speaker: 'B', text: 'Slow, steady runs on weekdays and never skipping my warm-up so I would not pull a muscle.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm quiz.', en: 'Listen and complete the quiz.' },
        { vi: 'Thu âm 2 câu về một môn thể thao bạn chơi hoặc muốn thử.', en: 'Record 2 sentences about a sport you play or want to try.' },
      ],
      voicePromptEn: 'I always warm up properly so I do not pull a muscle, and my goal this year is to beat my personal best.',
      voicePromptVi: 'Tôi luôn khởi động kỹ để không bị căng cơ, và mục tiêu năm nay là vượt kỷ lục cá nhân.',
      nextDayTeaser: { vi: 'Ngày 4: Nghe chia sẻ về việc học một kỹ năng mới ở tuổi trưởng thành!', en: 'Day 4: Listening to learning a new skill as an adult!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w142d3-q1',
            question: { vi: 'Người B vừa đạt thành tích gì?', en: 'What did Speaker B just achieve?' },
            options: ['Won first place in a marathon', 'Beat their personal best in a 10K by 3 minutes', 'Joined a soccer league'],
            correctIndex: 1,
            explanation: { vi: 'Vượt kỷ lục cá nhân cự ly 10km nhanh hơn 3 phút.', en: 'Beat their personal best by 3 minutes.' },
          },
          {
            id: 'w142d3-q2',
            question: { vi: 'Tại sao người B không bao giờ bỏ qua bước khởi động?', en: 'Why does Speaker B never skip warming up?' },
            options: ['To avoid pulling a muscle', 'To run faster immediately', 'Because the coach watches'],
            correctIndex: 0,
            explanation: { vi: 'Để không bị căng cơ ("pull a muscle").', en: 'To avoid pulling a muscle.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'learning-a-craft-for-pure-joy',
      title: { vi: 'Học một Kỹ năng mới chỉ vì Niềm vui', en: 'Learning a Craft Just for Joy' },
      subtitle: { vi: 'beginner’s mind, steep learning curve, rewarding, monetize', en: 'Enjoy hobbies without turning everything into a side hustle' },
      goal: {
        vi: 'Nghe hiểu quan điểm về việc giữ sở thích thuần túy vì niềm vui thay vì cố biến mọi thứ thành tiền.',
        en: 'Understand discussions on enjoying hobbies for pure joy without pressure to monetize.',
      },
      intro: {
        vi: 'Ngày nay nhiều người hay áp lực phải giỏi ngay hoặc kiếm tiền từ sở thích. Ngày 4 bàn về "beginner’s mind" (tâm thế người mới) và niềm vui thuần khiết khi học một bộ môn mới.',
        en: 'In a hustle culture, we often feel pressured to monetize hobbies. Day 4 explores embracing a beginner’s mind just for joy.',
      },
      vocab: [
        { en: 'steep learning curve', ipa: '/stiːp ˈlɝː.nɪŋ kɝːv/', vi: 'đường cong học tập dốc (khó lúc mới bắt đầu)', example: 'Playing the violin has a steep learning curve at first.', exampleVi: 'Chơi violin lúc đầu rất khó để làm quen.' },
        { en: 'rewarding', ipa: '/rɪˈwɔːr.dɪŋ/', vi: 'bổ ích, mang lại cảm giác xứng đáng', example: 'Baking sourdough from scratch is slow but deeply rewarding.', exampleVi: 'Tự nướng bánh mì men tự nhiên tuy chậm nhưng rất đáng công.' },
        { en: 'monetize', ipa: '/ˈmɑː.nə.taɪz/', vi: 'thương mại hóa, kiếm tiền từ', example: 'You do not have to monetize every hobby you love.', exampleVi: 'Bạn không nhất thiết phải kiếm tiền từ mọi sở thích mình yêu.' },
      ],
      patterns: [
        {
          en: 'Even though [guitar] has a steep learning curve, sticking with it feels deeply rewarding.',
          vi: 'Dù [đàn guitar] lúc đầu khá khó học, nhưng kiên trì theo đuổi mang lại cảm giác rất xứng đáng.',
        },
      ],
      pronunciation: [
        {
          sound: 'rewarding /rɪˈwɔːr.dɪŋ/',
          ipa: '/rɪˈwɔːr.dɪŋ/',
          tip: { vi: 'Nhấn âm 2 WOR: rì-WOR-đing.', en: 'Stress WOR: rih-WOR-ding.' },
          example: 'rewarding · monetize · learning curve',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Your watercolor paintings look so peaceful! Are you thinking of selling them?' },
        { speaker: 'B', text: 'Honestly, no! I do not want to monetize my favorite way to relax.' },
        { speaker: 'A', text: 'That makes sense—turning a hobby into work can kill the fun.' },
        { speaker: 'B', text: 'Exactly. It had a steep learning curve at first, so now I just enjoy how rewarding it feels.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm quiz.', en: 'Listen and complete the quiz.' },
        { vi: 'Thu âm 2 câu về một kỹ năng bạn muốn học chỉ vì niềm vui.', en: 'Record 2 sentences about a skill you want to learn purely for fun.' },
      ],
      voicePromptEn: 'Even though photography has a steep learning curve, I love learning it just for joy without trying to monetize it.',
      voicePromptVi: 'Dù nhiếp ảnh lúc đầu hơi khó học, tôi thích học chỉ vì niềm vui chứ không cần kiếm tiền từ nó.',
      nextDayTeaser: { vi: 'Ngày 5: Nói liền mạch 90 giây về sở thích hoặc môn thể thao tâm đắc!', en: 'Day 5: 90-second monologue on your favorite hobby or sport!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w142d4-q1',
            question: { vi: 'Tại sao người B không muốn bán tranh màu nước của mình?', en: 'Why does Speaker B not want to sell their paintings?' },
            options: ['Does not want to monetize their favorite way to relax', 'The paintings are too small', 'Too busy shipping orders'],
            correctIndex: 0,
            explanation: { vi: 'Không muốn thương mại hóa cách thư giãn yêu thích.', en: 'Does not want to monetize a relaxing hobby.' },
          },
          {
            id: 'w142d4-q2',
            question: { vi: 'Người B mô tả quá trình học vẽ lúc đầu thế nào?', en: 'How did Speaker B describe learning watercolor at first?' },
            options: ['Effortless from day one', 'Had a steep learning curve', 'Boring'],
            correctIndex: 1,
            explanation: { vi: 'Có đường cong học tập dốc ("a steep learning curve") lúc đầu.', en: 'It had a steep learning curve.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'deep-hobby-monologue',
      title: { vi: 'Bài nói 90 giây: Sở thích nuôi dưỡng Tinh thần', en: '90-Second Talk: A Hobby That Recharges Me' },
      subtitle: { vi: 'Mô tả quá trình bắt đầu, thử thách & niềm vui', en: 'Describe how you started, challenges, and rewards' },
      goal: {
        vi: 'Trình bày 60–90 giây về một môn thể thao, hoạt động ngoài trời hoặc sở thích sâu giúp bạn cân bằng cuộc sống.',
        en: 'Deliver a 60–90 second talk on a sport, outdoor activity, or deep hobby that keeps you balanced.',
      },
      intro: {
        vi: 'Kết hợp các từ vựng Tuần 142 (flow state, hands-on, rewarding, scenic, endurance) vào bài nói tự nhiên của chính bạn.',
        en: 'Bring together Week 142 vocabulary into an engaging personal story about your favorite pastime.',
      },
      vocab: [
        { en: 'keep me grounded', ipa: '/kiːp miː ˈɡraʊn.dɪd/', vi: 'giúp tôi giữ sự cân bằng, thực tế', example: 'Gardening on Sundays keeps me grounded.', exampleVi: 'Làm vườn vào Chủ Nhật giúp tôi thấy cân bằng và bình yên.' },
      ],
      patterns: [
        {
          en: 'What started as [a casual weekend activity] has turned into [a deeply rewarding hobby] that keeps me grounded.',
          vi: 'Từ một [hoạt động cuối tuần ngẫu hứng], nó đã trở thành [sở thích rất bổ ích] giúp tôi giữ sự cân bằng.',
        },
      ],
      pronunciation: [
        {
          sound: 'grounded /ˈɡraʊn.dɪd/',
          ipa: '/ˈɡraʊn.dɪd/',
          tip: { vi: 'Đọc rõ cụm /gr/ đầu và âm /dɪd/ cuối: GRAON-địd.', en: 'Keep /gr/ crisp and pronounce the final /dɪd/.' },
          example: 'keep me grounded · rewarding · scenic',
        },
      ],
      audioLines: [
        'One hobby that truly keeps me grounded is weekend trail hiking.',
        'At first, it had a steep learning curve because I lacked endurance on steep climbs.',
        'However, after investing in proper gear and pacing myself, I started enjoying every step.',
        'Being outdoors without phone signals puts me in a calm flow state where I lose track of time.',
        'Reaching a scenic viewpoint feels deeply rewarding and gives me energy for the whole week.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần.', en: 'Listen to the model talk twice.' },
        { vi: 'Thu âm bài nói 60–90 giây về sở thích hoặc môn thể thao của bạn.', en: 'Record your 60–90 second talk on your hobby or sport.' },
      ],
      voicePromptEn: 'Weekend hiking keeps me grounded; it puts me in a calm flow state and feels deeply rewarding.',
      voicePromptVi: 'Đi leo núi cuối tuần giúp tôi cân bằng; nó đưa tôi vào trạng thái tập trung bình yên và rất đáng giá.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ về Thể thao & Sở thích sâu!', en: 'Day 6: Speed Drill on Sports & Deep Hobbies!' },
    },
    {
      dayNumber: 6,
      slug: 'week142-speed-drill',
      title: { vi: 'Phản xạ nhanh: Thể thao & Sở thích ngoài trời', en: 'Speed Drill: Sports & Deep Hobbies' },
      subtitle: { vi: 'Trả lời sinh động trong 5–6 giây', en: 'Respond vividly in 5–6 seconds' },
      goal: {
        vi: 'Phản xạ nhanh về lợi ích của sở thích sâu, chuẩn bị leo núi và tinh thần tập luyện.',
        en: 'Answer rapidly about deep hobbies, outdoor prep, and fitness milestones.',
      },
      intro: {
        vi: 'Trả lời tự tin trong 5–6 giây với các từ vựng B1 của Tuần 142!',
        en: 'Answer within 5–6 seconds using Week 142’s B1 vocabulary!',
      },
      vocab: [
        { en: 'unplug outdoors', ipa: '/ʌnˈplʌɡ ˌaʊtˈdɔːrz/', vi: 'tạm rời thiết bị để ra ngoài trời', example: 'Nothing beats unplugging outdoors on a sunny morning.', exampleVi: 'Không gì bằng việc rời màn hình ra ngoài trời vào sáng nắng đẹp.' },
      ],
      patterns: [
        {
          en: 'I prefer [hands-on / outdoor] hobbies because they help me [lose track of time / recharge].',
          vi: 'Tôi thích sở thích [làm bằng tay / ngoài trời] hơn vì chúng giúp tôi [quên thời gian / nạp lại năng lượng].',
        },
      ],
      pronunciation: [
        {
          sound: 'endurance · scenic',
          ipa: '/ɪnˈdʊr.əns · ˈsiː.nɪk/',
          tip: { vi: 'Chú ý âm "c" câm trong "scenic".', en: 'Remember the silent "c" in "scenic".' },
          example: 'endurance · scenic · rewarding',
        },
      ],
      audioLines: [
        'Why do you prefer hands-on hobbies over scrolling? Because they put me in a flow state!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng giờ.', en: 'Complete all 5 Speed Drill items on time.' },
      ],
      voicePromptEn: 'I prefer hands-on hobbies because they put me in a flow state and help me recharge.',
      voicePromptVi: 'Tôi thích sở thích làm bằng tay hơn vì chúng đưa tôi vào trạng thái tập trung say mê và giúp nạp năng lượng.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai rủ bạn tham gia hoạt động ngoài trời cuối tuần!', en: 'Day 7: Role-play planning a weekend outdoor activity!' },
      speedDrill: [
        {
          id: 'w142-sd1',
          questionEn: 'Why is a hands-on hobby better than passive screen time?',
          questionVi: 'Tại sao sở thích làm bằng tay lại tốt hơn việc lướt màn hình thụ động?',
          responseSeconds: 6,
          modelAnswerEn: 'Because it gives you a creative outlet and puts you in a relaxing flow state.',
          hintVi: 'Dùng "creative outlet" hoặc "flow state".',
        },
        {
          id: 'w142-sd2',
          questionEn: 'What gear should someone pack for a steep mountain hike?',
          questionVi: 'Nên mang đồ gì khi đi leo một cung đường núi dốc?',
          responseSeconds: 5,
          modelAnswerEn: 'Sturdy hiking shoes, plenty of water, and a light rain jacket or windbreaker.',
          hintVi: 'Liệt kê 2–3 món đồ thiết yếu.',
        },
        {
          id: 'w142-sd3',
          questionEn: 'How can you improve your endurance without getting injured?',
          questionVi: 'Làm sao cải thiện sức bền mà không bị chấn thương?',
          responseSeconds: 6,
          modelAnswerEn: 'Build up your pace gradually and always warm up so you do not pull a muscle.',
          hintVi: 'Dùng "warm up" và "pull a muscle".',
        },
        {
          id: 'w142-sd4',
          questionEn: 'Why do some people avoid monetizing their favorite hobby?',
          questionVi: 'Tại sao một số người tránh kiếm tiền từ sở thích yêu thích?',
          responseSeconds: 5,
          modelAnswerEn: 'Because turning a relaxing hobby into work adds pressure and can ruin the fun.',
          hintVi: 'Nói về áp lực làm mất niềm vui.',
        },
        {
          id: 'w142-sd5',
          questionEn: 'What hobby makes you lose track of time?',
          questionVi: 'Sở thích nào khiến bạn quên mất thời gian?',
          responseSeconds: 5,
          modelAnswerEn: 'Cooking a new recipe or cycling on a scenic trail makes me lose track of time.',
          hintVi: 'Dùng "lose track of time".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week142-roleplay',
      title: { vi: 'Nhập vai: Lên kế hoạch Chuyến dã ngoại Cuối tuần', en: 'Role-Play: Planning a Weekend Outdoor Trip' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng người bạn Sam', en: '8-turn trip planning chat with Sam' },
      goal: {
        vi: 'Thảo luận lựa chọn cung đường phù hợp thể lực, chuẩn bị trang bị và thống nhất lịch trình cuối tuần.',
        en: 'Compare trail options, discuss stamina and gear, and lock in a fun weekend outdoor plan with Sam.',
      },
      intro: {
        vi: 'Cuối tuần này trời đẹp! Sam rủ bạn đi hoạt động ngoài trời để tạm rời màn hình. Hãy cùng chọn cung đường và chuẩn bị đồ đạc nhé.',
        en: 'The forecast looks great this weekend! Sam wants to get outdoors and unplug. Plan the route and gear together.',
      },
      vocab: [
        { en: 'call it a day', ipa: '/kɔːl ɪt ə deɪ/', vi: 'kết thúc hoạt động trong ngày', example: 'After six hours on the trail, we were ready to call it a day.', exampleVi: 'Sau 6 tiếng trên đường mòn, chúng tôi sẵn sàng kết thúc hành trình.' },
      ],
      patterns: [
        {
          en: 'Let us pick a moderate trail so we can enjoy the scenic views without burning out.',
          vi: 'Mình chọn cung đường vừa sức nhé để ngắm cảnh đẹp mà không bị kiệt sức.',
        },
      ],
      pronunciation: [
        {
          sound: 'moderate /ˈmɑː.dɚ.ət/',
          ipa: '/ˈmɑː.dɚ.ət/',
          tip: { vi: 'Nhấn âm đầu MOD: MO-đờ-rợt.', en: 'Stress MOD: MAH-duhr-uht.' },
          example: 'moderate · scenic · windbreaker',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'The weather is sunny this Sunday—want to go hiking or cycling?' },
        { speaker: 'B', text: 'I would love to hike! Let us pick a moderate trail with scenic views.' },
        { speaker: 'A', text: 'Good call. What gear should we pack?' },
        { speaker: 'B', text: 'Just sturdy shoes, water, snacks, and a light windbreaker.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai cùng Sam và tự chấm điểm.', en: 'Complete the 8-turn role-play with Sam and self-rate.' },
      ],
      voicePromptEn: 'Let us pick a moderate trail with scenic views so we can soak in nature without overdoing it.',
      voicePromptVi: 'Mình chọn cung đường vừa sức có cảnh đẹp nhé để tận hưởng thiên nhiên mà không quá sức.',
      nextDayTeaser: { vi: 'Tuần 143: Tư vấn bác sĩ chuyên sâu & Phòng bệnh!', en: 'Week 143: Preventive Health & Specialist Visits!' },
      rolePlay: {
        scenario: { vi: 'Bàn kế hoạch đi leo núi dã ngoại cuối tuần cùng bạn Sam.', en: 'Planning a weekend hiking trip with your friend Sam.' },
        partnerName: 'Sam',
        learnerRole: 'Chính bạn (Outdoor Buddy)',
        lines: [
          { speaker: 'partner', en: 'Hey! The forecast is finally sunny this Sunday. Want to unplug outdoors and hit a trail?', vi: 'Này! Dự báo Chủ Nhật này cuối cùng cũng nắng đẹp. Muốn ra ngoài rời màn hình đi leo núi không?' },
          { speaker: 'learner', en: 'Count me in! I really need a break from screens. Which trail are you thinking of?', vi: 'Cho mình tham gia với! Mình đang cần rời xa màn hình lắm. Bạn đang nhắm cung đường nào thế?', hint: { vi: 'Hào hứng đồng ý và hỏi về cung đường.', en: 'Accept enthusiastically and ask about the trail.' } },
          { speaker: 'partner', en: 'There is a steep 12-kilometer ridge hike, or a moderate 6-kilometer forest loop with a waterfall.', vi: 'Có cung đường sườn núi 12km khá dốc, hoặc vòng rừng 6km vừa sức có thác nước.' },
          { speaker: 'learner', en: 'Since I am still building up my endurance, let us do the moderate forest loop so we can soak in the scenic views.', vi: 'Vì mình vẫn đang rèn sức bền, mình đi vòng rừng vừa sức nhé để còn thong thả ngắm cảnh đẹp.', hint: { vi: 'Dùng "endurance", "soak in", và "scenic".', en: 'Use "endurance", "soak in", and "scenic".' } },
          { speaker: 'partner', en: 'Smart choice! Have you got all your gear ready?', vi: 'Lựa chọn sáng suốt! Bạn chuẩn bị đủ đồ nghề chưa?' },
          { speaker: 'learner', en: 'Almost—I have sturdy shoes and a backpack. Should I pack a light windbreaker or rain gear?', vi: 'Gần đủ rồi—mình có giày chắc chắn và balo. Mình có nên mang áo gió nhẹ hay áo mưa không?', hint: { vi: 'Hỏi thêm về "gear" hoặc "windbreaker".', en: 'Ask about packing a windbreaker or rain gear.' } },
          { speaker: 'partner', en: 'Definitely bring a light windbreaker for the waterfall breeze, plus two liters of water.', vi: 'Chắc chắn mang áo gió nhẹ vì chỗ thác hơi gió, cộng thêm hai lít nước nhé.' },
          { speaker: 'learner', en: 'Got it! Let us meet at seven a.m. so we beat the heat and finish comfortably.', vi: 'Ok luôn! Hẹn 7 giờ sáng nhé để tránh nắng và đi cho thoải mái.', hint: { vi: 'Chốt giờ gặp và lý do.', en: 'Confirm the meeting time.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w142-c1', label: { vi: 'Chọn lộ trình phù hợp thể lực', en: 'Chose a realistic route for fitness level' }, description: { vi: 'Giải thích rõ lý do chọn cung đường vừa sức.', en: 'Explained route choice using endurance/scenic.' }, maxPoints: 5 },
        { id: 'w142-c2', label: { vi: 'Trao đổi rõ về trang bị (gear) & thời gian', en: 'Discussed gear and timing clearly' }, description: { vi: 'Kiểm tra đồ cần mang và chốt giờ xuất phát.', en: 'Confirmed gear list and start time.' }, maxPoints: 5 },
        { id: 'w142-c3', label: { vi: 'Phát âm chuẩn từ vựng ngoài trời', en: 'Clear outdoor vocabulary pronunciation' }, description: { vi: 'Đọc đúng scenic, endurance, gear, steep.', en: 'Accurate pronunciation of key words.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_143 = buildWeekLessons({
  weekNumber: 143,
  level: 'Level A2→B1',
  weekTitleVi: 'Tư vấn bác sĩ chuyên sâu & Phòng bệnh',
  weekTitleEn: 'Preventive Health & Specialist Visits',
  days: [
    {
      dayNumber: 1,
      slug: 'preventive-care-and-annual-checkups',
      title: { vi: 'Khám sức khỏe Định kỳ & Phòng bệnh Chủ động', en: 'Annual Checkups & Preventive Care' },
      subtitle: { vi: 'preventive care, blood panel, cholesterol, screening, family history', en: 'Discuss routine health screenings proactively' },
      goal: {
        vi: 'Diễn đạt rõ mục đích đi khám định kỳ, các xét nghiệm cơ bản và tiền sử bệnh gia đình ở trình độ B1.',
        en: 'Talk confidently about annual checkups, routine screenings, and family health history.',
      },
      intro: {
        vi: 'Đợi có bệnh mới đi khám thì đã muộn. Tuần 143 nâng cấp tiếng Anh y tế từ mức cơ bản ("I have a fever") lên mức B1: khám phòng ngừa, mô tả triệu chứng chi tiết và hỏi bác sĩ chuyên khoa.',
        en: 'Preventive care catches issues early. Week 143 upgrades your medical English to B1: discussing checkups, lab results, and specialist consultations.',
      },
      vocab: [
        { en: 'preventive care', ipa: '/prɪˈven.tɪv ker/', vi: 'chăm sóc phòng ngừa bệnh', example: 'Annual checkups are the foundation of preventive care.', exampleVi: 'Khám định kỳ là nền tảng của chăm sóc sức khỏe phòng ngừa.' },
        { en: 'blood panel', ipa: '/blʌd ˈpæn.əl/', vi: 'xét nghiệm máu tổng quát', example: 'My doctor ordered a full blood panel to check iron and vitamins.', exampleVi: 'Bác sĩ chỉ định xét nghiệm máu tổng quát để kiểm tra sắt và vitamin.' },
        { en: 'family history', ipa: '/ˈfæm.əl.i ˈhɪs.tɚ.i/', vi: 'tiền sử bệnh gia đình', example: 'Because of a family history of diabetes, I monitor my blood sugar.', exampleVi: 'Vì gia đình có tiền sử tiểu đường, tôi theo dõi đường huyết rất kỹ.' },
        { en: 'early detection', ipa: '/ˈɝː.li dɪˈtek.ʃən/', vi: 'phát hiện sớm', example: 'Regular screenings allow for early detection before symptoms start.', exampleVi: 'Tầm soát định kỳ giúp phát hiện sớm trước khi có triệu chứng.' },
      ],
      patterns: [
        {
          en: 'I am here for my annual checkup, and I would like to include [a blood panel] because of [my family history].',
          vi: 'Tôi đến khám sức khỏe định kỳ và muốn làm thêm [xét nghiệm máu] vì [tiền sử gia đình].',
        },
      ],
      pronunciation: [
        {
          sound: 'preventive /prɪˈven.tɪv/',
          ipa: '/prɪˈven.tɪv/',
          tip: { vi: 'Nhấn âm 2 VEN: prì-VEN-tìv.', en: 'Stress VEN: prih-VEN-tiv.' },
          example: 'preventive care · blood panel · detection',
        },
      ],
      audioLines: [
        'I used to only visit a clinic when I was already sick.',
        'Now I schedule an annual checkup every spring for preventive care.',
        'Last year, a routine blood panel caught a vitamin D deficiency early.',
        'My doctor also asks about family history to decide which screenings I need.',
        'Early detection gives me real peace of mind.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu và chú ý cách phát âm "preventive" và "detection".', en: 'Listen to the 5 lines, noting "preventive" and "detection".' },
        { vi: 'Thu âm 2 câu giải thích lý do bạn đi khám sức khỏe định kỳ.', en: 'Record 2 sentences explaining why you schedule checkups.' },
      ],
      voicePromptEn: 'I schedule an annual checkup and a blood panel every year because early detection gives me peace of mind.',
      voicePromptVi: 'Tôi đặt lịch khám định kỳ và xét nghiệm máu mỗi năm vì phát hiện sớm giúp tôi yên tâm.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe hội thoại xin giấy giới thiệu bác sĩ chuyên khoa!', en: 'Day 2: Listening to getting a specialist referral!' },
    },
    {
      dayNumber: 2,
      slug: 'describing-symptoms-and-referrals',
      title: { vi: 'Mô tả Triệu chứng Chi tiết & Chuyển chuyên khoa', en: 'Describing Symptoms & Getting a Referral' },
      subtitle: { vi: 'referral, persistent, flare up, specialist, pinpoint', en: 'Explain duration, triggers, and severity clearly' },
      goal: {
        vi: 'Nghe hiểu bác sĩ hỏi về mức độ, tần suất triệu chứng và cách xin giấy giới thiệu sang bác sĩ chuyên khoa.',
        en: 'Describe symptom duration and triggers clearly and ask about a specialist referral.',
      },
      intro: {
        vi: 'Khi đi khám chuyên sâu, bác sĩ cần biết triệu chứng kéo dài bao lâu ("persistent"), khi nào bùng phát ("flare up") và bạn có cần gặp bác sĩ chuyên khoa ("specialist") không.',
        en: 'Specialists need specifics: how long a symptom has persisted, what triggers flare-ups, and how it affects daily life.',
      },
      vocab: [
        { en: 'persistent', ipa: '/pɚˈsɪs.tənt/', vi: 'dai dẳng, kéo dài liên tục', example: 'I have had a persistent ache in my lower back for three weeks.', exampleVi: 'Tôi bị đau âm ỉ dai dẳng ở lưng dưới suốt ba tuần nay.' },
        { en: 'flare up', ipa: '/fler ʌp/', vi: 'bùng phát, tái phát nặng hơn', example: 'My allergies tend to flare up whenever the weather turns dry.', exampleVi: 'Dị ứng của tôi hay bùng phát mỗi khi trời hanh khô.' },
        { en: 'referral', ipa: '/rɪˈfɝː.əl/', vi: 'giấy giới thiệu (sang bác sĩ chuyên khoa)', example: 'Do I need a referral from you to see a dermatologist?', exampleVi: 'Tôi có cần giấy giới thiệu của bác sĩ để đi khám da liễu không?' },
      ],
      patterns: [
        {
          en: 'It has been [persistent] for about [three weeks], and it tends to flare up when I [sit too long].',
          vi: 'Triệu chứng này đã [dai dẳng] khoảng [ba tuần], và hay bùng phát khi tôi [ngồi quá lâu].',
        },
      ],
      pronunciation: [
        {
          sound: 'persistent /pɚˈsɪs.tənt/',
          ipa: '/pɚˈsɪs.tənt/',
          tip: { vi: 'Nhấn âm 2 SIS: pờ-SÍS-tầnt.', en: 'Stress SIS: puhr-SIS-tuhnt.' },
          example: 'persistent · referral · flare up',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'What brings you in today? How long has the wrist pain been bothering you?' },
        { speaker: 'B', text: 'It has been persistent for about a month, especially after long hours typing.' },
        { speaker: 'A', text: 'Does it flare up at night or feel numb?' },
        { speaker: 'B', text: 'Mostly in the evening. Should I get a referral to a physical therapist?' },
        { speaker: 'A', text: 'Yes, let us do a quick exam first and then set up that referral.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm quiz.', en: 'Listen and complete the comprehension quiz.' },
        { vi: 'Thu âm mô tả một triệu chứng giả định kèm thời gian kéo dài.', en: 'Record a symptom description including duration and trigger.' },
      ],
      voicePromptEn: 'The pain has been persistent for three weeks, and it tends to flare up after I type for long hours.',
      voicePromptVi: 'Cơn đau đã dai dẳng ba tuần nay, và thường bùng phát sau khi tôi gõ máy tính nhiều giờ.',
      nextDayTeaser: { vi: 'Ngày 3: Nghe bác sĩ giải thích kết quả xét nghiệm & tác dụng phụ thuốc!', en: 'Day 3: Listening to lab results & medication questions!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w143d2-q1',
            question: { vi: 'Cơn đau cổ tay của bệnh nhân kéo dài bao lâu rồi?', en: 'How long has the wrist pain persisted?' },
            options: ['Two days', 'About a month', 'Six months'],
            correctIndex: 1,
            explanation: { vi: 'Bệnh nhân nói đã kéo dài khoảng 1 tháng.', en: 'Persistent for about a month.' },
          },
          {
            id: 'w143d2-q2',
            question: { vi: 'Bệnh nhân hỏi xin giấy giới thiệu gặp ai?', en: 'Who does the patient ask for a referral to see?' },
            options: ['A dentist', 'A physical therapist', 'A nutritionist'],
            correctIndex: 1,
            explanation: { vi: 'Bệnh nhân hỏi giấy giới thiệu gặp chuyên viên vật lý trị liệu.', en: 'A physical therapist.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'understanding-lab-results-and-prescriptions',
      title: { vi: 'Hỏi rõ Kết quả Xét nghiệm & Đơn thuốc', en: 'Understanding Lab Results & Side Effects' },
      subtitle: { vi: 'within normal range, borderline, side effect, dosage, follow-up', en: 'Ask smart questions about test numbers and medication' },
      goal: {
        vi: 'Nghe hiểu các thuật ngữ phổ biến khi đọc kết quả xét nghiệm và hỏi kỹ về liều lượng, tác dụng phụ.',
        en: 'Understand lab result explanations and ask clear questions about dosage and side effects.',
      },
      intro: {
        vi: 'Đừng gật đầu cho qua khi bác sĩ đọc kết quả xét nghiệm! Ngày 3 giúp bạn hỏi rõ chỉ số nào bình thường ("within normal range"), chỉ số nào chạm ngưỡng ("borderline") và cách dùng thuốc an toàn.',
        en: 'Never leave a clinic confused about your numbers. Day 3 teaches you how to ask about test ranges, dosage, and side effects.',
      },
      vocab: [
        { en: 'within normal range', ipa: '/wɪðˈɪn ˈnɔːr.məl reɪndʒ/', vi: 'nằm trong ngưỡng bình thường', example: 'Good news—your blood pressure is well within normal range.', exampleVi: 'Tin vui là huyết áp của bạn hoàn toàn nằm trong ngưỡng bình thường.' },
        { en: 'borderline', ipa: '/ˈbɔːr.dɚ.laɪn/', vi: 'chạm ngưỡng, cận biên (hơi cao/thấp)', example: 'Your cholesterol is borderline, so diet changes can bring it down.', exampleVi: 'Cholesterol của bạn đang chạm ngưỡng, nên đổi chế độ ăn có thể hạ xuống.' },
        { en: 'side effect', ipa: '/ˈsaɪd ɪˌfekt/', vi: 'tác dụng phụ', example: 'Are there any common side effects I should watch out for?', exampleVi: 'Có tác dụng phụ phổ biến nào tôi cần lưu ý không?' },
      ],
      patterns: [
        {
          en: 'Could you walk me through any numbers that are borderline, and tell me what side effects to watch for?',
          vi: 'Bác sĩ có thể giải thích giúp tôi các chỉ số đang chạm ngưỡng, và cho biết cần lưu ý tác dụng phụ nào không?',
        },
      ],
      pronunciation: [
        {
          sound: 'dosage /ˈdoʊ.sɪdʒ/',
          ipa: '/ˈdoʊ.sɪdʒ/',
          tip: { vi: 'Đọc là ĐÔU-sịj, âm cuối /dʒ/ nhẹ.', en: 'Pronounce as DOH-sij.' },
          example: 'dosage · borderline · side effect',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Most of your blood panel is within normal range, which is great.' },
        { speaker: 'B', text: 'That is a relief! Was anything borderline?' },
        { speaker: 'A', text: 'Your iron is slightly low, so I am recommending a daily supplement for two months.' },
        { speaker: 'B', text: 'Got it. Should I take it with food, and are there any side effects?' },
        { speaker: 'A', text: 'Take it after breakfast to avoid an upset stomach, and let us retest in eight weeks.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm quiz.', en: 'Listen and complete the quiz.' },
        { vi: 'Thu âm câu hỏi bác sĩ về tác dụng phụ và thời điểm uống thuốc.', en: 'Record a question asking about side effects and timing.' },
      ],
      voicePromptEn: 'Could you let me know if any numbers are borderline, and whether this medication has side effects?',
      voicePromptVi: 'Bác sĩ cho tôi hỏi có chỉ số nào chạm ngưỡng không, và thuốc này có tác dụng phụ gì không ạ?',
      nextDayTeaser: { vi: 'Ngày 4: Nghe tư vấn thói quen bảo vệ mắt, cột sống & tư thế ngồi!', en: 'Day 4: Listening to ergonomics & posture prevention!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w143d3-q1',
            question: { vi: 'Chỉ số nào của bệnh nhân hơi thấp?', en: 'Which level was slightly low?' },
            options: ['Cholesterol', 'Iron', 'Blood sugar'],
            correctIndex: 1,
            explanation: { vi: 'Bác sĩ nói lượng sắt hơi thấp ("Your iron is slightly low").', en: 'Iron was slightly low.' },
          },
          {
            id: 'w143d3-q2',
            question: { vi: 'Bác sĩ dặn uống viên bổ sung sắt khi nào?', en: 'When should the patient take the iron supplement?' },
            options: ['Before bed on an empty stomach', 'After breakfast to avoid an upset stomach', 'Only on weekends'],
            correctIndex: 1,
            explanation: { vi: 'Uống sau bữa sáng để tránh đau bụng.', en: 'After breakfast to avoid an upset stomach.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'ergonomics-and-long-term-prevention',
      title: { vi: 'Phòng bệnh Văn phòng: Tư thế & Cột sống', en: 'Ergonomics & Long-Term Prevention' },
      subtitle: { vi: 'posture, ergonomics, strain, stiffness, mobility', en: 'Discuss preventing neck, back, and eye strain' },
      goal: {
        vi: 'Nghe hiểu lời khuyên chuyên môn về công thái học (ergonomics) và bài tập giữ độ linh hoạt khớp.',
        en: 'Understand specialist advice on workstation ergonomics and daily mobility.',
      },
      intro: {
        vi: 'Dân văn phòng rất dễ đau cổ vai gáy và mỏi mắt. Ngày 4 giúp bạn nói tự nhiên về tư thế ngồi ("posture"), căng cơ ("strain") và cách phòng ngừa.',
        en: 'Desk workers often deal with neck stiffness and eye strain. Day 4 covers posture, ergonomics, and daily mobility.',
      },
      vocab: [
        { en: 'posture', ipa: '/ˈpɑːs.tʃɚ/', vi: 'tư thế (ngồi, đứng)', example: 'Slouching all afternoon ruins your posture.', exampleVi: 'Ngồi gù lưng cả buổi chiều làm hỏng tư thế của bạn.' },
        { en: 'eye strain', ipa: '/aɪ streɪn/', vi: 'mỏi mắt, căng mắt', example: 'Looking away from the screen every twenty minutes prevents eye strain.', exampleVi: 'Nhìn ra xa màn hình mỗi 20 phút giúp chống mỏi mắt.' },
        { en: 'mobility', ipa: '/moʊˈbɪl.ə.ti/', vi: 'độ linh hoạt (cơ khớp)', example: 'Ten minutes of morning mobility exercises keeps my back loose.', exampleVi: 'Mười phút tập linh hoạt buổi sáng giúp lưng tôi đỡ cứng.' },
      ],
      patterns: [
        {
          en: 'Adjusting my chair height and taking stretch breaks really reduced my [neck stiffness / eye strain].',
          vi: 'Chỉnh lại độ cao ghế và nghỉ giãn cơ giúp giảm hẳn [cứng cổ / mỏi mắt].',
        },
      ],
      pronunciation: [
        {
          sound: 'posture /ˈpɑːs.tʃɚ/',
          ipa: '/ˈpɑːs.tʃɚ/',
          tip: { vi: 'Âm giữa là /tʃ/: PÓS-chờ, không đọc là pos-tua.', en: 'Middle sound is /tʃ/: PAHS-chuhr.' },
          example: 'posture · eye strain · mobility',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'My physical therapist said my neck stiffness comes from poor workstation posture.' },
        { speaker: 'B', text: 'Mine told me the exact same thing! Raising my laptop screen to eye level helped immediately.' },
        { speaker: 'A', text: 'I also started doing five minutes of shoulder mobility every afternoon.' },
        { speaker: 'B', text: 'Prevention is so much easier than treating a chronic injury later.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm quiz.', en: 'Listen and complete the quiz.' },
        { vi: 'Thu âm 2 câu về cách bạn bảo vệ lưng hoặc mắt khi làm việc.', en: 'Record 2 sentences on protecting your back or eyes at work.' },
      ],
      voicePromptEn: 'Raising my screen to eye level and doing quick mobility stretches really reduced my neck stiffness.',
      voicePromptVi: 'Nâng màn hình ngang tầm mắt và tập giãn khớp nhanh giúp giảm hẳn tình trạng cứng cổ.',
      nextDayTeaser: { vi: 'Ngày 5: Nói liền mạch 90 giây về thói quen chăm sóc sức khỏe chủ động!', en: 'Day 5: 90-second monologue on preventive health!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w143d4-q1',
            question: { vi: 'Nguyên nhân gây cứng cổ của người A là gì?', en: 'What caused Speaker A’s neck stiffness?' },
            options: ['Sleeping on the floor', 'Poor workstation posture', 'Carrying heavy groceries'],
            correctIndex: 1,
            explanation: { vi: 'Tư thế ngồi làm việc chưa chuẩn ("poor workstation posture").', en: 'Poor workstation posture.' },
          },
          {
            id: 'w143d4-q2',
            question: { vi: 'Thay đổi nào giúp người B thấy đỡ ngay lập tức?', en: 'What change helped Speaker B immediately?' },
            options: ['Buying a standing desk', 'Raising the laptop screen to eye level', 'Working fewer hours'],
            correctIndex: 1,
            explanation: { vi: 'Nâng màn hình laptop lên ngang tầm mắt.', en: 'Raising the laptop screen to eye level.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'preventive-health-monologue',
      title: { vi: 'Bài nói 90 giây: Phòng bệnh hơn Chữa bệnh', en: '90-Second Talk: Prevention Over Cure' },
      subtitle: { vi: 'Tổng hợp khám định kỳ, xét nghiệm & thói quen bảo vệ cơ thể', en: 'Combine checkups, screenings, and daily prevention' },
      goal: {
        vi: 'Trình bày 60–90 giây về tầm quan trọng của khám định kỳ và thói quen phòng bệnh hằng ngày.',
        en: 'Deliver a 60–90 second talk on preventive checkups and daily habits.',
      },
      intro: {
        vi: 'Ghép toàn bộ từ vựng y tế B1 Tuần 143 thành một bài chia sẻ mạch lạc, tự tin.',
        en: 'Synthesize Week 143’s medical and prevention vocabulary into a clear 90-second talk.',
      },
      vocab: [
        { en: 'proactive', ipa: '/proʊˈæk.tɪv/', vi: 'chủ động phòng ngừa', example: 'Taking a proactive approach to health saves money and stress.', exampleVi: 'Chủ động chăm sóc sức khỏe giúp tiết kiệm cả tiền bạc lẫn lo âu.' },
      ],
      patterns: [
        {
          en: 'Taking a proactive approach means combining [annual screenings] with [daily posture and mobility habits].',
          vi: 'Chủ động chăm sóc sức khỏe nghĩa là kết hợp [tầm soát hằng năm] với [thói quen giữ tư thế và vận động mỗi ngày].',
        },
      ],
      pronunciation: [
        {
          sound: 'proactive /proʊˈæk.tɪv/',
          ipa: '/proʊˈæk.tɪv/',
          tip: { vi: 'Nhấn âm 2 AK: prôu-ÁK-tìv.', en: 'Stress AC: proh-AK-tiv.' },
          example: 'proactive · preventive · early detection',
        },
      ],
      audioLines: [
        'I strongly believe in taking a proactive approach to preventive care.',
        'Every year, I book an annual checkup and a blood panel for early detection.',
        'Knowing which numbers are within normal range—or borderline—lets me adjust my diet early.',
        'At work, I protect my posture by raising my monitor and doing daily mobility stretches.',
        'Looking after your body before a symptom flares up is the smartest investment you can make.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần.', en: 'Listen to the model talk twice.' },
        { vi: 'Thu âm bài nói 60–90 giây về cách bạn chủ động bảo vệ sức khỏe.', en: 'Record your 60–90 second talk on staying proactive about health.' },
      ],
      voicePromptEn: 'Taking a proactive approach means booking an annual blood panel and protecting my posture every day.',
      voicePromptVi: 'Chủ động bảo vệ sức khỏe nghĩa là đi xét nghiệm máu hằng năm và giữ tư thế ngồi chuẩn mỗi ngày.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ tại phòng khám chuyên khoa!', en: 'Day 6: Speed Drill for clinic & specialist visits!' },
    },
    {
      dayNumber: 6,
      slug: 'week143-speed-drill',
      title: { vi: 'Phản xạ nhanh: Giao tiếp tại Phòng khám', en: 'Speed Drill: Specialist & Health Checkups' },
      subtitle: { vi: 'Hỏi đáp rõ ràng trong 5–6 giây', en: 'Respond clearly in 5–6 seconds' },
      goal: {
        vi: 'Phản xạ tự tin khi mô tả triệu chứng dai dẳng, hỏi về xét nghiệm, tác dụng phụ và phòng bệnh.',
        en: 'Respond smoothly about persistent symptoms, lab results, side effects, and prevention.',
      },
      intro: {
        vi: 'Luyện phản xạ 5 câu hỏi thường gặp khi đi khám bác sĩ ở nước ngoài!',
        en: 'Practice 5 essential clinic questions in 5–6 seconds each!',
      },
      vocab: [
        { en: 'follow-up visit', ipa: '/ˈfɑː.loʊ.ʌp ˈvɪz.ɪt/', vi: 'buổi tái khám', example: 'When should I schedule my follow-up visit?', exampleVi: 'Khi nào tôi nên đặt lịch tái khám ạ?' },
      ],
      patterns: [
        {
          en: 'Could you clarify [the dosage / when to schedule my follow-up visit]?',
          vi: 'Bác sĩ có thể làm rõ giúp tôi [liều lượng / khi nào cần tái khám] không?',
        },
      ],
      pronunciation: [
        {
          sound: 'persistent · referral · dosage',
          ipa: '/pɚˈsɪs.tənt · rɪˈfɝː.əl · ˈdoʊ.sɪdʒ/',
          tip: { vi: 'Nhấn đúng trọng âm âm 2 ở "persistent" và "referral".', en: 'Keep second-syllable stress clear on "persistent" and "referral".' },
          example: 'persistent · referral · dosage',
        },
      ],
      audioLines: [
        'How do you ask a doctor about side effects? Are there any common side effects I should watch for?',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill trong thời gian quy định.', en: 'Complete all 5 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'Could you let me know if there are any side effects, and when I should schedule a follow-up visit?',
      voicePromptVi: 'Bác sĩ cho tôi hỏi có tác dụng phụ nào không, và khi nào tôi nên đặt lịch tái khám ạ?',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai khám bệnh & tư vấn cùng bác sĩ chuyên khoa!', en: 'Day 7: Role-play a specialist consultation!' },
      speedDrill: [
        {
          id: 'w143-sd1',
          questionEn: 'Why do you schedule an annual checkup even when you feel fine?',
          questionVi: 'Tại sao bạn vẫn đi khám định kỳ dù thấy người khỏe mạnh?',
          responseSeconds: 5,
          modelAnswerEn: 'Because preventive care and early detection catch hidden issues before symptoms start.',
          hintVi: 'Dùng "preventive care" hoặc "early detection".',
        },
        {
          id: 'w143-sd2',
          questionEn: 'How do you describe back pain that has lasted for three weeks?',
          questionVi: 'Bạn mô tả cơn đau lưng kéo dài 3 tuần thế nào?',
          responseSeconds: 5,
          modelAnswerEn: 'I have had a persistent ache in my lower back for three weeks.',
          hintVi: 'Dùng "persistent".',
        },
        {
          id: 'w143-sd3',
          questionEn: 'How do you ask your family doctor to see a specialist?',
          questionVi: 'Bạn hỏi bác sĩ tổng quát để xin chuyển sang chuyên khoa thế nào?',
          responseSeconds: 5,
          modelAnswerEn: 'Could I get a referral to see a specialist about this?',
          hintVi: 'Dùng "referral" và "specialist".',
        },
        {
          id: 'w143-sd4',
          questionEn: 'What should you ask when a doctor prescribes new medication?',
          questionVi: 'Bạn nên hỏi gì khi bác sĩ kê đơn thuốc mới?',
          responseSeconds: 6,
          modelAnswerEn: 'What is the exact dosage, should I take it with food, and are there any side effects?',
          hintVi: 'Hỏi về dosage và side effects.',
        },
        {
          id: 'w143-sd5',
          questionEn: 'How can desk workers prevent neck stiffness and eye strain?',
          questionVi: 'Dân văn phòng phòng tránh cứng cổ và mỏi mắt thế nào?',
          responseSeconds: 6,
          modelAnswerEn: 'Keep good posture, raise your screen to eye level, and take short stretch breaks.',
          hintVi: 'Dùng "posture" và "stretch breaks".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week143-roleplay',
      title: { vi: 'Nhập vai: Khám chuyên khoa & Đọc kết quả', en: 'Role-Play: Specialist Consultation' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng bác sĩ Dr. Patel', en: '8-turn medical consultation with Dr. Patel' },
      goal: {
        vi: 'Trình bày rõ triệu chứng kéo dài, hỏi về kết quả xét nghiệm, tác dụng phụ và lịch tái khám.',
        en: 'Describe persistent symptoms, clarify lab results, ask about side effects, and confirm follow-up care.',
      },
      intro: {
        vi: 'Bạn có lịch hẹn với bác sĩ chuyên khoa Dr. Patel vì dạo này hay đau vai gáy và hơi mệt. Hãy trao đổi rõ ràng và đặt câu hỏi thông minh nhé!',
        en: 'You are seeing Dr. Patel for persistent shoulder stiffness and fatigue. Explain your symptoms clearly and ask smart follow-up questions.',
      },
      vocab: [
        { en: 'rule out', ipa: '/ruːl aʊt/', vi: 'loại trừ khả năng (bệnh lý)', example: 'Let us run a quick test to rule out any vitamin deficiency.', exampleVi: 'Hãy làm xét nghiệm nhanh để loại trừ khả năng thiếu vitamin.' },
      ],
      patterns: [
        {
          en: 'Should we run a blood panel to rule out [any deficiencies]?',
          vi: 'Mình có nên xét nghiệm máu để loại trừ [tình trạng thiếu chất] không ạ?',
        },
      ],
      pronunciation: [
        {
          sound: 'deficiency /dɪˈfɪʃ.ən.si/',
          ipa: '/dɪˈfɪʃ.ən.si/',
          tip: { vi: 'Nhấn âm 2 FISH: đì-FÍ-shần-si.', en: 'Stress FISH: dih-FISH-uhn-see.' },
          example: 'deficiency · rule out · borderline',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Good morning! Your primary doctor sent over your referral. What symptoms have you noticed?' },
        { speaker: 'B', text: 'I have had persistent neck stiffness and fatigue for about a month.' },
        { speaker: 'A', text: 'I see. Your blood panel looks mostly within normal range, though your vitamin D is borderline low.' },
        { speaker: 'B', text: 'Got it. Should I take a supplement, and are there any side effects?' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai cùng Dr. Patel và tự chấm điểm.', en: 'Complete the 8-turn role-play with Dr. Patel and self-rate.' },
      ],
      voicePromptEn: 'I have had persistent stiffness for a month, and I wanted to ask if any numbers on my blood panel are borderline.',
      voicePromptVi: 'Tôi bị cứng cổ dai dẳng một tháng nay, và muốn hỏi xem có chỉ số nào trong xét nghiệm máu đang chạm ngưỡng không ạ.',
      nextDayTeaser: { vi: 'Tuần 144: Cân bằng gia đình & Sự nghiệp!', en: 'Week 144: Balancing Family & Career!' },
      rolePlay: {
        scenario: { vi: 'Buổi khám tư vấn với bác sĩ Dr. Patel về triệu chứng kéo dài và kết quả xét nghiệm.', en: 'Consultation with Dr. Patel regarding persistent stiffness, fatigue, and lab results.' },
        partnerName: 'Dr. Patel',
        learnerRole: 'Chính bạn (Patient)',
        lines: [
          { speaker: 'partner', en: 'Hello! Thanks for coming in. I got your referral—can you tell me what has been bothering you?', vi: 'Chào bạn! Cảm ơn đã đến khám. Tôi đã nhận giấy giới thiệu—bạn kể giúp tôi triệu chứng khó chịu nhé?' },
          { speaker: 'learner', en: 'Hi Dr. Patel. I have had persistent shoulder stiffness and low energy for about four weeks.', vi: 'Chào bác sĩ Patel. Tôi bị cứng vai dai dẳng và thiếu năng lượng khoảng 4 tuần nay ạ.', hint: { vi: 'Dùng "persistent" và nêu rõ thời gian.', en: 'Use "persistent" and state duration.' } },
          { speaker: 'partner', en: 'Does the stiffness flare up at a certain time, like after work?', vi: 'Tình trạng cứng vai có hay bùng phát vào lúc nào cụ thể không, như sau giờ làm chẳng hạn?' },
          { speaker: 'learner', en: 'Yes, it definitely flares up in the evening after staring at my laptop all day.', vi: 'Có ạ, nó bùng phát rõ vào buổi tối sau cả ngày nhìn màn hình laptop.', hint: { vi: 'Dùng "flares up" và nêu tác nhân.', en: 'Use "flares up" and name the trigger.' } },
          { speaker: 'partner', en: 'That points to workstation posture. Also, your blood panel is mostly within normal range, except vitamin D is borderline low.', vi: 'Vậy có liên quan đến tư thế ngồi làm việc. Ngoài ra xét nghiệm máu cơ bản trong ngưỡng bình thường, trừ vitamin D hơi chạm ngưỡng thấp.' },
          { speaker: 'learner', en: 'Thank you for explaining. Should I take a daily supplement, and what dosage or side effects should I know?', vi: 'Cảm ơn bác sĩ đã giải thích. Tôi có nên uống bổ sung hằng ngày không, và cần lưu ý liều lượng hay tác dụng phụ gì ạ?', hint: { vi: 'Hỏi về dosage và side effects.', en: 'Ask about dosage and side effects.' } },
          { speaker: 'partner', en: 'Take 1,000 IU after breakfast—side effects are rare. Also, raise your screen to eye level and stretch every hour.', vi: 'Uống 1.000 IU sau bữa sáng—hiếm khi có tác dụng phụ. Ngoài ra hãy nâng màn hình ngang tầm mắt và giãn cơ mỗi giờ.' },
          { speaker: 'learner', en: 'Will do! When should I come back for a follow-up visit to recheck my levels?', vi: 'Tôi sẽ làm theo ạ! Khi nào tôi nên quay lại tái khám để kiểm tra lại chỉ số ạ?', hint: { vi: 'Hỏi lịch "follow-up visit".', en: 'Ask about the follow-up visit.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w143-c1', label: { vi: 'Mô tả triệu chứng rõ thời gian & tác nhân', en: 'Described symptoms, duration & triggers' }, description: { vi: 'Dùng tự nhiên persistent, flare up.', en: 'Used persistent and flare up naturally.' }, maxPoints: 5 },
        { id: 'w143-c2', label: { vi: 'Đặt câu hỏi chủ động về thuốc & tái khám', en: 'Asked proactive questions on dosage & follow-up' }, description: { vi: 'Hỏi rõ dosage, side effects và follow-up visit.', en: 'Clarified dosage, side effects, and follow-up.' }, maxPoints: 5 },
        { id: 'w143-c3', label: { vi: 'Phát âm chuẩn thuật ngữ y tế B1', en: 'Clear B1 medical pronunciation' }, description: { vi: 'Đọc đúng persistent, referral, dosage, posture.', en: 'Accurate stress and pronunciation.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_144 = buildWeekLessons({
  weekNumber: 144,
  level: 'Level A2→B1',
  weekTitleVi: 'Cân bằng gia đình & Sự nghiệp',
  weekTitleEn: 'Balancing Family & Career',
  days: [
    {
      dayNumber: 1,
      slug: 'juggling-family-and-career',
      title: { vi: 'Xoay xở Giữa Gia đình & Sự nghiệp', en: 'Juggling Family & Career Responsibilities' },
      subtitle: { vi: 'juggle, breadwinner, split chores, present, guilt', en: 'Talk honestly about work-life trade-offs' },
      goal: {
        vi: 'Diễn đạt những áp lực và sự đánh đổi khi vừa phát triển sự nghiệp vừa chăm lo cho gia đình.',
        en: 'Discuss the daily trade-offs of balancing career ambitions and family life.',
      },
      intro: {
        vi: 'Tuần 144 chạm đến một chủ đề rất thực tế của người trưởng thành: làm sao cân bằng giữa thăng tiến công việc và thời gian trọn vẹn bên gia đình.',
        en: 'Week 144 tackles a real adult challenge: growing your career while staying truly present for the people you love.',
      },
      vocab: [
        { en: 'juggle', ipa: '/ˈdʒʌɡ.əl/', vi: 'xoay xở cùng lúc nhiều vai trò/việc', example: 'It is exhausting to juggle full-time work and elder care.', exampleVi: 'Thật mệt mỏi khi phải xoay xở cùng lúc công việc toàn thời gian và chăm sóc người lớn tuổi.' },
        { en: 'be present', ipa: '/biː ˈprez.ənt/', vi: 'hiện diện trọn vẹn (tâm trí ở bên người thân)', example: 'Putting my phone away at dinner helps me be present with my kids.', exampleVi: 'Cất điện thoại khi ăn tối giúp tôi hiện diện trọn vẹn bên các con.' },
        { en: 'split responsibilities', ipa: '/splɪt rɪˌspɑːn.səˈbɪl.ə.tiz/', vi: 'chia sẻ trách nhiệm', example: 'My partner and I split household responsibilities fifty-fifty.', exampleVi: 'Tôi và bạn đời chia đôi trách nhiệm việc nhà.' },
        { en: 'trade-off', ipa: '/ˈtreɪd.ɔːf/', vi: 'sự đánh đổi', example: 'Turning down that travel-heavy role was a trade-off I gladly made.', exampleVi: 'Từ chối vị trí phải đi công tác nhiều là sự đánh đổi tôi sẵn lòng chọn.' },
      ],
      patterns: [
        {
          en: 'Juggling [a demanding job] and [family life] requires clear trade-offs and splitting responsibilities.',
          vi: 'Xoay xở giữa [công việc đòi hỏi cao] và [cuộc sống gia đình] đòi hỏi sự đánh đổi rõ ràng và chia sẻ trách nhiệm.',
        },
      ],
      pronunciation: [
        {
          sound: 'juggle /ˈdʒʌɡ.əl/',
          ipa: '/ˈdʒʌɡ.əl/',
          tip: { vi: 'Âm đầu /dʒ/ bật rõ: JẮG-gồl.', en: 'Start with a clear /dʒ/: JUH-guhl.' },
          example: 'juggle · trade-off · split responsibilities',
        },
      ],
      audioLines: [
        'For many working adults, the hardest part is not working hard—it is juggling everything at once.',
        'When I bring work stress home, I am physically there, yet I am not truly present.',
        'My partner and I realized we needed to split household responsibilities more fairly.',
        'Sometimes career choices involve a trade-off, like skipping overtime to make family dinner.',
        'Success feels empty if the people you love only get your leftover energy.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu và chú ý cụm "leftover energy" và "trade-off".', en: 'Listen to all 5 lines, noting "trade-off" and "be present".' },
        { vi: 'Thu âm 2–3 câu về cách bạn giữ sự hiện diện bên gia đình.', en: 'Record 2–3 sentences on staying present with family.' },
      ],
      voicePromptEn: 'Juggling work and family is tough, so I try to put my phone away at dinner and be truly present.',
      voicePromptVi: 'Xoay xở giữa công việc và gia đình không dễ, nên tôi cố cất điện thoại lúc ăn tối để hiện diện trọn vẹn.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe hội thoại thương lượng lịch làm việc linh hoạt!', en: 'Day 2: Listening to negotiating flexible work hours!' },
    },
    {
      dayNumber: 2,
      slug: 'negotiating-flexible-arrangements',
      title: { vi: 'Thương lượng Lịch làm việc Linh hoạt (Flexible Work)', en: 'Negotiating Flexible Work Arrangements' },
      subtitle: { vi: 'hybrid schedule, flexible hours, core hours, commute', en: 'Propose remote or flexible hours professionally' },
      goal: {
        vi: 'Nghe hiểu cách đề xuất làm việc linh hoạt hoặc hybrid mà vẫn đảm bảo hiệu suất công việc.',
        en: 'Understand how to propose flexible or hybrid schedules while proving reliability.',
      },
      intro: {
        vi: 'Xin làm việc linh hoạt không phải là xin làm ít đi, mà là làm việc thông minh hơn để vừa hoàn thành KPI vừa chăm lo gia đình.',
        en: 'Requesting flexibility is not asking to work less—it is proposing a smarter schedule that protects output and family time.',
      },
      vocab: [
        { en: 'flexible hours', ipa: '/ˈflek.sə.bəl ˈaʊ.ɚz/', vi: 'giờ làm việc linh hoạt', example: 'Flexible hours let me drop my daughter off at school.', exampleVi: 'Giờ làm linh hoạt giúp tôi đưa con gái đi học.' },
        { en: 'hybrid schedule', ipa: '/ˈhaɪ.brɪd ˈskedʒ.uːl/', vi: 'lịch làm việc kết hợp (lên văn phòng + tại nhà)', example: 'A hybrid schedule saves me five hours of commuting each week.', exampleVi: 'Lịch làm việc kết hợp giúp tôi tiết kiệm 5 tiếng đi lại mỗi tuần.' },
        { en: 'core hours', ipa: '/kɔːr ˈaʊ.ɚz/', vi: 'khung giờ làm việc cốt lõi (bắt buộc có mặt)', example: 'Everyone stays online during core hours from ten to three.', exampleVi: 'Mọi người đều trực tuyến trong khung giờ cốt lõi từ 10 giờ đến 3 giờ.' },
      ],
      patterns: [
        {
          en: 'Would it be possible to shift my hours slightly—say, eight to four—while still covering all core hours?',
          vi: 'Tôi có thể dời giờ làm một chút—ví dụ 8 giờ đến 4 giờ—mà vẫn đảm bảo khung giờ cốt lõi được không?',
        },
      ],
      pronunciation: [
        {
          sound: 'hybrid /ˈhaɪ.brɪd/',
          ipa: '/ˈhaɪ.brɪd/',
          tip: { vi: 'Nhấn âm đầu HY: HAI-brịd.', en: 'Stress HY: HY-brid.' },
          example: 'hybrid schedule · core hours · flexible',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Do you have a minute? I wanted to ask about shifting my work schedule next month.' },
        { speaker: 'B', text: 'Sure, what did you have in mind?' },
        { speaker: 'A', text: 'With school pickups, working eight to four and doing two hybrid days from home would really help.' },
        { speaker: 'B', text: 'As long as you are available during our core hours from ten to three, that sounds totally doable.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm quiz.', en: 'Listen and complete the quiz.' },
        { vi: 'Thu âm câu đề xuất lịch làm việc linh hoạt với sếp.', en: 'Record a polite request for flexible hours.' },
      ],
      voicePromptEn: 'Would it be possible to work a hybrid schedule twice a week while covering all core hours?',
      voicePromptVi: 'Tôi có thể làm việc kết hợp tại nhà hai buổi một tuần mà vẫn đảm bảo đủ khung giờ cốt lõi không?',
      nextDayTeaser: { vi: 'Ngày 3: Nghe cách chia sẻ việc nhà & chăm sóc gia đình công bằng!', en: 'Day 3: Listening to sharing chores & family logistics!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w144d2-q1',
            question: { vi: 'Người A muốn điều chỉnh lịch làm việc như thế nào?', en: 'What schedule change does Speaker A request?' },
            options: ['Working 8 to 4 and two hybrid days from home', 'Taking Fridays off completely', 'Working only at night'],
            correctIndex: 0,
            explanation: { vi: 'Làm từ 8h–16h và 2 ngày làm tại nhà.', en: 'Working 8 to 4 with two hybrid days.' },
          },
          {
            id: 'w144d2-q2',
            question: { vi: 'Điều kiện của người B là gì?', en: 'What is Speaker B’s condition?' },
            options: ['Available during core hours from 10 to 3', 'A 10% pay cut', 'No vacation this year'],
            correctIndex: 0,
            explanation: { vi: 'Có mặt trong khung giờ cốt lõi từ 10 giờ đến 3 giờ.', en: 'Available during core hours from 10 to 3.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'sharing-the-mental-load',
      title: { vi: 'Chia sẻ Gánh nặng Vô hình trong Gia đình', en: 'Sharing Household Chores & the Mental Load' },
      subtitle: { vi: 'mental load, take turns, pitch in, coordinate', en: 'Talk openly about fair teamwork at home' },
      goal: {
        vi: 'Nghe hiểu khái niệm "mental load" (gánh nặng nhớ việc vặt trong nhà) và cách bàn bạc phân chia công việc êm ấm.',
        en: 'Discuss the "mental load" and coordinate household duties fairly without resentment.',
      },
      intro: {
        vi: 'Không chỉ là ai rửa bát, mà còn là ai phải nhớ mua sữa, đóng tiền điện, đặt lịch khám cho con—đó gọi là "mental load". Ngày 3 giúp bạn trao đổi điều này thật khéo léo.',
        en: 'Beyond doing chores, remembering appointments and groceries is called the "mental load." Day 3 helps you discuss teamwork at home smoothly.',
      },
      vocab: [
        { en: 'mental load', ipa: '/ˈmen.təl loʊd/', vi: 'gánh nặng tinh thần (nhớ và lên kế hoạch mọi việc trong nhà)', example: 'Using a shared calendar reduced the mental load for both of us.', exampleVi: 'Dùng chung lịch giúp giảm gánh nặng nhớ việc cho cả hai chúng tôi.' },
        { en: 'pitch in', ipa: '/pɪtʃ ɪn/', vi: 'chung tay góp sức', example: 'Everyone in the family pitches in on Sunday mornings.', exampleVi: 'Mọi người trong nhà đều chung tay dọn dẹp vào sáng Chủ Nhật.' },
        { en: 'take turns', ipa: '/teɪk tɝːnz/', vi: 'thay phiên nhau', example: 'We take turns cooking dinner on weekdays.', exampleVi: 'Chúng tôi thay phiên nhau nấu bữa tối vào các ngày trong tuần.' },
      ],
      patterns: [
        {
          en: 'Instead of one person carrying the whole mental load, what if we [use a shared list / take turns]?',
          vi: 'Thay vì một người gánh hết mọi việc lặt vặt, sao mình không [dùng danh sách chung / thay phiên nhau]?',
        },
      ],
      pronunciation: [
        {
          sound: 'pitch in · take turns',
          ipa: '/pɪtʃ ɪn · teɪk tɝːnz/',
          tip: { vi: 'Nối mượt "pi-chin" và bật rõ âm /z/ cuối "turns".', en: 'Link "pi-chin" and keep final /z/ in "turns".' },
          example: 'pitch in · take turns · mental load',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I feel like I am constantly keeping track of groceries, bills, and school forms.' },
        { speaker: 'B', text: 'You mean the mental load? I did not realize how much you were carrying.' },
        { speaker: 'A', text: 'Yeah, it is exhausting on top of my full-time job.' },
        { speaker: 'B', text: 'Let us split it clearly: I will own groceries and school emails, and we can take turns cooking.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm quiz.', en: 'Listen and complete the quiz.' },
        { vi: 'Thu âm 2 câu về cách phân chia việc nhà công bằng.', en: 'Record 2 sentences on sharing household duties fairly.' },
      ],
      voicePromptEn: 'Let us use a shared calendar and take turns cooking so neither of us carries the whole mental load.',
      voicePromptVi: 'Mình dùng lịch chung và thay phiên nhau nấu ăn nhé để không ai phải gánh hết mọi việc.',
      nextDayTeaser: { vi: 'Ngày 4: Nghe cách xử lý cảm giác áy náy (Guilt) khi vừa làm vừa chăm nhà!', en: 'Day 4: Listening to letting go of work-family guilt!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w144d3-q1',
            question: { vi: 'Người A thấy mệt mỏi vì điều gì?', en: 'What has been exhausting Speaker A?' },
            options: ['Commuting in traffic', 'Carrying the mental load of groceries, bills, and forms', 'Cooking every weekend'],
            correctIndex: 1,
            explanation: { vi: 'Gánh nặng nhớ và lo hết mọi việc như đi chợ, hóa đơn, giấy tờ trường học.', en: 'Carrying the mental load on top of a full-time job.' },
          },
          {
            id: 'w144d3-q2',
            question: { vi: 'Người B đề nghị nhận hẳn phần việc nào?', en: 'What does Speaker B offer to own completely?' },
            options: ['Groceries and school emails', 'Paying all bills only', 'Weekend cleaning'],
            correctIndex: 0,
            explanation: { vi: 'Nhận lo việc đi chợ và theo dõi email trường học.', en: 'Groceries and school emails.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'letting-go-of-guilt',
      title: { vi: 'Buông bỏ Cảm giác Áy náy & Chấp nhận "Đủ tốt"', en: 'Letting Go of Guilt & Embracing "Good Enough"' },
      subtitle: { vi: 'burn the candle at both ends, good enough, guilt-free, Season of life', en: 'Talk about realistic standards in busy seasons' },
      goal: {
        vi: 'Nghe hiểu cách chấp nhận sự hoàn hảo vừa đủ trong từng giai đoạn cuộc sống để không kiệt sức.',
        en: 'Discuss dropping perfectionism and enjoying guilt-free balance in busy life seasons.',
      },
      intro: {
        vi: 'Bạn không thể vừa là nhân viên xuất sắc 100%, vừa nấu 3 món cầu kỳ mỗi tối, vừa ngủ đủ 8 tiếng mỗi ngày. Ngày 4 giúp bạn nói về sự ưu tiên thông minh.',
        en: 'You cannot give 100% to every single role every day. Day 4 covers dropping guilt and choosing what matters most right now.',
      },
      vocab: [
        { en: 'burn the candle at both ends', ipa: '/bɝːn ðə ˈkæn.dəl æt boʊθ endz/', vi: 'làm việc quá sức từ sáng sớm đến đêm khuya', example: 'Trying to do everything perfectly means burning the candle at both ends.', exampleVi: 'Cố làm mọi thứ hoàn hảo nghĩa là đang vắt kiệt sức mình.' },
        { en: 'season of life', ipa: '/ˈsiː.zən ʌv laɪf/', vi: 'giai đoạn của cuộc đời', example: 'In this season of life, family health comes before a promotion.', exampleVi: 'Ở giai đoạn này, sức khỏe gia đình quan trọng hơn thăng chức.' },
        { en: 'guilt-free', ipa: '/ˌɡɪltˈfriː/', vi: 'không còn cảm giác áy náy, tội lỗi', example: 'Ordering takeout on busy Fridays is a guilt-free lifesaver.', exampleVi: 'Đặt đồ ăn ngoài vào thứ Sáu bận rộn là cứu cánh không cần phải áy náy.' },
      ],
      patterns: [
        {
          en: 'In this season of life, I am learning to accept "good enough" instead of burning the candle at both ends.',
          vi: 'Ở giai đoạn này của cuộc sống, tôi đang học cách chấp nhận mức "đủ tốt" thay vì vắt kiệt sức mình.',
        },
      ],
      pronunciation: [
        {
          sound: 'guilt-free /ˌɡɪltˈfriː/',
          ipa: '/ˌɡɪltˈfriː/',
          tip: { vi: 'Chữ "u" câm trong "guilt": GILT-fri.', en: 'The "u" in "guilt" is silent: GILT-free.' },
          example: 'guilt-free · season of life · good enough',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I feel so guilty whenever I order takeout instead of cooking a fresh dinner.' },
        { speaker: 'B', text: 'Why? You are raising a toddler and leading a team—do not burn the candle at both ends!' },
        { speaker: 'A', text: 'I guess I still compare myself to people who seem to do it all.' },
        { speaker: 'B', text: 'In this season of life, "good enough" is more than enough. Enjoy a guilt-free Friday!' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm quiz.', en: 'Listen and complete the quiz.' },
        { vi: 'Thu âm 2 câu về việc cho phép bản thân nghỉ ngơi không áy náy.', en: 'Record 2 sentences on embracing guilt-free shortcuts.' },
      ],
      voicePromptEn: 'In this season of life, I am learning to accept good enough instead of burning the candle at both ends.',
      voicePromptVi: 'Ở giai đoạn này, tôi đang học cách chấp nhận mức đủ tốt thay vì vắt kiệt sức mình.',
      nextDayTeaser: { vi: 'Ngày 5: Nói liền mạch 90 giây về triết lý cân bằng gia đình & sự nghiệp!', en: 'Day 5: 90-second monologue on work-family balance!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w144d4-q1',
            question: { vi: 'Người A hay cảm thấy áy náy về chuyện gì?', en: 'What does Speaker A feel guilty about?' },
            options: ['Missing work deadlines', 'Ordering takeout instead of cooking fresh', 'Taking a vacation'],
            correctIndex: 1,
            explanation: { vi: 'Đặt đồ ăn ngoài thay vì tự nấu bữa tối.', en: 'Ordering takeout instead of cooking.' },
          },
          {
            id: 'w144d4-q2',
            question: { vi: 'Người B khuyên người A điều gì?', en: 'What does Speaker B advise?' },
            options: ['Cook on Sundays only', 'Accept "good enough" and enjoy a guilt-free Friday', 'Hire a personal chef'],
            correctIndex: 1,
            explanation: { vi: 'Chấp nhận mức "đủ tốt" và tận hưởng thứ Sáu không áy náy.', en: 'Accept "good enough" and enjoy a guilt-free Friday.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'work-family-balance-monologue',
      title: { vi: 'Bài nói 90 giây: Giữ nhịp Gia đình & Sự nghiệp', en: '90-Second Talk: Balancing Family & Career' },
      subtitle: { vi: 'Kết hợp ranh giới, chia sẻ việc nhà & hiện diện trọn vẹn', en: 'Combine boundaries, teamwork, and presence' },
      goal: {
        vi: 'Trình bày 60–90 giây về quan điểm cân bằng giữa gia đình và công việc ở trình độ B1.',
        en: 'Deliver a 60–90 second talk on how you balance career growth and family life.',
      },
      intro: {
        vi: 'Tổng hợp từ vựng Tuần 144 thành bài nói sâu sắc, thực tế.',
        en: 'Combine Week 144’s vocabulary into a thoughtful, grounded monologue.',
      },
      vocab: [
        { en: 'non-negotiable', ipa: '/ˌnɑːn.nəˈɡoʊ.ʃə.bəl/', vi: 'điều bất di bất dịch, không thể thương lượng', example: 'Sunday family lunch is non-negotiable for me.', exampleVi: 'Bữa trưa gia đình ngày Chủ Nhật là điều bất di bất dịch với tôi.' },
      ],
      patterns: [
        {
          en: 'Balance does not mean doing everything perfectly; it means protecting what is non-negotiable.',
          vi: 'Cân bằng không có nghĩa là làm hoàn hảo mọi thứ; mà là bảo vệ những điều bất di bất dịch.',
        },
      ],
      pronunciation: [
        {
          sound: 'non-negotiable /ˌnɑːn.nəˈɡoʊ.ʃə.bəl/',
          ipa: '/ˌnɑːn.nəˈɡoʊ.ʃə.bəl/',
          tip: { vi: 'Nhấn âm GO: non-nờ-GÔU-shờ-bồl.', en: 'Stress GO: nahn-nuh-GOH-shuh-buhl.' },
          example: 'non-negotiable · trade-off · present',
        },
      ],
      audioLines: [
        'Balancing family and career is an ongoing adjustment rather than a fixed formula.',
        'When you try to do everything alone, you end up burning the candle at both ends.',
        'At work, having flexible hours or a hybrid schedule makes daily logistics much smoother.',
        'At home, splitting responsibilities and sharing the mental load prevents quiet resentment.',
        'Most importantly, protecting non-negotiable family dinners helps me stay truly present.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần.', en: 'Listen to the model talk twice.' },
        { vi: 'Thu âm bài nói 60–90 giây về cách bạn cân bằng công việc và gia đình.', en: 'Record your 60–90 second talk on balancing work and family.' },
      ],
      voicePromptEn: 'Balance means protecting non-negotiable family time, splitting responsibilities at home, and staying present.',
      voicePromptVi: 'Cân bằng nghĩa là bảo vệ thời gian gia đình bất di bất dịch, chia sẻ việc nhà và hiện diện trọn vẹn.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ về Gia đình & Sự nghiệp!', en: 'Day 6: Speed Drill on Family & Career!' },
    },
    {
      dayNumber: 6,
      slug: 'week144-speed-drill',
      title: { vi: 'Phản xạ nhanh: Cân bằng Gia đình & Công việc', en: 'Speed Drill: Family & Career Balance' },
      subtitle: { vi: 'Trả lời dứt khoát trong 5–6 giây', en: 'Respond smoothly in 5–6 seconds' },
      goal: {
        vi: 'Phản xạ nhanh về giờ làm linh hoạt, chia sẻ gánh nặng việc nhà và cách giữ hiện diện.',
        en: 'Answer rapidly about flexible work, mental load, and protecting family time.',
      },
      intro: {
        vi: '5 câu hỏi thực tế về cuộc sống công sở và gia đình—trả lời gọn gàng trong 5–6 giây nhé!',
        en: '5 practical questions on work and home life—answer crisply within 5–6 seconds!',
      },
      vocab: [
        { en: 'quality over quantity', ipa: '/ˈkwɑː.lə.ti ˈoʊ.vɚ ˈkwɑːn.tə.ti/', vi: 'chất lượng hơn số lượng', example: 'With busy jobs, we focus on quality over quantity.', exampleVi: 'Khi công việc bận rộn, chúng tôi chú trọng chất lượng hơn số lượng.' },
      ],
      patterns: [
        {
          en: 'Even on busy weeks, we focus on quality over quantity by [eating dinner phone-free].',
          vi: 'Ngay cả tuần bận, chúng tôi chú trọng chất lượng hơn số lượng bằng cách [ăn tối không điện thoại].',
        },
      ],
      pronunciation: [
        {
          sound: 'quality · quantity',
          ipa: '/ˈkwɑː.lə.ti · ˈkwɑːn.tə.ti/',
          tip: { vi: 'Phân biệt rõ "KWO-lờ-ti" (chất lượng) và "KWON-tờ-ti" (số lượng).', en: 'Keep "KWOH-luh-tee" and "KWON-tuh-tee" distinct.' },
          example: 'quality over quantity · hybrid · juggle',
        },
      ],
      audioLines: [
        'How do you stay present with family after a busy workday? I put my phone away during dinner!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành cả 5 câu Speed Drill đúng giờ.', en: 'Complete all 5 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'Even on busy weeks, we focus on quality over quantity by having phone-free family dinners.',
      voicePromptVi: 'Ngay cả những tuần bận, chúng tôi chú trọng chất lượng hơn số lượng bằng bữa tối gia đình không điện thoại.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai bàn bạc phân chia lịch gia đình & công việc!', en: 'Day 7: Role-play coordinating family and work schedules!' },
      speedDrill: [
        {
          id: 'w144-sd1',
          questionEn: 'What does "juggling work and family" mean to you?',
          questionVi: 'Việc "xoay xở giữa công việc và gia đình" có nghĩa là gì với bạn?',
          responseSeconds: 5,
          modelAnswerEn: 'It means managing career deadlines while still being present for the people you love.',
          hintVi: 'Dùng "be present".',
        },
        {
          id: 'w144-sd2',
          questionEn: 'How can a hybrid schedule help working parents or caregivers?',
          questionVi: 'Lịch làm việc kết hợp (hybrid) giúp ích gì cho người chăm lo gia đình?',
          responseSeconds: 6,
          modelAnswerEn: 'It cuts commuting time and makes school pickups or family errands much easier.',
          hintVi: 'Nêu lợi ích giảm thời gian đi lại.',
        },
        {
          id: 'w144-sd3',
          questionEn: 'What is one way to share the mental load at home?',
          questionVi: 'Một cách để chia sẻ gánh nặng vô hình trong nhà là gì?',
          responseSeconds: 5,
          modelAnswerEn: 'Use a shared calendar and assign clear owners for groceries, bills, and cooking.',
          hintVi: 'Dùng "shared calendar" hoặc "take turns".',
        },
        {
          id: 'w144-sd4',
          questionEn: 'Why should we avoid burning the candle at both ends?',
          questionVi: 'Tại sao ta nên tránh làm việc quá sức từ sáng đến đêm?',
          responseSeconds: 5,
          modelAnswerEn: 'Because it leads to burnout and leaves only leftover energy for your family.',
          hintVi: 'Dùng "burnout" hoặc "leftover energy".',
        },
        {
          id: 'w144-sd5',
          questionEn: 'What is one non-negotiable family habit you protect?',
          questionVi: 'Một thói quen gia đình bất di bất dịch mà bạn luôn giữ là gì?',
          responseSeconds: 5,
          modelAnswerEn: 'Having a phone-free Sunday lunch together is non-negotiable in my home.',
          hintVi: 'Dùng "non-negotiable".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week144-roleplay',
      title: { vi: 'Nhập vai: Bàn bạc Lịch tuần & Chia sẻ Việc nhà', en: 'Role-Play: Coordinating a Busy Week Together' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng người thân Alex', en: '8-turn weekly planning chat with Alex' },
      goal: {
        vi: 'Thương lượng lịch làm việc bận rộn, chia sẻ trách nhiệm công bằng và thống nhất thời gian gia đình không điện thoại.',
        en: 'Coordinate a busy week, divide household duties fairly, and protect quality family time with Alex.',
      },
      intro: {
        vi: 'Tuần tới cả bạn và Alex đều có lịch họp dày đặc. Hãy cùng ngồi lại 5 phút tối Chủ Nhật để phân chia việc nhà và giữ sự cân bằng nhé!',
        en: 'Next week is packed for both you and Alex. Sit down Sunday evening to split chores and protect your family time.',
      },
      vocab: [
        { en: 'divide and conquer', ipa: '/dɪˈvaɪd ænd ˈkɑːŋ.kɚ/', vi: 'chia việc ra cùng giải quyết', example: 'Let us divide and conquer the errands this weekend.', exampleVi: 'Cuối tuần này mình chia việc vặt ra làm cho nhanh nhé.' },
      ],
      patterns: [
        {
          en: 'If you cover [Tuesday’s pickup], I will take [Thursday’s] and handle dinner both nights.',
          vi: 'Nếu bạn lo [đón con thứ Ba], mình sẽ nhận [thứ Năm] và lo bữa tối cả hai hôm.',
        },
      ],
      pronunciation: [
        {
          sound: 'conquer /ˈkɑːŋ.kɚ/',
          ipa: '/ˈkɑːŋ.kɚ/',
          tip: { vi: 'Đọc là KONG-kờ, chữ "qu" đọc là /k/.', en: 'Say KONG-kuhr (the "qu" sounds like /k/).' },
          example: 'divide and conquer · mental load · non-negotiable',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Next week looks intense—I have late client calls on Monday and Wednesday.' },
        { speaker: 'B', text: 'Thanks for flagging that early! I can work hybrid on Monday and handle dinner.' },
        { speaker: 'A', text: 'Awesome. And I will take care of groceries and Thursday’s errands.' },
        { speaker: 'B', text: 'Perfect—let us keep Friday evening completely work-free!' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai cùng Alex và tự chấm điểm.', en: 'Complete the 8-turn role-play with Alex and self-rate.' },
      ],
      voicePromptEn: 'Let us divide and conquer next week: I will handle groceries and Monday’s dinner, and let us keep Friday night phone-free.',
      voicePromptVi: 'Tuần sau mình chia việc ra làm nhé: mình lo đi chợ và bữa tối thứ Hai, còn tối thứ Sáu giữ không điện thoại.',
      nextDayTeaser: { vi: 'Tuần 145: Mục tiêu 5 năm & Phát triển bản thân!', en: 'Week 145: 5-Year Goals & Personal Growth!' },
      rolePlay: {
        scenario: { vi: 'Lên kế hoạch tuần bận rộn và chia sẻ việc nhà cùng người bạn đời/người thân Alex.', en: 'Sunday evening check-in with Alex to coordinate a busy week.' },
        partnerName: 'Alex',
        learnerRole: 'Chính bạn (Partner)',
        lines: [
          { speaker: 'partner', en: 'Hey, before Monday hits, let us look at next week’s schedule. I have two late meetings on Tuesday and Thursday.', vi: 'Này, trước khi sang thứ Hai, mình xem qua lịch tuần tới nhé. Thứ Ba và thứ Năm mình có hai cuộc họp muộn.' },
          { speaker: 'learner', en: 'Thanks for letting me know early! My week is busy too, so let us divide and conquer.', vi: 'Cảm ơn đã báo sớm nhé! Tuần của mình cũng bận, nên mình chia việc ra xử lý nhé.', hint: { vi: 'Dùng "divide and conquer" hoặc "split responsibilities".', en: 'Use "divide and conquer" or "split responsibilities".' } },
          { speaker: 'partner', en: 'Sounds good. Can you cover cooking or errands on Tuesday if I take Monday and Wednesday?', vi: 'Hợp lý đấy. Bạn lo nấu ăn hoặc việc vặt thứ Ba được không, còn mình nhận thứ Hai và thứ Tư?' },
          { speaker: 'learner', en: 'Deal! I can work a hybrid schedule on Tuesday, which saves my commute and makes dinner easy.', vi: 'Chốt luôn! Thứ Ba mình có thể làm tại nhà, đỡ tốn thời gian đi lại nên nấu bữa tối rất nhẹ nhàng.', hint: { vi: 'Dùng "hybrid schedule" và "commute".', en: 'Mention "hybrid schedule" and "commute".' } },
          { speaker: 'partner', en: 'Also, I noticed you were carrying most of the mental load with bills and groceries lately—want me to own groceries this week?', vi: 'À, mình thấy dạo này bạn gánh phần lớn việc nhớ hóa đơn và đi chợ—tuần này để mình nhận hẳn phần đi chợ nhé?' },
          { speaker: 'learner', en: 'Yes, please—that takes a huge weight off! Let us also keep our guilt-free takeout option for Friday.', vi: 'Quá tuyệt luôn—đỡ nặng đầu hẳn! Thứ Sáu mình vẫn giữ phương án đặt đồ ăn ngoài cho thoải mái nhé.', hint: { vi: 'Dùng "guilt-free".', en: 'Use "guilt-free".' } },
          { speaker: 'partner', en: 'Definitely! And what about our non-negotiable family time?', vi: 'Chắc chắn rồi! Còn thời gian gia đình bất di bất dịch của mình thì sao?' },
          { speaker: 'learner', en: 'Sunday lunch and Saturday morning walks stay non-negotiable—phones away so we can be truly present.', vi: 'Bữa trưa Chủ Nhật và đi bộ sáng thứ Bảy vẫn bất di bất dịch—cất điện thoại để hiện diện trọn vẹn nhé.', hint: { vi: 'Dùng "non-negotiable" và "be present".', en: 'Use "non-negotiable" and "be present".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w144-c1', label: { vi: 'Phân chia trách nhiệm & việc nhà rõ ràng', en: 'Divided responsibilities clearly' }, description: { vi: 'Dùng tự nhiên divide and conquer, mental load, hybrid schedule.', en: 'Used key phrases naturally.' }, maxPoints: 5 },
        { id: 'w144-c2', label: { vi: 'Bảo vệ thời gian gia đình không thỏa hiệp', en: 'Protected non-negotiable family time' }, description: { vi: 'Chốt được lịch sinh hoạt chung và thái độ hiện diện trọn vẹn.', en: 'Committed to quality family time.' }, maxPoints: 5 },
        { id: 'w144-c3', label: { vi: 'Phát âm rõ ràng, ngữ điệu hợp tác', en: 'Clear pronunciation & collaborative tone' }, description: { vi: 'Đọc đúng hybrid, guilt-free, non-negotiable.', en: 'Accurate stress and warm tone.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_145 = buildWeekLessons({
  weekNumber: 145,
  level: 'Level A2→B1',
  weekTitleVi: 'Mục tiêu 5 năm & Phát triển bản thân',
  weekTitleEn: '5-Year Goals & Personal Growth',
  days: [
    {
      dayNumber: 1,
      slug: 'envisioning-five-year-goals',
      title: { vi: 'Hình dung Mục tiêu 5 năm & Giá trị Cốt lõi', en: 'Envisioning 5-Year Goals & Core Values' },
      subtitle: { vi: 'long-term vision, core values, milestone, fulfill, align with', en: 'Connect long-term goals with what truly matters' },
      goal: {
        vi: 'Trình bày tầm nhìn 5 năm tới gắn liền với giá trị cốt lõi cá nhân ở trình độ B1.',
        en: 'Articulate your 5-year vision and explain how it aligns with your core values.',
      },
      intro: {
        vi: 'Câu hỏi "Where do you see yourself in five years?" không chỉ xuất hiện khi phỏng vấn mà còn giúp ta định hướng cuộc đời. Tuần 145 giúp bạn trả lời câu hỏi lớn này đầy thuyết phục.',
        en: '"Where do you see yourself in five years?" is both a classic interview question and a life compass. Week 145 helps you answer it with clarity.',
      },
      vocab: [
        { en: 'long-term vision', ipa: '/ˌlɔːŋˈtɝːm ˈvɪʒ.ən/', vi: 'tầm nhìn dài hạn', example: 'My long-term vision is to lead a product team while mentoring juniors.', exampleVi: 'Tầm nhìn dài hạn của tôi là dẫn dắt một nhóm sản phẩm và hướng dẫn các bạn trẻ.' },
        { en: 'align with', ipa: '/əˈlaɪn wɪð/', vi: 'phù hợp với, đồng điệu với', example: 'I want a career path that aligns with my core values.', exampleVi: 'Tôi muốn một con đường sự nghiệp phù hợp với giá trị cốt lõi của mình.' },
        { en: 'milestone', ipa: '/ˈmaɪl.stoʊn/', vi: 'cột mốc quan trọng', example: 'Earning my B1 English certificate is a key milestone this year.', exampleVi: 'Đạt chứng chỉ tiếng Anh B1 là cột mốc quan trọng năm nay.' },
        { en: 'fulfilling', ipa: '/fʊlˈfɪl.ɪŋ/', vi: 'mang lại cảm giác trọn vẹn, ý nghĩa', example: 'Helping students grow is deeply fulfilling work.', exampleVi: 'Giúp học viên tiến bộ là công việc rất ý nghĩa.' },
      ],
      patterns: [
        {
          en: 'Over the next five years, my goal is to [reach this milestone] in a way that aligns with my [core values].',
          vi: 'Trong 5 năm tới, mục tiêu của tôi là [đạt cột mốc này] theo cách phù hợp với [giá trị cốt lõi] của mình.',
        },
      ],
      pronunciation: [
        {
          sound: 'align /əˈlaɪn/',
          ipa: '/əˈlaɪn/',
          tip: { vi: 'Chữ "g" câm hoàn toàn: ờ-LAIN.', en: 'The "g" is completely silent: uh-LYN.' },
          example: 'align with · milestone · fulfilling',
        },
      ],
      audioLines: [
        'When people ask about my five-year goals, I start with my core values rather than just job titles.',
        'My long-term vision is to grow into a senior specialist role that feels genuinely fulfilling.',
        'I also want my career to align with having time for family and health.',
        'To get there, I broke the five years down into clear yearly milestones.',
        'Every big goal becomes realistic when you connect it to small steps today.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu và chú ý chữ "g" câm trong "align".', en: 'Listen to the 5 lines, noting the silent "g" in "align".' },
        { vi: 'Thu âm 2–3 câu về tầm nhìn 5 năm tới của bạn.', en: 'Record 2–3 sentences about your own 5-year vision.' },
      ],
      voicePromptEn: 'Over the next five years, my long-term vision is to build a fulfilling career that aligns with my family values.',
      voicePromptVi: 'Trong 5 năm tới, tầm nhìn của tôi là xây dựng sự nghiệp ý nghĩa và phù hợp với giá trị gia đình.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe hội thoại về lộ trình nâng cao kỹ năng (Upskilling)!', en: 'Day 2: Listening to upskilling & career growth!' },
    },
    {
      dayNumber: 2,
      slug: 'upskilling-and-lifelong-learning',
      title: { vi: 'Nâng cấp Kỹ năng & Học tập Suốt đời', en: 'Upskilling & Lifelong Learning' },
      subtitle: { vi: 'upskill, step out of my comfort zone, mentor, adaptable', en: 'Discuss learning plans and staying adaptable' },
      goal: {
        vi: 'Nghe hiểu cách trao đổi về kế hoạch học thêm kỹ năng mới, tìm người cố vấn và bước ra khỏi vùng an toàn.',
        en: 'Understand conversations about upskilling, finding mentors, and stepping outside your comfort zone.',
      },
      intro: {
        vi: 'Thị trường việc làm thay đổi nhanh, nên học hỏi liên tục ("lifelong learning") là chìa khóa. Ngày 2 giúp bạn nói trôi chảy về lộ trình phát triển bản thân.',
        en: 'Industries evolve fast, making lifelong learning essential. Day 2 covers upskilling, mentorship, and growth.',
      },
      vocab: [
        { en: 'step out of one’s comfort zone', ipa: '/step aʊt ʌv wʌnz ˈkʌm.fɚt zoʊn/', vi: 'bước ra khỏi vùng an toàn', example: 'Presenting in English forced me to step out of my comfort zone.', exampleVi: 'Thuyết trình bằng tiếng Anh buộc tôi phải bước ra khỏi vùng an toàn.' },
        { en: 'upskill', ipa: '/ˈʌp.skɪl/', vi: 'nâng cao / học thêm kỹ năng mới', example: 'I am taking a data analytics course to upskill this quarter.', exampleVi: 'Quý này tôi đang học khóa phân tích dữ liệu để nâng cấp kỹ năng.' },
        { en: 'adaptable', ipa: '/əˈdæp.tə.bəl/', vi: 'dễ thích nghi, linh hoạt', example: 'Staying adaptable matters more than knowing every tool today.', exampleVi: 'Khả năng thích nghi quan trọng hơn việc biết mọi công cụ hiện tại.' },
      ],
      patterns: [
        {
          en: 'To stay adaptable, I plan to upskill in [area] and step out of my comfort zone by [action].',
          vi: 'Để giữ khả năng thích nghi, tôi dự định nâng cấp kỹ năng ở [lĩnh vực] và bước ra khỏi vùng an toàn bằng cách [hành động].',
        },
      ],
      pronunciation: [
        {
          sound: 'comfort /ˈkʌm.fɚt/',
          ipa: '/ˈkʌm.fɚt/',
          tip: { vi: 'Đọc 2 âm tiết KẮM-fợt, không đọc là com-for-tờ.', en: 'Two syllables: KUHM-fuhrt.' },
          example: 'comfort zone · upskill · adaptable',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'What is one skill you want to focus on over the next year?' },
        { speaker: 'B', text: 'I really want to upskill in public speaking and leadership.' },
        { speaker: 'A', text: 'Nice! What pushed you in that direction?' },
        { speaker: 'B', text: 'I realized I need to step out of my comfort zone if I want to mentor newer teammates.' },
        { speaker: 'A', text: 'Totally—staying adaptable is the best way to grow.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm quiz.', en: 'Listen and complete the comprehension quiz.' },
        { vi: 'Thu âm 2 câu về kỹ năng bạn muốn nâng cấp trong năm nay.', en: 'Record 2 sentences about a skill you want to upskill in.' },
      ],
      voicePromptEn: 'To stay adaptable, I want to upskill in English communication and step out of my comfort zone.',
      voicePromptVi: 'Để dễ thích nghi, tôi muốn nâng cấp kỹ năng giao tiếp tiếng Anh và bước ra khỏi vùng an toàn.',
      nextDayTeaser: { vi: 'Ngày 3: Nghe cách đặt mục tiêu SMART & theo dõi tiến độ!', en: 'Day 3: Listening to turning big dreams into actionable steps!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w145d2-q1',
            question: { vi: 'Người B muốn nâng cấp kỹ năng gì trong năm tới?', en: 'What does Speaker B want to upskill in?' },
            options: ['Graphic design', 'Public speaking and leadership', 'Financial accounting'],
            correctIndex: 1,
            explanation: { vi: 'Kỹ năng nói trước công chúng và lãnh đạo.', en: 'Public speaking and leadership.' },
          },
          {
            id: 'w145d2-q2',
            question: { vi: 'Tại sao người B muốn bước ra khỏi vùng an toàn?', en: 'Why does Speaker B want to step out of their comfort zone?' },
            options: ['To move abroad', 'To mentor newer teammates', 'To switch careers immediately'],
            correctIndex: 1,
            explanation: { vi: 'Để có thể hướng dẫn các thành viên mới.', en: 'To mentor newer teammates.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'turning-dreams-into-milestones',
      title: { vi: 'Biến Ước mơ lớn thành Cột mốc Cụ thể', en: 'Turning Big Visions into Concrete Milestones' },
      subtitle: { vi: 'actionable, measurable, review, course-correct', en: 'Break 5-year goals into quarterly checkpoints' },
      goal: {
        vi: 'Nghe hiểu cách chia nhỏ mục tiêu 5 năm thành các bước hành động khả thi và tự điều chỉnh hướng đi.',
        en: 'Understand how to break 5-year goals into measurable steps and course-correct along the way.',
      },
      intro: {
        vi: 'Mục tiêu 5 năm dễ bị bỏ quên nếu không có cột mốc theo quý ("quarterly milestones"). Ngày 3 giúp bạn nói về cách lập kế hoạch thực tế.',
        en: 'Five-year plans gather dust without quarterly checkpoints. Day 3 covers making big goals actionable and measurable.',
      },
      vocab: [
        { en: 'actionable', ipa: '/ˈæk.ʃən.ə.bəl/', vi: 'có thể hành động ngay, cụ thể', example: 'Turn vague wishes into actionable weekly tasks.', exampleVi: 'Biến những mong muốn mơ hồ thành đầu việc hằng tuần có thể làm ngay.' },
        { en: 'course-correct', ipa: '/ˈkɔːrs kəˈrekt/', vi: 'điều chỉnh lại hướng đi', example: 'Checking in every three months helps you course-correct early.', exampleVi: 'Kiểm tra mỗi ba tháng giúp bạn điều chỉnh hướng đi kịp thời.' },
        { en: 'measurable', ipa: '/ˈmeʒ.ɚ.ə.bəl/', vi: 'đo lường được', example: 'Set measurable targets so you can actually see progress.', exampleVi: 'Đặt mục tiêu đo lường được để bạn thấy rõ sự tiến bộ.' },
      ],
      patterns: [
        {
          en: 'To keep my five-year goal actionable, I set measurable quarterly milestones and course-correct if needed.',
          vi: 'Để mục tiêu 5 năm thực tế hơn, tôi đặt cột mốc đo lường theo quý và điều chỉnh hướng đi khi cần.',
        },
      ],
      pronunciation: [
        {
          sound: 'measurable /ˈmeʒ.ɚ.ə.bəl/',
          ipa: '/ˈmeʒ.ɚ.ə.bəl/',
          tip: { vi: 'Âm giữa là /ʒ/ giống trong "usually": ME-zhờ-rờ-bồl.', en: 'Middle sound is /ʒ/: MEZH-uhr-uh-buhl.' },
          example: 'measurable · actionable · course-correct',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Saying "I want to be fluent in English in five years" feels a bit vague.' },
        { speaker: 'B', text: 'True! How can we make it measurable and actionable?' },
        { speaker: 'A', text: 'Maybe finishing twenty minutes of speaking practice five days a week, plus quarterly reviews.' },
        { speaker: 'B', text: 'Love that. Quarterly reviews also let you course-correct if your schedule changes.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm quiz.', en: 'Listen and complete the quiz.' },
        { vi: 'Thu âm 2 câu biến một mục tiêu lớn thành bước hành động tuần này.', en: 'Record 2 sentences turning a big goal into this week’s action.' },
      ],
      voicePromptEn: 'To keep my five-year goal actionable, I set measurable quarterly milestones and course-correct as I go.',
      voicePromptVi: 'Để mục tiêu 5 năm thực tế hơn, tôi đặt cột mốc đo lường theo quý và điều chỉnh hướng đi dần.',
      nextDayTeaser: { vi: 'Ngày 4: Nghe cách nhìn nhận thất bại & sự thay đổi hướng đi!', en: 'Day 4: Listening to setbacks & redefining success!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w145d3-q1',
            question: { vi: 'Tại sao câu "muốn giỏi tiếng Anh trong 5 năm" hơi mơ hồ?', en: 'Why does "be fluent in five years" feel vague?' },
            options: ['It is too easy', 'It lacks measurable and actionable steps', 'Five years is too short'],
            correctIndex: 1,
            explanation: { vi: 'Thiếu các bước cụ thể và đo lường được.', en: 'It lacks measurable, actionable steps.' },
          },
          {
            id: 'w145d3-q2',
            question: { vi: 'Việc kiểm tra tiến độ theo quý giúp ích gì?', en: 'What do quarterly reviews help you do?' },
            options: ['Course-correct if your schedule changes', 'Skip daily practice', 'Avoid setting goals'],
            correctIndex: 0,
            explanation: { vi: 'Giúp điều chỉnh hướng đi kịp thời khi lịch trình thay đổi.', en: 'Course-correct if schedules change.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'setbacks-and-redefining-growth',
      title: { vi: 'Đối diện Trở ngại & Định nghĩa lại Thành công', en: 'Handling Setbacks & Redefining Growth' },
      subtitle: { vi: 'setback, pivot, resilience, in hindsight', en: 'Talk maturely about plans changing and lessons learned' },
      goal: {
        vi: 'Nghe hiểu cách nhìn nhận vấp ngã ("setback") như dữ liệu học hỏi và linh hoạt chuyển hướng ("pivot").',
        en: 'Discuss setbacks with resilience and explain when it makes sense to pivot.',
      },
      intro: {
        vi: 'Không có kế hoạch 5 năm nào đi theo một đường thẳng. Ngày 4 giúp bạn nói tự tin về khả năng phục hồi ("resilience") và sự trưởng thành qua thử thách.',
        en: 'No 5-year plan goes in a straight line. Day 4 gives you mature B1 language for resilience and pivoting.',
      },
      vocab: [
        { en: 'setback', ipa: '/ˈset.bæk/', vi: 'bước lùi, trở ngại tạm thời', example: 'Losing that contract felt like a major setback at the time.', exampleVi: 'Mất hợp đồng đó lúc ấy cảm giác như một bước lùi lớn.' },
        { en: 'resilience', ipa: '/rɪˈzɪl.jəns/', vi: 'sự kiên cường, khả năng phục hồi', example: 'Building resilience matters more than avoiding every mistake.', exampleVi: 'Rèn sự kiên cường quan trọng hơn việc né tránh mọi sai lầm.' },
        { en: 'pivot', ipa: '/ˈpɪv.ət/', vi: 'xoay trục, chuyển hướng linh hoạt', example: 'After two years in sales, she decided to pivot into UX design.', exampleVi: 'Sau hai năm làm kinh doanh, cô ấy quyết định chuyển hướng sang thiết kế UX.' },
      ],
      patterns: [
        {
          en: 'In hindsight, that setback pushed me to pivot toward something much more fulfilling.',
          vi: 'Nhìn lại thì trở ngại đó đã thúc đẩy tôi chuyển hướng sang điều ý nghĩa hơn nhiều.',
        },
      ],
      pronunciation: [
        {
          sound: 'resilience /rɪˈzɪl.jəns/',
          ipa: '/rɪˈzɪl.jəns/',
          tip: { vi: 'Nhấn âm 2 ZIL: rì-ZÍL-yầns.', en: 'Stress ZIL: rih-ZIL-yuhns.' },
          example: 'resilience · setback · pivot',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Did your career always follow the five-year plan you made after college?' },
        { speaker: 'B', text: 'Not at all! Facing a layoff in my twenties felt like a huge setback.' },
        { speaker: 'A', text: 'How did you handle that?' },
        { speaker: 'B', text: 'In hindsight, it built my resilience and pushed me to pivot into a field I actually love.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm quiz.', en: 'Listen and complete the quiz.' },
        { vi: 'Thu âm 2 câu về một bài học từ trở ngại trong quá khứ.', en: 'Record 2 sentences about a lesson from a past setback.' },
      ],
      voicePromptEn: 'In hindsight, that setback built my resilience and pushed me to pivot toward a better path.',
      voicePromptVi: 'Nhìn lại thì trở ngại đó đã rèn sự kiên cường và thúc đẩy tôi chuyển sang con đường tốt hơn.',
      nextDayTeaser: { vi: 'Ngày 5: Nói liền mạch 90 giây về tầm nhìn 5 năm của bạn!', en: 'Day 5: 90-second monologue on your 5-year vision!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w145d4-q1',
            question: { vi: 'Kế hoạch 5 năm của người B có diễn ra đúng y như dự kiến không?', en: 'Did Speaker B’s career follow their original 5-year plan?' },
            options: ['Yes, 100% smoothly', 'No, they faced a layoff and pivoted', 'They never made plans'],
            correctIndex: 1,
            explanation: { vi: 'Không, từng bị cắt giảm nhân sự và sau đó chuyển hướng.', en: 'Faced a layoff and pivoted.' },
          },
          {
            id: 'w145d4-q2',
            question: { vi: 'Nhìn lại, biến cố đó mang lại điều gì cho người B?', en: 'In hindsight, what did that setback do for Speaker B?' },
            options: ['Built resilience and led to a field they love', 'Made them quit working', 'Had no impact'],
            correctIndex: 0,
            explanation: { vi: 'Rèn sự kiên cường và dẫn đến lĩnh vực yêu thích.', en: 'Built resilience and pushed them to pivot.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'five-year-vision-monologue',
      title: { vi: 'Bài nói 90 giây: Tầm nhìn 5 năm của Tôi', en: '90-Second Talk: My 5-Year Growth Plan' },
      subtitle: { vi: 'Trình bày mạch lạc mục tiêu nghề nghiệp, sức khỏe & bản thân', en: 'Present career, health, and personal milestones clearly' },
      goal: {
        vi: 'Trả lời thuyết phục câu hỏi "Where do you see yourself in five years?" trong 60–90 giây.',
        en: 'Deliver a compelling 60–90 second answer to "Where do you see yourself in five years?"',
      },
      intro: {
        vi: 'Đây là bài nói đắt giá dùng được cả trong phỏng vấn lẫn chia sẻ cá nhân. Hãy kết nối Giá trị cốt lõi → Kỹ năng cần học → Cột mốc cụ thể.',
        en: 'This monologue works for both interviews and personal reflection. Connect Core Values → Upskilling → Milestones.',
      },
      vocab: [
        { en: 'stay grounded', ipa: '/steɪ ˈɡraʊn.dɪd/', vi: 'giữ vững sự điềm tĩnh, thực tế', example: 'Big ambitions work best when you stay grounded in daily habits.', exampleVi: 'Tham vọng lớn hiệu quả nhất khi bạn bám sát thói quen hằng ngày.' },
      ],
      patterns: [
        {
          en: 'In five years, I see myself [growing into...] while staying grounded in [health and family balance].',
          vi: 'Trong 5 năm tới, tôi thấy mình [phát triển thành...] đồng thời vẫn giữ vững [cân bằng sức khỏe và gia đình].',
        },
      ],
      pronunciation: [
        {
          sound: 'vision · milestones · resilience',
          ipa: '/ˈvɪʒ.ən · ˈmaɪl.stoʊnz · rɪˈzɪl.jəns/',
          tip: { vi: 'Giữ âm /ʒ/ tròn trong "vision": VI-zhần.', en: 'Keep /ʒ/ voiced in "vision": VIZH-uhn.' },
          example: 'vision · milestones · resilience',
        },
      ],
      audioLines: [
        'Over the next five years, my goal is to grow both professionally and personally.',
        'Career-wise, I want to upskill in leadership and step into a role that feels deeply fulfilling.',
        'At the same time, my long-term vision must align with my core values—especially health and family.',
        'To make it actionable, I set measurable quarterly milestones and course-correct along the way.',
        'Even if setbacks happen, staying adaptable and resilient will keep me moving forward.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần.', en: 'Listen to the model talk twice.' },
        { vi: 'Thu âm bài nói 60–90 giây về mục tiêu 5 năm của chính bạn.', en: 'Record your 60–90 second talk on your own 5-year goals.' },
      ],
      voicePromptEn: 'In five years, I want to upskill into a fulfilling role that aligns with my core values and health.',
      voicePromptVi: 'Trong 5 năm tới, tôi muốn nâng cấp kỹ năng lên vị trí ý nghĩa phù hợp với giá trị cốt lõi và sức khỏe.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ về Mục tiêu & Phát triển bản thân!', en: 'Day 6: Speed Drill on Goals & Growth!' },
    },
    {
      dayNumber: 6,
      slug: 'week145-speed-drill',
      title: { vi: 'Phản xạ nhanh: Mục tiêu 5 năm & Phát triển', en: 'Speed Drill: 5-Year Goals & Growth' },
      subtitle: { vi: 'Trả lời sắc nét trong 5–6 giây', en: 'Respond sharply in 5–6 seconds' },
      goal: {
        vi: 'Phản xạ nhanh với các câu hỏi phỏng vấn và phát triển cá nhân.',
        en: 'Answer career-growth and personal-vision questions smoothly under time pressure.',
      },
      intro: {
        vi: 'Luyện phản xạ 5 câu hỏi phổ biến về tầm nhìn, kỹ năng và vượt trở ngại!',
        en: 'Practice 5 classic questions on vision, upskilling, and resilience!',
      },
      vocab: [
        { en: 'lifelong learner', ipa: '/ˈlaɪf.lɔːŋ ˈlɝː.nɚ/', vi: 'người học tập suốt đời', example: 'Being a lifelong learner keeps your career exciting.', exampleVi: 'Là người học tập suốt đời giúp sự nghiệp luôn thú vị.' },
      ],
      patterns: [
        {
          en: 'As a lifelong learner, I focus on [skill] so I can [impact].',
          vi: 'Là người học tập suốt đời, tôi tập trung vào [kỹ năng] để có thể [tạo tác động].',
        },
      ],
      pronunciation: [
        {
          sound: 'align · adaptable · resilience',
          ipa: '/əˈlaɪn · əˈdæp.tə.bəl · rɪˈzɪl.jəns/',
          tip: { vi: 'Nhớ âm "g" câm trong "align".', en: 'Remember the silent "g" in "align".' },
          example: 'align · adaptable · resilience',
        },
      ],
      audioLines: [
        'Where do you see yourself in five years? Growing into a fulfilling role while staying balanced!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng giờ.', en: 'Complete all 5 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'As a lifelong learner, I want to upskill every year so my career aligns with my long-term vision.',
      voicePromptVi: 'Là người học tập suốt đời, tôi muốn nâng cấp kỹ năng mỗi năm để sự nghiệp đồng điệu với tầm nhìn dài hạn.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai trò chuyện định hướng 5 năm cùng người cố vấn (Mentor)!', en: 'Day 7: Role-play a 5-year career & life chat with a mentor!' },
      speedDrill: [
        {
          id: 'w145-sd1',
          questionEn: 'Where do you see yourself in five years?',
          questionVi: 'Bạn thấy mình ở đâu trong 5 năm tới?',
          responseSeconds: 6,
          modelAnswerEn: 'I see myself in a fulfilling specialist role that aligns with my values and work-life balance.',
          hintVi: 'Dùng "fulfilling" và "aligns with".',
        },
        {
          id: 'w145-sd2',
          questionEn: 'What is one skill you want to upskill in this year?',
          questionVi: 'Một kỹ năng bạn muốn nâng cấp trong năm nay là gì?',
          responseSeconds: 5,
          modelAnswerEn: 'I want to upskill in English communication and public speaking to step out of my comfort zone.',
          hintVi: 'Dùng "upskill" và "comfort zone".',
        },
        {
          id: 'w145-sd3',
          questionEn: 'How do you turn a vague five-year dream into an actionable plan?',
          questionVi: 'Bạn biến ước mơ 5 năm mơ hồ thành kế hoạch hành động thế nào?',
          responseSeconds: 6,
          modelAnswerEn: 'I break it into measurable quarterly milestones and review my progress regularly.',
          hintVi: 'Dùng "measurable milestones".',
        },
        {
          id: 'w145-sd4',
          questionEn: 'What should you do when a five-year plan stops working?',
          questionVi: 'Bạn nên làm gì khi kế hoạch 5 năm không còn phù hợp?',
          responseSeconds: 5,
          modelAnswerEn: 'Stay adaptable, learn from the setback, and course-correct or pivot.',
          hintVi: 'Dùng "adaptable", "course-correct" hoặc "pivot".',
        },
        {
          id: 'w145-sd5',
          questionEn: 'Why is resilience important for personal growth?',
          questionVi: 'Tại sao sự kiên cường lại quan trọng cho sự phát triển bản thân?',
          responseSeconds: 5,
          modelAnswerEn: 'Because setbacks are unavoidable, and resilience helps you bounce back stronger.',
          hintVi: 'Dùng "resilience" và "setbacks".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week145-roleplay',
      title: { vi: 'Nhập vai: Buổi cố vấn Định hướng 5 năm', en: 'Role-Play: 5-Year Growth Mentoring Session' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng người cố vấn Mentor Marcus', en: '8-turn mentoring session with Marcus' },
      goal: {
        vi: 'Trình bày tầm nhìn 5 năm, xác định kỹ năng cần nâng cấp và thống nhất cột mốc hành động quý tới.',
        en: 'Share your 5-year vision, identify upskilling priorities, and set concrete next-quarter milestones with Marcus.',
      },
      intro: {
        vi: 'Bạn có buổi trò chuyện 1-1 với anh Marcus—một người cố vấn giàu kinh nghiệm. Hãy chia sẻ thẳng thắn định hướng 5 năm và lắng nghe gợi ý từ anh ấy!',
        en: 'You are meeting your mentor Marcus to map out your next five years. Share your vision and lock in practical next steps.',
      },
      vocab: [
        { en: 'blind spot', ipa: '/ˈblaɪnd spɑːt/', vi: 'điểm mù (điều mình chưa tự nhận ra)', example: 'A good mentor helps you spot your blind spots early.', exampleVi: 'Một người cố vấn giỏi giúp bạn nhận ra điểm mù của mình sớm.' },
      ],
      patterns: [
        {
          en: 'For the next quarter, my measurable milestone is to [complete X] so I can [achieve Y].',
          vi: 'Trong quý tới, cột mốc đo lường của tôi là [hoàn thành X] để có thể [đạt Y].',
        },
      ],
      pronunciation: [
        {
          sound: 'blind spot /ˈblaɪnd spɑːt/',
          ipa: '/ˈblaɪnd spɑːt/',
          tip: { vi: 'Đọc rõ âm /d/ nhẹ ở "blind" và /sp/ ở "spot".', en: 'Keep /d/ light in "blind" and /sp/ crisp in "spot".' },
          example: 'blind spot · milestone · fulfilling',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'So tell me honestly—where do you hope to be five years from now?' },
        { speaker: 'B', text: 'My long-term vision is to lead meaningful projects while keeping strong health and family balance.' },
        { speaker: 'A', text: 'Great clarity. What skill do you need to upskill in first?' },
        { speaker: 'B', text: 'Definitely public speaking in English so I can step out of my comfort zone.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai cùng Marcus và tự chấm điểm.', en: 'Complete the 8-turn role-play with Marcus and self-rate.' },
      ],
      voicePromptEn: 'My long-term vision is to grow into a fulfilling role, and my milestone next quarter is to upskill in leadership.',
      voicePromptVi: 'Tầm nhìn dài hạn của tôi là phát triển lên vị trí ý nghĩa, và cột mốc quý tới là nâng cấp kỹ năng lãnh đạo.',
      nextDayTeaser: { vi: 'Tuần 146: Checkpoint 13 · Tổng ôn toàn bộ Module 6 (Tuần 137–145)!', en: 'Week 146: Checkpoint 13 · Full Module 6 Review!' },
      rolePlay: {
        scenario: { vi: 'Buổi cố vấn định hướng 5 năm cùng Mentor Marcus.', en: 'One-on-one mentoring session with Marcus about your 5-year goals.' },
        partnerName: 'Marcus',
        learnerRole: 'Chính bạn (Mentee)',
        lines: [
          { speaker: 'partner', en: 'Good to see you! Today let us zoom out—what is your long-term vision for the next five years?', vi: 'Rất vui được gặp bạn! Hôm nay mình nhìn rộng ra nhé—tầm nhìn dài hạn 5 năm tới của bạn là gì?' },
          { speaker: 'learner', en: 'Thanks, Marcus! I want to grow into a senior role that feels fulfilling and still aligns with my family values.', vi: 'Cảm ơn anh Marcus! Em muốn phát triển lên vị trí cao hơn thật ý nghĩa mà vẫn phù hợp với giá trị gia đình.', hint: { vi: 'Dùng "fulfilling" và "aligns with".', en: 'Use "fulfilling" and "aligns with".' } },
          { speaker: 'partner', en: 'Love that balance. What do you think is the biggest skill gap—or blind spot—holding you back right now?', vi: 'Sự cân bằng rất hay. Hiện tại em thấy khoảng trống kỹ năng—hay điểm mù—lớn nhất của mình là gì?' },
          { speaker: 'learner', en: 'I need to upskill in English presentations and step out of my comfort zone when speaking to senior stakeholders.', vi: 'Em cần nâng cấp kỹ năng thuyết trình tiếng Anh và bước ra khỏi vùng an toàn khi nói chuyện với các lãnh đạo cấp cao.', hint: { vi: 'Dùng "upskill" và "step out of my comfort zone".', en: 'Use "upskill" and "step out of my comfort zone".' } },
          { speaker: 'partner', en: 'Very clear. How can you turn that into a measurable milestone for the next three months?', vi: 'Rất rõ ràng. Em có thể biến điều đó thành cột mốc đo lường được trong 3 tháng tới thế nào?' },
          { speaker: 'learner', en: 'I will finish my B1 English module and lead two short updates in English at our team meetings.', vi: 'Em sẽ hoàn thành chặng tiếng Anh B1 và chủ trì hai phần cập nhật ngắn bằng tiếng Anh trong họp nhóm.', hint: { vi: 'Nêu cột mốc cụ thể, đo lường được.', en: 'Give a concrete, measurable milestone.' } },
          { speaker: 'partner', en: 'Awesome. And what if a busy season or setback slows you down?', vi: 'Tuyệt vời. Còn nếu gặp giai đoạn bận rộn hay trở ngại làm em chậm lại thì sao?' },
          { speaker: 'learner', en: 'I will stay adaptable, review my progress quarterly, and course-correct without giving up.', vi: 'Em sẽ giữ sự linh hoạt, tự rà soát theo quý và điều chỉnh hướng đi chứ không bỏ cuộc.', hint: { vi: 'Dùng "adaptable" và "course-correct".', en: 'Use "adaptable" and "course-correct".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w145-c1', label: { vi: 'Nêu rõ tầm nhìn 5 năm gắn giá trị cốt lõi', en: 'Articulated 5-year vision & core values' }, description: { vi: 'Dùng tự nhiên long-term vision, fulfilling, align with.', en: 'Used key vision phrases naturally.' }, maxPoints: 5 },
        { id: 'w145-c2', label: { vi: 'Đặt cột mốc cụ thể, đo lường được', en: 'Set measurable, actionable milestones' }, description: { vi: 'Chuyển hóa mục tiêu lớn thành hành động 3 tháng tới.', en: 'Defined concrete next-quarter steps.' }, maxPoints: 5 },
        { id: 'w145-c3', label: { vi: 'Phát âm chuẩn & phong thái tự tin', en: 'Clear pronunciation & confident delivery' }, description: { vi: 'Đọc đúng align (g câm), comfort, resilience.', en: 'Accurate pronunciation and steady pace.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_146 = buildWeekLessons({
  weekNumber: 146,
  level: 'Level A2→B1',
  weekTitleVi: 'Checkpoint 13 · Ôn tập Tuần 137–145',
  weekTitleEn: 'Checkpoint 13 · Weeks 137–145 Review',
  days: [
    {
      dayNumber: 1,
      slug: 'checkpoint13-wellness-and-habits-recap',
      title: { vi: 'Ôn tập 1: Stress, Giấc ngủ & Thói quen Bền vững', en: 'Review 1: Stress, Sleep & Sustainable Habits' },
      subtitle: { vi: 'Tổng hợp từ vựng Tuần 137–139', en: 'Consolidate Weeks 137–139 vocabulary' },
      goal: {
        vi: 'Kết nối trôi chảy chủ đề quản lý áp lực, vệ sinh giấc ngủ, dinh dưỡng và hệ thống thói quen.',
        en: 'Connect stress management, sleep hygiene, nutrition, and habit-building smoothly.',
      },
      intro: {
        vi: 'Chào mừng đến với Checkpoint 13! Tuần 146 tổng ôn toàn bộ Module 6 (Tuần 137–145) qua chuỗi bài tập kết hợp, nghe hiểu, tốc độ và nhập vai tổng hợp.',
        en: 'Welcome to Checkpoint 13! Week 146 reviews all of Module 6 (Weeks 137–145) through integrated speaking, listening, speed drills, and a final role-play.',
      },
      vocab: [
        { en: 'well-rounded', ipa: '/ˌwelˈraʊn.dɪd/', vi: 'toàn diện, cân bằng nhiều mặt', example: 'A well-rounded routine covers sleep, nutrition, and mental rest.', exampleVi: 'Một lịch trình toàn diện bao gồm cả giấc ngủ, dinh dưỡng và nghỉ ngơi tinh thần.' },
        { en: 'burnout', ipa: '/ˈbɝːn.aʊt/', vi: 'kiệt sức', example: 'Setting boundaries prevents burnout before it starts.', exampleVi: 'Đặt ranh giới giúp ngăn kiệt sức trước khi nó xảy ra.' },
        { en: 'sleep hygiene', ipa: '/sliːp ˈhaɪ.dʒiːn/', vi: 'vệ sinh giấc ngủ', example: 'Good sleep hygiene keeps me well-rested.', exampleVi: 'Vệ sinh giấc ngủ tốt giúp tôi ngủ đủ và tỉnh táo.' },
        { en: 'reduce friction', ipa: '/rɪˈduːs ˈfrɪk.ʃən/', vi: 'giảm rào cản thực hiện', example: 'Reducing friction makes it easier to stick to healthy habits.', exampleVi: 'Giảm rào cản giúp bạn dễ duy trì thói quen lành mạnh hơn.' },
      ],
      patterns: [
        {
          en: 'To avoid burnout and energy crashes, I rely on [clear boundaries], [sleep hygiene], and [habit stacking].',
          vi: 'Để tránh kiệt sức và tụt năng lượng, tôi dựa vào [ranh giới rõ ràng], [vệ sinh giấc ngủ] và [ghép thói quen].',
        },
      ],
      pronunciation: [
        {
          sound: 'burnout · hygiene · friction',
          ipa: '/ˈbɝːn.aʊt · ˈhaɪ.dʒiːn · ˈfrɪk.ʃən/',
          tip: { vi: 'Ôn lại 3 âm dễ sai: /ɝː/ trong burnout, HAI-jin trong hygiene, và /fr/ trong friction.', en: 'Review three key sounds: /ɝː/ in burnout, HY-jeen, and /fr/ in friction.' },
          example: 'burnout · sleep hygiene · reduce friction',
        },
      ],
      audioLines: [
        'Wellness is not about dramatic weekend fixes; it is about daily systems.',
        'When my workload grows, setting boundaries and unplugging at night protects me from burnout.',
        'Pairing good sleep hygiene with nutrient-dense meals prevents afternoon energy crashes.',
        'And instead of relying on willpower, I reduce friction and bounce back quickly if I slip up.',
      ],
      missionSteps: [
        { vi: 'Nghe bài ôn tập và đọc to theo tốc độ tự nhiên.', en: 'Listen to the review summary and shadow at natural speed.' },
        { vi: 'Thu âm 3 câu kết nối chủ đề Stress + Giấc ngủ + Thói quen.', en: 'Record 3 sentences linking stress, sleep, and habits.' },
      ],
      voicePromptEn: 'To prevent burnout, I protect my sleep hygiene, eat nutrient-dense meals, and reduce friction for good habits.',
      voicePromptVi: 'Để phòng tránh kiệt sức, tôi giữ vệ sinh giấc ngủ, ăn bữa giàu dinh dưỡng và giảm rào cản cho thói quen tốt.',
      nextDayTeaser: { vi: 'Ngày 2: Ôn tập nghe hiểu về Đồng cảm & Tình bạn trưởng thành!', en: 'Day 2: Listening review on Empathy & Adult Friendships!' },
    },
    {
      dayNumber: 2,
      slug: 'checkpoint13-relationships-listening',
      title: { vi: 'Ôn tập 2: Lắng nghe Chủ động & Kết nối Xã hội', en: 'Review 2: Active Listening & Social Connections' },
      subtitle: { vi: 'Tổng hợp từ vựng Tuần 140–141', en: 'Consolidate Weeks 140–141 through listening' },
      goal: {
        vi: 'Nghe hiểu hội thoại tổng hợp về lắng nghe đồng cảm, phản chiếu ý và duy trì tình bạn trưởng thành.',
        en: 'Comprehend an integrated dialogue on empathy, paraphrasing, and adult friendships.',
      },
      intro: {
        vi: 'Ngày 2 kiểm tra khả năng nghe bắt ý của bạn với các cụm từ giao tiếp cảm thông và kết nối bạn bè.',
        en: 'Day 2 tests your listening comprehension across empathy and adult-friendship scenarios.',
      },
      vocab: [
        { en: 'validate', ipa: '/ˈvæl.ə.deɪt/', vi: 'công nhận cảm xúc', example: 'Validate your friend’s feelings before giving advice.', exampleVi: 'Hãy công nhận cảm xúc của bạn mình trước khi góp ý.' },
        { en: 'two-way street', ipa: '/ˌtuː.weɪ ˈstriːt/', vi: 'mối quan hệ hai chiều', example: 'Every lasting friendship is a two-way street.', exampleVi: 'Mọi tình bạn bền vững đều là con đường hai chiều.' },
        { en: 'take the initiative', ipa: '/teɪk ði ɪˈnɪʃ.ə.tɪv/', vi: 'chủ động', example: 'Take the initiative to invite friends to catch up.', exampleVi: 'Hãy chủ động rủ bạn bè đi hàn huyên.' },
      ],
      patterns: [
        {
          en: 'If I am hearing you right, you feel [emotion]—do you want me to just listen or brainstorm?',
          vi: 'Nếu mình hiểu đúng ý bạn, bạn đang thấy [cảm xúc]—bạn muốn mình chỉ lắng nghe hay cùng nghĩ cách?',
        },
      ],
      pronunciation: [
        {
          sound: 'initiative · validate',
          ipa: '/ɪˈnɪʃ.ə.tɪv · ˈvæl.ə.deɪt/',
          tip: { vi: 'Nhấn âm 2 NISH ở "initiative" và âm 1 VAL ở "validate".', en: 'Stress NISH in "initiative" and VAL in "validate".' },
          example: 'initiative · validate · two-way street',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I feel bad—two of my close friends and I have drifted apart this year.' },
        { speaker: 'B', text: 'That sounds discouraging. It is tough when everyone gets busy.' },
        { speaker: 'A', text: 'Exactly. I keep waiting for them to text first.' },
        { speaker: 'B', text: 'Since friendship is a two-way street, why not take the initiative and invite them to catch up?' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và hoàn thành bài quiz.', en: 'Listen and complete the quiz.' },
        { vi: 'Thu âm 2 câu dùng "validate" và "take the initiative".', en: 'Record 2 sentences using "validate" and "take the initiative".' },
      ],
      voicePromptEn: 'That sounds really discouraging. Since friendship is a two-way street, maybe take the initiative to catch up.',
      voicePromptVi: 'Nghe hơi buồn thật đấy. Vì tình bạn là hai chiều, hay bạn thử chủ động hẹn hàn huyên xem.',
      nextDayTeaser: { vi: 'Ngày 3: Ôn tập nghe hiểu về Sở thích sâu & Y tế phòng ngừa!', en: 'Day 3: Listening review on Deep Hobbies & Preventive Care!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w146d2-q1',
            question: { vi: 'Người A đang buồn vì điều gì?', en: 'Why is Speaker A feeling down?' },
            options: ['Lost a job', 'Drifted apart from two close friends', 'Missed a flight'],
            correctIndex: 1,
            explanation: { vi: 'Dần xa cách với hai người bạn thân trong năm nay.', en: 'Drifted apart from two close friends.' },
          },
          {
            id: 'w146d2-q2',
            question: { vi: 'Người B gợi ý giải pháp gì?', en: 'What does Speaker B suggest?' },
            options: ['Take the initiative and invite them to catch up', 'Make brand new friends only', 'Wait another month'],
            correctIndex: 0,
            explanation: { vi: 'Chủ động rủ họ đi hàn huyên.', en: 'Take the initiative to catch up.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'checkpoint13-hobbies-and-health-listening',
      title: { vi: 'Ôn tập 3: Sở thích Ngoài trời & Sức khỏe Phòng ngừa', en: 'Review 3: Outdoors, Hobbies & Preventive Care' },
      subtitle: { vi: 'Tổng hợp từ vựng Tuần 142–143', en: 'Consolidate Weeks 142–143 through listening' },
      goal: {
        vi: 'Nghe hiểu hội thoại kết hợp giữa hoạt động ngoài trời, phòng tránh chấn thương và khám sức khỏe định kỳ.',
        en: 'Comprehend an integrated dialogue linking outdoor sports, injury prevention, and checkups.',
      },
      intro: {
        vi: 'Ngày 3 ôn tập cách nói về leo núi, khởi động phòng chấn thương và đi khám kiểm tra định kỳ.',
        en: 'Day 3 reviews outdoor activities, injury prevention, and preventive health checkups.',
      },
      vocab: [
        { en: 'flow state', ipa: '/floʊ steɪt/', vi: 'trạng thái tập trung say mê', example: 'Cycling puts me in a calm flow state.', exampleVi: 'Đạp xe đưa tôi vào trạng thái tập trung bình yên.' },
        { en: 'preventive care', ipa: '/prɪˈven.tɪv ker/', vi: 'chăm sóc phòng ngừa', example: 'Annual blood panels are part of good preventive care.', exampleVi: 'Xét nghiệm máu hằng năm là một phần của chăm sóc phòng ngừa.' },
        { en: 'persistent', ipa: '/pɚˈsɪs.tənt/', vi: 'dai dẳng, kéo dài', example: 'Do not ignore persistent joint pain.', exampleVi: 'Đừng phớt lờ cơn đau khớp dai dẳng.' },
      ],
      patterns: [
        {
          en: 'Combining [a hands-on hobby] with [preventive checkups] keeps both my mind and body sharp.',
          vi: 'Kết hợp [sở thích làm bằng tay] với [khám định kỳ] giúp cả trí óc lẫn cơ thể luôn khỏe khoắn.',
        },
      ],
      pronunciation: [
        {
          sound: 'scenic · persistent · posture',
          ipa: '/ˈsiː.nɪk · pɚˈsɪs.tənt · ˈpɑːs.tʃɚ/',
          tip: { vi: 'Ôn lại "scenic" (câm c), "persistent" (nhấn SIS) và "posture" (PÓS-chờ).', en: 'Review silent "c" in scenic, SIS in persistent, and /tʃ/ in posture.' },
          example: 'scenic · persistent · posture',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Your annual blood panel came back completely within normal range!' },
        { speaker: 'B', text: 'Great news! I also started hiking on scenic trails every Sunday to stay active.' },
        { speaker: 'A', text: 'Love that—just remember to warm up on steep climbs so you do not pull a muscle.' },
        { speaker: 'B', text: 'Will do! And if any knee pain becomes persistent, I will come right back.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và hoàn thành bài quiz.', en: 'Listen and complete the quiz.' },
        { vi: 'Thu âm 2 câu về thói quen bảo vệ sức khỏe của bạn.', en: 'Record 2 sentences about how you protect your health.' },
      ],
      voicePromptEn: 'My blood panel is within normal range, and hiking on scenic trails puts me in a great flow state.',
      voicePromptVi: 'Xét nghiệm máu của tôi trong ngưỡng bình thường, và đi bộ trên cung đường đẹp đưa tôi vào trạng thái tập trung tuyệt vời.',
      nextDayTeaser: { vi: 'Ngày 4: Ôn tập nghe hiểu về Cân bằng Gia đình & Mục tiêu 5 năm!', en: 'Day 4: Listening review on Family Balance & 5-Year Goals!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w146d3-q1',
            question: { vi: 'Kết quả xét nghiệm máu của người B thế nào?', en: 'How were Speaker B’s blood panel results?' },
            options: ['Borderline high', 'Within normal range', 'Needs immediate surgery'],
            correctIndex: 1,
            explanation: { vi: 'Hoàn toàn nằm trong ngưỡng bình thường.', en: 'Completely within normal range.' },
          },
          {
            id: 'w146d3-q2',
            question: { vi: 'Người A nhắc nhở điều gì khi leo dốc?', en: 'What does Speaker A remind Speaker B to do on steep climbs?' },
            options: ['Warm up to avoid pulling a muscle', 'Skip water breaks', 'Run as fast as possible'],
            correctIndex: 0,
            explanation: { vi: 'Khởi động kỹ để không bị căng cơ.', en: 'Warm up so they do not pull a muscle.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'checkpoint13-balance-and-goals-listening',
      title: { vi: 'Ôn tập 4: Cân bằng Cuộc sống & Tầm nhìn 5 năm', en: 'Review 4: Life Balance & 5-Year Vision' },
      subtitle: { vi: 'Tổng hợp từ vựng Tuần 144–145', en: 'Consolidate Weeks 144–145 through listening' },
      goal: {
        vi: 'Nghe hiểu hội thoại về việc kết hợp mục tiêu sự nghiệp dài hạn với hạnh phúc gia đình.',
        en: 'Understand a conversation connecting 5-year career goals with family balance.',
      },
      intro: {
        vi: 'Ngày 4 ôn tập cách nói về sự đánh đổi ("trade-offs"), giờ làm linh hoạt, cột mốc quý và sự thích nghi.',
        en: 'Day 4 reviews work-family trade-offs, flexible hours, measurable milestones, and adaptability.',
      },
      vocab: [
        { en: 'juggle', ipa: '/ˈdʒʌɡ.əl/', vi: 'xoay xở nhiều việc', example: 'It takes planning to juggle leadership goals and family life.', exampleVi: 'Cần lên kế hoạch để xoay xở giữa mục tiêu lãnh đạo và gia đình.' },
        { en: 'align with', ipa: '/əˈlaɪn wɪð/', vi: 'phù hợp với', example: 'Choose goals that align with your values.', exampleVi: 'Chọn mục tiêu phù hợp với giá trị của bạn.' },
        { en: 'non-negotiable', ipa: '/ˌnɑːn.nəˈɡoʊ.ʃə.bəl/', vi: 'bất di bất dịch', example: 'Family dinners remain non-negotiable.', exampleVi: 'Bữa tối gia đình vẫn là điều bất di bất dịch.' },
      ],
      patterns: [
        {
          en: 'Even while upskilling for my five-year vision, [family dinners] remain non-negotiable.',
          vi: 'Ngay cả khi đang nâng cấp kỹ năng cho tầm nhìn 5 năm, [bữa tối gia đình] vẫn bất di bất dịch.',
        },
      ],
      pronunciation: [
        {
          sound: 'non-negotiable · align',
          ipa: '/ˌnɑːn.nəˈɡoʊ.ʃə.bəl · əˈlaɪn/',
          tip: { vi: 'Giữ rõ âm /g/ trong "negotiable" và câm /g/ trong "align".', en: 'Pronounce /g/ in "negotiable" and keep "g" silent in "align".' },
          example: 'non-negotiable · align · juggle',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'How do you juggle upskilling for a promotion while raising two young kids?' },
        { speaker: 'B', text: 'It is definitely a trade-off! My partner and I split responsibilities and use a shared calendar.' },
        { speaker: 'A', text: 'Does that leave time for yourself?' },
        { speaker: 'B', text: 'Yes—because I protect non-negotiable family time and set realistic quarterly milestones.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm quiz.', en: 'Listen and complete the quiz.' },
        { vi: 'Thu âm 2 câu về mục tiêu 5 năm vẫn giữ được cân bằng gia đình.', en: 'Record 2 sentences on 5-year goals with family balance.' },
      ],
      voicePromptEn: 'Even while upskilling for my five-year goals, I split responsibilities at home and protect non-negotiable family time.',
      voicePromptVi: 'Ngay cả khi nâng cấp kỹ năng cho mục tiêu 5 năm, tôi vẫn chia sẻ việc nhà và bảo vệ thời gian gia đình bất di bất dịch.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói tổng hợp 2 phút về Hành trình Sức khỏe & Phát triển!', en: 'Day 5: 2-minute capstone monologue on Module 6!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w146d4-q1',
            question: { vi: 'Người B làm gì để xoay xở giữa thăng tiến và nuôi con nhỏ?', en: 'How does Speaker B juggle upskilling and raising kids?' },
            options: ['Works until midnight daily', 'Splits responsibilities with partner and uses a shared calendar', 'Quits their job'],
            correctIndex: 1,
            explanation: { vi: 'Chia sẻ trách nhiệm với bạn đời và dùng lịch chung.', en: 'Splits responsibilities and uses a shared calendar.' },
          },
          {
            id: 'w146d4-q2',
            question: { vi: 'Cách người B đặt mục tiêu nghề nghiệp là gì?', en: 'How does Speaker B approach career milestones?' },
            options: ['Sets realistic quarterly milestones', 'Never sets deadlines', 'Ignores family time'],
            correctIndex: 0,
            explanation: { vi: 'Đặt cột mốc thực tế theo từng quý.', en: 'Sets realistic quarterly milestones.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'checkpoint13-capstone-monologue',
      title: { vi: 'Tổng kết Checkpoint 13: Bài nói 2 phút Toàn diện', en: 'Checkpoint 13 Capstone: 2-Minute Life Balance Talk' },
      subtitle: { vi: 'Kết nối Sức khỏe – Mối quan hệ – Mục tiêu 5 năm', en: 'Connect Health, Relationships, and 5-Year Growth' },
      goal: {
        vi: 'Trình bày bài nói 90–120 giây mạch lạc tổng kết triết lý sống khỏe, cân bằng và phát triển bản thân.',
        en: 'Deliver a cohesive 90–120 second talk integrating wellness, relationships, and long-term growth.',
      },
      intro: {
        vi: 'Đây là bài nói tổng kết Module 6! Hãy lắng nghe bài mẫu kết hợp đủ 3 trụ cột: Sức khỏe thể chất & tinh thần, Giao tiếp & Kết nối, và Tầm nhìn 5 năm.',
        en: 'Your Module 6 capstone monologue! Listen to the model weaving together physical/mental wellness, relationships, and 5-year growth.',
      },
      vocab: [
        { en: 'holistic', ipa: '/hoʊˈlɪs.tɪk/', vi: 'toàn diện (xét tổng thể cả thân, tâm và cuộc sống)', example: 'Success feels better when you take a holistic view of life.', exampleVi: 'Thành công trọn vẹn hơn khi bạn nhìn cuộc sống một cách toàn diện.' },
      ],
      patterns: [
        {
          en: 'Looking at the big picture, a fulfilling life rests on three pillars: [wellness], [meaningful connections], and [steady growth].',
          vi: 'Nhìn toàn cảnh, một cuộc sống trọn vẹn dựa trên ba trụ cột: [sức khỏe], [kết nối ý nghĩa] và [phát triển bền vững].',
        },
      ],
      pronunciation: [
        {
          sound: 'holistic /hoʊˈlɪs.tɪk/',
          ipa: '/hoʊˈlɪs.tɪk/',
          tip: { vi: 'Nhấn âm 2 LIS: hôu-LÍS-tịch.', en: 'Stress LIS: hoh-LIS-tik.' },
          example: 'holistic · fulfilling · resilience',
        },
      ],
      audioLines: [
        'Looking at the big picture, a fulfilling life rests on three connected pillars.',
        'First is health: setting boundaries against burnout, protecting sleep hygiene, and staying proactive with preventive care.',
        'Second is relationships: practicing active listening, taking the initiative with friends, and sharing the mental load at home.',
        'Third is personal growth: enjoying hands-on hobbies that keep me grounded while upskilling toward my five-year vision.',
        'Taking this holistic approach lets me move forward with energy, resilience, and peace of mind.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần và ghi chú 3 trụ cột.', en: 'Listen twice and note the three pillars.' },
        { vi: 'Thu âm bài nói 90–120 giây của riêng bạn không nhìn kịch bản.', en: 'Record your own 90–120 second unscripted capstone talk.' },
      ],
      voicePromptEn: 'A fulfilling life rests on three pillars: protecting my health, nurturing meaningful connections, and growing toward my five-year vision.',
      voicePromptVi: 'Một cuộc sống trọn vẹn dựa trên ba trụ cột: bảo vệ sức khỏe, nuôi dưỡng kết nối ý nghĩa và hướng tới tầm nhìn 5 năm.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill tổng ôn 5 chủ đề Module 6!', en: 'Day 6: Comprehensive Module 6 Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'checkpoint13-speed-drill',
      title: { vi: 'Phản xạ tổng hợp: Checkpoint 13 Speed Drill', en: 'Checkpoint 13 Speed Drill: Full Module 6' },
      subtitle: { vi: 'Phản xạ đa chủ đề trong 5–6 giây', en: 'Cross-topic rapid responses in 5–6 seconds' },
      goal: {
        vi: 'Phản xạ linh hoạt qua 5 câu hỏi phủ khắp Tuần 137–145.',
        en: 'Respond swiftly across stress, sleep, empathy, outdoors, health, and 5-year goals.',
      },
      intro: {
        vi: 'Thử thách tốc độ tổng hợp toàn bộ Module 6—mỗi câu hỏi đến từ một tuần khác nhau!',
        en: 'Comprehensive speed challenge across Module 6—each prompt tests a different week!',
      },
      vocab: [
        { en: 'stay balanced', ipa: '/steɪ ˈbæl.ənst/', vi: 'giữ sự cân bằng', example: 'Small daily check-ins help me stay balanced.', exampleVi: 'Những lần tự kiểm tra ngắn mỗi ngày giúp tôi giữ cân bằng.' },
      ],
      patterns: [
        {
          en: 'To stay balanced, I [action] and avoid [pitfall].',
          vi: 'Để giữ cân bằng, tôi [hành động] và tránh [cái bẫy].',
        },
      ],
      pronunciation: [
        {
          sound: 'burnout · hygiene · align · resilience',
          ipa: '/ˈbɝːn.aʊt · ˈhaɪ.dʒiːn · əˈlaɪn · rɪˈzɪl.jəns/',
          tip: { vi: 'Giữ phát âm chuẩn ở cả 4 từ khóa vàng của Module 6.', en: 'Keep pronunciation crisp across all four Module 6 anchor words.' },
          example: 'burnout · hygiene · align · resilience',
        },
      ],
      audioLines: [
        'Ready for a cross-topic sprint? Keep your answers clear, natural, and under six seconds!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill tổng hợp trong thời gian quy định.', en: 'Complete all 5 cross-topic Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'To stay balanced, I set clear boundaries at work, prioritize sleep hygiene, and nurture quality time with family.',
      voicePromptVi: 'Để giữ cân bằng, tôi đặt ranh giới rõ ở chỗ làm, ưu tiên vệ sinh giấc ngủ và vun đắp thời gian chất lượng bên gia đình.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai tổng kết Checkpoint 13 · Phỏng vấn Phong cách sống & Định hướng!', en: 'Day 7: Checkpoint 13 Final Role-Play Interview!' },
      speedDrill: [
        {
          id: 'w146-sd1',
          questionEn: 'How do you politely push back when you are at full capacity at work?',
          questionVi: 'Bạn từ chối khéo thế nào khi đã kín lịch ở công ty?',
          responseSeconds: 6,
          modelAnswerEn: 'I would love to help, but I am at full capacity—which task should I prioritize first?',
          hintVi: 'Dùng "at full capacity" và "prioritize".',
        },
        {
          id: 'w146-sd2',
          questionEn: 'What helps you avoid an afternoon energy crash?',
          questionVi: 'Điều gì giúp bạn tránh tụt năng lượng buổi chiều?',
          responseSeconds: 5,
          modelAnswerEn: 'Eating a nutrient-dense lunch and setting a two p.m. caffeine cutoff.',
          hintVi: 'Dùng "nutrient-dense" hoặc "caffeine cutoff".',
        },
        {
          id: 'w146-sd3',
          questionEn: 'What should you do before giving advice to a stressed friend?',
          questionVi: 'Bạn nên làm gì trước khi đưa lời khuyên cho người bạn đang căng thẳng?',
          responseSeconds: 5,
          modelAnswerEn: 'Hear them out, validate their feelings, and ask if they want advice or just a listener.',
          hintVi: 'Dùng "hear them out" và "validate".',
        },
        {
          id: 'w146-sd4',
          questionEn: 'How do you ask a doctor about a lingering symptom and a specialist?',
          questionVi: 'Bạn hỏi bác sĩ thế nào về triệu chứng kéo dài và chuyển chuyên khoa?',
          responseSeconds: 6,
          modelAnswerEn: 'This pain has been persistent for three weeks—do I need a referral to a specialist?',
          hintVi: 'Dùng "persistent" và "referral".',
        },
        {
          id: 'w146-sd5',
          questionEn: 'How do you keep a five-year goal realistic and balanced?',
          questionVi: 'Bạn giữ mục tiêu 5 năm thực tế và cân bằng bằng cách nào?',
          responseSeconds: 6,
          modelAnswerEn: 'Break it into measurable quarterly milestones and protect non-negotiable family time.',
          hintVi: 'Dùng "measurable milestones" và "non-negotiable".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'checkpoint13-final-roleplay',
      title: { vi: 'Nhập vai Tổng kết: Phỏng vấn Cân bằng & Định hướng', en: 'Checkpoint 13 Role-Play: Holistic Life & Career Chat' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng chuyên gia phỏng vấn Taylor', en: '8-turn capstone conversation with Taylor' },
      goal: {
        vi: 'Vận dụng tổng hợp từ vựng Module 6 (stress, thói quen, đồng cảm, sở thích, mục tiêu 5 năm) trong hội thoại tự nhiên.',
        en: 'Synthesize Module 6 vocabulary across wellness, habits, empathy, hobbies, and 5-year vision.',
      },
      intro: {
        vi: 'Chúc mừng bạn đã đến ngày cuối cùng của Module 6! Trong buổi trò chuyện tổng kết với Taylor (host podcast về Lối sống & Sự nghiệp), hãy thể hiện phong thái B1 tự tin và sâu sắc nhé!',
        en: 'Congrats on reaching the end of Module 6! Chat with podcast host Taylor about how you manage stress, stay healthy, and plan your next five years.',
      },
      vocab: [
        { en: 'stay the course', ipa: '/steɪ ðə kɔːrs/', vi: 'kiên định đi tiếp lộ trình', example: 'Having clear values helps you stay the course during tough months.', exampleVi: 'Có giá trị rõ ràng giúp bạn kiên định đi tiếp qua những tháng khó khăn.' },
      ],
      patterns: [
        {
          en: 'Looking ahead five years, I want to stay the course on [my career goals] without sacrificing [my health or relationships].',
          vi: 'Nhìn về 5 năm tới, tôi muốn kiên định với [mục tiêu sự nghiệp] mà không đánh đổi [sức khỏe hay các mối quan hệ].',
        },
      ],
      pronunciation: [
        {
          sound: 'holistic · course · fulfilling',
          ipa: '/hoʊˈlɪs.tɪk · kɔːrs · fʊlˈfɪl.ɪŋ/',
          tip: { vi: 'Giữ nhịp nói điềm tĩnh, ngắt nhẹ sau các ý chính để tạo sức thuyết phục.', en: 'Use calm pacing with brief pauses after key points.' },
          example: 'holistic · stay the course · fulfilling',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Welcome to the show! How do you prevent burnout during intense work seasons?' },
        { speaker: 'B', text: 'I set clear boundaries, protect my sleep hygiene, and unplug outdoors on weekends.' },
        { speaker: 'A', text: 'Love that. And what keeps your relationships strong?' },
        { speaker: 'B', text: 'Active listening at home, and taking the initiative to catch up with friends.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai tổng kết cùng Taylor và tự đánh giá Module 6.', en: 'Complete the 8-turn capstone role-play with Taylor and self-rate.' },
      ],
      voicePromptEn: 'To prevent burnout, I set boundaries, stay grounded with hands-on hobbies, and align my five-year goals with my core values.',
      voicePromptVi: 'Để tránh kiệt sức, tôi đặt ranh giới, giữ cân bằng nhờ sở thích thực tế và gắn mục tiêu 5 năm với giá trị cốt lõi.',
      nextDayTeaser: { vi: 'Chúc mừng hoàn thành Module 6! Sẵn sàng bước vào chặng tiếp theo của B1!', en: 'Congrats on completing Module 6! Ready for the next B1 stage!' },
      rolePlay: {
        scenario: { vi: 'Khách mời trò chuyện trên podcast về Sức khỏe, Cân bằng & Mục tiêu 5 năm cùng host Taylor.', en: 'Guest interview on Taylor’s lifestyle & career podcast covering Module 6 themes.' },
        partnerName: 'Taylor',
        learnerRole: 'Chính bạn (Podcast Guest)',
        lines: [
          { speaker: 'partner', en: 'Welcome to the podcast! A lot of listeners struggle with burnout. How do you manage heavy workloads without crashing?', vi: 'Chào mừng đến với podcast! Rất nhiều thính giả đang vật lộn với kiệt sức. Bạn quản lý khối lượng công việc lớn thế nào để không gục ngã?' },
          { speaker: 'learner', en: 'Thanks for having me, Taylor! I set clear boundaries, reprioritize when I am at full capacity, and protect my sleep hygiene.', vi: 'Cảm ơn Taylor đã mời mình! Mình đặt ranh giới rõ ràng, sắp xếp lại ưu tiên khi kín lịch và giữ vệ sinh giấc ngủ.', hint: { vi: 'Kết hợp "boundaries", "at full capacity" và "sleep hygiene".', en: 'Combine boundaries, capacity, and sleep hygiene.' } },
          { speaker: 'partner', en: 'Smart system. What about recharging outside of work—do you have a favorite hobby or outdoor habit?', vi: 'Hệ thống rất hay. Còn việc nạp năng lượng ngoài giờ làm thì sao—bạn có sở thích hay thói quen ngoài trời nào không?' },
          { speaker: 'learner', en: 'Yes! Hiking on scenic trails and hands-on hobbies put me in a flow state and help me lose track of time.', vi: 'Có chứ! Leo núi trên các cung đường đẹp và sở thích làm bằng tay đưa mình vào trạng thái tập trung say mê quên thời gian.', hint: { vi: 'Dùng "scenic", "hands-on" và "flow state".', en: 'Use "scenic", "hands-on", and "flow state".' } },
          { speaker: 'partner', en: 'Love that. How do you keep relationships strong when life gets busy with family and career?', vi: 'Tuyệt quá. Bạn giữ các mối quan hệ bền chặt thế nào khi bận rộn giữa gia đình và sự nghiệp?' },
          { speaker: 'learner', en: 'At home we split the mental load and protect non-negotiable dinners; with friends, I take the initiative to catch up.', vi: 'Ở nhà tụi mình chia sẻ gánh nặng việc vặt và giữ bữa tối bất di bất dịch; với bạn bè thì mình chủ động hẹn hàn huyên.', hint: { vi: 'Dùng "mental load", "non-negotiable" và "take the initiative".', en: 'Use "mental load", "non-negotiable", and "take the initiative".' } },
          { speaker: 'partner', en: 'Finally, looking five years ahead, what is your biggest personal growth goal?', vi: 'Cuối cùng, nhìn về 5 năm tới, mục tiêu phát triển bản thân lớn nhất của bạn là gì?' },
          { speaker: 'learner', en: 'My long-term vision is to upskill into a fulfilling role that aligns with my core values, while staying adaptable and resilient.', vi: 'Tầm nhìn dài hạn của mình là nâng cấp kỹ năng lên vị trí ý nghĩa phù hợp với giá trị cốt lõi, đồng thời luôn linh hoạt và kiên cường.', hint: { vi: 'Dùng "long-term vision", "upskill", "aligns with" và "resilient".', en: 'Use "long-term vision", "upskill", "aligns with", and "resilient".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w146-c1', label: { vi: 'Kết nối mượt từ vựng Sức khỏe & Thói quen', en: 'Integrated wellness & habit vocabulary' }, description: { vi: 'Dùng tự nhiên boundaries, sleep hygiene, flow state.', en: 'Used Module 6 wellness phrases smoothly.' }, maxPoints: 5 },
        { id: 'w146-c2', label: { vi: 'Trình bày sâu sắc về Quan hệ & Mục tiêu 5 năm', en: 'Articulated relationships & 5-year vision' }, description: { vi: 'Dùng chuẩn mental load, take the initiative, align with, resilient.', en: 'Connected social balance and long-term growth clearly.' }, maxPoints: 5 },
        { id: 'w146-c3', label: { vi: 'Phong thái B1 tự tin & phát âm chuẩn', en: 'Confident B1 delivery & pronunciation' }, description: { vi: 'Ngắt nghỉ tự nhiên, nhấn trọng âm chính xác.', en: 'Natural pacing and accurate word stress.' }, maxPoints: 5 },
      ],
    },
  ],
});

export const WEEKS_142_TO_146: LessonDay[] = [
  ...WEEK_142,
  ...WEEK_143,
  ...WEEK_144,
  ...WEEK_145,
  ...WEEK_146,
];
