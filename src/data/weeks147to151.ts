import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_147 = buildWeekLessons({
  weekNumber: 147,
  level: 'Level A2→B1',
  weekTitleVi: 'Du lịch bền vững & Trải nghiệm địa phương',
  weekTitleEn: 'Sustainable Travel & Local Experiences',
  days: [
    {
      dayNumber: 1,
      slug: 'eco-friendly-travel-choices',
      title: { vi: 'Du lịch có trách nhiệm & Giảm rác thải', en: 'Responsible Travel & Cutting Waste' },
      subtitle: { vi: 'sustainable, eco-friendly, carbon footprint, locally owned', en: 'Make greener choices on the road' },
      goal: {
        vi: 'Nói trôi chảy về các lựa chọn du lịch bền vững và lý do tránh du lịch đại trà gây hại môi trường.',
        en: 'Discuss sustainable travel choices and explain why you prefer low-impact trips.',
      },
      intro: {
        vi: 'Chào mừng bạn đến với Mô-đun 7 (B1)! Tuần 147 mở đầu với chủ đề du lịch bền vững: không chỉ đi cho biết, mà còn tôn trọng thiên nhiên và hỗ trợ cộng đồng địa phương.',
        en: 'Welcome to Module 7! Week 147 explores sustainable travel—enjoying new places while protecting nature and supporting local communities.',
      },
      vocab: [
        { en: 'sustainable', ipa: '/səˈsteɪ.nə.bəl/', vi: 'bền vững', example: 'More travelers are choosing sustainable tourism options.', exampleVi: 'Ngày càng nhiều du khách chọn các hình thức du lịch bền vững.' },
        { en: 'carbon footprint', ipa: '/ˈkɑːr.bən ˈfʊt.prɪnt/', vi: 'dấu chân carbon (lượng khí thải)', example: 'Taking trains instead of short flights lowers your carbon footprint.', exampleVi: 'Đi tàu hỏa thay vì bay chặng ngắn giúp giảm dấu chân carbon.' },
        { en: 'locally owned', ipa: '/ˈloʊ.kəl.i oʊnd/', vi: 'thuộc sở hữu của người địa phương', example: 'We stayed at a locally owned guesthouse near the river.', exampleVi: 'Chúng tôi ở tại một nhà nghỉ do người địa phương làm chủ gần bờ sông.' },
        { en: 'single-use plastic', ipa: '/ˌsɪŋ.ɡəl.juːs ˈplæs.tɪk/', vi: 'nhựa dùng một lần', example: 'I always carry a reusable bottle to avoid single-use plastic.', exampleVi: 'Tôi luôn mang bình nước cá nhân để tránh nhựa dùng một lần.' },
        { en: 'off the beaten path', ipa: '/ɔːf ðə ˈbiː.tən pæθ/', vi: 'nơi ít người biết, tránh chỗ đông đúc', example: 'We prefer villages off the beaten path.', exampleVi: 'Chúng tôi thích những ngôi làng ít khách du lịch đại trà.' },
      ],
      patterns: [
        {
          en: 'Instead of [flying short distances], I prefer to [take the train] to reduce my carbon footprint.',
          vi: 'Thay vì [bay chặng ngắn], tôi thích [đi tàu] hơn để giảm lượng khí thải.',
          note: { vi: 'Dùng "Instead of + V-ing" để đối chiếu lựa chọn cũ và mới.', en: 'Use "Instead of + V-ing" to contrast choices.' },
        },
        {
          en: 'Supporting [locally owned cafés] helps the community [benefit directly].',
          vi: 'Ủng hộ [quán cà phê địa phương] giúp cộng đồng [hưởng lợi trực tiếp].',
        },
      ],
      pronunciation: [
        {
          sound: 'sustainable /səˈsteɪ.nə.bəl/',
          ipa: '/səˈsteɪ.nə.bəl/',
          tip: { vi: 'Nhấn âm 2 STAY: sờ-STAY-nờ-bồl. Không đọc nặng âm đầu.', en: 'Stress STAY: suh-STAY-nuh-buhl.' },
          example: 'sustainable · footprint · locally',
        },
        {
          sound: 'beaten path /ˈbiː.tən pæθ/',
          ipa: '/ˈbiː.tən pæθ/',
          tip: { vi: 'Âm /θ/ cuối "path" đưa nhẹ đầu lưỡi ra giữa hai răng và thổi hơi.', en: 'End "path" with a soft voiceless /θ/.' },
          example: 'off the beaten path',
        },
      ],
      audioLines: [
        'When I travel nowadays, I try to make more sustainable choices.',
        'Instead of booking huge resort chains, I look for locally owned guesthouses.',
        'I also bring a refillable water bottle so I do not buy single-use plastic.',
        'Last month, I took an overnight train to cut down on my carbon footprint.',
        'Exploring towns off the beaten path always feels calmer and more authentic.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu và chú ý cụm "Instead of + V-ing".', en: 'Listen to the 5 lines, noting "Instead of + V-ing".' },
        { vi: 'Thu âm 2 thói quen du lịch xanh bạn áp dụng hoặc muốn thử.', en: 'Record 2 eco-friendly travel habits you practice or want to try.' },
      ],
      voicePromptEn: 'Instead of flying everywhere, I prefer taking trains and staying at locally owned guesthouses.',
      voicePromptVi: 'Thay vì bay khắp nơi, tôi thích đi tàu và ở nhà nghỉ của người địa phương.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe hội thoại đặt tour sinh thái & tránh du lịch quá tải!', en: 'Day 2: Listening to booking an eco-tour!' },
    },
    {
      dayNumber: 2,
      slug: 'avoiding-overtourism',
      title: { vi: 'Tránh quá tải du lịch & Tour sinh thái', en: 'Avoiding Overtourism & Eco-Tours' },
      subtitle: { vi: 'overtourism, peak season, shoulder season, ethical', en: 'Choose better timing and respectful tours' },
      goal: {
        vi: 'Nghe hiểu thông tin về mùa cao điểm, mùa thấp điểm và tiêu chí chọn tour có đạo đức.',
        en: 'Catch details about travel seasons and ethical tour criteria.',
      },
      intro: {
        vi: 'Đi vào "shoulder season" (mùa chuyển tiếp) vừa rẻ hơn, vắng hơn lại giảm áp lực lên hạ tầng địa phương. Hãy nghe cách hai người bạn lên kế hoạch nhé.',
        en: 'Traveling during shoulder season saves money and eases pressure on local towns. Listen to how two friends plan their trip.',
      },
      vocab: [
        { en: 'overtourism', ipa: '/ˌoʊ.vɚˈtʊr.ɪ.zəm/', vi: 'tình trạng quá tải du lịch', example: 'Overtourism has made the old town too crowded.', exampleVi: 'Quá tải du lịch đã khiến khu phố cổ trở nên quá đông đúc.' },
        { en: 'shoulder season', ipa: '/ˈʃoʊl.dɚ ˌsiː.zən/', vi: 'mùa giao mùa (trước/sau cao điểm)', example: 'May is shoulder season, so prices are much fairer.', exampleVi: 'Tháng Năm là mùa giao mùa nên giá cả phải chăng hơn nhiều.' },
        { en: 'ethical', ipa: '/ˈeθ.ɪ.kəl/', vi: 'có đạo đức, tôn trọng chuẩn mực', example: 'We only book ethical wildlife tours.', exampleVi: 'Chúng tôi chỉ đặt các tour động vật hoang dã có đạo đức.' },
        { en: 'preserve', ipa: '/prɪˈzɝːv/', vi: 'bảo tồn, giữ gìn', example: 'Entrance fees help preserve the national park.', exampleVi: 'Vé vào cổng giúp bảo tồn vườn quốc gia.' },
      ],
      patterns: [
        {
          en: 'Visiting during [shoulder season] helps avoid [overtourism] and keeps costs down.',
          vi: 'Đi vào [mùa giao mùa] giúp tránh [quá tải du lịch] và giữ chi phí hợp lý.',
        },
        {
          en: 'Make sure the tour operator [treats animals ethically / pays fair wages].',
          vi: 'Hãy chắc chắn đơn vị tour [đối xử nhân đạo với động vật / trả lương công bằng].',
        },
      ],
      pronunciation: [
        {
          sound: 'ethical /ˈeθ.ɪ.kəl/',
          ipa: '/ˈeθ.ɪ.kəl/',
          tip: { vi: 'Âm /θ/ ở giữa từ: É-thɪ-kồl, không đọc thành "e-ti-cồ".', en: 'Keep the voiceless /θ/ clear: ETH-ih-kuhl.' },
          example: 'ethical · overtourism · preserve',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Are you still planning to visit the coastal town in July?' },
        { speaker: 'B', text: 'Actually, we moved the trip to September. July is peak season and overtourism makes the beaches packed.' },
        { speaker: 'A', text: 'Smart move! September is shoulder season, so hotels will be quieter.' },
        { speaker: 'B', text: 'Exactly. Plus, we booked a small kayaking tour with a local guide who helps preserve the mangroves.' },
        { speaker: 'A', text: 'That sounds much more ethical than those huge party boats.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi trắc nghiệm.', en: 'Listen and answer the 3 quiz questions.' },
        { vi: 'Nói 1 câu giải thích vì sao bạn thích đi vào mùa giao mùa.', en: 'Say why traveling in shoulder season is better.' },
      ],
      voicePromptEn: 'Visiting during shoulder season helps us avoid overtourism and support local guides.',
      voicePromptVi: 'Đi du lịch vào mùa giao mùa giúp chúng tôi tránh quá tải và ủng hộ hướng dẫn viên địa phương.',
      nextDayTeaser: { vi: 'Ngày 3: Trải nghiệm bản địa sâu sắc: homestay, lớp nấu ăn, chợ phiên!', en: 'Day 3: Deep local experiences!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen and select the correct answer.' },
        items: [
          {
            id: 'w147d2-q1',
            question: { vi: 'Tại sao người B dời chuyến đi sang tháng Chín?', en: 'Why did Speaker B move the trip to September?' },
            options: ['July is too rainy', 'July is peak season with overtourism', 'Hotels are closed in July'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói tháng Bảy là mùa cao điểm và quá tải du lịch làm bãi biển chật kín.', en: 'Speaker B says July is peak season and beaches are packed.' },
          },
          {
            id: 'w147d2-q2',
            question: { vi: 'Tháng Chín được gọi là mùa gì?', en: 'What is September called in travel terms?' },
            options: ['Peak season', 'Off-limits season', 'Shoulder season'],
            correctIndex: 2,
            explanation: { vi: 'Người A nhận xét tháng Chín là "shoulder season".', en: 'Speaker A calls September shoulder season.' },
          },
          {
            id: 'w147d2-q3',
            question: { vi: 'Hướng dẫn viên địa phương của tour chèo kayak làm gì?', en: 'What does the local kayaking guide help do?' },
            options: ['Preserve the mangroves', 'Run party boats', 'Build new hotels'],
            correctIndex: 0,
            explanation: { vi: 'Người B nhắc hướng dẫn viên giúp bảo tồn rừng ngập mặn (mangroves).', en: 'The guide helps preserve the mangroves.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'authentic-local-immersion',
      title: { vi: 'Hòa mình vào đời sống bản địa', en: 'Authentic Local Immersion' },
      subtitle: { vi: 'homestay, street market, hands-on workshop, hospitality', en: 'Go beyond sightseeing photos' },
      goal: {
        vi: 'Kể về trải nghiệm ở homestay, tham gia workshop thủ công hoặc đi chợ địa phương.',
        en: 'Describe homestays, craft workshops, and local market visits.',
      },
      intro: {
        vi: 'Thay vì chỉ chụp ảnh check-in, trải nghiệm "hands-on" (tự tay làm) như học làm gốm hay nấu ăn với gia đình bản xứ tạo ra ký ức đáng nhớ nhất.',
        en: 'Hands-on activities like pottery or cooking with a host family create the richest travel memories.',
      },
      vocab: [
        { en: 'homestay', ipa: '/ˈhoʊm.steɪ/', vi: 'nhà dân cho khách ở cùng', example: 'Staying at a homestay gave us a real taste of village life.', exampleVi: 'Ở homestay cho chúng tôi cảm nhận chân thực về đời sống làng quê.' },
        { en: 'hospitality', ipa: '/ˌhɑː.spɪˈtæl.ə.ti/', vi: 'lòng hiếu khách', example: 'We were touched by the host family’s warm hospitality.', exampleVi: 'Chúng tôi rất xúc động trước lòng hiếu khách nồng hậu của gia đình chủ nhà.' },
        { en: 'hands-on', ipa: '/ˌhændzˈɑːn/', vi: 'thực hành trực tiếp', example: 'We joined a hands-on weaving workshop.', exampleVi: 'Chúng tôi tham gia một buổi thực hành dệt vải.' },
        { en: 'artisan', ipa: '/ˈɑːr.t̬ə.zən/', vi: 'nghệ nhân', example: 'Buying directly from local artisans keeps traditional crafts alive.', exampleVi: 'Mua trực tiếp từ nghệ nhân địa phương giúp giữ gìn nghề thủ công truyền thống.' },
      ],
      patterns: [
        {
          en: 'The highlight of the trip was [joining a hands-on workshop with local artisans].',
          vi: 'Điểm nhấn của chuyến đi là [tham gia buổi thực hành cùng các nghệ nhân địa phương].',
        },
        {
          en: 'Staying at a [homestay] allowed us to [connect with locals] rather than just [taking photos].',
          vi: 'Ở [homestay] cho phép chúng tôi [gắn kết với người dân] thay vì chỉ [chụp ảnh].',
        },
      ],
      pronunciation: [
        {
          sound: 'hospitality /ˌhɑː.spɪˈtæl.ə.ti/',
          ipa: '/ˌhɑː.spɪˈtæl.ə.ti/',
          tip: { vi: 'Nhấn âm 3 TÆL: ho-spì-TÆ-lờ-ti, âm /t/ cuối nhẹ thành /ɾ/.', en: 'Stress TAL: hah-spih-TAL-uh-tee.' },
          example: 'hospitality · artisan · homestay',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'What was the highlight of your trip to the northern mountains?' },
        { speaker: 'B', text: 'Definitely staying at a family homestay. Their hospitality was unforgettable.' },
        { speaker: 'A', text: 'Did you do any activities with them?' },
        { speaker: 'B', text: 'Yes! On Saturday morning, we walked to the street market and joined a hands-on indigo dyeing workshop with local artisans.' },
        { speaker: 'A', text: 'That sounds way more meaningful than a rushed bus tour.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời câu hỏi trắc nghiệm.', en: 'Listen and answer the quiz questions.' },
        { vi: 'Kể 2 câu về một trải nghiệm địa phương bạn từng thích.', en: 'Describe a local experience you enjoyed.' },
      ],
      voicePromptEn: 'The highlight of my trip was joining a hands-on workshop with local artisans and experiencing their warm hospitality.',
      voicePromptVi: 'Điểm nhấn chuyến đi của tôi là tham gia buổi thực hành cùng nghệ nhân và cảm nhận lòng hiếu khách nồng hậu.',
      nextDayTeaser: { vi: 'Ngày 4: Thách thức & cách giải quyết khi đi du lịch xanh!', en: 'Day 4: Challenges of sustainable travel!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn câu trả lời đúng theo nội dung hội thoại.', en: 'Choose the correct answer based on the dialogue.' },
        items: [
          {
            id: 'w147d3-q1',
            question: { vi: 'Điểm nhấn chuyến đi của người B là gì?', en: 'What was the highlight of Speaker B’s trip?' },
            options: ['A luxury resort', 'Staying at a family homestay', 'A rushed bus tour'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói: "Definitely staying at a family homestay."', en: 'Speaker B says staying at a family homestay.' },
          },
          {
            id: 'w147d3-q2',
            question: { vi: 'Sáng thứ Bảy họ đã làm gì?', en: 'What did they do on Saturday morning?' },
            options: ['Visited a museum alone', 'Went to a street market and a dyeing workshop', 'Climbed a mountain at dawn'],
            correctIndex: 1,
            explanation: { vi: 'Họ đi chợ và tham gia workshop nhuộm chàm cùng nghệ nhân.', en: 'They went to the street market and an indigo dyeing workshop.' },
          },
          {
            id: 'w147d3-q3',
            question: { vi: 'Người A so sánh trải nghiệm đó với điều gì?', en: 'What does Speaker A compare it to?' },
            options: ['A rushed bus tour', 'A cruise ship', 'A business conference'],
            correctIndex: 0,
            explanation: { vi: 'Người A nói nó ý nghĩa hơn nhiều so với "a rushed bus tour".', en: 'More meaningful than a rushed bus tour.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'balancing-budget-and-sustainability',
      title: { vi: 'Cân bằng ngân sách & Du lịch bền vững', en: 'Balancing Budget & Sustainability' },
      subtitle: { vi: 'on a budget, public transit, pack light, trade-off', en: 'Eco-friendly travel does not have to be expensive' },
      goal: {
        vi: 'Trình bày quan điểm cân bằng giữa chi phí hợp lý và bảo vệ môi trường khi đi du lịch.',
        en: 'Explain practical trade-offs between travel budget and sustainability.',
      },
      intro: {
        vi: 'Nhiều người nghĩ du lịch xanh rất đắt đỏ, nhưng thực tế đi xe buýt địa phương, mang hành lý gọn nhẹ và ăn quán bình dân lại vừa tiết kiệm vừa ít khí thải.',
        en: 'Many people assume eco-travel is pricey, yet taking public transit, packing light, and eating locally actually save money.',
      },
      vocab: [
        { en: 'pack light', ipa: '/pæk laɪt/', vi: 'mang hành lý gọn nhẹ', example: 'Packing light makes transfers between trains effortless.', exampleVi: 'Mang hành lý gọn nhẹ giúp việc chuyển tàu trở nên nhẹ nhàng.' },
        { en: 'public transit', ipa: '/ˈpʌb.lɪk ˈtræn.zɪt/', vi: 'giao thông công cộng', example: 'Using public transit saved us money and let us see daily life.', exampleVi: 'Đi giao thông công cộng giúp tiết kiệm tiền và ngắm nhịp sống thường ngày.' },
        { en: 'trade-off', ipa: '/ˈtreɪd.ɔːf/', vi: 'sự đánh đổi, cân nhắc hai mặt', example: 'Taking a slower train is a fair trade-off for lower emissions.', exampleVi: 'Đi tàu chậm hơn một chút là sự đánh đổi xứng đáng để giảm khí thải.' },
        { en: 'accessible', ipa: '/əkˈses.ə.bəl/', vi: 'dễ tiếp cận, hợp túi tiền', example: 'Sustainable travel should be accessible to students too.', exampleVi: 'Du lịch bền vững cũng nên dễ tiếp cận với sinh viên.' },
      ],
      patterns: [
        {
          en: 'Even if you are traveling [on a budget], you can still [use public transit and pack light].',
          vi: 'Ngay cả khi đi du lịch [tiết kiệm], bạn vẫn có thể [đi phương tiện công cộng và mang đồ gọn nhẹ].',
        },
        {
          en: 'The extra [travel time] is a worthwhile trade-off for [a cleaner trip].',
          vi: 'Thêm một chút [thời gian di chuyển] là sự đánh đổi đáng giá cho [một chuyến đi xanh hơn].',
        },
      ],
      pronunciation: [
        {
          sound: 'accessible /əkˈses.ə.bəl/',
          ipa: '/əkˈses.ə.bəl/',
          tip: { vi: 'Chữ "cc" đọc thành /ks/: ờk-SÉS-sờ-bồl.', en: 'Pronounce "cc" as /ks/: uhk-SES-uh-buhl.' },
          example: 'accessible · transit · trade-off',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I would love to travel more sustainably, but eco-lodges seem way out of my budget.' },
        { speaker: 'B', text: 'That is a common myth! You do not need an expensive lodge to travel responsibly.' },
        { speaker: 'A', text: 'Really? What can I do on a student budget?' },
        { speaker: 'B', text: 'Start by packing light, taking public transit, and eating at neighborhood stalls.' },
        { speaker: 'A', text: 'True—those habits actually save money while lowering waste.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm bài kiểm tra.', en: 'Listen and complete the quiz.' },
        { vi: 'Nói 2 mẹo du lịch vừa tiết kiệm vừa thân thiện môi trường.', en: 'Share 2 budget-friendly eco-travel tips.' },
      ],
      voicePromptEn: 'Even on a budget, packing light and using public transit are easy ways to travel sustainably.',
      voicePromptVi: 'Ngay cả khi tiết kiệm, mang hành lý gọn nhẹ và đi giao thông công cộng vẫn giúp du lịch bền vững.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói 60 giây tổng hợp trải nghiệm du lịch bền vững!', en: 'Day 5: 60-second sustainable travel monologue!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn thông tin chính xác.', en: 'Listen and choose the correct detail.' },
        items: [
          {
            id: 'w147d4-q1',
            question: { vi: 'Người A lo lắng điều gì về du lịch bền vững?', en: 'What is Speaker A worried about?' },
            options: ['Packing too much', 'Eco-lodges being too expensive', 'Getting lost on buses'],
            correctIndex: 1,
            explanation: { vi: 'Người A nghĩ các khu nghỉ dưỡng sinh thái vượt quá ngân sách.', en: 'Speaker A says eco-lodges seem out of budget.' },
          },
          {
            id: 'w147d4-q2',
            question: { vi: 'Người B gợi ý những cách nào cho ngân sách sinh viên?', en: 'What does Speaker B suggest for a student budget?' },
            options: ['Renting a private car', 'Packing light, public transit, neighborhood stalls', 'Booking 5-star hotels'],
            correctIndex: 1,
            explanation: { vi: 'Người B khuyên mang gọn nhẹ, đi xe công cộng và ăn quán bình dân.', en: 'Packing light, public transit, and neighborhood stalls.' },
          },
          {
            id: 'w147d4-q3',
            question: { vi: 'Hai người đồng ý điều gì ở cuối hội thoại?', en: 'What do they agree on at the end?' },
            options: ['Those habits save money and lower waste', 'Eco-travel is only for rich people', 'Trains are always slower'],
            correctIndex: 0,
            explanation: { vi: 'Cả hai đồng ý các thói quen đó vừa tiết kiệm tiền vừa giảm rác thải.', en: 'Those habits save money while lowering waste.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'sustainable-trip-storytelling',
      title: { vi: 'Kể lại chuyến đi bền vững đáng nhớ', en: 'Storytelling: A Meaningful Eco-Trip' },
      subtitle: { vi: 'Bài nói liên hoàn 60 giây dùng từ nối B1', en: '60-second structured travel reflection' },
      goal: {
        vi: 'Trình bày một bài nói 60 giây mạch lạc về điểm đến, lựa chọn xanh và bài học rút ra.',
        en: 'Deliver a cohesive 60-second talk covering destination, eco-choices, and reflection.',
      },
      intro: {
        vi: 'Ngày 5 là lúc ghép toàn bộ từ vựng Tuần 147 thành một câu chuyện trôi chảy: đi đâu, tránh điều gì, trải nghiệm gì và cảm nhận sau chuyến đi.',
        en: 'Day 5 brings Week 147 together into a smooth 60-second story with clear transitions.',
      },
      vocab: [
        { en: 'leave no trace', ipa: '/liːv noʊ treɪs/', vi: 'không để lại dấu vết rác thải', example: 'Our hiking group followed the leave-no-trace rule.', exampleVi: 'Nhóm leo núi của chúng tôi tuân thủ nguyên tắc không xả rác.' },
        { en: 'eye-opening', ipa: '/ˈaɪˌoʊ.pən.ɪŋ/', vi: 'mở mang tầm mắt', example: 'Talking with local farmers was truly eye-opening.', exampleVi: 'Trò chuyện với nông dân địa phương thực sự mở mang tầm mắt.' },
      ],
      patterns: [
        {
          en: 'What made the trip truly eye-opening was [seeing how the village protects its forest].',
          vi: 'Điều khiến chuyến đi thực sự mở mang tầm mắt là [thấy ngôi làng bảo vệ rừng thế nào].',
        },
      ],
      pronunciation: [
        {
          sound: 'leave no trace /liːv noʊ treɪs/',
          ipa: '/liːv noʊ treɪs/',
          tip: { vi: 'Giữ âm /v/ trong "leave" và âm /s/ rõ ở cuối "trace".', en: 'Keep /v/ voiced in "leave" and /s/ crisp in "trace".' },
          example: 'leave no trace · eye-opening',
        },
      ],
      audioLines: [
        'Last autumn, I visited a small mountain valley during shoulder season.',
        'Instead of driving, I took a regional train and packed light for four days.',
        'I stayed at a locally owned homestay where the host cooked fresh farm vegetables.',
        'The highlight was joining a hands-on bamboo weaving class with village artisans.',
        'We followed a strict leave-no-trace rule on every trail, and the whole experience was truly eye-opening.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần để nắm nhịp ngắt nghỉ.', en: 'Listen twice to catch the phrasing and pauses.' },
        { vi: 'Tự thu âm bài nói 60 giây về một chuyến đi xanh lý tưởng của bạn.', en: 'Record your own 60-second ideal eco-trip talk.' },
      ],
      voicePromptEn: 'Last autumn, I traveled during shoulder season, stayed at a locally owned homestay, and followed a leave-no-trace rule.',
      voicePromptVi: 'Mùa thu năm ngoái, tôi đi du lịch vào mùa giao mùa, ở homestay địa phương và tuân thủ nguyên tắc không xả rác.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ nhanh về du lịch bền vững!', en: 'Day 6: Rapid-fire Speed Drill on sustainable travel!' },
    },
    {
      dayNumber: 6,
      slug: 'week147-speed-drill',
      title: { vi: 'Phản xạ nhanh: Du lịch bền vững', en: 'Speed Drill: Sustainable Travel' },
      subtitle: { vi: 'Trả lời dứt khoát trong 4–5 giây', en: 'Answer within 4–5 seconds cleanly' },
      goal: {
        vi: 'Phản xạ nhanh với câu hỏi B1 về thói quen du lịch xanh và trải nghiệm bản địa.',
        en: 'Respond promptly to B1 questions on eco-travel and local immersion.',
      },
      intro: {
        vi: 'Giữ câu trả lời gọn, dùng 1 cụm từ khóa Tuần 147 trong mỗi câu phản xạ!',
        en: 'Keep answers crisp and include one Week 147 keyword in every response!',
      },
      vocab: [
        { en: 'refillable', ipa: '/ˌriːˈfɪl.ə.bəl/', vi: 'có thể châm lại nhiều lần', example: 'Always pack a refillable bottle.', exampleVi: 'Luôn mang theo bình có thể châm nước lại.' },
      ],
      patterns: [
        { en: 'Instead of [V-ing], I prefer [V-ing]...', vi: 'Thay vì [làm gì], tôi thích [làm gì] hơn...' },
      ],
      pronunciation: [
        {
          sound: 'sustainable · ethical',
          ipa: '/səˈsteɪ.nə.bəl · ˈeθ.ɪ.kəl/',
          tip: { vi: 'Đọc rõ trọng âm và âm /θ/ trong "ethical".', en: 'Hit stress and /θ/ cleanly.' },
          example: 'sustainable · ethical · homestay',
        },
      ],
      audioLines: ['Why do you prefer shoulder season? Because it avoids overtourism and saves money!'],
      missionSteps: [
        { vi: 'Hoàn thành cả 5 câu Speed Drill đúng thời gian.', en: 'Complete all 5 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'I avoid single-use plastic by carrying a refillable bottle and choosing locally owned cafés.',
      voicePromptVi: 'Tôi tránh nhựa dùng một lần bằng cách mang bình nước cá nhân và chọn quán cà phê địa phương.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai lên kế hoạch chuyến đi xanh cùng bạn đồng hành!', en: 'Day 7: Role-play planning an eco-friendly trip!' },
      speedDrill: [
        {
          id: 'w147-sd1',
          questionEn: 'How do you lower your carbon footprint when traveling?',
          questionVi: 'Bạn giảm dấu chân carbon khi đi du lịch bằng cách nào?',
          responseSeconds: 5,
          modelAnswerEn: 'Instead of flying short distances, I take trains and use public transit.',
          hintVi: 'Dùng "Instead of..." + phương tiện xanh.',
        },
        {
          id: 'w147-sd2',
          questionEn: 'Why is shoulder season better than peak season?',
          questionVi: 'Tại sao mùa giao mùa tốt hơn mùa cao điểm?',
          responseSeconds: 5,
          modelAnswerEn: 'It helps avoid overtourism, and prices are much fairer.',
          hintVi: 'Nhắc đến "overtourism" và giá cả.',
        },
        {
          id: 'w147-sd3',
          questionEn: 'Where do you prefer to stay for an authentic experience?',
          questionVi: 'Bạn thích ở đâu để có trải nghiệm chân thực?',
          responseSeconds: 4,
          modelAnswerEn: 'I prefer staying at a locally owned homestay off the beaten path.',
          hintVi: 'Dùng "locally owned homestay" hoặc "off the beaten path".',
        },
        {
          id: 'w147-sd4',
          questionEn: 'How can travelers avoid single-use plastic?',
          questionVi: 'Du khách có thể tránh nhựa dùng một lần thế nào?',
          responseSeconds: 4,
          modelAnswerEn: 'We can pack a refillable water bottle and a cloth tote bag.',
          hintVi: 'Nhắc "refillable bottle".',
        },
        {
          id: 'w147-sd5',
          questionEn: 'What local activity would you recommend to a friend?',
          questionVi: 'Bạn sẽ gợi ý hoạt động địa phương nào cho bạn bè?',
          responseSeconds: 5,
          modelAnswerEn: 'I would recommend joining a hands-on workshop with local artisans.',
          hintVi: 'Dùng "hands-on workshop" hoặc "artisans".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week147-roleplay',
      title: { vi: 'Nhập vai: Lên kế hoạch Chuyến đi Xanh', en: 'Role-Play: Planning a Sustainable Trip' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng bạn đồng hành Claire', en: '8-turn trip planning with Claire' },
      goal: {
        vi: 'Thương lượng thời điểm đi, phương tiện, chỗ ở và hoạt động bản địa một cách thuyết phục.',
        en: 'Negotiate timing, transit, lodging, and local activities naturally.',
      },
      intro: {
        vi: 'Bạn và Claire đang lên kế hoạch cho kỳ nghỉ 4 ngày. Hãy thuyết phục bạn ấy chọn phương án bền vững và giàu trải nghiệm bản địa!',
        en: 'You and Claire are planning a 4-day getaway. Pitch sustainable, authentic choices!',
      },
      vocab: [
        { en: 'eco-conscious', ipa: '/ˌiː.koʊˈkɑːn.ʃəs/', vi: 'có ý thức bảo vệ môi trường', example: 'Let us plan an eco-conscious itinerary.', exampleVi: 'Hãy lên một lịch trình có ý thức bảo vệ môi trường nhé.' },
      ],
      patterns: [
        { en: 'How about [visiting during shoulder season] instead of [July]?', vi: 'Hay là mình [đi vào mùa giao mùa] thay vì [tháng Bảy] nhé?' },
      ],
      pronunciation: [
        {
          sound: 'eco-conscious /ˌiː.koʊˈkɑːn.ʃəs/',
          ipa: '/ˌiː.koʊˈkɑːn.ʃəs/',
          tip: { vi: 'Nhấn KÁN: i-kô-KÁN-shờs.', en: 'Stress CON: ee-koh-KON-shuhs.' },
          example: 'eco-conscious · sustainable · homestay',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Should we fly down to the coast in mid-July?' },
        { speaker: 'B', text: 'How about going in September instead? It is shoulder season, so we avoid overtourism.' },
        { speaker: 'A', text: 'Good point! And where should we stay?' },
        { speaker: 'B', text: 'Let us book a locally owned homestay and join a hands-on cooking class.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt hội thoại với Claire và tự đánh giá theo tiêu chí.', en: 'Complete the 8-turn role-play with Claire and self-rate.' },
      ],
      voicePromptEn: 'How about going in shoulder season, taking the train, and staying at a locally owned homestay?',
      voicePromptVi: 'Hay là mình đi vào mùa giao mùa, đi tàu hỏa và ở homestay địa phương nhé?',
      nextDayTeaser: { vi: 'Tuần 148: Ẩm thực thế giới & Cách mô tả hương vị tinh tế!', en: 'Week 148: World Cuisine & Describing Flavors!' },
      rolePlay: {
        scenario: { vi: 'Cùng bạn đồng hành Claire lên lịch trình du lịch 4 ngày bền vững.', en: 'Planning a 4-day sustainable getaway with Claire.' },
        partnerName: 'Claire',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Hey! I am excited about our four-day trip. Should we book flights for the peak summer weekend?', vi: 'Chào bạn! Mình háo hức chuyến đi 4 ngày quá. Mình đặt vé máy bay cuối tuần cao điểm mùa hè nhé?' },
          { speaker: 'learner', en: 'Actually, how about traveling during shoulder season and taking the train to lower our carbon footprint?', vi: 'Thật ra hay là mình đi vào mùa giao mùa và đi tàu hỏa để giảm dấu chân carbon nhé?', hint: { vi: 'Đề xuất "shoulder season" và "carbon footprint".', en: 'Suggest shoulder season and taking the train.' } },
          { speaker: 'partner', en: 'Smart idea—trains are relaxing too! Do you want to stay at a big international resort?', vi: 'Ý hay đấy—đi tàu cũng thư giãn nữa! Bạn muốn ở resort quốc tế lớn không?' },
          { speaker: 'learner', en: 'I would rather stay at a locally owned homestay off the beaten path so our money supports the village.', vi: 'Mình thích ở homestay của người dân ở khu yên tĩnh hơn để tiền mình hỗ trợ trực tiếp cho làng.', hint: { vi: 'Dùng "locally owned homestay" và "off the beaten path".', en: 'Use "locally owned homestay" and "off the beaten path".' } },
          { speaker: 'partner', en: 'Love that! What kind of activities should we put on our itinerary?', vi: 'Tuyệt vời! Mình nên thêm hoạt động gì vào lịch trình?' },
          { speaker: 'learner', en: 'Let us visit the morning street market and join a hands-on workshop with local artisans.', vi: 'Mình đi chợ sáng rồi tham gia buổi thực hành thủ công cùng nghệ nhân địa phương nhé.', hint: { vi: 'Nhắc đến "hands-on workshop" và "artisans".', en: 'Mention a hands-on workshop with artisans.' } },
          { speaker: 'partner', en: 'Sounds amazing. Anything we should pack to keep the trip low-waste?', vi: 'Nghe mê quá. Mình cần mang gì để chuyến đi ít rác thải hơn?' },
          { speaker: 'learner', en: 'Let us pack light and bring refillable water bottles so we avoid single-use plastic.', vi: 'Mình mang hành lý gọn nhẹ và đem bình nước cá nhân để tránh nhựa dùng một lần nhé.', hint: { vi: 'Dùng "pack light" và "single-use plastic".', en: 'Mention packing light and avoiding single-use plastic.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w147-c1', label: { vi: 'Đề xuất giải pháp du lịch xanh thuyết phục', en: 'Persuasive eco-travel suggestions' }, description: { vi: 'Nêu rõ lý do chọn tàu, mùa giao mùa và homestay.', en: 'Explained train, shoulder season, and homestay clearly.' }, maxPoints: 5 },
        { id: 'w147-c2', label: { vi: 'Dùng đúng từ vựng B1 chủ đề bền vững', en: 'Accurate B1 sustainability vocabulary' }, description: { vi: 'Vận dụng được carbon footprint, locally owned, single-use plastic.', en: 'Used key terms naturally in context.' }, maxPoints: 5 },
        { id: 'w147-c3', label: { vi: 'Phát âm rõ ràng, ngữ điệu gợi ý tự nhiên', en: 'Clear pronunciation and inviting tone' }, description: { vi: 'Nhấn đúng trọng âm sustainable, ethical, hospitality.', en: 'Accurate word stress and friendly phrasing.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_148 = buildWeekLessons({
  weekNumber: 148,
  level: 'Level A2→B1',
  weekTitleVi: 'Ẩm thực thế giới & Mô tả hương vị',
  weekTitleEn: 'World Cuisine & Describing Flavors',
  days: [
    {
      dayNumber: 1,
      slug: 'beyond-delicious-flavor-words',
      title: { vi: 'Vượt qua từ "Delicious": Mô tả vị & kết cấu', en: 'Beyond "Delicious": Flavor & Texture' },
      subtitle: { vi: 'savory, tangy, crispy, tender, rich, aromatic', en: 'Describe food like a true foodie' },
      goal: {
        vi: 'Miêu tả chính xác hương vị (mặn đậm, chua thanh, thơm nức) và kết cấu món ăn (giòn, mềm tan).',
        en: 'Describe taste and texture vividly using B1 culinary adjectives.',
      },
      intro: {
        vi: 'Thay vì món nào cũng khen "delicious" hay "good", người bản xứ dùng "crispy" (giòn rụm), "tangy" (chua thanh), "savory" (mặn đậm đà) để người nghe hình dung ngay món ăn.',
        en: 'Instead of repeating "delicious", native speakers paint a picture with words like crispy, tangy, savory, and aromatic.',
      },
      vocab: [
        { en: 'savory', ipa: '/ˈseɪ.vɚ.i/', vi: 'đậm đà vị mặn/umami (không ngọt)', example: 'I prefer savory breakfasts like pho over sweet pastries.', exampleVi: 'Tôi thích bữa sáng đậm đà như phở hơn bánh ngọt.' },
        { en: 'tangy', ipa: '/ˈtæŋ.i/', vi: 'chua thanh, kích thích vị giác', example: 'The lime dressing gives the salad a tangy kick.', exampleVi: 'Nước sốt chanh tạo vị chua thanh rất bắt miệng cho món gỏi.' },
        { en: 'crispy', ipa: '/ˈkrɪs.pi/', vi: 'giòn rụm', example: 'The spring rolls came out golden and crispy.', exampleVi: 'Món chả giò chiên lên vàng ươm và giòn rụm.' },
        { en: 'tender', ipa: '/ˈten.dɚ/', vi: 'mềm (thịt, rau nấu chín tới)', example: 'Slow-cooking makes the beef super tender.', exampleVi: 'Hầm chậm làm thịt bò mềm rục.' },
        { en: 'aromatic', ipa: '/ˌer.əˈmæt.ɪk/', vi: 'thơm nồng nàn (thảo mộc, gia vị)', example: 'Lemongrass and star anise make the broth deeply aromatic.', exampleVi: 'Sả và hoa hồi khiến nước dùng thơm nồng nàn.' },
      ],
      patterns: [
        {
          en: 'It is [crispy on the outside] and [tender on the inside], with a [tangy] dipping sauce.',
          vi: 'Món này [bên ngoài giòn] và [bên trong mềm], ăn kèm nước chấm [chua thanh].',
        },
        {
          en: 'The dish has a [rich, aromatic] broth made with [herbs and spices].',
          vi: 'Món ăn có nước dùng [đậm đà, thơm nồng] nấu từ [thảo mộc và gia vị].',
        },
      ],
      pronunciation: [
        {
          sound: 'savory /ˈseɪ.vɚ.i/',
          ipa: '/ˈseɪ.vɚ.i/',
          tip: { vi: 'Nhấn âm đầu SAY: SAY-vờ-ri, không đọc thành "sa-vo-ri".', en: 'Stress SAY: SAY-vuh-ree.' },
          example: 'savory · tangy · aromatic',
        },
      ],
      audioLines: [
        'One of my favorite street foods is crispy rice pancakes.',
        'They are crispy on the outside, tender inside, and packed with savory shrimp.',
        'You wrap them in fresh herbs and dip them into a tangy fish sauce.',
        'The herbs make every bite feel light and aromatic.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu mô tả bánh xèo/món cuốn.', en: 'Listen to the 4 lines describing flavor and texture.' },
        { vi: 'Mô tả 1 món Việt bạn thích bằng ít nhất 3 tính từ mới.', en: 'Describe a Vietnamese dish using at least 3 new adjectives.' },
      ],
      voicePromptEn: 'This dish is crispy on the outside and tender on the inside, served with a tangy dipping sauce.',
      voicePromptVi: 'Món này bên ngoài giòn, bên trong mềm, ăn kèm nước chấm chua thanh.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe thực khách gọi món & hỏi thành phần tại nhà hàng quốc tế!', en: 'Day 2: Ordering & asking about ingredients!' },
    },
    {
      dayNumber: 2,
      slug: 'exploring-world-menus',
      title: { vi: 'Khám phá thực đơn quốc tế & Hỏi thành phần', en: 'Exploring World Menus & Ingredients' },
      subtitle: { vi: 'simmered, marinated, mildly spiced, dietary restriction', en: 'Order confidently in any international restaurant' },
      goal: {
        vi: 'Nghe hiểu cách đầu bếp/phục vụ giải thích cách chế biến và mức độ cay của món ăn.',
        en: 'Understand preparation methods, spice levels, and ingredients.',
      },
      intro: {
        vi: 'Khi ăn món Ấn, Thái hay Mexico, biết hỏi món được "marinated" (ướp) hay "simmered" (ninh nhỏ lửa) với gì sẽ giúp bạn chọn đúng món hợp khẩu vị.',
        en: 'Knowing terms like marinated, simmered, and mildly spiced helps you order with confidence.',
      },
      vocab: [
        { en: 'marinated', ipa: '/ˈmer.ə.neɪ.t̬ɪd/', vi: 'được tẩm ướp', example: 'The chicken is marinated in yogurt and garlic.', exampleVi: 'Thịt gà được ướp với sữa chua và tỏi.' },
        { en: 'simmered', ipa: '/ˈsɪm.ɚd/', vi: 'được ninh/kho nhỏ lửa', example: 'The curry is simmered in coconut milk for an hour.', exampleVi: 'Món cà ri được ninh trong nước cốt dừa suốt một tiếng.' },
        { en: 'mildly spiced', ipa: '/ˈmaɪld.li spaɪst/', vi: 'cay nhẹ, gia vị dịu', example: 'I would like something mildly spiced, please.', exampleVi: 'Cho tôi món nào cay nhẹ thôi nhé.' },
        { en: 'garnished with', ipa: '/ˈɡɑːr.nɪʃt wɪð/', vi: 'được trang trí/rắc thêm bên trên', example: 'It is garnished with toasted peanuts and cilantro.', exampleVi: 'Món ăn được rắc thêm đậu phộng rang và rau mùi.' },
      ],
      patterns: [
        {
          en: 'Could you tell me if this dish is [mildly spiced] or [very hot]?',
          vi: 'Bạn cho mình hỏi món này [cay nhẹ] hay [rất cay] vậy?',
        },
        {
          en: 'It is [marinated in herbs] and [simmered slowly] until tender.',
          vi: 'Món này được [ướp thảo mộc] rồi [ninh nhỏ lửa] cho đến khi mềm.',
        },
      ],
      pronunciation: [
        {
          sound: 'marinated /ˈmer.ə.neɪ.t̬ɪd/',
          ipa: '/ˈmer.ə.neɪ.t̬ɪd/',
          tip: { vi: 'Nhấn âm đầu ME: ME-rờ-nây-tịd.', en: 'Stress MER: MER-uh-nay-tid.' },
          example: 'marinated · simmered · garnished',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Excuse me, I have never tried Moroccan food before. What do you recommend?' },
        { speaker: 'B', text: 'Our lamb tagine is very popular. The meat is marinated in warm spices and simmered with apricots.' },
        { speaker: 'A', text: 'That sounds delicious! Is it very spicy?' },
        { speaker: 'B', text: 'Not at all—it is mildly spiced, slightly sweet, and garnished with toasted almonds.' },
        { speaker: 'A', text: 'Perfect, I will have that with flatbread, please.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi.', en: 'Listen and answer the 3 quiz questions.' },
        { vi: 'Tập hỏi nhân viên phục vụ về độ cay của một món ăn.', en: 'Practice asking a server about spice level.' },
      ],
      voicePromptEn: 'Could you tell me if the lamb tagine is mildly spiced or very hot?',
      voicePromptVi: 'Bạn cho mình hỏi món hầm cừu này cay nhẹ hay rất cay vậy?',
      nextDayTeaser: { vi: 'Ngày 3: Văn hóa ẩm thực đường phố & Chia sẻ món ăn!', en: 'Day 3: Street food culture & sharing dishes!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại gọi món và chọn đáp án đúng.', en: 'Listen to the ordering dialogue and choose the right answer.' },
        items: [
          {
            id: 'w148d2-q1',
            question: { vi: 'Món lamb tagine được nấu cùng nguyên liệu gì?', en: 'What is the lamb tagine simmered with?' },
            options: ['Coconut milk', 'Apricots', 'Tomatoes and cheese'],
            correctIndex: 1,
            explanation: { vi: 'Phục vụ nói thịt cừu được ninh cùng mơ khô (apricots).', en: 'Simmered with apricots.' },
          },
          {
            id: 'w148d2-q2',
            question: { vi: 'Độ cay của món ăn thế nào?', en: 'How spicy is the dish?' },
            options: ['Extremely hot', 'Mildly spiced and slightly sweet', 'Completely plain'],
            correctIndex: 1,
            explanation: { vi: 'Phục vụ nói: "it is mildly spiced, slightly sweet".', en: 'Mildly spiced and slightly sweet.' },
          },
          {
            id: 'w148d2-q3',
            question: { vi: 'Món ăn được rắc thêm gì lên trên?', en: 'What is it garnished with?' },
            options: ['Toasted almonds', 'Fresh chili', 'Fried shallots'],
            correctIndex: 0,
            explanation: { vi: 'Món được rắc thêm hạnh nhân rang (toasted almonds).', en: 'Garnished with toasted almonds.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'street-food-and-food-culture',
      title: { vi: 'Văn hóa ẩm thực đường phố & Chia sẻ bàn ăn', en: 'Street Food & Dining Etiquette' },
      subtitle: { vi: 'comfort food, fusion, portion, food stall', en: 'Talk about food traditions across cultures' },
      goal: {
        vi: 'So sánh văn hóa ăn uống giữa các nước (chia sẻ món chung vs gọi phần riêng, món ăn vặt đường phố).',
        en: 'Compare dining customs and talk about comfort food and street stalls.',
      },
      intro: {
        vi: 'Ẩm thực phản ánh văn hóa: ở Việt Nam hay Tây Ban Nha mọi người thích gọi nhiều món nhỏ để chia sẻ, tạo cảm giác gắn kết.',
        en: 'Food reflects culture: sharing small plates at street stalls or tapas bars brings people together.',
      },
      vocab: [
        { en: 'comfort food', ipa: '/ˈkʌm.fɚt fuːd/', vi: 'món ăn gợi cảm giác ấm áp, quen thuộc', example: 'Warm noodle soup is my ultimate comfort food.', exampleVi: 'Bún phở nóng là món ăn vỗ về tâm hồn số một của tôi.' },
        { en: 'fusion', ipa: '/ˈfjuː.ʒən/', vi: 'ẩm thực kết hợp nhiều nền văn hóa', example: 'Korean-Mexican tacos are a fun fusion dish.', exampleVi: 'Bánh taco kiểu Hàn-Mexico là một món kết hợp rất thú vị.' },
        { en: 'portion', ipa: '/ˈpɔːr.ʃən/', vi: 'khẩu phần ăn', example: 'The portions here are generous, so we can share.', exampleVi: 'Khẩu phần ở đây rất nhiều nên mình có thể ăn chung.' },
        { en: 'acquired taste', ipa: '/əˈkwaɪɚd teɪst/', vi: 'món phải ăn quen mới thấy ngon', example: 'Durian is an acquired taste for many visitors.', exampleVi: 'Sầu riêng là món nhiều du khách phải thử vài lần mới quen vị.' },
      ],
      patterns: [
        {
          en: 'In my culture, we usually [order several dishes to share] rather than [eating separate plates].',
          vi: 'Trong văn hóa của tôi, mọi người thường [gọi nhiều món ăn chung] hơn là [ăn phần riêng].',
        },
        {
          en: '[Fermented tofu] can be an acquired taste, but locals love it.',
          vi: '[Đậu phụ lên men] có thể hơi kén người ăn ban đầu, nhưng người bản địa rất mê.',
        },
      ],
      pronunciation: [
        {
          sound: 'fusion /ˈfjuː.ʒən/',
          ipa: '/ˈfjuː.ʒən/',
          tip: { vi: 'Âm giữa là /ʒ/ rung nhẹ: FYOO-zhần.', en: 'Use voiced /ʒ/: FYOO-zhuhn.' },
          example: 'fusion · portion · comfort food',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Have you ever tried the night market food stalls downtown?' },
        { speaker: 'B', text: 'Yes! I love the fusion tacos and grilled skewers there.' },
        { speaker: 'A', text: 'Are the portions big?' },
        { speaker: 'B', text: 'They are medium-sized, which is great because you can share several dishes with friends.' },
        { speaker: 'A', text: 'That is my favorite way to eat—trying a little bit of everything!' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm bài kiểm tra.', en: 'Listen and complete the quiz.' },
        { vi: 'Nói về món "comfort food" của bạn bằng 2 câu.', en: 'Talk about your comfort food in 2 sentences.' },
      ],
      voicePromptEn: 'Warm noodle soup is my ultimate comfort food, especially on a rainy evening.',
      voicePromptVi: 'Mì nước nóng là món ăn quen thuộc vỗ về tâm hồn nhất của tôi, nhất là vào tối mưa.',
      nextDayTeaser: { vi: 'Ngày 4: Nấu ăn tại nhà & Giới thiệu công thức món tủ!', en: 'Day 4: Home cooking & sharing a recipe!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn câu trả lời đúng.', en: 'Listen and pick the right answer.' },
        items: [
          {
            id: 'w148d3-q1',
            question: { vi: 'Người B thích món gì ở chợ đêm?', en: 'What does Speaker B love at the night market?' },
            options: ['Fusion tacos and grilled skewers', 'Ice cream only', 'Formal steak dinners'],
            correctIndex: 0,
            explanation: { vi: 'Người B nhắc đến "fusion tacos and grilled skewers".', en: 'Fusion tacos and grilled skewers.' },
          },
          {
            id: 'w148d3-q2',
            question: { vi: 'Tại sao khẩu phần vừa phải lại tiện?', en: 'Why are medium-sized portions great?' },
            options: ['They are cheaper to throw away', 'You can share several dishes with friends', 'You finish in two minutes'],
            correctIndex: 1,
            explanation: { vi: 'Bạn có thể chia sẻ nhiều món khác nhau cùng bạn bè.', en: 'You can share several dishes with friends.' },
          },
          {
            id: 'w148d3-q3',
            question: { vi: 'Cách ăn yêu thích của người A là gì?', en: 'What is Speaker A’s favorite way to eat?' },
            options: ['Eating one huge steak', 'Trying a little bit of everything', 'Eating alone quickly'],
            correctIndex: 1,
            explanation: { vi: 'Người A thích "trying a little bit of everything".', en: 'Trying a little bit of everything.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'explaining-a-signature-dish',
      title: { vi: 'Giới thiệu món tủ & Cách chế biến', en: 'Explaining a Signature Dish' },
      subtitle: { vi: 'signature dish, balance of flavors, stir-fry, from scratch', en: 'Walk someone through how a dish is made' },
      goal: {
        vi: 'Giải thích trình tự nấu một món ăn từ đầu ("from scratch") và sự cân bằng vị chua-cay-mặn-ngọt.',
        en: 'Explain how a dish is made from scratch and how its flavors balance.',
      },
      intro: {
        vi: 'Khi bạn bè quốc tế hỏi về một món ăn Việt, bạn chỉ cần nêu 3 ý: nguyên liệu chính, cách nấu (xào/ninh/nướng) và sự cân bằng hương vị.',
        en: 'When explaining a signature dish, cover three steps: main ingredients, cooking method, and flavor balance.',
      },
      vocab: [
        { en: 'from scratch', ipa: '/frʌm skrætʃ/', vi: 'tự làm từ đầu (không dùng đồ làm sẵn)', example: 'My grandmother makes the broth from scratch.', exampleVi: 'Bà tôi tự nấu nước dùng từ đầu.' },
        { en: 'balance of flavors', ipa: '/ˈbæl.əns əv ˈfleɪ.vɚz/', vi: 'sự cân bằng hương vị', example: 'Thai and Vietnamese dishes focus on a balance of flavors.', exampleVi: 'Món Thái và món Việt chú trọng sự cân bằng hương vị.' },
        { en: 'stir-fry', ipa: '/ˈstɝː.fraɪ/', vi: 'xào nhanh trên lửa lớn', example: 'Stir-fry the garlic for thirty seconds before adding greens.', exampleVi: 'Xào thơm tỏi 30 giây trước khi cho rau xanh vào.' },
        { en: 'mouthwatering', ipa: '/ˈmaʊθˌwɔː.t̬ɚ.ɪŋ/', vi: 'thơm ngon đến ứa nước miếng', example: 'The smell from the kitchen was mouthwatering.', exampleVi: 'Mùi thơm từ bếp tỏa ra ngon đến ứa nước miếng.' },
      ],
      patterns: [
        {
          en: 'First, you [marinate the meat], then you [stir-fry it] on high heat for a few minutes.',
          vi: 'Đầu tiên, bạn [ướp thịt], sau đó [xào nhanh] trên lửa lớn vài phút.',
        },
        {
          en: 'What makes it special is the [balance of sweet, salty, and tangy flavors].',
          vi: 'Điều làm món này đặc biệt là [sự cân bằng giữa vị ngọt, mặn và chua thanh].',
        },
      ],
      pronunciation: [
        {
          sound: 'mouthwatering /ˈmaʊθˌwɔː.t̬ɚ.ɪŋ/',
          ipa: '/ˈmaʊθˌwɔː.t̬ɚ.ɪŋ/',
          tip: { vi: 'Bật rõ âm /θ/ ở cuối "mouth" rồi nối sang "watering": MAOTH-wo-tờ-ring.', en: 'Keep /θ/ in "mouth" clear before "watering".' },
          example: 'mouthwatering · from scratch · stir-fry',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'This caramelized pork smells mouthwatering! Did you buy the sauce?' },
        { speaker: 'B', text: 'No, I made it from scratch using coconut water, garlic, and fish sauce.' },
        { speaker: 'A', text: 'How do you get such a nice balance of flavors?' },
        { speaker: 'B', text: 'You simmer it slowly so the sauce thickens, then finish with cracked black pepper.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời câu hỏi.', en: 'Listen and answer the quiz.' },
        { vi: 'Kể vắn tắt cách làm 1 món bạn biết nấu.', en: 'Briefly explain how to cook a dish you know.' },
      ],
      voicePromptEn: 'I made this dish from scratch, and what makes it special is the balance of savory and tangy flavors.',
      voicePromptVi: 'Tôi tự làm món này từ đầu, và điều đặc biệt là sự cân bằng giữa vị đậm đà và chua thanh.',
      nextDayTeaser: { vi: 'Ngày 5: Review ẩm thực 60 giây như một food blogger!', en: 'Day 5: 60-second food review monologue!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng theo hội thoại.', en: 'Choose the right answer based on the dialogue.' },
        items: [
          {
            id: 'w148d4-q1',
            question: { vi: 'Người B có mua nước sốt làm sẵn không?', en: 'Did Speaker B buy a pre-made sauce?' },
            options: ['Yes, from a supermarket', 'No, made it from scratch', 'A neighbor gave it to them'],
            correctIndex: 1,
            explanation: { vi: 'Người B tự làm từ đầu với nước dừa, tỏi và nước mắm.', en: 'Made from scratch with coconut water, garlic, and fish sauce.' },
          },
          {
            id: 'w148d4-q2',
            question: { vi: 'Làm sao để nước sốt sánh lại?', en: 'How does the sauce thicken?' },
            options: ['By simmering slowly', 'By stir-frying on high heat', 'By freezing it'],
            correctIndex: 0,
            explanation: { vi: 'Người B nói: "You simmer it slowly so the sauce thickens."', en: 'Simmer it slowly.' },
          },
          {
            id: 'w148d4-q3',
            question: { vi: 'Gia vị rắc sau cùng là gì?', en: 'What is added at the end?' },
            options: ['Cracked black pepper', 'Toasted peanuts', 'Lime juice'],
            correctIndex: 0,
            explanation: { vi: 'Người B kết thúc món với tiêu đen giã (cracked black pepper).', en: 'Cracked black pepper.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'food-review-monologue',
      title: { vi: 'Review một quán ăn hoặc món ngon quốc tế', en: 'Reviewing a Dish or Restaurant' },
      subtitle: { vi: 'Bài nói 60 giây: Không gian, món ăn, ấn tượng', en: '60-second restaurant & flavor review' },
      goal: {
        vi: 'Trình bày bài review ẩm thực 60 giây mạch lạc gồm địa điểm, mô tả vị/kết cấu và lời khuyên cho người nghe.',
        en: 'Deliver a 60-second food review covering venue, flavor, texture, and recommendation.',
      },
      intro: {
        vi: 'Hãy tưởng tượng bạn đang giới thiệu một quán ăn ruột cho bạn bè quốc tế trong 60 giây.',
        en: 'Imagine recommending your favorite spot to an international friend in 60 seconds.',
      },
      vocab: [
        { en: 'authentic', ipa: '/ɑːˈθen.tɪk/', vi: 'chuẩn vị, nguyên bản', example: 'It is the most authentic ramen shop in town.', exampleVi: 'Đây là quán mì ramen chuẩn vị nhất thành phố.' },
        { en: 'worth the wait', ipa: '/wɝːθ ðə weɪt/', vi: 'đáng công chờ đợi', example: 'The line was long, but the dumplings were worth the wait.', exampleVi: 'Xếp hàng hơi lâu nhưng món há cảo rất đáng chờ.' },
      ],
      patterns: [
        {
          en: 'If you ever visit [this neighborhood], [the crispy pancake] is definitely worth trying.',
          vi: 'Nếu bạn có dịp ghé [khu này], [món bánh xèo giòn] chắc chắn rất đáng thử.',
        },
      ],
      pronunciation: [
        {
          sound: 'authentic /ɑːˈθen.tɪk/',
          ipa: '/ɑːˈθen.tɪk/',
          tip: { vi: 'Âm /θ/ giữa từ và nhấn âm 2 THEN: o-THÉN-tịk.', en: 'Stress THEN with clear /θ/: aw-THEN-tik.' },
          example: 'authentic · worth the wait · mouthwatering',
        },
      ],
      audioLines: [
        'Last weekend, I tried a tiny family-run Thai restaurant near the river.',
        'We ordered green papaya salad, which was super crispy and tangy.',
        'Our main dish was a rich coconut curry simmered with tender chicken and aromatic herbs.',
        'The portions were generous enough to share, and the balance of flavors was authentic.',
        'Even though we waited twenty minutes for a table, every bite was worth the wait.',
      ],
      missionSteps: [
        { vi: 'Nghe bài review mẫu 2 lần.', en: 'Listen to the sample review twice.' },
        { vi: 'Tự thu âm bài review 60 giây về món ăn hoặc quán ruột của bạn.', en: 'Record a 60-second review of your favorite dish or spot.' },
      ],
      voicePromptEn: 'The broth was rich and aromatic, the beef was tender, and the whole meal was definitely worth the wait.',
      voicePromptVi: 'Nước dùng đậm đà thơm nức, thịt bò mềm tan, và bữa ăn thực sự rất đáng chờ đợi.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill mô tả hương vị trong 4 giây!', en: 'Day 6: Flavor Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'week148-speed-drill',
      title: { vi: 'Phản xạ nhanh: Ẩm thực & Hương vị', en: 'Speed Drill: Cuisine & Flavors' },
      subtitle: { vi: 'Trả lời sinh động trong 4–5 giây', en: 'Vivid answers in 4–5 seconds' },
      goal: {
        vi: 'Phản xạ ngay bằng tính từ mô tả vị và kết cấu thay vì chỉ nói "delicious".',
        en: 'Respond instantly with vivid taste and texture vocabulary.',
      },
      intro: {
        vi: 'Quy tắc vàng hôm nay: CẤM dùng từ "delicious" hoặc "good"—hãy dùng savory, tangy, crispy, tender, aromatic!',
        en: 'Today’s golden rule: NO saying "delicious" or "good"—use savory, tangy, crispy, tender, or aromatic!',
      },
      vocab: [
        { en: 'zesty', ipa: '/ˈzes.ti/', vi: 'thơm nồng vị vỏ cam/chanh, tươi mát', example: 'A zesty lime sauce wakes up the dish.', exampleVi: 'Nước sốt chanh thơm mát làm bừng vị món ăn.' },
      ],
      patterns: [
        { en: 'It is [crispy] on the outside and [tender] inside.', vi: 'Nó [giòn] bên ngoài và [mềm] bên trong.' },
      ],
      pronunciation: [
        {
          sound: 'savory · tangy · tender',
          ipa: '/ˈseɪ.vɚ.i · ˈtæŋ.i · ˈten.dɚ/',
          tip: { vi: 'Nhấn âm đầu rõ ràng ở cả 3 từ.', en: 'Keep first-syllable stress clear on all three.' },
          example: 'savory · tangy · tender',
        },
      ],
      audioLines: ['What is your comfort food? A bowl of aromatic noodle soup with tender beef!'],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill không dùng từ "delicious".', en: 'Finish all 5 Speed Drill prompts without saying "delicious".' },
      ],
      voicePromptEn: 'I love street food that is crispy on the outside, savory inside, and served with a tangy sauce.',
      voicePromptVi: 'Tôi thích đồ ăn đường phố bên ngoài giòn, bên trong đậm đà và ăn kèm nước sốt chua thanh.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai giới thiệu ẩm thực Việt cho bạn quốc tế!', en: 'Day 7: Role-play introducing local food to a visitor!' },
      speedDrill: [
        {
          id: 'w148-sd1',
          questionEn: 'How would you describe fried spring rolls without saying "delicious"?',
          questionVi: 'Bạn mô tả chả giò chiên thế nào mà không dùng từ "delicious"?',
          responseSeconds: 5,
          modelAnswerEn: 'They are golden and crispy on the outside, savory inside, with a tangy dipping sauce.',
          hintVi: 'Dùng "crispy", "savory", "tangy".',
        },
        {
          id: 'w148-sd2',
          questionEn: 'What is your ultimate comfort food?',
          questionVi: 'Món ăn vỗ về tâm hồn số một của bạn là gì?',
          responseSeconds: 4,
          modelAnswerEn: 'My ultimate comfort food is hot pho with rich, aromatic broth.',
          hintVi: 'Dùng "comfort food" và "aromatic".',
        },
        {
          id: 'w148-sd3',
          questionEn: 'How spicy do you like your food?',
          questionVi: 'Bạn thích ăn cay ở mức độ nào?',
          responseSeconds: 4,
          modelAnswerEn: 'I prefer my food mildly spiced so I can still taste the fresh herbs.',
          hintVi: 'Dùng "mildly spiced".',
        },
        {
          id: 'w148-sd4',
          questionEn: 'Name one food that might be an acquired taste for visitors.',
          questionVi: 'Kể tên một món có thể hơi kén người ăn với du khách.',
          responseSeconds: 5,
          modelAnswerEn: 'Durian or fermented shrimp paste can be an acquired taste at first.',
          hintVi: 'Dùng "acquired taste".',
        },
        {
          id: 'w148-sd5',
          questionEn: 'Do you prefer sweet or savory breakfasts?',
          questionVi: 'Bạn thích bữa sáng ngọt hay mặn đậm đà?',
          responseSeconds: 4,
          modelAnswerEn: 'I definitely prefer savory breakfasts like noodle soup or sticky rice.',
          hintVi: 'Dùng "savory".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week148-roleplay',
      title: { vi: 'Nhập vai: Dẫn bạn quốc tế đi Food Tour', en: 'Role-Play: Leading a Local Food Tour' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng du khách Leo', en: '8-turn street food tour with Leo' },
      goal: {
        vi: 'Giới thiệu món ăn, giải thích nguyên liệu, độ cay và hướng dẫn cách ăn chuẩn bản địa.',
        en: 'Introduce dishes, explain ingredients and spice levels, and guide eating style.',
      },
      intro: {
        vi: 'Bạn đang dẫn Leo—một người bạn mới từ Canada—đi dạo chợ đêm. Hãy giúp bạn ấy chọn món và cảm nhận trọn vẹn hương vị!',
        en: 'You are showing Leo, visiting from Canada, around a vibrant night market.',
      },
      vocab: [
        { en: 'must-try', ipa: '/ˈmʌst.traɪ/', vi: 'món nhất định phải thử', example: 'Banh mi is a must-try street food.', exampleVi: 'Bánh mì là món đường phố nhất định phải thử.' },
      ],
      patterns: [
        { en: 'This is a must-try dish—it is [marinated in lemongrass] and [garnished with herbs].', vi: 'Đây là món nhất định phải thử—được [ướp sả] và [rắc rau thơm].' },
      ],
      pronunciation: [
        {
          sound: 'must-try · mouthwatering',
          ipa: '/ˈmʌst.traɪ · ˈmaʊθˌwɔː.t̬ɚ.ɪŋ/',
          tip: { vi: 'Nối nhẹ /t/ sang "try" và giữ /θ/ trong "mouthwatering".', en: 'Smooth transition in "must-try" and crisp /θ/.' },
          example: 'must-try · mouthwatering · authentic',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Everything smells amazing here! What should we try first?' },
        { speaker: 'B', text: 'Let us start with crispy grilled pork skewers—they are marinated in lemongrass and garlic.' },
        { speaker: 'A', text: 'Are they super spicy?' },
        { speaker: 'B', text: 'No, just mildly spiced, with a tangy dipping sauce on the side.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt hội thoại với Leo và tự chấm điểm.', en: 'Complete the 8-turn role-play with Leo and self-rate.' },
      ],
      voicePromptEn: 'This is a must-try dish: crispy on the outside, tender inside, and mildly spiced.',
      voicePromptVi: 'Đây là món nhất định phải thử: bên ngoài giòn, bên trong mềm và cay nhẹ.',
      nextDayTeaser: { vi: 'Tuần 149: Lễ hội, Nghệ thuật & Di sản văn hóa!', en: 'Week 149: Festivals, Art & Cultural Heritage!' },
      rolePlay: {
        scenario: { vi: 'Dẫn bạn quốc tế Leo đi thưởng thức ẩm thực chợ đêm.', en: 'Guiding visitor Leo through a local night market.' },
        partnerName: 'Leo',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Whoa, this night market is lively! Everything smells mouthwatering. Where should we start?', vi: 'Ôi chợ đêm nhộn nhịp quá! Món nào cũng thơm nức. Mình bắt đầu từ đâu đây?' },
          { speaker: 'learner', en: 'Let us start with crispy rice pancakes—they are a must-try, with savory shrimp and fresh herbs.', vi: 'Mình bắt đầu với bánh xèo giòn nhé—món nhất định phải thử đấy, có tôm đậm đà và rau thơm.', hint: { vi: 'Dùng "crispy", "must-try", "savory".', en: 'Use "crispy", "must-try", and "savory".' } },
          { speaker: 'partner', en: 'Looks great! How do I eat it, and is the dipping sauce very spicy?', vi: 'Trông hấp dẫn quá! Ăn kiểu gì thế, và nước chấm có cay lắm không?' },
          { speaker: 'learner', en: 'Wrap a piece in lettuce and herbs, then dip it. The sauce is mildly spiced and tangy.', vi: 'Bạn cuốn một miếng với rau sống rồi chấm nhé. Nước chấm chỉ cay nhẹ và chua thanh thôi.', hint: { vi: 'Nhắc "mildly spiced" và "tangy".', en: 'Describe the sauce as mildly spiced and tangy.' } },
          { speaker: 'partner', en: 'Mmm, that balance of flavors is incredible! What is cooking in that big pot over there?', vi: 'Ưm, sự cân bằng hương vị đỉnh thật! Nồi lớn đằng kia đang nấu gì thế?' },
          { speaker: 'learner', en: 'That is beef noodle soup—the broth is simmered from scratch for hours with aromatic spices.', vi: 'Đó là phở bò—nước dùng được ninh từ đầu nhiều giờ với các gia vị thơm nồng.', hint: { vi: 'Dùng "simmered from scratch" và "aromatic".', en: 'Use "simmered from scratch" and "aromatic".' } },
          { speaker: 'partner', en: 'I will definitely grab a bowl of that next! Any dessert or fruit we should try?', vi: 'Lát nữa mình chắc chắn phải làm một tô! Có món tráng miệng hay trái cây nào nên thử không?' },
          { speaker: 'learner', en: 'You could try durian—it is an acquired taste, or sweet mango sticky rice if you prefer something milder.', vi: 'Bạn có thể thử sầu riêng—hơi kén người ăn lúc đầu, hoặc xôi xoài ngọt dịu nếu thích vị nhẹ nhàng hơn.', hint: { vi: 'Dùng "acquired taste".', en: 'Mention an acquired taste vs. a milder option.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w148-c1', label: { vi: 'Mô tả chính xác vị và kết cấu món ăn', en: 'Vivid flavor and texture descriptions' }, description: { vi: 'Dùng tự nhiên crispy, savory, tangy, aromatic, mildly spiced.', en: 'Used vivid culinary adjectives instead of "delicious".' }, maxPoints: 5 },
        { id: 'w148-c2', label: { vi: 'Giải thích rõ cách nấu và cách thưởng thức', en: 'Clear cooking and eating instructions' }, description: { vi: 'Nêu được simmered from scratch và cách cuốn/chấm.', en: 'Explained preparation and how to eat the dish.' }, maxPoints: 5 },
        { id: 'w148-c3', label: { vi: 'Phát âm chuẩn trọng âm từ vựng ẩm thực', en: 'Accurate pronunciation of food terms' }, description: { vi: 'Đọc rõ savory, marinated, mouthwatering, acquired taste.', en: 'Clear stress and smooth linking.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_149 = buildWeekLessons({
  weekNumber: 149,
  level: 'Level A2→B1',
  weekTitleVi: 'Lễ hội, Nghệ thuật & Di sản',
  weekTitleEn: 'Festivals, Art & Cultural Heritage',
  days: [
    {
      dayNumber: 1,
      slug: 'describing-cultural-festivals',
      title: { vi: 'Lễ hội truyền thống & Không khí cộng đồng', en: 'Traditional Festivals & Atmosphere' },
      subtitle: { vi: 'heritage, parade, lantern, commemorate, vibrant', en: 'Bring cultural celebrations to life' },
      goal: {
        vi: 'Mô tả ý nghĩa lịch sử, các hoạt động đặc trưng và không khí sôi động của một lễ hội.',
        en: 'Describe the meaning, activities, and atmosphere of a cultural festival.',
      },
      intro: {
        vi: 'Khi kể về Tết, Trung Thu hay lễ hội địa phương bằng tiếng Anh, hãy dùng từ "commemorate" (tưởng nhớ), "vibrant" (rực rỡ sống động) và "heritage" (di sản).',
        en: 'When sharing festivals like Tet or Mid-Autumn, words like commemorate, vibrant, and heritage add real depth.',
      },
      vocab: [
        { en: 'heritage', ipa: '/ˈher.ɪ.t̬ɪdʒ/', vi: 'di sản văn hóa', example: 'Folk music is a vital part of our cultural heritage.', exampleVi: 'Âm nhạc dân gian là một phần thiết yếu trong di sản văn hóa của chúng ta.' },
        { en: 'commemorate', ipa: '/kəˈmem.ə.reɪt/', vi: 'tưởng nhớ, kỷ niệm', example: 'The festival commemorates the harvest season.', exampleVi: 'Lễ hội kỷ niệm mùa màng bội thu.' },
        { en: 'vibrant', ipa: '/ˈvaɪ.brənt/', vi: 'rực rỡ, tràn đầy sức sống', example: 'The streets were vibrant with red lanterns and drum music.', exampleVi: 'Đường phố rực rỡ đèn lồng đỏ và tiếng trống hội.' },
        { en: 'parade', ipa: '/pəˈreɪd/', vi: 'cuộc diễu hành', example: 'Families gathered early to watch the lion dance parade.', exampleVi: 'Các gia đình tập trung sớm để xem đoàn diễu hành múa lân.' },
        { en: 'pass down', ipa: '/pæs daʊn/', vi: 'truyền lại (qua các thế hệ)', example: 'These folk songs have been passed down for centuries.', exampleVi: 'Những làn điệu dân ca này được truyền lại qua nhiều thế kỷ.' },
      ],
      patterns: [
        {
          en: 'The festival is held every [autumn] to commemorate [our ancestors / the harvest].',
          vi: 'Lễ hội được tổ chức vào mỗi [mùa thu] để tưởng nhớ [tổ tiên / mùa màng].',
        },
        {
          en: 'Traditions like [lantern making] have been passed down from generation to generation.',
          vi: 'Những truyền thống như [làm đèn lồng] đã được truyền lại từ thế hệ này sang thế hệ khác.',
        },
      ],
      pronunciation: [
        {
          sound: 'commemorate /kəˈmem.ə.reɪt/',
          ipa: '/kəˈmem.ə.reɪt/',
          tip: { vi: 'Nhấn âm 2 MEM: kờ-MÉM-ờ-rây-t.', en: 'Stress MEM: kuh-MEM-uh-rayt.' },
          example: 'commemorate · heritage · vibrant',
        },
      ],
      audioLines: [
        'Every autumn, our town celebrates the Mid-Autumn Festival.',
        'It is a vibrant night filled with colorful paper lanterns and lion dance parades.',
        'Originally, the festival commemorated the full harvest moon.',
        'Today, families gather to share mooncakes and pass down folktales to children.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và chú ý câu bị động "have been passed down".', en: 'Listen to the 4 lines, noting "have been passed down".' },
        { vi: 'Giới thiệu ngắn gọn 1 lễ hội ở quê hương bạn.', en: 'Briefly introduce a festival from your hometown.' },
      ],
      voicePromptEn: 'The festival commemorates our cultural heritage and brings vibrant parades to the streets.',
      voicePromptVi: 'Lễ hội tôn vinh di sản văn hóa của chúng tôi và mang đến những cuộc diễu hành rực rỡ trên đường phố.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe hội thoại tham quan bảo tàng & triển lãm nghệ thuật!', en: 'Day 2: Visiting a museum & art exhibition!' },
    },
    {
      dayNumber: 2,
      slug: 'museums-and-exhibitions',
      title: { vi: 'Tham quan bảo tàng & Triển lãm nghệ thuật', en: 'Museums & Art Exhibitions' },
      subtitle: { vi: 'exhibit, masterpiece, contemporary, thought-provoking', en: 'Discuss art and museum experiences' },
      goal: {
        vi: 'Nghe hiểu thông tin về triển lãm, tác phẩm nghệ thuật đương đại và cảm nhận cá nhân.',
        en: 'Understand details about exhibits, contemporary art, and visitor reactions.',
      },
      intro: {
        vi: 'Khi đi xem triển lãm, bạn không cần là nhà phê bình—chỉ cần nói tác phẩm đó "thought-provoking" (gợi nhiều suy ngẫm) hay "visually stunning" (đẹp mãn nhãn).',
        en: 'You do not need to be an art critic—phrases like thought-provoking and contemporary express your reaction clearly.',
      },
      vocab: [
        { en: 'exhibit', ipa: '/ɪɡˈzɪb.ɪt/', vi: 'vật trưng bày / cuộc triển lãm', example: 'The pottery exhibit opens at ten o’clock.', exampleVi: 'Khu trưng bày gốm mở cửa lúc 10 giờ.' },
        { en: 'contemporary', ipa: '/kənˈtem.pə.rer.i/', vi: 'đương đại', example: 'She paints contemporary scenes of city life.', exampleVi: 'Cô ấy vẽ những bức tranh đương đại về đời sống đô thị.' },
        { en: 'thought-provoking', ipa: '/ˈθɑːt.prəˌvoʊ.kɪŋ/', vi: 'gợi nhiều suy ngẫm', example: 'The photo series was really thought-provoking.', exampleVi: 'Loạt ảnh đó thực sự gợi nhiều suy ngẫm.' },
        { en: 'craftsmanship', ipa: '/ˈkræfts.mən.ʃɪp/', vi: 'tay nghề thủ công tinh xảo', example: 'The woodwork showed incredible craftsmanship.', exampleVi: 'Tác phẩm chạm khắc gỗ thể hiện tay nghề tinh xảo.' },
      ],
      patterns: [
        {
          en: 'I found the [contemporary art exhibit] really [thought-provoking].',
          vi: 'Tôi thấy [triển lãm nghệ thuật đương đại] thực sự [gợi nhiều suy ngẫm].',
        },
      ],
      pronunciation: [
        {
          sound: 'contemporary /kənˈtem.pə.rer.i/',
          ipa: '/kənˈtem.pə.rer.i/',
          tip: { vi: 'Nhấn âm 2 TEM: kần-TEM-pờ-re-ri.', en: 'Stress TEM: kuhn-TEM-puh-rer-ee.' },
          example: 'contemporary · exhibit · craftsmanship',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Did you get a chance to see the new exhibition at the city museum?' },
        { speaker: 'B', text: 'Yes, I went yesterday! There is a mix of ancient ceramics and contemporary photography.' },
        { speaker: 'A', text: 'Which part did you like better?' },
        { speaker: 'B', text: 'I loved the craftsmanship of the old ceramics, though the photo exhibit was more thought-provoking.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi.', en: 'Listen and answer the 3 quiz questions.' },
        { vi: 'Nói 1 câu nhận xét về một bức ảnh hoặc triển lãm bạn từng xem.', en: 'Comment on a photo or exhibit you have seen.' },
      ],
      voicePromptEn: 'I loved the craftsmanship of the old ceramics, and the contemporary exhibit was thought-provoking.',
      voicePromptVi: 'Tôi thích tay nghề tinh xảo của đồ gốm cổ, và triển lãm đương đại rất gợi suy ngẫm.',
      nextDayTeaser: { vi: 'Ngày 3: Bảo tồn di sản giữa thời hiện đại!', en: 'Day 3: Preserving heritage in modern times!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen and select the correct answer.' },
        items: [
          {
            id: 'w149d2-q1',
            question: { vi: 'Triển lãm ở bảo tàng thành phố kết hợp hai loại hình nào?', en: 'What two things does the exhibition combine?' },
            options: ['Music and dance', 'Ancient ceramics and contemporary photography', 'Oil paintings and film'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói có đồ gốm cổ và nhiếp ảnh đương đại.', en: 'Ancient ceramics and contemporary photography.' },
          },
          {
            id: 'w149d2-q2',
            question: { vi: 'Người B ấn tượng điều gì ở đồ gốm cổ?', en: 'What did Speaker B admire about the old ceramics?' },
            options: ['Their bright neon colors', 'Their craftsmanship', 'Their low price'],
            correctIndex: 1,
            explanation: { vi: 'Người B khen "the craftsmanship of the old ceramics".', en: 'Their craftsmanship.' },
          },
          {
            id: 'w149d2-q3',
            question: { vi: 'Người B nhận xét thế nào về triển lãm ảnh?', en: 'How did Speaker B describe the photo exhibit?' },
            options: ['Thought-provoking', 'Boring', 'Too crowded'],
            correctIndex: 0,
            explanation: { vi: 'Người B thấy triển lãm ảnh "thought-provoking".', en: 'Thought-provoking.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'preserving-intangible-heritage',
      title: { vi: 'Gìn giữ di sản văn hóa phi vật thể', en: 'Preserving Living Heritage' },
      subtitle: { vi: 'intangible, restore, dying art, modernize', en: 'Keep traditional arts alive for younger generations' },
      goal: {
        vi: 'Thảo luận cách giữ gìn nghề truyền thống và nghệ thuật dân gian trong thời đại số.',
        en: 'Discuss how to keep traditional crafts and folk arts alive today.',
      },
      intro: {
        vi: 'Nhiều nghề thủ công đang có nguy cơ mai một ("dying art"). Làm sao để giới trẻ vừa yêu thích vừa sáng tạo tiếp nối?',
        en: 'Many traditional crafts risk becoming a dying art unless younger generations adapt and promote them.',
      },
      vocab: [
        { en: 'intangible', ipa: '/ɪnˈtæn.dʒə.bəl/', vi: 'phi vật thể (như âm nhạc, lễ hội, nghề)', example: 'Water puppetry is part of our intangible heritage.', exampleVi: 'Múa rối nước là một phần di sản phi vật thể của chúng ta.' },
        { en: 'dying art', ipa: '/ˈdaɪ.ɪŋ ɑːrt/', vi: 'nghệ thuật đang mai một', example: 'Hand-painting silk is becoming a dying art.', exampleVi: 'Vẽ lụa thủ công đang dần trở thành nghệ thuật mai một.' },
        { en: 'restore', ipa: '/rɪˈstɔːr/', vi: 'trùng tu, phục hồi', example: 'Volunteers helped restore the historic wooden temple.', exampleVi: 'Các tình nguyện viên đã giúp trùng tu ngôi chùa gỗ cổ.' },
        { en: 'appeal to', ipa: '/əˈpiːl tuː/', vi: 'thu hút, hấp dẫn ai đó', example: 'Short videos help traditional music appeal to young people.', exampleVi: 'Video ngắn giúp âm nhạc truyền thống thu hút giới trẻ.' },
      ],
      patterns: [
        {
          en: 'To prevent [folk singing] from becoming a dying art, we need to [make it appeal to youth].',
          vi: 'Để ngăn [hát dân ca] bị mai một, chúng ta cần [khiến nó hấp dẫn giới trẻ].',
        },
      ],
      pronunciation: [
        {
          sound: 'intangible /ɪnˈtæn.dʒə.bəl/',
          ipa: '/ɪnˈtæn.dʒə.bəl/',
          tip: { vi: 'Nhấn âm 2 TÆN: in-TÆN-jờ-bồl.', en: 'Stress TAN: in-TAN-juh-buhl.' },
          example: 'intangible · restore · appeal to',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I read that fewer young people are learning traditional lacquer painting.' },
        { speaker: 'B', text: 'Yes, it could become a dying art if we do not support local workshops.' },
        { speaker: 'A', text: 'How can we make it appeal to younger generations?' },
        { speaker: 'B', text: 'Some artists are blending modern designs with classic techniques and sharing behind-the-scenes clips online.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời câu hỏi.', en: 'Listen and answer the quiz.' },
        { vi: 'Đề xuất 1 cách giúp nghệ thuật truyền thống thu hút người trẻ.', en: 'Suggest 1 way to make traditional art appeal to youth.' },
      ],
      voicePromptEn: 'Blending modern designs with classic techniques helps traditional crafts appeal to younger generations.',
      voicePromptVi: 'Kết hợp thiết kế hiện đại với kỹ thuật cổ truyền giúp nghề thủ công thu hút thế hệ trẻ.',
      nextDayTeaser: { vi: 'Ngày 4: Tranh luận về phục dựng di tích cổ vs xây mới!', en: 'Day 4: Restoring historic buildings vs. modernizing!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng theo nội dung vừa nghe.', en: 'Select the right answer from the audio.' },
        items: [
          {
            id: 'w149d3-q1',
            question: { vi: 'Nghề truyền thống nào được nhắc đến trong hội thoại?', en: 'Which traditional craft is mentioned?' },
            options: ['Stone carving', 'Traditional lacquer painting', 'Glass blowing'],
            correctIndex: 1,
            explanation: { vi: 'Người A nhắc đến sơn mài truyền thống (lacquer painting).', en: 'Traditional lacquer painting.' },
          },
          {
            id: 'w149d3-q2',
            question: { vi: 'Các nghệ sĩ đang làm gì để thu hút giới trẻ?', en: 'What are some artists doing to appeal to youth?' },
            options: ['Closing their studios', 'Blending modern designs with classic techniques and posting clips', 'Raising ticket prices'],
            correctIndex: 1,
            explanation: { vi: 'Họ kết hợp thiết kế hiện đại và đăng clip hậu trường lên mạng.', en: 'Blending modern designs and sharing clips online.' },
          },
          {
            id: 'w149d3-q3',
            question: { vi: 'Nếu không hỗ trợ các xưởng thủ công thì điều gì dễ xảy ra?', en: 'What could happen without support for workshops?' },
            options: ['It could become a dying art', 'Museums will close forever', 'Tourists will stop visiting'],
            correctIndex: 0,
            explanation: { vi: 'Người B lo ngại nó có thể thành "a dying art".', en: 'It could become a dying art.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'architecture-and-public-art',
      title: { vi: 'Kiến trúc di sản & Nghệ thuật công cộng', en: 'Historic Architecture & Public Art' },
      subtitle: { vi: 'landmark, mural, preserve, identity', en: 'How landmarks and street art shape a city' },
      goal: {
        vi: 'Nêu quan điểm về việc bảo tồn công trình cổ và vai trò của tranh tường/nghệ thuật công cộng.',
        en: 'Express opinions on preserving landmarks and adding public art.',
      },
      intro: {
        vi: 'Kiến trúc cổ tạo nên bản sắc ("identity"), còn nghệ thuật công cộng như tranh tường ("mural") thổi sức sống mới vào những con hẻm cũ.',
        en: 'Historic buildings give a city its identity, while murals bring fresh energy to old neighborhoods.',
      },
      vocab: [
        { en: 'landmark', ipa: '/ˈlænd.mɑːrk/', vi: 'công trình biểu tượng, di tích nổi bật', example: 'The old post office is a beloved city landmark.', exampleVi: 'Bưu điện cũ là một công trình biểu tượng được yêu mến của thành phố.' },
        { en: 'mural', ipa: '/ˈmjʊr.əl/', vi: 'tranh vẽ tường khổ lớn', example: 'Colorful murals turned the quiet alley into an open-air gallery.', exampleVi: 'Những bức tranh tường rực rỡ biến con hẻm nhỏ thành phòng tranh ngoài trời.' },
        { en: 'identity', ipa: '/aɪˈden.t̬ə.t̬i/', vi: 'bản sắc', example: 'Historic neighborhoods give a city its unique identity.', exampleVi: 'Các khu phố cổ mang lại bản sắc riêng cho thành phố.' },
      ],
      patterns: [
        {
          en: 'Preserving [historic landmarks] protects a city’s [identity], while [murals] add modern energy.',
          vi: 'Bảo tồn [các công trình biểu tượng] giữ gìn [bản sắc] thành phố, còn [tranh tường] mang lại sức sống hiện đại.',
        },
      ],
      pronunciation: [
        {
          sound: 'mural /ˈmjʊr.əl/',
          ipa: '/ˈmjʊr.əl/',
          tip: { vi: 'Đọc là MYU-rồl, không đọc thành "mu-ran".', en: 'Pronounce as MYUR-uhl.' },
          example: 'mural · landmark · identity',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Have you walked down the old train street lately? They painted huge murals along the brick walls.' },
        { speaker: 'B', text: 'Yes! I love how public art respects the historic buildings while giving the area fresh energy.' },
        { speaker: 'A', text: 'True. If they tore down those landmarks for glass towers, the neighborhood would lose its identity.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và hoàn thành bài kiểm tra.', en: 'Listen and complete the quiz.' },
        { vi: 'Nói 1 câu về một công trình biểu tượng ở thành phố bạn.', en: 'Describe a landmark in your city.' },
      ],
      voicePromptEn: 'Preserving historic landmarks protects our city’s identity, while colorful murals bring fresh energy.',
      voicePromptVi: 'Bảo tồn các công trình biểu tượng giữ gìn bản sắc thành phố, còn tranh tường mang lại sức sống mới.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói 60 giây giới thiệu một lễ hội hoặc di sản!', en: 'Day 5: 60-second festival or heritage talk!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn thông tin chính xác.', en: 'Choose the accurate detail.' },
        items: [
          {
            id: 'w149d4-q1',
            question: { vi: 'Khu phố đường tàu cũ mới có thêm gì?', en: 'What was added to the old train street?' },
            options: ['Glass towers', 'Huge murals along brick walls', 'A shopping mall'],
            correctIndex: 1,
            explanation: { vi: 'Người ta vẽ những bức tranh tường khổ lớn dọc tường gạch.', en: 'Huge murals along the brick walls.' },
          },
          {
            id: 'w149d4-q2',
            question: { vi: 'Điều gì sẽ mất nếu phá bỏ các di tích cổ để xây tháp kính?', en: 'What would happen if landmarks were replaced by glass towers?' },
            options: ['The neighborhood would lose its identity', 'Traffic would disappear', 'Rent would drop'],
            correctIndex: 0,
            explanation: { vi: 'Người A nói khu phố sẽ đánh mất bản sắc (lose its identity).', en: 'It would lose its identity.' },
          },
          {
            id: 'w149d4-q3',
            question: { vi: 'Người B cảm thấy nghệ thuật công cộng ở đó thế nào?', en: 'How does Speaker B feel about the public art there?' },
            options: ['It ruins the walls', 'It respects history while adding fresh energy', 'It is too expensive'],
            correctIndex: 1,
            explanation: { vi: 'Nó tôn trọng kiến trúc cổ đồng thời mang lại năng lượng mới.', en: 'It respects historic buildings and adds fresh energy.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'cultural-heritage-monologue',
      title: { vi: 'Giới thiệu Lễ hội hoặc Di sản Văn hóa (60s)', en: 'Presenting a Festival or Heritage (60s)' },
      subtitle: { vi: 'Bài nói có cấu trúc: Nguồn gốc → Hoạt động → Ý nghĩa', en: 'Origin → Activities → Why it matters' },
      goal: {
        vi: 'Trình bày 60 giây thuyết phục về một lễ hội hoặc loại hình nghệ thuật truyền thống.',
        en: 'Deliver a 60-second talk on a festival or traditional art form.',
      },
      intro: {
        vi: 'Khi giới thiệu văn hóa Việt cho bạn bè quốc tế, hãy đi theo 3 bước: Nó là gì & kỷ niệm điều gì → Mọi người làm gì → Tại sao cần gìn giữ.',
        en: 'Follow a 3-step arc: What it commemorates → What people do → Why it matters today.',
      },
      vocab: [
        { en: 'UNESCO-recognized', ipa: '/juːˈnes.koʊ ˈrek.əɡ.naɪzd/', vi: 'được UNESCO công nhận', example: 'Quan Ho folk singing is UNESCO-recognized.', exampleVi: 'Dân ca Quan họ được UNESCO công nhận.' },
      ],
      patterns: [
        { en: 'More than just a celebration, it reminds us to [honor our roots].', vi: 'Không chỉ là lễ hội, nó còn nhắc nhở chúng ta [trân trọng cội nguồn].' },
      ],
      pronunciation: [
        {
          sound: 'celebration · heritage',
          ipa: '/ˌsel.əˈbreɪ.ʃən · ˈher.ɪ.t̬ɪdʒ/',
          tip: { vi: 'Nhấn BRAY trong celebration và HE trong heritage.', en: 'Stress BRAY in celebration and HE in heritage.' },
          example: 'celebration · heritage · commemorate',
        },
      ],
      audioLines: [
        'One cultural tradition I am proud of is our Lunar New Year celebration.',
        'It commemorates the arrival of spring and brings families together from far away.',
        'The streets turn vibrant with flower markets, red lanterns, and traditional drum parades.',
        'For me, the best part is making sticky rice cakes—a skill passed down by my grandparents.',
        'More than just a holiday, it preserves our heritage and keeps family bonds strong.',
      ],
      missionSteps: [
        { vi: 'Nghe bài nói mẫu 2 lần.', en: 'Listen to the model talk twice.' },
        { vi: 'Thu âm bài nói 60 giây về lễ hội hoặc di sản bạn tự hào.', en: 'Record a 60-second talk on a festival or heritage you value.' },
      ],
      voicePromptEn: 'More than just a holiday, this festival preserves our heritage and passes down traditions to young people.',
      voicePromptVi: 'Không chỉ là kỳ nghỉ, lễ hội này bảo tồn di sản và truyền lại truyền thống cho thế hệ trẻ.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ nhanh về lễ hội & nghệ thuật!', en: 'Day 6: Festivals & Art Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'week149-speed-drill',
      title: { vi: 'Phản xạ nhanh: Lễ hội & Di sản', en: 'Speed Drill: Festivals & Heritage' },
      subtitle: { vi: 'Trả lời mạch lạc trong 4–5 giây', en: 'Respond cleanly in 4–5 seconds' },
      goal: {
        vi: 'Phản xạ nhanh với câu hỏi B1 về lễ hội, bảo tàng và bảo tồn văn hóa.',
        en: 'Answer B1 questions on festivals, museums, and cultural preservation.',
      },
      intro: {
        vi: 'Trả lời dứt khoát bằng câu hoàn chỉnh, lồng ghép từ vựng Tuần 149!',
        en: 'Answer in full sentences using Week 149 vocabulary!',
      },
      vocab: [
        { en: 'folk art', ipa: '/ˈfoʊk ɑːrt/', vi: 'nghệ thuật dân gian', example: 'Dong Ho paintings are classic folk art.', exampleVi: 'Tranh Đông Hồ là nghệ thuật dân gian kinh điển.' },
      ],
      patterns: [
        { en: 'It commemorates [event] and passes down [tradition].', vi: 'Nó tưởng nhớ [sự kiện] và truyền lại [truyền thống].' },
      ],
      pronunciation: [
        {
          sound: 'contemporary · intangible',
          ipa: '/kənˈtem.pə.rer.i · ɪnˈtæn.dʒə.bəl/',
          tip: { vi: 'Nhấn đúng âm tiết thứ hai ở cả hai từ.', en: 'Hit second-syllable stress clearly on both.' },
          example: 'contemporary · intangible',
        },
      ],
      audioLines: ['Why do festivals matter? They pass down our heritage to the next generation!'],
      missionSteps: [
        { vi: 'Hoàn thành cả 5 câu Speed Drill đúng thời gian.', en: 'Complete all 5 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'Traditional festivals preserve our intangible heritage and bring vibrant energy to the community.',
      voicePromptVi: 'Các lễ hội truyền thống bảo tồn di sản phi vật thể và mang lại sức sống rực rỡ cho cộng đồng.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai trò chuyện sau triển lãm nghệ thuật!', en: 'Day 7: Role-play after an art exhibition!' },
      speedDrill: [
        {
          id: 'w149-sd1',
          questionEn: 'What does your favorite festival commemorate?',
          questionVi: 'Lễ hội yêu thích của bạn kỷ niệm điều gì?',
          responseSeconds: 5,
          modelAnswerEn: 'The Mid-Autumn Festival commemorates the harvest moon and celebrates children.',
          hintVi: 'Dùng "commemorates".',
        },
        {
          id: 'w149-sd2',
          questionEn: 'Do you prefer ancient history exhibits or contemporary art?',
          questionVi: 'Bạn thích triển lãm lịch sử cổ đại hay nghệ thuật đương đại?',
          responseSeconds: 5,
          modelAnswerEn: 'I prefer contemporary art because it is often very thought-provoking.',
          hintVi: 'Dùng "contemporary" hoặc "thought-provoking".',
        },
        {
          id: 'w149-sd3',
          questionEn: 'How can we stop traditional crafts from becoming a dying art?',
          questionVi: 'Làm sao để nghề thủ công truyền thống không bị mai một?',
          responseSeconds: 5,
          modelAnswerEn: 'We can blend modern designs with classic skills to appeal to youth.',
          hintVi: 'Dùng "dying art" hoặc "appeal to".',
        },
        {
          id: 'w149-sd4',
          questionEn: 'Why should cities protect historic landmarks?',
          questionVi: 'Tại sao các thành phố nên bảo vệ công trình biểu tượng cổ?',
          responseSeconds: 4,
          modelAnswerEn: 'Because historic landmarks give a city its unique cultural identity.',
          hintVi: 'Nhắc "landmark" và "identity".',
        },
        {
          id: 'w149-sd5',
          questionEn: 'What family tradition has been passed down to you?',
          questionVi: 'Truyền thống gia đình nào đã được truyền lại cho bạn?',
          responseSeconds: 4,
          modelAnswerEn: 'Making traditional cakes for New Year has been passed down to me.',
          hintVi: 'Dùng "has been passed down".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week149-roleplay',
      title: { vi: 'Nhập vai: Trò chuyện tại Lễ hội Nghệ thuật & Di sản', en: 'Role-Play: At a Cultural Heritage Festival' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng nghệ sĩ Elena', en: '8-turn cultural chat with artist Elena' },
      goal: {
        vi: 'Trao đổi tự nhiên về ý nghĩa lễ hội, ấn tượng tác phẩm và cách gìn giữ di sản.',
        en: 'Discuss festival meaning, artwork impressions, and heritage preservation.',
      },
      intro: {
        vi: 'Bạn gặp Elena—một nghệ sĩ vẽ tranh tường quốc tế—tại lễ hội di sản địa phương. Hãy chia sẻ góc nhìn văn hóa của bạn!',
        en: 'You meet Elena, an international mural artist, at a local heritage festival.',
      },
      vocab: [
        { en: 'bridge the gap', ipa: '/brɪdʒ ðə ɡæp/', vi: 'thu hẹp khoảng cách', example: 'Art helps bridge the gap between old and new.', exampleVi: 'Nghệ thuật giúp thu hẹp khoảng cách giữa cũ và mới.' },
      ],
      patterns: [
        { en: 'Art can bridge the gap between [traditional heritage] and [modern life].', vi: 'Nghệ thuật có thể thu hẹp khoảng cách giữa [di sản truyền thống] và [đời sống hiện đại].' },
      ],
      pronunciation: [
        {
          sound: 'heritage · vibrant · craftsmanship',
          ipa: '/ˈher.ɪ.t̬ɪdʒ · ˈvaɪ.brənt · ˈkræfts.mən.ʃɪp/',
          tip: { vi: 'Giữ rõ âm cuối /dʒ/ trong heritage và /t/ trong vibrant.', en: 'Keep /dʒ/ in heritage and /t/ in vibrant crisp.' },
          example: 'heritage · vibrant · craftsmanship',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'This lantern parade is so vibrant! What does this festival commemorate?' },
        { speaker: 'B', text: 'It celebrates the harvest and passes down folk stories to younger generations.' },
        { speaker: 'A', text: 'I also loved the lacquer craftsmanship in the gallery tent.' },
        { speaker: 'B', text: 'Yes, blending modern ideas with classic crafts helps keep them from becoming a dying art.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Elena và tự đánh giá.', en: 'Complete the 8-turn role-play with Elena and self-rate.' },
      ],
      voicePromptEn: 'Blending contemporary ideas with traditional craftsmanship bridges the gap between generations.',
      voicePromptVi: 'Kết hợp ý tưởng đương đại với tay nghề truyền thống giúp thu hẹp khoảng cách giữa các thế hệ.',
      nextDayTeaser: { vi: 'Tuần 150: Khác biệt văn hóa trong giao tiếp hằng ngày!', en: 'Week 150: Cross-Cultural Communication!' },
      rolePlay: {
        scenario: { vi: 'Trò chuyện cùng nghệ sĩ Elena tại lễ hội di sản địa phương.', en: 'Chatting with artist Elena at a local heritage festival.' },
        partnerName: 'Elena',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'This street festival is so vibrant! What does it commemorate?', vi: 'Lễ hội đường phố này rực rỡ quá! Nó kỷ niệm dịp gì thế?' },
          { speaker: 'learner', en: 'It commemorates the autumn harvest and brings families together to celebrate our cultural heritage.', vi: 'Lễ hội kỷ niệm mùa thu hoạch và giúp các gia đình sum họp, tôn vinh di sản văn hóa.', hint: { vi: 'Dùng "commemorates" và "heritage".', en: 'Use "commemorates" and "heritage".' } },
          { speaker: 'partner', en: 'I saw the folk puppet show earlier. How long has that tradition existed?', vi: 'Lúc nãy mình có xem múa rối dân gian. Truyền thống đó có từ bao lâu rồi?' },
          { speaker: 'learner', en: 'It has been passed down for centuries as part of our intangible heritage.', vi: 'Nó đã được truyền lại qua nhiều thế kỷ như một phần di sản phi vật thể của chúng mình.', hint: { vi: 'Dùng "passed down" và "intangible heritage".', en: 'Mention "passed down" and "intangible heritage".' } },
          { speaker: 'partner', en: 'Amazing craftsmanship! Are young people still interested in learning these traditional arts?', vi: 'Tay nghề tuyệt vời thật! Giới trẻ có còn hứng thú học các nghệ thuật truyền thống này không?' },
          { speaker: 'learner', en: 'Some crafts risk becoming a dying art, so artists are making them appeal to youth with modern designs.', vi: 'Một số nghề có nguy cơ mai một, nên các nghệ sĩ đang dùng thiết kế hiện đại để thu hút giới trẻ.', hint: { vi: 'Dùng "dying art" và "appeal to".', en: 'Use "dying art" and "appeal to".' } },
          { speaker: 'partner', en: 'I love that! I actually painted a contemporary mural near the old landmark downtown.', vi: 'Mình thích cách đó lắm! Mình vừa vẽ một bức tranh tường đương đại gần công trình cổ ở trung tâm đấy.' },
          { speaker: 'learner', en: 'That sounds thought-provoking—public art really bridges the gap between history and modern city identity.', vi: 'Nghe gợi suy ngẫm quá—nghệ thuật công cộng thực sự kết nối lịch sử với bản sắc đô thị hiện đại.', hint: { vi: 'Dùng "thought-provoking" hoặc "identity".', en: 'Use "thought-provoking" or "identity".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w149-c1', label: { vi: 'Giải thích rõ ý nghĩa lễ hội & di sản', en: 'Clear explanation of festival and heritage' }, description: { vi: 'Dùng đúng commemorate, passed down, intangible heritage.', en: 'Explained origins and traditions accurately.' }, maxPoints: 5 },
        { id: 'w149-c2', label: { vi: 'Bày tỏ quan điểm về nghệ thuật truyền thống & đương đại', en: 'Thoughtful views on traditional & contemporary art' }, description: { vi: 'Kết nối được dying art, appeal to youth, mural, identity.', en: 'Connected preservation with modern creativity.' }, maxPoints: 5 },
        { id: 'w149-c3', label: { vi: 'Phát âm chuẩn từ khó (commemorate, contemporary)', en: 'Clear pronunciation of B1 art/heritage terms' }, description: { vi: 'Đúng trọng âm và âm cuối.', en: 'Accurate stress and clear endings.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_150 = buildWeekLessons({
  weekNumber: 150,
  level: 'Level A2→B1',
  weekTitleVi: 'Khác biệt văn hóa trong giao tiếp',
  weekTitleEn: 'Cross-Cultural Communication',
  days: [
    {
      dayNumber: 1,
      slug: 'direct-vs-indirect-styles',
      title: { vi: 'Giao tiếp thẳng thắn vs. Khéo léo gián tiếp', en: 'Direct vs. Indirect Communication' },
      subtitle: { vi: 'direct, indirect, read between the lines, clarify', en: 'Navigate different communication styles' },
      goal: {
        vi: 'Nhận biết và diễn đạt sự khác biệt giữa phong cách giao tiếp trực tiếp và gián tiếp ở môi trường quốc tế.',
        en: 'Recognize and discuss direct vs. indirect communication styles.',
      },
      intro: {
        vi: 'Trong công việc quốc tế, cùng một câu "I will think about it" có thể mang nghĩa từ chối khéo ở văn hóa này, nhưng lại là đang cân nhắc thật ở văn hóa khác.',
        en: 'In global teams, "I will think about it" can be a polite "no" in one culture and a literal "maybe" in another.',
      },
      vocab: [
        { en: 'direct', ipa: '/dəˈrekt/', vi: 'trực tiếp, thẳng thắn', example: 'Dutch colleagues are often very direct in meetings.', exampleVi: 'Đồng nghiệp Hà Lan thường rất thẳng thắn trong cuộc họp.' },
        { en: 'indirect', ipa: '/ˌɪn.dəˈrekt/', vi: 'gián tiếp, khéo léo vòng vo', example: 'An indirect "maybe" sometimes means "no" politely.', exampleVi: 'Một câu "để xem đã" gián tiếp đôi khi mang nghĩa từ chối khéo.' },
        { en: 'read between the lines', ipa: '/riːd bɪˈtwiːn ðə laɪnz/', vi: 'hiểu ẩn ý đằng sau câu nói', example: 'In high-context cultures, you often read between the lines.', exampleVi: 'Ở các nền văn hóa giàu ngữ cảnh, bạn thường phải hiểu ẩn ý.' },
        { en: 'misunderstanding', ipa: '/ˌmɪs.ʌn.dɚˈstæn.dɪŋ/', vi: 'sự hiểu lầm', example: 'Asking a quick follow-up question prevents misunderstandings.', exampleVi: 'Hỏi lại nhanh một câu giúp tránh hiểu lầm.' },
      ],
      patterns: [
        {
          en: 'In some cultures, people are [very direct], whereas in others, they prefer [an indirect approach].',
          vi: 'Ở một số nền văn hóa, mọi người [rất thẳng thắn], trong khi ở nơi khác họ chuộng [cách nói gián tiếp].',
        },
        {
          en: 'To avoid a misunderstanding, it helps to [clarify expectations early].',
          vi: 'Để tránh hiểu lầm, nên [làm rõ kỳ vọng ngay từ đầu].',
        },
      ],
      pronunciation: [
        {
          sound: 'misunderstanding /ˌmɪs.ʌn.dɚˈstæn.dɪŋ/',
          ipa: '/ˌmɪs.ʌn.dɚˈstæn.dɪŋ/',
          tip: { vi: 'Nhấn chính ở STÆN: mìs-ân-đờ-STÆN-đing.', en: 'Main stress on STAN: mis-uhn-der-STAN-ding.' },
          example: 'misunderstanding · direct · indirect',
        },
      ],
      audioLines: [
        'Working with international teams taught me a lot about communication styles.',
        'In some countries, giving direct feedback is seen as honest and helpful.',
        'In other cultures, people use indirect phrases to save face and keep harmony.',
        'When we understand both styles, we avoid unnecessary misunderstandings.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và chú ý cấu trúc đối chiếu "whereas".', en: 'Listen to the 4 lines, noting "whereas" contrast.' },
        { vi: 'Nói 2 câu so sánh phong cách giao tiếp ở nơi bạn làm việc/học tập.', en: 'Contrast communication styles in 2 sentences.' },
      ],
      voicePromptEn: 'Some cultures value direct feedback, whereas others prefer an indirect approach to keep harmony.',
      voicePromptVi: 'Một số nền văn hóa coi trọng góp ý thẳng thắn, trong khi nơi khác thích cách nói gián tiếp để giữ hòa khí.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe tình huống hiểu lầm văn hóa & cách xử lý tinh tế!', en: 'Day 2: Handling a cross-cultural misunderstanding!' },
    },
    {
      dayNumber: 2,
      slug: 'navigating-cultural-etiquette',
      title: { vi: 'Ứng xử văn hóa & Tránh hiểu lầm nơi công sở', en: 'Etiquette & Workplace Misunderstandings' },
      subtitle: { vi: 'etiquette, personal space, small talk, clarify', en: 'Handle awkward moments gracefully' },
      goal: {
        vi: 'Nghe hiểu cách hai đồng nghiệp giải thích quy tắc ứng xử và làm rõ hiểu lầm.',
        en: 'Understand how coworkers clarify etiquette and resolve misunderstandings.',
      },
      intro: {
        vi: 'Từ việc bắt tay, giữ khoảng cách cá nhân ("personal space") đến chuyện "small talk" trước giờ họp—mỗi nền văn hóa đều có quy tắc ngầm riêng.',
        en: 'From personal space to pre-meeting small talk, every culture has unspoken etiquette rules.',
      },
      vocab: [
        { en: 'etiquette', ipa: '/ˈet̬.ə.ket/', vi: 'nghi thức, phép lịch sự', example: 'Learning basic business etiquette shows respect.', exampleVi: 'Tìm hiểu phép lịch sự cơ bản trong công việc thể hiện sự tôn trọng.' },
        { en: 'personal space', ipa: '/ˈpɝː.sən.əl speɪs/', vi: 'không gian cá nhân', example: 'Give people comfortable personal space when chatting.', exampleVi: 'Hãy giữ khoảng cách cá nhân thoải mái khi trò chuyện.' },
        { en: 'small talk', ipa: '/ˈsmɑːl tɔːk/', vi: 'trò chuyện xã giao nhẹ nhàng', example: 'A bit of small talk warms up the meeting.', exampleVi: 'Một chút chuyện xã giao giúp cuộc họp cởi mở hơn.' },
        { en: 'clarify', ipa: '/ˈkler.ə.faɪ/', vi: 'làm rõ', example: 'Let me clarify what I meant by that email.', exampleVi: 'Để tôi làm rõ ý của mình trong email đó nhé.' },
      ],
      patterns: [
        {
          en: 'Just to clarify, did you mean [A] or [B]?',
          vi: 'Xin phép hỏi lại cho rõ, ý bạn là [A] hay [B] vậy?',
        },
        {
          en: 'I did not mean to be rude—in my culture, we usually [do X].',
          vi: 'Tôi không có ý bất lịch sự đâu—ở văn hóa của tôi, mọi người thường [làm X].',
        },
      ],
      pronunciation: [
        {
          sound: 'etiquette /ˈet̬.ə.ket/',
          ipa: '/ˈet̬.ə.ket/',
          tip: { vi: 'Nhấn âm đầu É: É-tờ-kẹt, không đọc thành "ê-ti-két".', en: 'Stress ET: ET-ih-ket.' },
          example: 'etiquette · clarify · personal space',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hey Ken, you seemed quiet during the brainstorming call. Was anything wrong?' },
        { speaker: 'B', text: 'Not at all! In my culture, it is polite etiquette to wait until the senior manager finishes speaking.' },
        { speaker: 'A', text: 'Oh, thanks for clarifying! Here, people jump in quickly, so I worried you disagreed.' },
        { speaker: 'B', text: 'Good to know—next time I will speak up a bit sooner.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi.', en: 'Listen and answer the 3 quiz questions.' },
        { vi: 'Thực hành câu "Just to clarify..." để hỏi lại lịch sự.', en: 'Practice using "Just to clarify..." politely.' },
      ],
      voicePromptEn: 'Thanks for clarifying—I did not mean to be quiet; in my culture we wait before jumping in.',
      voicePromptVi: 'Cảm ơn đã làm rõ—tôi không cố ý im lặng đâu; ở văn hóa của tôi mọi người thường đợi trước khi phát biểu.',
      nextDayTeaser: { vi: 'Ngày 3: Ngôn ngữ cơ thể & Giao tiếp phi ngôn từ!', en: 'Day 3: Body language & non-verbal cues!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen and choose the right answer.' },
        items: [
          {
            id: 'w150d2-q1',
            question: { vi: 'Tại sao người A hỏi thăm Ken sau cuộc họp?', en: 'Why did Speaker A check in with Ken?' },
            options: ['Ken arrived late', 'Ken seemed quiet during the call', 'Ken forgot his slides'],
            correctIndex: 1,
            explanation: { vi: 'Người A thấy Ken khá im lặng trong buổi họp ý tưởng.', en: 'Ken seemed quiet during the brainstorming call.' },
          },
          {
            id: 'w150d2-q2',
            question: { vi: 'Lý do Ken đợi mới phát biểu là gì?', en: 'Why did Ken wait before speaking?' },
            options: ['In his culture, it is polite to wait for senior managers to finish', 'His microphone was muted', 'He did not understand English'],
            correctIndex: 0,
            explanation: { vi: 'Theo phép lịch sự ở văn hóa của Ken, nên đợi cấp trên nói xong.', en: 'Polite etiquette to wait until the senior manager finishes.' },
          },
          {
            id: 'w150d2-q3',
            question: { vi: 'Ken dự định làm gì ở lần họp tới?', en: 'What will Ken do next time?' },
            options: ['Send an email instead', 'Speak up a bit sooner', 'Skip the meeting'],
            correctIndex: 1,
            explanation: { vi: 'Ken nói lần tới sẽ phát biểu sớm hơn một chút.', en: 'He will speak up a bit sooner.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'non-verbal-cues-and-gestures',
      title: { vi: 'Ngôn ngữ cơ thể & Cử chỉ đa văn hóa', en: 'Body Language & Cultural Gestures' },
      subtitle: { vi: 'eye contact, gesture, nod, offensive', en: 'What gestures mean around the world' },
      goal: {
        vi: 'Giải thích ý nghĩa khác nhau của giao tiếp bằng mắt, cái gật đầu và cử chỉ tay.',
        en: 'Explain how eye contact, nodding, and hand gestures vary across cultures.',
      },
      intro: {
        vi: 'Giao tiếp bằng mắt ("eye contact") là dấu hiệu tự tin ở phương Tây, nhưng nhìn chằm chằm vào người lớn tuổi lại có thể bị xem là thiếu tôn trọng ở một số nước châu Á.',
        en: 'Steady eye contact signals confidence in some places, while lowering one’s gaze shows respect in others.',
      },
      vocab: [
        { en: 'eye contact', ipa: '/ˈaɪ ˌkɑːn.tækt/', vi: 'giao tiếp bằng ánh mắt', example: 'Maintain natural eye contact during interviews.', exampleVi: 'Hãy duy trì giao tiếp bằng mắt tự nhiên khi phỏng vấn.' },
        { en: 'gesture', ipa: '/ˈdʒes.tʃɚ/', vi: 'cử chỉ (tay, đầu)', example: 'A friendly gesture can mean something different abroad.', exampleVi: 'Một cử chỉ thân thiện có thể mang nghĩa khác ở nước ngoài.' },
        { en: 'nod', ipa: '/nɑːd/', vi: 'gật đầu', example: 'A nod may mean "I am listening", not necessarily "I agree".', exampleVi: 'Cái gật đầu có thể nghĩa là "tôi đang nghe", chưa chắc là "tôi đồng ý".' },
        { en: 'offensive', ipa: '/əˈfen.sɪv/', vi: 'gây khó chịu, xúc phạm', example: 'Pointing directly at someone can feel offensive.', exampleVi: 'Chỉ tay thẳng vào người khác có thể bị xem là khiếm nhã.' },
      ],
      patterns: [
        {
          en: 'In [some places], [a nod] simply means "I hear you", whereas in others it signals agreement.',
          vi: 'Ở [một số nơi], [cái gật đầu] chỉ nghĩa là "tôi đang nghe", còn ở nơi khác là đồng ý.',
        },
      ],
      pronunciation: [
        {
          sound: 'gesture /ˈdʒes.tʃɚ/',
          ipa: '/ˈdʒes.tʃɚ/',
          tip: { vi: 'Âm đầu /dʒ/ và giữa /tʃ/: JÉS-chờ.', en: 'Start with /dʒ/ and hit /tʃ/: JES-cher.' },
          example: 'gesture · eye contact · offensive',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I noticed my client kept nodding during my presentation, yet later they rejected the proposal.' },
        { speaker: 'B', text: 'That happens often! In some cultures, a nod just means "I am following you," not "Yes, I agree."' },
        { speaker: 'A', text: 'Oh, I see! What about eye contact?' },
        { speaker: 'B', text: 'It also varies—steady eye contact shows confidence in North America, while too much can feel intense elsewhere.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời câu hỏi.', en: 'Listen and complete the quiz.' },
        { vi: 'Nói 1 ví dụ về cử chỉ hoặc ánh mắt trong văn hóa Việt Nam.', en: 'Give 1 example of eye contact or gesture in your culture.' },
      ],
      voicePromptEn: 'A nod does not always mean agreement; sometimes it is just a polite gesture showing you are listening.',
      voicePromptVi: 'Cái gật đầu không phải lúc nào cũng là đồng ý; đôi khi nó chỉ là cử chỉ lịch sự cho thấy bạn đang lắng nghe.',
      nextDayTeaser: { vi: 'Ngày 4: Thích nghi văn hóa & Vượt qua sốc văn hóa!', en: 'Day 4: Adapting & overcoming culture shock!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and select the correct answer.' },
        items: [
          {
            id: 'w150d3-q1',
            question: { vi: 'Điều gì khiến người A bất ngờ sau buổi thuyết trình?', en: 'What surprised Speaker A after the presentation?' },
            options: ['The client walked out', 'The client nodded but later rejected the proposal', 'The slides did not load'],
            correctIndex: 1,
            explanation: { vi: 'Khách hàng gật đầu suốt buổi nhưng sau đó lại từ chối đề xuất.', en: 'The client nodded but later rejected the proposal.' },
          },
          {
            id: 'w150d3-q2',
            question: { vi: 'Ở một số văn hóa, cái gật đầu có thể mang nghĩa gì?', en: 'What can a nod mean in some cultures?' },
            options: ['"I am following you"', '"I am angry"', '"Please stop talking"'],
            correctIndex: 0,
            explanation: { vi: 'Nó có thể chỉ nghĩa là "Tôi đang nghe/theo dõi bạn nói".', en: '"I am following you."' },
          },
          {
            id: 'w150d3-q3',
            question: { vi: 'Giao tiếp bằng mắt ổn định thường thể hiện điều gì ở Bắc Mỹ?', en: 'What does steady eye contact signal in North America?' },
            options: ['Shyness', 'Confidence', 'Boredom'],
            correctIndex: 1,
            explanation: { vi: 'Ở Bắc Mỹ, nó thể hiện sự tự tin (confidence).', en: 'Confidence.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'culture-shock-and-adaptability',
      title: { vi: 'Sốc văn hóa & Tư duy cởi mở thích nghi', en: 'Culture Shock & Open-Mindedness' },
      subtitle: { vi: 'culture shock, open-minded, adapt, stereotype', en: 'Turn cultural surprises into growth' },
      goal: {
        vi: 'Kể về trải nghiệm sốc văn hóa nhẹ và cách giữ thái độ cởi mở, tránh rập khuôn.',
        en: 'Discuss culture shock and how to stay open-minded without stereotyping.',
      },
      intro: {
        vi: 'Khi đi du học hay làm việc ở môi trường mới, ai cũng từng gặp "culture shock". Bí quyết là quan sát trước khi phán xét ("avoid stereotypes").',
        en: 'Everyone experiences culture shock in a new environment; the key is observing with curiosity before judging.',
      },
      vocab: [
        { en: 'culture shock', ipa: '/ˈkʌl.tʃɚ ʃɑːk/', vi: 'sốc văn hóa', example: 'The quiet Sundays gave me mild culture shock at first.', exampleVi: 'Những ngày Chủ Nhật vắng lặng ban đầu khiến tôi hơi sốc văn hóa.' },
        { en: 'open-minded', ipa: '/ˌoʊ.pənˈmaɪn.dɪd/', vi: 'cởi mở, sẵn sàng tiếp thu cái mới', example: 'Staying open-minded helps you adapt faster.', exampleVi: 'Giữ tâm thế cởi mở giúp bạn thích nghi nhanh hơn.' },
        { en: 'stereotype', ipa: '/ˈster.i.ə.taɪp/', vi: 'định kiến rập khuôn', example: 'Travel teaches us to look beyond stereotypes.', exampleVi: 'Du lịch dạy chúng ta nhìn vượt ra ngoài các định kiến rập khuôn.' },
        { en: 'adapt', ipa: '/əˈdæpt/', vi: 'thích nghi', example: 'It took a few weeks to adapt to the new schedule.', exampleVi: 'Mất vài tuần để thích nghi với lịch sinh hoạt mới.' },
      ],
      patterns: [
        {
          en: 'At first I experienced [culture shock], but staying [open-minded] helped me [adapt].',
          vi: 'Ban đầu tôi hơi [sốc văn hóa], nhưng việc giữ thái độ [cởi mở] đã giúp tôi [thích nghi].',
        },
      ],
      pronunciation: [
        {
          sound: 'stereotype /ˈster.i.ə.taɪp/',
          ipa: '/ˈster.i.ə.taɪp/',
          tip: { vi: 'Nhấn âm đầu STE: STE-ri-ờ-tai-p.', en: 'Stress STER: STER-ee-uh-typ.' },
          example: 'stereotype · adapt · open-minded',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'How was your first month living abroad?' },
        { speaker: 'B', text: 'Honestly, I had some culture shock! Shops closed at five, and strangers smiled on the bus.' },
        { speaker: 'A', text: 'How did you adapt so well?' },
        { speaker: 'B', text: 'I stayed open-minded, asked local friends questions, and avoided judging things through stereotypes.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời câu hỏi.', en: 'Listen and answer the quiz.' },
        { vi: 'Nói 2 câu về cách bạn thích nghi với môi trường mới.', en: 'Share 2 sentences on adapting to a new environment.' },
      ],
      voicePromptEn: 'Staying open-minded and asking curious questions helped me adapt and look beyond stereotypes.',
      voicePromptVi: 'Giữ tâm thế cởi mở và đặt câu hỏi tò mò giúp tôi thích nghi và vượt qua định kiến rập khuôn.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói 60 giây về bài học giao tiếp đa văn hóa!', en: 'Day 5: 60-second cross-cultural reflection!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng theo hội thoại.', en: 'Select the correct answer.' },
        items: [
          {
            id: 'w150d4-q1',
            question: { vi: 'Điều gì khiến người B hơi sốc văn hóa ban đầu?', en: 'What gave Speaker B culture shock at first?' },
            options: ['Noisy streets at night', 'Shops closing at five and strangers smiling on the bus', 'Expensive coffee'],
            correctIndex: 1,
            explanation: { vi: 'Cửa hàng đóng cửa lúc 5 giờ và người lạ mỉm cười trên xe buýt.', en: 'Shops closing at five and strangers smiling on the bus.' },
          },
          {
            id: 'w150d4-q2',
            question: { vi: 'Người B thích nghi bằng cách nào?', en: 'How did Speaker B adapt?' },
            options: ['Staying indoors', 'Staying open-minded and asking local friends questions', 'Only hanging out with tourists'],
            correctIndex: 1,
            explanation: { vi: 'Giữ tâm thế cởi mở và hỏi thăm bạn bè bản địa.', en: 'Stayed open-minded and asked local friends.' },
          },
          {
            id: 'w150d4-q3',
            question: { vi: 'Người B tránh làm điều gì?', en: 'What did Speaker B avoid doing?' },
            options: ['Taking the bus', 'Judging things through stereotypes', 'Shopping at 4 p.m.'],
            correctIndex: 1,
            explanation: { vi: 'Tránh đánh giá mọi thứ qua định kiến rập khuôn (stereotypes).', en: 'Judging things through stereotypes.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'cross-cultural-reflection-talk',
      title: { vi: 'Chia sẻ trải nghiệm giao tiếp đa văn hóa (60s)', en: 'Cross-Cultural Lesson Learned (60s)' },
      subtitle: { vi: 'Bài nói 60 giây: Tình huống → Hiểu lầm → Bài học', en: 'Situation → Misunderstanding → Takeaway' },
      goal: {
        vi: 'Kể lại một tình huống khác biệt văn hóa trong 60 giây với cấu trúc rõ ràng.',
        en: 'Recount a cross-cultural moment in 60 seconds with a clear takeaway.',
      },
      intro: {
        vi: 'Một câu chuyện hay về giao tiếp đa văn hóa luôn kết thúc bằng bài học về sự thấu hiểu.',
        en: 'A strong cross-cultural story ends with what you learned about empathy and clarity.',
      },
      vocab: [
        { en: 'mutual respect', ipa: '/ˈmjuː.tʃu.əl rɪˈspekt/', vi: 'sự tôn trọng lẫn nhau', example: 'Good teamwork starts with mutual respect.', exampleVi: 'Làm việc nhóm tốt bắt đầu từ sự tôn trọng lẫn nhau.' },
      ],
      patterns: [
        { en: 'Looking back, that moment taught me that [clarity and mutual respect] matter most.', vi: 'Nhìn lại, khoảnh khắc đó dạy tôi rằng [sự rõ ràng và tôn trọng lẫn nhau] quan trọng nhất.' },
      ],
      pronunciation: [
        {
          sound: 'mutual respect /ˈmjuː.tʃu.əl rɪˈspekt/',
          ipa: '/ˈmjuː.tʃu.əl rɪˈspekt/',
          tip: { vi: 'Đọc là MYOO-chù-ồl rì-SPÉKT.', en: 'Pronounce as MYOO-choo-uhl rih-SPEKT.' },
          example: 'mutual respect · misunderstanding · clarify',
        },
      ],
      audioLines: [
        'When I first joined an international project, I noticed a small communication gap.',
        'My teammate gave very direct feedback, which initially felt a bit blunt to me.',
        'Instead of taking it personally, I asked to clarify her expectations on a quick call.',
        'She explained that in her culture, directness saves time and shows honesty.',
        'Looking back, that moment taught me that staying open-minded builds mutual respect.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần.', en: 'Listen to the model talk twice.' },
        { vi: 'Thu âm bài nói 60 giây về một khác biệt văn hóa bạn từng thấy hoặc nghe.', en: 'Record a 60-second talk on a cultural difference you noticed.' },
      ],
      voicePromptEn: 'Instead of taking direct feedback personally, I asked to clarify, and it built mutual respect.',
      voicePromptVi: 'Thay vì tự ái trước góp ý thẳng thắn, tôi đã hỏi lại cho rõ và điều đó tạo nên sự tôn trọng lẫn nhau.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ xử lý khác biệt văn hóa!', en: 'Day 6: Cross-Cultural Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'week150-speed-drill',
      title: { vi: 'Phản xạ nhanh: Giao tiếp đa văn hóa', en: 'Speed Drill: Cross-Cultural Skills' },
      subtitle: { vi: 'Phản xạ lịch sự và rõ ràng trong 4–5 giây', en: 'Polite, clear replies in 4–5 seconds' },
      goal: {
        vi: 'Phản xạ nhanh khi cần làm rõ hiểu lầm, giải thích cử chỉ hoặc thích nghi văn hóa.',
        en: 'Respond promptly to clarify misunderstandings and discuss cultural norms.',
      },
      intro: {
        vi: 'Trả lời bình tĩnh, lịch sự và dùng đúng cụm từ B1 của Tuần 150!',
        en: 'Stay calm, polite, and use Week 150 phrases!',
      },
      vocab: [
        { en: 'take it personally', ipa: '/teɪk ɪt ˈpɝː.sən.əl.i/', vi: 'nghĩ theo hướng tự ái cá nhân', example: 'Try not to take direct feedback personally.', exampleVi: 'Đừng quá tự ái trước lời góp ý thẳng thắn.' },
      ],
      patterns: [
        { en: 'Just to clarify, in my culture [X] usually means [Y].', vi: 'Xin làm rõ một chút, ở văn hóa tôi [X] thường có nghĩa là [Y].' },
      ],
      pronunciation: [
        {
          sound: 'clarify · etiquette · stereotype',
          ipa: '/ˈkler.ə.faɪ · ˈet̬.ə.ket · ˈster.i.ə.taɪp/',
          tip: { vi: 'Nhấn âm đầu rõ ràng ở cả 3 từ.', en: 'Stress the first syllable cleanly on all three.' },
          example: 'clarify · etiquette · stereotype',
        },
      ],
      audioLines: ['How do you prevent misunderstandings? I ask polite questions to clarify!'],
      missionSteps: [
        { vi: 'Hoàn thành cả 5 câu Speed Drill đúng thời gian.', en: 'Complete all 5 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'To avoid misunderstandings, I stay open-minded and clarify expectations early.',
      voicePromptVi: 'Để tránh hiểu lầm, tôi luôn cởi mở và làm rõ kỳ vọng từ sớm.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai làm rõ hiểu lầm với đồng nghiệp quốc tế!', en: 'Day 7: Role-play resolving a cultural misunderstanding!' },
      speedDrill: [
        {
          id: 'w150-sd1',
          questionEn: 'How can you prevent a misunderstanding in an international team?',
          questionVi: 'Làm sao tránh hiểu lầm trong nhóm đa quốc gia?',
          responseSeconds: 5,
          modelAnswerEn: 'It helps to clarify expectations early and ask polite follow-up questions.',
          hintVi: 'Dùng "clarify".',
        },
        {
          id: 'w150-sd2',
          questionEn: 'What is the difference between direct and indirect feedback?',
          questionVi: 'Góp ý trực tiếp và gián tiếp khác nhau thế nào?',
          responseSeconds: 5,
          modelAnswerEn: 'Direct feedback is clear and blunt, whereas indirect feedback is softer to save face.',
          hintVi: 'Dùng "whereas".',
        },
        {
          id: 'w150-sd3',
          questionEn: 'Does a nod always mean "yes"?',
          questionVi: 'Cái gật đầu có phải lúc nào cũng nghĩa là "đồng ý" không?',
          responseSeconds: 4,
          modelAnswerEn: 'Not always—in some cultures, a nod just means "I am listening."',
          hintVi: 'Dùng "nod".',
        },
        {
          id: 'w150-sd4',
          questionEn: 'What helps someone overcome culture shock?',
          questionVi: 'Điều gì giúp vượt qua sốc văn hóa?',
          responseSeconds: 4,
          modelAnswerEn: 'Staying open-minded and avoiding stereotypes helps people adapt faster.',
          hintVi: 'Dùng "open-minded" và "adapt".',
        },
        {
          id: 'w150-sd5',
          questionEn: 'Why is small talk useful before a meeting?',
          questionVi: 'Tại sao trò chuyện xã giao nhẹ trước cuộc họp lại hữu ích?',
          responseSeconds: 4,
          modelAnswerEn: 'Small talk warms up the room and builds mutual respect.',
          hintVi: 'Dùng "small talk" hoặc "mutual respect".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week150-roleplay',
      title: { vi: 'Nhập vai: Làm rõ hiểu lầm với đồng nghiệp mới', en: 'Role-Play: Bridging a Cultural Gap' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng đồng nghiệp Lucas', en: '8-turn workplace chat with Lucas' },
      goal: {
        vi: 'Chủ động bắt chuyện, làm rõ phong cách góp ý khác nhau và xây dựng sự tôn trọng lẫn nhau.',
        en: 'Address different feedback styles politely and build mutual respect.',
      },
      intro: {
        vi: 'Lucas—đồng nghiệp mới đến từ Đức—vừa gửi tin nhắn góp ý rất ngắn gọn và thẳng thắn. Hãy trò chuyện để hiểu nhau hơn nhé!',
        en: 'Lucas, a new teammate from Germany, sent a very short, direct review. Chat to align styles!',
      },
      vocab: [
        { en: 'on the same page', ipa: '/ɑːn ðə seɪm peɪdʒ/', vi: 'hiểu thống nhất với nhau', example: 'A quick chat put us on the same page.', exampleVi: 'Cuộc trò chuyện nhanh giúp chúng tôi hiểu thống nhất với nhau.' },
      ],
      patterns: [
        { en: 'I appreciate your honesty—I just wanted to clarify so we are on the same page.', vi: 'Mình trân trọng sự thẳng thắn của bạn—mình chỉ muốn làm rõ để cả hai hiểu thống nhất.' },
      ],
      pronunciation: [
        {
          sound: 'clarify · mutual respect',
          ipa: '/ˈkler.ə.faɪ · ˈmjuː.tʃu.əl rɪˈspekt/',
          tip: { vi: 'Giữ giọng ấm áp, nhấn đúng trọng âm.', en: 'Keep an open, warm tone with clear stress.' },
          example: 'clarify · mutual respect · on the same page',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hey, did you get my feedback on the slides? I kept it brief.' },
        { speaker: 'B', text: 'Yes, thanks! Just to clarify, are you happy with the overall layout?' },
        { speaker: 'A', text: 'Oh, definitely! In my culture, we only point out things that need fixing.' },
        { speaker: 'B', text: 'Good to know—that puts us right on the same page!' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Lucas và tự đánh giá.', en: 'Complete the 8-turn role-play with Lucas and self-rate.' },
      ],
      voicePromptEn: 'Thanks for clarifying! Understanding our different styles puts us on the same page.',
      voicePromptVi: 'Cảm ơn đã làm rõ! Hiểu phong cách khác nhau giúp chúng ta thống nhất hơn.',
      nextDayTeaser: { vi: 'Tuần 151: Đời sống Đô thị vs. Nông thôn!', en: 'Week 151: City Life vs. Countryside Living!' },
      rolePlay: {
        scenario: { vi: 'Trao đổi với đồng nghiệp mới Lucas về phong cách góp ý đa văn hóa.', en: 'Aligning feedback styles with new coworker Lucas.' },
        partnerName: 'Lucas',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Hey! Thanks for sending the project draft. Did you see my comments?', vi: 'Chào bạn! Cảm ơn đã gửi bản nháp dự án. Bạn xem nhận xét của mình chưa?' },
          { speaker: 'learner', en: 'Yes, I did! Just to clarify, did you like the overall direction, or should we rethink it?', vi: 'Mình xem rồi! Xin hỏi lại cho rõ, bạn có ưng hướng đi tổng thể không hay mình cần làm lại?', hint: { vi: 'Dùng "Just to clarify".', en: 'Use "Just to clarify".' } },
          { speaker: 'partner', en: 'Oh, the direction is great! I only listed the three numbers to fix. Did my message sound too blunt?', vi: 'Ồ hướng đi tuyệt lắm! Mình chỉ liệt kê 3 con số cần sửa thôi. Tin nhắn mình nghe hơi cộc lốc à?' },
          { speaker: 'learner', en: 'A little at first, because in my culture people usually give indirect feedback before pointing out edits.', vi: 'Lúc đầu hơi bất ngờ chút, vì ở văn hóa mình mọi người hay khen khéo gián tiếp trước khi chỉ ra chỗ sửa.', hint: { vi: 'Dùng "indirect" và giải thích nhẹ nhàng.', en: 'Mention indirect feedback politely.' } },
          { speaker: 'partner', en: 'Ah, I see! Where I grew up, being direct is seen as efficient and respectful of your time.', vi: 'À mình hiểu rồi! Chỗ mình lớn lên, nói thẳng thắn được xem là hiệu quả và tôn trọng thời gian của bạn.' },
          { speaker: 'learner', en: 'That makes total sense. Staying open-minded helps us avoid misunderstandings and not take it personally.', vi: 'Hợp lý quá. Giữ tâm thế cởi mở giúp mình tránh hiểu lầm và không tự ái.', hint: { vi: 'Dùng "open-minded" và "misunderstandings".', en: 'Use "open-minded" and "misunderstandings".' } },
          { speaker: 'partner', en: 'Definitely. Next time I will add a quick note on what worked well too!', vi: 'Chắc chắn rồi. Lần tới mình sẽ ghi thêm vài dòng về điểm làm tốt nữa!' },
          { speaker: 'learner', en: 'I appreciate that! Now we are completely on the same page with mutual respect.', vi: 'Mình rất trân trọng điều đó! Giờ thì cả hai hoàn toàn hiểu nhau với sự tôn trọng lẫn nhau rồi.', hint: { vi: 'Dùng "on the same page" hoặc "mutual respect".', en: 'Use "on the same page" or "mutual respect".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w150-c1', label: { vi: 'Làm rõ hiểu lầm khéo léo, không đối đầu', en: 'Polite, non-defensive clarification' }, description: { vi: 'Dùng tốt "Just to clarify..." và thái độ cởi mở.', en: 'Clarified intentions warmly and calmly.' }, maxPoints: 5 },
        { id: 'w150-c2', label: { vi: 'Phân tích được phong cách trực tiếp vs gián tiếp', en: 'Contrasted direct vs. indirect styles' }, description: { vi: 'Dùng chính xác direct, indirect, misunderstanding, open-minded.', en: 'Used Week 150 terms accurately.' }, maxPoints: 5 },
        { id: 'w150-c3', label: { vi: 'Ngữ điệu thân thiện, phát âm rõ ràng', en: 'Friendly tone and clear pronunciation' }, description: { vi: 'Đọc rõ clarify, misunderstanding, mutual respect.', en: 'Clear stress and natural pacing.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_151 = buildWeekLessons({
  weekNumber: 151,
  level: 'Level A2→B1',
  weekTitleVi: 'Đời sống đô thị vs. Nông thôn',
  weekTitleEn: 'City Life vs. Countryside Living',
  days: [
    {
      dayNumber: 1,
      slug: 'fast-paced-city-life',
      title: { vi: 'Nhịp sống đô thị: Cơ hội & Áp lực', en: 'Urban Living: Energy & Pressure' },
      subtitle: { vi: 'fast-paced, cost of living, convenience, commute', en: 'Weigh the pros and cons of big cities' },
      goal: {
        vi: 'Trình bày ưu nhược điểm của cuộc sống thành phố lớn như tiện nghi, cơ hội việc làm và chi phí sinh hoạt.',
        en: 'Discuss pros and cons of city life including convenience, career options, and cost of living.',
      },
      intro: {
        vi: 'Thành phố lớn mang lại cơ hội nghề nghiệp và dịch vụ 24/7, nhưng đi kèm với kẹt xe và chi phí đắt đỏ. Tuần 151 giúp bạn so sánh hai lối sống chuẩn B1.',
        en: 'Big cities offer career growth and 24/7 convenience alongside traffic and high living costs. Week 151 sharpens your comparison skills.',
      },
      vocab: [
        { en: 'fast-paced', ipa: '/ˌfæstˈpeɪst/', vi: 'nhịp độ nhanh, hối hả', example: 'City life is exciting, though it can feel too fast-paced.', exampleVi: 'Cuộc sống thành phố thú vị nhưng đôi khi hơi quá hối hả.' },
        { en: 'cost of living', ipa: '/ˌkɑːst əv ˈlɪv.ɪŋ/', vi: 'chi phí sinh hoạt', example: 'The cost of living downtown keeps rising.', exampleVi: 'Chi phí sinh hoạt ở trung tâm ngày càng tăng.' },
        { en: 'convenience', ipa: '/kənˈviːn.jəns/', vi: 'sự tiện lợi', example: 'Having clinics and cafés nearby is a huge convenience.', exampleVi: 'Có phòng khám và quán cà phê gần nhà là một sự tiện lợi lớn.' },
        { en: 'commute', ipa: '/kəˈmjuːt/', vi: 'quãng đường đi làm / việc đi làm hằng ngày', example: 'A long commute drains my energy.', exampleVi: 'Quãng đường đi làm dài khiến tôi kiệt sức.' },
        { en: 'amenities', ipa: '/əˈmen.ə.t̬iz/', vi: 'tiện ích (công viên, phòng tập, thư viện...)', example: 'The neighborhood offers great public amenities.', exampleVi: 'Khu dân cư này có nhiều tiện ích công cộng tuyệt vời.' },
      ],
      patterns: [
        {
          en: 'On the one hand, [cities offer great amenities]; on the other hand, [the cost of living is high].',
          vi: 'Một mặt, [thành phố có nhiều tiện ích]; mặt khác, [chi phí sinh hoạt lại cao].',
          note: { vi: 'Cặp "On the one hand... on the other hand..." cực chuẩn cho bài nói cân bằng B1.', en: 'Great B1 structure for balanced arguments.' },
        },
      ],
      pronunciation: [
        {
          sound: 'amenities /əˈmen.ə.t̬iz/',
          ipa: '/əˈmen.ə.t̬iz/',
          tip: { vi: 'Nhấn âm 2 MEN: ờ-MÉ-nờ-tiz.', en: 'Stress MEN: uh-MEN-uh-teez.' },
          example: 'amenities · convenience · commute',
        },
      ],
      audioLines: [
        'I have lived in a big city for five years, and I still have mixed feelings about it.',
        'On the one hand, the convenience and career opportunities are unbeatable.',
        'You have cultural events, hospitals, and endless amenities right around the corner.',
        'On the other hand, the fast-paced routine, noisy traffic, and high cost of living can be exhausting.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và chú ý cặp "On the one hand... on the other hand...".', en: 'Listen to the 4 lines, noting the balanced contrast.' },
        { vi: 'Nói 2 câu về điểm bạn thích và chưa thích ở thành phố.', en: 'Give 1 pro and 1 con of city life.' },
      ],
      voicePromptEn: 'On the one hand, city life offers great convenience; on the other hand, the cost of living is high.',
      voicePromptVi: 'Một mặt, sống ở thành phố rất tiện lợi; mặt khác, chi phí sinh hoạt lại cao.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe câu chuyện chuyển về vùng quê sống chậm!', en: 'Day 2: Listening to someone who moved to the countryside!' },
    },
    {
      dayNumber: 2,
      slug: 'peaceful-countryside-appeal',
      title: { vi: 'Sức hút của vùng quê & Nhịp sống chậm', en: 'The Appeal of Countryside Living' },
      subtitle: { vi: 'tranquil, tight-knit, spacious, isolated', en: 'Fresh air, community, and quiet routines' },
      goal: {
        vi: 'Nghe hiểu lý do nhiều người rời phố về quê và những bất tiện thực tế cần cân nhắc.',
        en: 'Understand why people move to rural areas and the practical downsides.',
      },
      intro: {
        vi: 'Vùng quê mang lại không gian rộng rãi, hàng xóm gắn kết ("tight-knit"), nhưng đôi khi cũng có cảm giác hơi tách biệt ("isolated").',
        en: 'The countryside brings open space and tight-knit neighbors, though it can occasionally feel isolated.',
      },
      vocab: [
        { en: 'tranquil', ipa: '/ˈtræŋ.kwəl/', vi: 'yên bình, tĩnh lặng', example: 'Waking up to birdsong feels so tranquil.', exampleVi: 'Thức dậy giữa tiếng chim hót thật yên bình.' },
        { en: 'tight-knit', ipa: '/ˌtaɪtˈnɪt/', vi: 'gắn kết khăng khít', example: 'Everyone knows each other in this tight-knit village.', exampleVi: 'Mọi người đều quen biết nhau trong ngôi làng gắn kết này.' },
        { en: 'spacious', ipa: '/ˈspeɪ.ʃəs/', vi: 'rộng rãi, thoáng đãng', example: 'We can afford a spacious house with a garden here.', exampleVi: 'Chúng tôi đủ khả năng thuê một ngôi nhà rộng có vườn ở đây.' },
        { en: 'isolated', ipa: '/ˈaɪ.sə.leɪ.t̬ɪd/', vi: 'cô lập, tách biệt', example: 'Without a car, rural areas can feel isolated.', exampleVi: 'Không có ô tô thì vùng quê có thể hơi tách biệt.' },
      ],
      patterns: [
        {
          en: 'Living in the countryside feels [tranquil and spacious], although it can be [a bit isolated] at times.',
          vi: 'Sống ở quê thật [yên bình và rộng rãi], mặc dù đôi lúc có thể hơi [tách biệt].',
        },
      ],
      pronunciation: [
        {
          sound: 'tranquil /ˈtræŋ.kwəl/',
          ipa: '/ˈtræŋ.kwəl/',
          tip: { vi: 'Đọc là TRÆNG-kwồl, giữ âm /kw/ rõ.', en: 'Pronounce as TRANG-kwuhl.' },
          example: 'tranquil · spacious · isolated',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'You moved out to the countryside six months ago! Do you miss the city?' },
        { speaker: 'B', text: 'Sometimes I miss late-night food delivery, but overall I love how tranquil and spacious it is here.' },
        { speaker: 'A', text: 'Do you ever feel isolated out there?' },
        { speaker: 'B', text: 'Not really, because it is a tight-knit community and my neighbors are super welcoming.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi.', en: 'Listen and answer the 3 quiz questions.' },
        { vi: 'Nói 1 câu về điều bạn thích nhất ở vùng quê.', en: 'Say what appeals to you most about countryside living.' },
      ],
      voicePromptEn: 'Countryside living is tranquil and spacious, and a tight-knit community keeps it from feeling isolated.',
      voicePromptVi: 'Cuộc sống nông thôn yên bình và rộng rãi, và cộng đồng gắn kết giúp nơi đây không bị cô lập.',
      nextDayTeaser: { vi: 'Ngày 3: Làm việc từ xa & Xu hướng "nửa phố nửa quê"!', en: 'Day 3: Remote work & the best of both worlds!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen and choose the right answer.' },
        items: [
          {
            id: 'w151d2-q1',
            question: { vi: 'Người B chuyển về quê được bao lâu rồi?', en: 'How long ago did Speaker B move to the countryside?' },
            options: ['Six weeks ago', 'Six months ago', 'Two years ago'],
            correctIndex: 1,
            explanation: { vi: 'Người A nhắc: "You moved out to the countryside six months ago!"', en: 'Six months ago.' },
          },
          {
            id: 'w151d2-q2',
            question: { vi: 'Người B thỉnh thoảng nhớ điều gì ở thành phố?', en: 'What does Speaker B occasionally miss about the city?' },
            options: ['Morning traffic', 'Late-night food delivery', 'Crowded subways'],
            correctIndex: 1,
            explanation: { vi: 'Người B thỉnh thoảng nhớ dịch vụ giao đồ ăn đêm.', en: 'Late-night food delivery.' },
          },
          {
            id: 'w151d2-q3',
            question: { vi: 'Tại sao người B không thấy bị cô lập?', en: 'Why does Speaker B not feel isolated?' },
            options: ['It is a tight-knit community with welcoming neighbors', 'There is a huge mall next door', 'They fly to the city daily'],
            correctIndex: 0,
            explanation: { vi: 'Vì cộng đồng rất gắn kết và hàng xóm thân thiện.', en: 'Tight-knit community and welcoming neighbors.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'suburbs-and-remote-work-balance',
      title: { vi: 'Vùng ven & Xu hướng làm việc từ xa', en: 'Suburbs & Remote Work Balance' },
      subtitle: { vi: 'suburbs, best of both worlds, remote work, affordable', en: 'Find the middle ground between city and village' },
      goal: {
        vi: 'Thảo luận giải pháp trung hòa: sống ở vùng ven yên tĩnh nhưng vẫn kết nối công việc qua mạng.',
        en: 'Discuss living in the suburbs or working remotely to balance both lifestyles.',
      },
      intro: {
        vi: 'Nhờ làm việc từ xa ("remote work"), nhiều người chọn sống ở ngoại ô để có "the best of both worlds" (lợi thế của cả hai thế giới).',
        en: 'Remote work lets many people live in greener suburbs and enjoy the best of both worlds.',
      },
      vocab: [
        { en: 'suburbs', ipa: '/ˈsʌb.ɝːbz/', vi: 'vùng ngoại ô', example: 'Rent is much more affordable in the suburbs.', exampleVi: 'Tiền thuê nhà ở ngoại ô dễ chịu hơn nhiều.' },
        { en: 'best of both worlds', ipa: '/best əv boʊθ wɝːldz/', vi: 'tận hưởng lợi thế của cả hai phía', example: 'Living twenty minutes outside town gives us the best of both worlds.', exampleVi: 'Sống cách trung tâm 20 phút cho chúng tôi lợi thế của cả hai phía.' },
        { en: 'affordable', ipa: '/əˈfɔːr.də.bəl/', vi: 'hợp túi tiền, chi trả được', example: 'Families look for affordable housing with parks nearby.', exampleVi: 'Các gia đình tìm nhà ở hợp túi tiền có công viên gần bên.' },
      ],
      patterns: [
        {
          en: 'Working remotely lets people enjoy [the best of both worlds]: [lower rent] and [city access].',
          vi: 'Làm việc từ xa giúp mọi người tận hưởng [cả hai lợi thế]: [tiền thuê rẻ hơn] và [vẫn gần tiện ích phố].',
        },
      ],
      pronunciation: [
        {
          sound: 'affordable /əˈfɔːr.də.bəl/',
          ipa: '/əˈfɔːr.də.bəl/',
          tip: { vi: 'Nhấn âm 2 FOR: ờ-FÓR-đờ-bồl.', en: 'Stress FOR: uh-FOR-duh-buhl.' },
          example: 'affordable · suburbs · best of both worlds',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Since your company switched to remote work, are you staying downtown?' },
        { speaker: 'B', text: 'Actually, we are looking at a town in the suburbs near a train line.' },
        { speaker: 'A', text: 'Oh, nice! Is housing more affordable there?' },
        { speaker: 'B', text: 'Much more! We get a garden and quiet streets, yet we can still reach the city in thirty minutes—the best of both worlds.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời câu hỏi.', en: 'Listen and answer the quiz.' },
        { vi: 'Nói 1 câu dùng cụm "the best of both worlds".', en: 'Say 1 sentence using "the best of both worlds".' },
      ],
      voicePromptEn: 'Living in the suburbs near a train line gives us the best of both worlds and more affordable rent.',
      voicePromptVi: 'Sống ở ngoại ô gần tuyến tàu cho chúng tôi lợi thế của cả hai phía và tiền thuê nhà hợp lý hơn.',
      nextDayTeaser: { vi: 'Ngày 4: Nơi lý tưởng theo từng giai đoạn cuộc đời!', en: 'Day 4: Ideal places at different life stages!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the right answer.' },
        items: [
          {
            id: 'w151d3-q1',
            question: { vi: 'Tại sao người B định chuyển ra ngoại ô?', en: 'Why is Speaker B looking at the suburbs?' },
            options: ['Their company switched to remote work', 'They bought a farm', 'The city banned cars'],
            correctIndex: 0,
            explanation: { vi: 'Công ty đã chuyển sang làm việc từ xa.', en: 'The company switched to remote work.' },
          },
          {
            id: 'w151d3-q2',
            question: { vi: 'Họ mất bao lâu để vào thành phố bằng tàu?', en: 'How long does it take to reach the city?' },
            options: ['Two hours', 'Thirty minutes', 'Five minutes'],
            correctIndex: 1,
            explanation: { vi: 'Chỉ mất 30 phút bằng tàu.', en: 'Thirty minutes.' },
          },
          {
            id: 'w151d3-q3',
            question: { vi: 'Cụm nào diễn tả việc có cả vườn yên tĩnh lẫn gần phố?', en: 'Which phrase describes having both quiet streets and city access?' },
            options: ['Cost of living', 'The best of both worlds', 'Fast-paced routine'],
            correctIndex: 1,
            explanation: { vi: 'Người B gọi đó là "the best of both worlds".', en: 'The best of both worlds.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'life-stage-preferences',
      title: { vi: 'Chọn nơi sống theo từng giai đoạn cuộc đời', en: 'Choosing Where to Live by Life Stage' },
      subtitle: { vi: 'depends on, prioritize, settle down, vibrant', en: 'Explain how priorities shift over time' },
      goal: {
        vi: 'Trình bày quan điểm linh hoạt: tuổi trẻ ưu tiên cơ hội đô thị, sau này có thể ưu tiên sự yên tĩnh.',
        en: 'Explain how housing preferences change across life stages.',
      },
      intro: {
        vi: 'Không có nơi nào "tốt nhất cho tất cả"—câu trả lời B1 xuất sắc là "It depends on your stage of life..." (Tùy vào giai đoạn cuộc đời).',
        en: 'There is no single best place for everyone—a nuanced B1 answer starts with "It depends on your stage of life."',
      },
      vocab: [
        { en: 'prioritize', ipa: '/praɪˈɔːr.ə.taɪz/', vi: 'ưu tiên', example: 'Young graduates often prioritize career growth.', exampleVi: 'Sinh viên mới ra trường thường ưu tiên phát triển sự nghiệp.' },
        { en: 'settle down', ipa: '/ˈset̬.əl daʊn/', vi: 'ổn định cuộc sống, lập gia đình', example: 'Many couples move somewhere quieter when they settle down.', exampleVi: 'Nhiều cặp đôi chuyển đến nơi yên tĩnh hơn khi ổn định cuộc sống.' },
        { en: 'quality of life', ipa: '/ˈkwɑː.lə.t̬i əv laɪf/', vi: 'chất lượng cuộc sống', example: 'Clean air and green parks boost quality of life.', exampleVi: 'Không khí sạch và công viên xanh nâng cao chất lượng cuộc sống.' },
      ],
      patterns: [
        {
          en: 'It really depends on what you [prioritize] at this stage of life.',
          vi: 'Điều đó thực sự tùy thuộc vào việc bạn [ưu tiên] điều gì ở giai đoạn này.',
        },
      ],
      pronunciation: [
        {
          sound: 'prioritize /praɪˈɔːr.ə.taɪz/',
          ipa: '/praɪˈɔːr.ə.taɪz/',
          tip: { vi: 'Nhấn âm 2 OR: prai-Ó-rờ-taiz.', en: 'Stress OR: pry-OR-uh-tyz.' },
          example: 'prioritize · settle down · quality of life',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'If you had to choose forever, would you pick the city or the countryside?' },
        { speaker: 'B', text: 'Honestly, it depends on what I prioritize at each stage of life.' },
        { speaker: 'A', text: 'How so?' },
        { speaker: 'B', text: 'Right now I love the city for networking and convenience, but when I settle down, I might want quieter quality of life.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và hoàn thành bài kiểm tra.', en: 'Listen and complete the quiz.' },
        { vi: 'Nói 2 câu về điều bạn ưu tiên nhất ở nơi sống hiện tại.', en: 'Say what you prioritize in a home right now.' },
      ],
      voicePromptEn: 'Right now I prioritize career convenience, though later I may move somewhere quieter for quality of life.',
      voicePromptVi: 'Hiện tại tôi ưu tiên sự tiện lợi cho công việc, dù sau này có thể chuyển đến nơi yên tĩnh hơn để nâng cao chất lượng sống.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói 60 giây so sánh Đô thị vs Nông thôn!', en: 'Day 5: 60-second City vs. Countryside talk!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn thông tin chính xác từ hội thoại.', en: 'Select the accurate detail.' },
        items: [
          {
            id: 'w151d4-q1',
            question: { vi: 'Theo người B, việc chọn nơi sống phụ thuộc vào điều gì?', en: 'What does Speaker B say the choice depends on?' },
            options: ['Weather only', 'What you prioritize at each stage of life', 'Your favorite food'],
            correctIndex: 1,
            explanation: { vi: 'Phụ thuộc vào điều bạn ưu tiên ở từng giai đoạn cuộc sống.', en: 'What you prioritize at each stage of life.' },
          },
          {
            id: 'w151d4-q2',
            question: { vi: 'Hiện tại người B thích thành phố vì điều gì?', en: 'Why does Speaker B like the city right now?' },
            options: ['Networking and convenience', 'Spacious gardens', 'Quiet mornings'],
            correctIndex: 0,
            explanation: { vi: 'Vì cơ hội kết nối (networking) và sự tiện lợi.', en: 'Networking and convenience.' },
          },
          {
            id: 'w151d4-q3',
            question: { vi: 'Khi ổn định cuộc sống (settle down), người B có thể muốn gì?', en: 'What might Speaker B want when settling down?' },
            options: ['A longer commute', 'Quieter quality of life', 'More nightlife'],
            correctIndex: 1,
            explanation: { vi: 'Chất lượng sống yên tĩnh hơn.', en: 'Quieter quality of life.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'city-vs-country-monologue',
      title: { vi: 'So sánh Đô thị & Nông thôn (60s)', en: 'Comparing City & Country Living (60s)' },
      subtitle: { vi: 'Bài nói cân bằng hai mặt vấn đề chuẩn B1', en: 'Balanced B1 pros-and-cons monologue' },
      goal: {
        vi: 'Trình bày bài nói 60 giây so sánh công bằng hai lối sống và nêu lựa chọn cá nhân có lý do.',
        en: 'Deliver a balanced 60-second comparison and state your personal preference.',
      },
      intro: {
        vi: 'Dùng cấu trúc: On the one hand (ưu điểm thành phố) → On the other hand (ưu điểm nông thôn) → Personally (lựa chọn của bạn).',
        en: 'Use: On the one hand → On the other hand → Personally, I prefer...',
      },
      vocab: [
        { en: 'hustle and bustle', ipa: '/ˈhʌs.əl ənd ˈbʌs.əl/', vi: 'sự nhộn nhịp hối hả', example: 'I enjoy the hustle and bustle of city markets.', exampleVi: 'Tôi thích sự nhộn nhịp của chợ thành phố.' },
      ],
      patterns: [
        { en: 'While I enjoy [the hustle and bustle], I also value [tranquil weekends].', vi: 'Dù thích [sự nhộn nhịp], tôi vẫn trân trọng [những cuối tuần yên bình].' },
      ],
      pronunciation: [
        {
          sound: 'hustle and bustle /ˈhʌs.əl ənd ˈbʌs.əl/',
          ipa: '/ˈhʌs.əl ənd ˈbʌs.əl/',
          tip: { vi: 'Âm /t/ trong hustle và bustle đều CÂM: HẤ-sồl ần BẤ-sồl.', en: 'The "t" is silent in both words: HUH-suhl uhn BUH-suhl.' },
          example: 'hustle and bustle · tranquil · amenities',
        },
      ],
      audioLines: [
        'Choosing between city life and countryside living is never easy.',
        'On the one hand, big cities offer great amenities, fast internet, and exciting career options.',
        'On the other hand, the high cost of living and long commutes can quickly wear you out.',
        'In contrast, the countryside gives you tranquil mornings, spacious homes, and a tight-knit community.',
        'Personally, living in a green suburb near a train line offers the best of both worlds.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần.', en: 'Listen to the model talk twice.' },
        { vi: 'Thu âm bài nói 60 giây so sánh hai nơi sống và nêu lựa chọn của bạn.', en: 'Record your 60-second comparison and personal choice.' },
      ],
      voicePromptEn: 'On the one hand, cities offer convenience; on the other hand, suburbs give us the best of both worlds.',
      voicePromptVi: 'Một mặt thành phố rất tiện lợi; mặt khác vùng ngoại ô mang lại lợi thế của cả hai phía.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill so sánh nhanh Đô thị vs Nông thôn!', en: 'Day 6: City vs. Country Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'week151-speed-drill',
      title: { vi: 'Phản xạ nhanh: Đô thị vs. Nông thôn', en: 'Speed Drill: City vs. Countryside' },
      subtitle: { vi: 'Nêu ưu/nhược điểm trong 4–5 giây', en: 'Give pros and cons in 4–5 seconds' },
      goal: {
        vi: 'Phản xạ nhanh với câu hỏi so sánh lối sống đô thị, ngoại ô và nông thôn.',
        en: 'Answer comparison questions on urban, suburban, and rural living.',
      },
      intro: {
        vi: 'Trả lời dứt khoát bằng 1–2 câu có từ khóa Tuần 151!',
        en: 'Give crisp 1–2 sentence answers using Week 151 vocabulary!',
      },
      vocab: [
        { en: 'wear someone out', ipa: '/wer ˈsʌm.wʌn aʊt/', vi: 'làm ai đó kiệt sức', example: 'Heavy traffic wears me out.', exampleVi: 'Kẹt xe làm tôi kiệt sức.' },
      ],
      patterns: [
        { en: 'The biggest advantage/drawback of [city life] is...', vi: 'Ưu/nhược điểm lớn nhất của [cuộc sống thành phố] là...' },
      ],
      pronunciation: [
        {
          sound: 'amenities · tranquil · suburbs',
          ipa: '/əˈmen.ə.t̬iz · ˈtræŋ.kwəl · ˈsʌb.ɝːbz/',
          tip: { vi: 'Phát âm rõ trọng âm từng từ.', en: 'Keep word stress clear.' },
          example: 'amenities · tranquil · suburbs',
        },
      ],
      audioLines: ['What is the biggest drawback of city life? Definitely the high cost of living and traffic!'],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng thời gian.', en: 'Complete all 5 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'Countryside living is tranquil and affordable, though the city offers better public amenities.',
      voicePromptVi: 'Cuộc sống nông thôn yên bình và hợp túi tiền, dù thành phố có nhiều tiện ích công cộng hơn.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai tranh luận nhẹ cùng bạn thân về nơi chuyển đến sống!', en: 'Day 7: Role-play debating where to live!' },
      speedDrill: [
        {
          id: 'w151-sd1',
          questionEn: 'What is one major advantage of living in a big city?',
          questionVi: 'Một lợi thế lớn của việc sống ở thành phố lớn là gì?',
          responseSeconds: 4,
          modelAnswerEn: 'Big cities offer great convenience, jobs, and endless public amenities.',
          hintVi: 'Dùng "convenience" hoặc "amenities".',
        },
        {
          id: 'w151-sd2',
          questionEn: 'What is one downside of urban living?',
          questionVi: 'Một nhược điểm của đời sống đô thị là gì?',
          responseSeconds: 4,
          modelAnswerEn: 'The high cost of living and long commutes can wear you out.',
          hintVi: 'Dùng "cost of living" hoặc "commute".',
        },
        {
          id: 'w151-sd3',
          questionEn: 'Why do people enjoy moving to the countryside?',
          questionVi: 'Tại sao mọi người thích chuyển về nông thôn?',
          responseSeconds: 5,
          modelAnswerEn: 'Because it is tranquil, spacious, and often has a tight-knit community.',
          hintVi: 'Dùng "tranquil", "spacious", "tight-knit".',
        },
        {
          id: 'w151-sd4',
          questionEn: 'Why are the suburbs popular for remote workers?',
          questionVi: 'Tại sao ngoại ô được người làm việc từ xa ưa chuộng?',
          responseSeconds: 5,
          modelAnswerEn: 'Suburbs offer affordable housing and the best of both worlds.',
          hintVi: 'Dùng "affordable" và "best of both worlds".',
        },
        {
          id: 'w151-sd5',
          questionEn: 'Does your ideal home change as you get older?',
          questionVi: 'Nơi ở lý tưởng của bạn có thay đổi theo tuổi tác không?',
          responseSeconds: 5,
          modelAnswerEn: 'Yes, it depends on what you prioritize at each stage of life.',
          hintVi: 'Dùng "depends on" và "prioritize".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week151-roleplay',
      title: { vi: 'Nhập vai: Chọn nơi ở mới cùng bạn thân', en: 'Role-Play: City vs. Suburbs Debate' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng bạn thân Sam', en: '8-turn housing discussion with Sam' },
      goal: {
        vi: 'Thảo luận ưu nhược điểm của trung tâm thành phố, vùng quê và đi đến phương án dung hòa.',
        en: 'Weigh city vs. countryside pros and cons and reach a compromise.',
      },
      intro: {
        vi: 'Bạn và Sam đang bàn chuyện chuyển nhà. Sam mê trung tâm sầm uất, còn bạn muốn không gian xanh yên tĩnh hơn. Hãy thương lượng khéo nhé!',
        en: 'You and Sam are deciding where to move next. Sam loves downtown energy; you want quieter green space.',
      },
      vocab: [
        { en: 'compromise', ipa: '/ˈkɑːm.prə.maɪz/', vi: 'sự thỏa hiệp, phương án dung hòa', example: 'Moving to the suburbs was a smart compromise.', exampleVi: 'Chuyển ra ngoại ô là một phương án dung hòa thông minh.' },
      ],
      patterns: [
        { en: 'How about a compromise—we look for [a green suburb near the subway]?', vi: 'Hay là mình dung hòa thế này—tìm [khu ngoại ô xanh gần ga tàu điện] nhé?' },
      ],
      pronunciation: [
        {
          sound: 'compromise /ˈkɑːm.prə.maɪz/',
          ipa: '/ˈkɑːm.prə.maɪz/',
          tip: { vi: 'Nhấn âm đầu KOM: KOM-prờ-maiz.', en: 'Stress COM: KOM-pruh-myz.' },
          example: 'compromise · affordable · amenities',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I really want to rent an apartment right downtown—the convenience is awesome.' },
        { speaker: 'B', text: 'True, but the cost of living and noise might wear us out.' },
        { speaker: 'A', text: 'Well, I do not want to feel isolated in a tiny village either.' },
        { speaker: 'B', text: 'How about a compromise in the suburbs? Affordable rent and twenty minutes by train!' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Sam và tự chấm điểm.', en: 'Complete the 8-turn role-play with Sam and self-rate.' },
      ],
      voicePromptEn: 'Moving to a green suburb near the train line is a smart compromise that gives us the best of both worlds.',
      voicePromptVi: 'Chuyển đến khu ngoại ô xanh gần tuyến tàu là phương án dung hòa thông minh cho cả hai phía.',
      nextDayTeaser: { vi: 'Tuần 152: Giao thông xanh & Thành phố tương lai!', en: 'Week 152: Green Transport & Future Cities!' },
      rolePlay: {
        scenario: { vi: 'Bàn bạc chọn nơi thuê nhà mới cùng bạn thân Sam.', en: 'Debating where to rent your next place with Sam.' },
        partnerName: 'Sam',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Hey! Let us decide where to rent next month. I am leaning toward downtown because of all the amenities.', vi: 'Này! Mình chốt chỗ thuê tháng tới nhé. Mình nghiêng về trung tâm vì đủ mọi tiện ích.' },
          { speaker: 'learner', en: 'On the one hand, downtown convenience is great, but on the other hand, the cost of living is super high.', vi: 'Một mặt trung tâm rất tiện, nhưng mặt khác chi phí sinh hoạt lại cực cao.', hint: { vi: 'Dùng "On the one hand... on the other hand..." và "cost of living".', en: 'Use balanced contrast and mention cost of living.' } },
          { speaker: 'partner', en: 'Fair point! Still, moving way out to the countryside feels too isolated for me.', vi: 'Có lý đấy! Nhưng chuyển hẳn về vùng quê xa thì mình thấy hơi tách biệt quá.' },
          { speaker: 'learner', en: 'I get that. I love tranquil, spacious streets, yet I also want a short commute to meet friends.', vi: 'Mình hiểu mà. Mình thích đường phố yên bình rộng rãi, nhưng cũng muốn đi lại gần để gặp bạn bè.', hint: { vi: 'Dùng "tranquil", "spacious", "commute".', en: 'Use "tranquil", "spacious", and "commute".' } },
          { speaker: 'partner', en: 'So what can we do? We both prioritize different things right now.', vi: 'Vậy giờ tính sao? Hai đứa mình đang ưu tiên những thứ hơi khác nhau.' },
          { speaker: 'learner', en: 'How about a compromise in the suburbs near a train station? Housing is much more affordable there.', vi: 'Hay là mình dung hòa bằng cách ở ngoại ô gần ga tàu? Nhà cửa ở đó hợp túi tiền hơn nhiều.', hint: { vi: 'Đề xuất "compromise", "suburbs", "affordable".', en: 'Propose a compromise in the suburbs.' } },
          { speaker: 'partner', en: 'Hmm, twenty minutes to downtown by train does sound pretty painless!', vi: 'Ừm, đi tàu 20 phút vào trung tâm nghe cũng nhẹ nhàng thật!' },
          { speaker: 'learner', en: 'Exactly! We get green parks and quiet nights—truly the best of both worlds.', vi: 'Chuẩn luôn! Mình vừa có công viên xanh vừa có buổi tối yên tĩnh—đúng kiểu lợi thế cả đôi đường.', hint: { vi: 'Dùng "the best of both worlds".', en: 'Finish with "the best of both worlds".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w151-c1', label: { vi: 'So sánh cân bằng hai mặt đô thị & nông thôn', en: 'Balanced pros-and-cons comparison' }, description: { vi: 'Dùng tốt On the one hand / On the other hand.', en: 'Presented both perspectives fairly.' }, maxPoints: 5 },
        { id: 'w151-c2', label: { vi: 'Đề xuất phương án dung hòa thuyết phục', en: 'Persuasive compromise proposal' }, description: { vi: 'Vận dụng suburbs, affordable, commute, best of both worlds.', en: 'Reached a realistic middle ground.' }, maxPoints: 5 },
        { id: 'w151-c3', label: { vi: 'Phát âm rõ amenities, tranquil, compromise', en: 'Clear pronunciation of key terms' }, description: { vi: 'Đúng trọng âm và ngữ điệu tự nhiên.', en: 'Accurate stress and conversational flow.' }, maxPoints: 5 },
      ],
    },
  ],
});

export const WEEKS_147_TO_151: LessonDay[] = [
  ...WEEK_147,
  ...WEEK_148,
  ...WEEK_149,
  ...WEEK_150,
  ...WEEK_151,
];
