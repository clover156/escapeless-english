import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_82 = buildWeekLessons({
  weekNumber: 82,
  level: 'Level A1→A2',
  weekTitleVi: 'Nối ý mượt mà',
  weekTitleEn: 'Linking Words: although, however, because, so',
  days: [
    {
      dayNumber: 1,
      slug: 'w82-linking-words-core',
      title: { vi: 'Nối lý do, kết quả & tương phản (because / so / although / however)', en: 'Reason, Result & Contrast (because / so / although / however)' },
      subtitle: { vi: 'although, however, because, so', en: 'Sound coherent and fluent in longer answers' },
      goal: {
        vi: 'Nối các ý thành câu dài mạch lạc bằng because (vì), so (nên), although (mặc dù) và however (tuy nhiên).',
        en: 'Connect ideas smoothly using because, so, although, and however.',
      },
      intro: {
        vi: 'Ở trình độ A2, câu trả lời hay không chỉ đúng ngữ pháp mà còn biết nối ý. Chỉ 4 từ nối này giúp bạn nói mạch lạc như đang kể chuyện!',
        en: 'At A2, great speaking means connecting ideas smoothly. Just these 4 linking words make your answers sound clear and natural!',
      },
      vocab: [
        { en: 'although', ipa: '/ɔːlˈðoʊ/', vi: 'mặc dù', example: 'Although it rained, we still went out.' },
        { en: 'however', ipa: '/haʊˈev.ɚ/', vi: 'tuy nhiên', example: 'I was tired. However, I finished the report.' },
        { en: 'because', ipa: '/bɪˈkɑːz/', vi: 'bởi vì', example: 'I stayed home because I had a cold.' },
        { en: 'so', ipa: '/soʊ/', vi: 'vì vậy / cho nên', example: 'I had a cold, so I stayed home.' },
      ],
      patterns: [
        {
          en: 'Although [it was expensive], I [bought it] because [the quality was great].',
          vi: 'Mặc dù [nó đắt], mình vẫn [mua] bởi vì [chất lượng rất tốt].',
        },
        {
          en: '[The traffic was bad]. However, I [arrived on time].',
          vi: '[Đường rất kẹt]. Tuy nhiên, mình [đã đến đúng giờ].',
        },
      ],
      pronunciation: [
        {
          sound: 'although /ɔːlˈðoʊ/ · however /haʊˈev.ɚ/',
          tip: {
            vi: 'Although nhấn âm 2 ĐÔU (ol-ĐÔU), không đọc âm g/h ở cuối. However nhấn âm 2 ÉV (hao-É-vờr).',
            en: 'Stress THOUGH in al-THOUGH (/ɔːlˈðoʊ/) and EV in how-EV-er.',
          },
          example: 'although · however · because',
        },
      ],
      audioLines: [
        'I took the train today because my motorbike needed a repair.',
        'Although the station was crowded, the ride was very fast.',
        'The ticket was a bit pricey. However, it saved me 40 minutes.',
        'I arrived early, so I grabbed a coffee before work.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và chú ý vị trí dấu phẩy với although và however.', en: 'Listen to the 4 lines and notice although vs. however.' },
        { vi: 'Thu âm 2 câu kể về ngày hôm nay của bạn dùng ít nhất 2 từ nối.', en: 'Record 2 sentences about your day using at least 2 linking words.' },
      ],
      voicePromptEn: 'Although I woke up late, I caught the bus because I ran fast. However, I forgot my umbrella.',
      voicePromptVi: 'Mặc dù dậy muộn, mình vẫn bắt kịp xe buýt vì chạy nhanh. Tuy nhiên, mình quên mất cái ô.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe sâu câu chuyện đi làm & xử lý sự cố!', en: 'Day 2: Listening to commute & work stories!' },
    },
    {
      dayNumber: 2,
      slug: 'w82-stories-linking-listening',
      title: { vi: 'Nghe sâu: Bắt mạch nguyên nhân – kết quả & tương phản', en: 'Deep Listening: Cause, Effect & Contrast' },
      subtitle: { vi: 'Nghe nhận diện bước ngoặt câu chuyện qua although / however', en: 'Spot story twists with although and however' },
      goal: {
        vi: 'Nghe hiểu đúng nguyên nhân, kết quả và điểm bất ngờ trong lời kể của người nói.',
        en: 'Catch reasons, outcomes, and unexpected contrasts in stories.',
      },
      intro: {
        vi: 'Nghe Mai kể về chuyến phỏng vấn sáng nay và chú ý các từ nối because, so, although, however nhé!',
        en: 'Listen to Mai’s story about her morning interview and track her linking words!',
      },
      vocab: [
        { en: 'nervous', ipa: '/ˈnɝː.vəs/', vi: 'hồi hộp / lo lắng', example: 'I was nervous before the interview.' },
        { en: 'smoothly', ipa: '/ˈsmuːð.li/', vi: 'suôn sẻ / trôi chảy', example: 'Everything went smoothly.' },
      ],
      patterns: [
        {
          en: 'I was [nervous] at first. However, [the interviewer was very friendly], so [I relaxed].',
          vi: 'Lúc đầu mình hơi [hồi hộp]. Tuy nhiên, [người phỏng vấn rất thân thiện], nên [mình thả lỏng được].',
        },
      ],
      pronunciation: [
        {
          sound: 'smoothly /ˈsmuːð.li/',
          tip: {
            vi: 'Âm /ð/ rung nhẹ trước -ly: smu-đờ-li.',
            en: 'Keep /ð/ voiced before -ly in smoothly.',
          },
          example: 'went smoothly · felt nervous',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'How did your job interview go this morning?' },
        { speaker: 'B', text: 'I was really nervous at first because it was my first English interview.' },
        { speaker: 'A', text: 'Oh, I understand! Did you manage to answer everything?' },
        { speaker: 'B', text: 'Yes! Although two questions were tricky, the manager was super patient, so it went smoothly.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu hỏi bên dưới.', en: 'Listen and answer the 2 quiz questions.' },
      ],
      voicePromptEn: 'Although two questions were tricky, the manager was patient, so it went smoothly.',
      voicePromptVi: 'Mặc dù có hai câu hơi khó, anh quản lý rất kiên nhẫn, nên mọi thứ diễn ra suôn sẻ.',
      nextDayTeaser: { vi: 'Ngày 3: Nghe review sản phẩm & quán ăn có khen có chê!', en: 'Day 3: Balanced reviews with however & although!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe kỹ lý do và kết quả buổi phỏng vấn của Mai.', en: 'Listen for the reasons and outcome of Mai’s interview.' },
        items: [
          {
            id: 'w82d2-q1',
            question: { vi: 'Tại sao lúc đầu Mai thấy hồi hộp?', en: 'Why was Mai nervous at first?' },
            options: ['Vì đến muộn', 'Vì đây là lần đầu phỏng vấn bằng tiếng Anh', 'Vì trời mưa to'],
            correctIndex: 1,
            explanation: { vi: 'Mai nói: "because it was my first English interview."', en: 'It was her first English interview.' },
          },
          {
            id: 'w82d2-q2',
            question: { vi: 'Kết quả buổi phỏng vấn thế nào?', en: 'How did the interview turn out?' },
            options: ['Diễn ra suôn sẻ', 'Phải hủy giữa chừng', 'Không trả lời được câu nào'],
            correctIndex: 0,
            explanation: { vi: 'Mai nói: "the manager was super patient, so it went smoothly."', en: 'It went smoothly.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'w82-balanced-reviews-listening',
      title: { vi: 'Nghe sâu: Đánh giá hai chiều (khen nhưng vẫn góp ý)', en: 'Deep Listening: Balanced Opinions' },
      subtitle: { vi: 'The food was great; however, the service was slow', en: 'Give balanced feedback politely' },
      goal: {
        vi: 'Nghe hiểu nhận xét hai chiều (ưu điểm và nhược điểm) khi đánh giá quán ăn, phim ảnh hoặc khách sạn.',
        en: 'Understand balanced pros-and-cons reviews of restaurants, movies, or hotels.',
      },
      intro: {
        vi: 'Người bản xứ rất thích dùng although và however để nhận xét cân bằng: khen điểm tốt trước rồi mới nêu điểm cần cải thiện.',
        en: 'Native speakers use although and however to give balanced feedback: praise first, then mention one downside.',
      },
      vocab: [
        { en: 'reasonable', ipa: '/ˈriː.zən.ə.bəl/', vi: 'hợp lý (giá cả)', example: 'The prices were very reasonable.' },
        { en: 'noisy', ipa: '/ˈnɔɪ.zi/', vi: 'ồn ào', example: 'However, the dining room was quite noisy.' },
      ],
      patterns: [
        {
          en: '[The hotel was clean and cheap]. However, [it was far from the beach].',
          vi: '[Khách sạn sạch và rẻ]. Tuy nhiên, [nó hơi xa bãi biển].',
        },
      ],
      pronunciation: [
        {
          sound: 'reasonable /ˈriː.zən.ə.bəl/',
          tip: {
            vi: 'Reasonable nhấn âm 1 RÍ-zờ-nơ-bồ (3–4 âm tiết gọn nhẹ).',
            en: 'Stress REA in REA-son-a-ble.',
          },
          example: 'reasonable price · however',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'How was that new Italian restaurant downtown?' },
        { speaker: 'B', text: 'The pasta was delicious and the prices were reasonable.' },
        { speaker: 'A', text: 'So would you go back there?' },
        { speaker: 'B', text: 'Maybe for lunch. Although the food was great, it was super noisy at night, so we could barely talk.' },
      ],
      missionSteps: [
        { vi: 'Nghe nhận xét và trả lời câu hỏi kiểm tra.', en: 'Listen and complete the quiz.' },
      ],
      voicePromptEn: 'Although the food was great, the restaurant was noisy, so we could barely talk.',
      voicePromptVi: 'Mặc dù đồ ăn ngon, quán hơi ồn nên chúng mình khó nói chuyện.',
      nextDayTeaser: { vi: 'Ngày 4: Tránh lỗi sai kinh điển "Although… but…"', en: 'Day 4: Avoiding the classic "Although… but…" mistake!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn nhận xét đúng về nhà hàng Ý mới mở.', en: 'Select the accurate review of the new Italian restaurant.' },
        items: [
          {
            id: 'w82d3-q1',
            question: { vi: 'Điểm trừ của nhà hàng vào buổi tối là gì?', en: 'What was the downside at night?' },
            options: ['Giá quá đắt', 'Đồ ăn nguội', 'Quá ồn nên khó nói chuyện'],
            correctIndex: 2,
            explanation: { vi: 'Người B nói: "it was super noisy at night, so we could barely talk."', en: 'It was super noisy at night.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'w82-no-although-but-listening',
      title: { vi: 'Sửa lỗi kinh điển: Không dùng "Although… but…"', en: 'Common Fix: Never Pair "Although" with "But"' },
      subtitle: { vi: 'Although X, Y (không thêm but) · X because Y (không thêm so)', en: 'Keep one connector per pair of clauses' },
      goal: {
        vi: 'Nhận ra và sửa ngay lỗi ghép thừa từ nối ("Although… but…" và "Because… so…") khi nói tiếng Anh.',
        en: 'Avoid doubling connectors ("Although… but…" and "Because… so…") in speech.',
      },
      intro: {
        vi: 'Tiếng Việt hay nói "Tuy… nhưng…" và "Vì… nên…", nhưng trong tiếng Anh chỉ được chọn MỘT từ nối thôi nhé!',
        en: 'In Vietnamese we say "Tuy… nhưng…" and "Vì… nên…", but in English you must pick ONLY ONE connector!',
      },
      vocab: [
        { en: 'exhausted', ipa: '/ɪɡˈzɑː.stɪd/', vi: 'kiệt sức', example: 'Although I was exhausted, I finished my workout.' },
        { en: 'deadline', ipa: '/ˈded.laɪn/', vi: 'hạn chót', example: 'Because the deadline was today, we worked fast.' },
      ],
      patterns: [
        {
          en: 'Although [it was late], [I kept studying]. (NO "but"!)',
          vi: 'Mặc dù [đã muộn], [mình vẫn học tiếp]. (Không thêm "but"!)',
        },
        {
          en: 'Because [it rained], [we stayed in]. (NO "so"!)',
          vi: 'Vì [trời mưa], [chúng mình ở nhà]. (Không thêm "so"!)',
        },
      ],
      pronunciation: [
        {
          sound: 'exhausted /ɪɡˈzɑː.stɪd/',
          tip: {
            vi: 'Chữ h trong exhausted câm, đọc là ig-ZÓ-stịt.',
            en: 'The h in exhausted is silent: /ɪɡˈzɑː.stɪd/.',
          },
          example: 'Although I was exhausted · deadline',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Did you finish the slides last night?' },
        { speaker: 'B', text: 'Yes! Although I was exhausted, I finished them around 11 p.m.' },
        { speaker: 'A', text: 'Why did you stay up so late?' },
        { speaker: 'B', text: 'Because our client moved the deadline to this morning, I had to double-check everything.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời câu hỏi kiểm tra.', en: 'Listen and answer the quiz.' },
      ],
      voicePromptEn: 'Although I was exhausted, I finished the slides because the deadline was this morning.',
      voicePromptVi: 'Mặc dù kiệt sức, mình vẫn làm xong slide vì hạn chót là sáng nay.',
      nextDayTeaser: { vi: 'Ngày 5: Kể 1 câu chuyện ngắn dùng đủ 4 từ nối!', en: 'Day 5: Storytelling with all 4 linking words!' },
      listeningQuiz: {
        instruction: { vi: 'Kiểm tra lý do người B thức khuya làm slide.', en: 'Check why Speaker B stayed up late.' },
        items: [
          {
            id: 'w82d4-q1',
            question: { vi: 'Tại sao người B phải thức đến 11 giờ đêm?', en: 'Why did Speaker B stay up until 11 p.m.?' },
            options: ['Vì khách hàng dời hạn chót lên sáng nay', 'Vì mất mạng cả buổi chiều', 'Vì ngủ quên lúc tối'],
            correctIndex: 0,
            explanation: { vi: 'Người B nói: "Because our client moved the deadline to this morning..."', en: 'The client moved the deadline to this morning.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'w82-connected-story-speaking',
      title: { vi: 'Nói liền mạch: Kể chuyện 4 câu có đủ từ nối', en: 'Connected Speech: A 4-Sentence Linked Story' },
      subtitle: { vi: 'because → although → however → so', en: 'Weave a smooth mini-story with 4 connectors' },
      goal: {
        vi: 'Kể được một tình huống thật trong tuần qua dài 4 câu, nối ý mượt mà bằng 4 từ nối.',
        en: 'Tell a 4-sentence story about your week using all 4 linking words smoothly.',
      },
      intro: {
        vi: 'Hãy xem khi ghép đủ 4 từ nối, bài nói tiếng Anh của bạn nghe trôi chảy và logic hơn hẳn thế nào nhé!',
        en: 'See how smooth and logical a 4-sentence story sounds when every idea is cleanly linked!',
      },
      vocab: [
        { en: 'worth it', ipa: '/wɝːθ ɪt/', vi: 'đáng công / xứng đáng', example: 'It was tiring, but totally worth it.' },
      ],
      patterns: [
        {
          en: 'I [did X] because […]. Although […], […]. However, […], so […].',
          vi: 'Mình [làm X] vì […]. Mặc dù […], […]. Tuy nhiên, […], nên […].',
        },
      ],
      pronunciation: [
        {
          sound: 'worth it /wɝːθ ɪt/',
          tip: {
            vi: 'Thè nhẹ đầu lưỡi ở âm /θ/ của worth rồi nối sang it: uơ-thịt.',
            en: 'Link /θ/ in worth smoothly into it.',
          },
          example: 'totally worth it · however',
        },
      ],
      audioLines: [
        'Last Saturday, I woke up at 5 a.m. because I wanted to catch the sunrise at the beach.',
        'Although it was super windy, the sky turned bright orange.',
        'However, my phone battery died right away, so I could not take many photos.',
        'Still, the view was amazing and totally worth it!',
      ],
      missionSteps: [
        { vi: 'Thu âm câu chuyện 3–4 câu về một kỷ niệm nhỏ tuần qua của bạn.', en: 'Record a 3–4 sentence story from your past week.' },
      ],
      voicePromptEn: 'I woke up early because I wanted to exercise. Although it was cold, I ran for 30 minutes, so I felt great.',
      voicePromptVi: 'Mình dậy sớm vì muốn tập thể dục. Mặc dù trời lạnh, mình chạy 30 phút nên thấy rất sảng khoái.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill nối 2 ý trong 5 giây!', en: 'Day 6: 5-second Idea-Linking Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'w82-speed-drill',
      title: { vi: 'Phản xạ nhanh: Nối hai ý trái ngược hoặc nhân quả', en: 'Speed Drill: Linking Ideas Fast' },
      subtitle: { vi: 'Ghép because, so, although, however trong 5 giây', en: '5-second clause linking drills' },
      goal: {
        vi: 'Bật ngay từ nối chính xác mà không lặp thừa "although… but…".',
        en: 'Choose the right connector rapidly without doubling "although… but…".',
      },
      intro: {
        vi: 'Ghép 2 vế câu gợi ý thành 1 câu hoàn chỉnh thật nhanh nhé!',
        en: 'Combine the two prompt ideas into one smooth sentence fast!',
      },
      vocab: [
        { en: 'crowded', ipa: '/ˈkraʊ.dɪd/', vi: 'đông đúc', example: 'Although the mall was crowded, we found a table.' },
      ],
      patterns: [
        {
          template: 'because (reason) · so (result) · although / however (contrast)',
          en: 'Although the café was crowded, we stayed because the coffee was great.',
          vi: 'Dù quán cà phê khá đông, bọn mình vẫn ở lại vì cà phê rất ngon.',
          note: {
            vi: 'Nối nhân quả & tương phản: because (nguyên nhân) · so (kết quả) · although / however (tương phản — không dùng chung với "but").',
            en: 'Connect cause (because), result (so), and contrast (although / however) without doubling "but".',
          },
        },
      ],
      pronunciation: [
        {
          sound: 'crowded /ˈkraʊ.dɪd/',
          tip: {
            vi: 'Crowded nhấn âm 1 KRAO-địt.',
            en: 'Stress CROW in CROW-ded.',
          },
          example: 'crowded · however',
        },
      ],
      audioLines: [
        'Although the café was crowded, it was quiet enough to study.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành cả 4 tình huống Speed Drill.', en: 'Finish all 4 Speed Drill prompts.' },
      ],
      voicePromptEn: 'I stayed home because I was tired. Although it rained, we still had fun.',
      voicePromptVi: 'Mình ở nhà vì mệt. Mặc dù trời mưa, chúng mình vẫn rất vui.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai nhận xét chuyến đi & bộ phim!', en: 'Day 7: Balanced Review Role-Play!' },
      speedDrill: [
        { id: 'w82-sd1', promptEn: 'Link with "because": I took a taxi / I was late.', promptVi: 'Nối bằng "because": Tôi đi taxi / Tôi bị muộn.', sampleAnswerEn: 'I took a taxi because I was late.', sampleAnswerVi: 'Mình đi taxi vì mình bị muộn.', targetSeconds: 4 },
        { id: 'w82-sd2', promptEn: 'Link with "so": It was raining / We stayed indoors.', promptVi: 'Nối bằng "so": Trời đang mưa / Chúng tôi ở trong nhà.', sampleAnswerEn: 'It was raining, so we stayed indoors.', sampleAnswerVi: 'Trời đang mưa nên chúng tôi ở trong nhà.', targetSeconds: 4 },
        { id: 'w82-sd3', promptEn: 'Link with "although" (no "but"): The movie was long / It was exciting.', promptVi: 'Nối bằng "although" (không dùng "but"): Phim dài / Phim rất hay.', sampleAnswerEn: 'Although the movie was long, it was exciting.', sampleAnswerVi: 'Mặc dù bộ phim dài nhưng rất hay.', targetSeconds: 5 },
        { id: 'w82-sd4', promptEn: 'Link with "however": The hotel was small / It was very clean.', promptVi: 'Nối bằng "however": Khách sạn nhỏ / Rất sạch sẽ.', sampleAnswerEn: 'The hotel was small. However, it was very clean.', sampleAnswerVi: 'Khách sạn nhỏ. Tuy nhiên, nó rất sạch sẽ.', targetSeconds: 5 },
      ],
    },
    {
      dayNumber: 7,
      slug: 'w82-roleplay',
      title: { vi: 'Nhập vai: Review chuyến đi cuối tuần hai chiều', en: 'Role-Play: Reviewing a Weekend Trip' },
      subtitle: { vi: 'Hội thoại 4 lượt nối ý mượt mà với although, however, because, so', en: '4-turn trip review using all 4 linking words' },
      goal: {
        vi: 'Kể lại trải nghiệm chuyến đi có nguyên nhân, kết quả và nhận xét hai chiều tự nhiên.',
        en: 'Review a trip smoothly with reasons, results, and balanced contrast.',
      },
      intro: {
        vi: 'Bạn vừa đi du lịch cuối tuần về và đang kể lại cho đồng nghiệp Emma nghe!',
        en: 'You just got back from a weekend getaway and are telling your colleague Emma all about it!',
      },
      vocab: [
        { en: 'overall', ipa: '/ˌoʊ.vɚˈɑːl/', vi: 'nhìn chung / tổng thể', example: 'Overall, we had a fantastic weekend.' },
      ],
      patterns: [
        {
          en: 'Although […], […]. However, […], so overall […].',
          vi: 'Mặc dù […], […]. Tuy nhiên, […], nên nhìn chung […].',
        },
      ],
      pronunciation: [
        {
          sound: 'overall /ˌoʊ.vɚˈɑːl/',
          tip: {
            vi: 'Nhấn âm cuối ÓL: âu-vơ-RÓL.',
            en: 'Stress ALL in o-ver-ALL.',
          },
          example: 'overall · however',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Welcome back! How was your weekend trip to Da Lat?' },
        { speaker: 'B', text: 'It was great! We took the night bus because flights were expensive.' },
        { speaker: 'A', text: 'Did it rain while you were there?' },
        { speaker: 'B', text: 'Yes, although it rained on Saturday, the cafes were cozy, so overall we loved it!' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành đóng vai với Emma và tự đánh giá.', en: 'Finish the role-play with Emma and self-rate.' },
      ],
      voicePromptEn: 'Although it rained a little, the food was amazing, so overall we had a great trip.',
      voicePromptVi: 'Mặc dù trời có mưa một chút nhưng đồ ăn rất ngon, nên nhìn chung chuyến đi rất tuyệt.',
      nextDayTeaser: { vi: 'Tuần 83: Tin tức ngắn & Chuyện địa phương!', en: 'Week 83: Short News & Local Events!' },
      rolePlay: {
        scenario: { vi: 'Kể lại chuyến đi cuối tuần cho đồng nghiệp Emma với nhận xét hai chiều.', en: 'Reviewing your weekend trip with colleague Emma.' },
        partnerName: 'Emma',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Hey! How was your weekend trip? Did everything go well?', vi: 'Chào bạn! Chuyến đi cuối tuần thế nào? Mọi thứ ổn chứ?' },
          { speaker: 'learner', en: 'Yes! We left early on Saturday because we wanted to avoid traffic.', vi: 'Ổn lắm! Tụi mình xuất phát sớm thứ Bảy vì muốn tránh kẹt xe.' },
          { speaker: 'partner', en: 'Smart move! How was the hotel you booked?', vi: 'Thông minh đấy! Khách sạn bạn đặt thế nào?' },
          { speaker: 'learner', en: 'Although the room was a bit small, the view was amazing. However, it rained on Sunday, so we spent the afternoon at a cozy café!', vi: 'Mặc dù phòng hơi nhỏ, view lại cực đẹp. Tuy nhiên Chủ Nhật trời mưa, nên tụi mình ngồi cả chiều ở một quán cà phê ấm cúng!' },
        ],
      },
      rubricCriteria: [
        { id: 'w82-c1', label: { vi: 'Dùng đúng although / however mà không ghép thừa but', en: 'Used although / however without adding but' }, description: { vi: 'Tự đánh giá mức độ trôi chảy khi thực hành.', en: 'Self-assess your fluency during practice.' }, maxPoints: 5 },
        { id: 'w82-c2', label: { vi: 'Nối nguyên nhân – kết quả mượt mà bằng because & so', en: 'Linked cause & effect smoothly with because & so' }, description: { vi: 'Tự đánh giá mức độ trôi chảy khi thực hành.', en: 'Self-assess your fluency during practice.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_83 = buildWeekLessons({
  weekNumber: 83,
  level: 'Level A1→A2',
  weekTitleVi: 'Tin tức ngắn & Chuyện địa phương',
  weekTitleEn: 'Short News & Local Events',
  days: [
    {
      dayNumber: 1,
      slug: 'w83-local-news-vocab',
      title: { vi: 'Nghe & Kể tin tức ngắn hằng ngày', en: 'Understanding & Sharing Short News' },
      subtitle: { vi: 'headline, local event, community, announce, take place', en: 'Discuss local news and neighborhood events' },
      goal: {
        vi: 'Nắm từ vựng cốt lõi để đọc lướt tiêu đề và kể lại 1 tin tức địa phương đơn giản.',
        en: 'Understand headlines and summarize a simple local news item.',
      },
      intro: {
        vi: 'Đạt chuẩn A2 nghĩa là bạn có thể nghe hiểu bản tin ngắn về thời tiết, giao thông, lễ hội địa phương và kể lại cho bạn bè!',
        en: 'At A2, you can follow short news about traffic, weather, and community events—and share them with friends!',
      },
      vocab: [
        { en: 'local event', ipa: '/ˈloʊ.kəl ɪˈvent/', vi: 'sự kiện địa phương', example: 'There is a local food event this Sunday.' },
        { en: 'announce', ipa: '/əˈnaʊns/', vi: 'thông báo / công bố', example: 'The city announced a new bus route.' },
        { en: 'take place', ipa: '/teɪk pleɪs/', vi: 'diễn ra', example: 'The festival will take place in the central park.' },
        { en: 'community', ipa: '/kəˈmjuː.nə.ti/', vi: 'cộng đồng', example: 'Our community is organizing a clean-up day.' },
      ],
      patterns: [
        {
          en: 'Did you hear? [A street food festival] is taking place [at the park this weekend].',
          vi: 'Bạn nghe tin chưa? [Lễ hội ẩm thực đường phố] sẽ diễn ra [tại công viên cuối tuần này].',
        },
      ],
      pronunciation: [
        {
          sound: 'announce /əˈnaʊns/ · community /kəˈmjuː.nə.ti/',
          tip: {
            vi: 'Announce nhấn âm 2 NAUN-sờ (ơ-NAON-sờ). Community nhấn âm 2 MIU (cờ-MIU-nờ-ti).',
            en: 'Stress NOUNCE in an-NOUNCE and MU in com-MU-ni-ty.',
          },
          example: 'announce · community · take place',
        },
      ],
      audioLines: [
        'Good morning! Here are today’s local headlines.',
        'The city announced that a new night market will open near the river next month.',
        'Also, a free outdoor music festival is taking place in Central Park this Saturday.',
        'Over 500 community members have already signed up to join.',
      ],
      missionSteps: [
        { vi: 'Nghe bản tin ngắn và chú ý câu hỏi Ai – Cái gì – Ở đâu – Khi nào.', en: 'Listen to the news brief for Who, What, Where, and When.' },
        { vi: 'Thu âm 2 câu kể về một sự kiện sắp diễn ra ở thành phố bạn.', en: 'Record 2 sentences about an upcoming event in your city.' },
      ],
      voicePromptEn: 'Did you hear? A local music festival is taking place in the park this Saturday.',
      voicePromptVi: 'Bạn nghe tin chưa? Một lễ hội âm nhạc địa phương sẽ diễn ra ở công viên thứ Bảy này.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe bản tin giao thông & thời tiết buổi sáng!', en: 'Day 2: Morning traffic & weather radio report!' },
    },
    {
      dayNumber: 2,
      slug: 'w83-traffic-weather-news-listening',
      title: { vi: 'Nghe sâu: Bản tin giao thông & thời tiết địa phương', en: 'Deep Listening: Local Traffic & Weather Report' },
      subtitle: { vi: 'road closure, heavy rain, detour, delay', en: 'Catch key alerts from short radio bulletins' },
      goal: {
        vi: 'Nghe bắt được tuyến đường bị đóng, thời gian kẹt xe và cảnh báo thời tiết trong bản tin ngắn.',
        en: 'Catch road closures, delays, and weather alerts in a short radio bulletin.',
      },
      intro: {
        vi: 'Nghe bản tin radio buổi sáng để biết đường nào đang sửa và chiều nay trời có mưa không nhé!',
        en: 'Listen to the morning radio update to find out which road is closed and what the weather holds!',
      },
      vocab: [
        { en: 'road closure', ipa: '/roʊd ˈkloʊ.ʒɚ/', vi: 'đóng đường / cấm đường', example: 'Expect a road closure on Main Street.' },
        { en: 'heavy rain', ipa: '/ˈhev.i reɪn/', vi: 'mưa lớn', example: 'Heavy rain is expected after 4 p.m.' },
        { en: 'delay', ipa: '/dɪˈleɪ/', vi: 'sự chậm trễ / hoãn', example: 'Bus routes may face a 15-minute delay.' },
      ],
      patterns: [
        {
          en: 'Drivers should avoid [Main Street] due to [road repairs until 3 p.m.].',
          vi: 'Người lái xe nên tránh [đường Main] do [sửa đường đến 3 giờ chiều].',
        },
      ],
      pronunciation: [
        {
          sound: 'closure /ˈkloʊ.ʒɚ/ · delay /dɪˈleɪ/',
          tip: {
            vi: 'Closure có âm /ʒ/ mềm ở giữa: KLÔU-giờr. Delay nhấn âm 2 LÂY.',
            en: 'Use the soft /ʒ/ in clo-sure; stress LAY in de-LAY.',
          },
          example: 'road closure · 15-minute delay',
        },
      ],
      audioLines: [
        'Here is your 8 a.m. city update.',
        'First, Main Street near the river bridge is closed until 2 p.m. for repairs, so buses may have a 15-minute delay.',
        'Drivers should use Oak Avenue instead.',
        'For the weather, expect sunny skies this morning, followed by heavy rain around 5 p.m.',
      ],
      missionSteps: [
        { vi: 'Nghe bản tin và trả lời 2 câu hỏi kiểm tra.', en: 'Listen to the bulletin and answer the 2 quiz questions.' },
      ],
      voicePromptEn: 'Main Street is closed until 2 p.m. for repairs, and heavy rain will start around 5 p.m.',
      voicePromptVi: 'Đường Main đóng đến 2 giờ chiều để sửa chữa, và mưa lớn sẽ bắt đầu khoảng 5 giờ chiều.',
      nextDayTeaser: { vi: 'Ngày 3: Nghe tin cộng đồng & hoạt động tình nguyện!', en: 'Day 3: Community & volunteer event news!' },
      listeningQuiz: {
        instruction: { vi: 'Bắt đúng thông tin giao thông và thời tiết trong bản tin.', en: 'Catch the exact traffic and weather details.' },
        items: [
          {
            id: 'w83d2-q1',
            question: { vi: 'Đường Main đóng đến mấy giờ?', en: 'Until what time is Main Street closed?' },
            options: ['12 giờ trưa', '2 giờ chiều', '5 giờ chiều'],
            correctIndex: 1,
            explanation: { vi: 'Bản tin nói: "Main Street near the river bridge is closed until 2 p.m. for repairs."', en: 'Closed until 2 p.m.' },
          },
          {
            id: 'w83d2-q2',
            question: { vi: 'Khi nào dự báo có mưa lớn?', en: 'When is heavy rain expected?' },
            options: ['Buổi sáng', 'Khoảng 2 giờ chiều', 'Khoảng 5 giờ chiều'],
            correctIndex: 2,
            explanation: { vi: 'Bản tin nói: "followed by heavy rain around 5 p.m."', en: 'Around 5 p.m.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'w83-community-event-listening',
      title: { vi: 'Nghe sâu: Tin sự kiện cộng đồng & lễ hội cuối tuần', en: 'Deep Listening: Community Event & Festival News' },
      subtitle: { vi: 'free entry, live music, volunteer, donate', en: 'Understand event details: time, place & cost' },
      goal: {
        vi: 'Nghe hiểu thông tin chi tiết của một sự kiện địa phương (thời gian, vé vào cửa, hoạt động).',
        en: 'Catch key details of a local event (time, admission, activities).',
      },
      intro: {
        vi: 'Nghe hai người hàng xóm bàn về hội chợ sách và đồ cũ cuối tuần ở khu phố nhé!',
        en: 'Listen to two neighbors talking about a weekend book fair and community swap!',
      },
      vocab: [
        { en: 'free entry', ipa: '/friː ˈen.tri/', vi: 'vào cửa miễn phí', example: 'The outdoor concert has free entry.' },
        { en: 'donate', ipa: '/ˈdoʊ.neɪt/', vi: 'quyên góp / tặng', example: 'You can donate old books to the library.' },
      ],
      patterns: [
        {
          en: 'It starts at [9 a.m.], entry is [free], and you can [donate old books].',
          vi: 'Sự kiện bắt đầu lúc [9 giờ sáng], vào cửa [miễn phí], và bạn có thể [quyên góp sách cũ].',
        },
      ],
      pronunciation: [
        {
          sound: 'donate /ˈdoʊ.neɪt/',
          tip: {
            vi: 'Donate nhấn âm 1 ĐÔU-nây-tờ (giọng Mỹ phổ biến).',
            en: 'In US English, stress DO in DO-nate.',
          },
          example: 'free entry · donate books',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Did you see the poster for the Neighborhood Green Day this Sunday?' },
        { speaker: 'B', text: 'Not yet! Where is it taking place?' },
        { speaker: 'A', text: 'At Riverside Square from 8 a.m. to noon. Entry is free, and there’s live acoustic music.' },
        { speaker: 'B', text: 'Nice! Can we bring old clothes or books to donate?' },
        { speaker: 'A', text: 'Yes, they have a donation booth right next to the entrance.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời câu hỏi kiểm tra.', en: 'Listen and complete the quiz.' },
      ],
      voicePromptEn: 'The Green Day takes place at Riverside Square on Sunday. Entry is free, and you can donate books.',
      voicePromptVi: 'Ngày hội Xanh diễn ra ở Quảng trường Bờ Sông vào Chủ Nhật. Vào cửa miễn phí và bạn có thể quyên góp sách.',
      nextDayTeaser: { vi: 'Ngày 4: Nghe tin công nghệ & đời sống ngắn!', en: 'Day 4: Short lifestyle & city news!' },
      listeningQuiz: {
        instruction: { vi: 'Kiểm tra thông tin về sự kiện Neighborhood Green Day.', en: 'Check the Neighborhood Green Day details.' },
        items: [
          {
            id: 'w83d3-q1',
            question: { vi: 'Sự kiện diễn ra ở đâu và mấy giờ?', en: 'Where and when does the event take place?' },
            options: ['Tại công viên trung tâm, cả ngày thứ Bảy', 'Tại Riverside Square, 8 giờ sáng đến trưa Chủ Nhật', 'Tại thư viện thành phố, 2 giờ chiều Chủ Nhật'],
            correctIndex: 1,
            explanation: { vi: 'Người A nói: "At Riverside Square from 8 a.m. to noon" vào Chủ Nhật.', en: 'Riverside Square on Sunday from 8 a.m. to noon.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'w83-city-news-update-listening',
      title: { vi: 'Nghe sâu: Tin mới trong thành phố (tuyến xe & công viên mới)', en: 'Deep Listening: New City Updates' },
      subtitle: { vi: 'recently opened, convenient, save time', en: 'Follow positive local news and react naturally' },
      goal: {
        vi: 'Nghe hiểu bản tin ngắn về một thay đổi mới trong thành phố và nêu cảm nghĩ của người nghe.',
        en: 'Understand short news about city improvements and speakers’ reactions.',
      },
      intro: {
        vi: 'Nghe hai đồng nghiệp nói về tuyến xe buýt điện mới mở trong thành phố nhé!',
        en: 'Listen to two colleagues discussing a new electric bus line in town!',
      },
      vocab: [
        { en: 'convenient', ipa: '/kənˈviːn.jənt/', vi: 'tiện lợi', example: 'The new metro station is very convenient.' },
        { en: 'eco-friendly', ipa: '/ˌiː.koʊˈfrend.li/', vi: 'thân thiện môi trường', example: 'Electric buses are quiet and eco-friendly.' },
      ],
      patterns: [
        {
          en: 'Have you heard about [the new electric bus]? It’s really [convenient]!',
          vi: 'Bạn đã nghe về [tuyến xe buýt điện mới] chưa? Nó thực sự rất [tiện lợi]!',
        },
      ],
      pronunciation: [
        {
          sound: 'convenient /kənˈviːn.jənt/',
          tip: {
            vi: 'Convenient nhấn âm 2 VI: cờn-VÍN-nhờnt (3 âm tiết).',
            en: 'Stress VEN in con-VEN-ient (3 syllables).',
          },
          example: 'convenient · eco-friendly',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Have you read the news? The city just opened a new electric bus line to the airport!' },
        { speaker: 'B', text: 'Really? That sounds super convenient. How often does it run?' },
        { speaker: 'A', text: 'Every 20 minutes, and tickets are only two dollars.' },
        { speaker: 'B', text: 'Awesome! It’s cheap, fast, and eco-friendly—I’ll definitely try it next trip.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời câu hỏi kiểm tra.', en: 'Listen and complete the quiz.' },
      ],
      voicePromptEn: 'The city just opened a new electric bus line to the airport. It runs every 20 minutes.',
      voicePromptVi: 'Thành phố vừa mở tuyến xe buýt điện mới ra sân bay. Xe chạy mỗi 20 phút một chuyến.',
      nextDayTeaser: { vi: 'Ngày 5: Tóm tắt 1 bản tin ngắn bằng lời của bạn!', en: 'Day 5: Summarizing a short news item!' },
      listeningQuiz: {
        instruction: { vi: 'Kiểm tra thông tin về tuyến xe buýt mới.', en: 'Check the details of the new bus line.' },
        items: [
          {
            id: 'w83d4-q1',
            question: { vi: 'Tuyến xe buýt điện mới chạy bao lâu một chuyến?', en: 'How often does the new electric bus run?' },
            options: ['Mỗi 10 phút', 'Mỗi 20 phút', 'Mỗi 30 phút'],
            correctIndex: 1,
            explanation: { vi: 'Người A nói: "Every 20 minutes, and tickets are only two dollars."', en: 'Every 20 minutes.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'w83-retell-news-speaking',
      title: { vi: 'Nói liền mạch: Kể lại một tin ngắn cho bạn bè', en: 'Connected Speech: Retelling a Short News Story' },
      subtitle: { vi: 'What happened → When/Where → Why it matters', en: 'Summarize local news in 3–4 clear sentences' },
      goal: {
        vi: 'Tóm tắt lại được 1 tin tức hoặc sự kiện địa phương theo cấu trúc: Chuyện gì – Ở đâu/Khi nào – Cảm nghĩ.',
        en: 'Retell a local news story covering What, Where/When, and Why it matters.',
      },
      intro: {
        vi: 'Kể lại tin tức không cần đọc thuộc bài báo—chỉ cần 3 câu ngắn gọn: chuyện gì xảy ra, khi nào/ở đâu, và bạn thấy thế nào!',
        en: 'Retelling news doesn’t require memorizing articles—just 3 crisp sentences: What happened, Where/When, and your reaction!',
      },
      vocab: [
        { en: 'according to', ipa: '/əˈkɔːr.dɪŋ tuː/', vi: 'theo như (tin tức)', example: 'According to the news, it will be sunny all week.' },
      ],
      patterns: [
        {
          en: 'According to the local news, […]. It’s taking place […], and I think […].',
          vi: 'Theo tin địa phương, […]. Nó sẽ diễn ra […], và mình nghĩ […].',
        },
      ],
      pronunciation: [
        {
          sound: 'according to /əˈkɔːr.dɪŋ tə/',
          tip: {
            vi: 'According nhấn âm 2 KÓR (ơ-KÓR-đing).',
            en: 'Stress COR in ac-CORD-ing.',
          },
          example: 'According to the news · take place',
        },
      ],
      audioLines: [
        'According to the local news, our city is hosting a night food market this weekend.',
        'It will take place along the riverfront from 5 p.m. to 10 p.m.',
        'Entry is free, and there will be over 40 local stalls.',
        'I think it’s a great way for neighbors to meet and support small shops!',
      ],
      missionSteps: [
        { vi: 'Thu âm bản tin tóm tắt 3–4 câu về một sự kiện hoặc tin mới ở nơi bạn sống.', en: 'Record a 3–4 sentence summary of a local event or news item.' },
      ],
      voicePromptEn: 'According to the local news, a new park is opening this Saturday. I think it will be great for families.',
      voicePromptVi: 'Theo tin địa phương, một công viên mới sẽ mở cửa thứ Bảy này. Mình nghĩ nó rất tuyệt cho các gia đình.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ kể tin & hỏi thông tin sự kiện!', en: 'Day 6: News & Events Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'w83-speed-drill',
      title: { vi: 'Phản xạ nhanh: Hỏi & Kể chuyện thời sự địa phương', en: 'Speed Drill: Local News & Events' },
      subtitle: { vi: 'Phản xạ trong 5 giây về địa điểm, thời gian, giá vé', en: '5-second event & news responses' },
      goal: {
        vi: 'Phản xạ nhanh khi hỏi hoặc báo tin về sự kiện, giao thông và thời tiết.',
        en: 'Respond rapidly when sharing or asking about events, traffic, and weather.',
      },
      intro: {
        vi: '4 tình huống hỏi-đáp nhanh về tin tức quanh khu bạn sống!',
        en: '4 rapid prompts about news and events around town!',
      },
      vocab: [
        { en: 'worth checking out', ipa: '/wɝːθ ˈtʃek.ɪŋ aʊt/', vi: 'đáng để ghé xem', example: "It's definitely worth checking out!" },
      ],
      patterns: [
        {
          en: "It's taking place at [place] on [day].",
          vi: 'Nó diễn ra tại [địa điểm] vào [ngày].',
        },
      ],
      pronunciation: [
        {
          sound: 'checking out /ˈtʃek.ɪŋ aʊt/',
          tip: {
            vi: 'Nối mượt checking‿out.',
            en: 'Link checking‿out smoothly.',
          },
          example: 'worth checking out · free entry',
        },
      ],
      audioLines: [
        'The art fair takes place on Sunday, and it is definitely worth checking out!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành cả 4 tình huống Speed Drill.', en: 'Finish all 4 Speed Drill prompts.' },
      ],
      voicePromptEn: "A street festival is taking place downtown this Sunday, and entry is free!",
      voicePromptVi: 'Một lễ hội đường phố sẽ diễn ra ở trung tâm Chủ Nhật này, và vào cửa miễn phí!',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai rủ bạn đi sự kiện địa phương!', en: 'Day 7: Local Event Role-Play!' },
      speedDrill: [
        { id: 'w83-sd1', promptEn: 'Share news: A book fair takes place at the park on Sunday.', promptVi: 'Báo tin: Hội sách diễn ra ở công viên vào Chủ Nhật.', sampleAnswerEn: 'A book fair is taking place at the park on Sunday.', sampleAnswerVi: 'Một hội sách sẽ diễn ra ở công viên vào Chủ Nhật.', targetSeconds: 5 },
        { id: 'w83-sd2', promptEn: 'Warn a friend: Main Street is closed for repairs.', promptVi: 'Nhắc bạn: Đường Main đang đóng để sửa chữa.', sampleAnswerEn: 'Main Street is closed for repairs, so take another road.', sampleAnswerVi: 'Đường Main đóng để sửa nên cậu đi đường khác nhé.', targetSeconds: 5 },
        { id: 'w83-sd3', promptEn: 'Tell a friend the event is free.', promptVi: 'Nói với bạn là sự kiện vào cửa miễn phí.', sampleAnswerEn: 'Entry is free, so we do not have to buy tickets.', sampleAnswerVi: 'Vào cửa miễn phí nên mình không cần mua vé đâu.', targetSeconds: 5 },
        { id: 'w83-sd4', promptEn: 'React positively to good local news.', promptVi: 'Phản hồi hào hứng trước tin vui địa phương.', sampleAnswerEn: "That sounds awesome! It's definitely worth checking out.", sampleAnswerVi: 'Nghe tuyệt quá! Chắc chắn đáng để đi xem đấy.', targetSeconds: 4 },
      ],
    },
    {
      dayNumber: 7,
      slug: 'w83-roleplay',
      title: { vi: 'Nhập vai: Chia sẻ tin mới & rủ bạn đi lễ hội cuối tuần', en: 'Role-Play: Sharing Local News & Inviting a Friend' },
      subtitle: { vi: 'Hội thoại 4 lượt kể tin tức, báo thời tiết và rủ đi cùng', en: '4-turn news-sharing & invitation dialogue' },
      goal: {
        vi: 'Kể lại 1 tin sự kiện địa phương rõ chi tiết (địa điểm, giờ giấc, giá vé) và rủ bạn tham gia.',
        en: 'Share local event details clearly and invite a friend to join.',
      },
      intro: {
        vi: 'Bạn vừa đọc tin về lễ hội ẩm thực cuối tuần và đang rủ người bạn David đi cùng!',
        en: 'You just saw news about a weekend food festival and are inviting your friend David!',
      },
      vocab: [
        { en: 'count me in', ipa: '/kaʊnt miː ɪn/', vi: 'cho mình tham gia với', example: 'Free live music? Count me in!' },
      ],
      patterns: [
        {
          en: 'Did you hear? [Event] is taking place [where/when]. Want to check it out?',
          vi: 'Bạn nghe tin chưa? [Sự kiện] diễn ra [ở đâu/khi nào]. Muốn đi xem thử không?',
        },
      ],
      pronunciation: [
        {
          sound: 'count me in',
          tip: {
            vi: 'Nối nhẹ me‿in, nhấn vào IN.',
            en: 'Link me‿in and stress IN.',
          },
          example: 'count me in · taking place',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hey David! Did you hear about the night food market opening this Saturday?' },
        { speaker: 'B', text: 'No! Where is it taking place?' },
        { speaker: 'A', text: 'At Riverside Park from 5 to 10 p.m. Entry is free, and there is live music!' },
        { speaker: 'B', text: 'Awesome—count me in! Let’s check the weather forecast first though.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành hội thoại với David và tự chấm điểm.', en: 'Complete the role-play with David and self-rate.' },
      ],
      voicePromptEn: 'Did you hear? The night market is taking place at Riverside Park on Saturday, and entry is free!',
      voicePromptVi: 'Bạn nghe tin chưa? Chợ đêm diễn ra ở Công viên Bờ Sông thứ Bảy này, vào cửa miễn phí đấy!',
      nextDayTeaser: { vi: 'Tuần 84: Văn hóa & Phong tục giao tiếp!', en: 'Week 84: Culture, Customs & Etiquette!' },
      rolePlay: {
        scenario: { vi: 'Kể tin sự kiện địa phương và rủ David đi cùng vào cuối tuần.', en: 'Sharing local event news and inviting David.' },
        partnerName: 'David',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Hey! Any interesting news around town this weekend?', vi: 'Này! Cuối tuần này quanh thành phố có tin gì thú vị không?' },
          { speaker: 'learner', en: 'Yes! According to the local news, a street food and music festival is taking place at Central Park.', vi: 'Có đấy! Theo tin địa phương, một lễ hội ẩm thực và âm nhạc sẽ diễn ra ở Công viên Trung tâm.' },
          { speaker: 'partner', en: 'Cool! When does it start, and do we have to buy tickets?', vi: 'Hay quá! Mấy giờ bắt đầu và mình có phải mua vé không?' },
          { speaker: 'learner', en: "It runs from 4 p.m. to 9 p.m. on Saturday, and entry is free! Want to go together?", vi: 'Nó diễn ra từ 4 giờ chiều đến 9 giờ tối thứ Bảy, và vào cửa miễn phí! Cậu muốn đi cùng không?' },
        ],
      },
      rubricCriteria: [
        { id: 'w83-c1', label: { vi: 'Nêu đủ thông tin: sự kiện gì, ở đâu, khi nào', en: 'Included what, where & when clearly' }, description: { vi: 'Tự đánh giá mức độ trôi chảy khi thực hành.', en: 'Self-assess your fluency during practice.' }, maxPoints: 5 },
        { id: 'w83-c2', label: { vi: 'Dùng tự nhiên từ vựng bản tin (take place, entry is free…)', en: 'Used news vocabulary naturally' }, description: { vi: 'Tự đánh giá mức độ trôi chảy khi thực hành.', en: 'Self-assess your fluency during practice.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_84 = buildWeekLessons({
  weekNumber: 84,
  level: 'Level A1→A2',
  weekTitleVi: 'Văn hóa & Phong tục giao tiếp',
  weekTitleEn: 'Culture, Customs & Etiquette',
  days: [
    {
      dayNumber: 1,
      slug: 'w84-cultural-etiquette-intro',
      title: { vi: 'Phong tục & Cách ứng xử lịch sự khi giao lưu văn hóa', en: 'Cultural Customs & Polite Etiquette' },
      subtitle: { vi: 'custom, polite, rude, tip, take off shoes', en: 'Talk about dos and don’ts across cultures' },
      goal: {
        vi: 'Nói được các phong tục phổ biến và phép lịch sự (nên làm / không nên làm) khi đến thăm nhà hoặc đi du lịch.',
        en: 'Describe common customs and polite dos and don’ts when visiting homes or traveling.',
      },
      intro: {
        vi: 'Hiểu văn hóa giúp bạn giao tiếp tinh tế hơn rất nhiều! Tuần 84 dạy bạn cách hỏi thăm phong tục địa phương và giới thiệu nét văn hóa Việt Nam bằng tiếng Anh.',
        en: 'Cultural awareness makes you a much warmer communicator! Week 84 helps you ask about local customs and share Vietnamese traditions in English.',
      },
      vocab: [
        { en: 'custom', ipa: '/ˈkʌs.təm/', vi: 'phong tục / tập quán', example: 'It is a local custom to bring a small gift.' },
        { en: 'polite', ipa: '/pəˈlaɪt/', vi: 'lịch sự', example: "It's polite to say thank you to the host." },
        { en: 'rude', ipa: '/ruːd/', vi: 'thô lỗ / bất lịch sự', example: "It's rude to point at people." },
        { en: 'take off', ipa: '/teɪk ɑːf/', vi: 'cởi ra (giày, mũ)', example: 'In Vietnam, people take off their shoes indoors.' },
        { en: 'tip', ipa: '/tɪp/', vi: 'tiền boa / bo', example: 'Should I leave a tip at this restaurant?' },
      ],
      patterns: [
        {
          en: "In my country, it's polite to [greet elders first], and you should [take off your shoes] indoors.",
          vi: 'Ở nước mình, phép lịch sự là [chào người lớn tuổi trước], và bạn nên [cởi giày] khi vào nhà.',
        },
      ],
      pronunciation: [
        {
          sound: 'custom /ˈkʌs.təm/ · polite /pəˈlaɪt/',
          tip: {
            vi: 'Custom nhấn âm 1 KÁS-tờm. Polite nhấn âm 2 LAIT: pơ-LAIT.',
            en: 'Stress CUS in CUS-tom and LITE in po-LITE.',
          },
          example: 'local custom · polite · rude',
        },
      ],
      audioLines: [
        'Every country has its own customs and table manners.',
        'In Vietnam, it is polite to take off your shoes before entering someone’s home.',
        'When eating with elders, younger people usually wait for them to start first.',
        'If you visit a friend’s house, bringing some fruit is a nice gesture.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu giới thiệu phong tục Việt Nam.', en: 'Listen to the 4 lines about Vietnamese customs.' },
        { vi: 'Thu âm 2 câu giới thiệu 1 phong tục đẹp của Việt Nam bằng tiếng Anh.', en: 'Record 2 sentences sharing a Vietnamese custom in English.' },
      ],
      voicePromptEn: "In Vietnam, it's polite to take off your shoes indoors and greet older people first.",
      voicePromptVi: 'Ở Việt Nam, phép lịch sự là cởi giày khi vào nhà và chào người lớn tuổi trước.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe hỏi đáp về tiền boa (tipping) & văn hóa nhà hàng!', en: 'Day 2: Listening to dining & tipping etiquette!' },
    },
    {
      dayNumber: 2,
      slug: 'w84-tipping-dining-listening',
      title: { vi: 'Nghe sâu: Văn hóa ăn uống & tiền boa (Tipping)', en: 'Deep Listening: Dining & Tipping Customs' },
      subtitle: { vi: 'service charge, leave a tip, chopsticks', en: 'Understand dining etiquette in different countries' },
      goal: {
        vi: 'Nghe hiểu cách hỏi và giải thích về văn hóa boa tiền và phép lịch sự trên bàn ăn.',
        en: 'Understand questions and answers about tipping and table manners.',
      },
      intro: {
        vi: 'Đi ăn ở nước ngoài, có nơi boa 15–20%, có nơi lại không cần boa. Nghe cuộc trò chuyện sau để biết cách hỏi cho khéo nhé!',
        en: 'Tipping rules vary widely abroad. Listen to how to ask politely about tipping and dining etiquette!',
      },
      vocab: [
        { en: 'service charge', ipa: '/ˈsɝː.vɪs tʃɑːrdʒ/', vi: 'phí phục vụ', example: 'Check if a service charge is already included.' },
        { en: 'chopsticks', ipa: '/ˈtʃɑːp.stɪks/', vi: 'đũa', example: 'Don’t stick chopsticks upright in your rice bowl.' },
      ],
      patterns: [
        {
          en: 'Is it common to [leave a tip] here, or is [service included]?',
          vi: 'Ở đây có hay [để lại tiền boa] không, hay là [đã tính phí phục vụ] rồi?',
        },
      ],
      pronunciation: [
        {
          sound: 'chopsticks /ˈtʃɑːp.stɪks/',
          tip: {
            vi: 'Đọc rõ âm /tʃ/ đầu và /ks/ cuối: CHÓP-stik-sờ.',
            en: 'Keep crisp /tʃ/ at the start and /ks/ at the end of chopsticks.',
          },
          example: 'chopsticks · service charge',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hey, I’m visiting New York next month. How much should I tip at restaurants?' },
        { speaker: 'B', text: 'In the US, it’s normal to leave 15 to 20 percent if the service is good.' },
        { speaker: 'A', text: 'Oh, good to know! What about coffee shops?' },
        { speaker: 'B', text: 'At coffee shops, tipping a dollar is nice, but you don’t have to.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời câu hỏi kiểm tra.', en: 'Listen and complete the quiz.' },
      ],
      voicePromptEn: 'In the US, it is normal to tip 15 to 20 percent at restaurants, while at cafés it is optional.',
      voicePromptVi: 'Ở Mỹ, việc boa 15 đến 20% ở nhà hàng là bình thường, còn ở quán cà phê thì tùy ý.',
      nextDayTeaser: { vi: 'Ngày 3: Nghe phong tục khi được mời đến nhà chơi!', en: 'Day 3: Visiting someone’s home etiquette!' },
      listeningQuiz: {
        instruction: { vi: 'Kiểm tra thông tin về văn hóa tiền boa ở Mỹ.', en: 'Check the US tipping customs mentioned.' },
        items: [
          {
            id: 'w84d2-q1',
            question: { vi: 'Ở nhà hàng tại Mỹ, mức boa thông thường là bao nhiêu?', en: 'What is the normal restaurant tip in the US?' },
            options: ['5% – 10%', '15% – 20%', 'Không cần boa'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói: "it’s normal to leave 15 to 20 percent if the service is good."', en: '15 to 20 percent.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'w84-visiting-home-listening',
      title: { vi: 'Nghe sâu: Phép lịch sự khi đến thăm nhà bạn nước ngoài', en: 'Deep Listening: Visiting Someone’s Home' },
      subtitle: { vi: 'bring a gift, on time, host, slippers', en: 'Navigate home visits gracefully' },
      goal: {
        vi: 'Nghe hiểu những điều nên làm khi được mời ăn tối tại nhà bạn quốc tế.',
        en: 'Understand polite behavior when invited to dinner at a friend’s home.',
      },
      intro: {
        vi: 'Khi được đồng nghiệp nước ngoài mời qua nhà ăn tối, nên đến đúng giờ hay đến trễ chút? Mang quà gì? Cùng nghe nhé!',
        en: 'Invited to dinner at an international friend’s house? Should you arrive on time or bring something? Let’s listen!',
      },
      vocab: [
        { en: 'host', ipa: '/hoʊst/', vi: 'chủ nhà', example: 'Always thank the host before leaving.' },
        { en: 'gesture', ipa: '/ˈdʒes.tʃɚ/', vi: 'cử chỉ đẹp / thành ý', example: 'Bringing flowers is a thoughtful gesture.' },
      ],
      patterns: [
        {
          en: 'Should I [bring anything]? — Just [some dessert or fruit] is plenty!',
          vi: 'Mình có nên [mang theo gì] không? — Chỉ cần [chút đồ tráng miệng hoặc trái cây] là đủ rồi!',
        },
      ],
      pronunciation: [
        {
          sound: 'gesture /ˈdʒes.tʃɚ/',
          tip: {
            vi: 'Âm đầu /dʒ/ và âm giữa /tʃ/: CHÉS-chờr.',
            en: 'Start with /dʒ/ and pronounce -ture as /tʃɚ/.',
          },
          example: 'thoughtful gesture · thank the host',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Claire invited me to dinner at her house in London. Should I bring anything?' },
        { speaker: 'B', text: 'Yes, bringing flowers, chocolate, or a bottle of juice is a nice gesture.' },
        { speaker: 'A', text: 'Got it. And should I arrive right on time?' },
        { speaker: 'B', text: 'Being 5 or 10 minutes late is fine for dinner, just don’t arrive super early!' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời câu hỏi kiểm tra.', en: 'Listen and complete the quiz.' },
      ],
      voicePromptEn: 'Bringing flowers or fruit is a nice gesture when visiting a friend for dinner.',
      voicePromptVi: 'Mang theo hoa hoặc trái cây là một cử chỉ đẹp khi đến nhà bạn ăn tối.',
      nextDayTeaser: { vi: 'Ngày 4: Nghe về lễ hội truyền thống & ngày Tết!', en: 'Day 4: Sharing traditional holidays & Tet!' },
      listeningQuiz: {
        instruction: { vi: 'Kiểm tra lời khuyên khi đến nhà ăn tối ở London.', en: 'Check the London dinner-guest tips.' },
        items: [
          {
            id: 'w84d3-q1',
            question: { vi: 'Người B khuyên không nên làm gì khi đến nhà bạn ăn tối?', en: 'What does Speaker B advise against?' },
            options: ['Mang hoa', 'Đến quá sớm', 'Đến trễ 5 phút'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói: "just don’t arrive super early!"', en: 'Do not arrive super early.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'w84-traditional-holidays-listening',
      title: { vi: 'Nghe sâu: Kể về Tết & Lễ hội truyền thống Việt Nam', en: 'Deep Listening: Sharing Tet & Traditions' },
      subtitle: { vi: 'Lunar New Year, lucky money, gather, celebrate', en: 'Explain local festivals clearly to foreigners' },
      goal: {
        vi: 'Nghe và giải thích được các nét đẹp ngày Tết (sum họp gia đình, lì xì, món truyền thống) bằng tiếng Anh tự nhiên.',
        en: 'Explain Lunar New Year traditions (family gatherings, lucky money, traditional food) clearly.',
      },
      intro: {
        vi: 'Người nước ngoài cực kỳ thích nghe bạn kể về Tết Nguyên Đán! Hôm nay bạn luyện cách giải thích thật dễ hiểu mà vẫn đầy đủ ý nghĩa.',
        en: 'International friends love hearing about Lunar New Year! Practice explaining Tet clearly and warmly.',
      },
      vocab: [
        { en: 'lucky money', ipa: '/ˈlʌk.i ˈmʌn.i/', vi: 'tiền lì xì', example: 'Children receive lucky money in red envelopes.' },
        { en: 'celebrate', ipa: '/ˈsel.ə.breɪt/', vi: 'ăn mừng / tổ chức lễ', example: 'We celebrate Tet with our whole family.' },
        { en: 'gather', ipa: '/ˈɡæð.ɚ/', vi: 'quây quần / tụ họp', example: 'Families gather for a big meal.' },
      ],
      patterns: [
        {
          en: 'During [Tet], families [gather together], eat [traditional dishes], and give [lucky money] to kids.',
          vi: 'Vào dịp [Tết], các gia đình [quây quần bên nhau], ăn [món truyền thống], và tặng [lì xì] cho trẻ nhỏ.',
        },
      ],
      pronunciation: [
        {
          sound: 'celebrate /ˈsel.ə.breɪt/ · gather /ˈɡæð.ɚ/',
          tip: {
            vi: 'Celebrate nhấn âm 1 SÉ-lơ-brây-tờ. Gather có âm /ð/ ở giữa: GÁ-đờr.',
            en: 'Stress CEL in CEL-e-brate; keep /ð/ voiced in ga-ther.',
          },
          example: 'celebrate Tet · gather together · lucky money',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'What is the biggest holiday in Vietnam?' },
        { speaker: 'B', text: 'Definitely Tet—our Lunar New Year! It usually takes place in January or February.' },
        { speaker: 'A', text: 'How do people celebrate it?' },
        { speaker: 'B', text: 'Families gather for big meals, visit relatives, and give lucky money in red envelopes.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời câu hỏi kiểm tra.', en: 'Listen and complete the quiz.' },
      ],
      voicePromptEn: 'During Tet, families gather for big meals, visit relatives, and give lucky money in red envelopes.',
      voicePromptVi: 'Vào dịp Tết, gia đình quây quần ăn cơm, thăm họ hàng và tặng lì xì trong phong bao đỏ.',
      nextDayTeaser: { vi: 'Ngày 5: Giới thiệu 1 nét văn hóa Việt Nam trong 45 giây!', en: 'Day 5: 45-second Vietnamese culture intro!' },
      listeningQuiz: {
        instruction: { vi: 'Kiểm tra các hoạt động ngày Tết được nhắc tới.', en: 'Check the Tet traditions mentioned.' },
        items: [
          {
            id: 'w84d4-q1',
            question: { vi: 'Tiền lì xì thường được đựng trong gì?', en: 'What is lucky money given in?' },
            options: ['Hộp gỗ nhỏ', 'Phong bao màu đỏ', 'Túi vải'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói: "give lucky money in red envelopes."', en: 'In red envelopes.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'w84-culture-mini-talk',
      title: { vi: 'Nói liền mạch: Giới thiệu văn hóa & phép lịch sự Việt Nam', en: 'Connected Speech: Introducing Vietnamese Culture' },
      subtitle: { vi: '3–4 câu giới thiệu lễ hội hoặc thói quen giao tiếp', en: '3–4 smooth sentences about a local custom' },
      goal: {
        vi: 'Tự tin giới thiệu một nét văn hóa hoặc phép lịch sự ở Việt Nam cho bạn bè quốc tế.',
        en: 'Confidently introduce a Vietnamese custom or etiquette tip to an international friend.',
      },
      intro: {
        vi: 'Hãy chọn một chủ đề bạn thích nhất (cà phê vỉa hè, Tết, hoặc phép lịch sự khi ăn) và nói thành đoạn 3–4 câu nhé!',
        en: 'Pick your favorite topic (street coffee culture, Tet, or dining etiquette) and speak 3–4 smooth sentences!',
      },
      vocab: [
        { en: 'warm and welcoming', ipa: '/wɔːrm ænd ˈwel.kəm.ɪŋ/', vi: 'ấm áp và hiếu khách', example: 'Vietnamese people are warm and welcoming.' },
      ],
      patterns: [
        {
          en: 'One interesting custom in Vietnam is […]. Usually, people […], because […].',
          vi: 'Một phong tục thú vị ở Việt Nam là […]. Thường thì mọi người […], bởi vì […].',
        },
      ],
      pronunciation: [
        {
          sound: 'welcoming /ˈwel.kəm.ɪŋ/',
          tip: {
            vi: 'Nhấn âm 1 UÉO-cờ-ming.',
            en: 'Stress WEL in WEL-com-ing.',
          },
          example: 'warm and welcoming · interesting custom',
        },
      ],
      audioLines: [
        'One thing visitors love about Vietnam is our morning coffee culture.',
        'People sit on small chairs along the sidewalk, chat with friends, and watch the city wake up.',
        'Also, if you visit someone’s home, remember to take off your shoes at the door.',
        'People here are very warm and welcoming, so don’t be shy to smile and say hello!',
      ],
      missionSteps: [
        { vi: 'Thu âm đoạn 3–4 câu giới thiệu một nét văn hóa Việt Nam.', en: 'Record 3–4 sentences introducing a Vietnamese custom.' },
      ],
      voicePromptEn: 'One interesting custom in Vietnam is taking off shoes indoors. People here are warm and welcoming.',
      voicePromptVi: 'Một thói quen ở Việt Nam là cởi giày khi vào nhà. Mọi người ở đây rất ấm áp và hiếu khách.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill hỏi & đáp về phong tục!', en: 'Day 6: Culture & Etiquette Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'w84-speed-drill',
      title: { vi: 'Phản xạ nhanh: Phép lịch sự & Phong tục', en: 'Speed Drill: Customs & Etiquette' },
      subtitle: { vi: 'Trả lời câu hỏi văn hóa trong 5 giây', en: '5-second cultural tips & questions' },
      goal: {
        vi: 'Phản xạ nhanh khi bạn nước ngoài hỏi "Ở đây có nên làm thế này không?".',
        en: 'Answer "Should I do this here?" cultural questions rapidly.',
      },
      intro: {
        vi: '4 tình huống hỏi đáp nhanh về phong tục và phép lịch sự!',
        en: '4 quick prompts on customs and polite etiquette!',
      },
      vocab: [
        { en: 'gesture', ipa: '/ˈdʒes.tʃɚ/', vi: 'cử chỉ / thành ý', example: 'A small gift is a nice gesture.' },
      ],
      patterns: [
        {
          en: "It's polite to […] / You don't have to […] / It's a nice gesture to […].",
          vi: 'Lịch sự là […] / Bạn không cần phải […] / Đó là cử chỉ đẹp khi […].',
        },
      ],
      pronunciation: [
        {
          sound: "It's polite to",
          tip: {
            vi: 'Nối nhẹ It’s, nhấn vào LAIT (pơ-LAIT).',
            en: 'Stress LITE in po-LITE.',
          },
          example: "It's polite to smile",
        },
      ],
      audioLines: [
        "In Vietnam, you don't have to tip at street stalls, and it's polite to smile and say thank you.",
      ],
      missionSteps: [
        { vi: 'Hoàn thành cả 4 tình huống Speed Drill.', en: 'Finish all 4 Speed Drill prompts.' },
      ],
      voicePromptEn: "It's polite to take off your shoes indoors, and you don't have to tip at small cafés.",
      voicePromptVi: 'Cởi giày khi vào nhà là phép lịch sự, và bạn không cần phải boa ở quán cà phê nhỏ.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai hướng dẫn bạn nước ngoài về phong tục!', en: 'Day 7: Cultural Exchange Role-Play!' },
      speedDrill: [
        { id: 'w84-sd1', promptEn: 'Should I take off my shoes at a Vietnamese home?', promptVi: 'Đến nhà người Việt có nên cởi giày không?', sampleAnswerEn: "Yes, it's polite to take off your shoes at the door.", sampleAnswerVi: 'Có, phép lịch sự là cởi giày ở cửa nhé.', targetSeconds: 4 },
        { id: 'w84-sd2', promptEn: 'Do I have to tip at a local street-food stall?', promptVi: 'Ăn quán vỉa hè có phải tiền boa không?', sampleAnswerEn: "No, you don't have to tip at street-food stalls.", sampleAnswerVi: 'Không, bạn không cần boa ở quán vỉa hè đâu.', targetSeconds: 4 },
        { id: 'w84-sd3', promptEn: 'What gift should I bring to a friend’s house?', promptVi: 'Nên mang quà gì khi đến nhà bạn chơi?', sampleAnswerEn: 'Bringing some fresh fruit is a nice gesture.', sampleAnswerVi: 'Mang chút trái cây tươi là cử chỉ rất đẹp.', targetSeconds: 5 },
        { id: 'w84-sd4', promptEn: 'Explain "lucky money" in one sentence.', promptVi: 'Giải thích "tiền lì xì" trong 1 câu.', sampleAnswerEn: "It's money in red envelopes given to kids during Tet.", sampleAnswerVi: 'Đó là tiền trong bao đỏ tặng trẻ em dịp Tết.', targetSeconds: 5 },
      ],
    },
    {
      dayNumber: 7,
      slug: 'w84-roleplay',
      title: { vi: 'Nhập vai: Tư vấn phong tục cho đồng nghiệp mới sang Việt Nam', en: 'Role-Play: Cultural Tips for a Visiting Colleague' },
      subtitle: { vi: 'Hội thoại 4 lượt giải đáp thắc mắc văn hóa tinh tế', en: '4-turn cultural etiquette Q&A' },
      goal: {
        vi: 'Giải thích rõ ràng, thân thiện các phong tục địa phương khi được bạn quốc tế hỏi.',
        en: 'Explain local customs warmly and clearly to a visiting colleague.',
      },
      intro: {
        vi: 'Đồng nghiệp mới từ Canada tên Hannah sắp đến ăn tối ở nhà sếp người Việt. Hãy chia sẻ vài mẹo văn hóa cho cô ấy nhé!',
        en: 'Your colleague Hannah from Canada is invited to a Vietnamese colleague’s home for dinner. Share helpful etiquette tips!',
      },
      vocab: [
        { en: 'feel at home', ipa: '/fiːl æt hoʊm/', vi: 'cảm thấy thoải mái như ở nhà', example: 'Everyone will make you feel at home.' },
      ],
      patterns: [
        {
          en: "First, it's polite to […]. Also, you don't have to […].",
          vi: 'Đầu tiên, phép lịch sự là […]. Ngoài ra, bạn không cần phải […].',
        },
      ],
      pronunciation: [
        {
          sound: 'feel at home',
          tip: {
            vi: 'Nối mượt feel‿at‿home, giữ /m/ cuối home.',
            en: 'Link feel‿at‿home smoothly.',
          },
          example: 'feel at home · nice gesture',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I’m excited for dinner at Minh’s house tonight! Are there any local customs I should know?' },
        { speaker: 'B', text: 'Yes! First, take off your shoes at the door, and greet any older family members.' },
        { speaker: 'A', text: 'Got it! Should I bring a gift?' },
        { speaker: 'B', text: 'You don’t have to bring anything expensive—some fresh fruit or pastries is a great gesture!' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành đóng vai với Hannah và tự chấm điểm.', en: 'Finish the role-play with Hannah and self-rate.' },
      ],
      voicePromptEn: 'Take off your shoes at the door, and bringing some fruit is a nice gesture. Just relax and feel at home!',
      voicePromptVi: 'Cởi giày ở cửa nhé, và mang chút trái cây là thành ý rất đẹp. Cứ thoải mái như ở nhà!',
      nextDayTeaser: { vi: 'Tuần 85: Tổng ôn Nghe–Nói 50 tuần A2!', en: 'Week 85: Full A1→A2 Listening & Speaking Review!' },
      rolePlay: {
        scenario: { vi: 'Tư vấn phong tục Việt Nam cho đồng nghiệp Hannah trước bữa tối.', en: 'Giving cultural tips to colleague Hannah before dinner.' },
        partnerName: 'Hannah',
        learnerRole: 'Đồng nghiệp địa phương (Local Colleague)',
        lines: [
          { speaker: 'partner', en: 'Hey! I was invited to dinner at a Vietnamese family’s home tonight. Any tips?', vi: 'Chào bạn! Tối nay mình được mời ăn tối ở nhà một gia đình Việt Nam. Có mẹo gì không?' },
          { speaker: 'learner', en: "Sure! It's polite to take off your shoes at the door and greet the elders first.", vi: 'Có chứ! Phép lịch sự là cởi giày ở cửa và chào người lớn tuổi trước nhé.' },
          { speaker: 'partner', en: 'Good to know! Should I bring a gift or leave a tip?', vi: 'Hay quá! Mình có nên mang quà hay gửi tiền boa không?' },
          { speaker: 'learner', en: "Never tip at someone's home! Bringing some fruit or snacks is a really nice gesture, though.", vi: 'Đừng bao giờ boa tiền ở nhà người ta nhé! Tuy nhiên mang chút trái cây hoặc bánh là cử chỉ rất đẹp đấy.' },
        ],
      },
      rubricCriteria: [
        { id: 'w84-c1', label: { vi: 'Giải thích rõ điều nên làm & không nên làm', en: 'Explained cultural dos & don’ts clearly' }, description: { vi: 'Tự đánh giá mức độ trôi chảy khi thực hành.', en: 'Self-assess your fluency during practice.' }, maxPoints: 5 },
        { id: 'w84-c2', label: { vi: 'Giọng điệu thân thiện, tự nhiên khi tư vấn', en: 'Friendly, natural tone when advising' }, description: { vi: 'Tự đánh giá mức độ trôi chảy khi thực hành.', en: 'Self-assess your fluency during practice.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_85 = buildWeekLessons({
  weekNumber: 85,
  level: 'Level A1→A2',
  weekTitleVi: 'Tổng ôn Nghe–Nói 50 tuần A2',
  weekTitleEn: 'Full A1→A2 Listening & Speaking Review',
  days: [
    {
      dayNumber: 1,
      slug: 'w85-timeline-tenses-review',
      title: { vi: 'Tổng ôn 1: Xuyên suốt 3 thì (Quá khứ – Hiện tại – Tương lai)', en: 'Review 1: Past, Present & Future Fluency' },
      subtitle: { vi: 'Past Simple, Present Perfect, Future Plans & Conditionals', en: 'Shift smoothly across timelines in one answer' },
      goal: {
        vi: 'Chuyển đổi linh hoạt giữa quá khứ (đã làm), hiện tại (thói quen/kinh nghiệm) và tương lai (kế hoạch/dự đoán) trong cùng một câu chuyện.',
        en: 'Shift smoothly across past, present, and future timelines in a single answer.',
      },
      intro: {
        vi: 'Chào mừng đến Tuần 85 — Tổng ôn toàn bộ chặng A1→A2! Hôm nay bạn luyện ghép cả 3 trục thời gian thành một bài giới thiệu cực kỳ mượt mà.',
        en: 'Welcome to Week 85—your Full A1→A2 Review! Today you connect past, present, and future into one seamless response.',
      },
      vocab: [
        { en: 'used to', ipa: '/ˈjuːst tə/', vi: 'đã từng (thói quen cũ)', example: 'I used to be shy when speaking English.' },
        { en: 'nowadays', ipa: '/ˈnaʊ.ə.deɪz/', vi: 'ngày nay / dạo này', example: 'Nowadays, I practice every morning.' },
        { en: 'goal', ipa: '/ɡoʊl/', vi: 'mục tiêu', example: 'My goal is to speak confidently at work.' },
      ],
      patterns: [
        {
          en: 'Two years ago, I […]. Nowadays, I enjoy […]. Next year, if […], I’ll […].',
          vi: 'Hai năm trước, mình […]. Hiện nay, mình thích […]. Năm tới, nếu […], mình sẽ […].',
        },
      ],
      pronunciation: [
        {
          sound: 'used to /ˈjuːst tə/ · nowadays /ˈnaʊ.ə.deɪz/',
          tip: {
            vi: 'Used to đọc là /ˈjuːst tə/ (giu-stờ), không đọc âm /z/. Nowadays nhấn âm 1 NAO-ơ-đây-zờ.',
            en: 'Pronounce used to as /ˈjuːst tə/ with /s/, not /z/.',
          },
          example: 'used to · nowadays · next year',
        },
      ],
      audioLines: [
        'Three years ago, I used to feel nervous every time someone spoke English to me.',
        'However, I decided to practice 15 minutes a day, and I have learned so much since then.',
        'Nowadays, I enjoy watching videos and chatting with international friends.',
        'If I keep going, I’ll probably feel ready for B1 very soon!',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu xuyên suốt Quá khứ → Hiện tại → Tương lai.', en: 'Listen to the 4-line timeline journey.' },
        { vi: 'Thu âm 3 câu kể về hành trình học hoặc làm việc của chính bạn.', en: 'Record 3 sentences sharing your own Past → Present → Future story.' },
      ],
      voicePromptEn: 'I used to feel shy, but nowadays I enjoy speaking English, and next year I might travel abroad.',
      voicePromptVi: 'Trước đây mình hay ngại, nhưng dạo này mình thích nói tiếng Anh, và năm tới có thể sẽ đi nước ngoài.',
      nextDayTeaser: { vi: 'Ngày 2: Tổng ôn Nghe sâu tình huống công việc & du lịch!', en: 'Day 2: Work & Travel Deep Listening Review!' },
    },
    {
      dayNumber: 2,
      slug: 'w85-work-travel-listening-review',
      title: { vi: 'Tổng ôn Nghe 1: Tình huống Du lịch & Đặt dịch vụ', en: 'Review Listening 1: Travel & Bookings' },
      subtitle: { vi: 'have to, might, if…, works for me', en: 'Catch booking details, rules & conditions' },
      goal: {
        vi: 'Nghe hiểu trọn vẹn một hội thoại đặt phòng/tour có kết hợp quy định, điều kiện và kế hoạch dự phòng.',
        en: 'Catch rules, conditions, and backup plans in a full travel booking dialogue.',
      },
      intro: {
        vi: 'Thử thách nghe tổng hợp: bắt cùng lúc giờ giấc, quy định (have to / don’t have to) và điều kiện (if)!',
        en: 'Combined listening check: catch times, rules (have to / don’t have to), and conditions (if)!',
      },
      vocab: [
        { en: 'check-in', ipa: '/ˈtʃek.ɪn/', vi: 'làm thủ tục nhận phòng', example: 'Check-in starts at 2 p.m.' },
        { en: 'shuttle bus', ipa: '/ˈʃʌt.əl bʌs/', vi: 'xe buýt đưa đón', example: 'The hotel has a free shuttle bus.' },
      ],
      patterns: [
        {
          en: 'If you arrive early, you can [leave your bags], and you don’t have to [pay extra].',
          vi: 'Nếu bạn đến sớm, bạn có thể [gửi hành lý], và không phải [trả thêm phí].',
        },
      ],
      pronunciation: [
        {
          sound: 'shuttle /ˈʃʌt.əl/',
          tip: {
            vi: 'Shuttle nhấn âm 1 SHÁ-tồ.',
            en: 'Stress SHUT in SHUT-tle.',
          },
          example: 'free shuttle bus · check-in',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hi, I booked a room for Friday. What time is check-in?' },
        { speaker: 'B', text: 'Check-in is at 2 p.m., but if you arrive earlier, you can leave your luggage for free.' },
        { speaker: 'A', text: 'Great! Do I have to book the airport shuttle in advance?' },
        { speaker: 'B', text: "Yes, you have to book it a day ahead, and it's only five dollars. Also, you mustn't smoke in the rooms." },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu hỏi kiểm tra.', en: 'Listen and answer the 2 quiz questions.' },
      ],
      voicePromptEn: 'Check-in is at 2 p.m., and if I arrive early, I can leave my luggage for free.',
      voicePromptVi: 'Nhận phòng lúc 2 giờ chiều, và nếu đến sớm, mình có thể gửi hành lý miễn phí.',
      nextDayTeaser: { vi: 'Ngày 3: Tổng ôn Nghe sâu tình huống Công việc & Nối ý!', en: 'Day 3: Workplace & Linking Words Listening Review!' },
      listeningQuiz: {
        instruction: { vi: 'Kiểm tra các thông tin đặt phòng khách sạn.', en: 'Verify the hotel booking details.' },
        items: [
          {
            id: 'w85d2-q1',
            question: { vi: 'Nếu đến trước 2 giờ chiều thì khách làm gì được?', en: 'What can the guest do if they arrive before 2 p.m.?' },
            options: ['Phải trả thêm 5 đô', 'Gửi hành lý miễn phí', 'Không được vào sảnh'],
            correctIndex: 1,
            explanation: { vi: 'Lễ tân nói: "if you arrive earlier, you can leave your luggage for free."', en: 'Leave luggage for free.' },
          },
          {
            id: 'w85d2-q2',
            question: { vi: 'Khách có phải đặt trước xe đưa đón sân bay không?', en: 'Does the guest have to book the airport shuttle in advance?' },
            options: ['Không cần đặt trước', 'Có, phải đặt trước 1 ngày', 'Chỉ đặt nếu đi buổi tối'],
            correctIndex: 1,
            explanation: { vi: 'Lễ tân nói: "Yes, you have to book it a day ahead."', en: 'Must book a day ahead.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'w85-workplace-listening-review',
      title: { vi: 'Tổng ôn Nghe 2: Giao tiếp Công sở & Nối ý mượt mà', en: 'Review Listening 2: Workplace & Connected Ideas' },
      subtitle: { vi: 'who/that, although/however, V-ing/to-V', en: 'Follow realistic office discussions at natural speed' },
      goal: {
        vi: 'Nghe hiểu cuộc họp ngắn có dùng mệnh đề quan hệ, từ nối và động từ V-ing / to-V.',
        en: 'Follow a short office chat combining relative clauses, linkers, and verb patterns.',
      },
      intro: {
        vi: 'Nghe cuộc trao đổi giữa hai đồng nghiệp về dự án mới để kiểm tra độ nhạy tai tổng hợp của bạn nhé!',
        en: 'Listen to two colleagues discussing a new project to test your combined listening skills!',
      },
      vocab: [
        { en: 'client', ipa: '/ˈklaɪ.ənt/', vi: 'khách hàng', example: 'The client who called yesterday is happy.' },
        { en: 'feedback', ipa: '/ˈfiːd.bæk/', vi: 'phản hồi / góp ý', example: 'We got positive feedback on the design.' },
      ],
      patterns: [
        {
          en: 'Although [the timeline was tight], the team [managed to finish], so [the client was happy].',
          vi: 'Mặc dù [thời gian gấp], cả nhóm [đã xoay xở xong kịp], nên [khách hàng rất hài lòng].',
        },
      ],
      pronunciation: [
        {
          sound: 'client /ˈklaɪ.ənt/ · feedback /ˈfiːd.bæk/',
          tip: {
            vi: 'Client có 2 âm tiết: KLAI-ờnt. Feedback nhấn âm 1 FÍD-béc.',
            en: 'Client has 2 syllables (/ˈklaɪ.ənt/); stress FEED in FEED-back.',
          },
          example: 'happy client · positive feedback',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Did you see the email from the client who visited us last week?' },
        { speaker: 'B', text: 'Yes! Although our timeline was tight, they loved the video that we made.' },
        { speaker: 'A', text: 'That’s awesome! Did they decide to sign the yearly contract?' },
        { speaker: 'B', text: 'Almost—they asked to change one small detail, so we’re meeting them on Thursday.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời câu hỏi kiểm tra.', en: 'Listen and complete the quiz.' },
      ],
      voicePromptEn: 'Although the timeline was tight, the client loved the video that we made.',
      voicePromptVi: 'Mặc dù thời gian gấp, khách hàng vẫn rất thích video chúng tôi làm.',
      nextDayTeaser: { vi: 'Ngày 4: Tổng ôn Nghe tin tức & văn hóa!', en: 'Day 4: News & Culture Listening Review!' },
      listeningQuiz: {
        instruction: { vi: 'Kiểm tra kết quả phản hồi của khách hàng.', en: 'Check the client’s feedback and next step.' },
        items: [
          {
            id: 'w85d3-q1',
            question: { vi: 'Tại sao hai bên lại họp tiếp vào thứ Năm?', en: 'Why are they meeting again on Thursday?' },
            options: ['Khách hàng muốn hủy hợp đồng', 'Khách hàng muốn sửa một chi tiết nhỏ', 'Video chưa làm xong'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói: "they asked to change one small detail, so we’re meeting them on Thursday."', en: 'They asked to change one small detail.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'w85-news-culture-listening-review',
      title: { vi: 'Tổng ôn Nghe 3: Tin địa phương & Giao lưu văn hóa', en: 'Review Listening 3: Local News & Cultural Chat' },
      subtitle: { vi: 'take place, local custom, probably, because', en: 'Follow everyday social small talk effortlessly' },
      goal: {
        vi: 'Nghe hiểu cuộc trò chuyện xã giao kết hợp tin tức sự kiện và phong tục địa phương.',
        en: 'Understand social small talk mixing local events and cultural customs.',
      },
      intro: {
        vi: 'Nghe một cuộc trò chuyện tự nhiên giữa bạn Việt Nam và bạn nước ngoài về lễ hội cuối tuần nhé!',
        en: 'Listen to a natural chat about a weekend cultural event!',
      },
      vocab: [
        { en: 'lantern', ipa: '/ˈlæn.tɚn/', vi: 'đèn lồng', example: 'There will be hundreds of colorful lanterns.' },
      ],
      patterns: [
        {
          en: 'It’s a tradition that [everyone enjoys], so [it’s usually crowded].',
          vi: 'Đó là truyền thống mà [ai cũng thích], nên [thường rất đông vui].',
        },
      ],
      pronunciation: [
        {
          sound: 'lantern /ˈlæn.tɚn/',
          tip: {
            vi: 'Nhấn âm 1 LÉN-tờrn.',
            en: 'Stress LAN in LAN-tern.',
          },
          example: 'colorful lanterns · tradition',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I heard a lantern festival is taking place in the Old Town tonight.' },
        { speaker: 'B', text: 'Yes! It happens every full moon, and people turn off bright lights to enjoy the lanterns.' },
        { speaker: 'A', text: 'Do we have to buy tickets?' },
        { speaker: 'B', text: "No, it's free! It'll probably be crowded, so we should go around 6:30 p.m." },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời câu hỏi kiểm tra.', en: 'Listen and complete the quiz.' },
      ],
      voicePromptEn: "The lantern festival is free, and it'll probably be crowded, so let's go at 6:30.",
      voicePromptVi: 'Lễ hội đèn lồng miễn phí, và chắc sẽ đông nên mình đi lúc 6:30 nhé.',
      nextDayTeaser: { vi: 'Ngày 5: Luyện nói bài tổng hợp 60 giây chuẩn A2!', en: 'Day 5: 60-second A2 Speaking Synthesis!' },
      listeningQuiz: {
        instruction: { vi: 'Kiểm tra chi tiết lễ hội đèn lồng.', en: 'Check the lantern festival details.' },
        items: [
          {
            id: 'w85d4-q1',
            question: { vi: 'Tại sao họ nên đi lúc 6:30 tối?', en: 'Why should they go around 6:30 p.m.?' },
            options: ['Vì lễ hội đóng cửa lúc 7 giờ', 'Vì trời chắc sẽ rất đông', 'Vì lúc đó mới phát vé'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói: "It\'ll probably be crowded, so we should go around 6:30 p.m."', en: 'Because it will probably be crowded.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'w85-a2-fluency-synthesis',
      title: { vi: 'Tổng ôn Nói: Bài nói 45–60 giây đa cấu trúc A2', en: 'Review Speaking: 60-Second A2 Fluency Talk' },
      subtitle: { vi: 'Kết hợp từ nối, V-ing/to-V, mệnh đề quan hệ & kế hoạch', en: 'Combine linkers, verb patterns, relative clauses & plans' },
      goal: {
        vi: 'Nói liền mạch 4–5 câu về bản thân hoặc công việc, vận dụng ít nhất 3 điểm ngữ pháp A2 đã học.',
        en: 'Speak 4–5 connected sentences using at least 3 A2 grammar structures naturally.',
      },
      intro: {
        vi: 'Đây là bước chạy đà hoàn hảo trước Tuần 86 tốt nghiệp! Hãy ghép các mảnh ghép A2 thành một đoạn nói mượt mà.',
        en: 'Your final warm-up before Week 86 Graduation! Weave your A2 building blocks into one confident mini-talk.',
      },
      vocab: [
        { en: 'proud of', ipa: '/praʊd ʌv/', vi: 'tự hào về', example: "I'm proud of my progress." },
      ],
      patterns: [
        {
          en: 'I’m someone who [enjoys learning]. Although [it was hard at first], I decided to [keep going], so now […].',
          vi: 'Mình là người [thích học hỏi]. Mặc dù [lúc đầu hơi khó], mình quyết định [tiếp tục], nên giờ […].',
        },
      ],
      pronunciation: [
        {
          sound: 'proud of /praʊd ʌv/',
          tip: {
            vi: 'Nối /d/ của proud sang of: prao-đờv.',
            en: 'Link /d/ in proud smoothly into of.',
          },
          example: 'proud of · keep going',
        },
      ],
      audioLines: [
        'I’m someone who enjoys learning practical skills every day.',
        'Although speaking English used to feel scary, I decided to practice step by step.',
        'Nowadays, I can explain rules, tell short stories, and talk about local news.',
        'If I keep this habit, I’ll definitely be ready for Level B1 next!',
      ],
      missionSteps: [
        { vi: 'Thu âm đoạn nói 4–5 câu tổng kết hành trình của bạn.', en: 'Record a 4–5 sentence talk summarizing your journey.' },
      ],
      voicePromptEn: "Although English used to feel hard, I decided to practice daily, and now I'm proud of my progress.",
      voicePromptVi: 'Mặc dù tiếng Anh từng thấy khó, mình quyết định luyện mỗi ngày và giờ rất tự hào về sự tiến bộ.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill tổng hợp toàn bộ Module 5!', en: 'Day 6: Module 5 Mixed Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'w85-speed-drill',
      title: { vi: 'Phản xạ nhanh tổng hợp: 5 tình huống A2 đa dạng', en: 'Speed Drill: Mixed A2 Reflexes' },
      subtitle: { vi: 'might / If / mustn’t / who / although', en: 'Rapid switching across all Module 5 structures' },
      goal: {
        vi: 'Chuyển đổi nhanh giữa 5 cấu trúc khác nhau trong 5 giây mỗi câu.',
        en: 'Switch rapidly across 5 Module 5 structures within 5 seconds each.',
      },
      intro: {
        vi: 'Thử thách phản xạ tổng hợp: mỗi câu là một cấu trúc khác nhau của Module 5!',
        en: 'Mixed reflex challenge—every prompt tests a different Module 5 structure!',
      },
      vocab: [
        { en: 'confident', ipa: '/ˈkɑːn.fɪ.dənt/', vi: 'tự tin', example: 'I feel much more confident now.' },
      ],
      patterns: [
        {
          en: 'might / If…, will… / don’t have to / who-that / although-because',
          vi: 'Chuyển đổi linh hoạt 5 cấu trúc A2',
        },
      ],
      pronunciation: [
        {
          sound: 'confident /ˈkɑːn.fɪ.dənt/',
          tip: {
            vi: 'Nhấn âm 1 KÓN-fơ-đờnt.',
            en: 'Stress CON in CON-fi-dent.',
          },
          example: 'feel confident · keep practicing',
        },
      ],
      audioLines: [
        'I feel confident because I practiced every week!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành cả 4 tình huống Speed Drill tổng hợp.', en: 'Finish all 4 mixed Speed Drill prompts.' },
      ],
      voicePromptEn: "If it's sunny tomorrow, I might go out, although I still have to finish one email.",
      voicePromptVi: 'Nếu mai trời nắng, có lẽ mình sẽ ra ngoài, mặc dù vẫn phải viết xong một email.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai tổng hợp trước tuần tốt nghiệp!', en: 'Day 7: Pre-Graduation Mixed Role-Play!' },
      speedDrill: [
        { id: 'w85-sd1', promptEn: 'Weekend plan (50% sure using might).', promptVi: 'Kế hoạch cuối tuần (chưa chắc, dùng might).', sampleAnswerEn: 'I might visit my parents on Sunday morning.', sampleAnswerVi: 'Có lẽ sáng Chủ Nhật mình sẽ về thăm bố mẹ.', targetSeconds: 4 },
        { id: 'w85-sd2', promptEn: 'First Conditional: If you practice daily…', promptVi: 'Điều kiện loại 1: Nếu bạn luyện hằng ngày…', sampleAnswerEn: "If you practice daily, you'll speak much faster.", sampleAnswerVi: 'Nếu luyện hằng ngày, bạn sẽ nói nhanh hơn nhiều.', targetSeconds: 5 },
        { id: 'w85-sd3', promptEn: 'Rule: No need to print the ticket.', promptVi: 'Quy định: Không cần in vé giấy.', sampleAnswerEn: "You don't have to print the ticket.", sampleAnswerVi: 'Bạn không cần phải in vé giấy đâu.', targetSeconds: 4 },
        { id: 'w85-sd4', promptEn: 'Contrast (no "but"): I was tired / I finished the task.', promptVi: 'Tương phản (không dùng "but"): Tôi mệt / Tôi làm xong việc.', sampleAnswerEn: 'Although I was tired, I finished the task.', sampleAnswerVi: 'Mặc dù mệt nhưng mình vẫn làm xong việc.', targetSeconds: 5 },
      ],
    },
    {
      dayNumber: 7,
      slug: 'w85-roleplay',
      title: { vi: 'Nhập vai tổng hợp: Trò chuyện tự nhiên với bạn quốc tế', en: 'Role-Play: Natural A2 Catch-Up' },
      subtitle: { vi: 'Hội thoại 4 lượt kết hợp kế hoạch, quy định, văn hóa & từ nối', en: '4-turn natural chat blending all A2 skills' },
      goal: {
        vi: 'Duy trì cuộc trò chuyện tự nhiên dài 4 lượt với bạn quốc tế bằng đầy đủ cấu trúc A2.',
        en: 'Hold a natural 4-turn conversation blending plans, rules, culture, and linkers.',
      },
      intro: {
        vi: 'Trò chuyện cùng người bạn Alex về cuối tuần này, một sự kiện địa phương và thói quen mới của bạn nhé!',
        en: 'Chat with your friend Alex about this weekend, a local event, and your new habits!',
      },
      vocab: [
        { en: 'catch up', ipa: '/kætʃ ʌp/', vi: 'hỏi thăm / trò chuyện cập nhật', example: "It's great to catch up with you!" },
      ],
      patterns: [
        {
          en: 'I decided to […], and although […], I really enjoy […].',
          vi: 'Mình quyết định […], và mặc dù […], mình thực sự thích […].',
        },
      ],
      pronunciation: [
        {
          sound: 'catch up /kætʃ ʌp/',
          tip: {
            vi: 'Nối mượt catch‿up (ke-chắp).',
            en: 'Link catch‿up smoothly.',
          },
          example: 'catch up · count me in',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hey! Good to catch up. What have you been doing lately?' },
        { speaker: 'B', text: 'I decided to join a photography club, and I really enjoy shooting around the city!' },
        { speaker: 'A', text: 'Awesome! Are you going to the street festival this Sunday?' },
        { speaker: 'B', text: 'If it doesn’t rain, I’ll probably go. Entry is free, so you should come too!' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành hội thoại với Alex và tự chấm điểm.', en: 'Finish the role-play with Alex and self-rate.' },
      ],
      voicePromptEn: "I decided to join a new club, and if it doesn't rain, I'll probably go to the festival on Sunday.",
      voicePromptVi: 'Mình quyết định tham gia câu lạc bộ mới, và nếu trời không mưa, chắc Chủ Nhật mình sẽ đi lễ hội.',
      nextDayTeaser: { vi: 'Tuần 86: Tổng kết & Kiểm tra tốt nghiệp CEFR A2!', en: 'Week 86: Final Review & CEFR A2 Graduation Test!' },
      rolePlay: {
        scenario: { vi: 'Trò chuyện cập nhật cuộc sống và rủ Alex đi sự kiện cuối tuần.', en: 'Catching up with Alex and discussing weekend plans.' },
        partnerName: 'Alex',
        learnerRole: 'Chính bạn (Yourself)',
        lines: [
          { speaker: 'partner', en: 'Hey! Long time no see. Have you started any new habits lately?', vi: 'Chào cậu! Lâu rồi không gặp. Dạo này cậu có thói quen mới nào không?' },
          { speaker: 'learner', en: 'Yes! I decided to practice English every morning, and although it was hard at first, I really enjoy it now.', vi: 'Có chứ! Mình quyết định luyện tiếng Anh mỗi sáng, và mặc dù lúc đầu hơi khó, giờ mình rất thích.' },
          { speaker: 'partner', en: 'Nice! What are you doing this weekend? Any plans?', vi: 'Tuyệt! Cuối tuần này cậu làm gì? Có kế hoạch gì chưa?' },
          { speaker: 'learner', en: "There's a local food fair that has free entry! If it's sunny on Sunday, I'll probably check it out—you should come too!", vi: 'Có hội chợ ẩm thực địa phương vào cửa miễn phí đấy! Nếu Chủ Nhật trời nắng, chắc mình sẽ ghé xem—cậu đi cùng đi!' },
        ],
      },
      rubricCriteria: [
        { id: 'w85-c1', label: { vi: 'Kết hợp mượt từ nối, V-ing/to-V và câu điều kiện', en: 'Blended linkers, verb patterns & conditionals' }, description: { vi: 'Tự đánh giá mức độ trôi chảy khi thực hành.', en: 'Self-assess your fluency during practice.' }, maxPoints: 5 },
        { id: 'w85-c2', label: { vi: 'Phát âm rõ, ngắt nghỉ tự nhiên suốt 4 lượt', en: 'Clear pronunciation & natural pacing' }, description: { vi: 'Tự đánh giá mức độ trôi chảy khi thực hành.', en: 'Self-assess your fluency during practice.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_86 = buildWeekLessons({
  weekNumber: 86,
  level: 'Level A1→A2',
  weekTitleVi: 'Tổng kết & Kiểm tra tốt nghiệp CEFR A2',
  weekTitleEn: 'Final Review & CEFR A2 Graduation Test',
  days: [
    {
      dayNumber: 1,
      slug: 'w86-a2-graduation-kickoff',
      title: { vi: 'Khởi động Tuần Tốt nghiệp CEFR A2: Tự giới thiệu & Định hướng', en: 'A2 Graduation Kickoff: Who You Are & Where You’re Going' },
      subtitle: { vi: 'Tổng hợp năng lực CEFR A2 (50 tuần A1→A2)', en: 'Consolidate your full CEFR A2 speaking profile' },
      goal: {
        vi: 'Trình bày tự tin bài giới thiệu bản thân chuẩn CEFR A2 gồm công việc/học tập, sở thích và kế hoạch tương lai.',
        en: 'Deliver a confident CEFR A2 self-introduction covering work/study, hobbies, and future plans.',
      },
      intro: {
        vi: 'Chúc mừng bạn đã đi đến Tuần 86 — Tuần Tốt nghiệp CEFR A2! Tuần này gồm các bài kiểm tra Nghe – Phản xạ – Đóng vai thực chiến để bạn chính thức tốt nghiệp A2.',
        en: 'Congratulations on reaching Week 86—CEFR A2 Graduation! This week tests your Listening, Speed Reflexes, and Real-World Role-Play to certify your A2 readiness.',
      },
      vocab: [
        { en: 'graduate', ipa: '/ˈɡrædʒ.u.eɪt/', vi: 'tốt nghiệp', example: "I'm ready to graduate from Level A2!" },
        { en: 'achievement', ipa: '/əˈtʃiːv.mənt/', vi: 'thành tựu', example: 'Finishing 86 weeks is a huge achievement.' },
        { en: 'fluent', ipa: '/ˈfluː.ənt/', vi: 'trôi chảy', example: 'My goal is to become more fluent.' },
        { en: 'next step', ipa: '/nekst step/', vi: 'bước tiếp theo', example: 'Level B1 is my next step.' },
      ],
      patterns: [
        {
          en: 'I’ve been learning English for [a year], and now I can [handle daily and work conversations].',
          vi: 'Mình đã học tiếng Anh được [một năm], và giờ mình có thể [xử lý giao tiếp hằng ngày và công việc].',
        },
      ],
      pronunciation: [
        {
          sound: 'achievement /əˈtʃiːv.mənt/ · graduate /ˈɡrædʒ.u.eɪt/',
          tip: {
            vi: 'Achievement nhấn âm 2 CHÍV (ơ-CHÍV-mờnt). Graduate nhấn âm 1 GRÉ-du-ây-tờ.',
            en: 'Stress CHIEVE in a-CHIEVE-ment and GRAD in GRAD-u-ate.',
          },
          example: 'huge achievement · graduate from A2',
        },
      ],
      audioLines: [
        'Congratulations on reaching Week 86—your CEFR A2 Graduation Week!',
        'Over the past 50 weeks, you’ve learned to share past stories, future plans, rules, and opinions.',
        'You can now handle travel, phone calls, workplace updates, and cultural small talk.',
        'Let’s put everything together and finish strong!',
      ],
      missionSteps: [
        { vi: 'Nghe lời chúc mừng và chuẩn bị tâm thế tốt nghiệp A2.', en: 'Listen to the graduation kickoff.' },
        { vi: 'Thu âm bài tự giới thiệu chuẩn A2 (3–4 câu: hiện tại, sở thích, kế hoạch).', en: 'Record your 3–4 sentence A2 self-introduction.' },
      ],
      voicePromptEn: "I'm proud to reach Week 86! I enjoy practicing English, and my next step is Level B1.",
      voicePromptVi: 'Mình rất tự hào khi đến Tuần 86! Mình thích luyện tiếng Anh, và bước tiếp theo của mình là Level B1.',
      nextDayTeaser: { vi: 'Ngày 2: Bài kiểm tra Nghe tốt nghiệp phần 1 (Đời sống & Du lịch)!', en: 'Day 2: A2 Graduation Listening Test Part 1!' },
    },
    {
      dayNumber: 2,
      slug: 'w86-grad-listening-part1',
      title: { vi: 'Kiểm tra Nghe A2 (Phần 1): Du lịch & Dịch vụ', en: 'A2 Graduation Listening (Part 1): Travel & Services' },
      subtitle: { vi: 'Nghe hiểu thông báo, lịch hẹn & quy định', en: 'Test comprehension of schedules, rules & changes' },
      goal: {
        vi: 'Nghe hiểu chính xác thông tin thay đổi lịch trình và quy định trong bài test A2 phần 1.',
        en: 'Accurately catch schedule changes and rules in Part 1 of the A2 listening test.',
      },
      intro: {
        vi: 'Bài kiểm tra Nghe tốt nghiệp Phần 1: nghe kỹ 1 lượt trước khi xem giải thích để đo trình độ thật của bạn nhé!',
        en: 'Graduation Listening Test Part 1: listen carefully to measure your real A2 comprehension!',
      },
      vocab: [
        { en: 'boarding pass', ipa: '/ˈbɔːr.dɪŋ pæs/', vi: 'thẻ lên máy bay', example: 'Have your boarding pass ready at Gate 4.' },
        { en: 'departure', ipa: '/dɪˈpɑːr.tʃɚ/', vi: 'giờ khởi hành', example: 'Departure is delayed by 30 minutes.' },
      ],
      patterns: [
        {
          en: 'Flight [VN204] has been moved to [Gate 12] due to [a schedule change].',
          vi: 'Chuyến bay [VN204] đã chuyển sang [Cổng 12] do [thay đổi lịch].',
        },
      ],
      pronunciation: [
        {
          sound: 'departure /dɪˈpɑːr.tʃɚ/',
          tip: {
            vi: 'Nhấn âm 2 PÁR: đi-PÁR-chờr.',
            en: 'Stress PAR in de-PAR-ture.',
          },
          example: 'boarding pass · departure time',
        },
      ],
      audioLines: [
        'Attention passengers on Flight 204 to Da Nang.',
        'Your boarding gate has changed from Gate 4 to Gate 12, and departure is delayed by 30 minutes until 10:45 a.m.',
        'If you have a digital boarding pass, you do not have to print a paper copy.',
        'Thank you for your patience, and we will begin boarding at 10:15.',
      ],
      missionSteps: [
        { vi: 'Nghe thông báo sân bay và hoàn thành 2 câu hỏi kiểm tra.', en: 'Listen to the airport announcement and answer both questions.' },
      ],
      voicePromptEn: 'Flight 204 moved to Gate 12, and boarding begins at 10:15 a.m.',
      voicePromptVi: 'Chuyến bay 204 chuyển sang Cổng 12, và bắt đầu lên máy bay lúc 10:15 sáng.',
      nextDayTeaser: { vi: 'Ngày 3: Bài kiểm tra Nghe tốt nghiệp phần 2 (Công việc & Hội thoại)!', en: 'Day 3: A2 Graduation Listening Test Part 2!' },
      listeningQuiz: {
        instruction: { vi: 'Bài kiểm tra Nghe Phần 1: chọn đáp án đúng theo thông báo.', en: 'Listening Test Part 1: choose the correct answers.' },
        items: [
          {
            id: 'w86d2-q1',
            question: { vi: 'Hành khách cần ra cổng nào và lúc mấy giờ bắt đầu lên máy bay?', en: 'Which gate and what boarding time were announced?' },
            options: ['Gate 4, 10:45 sáng', 'Gate 12, 10:15 sáng', 'Gate 12, 10:45 sáng'],
            correctIndex: 1,
            explanation: { vi: 'Thông báo nói: "changed from Gate 4 to Gate 12... we will begin boarding at 10:15."', en: 'Gate 12, boarding at 10:15.' },
          },
          {
            id: 'w86d2-q2',
            question: { vi: 'Hành khách có thẻ lên máy bay điện tử có cần in giấy không?', en: 'Do passengers with a digital boarding pass need to print it?' },
            options: ['Có, bắt buộc in', 'Không cần in bản giấy', 'Chỉ in khi ra cổng 12'],
            correctIndex: 1,
            explanation: { vi: 'Thông báo nói: "you do not have to print a paper copy."', en: 'No need to print a paper copy.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'w86-grad-listening-part2',
      title: { vi: 'Kiểm tra Nghe A2 (Phần 2): Công việc & Ý kiến cá nhân', en: 'A2 Graduation Listening (Part 2): Work & Opinions' },
      subtitle: { vi: 'Nghe hiểu lý do, sự đồng thuận và kế hoạch hành động', en: 'Test comprehension of opinions, reasons & next steps' },
      goal: {
        vi: 'Nghe hiểu quan điểm hai chiều và quyết định cuối cùng trong hội thoại công sở.',
        en: 'Catch balanced opinions and final decisions in a workplace dialogue.',
      },
      intro: {
        vi: 'Bài kiểm tra Nghe tốt nghiệp Phần 2: nghe cuộc trao đổi giữa hai đồng nghiệp về việc chọn địa điểm họp team nhé!',
        en: 'Graduation Listening Test Part 2: listen to two colleagues deciding on a team workshop venue!',
      },
      vocab: [
        { en: 'workshop', ipa: '/ˈwɝːk.ʃɑːp/', vi: 'buổi hội thảo / thực hành', example: 'We are planning a half-day workshop.' },
        { en: 'location', ipa: '/loʊˈkeɪ.ʃən/', vi: 'địa điểm / vị trí', example: 'This café has a convenient location.' },
      ],
      patterns: [
        {
          en: 'Although [Option A is cheaper], [Option B is closer], so let’s [book Option B].',
          vi: 'Mặc dù [Phương án A rẻ hơn], [Phương án B gần hơn], nên mình [chốt Phương án B] nhé.',
        },
      ],
      pronunciation: [
        {
          sound: 'location /loʊˈkeɪ.ʃən/',
          tip: {
            vi: 'Location nhấn âm 2 KÂY: lâu-KÂY-shờn.',
            en: 'Stress CA in lo-CA-tion.',
          },
          example: 'convenient location · workshop',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Have we decided where to hold Friday’s team workshop?' },
        { speaker: 'B', text: 'We looked at two spots. The downtown hotel has a great location, although it’s a bit pricey.' },
        { speaker: 'A', text: 'What about the coworking room near the park?' },
        { speaker: 'B', text: 'It’s much cheaper and has fast Wi-Fi, so we decided to book that one for 9 a.m.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời câu hỏi kiểm tra Phần 2.', en: 'Listen and answer the Part 2 test question.' },
      ],
      voicePromptEn: 'Although the hotel has a great location, the coworking room is cheaper, so we booked it.',
      voicePromptVi: 'Mặc dù khách sạn có vị trí đẹp, phòng coworking rẻ hơn nên chúng tôi đã đặt phòng đó.',
      nextDayTeaser: { vi: 'Ngày 4: Bài kiểm tra Nghe tốt nghiệp phần 3 (Tin tức & Văn hóa)!', en: 'Day 4: A2 Graduation Listening Test Part 3!' },
      listeningQuiz: {
        instruction: { vi: 'Bài kiểm tra Nghe Phần 2: chọn quyết định cuối cùng của nhóm.', en: 'Listening Test Part 2: identify the final decision.' },
        items: [
          {
            id: 'w86d3-q1',
            question: { vi: 'Cuối cùng họ chọn địa điểm nào và vì sao?', en: 'Which venue did they book and why?' },
            options: ['Khách sạn trung tâm vì vị trí đẹp', 'Phòng coworking gần công viên vì rẻ hơn và Wi-Fi nhanh', 'Văn phòng công ty vì miễn phí'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói: "It\'s much cheaper and has fast Wi-Fi, so we decided to book that one for 9 a.m."', en: 'The coworking room because it is cheaper with fast Wi-Fi.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'w86-grad-listening-part3',
      title: { vi: 'Kiểm tra Nghe A2 (Phần 3): Tin tức ngắn & Sự kiện', en: 'A2 Graduation Listening (Part 3): Short News & Events' },
      subtitle: { vi: 'Nghe tóm tắt bản tin ngắn 4 câu không cần phụ đề', en: 'Catch Who, What, Where, When & Condition in a news brief' },
      goal: {
        vi: 'Nghe hiểu trọn vẹn một bản tin sự kiện địa phương có kèm điều kiện thời tiết.',
        en: 'Understand a complete local event news brief including weather backup.',
      },
      intro: {
        vi: 'Bài kiểm tra Nghe tốt nghiệp Phần 3: nghe 1 bản tin phát thanh ngắn và trả lời câu hỏi!',
        en: 'Graduation Listening Test Part 3: listen to a short radio news brief and answer the check!',
      },
      vocab: [
        { en: 'charity run', ipa: '/ˈtʃer.ə.ti rʌn/', vi: 'giải chạy từ thiện', example: 'Over 300 people joined the charity run.' },
      ],
      patterns: [
        {
          en: 'All money raised will support [the local children’s library].',
          vi: 'Toàn bộ số tiền quyên góp sẽ hỗ trợ [thư viện thiếu nhi địa phương].',
        },
      ],
      pronunciation: [
        {
          sound: 'charity /ˈtʃer.ə.ti/',
          tip: {
            vi: 'Charity nhấn âm 1 CHÉ-rờ-ti.',
            en: 'Stress CHAR in CHAR-i-ty.',
          },
          example: 'charity run · local library',
        },
      ],
      audioLines: [
        'This Sunday morning, the annual City Charity Run is taking place around Hoan Kiem Lake starting at 6:30 a.m.',
        'Runners don’t have to be professionals—anyone can join the 3-kilometer walk or run.',
        'All ticket fees will go to the local children’s library.',
        'If there is heavy rain, the event will move to next Sunday morning instead.',
      ],
      missionSteps: [
        { vi: 'Nghe bản tin và hoàn thành câu hỏi kiểm tra Phần 3.', en: 'Listen and complete the Part 3 test question.' },
      ],
      voicePromptEn: 'The City Charity Run takes place this Sunday at 6:30 a.m. to support the local children’s library.',
      voicePromptVi: 'Giải chạy Từ thiện Thành phố diễn ra Chủ Nhật này lúc 6:30 sáng để ủng hộ thư viện thiếu nhi địa phương.',
      nextDayTeaser: { vi: 'Ngày 5: Bài thi Nói độc thoại 60 giây chuẩn CEFR A2!', en: 'Day 5: 60-Second CEFR A2 Speaking Test!' },
      listeningQuiz: {
        instruction: { vi: 'Bài kiểm tra Nghe Phần 3: kiểm tra mục đích và phương án dự phòng.', en: 'Listening Test Part 3: check purpose and backup plan.' },
        items: [
          {
            id: 'w86d4-q1',
            question: { vi: 'Nếu sáng Chủ Nhật mưa lớn thì giải chạy sẽ thế nào?', en: 'What happens if there is heavy rain on Sunday?' },
            options: ['Hủy bỏ hoàn toàn', 'Chuyển sang sáng Chủ Nhật tuần sau', 'Chuyển vào nhà thi đấu'],
            correctIndex: 1,
            explanation: { vi: 'Bản tin nói: "If there is heavy rain, the event will move to next Sunday morning instead."', en: 'Moves to next Sunday morning.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'w86-grad-speaking-monologue',
      title: { vi: 'Kiểm tra Nói A2: Bài nói 60 giây về Thành phố hoặc Công việc của bạn', en: 'A2 Graduation Speaking: 60-Second Topic Talk' },
      subtitle: { vi: 'Trình bày mạch lạc 4–5 câu có ví dụ & từ nối', en: 'Deliver a structured 4–5 sentence talk with linkers' },
      goal: {
        vi: 'Hoàn thành bài nói độc thoại chuẩn CEFR A2 (4–5 câu, rõ ý, có từ nối và ví dụ cụ thể).',
        en: 'Deliver a clear 4–5 sentence CEFR A2 monologue with linking words and specific details.',
      },
      intro: {
        vi: 'Trong phần thi Nói A2, bạn cần tự nói được 45–60 giây về một chủ đề quen thuộc. Hãy dùng khung: Giới thiệu → Điểm thích → Điểm chưa thích (although/however) → Kế hoạch tương lai!',
        en: 'In an A2 speaking test, you speak for 45–60 seconds on a familiar topic. Use the frame: Intro → What you like → Contrast (although/however) → Future plan!',
      },
      vocab: [
        { en: 'in my opinion', ipa: '/ɪn maɪ əˈpɪn.jən/', vi: 'theo ý kiến của tôi', example: 'In my opinion, living here is convenient.' },
      ],
      patterns: [
        {
          en: 'I live in [city]. I enjoy […], because […]. Although […], overall I […]. Next year, I might […].',
          vi: 'Mình sống ở [thành phố]. Mình thích […], vì […]. Mặc dù […], nhìn chung mình […]. Năm tới, có thể mình sẽ […].',
        },
      ],
      pronunciation: [
        {
          sound: 'in my opinion /ɪn maɪ əˈpɪn.jən/',
          tip: {
            vi: 'Opinion nhấn âm 2 PÍN: ơ-PÍN-nhần.',
            en: 'Stress PIN in o-PIN-ion.',
          },
          example: 'in my opinion · overall',
        },
      ],
      audioLines: [
        'I live in Ho Chi Minh City, which is a busy and energetic place.',
        'I really enjoy the street food and friendly people here.',
        'Although the traffic can be heavy during rush hour, the city is very convenient.',
        'Next year, I might take a short trip up north, because I want to see the mountains.',
      ],
      missionSteps: [
        { vi: 'Thu âm bài nói tốt nghiệp A2 dài 4–5 câu của riêng bạn!', en: 'Record your own 4–5 sentence A2 graduation talk!' },
      ],
      voicePromptEn: 'I live in a busy city. Although traffic is heavy, I enjoy the food and friendly people. Next year I might travel more.',
      voicePromptVi: 'Mình sống ở một thành phố nhộn nhịp. Mặc dù kẹt xe, mình thích đồ ăn và con người thân thiện. Năm tới có thể mình sẽ đi du lịch nhiều hơn.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill tốt nghiệp A2 (Phản xạ 5 giây)!', en: 'Day 6: A2 Graduation Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'w86-grad-speed-drill',
      title: { vi: 'Kiểm tra Phản xạ nhanh Tốt nghiệp CEFR A2', en: 'A2 Graduation Speed Drill' },
      subtitle: { vi: '4 câu hỏi phỏng vấn nhanh chuẩn A2 trong 5 giây', en: '4 rapid-fire A2 interview prompts' },
      goal: {
        vi: 'Vượt qua bài kiểm tra phản xạ nhanh cuối khóa với 4 câu hỏi phổ biến nhất ở trình độ A2.',
        en: 'Pass the final rapid-response check on 4 classic A2 interview prompts.',
      },
      intro: {
        vi: '4 câu hỏi phỏng vấn tốt nghiệp A2 — trả lời rõ ràng, đúng cấu trúc trong 5 giây nhé!',
        en: '4 A2 graduation interview prompts—answer clearly and accurately in 5 seconds!',
      },
      vocab: [
        { en: 'definitely', ipa: '/ˈdef.ə.nət.li/', vi: 'chắc chắn rồi', example: 'I definitely want to keep learning!' },
      ],
      patterns: [
        {
          template: 'Direct answer + 1 reason or detail (because / so / if / who)',
          en: 'I definitely want to keep practicing English because it opens up new opportunities.',
          vi: 'Mình chắc chắn muốn tiếp tục luyện tiếng Anh vì nó mở ra nhiều cơ hội mới.',
          note: {
            vi: 'Công thức trả lời phỏng vấn A2: Trả lời trực tiếp + 1 lý do hoặc chi tiết phụ (because / so / if / who).',
            en: 'Give a direct answer followed by one concrete reason or detail.',
          },
        },
      ],
      pronunciation: [
        {
          sound: 'definitely /ˈdef.ə.nət.li/',
          tip: {
            vi: 'ĐÉ-fơ-nợt-li — nói dứt khoát và tự tin.',
            en: 'Speak clearly and steadily: DEF-i-nite-ly.',
          },
          example: 'definitely · probably · because',
        },
      ],
      audioLines: [
        'I definitely want to keep practicing English because it opens up new opportunities!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành cả 4 câu hỏi Speed Drill tốt nghiệp A2.', en: 'Complete all 4 A2 Graduation Speed Drill prompts.' },
      ],
      voicePromptEn: "I enjoy learning English because it's useful at work, and if I keep practicing, I'll reach B1 soon.",
      voicePromptVi: 'Mình thích học tiếng Anh vì nó hữu ích cho công việc, và nếu tiếp tục luyện, mình sẽ sớm đạt B1.',
      nextDayTeaser: { vi: 'Ngày 7: Phỏng vấn Tốt nghiệp CEFR A2 & Nhận chứng nhận!', en: 'Day 7: CEFR A2 Graduation Interview!' },
      speedDrill: [
        { id: 'w86-sd1', promptEn: 'What do you enjoy doing in your free time?', promptVi: 'Bạn thích làm gì vào thời gian rảnh?', sampleAnswerEn: 'I enjoy reading and jogging in the park.', sampleAnswerVi: 'Mình thích đọc sách và chạy bộ trong công viên.', targetSeconds: 4 },
        { id: 'w86-sd2', promptEn: 'What will you do if you have a free day tomorrow?', promptVi: 'Nếu ngày mai được nghỉ, bạn sẽ làm gì?', sampleAnswerEn: "If I'm free tomorrow, I'll visit my family.", sampleAnswerVi: 'Nếu mai rảnh, mình sẽ về thăm gia đình.', targetSeconds: 5 },
        { id: 'w86-sd3', promptEn: 'Name one rule at your workplace or school.', promptVi: 'Nêu 1 quy định ở nơi làm việc hoặc trường học của bạn.', sampleAnswerEn: 'We have to arrive before 9 a.m.', sampleAnswerVi: 'Chúng tôi phải có mặt trước 9 giờ sáng.', targetSeconds: 4 },
        { id: 'w86-sd4', promptEn: 'What is your English goal for the next 6 months?', promptVi: 'Mục tiêu tiếng Anh của bạn trong 6 tháng tới là gì?', sampleAnswerEn: 'I hope to start Level B1 and speak more fluently.', sampleAnswerVi: 'Mình hy vọng bắt đầu Level B1 và nói trôi chảy hơn.', targetSeconds: 5 },
      ],
    },
    {
      dayNumber: 7,
      slug: 'w86-graduation-roleplay',
      title: { vi: 'Tốt nghiệp CEFR A2: Phỏng vấn Giao tiếp Tổng hợp', en: 'CEFR A2 Graduation Interview & Celebration' },
      subtitle: { vi: 'Hội thoại 4 lượt chứng minh năng lực giao tiếp A2 toàn diện', en: '4-turn final A2 graduation conversation' },
      goal: {
        vi: 'Hoàn thành xuất sắc buổi phỏng vấn tốt nghiệp CEFR A2 cùng giám khảo Maya và tự đánh giá năng lực.',
        en: 'Complete the final CEFR A2 graduation interview with examiner Maya and self-assess.',
      },
      intro: {
        vi: 'Xin chúc mừng! Đây là buổi trò chuyện cuối cùng của chặng A1→A2 cùng giám khảo Maya. Hãy tự tin thể hiện tất cả những gì bạn đã luyện suốt 86 tuần qua!',
        en: 'Congratulations! This is your final A1→A2 conversation with examiner Maya. Speak with pride and show everything you built over 86 weeks!',
      },
      vocab: [
        { en: 'ready for B1', ipa: '/ˈred.i fɔːr biː wʌn/', vi: 'sẵn sàng cho trình độ B1', example: "I'm ready for Level B1!" },
      ],
      patterns: [
        {
          en: 'I used to […], but now I can […]. If I [keep practicing], I’ll [reach B1]!',
          vi: 'Trước đây mình từng […], nhưng giờ mình có thể […]. Nếu [tiếp tục luyện], mình sẽ [đạt B1]!',
        },
      ],
      pronunciation: [
        {
          sound: 'ready for B1',
          tip: {
            vi: 'Nhấn RÉ-đi, nối mượt sang for B1.',
            en: 'Stress READ in READ-y.',
          },
          example: 'ready for B1 · proud of my progress',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Congratulations on reaching Week 86! How do you feel about your English today?' },
        { speaker: 'B', text: 'Thank you! Although speaking used to make me nervous, I feel much more confident now.' },
        { speaker: 'A', text: 'That’s wonderful. What can you do in English now that you couldn’t do before?' },
        { speaker: 'B', text: 'I can handle phone calls, explain rules, tell stories, and share my plans—and I’m ready for B1!' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành buổi phỏng vấn tốt nghiệp A2 với Maya và tự chấm điểm!', en: 'Complete your A2 graduation interview with Maya and self-rate!' },
      ],
      voicePromptEn: 'Although speaking used to make me nervous, I feel confident now, and I am ready for Level B1!',
      voicePromptVi: 'Mặc dù trước đây nói tiếng Anh khiến mình hồi hộp, giờ mình tự tin hơn nhiều và sẵn sàng lên Level B1!',
      nextDayTeaser: { vi: 'Chúc mừng tốt nghiệp CEFR A2! Sẵn sàng chinh phục Level B1!', en: 'CEFR A2 Complete! Ready for Level B1!' },
      rolePlay: {
        scenario: { vi: 'Phỏng vấn tốt nghiệp CEFR A2 cùng giám khảo Maya.', en: 'Final CEFR A2 graduation interview with examiner Maya.' },
        partnerName: 'Maya',
        learnerRole: 'Học viên tốt nghiệp A2 (A2 Graduate)',
        lines: [
          { speaker: 'partner', en: 'Welcome to your Week 86 A2 Graduation Interview! Tell me—what do you enjoy doing in your daily life?', vi: 'Chào mừng bạn đến buổi phỏng vấn tốt nghiệp A2 Tuần 86! Kể mình nghe—trong cuộc sống hằng ngày bạn thích làm gì?' },
          { speaker: 'learner', en: 'Thank you! I enjoy cooking at home and exercising, because it helps me stay healthy after work.', vi: 'Cảm ơn cô! Mình thích nấu ăn ở nhà và tập thể dục, vì nó giúp mình khỏe mạnh sau giờ làm.' },
          { speaker: 'partner', en: 'Great! How has your English changed over the past 50 weeks?', vi: 'Tuyệt! Tiếng Anh của bạn đã thay đổi thế nào trong 50 tuần qua?' },
          { speaker: 'learner', en: 'Although I used to feel shy, I decided to practice daily, so now I can talk about plans, rules, and local news smoothly!', vi: 'Mặc dù trước đây mình hay ngại, mình quyết định luyện hằng ngày nên giờ có thể nói về kế hoạch, quy định và tin tức khá trôi chảy!' },
          { speaker: 'partner', en: 'Awesome progress! What will you do next with your English?', vi: 'Tiến bộ tuyệt vời! Sắp tới bạn sẽ làm gì tiếp với tiếng Anh?' },
          { speaker: 'learner', en: "If I keep this daily habit, I'll probably start Level B1 next month and use English more at work!", vi: 'Nếu giữ được thói quen mỗi ngày này, chắc tháng tới mình sẽ học lên Level B1 và dùng tiếng Anh nhiều hơn trong công việc!' },
        ],
      },
      rubricCriteria: [
        { id: 'w86-c1', label: { vi: 'Vận dụng mượt các cấu trúc A2 (từ nối, điều kiện, V-ing/to-V, quy định)', en: 'Used A2 structures smoothly (linkers, conditionals, verb patterns, rules)' }, description: { vi: 'Tự đánh giá mức độ trôi chảy khi thực hành.', en: 'Self-assess your fluency during practice.' }, maxPoints: 5 },
        { id: 'w86-c2', label: { vi: 'Phát âm rõ ràng, tự tin suốt buổi phỏng vấn tốt nghiệp A2', en: 'Clear pronunciation & confidence throughout the A2 interview' }, description: { vi: 'Tự đánh giá mức độ trôi chảy khi thực hành.', en: 'Self-assess your fluency during practice.' }, maxPoints: 5 },
      ],
    },
  ],
});

export const WEEKS_82_TO_86: LessonDay[] = [
  ...WEEK_82,
  ...WEEK_83,
  ...WEEK_84,
  ...WEEK_85,
  ...WEEK_86,
];
