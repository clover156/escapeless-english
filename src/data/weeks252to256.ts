import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_252 = buildWeekLessons({
  weekNumber: 252,
  level: 'Level B1→B2',
  weekTitleVi: 'Khám phá vũ trụ & Trí tò mò khoa học',
  weekTitleEn: 'Space Exploration & Scientific Curiosity',
  days: [
    {
      dayNumber: 1,
      slug: 'why-explore-space',
      title: { vi: 'Vì sao nhân loại khám phá vũ trụ?', en: 'Why Humanity Explores Space' },
      subtitle: { vi: 'curiosity, spin-off, breakthrough, orbit, justify', en: 'Debate the scientific and practical value of space missions' },
      goal: {
        vi: 'Trình bày được những lợi ích gián tiếp (spin-off technologies) và giá trị tri thức của việc khám phá vũ trụ.',
        en: 'Explain both the curiosity-driven and practical spin-off benefits of space exploration.',
      },
      intro: {
        vi: 'Tuần 252 mở ra góc nhìn rộng lớn về Vũ trụ và Trí tò mò khoa học: nhiều người hỏi vì sao tốn tiền phóng tàu vũ trụ khi Trái Đất còn nhiều vấn đề—hôm nay ta học cách trả lời thuyết phục ở mức B2.',
        en: 'Week 252 examines Space Exploration & Scientific Curiosity—including how to answer the classic question of whether space research is worth the investment.',
      },
      vocab: [
        { en: 'spin-off', ipa: '/ˈspɪn.ɑːf/', vi: 'công nghệ phụ sinh (ứng dụng ngược từ nghiên cứu vũ trụ vào đời sống)', example: 'Scratch-resistant lenses and GPS are famous spin-offs from space research.', exampleVi: 'Tròng kính chống trầy và GPS là những công nghệ phụ sinh nổi tiếng từ nghiên cứu vũ trụ.' },
        { en: 'breakthrough', ipa: '/ˈbreɪk.θruː/', vi: 'bước đột phá', example: 'Basic curiosity often leads to unexpected medical breakthroughs.', exampleVi: 'Trí tò mò thuần túy thường dẫn đến những bước đột phá y học bất ngờ.' },
        { en: 'orbit', ipa: '/ˈɔːr.bɪt/', vi: 'quỹ đạo / bay quanh quỹ đạo', example: 'Weather satellites in orbit warn millions of people before storms hit.', exampleVi: 'Vệ tinh thời tiết trên quỹ đạo cảnh báo hàng triệu người trước khi bão đổ bộ.' },
        { en: 'curiosity', ipa: '/ˌkjʊr.iˈɑː.sə.t̬i/', vi: 'trí tò mò, khát khao tìm hiểu', example: 'Scientific curiosity pushes engineers to solve problems once thought impossible.', exampleVi: 'Trí tò mò khoa học thúc đẩy kỹ sư giải quyết những bài toán từng bị cho là bất khả thi.' },
        { en: 'horizon', ipa: '/həˈraɪ.zən/', vi: 'chân trời, tầm nhìn', example: 'Astronomy expands our intellectual horizon beyond daily routines.', exampleVi: 'Thiên văn học mở rộng tầm nhìn trí tuệ của chúng ta vượt ra ngoài nhịp sống thường nhật.' },
      ],
      patterns: [
        {
          en: 'Far from [being a waste of money], [space research] produces [everyday spin-offs] that [benefit life on Earth].',
          vi: 'Hoàn toàn không phải [lãng phí tiền bạc], [nghiên cứu vũ trụ] tạo ra [nhiều công nghệ ứng dụng] giúp [ích cho đời sống trên Trái Đất].',
          note: { vi: 'Cụm "Far from + V-ing" bác bỏ định kiến một cách lịch sự và sắc bén ở trình độ B2.', en: '"Far from + V-ing" is a polished B2 way to counter a misconception.' },
        },
      ],
      pronunciation: [
        {
          sound: 'curiosity /ˌkjʊr.iˈɑː.sə.t̬i/',
          ipa: '/ˌkjʊr.iˈɑː.sə.t̬i/',
          tip: { vi: 'Nhấn âm 3 OS: kyoo-ri-Ó-sờ-đi.', en: 'Stress OS: kyoor-ee-OS-uh-tee.' },
          example: 'curiosity · horizon · breakthrough',
        },
      ],
      audioLines: [
        'People sometimes ask why governments fund space missions when Earth still faces urgent challenges.',
        'Yet far from ignoring Earth, space exploration transforms how we understand and protect our own planet.',
        'Satellites in orbit track deforestation, monitor droughts, and guide emergency rescue teams.',
        'Moreover, solving extreme engineering hurdles has produced everyday spin-offs—from water filters to medical imaging.',
        'At its core, scientific curiosity widens our horizon and drives breakthroughs we cannot predict in advance.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu và chú ý cấu trúc "Far from + V-ing".', en: 'Listen to the 5 lines, noting "Far from + V-ing".' },
        { vi: 'Thu âm 3 câu nêu 1 lợi ích thực tế của công nghệ vũ trụ trên Trái Đất.', en: 'Record 3 sentences on one practical Earth benefit of space technology.' },
      ],
      voicePromptEn: 'Far from ignoring Earth, space exploration produces everyday spin-offs and satellites that monitor our climate.',
      voicePromptVi: 'Không hề bỏ quên Trái Đất, khám phá vũ trụ tạo ra công nghệ ứng dụng hằng ngày và vệ tinh theo dõi khí hậu.',
      nextDayTeaser: { vi: 'Ngày 2: Kính viễn vọng & Cách khoa học nhìn ngược dòng thời gian!', en: 'Day 2: Space Telescopes & Looking Back in Time!' },
    },
    {
      dayNumber: 2,
      slug: 'telescopes-observing-universe',
      title: { vi: 'Kính viễn vọng & Quan sát vũ trụ sơ khai', en: 'Telescopes & Observing Deep Time' },
      subtitle: { vi: 'telescope, light-year, infrared, atmospheric, reveal', en: 'Understand how telescopes capture ancient light from distant galaxies' },
      goal: {
        vi: 'Nghe hiểu cách kính viễn vọng không gian quan sát ánh sáng cổ đại và khí quyển ngoại hành tinh.',
        en: 'Understand how space telescopes analyze ancient infrared light and exoplanet atmospheres.',
      },
      intro: {
        vi: 'Ánh sáng từ các thiên hà xa xôi mất hàng tỷ năm để đến Trái Đất—nghĩa là nhìn sâu vào vũ trụ cũng là nhìn ngược về quá khứ. Hôm nay ta nghe giải thích cơ chế thú vị này.',
        en: 'Light from distant galaxies takes billions of years to reach us—meaning telescopes act like time machines.',
      },
      vocab: [
        { en: 'light-year', ipa: '/ˈlaɪt.jɪr/', vi: 'năm ánh sáng (đơn vị đo khoảng cách)', example: 'A light-year measures distance, not time—about nine trillion kilometers.', exampleVi: 'Năm ánh sáng đo khoảng cách chứ không phải thời gian—khoảng chín nghìn tỷ km.' },
        { en: 'infrared', ipa: '/ˌɪn.frəˈred/', vi: 'tia hồng ngoại', example: 'Infrared sensors can peer through thick clouds of cosmic dust.', exampleVi: 'Cảm biến hồng ngoại có thể nhìn xuyên qua những đám mây bụi vũ trụ dày đặc.' },
        { en: 'atmosphere', ipa: '/ˈæt.məs.fɪr/', vi: 'bầu khí quyển', example: 'Scientists study starlight passing through a planet’s atmosphere to detect water.', exampleVi: 'Các nhà khoa học phân tích ánh sáng sao đi qua khí quyển hành tinh để tìm dấu vết nước.' },
        { en: 'reveal', ipa: '/rɪˈviːl/', vi: 'hé lộ, tiết lộ', example: 'New images reveal galaxies forming earlier than astronomers expected.', exampleVi: 'Những hình ảnh mới hé lộ các thiên hà hình thành sớm hơn dự đoán của nhà thiên văn.' },
      ],
      patterns: [
        {
          en: 'Because [light travels at a finite speed], observing [distant stars] lets us [look back in time].',
          vi: 'Vì [ánh sáng truyền đi với tốc độ hữu hạn], việc quan sát [các ngôi sao xa xôi] giúp ta [nhìn ngược về quá khứ].',
        },
      ],
      pronunciation: [
        {
          sound: 'infrared /ˌɪn.frəˈred/',
          ipa: '/ˌɪn.frəˈred/',
          tip: { vi: 'Nhấn âm cuối RED: in-frờ-RÉD.', en: 'Stress RED: in-fruh-RED.' },
          example: 'infrared · atmosphere · reveal',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I keep reading that space telescopes let astronomers "look back in time." How does that work?' },
        { speaker: 'B', text: 'Light travels fast, but space is vast. If a galaxy is a billion light-years away, its light took a billion years to reach us.' },
        { speaker: 'A', text: 'So we are seeing it as it looked a billion years ago?' },
        { speaker: 'B', text: 'Exactly! And infrared cameras can pierce cosmic dust to reveal early galaxies and even analyze an exoplanet’s atmosphere.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu quiz.', en: 'Listen and answer the 2 quiz items.' },
        { vi: 'Giải thích ngắn gọn khái niệm "light-year" bằng tiếng Anh.', en: 'Briefly explain what a "light-year" measures in English.' },
      ],
      voicePromptEn: 'Because light takes time to cross vast distances, infrared telescopes reveal galaxies as they looked billions of years ago.',
      voicePromptVi: 'Vì ánh sáng cần thời gian vượt qua khoảng cách khổng lồ, kính hồng ngoại hé lộ các thiên hà từ hàng tỷ năm trước.',
      nextDayTeaser: { vi: 'Ngày 3: Rác vũ trụ & Đạo đức ngoài Trái Đất!', en: 'Day 3: Space Debris & Orbital Sustainability!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w252d2-q1',
            question: { vi: 'Tại sao kính viễn vọng không gian được ví như cỗ máy nhìn về quá khứ?', en: 'Why do space telescopes let astronomers look back in time?' },
            options: ['Light from distant galaxies takes billions of years to arrive', 'Telescopes spin backward', 'Stars stop shining'],
            correctIndex: 0,
            explanation: { vi: 'Ánh sáng từ các thiên hà xa mất hàng tỷ năm mới tới được chúng ta.', en: 'Light from distant galaxies takes billions of years to reach Earth.' },
          },
          {
            id: 'w252d2-q2',
            question: { vi: 'Cảm biến hồng ngoại (infrared) có lợi thế gì?', en: 'What advantage do infrared sensors offer?' },
            options: ['They pierce through cosmic dust', 'They speed up rockets', 'They cool down the sun'],
            correctIndex: 0,
            explanation: { vi: 'Nhìn xuyên qua các đám mây bụi vũ trụ.', en: 'They can pierce thick clouds of cosmic dust.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'space-debris-sustainability',
      title: { vi: 'Rác vũ trụ & Tính bền vững trên quỹ đạo', en: 'Space Debris & Orbital Sustainability' },
      subtitle: { vi: 'debris, collision, congestion, deorbit, accountability', en: 'Evaluate the growing problem of crowded orbits' },
      goal: {
        vi: 'Phân tích được rủi ro từ rác vũ trụ và đề xuất trách nhiệm của các đơn vị phóng vệ tinh.',
        en: 'Analyze the risks of space debris and discuss orbital accountability.',
      },
      intro: {
        vi: 'Hàng chục nghìn mảnh vỡ nhỏ đang bay quanh Trái Đất với tốc độ nhanh hơn đạn bắn. Hôm nay ta bàn về bài toán rác vũ trụ (space debris).',
        en: 'Tens of thousands of fragments orbit Earth faster than bullets. Today we examine orbital congestion and space debris.',
      },
      vocab: [
        { en: 'debris', ipa: '/dəˈbriː/', vi: 'mảnh vỡ, rác (âm s câm)', example: 'Even a tiny fleck of paint in orbit can damage a satellite.', exampleVi: 'Ngay cả một mảnh sơn nhỏ trên quỹ đạo cũng có thể làm hỏng vệ tinh.' },
        { en: 'collision', ipa: '/kəˈlɪʒ.ən/', vi: 'sự va chạm', example: 'One major collision can create thousands of new fragments.', exampleVi: 'Một vụ va chạm lớn có thể tạo ra hàng nghìn mảnh vỡ mới.' },
        { en: 'congestion', ipa: '/kənˈdʒes.tʃən/', vi: 'tình trạng tắc nghẽn, quá tải', example: 'Satellite congestion makes tracking orbits much harder.', exampleVi: 'Tình trạng quá tải vệ tinh khiến việc theo dõi quỹ đạo khó khăn hơn nhiều.' },
        { en: 'accountability', ipa: '/əˌkaʊn.t̬əˈbɪl.ə.t̬i/', vi: 'trách nhiệm giải trình', example: 'International rules should require accountability for removing dead satellites.', exampleVi: 'Quy định quốc tế cần yêu cầu trách nhiệm thu hồi vệ tinh hết hạn.' },
      ],
      patterns: [
        {
          en: 'Without [clear accountability for deorbiting old satellites], [orbital congestion] could [trigger dangerous collisions].',
          vi: 'Nếu thiếu [trách nhiệm rõ ràng trong việc đưa vệ tinh cũ khỏi quỹ đạo], [tình trạng quá tải quỹ đạo] có thể [gây ra các vụ va chạm nguy hiểm].',
        },
      ],
      pronunciation: [
        {
          sound: 'debris /dəˈbriː/',
          ipa: '/dəˈbriː/',
          tip: { vi: 'Âm "s" cuối bị câm! Đọc là đờ-BRII.', en: 'Silent "s" at the end: duh-BREE.' },
          example: 'debris · collision · congestion',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Did you hear that satellites have to dodge fragments of old rockets almost every day?' },
        { speaker: 'B', text: 'Yes, space debris is becoming a serious traffic problem in low Earth orbit.' },
        { speaker: 'A', text: 'What is the worst-case scenario if orbital congestion keeps rising?' },
        { speaker: 'B', text: 'A chain reaction of collisions—that is why companies need accountability to safely deorbit retired satellites.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu quiz.', en: 'Listen and answer the 2 quiz items.' },
        { vi: 'Luyện phát âm chuẩn "debris" (âm s câm) trong câu.', en: 'Practice "debris" with a silent "s" in a sentence.' },
      ],
      voicePromptEn: 'Without strict accountability for retired satellites, orbital congestion and space debris could trigger dangerous collisions.',
      voicePromptVi: 'Nếu thiếu trách nhiệm chặt chẽ với vệ tinh hết hạn, quá tải quỹ đạo và rác vũ trụ có thể gây va chạm nguy hiểm.',
      nextDayTeaser: { vi: 'Ngày 4: Thất bại khoa học & Vai trò của giả thuyết sai!', en: 'Day 4: Productive Failure & How Science Self-Corrects!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w252d3-q1',
            question: { vi: 'Kịch bản xấu nhất nếu tình trạng quá tải quỹ đạo tiếp tục tăng là gì?', en: 'What is the worst-case scenario if orbital congestion keeps rising?' },
            options: ['A chain reaction of collisions', 'Satellites falling silently into oceans', 'Longer daylight hours'],
            correctIndex: 0,
            explanation: { vi: 'Một chuỗi phản ứng va chạm liên hoàn giữa các mảnh vỡ.', en: 'A chain reaction of collisions.' },
          },
          {
            id: 'w252d3-q2',
            question: { vi: 'Các công ty cần chịu trách nhiệm gì với vệ tinh hết hạn?', en: 'What accountability do satellite companies need?' },
            options: ['Safely deorbiting retired satellites', 'Painting them bright white', 'Launching twice as many'],
            correctIndex: 0,
            explanation: { vi: 'Đưa các vệ tinh đã ngừng hoạt động ra khỏi quỹ đạo an toàn.', en: 'Safely deorbiting retired satellites.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'scientific-curiosity-trial-error',
      title: { vi: 'Trí tò mò khoa học & Giá trị của phép thử sai', en: 'Curiosity, Hypotheses & Productive Failure' },
      subtitle: { vi: 'hypothesis, trial and error, unexpected, revise, humble', en: 'Discuss why wrong predictions still move science forward' },
      goal: {
        vi: 'Giải thích được cách khoa học tự sửa sai thông qua giả thuyết, thực nghiệm và khiêm tốn trí tuệ.',
        en: 'Explain how science progresses through testing hypotheses, revising errors, and intellectual humility.',
      },
      intro: {
        vi: 'Khoa học không phải là luôn đúng ngay từ đầu—mà là sẵn sàng kiểm chứng giả thuyết và sửa lại khi dữ liệu lên tiếng. Hôm nay ta học cách diễn đạt tinh thần khoa học này.',
        en: 'Science is not about being right the first time—it is about testing hypotheses and revising them when evidence surprises us.',
      },
      vocab: [
        { en: 'hypothesis', ipa: '/haɪˈpɑː.θə.sɪs/', vi: 'giả thuyết', example: 'A good experiment tests a clear hypothesis against real data.', exampleVi: 'Một thí nghiệm tốt kiểm chứng giả thuyết rõ ràng bằng dữ liệu thực tế.' },
        { en: 'revise', ipa: '/rɪˈvaɪz/', vi: 'chỉnh sửa, cập nhật lại', example: 'Scientists revise their models whenever stronger evidence appears.', exampleVi: 'Các nhà khoa học cập nhật mô hình mỗi khi có bằng chứng mạnh hơn.' },
        { en: 'trial and error', ipa: '/ˈtraɪ.əl ænd ˈer.ɚ/', vi: 'thử và sai', example: 'Rocket engineering relies heavily on disciplined trial and error.', exampleVi: 'Kỹ thuật tên lửa dựa rất nhiều vào quá trình thử và sai có kỷ luật.' },
        { en: 'intellectually humble', ipa: '/ˌɪn.t̬əlˈek.tʃu.ə.li ˈhʌm.bəl/', vi: 'khiêm tốn về mặt trí tuệ (sẵn sàng nhận mình sai)', example: 'Being intellectually humble is a strength, not a weakness, in research.', exampleVi: 'Khiêm tốn trí tuệ là điểm mạnh chứ không phải điểm yếu trong nghiên cứu.' },
      ],
      patterns: [
        {
          en: 'When an experiment disproves a [hypothesis], researchers [revise their theory] rather than [hiding the result].',
          vi: 'Khi thí nghiệm bác bỏ một [giả thuyết], nhà nghiên cứu [cập nhật lý thuyết] thay vì [giấu kết quả].',
        },
      ],
      pronunciation: [
        {
          sound: 'hypothesis /haɪˈpɑː.θə.sɪs/',
          ipa: '/haɪˈpɑː.θə.sɪs/',
          tip: { vi: 'Nhấn âm 2 POTH: hai-PÓ-thờ-sịs.', en: 'Stress POTH: hy-POTH-uh-sis.' },
          example: 'hypothesis · revise · trial and error',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'If a space test fails or an experiment gives the opposite result, is that wasted effort?' },
        { speaker: 'B', text: 'Not at all. Disproving a hypothesis narrows down what is actually true.' },
        { speaker: 'A', text: 'So science moves forward through trial and error?' },
        { speaker: 'B', text: 'Yes—staying intellectually humble lets researchers revise their models whenever the data surprises them.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu quiz.', en: 'Listen and answer the 2 quiz items.' },
        { vi: 'Nói 1 câu về lý do sự khiêm tốn trí tuệ giúp ta học nhanh hơn.', en: 'Say 1 sentence about why intellectual humility helps us learn faster.' },
      ],
      voicePromptEn: 'When data disproves a hypothesis, staying intellectually humble helps us revise our thinking and learn faster.',
      voicePromptVi: 'Khi dữ liệu bác bỏ giả thuyết, giữ sự khiêm tốn trí tuệ giúp ta chỉnh sửa tư duy và học nhanh hơn.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói 1–2 phút về Khám phá vũ trụ & Tinh thần khoa học!', en: 'Day 5: 1–2 minute talk on Space & Scientific Curiosity!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w252d4-q1',
            question: { vi: 'Theo người B, bác bỏ một giả thuyết mang lại giá trị gì?', en: 'According to Speaker B, why is disproving a hypothesis valuable?' },
            options: ['It narrows down what is actually true', 'It ends all research', 'It proves data is useless'],
            correctIndex: 0,
            explanation: { vi: 'Giúp thu hẹp phạm vi tìm kiếm để tiến gần sự thật hơn.', en: 'It narrows down what is actually true.' },
          },
          {
            id: 'w252d4-q2',
            question: { vi: 'Sự khiêm tốn trí tuệ giúp nhà nghiên cứu làm gì?', en: 'What does intellectual humility help researchers do?' },
            options: ['Revise their models when surprised by data', 'Ignore unexpected results', 'Avoid experiments'],
            correctIndex: 0,
            explanation: { vi: 'Sẵn sàng cập nhật mô hình khi dữ liệu mang lại bất ngờ.', en: 'Revise their models whenever the data surprises them.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'week252-space-curiosity-talk',
      title: { vi: 'Tổng hợp: Giá trị của Vũ trụ & Trí tò mò', en: 'Review: Space Exploration & Curiosity' },
      subtitle: { vi: 'Kết hợp spin-off, quan sát vũ trụ, rác quỹ đạo và tinh thần thử-sai', en: 'Synthesize Week 252 into a cohesive 1–2 minute talk' },
      goal: {
        vi: 'Trình bày mạch lạc 1–2 phút về giá trị của khám phá vũ trụ và trách nhiệm giữ quỹ đạo bền vững.',
        en: 'Deliver a 1–2 minute talk balancing the value of space curiosity with orbital responsibility.',
      },
      intro: {
        vi: 'Ngày 5 tổng hợp toàn bộ tuần 252 thành bài nói B2 sắc sảo: từ lợi ích trên Trái Đất đến bài toán rác vũ trụ và tinh thần khiêm tốn trước dữ liệu.',
        en: 'Bring Week 252 together: Earth spin-offs, deep-space telescopes, orbital sustainability, and scientific humility.',
      },
      vocab: [
        { en: 'stewardship', ipa: '/ˈstuː.ɚd.ʃɪp/', vi: 'sự quản lý có trách nhiệm', example: 'Exploring orbit requires responsible stewardship of space.', exampleVi: 'Khám phá quỹ đạo đòi hỏi sự quản lý không gian có trách nhiệm.' },
      ],
      patterns: [
        {
          en: 'As [humanity pushes into deeper space], we must balance [bold curiosity] with [responsible stewardship].',
          vi: 'Khi [nhân loại tiến sâu hơn vào vũ trụ], ta cần cân bằng giữa [trí tò mò táo bạo] và [sự quản lý có trách nhiệm].',
        },
      ],
      pronunciation: [
        {
          sound: 'curiosity · debris · hypothesis',
          ipa: '/ˌkjʊr.iˈɑː.sə.t̬i · dəˈbriː · haɪˈpɑː.θə.sɪs/',
          tip: { vi: 'Giữ rõ âm /s/ câm ở "debris" và nhấn đúng trọng âm.', en: 'Keep "s" silent in "debris" and stress clearly.' },
          example: 'curiosity · debris · hypothesis',
        },
      ],
      audioLines: [
        'Far from being a luxury, space exploration reflects humanity’s deepest scientific curiosity.',
        'Infrared telescopes let us peer across millions of light-years, revealing how galaxies and atmospheres evolved.',
        'Closer to home, orbital satellites guide climate tracking and produce spin-offs that improve daily life.',
        'At the same time, growing orbital congestion reminds us that space debris demands strict accountability.',
        'Ultimately, whether testing a hypothesis in a lab or launching a probe, progress comes from disciplined trial and error—and staying humble enough to revise what we thought we knew.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần để nắm cách chuyển ý mượt mà.', en: 'Listen twice to follow the transitions.' },
        { vi: 'Nói 60–90 giây về lý do nên đầu tư vào khoa học vũ trụ có trách nhiệm.', en: 'Speak for 60–90 seconds on responsible space exploration.' },
      ],
      voicePromptEn: 'We must balance scientific curiosity with responsible stewardship so orbital debris does not threaten future breakthroughs.',
      voicePromptVi: 'Ta cần cân bằng trí tò mò khoa học với sự quản lý có trách nhiệm để rác vũ trụ không đe dọa các đột phá tương lai.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ nhanh về Vũ trụ & Khoa học!', en: 'Day 6: Speed Drill on Space & Curiosity!' },
    },
    {
      dayNumber: 6,
      slug: 'week252-speed-drill',
      title: { vi: 'Phản xạ nhanh: Vũ trụ & Trí tò mò', en: 'Speed Drill: Space & Curiosity' },
      subtitle: { vi: 'Trả lời chắc chắn trong 5–6 giây', en: 'Respond smoothly in 5–6 seconds' },
      goal: {
        vi: 'Phản xạ nhanh về spin-off, năm ánh sáng, rác vũ trụ và tinh thần thử-sai.',
        en: 'Answer prompts on space spin-offs, light-years, debris, and scientific humility.',
      },
      intro: {
        vi: 'Trả lời dứt khoát bằng 1 ý chính sắc nét và 1 ví dụ hoặc lý do.',
        en: 'Deliver one clear point plus a brief reason or example.',
      },
      vocab: [
        { en: 'frontier', ipa: '/frʌnˈtɪr/', vi: 'biên giới mới, lĩnh vực tiên phong', example: 'Deep-sea and deep-space research are both scientific frontiers.', exampleVi: 'Nghiên cứu đáy biển sâu và không gian sâu đều là những biên giới khoa học.' },
      ],
      patterns: [
        {
          en: 'Space missions are worth funding because [they drive breakthroughs and protect Earth from orbit].',
          vi: 'Các sứ mệnh vũ trụ đáng được tài trợ vì [chúng thúc đẩy đột phá và bảo vệ Trái Đất từ quỹ đạo].',
        },
      ],
      pronunciation: [
        {
          sound: 'orbit · infrared · accountability',
          ipa: '/ˈɔːr.bɪt · ˌɪn.frəˈred · əˌkaʊn.t̬əˈbɪl.ə.t̬i/',
          tip: { vi: 'Phát âm rõ các cụm từ đa âm tiết.', en: 'Articulate multisyllabic words clearly.' },
          example: 'orbit · infrared · accountability',
        },
      ],
      audioLines: [
        'Is space research worth the cost? Yes—it gives us weather satellites, medical spin-offs, and a wider scientific horizon!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng thời gian.', en: 'Complete all 5 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'Space missions expand our scientific horizon while delivering practical spin-offs on Earth.',
      voicePromptVi: 'Các sứ mệnh vũ trụ mở rộng chân trời khoa học đồng thời mang lại công nghệ ứng dụng thiết thực trên Trái Đất.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai tranh luận thân thiện về ngân sách nghiên cứu vũ trụ!', en: 'Day 7: Role-play debating space funding with a skeptical friend!' },
      speedDrill: [
        {
          id: 'w252-sd1',
          questionEn: 'What are spin-off technologies from space exploration?',
          questionVi: 'Công nghệ phụ sinh từ khám phá vũ trụ là gì?',
          responseSeconds: 6,
          modelAnswerEn: 'Everyday innovations—like GPS, water filters, and medical imaging—originally developed for space missions.',
          hintVi: 'Nêu ví dụ GPS, lọc nước hoặc y tế.',
        },
        {
          id: 'w252-sd2',
          questionEn: 'What does a light-year actually measure?',
          questionVi: 'Năm ánh sáng thực chất đo cái gì?',
          responseSeconds: 5,
          modelAnswerEn: 'It measures distance—how far light travels in one year—not time.',
          hintVi: 'Nhấn mạnh đo khoảng cách, không phải thời gian.',
        },
        {
          id: 'w252-sd3',
          questionEn: 'Why is space debris dangerous for active satellites?',
          questionVi: 'Tại sao rác vũ trụ lại nguy hiểm cho các vệ tinh đang hoạt động?',
          responseSeconds: 6,
          modelAnswerEn: 'Because fragments travel at extreme speeds, so even tiny collisions can cause major damage.',
          hintVi: 'Dùng "collision" và tốc độ cực cao.',
        },
        {
          id: 'w252-sd4',
          questionEn: 'Why is disproving a hypothesis still useful in science?',
          questionVi: 'Tại sao bác bỏ một giả thuyết vẫn có ích trong khoa học?',
          responseSeconds: 5,
          modelAnswerEn: 'It rules out wrong ideas and pushes researchers to revise their models closer to truth.',
          hintVi: 'Dùng "revise".',
        },
        {
          id: 'w252-sd5',
          questionEn: 'How do satellites in orbit help people on Earth daily?',
          questionVi: 'Vệ tinh trên quỹ đạo giúp con người trên Trái Đất hằng ngày thế nào?',
          responseSeconds: 5,
          modelAnswerEn: 'They track storms, monitor climate changes, and support navigation and emergency rescues.',
          hintVi: 'Nêu dự báo bão, khí hậu hoặc định vị.',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week252-roleplay',
      title: { vi: 'Nhập vai: Tranh luận về Ngân sách Vũ trụ', en: 'Role-Play: Is Space Funding Worth It?' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng bạn thân Khoa có góc nhìn hoài nghi', en: '8-turn friendly debate with skeptical friend Khoa' },
      goal: {
        vi: 'Trình bày quan điểm ủng hộ nghiên cứu vũ trụ một cách cân bằng, có dẫn chứng thực tế.',
        en: 'Present a balanced, evidence-based case for space research while acknowledging Earth priorities.',
      },
      intro: {
        vi: 'Bạn thân Khoa cho rằng chi tiền cho kính viễn vọng và tên lửa là xa rời thực tế. Hãy lắng nghe và phản hồi thuyết phục bằng ví dụ spin-off, vệ tinh khí hậu và tinh thần khoa học!',
        en: 'Your friend Khoa thinks space budgets ignore real problems on Earth. Respond tactfully with spin-offs, climate satellites, and orbital accountability.',
      },
      vocab: [
        { en: 'false choice', ipa: '/fɔːls tʃɔɪs/', vi: 'sự lựa chọn giả tạo (ép phải chọn 1 trong 2 dù cả hai đều bổ trợ nhau)', example: 'Framing Earth vs. space as opposites is a false choice.', exampleVi: 'Đặt Trái Đất và vũ trụ đối lập nhau là một sự lựa chọn giả tạo.' },
      ],
      patterns: [
        {
          en: 'Framing it as [Earth versus space] is a [false choice], because [space research directly equips us to protect Earth].',
          vi: 'Đặt vấn đề theo kiểu [Trái Đất đối đầu vũ trụ] là một [lựa chọn giả tạo], vì [nghiên cứu vũ trụ trực tiếp trang bị công cụ bảo vệ Trái Đất].',
        },
      ],
      pronunciation: [
        {
          sound: 'curiosity · debris · breakthrough',
          ipa: '/ˌkjʊr.iˈɑː.sə.t̬i · dəˈbriː · ˈbreɪk.θruː/',
          tip: { vi: 'Giữ giọng điềm tĩnh, công nhận phần hợp lý của người nghe trước khi phản biện.', en: 'Acknowledge the other side before countering.' },
          example: 'curiosity · debris · breakthrough',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Why spend billions on space telescopes when Earth has climate and health challenges?' },
        { speaker: 'B', text: 'I get that concern, yet it is a false choice—satellites in orbit actually track climate change and disasters.' },
        { speaker: 'A', text: 'Still, what about all the rockets cluttering orbit?' },
        { speaker: 'B', text: 'You are right about space debris—we definitely need stricter accountability for deorbiting old hardware.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Khoa.', en: 'Complete the 8-turn role-play with Khoa.' },
      ],
      voicePromptEn: 'Framing Earth versus space as opposites is a false choice, because orbital science protects our planet.',
      voicePromptVi: 'Đặt Trái Đất đối lập với vũ trụ là lựa chọn giả tạo, vì khoa học quỹ đạo trực tiếp bảo vệ hành tinh chúng ta.',
      nextDayTeaser: { vi: 'Tuần 253: Hiểu lầm dinh dưỡng vs. Bằng chứng khoa học!', en: 'Week 253: Nutrition Myths vs. Evidence!' },
      rolePlay: {
        scenario: { vi: 'Tranh luận thân thiện tại quán cà phê với Khoa về việc có nên đầu tư cho khám phá vũ trụ hay không.', en: 'Friendly café debate with Khoa on whether space exploration deserves public funding.' },
        partnerName: 'Khoa',
        learnerRole: 'Người yêu khoa học lập luận cân bằng (Balanced Science Advocate)',
        lines: [
          { speaker: 'partner', en: 'Honestly, I think space budgets are a luxury. Why look at distant galaxies when we have climate and health issues right here?', vi: 'Thật lòng mình thấy ngân sách vũ trụ hơi xa xỉ. Sao phải ngắm thiên hà xa xôi khi ngay đây vẫn còn bao nhiêu vấn đề khí hậu và sức khỏe?' },
          { speaker: 'learner', en: 'I understand why it looks that way, yet Earth versus space is a false choice—orbiting satellites directly track climate shifts and storms.', vi: 'Mình hiểu sao bạn nghĩ vậy, nhưng đặt Trái Đất đối lập vũ trụ là lựa chọn giả tạo—vệ tinh trên quỹ đạo trực tiếp theo dõi biến đổi khí hậu và bão lũ đấy.', hint: { vi: 'Dùng "false choice" và "orbit".', en: 'Use "false choice" and "orbit".' } },
          { speaker: 'partner', en: 'Okay, weather satellites make sense. What about deep-space telescopes, though? How do they help normal people?', vi: 'Được, vệ tinh thời tiết thì hợp lý. Nhưng còn kính viễn vọng không gian sâu thì sao? Chúng giúp gì cho người bình thường?' },
          { speaker: 'learner', en: 'Far from being purely abstract, solving extreme space challenges creates everyday spin-offs—like water filtration, GPS, and medical imaging breakthroughs.', vi: 'Không hề trừu tượng suông đâu—giải quyết bài toán vũ trụ khắc nghiệt tạo ra nhiều công nghệ ứng dụng như lọc nước, GPS và đột phá chẩn đoán hình ảnh y tế.', hint: { vi: 'Dùng "far from", "spin-offs", "breakthroughs".', en: 'Use "far from", "spin-offs", and "breakthroughs".' } },
          { speaker: 'partner', en: 'Fair point. Still, I worry private companies are filling the sky with junk.', vi: 'Có lý. Nhưng tôi vẫn lo các công ty tư nhân đang lấp đầy bầu trời bằng rác vũ trụ.' },
          { speaker: 'learner', en: 'I completely agree on that risk—growing orbital congestion and space debris require strict international accountability to deorbit old satellites.', vi: 'Mình hoàn toàn đồng ý về rủi ro đó—tắc nghẽn quỹ đạo và rác vũ trụ đòi hỏi trách nhiệm quốc tế chặt chẽ để thu hồi vệ tinh cũ.', hint: { vi: 'Đồng tình phần hợp lý + dùng "debris", "congestion", "accountability".', en: 'Agree and use "debris", "congestion", "accountability".' } },
          { speaker: 'partner', en: 'And what if a billion-dollar mission fails or disproves what scientists expected?', vi: 'Thế nếu một sứ mệnh trị giá cả tỷ đô thất bại, hoặc cho kết quả ngược với dự đoán của các nhà khoa học thì sao?' },
          { speaker: 'learner', en: 'In science, even a disproved hypothesis moves us forward—trial and error pushes us to revise our models and widens our horizon.', vi: 'Trong khoa học, ngay cả một giả thuyết bị bác bỏ cũng đưa ta tiến lên—thử và sai buộc ta cập nhật mô hình và mở rộng chân trời tri thức.', hint: { vi: 'Dùng "hypothesis", "trial and error", "revise", "horizon".', en: 'Use "hypothesis", "trial and error", "revise", and "horizon".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w252-c1', label: { vi: 'Phản biện khéo & nêu lợi ích thực tế', en: 'Countered misconception with practical examples' }, description: { vi: 'Dùng chuẩn "false choice", "spin-offs", "orbit", "breakthroughs".', en: 'Cited real-world spin-offs and satellite benefits.' }, maxPoints: 5 },
        { id: 'w252-c2', label: { vi: 'Thừa nhận rủi ro rác vũ trụ & tinh thần thử-sai', en: 'Addressed space debris & scientific trial-and-error' }, description: { vi: 'Nêu được "debris", "accountability", "hypothesis", "revise".', en: 'Balanced curiosity with orbital responsibility.' }, maxPoints: 5 },
        { id: 'w252-c3', label: { vi: 'Phát âm chuẩn & ngữ điệu tôn trọng', en: 'Clear pronunciation & respectful tone' }, description: { vi: 'Phát âm đúng "debris" (âm s câm), "curiosity", "hypothesis".', en: 'Accurate stress and diplomatic phrasing.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_253 = buildWeekLessons({
  weekNumber: 253,
  level: 'Level B1→B2',
  weekTitleVi: 'Hiểu lầm dinh dưỡng vs. Bằng chứng khoa học',
  weekTitleEn: 'Nutrition Myths vs. Evidence',
  days: [
    {
      dayNumber: 1,
      slug: 'diet-myths-vs-evidence',
      title: { vi: 'Trào lưu ăn kiêng vs. Bằng chứng dinh dưỡng', en: 'Diet Trends vs. Nutrition Science' },
      subtitle: { vi: 'nutrition, fad diet, balanced, misconception, evidence', en: 'Separate viral diet claims from long-term nutritional evidence' },
      goal: {
        vi: 'Phân tích được vì sao các chế độ ăn kiêng theo trào lưu (fad diets) thường thiếu bền vững so với dinh dưỡng cân bằng.',
        en: 'Explain why restrictive fad diets rarely outperform balanced, evidence-based eating.',
      },
      intro: {
        vi: 'Tuần 253 giúp bạn dùng tiếng Anh B2 để bóc tách các hiểu lầm dinh dưỡng phổ biến trên mạng xã hội và nói về chế độ ăn dựa trên bằng chứng.',
        en: 'Week 253 unpacks popular nutrition myths—from "detox" teas to demonizing entire food groups—using clear scientific language.',
      },
      vocab: [
        { en: 'fad diet', ipa: '/fæd ˈdaɪ.ət/', vi: 'chế độ ăn kiêng theo trào lưu nhất thời', example: 'Extreme fad diets promise quick results but rarely last.', exampleVi: 'Các chế độ ăn kiêng theo trào lưu hứa hẹn kết quả nhanh nhưng hiếm khi bền.' },
        { en: 'misconception', ipa: '/ˌmɪs.kənˈsep.ʃən/', vi: 'hiểu lầm phổ biến', example: 'A common misconception is that all fats are harmful.', exampleVi: 'Một hiểu lầm phổ biến là mọi chất béo đều có hại.' },
        { en: 'nutrient-dense', ipa: '/ˈnuː.tri.ənt dens/', vi: 'giàu dưỡng chất', example: 'Whole foods are far more nutrient-dense than sugary snacks.', exampleVi: 'Thực phẩm nguyên bản giàu dưỡng chất hơn nhiều so với đồ ăn vặt nhiều đường.' },
        { en: 'moderation', ipa: '/ˌmɑː.dəˈreɪ.ʃən/', vi: 'sự điều độ, vừa phải', example: 'Long-term health depends more on moderation than strict bans.', exampleVi: 'Sức khỏe lâu dài phụ thuộc vào sự điều độ hơn là cấm đoán cực đoan.' },
        { en: 'restrictive', ipa: '/rɪˈstrɪk.tɪv/', vi: 'khắt khe, gò bó', example: 'Overly restrictive meal plans often trigger cravings later.', exampleVi: 'Thực đơn quá khắt khe thường kích hoạt cơn thèm ăn sau đó.' },
      ],
      patterns: [
        {
          en: 'Rather than [following a restrictive fad diet], evidence supports [a balanced, nutrient-dense pattern].',
          vi: 'Thay vì [theo một chế độ ăn kiêng khắt khe nhất thời], bằng chứng khoa học ủng hộ [chế độ ăn cân bằng, giàu dưỡng chất].',
        },
      ],
      pronunciation: [
        {
          sound: 'misconception /ˌmɪs.kənˈsep.ʃən/',
          ipa: '/ˌmɪs.kənˈsep.ʃən/',
          tip: { vi: 'Nhấn âm 3 SEP: mis-kần-SÉP-shần.', en: 'Stress SEP: mis-kuhn-SEP-shuhn.' },
          example: 'misconception · moderation · restrictive',
        },
      ],
      audioLines: [
        'Every few months, a new fad diet goes viral promising effortless weight loss.',
        'Yet nutrition science consistently points to a simpler truth: overall patterns matter more than single superfoods.',
        'A widespread misconception is that cutting out an entire food group overnight is healthy for everyone.',
        'In reality, overly restrictive rules are hard to maintain and can leave gaps in essential vitamins.',
        'Focusing on nutrient-dense whole foods and moderation beats short-term extremes.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu và chú ý cách dùng "consistently points to".', en: 'Listen to the 5 lines, noting "consistently points to".' },
        { vi: 'Thu âm 3 câu bác bỏ một hiểu lầm ăn uống bạn từng nghe.', en: 'Record 3 sentences debunking a common diet misconception.' },
      ],
      voicePromptEn: 'Rather than following a restrictive fad diet, nutrition evidence supports nutrient-dense foods and moderation.',
      voicePromptVi: 'Thay vì theo chế độ ăn kiêng khắt khe nhất thời, bằng chứng dinh dưỡng ủng hộ thực phẩm giàu dưỡng chất và sự điều độ.',
      nextDayTeaser: { vi: 'Ngày 2: Giải mã "Detox", Tinh bột (Carbs) & Chất béo!', en: 'Day 2: Detox Myths, Carbs & Healthy Fats!' },
    },
    {
      dayNumber: 2,
      slug: 'detox-carbs-fats-debunked',
      title: { vi: 'Giải mã "Detox", Tinh bột & Chất béo tốt', en: 'Debunking Detox, Carbs & Fats' },
      subtitle: { vi: 'debunk, metabolism, refined, fiber, liver', en: 'Contrast marketing claims about detoxes and carbs with biology' },
      goal: {
        vi: 'Nghe hiểu và giải thích được vì sao cơ thể tự thải độc qua gan/thận và phân biệt tinh bột tinh chế với tinh bột giàu xơ.',
        en: 'Explain how the liver and kidneys detox naturally and distinguish refined carbs from fiber-rich carbs.',
      },
      intro: {
        vi: 'Trà "detox" có thật sự thải độc không? Và tinh bột có phải kẻ thù? Hôm nay ta nghe chuyên gia dinh dưỡng giải thích ngắn gọn, dễ nhớ.',
        en: 'Do detox teas actually cleanse your body? Are all carbs bad? Today’s dialogue separates marketing from human biology.',
      },
      vocab: [
        { en: 'debunk', ipa: '/ˌdiːˈbʌŋk/', vi: 'vạch trần, bác bỏ (tin đồn/hiểu lầm)', example: 'Dietitians regularly debunk expensive detox juice claims.', exampleVi: 'Chuyên gia dinh dưỡng thường xuyên bác bỏ các quảng cáo nước ép thải độc đắt đỏ.' },
        { en: 'refined', ipa: '/rɪˈfaɪnd/', vi: 'tinh chế (đã loại bỏ chất xơ, cám)', example: 'Refined sugar spikes blood glucose much faster than whole fruit.', exampleVi: 'Đường tinh luyện làm tăng đường huyết nhanh hơn nhiều so với trái cây nguyên quả.' },
        { en: 'dietary fiber', ipa: '/ˈdaɪ.ə.ter.i ˈfaɪ.bɚ/', vi: 'chất xơ thực phẩm', example: 'Dietary fiber supports gut health and keeps you full longer.', exampleVi: 'Chất xơ hỗ trợ hệ tiêu hóa và giúp bạn no lâu hơn.' },
        { en: 'metabolism', ipa: '/məˈtæb.ə.lɪ.zəm/', vi: 'quá trình trao đổi chất', example: 'Sleep and muscle mass influence metabolism far more than "fat-burning" teas.', exampleVi: 'Giấc ngủ và khối lượng cơ ảnh hưởng đến trao đổi chất nhiều hơn hẳn các loại trà "đốt mỡ".' },
      ],
      patterns: [
        {
          en: 'There is no need for [expensive detoxes], since [your liver and kidneys naturally filter waste].',
          vi: 'Không cần thiết phải [dùng các liệu trình thải độc đắt đỏ], vì [gan và thận của bạn đã tự lọc chất thải một cách tự nhiên].',
        },
      ],
      pronunciation: [
        {
          sound: 'metabolism /məˈtæb.ə.lɪ.zəm/',
          ipa: '/məˈtæb.ə.lɪ.zəm/',
          tip: { vi: 'Nhấn âm 2 TAB: mờ-TÁ-bờ-li-zầm.', en: 'Stress TAB: muh-TAB-uh-liz-uhm.' },
          example: 'metabolism · debunk · refined',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'My coworker bought a three-day detox tea to "reset her metabolism." Does that actually work?' },
        { speaker: 'B', text: 'Nutritionists debunk that claim all the time. Your liver and kidneys already handle detoxification naturally.' },
        { speaker: 'A', text: 'What about cutting out carbs completely? Everyone says carbs cause weight gain.' },
        { speaker: 'B', text: 'That mixes up refined carbs like pastries with whole grains and vegetables packed with dietary fiber.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và hoàn thành 2 câu quiz.', en: 'Listen and complete the 2 quiz items.' },
        { vi: 'Nói 2 câu phân biệt tinh bột tinh chế và thực phẩm giàu chất xơ.', en: 'Say 2 sentences contrasting refined carbs and fiber-rich foods.' },
      ],
      voicePromptEn: 'Nutritionists debunk detox teas because your liver and kidneys already filter waste, while dietary fiber supports healthy digestion.',
      voicePromptVi: 'Chuyên gia bác bỏ trà thải độc vì gan và thận đã tự lọc chất thải, còn chất xơ giúp tiêu hóa khỏe mạnh.',
      nextDayTeaser: { vi: 'Ngày 3: Thực phẩm siêu chế biến (Ultra-Processed Foods) & Nhãn dinh dưỡng!', en: 'Day 3: Ultra-Processed Foods & Reading Labels!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w253d2-q1',
            question: { vi: 'Tại sao chuyên gia bác bỏ tác dụng của trà thải độc?', en: 'Why do nutritionists debunk detox teas?' },
            options: ['The liver and kidneys already detoxify naturally', 'Teas contain too much fiber', 'Water is harmful'],
            correctIndex: 0,
            explanation: { vi: 'Gan và thận của cơ thể đã thực hiện chức năng thải độc tự nhiên.', en: 'Your liver and kidneys already handle detoxification naturally.' },
          },
          {
            id: 'w253d2-q2',
            question: { vi: 'Nhận định "tinh bột luôn gây tăng cân" nhầm lẫn điều gì?', en: 'What does the "all carbs are bad" claim confuse?' },
            options: ['Refined carbs with fiber-rich whole grains and vegetables', 'Protein with water', 'Fats with vitamins'],
            correctIndex: 0,
            explanation: { vi: 'Đánh đồng tinh bột tinh chế với ngũ cốc nguyên hạt và rau giàu chất xơ.', en: 'It mixes up refined carbs with whole grains and vegetables packed with fiber.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'ultra-processed-foods-labels',
      title: { vi: 'Thực phẩm siêu chế biến & Đọc nhãn dinh dưỡng', en: 'Ultra-Processed Foods & Food Labels' },
      subtitle: { vi: 'ultra-processed, added sugar, ingredient list, satiety, marketing', en: 'Spot hidden sugars and misleading front-of-pack claims' },
      goal: {
        vi: 'Phân tích được tác động của thực phẩm siêu chế biến và biết cách đọc bảng thành phần thay vì tin lời quảng cáo mặt trước.',
        en: 'Analyze why ultra-processed foods drive overeating and how to read ingredient lists critically.',
      },
      intro: {
        vi: 'Mặt trước hộp ngũ cốc ghi "Natural & High Protein", nhưng mặt sau lại đầy đường bổ sung. Hôm nay ta học cách đọc nhãn dinh dưỡng tỉnh táo.',
        en: 'Front-of-package labels shout "Natural" and "High Protein," while the back lists three types of added sugar. Let’s learn to read labels smartly.',
      },
      vocab: [
        { en: 'ultra-processed', ipa: '/ˌʌl.trəˈprɑː.sest/', vi: 'siêu chế biến', example: 'Ultra-processed snacks are engineered to be hyper-palatable.', exampleVi: 'Đồ ăn vặt siêu chế biến được thiết kế để kích thích vị giác quá mức.' },
        { en: 'added sugar', ipa: '/ˈæd.ɪd ˈʃʊɡ.ɚ/', vi: 'đường bổ sung (khác với đường tự nhiên trong trái cây)', example: 'Checking added sugar per serving reveals hidden sweeteners.', exampleVi: 'Kiểm tra lượng đường bổ sung trên mỗi khẩu phần giúp phát hiện chất tạo ngọt ẩn.' },
        { en: 'satiety', ipa: '/səˈtaɪ.ə.t̬i/', vi: 'cảm giác no lâu, thỏa mãn cơn đói', example: 'Protein and fiber increase satiety far better than liquid calories.', exampleVi: 'Đạm và chất xơ tạo cảm giác no lâu hơn nhiều so với calo dạng lỏng.' },
        { en: 'ingredient list', ipa: '/ɪnˈɡriː.di.ənt lɪst/', vi: 'danh sách thành phần (xếp theo thứ tự nhiều đến ít)', example: 'A short, recognizable ingredient list is usually a good sign.', exampleVi: 'Danh sách thành phần ngắn và dễ nhận diện thường là dấu hiệu tốt.' },
      ],
      patterns: [
        {
          en: 'Instead of trusting [front-of-pack slogans], it is wiser to check [the ingredient list and added sugar].',
          vi: 'Thay vì tin vào [khẩu hiệu mặt trước bao bì], khôn ngoan hơn là kiểm tra [danh sách thành phần và đường bổ sung].',
        },
      ],
      pronunciation: [
        {
          sound: 'satiety /səˈtaɪ.ə.t̬i/',
          ipa: '/səˈtaɪ.ə.t̬i/',
          tip: { vi: 'Nhấn âm 2 TIE: sờ-TAI-ờ-đi.', en: 'Stress TIE: suh-TY-uh-tee.' },
          example: 'satiety · ultra-processed · ingredient',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I bought these yogurt bars because the box says "Made with Real Fruit," yet I am hungry twenty minutes later.' },
        { speaker: 'B', text: 'Take a look at the ingredient list on the back—it is probably ultra-processed with added sugar near the top.' },
        { speaker: 'A', text: 'Oh, wow—sugar syrup is the second ingredient!' },
        { speaker: 'B', text: 'That explains the low satiety. Plain yogurt with fresh berries keeps you full much longer.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu quiz.', en: 'Listen and answer the 2 quiz items.' },
        { vi: 'Nói 1 câu về thói quen đọc bảng thành phần.', en: 'Say 1 sentence about checking the ingredient list.' },
      ],
      voicePromptEn: 'Instead of trusting front-of-pack slogans, checking the ingredient list helps you spot added sugar and low-satiety foods.',
      voicePromptVi: 'Thay vì tin khẩu hiệu mặt trước bao bì, kiểm tra danh sách thành phần giúp nhận ra đường bổ sung và món ít no lâu.',
      nextDayTeaser: { vi: 'Ngày 4: Tại sao nghiên cứu dinh dưỡng hay "lật kèo" trên báo?', en: 'Day 4: Why Nutrition Headlines Contradict Each Other!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w253d3-q1',
            question: { vi: 'Vì sao thanh sữa chua trong hội thoại khiến người A nhanh đói?', en: 'Why did the yogurt bar leave Speaker A hungry quickly?' },
            options: ['Sugar syrup is the second ingredient, giving low satiety', 'It had too much fiber', 'It was frozen'],
            correctIndex: 0,
            explanation: { vi: 'Siro đường đứng thứ hai trong thành phần nên không tạo cảm giác no lâu.', en: 'Sugar syrup was the second ingredient, leading to low satiety.' },
          },
          {
            id: 'w253d3-q2',
            question: { vi: 'Người B gợi ý lựa chọn nào thay thế tốt hơn?', en: 'What better alternative does Speaker B suggest?' },
            options: ['Plain yogurt with fresh berries', 'Soda with vitamins', 'Skipping breakfast'],
            correctIndex: 0,
            explanation: { vi: 'Sữa chua không đường ăn kèm quả mọng tươi.', en: 'Plain yogurt with fresh berries.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'nutrition-headlines-correlation',
      title: { vi: 'Vì sao tin dinh dưỡng hay trái ngược nhau?', en: 'Why Nutrition Headlines Contradict Each Other' },
      subtitle: { vi: 'correlation, causation, observational, sample size, nuance', en: 'Understand why media headlines oversimplify nutrition research' },
      goal: {
        vi: 'Phân biệt được tương quan (correlation) với nhân quả (causation) khi đọc tin tức khoa học về thực phẩm.',
        en: 'Distinguish correlation from causation when reading conflicting nutrition headlines.',
      },
      intro: {
        vi: 'Hôm nay báo nói cà phê tốt, tuần sau lại bảo hại—tại sao vậy? Bí mật nằm ở cách báo chí rút gọn nghiên cứu quan sát (observational study) và nhầm lẫn tương quan với nhân quả.',
        en: 'One week coffee is praised; the next it is blamed. Today we see how headlines confuse correlation with causation.',
      },
      vocab: [
        { en: 'correlation', ipa: '/ˌkɔːr.əˈleɪ.ʃən/', vi: 'mối tương quan (hai thứ đi cùng nhau, chưa chắc cái này gây ra cái kia)', example: 'There is a correlation between drinking coffee and staying up late, but stress might cause both.', exampleVi: 'Có sự tương quan giữa uống cà phê và thức khuya, nhưng căng thẳng có thể gây ra cả hai.' },
        { en: 'causation', ipa: '/kɑːˈzeɪ.ʃən/', vi: 'quan hệ nhân quả', example: 'Observational surveys alone rarely prove direct causation.', exampleVi: 'Khảo sát quan sát đơn thuần hiếm khi chứng minh được quan hệ nhân quả trực tiếp.' },
        { en: 'sample size', ipa: '/ˈsæm.pəl saɪz/', vi: 'cỡ mẫu nghiên cứu', example: 'A study with a tiny sample size should be interpreted cautiously.', exampleVi: 'Một nghiên cứu có cỡ mẫu nhỏ cần được diễn giải thận trọng.' },
        { en: 'nuance', ipa: '/ˈnuː.ɑːns/', vi: 'sắc thái tinh tế, chi tiết điều kiện', example: 'Clickbait headlines strip away all the nuance from scientific papers.', exampleVi: 'Tiêu đề giật gân thường lược bỏ hết các sắc thái điều kiện của bài báo khoa học.' },
      ],
      patterns: [
        {
          en: 'Just because [two habits show a correlation] does not mean [one directly causes the other].',
          vi: 'Chỉ vì [hai thói quen có sự tương quan] không có nghĩa là [cái này trực tiếp gây ra cái kia].',
        },
      ],
      pronunciation: [
        {
          sound: 'causation /kɑːˈzeɪ.ʃən/',
          ipa: '/kɑːˈzeɪ.ʃən/',
          tip: { vi: 'Nhấn âm 2 ZAY: ko-ZAY-shần.', en: 'Stress ZAY: kaw-ZAY-shuhn.' },
          example: 'causation · correlation · nuance',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Last week a headline said dark chocolate makes people smarter; now another says it does nothing!' },
        { speaker: 'B', text: 'Usually that happens when media turn a small observational study into a dramatic claim.' },
        { speaker: 'A', text: 'You mean confusing correlation with causation?' },
        { speaker: 'B', text: 'Exactly. Plus, short articles drop the nuance—like tiny sample sizes or how much chocolate people actually ate.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu quiz.', en: 'Listen and answer the 2 quiz items.' },
        { vi: 'Nói 1 câu nhắc nhở về "correlation" và "causation".', en: 'Say 1 sentence distinguishing correlation from causation.' },
      ],
      voicePromptEn: 'Just because two food habits show a correlation does not prove causation, especially when headlines strip away nuance.',
      voicePromptVi: 'Chỉ vì hai thói quen ăn uống có tương quan không chứng minh được nhân quả, nhất là khi tiêu đề bỏ qua sắc thái chi tiết.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói 1–2 phút về Dinh dưỡng dựa trên bằng chứng!', en: 'Day 5: 1–2 minute talk on Evidence-Based Nutrition!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w253d4-q1',
            question: { vi: 'Lỗi phổ biến nhất khi báo chí đưa tin về nghiên cứu thực phẩm là gì?', en: 'What common mistake do media headlines make with nutrition studies?' },
            options: ['Confusing correlation with causation and dropping nuance', 'Printing too many recipes', 'Testing only water'],
            correctIndex: 0,
            explanation: { vi: 'Nhầm tương quan với nhân quả và lược bỏ chi tiết điều kiện.', en: 'Confusing correlation with causation and stripping away nuance.' },
          },
          {
            id: 'w253d4-q2',
            question: { vi: 'Tại sao cần để ý cỡ mẫu (sample size)?', en: 'Why should readers check sample size?' },
            options: ['Small sample sizes require cautious interpretation', 'Large samples are always fake', 'Sample size measures calories'],
            correctIndex: 0,
            explanation: { vi: 'Cỡ mẫu nhỏ cần được diễn giải thận trọng.', en: 'Small sample sizes must be interpreted cautiously.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'week253-nutrition-evidence-talk',
      title: { vi: 'Tổng hợp: Ăn uống tỉnh táo theo bằng chứng', en: 'Review: Evidence-Based Nutrition' },
      subtitle: { vi: 'Kết hợp đọc nhãn, tránh fad diet và đọc tin dinh dưỡng có phản biện', en: 'Synthesize Week 253 into a 1–2 minute B2 talk' },
      goal: {
        vi: 'Trình bày mạch lạc 1–2 phút về cách nhận diện hiểu lầm dinh dưỡng và áp dụng nguyên tắc ăn uống dựa trên bằng chứng.',
        en: 'Deliver a 1–2 minute talk on spotting nutrition myths and applying evidence-based eating habits.',
      },
      intro: {
        vi: 'Ngày 5 giúp bạn tổng hợp tuần 253 thành bài nói B2 chặt chẽ: tránh thái cực trào lưu → ưu tiên thực phẩm giàu dưỡng chất → đọc tin khoa học có chọn lọc.',
        en: 'Synthesize Week 253 cleanly: skip fad extremes, favor nutrient-dense whole foods, and read nutrition headlines critically.',
      },
      vocab: [
        { en: 'consistent', ipa: '/kənˈsɪs.tənt/', vi: 'nhất quán, ổn định lâu dài', example: 'Consistent everyday habits matter far more than a three-day cleanse.', exampleVi: 'Thói quen đều đặn hằng ngày quan trọng hơn hẳn một đợt thanh lọc ba ngày.' },
      ],
      patterns: [
        {
          en: 'When we look past [viral headlines] and focus on [consistent, nutrient-dense habits], nutrition becomes much simpler.',
          vi: 'Khi nhìn qua [những tiêu đề giật gân] và tập trung vào [thói quen giàu dưỡng chất đều đặn], dinh dưỡng trở nên đơn giản hơn nhiều.',
        },
      ],
      pronunciation: [
        {
          sound: 'misconception · satiety · correlation',
          ipa: '/ˌmɪs.kənˈsep.ʃən · səˈtaɪ.ə.t̬i · ˌkɔːr.əˈleɪ.ʃən/',
          tip: { vi: 'Giữ nhịp nói tự tin, nhấn rõ các từ khóa đối chiếu.', en: 'Keep confident pacing and stress contrasting terms.' },
          example: 'misconception · satiety · correlation',
        },
      ],
      audioLines: [
        'Nutrition advice online often feels confusing because viral fad diets promise instant fixes.',
        'Yet when we examine credible evidence, the core principles remain remarkably consistent.',
        'First, we can debunk extreme detoxes since our liver and kidneys naturally filter waste.',
        'Second, checking ingredient lists for added sugar helps us avoid ultra-processed foods with low satiety.',
        'Third, remembering that correlation does not equal causation keeps us calm when headlines contradict each other.',
        'Ultimately, nutrient-dense whole foods, dietary fiber, and moderation beat any short-term trend.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần và ghi nhớ 3 luận điểm chính.', en: 'Listen twice and note the 3 core points.' },
        { vi: 'Nói 60–90 giây chia sẻ cách bạn đánh giá thông tin dinh dưỡng.', en: 'Speak for 60–90 seconds on evaluating nutrition claims.' },
      ],
      voicePromptEn: 'Consistent, nutrient-dense habits and moderation beat restrictive fad diets and clickbait headlines.',
      voicePromptVi: 'Thói quen giàu dưỡng chất đều đặn và sự điều độ thắng thế trước ăn kiêng trào lưu và tiêu đề giật gân.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ nhanh về Dinh dưỡng & Bằng chứng!', en: 'Day 6: Speed Drill on Nutrition Myths vs. Evidence!' },
    },
    {
      dayNumber: 6,
      slug: 'week253-speed-drill',
      title: { vi: 'Phản xạ nhanh: Dinh dưỡng & Bằng chứng', en: 'Speed Drill: Nutrition & Evidence' },
      subtitle: { vi: 'Trả lời chuẩn xác trong 5–6 giây', en: 'Respond accurately in 5–6 seconds' },
      goal: {
        vi: 'Phản xạ nhanh về fad diet, detox, thực phẩm siêu chế biến và tương quan/nhân quả.',
        en: 'Answer prompts on fad diets, detox myths, ultra-processed foods, and correlation vs. causation.',
      },
      intro: {
        vi: 'Dùng đúng từ khóa khoa học trong 5–6 giây cho mỗi câu hỏi.',
        en: 'Use precise nutrition and evidence vocabulary within 5–6 seconds.',
      },
      vocab: [
        { en: 'whole food', ipa: '/hoʊl fuːd/', vi: 'thực phẩm nguyên bản (ít qua chế biến)', example: 'Whole foods naturally retain their fiber and micronutrients.', exampleVi: 'Thực phẩm nguyên bản giữ lại tự nhiên chất xơ và vi chất.' },
      ],
      patterns: [
        {
          en: 'Instead of [chasing quick fixes], it is better to [build consistent whole-food habits].',
          vi: 'Thay vì [chạy theo giải pháp tức thời], tốt hơn là [xây dựng thói quen thực phẩm nguyên bản đều đặn].',
        },
      ],
      pronunciation: [
        {
          sound: 'debunk · metabolism · nuance',
          ipa: '/ˌdiːˈbʌŋk · məˈtæb.ə.lɪ.zəm · ˈnuː.ɑːns/',
          tip: { vi: 'Nhấn âm 2 ở "debunk" và "metabolism".', en: 'Stress syllable 2 in "debunk" and "metabolism".' },
          example: 'debunk · metabolism · nuance',
        },
      ],
      audioLines: [
        'Why do fad diets fail long term? Because overly restrictive rules are unsustainable and lack balanced nutrition!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng thời gian.', en: 'Complete all 5 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'Instead of chasing restrictive fad diets, focus on whole foods, dietary fiber, and moderation.',
      voicePromptVi: 'Thay vì chạy theo ăn kiêng khắt khe, hãy tập trung vào thực phẩm nguyên bản, chất xơ và sự điều độ.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai trò chuyện với bạn đang định mua trà detox đắt tiền!', en: 'Day 7: Role-play advising a friend tempted by a detox trend!' },
      speedDrill: [
        {
          id: 'w253-sd1',
          questionEn: 'Why do overly restrictive fad diets rarely last?',
          questionVi: 'Tại sao các chế độ ăn kiêng quá khắt khe hiếm khi bền lâu?',
          responseSeconds: 6,
          modelAnswerEn: 'Because extreme bans trigger cravings and are hard to sustain compared to moderation.',
          hintVi: 'Dùng "restrictive" và "moderation".',
        },
        {
          id: 'w253-sd2',
          questionEn: 'How do dietitians debunk expensive detox teas?',
          questionVi: 'Chuyên gia dinh dưỡng bác bỏ trà thải độc đắt tiền bằng cách nào?',
          responseSeconds: 5,
          modelAnswerEn: 'They point out that your liver and kidneys already filter waste naturally.',
          hintVi: 'Nêu gan và thận tự lọc thải.',
        },
        {
          id: 'w253-sd3',
          questionEn: 'What should you check instead of front-of-pack food slogans?',
          questionVi: 'Bạn nên kiểm tra gì thay vì khẩu hiệu mặt trước bao bì?',
          responseSeconds: 5,
          modelAnswerEn: 'Check the ingredient list and added sugar per serving.',
          hintVi: 'Dùng "ingredient list" và "added sugar".',
        },
        {
          id: 'w253-sd4',
          questionEn: 'Why is "all carbs are bad" a misconception?',
          questionVi: 'Tại sao nói "mọi tinh bột đều xấu" là một hiểu lầm?',
          responseSeconds: 6,
          modelAnswerEn: 'It confuses refined sugar with whole grains and vegetables rich in dietary fiber.',
          hintVi: 'Dùng "refined" và "dietary fiber".',
        },
        {
          id: 'w253-sd5',
          questionEn: 'Why should we be skeptical of dramatic single-study food headlines?',
          questionVi: 'Tại sao ta nên hoài nghi các tiêu đề giật gân từ một nghiên cứu đơn lẻ?',
          responseSeconds: 6,
          modelAnswerEn: 'Because headlines often confuse correlation with causation and drop key nuance.',
          hintVi: 'Dùng "correlation", "causation", "nuance".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week253-roleplay',
      title: { vi: 'Nhập vai: Tư vấn bạn tránh bẫy Detox & Fad Diet', en: 'Role-Play: Fact-Checking a Diet Trend' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng Mai về gói trà thải độc & thực đơn cắt tinh bột', en: '8-turn chat with friend Mai about detoxes and carbs' },
      goal: {
        vi: 'Giải thích cơ sở khoa học một cách thân thiện để giúp bạn mình chọn thói quen ăn uống bền vững.',
        en: 'Use friendly, evidence-based reasoning to steer a friend away from a restrictive detox trend.',
      },
      intro: {
        vi: 'Bạn thân Mai vừa thấy quảng cáo gói "Detox 7 ngày cắt sạch tinh bột" và định đặt mua. Hãy trò chuyện để Mai hiểu cơ chế sinh học thật sự nhé!',
        en: 'Your friend Mai is tempted by a "7-Day Zero-Carb Detox Kit" she saw online. Help her look at the evidence calmly.',
      },
      vocab: [
        { en: 'evidence-backed', ipa: '/ˈev.ɪ.dəns bækt/', vi: 'có bằng chứng hậu thuẫn', example: 'Simple, evidence-backed meals beat expensive powders.', exampleVi: 'Bữa ăn đơn giản có bằng chứng khoa học thắng thế trước các loại bột đắt tiền.' },
      ],
      patterns: [
        {
          en: 'Before buying [a detox kit], it helps to look at [what the evidence actually says about how our bodies work].',
          vi: 'Trước khi mua [bộ thải độc], rất nên xem [bằng chứng thực tế nói gì về cách cơ thể vận hành].',
        },
      ],
      pronunciation: [
        {
          sound: 'misconception · satiety · moderation',
          ipa: '/ˌmɪs.kənˈsep.ʃən · səˈtaɪ.ə.t̬i · ˌmɑː.dəˈreɪ.ʃən/',
          tip: { vi: 'Giữ giọng quan tâm, chia sẻ thông tin chứ không lên lớp.', en: 'Sound supportive rather than lecturing.' },
          example: 'misconception · satiety · moderation',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I am thinking of ordering this seven-day detox tea—everyone online says it resets your metabolism.' },
        { speaker: 'B', text: 'I get why the reviews look tempting, yet dietitians debunk detox teas because your liver and kidneys already handle that.' },
        { speaker: 'A', text: 'What about cutting out all carbs for a month?' },
        { speaker: 'B', text: 'That is a common misconception—fiber-rich whole grains give steady energy and satiety.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Mai.', en: 'Complete the 8-turn role-play with Mai.' },
      ],
      voicePromptEn: 'Dietitians debunk detox kits because your liver works naturally, and fiber-rich whole foods give better satiety.',
      voicePromptVi: 'Chuyên gia bác bỏ bộ thải độc vì gan đã tự làm việc đó, và thực phẩm nguyên bản giàu xơ giúp no lâu hơn.',
      nextDayTeaser: { vi: 'Tuần 254: Trí tuệ cảm xúc nơi công sở!', en: 'Week 254: Emotional Intelligence at Work!' },
      rolePlay: {
        scenario: { vi: 'Trò chuyện với bạn thân Mai đang định mua gói trà detox và cắt hoàn toàn tinh bột.', en: 'Chatting with friend Mai who wants to buy a 7-day detox tea and ban all carbs.' },
        partnerName: 'Mai',
        learnerRole: 'Người bạn am hiểu dinh dưỡng khoa học (Evidence-Minded Friend)',
        lines: [
          { speaker: 'partner', en: 'Hey, look at this 7-day detox kit! Influencers say it flushes out toxins and resets your metabolism.', vi: 'Này, nhìn bộ thải độc 7 ngày này đi! Các bạn trên mạng bảo nó đẩy độc tố và khởi động lại trao đổi chất đấy.' },
          { speaker: 'learner', en: 'The marketing sounds appealing, yet nutritionists debunk detox kits because your liver and kidneys already filter waste naturally.', vi: 'Quảng cáo nghe hấp dẫn thật, nhưng chuyên gia dinh dưỡng bác bỏ bộ thải độc vì gan và thận đã tự lọc chất thải rồi.', hint: { vi: 'Dùng "debunk" và nhắc đến gan, thận.', en: 'Use "debunk" and mention liver and kidneys.' } },
          { speaker: 'partner', en: 'Oh, really? Well, the plan also says to ban all carbs completely. Should I try that part?', vi: 'Thật à? À, kế hoạch đó còn bảo phải cắt hoàn toàn tinh bột. Tôi có nên thử phần đó không?' },
          { speaker: 'learner', en: 'That is a common misconception—cutting refined sugar helps, but banning fiber-rich whole grains and vegetables hurts satiety and energy.', vi: 'Đó là hiểu lầm phổ biến đấy—giảm đường tinh luyện thì tốt, nhưng cấm luôn ngũ cốc nguyên hạt và rau giàu chất xơ sẽ làm giảm cảm giác no và năng lượng.', hint: { vi: 'Dùng "misconception", "refined", "fiber", "satiety".', en: 'Use "misconception", "refined", "fiber", and "satiety".' } },
          { speaker: 'partner', en: 'True, overly restrictive diets always make me crash by day four. Still, I saw a headline claiming one miracle berry burns fat!', vi: 'Đúng thật, ăn kiêng quá khắt khe lúc nào cũng khiến tôi bỏ cuộc vào ngày thứ tư. Nhưng tôi thấy có bài báo nói một loại quả mọng thần kỳ giúp đốt mỡ!' },
          { speaker: 'learner', en: 'Headlines love drama, yet they often confuse correlation with causation or leave out tiny sample sizes and nuance.', vi: 'Tiêu đề thích giật gân lắm, nhưng họ hay nhầm tương quan với nhân quả hoặc bỏ qua cỡ mẫu nhỏ và các chi tiết điều kiện.', hint: { vi: 'Dùng "correlation", "causation", "sample size", "nuance".', en: 'Use "correlation", "causation", "sample size", and "nuance".' } },
          { speaker: 'partner', en: 'Haha, fair point! So if I skip the kit, what is a simple habit I can actually stick with?', vi: 'Haha, có lý! Vậy nếu bỏ bộ sản phẩm đó, tôi có thể duy trì thói quen đơn giản nào?' },
          { speaker: 'learner', en: 'Check ingredient lists for added sugar, prioritize nutrient-dense whole foods, and aim for consistent moderation instead of extremes.', vi: 'Kiểm tra bảng thành phần xem có đường bổ sung không, ưu tiên thực phẩm nguyên bản giàu dưỡng chất và giữ sự điều độ đều đặn thay vì cực đoan.', hint: { vi: 'Dùng "ingredient list", "added sugar", "nutrient-dense", "moderation".', en: 'Use "ingredient list", "added sugar", "nutrient-dense", and "moderation".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w253-c1', label: { vi: 'Bác bỏ hiểu lầm bằng cơ sở sinh học', en: 'Debunked myths with clear biology' }, description: { vi: 'Giải thích đúng vai trò gan/thận, chất xơ và đường tinh luyện.', en: 'Explained liver/kidney function, fiber, and refined carbs.' }, maxPoints: 5 },
        { id: 'w253-c2', label: { vi: 'Áp dụng tư duy phản biện với tin tức & nhãn mác', en: 'Applied critical thinking to headlines & labels' }, description: { vi: 'Dùng chuẩn "correlation/causation", "ingredient list", "moderation".', en: 'Referenced study nuance, labels, and moderation.' }, maxPoints: 5 },
        { id: 'w253-c3', label: { vi: 'Giọng điệu thân thiện & phát âm chuẩn', en: 'Supportive tone & clear pronunciation' }, description: { vi: 'Phát âm rõ "misconception", "metabolism", "satiety".', en: 'Accurate stress and empathetic tone.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_254 = buildWeekLessons({
  weekNumber: 254,
  level: 'Level B1→B2',
  weekTitleVi: 'Trí tuệ cảm xúc nơi công sở',
  weekTitleEn: 'Emotional Intelligence at Work',
  days: [
    {
      dayNumber: 1,
      slug: 'self-awareness-emotional-triggers',
      title: { vi: 'Tự nhận thức & Nhận diện điểm kích hoạt cảm xúc', en: 'Self-Awareness & Emotional Triggers' },
      subtitle: { vi: 'emotional intelligence, self-awareness, compose, impulsive, trigger', en: 'Recognize workplace stress triggers before reacting' },
      goal: {
        vi: 'Giải thích được vai trò của tự nhận thức (self-awareness) trong việc kiểm soát phản ứng bốc đồng nơi công sở.',
        en: 'Explain how self-awareness helps professionals pause before reacting impulsively.',
      },
      intro: {
        vi: 'Tuần 254 chuyển sang Trí tuệ cảm xúc (EQ) nơi công sở: kỹ năng chuyên môn giúp bạn được tuyển, nhưng EQ giúp bạn hợp tác bền vững và dẫn dắt nhóm hiệu quả.',
        en: 'Week 254 explores Emotional Intelligence (EQ) at work—starting with self-awareness and noticing emotional triggers before they derail a conversation.',
      },
      vocab: [
        { en: 'emotional intelligence', ipa: '/ɪˈmoʊ.ʃən.əl ɪnˈtel.ə.dʒəns/', vi: 'trí tuệ cảm xúc (EQ)', example: 'Emotional intelligence is just as vital as technical skill in leadership.', exampleVi: 'Trí tuệ cảm xúc quan trọng không kém kỹ năng chuyên môn trong lãnh đạo.' },
        { en: 'self-awareness', ipa: '/ˌself.əˈwer.nəs/', vi: 'sự tự nhận thức (hiểu cảm xúc của chính mình)', example: 'Self-awareness lets you notice frustration before it spills over.', exampleVi: 'Sự tự nhận thức giúp bạn nhận ra cơn bực bội trước khi nó bùng phát.' },
        { en: 'compose oneself', ipa: '/kəmˈpoʊz wʌnˈself/', vi: 'lấy lại bình tĩnh, điềm tĩnh lại', example: 'I took a deep breath to compose myself before replying to the email.', exampleVi: 'Tôi hít sâu để lấy lại bình tĩnh trước khi trả lời email.' },
        { en: 'impulsive', ipa: '/ɪmˈpʌl.sɪv/', vi: 'bốc đồng, thiếu suy xét', example: 'An impulsive reply in group chat often creates unnecessary tension.', exampleVi: 'Một câu trả lời bốc đồng trong nhóm chat thường tạo căng thẳng không đáng có.' },
        { en: 'defensive', ipa: '/dɪˈfen.sɪv/', vi: 'phòng thủ, xù lông phản bác', example: 'When people feel blamed, they naturally become defensive.', exampleVi: 'Khi cảm thấy bị đổ lỗi, con người tự nhiên trở nên phòng thủ.' },
      ],
      patterns: [
        {
          en: 'Instead of [sending an impulsive reply], pausing to [compose yourself] shows strong [self-awareness].',
          vi: 'Thay vì [gửi phản hồi bốc đồng], dừng lại để [lấy lại bình tĩnh] thể hiện [sự tự nhận thức] vững vàng.',
        },
      ],
      pronunciation: [
        {
          sound: 'impulsive /ɪmˈpʌl.sɪv/',
          ipa: '/ɪmˈpʌl.sɪv/',
          tip: { vi: 'Nhấn âm 2 PUL: im-PẮL-siv.', en: 'Stress PUL: im-PUL-siv.' },
          example: 'impulsive · defensive · compose',
        },
      ],
      audioLines: [
        'Technical expertise helps you solve problems, yet emotional intelligence shapes how well teams work together.',
        'The first pillar of EQ is self-awareness—noticing your own stress signals in real time.',
        'When a tight deadline or sharp email triggers frustration, it is easy to grow defensive.',
        'Taking a brief pause to compose yourself prevents an impulsive reaction you might regret later.',
        'Naming the emotion—"I feel overwhelmed right now"—instantly creates space for a calmer response.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu và chú ý cách dùng "compose yourself".', en: 'Listen to the 5 lines, noting "compose yourself".' },
        { vi: 'Thu âm 3 câu mô tả cách bạn giữ bình tĩnh khi gặp email hoặc tình huống căng thẳng.', en: 'Record 3 sentences about how you stay composed under workplace stress.' },
      ],
      voicePromptEn: 'Pausing to compose yourself rather than sending an impulsive reply demonstrates strong self-awareness.',
      voicePromptVi: 'Dừng lại lấy bình tĩnh thay vì gửi phản hồi bốc đồng thể hiện sự tự nhận thức vững vàng.',
      nextDayTeaser: { vi: 'Ngày 2: Lắng nghe thấu cảm (Active Empathy) trong xung đột!', en: 'Day 2: Active Empathy & De-escalating Tension!' },
    },
    {
      dayNumber: 2,
      slug: 'empathy-active-listening',
      title: { vi: 'Thấu cảm & Lắng nghe chủ động', en: 'Empathy & Active Listening' },
      subtitle: { vi: 'empathy, validate, underlying, paraphrase, de-escalate', en: 'De-escalate workplace tension by validating others’ perspectives' },
      goal: {
        vi: 'Nghe hiểu và thực hành cách công nhận cảm xúc đối phương (validate) để hạ nhiệt căng thẳng.',
        en: 'Understand how paraphrasing and validating emotions de-escalate workplace conflict.',
      },
      intro: {
        vi: 'Thấu cảm (empathy) không có nghĩa là bạn phải đồng ý với mọi quan điểm—mà là cho đồng nghiệp thấy bạn thực sự hiểu áp lực của họ.',
        en: 'Empathy does not mean agreeing with everything—it means showing coworkers you genuinely hear their concerns.',
      },
      vocab: [
        { en: 'empathy', ipa: '/ˈem.pə.θi/', vi: 'sự thấu cảm', example: 'Empathy builds psychological safety across a team.', exampleVi: 'Sự thấu cảm xây dựng cảm giác an toàn tâm lý trong nhóm.' },
        { en: 'validate', ipa: '/ˈvæl.ə.deɪt/', vi: 'công nhận, xác nhận (cảm xúc/góc nhìn là hợp lý)', example: 'Validating a teammate’s frustration lowers their defensiveness.', exampleVi: 'Công nhận sự bức xúc của đồng đội giúp giảm tâm lý phòng thủ của họ.' },
        { en: 'paraphrase', ipa: '/ˈper.ə.freɪz/', vi: 'diễn đạt lại bằng lời của mình để kiểm tra độ hiểu', example: 'Paraphrasing what you heard proves you were truly listening.', exampleVi: 'Diễn đạt lại điều vừa nghe chứng tỏ bạn đã thực sự lắng nghe.' },
        { en: 'de-escalate', ipa: '/ˌdiːˈes.kə.leɪt/', vi: 'hạ nhiệt, làm dịu (căng thẳng)', example: 'A calm question can de-escalate a heated meeting.', exampleVi: 'Một câu hỏi điềm tĩnh có thể hạ nhiệt cả cuộc họp căng thẳng.' },
      ],
      patterns: [
        {
          en: 'Before [offering your own solution], [paraphrase their concern] to [validate how they feel].',
          vi: 'Trước khi [đưa ra giải pháp của bạn], hãy [diễn đạt lại mối bận tâm của họ] để [công nhận cảm xúc của họ].',
        },
      ],
      pronunciation: [
        {
          sound: 'empathy /ˈem.pə.θi/',
          ipa: '/ˈem.pə.θi/',
          tip: { vi: 'Nhấn âm đầu EM, âm /θ/ đặt lưỡi nhẹ giữa răng: EM-pờ-thi.', en: 'Stress EM and soften /θ/: EM-puh-thee.' },
          example: 'empathy · validate · de-escalate',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Two members of my team kept interrupting each other during yesterday’s sprint review.' },
        { speaker: 'B', text: 'How did you de-escalate the tension?' },
        { speaker: 'A', text: 'I paused the debate and paraphrased both sides—just to validate their concerns before problem-solving.' },
        { speaker: 'B', text: 'Smart move. Once people feel heard, empathy replaces defensiveness.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm bài quiz 2 câu.', en: 'Listen and complete the 2 quiz items.' },
        { vi: 'Nói 1 câu mẫu công nhận cảm xúc đồng nghiệp bằng "It sounds like...".', en: 'Say 1 sentence validating a coworker’s feeling using "It sounds like...".' },
      ],
      voicePromptEn: 'Paraphrasing a teammate’s concern validates their perspective and helps de-escalate tension.',
      voicePromptVi: 'Diễn đạt lại bận tâm của đồng đội giúp công nhận góc nhìn của họ và hạ nhiệt căng thẳng.',
      nextDayTeaser: { vi: 'Ngày 3: Góp ý thẳng thắn mà vẫn giữ sự tôn trọng!', en: 'Day 3: Giving Constructive Feedback Without Friction!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w254d2-q1',
            question: { vi: 'Người A đã làm gì để hạ nhiệt cuộc họp căng thẳng?', en: 'How did Speaker A de-escalate the tense review meeting?' },
            options: ['Paraphrased both sides to validate concerns', 'Ended the call immediately', 'Took one person’s side'],
            correctIndex: 0,
            explanation: { vi: 'Tạm dừng tranh luận và diễn đạt lại ý hai bên để công nhận bận tâm của họ.', en: 'Paused the debate and paraphrased both sides to validate concerns.' },
          },
          {
            id: 'w254d2-q2',
            question: { vi: 'Điều gì xảy ra khi mọi người cảm thấy được lắng nghe?', en: 'What happens once people feel heard?' },
            options: ['Empathy replaces defensiveness', 'Arguments get louder', 'Deadlines disappear'],
            correctIndex: 0,
            explanation: { vi: 'Sự thấu cảm thay thế cho tâm lý phòng thủ.', en: 'Empathy replaces defensiveness.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'constructive-feedback-eq',
      title: { vi: 'Phản hồi xây dựng & Giao tiếp không phán xét', en: 'Constructive Feedback Without Friction' },
      subtitle: { vi: 'constructive, specific, behavior, intent, receptive', en: 'Deliver tough feedback clearly without triggering defensiveness' },
      goal: {
        vi: 'Góp ý thẳng thắn nhưng mang tính xây dựng bằng cách tập trung vào hành vi cụ thể thay vì phán xét tính cách.',
        en: 'Deliver direct, constructive feedback focused on specific behaviors rather than personal labels.',
      },
      intro: {
        vi: 'Góp ý thế nào để người nghe tiếp thu (receptive) thay vì tự ái? Bí quyết là tách biệt hành vi cụ thể khỏi phẩm chất cá nhân.',
        en: 'How do you give honest feedback so colleagues stay receptive instead of defensive? Separate specific behavior from personal character.',
      },
      vocab: [
        { en: 'constructive', ipa: '/kənˈstrʌk.tɪv/', vi: 'mang tính xây dựng', example: 'Constructive feedback focuses on how to improve the next step.', exampleVi: 'Phản hồi xây dựng tập trung vào cách cải thiện bước tiếp theo.' },
        { en: 'receptive', ipa: '/rɪˈsep.tɪv/', vi: 'cởi mở tiếp thu', example: 'People are more receptive when feedback is private and specific.', exampleVi: 'Mọi người cởi mở tiếp thu hơn khi góp ý được nói riêng và cụ thể.' },
        { en: 'behavior', ipa: '/bɪˈheɪ.vjɚ/', vi: 'hành vi cụ thể', example: 'Describe the observable behavior rather than guessing someone’s motives.', exampleVi: 'Hãy mô tả hành vi quan sát được thay vì đoán động cơ của người khác.' },
        { en: 'clarify', ipa: '/ˈkler.ə.faɪ/', vi: 'làm rõ', example: 'Let me clarify what I meant so there is no misunderstanding.', exampleVi: 'Để mình làm rõ ý mình muốn nói để tránh hiểu nhầm.' },
      ],
      patterns: [
        {
          en: 'When we focus on [specific behavior] rather than [personal labels], colleagues stay much more [receptive].',
          vi: 'Khi ta tập trung vào [hành vi cụ thể] thay vì [dán nhãn cá nhân], đồng nghiệp sẽ [cởi mở tiếp thu] hơn nhiều.',
        },
      ],
      pronunciation: [
        {
          sound: 'constructive /kənˈstrʌk.tɪv/',
          ipa: '/kənˈstrʌk.tɪv/',
          tip: { vi: 'Nhấn âm 2 STRUC: kần-STRẮK-tiv.', en: 'Stress STRUC: kuhn-STRUK-tiv.' },
          example: 'constructive · receptive · behavior',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I need to tell a teammate their slides were confusing, without sounding harsh.' },
        { speaker: 'B', text: 'Avoid vague labels like "messy." Focus on one specific behavior and its impact.' },
        { speaker: 'A', text: 'Like, "Because the charts lacked titles, the client got lost during slide four"?' },
        { speaker: 'B', text: 'Exactly! That sounds constructive and objective, so they will stay receptive.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu quiz.', en: 'Listen and answer the 2 quiz items.' },
        { vi: 'Chuyển 1 lời chê chung chung thành 1 câu góp ý cụ thể, xây dựng.', en: 'Turn a vague criticism into a specific, constructive comment.' },
      ],
      voicePromptEn: 'Focusing on specific behavior and impact keeps constructive feedback clear and helps teammates stay receptive.',
      voicePromptVi: 'Tập trung vào hành vi cụ thể và tác động giúp phản hồi xây dựng rõ ràng và đồng đội dễ tiếp thu hơn.',
      nextDayTeaser: { vi: 'Ngày 4: Thiết lập an toàn tâm lý & Phục hồi sau sai sót!', en: 'Day 4: Psychological Safety & Recovering from Mistakes!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w254d3-q1',
            question: { vi: 'Tại sao nên tránh các nhãn chung chung như "messy"?', en: 'Why should you avoid vague labels like "messy"?' },
            options: ['Focusing on specific behavior and impact keeps people receptive', 'Slides never need titles', 'Clients prefer confusion'],
            correctIndex: 0,
            explanation: { vi: 'Tập trung vào hành vi cụ thể giúp người nghe cởi mở tiếp thu hơn.', en: 'Specific behavior and impact keep colleagues receptive.' },
          },
          {
            id: 'w254d3-q2',
            question: { vi: 'Ví dụ góp ý nào được đánh giá là xây dựng?', en: 'Which example is constructive feedback?' },
            options: ['Pointing out that missing chart titles confused the client', 'Saying someone is careless', 'Waiting until next year'],
            correctIndex: 0,
            explanation: { vi: 'Chỉ rõ việc thiếu tiêu đề biểu đồ làm khách hàng bối rối.', en: 'Noting that missing chart titles confused the client.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'psychological-safety-resilience',
      title: { vi: 'An toàn tâm lý & Bản lĩnh cảm xúc', en: 'Psychological Safety & Emotional Resilience' },
      subtitle: { vi: 'psychological safety, speak up, accountable, resilience, trust', en: 'Explain how high-EQ teams handle mistakes openly' },
      goal: {
        vi: 'Trình bày được khái niệm an toàn tâm lý (psychological safety) và cách nhóm có EQ cao xử lý sai sót.',
        en: 'Explain psychological safety and how emotionally intelligent teams learn from mistakes.',
      },
      intro: {
        vi: 'Ở một tập thể có an toàn tâm lý cao, nhân viên dám lên tiếng sớm khi thấy rủi ro thay vì giấu lỗi vì sợ bị trừng phạt.',
        en: 'In teams with psychological safety, people speak up early about risks instead of hiding mistakes out of fear.',
      },
      vocab: [
        { en: 'psychological safety', ipa: '/ˌsaɪ.kəˈlɑː.dʒɪ.kəl ˈseɪf.ti/', vi: 'sự an toàn tâm lý (dám nói thật mà không sợ bị bẽ mặt)', example: 'Psychological safety encourages junior staff to share bold ideas.', exampleVi: 'An toàn tâm lý khuyến khích nhân sự trẻ dám chia sẻ ý tưởng táo bạo.' },
        { en: 'speak up', ipa: '/spiːk ʌp/', vi: 'mạnh dạn lên tiếng', example: 'Teams catch bugs faster when everyone feels safe to speak up.', exampleVi: 'Nhóm phát hiện lỗi nhanh hơn khi ai cũng thấy an toàn để lên tiếng.' },
        { en: 'resilience', ipa: '/rɪˈzɪl.jəns/', vi: 'khả năng phục hồi, bản lĩnh vượt khó', example: 'Emotional resilience helps teams bounce back after a tough launch.', exampleVi: 'Bản lĩnh cảm xúc giúp nhóm đứng dậy nhanh sau một đợt ra mắt khó khăn.' },
        { en: 'accountable', ipa: '/əˈkaʊn.t̬ə.bəl/', vi: 'chịu trách nhiệm', example: 'Safe teams still hold each other accountable for quality.', exampleVi: 'Nhóm an toàn vẫn giữ tinh thần chịu trách nhiệm với nhau về chất lượng.' },
      ],
      patterns: [
        {
          en: '[Psychological safety] does not mean [avoiding accountability]; it means [solving problems without blame].',
          vi: '[An toàn tâm lý] không có nghĩa là [né tránh trách nhiệm]; nó có nghĩa là [giải quyết vấn đề mà không đổ lỗi].',
        },
      ],
      pronunciation: [
        {
          sound: 'resilience /rɪˈzɪl.jəns/',
          ipa: '/rɪˈzɪl.jəns/',
          tip: { vi: 'Nhấn âm 2 ZIL: ri-ZÍL-yầns.', en: 'Stress ZIL: ri-ZIL-yuhns.' },
          example: 'resilience · accountable · psychological safety',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Does psychological safety mean nobody ever gets criticized at work?' },
        { speaker: 'B', text: 'Not at all! High-EQ teams stay accountable—they just separate problem-solving from personal blame.' },
        { speaker: 'A', text: 'So people feel safe to speak up if they spot a flaw early?' },
        { speaker: 'B', text: 'Yes, and that builds trust and emotional resilience when projects hit unexpected bumps.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu quiz.', en: 'Listen and answer the 2 quiz items.' },
        { vi: 'Nói 1 câu làm rõ hiểu lầm về "psychological safety".', en: 'Say 1 sentence clarifying what psychological safety does and does not mean.' },
      ],
      voicePromptEn: 'Psychological safety does not remove accountability; it lets people speak up early and solve problems without blame.',
      voicePromptVi: 'An toàn tâm lý không xóa bỏ trách nhiệm; nó giúp mọi người dám lên tiếng sớm và giải quyết vấn đề mà không đổ lỗi.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói 1–2 phút về Trí tuệ cảm xúc nơi công sở!', en: 'Day 5: 1–2 minute talk on Emotional Intelligence at Work!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w254d4-q1',
            question: { vi: 'Nhóm có an toàn tâm lý xử lý trách nhiệm (accountability) thế nào?', en: 'How do psychologically safe teams handle accountability?' },
            options: ['They stay accountable while separating problem-solving from blame', 'They never review mistakes', 'They fire anyone who speaks up'],
            correctIndex: 0,
            explanation: { vi: 'Vẫn giữ trách nhiệm nhưng tách biệt giải quyết vấn đề khỏi đổ lỗi cá nhân.', en: 'They remain accountable while separating problem-solving from blame.' },
          },
          {
            id: 'w254d4-q2',
            question: { vi: 'Lợi ích khi mọi người dám lên tiếng sớm là gì?', en: 'What is the benefit when team members speak up early?' },
            options: ['Higher trust and faster problem detection', 'Longer meetings with no action', 'More impulsive emails'],
            correctIndex: 0,
            explanation: { vi: 'Tăng niềm tin và khả năng phục hồi khi dự án gặp trục trặc.', en: 'It builds trust and resilience when bumps occur.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'week254-eq-workplace-talk',
      title: { vi: 'Tổng hợp: Trí tuệ cảm xúc trong hợp tác nhóm', en: 'Review: EQ in Modern Collaboration' },
      subtitle: { vi: 'Kết hợp tự nhận thức, thấu cảm, phản hồi xây dựng và an toàn tâm lý', en: 'Synthesize Week 254 into a 1–2 minute B2 talk' },
      goal: {
        vi: 'Trình bày mạch lạc 1–2 phút về vai trò của EQ trong hiệu suất nhóm và giải quyết xung đột.',
        en: 'Deliver a 1–2 minute talk on how EQ drives team trust and constructive collaboration.',
      },
      intro: {
        vi: 'Ngày 5 kết nối toàn bộ tuần 254 thành một bài nói B2 hoàn chỉnh: quản trị cảm xúc cá nhân → lắng nghe thấu cảm → phản hồi xây dựng → an toàn tâm lý.',
        en: 'Bring Week 254 together into a cohesive talk: self-awareness, active empathy, constructive feedback, and psychological safety.',
      },
      vocab: [
        { en: 'rapport', ipa: '/ræˈpɔːr/', vi: 'sự gắn kết, thấu hiểu lẫn nhau (âm t câm)', example: 'Consistent empathy builds lasting rapport across departments.', exampleVi: 'Sự thấu cảm đều đặn xây dựng gắn kết bền vững giữa các phòng ban.' },
      ],
      patterns: [
        {
          en: 'When [self-awareness] meets [active empathy], teams build the [rapport and psychological safety] needed to thrive.',
          vi: 'Khi [tự nhận thức] kết hợp với [thấu cảm chủ động], nhóm xây dựng được [sự gắn kết và an toàn tâm lý] để phát triển.',
        },
      ],
      pronunciation: [
        {
          sound: 'rapport /ræˈpɔːr/',
          ipa: '/ræˈpɔːr/',
          tip: { vi: 'Âm "t" cuối câm! Đọc là ra-POR.', en: 'Silent final "t": ra-POR.' },
          example: 'rapport · empathy · resilience',
        },
      ],
      audioLines: [
        'In modern workplaces, emotional intelligence is often the hidden engine behind high-performing teams.',
        'It begins with self-awareness—pausing to compose ourselves rather than reacting impulsively under pressure.',
        'Next comes empathy: paraphrasing a colleague’s concern to validate their perspective and de-escalate tension.',
        'When giving tough feedback, focusing on specific behaviors keeps teammates receptive instead of defensive.',
        'Over time, these habits build rapport and psychological safety, allowing people to speak up early and stay resilient through setbacks.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần và chú ý âm câm ở "rapport".', en: 'Listen twice, noting silent "t" in "rapport".' },
        { vi: 'Nói 60–90 giây về kỹ năng EQ quan trọng nhất trong môi trường làm việc của bạn.', en: 'Speak for 60–90 seconds on the most valuable EQ skill at work.' },
      ],
      voicePromptEn: 'Self-awareness and empathy build the rapport and psychological safety that help teams stay resilient.',
      voicePromptVi: 'Tự nhận thức và thấu cảm xây dựng sự gắn kết và an toàn tâm lý giúp đội ngũ vững vàng.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ nhanh về Trí tuệ cảm xúc!', en: 'Day 6: Speed Drill on Emotional Intelligence!' },
    },
    {
      dayNumber: 6,
      slug: 'week254-speed-drill',
      title: { vi: 'Phản xạ nhanh: Trí tuệ cảm xúc', en: 'Speed Drill: Emotional Intelligence' },
      subtitle: { vi: 'Trả lời điềm tĩnh, sắc nét trong 5–6 giây', en: 'Respond calmly and clearly in 5–6 seconds' },
      goal: {
        vi: 'Phản xạ nhanh về tự nhận thức, thấu cảm, phản hồi xây dựng và an toàn tâm lý.',
        en: 'Answer prompts on self-awareness, empathy, constructive feedback, and psychological safety.',
      },
      intro: {
        vi: 'Trả lời bằng 1 hành động EQ cụ thể + kết quả tích cực mang lại.',
        en: 'Give one concrete EQ action plus its positive team outcome.',
      },
      vocab: [
        { en: 'tactful', ipa: '/ˈtækt.fəl/', vi: 'khéo léo, tế nhị', example: 'A tactful phrasing keeps difficult conversations productive.', exampleVi: 'Cách diễn đạt khéo léo giữ cho cuộc trao đổi khó khăn vẫn hiệu quả.' },
      ],
      patterns: [
        {
          en: 'To [keep a colleague receptive], I use [tactful, behavior-focused feedback].',
          vi: 'Để [giữ đồng nghiệp cởi mở tiếp thu], tôi dùng [phản hồi khéo léo tập trung vào hành vi].',
        },
      ],
      pronunciation: [
        {
          sound: 'empathy · impulsive · rapport',
          ipa: '/ˈem.pə.θi · ɪmˈpʌl.sɪv · ræˈpɔːr/',
          tip: { vi: 'Nhấn đúng trọng âm và nhớ âm t câm ở "rapport".', en: 'Keep stress accurate and "t" silent in "rapport".' },
          example: 'empathy · impulsive · rapport',
        },
      ],
      audioLines: [
        'How do you handle a sharp email? Pause, compose yourself, and clarify the issue calmly instead of reacting impulsively!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng thời gian.', en: 'Complete all 5 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'Tactful, behavior-focused feedback keeps teammates receptive and builds lasting rapport.',
      voicePromptVi: 'Phản hồi khéo léo tập trung vào hành vi giúp đồng đội cởi mở và xây dựng gắn kết bền lâu.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai xử lý bất đồng căng thẳng với đồng nghiệp!', en: 'Day 7: Role-play de-escalating a tense project disagreement!' },
      speedDrill: [
        {
          id: 'w254-sd1',
          questionEn: 'What should you do right after reading an irritating work email?',
          questionVi: 'Bạn nên làm gì ngay sau khi đọc một email công việc gây bực bội?',
          responseSeconds: 5,
          modelAnswerEn: 'Pause to compose yourself instead of sending an impulsive reply.',
          hintVi: 'Dùng "compose yourself" và "impulsive".',
        },
        {
          id: 'w254-sd2',
          questionEn: 'How can paraphrasing de-escalate a heated meeting?',
          questionVi: 'Việc diễn đạt lại ý giúp hạ nhiệt cuộc họp căng thẳng thế nào?',
          responseSeconds: 6,
          modelAnswerEn: 'It validates both sides’ concerns, showing empathy before you start problem-solving.',
          hintVi: 'Dùng "validate" và "empathy".',
        },
        {
          id: 'w254-sd3',
          questionEn: 'How do you make tough feedback easier for a teammate to accept?',
          questionVi: 'Làm sao để lời góp ý thẳng thắn dễ được đồng nghiệp tiếp nhận hơn?',
          responseSeconds: 6,
          modelAnswerEn: 'Focus on specific behavior and its impact rather than personal labels.',
          hintVi: 'Dùng "specific behavior" và "receptive".',
        },
        {
          id: 'w254-sd4',
          questionEn: 'What does psychological safety mean in practice?',
          questionVi: 'An toàn tâm lý có nghĩa là gì trong thực tế?',
          responseSeconds: 6,
          modelAnswerEn: 'Team members feel safe to speak up about risks or mistakes without fear of blame.',
          hintVi: 'Dùng "speak up" và không đổ lỗi.',
        },
        {
          id: 'w254-sd5',
          questionEn: 'Why is self-awareness the starting point of emotional intelligence?',
          questionVi: 'Tại sao tự nhận thức là điểm khởi đầu của trí tuệ cảm xúc?',
          responseSeconds: 5,
          modelAnswerEn: 'Because you must recognize your own triggers before you can manage reactions calmly.',
          hintVi: 'Nói về nhận diện điểm kích hoạt cảm xúc.',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week254-roleplay',
      title: { vi: 'Nhập vai: Hạ nhiệt bất đồng & Góp ý xây dựng', en: 'Role-Play: De-escalating a Project Clash' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng đồng nghiệp Tuấn đang bực bội vì trễ tiến độ', en: '8-turn conversation with frustrated teammate Tuan' },
      goal: {
        vi: 'Áp dụng tự nhận thức, lắng nghe thấu cảm và phản hồi dựa trên hành vi để giải quyết xung đột chuyên nghiệp.',
        en: 'Use composure, active empathy, and behavior-focused feedback to resolve a tense disagreement.',
      },
      intro: {
        vi: 'Đồng nghiệp Tuấn đang rất căng thẳng và buông lời trách móc nhóm thiết kế chậm trễ trước mặt mọi người. Hãy giữ bình tĩnh, công nhận áp lực của Tuấn và đưa cuộc trao đổi về hướng xây dựng!',
        en: 'Teammate Tuan is frustrated about a delayed handoff and sounded harsh in chat. Stay composed, validate his pressure, and steer toward constructive solutions.',
      },
      vocab: [
        { en: 'common ground', ipa: '/ˈkɑː.mən ɡraʊnd/', vi: 'điểm chung để cùng hợp tác', example: 'Finding common ground turns tension into teamwork.', exampleVi: 'Tìm điểm chung biến căng thẳng thành tinh thần đồng đội.' },
      ],
      patterns: [
        {
          en: 'It sounds like [you are under huge pressure for tomorrow’s demo]. Let us [find common ground and fix the handoff].',
          vi: 'Nghe có vẻ [bạn đang chịu áp lực lớn cho buổi demo ngày mai]. Hãy [tìm điểm chung và xử lý phần bàn giao].',
        },
      ],
      pronunciation: [
        {
          sound: 'validate · constructive · common ground',
          ipa: '/ˈvæl.ə.deɪt · kənˈstrʌk.tɪv · ˈkɑː.mən ɡraʊnd/',
          tip: { vi: 'Giữ giọng trầm, chậm và hợp tác.', en: 'Keep a steady, calm, collaborative tone.' },
          example: 'validate · constructive · common ground',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Your team missed the handoff again! This makes my whole side look disorganized.' },
        { speaker: 'B', text: 'I hear how stressful tomorrow’s deadline is for you, and I want to de-escalate this so we solve it together.' },
        { speaker: 'A', text: 'I just hate getting surprised at the last minute.' },
        { speaker: 'B', text: 'That is completely fair. Let us clarify a 24-hour check-in rule going forward.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Tuấn.', en: 'Complete the 8-turn role-play with Tuan.' },
      ],
      voicePromptEn: 'I hear how stressful this deadline is for you; let us find common ground and clarify a clearer handoff.',
      voicePromptVi: 'Mình hiểu hạn chót này áp lực với bạn thế nào; hãy tìm điểm chung và làm rõ quy trình bàn giao hơn nhé.',
      nextDayTeaser: { vi: 'Tuần 255: Giải thích một nghiên cứu khoa học dễ hiểu!', en: 'Week 255: Explaining a Scientific Study Clearly!' },
      rolePlay: {
        scenario: { vi: 'Trao đổi riêng 1-1 với đồng nghiệp Tuấn sau khi Tuấn nhắn tin gay gắt trong nhóm.', en: '1-on-1 follow-up with teammate Tuan after a tense message about a delayed handoff.' },
        partnerName: 'Tuan',
        learnerRole: 'Đồng nghiệp có EQ cao (Emotionally Intelligent Teammate)',
        lines: [
          { speaker: 'partner', en: 'Look, I am really annoyed. The data files came in four hours late, and now my presentation is completely behind!', vi: 'Nghe này, mình thật sự bực rồi đấy. File dữ liệu gửi trễ tận bốn tiếng, giờ bài thuyết trình của mình bị chậm hết rồi!' },
          { speaker: 'learner', en: 'I hear how stressful this deadline is for you, and I took a moment to compose myself so we can solve it calmly.', vi: 'Mình hiểu hạn chót này áp lực với bạn thế nào, và mình đã bình tĩnh lại một chút để hai đứa xử lý êm đẹp nhất.', hint: { vi: 'Công nhận cảm xúc + dùng "compose myself".', en: 'Validate his stress and mention composure.' } },
          { speaker: 'partner', en: 'I appreciate that. It just felt like nobody respected my timeline.', vi: 'Cảm ơn bạn. Chỉ là tôi cảm thấy như không ai tôn trọng tiến độ của tôi.' },
          { speaker: 'learner', en: 'That makes sense—nobody likes last-minute surprises. To clarify, we hit an unexpected data bug, not a lack of care.', vi: 'Điều đó dễ hiểu mà—ai cũng ghét bị động phút chót. Mình làm rõ chút là tụi mình gặp lỗi dữ liệu đột xuất chứ không phải thiếu tôn trọng đâu.', hint: { vi: 'Dùng "clarify" và tách ý định khỏi sự cố.', en: 'Use "clarify" and separate intent from the bug.' } },
          { speaker: 'partner', en: 'Okay, good to know. Still, the message in the group chat earlier got pretty heated.', vi: 'Được, biết vậy là tốt. Nhưng tin nhắn trong nhóm chat lúc nãy khá gay gắt.' },
          { speaker: 'learner', en: 'Agreed. For constructive feedback going forward, flagging delays two hours early—and messaging privately first—keeps everyone receptive.', vi: 'Đồng ý. Để góp ý mang tính xây dựng về sau, báo trễ sớm hai tiếng và nhắn riêng trước sẽ giúp mọi người dễ tiếp thu hơn.', hint: { vi: 'Dùng "constructive", "receptive".', en: 'Use "constructive" and "receptive".' } },
          { speaker: 'partner', en: 'Fair enough—I reacted impulsively in the main channel too. How do we prevent this next week?', vi: 'Cũng phải—tôi cũng phản ứng bốc đồng trong kênh chung. Làm sao để tuần sau không lặp lại chuyện này?' },
          { speaker: 'learner', en: 'Let us find common ground: a quick 10 a.m. status ping builds psychological safety so both sides can speak up early.', vi: 'Mình tìm điểm chung nhé: một tin nhắn cập nhật nhanh lúc 10 giờ sáng sẽ tạo an toàn tâm lý để hai bên lên tiếng sớm.', hint: { vi: 'Dùng "common ground", "psychological safety", "speak up".', en: 'Use "common ground", "psychological safety", and "speak up".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w254-c1', label: { vi: 'Hạ nhiệt căng thẳng bằng thấu cảm & điềm tĩnh', en: 'De-escalated tension with composure & empathy' }, description: { vi: 'Dùng chuẩn "compose", "validate", "clarify".', en: 'Validated pressure before explaining.' }, maxPoints: 5 },
        { id: 'w254-c2', label: { vi: 'Đề xuất giải pháp hành vi & an toàn tâm lý', en: 'Proposed behavior-focused fix & safety' }, description: { vi: 'Dùng được "constructive", "receptive", "common ground", "speak up".', en: 'Agreed on clear check-in norms.' }, maxPoints: 5 },
        { id: 'w254-c3', label: { vi: 'Ngữ điệu điềm đạm & phát âm chuẩn', en: 'Calm tone & clear pronunciation' }, description: { vi: 'Phát âm rõ "empathy", "constructive", "psychological safety".', en: 'Steady pacing and accurate stress.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_255 = buildWeekLessons({
  weekNumber: 255,
  level: 'Level B1→B2',
  weekTitleVi: 'Giải thích một nghiên cứu khoa học dễ hiểu',
  weekTitleEn: 'Explaining a Scientific Study Clearly',
  days: [
    {
      dayNumber: 1,
      slug: 'anatomy-of-a-study',
      title: { vi: 'Cấu trúc một nghiên cứu khoa học', en: 'Anatomy of a Scientific Study' },
      subtitle: { vi: 'methodology, control group, finding, peer-reviewed, jargon', en: 'Break down a research paper without drowning in jargon' },
      goal: {
        vi: 'Tóm tắt được 4 phần cốt lõi của một nghiên cứu (câu hỏi, phương pháp, kết quả, ý nghĩa) bằng ngôn ngữ dễ hiểu.',
        en: 'Summarize a study’s question, methodology, findings, and takeaway in plain English.',
      },
      intro: {
        vi: 'Tuần 255 trang bị cho bạn kỹ năng vàng ở trình độ B2: đọc hiểu và giải thích lại một nghiên cứu khoa học cho người không chuyên nghe mà vẫn chính xác.',
        en: 'Week 255 teaches a core B2 communication skill: translating a scientific study into clear, accurate everyday English.',
      },
      vocab: [
        { en: 'methodology', ipa: '/ˌmeθ.əˈdɑː.lə.dʒi/', vi: 'phương pháp nghiên cứu', example: 'Before trusting a headline, check the study’s methodology.', exampleVi: 'Trước khi tin một tiêu đề, hãy kiểm tra phương pháp nghiên cứu.' },
        { en: 'control group', ipa: '/kənˈtroʊl ɡruːp/', vi: 'nhóm đối chứng', example: 'Comparing the test group with a control group isolates the real effect.', exampleVi: 'So sánh nhóm thử nghiệm với nhóm đối chứng giúp tách biệt tác động thật.' },
        { en: 'peer-reviewed', ipa: '/ˌpɪr.rɪˈvjuːd/', vi: 'được bình duyệt bởi chuyên gia cùng ngành', example: 'Peer-reviewed journals screen out weak or flawed studies.', exampleVi: 'Tạp chí bình duyệt sàng lọc các nghiên cứu yếu hoặc thiếu sót.' },
        { en: 'finding', ipa: '/ˈfaɪn.dɪŋ/', vi: 'phát hiện, kết quả nghiên cứu', example: 'The main finding was that short walks improved afternoon recall.', exampleVi: 'Phát hiện chính là đi bộ ngắn giúp cải thiện trí nhớ buổi chiều.' },
        { en: 'jargon', ipa: '/ˈdʒɑːr.ɡən/', vi: 'thuật ngữ chuyên ngành khó hiểu', example: 'Good science communicators replace heavy jargon with clear analogies.', exampleVi: 'Người truyền đạt khoa học giỏi thay thuật ngữ nặng nề bằng ví dụ so sánh dễ hiểu.' },
      ],
      patterns: [
        {
          en: 'In plain terms, this [peer-reviewed] study tested [whether short breaks boost focus] by comparing [two groups].',
          vi: 'Nói một cách dễ hiểu, nghiên cứu [được bình duyệt] này kiểm tra [liệu nghỉ ngắn có tăng tập trung không] bằng cách so sánh [hai nhóm].',
        },
      ],
      pronunciation: [
        {
          sound: 'methodology /ˌmeθ.əˈdɑː.lə.dʒi/',
          ipa: '/ˌmeθ.əˈdɑː.lə.dʒi/',
          tip: { vi: 'Nhấn âm 3 DOL: me-thờ-ĐÓ-lờ-ji.', en: 'Stress DOL: meth-uh-DOL-uh-jee.' },
          example: 'methodology · peer-reviewed · jargon',
        },
      ],
      audioLines: [
        'Explaining science clearly does not mean dumbing it down—it means removing unnecessary jargon.',
        'Start by stating the core question the researchers wanted to answer.',
        'Next, briefly describe the methodology, such as how many participants joined and whether there was a control group.',
        'Then share the headline finding in plain numbers rather than vague adjectives.',
        'Finally, mention whether the paper is peer-reviewed so listeners know how solid the evidence is.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu và ghi nhớ 4 bước tóm tắt nghiên cứu.', en: 'Listen to the 5 lines and note the 4-step study summary.' },
        { vi: 'Thu âm 3 câu giới thiệu một nghiên cứu giả định bằng "In plain terms...".', en: 'Record 3 sentences introducing a study using "In plain terms...".' },
      ],
      voicePromptEn: 'In plain terms, this peer-reviewed study used a control group to test whether morning light improves focus.',
      voicePromptVi: 'Nói dễ hiểu, nghiên cứu được bình duyệt này dùng nhóm đối chứng để kiểm tra xem ánh nắng sáng có tăng tập trung không.',
      nextDayTeaser: { vi: 'Ngày 2: Dùng phép so sánh (Analogies) để giải thích số liệu khó!', en: 'Day 2: Using Analogies & Concrete Numbers!' },
    },
    {
      dayNumber: 2,
      slug: 'analogies-and-clear-numbers',
      title: { vi: 'Dùng phép so sánh & Con số trực quan', en: 'Using Analogies & Concrete Numbers' },
      subtitle: { vi: 'analogy, put into perspective, relative risk, absolute, visualize', en: 'Turn abstract percentages into memorable everyday comparisons' },
      goal: {
        vi: 'Nghe hiểu cách biến số liệu thống kê khô khan thành hình ảnh so sánh trực quan và tránh bẫy phần trăm tương đối.',
        en: 'Turn abstract statistics into clear analogies and distinguish relative from absolute numbers.',
      },
      intro: {
        vi: '"Giảm 50% nguy cơ" nghe rất khủng, nhưng nếu nguy cơ gốc là 2 trên 1.000 xuống 1 trên 1.000 thì sao? Hôm nay ta học cách đưa con số về đúng ngữ cảnh.',
        en: '"50% lower risk" sounds huge—until you learn it dropped from 2 in 1,000 to 1 in 1,000. Today we learn to put numbers into perspective.',
      },
      vocab: [
        { en: 'analogy', ipa: '/əˈnæl.ə.dʒi/', vi: 'phép so sánh tương đồng', example: 'Using a traffic analogy makes network congestion easy to picture.', exampleVi: 'Dùng phép so sánh giao thông giúp dễ hình dung tắc nghẽn mạng.' },
        { en: 'put into perspective', ipa: '/pʊt ˈɪn.tə pɚˈspek.tɪv/', vi: 'đặt vào đúng bối cảnh để dễ hình dung tỷ lệ thật', example: 'Absolute numbers put dramatic percentages into perspective.', exampleVi: 'Con số tuyệt đối đặt các tỷ lệ phần trăm giật gân về đúng bối cảnh.' },
        { en: 'relative', ipa: '/ˈrel.ə.t̬ɪv/', vi: 'tương đối', example: 'A 50% relative change can still represent a tiny absolute difference.', exampleVi: 'Thay đổi tương đối 50% vẫn có thể chỉ là chênh lệch tuyệt đối rất nhỏ.' },
        { en: 'statistically significant', ipa: '/stəˈtɪs.tɪk.li sɪɡˈnɪf.ə.kənt/', vi: 'có ý nghĩa thống kê (không phải do ngẫu nhiên)', example: 'The difference was statistically significant, though modest in daily life.', exampleVi: 'Sự khác biệt có ý nghĩa thống kê, dù mức độ trong đời thực khá khiêm tốn.' },
      ],
      patterns: [
        {
          en: 'To [put that percentage into perspective], think of it as [moving from two cases in a thousand to one].',
          vi: 'Để [đặt tỷ lệ phần trăm đó vào đúng bối cảnh], hãy hình dung nó như [giảm từ hai ca trên một nghìn xuống còn một].',
        },
      ],
      pronunciation: [
        {
          sound: 'analogy /əˈnæl.ə.dʒi/',
          ipa: '/əˈnæl.ə.dʒi/',
          tip: { vi: 'Nhấn âm 2 NAL: ờ-NÁ-lờ-ji.', en: 'Stress NAL: uh-NAL-uh-jee.' },
          example: 'analogy · perspective · statistically',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'This article claims a new habit cuts stress risk by fifty percent! That sounds massive.' },
        { speaker: 'B', text: 'Always check whether that fifty percent is relative or absolute.' },
        { speaker: 'A', text: 'What is the difference?' },
        { speaker: 'B', text: 'To put it into perspective, dropping from two people in a hundred to one is a fifty percent relative drop—yet only one percent overall.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu quiz.', en: 'Listen and answer the 2 quiz items.' },
        { vi: 'Tập nói câu ví dụ với "To put it into perspective...".', en: 'Practice saying a sentence with "To put it into perspective...".' },
      ],
      voicePromptEn: 'To put that relative percentage into perspective, the absolute change was only one person in a hundred.',
      voicePromptVi: 'Để đặt tỷ lệ tương đối đó vào đúng bối cảnh, mức thay đổi tuyệt đối chỉ là một người trên một trăm.',
      nextDayTeaser: { vi: 'Ngày 3: Nêu giới hạn nghiên cứu (Limitations) & Hedging!', en: 'Day 3: Explaining Limitations & Hedging Accurately!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w255d2-q1',
            question: { vi: 'Giảm từ 2/100 xuống 1/100 là bao nhiêu phần trăm tương đối và tuyệt đối?', en: 'Dropping from 2 in 100 to 1 in 100 is what relative and absolute change?' },
            options: ['50% relative, 1% absolute', '1% relative, 50% absolute', '50% both'],
            correctIndex: 0,
            explanation: { vi: 'Giảm 50% tương đối nhưng chỉ 1% tuyệt đối.', en: '50% relative drop, 1% absolute difference.' },
          },
          {
            id: 'w255d2-q2',
            question: { vi: 'Vì sao nên kiểm tra số tuyệt đối?', en: 'Why should we check absolute numbers?' },
            options: ['They put dramatic percentages into perspective', 'They hide the findings', 'They replace analogies'],
            correctIndex: 0,
            explanation: { vi: 'Giúp đặt các con số phần trăm giật gân về đúng bối cảnh.', en: 'They put dramatic percentages into perspective.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'study-limitations-hedging',
      title: { vi: 'Nêu giới hạn nghiên cứu & Ngôn ngữ thận trọng (Hedging)', en: 'Stating Limitations & Scientific Hedging' },
      subtitle: { vi: 'limitation, suggest, indicate, generalize, cautious', en: 'Communicate uncertainty honestly without losing clarity' },
      goal: {
        vi: 'Dùng được ngôn ngữ thận trọng (suggest, indicate, may) và nêu giới hạn của một nghiên cứu một cách khách quan.',
        en: 'Use hedging verbs and explain study limitations accurately without overclaiming.',
      },
      intro: {
        vi: 'Nhà khoa học hiếm khi nói "proves 100%". Thay vào đó họ dùng "suggests" hoặc "indicates" và nêu rõ giới hạn (limitations). Đây là dấu hiệu của tiếng Anh B2 chuẩn mực.',
        en: 'Scientists rarely say a single paper "proves" everything. Using hedging ("suggests," "indicates") and noting limitations shows B2 precision.',
      },
      vocab: [
        { en: 'limitation', ipa: '/ˌlɪm.əˈteɪ.ʃən/', vi: 'giới hạn, điểm hạn chế', example: 'One limitation of the study was that it only tracked university students.', exampleVi: 'Một hạn chế của nghiên cứu là chỉ theo dõi sinh viên đại học.' },
        { en: 'indicate', ipa: '/ˈɪn.dɪ.keɪt/', vi: 'cho thấy, gợi ý dấu hiệu', example: 'Early results indicate a modest link between sleep and memory.', exampleVi: 'Kết quả bước đầu cho thấy mối liên hệ vừa phải giữa giấc ngủ và trí nhớ.' },
        { en: 'generalize', ipa: '/ˈdʒen.ɚ.ə.laɪz/', vi: 'khái quát hóa cho nhóm rộng hơn', example: 'We cannot generalize findings from mice directly to humans.', exampleVi: 'Ta không thể khái quát hóa thẳng kết quả từ chuột sang con người.' },
        { en: 'overstate', ipa: '/ˌoʊ.vɚˈsteɪt/', vi: 'nói quá, thổi phồng kết luận', example: 'Avoid overstating what a single short-term trial can show.', exampleVi: 'Tránh nói quá những gì một thử nghiệm ngắn hạn đơn lẻ có thể chứng minh.' },
      ],
      patterns: [
        {
          en: 'While the findings [indicate a promising link], one [limitation] is that [we cannot generalize to older adults yet].',
          vi: 'Dù kết quả [cho thấy mối liên hệ đầy hứa hẹn], một [hạn chế] là [ta chưa thể khái quát hóa cho người lớn tuổi].',
        },
      ],
      pronunciation: [
        {
          sound: 'generalize /ˈdʒen.ɚ.ə.laɪz/',
          ipa: '/ˈdʒen.ɚ.ə.laɪz/',
          tip: { vi: 'Nhấn âm đầu GEN: JÉ-nơ-rờ-laiz.', en: 'Stress GEN: JEN-er-uh-lyze.' },
          example: 'generalize · limitation · indicate',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Should I say this new paper "proves" green tea prevents stress?' },
        { speaker: 'B', text: 'Careful—using "proves" overstates a single study. Say the results "suggest" or "indicate" a link.' },
        { speaker: 'A', text: 'And should I mention that it only lasted two weeks?' },
        { speaker: 'B', text: 'Yes! Stating that limitation shows you cannot generalize it to long-term habits yet.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu quiz.', en: 'Listen and answer the 2 quiz items.' },
        { vi: 'Viết/nói 1 câu dùng "indicate" và nêu 1 "limitation".', en: 'Say 1 sentence using "indicate" and stating a "limitation".' },
      ],
      voicePromptEn: 'While the findings indicate a promising link, one limitation is that we cannot generalize from a two-week trial.',
      voicePromptVi: 'Dù kết quả cho thấy mối liên hệ hứa hẹn, một hạn chế là ta chưa thể khái quát hóa từ thử nghiệm hai tuần.',
      nextDayTeaser: { vi: 'Ngày 4: Trả lời câu hỏi hóc búa từ khán giả không chuyên!', en: 'Day 4: Answering Audience Questions Clearly!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w255d3-q1',
            question: { vi: 'Tại sao không nên nói một nghiên cứu đơn lẻ "proves" điều gì đó?', en: 'Why should you avoid saying a single study "proves" a claim?' },
            options: ['It overstates what one study can show', 'Journals ban the word', 'It sounds too uncertain'],
            correctIndex: 0,
            explanation: { vi: 'Dùng "proves" dễ thổi phồng kết luận của một nghiên cứu đơn lẻ.', en: 'Saying "proves" overstates what a single study can demonstrate.' },
          },
          {
            id: 'w255d3-q2',
            question: { vi: 'Nghiên cứu chỉ kéo dài hai tuần gây ra giới hạn gì?', en: 'What limitation does a two-week duration create?' },
            options: ['We cannot generalize it to long-term habits yet', 'The sample size doubles', 'Control groups disappear'],
            correctIndex: 0,
            explanation: { vi: 'Chưa thể khái quát hóa cho thói quen dài hạn.', en: 'We cannot generalize it to long-term habits yet.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'qa-with-non-experts',
      title: { vi: 'Hỏi – Đáp khoa học với người không chuyên', en: 'Handling Non-Expert Q&A Clearly' },
      subtitle: { vi: 'takeaway, replicate, nuanced, bridge, clarify', en: 'Answer skeptical or practical questions without losing accuracy' },
      goal: {
        vi: 'Trả lời được câu hỏi thực tế của người nghe ("Vậy tôi nên áp dụng gì?") một cách chính xác và có chừng mực.',
        en: 'Answer practical audience questions ("So what should I actually do?") accurately and concisely.',
      },
      intro: {
        vi: 'Sau khi nghe tóm tắt nghiên cứu, người nghe luôn hỏi: "Vậy tóm lại áp dụng vào đời sống thế nào?" Hôm nay ta luyện cách đưa ra thông điệp cốt lõi (key takeaway) mà không nói quá.',
        en: 'After hearing a study summary, people always ask: "So what is the practical takeaway?" Today we practice clear, balanced Q&A.',
      },
      vocab: [
        { en: 'key takeaway', ipa: '/kiː ˈteɪk.ə.weɪ/', vi: 'thông điệp cốt lõi đọng lại', example: 'The key takeaway is that consistency matters more than intensity.', exampleVi: 'Thông điệp cốt lõi là sự đều đặn quan trọng hơn cường độ.' },
        { en: 'replicate', ipa: '/ˈrep.lɪ.keɪt/', vi: 'tái lập lại (thí nghiệm để kiểm chứng)', example: 'Other labs need to replicate the finding before guidelines change.', exampleVi: 'Các phòng thí nghiệm khác cần tái lập kết quả trước khi đổi khuyến cáo.' },
        { en: 'preliminary', ipa: '/prɪˈlɪm.ə.ner.i/', vi: 'bước đầu, sơ bộ', example: 'These are preliminary results, not the final word.', exampleVi: 'Đây là kết quả bước đầu, chưa phải kết luận cuối cùng.' },
      ],
      patterns: [
        {
          en: 'The [key takeaway] is [to stay consistent], though [more labs still need to replicate these preliminary results].',
          vi: '[Thông điệp cốt lõi] là [giữ sự đều đặn], dù [nhiều phòng lab khác vẫn cần tái lập các kết quả bước đầu này].',
        },
      ],
      pronunciation: [
        {
          sound: 'preliminary /prɪˈlɪm.ə.ner.i/',
          ipa: '/prɪˈlɪm.ə.ner.i/',
          tip: { vi: 'Nhấn âm 2 LIM: pri-LÍM-ờ-ne-ri.', en: 'Stress LIM: pri-LIM-uh-ner-ee.' },
          example: 'preliminary · replicate · takeaway',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Okay, I get the methodology—but what is the practical takeaway for my daily routine?' },
        { speaker: 'B', text: 'The key takeaway is that a ten-minute walk after meals may help stabilize energy.' },
        { speaker: 'A', text: 'Is it guaranteed to work for everyone?' },
        { speaker: 'B', text: 'No—these findings are still preliminary, and other teams need to replicate them, yet it is a safe habit to try.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu quiz.', en: 'Listen and answer the 2 quiz items.' },
        { vi: 'Tập trả lời câu hỏi "What is the key takeaway?" trong 2 câu.', en: 'Practice answering "What is the key takeaway?" in 2 sentences.' },
      ],
      voicePromptEn: 'The key takeaway is simple and safe to try, even though other labs still need to replicate these preliminary findings.',
      voicePromptVi: 'Thông điệp cốt lõi rất đơn giản và an toàn để thử, dù các phòng thí nghiệm khác vẫn cần tái lập kết quả bước đầu này.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói 1–2 phút giải thích trọn vẹn một nghiên cứu!', en: 'Day 5: 1–2 minute talk explaining a full study clearly!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w255d4-q1',
            question: { vi: 'Thông điệp cốt lõi của nghiên cứu trong hội thoại là gì?', en: 'What is the key takeaway of the study in the dialogue?' },
            options: ['A ten-minute walk after meals may help stabilize energy', 'Running marathons daily', 'Skipping lunch'],
            correctIndex: 0,
            explanation: { vi: 'Đi bộ 10 phút sau bữa ăn có thể giúp ổn định năng lượng.', en: 'A ten-minute walk after meals may help stabilize energy.' },
          },
          {
            id: 'w255d4-q2',
            question: { vi: 'Tại sao người B nói kết quả chưa đảm bảo cho mọi người?', en: 'Why does Speaker B say it is not guaranteed for everyone?' },
            options: ['The findings are preliminary and need to be replicated', 'The study had no topic', 'Walking is dangerous'],
            correctIndex: 0,
            explanation: { vi: 'Kết quả còn mang tính bước đầu và cần được tái lập kiểm chứng.', en: 'The findings are preliminary and still need replication.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'week255-study-briefing-talk',
      title: { vi: 'Tổng hợp: Tóm tắt nghiên cứu trong 90 giây', en: 'Review: 90-Second Study Briefing' },
      subtitle: { vi: 'Thực hành cấu trúc Câu hỏi → Phương pháp → Kết quả → Giới hạn', en: 'Deliver a 90-second plain-English research briefing' },
      goal: {
        vi: 'Trình bày mạch lạc 1–2 phút giải thích một nghiên cứu khoa học cho người không chuyên.',
        en: 'Deliver a 1–2 minute plain-English briefing of a scientific study.',
      },
      intro: {
        vi: 'Ngày 5 là bài thực hành tổng hợp: tóm tắt một nghiên cứu về giấc ngủ trưa ngắn (20-minute nap) theo đúng 4 bước B2 rõ ràng, không thuật ngữ rối rắm.',
        en: 'Practice the full 4-step briefing on a study about 20-minute power naps—clear, engaging, and jargon-free.',
      },
      vocab: [
        { en: 'distill', ipa: '/dɪˈstɪl/', vi: 'chắt lọc, cô đọng lại', example: 'Great communicators distill complex papers into three clear ideas.', exampleVi: 'Người truyền đạt giỏi chắt lọc bài báo phức tạp thành ba ý rõ ràng.' },
      ],
      patterns: [
        {
          en: 'To distill this [peer-reviewed] study: researchers asked [X], used [a control group], and found [Y], with one key [limitation].',
          vi: 'Để cô đọng nghiên cứu [bình duyệt] này: nhóm nghiên cứu đặt câu hỏi [X], dùng [nhóm đối chứng], và phát hiện [Y], kèm một [hạn chế] chính.',
        },
      ],
      pronunciation: [
        {
          sound: 'methodology · preliminary · analogy',
          ipa: '/ˌmeθ.əˈdɑː.lə.dʒi · prɪˈlɪm.ə.ner.i · əˈnæl.ə.dʒi/',
          tip: { vi: 'Ngắt nhịp nhẹ giữa 4 phần để người nghe dễ theo dõi.', en: 'Pause briefly between the 4 sections for clarity.' },
          example: 'methodology · preliminary · analogy',
        },
      ],
      audioLines: [
        'Today I want to distill a peer-reviewed study on whether a twenty-minute afternoon nap boosts alertness.',
        'In plain terms, researchers split sixty office workers into two groups: one took a twenty-minute nap, while the control group rested quietly awake.',
        'Using simple reaction-time tests, the methodology measured focus two hours later.',
        'The main finding indicated that the nap group made roughly twenty percent fewer errors without feeling groggy.',
        'One limitation is that all participants were healthy young adults, so we cannot generalize the results to everyone yet.',
        'Still, the key takeaway is clear: a brief power nap acts like a quick battery recharge—just keep it under twenty minutes.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần và đánh dấu 4 phần (Question, Method, Finding, Limitation).', en: 'Listen twice and spot the 4 sections.' },
        { vi: 'Tóm tắt lại nghiên cứu trên hoặc một nghiên cứu bạn biết trong 60–90 giây.', en: 'Summarize this study (or another you know) in 60–90 seconds.' },
      ],
      voicePromptEn: 'Researchers compared a nap group against a control group, finding fewer errors, though we cannot generalize to all ages yet.',
      voicePromptVi: 'Nhóm nghiên cứu so sánh nhóm ngủ trưa với nhóm đối chứng và thấy ít lỗi hơn, dù chưa thể khái quát hóa cho mọi lứa tuổi.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ nhanh về Giải thích nghiên cứu!', en: 'Day 6: Speed Drill on Explaining Science Clearly!' },
    },
    {
      dayNumber: 6,
      slug: 'week255-speed-drill',
      title: { vi: 'Phản xạ nhanh: Giải thích nghiên cứu', en: 'Speed Drill: Explaining a Study' },
      subtitle: { vi: 'Trả lời gãy gọn trong 5–6 giây', en: 'Respond clearly in 5–6 seconds' },
      goal: {
        vi: 'Phản xạ nhanh về nhóm đối chứng, bình duyệt, tương đối/tuyệt đối, hedging và giới hạn nghiên cứu.',
        en: 'Answer prompts on control groups, peer review, relative numbers, hedging, and limitations.',
      },
      intro: {
        vi: 'Dùng ngôn ngữ rõ ràng, tránh thuật ngữ rối rắm và giữ tốc độ ổn định.',
        en: 'Keep explanations jargon-free, accurate, and steady.',
      },
      vocab: [
        { en: 'plain English', ipa: '/pleɪn ˈɪŋ.ɡlɪʃ/', vi: 'tiếng Anh giản dị, dễ hiểu', example: 'Translating jargon into plain English helps everyone follow.', exampleVi: 'Chuyển thuật ngữ sang tiếng Anh dễ hiểu giúp ai cũng theo kịp.' },
      ],
      patterns: [
        {
          en: 'In [plain English], a [control group] lets researchers [see what happens without the treatment].',
          vi: 'Nói [dễ hiểu] thì [nhóm đối chứng] giúp nhà nghiên cứu [thấy điều gì xảy ra khi không có tác động].',
        },
      ],
      pronunciation: [
        {
          sound: 'peer-reviewed · replicate · overstate',
          ipa: '/ˌpɪr.rɪˈvjuːd · ˈrep.lɪ.keɪt · ˌoʊ.vɚˈsteɪt/',
          tip: { vi: 'Nhấn âm đầu ở "replicate", âm 3 ở "overstate".', en: 'Stress REP in "replicate" and STATE in "overstate".' },
          example: 'peer-reviewed · replicate · overstate',
        },
      ],
      audioLines: [
        'Why do good science explainers mention limitations? Because honest context builds trust instead of overstating preliminary findings!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng thời gian.', en: 'Complete all 5 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'Translating jargon into plain English and noting limitations keeps science communication honest.',
      voicePromptVi: 'Chuyển thuật ngữ sang ngôn ngữ dễ hiểu và nêu rõ giới hạn giúp truyền thông khoa học trung thực.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai phỏng vấn podcast giải thích một nghiên cứu thú vị!', en: 'Day 7: Role-play explaining a study on a podcast!' },
      speedDrill: [
        {
          id: 'w255-sd1',
          questionEn: 'Why is a control group important in a study?',
          questionVi: 'Tại sao nhóm đối chứng lại quan trọng trong nghiên cứu?',
          responseSeconds: 6,
          modelAnswerEn: 'It gives researchers a baseline to compare against so they can isolate the real effect.',
          hintVi: 'Dùng "baseline" hoặc "isolate the real effect".',
        },
        {
          id: 'w255-sd2',
          questionEn: 'What does it mean if a paper is peer-reviewed?',
          questionVi: 'Một bài báo được bình duyệt (peer-reviewed) nghĩa là gì?',
          responseSeconds: 5,
          modelAnswerEn: 'Independent experts checked the methodology and findings before publication.',
          hintVi: 'Nói về chuyên gia độc lập kiểm tra trước khi xuất bản.',
        },
        {
          id: 'w255-sd3',
          questionEn: 'Why should you put relative percentages into perspective?',
          questionVi: 'Tại sao nên đặt tỷ lệ phần trăm tương đối vào đúng bối cảnh?',
          responseSeconds: 6,
          modelAnswerEn: 'Because a large relative percentage can still be a tiny absolute difference in real life.',
          hintVi: 'Dùng "relative" và "absolute".',
        },
        {
          id: 'w255-sd4',
          questionEn: 'Which verbs are safer than "proves" when summarizing one study?',
          questionVi: 'Những động từ nào an toàn hơn "proves" khi tóm tắt một nghiên cứu?',
          responseSeconds: 5,
          modelAnswerEn: 'Verbs like "suggests" or "indicates," because they avoid overstating the findings.',
          hintVi: 'Dùng "suggests", "indicates", "overstating".',
        },
        {
          id: 'w255-sd5',
          questionEn: 'What should you always include at the end of a study summary?',
          questionVi: 'Bạn nên luôn kèm theo điều gì ở cuối phần tóm tắt nghiên cứu?',
          responseSeconds: 5,
          modelAnswerEn: 'A key limitation and a clear, practical takeaway.',
          hintVi: 'Dùng "limitation" và "takeaway".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week255-roleplay',
      title: { vi: 'Nhập vai: Khách mời Podcast giải thích nghiên cứu', en: 'Role-Play: Science Podcast Guest' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng host Thảo về một nghiên cứu sức khỏe mới', en: '8-turn podcast interview with host Thao' },
      goal: {
        vi: 'Giải thích một nghiên cứu khoa học trên podcast một cách cuốn hút, dễ hiểu, có số liệu và giới hạn rõ ràng.',
        en: 'Explain a scientific study on a podcast with clarity, relatable analogies, and honest limitations.',
      },
      intro: {
        vi: 'Bạn là khách mời trên podcast phổ biến kiến thức của Thảo. Hãy giúp thính giả hiểu một nghiên cứu về việc đi bộ 10 phút sau bữa ăn mà không dùng thuật ngữ khó hiểu!',
        en: 'You are a guest on Thao’s popular science podcast. Explain a study on 10-minute post-meal walks clearly for everyday listeners.',
      },
      vocab: [
        { en: 'accessible', ipa: '/əkˈses.ə.bəl/', vi: 'dễ tiếp cận, dễ hiểu', example: 'An analogy makes statistics accessible to everyone.', exampleVi: 'Một phép so sánh làm cho số liệu thống kê trở nên dễ tiếp cận với mọi người.' },
      ],
      patterns: [
        {
          en: 'To make that [accessible] without [jargon], think of [post-meal walking] as [a gentle traffic controller for blood sugar].',
          vi: 'Để làm điều đó [dễ tiếp cận] mà không cần [thuật ngữ khó], hãy hình dung [đi bộ sau bữa ăn] như [người điều phối giao thông nhẹ nhàng cho đường huyết].',
        },
      ],
      pronunciation: [
        {
          sound: 'methodology · analogy · preliminary',
          ipa: '/ˌmeθ.əˈdɑː.lə.dʒi · əˈnæl.ə.dʒi · prɪˈlɪm.ə.ner.i/',
          tip: { vi: 'Giữ giọng hào hứng, thân thiện như đang trò chuyện trên radio/podcast.', en: 'Sound warm, clear, and engaging for listeners.' },
          example: 'methodology · analogy · preliminary',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Welcome to the show! Listeners saw a headline claiming a ten-minute walk beats medicine. What did the study actually test?' },
        { speaker: 'B', text: 'In plain terms, this peer-reviewed trial compared a ten-minute walk after meals against sitting quietly.' },
        { speaker: 'A', text: 'And what was the main finding?' },
        { speaker: 'B', text: 'The walking group showed noticeably steadier blood-sugar curves—though we should note the results are still preliminary.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với host Thảo.', en: 'Complete the 8-turn role-play with host Thao.' },
      ],
      voicePromptEn: 'In plain terms, this peer-reviewed study used a control group and found steadier energy, with one key limitation.',
      voicePromptVi: 'Nói dễ hiểu, nghiên cứu bình duyệt này dùng nhóm đối chứng và thấy năng lượng ổn định hơn, kèm một hạn chế chính.',
      nextDayTeaser: { vi: 'Tuần 256: Checkpoint 23 · Ôn tập toàn bộ Tuần 247–255!', en: 'Week 256: Checkpoint 23 · Weeks 247–255 Review!' },
      rolePlay: {
        scenario: { vi: 'Phỏng vấn trên podcast cùng host Thảo về nghiên cứu đi bộ 10 phút sau bữa ăn.', en: 'Podcast interview with host Thao explaining a study on 10-minute post-meal walks.' },
        partnerName: 'Thao',
        learnerRole: 'Khách mời truyền thông khoa học (Science Communicator)',
        lines: [
          { speaker: 'partner', en: 'Welcome back to Everyday Science! Today a viral headline says a 10-minute walk "cures fatigue." Can you distill what the study actually did?', vi: 'Chào mừng trở lại với Khoa Học Quanh Ta! Hôm nay có tiêu đề hot bảo đi bộ 10 phút "chữa hết mệt mỏi". Bạn tóm tắt giúp thính giả nghiên cứu thực sự làm gì được không?' },
          { speaker: 'learner', en: 'Glad to be here! To avoid overstating it, this peer-reviewed study used a control group to compare sitting quietly versus walking ten minutes after lunch.', vi: 'Rất vui được tham gia! Để tránh nói quá, nghiên cứu được bình duyệt này dùng nhóm đối chứng để so sánh giữa ngồi yên và đi bộ 10 phút sau bữa trưa.', hint: { vi: 'Dùng "overstating", "peer-reviewed", "control group".', en: 'Use "overstating", "peer-reviewed", and "control group".' } },
          { speaker: 'partner', en: 'Super clear! Now, the paper mentions glucose spikes in technical jargon. How can we make that accessible?', vi: 'Rất rõ ràng! Giờ bài nghiên cứu nhắc đến hiện tượng tăng đường huyết bằng thuật ngữ chuyên môn. Làm sao để diễn đạt dễ hiểu hơn?' },
          { speaker: 'learner', en: 'Think of it with a simple analogy: gentle walking acts like opening extra lanes on a highway so energy flows smoothly instead of causing a traffic jam.', vi: 'Hãy dùng một phép so sánh đơn giản: đi bộ nhẹ giống như mở thêm làn đường trên cao tốc để năng lượng lưu thông êm ái thay vì kẹt xe.', hint: { vi: 'Dùng "analogy" và hình ảnh so sánh dễ hiểu.', en: 'Use "analogy" with a relatable comparison.' } },
          { speaker: 'partner', en: 'Love that visual! And what about the numbers—the article said "30% smoother curves." Is that huge?', vi: 'Hình ảnh so sánh hay quá! Còn con số thì sao—bài báo nói "đường cong ổn định hơn 30%". Vậy có nhiều không?' },
          { speaker: 'learner', en: 'To put it into perspective, the findings indicate a modest, statistically significant improvement—helpful, though not a magic cure.', vi: 'Để đặt vào đúng bối cảnh, kết quả cho thấy mức cải thiện vừa phải nhưng có ý nghĩa thống kê—hữu ích, chứ không phải phép màu.', hint: { vi: 'Dùng "put it into perspective", "indicate", "statistically significant".', en: 'Use "put it into perspective", "indicate", and "statistically significant".' } },
          { speaker: 'partner', en: 'Great nuance! Any limitations listeners should keep in mind before changing their routine?', vi: 'Phân tích tinh tế lắm! Người nghe cần lưu ý giới hạn nào trước khi thay đổi thói quen của mình?' },
          { speaker: 'learner', en: 'Yes—one limitation is the small sample size, so we cannot generalize to everyone until other labs replicate it. Still, the key takeaway is safe and practical.', vi: 'Có chứ—một hạn chế là cỡ mẫu còn nhỏ, nên chưa thể khái quát hóa cho tất cả mọi người đến khi các phòng lab khác tái lập. Dù vậy, thông điệp cốt lõi rất an toàn và thiết thực.', hint: { vi: 'Dùng "limitation", "generalize", "replicate", "key takeaway".', en: 'Use "limitation", "generalize", "replicate", and "key takeaway".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w255-c1', label: { vi: 'Tóm tắt chuẩn phương pháp & phép so sánh dễ hiểu', en: 'Clear methodology summary & accessible analogy' }, description: { vi: 'Dùng chuẩn "peer-reviewed", "control group", "analogy".', en: 'Explained method without heavy jargon.' }, maxPoints: 5 },
        { id: 'w255-c2', label: { vi: 'Dùng hedging & nêu giới hạn trung thực', en: 'Accurate hedging & honest limitations' }, description: { vi: 'Dùng được "indicate", "put into perspective", "generalize", "replicate".', en: 'Avoided overclaiming and stated limits.' }, maxPoints: 5 },
        { id: 'w255-c3', label: { vi: 'Phong thái podcast cuốn hút & phát âm rõ', en: 'Engaging podcast delivery & clear pronunciation' }, description: { vi: 'Phát âm chuẩn "methodology", "analogy", "preliminary".', en: 'Warm, confident, well-paced delivery.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_256 = buildWeekLessons({
  weekNumber: 256,
  level: 'Level B1→B2',
  weekTitleVi: 'Checkpoint 23 · Ôn tập Tuần 247–255',
  weekTitleEn: 'Checkpoint 23 · Weeks 247–255 Review',
  days: [
    {
      dayNumber: 1,
      slug: 'checkpoint23-biases-focus',
      title: { vi: 'Ôn tập 1: Thiên kiến & Sự tập trung (W247–248)', en: 'Review 1: Biases & Deep Focus (W247–248)' },
      subtitle: { vi: 'confirmation bias, sunk cost, procrastination, cognitive load, momentum', en: 'Connect decision biases with focus and motivation habits' },
      goal: {
        vi: 'Tổng hợp và vận dụng linh hoạt từ vựng, cấu trúc Tuần 247–248 về thiên kiến nhận thức và quản trị sự tập trung.',
        en: 'Consolidate Week 247–248 vocabulary on cognitive biases, procrastination, and focus.',
      },
      intro: {
        vi: 'Chào mừng đến với Checkpoint 23! Ngày 1 ôn lại hai chủ đề tâm lý học ứng dụng: cách vượt qua thiên kiến nhận thức (W247) và sự trì hoãn (W248).',
        en: 'Welcome to Checkpoint 23! Day 1 brings together cognitive biases (W247) and procrastination & focus (W248).',
      },
      vocab: [
        { en: 'confirmation bias', ipa: '/ˌkɑːn.fɚˈmeɪ.ʃən ˈbaɪ.əs/', vi: 'thiên kiến xác nhận', example: 'Stepping back helps counteract confirmation bias.', exampleVi: 'Lùi lại một bước giúp giảm tác động của thiên kiến xác nhận.' },
        { en: 'sunk cost', ipa: '/ˌsʌŋk ˈkɑːst/', vi: 'chi phí chìm', example: 'Do not let a sunk cost trap you in the wrong project.', exampleVi: 'Đừng để chi phí chìm giữ chân bạn ở dự án sai lầm.' },
        { en: 'cognitive load', ipa: '/ˈkɑːɡ.nə.t̬ɪv loʊd/', vi: 'tải nhận thức', example: 'Avoiding context switching keeps cognitive load manageable.', exampleVi: 'Tránh chuyển đổi việc liên tục giúp tải nhận thức ở mức kiểm soát được.' },
        { en: 'momentum', ipa: '/moʊˈmen.təm/', vi: 'đà tiến triển', example: 'Reducing friction builds momentum even when willpower is low.', exampleVi: 'Giảm ma sát tạo đà ngay cả khi ý chí đang thấp.' },
      ],
      patterns: [
        {
          en: 'Rather than [letting sunk costs or perfectionism paralyze us], we can [step back, lower friction, and build momentum].',
          vi: 'Thay vì [để chi phí chìm hay sự cầu toàn làm tê liệt], ta có thể [lùi lại, giảm ma sát và tạo đà].',
        },
      ],
      pronunciation: [
        {
          sound: 'procrastinate · rational · objective',
          ipa: '/prəˈkræs.tə.neɪt · ˈræʃ.ən.əl · əbˈdʒek.tɪv/',
          tip: { vi: 'Kiểm tra trọng âm chính xác của cả 3 từ khóa B2.', en: 'Check stress placement across all three B2 keywords.' },
          example: 'procrastinate · rational · objective',
        },
      ],
      audioLines: [
        'Our brains love shortcuts, which is why cognitive biases and procrastination often team up against us.',
        'Confirmation bias keeps us looking for comfortable answers, while the sunk cost fallacy makes us cling to bad plans.',
        'At the same time, perfectionism and heavy cognitive load from context switching trigger unnecessary dread.',
        'The rational response is simple: step back, break the task down, and reduce friction to build steady momentum.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu tổng hợp và tự kiểm tra độ trôi chảy.', en: 'Listen to the 4 synthesis lines and check your fluency.' },
        { vi: 'Nói 3 câu kết nối một thiên kiến với một thói quen tập trung.', en: 'Record 3 sentences linking one cognitive bias with one focus habit.' },
      ],
      voicePromptEn: 'Rather than letting sunk costs or perfectionism stall us, reducing friction builds rational momentum.',
      voicePromptVi: 'Thay vì để chi phí chìm hay sự cầu toàn cản bước, giảm ma sát giúp tạo đà hợp lý.',
      nextDayTeaser: { vi: 'Ngày 2: Ôn tập Giấc ngủ & Y tế cộng đồng (W249–250)!', en: 'Day 2: Sleep Science & Public Health Review (W249–250)!' },
    },
    {
      dayNumber: 2,
      slug: 'checkpoint23-sleep-public-health',
      title: { vi: 'Ôn tập 2: Giấc ngủ & Y tế cộng đồng (W249–250)', en: 'Review 2: Sleep & Public Health (W249–250)' },
      subtitle: { vi: 'circadian rhythm, restorative, preventive, early detection, credible', en: 'Connect personal sleep hygiene with community preventive health' },
      goal: {
        vi: 'Nghe hiểu và liên kết được khoa học giấc ngủ cá nhân với bức tranh y học dự phòng cộng đồng.',
        en: 'Link personal sleep science with preventive public health strategies.',
      },
      intro: {
        vi: 'Ngày 2 ôn lại Tuần 249–250: từ nhịp sinh học và giấc ngủ REM đến tầm soát sớm, đô thị đi bộ và hiểu biết y tế.',
        en: 'Day 2 reviews Weeks 249–250: circadian rhythms and restorative sleep alongside preventive screening and health literacy.',
      },
      vocab: [
        { en: 'circadian rhythm', ipa: '/sɚˈkeɪ.di.ən ˈrɪð.əm/', vi: 'nhịp sinh học', example: 'Morning sunlight keeps our circadian rhythm aligned.', exampleVi: 'Ánh nắng sáng giữ nhịp sinh học đồng bộ.' },
        { en: 'restorative', ipa: '/rɪˈstɔːr.ə.tɪv/', vi: 'có tính phục hồi', example: 'Restorative deep sleep protects long-term brain health.', exampleVi: 'Giấc ngủ sâu phục hồi bảo vệ sức khỏe não bộ lâu dài.' },
        { en: 'preventive', ipa: '/prɪˈven.t̬ɪv/', vi: 'dự phòng, phòng ngừa', example: 'Preventive habits reduce the burden on hospitals.', exampleVi: 'Thói quen dự phòng giúp giảm gánh nặng cho bệnh viện.' },
        { en: 'credible', ipa: '/ˈkred.ə.bəl/', vi: 'đáng tin cậy', example: 'Verify health tips against credible medical sources.', exampleVi: 'Kiểm chứng mẹo sức khỏe với các nguồn y khoa đáng tin cậy.' },
      ],
      patterns: [
        {
          en: 'Just as [consistent sleep] is [restorative for individuals], [preventive care] is [cost-effective for society].',
          vi: 'Cũng như [giấc ngủ đều đặn] mang tính [phục hồi cho cá nhân], [chăm sóc dự phòng] [hiệu quả chi phí cho xã hội].',
        },
      ],
      pronunciation: [
        {
          sound: 'circadian · vulnerable · anecdotal',
          ipa: '/sɚˈkeɪ.di.ən · ˈvʌl.nɚ.ə.bəl · ˌæn.ɪkˈdoʊ.təl/',
          tip: { vi: 'Phát âm rõ các âm tiết không nhấn.', en: 'Keep unstressed syllables clean without dropping sounds.' },
          example: 'circadian · vulnerable · anecdotal',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'How do personal habits like sleep connect to public health?' },
        { speaker: 'B', text: 'In a big way! Protecting your circadian rhythm and restorative sleep is preventive care in action.' },
        { speaker: 'A', text: 'And at the city level?' },
        { speaker: 'B', text: 'Walkable neighborhoods, early screening, and strong health literacy lighten the burden on clinics and protect vulnerable groups.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại ôn tập và trả lời 2 câu quiz.', en: 'Listen to the review dialogue and answer the 2 quiz items.' },
        { vi: 'Nói 1 câu so sánh bằng "Just as..., ...".', en: 'Say 1 sentence using "Just as..., ...".' },
      ],
      voicePromptEn: 'Just as restorative sleep protects individual health, preventive screening and walkable cities lighten the clinic burden.',
      voicePromptVi: 'Cũng như giấc ngủ phục hồi bảo vệ sức khỏe cá nhân, tầm soát dự phòng và đô thị đi bộ giảm gánh nặng phòng khám.',
      nextDayTeaser: { vi: 'Ngày 3: Ôn tập Khí hậu & Vũ trụ (W251–252)!', en: 'Day 3: Climate & Space Review (W251–252)!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w256d2-q1',
            question: { vi: 'Theo người B, bảo vệ giấc ngủ được xem là gì?', en: 'How does Speaker B describe protecting sleep?' },
            options: ['Preventive care in action', 'A waste of time', 'Anecdotal advice'],
            correctIndex: 0,
            explanation: { vi: 'Là hành động chăm sóc dự phòng thiết thực.', en: 'Preventive care in action.' },
          },
          {
            id: 'w256d2-q2',
            question: { vi: 'Những yếu tố cấp thành phố nào giúp giảm gánh nặng phòng khám?', en: 'Which city-level factors lighten the burden on clinics?' },
            options: ['Walkable neighborhoods, early screening, and health literacy', 'Late-night caffeine', 'Social jetlag'],
            correctIndex: 0,
            explanation: { vi: 'Khu phố đi bộ, tầm soát sớm và hiểu biết y tế.', en: 'Walkable neighborhoods, early screening, and health literacy.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'checkpoint23-climate-space',
      title: { vi: 'Ôn tập 3: Khí hậu & Vũ trụ (W251–252)', en: 'Review 3: Climate & Space (W251–252)' },
      subtitle: { vi: 'renewable, intermittent, measurable, spin-off, debris', en: 'Connect clean energy solutions with orbital stewardship' },
      goal: {
        vi: 'Liên kết được chủ đề chuyển dịch năng lượng sạch (W251) với công nghệ vệ tinh và trách nhiệm vũ trụ (W252).',
        en: 'Connect the clean energy transition (W251) with satellite tracking and orbital stewardship (W252).',
      },
      intro: {
        vi: 'Ngày 3 ôn lại Tuần 251–252: khoa học khí hậu và khám phá vũ trụ giao nhau ở vệ tinh quan sát Trái Đất, tính bền vững và trách nhiệm đo lường được.',
        en: 'Day 3 connects Weeks 251–252: climate solutions and space exploration intersect through Earth-observing satellites and responsible stewardship.',
      },
      vocab: [
        { en: 'intermittent', ipa: '/ˌɪn.t̬ɚˈmɪt.ənt/', vi: 'gián đoạn', example: 'Battery storage makes intermittent renewables reliable.', exampleVi: 'Pin lưu trữ giúp năng lượng tái tạo gián đoạn trở nên ổn định.' },
        { en: 'measurable', ipa: '/ˈmeʒ.ɚ.ə.bəl/', vi: 'đo lường được', example: 'Real climate action relies on measurable emission cuts, not greenwashing.', exampleVi: 'Hành động khí hậu thật dựa vào cắt giảm khí thải đo lường được, không phải tẩy xanh.' },
        { en: 'spin-off', ipa: '/ˈspɪn.ɑːf/', vi: 'công nghệ phụ sinh', example: 'Solar cell improvements were accelerated as space spin-offs.', exampleVi: 'Cải tiến pin mặt trời từng được thúc đẩy như công nghệ phụ sinh từ vũ trụ.' },
        { en: 'debris', ipa: '/dəˈbriː/', vi: 'rác vũ trụ, mảnh vỡ', example: 'Orbiting satellites need clean paths free of space debris.', exampleVi: 'Vệ tinh trên quỹ đạo cần đường bay sạch, không bị rác vũ trụ đe dọa.' },
      ],
      patterns: [
        {
          en: 'Whether tackling [climate emissions] or [space debris], progress depends on [viable technology and clear accountability].',
          vi: 'Dù giải quyết [khí thải khí hậu] hay [rác vũ trụ], tiến bộ đều phụ thuộc vào [công nghệ khả thi và trách nhiệm rõ ràng].',
        },
      ],
      pronunciation: [
        {
          sound: 'efficiency · measurable · debris',
          ipa: '/ɪˈfɪʃ.ən.si · ˈmeʒ.ɚ.ə.bəl · dəˈbriː/',
          tip: { vi: 'Nhớ /ʒ/ ở "measurable" và âm "s" câm ở "debris".', en: 'Remember /ʒ/ in "measurable" and silent "s" in "debris".' },
          example: 'efficiency · measurable · debris',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Did you know space missions actually helped improve early solar panels?' },
        { speaker: 'B', text: 'Yes, that is one of the coolest spin-offs—and today satellites in orbit also measure emissions and track climate shifts.' },
        { speaker: 'A', text: 'So both fields share the same challenge: turning good intentions into measurable impact.' },
        { speaker: 'B', text: 'Exactly! From battery storage on Earth to clearing space debris in orbit, accountability makes innovation viable.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại ôn tập và trả lời 2 câu quiz.', en: 'Listen and answer the 2 quiz items.' },
        { vi: 'Nói 1 câu dùng "Whether tackling..., progress depends on...".', en: 'Say 1 sentence using "Whether tackling..., progress depends on...".' },
      ],
      voicePromptEn: 'Whether tackling carbon emissions or space debris, real progress depends on viable tech and measurable accountability.',
      voicePromptVi: 'Dù giải quyết khí thải carbon hay rác vũ trụ, tiến bộ thực sự phụ thuộc vào công nghệ khả thi và trách nhiệm đo lường được.',
      nextDayTeaser: { vi: 'Ngày 4: Ôn tập Dinh dưỡng & Trí tuệ cảm xúc (W253–254)!', en: 'Day 4: Nutrition & EQ Review (W253–254)!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w256d3-q1',
            question: { vi: 'Vệ tinh trên quỹ đạo hỗ trợ giải pháp khí hậu bằng cách nào?', en: 'How do orbiting satellites support climate solutions?' },
            options: ['They measure emissions and track climate shifts', 'They block sunlight', 'They replace public transit'],
            correctIndex: 0,
            explanation: { vi: 'Đo lường khí thải và theo dõi biến đổi khí hậu.', en: 'They measure emissions and track climate shifts.' },
          },
          {
            id: 'w256d3-q2',
            question: { vi: 'Điểm chung giữa giải pháp khí hậu và không gian là gì?', en: 'What do climate and space solutions have in common?' },
            options: ['Both need accountability and measurable impact', 'Both rely on greenwashing', 'Both avoid technology'],
            correctIndex: 0,
            explanation: { vi: 'Cả hai đều cần trách nhiệm giải trình và tác động đo lường được.', en: 'Both require accountability and measurable impact.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'checkpoint23-nutrition-eq',
      title: { vi: 'Ôn tập 4: Dinh dưỡng & Trí tuệ cảm xúc (W253–254)', en: 'Review 4: Nutrition & Workplace EQ (W253–254)' },
      subtitle: { vi: 'moderation, correlation, empathy, constructive, receptive', en: 'Combine evidence-based nutrition with empathetic communication' },
      goal: {
        vi: 'Vận dụng được tư duy phản biện dinh dưỡng (W253) cùng giao tiếp thấu cảm, không phán xét (W254).',
        en: 'Pair nutrition literacy (W253) with empathetic, non-judgmental workplace communication (W254).',
      },
      intro: {
        vi: 'Ngày 4 ôn lại Tuần 253–254: làm sao để chia sẻ kiến thức dinh dưỡng đúng đắn với đồng nghiệp/bạn bè mà vẫn giữ được sự thấu cảm và cởi mở?',
        en: 'Day 4 pairs Weeks 253–254: how to share evidence-based nutrition insights tactfully using empathy and constructive phrasing.',
      },
      vocab: [
        { en: 'moderation', ipa: '/ˌmɑː.dəˈreɪ.ʃən/', vi: 'sự điều độ', example: 'Consistent moderation beats extreme fad diets.', exampleVi: 'Sự điều độ đều đặn thắng thế trước ăn kiêng cực đoan.' },
        { en: 'correlation', ipa: '/ˌkɔːr.əˈleɪ.ʃən/', vi: 'tương quan', example: 'Correlation alone does not prove causation.', exampleVi: 'Chỉ tương quan thôi không chứng minh được nhân quả.' },
        { en: 'receptive', ipa: '/rɪˈsep.tɪv/', vi: 'cởi mở tiếp thu', example: 'Empathy keeps listeners receptive to new facts.', exampleVi: 'Sự thấu cảm giúp người nghe cởi mở tiếp thu thông tin mới.' },
        { en: 'validate', ipa: '/ˈvæl.ə.deɪt/', vi: 'công nhận cảm xúc', example: 'Validate someone’s goal before correcting a myth.', exampleVi: 'Hãy công nhận mục tiêu tốt của họ trước khi đính chính hiểu lầm.' },
      ],
      patterns: [
        {
          en: 'When correcting a [common misconception], [validating the person’s goal first] keeps them [receptive].',
          vi: 'Khi đính chính một [hiểu lầm phổ biến], [công nhận mục tiêu của họ trước] giúp họ [cởi mở tiếp thu].',
        },
      ],
      pronunciation: [
        {
          sound: 'misconception · empathy · constructive',
          ipa: '/ˌmɪs.kənˈsep.ʃən · ˈem.pə.θi · kənˈstrʌk.tɪv/',
          tip: { vi: 'Giữ nhịp điệu nhẹ nhàng, rõ trọng âm.', en: 'Keep steady stress and a supportive tone.' },
          example: 'misconception · empathy · constructive',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Whenever I tell friends their detox tea is a myth, they get defensive.' },
        { speaker: 'B', text: 'Try using a bit of EQ first—validate their goal of feeling healthier before debunking the claim.' },
        { speaker: 'A', text: 'Good idea! Then I can share the evidence on moderation and fiber without sounding harsh.' },
        { speaker: 'B', text: 'Exactly. Empathy keeps people far more receptive to scientific facts.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại ôn tập và trả lời 2 câu quiz.', en: 'Listen and answer the 2 quiz items.' },
        { vi: 'Nói 1 câu kết hợp "validate" và "receptive".', en: 'Say 1 sentence combining "validate" and "receptive".' },
      ],
      voicePromptEn: 'Validating someone’s goal first keeps them receptive when you gently debunk a nutrition misconception.',
      voicePromptVi: 'Công nhận mục tiêu của người khác trước giúp họ cởi mở khi bạn nhẹ nhàng đính chính hiểu lầm dinh dưỡng.',
      nextDayTeaser: { vi: 'Ngày 5: Tổng kết Module 8—Trình bày nghiên cứu & Tư duy khoa học (W255)!', en: 'Day 5: Module 8 Synthesis—Science Communication (W255)!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w256d4-q1',
            question: { vi: 'Tại sao bạn bè của người A hay phản ứng phòng thủ?', en: 'Why do Speaker A’s friends usually get defensive?' },
            options: ['Being told directly their detox tea is a myth without empathy first', 'Too much fiber', 'Sleeping too long'],
            correctIndex: 0,
            explanation: { vi: 'Bị phủ nhận thẳng thừng mà chưa được công nhận mục tiêu sức khỏe.', en: 'Hearing their habit debunked abruptly without validating their goal first.' },
          },
          {
            id: 'w256d4-q2',
            question: { vi: 'Thấu cảm giúp ích gì khi chia sẻ thông tin khoa học?', en: 'How does empathy help when sharing scientific facts?' },
            options: ['It keeps listeners receptive', 'It hides the data', 'It replaces moderation'],
            correctIndex: 0,
            explanation: { vi: 'Giúp người nghe cởi mở tiếp thu sự thật khoa học hơn.', en: 'It keeps listeners far more receptive.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'checkpoint23-mod8-synthesis',
      title: { vi: 'Tổng kết Module 8: Tư duy khoa học trong đời sống', en: 'Module 8 Synthesis: Scientific Thinking in Daily Life' },
      subtitle: { vi: 'Kết nối toàn bộ Tuần 247–255 thành bài nói B2 hoàn chỉnh', en: 'Deliver a 2-minute synthesis across Science, Health & Psychology' },
      goal: {
        vi: 'Trình bày mạch lạc 1–2 phút kết nối tâm lý học, sức khỏe, khí hậu, vũ trụ và kỹ năng giải thích nghiên cứu.',
        en: 'Deliver a cohesive 2-minute talk synthesizing Weeks 247–255.',
      },
      intro: {
        vi: 'Ngày 5 là bài tổng kết toàn bộ Module 8 (Tuần 247–255): một người có tư duy khoa học và trí tuệ cảm xúc sẽ tiếp cận thông tin, sức khỏe và quyết định hằng ngày như thế nào?',
        en: 'Bring all of Module 8 together: how scientific literacy and emotional intelligence guide better everyday choices.',
      },
      vocab: [
        { en: 'discernment', ipa: '/dɪˈsɝːn.mənt/', vi: 'sự sáng suốt phân biệt đúng sai', example: 'Scientific discernment helps us filter noise from evidence.', exampleVi: 'Sự sáng suốt khoa học giúp ta lọc nhiễu khỏi bằng chứng thật.' },
      ],
      patterns: [
        {
          en: 'Across [psychology, health, and climate], [scientific discernment] paired with [emotional intelligence] leads to [wiser choices].',
          vi: 'Xuyên suốt [tâm lý, sức khỏe và khí hậu], [sự sáng suốt khoa học] kết hợp với [trí tuệ cảm xúc] dẫn đến [những lựa chọn khôn ngoan hơn].',
        },
      ],
      pronunciation: [
        {
          sound: 'peer-reviewed · circadian · cognitive',
          ipa: '/ˌpɪr.rɪˈvjuːd · sɚˈkeɪ.di.ən · ˈkɑːɡ.nə.t̬ɪv/',
          tip: { vi: 'Giữ nhịp điệu tự tin của cấp độ B2.', en: 'Deliver with confident B2 pacing and clear signposting.' },
          example: 'peer-reviewed · circadian · cognitive',
        },
      ],
      audioLines: [
        'Over the past nine weeks, we explored how science, health, and psychology shape everyday life.',
        'In our own minds, spotting cognitive biases and lowering friction help us beat procrastination without burning out.',
        'For our bodies, protecting circadian rhythms, preventive screening, and nutrient-dense moderation beat extreme fads.',
        'At the global scale, renewable energy with storage and responsible space stewardship show how innovation solves real problems.',
        'Finally, pairing peer-reviewed evidence with empathy lets us explain complex studies clearly—and stay intellectually humble as we learn.',
      ],
      missionSteps: [
        { vi: 'Nghe bài tổng kết 2 lần.', en: 'Listen to the synthesis twice.' },
        { vi: 'Nói 90–120 giây tổng kết 3 bài học tâm đắc nhất từ Tuần 247–255.', en: 'Speak for 90–120 seconds summarizing your top 3 takeaways from Weeks 247–255.' },
      ],
      voicePromptEn: 'Pairing scientific discernment with emotional intelligence helps us make wiser health, focus, and community choices.',
      voicePromptVi: 'Kết hợp sự sáng suốt khoa học với trí tuệ cảm xúc giúp ta đưa ra lựa chọn sáng suốt hơn về sức khỏe, tập trung và cộng đồng.',
      nextDayTeaser: { vi: 'Ngày 6: Checkpoint Speed Drill tổng hợp Tuần 247–255!', en: 'Day 6: Checkpoint 23 Speed Drill across Weeks 247–255!' },
    },
    {
      dayNumber: 6,
      slug: 'checkpoint23-speed-drill',
      title: { vi: 'Checkpoint Speed Drill: Tuần 247–255', en: 'Checkpoint Speed Drill: Weeks 247–255' },
      subtitle: { vi: 'Phản xạ tổng hợp toàn Module 8 trong 5–6 giây', en: 'Rapid B2 responses across all Module 8 topics' },
      goal: {
        vi: 'Phản xạ nhanh và chính xác trên 5 chủ đề lớn của Module 8.',
        en: 'Respond fluently within 5–6 seconds across Module 8 topics.',
      },
      intro: {
        vi: 'Thử thách phản xạ tổng hợp! Mỗi câu hỏi đến từ một tuần khác nhau trong Module 8.',
        en: 'Mixed-topic Speed Drill! Each prompt draws from a different week in Module 8.',
      },
      vocab: [
        { en: 'synthesize', ipa: '/ˈsɪn.θə.saɪz/', vi: 'tổng hợp, kết nối lại', example: 'Good speakers synthesize ideas from different fields smoothly.', exampleVi: 'Người nói giỏi kết nối mượt mà các ý từ nhiều lĩnh vực khác nhau.' },
      ],
      patterns: [
        {
          en: 'The evidence suggests [X], so the most practical step is [Y].',
          vi: 'Bằng chứng gợi ý [X], nên bước thiết thực nhất là [Y].',
        },
      ],
      pronunciation: [
        {
          sound: 'synthesize · hypothesis · sustainable',
          ipa: '/ˈsɪn.θə.saɪz · haɪˈpɑː.θə.sɪs · səˈsteɪ.nə.bəl/',
          tip: { vi: 'Phát âm chắc, không nuốt âm cuối.', en: 'Keep endings crisp and stress accurate.' },
          example: 'synthesize · hypothesis · sustainable',
        },
      ],
      audioLines: [
        'Ready for a mixed-topic sprint? Connect the core concept with one crisp reason in five seconds!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành cả 5 câu Speed Drill tổng hợp.', en: 'Complete all 5 mixed-topic Speed Drill prompts.' },
      ],
      voicePromptEn: 'Synthesizing evidence across psychology, health, and science helps us act with clarity.',
      voicePromptVi: 'Tổng hợp bằng chứng qua tâm lý, sức khỏe và khoa học giúp ta hành động sáng suốt.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai Hội thảo Khoa học & Đời sống tổng kết Module 8!', en: 'Day 7: Role-play a Science & Society Panel to complete Module 8!' },
      speedDrill: [
        {
          id: 'w256-sd1',
          questionEn: '(W247–248) How do you beat both sunk cost bias and procrastination?',
          questionVi: '(W247–248) Bạn vượt qua cả thiên kiến chi phí chìm lẫn sự trì hoãn thế nào?',
          responseSeconds: 6,
          modelAnswerEn: 'Step back objectively to cut losses on bad plans, and lower friction on good tasks to build momentum.',
          hintVi: 'Dùng "cut losses", "lower friction", "momentum".',
        },
        {
          id: 'w256-sd2',
          questionEn: '(W249–250) Why are morning light and early screening both preventive?',
          questionVi: '(W249–250) Tại sao ánh nắng sáng và tầm soát sớm đều mang tính dự phòng?',
          responseSeconds: 6,
          modelAnswerEn: 'Morning light regulates your circadian rhythm, while early screening catches health risks before symptoms grow.',
          hintVi: 'Dùng "circadian rhythm" và "early detection".',
        },
        {
          id: 'w256-sd3',
          questionEn: '(W251–252) How do clean energy and space research both require accountability?',
          questionVi: '(W251–252) Năng lượng sạch và nghiên cứu vũ trụ cùng đòi hỏi trách nhiệm giải trình thế nào?',
          responseSeconds: 6,
          modelAnswerEn: 'Climate plans need measurable targets instead of greenwashing, and space needs rules to clear orbital debris.',
          hintVi: 'Dùng "measurable", "greenwashing", "debris".',
        },
        {
          id: 'w256-sd4',
          questionEn: '(W253–254) How do you gently correct a friend’s fad-diet myth?',
          questionVi: '(W253–254) Bạn đính chính khéo léo hiểu lầm ăn kiêng trào lưu cho bạn mình thế nào?',
          responseSeconds: 6,
          modelAnswerEn: 'Validate their health goal first with empathy, then share credible evidence on moderation and fiber.',
          hintVi: 'Dùng "validate", "empathy", "moderation".',
        },
        {
          id: 'w256-sd5',
          questionEn: '(W255) What makes a scientific study explanation clear and honest?',
          questionVi: '(W255) Điều gì giúp phần giải thích nghiên cứu khoa học vừa dễ hiểu vừa trung thực?',
          responseSeconds: 6,
          modelAnswerEn: 'Use plain English and analogies for the method, then hedge findings and state key limitations.',
          hintVi: 'Dùng "analogies", "hedge/indicate", "limitations".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'checkpoint23-roleplay',
      title: { vi: 'Checkpoint Nhập vai: Diễn đàn Khoa học & Đời sống', en: 'Checkpoint Role-Play: Science & Society Panel' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng điều phối viên Linh tổng kết Module 8', en: '8-turn panel Q&A with moderator Linh' },
      goal: {
        vi: 'Trả lời trôi chảy, có chiều sâu B2 các câu hỏi tổng hợp về tâm lý, sức khỏe, khí hậu và truyền thông khoa học.',
        en: 'Handle a multi-topic B2 panel Q&A spanning psychology, health, climate, and science communication.',
      },
      intro: {
        vi: 'Chúc mừng bạn đã đến ngày cuối của Module 8! Trong buổi tọa đàm "Khoa học cho Cuộc sống Tốt hơn", điều phối viên Linh sẽ đặt 4 câu hỏi tổng hợp xuyên suốt Tuần 247–255. Hãy tự tin thể hiện bản lĩnh B2 của bạn!',
        en: 'Welcome to the Module 8 finale! On the "Science for Better Living" panel, moderator Linh will ask four questions spanning Weeks 247–255.',
      },
      vocab: [
        { en: 'interconnected', ipa: '/ˌɪn.t̬ɚ.kəˈnek.tɪd/', vi: 'liên kết chặt chẽ với nhau', example: 'Sleep, focus, and emotional resilience are deeply interconnected.', exampleVi: 'Giấc ngủ, sự tập trung và bản lĩnh cảm xúc liên kết chặt chẽ với nhau.' },
      ],
      patterns: [
        {
          en: 'Because [these habits are interconnected], [small evidence-based shifts] create [lasting momentum].',
          vi: 'Vì [những thói quen này liên kết với nhau], [những thay đổi nhỏ dựa trên bằng chứng] tạo ra [đà tiến triển bền vững].',
        },
      ],
      pronunciation: [
        {
          sound: 'interconnected · discernment · accountability',
          ipa: '/ˌɪn.t̬ɚ.kəˈnek.tɪd · dɪˈsɝːn.mənt · əˌkaʊn.t̬əˈbɪl.ə.t̬i/',
          tip: { vi: 'Giữ phong thái diễn giả tự tin, rõ ràng và gần gũi.', en: 'Project a calm, confident panelist voice.' },
          example: 'interconnected · discernment · accountability',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Welcome to our panel! How do cognitive biases and sleep science affect everyday focus?' },
        { speaker: 'B', text: 'They are deeply interconnected—when sleep deprivation hits, our cognitive load rises and we rely on impulsive shortcuts.' },
        { speaker: 'A', text: 'And how can communicators share science without confusing the public?' },
        { speaker: 'B', text: 'By replacing jargon with analogies, noting limitations, and staying empathetic.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt tọa đàm cùng Linh và tự đánh giá theo 3 tiêu chí B2.', en: 'Complete the 8-turn panel with Linh and self-rate.' },
      ],
      voicePromptEn: 'Because sleep, focus, and empathy are interconnected, small evidence-based shifts create lasting momentum.',
      voicePromptVi: 'Vì giấc ngủ, sự tập trung và thấu cảm liên kết với nhau, những thay đổi nhỏ dựa trên bằng chứng tạo đà bền vững.',
      nextDayTeaser: { vi: 'Chúc mừng hoàn thành Module 8! Sẵn sàng cho Module 9 (Level B1→B2)!', en: 'Module 8 complete! Ready for Module 9!' },
      rolePlay: {
        scenario: { vi: 'Buổi tọa đàm "Khoa học cho Cuộc sống Tốt hơn" cùng điều phối viên Linh, tổng kết Tuần 247–255.', en: 'Panel Q&A on "Science for Better Living" with moderator Linh, reviewing Weeks 247–255.' },
        partnerName: 'Linh',
        learnerRole: 'Diễn giả khách mời (Panel Speaker)',
        lines: [
          { speaker: 'partner', en: 'Welcome to our panel! First question: why do smart people still procrastinate or fall for sunk costs?', vi: 'Chào mừng bạn đến với buổi tọa đàm! Câu đầu tiên: tại sao người thông minh vẫn hay trì hoãn hoặc vướng bẫy chi phí chìm?' },
          { speaker: 'learner', en: 'Because our brains rely on mental shortcuts and emotional regulation—perfectionism triggers delay, while sunk costs make cutting losses feel painful.', vi: 'Vì não bộ dựa vào lối tắt tư duy và điều tiết cảm xúc—cầu toàn gây trì hoãn, còn chi phí chìm khiến việc dừng lỗ trở nên khó khăn.', hint: { vi: 'Kết hợp W247–248: mental shortcuts, emotional regulation, perfectionism, sunk costs.', en: 'Combine W247–248 concepts clearly.' } },
          { speaker: 'partner', en: 'Great framing! Next, how do personal sleep habits connect to preventive public health?', vi: 'Cách đặt vấn đề hay! Tiếp theo, thói quen ngủ của mỗi người liên quan thế nào đến y tế dự phòng cộng đồng?' },
          { speaker: 'learner', en: 'They are interconnected: protecting your circadian rhythm and restorative sleep is preventive care, just as early screening and walkable cities lighten hospital burdens.', vi: 'Chúng liên kết chặt chẽ: bảo vệ nhịp sinh học và giấc ngủ phục hồi chính là chăm sóc dự phòng, cũng như tầm soát sớm và đô thị đi bộ giúp giảm tải bệnh viện.', hint: { vi: 'Kết hợp W249–250: circadian rhythm, restorative, preventive, early screening.', en: 'Link W249–250 concepts.' } },
          { speaker: 'partner', en: 'Turning to the big picture—what do clean energy and space exploration have in common today?', vi: 'Nhìn ở bức tranh lớn hơn—năng lượng sạch và khám phá vũ trụ ngày nay có điểm gì chung?' },
          { speaker: 'learner', en: 'Both need viable tech and real accountability: battery storage makes intermittent renewables reliable, while international rules must address space debris.', vi: 'Cả hai đều cần công nghệ khả thi và trách nhiệm thật: pin lưu trữ giúp năng lượng tái tạo ổn định, còn luật quốc tế phải xử lý rác vũ trụ.', hint: { vi: 'Kết hợp W251–252: battery storage, intermittent, accountability, space debris.', en: 'Link W251–252 concepts.' } },
          { speaker: 'partner', en: 'Final question: when a friend shares a viral diet headline, how do we respond with both science and emotional intelligence?', vi: 'Câu hỏi cuối: khi một người bạn chia sẻ tiêu đề ăn kiêng đang lan truyền, ta nên phản hồi thế nào để vừa khoa học vừa tinh tế về cảm xúc?' },
          { speaker: 'learner', en: 'Validate their health goal with empathy first, then use plain English—distinguish correlation from causation, note study limitations, and suggest moderation.', vi: 'Hãy công nhận mục tiêu sức khỏe của họ bằng sự thấu cảm trước, rồi giải thích dễ hiểu—phân biệt tương quan với nhân quả, nêu giới hạn nghiên cứu và gợi ý sự điều độ.', hint: { vi: 'Kết hợp W253–255: validate, empathy, correlation/causation, limitations, moderation.', en: 'Combine W253–255 concepts.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w256-c1', label: { vi: 'Kết nối mượt mà kiến thức Tuần 247–255', en: 'Synthesized Weeks 247–255 accurately' }, description: { vi: 'Vận dụng chuẩn từ khóa tâm lý, giấc ngủ, y tế, khí hậu, vũ trụ và dinh dưỡng.', en: 'Integrated terminology across all Module 8 themes.' }, maxPoints: 5 },
        { id: 'w256-c2', label: { vi: 'Truyền đạt khoa học rõ ràng, có EQ & hedging', en: 'Clear science communication with EQ & hedging' }, description: { vi: 'Biết công nhận người nghe, tránh nói quá và nêu giới hạn hợp lý.', en: 'Balanced empathy, plain English, and scientific nuance.' }, maxPoints: 5 },
        { id: 'w256-c3', label: { vi: 'Độ trôi chảy, phát âm & phong thái B2 tự tin', en: 'B2 fluency, pronunciation & panel presence' }, description: { vi: 'Phát âm chuẩn các thuật ngữ đa âm tiết và giữ nhịp nói mạch lạc.', en: 'Accurate stress and confident, well-paced delivery.' }, maxPoints: 5 },
      ],
    },
  ],
});

export const WEEKS_252_TO_256: LessonDay[] = [
  ...WEEK_252,
  ...WEEK_253,
  ...WEEK_254,
  ...WEEK_255,
  ...WEEK_256,
];
