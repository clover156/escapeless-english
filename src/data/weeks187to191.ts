import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_187 = buildWeekLessons({
  weekNumber: 187,
  level: 'Level B1→B2',
  weekTitleVi: 'Mở đầu bài thuyết trình ấn tượng',
  weekTitleEn: 'Opening a Presentation with Impact',
  days: [
    {
      dayNumber: 1,
      slug: 'w187-hooking-the-audience',
      title: { vi: 'Thu hút sự chú ý ngay 30 giây đầu', en: 'Hooking the Audience in 30 Seconds' },
      subtitle: { vi: 'compelling hook, rhetorical question, framing, capture attention, stake', en: 'Open executive talks with authority and curiosity' },
      goal: {
        vi: 'Mở đầu bài thuyết trình bằng câu hỏi tu từ, số liệu gây ấn tượng hoặc bối cảnh vấn đề sắc nét ở cấp độ B2.',
        en: 'Open a presentation using a sharp hook, rhetorical question, or high-stakes framing at B2 level.',
      },
      intro: {
        vi: 'Chào mừng bạn đến với Module 2 (B1→B2): Giao tiếp Điều hành & Thuyết trình! Người nghe thường quyết định mức độ tập trung chỉ trong 30 giây đầu. Thay vì "Today I will talk about...", hãy học cách mở đầu khiến cả phòng phải ngẩng lên lắng nghe.',
        en: 'Welcome to Module 2 (B1→B2): Executive Communication & Presentations! Audiences decide whether to tune in within the first 30 seconds. Move beyond generic openings and command the room.',
      },
      vocab: [
        { en: 'compelling hook', ipa: '/kəmˈpel.ɪŋ hʊk/', vi: 'điểm mở đầu cuốn hút, thuyết phục', example: 'A compelling hook immediately signals why the audience should care.', exampleVi: 'Một điểm mở đầu cuốn hút lập tức cho thấy vì sao khán giả cần quan tâm.' },
        { en: 'rhetorical question', ipa: '/rɪˈtɔːr.ɪ.kəl ˈkwes.tʃən/', vi: 'câu hỏi tu từ (để gợi mở suy nghĩ)', example: 'She opened with a rhetorical question about customer retention.', exampleVi: 'Cô ấy mở đầu bằng một câu hỏi tu từ về tỷ lệ giữ chân khách hàng.' },
        { en: 'at stake', ipa: '/æt steɪk/', vi: 'đang bị đặt cược, có nguy cơ ảnh hưởng', example: 'With three million dollars at stake, we cannot afford vague assumptions.', exampleVi: 'Với ba triệu đô la đang đặt lên bàn cân, chúng ta không thể dựa vào phỏng đoán mơ hồ.' },
        { en: 'frame the issue', ipa: '/freɪm ði ˈɪʃ.uː/', vi: 'định khung vấn đề, đặt bối cảnh', example: 'Before showing solutions, take a minute to frame the issue clearly.', exampleVi: 'Trước khi nêu giải pháp, hãy dành một phút đặt bối cảnh vấn đề thật rõ.' },
        { en: 'command the room', ipa: '/kəˈmænd ðə ruːm/', vi: 'làm chủ không khí phòng họp', example: 'Pausing for two seconds before speaking helps you command the room.', exampleVi: 'Ngừng lại hai giây trước khi nói giúp bạn làm chủ không khí phòng họp.' },
        { en: 'bottom line', ipa: '/ˈbɑː.t̬əm laɪn/', vi: 'điểm cốt lõi, kết luận quan trọng nhất', example: 'Here is the bottom line: our onboarding time has doubled.', exampleVi: 'Điểm cốt lõi là đây: thời gian đón tiếp khách hàng mới của ta đã tăng gấp đôi.' },
      ],
      patterns: [
        {
          en: 'Have you ever wondered why [our best clients leave after month three]?',
          vi: 'Bạn đã bao giờ tự hỏi tại sao [những khách hàng tốt nhất lại rời đi sau tháng thứ ba] chưa?',
          note: { vi: 'Câu hỏi tu từ mở đầu giúp người nghe tự liên hệ trước khi bạn đưa số liệu.', en: 'An opening rhetorical question invites immediate mental engagement.' },
        },
        {
          en: 'What is [at stake] today is not just [revenue], but [long-term trust].',
          vi: 'Điều [đang đặt lên bàn cân] hôm nay không chỉ là [doanh thu], mà là [niềm tin dài hạn].',
        },
        {
          en: 'To put this in perspective, [nearly forty percent of teams face this bottleneck].',
          vi: 'Để dễ hình dung, [gần bốn mươi phần trăm đội ngũ đang gặp nút thắt này].',
        },
      ],
      pronunciation: [
        {
          sound: 'rhetorical /rɪˈtɔːr.ɪ.kəl/',
          ipa: '/rɪˈtɔːr.ɪ.kəl/',
          tip: { vi: 'Âm "h" câm; nhấn âm 2 TOR: ri-TOR-i-kồl.', en: 'Silent "h"; stress TOR: ri-TOR-i-kuhl.' },
          example: 'rhetorical · compelling · perspective',
        },
        {
          sound: 'command /kəˈmænd/',
          ipa: '/kəˈmænd/',
          tip: { vi: 'Nhấn âm 2 MAND, bật rõ âm cuối /nd/.', en: 'Stress MAND and release the final /nd/.' },
          example: 'command · bottom line · at stake',
        },
      ],
      audioLines: [
        'Good morning, everyone. Before we look at a single slide, let me ask you a quick question.',
        'How many hours did your team lose last week waiting on manual approvals?',
        'To put this in perspective, a recent internal audit showed we spend twelve hours per project just chasing sign-offs.',
        'What is at stake here is not just operational speed, but our ability to hit Q3 targets.',
        'Here is the bottom line: today we can cut that delay in half without adding headcount.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mở đầu mẫu, chú ý nhịp dừng 1 giây sau câu hỏi tu từ.', en: 'Listen to the 5 opening lines and notice the brief pause after the rhetorical question.' },
        { vi: 'Thu âm phần mở đầu 30 giây cho một chủ đề công việc bạn quen thuộc.', en: 'Record a 30-second opening for a topic from your own work.' },
      ],
      voicePromptEn: 'What is at stake today is not just speed, but long-term client trust. Here is the bottom line.',
      voicePromptVi: 'Điều đang đặt lên bàn cân hôm nay không chỉ là tốc độ, mà là niềm tin dài hạn của khách hàng. Điểm cốt lõi là đây.',
      nextDayTeaser: { vi: 'Ngày 2: Nêu mục đích & Lộ trình bài nói rõ ràng cho cấp quản lý!', en: 'Day 2: Stating your objective and agenda clearly for executives!' },
    },
    {
      dayNumber: 2,
      slug: 'w187-purpose-and-roadmap',
      title: { vi: 'Chốt mục tiêu & Lộ trình bài trình bày', en: 'Stating Purpose & Setting the Roadmap' },
      subtitle: { vi: 'walk you through, objective, align on, takeaway, scope', en: 'Give busy stakeholders a clear structure upfront' },
      goal: {
        vi: 'Nêu bật mục tiêu buổi trình bày và tóm tắt lộ trình 3 phần để người nghe dễ theo dõi.',
        en: 'State your presentation objective and outline a crisp 3-part agenda.',
      },
      intro: {
        vi: 'Lãnh đạo bận rộn cần biết ngay: buổi nói này nhằm mục đích gì (thông báo, thảo luận hay chốt quyết định) và sẽ đi qua mấy phần.',
        en: 'Busy executives want to know immediately why they are in the room—and what decision or takeaway awaits them.',
      },
      vocab: [
        { en: 'walk through', ipa: '/wɔːk θruː/', vi: 'dẫn dắt đi qua từng phần', example: 'I will walk you through three options and recommend one.', exampleVi: 'Tôi sẽ dẫn dắt anh chị qua ba phương án và đề xuất một lựa chọn.' },
        { en: 'key takeaway', ipa: '/kiː ˈteɪk.ə.weɪ/', vi: 'thông điệp cốt lõi mang về', example: 'If you remember one key takeaway, let it be our cost savings.', exampleVi: 'Nếu chỉ nhớ một điểm cốt lõi, hãy nhớ mức tiết kiệm chi phí của chúng ta.' },
        { en: 'align on', ipa: '/əˈlaɪn ɑːn/', vi: 'thống nhất về (một quyết định/hướng đi)', example: 'Our goal today is to align on the launch timeline.', exampleVi: 'Mục tiêu hôm nay là thống nhất về lộ trình ra mắt.' },
        { en: 'scope', ipa: '/skoʊp/', vi: 'phạm vi (dự án/bài nói)', example: 'To stay on time, budget details are outside today’s scope.', exampleVi: 'Để đảm bảo đúng giờ, chi tiết ngân sách nằm ngoài phạm vi hôm nay.' },
        { en: 'decision-maker', ipa: '/dɪˈsɪʒ.ən ˌmeɪ.kɚ/', vi: 'người ra quyết định', example: 'Tailor your opening to what decision-makers need to approve.', exampleVi: 'Hãy điều chỉnh phần mở đầu theo điều người ra quyết định cần phê duyệt.' },
      ],
      patterns: [
        {
          en: 'My objective today is to [align on our Q4 priorities] in [under ten minutes].',
          vi: 'Mục tiêu của tôi hôm nay là [thống nhất ưu tiên quý 4] trong [dưới mười phút].',
        },
        {
          en: 'I will [walk you through] three areas: first, [the gap]; second, [the options]; and finally, [next steps].',
          vi: 'Tôi sẽ [trình bày qua] ba phần: thứ nhất [khoảng trống]; thứ hai [các phương án]; và cuối cùng [bước tiếp theo].',
        },
      ],
      pronunciation: [
        {
          sound: 'objective /əbˈdʒek.tɪv/',
          ipa: '/əbˈdʒek.tɪv/',
          tip: { vi: 'Nhấn âm 2 JEK: ờb-JÉK-tiv.', en: 'Stress JEK: uhb-JEK-tiv.' },
          example: 'objective · takeaway · align',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Thanks for joining, everyone. My objective today is to align on our Q4 customer support plan.' },
        { speaker: 'B', text: 'Great—we only have twenty minutes before the board call.' },
        { speaker: 'A', text: 'Understood. I will walk you through three brief parts: current response times, two staffing options, and our recommended budget.' },
        { speaker: 'B', text: 'Are we covering the new software migration today as well?' },
        { speaker: 'A', text: 'That is outside today’s scope, though I can send a separate memo on Friday. By the end, the key takeaway is how we cut wait times by thirty percent.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi kiểm tra ý chính.', en: 'Listen to the exchange and answer the 3 comprehension questions.' },
        { vi: 'Luyện nói lộ trình 3 phần cho một cuộc họp sắp tới của bạn.', en: 'Practice stating a 3-part roadmap for an upcoming meeting.' },
      ],
      voicePromptEn: 'My objective today is to align on our Q4 plan. I will walk you through three brief areas.',
      voicePromptVi: 'Mục tiêu của tôi hôm nay là thống nhất kế hoạch quý 4. Tôi sẽ trình bày ngắn gọn qua ba phần.',
      nextDayTeaser: { vi: 'Ngày 3: Mở đầu bằng câu chuyện ngắn & bối cảnh dữ liệu!', en: 'Day 3: Opening with a micro-story and data context!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe đoạn trao đổi và chọn đáp án chính xác.', en: 'Listen and select the accurate answer.' },
        items: [
          {
            id: 'w187d2-q1',
            question: { vi: 'Mục tiêu chính của người A trong buổi trình bày là gì?', en: 'What is Speaker A’s main objective?' },
            options: ['To review software code', 'To align on the Q4 customer support plan', 'To cancel the board call'],
            correctIndex: 1,
            explanation: { vi: 'Người A nói mục tiêu là thống nhất kế hoạch hỗ trợ khách hàng quý 4.', en: 'Speaker A wants to align on the Q4 customer support plan.' },
          },
          {
            id: 'w187d2-q2',
            question: { vi: 'Người A xử lý câu hỏi về "software migration" thế nào?', en: 'How does Speaker A handle the software migration question?' },
            options: ['Says it is outside today’s scope and offers a Friday memo', 'Spends ten minutes explaining it', 'Asks Speaker B to present it'],
            correctIndex: 0,
            explanation: { vi: 'Người A khéo léo giữ đúng phạm vi và hẹn gửi bản ghi nhớ vào thứ Sáu.', en: 'Speaker A keeps it outside today’s scope and offers a Friday memo.' },
          },
          {
            id: 'w187d2-q3',
            question: { vi: 'Key takeaway của bài nói là gì?', en: 'What is the key takeaway?' },
            options: ['Hiring ten new managers', 'Cutting wait times by thirty percent', 'Extending the meeting'],
            correctIndex: 1,
            explanation: { vi: 'Cách giảm thời gian chờ của khách hàng đi 30%.', en: 'How to cut wait times by thirty percent.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'w187-storytelling-and-data-openings',
      title: { vi: 'Mở đầu bằng câu chuyện & Dữ liệu biết nói', en: 'Micro-Stories & Data-Driven Openings' },
      subtitle: { vi: 'snapshot, anecdote, illustrate, contrast, resonate', en: 'Blend human stories with credible numbers' },
      goal: {
        vi: 'Kết hợp một câu chuyện ngắn (micro-story) với số liệu thực tế để tạo đồng cảm và độ tin cậy ngay từ đầu.',
        en: 'Combine a brief anecdote with hard data to build both empathy and credibility.',
      },
      intro: {
        vi: 'Số liệu khô khan dễ bị quên, còn câu chuyện thiếu số liệu lại thiếu sức nặng. Công thức B2 hiệu quả nhất là: 1 tình huống người thật + 1 con số chứng minh quy mô.',
        en: 'Numbers alone feel dry, while stories alone lack scale. The strongest B2 openings pair a human snapshot with a concrete statistic.',
      },
      vocab: [
        { en: 'anecdote', ipa: '/ˈæn.ɪk.doʊt/', vi: 'mẩu chuyện ngắn có thật (để minh họa)', example: 'A thirty-second customer anecdote makes the metric unforgettable.', exampleVi: 'Một mẩu chuyện khách hàng 30 giây khiến con số trở nên khó quên.' },
        { en: 'illustrate', ipa: '/ˈɪl.ə.streɪt/', vi: 'minh họa, làm rõ', example: 'This single case illustrates a wider trend across Southeast Asia.', exampleVi: 'Trường hợp đơn lẻ này minh họa cho xu hướng rộng hơn khắp Đông Nam Á.' },
        { en: 'resonate with', ipa: '/ˈrez.ə.neɪt wɪð/', vi: 'chạm tới, tạo sự đồng cảm với', example: 'Real user quotes resonate with executives far more than jargon.', exampleVi: 'Trích dẫn thật của người dùng chạm tới lãnh đạo hơn nhiều so với thuật ngữ sáo rỗng.' },
        { en: 'snapshot', ipa: '/ˈsnæp.ʃɑːt/', vi: 'bức tranh nhanh, lát cắt tổng quan', example: 'Let me share a quick snapshot of what happened last Tuesday.', exampleVi: 'Hãy để tôi chia sẻ lát cắt nhanh về chuyện xảy ra thứ Ba tuần trước.' },
        { en: 'in contrast', ipa: '/ɪn ˈkɑːn.træst/', vi: 'trái lại, ngược lại', example: 'In contrast, teams using automated templates finished twice as fast.', exampleVi: 'Ngược lại, các nhóm dùng mẫu tự động hoàn thành nhanh gấp đôi.' },
      ],
      patterns: [
        {
          en: 'Last month, [a long-term client called us in frustration]—and that [anecdote] [illustrates] a bigger pattern.',
          vi: 'Tháng trước, [một khách hàng lâu năm gọi cho chúng tôi đầy bức xúc]—và [câu chuyện đó] [minh họa] cho một xu hướng lớn hơn.',
          note: { vi: 'Chuyển mượt từ chuyện cụ thể sang bức tranh toàn cảnh bằng "illustrates a bigger pattern".', en: 'Bridge from a single story to the wider trend with "illustrates a bigger pattern".' },
        },
        {
          en: 'On the surface, [numbers look stable]; [in contrast], [user satisfaction dropped].',
          vi: 'Nhìn bề ngoài, [số liệu có vẻ ổn định]; [trái lại], [mức độ hài lòng lại giảm].',
        },
      ],
      pronunciation: [
        {
          sound: 'illustrate /ˈɪl.ə.streɪt/',
          ipa: '/ˈɪl.ə.streɪt/',
          tip: { vi: 'Nhấn âm đầu IL: ÍL-ờ-strayt.', en: 'Stress the first syllable: IL-uh-strayt.' },
          example: 'illustrate · anecdote · resonate',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Let me start with a quick snapshot from last Tuesday.' },
        { speaker: 'A', text: 'One of our oldest enterprise clients spent forty minutes trying to reset a simple billing permission.' },
        { speaker: 'B', text: 'Forty minutes? Was that a rare glitch?' },
        { speaker: 'A', text: 'I wish it were. Unfortunately, that anecdote illustrates a bigger pattern: support tickets for permissions rose twenty-eight percent this quarter.' },
        { speaker: 'B', text: 'Okay, that definitely puts the urgency in perspective.' },
      ],
      missionSteps: [
        { vi: 'Nghe và làm bài quiz 2 câu.', en: 'Listen and complete the 2-question quiz.' },
        { vi: 'Tập kể một mẩu chuyện 2 câu rồi nối sang số liệu minh họa.', en: 'Practice pairing a 2-sentence anecdote with a supporting statistic.' },
      ],
      voicePromptEn: 'That brief anecdote illustrates a bigger pattern: support tickets rose twenty-eight percent this quarter.',
      voicePromptVi: 'Mẩu chuyện ngắn đó minh họa cho một xu hướng lớn hơn: phiếu hỗ trợ đã tăng hai mươi tám phần trăm quý này.',
      nextDayTeaser: { vi: 'Ngày 4: Xử lý mở đầu khi phòng họp mệt mỏi hoặc thiếu thời gian!', en: 'Day 4: Adapting your opening when time is cut short!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng theo đoạn hội thoại.', en: 'Choose the correct answer based on the dialogue.' },
        items: [
          {
            id: 'w187d3-q1',
            question: { vi: 'Khách hàng doanh nghiệp trong câu chuyện gặp rắc rối gì?', en: 'What problem did the enterprise client experience?' },
            options: ['A forty-minute delay resetting a billing permission', 'A cancelled contract', 'A missing invoice'],
            correctIndex: 0,
            explanation: { vi: 'Khách hàng mất 40 phút chỉ để đặt lại quyền thanh toán.', en: 'They spent forty minutes trying to reset a billing permission.' },
          },
          {
            id: 'w187d3-q2',
            question: { vi: 'Số liệu nào chứng minh đây không phải lỗi hiếm gặp?', en: 'Which metric proves it is a wider pattern?' },
            options: ['Tickets rose 28% this quarter', 'Sales dropped 50%', 'Staff fell by 10%'],
            correctIndex: 0,
            explanation: { vi: 'Phiếu hỗ trợ liên quan quyền truy cập tăng 28% trong quý.', en: 'Permission support tickets rose twenty-eight percent this quarter.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'w187-adapting-to-the-room',
      title: { vi: 'Linh hoạt mở đầu khi bị cắt giờ hoặc phòng căng thẳng', en: 'Adapting Openings Under Time Pressure' },
      subtitle: { vi: 'condense, upfront, executive summary, pivot, respect your time', en: 'Stay composed when your slot is cut in half' },
      goal: {
        vi: 'Điều chỉnh phần mở đầu linh hoạt khi cuộc họp bị rút ngắn hoặc người nghe cần kết luận ngay lập tức.',
        en: 'Pivot your opening smoothly when your speaking slot is shortened or stakeholders want the conclusion upfront.',
      },
      intro: {
        vi: 'Trong môi trường điều hành, chuyện đang chuẩn bị nói 15 phút bỗng bị báo "You have five minutes" xảy ra rất thường xuyên. Biết cách mở đầu kiểu "BLUF" (Bottom Line Up Front) là kỹ năng vàng ở trình độ B2.',
        en: 'In executive meetings, a 15-minute slot often shrinks to 5 minutes on the spot. Knowing how to lead with the Bottom Line Up Front (BLUF) keeps you composed and persuasive.',
      },
      vocab: [
        { en: 'upfront', ipa: '/ˌʌpˈfrʌnt/', vi: 'ngay từ đầu, thẳng thắn ngay lập tức', example: 'Let me give you the headline recommendation upfront.', exampleVi: 'Hãy để tôi đưa ra khuyến nghị chính ngay từ đầu.' },
        { en: 'condense', ipa: '/kənˈdens/', vi: 'cô đọng, rút gọn lại', example: 'I will condense the background and jump straight to the options.', exampleVi: 'Tôi sẽ cô đọng phần bối cảnh và đi thẳng vào các phương án.' },
        { en: 'pivot', ipa: '/ˈpɪv.ət/', vi: 'xoay trục, chuyển hướng nhanh', example: 'She pivoted effortlessly when the VP asked for the budget first.', exampleVi: 'Cô ấy chuyển hướng nhẹ nhàng khi Phó chủ tịch hỏi ngân sách trước.' },
        { en: 'headline', ipa: '/ˈhed.laɪn/', vi: 'ý chính nổi bật nhất (như tiêu đề báo)', example: 'The headline is simple: we are on track for a May launch.', exampleVi: 'Ý chính rất đơn giản: chúng ta đang đúng tiến độ ra mắt tháng Năm.' },
        { en: 'composed', ipa: '/kəmˈpoʊzd/', vi: 'điềm tĩnh, làm chủ bản thân', example: 'Even under pressure, his voice remained calm and composed.', exampleVi: 'Dù chịu áp lực, giọng anh ấy vẫn bình tĩnh và điềm đạm.' },
      ],
      patterns: [
        {
          en: 'To [respect your time], I will [condense] the context and give you [the headline upfront].',
          vi: 'Để [tiết kiệm thời gian cho anh chị], tôi sẽ [cô đọng] bối cảnh và nêu [ý chính ngay từ đầu].',
        },
        {
          en: 'If we only have [five minutes], let us focus on [the decision we need today].',
          vi: 'Nếu chỉ có [năm phút], hãy tập trung vào [quyết định cần chốt hôm nay].',
        },
      ],
      pronunciation: [
        {
          sound: 'condense /kənˈdens/',
          ipa: '/kənˈdens/',
          tip: { vi: 'Nhấn âm 2 DENS: kờn-DENS.', en: 'Stress DENS: kuhn-DENS.' },
          example: 'condense · upfront · composed',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Quick heads-up: our next call starts early, so you have five minutes instead of fifteen.' },
        { speaker: 'B', text: 'No problem at all. To respect your time, I will condense the background and share the headline upfront.' },
        { speaker: 'A', text: 'Perfect, thank you. What is the recommendation?' },
        { speaker: 'B', text: 'We recommend piloting the new workflow with two regional teams first, which keeps risk low and costs under twenty thousand dollars.' },
        { speaker: 'A', text: 'Clear and concise. Let us look at the timeline for those two teams.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm bài quiz 2 câu.', en: 'Listen and answer the 2 quiz items.' },
        { vi: 'Nói to câu mở đầu rút gọn khi chỉ có 5 phút.', en: 'Practice delivering a condensed 5-minute opening.' },
      ],
      voicePromptEn: 'To respect your time, I will condense the context and share the headline recommendation upfront.',
      voicePromptVi: 'Để tôn trọng thời gian của anh chị, tôi sẽ cô đọng bối cảnh và nêu khuyến nghị chính ngay từ đầu.',
      nextDayTeaser: { vi: 'Ngày 5: Ghép trọn bài mở đầu thuyết trình 90 giây chuẩn B2!', en: 'Day 5: Delivering a complete 90-second B2 presentation opening!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and select the correct option.' },
        items: [
          {
            id: 'w187d4-q1',
            question: { vi: 'Thời lượng trình bày của người B bị thay đổi thế nào?', en: 'How did Speaker B’s time slot change?' },
            options: ['Extended to thirty minutes', 'Cut from fifteen minutes to five', 'Moved to tomorrow'],
            correctIndex: 1,
            explanation: { vi: 'Bị rút từ 15 phút xuống còn 5 phút.', en: 'It was reduced from fifteen minutes to five.' },
          },
          {
            id: 'w187d4-q2',
            question: { vi: 'Khuyến nghị chính mà người B nêu ngay từ đầu là gì?', en: 'What headline recommendation did Speaker B give upfront?' },
            options: ['Piloting with two regional teams first', 'Stopping the project', 'Hiring a new agency'],
            correctIndex: 0,
            explanation: { vi: 'Thử nghiệm trước với hai nhóm khu vực để giữ rủi ro thấp.', en: 'Piloting the workflow with two regional teams first.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'w187-opening-monologue-review',
      title: { vi: 'Tổng hợp: Mở đầu bài thuyết trình 90 giây', en: 'Review: 90-Second Executive Opening' },
      subtitle: { vi: 'Kết hợp Hook + Bối cảnh + Lộ trình + Điểm cốt lõi', en: 'Combine hook, context, roadmap, and bottom line' },
      goal: {
        vi: 'Trình bày liền mạch phần mở đầu 60–90 giây thu hút, rõ mục tiêu và lộ trình chuẩn B2.',
        en: 'Deliver a polished 60–90 second presentation opening with hook, framing, and roadmap.',
      },
      intro: {
        vi: 'Ngày 5 là lúc bạn ghép 4 mảnh ghép của Tuần 187: Câu hỏi/số liệu mở màn → Câu chuyện hoặc bối cảnh → Mục tiêu & Lộ trình → Điểm cốt lõi (Bottom line).',
        en: 'Today you combine all four pieces of Week 187: Compelling hook → Snapshot & data → Objective & roadmap → Bottom line.',
      },
      vocab: [
        { en: 'set the stage', ipa: '/set ðə steɪdʒ/', vi: 'tạo nền tảng, mở màn cho nội dung chính', example: 'A crisp ninety-second opening sets the stage for a productive discussion.', exampleVi: 'Phần mở đầu 90 giây súc tích sẽ mở màn cho một buổi thảo luận hiệu quả.' },
        { en: 'credibility', ipa: '/ˌkred.əˈbɪl.ə.t̬i/', vi: 'uy tín, độ tin cậy', example: 'Citing verified figures upfront builds instant credibility.', exampleVi: 'Trích dẫn số liệu xác thực ngay đầu buổi giúp tạo uy tín tức thì.' },
      ],
      patterns: [
        {
          en: 'Have you noticed [problem]? To illustrate, [anecdote + stat]. My objective today is to [goal], so I will walk you through [3 parts].',
          vi: 'Anh chị có để ý [vấn đề]? Để minh họa, [câu chuyện + số liệu]. Mục tiêu hôm nay là [mục tiêu], nên tôi sẽ đi qua [3 phần].',
        },
      ],
      pronunciation: [
        {
          sound: 'credibility /ˌkred.əˈbɪl.ə.t̬i/',
          ipa: '/ˌkred.əˈbɪl.ə.t̬i/',
          tip: { vi: 'Nhấn âm 3 BIL: kre-đờ-BÍL-ờ-đi.', en: 'Stress BIL: kred-uh-BIL-uh-tee.' },
          example: 'credibility · set the stage · bottom line',
        },
      ],
      audioLines: [
        'Good afternoon, everyone. Have you ever wondered why promising projects stall right before launch?',
        'Last month, our product team spent three extra weeks waiting on scattered feedback across four tools.',
        'That anecdote illustrates a wider trend: delays cost us nearly fifteen percent of our planned launch window.',
        'What is at stake is not just speed, but our credibility with key partners.',
        'My objective today is to align on one unified review workflow in under ten minutes.',
        'I will walk you through three areas: the bottleneck, our proposed pilot, and the expected return.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mở đầu mẫu 2 lần, chú ý nhịp nhấn và chỗ ngắt nghỉ.', en: 'Listen to the model opening twice, noting stress and pauses.' },
        { vi: 'Tự trình bày phần mở đầu 60–90 giây không nhìn chữ.', en: 'Deliver your own 60–90 second opening unscripted.' },
      ],
      voicePromptEn: 'My objective today is to align on one unified workflow. I will walk you through three areas: the gap, the pilot, and the expected return.',
      voicePromptVi: 'Mục tiêu hôm nay là thống nhất một quy trình chung. Tôi sẽ đi qua ba phần: khoảng trống, thử nghiệm và hiệu quả kỳ vọng.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ mở đầu thuyết trình trong 5 giây!', en: 'Day 6: Speed Drill on executive presentation openings!' },
    },
    {
      dayNumber: 6,
      slug: 'w187-speed-drill',
      title: { vi: 'Phản xạ nhanh: Mở đầu bài thuyết trình', en: 'Speed Drill: Executive Openings' },
      subtitle: { vi: 'Ứng biến mở đầu trong 4–5 giây chuẩn B2', en: 'Respond decisively within 4–5 seconds' },
      goal: {
        vi: 'Phản xạ nhanh khi cần đặt hook, chốt mục tiêu, giữ phạm vi hoặc rút gọn giờ trình bày.',
        en: 'React smoothly to audience prompts, tight time limits, and scope questions.',
      },
      intro: {
        vi: 'Trong phòng họp thật, bạn không có thời gian soạn thảo lại từ đầu. Hãy bật phản xạ nói ngay cấu trúc mở đầu sắc bén!',
        en: 'In real meetings, you rarely get a second take. Fire off crisp B2 opening lines on the spot!',
      },
      vocab: [
        { en: 'cut to the chase', ipa: '/kʌt tə ðə tʃeɪs/', vi: 'đi thẳng vào trọng tâm', example: 'Since we are short on time, let me cut to the chase.', exampleVi: 'Vì thời gian có hạn, hãy để tôi đi thẳng vào trọng tâm.' },
      ],
      patterns: [
        {
          en: 'Since we are short on time, let me [cut to the chase] and share [the bottom line].',
          vi: 'Vì thời gian có hạn, tôi xin [đi thẳng vào trọng tâm] và nêu [điểm cốt lõi].',
        },
      ],
      pronunciation: [
        {
          sound: 'rhetorical · upfront · scope',
          ipa: '/rɪˈtɔːr.ɪ.kəl · ˌʌpˈfrʌnt · skoʊp/',
          tip: { vi: 'Giữ âm cuối /p/ ở "scope" và /nt/ ở "upfront" thật rõ.', en: 'Release final /p/ in "scope" and /nt/ in "upfront".' },
          example: 'rhetorical · upfront · scope',
        },
      ],
      audioLines: [
        'You only have five minutes! No problem—let me cut to the chase and share the headline recommendation upfront.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 tình huống Speed Drill đúng thời gian.', en: 'Complete all 5 Speed Drill prompts within the time limit.' },
      ],
      voicePromptEn: 'Since we are short on time, let me cut to the chase and share the bottom line.',
      voicePromptVi: 'Vì thời gian có hạn, hãy để tôi đi thẳng vào trọng tâm và chia sẻ điểm cốt lõi.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai mở đầu buổi họp chiến lược cùng Giám đốc Sarah!', en: 'Day 7: Role-play opening a strategy briefing with Director Sarah!' },
      speedDrill: [
        {
          id: 'w187-sd1',
          questionEn: 'How can you open a talk with a compelling hook instead of "Today I will talk about..."?',
          questionVi: 'Bạn mở đầu bằng điểm cuốn hút thế nào thay cho "Hôm nay tôi sẽ nói về..."?',
          responseSeconds: 5,
          modelAnswerEn: 'Have you ever wondered why our onboarding takes twice as long as the industry average?',
          hintVi: 'Dùng câu hỏi tu từ "Have you ever wondered why...?".',
        },
        {
          id: 'w187-sd2',
          questionEn: 'How do you state your objective and 3-part roadmap clearly?',
          questionVi: 'Bạn nêu mục tiêu và lộ trình 3 phần thế nào cho rõ?',
          responseSeconds: 5,
          modelAnswerEn: 'My objective today is to align on Q4 priorities. I will walk you through the gap, two options, and next steps.',
          hintVi: 'Dùng "My objective today is to align on..." và "walk you through".',
        },
        {
          id: 'w187-sd3',
          questionEn: 'How do you connect a short customer story to wider data?',
          questionVi: 'Bạn nối một mẩu chuyện khách hàng sang dữ liệu rộng hơn thế nào?',
          responseSeconds: 5,
          modelAnswerEn: 'That brief anecdote illustrates a bigger pattern: support tickets rose twenty-eight percent.',
          hintVi: 'Dùng "illustrates a bigger pattern".',
        },
        {
          id: 'w187-sd4',
          questionEn: 'What do you say when someone asks about a topic outside your scope?',
          questionVi: 'Bạn trả lời sao khi có người hỏi chủ đề ngoài phạm vi buổi nói?',
          responseSeconds: 5,
          modelAnswerEn: 'That is outside today’s scope, though I can send a separate memo right after this meeting.',
          hintVi: 'Dùng "outside today’s scope" và đề xuất gửi memo.',
        },
        {
          id: 'w187-sd5',
          questionEn: 'How do you pivot if your 15-minute slot is cut to 5 minutes?',
          questionVi: 'Bạn xoay trục thế nào nếu thời lượng 15 phút bị cắt xuống còn 5 phút?',
          responseSeconds: 5,
          modelAnswerEn: 'To respect your time, I will condense the context and share the headline recommendation upfront.',
          hintVi: 'Dùng "To respect your time", "condense" và "upfront".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'w187-roleplay',
      title: { vi: 'Nhập vai: Mở đầu buổi họp chiến lược', en: 'Role-Play: Opening an Executive Briefing' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng Giám đốc Sarah', en: '8-turn briefing opening with Director Sarah' },
      goal: {
        vi: 'Mở đầu buổi báo cáo chiến lược tự tin, thích ứng khi bị rút thời gian và giữ đúng phạm vi.',
        en: 'Deliver a high-impact opening, adapt to a shortened slot, and protect meeting scope.',
      },
      intro: {
        vi: 'Giám đốc Sarah vừa bước vào phòng họp với lịch trình dày đặc. Hãy mở đầu thật sắc nét, đi thẳng vào trọng tâm và chốt lộ trình rõ ràng!',
        en: 'Director Sarah has a packed schedule today. Command the room, deliver your hook and bottom line, and set a tight roadmap.',
      },
      vocab: [
        { en: 'briefing', ipa: '/ˈbriː.fɪŋ/', vi: 'buổi báo cáo ngắn gọn, súc tích', example: 'Our Monday morning briefing never runs longer than fifteen minutes.', exampleVi: 'Buổi báo cáo sáng thứ Hai không bao giờ quá 15 phút.' },
      ],
      patterns: [
        {
          en: 'To [respect your time], here is [the bottom line] before I [walk you through] the details.',
          vi: 'Để [tiết kiệm thời gian], đây là [điểm cốt lõi] trước khi tôi [đi qua] phần chi tiết.',
        },
      ],
      pronunciation: [
        {
          sound: 'briefing · credibility · upfront',
          ipa: '/ˈbriː.fɪŋ · ˌkred.əˈbɪl.ə.t̬i · ˌʌpˈfrʌnt/',
          tip: { vi: 'Giữ tốc độ vừa phải, ngắt nhẹ sau ý chính để tạo uy lực.', en: 'Keep a measured pace and pause briefly after key claims.' },
          example: 'briefing · credibility · upfront',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Thanks for coming in. Just so you know, I have a hard stop in seven minutes.' },
        { speaker: 'B', text: 'Understood, Sarah. To respect your time, I will condense the context and give you the headline upfront.' },
        { speaker: 'A', text: 'Appreciated. What is at stake right now?' },
        { speaker: 'B', text: 'Our client onboarding time has doubled, putting three key renewals at stake unless we simplify approvals.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Giám đốc Sarah và tự đánh giá.', en: 'Complete the 8-turn role-play with Director Sarah and self-rate.' },
      ],
      voicePromptEn: 'To respect your time, I will share the headline upfront and walk you through two practical options.',
      voicePromptVi: 'Để tôn trọng thời gian của chị, tôi xin nêu ý chính ngay từ đầu và đi qua hai phương án thực tế.',
      nextDayTeaser: { vi: 'Tuần 188: Dẫn dắt & Chuyển ý mượt mà khi thuyết trình!', en: 'Week 188: Signposting & Transitions in Talks!' },
      rolePlay: {
        scenario: { vi: 'Mở đầu buổi báo cáo chiến lược với Giám đốc Sarah khi thời gian bị rút ngắn.', en: 'Opening a strategy briefing with Director Sarah under a tight time limit.' },
        partnerName: 'Sarah',
        learnerRole: 'Trưởng nhóm dự án (Project Lead)',
        lines: [
          { speaker: 'partner', en: 'Hi! Thanks for setting up this briefing. Quick heads-up—my next call moved up, so we only have seven minutes.', vi: 'Chào bạn! Cảm ơn đã sắp xếp buổi báo cáo này. Báo trước là cuộc gọi sau của mình đẩy lên sớm, nên mình chỉ có 7 phút thôi.' },
          { speaker: 'learner', en: 'No problem, Sarah. To respect your time, I will condense the background and give you the headline recommendation upfront.', vi: 'Không sao đâu chị Sarah. Để tiết kiệm thời gian cho chị, em sẽ cô đọng bối cảnh và nêu khuyến nghị chính ngay từ đầu.', hint: { vi: 'Dùng "To respect your time", "condense" và "upfront".', en: 'Use "To respect your time", "condense", and "upfront".' } },
          { speaker: 'partner', en: 'Great, I appreciate that. So what is the core issue we need to look at?', vi: 'Tốt quá, cảm ơn bạn. Vậy vấn đề cốt lõi chúng ta cần xem là gì?' },
          { speaker: 'learner', en: 'Last week, a top client waited four days for a routine approval—and that anecdote illustrates a bigger pattern: delays are putting Q3 renewals at stake.', vi: 'Tuần trước một khách hàng lớn phải đợi 4 ngày cho một phê duyệt thường lệ—và chuyện đó minh họa cho xu hướng lớn hơn: sự chậm trễ đang ảnh hưởng tới gia hạn hợp đồng quý 3.', hint: { vi: 'Kết hợp "anecdote", "illustrates a bigger pattern" và "at stake".', en: 'Combine "anecdote", "illustrates a bigger pattern", and "at stake".' } },
          { speaker: 'partner', en: 'Four days is definitely too slow. What is your objective for today’s seven minutes?', vi: 'Bốn ngày đúng là quá chậm. Vậy mục tiêu của bạn trong 7 phút hôm nay là gì?' },
          { speaker: 'learner', en: 'My objective today is to align on a two-step approval pilot. I will walk you through the bottleneck, the pilot cost, and the expected payoff.', vi: 'Mục tiêu hôm nay là thống nhất thử nghiệm quy trình duyệt 2 bước. Em sẽ đi qua nút thắt, chi phí thử nghiệm và hiệu quả kỳ vọng.', hint: { vi: 'Nêu "My objective today is to align on..." + lộ trình 3 phần.', en: 'State your objective to align and a 3-part roadmap.' } },
          { speaker: 'partner', en: 'Sounds focused. Will we also cover the annual IT vendor contract today?', vi: 'Nghe tập trung đấy. Hôm nay mình có bàn luôn hợp đồng nhà cung cấp IT thường niên không?' },
          { speaker: 'learner', en: 'That is outside today’s scope, though I will send you a separate summary by Friday so we stay on track.', vi: 'Phần đó nằm ngoài phạm vi hôm nay, nhưng em sẽ gửi chị bản tóm tắt riêng trước thứ Sáu để mình giữ đúng tiến độ.', hint: { vi: 'Giữ phạm vi bằng "outside today’s scope" và hẹn gửi summary.', en: 'Protect scope using "outside today’s scope" and offer a follow-up.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w187-c1', label: { vi: 'Mở đầu súc tích & đi thẳng trọng tâm (BLUF)', en: 'Crisp, bottom-line-upfront opening' }, description: { vi: 'Thích ứng tốt khi bị rút thời gian, dùng được "condense", "upfront", "at stake".', en: 'Adapted smoothly to the 7-minute constraint with upfront framing.' }, maxPoints: 5 },
        { id: 'w187-c2', label: { vi: 'Nêu rõ mục tiêu, lộ trình & giữ đúng phạm vi', en: 'Clear objective, roadmap & scope control' }, description: { vi: 'Dùng chuẩn "align on", "walk you through", "outside today’s scope".', en: 'Stated a 3-part roadmap and handled the off-topic question.' }, maxPoints: 5 },
        { id: 'w187-c3', label: { vi: 'Phong thái điềm tĩnh, nhấn nhá chuẩn B2', en: 'Composed delivery & B2 stress/pausing' }, description: { vi: 'Phát âm rõ "objective", "rhetorical", "illustrate", "briefing".', en: 'Measured pace, clear articulation, and executive tone.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_188 = buildWeekLessons({
  weekNumber: 188,
  level: 'Level B1→B2',
  weekTitleVi: 'Dẫn dắt & Chuyển ý mượt mà khi thuyết trình',
  weekTitleEn: 'Signposting & Transitions in Talks',
  days: [
    {
      dayNumber: 1,
      slug: 'w188-signposting-between-sections',
      title: { vi: 'Biển chỉ đường: Chuyển phần rõ ràng', en: 'Signposting Between Sections' },
      subtitle: { vi: 'signpost, transition, shift gears, build on, wrap up', en: 'Guide listeners effortlessly from point to point' },
      goal: {
        vi: 'Sử dụng các cụm từ dẫn dắt (signposting) để người nghe luôn biết bạn đang ở đâu trong bài thuyết trình.',
        en: 'Use clear signposting phrases so the audience always knows where you are in your talk.',
      },
      intro: {
        vi: 'Một bài nói có nội dung hay nhưng thiếu "biển chỉ đường" (signposting) sẽ khiến người nghe nhanh chóng bị lạc. Ở trình độ B2, chuyển ý mượt mà quan trọng không kém nội dung từng slide.',
        en: 'Even great content loses impact if listeners get lost between slides. At B2, smooth signposting turns disconnected points into a cohesive narrative.',
      },
      vocab: [
        { en: 'signpost', ipa: '/ˈsaɪn.poʊst/', vi: 'câu dẫn dắt, báo hiệu chuyển ý', example: 'Good speakers signpost clearly before switching topics.', exampleVi: 'Người thuyết trình giỏi luôn báo hiệu chuyển ý rõ ràng trước khi đổi chủ đề.' },
        { en: 'shift gears', ipa: '/ʃɪft ɡɪrz/', vi: 'chuyển sang một khía cạnh/nhịp khác', example: 'Now let us shift gears and look at customer feedback.', exampleVi: 'Bây giờ hãy chuyển sang xem xét phản hồi của khách hàng.' },
        { en: 'build on', ipa: '/bɪld ɑːn/', vi: 'phát triển tiếp từ, nối tiếp ý trước', example: 'Building on that point, we also tested a mobile checkout.', exampleVi: 'Nối tiếp ý đó, chúng tôi cũng đã thử nghiệm thanh toán trên di động.' },
        { en: 'bring us to', ipa: '/brɪŋ ʌs tuː/', vi: 'dẫn chúng ta tới (phần tiếp theo)', example: 'That brings us to our second challenge: regional logistics.', exampleVi: 'Điều đó dẫn chúng ta tới thách thức thứ hai: vận chuyển khu vực.' },
        { en: 'wrap up', ipa: '/ræp ʌp/', vi: 'khép lại, tóm gọn phần đang nói', example: 'To wrap up this section, our retention rate is stabilizing.', exampleVi: 'Để khép lại phần này, tỷ lệ giữ chân khách hàng đang ổn định dần.' },
        { en: 'recap', ipa: '/ˈriː.kæp/', vi: 'tóm tắt nhanh lại', example: 'Before moving on, let me quickly recap the three drivers.', exampleVi: 'Trước khi đi tiếp, hãy để tôi tóm tắt nhanh ba động lực chính.' },
      ],
      patterns: [
        {
          en: 'That [wraps up] [our market review], which [brings us to] [our strategy for Q2].',
          vi: 'Phần đó [khép lại] [đánh giá thị trường], và [dẫn chúng ta tới] [chiến lược cho quý 2].',
          note: { vi: 'Mẫu câu 2 vế nối bằng "which" giúp kết thúc phần cũ và mở phần mới chỉ trong một hơi thở.', en: 'Using "which brings us to" bridges the old and new sections seamlessly.' },
        },
        {
          en: 'Now let us [shift gears] from [internal costs] to [customer value].',
          vi: 'Bây giờ hãy [chuyển hướng] từ [chi phí nội bộ] sang [giá trị khách hàng].',
        },
      ],
      pronunciation: [
        {
          sound: 'transition /trænˈzɪʃ.ən/',
          ipa: '/trænˈzɪʃ.ən/',
          tip: { vi: 'Nhấn âm 2 ZISH: tran-ZISH-ờn.', en: 'Stress ZISH: tran-ZISH-uhn.' },
          example: 'transition · signpost · shift gears',
        },
      ],
      audioLines: [
        'That wraps up our review of last quarter’s numbers.',
        'Before moving on, let me quickly recap the main takeaway: organic traffic grew eighteen percent.',
        'That brings us neatly to our second area—how we convert that traffic into paying users.',
        'Building on what we learned in Q1, we redesigned the trial signup page.',
        'Now let us shift gears and look at the early conversion results.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu chuyển ý mẫu và chú ý cách lên xuống giọng ở cuối phần cũ.', en: 'Listen to the 5 transition lines, noting the falling tone at section endings.' },
        { vi: 'Thu âm 2 câu chuyển từ Phần 1 sang Phần 2 cho bài nói của bạn.', en: 'Record 2 transition sentences moving from Section 1 to Section 2.' },
      ],
      voicePromptEn: 'That wraps up our Q1 review, which brings us neatly to our conversion strategy.',
      voicePromptVi: 'Phần đó khép lại đánh giá quý 1, dẫn chúng ta sang chiến lược chuyển đổi.',
      nextDayTeaser: { vi: 'Ngày 2: Đối chiếu quan điểm & Nhấn mạnh điểm tương phản!', en: 'Day 2: Contrasting ideas and highlighting key pivots!' },
    },
    {
      dayNumber: 2,
      slug: 'w188-contrasting-and-pivoting',
      title: { vi: 'Chuyển ý tương phản & Nhấn mạnh bước ngoặt', en: 'Contrasting Ideas & Highlighting Pivots' },
      subtitle: { vi: 'on the flip side, having said that, whereas, highlight, nuance', en: 'Connect contrasting facts without sounding choppy' },
      goal: {
        vi: 'Chuyển mạch tự nhiên giữa mặt tích cực và hạn chế bằng các cụm liên kết chuẩn B2.',
        en: 'Transition smoothly between strengths and caveats using B2 discourse markers.',
      },
      intro: {
        vi: 'Thay vì lặp đi lặp lại "But...", người nói B2 dùng "Having said that", "On the flip side", hay "Whereas" để bài thuyết trình có chiều sâu và cân bằng hơn.',
        en: 'Instead of overusing "But...", B2 speakers use "Having said that," "On the flip side," and "Whereas" to present balanced, nuanced arguments.',
      },
      vocab: [
        { en: 'having said that', ipa: '/ˈhæv.ɪŋ sed ðæt/', vi: 'tuy nhiên, nói đi cũng phải nói lại', example: 'Sales rose sharply; having said that, our ad spend also doubled.', exampleVi: 'Doanh số tăng mạnh; tuy nhiên, chi phí quảng cáo cũng tăng gấp đôi.' },
        { en: 'on the flip side', ipa: '/ɑːn ðə flɪp saɪd/', vi: 'ở mặt ngược lại', example: 'Remote hiring widens our talent pool; on the flip side, onboarding takes more structure.', exampleVi: 'Tuyển từ xa mở rộng nguồn nhân lực; ở mặt ngược lại, việc hội nhập cần bài bản hơn.' },
        { en: 'whereas', ipa: '/ˌwerˈæz/', vi: 'trong khi đó (so sánh hai đối tượng)', example: 'Enterprise deals take ninety days, whereas self-serve signups convert in hours.', exampleVi: 'Hợp đồng doanh nghiệp mất 90 ngày, trong khi khách tự đăng ký chuyển đổi trong vài giờ.' },
        { en: 'nuance', ipa: '/ˈnuː.ɑːns/', vi: 'sắc thái tinh tế, điểm khác biệt nhỏ nhưng quan trọng', example: 'Understanding that nuance changes how we price the product.', exampleVi: 'Hiểu sắc thái đó làm thay đổi cách chúng ta định giá sản phẩm.' },
        { en: 'caveat', ipa: '/ˈkæv.i.æt/', vi: 'lưu ý quan trọng, điều kiện kèm theo', example: 'There is one caveat: this forecast assumes stable shipping rates.', exampleVi: 'Có một lưu ý: dự báo này giả định giá vận chuyển ổn định.' },
      ],
      patterns: [
        {
          en: 'The pilot boosted speed by [20%]; [having said that], there is [one important caveat].',
          vi: 'Thử nghiệm tăng tốc độ [20%]; [tuy nhiên], vẫn có [một lưu ý quan trọng].',
        },
        {
          en: '[Team A] focuses on [speed], [whereas] [Team B] prioritizes [compliance].',
          vi: '[Nhóm A] tập trung vào [tốc độ], [trong khi đó] [Nhóm B] ưu tiên [tuân thủ].',
        },
      ],
      pronunciation: [
        {
          sound: 'whereas /ˌwerˈæz/',
          ipa: '/ˌwerˈæz/',
          tip: { vi: 'Nhấn âm 2 AZ: wehr-AZ (âm /z/ cuối).', en: 'Stress AZ: wehr-AZ.' },
          example: 'whereas · caveat · nuance',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Our new automated chat resolved sixty percent of basic tickets last month.' },
        { speaker: 'B', text: 'That is impressive. Were there any downsides?' },
        { speaker: 'A', text: 'Yes—having said that, complex billing questions still frustrated users when the bot looped.' },
        { speaker: 'B', text: 'So speed improved, whereas complex cases still need a human touch.' },
        { speaker: 'A', text: 'Exactly. There is one caveat: we need a cleaner handoff button before scaling it.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và chọn đáp án đúng trong bài quiz.', en: 'Listen to the conversation and complete the quiz.' },
        { vi: 'Luyện nói 1 câu có "having said that" và 1 câu có "whereas".', en: 'Practice one sentence with "having said that" and one with "whereas".' },
      ],
      voicePromptEn: 'Automation cut response times in half; having said that, complex cases still require a human handoff.',
      voicePromptVi: 'Tự động hóa giảm một nửa thời gian phản hồi; tuy nhiên, các ca phức tạp vẫn cần chuyển cho nhân sự xử lý.',
      nextDayTeaser: { vi: 'Ngày 3: Quay lại ý cũ & Liên kết chéo giữa các slide!', en: 'Day 3: Referring back and cross-linking slides smoothly!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn phương án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w188d2-q1',
            question: { vi: 'Bot tự động giải quyết được bao nhiêu phần trăm phiếu cơ bản?', en: 'What share of basic tickets did the chat bot resolve?' },
            options: ['Forty percent', 'Sixty percent', 'Eighty percent'],
            correctIndex: 1,
            explanation: { vi: 'Bot xử lý được 60% phiếu hỗ trợ cơ bản tháng trước.', en: 'It resolved sixty percent of basic tickets.' },
          },
          {
            id: 'w188d2-q2',
            question: { vi: 'Lưu ý (caveat) trước khi mở rộng hệ thống là gì?', en: 'What caveat did Speaker A mention before scaling?' },
            options: ['Hiring fifty engineers', 'Adding a cleaner handoff button to humans', 'Deleting the chat bot'],
            correctIndex: 1,
            explanation: { vi: 'Cần nút chuyển tiếp mượt hơn sang nhân viên hỗ trợ.', en: 'They need a cleaner handoff button before scaling.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'w188-referring-back-and-ahead',
      title: { vi: 'Liên kết chéo: Nhắc lại & Gợi mở phần sau', en: 'Referring Back & Previewing Ahead' },
      subtitle: { vi: 'as mentioned earlier, touch on, circle back, preview, tie into', en: 'Weave your slides into one connected story' },
      goal: {
        vi: 'Liên kết mượt mà giữa nội dung đã nói và nội dung sắp trình bày để tránh lặp lại hoặc đứt mạch.',
        en: 'Connect earlier points to upcoming slides so your talk feels cohesive.',
      },
      intro: {
        vi: 'Khi có người hỏi một ý bạn sắp trình bày ở slide sau, hoặc khi bạn muốn nhắc lại số liệu đầu giờ, các cụm như "tie back to" và "circle back to" sẽ giúp bạn xử lý cực kỳ chuyên nghiệp.',
        en: 'Whether tying a new insight back to an earlier chart or promising to cover a question in two slides, cross-referencing keeps your talk tight.',
      },
      vocab: [
        { en: 'as mentioned earlier', ipa: '/æz ˈmen.ʃənd ˈɝː.li.ɚ/', vi: 'như đã đề cập trước đó', example: 'As mentioned earlier, retention is our top lever.', exampleVi: 'Như đã đề cập trước đó, giữ chân khách hàng là đòn bẩy hàng đầu.' },
        { en: 'circle back to', ipa: '/ˈsɝː.kəl bæk tuː/', vi: 'quay lại (vấn đề đó) sau', example: 'Great question—let me circle back to pricing on slide eight.', exampleVi: 'Câu hỏi hay—hãy để tôi quay lại phần giá ở slide tám.' },
        { en: 'touch on', ipa: '/tʌtʃ ɑːn/', vi: 'đề cập sơ qua, chạm nhẹ tới', example: 'I will briefly touch on legal compliance before we close.', exampleVi: 'Tôi sẽ điểm qua phần tuân thủ pháp lý trước khi kết thúc.' },
        { en: 'tie into', ipa: '/taɪ ˈɪn.tuː/', vi: 'gắn kết với, liên hệ trực tiếp với', example: 'Notice how this training plan ties directly into our Q3 goal.', exampleVi: 'Hãy để ý kế hoạch đào tạo này gắn trực tiếp với mục tiêu quý 3.' },
        { en: 'hold that thought', ipa: '/hoʊld ðæt θɔːt/', vi: 'xin giữ ý đó lại một lát', example: 'Hold that thought—we will unpack the budget in just two minutes.', exampleVi: 'Anh giữ ý đó giúp tôi nhé—chỉ hai phút nữa mình sẽ mổ xẻ phần ngân sách.' },
      ],
      patterns: [
        {
          en: 'This [ties directly into] what I [mentioned earlier] about [customer trust].',
          vi: 'Điều này [gắn trực tiếp với] những gì tôi [đã đề cập trước đó] về [niềm tin khách hàng].',
        },
        {
          en: 'I will [briefly touch on] [risks] now, and we will [circle back to] [mitigation] at the end.',
          vi: 'Tôi sẽ [điểm qua] [rủi ro] ngay bây giờ, và chúng ta sẽ [quay lại] [phương án giảm thiểu] ở phần cuối.',
        },
      ],
      pronunciation: [
        {
          sound: 'mentioned /ˈmen.ʃənd/',
          ipa: '/ˈmen.ʃənd/',
          tip: { vi: 'Nhấn âm đầu MEN, kết thúc bằng /nd/ nhẹ.', en: 'Stress MEN and finish cleanly with /nd/.' },
          example: 'mentioned · circle back · tie into',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I will briefly touch on our regional launch costs before showing the revenue forecast.' },
        { speaker: 'B', text: 'Quick question—does that include localized marketing?' },
        { speaker: 'A', text: 'Hold that thought! I will circle back to localized marketing on the very next slide.' },
        { speaker: 'A', text: 'As mentioned earlier, keeping fixed costs lean is essential, and this partner model ties directly into that priority.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và hoàn thành bài quiz.', en: 'Listen to the exchange and complete the quiz.' },
        { vi: 'Tập dùng cụm "circle back to" khi có người hỏi trước nội dung.', en: 'Practice using "circle back to" when someone jumps ahead.' },
      ],
      voicePromptEn: 'Hold that thought—I will circle back to localized marketing on the very next slide.',
      voicePromptVi: 'Anh giữ ý đó một lát nhé—tôi sẽ quay lại phần tiếp thị bản địa hóa ngay ở slide tiếp theo.',
      nextDayTeaser: { vi: 'Ngày 4: Dẫn dắt người nghe nhìn vào biểu đồ & chuyển giao người nói!', en: 'Day 4: Directing attention to visuals & handing over to co-presenters!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án chính xác theo đoạn nghe.', en: 'Choose the accurate answer from the audio.' },
        items: [
          {
            id: 'w188d3-q1',
            question: { vi: 'Người A trả lời câu hỏi về tiếp thị bản địa hóa thế nào?', en: 'How does Speaker A respond to the localized marketing question?' },
            options: ['Asks to hold that thought until the next slide', 'Ignores the question', 'Ends the presentation'],
            correctIndex: 0,
            explanation: { vi: 'Người A đề nghị giữ ý đó lại và hẹn quay lại ngay ở slide kế tiếp.', en: 'Speaker A says "Hold that thought" and promises to circle back on the next slide.' },
          },
          {
            id: 'w188d3-q2',
            question: { vi: 'Mô hình đối tác gắn với ưu tiên nào đã nêu trước đó?', en: 'Which earlier priority does the partner model tie into?' },
            options: ['Keeping fixed costs lean', 'Hiring more managers', 'Closing regional offices'],
            correctIndex: 0,
            explanation: { vi: 'Giữ chi phí cố định tinh gọn.', en: 'Keeping fixed costs lean.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'w188-directing-attention-and-handovers',
      title: { vi: 'Hướng mắt vào Slide & Chuyển mic cho đồng đội', en: 'Directing Attention & Co-Presenter Handovers' },
      subtitle: { vi: 'draw your attention to, stand out, hand over to, pick up from', en: 'Guide eyes on screen and pass the floor smoothly' },
      goal: {
        vi: 'Hướng dẫn người nghe tập trung vào đúng chi tiết trên slide và bàn giao phần nói chuyên nghiệp cho đồng nghiệp.',
        en: 'Direct audience focus to specific slide elements and hand over cleanly to a co-presenter.',
      },
      intro: {
        vi: 'Khi chiếu một slide nhiều thông tin, đừng để khán giả tự mò mẫm. Và khi thuyết trình nhóm, một câu chuyển mic mượt mà giúp cả đội trông gắn kết như một khối.',
        en: 'When sharing a dense slide, tell listeners exactly where to look. And in team pitches, a crisp handover makes the whole team look unified.',
      },
      vocab: [
        { en: 'draw attention to', ipa: '/drɔː əˈten.ʃən tuː/', vi: 'hướng sự chú ý tới', example: 'I would like to draw your attention to the highlighted column.', exampleVi: 'Tôi muốn hướng sự chú ý của anh chị tới cột được tô sáng.' },
        { en: 'stand out', ipa: '/stænd aʊt/', vi: 'nổi bật lên', example: 'Two numbers really stand out on this chart.', exampleVi: 'Có hai con số thực sự nổi bật trên biểu đồ này.' },
        { en: 'hand over to', ipa: '/hænd ˈoʊ.vɚ tuː/', vi: 'chuyển phần trình bày cho', example: 'With that context, I will hand over to Minh for the technical demo.', exampleVi: 'Với bối cảnh đó, tôi xin chuyển mic cho Minh để trình diễn kỹ thuật.' },
        { en: 'pick up from', ipa: '/pɪk ʌp frʌm/', vi: 'tiếp nối từ phần của (ai đó)', example: 'Thanks, Lan—picking up from your point on security, here is our architecture.', exampleVi: 'Cảm ơn Lan—tiếp nối ý của bạn về bảo mật, đây là kiến trúc của chúng tôi.' },
        { en: 'at a glance', ipa: '/æt ə ɡlæns/', vi: 'chỉ qua một cái nhìn thoáng qua', example: 'This summary table shows the trade-offs at a glance.', exampleVi: 'Bảng tóm tắt này cho thấy các đánh đổi chỉ qua một cái nhìn.' },
      ],
      patterns: [
        {
          en: 'If I could [draw your attention to] [the top-right box], what [stands out] is...',
          vi: 'Nếu tôi có thể [hướng sự chú ý của anh chị tới] [ô phía trên bên phải], điều [nổi bật] là...',
        },
        {
          en: 'On that note, I will [hand over to] [Minh], who will walk us through [implementation].',
          vi: 'Khép lại ý đó, tôi xin [chuyển phần trình bày cho] [Minh], người sẽ đi qua [khâu triển khai].',
        },
      ],
      pronunciation: [
        {
          sound: 'attention /əˈten.ʃən/',
          ipa: '/əˈten.ʃən/',
          tip: { vi: 'Nhấn âm 2 TEN: ờ-TEN-shờn.', en: 'Stress TEN: uh-TEN-shuhn.' },
          example: 'attention · stand out · hand over',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'If I could draw your attention to the bottom row of this table, one figure really stands out.' },
        { speaker: 'A', text: 'Even at a glance, you can see that our mobile load time dropped by forty percent.' },
        { speaker: 'A', text: 'On that note, I will hand over to Minh, who led the engineering sprint.' },
        { speaker: 'B', text: 'Thanks, Linh. Picking up from Linh’s point on speed, let me show you how we achieved that without extra servers.' },
      ],
      missionSteps: [
        { vi: 'Nghe đoạn chuyển mic và làm bài quiz.', en: 'Listen to the handover clip and complete the quiz.' },
        { vi: 'Luyện nói một câu chỉ điểm nổi bật trên slide và một câu chuyển mic.', en: 'Practice directing attention to a chart and handing over to a teammate.' },
      ],
      voicePromptEn: 'If I could draw your attention to the bottom row, one figure stands out. On that note, I will hand over to Minh.',
      voicePromptVi: 'Tôi xin hướng sự chú ý của anh chị tới hàng dưới cùng, có một con số rất nổi bật. Khép lại ý đó, tôi xin chuyển phần trình bày cho Minh.',
      nextDayTeaser: { vi: 'Ngày 5: Thực hành bài nói có chuyển ý mượt mà từ đầu tới cuối!', en: 'Day 5: Delivering a seamlessly signposted mini-talk!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w188d4-q1',
            question: { vi: 'Con số nào nổi bật ở hàng dưới cùng của bảng?', en: 'What stands out in the bottom row of the table?' },
            options: ['Mobile load time dropped by 40%', 'Server costs doubled', 'Traffic fell by 10%'],
            correctIndex: 0,
            explanation: { vi: 'Thời gian tải trên di động giảm 40%.', en: 'Mobile load time dropped by forty percent.' },
          },
          {
            id: 'w188d4-q2',
            question: { vi: 'Minh bắt đầu phần nói của mình như thế nào?', en: 'How does Minh start his part?' },
            options: ['By picking up from Linh’s point on speed', 'By repeating the introduction', 'By asking to end early'],
            correctIndex: 0,
            explanation: { vi: 'Minh nối tiếp trực tiếp từ ý về tốc độ của Linh.', en: 'He picks up from Linh’s point on speed.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'w188-signposting-monologue',
      title: { vi: 'Tổng hợp: Bài nói 90 giây chuyển ý mượt mà', en: 'Review: 90-Second Signposted Talk' },
      subtitle: { vi: 'Kết nối 3 phần bằng signposting chuẩn B2', en: 'Link three sections seamlessly using B2 transitions' },
      goal: {
        vi: 'Trình bày một đoạn thuyết trình 3 phần có chuyển ý rõ ràng, tương phản cân bằng và chuyển mic cuối bài.',
        en: 'Deliver a 3-part mini-presentation with clear signposting, balanced contrast, and a clean handover.',
      },
      intro: {
        vi: 'Hôm nay bạn kết hợp tất cả cụm chuyển ý của Tuần 188 vào một mạch nói duy nhất: Mở phần → Tương phản → Liên kết lại ý cũ → Chỉ vào số liệu → Chuyển mic.',
        en: 'Combine all Week 188 transitions into one smooth flow: section shift → contrast → callback → visual focus → handover.',
      },
      vocab: [
        { en: 'cohesive', ipa: '/koʊˈhiː.sɪv/', vi: 'mạch lạc, gắn kết chặt chẽ', example: 'Signposting makes a complex update feel cohesive.', exampleVi: 'Câu dẫn dắt khiến một bản cập nhật phức tạp trở nên mạch lạc.' },
        { en: 'seamless', ipa: '/ˈsiːm.ləs/', vi: 'trơn tru, không gượng gạo', example: 'Their seamless handover impressed the client.', exampleVi: 'Màn chuyển mic trơn tru của họ đã gây ấn tượng với khách hàng.' },
      ],
      patterns: [
        {
          en: 'That [wraps up] [Part 1], which [brings us to] [Part 2]. [Having said that], [one caveat]...',
          vi: 'Phần đó [khép lại] [Phần 1], [dẫn chúng ta tới] [Phần 2]. [Tuy nhiên], [một lưu ý]...',
        },
      ],
      pronunciation: [
        {
          sound: 'cohesive /koʊˈhiː.sɪv/',
          ipa: '/koʊˈhiː.sɪv/',
          tip: { vi: 'Nhấn âm 2 HEE: kou-HEE-siv.', en: 'Stress HEE: koh-HEE-siv.' },
          example: 'cohesive · seamless · whereas',
        },
      ],
      audioLines: [
        'That wraps up our user growth update, which brings us neatly to retention.',
        'If I could draw your attention to this chart, repeat usage grew twenty-two percent.',
        'Having said that, there is one caveat: weekend engagement is still lagging, whereas weekday usage is strong.',
        'This ties directly into what I mentioned earlier about mobile reminders.',
        'Now let us shift gears from data to our action plan for next month.',
        'On that note, I will hand over to Tuan to walk us through the rollout timeline.',
      ],
      missionSteps: [
        { vi: 'Nghe bài nói mẫu 2 lần để cảm nhận nhịp chuyển giữa các câu.', en: 'Listen to the model twice to feel the rhythm between transitions.' },
        { vi: 'Tự trình bày một đoạn 60–90 giây có ít nhất 4 cụm signposting.', en: 'Deliver a 60–90 second talk using at least 4 signposting phrases.' },
      ],
      voicePromptEn: 'That wraps up user growth, which brings us to retention. Having said that, weekend engagement is still lagging.',
      voicePromptVi: 'Phần đó khép lại tăng trưởng người dùng, dẫn chúng ta tới mức độ giữ chân. Tuy nhiên, tương tác cuối tuần vẫn còn chậm.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ chuyển ý trong 5 giây!', en: 'Day 6: Speed Drill on presentation transitions!' },
    },
    {
      dayNumber: 6,
      slug: 'w188-speed-drill',
      title: { vi: 'Phản xạ nhanh: Dẫn dắt & Chuyển ý', en: 'Speed Drill: Signposting & Transitions' },
      subtitle: { vi: 'Chuyển phần, đối chiếu và chuyển mic trong 5 giây', en: 'Deliver crisp transitions under 5 seconds' },
      goal: {
        vi: 'Phản xạ tức thì các cụm chuyển ý, đối chiếu tương phản và chuyển mic cho đồng đội.',
        en: 'Produce natural signposting, contrast markers, and handovers on cue.',
      },
      intro: {
        vi: 'Đừng để khoảng lặng lúng túng giữa hai slide! Hãy luyện bật ra ngay các cụm nối B2 chuẩn xác.',
        en: 'Eliminate awkward silences between slides—fire off natural B2 transitions on cue!',
      },
      vocab: [
        { en: 'move on to', ipa: '/muːv ɑːn tuː/', vi: 'chuyển sang phần tiếp theo', example: 'Let us move on to the implementation timeline.', exampleVi: 'Hãy chuyển sang lộ trình triển khai.' },
      ],
      patterns: [
        {
          en: 'Before [moving on to] [the budget], let me [quickly recap] [the scope].',
          vi: 'Trước khi [chuyển sang] [ngân sách], hãy để tôi [tóm tắt nhanh] [phạm vi].',
        },
      ],
      pronunciation: [
        {
          sound: 'caveat · whereas · seamless',
          ipa: '/ˈkæv.i.æt · ˌwerˈæz · ˈsiːm.ləs/',
          tip: { vi: 'Đọc rõ 3 âm tiết của "caveat" (/ˈkæv.i.æt/).', en: 'Pronounce all three syllables of "caveat".' },
          example: 'caveat · whereas · seamless',
        },
      ],
      audioLines: [
        'That brings us neatly to our second challenge—how we keep quality high during peak season.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill chuyển ý đúng nhịp.', en: 'Complete all 5 transition Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'Before moving on to the budget, let me quickly recap the three drivers.',
      voicePromptVi: 'Trước khi chuyển sang ngân sách, hãy để tôi tóm tắt nhanh ba động lực chính.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai đồng thuyết trình cùng đồng nghiệp David!', en: 'Day 7: Role-play co-presenting a quarterly deck with David!' },
      speedDrill: [
        {
          id: 'w188-sd1',
          questionEn: 'How do you close Section 1 and bridge to Section 2?',
          questionVi: 'Bạn khép lại Phần 1 và bắc cầu sang Phần 2 thế nào?',
          responseSeconds: 5,
          modelAnswerEn: 'That wraps up our market review, which brings us neatly to our Q2 strategy.',
          hintVi: 'Dùng "That wraps up..., which brings us to...".',
        },
        {
          id: 'w188-sd2',
          questionEn: 'How do you add a balanced downside right after sharing good news?',
          questionVi: 'Bạn thêm mặt hạn chế cân bằng ngay sau tin vui thế nào?',
          responseSeconds: 5,
          modelAnswerEn: 'Sales grew twenty percent; having said that, there is one important caveat on margins.',
          hintVi: 'Dùng "having said that" và "caveat".',
        },
        {
          id: 'w188-sd3',
          questionEn: 'What do you say when someone asks about a topic covered on the next slide?',
          questionVi: 'Bạn nói sao khi có người hỏi trước về nội dung ở slide sau?',
          responseSeconds: 5,
          modelAnswerEn: 'Hold that thought—I will circle back to pricing on the very next slide.',
          hintVi: 'Dùng "Hold that thought" và "circle back to".',
        },
        {
          id: 'w188-sd4',
          questionEn: 'How do you guide the audience’s eyes to one number on a busy table?',
          questionVi: 'Bạn hướng mắt khán giả vào một con số trên bảng nhiều dữ liệu thế nào?',
          responseSeconds: 5,
          modelAnswerEn: 'If I could draw your attention to the bottom row, one figure really stands out.',
          hintVi: 'Dùng "draw your attention to" và "stands out".',
        },
        {
          id: 'w188-sd5',
          questionEn: 'How do you pass the microphone smoothly to your co-presenter?',
          questionVi: 'Bạn chuyển mic mượt mà cho người đồng thuyết trình thế nào?',
          responseSeconds: 4,
          modelAnswerEn: 'On that note, I will hand over to Minh to walk us through the rollout.',
          hintVi: 'Dùng "On that note, I will hand over to...".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'w188-roleplay',
      title: { vi: 'Nhập vai: Đồng thuyết trình báo cáo quý', en: 'Role-Play: Co-Presenting a Quarterly Deck' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng đồng nghiệp David', en: '8-turn co-presentation with teammate David' },
      goal: {
        vi: 'Phối hợp thuyết trình cùng đồng nghiệp, chuyển ý mượt, xử lý câu hỏi chen ngang và bàn giao phần nói chuyên nghiệp.',
        en: 'Co-present smoothly, handle mid-talk interruptions, contrast results, and hand over cleanly.',
      },
      intro: {
        vi: 'Bạn và David đang cùng trình bày báo cáo quý trước ban quản lý. David vừa kết thúc phần mở đầu và chuyển mic cho bạn—hãy dẫn dắt phần dữ liệu rồi bàn giao lại thật trơn tru!',
        en: 'You and David are co-presenting the quarterly review. David has just opened the session and is passing the floor to you.',
      },
      vocab: [
        { en: 'co-presenter', ipa: '/ˌkoʊ.prɪˈzen.tɚ/', vi: 'người đồng thuyết trình', example: 'Rehearsing transitions with your co-presenter prevents overlap.', exampleVi: 'Tập dượt chuyển ý với người đồng thuyết trình giúp tránh nói chồng lên nhau.' },
      ],
      patterns: [
        {
          en: 'Picking up from [David’s point], let me [draw your attention to] [the conversion chart].',
          vi: 'Tiếp nối [ý của David], hãy để tôi [hướng sự chú ý tới] [biểu đồ chuyển đổi].',
        },
      ],
      pronunciation: [
        {
          sound: 'co-presenter · transition · caveat',
          ipa: '/ˌkoʊ.prɪˈzen.tɚ · trænˈzɪʃ.ən · ˈkæv.i.æt/',
          tip: { vi: 'Giữ nhịp nói ổn định, rõ ràng khi chuyển lượt.', en: 'Keep a steady, confident pace during speaker switches.' },
          example: 'co-presenter · transition · caveat',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I will now hand over to you to walk through our regional performance.' },
        { speaker: 'B', text: 'Thanks, David. Picking up from your point on brand awareness, let me draw your attention to this chart.' },
        { speaker: 'A', text: 'Quick check—are we covering Q3 hiring right here?' },
        { speaker: 'B', text: 'Hold that thought; I will circle back to hiring right after we wrap up the cost breakdown.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai đồng thuyết trình với David.', en: 'Complete the 8-turn co-presentation role-play with David.' },
      ],
      voicePromptEn: 'Thanks, David. Picking up from your point on awareness, let me shift gears to regional conversion.',
      voicePromptVi: 'Cảm ơn David. Tiếp nối ý của bạn về nhận diện thương hiệu, hãy để tôi chuyển sang tỷ lệ chuyển đổi khu vực.',
      nextDayTeaser: { vi: 'Tuần 189: Mô tả biểu đồ, Xu hướng & Dự báo!', en: 'Week 189: Explaining Charts, Trends & Forecasts!' },
      rolePlay: {
        scenario: { vi: 'Đồng thuyết trình báo cáo quý với David và xử lý câu hỏi xen ngang.', en: 'Co-presenting a quarterly deck with David and managing mid-talk questions.' },
        partnerName: 'David',
        learnerRole: 'Người đồng thuyết trình (Co-Presenter)',
        lines: [
          { speaker: 'partner', en: 'That wraps up our Q2 brand overview. On that note, I will hand over to you for the conversion metrics.', vi: 'Phần đó khép lại tổng quan thương hiệu quý 2. Khép lại ý đó, mình xin chuyển mic cho bạn trình bày số liệu chuyển đổi.' },
          { speaker: 'learner', en: 'Thanks, David. Picking up from your point on traffic growth, let me draw your attention to the conversion chart.', vi: 'Cảm ơn David. Tiếp nối ý của bạn về tăng trưởng truy cập, mình xin hướng sự chú ý của mọi người tới biểu đồ chuyển đổi.', hint: { vi: 'Dùng "Picking up from..." và "draw your attention to".', en: 'Use "Picking up from..." and "draw your attention to".' } },
          { speaker: 'partner', en: 'Looking at that chart, the Southeast region really jumps out. Any catch there?', vi: 'Nhìn vào biểu đồ này thì khu vực Đông Nam nổi bật hẳn lên. Có điểm gì cần lưu ý không?' },
          { speaker: 'learner', en: 'Yes—conversion rose twenty-five percent; having said that, there is one caveat: refund rates also ticked up slightly.', vi: 'Có chứ—chuyển đổi tăng 25%; tuy nhiên có một lưu ý: tỷ lệ hoàn tiền cũng nhích nhẹ.', hint: { vi: 'Dùng "having said that" và "caveat".', en: 'Use "having said that" and "caveat".' } },
          { speaker: 'partner', en: 'Good catch. Should we jump straight into the Q3 staffing budget now?', vi: 'Bắt điểm tốt đấy. Giờ mình nhảy thẳng vào ngân sách nhân sự quý 3 luôn không?' },
          { speaker: 'learner', en: 'Hold that thought—let me briefly touch on customer feedback first, and we will circle back to staffing in two minutes.', vi: 'Giữ ý đó một lát nhé—để mình điểm qua phản hồi khách hàng trước, rồi hai phút nữa mình sẽ quay lại phần nhân sự.', hint: { vi: 'Dùng "Hold that thought", "touch on" và "circle back to".', en: 'Use "Hold that thought", "touch on", and "circle back to".' } },
          { speaker: 'partner', en: 'Makes sense. Ready to transition to the final action plan?', vi: 'Hợp lý đấy. Sẵn sàng chuyển sang kế hoạch hành động cuối cùng chưa?' },
          { speaker: 'learner', en: 'Yes! That wraps up the metrics section, so let us shift gears to next steps and hand back to you for closing.', vi: 'Rồi! Phần đó khép lại mục số liệu, vậy hãy chuyển sang các bước tiếp theo và trả mic lại cho bạn chốt buổi nhé.', hint: { vi: 'Dùng "wraps up", "shift gears" và "hand back".', en: 'Use "wraps up", "shift gears", and "hand back".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w188-c1', label: { vi: 'Nối tiếp & chuyển phần mượt mà', en: 'Smooth callbacks & section transitions' }, description: { vi: 'Dùng tự nhiên "picking up from", "wraps up", "shift gears".', en: 'Linked sections and co-presenter turns naturally.' }, maxPoints: 5 },
        { id: 'w188-c2', label: { vi: 'Cân bằng quan điểm & kiểm soát nhịp hỏi', en: 'Balanced contrast & pacing control' }, description: { vi: 'Dùng chuẩn "having said that", "caveat", "circle back to".', en: 'Highlighted caveats and deferred off-sequence questions.' }, maxPoints: 5 },
        { id: 'w188-c3', label: { vi: 'Ngữ điệu tự tin & phát âm chính xác', en: 'Confident delivery & clear pronunciation' }, description: { vi: 'Phát âm rõ "transition", "attention", "caveat", "whereas".', en: 'Clear stress and smooth pacing.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_189 = buildWeekLessons({
  weekNumber: 189,
  level: 'Level B1→B2',
  weekTitleVi: 'Mô tả biểu đồ, Xu hướng & Dự báo',
  weekTitleEn: 'Explaining Charts, Trends & Forecasts',
  days: [
    {
      dayNumber: 1,
      slug: 'w189-describing-trends-accurately',
      title: { vi: 'Mô tả biến động tăng giảm chính xác chuẩn B2', en: 'Describing Trends with Precision' },
      subtitle: { vi: 'surge, dip, plateau, fluctuate, steady climb', en: 'Replace basic "go up / go down" with exact trend verbs' },
      goal: {
        vi: 'Dùng động từ và trạng từ chính xác để mô tả mức độ và tốc độ biến động trên biểu đồ.',
        en: 'Use precise verbs and adverbs to describe the speed and degree of chart movements.',
      },
      intro: {
        vi: 'Ở B1 bạn nói "sales went up a lot". Lên B2, bạn phân biệt rõ giữa tăng vọt (surge), tăng đều (climb steadily), đi ngang (plateau) và dao động (fluctuate).',
        en: 'At B2, "went up" and "went down" are too vague. Learn to distinguish between a sharp surge, a steady climb, a plateau, and fluctuations.',
      },
      vocab: [
        { en: 'surge', ipa: '/sɝːdʒ/', vi: 'tăng vọt mạnh mẽ', example: 'Online orders surged by thirty-five percent during the holiday week.', exampleVi: 'Đơn hàng trực tuyến tăng vọt 35% trong tuần lễ.' },
        { en: 'dip', ipa: '/dɪp/', vi: 'giảm nhẹ tạm thời', example: 'Engagement dipped slightly in August before recovering in September.', exampleVi: 'Mức độ tương tác giảm nhẹ vào tháng 8 trước khi hồi phục tháng 9.' },
        { en: 'plateau', ipa: '/plæˈtoʊ/', vi: 'chững lại, đi ngang (sau giai đoạn tăng)', example: 'After rapid early growth, signups plateaued around ten thousand.', exampleVi: 'Sau giai đoạn tăng nhanh ban đầu, lượt đăng ký chững lại quanh mốc mười nghìn.' },
        { en: 'fluctuate', ipa: '/ˈflʌk.tʃu.eɪt/', vi: 'dao động lên xuống thất thường', example: 'Shipping costs fluctuated widely throughout the first half of the year.', exampleVi: 'Chi phí vận chuyển dao động mạnh suốt nửa đầu năm.' },
        { en: 'rebound', ipa: '/rɪˈbaʊnd/', vi: 'bật tăng trở lại, phục hồi', example: 'Demand rebounded quickly once the supply bottleneck cleared.', exampleVi: 'Nhu cầu bật tăng trở lại nhanh chóng khi nút thắt nguồn cung được tháo gỡ.' },
        { en: 'marginally', ipa: '/ˈmɑːr.dʒɪn.əl.i/', vi: 'ở mức nhẹ, không đáng kể', example: 'Overhead costs rose only marginally compared to last year.', exampleVi: 'Chi phí vận hành chung chỉ tăng nhẹ so với năm ngoái.' },
      ],
      patterns: [
        {
          en: 'After [surging in Q1], [active users] [plateaued] for two months before [rebounding in July].',
          vi: 'Sau khi [tăng vọt ở quý 1], [người dùng hoạt động] đã [đi ngang] hai tháng trước khi [bật tăng lại vào tháng 7].',
          note: { vi: 'Kết hợp 3 giai đoạn biến động trong một câu bằng "After + V-ing" và "before + V-ing".', en: 'Chain three trend phases smoothly with "After + V-ing" and "before + V-ing".' },
        },
        {
          en: 'While [costs] [fluctuated], [net profit] showed a [steady climb].',
          vi: 'Trong khi [chi phí] [dao động], [lợi nhuận ròng] vẫn cho thấy [đà tăng đều].',
        },
      ],
      pronunciation: [
        {
          sound: 'fluctuate /ˈflʌk.tʃu.eɪt/',
          ipa: '/ˈflʌk.tʃu.eɪt/',
          tip: { vi: 'Nhấn âm đầu FLUK: FLUK-chu-eyt.', en: 'Stress FLUK: FLUK-choo-ayt.' },
          example: 'fluctuate · plateau · surge',
        },
        {
          sound: 'plateau /plæˈtoʊ/',
          ipa: '/plæˈtoʊ/',
          tip: { vi: 'Nhấn âm 2 TOE: pla-TOU (không đọc là "pờ-lết-tâu").', en: 'Stress TOE: pla-TOH.' },
          example: 'plateau · rebound · marginally',
        },
      ],
      audioLines: [
        'Looking at the twelve-month line chart, our active user base surged by thirty percent in January.',
        'Through March and April, growth plateaued as our marketing campaign paused.',
        'We saw a slight dip in May, mainly due to seasonal travel.',
        'Thankfully, engagement rebounded strongly in June and climbed steadily through summer.',
        'Meanwhile, support costs rose only marginally, which kept our margins healthy.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mô tả biểu đồ và hình dung đường nét tăng giảm.', en: 'Listen to the 5 trend lines and visualize the line chart.' },
        { vi: 'Thu âm 3 câu mô tả một xu hướng tăng, chững lại rồi hồi phục.', en: 'Record 3 sentences describing a surge, plateau, and rebound.' },
      ],
      voicePromptEn: 'After surging in Q1, active users plateaued for two months before rebounding strongly in June.',
      voicePromptVi: 'Sau khi tăng vọt ở quý 1, người dùng hoạt động chững lại hai tháng trước khi bật tăng mạnh vào tháng 6.',
      nextDayTeaser: { vi: 'Ngày 2: Giải thích nguyên nhân đằng sau con số trên biểu đồ!', en: 'Day 2: Explaining the drivers behind the numbers!' },
    },
    {
      dayNumber: 2,
      slug: 'w189-explaining-drivers-and-correlations',
      title: { vi: 'Giải thích nguyên nhân đằng sau biểu đồ', en: 'Explaining Drivers Behind the Data' },
      subtitle: { vi: 'driven by, attribute to, correlate with, spike, outlier', en: 'Move from what happened to why it happened' },
      goal: {
        vi: 'Giải thích lý do tạo nên biến động trên biểu đồ bằng ngôn ngữ nguyên nhân–kết quả chuẩn xác.',
        en: 'Explain why a chart moved using accurate cause-and-effect phrasing.',
      },
      intro: {
        vi: 'Đọc lại con số trên slide là điều ai cũng làm được; giá trị của người thuyết trình B2 nằm ở việc chỉ ra động lực (driver) và ngoại lệ (outlier) đằng sau đường biểu diễn.',
        en: 'Anyone can read numbers off a slide. B2 presenters add value by explaining the underlying drivers and pointing out outliers.',
      },
      vocab: [
        { en: 'driven by', ipa: '/ˈdrɪv.ən baɪ/', vi: 'được thúc đẩy bởi, do tác động của', example: 'The Q4 spike was largely driven by enterprise renewals.', exampleVi: 'Đợt tăng đột biến quý 4 phần lớn được thúc đẩy bởi gia hạn doanh nghiệp.' },
        { en: 'attribute to', ipa: '/əˈtrɪb.juːt tuː/', vi: 'quy cho nguyên nhân là, cho là nhờ', example: 'We attribute the lower churn to faster onboarding.', exampleVi: 'Chúng tôi cho rằng tỷ lệ rời bỏ giảm là nhờ quy trình đón tiếp nhanh hơn.' },
        { en: 'outlier', ipa: '/ˈaʊt.laɪ.ɚ/', vi: 'điểm ngoại lệ (lệch hẳn khỏi xu hướng chung)', example: 'Ignore that Friday spike—it was a one-time outlier from a press mention.', exampleVi: 'Đừng tính đỉnh hôm thứ Sáu—đó là ngoại lệ một lần do bài báo nhắc tới.' },
        { en: 'spike', ipa: '/spaɪk/', vi: 'đợt tăng vọt đột ngột (thường ngắn hạn)', example: 'There was a brief spike in traffic right after the webinar.', exampleVi: 'Có một đợt tăng đột ngột lưu lượng ngay sau hội thảo trực tuyến.' },
        { en: 'correlate with', ipa: '/ˈkɔːr.ə.leɪt wɪð/', vi: 'tương quan với', example: 'Higher response speed strongly correlates with repeat purchases.', exampleVi: 'Tốc độ phản hồi nhanh hơn tương quan chặt chẽ với việc mua lại.' },
      ],
      patterns: [
        {
          en: 'The [sharp spike in April] was largely [driven by] [our referral launch].',
          vi: '[Đợt tăng đột biến tháng Tư] phần lớn [được thúc đẩy bởi] [chiến dịch giới thiệu bạn bè].',
        },
        {
          en: 'We [attribute] this improvement [to] [clearer pricing tiers], rather than [discounts].',
          vi: 'Chúng tôi [quy] sự cải thiện này [là nhờ] [bảng giá rõ ràng hơn], chứ không phải [giảm giá].',
        },
      ],
      pronunciation: [
        {
          sound: 'attribute /əˈtrɪb.juːt/',
          ipa: '/əˈtrɪb.juːt/',
          tip: { vi: 'Khi là động từ, nhấn âm 2 TRIB: ờ-TRIB-yoot.', en: 'As a verb, stress TRIB: uh-TRIB-yoot.' },
          example: 'attribute · correlate · outlier',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Why is there such a sharp spike in week twelve on this bar chart?' },
        { speaker: 'B', text: 'Good eye. That spike was largely driven by a single wholesale order, so it is a bit of an outlier.' },
        { speaker: 'A', text: 'Got it. And what about the steady improvement in customer retention?' },
        { speaker: 'B', text: 'We attribute that to our new onboarding checklist, which correlates with thirty percent fewer early cancellations.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu hỏi quiz.', en: 'Listen to the dialogue and answer the 2 quiz items.' },
        { vi: 'Nói to 1 câu giải thích nguyên nhân dùng "driven by" hoặc "attribute to".', en: 'Say 1 sentence explaining a data driver using "driven by" or "attribute to".' },
      ],
      voicePromptEn: 'We attribute the retention gain to faster onboarding, whereas the week-twelve spike was a one-time outlier.',
      voicePromptVi: 'Chúng tôi cho rằng mức giữ chân tăng là nhờ đón tiếp nhanh hơn, còn đỉnh tuần 12 chỉ là ngoại lệ một lần.',
      nextDayTeaser: { vi: 'Ngày 3: Dự báo tương lai & Nêu mức độ chắc chắn!', en: 'Day 3: Forecasting trends and expressing confidence levels!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng theo đoạn hội thoại.', en: 'Select the accurate answer from the conversation.' },
        items: [
          {
            id: 'w189d2-q1',
            question: { vi: 'Nguyên nhân của đợt tăng đột biến ở tuần 12 là gì?', en: 'What caused the spike in week twelve?' },
            options: ['A single wholesale order (an outlier)', 'A permanent price cut', 'A system crash'],
            correctIndex: 0,
            explanation: { vi: 'Do một đơn hàng bán sỉ đơn lẻ, mang tính ngoại lệ.', en: 'A single wholesale order, making it an outlier.' },
          },
          {
            id: 'w189d2-q2',
            question: { vi: 'Điều gì giúp giảm 30% số ca hủy sớm?', en: 'What correlates with 30% fewer early cancellations?' },
            options: ['Longer contracts', 'The new onboarding checklist', 'Weekend discounts'],
            correctIndex: 1,
            explanation: { vi: 'Danh sách kiểm tra đón tiếp khách mới (onboarding checklist).', en: 'The new onboarding checklist.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'w189-forecasts-and-scenarios',
      title: { vi: 'Đưa ra dự báo & Các kịch bản giả định', en: 'Projections, Forecasts & Scenarios' },
      subtitle: { vi: 'project, conservative estimate, trajectory, assuming, upside', en: 'Talk about future numbers with calibrated confidence' },
      goal: {
        vi: 'Trình bày dự báo (forecast) kèm kịch bản thận trọng và kịch bản lạc quan một cách đáng tin cậy.',
        en: 'Present forecasts with conservative and upside scenarios using calibrated B2 language.',
      },
      intro: {
        vi: 'Đừng bao giờ hứa chắc 100% về tương lai trong kinh doanh. Người thuyết trình B2 luôn nêu rõ giả định (assumption) và phân biệt giữa ước tính thận trọng (conservative) với kịch bản tích cực.',
        en: 'Never present a forecast as a guaranteed promise. B2 speakers state their assumptions clearly and distinguish between conservative baselines and upside potential.',
      },
      vocab: [
        { en: 'project', ipa: '/prəˈdʒekt/', vi: 'dự phóng, ước tính cho tương lai', example: 'We project revenue to reach two million dollars by Q4.', exampleVi: 'Chúng tôi dự phóng doanh thu đạt hai triệu đô la vào quý 4.' },
        { en: 'conservative estimate', ipa: '/kənˈsɝː.və.t̬ɪv ˈes.tə.mət/', vi: 'ước tính thận trọng', example: 'Even on a conservative estimate, the tool pays for itself in six months.', exampleVi: 'Ngay cả theo ước tính thận trọng, công cụ này cũng hoàn vốn trong sáu tháng.' },
        { en: 'trajectory', ipa: '/trəˈdʒek.tɚ.i/', vi: 'quỹ đạo, đà phát triển', example: 'If our current trajectory holds, we will hit break-even in October.', exampleVi: 'Nếu giữ nguyên đà hiện tại, chúng ta sẽ hòa vốn vào tháng Mười.' },
        { en: 'upside', ipa: '/ˈʌp.saɪd/', vi: 'tiềm năng tăng thêm, mặt tích cực kỳ vọng', example: 'The base case is solid, with significant upside if enterprise deals close early.', exampleVi: 'Kịch bản cơ sở rất vững, kèm tiềm năng tăng thêm lớn nếu hợp đồng doanh nghiệp chốt sớm.' },
        { en: 'assuming', ipa: '/əˈsuː.mɪŋ/', vi: 'với giả định rằng', example: 'Assuming ad costs remain flat, our margin will expand by three points.', exampleVi: 'Với giả định chi phí quảng cáo giữ nguyên, biên lợi nhuận sẽ tăng ba điểm.' },
      ],
      patterns: [
        {
          en: 'On a [conservative estimate], we [project] [12% growth], [assuming] [churn stays below 4%].',
          vi: 'Theo [ước tính thận trọng], chúng tôi [dự phóng] [tăng trưởng 12%], [với giả định] [tỷ lệ rời bỏ dưới 4%].',
        },
        {
          en: 'If our current [trajectory] continues, we are on track to [hit the target by Q4].',
          vi: 'Nếu [đà phát triển] hiện tại tiếp tục, chúng ta đang đúng hướng để [đạt mục tiêu vào quý 4].',
        },
      ],
      pronunciation: [
        {
          sound: 'trajectory /trəˈdʒek.tɚ.i/',
          ipa: '/trəˈdʒek.tɚ.i/',
          tip: { vi: 'Nhấn âm 2 JEK: trờ-JÉK-tờ-ri.', en: 'Stress JEK: truh-JEK-tuh-ree.' },
          example: 'trajectory · project · conservative',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Looking ahead to the second half, what is our forecast for recurring revenue?' },
        { speaker: 'B', text: 'On a conservative estimate, we project fifteen percent growth, assuming renewal rates stay above ninety percent.' },
        { speaker: 'A', text: 'What if the new partner channel performs better than expected?' },
        { speaker: 'B', text: 'Then there is real upside—if that trajectory holds, we could reach twenty-two percent by December.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại dự báo và làm bài quiz 2 câu.', en: 'Listen to the forecast exchange and complete the 2-question quiz.' },
        { vi: 'Nói to 1 câu dự báo có dùng "conservative estimate" và "assuming".', en: 'Say 1 forecast sentence using "conservative estimate" and "assuming".' },
      ],
      voicePromptEn: 'On a conservative estimate, we project fifteen percent growth, assuming renewal rates stay above ninety percent.',
      voicePromptVi: 'Theo ước tính thận trọng, chúng tôi dự phóng tăng trưởng mười lăm phần trăm, với giả định tỷ lệ gia hạn giữ trên chín mươi phần trăm.',
      nextDayTeaser: { vi: 'Ngày 4: So sánh tỷ lệ, thị phần & biểu đồ cột/tròn!', en: 'Day 4: Comparing proportions, pie charts, and bar graphs!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn thông tin chính xác.', en: 'Listen and choose the accurate details.' },
        items: [
          {
            id: 'w189d3-q1',
            question: { vi: 'Mức tăng trưởng dự phóng theo ước tính thận trọng là bao nhiêu?', en: 'What is the projected growth on a conservative estimate?' },
            options: ['15%', '22%', '50%'],
            correctIndex: 0,
            explanation: { vi: 'Ước tính thận trọng dự phóng mức tăng trưởng 15%.', en: 'They project fifteen percent growth conservatively.' },
          },
          {
            id: 'w189d3-q2',
            question: { vi: 'Điều kiện giả định (assumption) đi kèm là gì?', en: 'What assumption is attached to the conservative forecast?' },
            options: ['Cutting staff by half', 'Renewal rates staying above 90%', 'Doubling ad spend'],
            correctIndex: 1,
            explanation: { vi: 'Giả định tỷ lệ gia hạn hợp đồng duy trì trên 90%.', en: 'Assuming renewal rates stay above ninety percent.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'w189-comparing-proportions-and-bars',
      title: { vi: 'So sánh tỷ trọng & Biểu đồ phân bổ', en: 'Comparing Proportions & Breakdowns' },
      subtitle: { vi: 'account for, outpace, narrow the gap, breakdown, double', en: 'Explain pie charts, stacked bars, and market share' },
      goal: {
        vi: 'So sánh tỷ trọng các phần trên biểu đồ tròn hoặc biểu đồ cột chồng một cách rõ ràng, súc tích.',
        en: 'Compare shares, growth rates, and breakdowns across pie or bar charts clearly.',
      },
      intro: {
        vi: 'Khi nói về biểu đồ tròn hay biểu đồ cột so sánh nhiều nhóm, bạn cần các cụm như "account for" (chiếm tỷ trọng) và "outpace" (tăng nhanh vượt mặt) thay vì chỉ đọc từng phần trăm rời rạc.',
        en: 'When presenting pie charts or grouped bars, phrases like "account for" and "outpace" turn a list of percentages into a sharp comparison.',
      },
      vocab: [
        { en: 'account for', ipa: '/əˈkaʊnt fɔːr/', vi: 'chiếm (tỷ trọng bao nhiêu phần trăm)', example: 'Mobile users now account for sixty-eight percent of total sessions.', exampleVi: 'Người dùng di động hiện chiếm 68% tổng số phiên truy cập.' },
        { en: 'outpace', ipa: '/ˌaʊtˈpeɪs/', vi: 'tăng nhanh hơn, vượt mặt về tốc độ', example: 'Subscription revenue outpaced one-time sales for the third straight quarter.', exampleVi: 'Doanh thu thuê bao vượt mặt doanh số mua lẻ quý thứ ba liên tiếp.' },
        { en: 'narrow the gap', ipa: '/ˈner.oʊ ðə ɡæp/', vi: 'thu hẹp khoảng cách', example: 'Region B is steadily narrowing the gap with our flagship market.', exampleVi: 'Khu vực B đang từng bước thu hẹp khoảng cách với thị trường chủ lực.' },
        { en: 'breakdown', ipa: '/ˈbreɪk.daʊn/', vi: 'bảng phân rã chi tiết theo nhóm', example: 'This pie chart gives a clear breakdown of expenses by department.', exampleVi: 'Biểu đồ tròn này cho thấy phân rã chi phí rõ ràng theo từng phòng ban.' },
        { en: 'overtake', ipa: '/ˌoʊ.vɚˈteɪk/', vi: 'vượt qua, vươn lên dẫn trước', example: 'Asia-Pacific is set to overtake Europe as our largest segment.', exampleVi: 'Châu Á–Thái Bình Dương chuẩn bị vượt châu Âu thành phân khúc lớn nhất.' },
      ],
      patterns: [
        {
          en: 'As this [breakdown] shows, [enterprise clients] [account for] nearly [half of our revenue].',
          vi: 'Như [biểu đồ phân rã] này cho thấy, [khách hàng doanh nghiệp] [chiếm] gần [một nửa doanh thu].',
        },
        {
          en: '[Segment A] [outpaced] [Segment B] by [ten points], helping us [narrow the gap].',
          vi: '[Phân khúc A] [tăng nhanh hơn] [Phân khúc B] [mười điểm], giúp ta [thu hẹp khoảng cách].',
        },
      ],
      pronunciation: [
        {
          sound: 'account for /əˈkaʊnt fɔːr/',
          ipa: '/əˈkaʊnt fɔːr/',
          tip: { vi: 'Nhấn COUNT: ờ-KAUNT-for.', en: 'Stress COUNT: uh-KOUNT for.' },
          example: 'account for · outpace · overtake',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'This pie chart gives a quick breakdown of our revenue by channel.' },
        { speaker: 'A', text: 'Direct subscriptions now account for fifty-five percent of total income, while partner referrals make up thirty percent.' },
        { speaker: 'B', text: 'Interesting—partner referrals used to be much smaller.' },
        { speaker: 'A', text: 'Exactly. Partner sales outpaced direct ads this year and are rapidly narrowing the gap.' },
      ],
      missionSteps: [
        { vi: 'Nghe và làm bài quiz 2 câu.', en: 'Listen and complete the 2-question quiz.' },
        { vi: 'Luyện nói 1 câu dùng "account for" và 1 câu dùng "outpace".', en: 'Practice one sentence with "account for" and one with "outpace".' },
      ],
      voicePromptEn: 'Direct subscriptions account for fifty-five percent of revenue, while partner sales outpaced paid ads this year.',
      voicePromptVi: 'Thuê bao trực tiếp chiếm năm mươi lăm phần trăm doanh thu, trong khi kênh đối tác tăng nhanh hơn quảng cáo trả phí năm nay.',
      nextDayTeaser: { vi: 'Ngày 5: Thuyết minh trọn vẹn một biểu đồ xu hướng & dự báo 90 giây!', en: 'Day 5: Delivering a full 90-second chart & forecast walkthrough!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w189d4-q1',
            question: { vi: 'Kênh thuê bao trực tiếp chiếm bao nhiêu phần trăm doanh thu?', en: 'What share of total income do direct subscriptions account for?' },
            options: ['30%', '55%', '75%'],
            correctIndex: 1,
            explanation: { vi: 'Chiếm 55% tổng thu nhập.', en: 'They account for fifty-five percent.' },
          },
          {
            id: 'w189d4-q2',
            question: { vi: 'Kênh nào đang tăng nhanh hơn quảng cáo trả phí năm nay?', en: 'Which channel outpaced direct/paid ads this year?' },
            options: ['Partner sales', 'Print flyers', 'Cold calling'],
            correctIndex: 0,
            explanation: { vi: 'Doanh số qua đối tác tăng nhanh hơn.', en: 'Partner sales outpaced direct ads.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'w189-chart-walkthrough-monologue',
      title: { vi: 'Tổng hợp: Thuyết minh biểu đồ & Dự báo 90 giây', en: 'Review: 90-Second Chart & Forecast Walkthrough' },
      subtitle: { vi: 'Xu hướng quá khứ → Nguyên nhân → Tỷ trọng → Dự báo', en: 'Past trend → Drivers → Breakdown → Forecast' },
      goal: {
        vi: 'Thuyết minh mạch lạc một biểu đồ kết hợp mô tả biến động, nguyên nhân, tỷ trọng và dự báo tương lai.',
        en: 'Walk an audience through a chart covering past trends, drivers, proportions, and future projections.',
      },
      intro: {
        vi: 'Hôm nay bạn ghép toàn bộ kỹ năng đọc biểu đồ Tuần 189 thành một phần trình bày 90 giây hoàn chỉnh như trước ban giám đốc.',
        en: 'Put Week 189 together into a 90-second executive chart walkthrough: trend movement, key driver, breakdown, and forecast.',
      },
      vocab: [
        { en: 'inflection point', ipa: '/ɪnˈflek.ʃən pɔɪnt/', vi: 'điểm uốn, bước ngoặt chuyển hướng trên biểu đồ', example: 'March marked a clear inflection point in our user growth.', exampleVi: 'Tháng Ba đánh dấu một điểm uốn rõ rệt trong tăng trưởng người dùng.' },
        { en: 'baseline', ipa: '/ˈbeɪs.laɪn/', vi: 'mốc cơ sở để đối chiếu', example: 'Our baseline forecast assumes no new price changes.', exampleVi: 'Dự báo cơ sở giả định không có thay đổi giá mới.' },
      ],
      patterns: [
        {
          en: 'After [surging/dipping], [metric] [rebounded], largely [driven by] [cause]. On a [conservative estimate], we [project]...',
          vi: 'Sau khi [tăng vọt/giảm nhẹ], [chỉ số] đã [hồi phục], phần lớn [nhờ] [nguyên nhân]. Theo [ước tính thận trọng], chúng tôi [dự phóng]...',
        },
      ],
      pronunciation: [
        {
          sound: 'inflection /ɪnˈflek.ʃən/',
          ipa: '/ɪnˈflek.ʃən/',
          tip: { vi: 'Nhấn âm 2 FLEK: in-FLÉK-shờn.', en: 'Stress FLEK: in-FLEK-shuhn.' },
          example: 'inflection point · baseline · trajectory',
        },
      ],
      audioLines: [
        'Let me walk you through our twelve-month revenue chart.',
        'After surging in Q1, monthly revenue plateaued in spring and dipped slightly in May.',
        'June marked a clear inflection point, and sales rebounded strongly—largely driven by our new partner channel.',
        'Looking at the breakdown, subscriptions now account for fifty-five percent of total income.',
        'On a conservative estimate, we project eighteen percent growth next quarter, assuming churn stays under four percent.',
        'If this trajectory holds, there is strong upside heading into year-end.',
      ],
      missionSteps: [
        { vi: 'Nghe bài thuyết minh mẫu 2 lần, chú ý cách chuyển từ quá khứ sang dự báo.', en: 'Listen to the model twice, noting the shift from past data to future forecast.' },
        { vi: 'Tự thuyết minh một biểu đồ trong 60–90 giây.', en: 'Deliver your own 60–90 second chart walkthrough.' },
      ],
      voicePromptEn: 'After plateauing in spring, revenue rebounded in June, largely driven by our partner channel.',
      voicePromptVi: 'Sau khi đi ngang vào mùa xuân, doanh thu bật tăng lại vào tháng 6, phần lớn nhờ kênh đối tác.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill đọc nhanh xu hướng & dự báo!', en: 'Day 6: Speed Drill on charts, trends & forecasts!' },
    },
    {
      dayNumber: 6,
      slug: 'w189-speed-drill',
      title: { vi: 'Phản xạ nhanh: Biểu đồ & Dự báo', en: 'Speed Drill: Charts & Forecasts' },
      subtitle: { vi: 'Bật ngay từ vựng xu hướng và giả định trong 5 giây', en: 'Describe trends and projections within 5 seconds' },
      goal: {
        vi: 'Phản xạ chính xác các động từ xu hướng, nguyên nhân và dự báo khi bị hỏi bất ngờ trong phòng họp.',
        en: 'Answer sudden data and forecast questions accurately under time pressure.',
      },
      intro: {
        vi: 'Trong buổi báo cáo, sếp thường chỉ thẳng vào một điểm trên biểu đồ và hỏi ngay. Hãy luyện phản xạ trả lời gọn, chuẩn xác!',
        en: 'Executives love pointing at a random dip or spike and asking "Why?" Train your 5-second data reflex!',
      },
      vocab: [
        { en: 'level off', ipa: '/ˈlev.əl ɔːf/', vi: 'ổn định lại, không tăng giảm nữa', example: 'Costs finally leveled off in the fourth quarter.', exampleVi: 'Chi phí cuối cùng cũng ổn định lại trong quý bốn.' },
      ],
      patterns: [
        {
          en: 'That [dip/spike] was [driven by] [factor], whereas the overall [trajectory] remains [steady].',
          vi: '[Đợt giảm/tăng] đó là [do] [yếu tố], trong khi [đà chung] vẫn [ổn định].',
        },
      ],
      pronunciation: [
        {
          sound: 'surge · plateau · fluctuate',
          ipa: '/sɝːdʒ · plæˈtoʊ · ˈflʌk.tʃu.eɪt/',
          tip: { vi: 'Nhớ nhấn âm 2 ở "plateau" và âm 1 ở "fluctuate".', en: 'Stress syllable 2 in "plateau" and syllable 1 in "fluctuate".' },
          example: 'surge · plateau · fluctuate',
        },
      ],
      audioLines: [
        'Why did May dip? It dipped marginally due to seasonal holidays, then rebounded in June!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill về biểu đồ và dự báo.', en: 'Complete all 5 chart & forecast Speed Drill prompts.' },
      ],
      voicePromptEn: 'That spike was a one-time outlier, whereas overall growth climbed steadily.',
      voicePromptVi: 'Đợt tăng đột biến đó chỉ là ngoại lệ một lần, trong khi tăng trưởng chung vẫn đi lên đều đặn.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai giải trình biểu đồ doanh thu với CFO Marcus!', en: 'Day 7: Role-play walking CFO Marcus through Q3 numbers!' },
      speedDrill: [
        {
          id: 'w189-sd1',
          questionEn: 'How do you describe a metric that rose fast, stopped growing, and then recovered?',
          questionVi: 'Bạn mô tả thế nào một chỉ số tăng nhanh, chững lại rồi hồi phục?',
          responseSeconds: 5,
          modelAnswerEn: 'After surging in Q1, growth plateaued for two months before rebounding in June.',
          hintVi: 'Dùng "surge", "plateau" và "rebound".',
        },
        {
          id: 'w189-sd2',
          questionEn: 'How do you explain that a sudden spike was not normal?',
          questionVi: 'Bạn giải thích thế nào rằng một đỉnh tăng đột ngột chỉ là ngoại lệ?',
          responseSeconds: 5,
          modelAnswerEn: 'That brief spike was a one-time outlier driven by a single wholesale order.',
          hintVi: 'Dùng "spike", "outlier" và "driven by".',
        },
        {
          id: 'w189-sd3',
          questionEn: 'How do you give a cautious forecast with a condition?',
          questionVi: 'Bạn đưa ra dự báo thận trọng kèm điều kiện thế nào?',
          responseSeconds: 5,
          modelAnswerEn: 'On a conservative estimate, we project fifteen percent growth, assuming churn stays low.',
          hintVi: 'Dùng "conservative estimate", "project" và "assuming".',
        },
        {
          id: 'w189-sd4',
          questionEn: 'How do you state what share a segment holds on a pie chart?',
          questionVi: 'Bạn nói tỷ trọng của một phân khúc trên biểu đồ tròn thế nào?',
          responseSeconds: 4,
          modelAnswerEn: 'Enterprise clients now account for sixty percent of our total revenue.',
          hintVi: 'Dùng "account for".',
        },
        {
          id: 'w189-sd5',
          questionEn: 'How do you say Segment A is growing faster than Segment B?',
          questionVi: 'Bạn nói Phân khúc A đang tăng nhanh vượt Phân khúc B thế nào?',
          responseSeconds: 4,
          modelAnswerEn: 'Partner sales outpaced paid ads this quarter and are narrowing the gap.',
          hintVi: 'Dùng "outpace" hoặc "narrow the gap".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'w189-roleplay',
      title: { vi: 'Nhập vai: Giải trình biểu đồ với CFO', en: 'Role-Play: Financial Chart Review with CFO' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng CFO Marcus', en: '8-turn data & forecast review with CFO Marcus' },
      goal: {
        vi: 'Trình bày xu hướng, giải thích điểm ngoại lệ, so sánh tỷ trọng và bảo vệ dự báo thận trọng trước CFO.',
        en: 'Explain trends, clarify outliers, compare revenue shares, and defend a conservative forecast with CFO Marcus.',
      },
      intro: {
        vi: 'CFO Marcus luôn soi rất kỹ từng đỉnh nhọn và giả định dự báo. Hãy trả lời rành mạch, dùng đúng thuật ngữ biểu đồ B2!',
        en: 'CFO Marcus scrutinizes every spike and forecast assumption. Stay sharp and back up your charts with precise B2 language.',
      },
      vocab: [
        { en: 'scrutinize', ipa: '/ˈskruː.tən.aɪz/', vi: 'soi xét, kiểm tra kỹ lưỡng', example: 'Finance teams scrutinize every assumption in a forecast.', exampleVi: 'Đội ngũ tài chính soi xét rất kỹ từng giả định trong bản dự báo.' },
      ],
      patterns: [
        {
          en: 'We [attribute] that [gain] [to] [onboarding], whereas [the Q2 dip] was [seasonal].',
          vi: 'Chúng tôi [quy] [mức tăng] đó [là nhờ] [quy trình đón tiếp], trong khi [đợt giảm quý 2] mang tính [mùa vụ].',
        },
      ],
      pronunciation: [
        {
          sound: 'conservative · trajectory · attribute',
          ipa: '/kənˈsɝː.və.t̬ɪv · trəˈdʒek.tɚ.i · əˈtrɪb.juːt/',
          tip: { vi: 'Đọc rõ các con số và phần trăm để tăng độ tin cậy.', en: 'Articulate percentages and numbers clearly.' },
          example: 'conservative · trajectory · attribute',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Let us look at slide four. Why did revenue plateau in spring and then spike in June?' },
        { speaker: 'B', text: 'Spring plateaued while we paused ads, and the June spike was driven by two annual renewals.' },
        { speaker: 'A', text: 'What is your conservative estimate for Q4?' },
        { speaker: 'B', text: 'We project twelve percent growth, assuming shipping costs remain flat.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai giải trình số liệu với CFO Marcus.', en: 'Complete the 8-turn chart review role-play with CFO Marcus.' },
      ],
      voicePromptEn: 'On a conservative estimate, we project twelve percent growth, with strong upside if renewals close early.',
      voicePromptVi: 'Theo ước tính thận trọng, chúng tôi dự phóng tăng trưởng mười hai phần trăm, kèm tiềm năng tăng thêm nếu các hợp đồng gia hạn sớm.',
      nextDayTeaser: { vi: 'Tuần 190: Thuyết phục đề xuất dự án mới (Pitching)!', en: 'Week 190: Pitching a New Initiative!' },
      rolePlay: {
        scenario: { vi: 'Giải trình biểu đồ tăng trưởng và dự báo quý tới cùng CFO Marcus.', en: 'Reviewing growth charts and next-quarter forecasts with CFO Marcus.' },
        partnerName: 'Marcus',
        learnerRole: 'Trưởng bộ phận Kinh doanh (Business Lead)',
        lines: [
          { speaker: 'partner', en: 'Thanks for sending the deck. On the line chart, why did revenue surge in Q1 and then plateau in April?', vi: 'Cảm ơn đã gửi bộ slide. Trên biểu đồ đường, tại sao doanh thu tăng vọt quý 1 rồi lại chững lại vào tháng Tư?' },
          { speaker: 'learner', en: 'Q1 surged due to our winter campaign, and April plateaued while we paused paid ads—though it rebounded strongly in June.', vi: 'Quý 1 tăng vọt nhờ chiến dịch mùa đông, còn tháng Tư chững lại khi ta tạm dừng quảng cáo trả phí—nhưng đã bật tăng mạnh lại vào tháng Sáu.', hint: { vi: 'Dùng "surged", "plateaued" và "rebounded".', en: 'Use "surged", "plateaued", and "rebounded".' } },
          { speaker: 'partner', en: 'I also noticed a sharp spike in week twenty. Is that a sustainable trend or an outlier?', vi: 'Tôi cũng thấy một đỉnh nhọn ở tuần 20. Đó là xu hướng bền vững hay chỉ là ngoại lệ?' },
          { speaker: 'learner', en: 'Good catch—that spike was a one-time outlier driven by a single bulk order, whereas our baseline growth climbed steadily.', vi: 'Anh tinh mắt quá—đỉnh đó chỉ là ngoại lệ một lần do một đơn hàng sỉ lớn, trong khi tăng trưởng cơ sở vẫn đi lên đều đặn.', hint: { vi: 'Dùng "outlier", "driven by" và "whereas".', en: 'Use "outlier", "driven by", and "whereas".' } },
          { speaker: 'partner', en: 'Got it. On the pie chart, which segment currently accounts for most of our revenue?', vi: 'Rõ rồi. Trên biểu đồ tròn, phân khúc nào hiện chiếm phần lớn doanh thu của ta?' },
          { speaker: 'learner', en: 'Subscriptions account for fifty-five percent, while partner sales outpaced paid ads and are narrowing the gap.', vi: 'Thuê bao chiếm 55%, trong khi kênh đối tác tăng nhanh hơn quảng cáo trả phí và đang thu hẹp khoảng cách.', hint: { vi: 'Dùng "account for", "outpaced" và "narrowing the gap".', en: 'Use "account for", "outpaced", and "narrowing the gap".' } },
          { speaker: 'partner', en: 'What is a realistic forecast for next quarter if we keep budgets flat?', vi: 'Vậy dự báo thực tế cho quý tới là bao nhiêu nếu ta giữ nguyên ngân sách?' },
          { speaker: 'learner', en: 'On a conservative estimate, we project twelve percent growth, assuming renewal rates stay above ninety percent—with real upside if two enterprise deals close.', vi: 'Theo ước tính thận trọng, chúng tôi dự phóng tăng trưởng 12%, với giả định tỷ lệ gia hạn trên 90%—và còn tiềm năng tăng thêm nếu hai hợp đồng lớn chốt sớm.', hint: { vi: 'Dùng "conservative estimate", "project", "assuming" và "upside".', en: 'Use "conservative estimate", "project", "assuming", and "upside".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w189-c1', label: { vi: 'Mô tả chính xác biến động & điểm ngoại lệ', en: 'Accurate trend & outlier explanation' }, description: { vi: 'Dùng chuẩn "surge", "plateau", "rebound", "outlier", "driven by".', en: 'Used precise trend verbs and separated outliers from baseline.' }, maxPoints: 5 },
        { id: 'w189-c2', label: { vi: 'So sánh tỷ trọng & dự báo có điều kiện', en: 'Proportion breakdown & calibrated forecast' }, description: { vi: 'Dùng được "account for", "outpace", "conservative estimate", "assuming".', en: 'Compared segments clearly and stated forecast assumptions.' }, maxPoints: 5 },
        { id: 'w189-c3', label: { vi: 'Phát âm chuẩn thuật ngữ dữ liệu', en: 'Clear pronunciation of data terms' }, description: { vi: 'Nhấn đúng trọng âm "plateau", "trajectory", "attribute", "fluctuate".', en: 'Accurate stress and clear number delivery.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_190 = buildWeekLessons({
  weekNumber: 190,
  level: 'Level B1→B2',
  weekTitleVi: 'Thuyết phục đề xuất dự án mới',
  weekTitleEn: 'Pitching a New Initiative',
  days: [
    {
      dayNumber: 1,
      slug: 'w190-pain-point-and-value-prop',
      title: { vi: 'Chạm đúng nỗi đau & Nêu giá trị đề xuất', en: 'Framing the Pain Point & Value Proposition' },
      subtitle: { vi: 'pain point, value proposition, bottleneck, status quo, address', en: 'Make the case for change before pitching your solution' },
      goal: {
        vi: 'Trình bày thuyết phục lý do không thể giữ nguyên hiện trạng (status quo) và nêu bật giá trị cốt lõi của dự án mới.',
        en: 'Make a compelling case against the status quo and state a crisp value proposition.',
      },
      intro: {
        vi: 'Nhiều đề xuất hay bị từ chối chỉ vì người trình bày nhảy ngay vào tính năng mà chưa chứng minh cái giá của việc giữ nguyên hiện trạng. Tuần 190 giúp bạn pitch dự án như một nhà lãnh đạo.',
        en: 'Great ideas often get rejected because presenters jump straight into features without proving the cost of doing nothing. Learn to pitch initiatives with executive logic.',
      },
      vocab: [
        { en: 'status quo', ipa: '/ˌsteɪ.t̬əs ˈkwoʊ/', vi: 'hiện trạng hiện tại', example: 'Maintaining the status quo will cost us market share.', exampleVi: 'Duy trì hiện trạng hiện tại sẽ khiến chúng ta mất thị phần.' },
        { en: 'pain point', ipa: '/ˈpeɪn pɔɪnt/', vi: 'điểm nghẽn, nỗi đau của khách hàng/đội ngũ', example: 'Our biggest pain point is manual invoice reconciliation.', exampleVi: 'Nỗi đau lớn nhất của ta là đối soát hóa đơn thủ công.' },
        { en: 'value proposition', ipa: '/ˈvæl.juː ˌprɑː.pəˈzɪʃ.ən/', vi: 'giá trị cốt lõi mang lại', example: 'Keep your value proposition focused on time saved or revenue gained.', exampleVi: 'Hãy giữ giá trị cốt lõi tập trung vào thời gian tiết kiệm hoặc doanh thu tăng thêm.' },
        { en: 'bottleneck', ipa: '/ˈbɑː.t̬əl.nek/', vi: 'nút thắt cổ chai làm chậm quy trình', example: 'Approvals have become a bottleneck across three departments.', exampleVi: 'Khâu phê duyệt đã trở thành nút thắt cổ chai ở cả ba phòng ban.' },
        { en: 'viable', ipa: '/ˈvaɪ.ə.bəl/', vi: 'khả thi, có thể vận hành hiệu quả', example: 'Doing nothing is no longer a viable option.', exampleVi: 'Không làm gì cả không còn là lựa chọn khả thi nữa.' },
      ],
      patterns: [
        {
          en: 'Maintaining the [status quo] is no longer [viable] because [pain point].',
          vi: 'Việc duy trì [hiện trạng] không còn [khả thi] nữa vì [điểm nghẽn].',
          note: { vi: 'Cách mở bài pitch mạnh mẽ ở B2: chỉ rõ cái giá của việc đứng yên.', en: 'A high-impact B2 pitch opener showing the cost of inaction.' },
        },
        {
          en: 'Our [initiative] directly [addresses] this [bottleneck] by [mechanism].',
          vi: '[Sáng kiến] của chúng tôi [giải quyết] trực tiếp [nút thắt] này bằng cách [cơ chế].',
        },
      ],
      pronunciation: [
        {
          sound: 'viable /ˈvaɪ.ə.bəl/',
          ipa: '/ˈvaɪ.ə.bəl/',
          tip: { vi: 'Nhấn âm đầu VAI: VAI-ờ-bồl.', en: 'Stress VAI: VY-uh-buhl.' },
          example: 'viable · status quo · bottleneck',
        },
      ],
      audioLines: [
        'Right now, our sales team spends six hours a week copying data between two spreadsheets.',
        'That bottleneck is our number-one pain point, and maintaining the status quo is no longer viable as we scale.',
        'I am pitching a lightweight automation initiative that directly addresses this gap.',
        'The value proposition is simple: we recover three hundred hours per quarter without hiring extra staff.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mở đầu pitch và chú ý cách nhấn vào "status quo" và "value proposition".', en: 'Listen to the 4 pitch lines, noting the stress on key terms.' },
        { vi: 'Thu âm 2 câu nêu nỗi đau và giá trị đề xuất cho một cải tiến bạn muốn làm.', en: 'Record 2 sentences stating a pain point and value proposition.' },
      ],
      voicePromptEn: 'Maintaining the status quo is no longer viable. Our initiative addresses this bottleneck by saving three hundred hours a quarter.',
      voicePromptVi: 'Duy trì hiện trạng không còn khả thi nữa. Sáng kiến của chúng tôi giải quyết nút thắt này bằng cách tiết kiệm ba trăm giờ mỗi quý.',
      nextDayTeaser: { vi: 'Ngày 2: Trình bày ROI, Chi phí & Lợi ích kinh doanh!', en: 'Day 2: Making the business case with ROI and trade-offs!' },
    },
    {
      dayNumber: 2,
      slug: 'w190-roi-and-business-case',
      title: { vi: 'Chứng minh hiệu quả đầu tư (ROI) & Đánh đổi', en: 'Making the Business Case & ROI' },
      subtitle: { vi: 'return on investment, break even, upfront cost, trade-off, payoff', en: 'Justify budget and resources with clear numbers' },
      goal: {
        vi: 'Trình bày chi phí đầu tư, thời gian hoàn vốn và sự đánh đổi một cách thuyết phục trước người giữ ngân sách.',
        en: 'Present upfront costs, break-even timelines, and trade-offs persuasively to budget owners.',
      },
      intro: {
        vi: 'Người duyệt ngân sách luôn hỏi hai câu: "Tốn bao nhiêu?" và "Bao lâu thì hoàn vốn?". Học cách trình bày ROI rõ ràng giúp đề xuất của bạn vượt qua vòng thẩm định.',
        en: 'Budget owners always ask two things: "What does it cost?" and "When does it pay off?" Clear ROI framing gets initiatives approved.',
      },
      vocab: [
        { en: 'upfront cost', ipa: '/ˌʌpˈfrʌnt kɔːst/', vi: 'chi phí ban đầu', example: 'The upfront cost is modest compared to the annual savings.', exampleVi: 'Chi phí ban đầu khá khiêm tốn so với mức tiết kiệm hằng năm.' },
        { en: 'break even', ipa: '/breɪk ˈiː.vən/', vi: 'hòa vốn', example: 'At this pace, the project will break even in four months.', exampleVi: 'Với tốc độ này, dự án sẽ hòa vốn trong bốn tháng.' },
        { en: 'return on investment (ROI)', ipa: '/rɪˈtɝːn ɑːn ɪnˈvest.mənt/', vi: 'tỷ suất hoàn vốn / hiệu quả đầu tư', example: 'We expect a three-to-one return on investment within year one.', exampleVi: 'Chúng tôi kỳ vọng tỷ suất hoàn vốn 3:1 trong năm đầu tiên.' },
        { en: 'trade-off', ipa: '/ˈtreɪd.ɔːf/', vi: 'sự đánh đổi', example: 'Every option involves a trade-off between speed and customization.', exampleVi: 'Mỗi lựa chọn đều có sự đánh đổi giữa tốc độ và mức độ tùy chỉnh.' },
        { en: 'pay off', ipa: '/peɪ ɔːf/', vi: 'mang lại quả ngọt, xứng đáng công sức/tiền bạc', example: 'Investing in training now will pay off during peak season.', exampleVi: 'Đầu tư đào tạo ngay bây giờ sẽ mang lại hiệu quả vào mùa cao điểm.' },
      ],
      patterns: [
        {
          en: 'While the [upfront cost] is [$15,000], the project will [break even] within [five months].',
          vi: 'Dù [chi phí ban đầu] là [15.000 đô], dự án sẽ [hòa vốn] trong vòng [năm tháng].',
        },
        {
          en: 'The main [trade-off] is [two weeks of setup], yet the long-term [payoff] is [a 20% cost cut].',
          vi: '[Sự đánh đổi] chính là [hai tuần thiết lập], nhưng [hiệu quả] dài hạn là [giảm 20% chi phí].',
        },
      ],
      pronunciation: [
        {
          sound: 'trade-off /ˈtreɪd.ɔːf/',
          ipa: '/ˈtreɪd.ɔːf/',
          tip: { vi: 'Nhấn âm đầu TRADE: TRAYD-off.', en: 'Stress TRADE: TRAYD-awf.' },
          example: 'trade-off · break even · upfront',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Your proposal sounds promising, but what is the upfront cost?' },
        { speaker: 'B', text: 'The upfront cost is twelve thousand dollars for licensing and setup.' },
        { speaker: 'A', text: 'And how soon would we see a return on investment?' },
        { speaker: 'B', text: 'By automating manual reports, we save four thousand dollars a month, so we break even in three months.' },
        { speaker: 'A', text: 'Are there any hidden trade-offs?' },
        { speaker: 'B', text: 'The only trade-off is a two-day training window for staff, which will pay off immediately next quarter.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại về ROI và hoàn thành bài quiz.', en: 'Listen to the ROI exchange and complete the quiz.' },
        { vi: 'Luyện nói câu trình bày chi phí ban đầu và thời gian hòa vốn.', en: 'Practice stating an upfront cost and break-even timeline.' },
      ],
      voicePromptEn: 'While the upfront cost is twelve thousand dollars, we break even in three months with a clear payoff next quarter.',
      voicePromptVi: 'Dù chi phí ban đầu là mười hai nghìn đô la, chúng ta hòa vốn trong ba tháng và thu hiệu quả rõ rệt vào quý tới.',
      nextDayTeaser: { vi: 'Ngày 3: Đề xuất thử nghiệm (Pilot) & Giảm thiểu rủi ro!', en: 'Day 3: Proposing a low-risk pilot & mitigating objections!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w190d2-q1',
            question: { vi: 'Dự án mất bao lâu để hòa vốn?', en: 'How long will it take to break even?' },
            options: ['Three months', 'Twelve months', 'Two weeks'],
            correctIndex: 0,
            explanation: { vi: 'Tiết kiệm 4.000 đô/tháng trên chi phí 12.000 đô nên hòa vốn sau 3 tháng.', en: 'Saving $4,000/month on a $12,000 cost breaks even in three months.' },
          },
          {
            id: 'w190d2-q2',
            question: { vi: 'Sự đánh đổi (trade-off) duy nhất được nêu là gì?', en: 'What is the only trade-off mentioned?' },
            options: ['Cutting team bonuses', 'A two-day training window for staff', 'Delaying product launch'],
            correctIndex: 1,
            explanation: { vi: 'Nhân viên cần dành hai ngày để đào tạo sử dụng.', en: 'A two-day training window for staff.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'w190-low-risk-pilot-and-mitigation',
      title: { vi: 'Đề xuất thử nghiệm nhỏ & Giảm rủi ro', en: 'Pitching a Low-Risk Pilot & Mitigation' },
      subtitle: { vi: 'pilot program, mitigate, roll out, safeguard, measurable', en: 'Make it easy for decision-makers to say yes' },
      goal: {
        vi: 'Biến một đề xuất lớn thành chương trình thử nghiệm (pilot) ít rủi ro với tiêu chí đo lường rõ ràng.',
        en: 'De-risk a big pitch by proposing a measurable, time-boxed pilot program.',
      },
      intro: {
        vi: 'Lãnh đạo ngại nhất là cam kết ngân sách lớn mà chưa có bằng chứng. Đề xuất một bản "pilot" 30 ngày với chỉ số đo lường rõ ràng khiến câu trả lời "Đồng ý" trở nên dễ dàng hơn nhiều.',
        en: 'Executives hesitate to sign off on huge, irreversible bets. Proposing a 30-day pilot with clear safeguards makes saying "yes" much easier.',
      },
      vocab: [
        { en: 'pilot program', ipa: '/ˈpaɪ.lət ˈproʊ.ɡræm/', vi: 'chương trình thử nghiệm quy mô nhỏ', example: 'Instead of a full launch, let us run a thirty-day pilot program.', exampleVi: 'Thay vì triển khai toàn bộ, hãy chạy thử nghiệm 30 ngày.' },
        { en: 'mitigate', ipa: '/ˈmɪt̬.ə.ɡeɪt/', vi: 'giảm thiểu (rủi ro, tác động xấu)', example: 'We can mitigate adoption risk by pairing each team with a mentor.', exampleVi: 'Ta có thể giảm thiểu rủi ro tiếp nhận bằng cách ghép mỗi nhóm với một người hướng dẫn.' },
        { en: 'roll out', ipa: '/roʊl aʊt/', vi: 'triển khai rộng rãi, tung ra', example: 'If the pilot hits its targets, we roll out company-wide in Q3.', exampleVi: 'Nếu thử nghiệm đạt mục tiêu, ta sẽ triển khai toàn công ty vào quý 3.' },
        { en: 'safeguard', ipa: '/ˈseɪf.ɡɑːrd/', vi: 'biện pháp bảo vệ, chốt chặn an toàn', example: 'Weekly check-ins act as a safeguard against budget creep.', exampleVi: 'Họp rà soát hằng tuần đóng vai trò chốt chặn tránh vượt ngân sách.' },
        { en: 'measurable', ipa: '/ˈmeʒ.ɚ.ə.bəl/', vi: 'đo lường được cụ thể', example: 'Set two measurable success criteria before day one.', exampleVi: 'Hãy đặt hai tiêu chí thành công đo lường được trước ngày đầu tiên.' },
      ],
      patterns: [
        {
          en: 'To [mitigate risk], we propose a [four-week pilot] with [two measurable targets] before we [roll out] broadly.',
          vi: 'Để [giảm thiểu rủi ro], chúng tôi đề xuất [thử nghiệm bốn tuần] với [hai mục tiêu đo lường được] trước khi [triển khai] rộng.',
        },
      ],
      pronunciation: [
        {
          sound: 'mitigate /ˈmɪt̬.ə.ɡeɪt/',
          ipa: '/ˈmɪt̬.ə.ɡeɪt/',
          tip: { vi: 'Nhấn âm đầu MIT: MIT-ờ-gayt.', en: 'Stress MIT: MIT-uh-gayt.' },
          example: 'mitigate · measurable · safeguard',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Rolling this out to all five hundred employees at once feels risky.' },
        { speaker: 'B', text: 'I completely agree. To mitigate that risk, we propose a four-week pilot program with just one regional team.' },
        { speaker: 'A', text: 'How will we know if the pilot actually works?' },
        { speaker: 'B', text: 'We have set two measurable targets: cutting error rates by twenty percent and saving three hours per person weekly.' },
        { speaker: 'A', text: 'And if it falls short?' },
        { speaker: 'B', text: 'We have a built-in safeguard: we pause at week four with zero long-term lock-in.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm bài quiz 2 câu.', en: 'Listen and complete the 2-question quiz.' },
        { vi: 'Luyện nói câu đề xuất pilot có chỉ số đo lường.', en: 'Practice pitching a measurable pilot with a safeguard.' },
      ],
      voicePromptEn: 'To mitigate risk, we propose a four-week pilot with measurable targets before rolling out broadly.',
      voicePromptVi: 'Để giảm thiểu rủi ro, chúng tôi đề xuất thử nghiệm bốn tuần với các mục tiêu đo lường được trước khi triển khai rộng.',
      nextDayTeaser: { vi: 'Ngày 4: Kêu gọi hành động & Chốt bước tiếp theo (Call to Action)!', en: 'Day 4: Closing with a decisive Call to Action!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn phương án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w190d3-q1',
            question: { vi: 'Người B đề xuất chạy thử nghiệm trong bao lâu và với ai?', en: 'How long and with whom does Speaker B propose the pilot?' },
            options: ['Four weeks with one regional team', 'Six months with all 500 staff', 'One week with external vendors'],
            correctIndex: 0,
            explanation: { vi: 'Thử nghiệm 4 tuần chỉ với một nhóm khu vực.', en: 'A four-week pilot with just one regional team.' },
          },
          {
            id: 'w190d3-q2',
            question: { vi: 'Chốt chặn an toàn (safeguard) nếu thử nghiệm không đạt là gì?', en: 'What is the safeguard if the pilot falls short?' },
            options: ['Pausing at week four with zero lock-in', 'Doubling the budget', 'Extending for a year'],
            correctIndex: 0,
            explanation: { vi: 'Dừng lại ở tuần thứ tư mà không bị ràng buộc dài hạn.', en: 'Pausing at week four with zero long-term lock-in.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'w190-closing-with-call-to-action',
      title: { vi: 'Chốt đề xuất & Kêu gọi hành động cụ thể', en: 'Closing with a Clear Call to Action' },
      subtitle: { vi: 'sign-off, greenlight, next steps, owner, timeline', en: 'Never end a pitch with "Any questions?" alone' },
      goal: {
        vi: 'Kết thúc bài pitch bằng lời kêu gọi hành động (CTA) rõ ràng: xin phê duyệt gì, ai phụ trách và mốc thời gian nào.',
        en: 'Close a pitch with an actionable ask: exact approval needed, owner, and deadline.',
      },
      intro: {
        vi: 'Rất nhiều bài thuyết phục kết thúc bằng một câu cụt lủn "That is all, thank you" rồi mọi việc trôi vào quên lãng. Ở cấp độ B2, bạn luôn kết thúc bằng một "Ask" (yêu cầu phê duyệt) cụ thể.',
        en: 'Too many pitches fizzle out with "That’s all, thanks." At B2, always close with a concrete ask—what decision you need today and what happens Monday morning.',
      },
      vocab: [
        { en: 'greenlight', ipa: '/ˈɡriːn.laɪt/', vi: 'bật đèn xanh, phê duyệt triển khai', example: 'We are asking for a greenlight on the $5,000 pilot budget today.', exampleVi: 'Hôm nay chúng tôi xin phê duyệt ngân sách thử nghiệm 5.000 đô.' },
        { en: 'sign-off', ipa: '/ˈsaɪn.ɔːf/', vi: 'sự ký duyệt chính thức', example: 'Once we get finance sign-off, kickoff starts Monday.', exampleVi: 'Ngay khi có ký duyệt từ tài chính, dự án sẽ khởi động thứ Hai.' },
        { en: 'ownership', ipa: '/ˈoʊ.nɚ.ʃɪp/', vi: 'trách nhiệm phụ trách chính', example: 'I will take full ownership of the weekly progress updates.', exampleVi: 'Tôi sẽ chịu trách nhiệm chính cho các bản cập nhật tiến độ hằng tuần.' },
        { en: 'kick off', ipa: '/kɪk ɔːf/', vi: 'khởi động, bắt đầu', example: 'We can kick off the pilot as early as next Tuesday.', exampleVi: 'Chúng ta có thể khởi động thử nghiệm sớm nhất vào thứ Ba tới.' },
        { en: 'momentum', ipa: '/moʊˈmen.təm/', vi: 'đà tiến triển, xung lực', example: 'Locking in a follow-up date today keeps our momentum alive.', exampleVi: 'Chốt ngày họp tiếp theo ngay hôm nay giúp giữ vững đà tiến triển.' },
      ],
      patterns: [
        {
          en: 'To move forward, we are asking for [your greenlight on X] by [Friday] so we can [kick off] on [Monday].',
          vi: 'Để tiến bước tiếp theo, chúng tôi xin [anh chị bật đèn xanh cho X] trước [thứ Sáu] để kịp [khởi động] vào [thứ Hai].',
        },
      ],
      pronunciation: [
        {
          sound: 'momentum /moʊˈmen.təm/',
          ipa: '/moʊˈmen.təm/',
          tip: { vi: 'Nhấn âm 2 MEN: mou-MEN-tờm.', en: 'Stress MEN: moh-MEN-tuhm.' },
          example: 'momentum · greenlight · ownership',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'So, to keep our momentum, what exact decision do you need from us today?' },
        { speaker: 'B', text: 'We are asking for a greenlight on the five-thousand-dollar pilot budget by Friday.' },
        { speaker: 'A', text: 'And if we approve it, who takes ownership of the rollout?' },
        { speaker: 'B', text: 'I will take full ownership, and we will kick off with the regional team on Monday morning.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại chốt CTA và trả lời quiz.', en: 'Listen to the CTA exchange and complete the quiz.' },
        { vi: 'Luyện nói câu xin phê duyệt cụ thể có mốc thời gian.', en: 'Practice delivering a specific approval request with a deadline.' },
      ],
      voicePromptEn: 'We are asking for a greenlight on the pilot budget by Friday so we can kick off on Monday.',
      voicePromptVi: 'Chúng tôi xin phê duyệt ngân sách thử nghiệm trước thứ Sáu để kịp khởi động vào thứ Hai.',
      nextDayTeaser: { vi: 'Ngày 5: Ghép trọn bài pitch 90 giây từ Nỗi đau đến Kêu gọi hành động!', en: 'Day 5: Full 90-second initiative pitch from pain point to CTA!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w190d4-q1',
            question: { vi: 'Người B đang xin phê duyệt điều gì trước thứ Sáu?', en: 'What is Speaker B asking to greenlight by Friday?' },
            options: ['A $5,000 pilot budget', 'A full company rebrand', 'New office space'],
            correctIndex: 0,
            explanation: { vi: 'Ngân sách thử nghiệm 5.000 đô la.', en: 'The five-thousand-dollar pilot budget.' },
          },
          {
            id: 'w190d4-q2',
            question: { vi: 'Ai sẽ phụ trách chính việc triển khai?', en: 'Who will take ownership of the rollout?' },
            options: ['Speaker A', 'Speaker B', 'An external consultant'],
            correctIndex: 1,
            explanation: { vi: 'Người B nhận trách nhiệm chính ("I will take full ownership").', en: 'Speaker B takes full ownership.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'w190-pitch-monologue-review',
      title: { vi: 'Tổng hợp: Bài Pitch dự án 90 giây', en: 'Review: 90-Second Initiative Pitch' },
      subtitle: { vi: 'Nỗi đau → Giá trị → ROI → Pilot → Kêu gọi hành động', en: 'Pain point → Value prop → ROI → Pilot → CTA' },
      goal: {
        vi: 'Trình bày trọn vẹn một bài pitch 60–90 giây có logic kinh doanh chặt chẽ chuẩn B2.',
        en: 'Deliver a persuasive 60–90 second initiative pitch with complete business logic.',
      },
      intro: {
        vi: 'Hôm nay bạn ráp 5 bước của một bài pitch chuẩn điều hành: Vì sao phải thay đổi → Đề xuất gì → Hoàn vốn ra sao → Thử nghiệm ít rủi ro → Cần duyệt gì hôm nay.',
        en: 'Combine all five pillars of an executive pitch today: Status quo cost → Value proposition → ROI → Low-risk pilot → Concrete ask.',
      },
      vocab: [
        { en: 'persuasive', ipa: '/pɚˈsweɪ.sɪv/', vi: 'có sức thuyết phục cao', example: 'Pairing ROI with a low-risk pilot makes any pitch more persuasive.', exampleVi: 'Kết hợp ROI với thử nghiệm ít rủi ro khiến mọi bài pitch thuyết phục hơn.' },
      ],
      patterns: [
        {
          en: 'Maintaining the [status quo] costs [X]. Our [initiative] [breaks even] in [Y]. To [mitigate risk], we ask for [a greenlight on a pilot].',
          vi: 'Giữ [hiện trạng] tốn [X]. [Sáng kiến] của ta [hòa vốn] trong [Y]. Để [giảm rủi ro], xin [bật đèn xanh cho thử nghiệm].',
        },
      ],
      pronunciation: [
        {
          sound: 'persuasive /pɚˈsweɪ.sɪv/',
          ipa: '/pɚˈsweɪ.sɪv/',
          tip: { vi: 'Nhấn âm 2 SWAY: pờ-SWAY-siv.', en: 'Stress SWAY: per-SWAY-siv.' },
          example: 'persuasive · viable · mitigate',
        },
      ],
      audioLines: [
        'Right now, manual invoice checks cost our finance team ten hours every week—maintaining the status quo is no longer viable.',
        'I am pitching an automated matching tool whose value proposition is simple: cut errors in half and free up forty hours a month.',
        'While the upfront cost is six thousand dollars, the savings mean we break even in under four months.',
        'To mitigate adoption risk, we propose a four-week pilot with two measurable targets and zero long-term lock-in.',
        'I will take full ownership of the rollout and report back weekly.',
        'To move forward, we are asking for your greenlight on the pilot by Friday so we can kick off Monday.',
      ],
      missionSteps: [
        { vi: 'Nghe bài pitch mẫu 2 lần, chú ý mạch logic 5 bước.', en: 'Listen to the model pitch twice, noting the 5-step logic.' },
        { vi: 'Tự trình bày bài pitch 60–90 giây không nhìn văn bản.', en: 'Deliver your own 60–90 second pitch unscripted.' },
      ],
      voicePromptEn: 'To mitigate risk, we propose a four-week pilot and ask for your greenlight by Friday so we can kick off Monday.',
      voicePromptVi: 'Để giảm thiểu rủi ro, chúng tôi đề xuất thử nghiệm bốn tuần và xin phê duyệt trước thứ Sáu để kịp khởi động thứ Hai.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ bảo vệ đề xuất dự án!', en: 'Day 6: Speed Drill on pitching & handling budget pushback!' },
    },
    {
      dayNumber: 6,
      slug: 'w190-speed-drill',
      title: { vi: 'Phản xạ nhanh: Thuyết phục đề xuất dự án', en: 'Speed Drill: Pitching Initiatives' },
      subtitle: { vi: 'Trả lời câu hỏi hóc búa về ROI và rủi ro trong 5 giây', en: 'Handle ROI and risk questions within 5 seconds' },
      goal: {
        vi: 'Phản xạ nhanh khi sếp hỏi về hiện trạng, chi phí, rủi ro thử nghiệm và bước tiếp theo.',
        en: 'Respond sharply to executive pushback on status quo, ROI, pilot risk, and next steps.',
      },
      intro: {
        vi: 'Khi pitch dự án, câu hỏi khó luôn bay tới tấp. Hãy luyện phản xạ trả lời điềm tĩnh và có số liệu!',
        en: 'Expect tough questions during any pitch. Train your 5-second executive pitch reflexes!',
      },
      vocab: [
        { en: 'cost of inaction', ipa: '/kɔːst əv ɪnˈæk.ʃən/', vi: 'cái giá phải trả nếu không hành động', example: 'Sometimes the cost of inaction is higher than the project budget.', exampleVi: 'Đôi khi cái giá của việc đứng yên còn cao hơn ngân sách dự án.' },
      ],
      patterns: [
        {
          en: 'The [cost of inaction] is [X], whereas our [pilot] [breaks even] in [Y].',
          vi: '[Cái giá của việc đứng yên] là [X], trong khi [thử nghiệm] của ta [hòa vốn] trong [Y].',
        },
      ],
      pronunciation: [
        {
          sound: 'viable · mitigate · greenlight',
          ipa: '/ˈvaɪ.ə.bəl · ˈmɪt̬.ə.ɡeɪt · ˈɡriːn.laɪt/',
          tip: { vi: 'Giữ âm đầu rõ ràng ở cả 3 từ khóa.', en: 'Stress the first syllable cleanly on all three words.' },
          example: 'viable · mitigate · greenlight',
        },
      ],
      audioLines: [
        'Why change now? Because maintaining the status quo is costing us ten hours every single week!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 tình huống Speed Drill đúng giờ.', en: 'Complete all 5 pitch Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'The cost of inaction is higher than the upfront cost, and we break even in three months.',
      voicePromptVi: 'Cái giá của việc không hành động còn cao hơn chi phí ban đầu, và chúng ta sẽ hòa vốn trong ba tháng.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai pitch dự án mới với Phó chủ tịch Claire!', en: 'Day 7: Role-play pitching a new initiative to VP Claire!' },
      speedDrill: [
        {
          id: 'w190-sd1',
          questionEn: 'Why can’t we just keep our current process for another year?',
          questionVi: 'Sao ta không giữ nguyên quy trình hiện tại thêm một năm nữa?',
          responseSeconds: 5,
          modelAnswerEn: 'Because maintaining the status quo is no longer viable—that bottleneck costs us ten hours a week.',
          hintVi: 'Dùng "status quo", "viable" và "bottleneck".',
        },
        {
          id: 'w190-sd2',
          questionEn: 'What is the value proposition of your proposal in one sentence?',
          questionVi: 'Giá trị cốt lõi của đề xuất này gói gọn trong một câu là gì?',
          responseSeconds: 5,
          modelAnswerEn: 'Our value proposition is simple: cut manual errors in half while saving forty hours a month.',
          hintVi: 'Dùng "value proposition".',
        },
        {
          id: 'w190-sd3',
          questionEn: 'How do you justify the $12,000 upfront cost?',
          questionVi: 'Bạn giải trình chi phí ban đầu 12.000 đô thế nào?',
          responseSeconds: 5,
          modelAnswerEn: 'We save four thousand dollars a month, so the project breaks even in just three months.',
          hintVi: 'Dùng "break even".',
        },
        {
          id: 'w190-sd4',
          questionEn: 'Isn’t rolling this out company-wide too risky?',
          questionVi: 'Triển khai toàn công ty ngay có quá rủi ro không?',
          responseSeconds: 5,
          modelAnswerEn: 'To mitigate risk, we propose a four-week pilot with one team and clear measurable targets.',
          hintVi: 'Dùng "mitigate risk" và "pilot".',
        },
        {
          id: 'w190-sd5',
          questionEn: 'What exact decision do you need from me today?',
          questionVi: 'Hôm nay bạn cần tôi chốt quyết định cụ thể gì?',
          responseSeconds: 5,
          modelAnswerEn: 'We are asking for your greenlight on the pilot budget by Friday so we can kick off Monday.',
          hintVi: 'Dùng "greenlight" và "kick off".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'w190-roleplay',
      title: { vi: 'Nhập vai: Pitch dự án trước Phó chủ tịch', en: 'Role-Play: Pitching to the VP' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng Phó chủ tịch Claire', en: '8-turn initiative pitch with VP Claire' },
      goal: {
        vi: 'Thuyết phục Phó chủ tịch phê duyệt chương trình thử nghiệm bằng lập luận nỗi đau, ROI và kiểm soát rủi ro.',
        en: 'Win approval for a pilot initiative by presenting pain points, ROI, risk mitigation, and a clear CTA.',
      },
      intro: {
        vi: 'Phó chủ tịch Claire rất thực tế và luôn cân nhắc kỹ ngân sách. Hãy trình bày ngắn gọn, tự tin và đề xuất một pilot an toàn để nhận cái gật đầu!',
        en: 'VP Claire is pragmatic and protective of budget. Pitch with sharp ROI logic and a low-risk pilot to earn her greenlight.',
      },
      vocab: [
        { en: 'buy-in', ipa: '/ˈbaɪ.ɪn/', vi: 'sự đồng thuận, ủng hộ từ các bên', example: 'Getting early buy-in from finance made the pitch much smoother.', exampleVi: 'Có được sự ủng hộ sớm từ tài chính giúp buổi pitch trôi chảy hơn nhiều.' },
      ],
      patterns: [
        {
          en: 'To [address] that [pain point], we propose a [pilot] that [breaks even] in [four months].',
          vi: 'Để [giải quyết] [nỗi đau] đó, chúng tôi đề xuất [thử nghiệm] giúp [hòa vốn] trong [bốn tháng].',
        },
      ],
      pronunciation: [
        {
          sound: 'buy-in · initiative · viable',
          ipa: '/ˈbaɪ.ɪn · ɪˈnɪʃ.ə.t̬ɪv · ˈvaɪ.ə.bəl/',
          tip: { vi: 'Nhấn âm 2 NISH trong "initiative": i-NISH-ờ-tiv.', en: 'Stress NISH in "initiative".' },
          example: 'buy-in · initiative · viable',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'You have five minutes to pitch your automation idea. Why do we need this now?' },
        { speaker: 'B', text: 'Maintaining the status quo costs us ten hours a week in manual checks, which is no longer viable.' },
        { speaker: 'A', text: 'What does it cost, and when does it pay off?' },
        { speaker: 'B', text: 'The upfront cost is six thousand dollars, and we break even in under four months.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai pitch dự án với Phó chủ tịch Claire.', en: 'Complete the 8-turn pitch role-play with VP Claire.' },
      ],
      voicePromptEn: 'We are asking for a greenlight on the four-week pilot by Friday, and I will take full ownership of the rollout.',
      voicePromptVi: 'Chúng tôi xin phê duyệt thử nghiệm bốn tuần trước thứ Sáu, và tôi sẽ chịu trách nhiệm chính cho quá trình triển khai.',
      nextDayTeaser: { vi: 'Tuần 191: Viết tóm tắt điều hành súc tích (Executive Summaries)!', en: 'Week 191: Writing Executive Summaries!' },
      rolePlay: {
        scenario: { vi: 'Thuyết phục Phó chủ tịch Claire phê duyệt dự án thử nghiệm tự động hóa.', en: 'Pitching an automation pilot initiative to VP Claire.' },
        partnerName: 'Claire',
        learnerRole: 'Người đề xuất dự án (Initiative Lead)',
        lines: [
          { speaker: 'partner', en: 'Come in. You mentioned wanting to pitch a new workflow initiative—why is this urgent right now?', vi: 'Mời vào. Bạn có nhắc muốn đề xuất một sáng kiến quy trình mới—tại sao việc này cấp bách lúc này?' },
          { speaker: 'learner', en: 'Thanks, Claire. Manual invoice checks have become a major bottleneck, so maintaining the status quo is no longer viable.', vi: 'Cảm ơn chị Claire. Kiểm tra hóa đơn thủ công đang là nút thắt lớn, nên việc duy trì hiện trạng không còn khả thi nữa.', hint: { vi: 'Dùng "bottleneck", "status quo" và "viable".', en: 'Use "bottleneck", "status quo", and "viable".' } },
          { speaker: 'partner', en: 'Okay, I see the pain point. What is the value proposition of your proposed tool?', vi: 'Được, tôi hiểu nỗi đau đó. Vậy giá trị cốt lõi của công cụ bạn đề xuất là gì?' },
          { speaker: 'learner', en: 'The value proposition is simple: it directly addresses errors, cuts checking time in half, and frees forty hours a month.', vi: 'Giá trị cốt lõi rất đơn giản: giải quyết trực tiếp sai sót, giảm một nửa thời gian kiểm tra và giải phóng 40 giờ mỗi tháng.', hint: { vi: 'Dùng "value proposition" và "directly addresses".', en: 'Use "value proposition" and "directly addresses".' } },
          { speaker: 'partner', en: 'Sounds good on paper, but budgets are tight. What is the upfront cost and ROI?', vi: 'Nghe trên giấy thì ổn, nhưng ngân sách đang siết. Chi phí ban đầu và ROI thế nào?' },
          { speaker: 'learner', en: 'The upfront cost is six thousand dollars, and with monthly savings, we break even in four months—the only trade-off is two days of training.', vi: 'Chi phí ban đầu là 6.000 đô, và với mức tiết kiệm hằng tháng, ta hòa vốn trong 4 tháng—đánh đổi duy nhất là hai ngày đào tạo.', hint: { vi: 'Dùng "upfront cost", "break even" và "trade-off".', en: 'Use "upfront cost", "break even", and "trade-off".' } },
          { speaker: 'partner', en: 'Still, a company-wide rollout feels risky. How would you protect us if adoption is slow?', vi: 'Dù vậy, triển khai toàn công ty vẫn hơi rủi ro. Bạn bảo vệ thế nào nếu nhân viên chậm tiếp nhận?' },
          { speaker: 'learner', en: 'To mitigate risk, we propose a four-week pilot with one team and measurable targets. If you greenlight it by Friday, I will take full ownership and kick off Monday.', vi: 'Để giảm rủi ro, tụi em đề xuất thử nghiệm 4 tuần với một nhóm kèm mục tiêu đo lường được. Nếu chị bật đèn xanh trước thứ Sáu, em sẽ nhận trách nhiệm chính và khởi động thứ Hai.', hint: { vi: 'Dùng "mitigate risk", "pilot", "greenlight" và "ownership".', en: 'Use "mitigate risk", "pilot", "greenlight", and "ownership".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w190-c1', label: { vi: 'Chứng minh nỗi đau & Giá trị đề xuất rõ nét', en: 'Compelling pain point & value proposition' }, description: { vi: 'Dùng chuẩn "status quo", "viable", "bottleneck", "value proposition".', en: 'Framed the cost of inaction and clear value.' }, maxPoints: 5 },
        { id: 'w190-c2', label: { vi: 'ROI thuyết phục, thử nghiệm an toàn & CTA dứt khoát', en: 'Solid ROI, low-risk pilot & clear CTA' }, description: { vi: 'Nêu được "upfront cost", "break even", "mitigate", "greenlight".', en: 'Justified budget and closed with an actionable ask.' }, maxPoints: 5 },
        { id: 'w190-c3', label: { vi: 'Phong thái thuyết phục & phát âm chuẩn B2', en: 'Persuasive delivery & B2 pronunciation' }, description: { vi: 'Phát âm rõ "viable", "initiative", "mitigate", "trade-off".', en: 'Confident tone and accurate word stress.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_191 = buildWeekLessons({
  weekNumber: 191,
  level: 'Level B1→B2',
  weekTitleVi: 'Viết tóm tắt điều hành súc tích',
  weekTitleEn: 'Writing Executive Summaries',
  days: [
    {
      dayNumber: 1,
      slug: 'w191-bluf-executive-writing',
      title: { vi: 'Nguyên tắc BLUF: Đưa kết luận lên đầu văn bản', en: 'The BLUF Principle: Bottom Line Up Front' },
      subtitle: { vi: 'executive summary, concise, actionable, decision-ready, skim', en: 'Write summaries busy leaders can grasp in 30 seconds' },
      goal: {
        vi: 'Viết phần mở đầu bản tóm tắt điều hành theo cấu trúc BLUF: nêu kết luận, tác động và yêu cầu ngay đoạn đầu.',
        en: 'Draft the opening of an executive summary using BLUF: conclusion, impact, and ask first.',
      },
      intro: {
        vi: 'Báo cáo dài 20 trang thường chỉ được lãnh đạo đọc lướt (skim) đúng nửa trang đầu: phần Executive Summary. Tuần này giúp bạn biến những đoạn văn dài dòng thành bản tóm tắt súc tích, đọc xong quyết định được ngay.',
        en: 'Executives rarely read a 20-page report end-to-end—they skim the half-page Executive Summary. Learn to write crisp, decision-ready summaries.',
      },
      vocab: [
        { en: 'executive summary', ipa: '/ɪɡˈzek.jə.t̬ɪv ˈsʌm.ɚ.i/', vi: 'bản tóm tắt điều hành (đầu báo cáo)', example: 'Write the executive summary last so it reflects every final number.', exampleVi: 'Hãy viết bản tóm tắt điều hành sau cùng để phản ánh đúng mọi con số chốt.' },
        { en: 'concise', ipa: '/kənˈsaɪs/', vi: 'súc tích, ngắn gọn mà đủ ý', example: 'Keep each bullet concise—ideally under two lines.', exampleVi: 'Hãy giữ mỗi gạch đầu dòng súc tích—lý tưởng là dưới hai dòng.' },
        { en: 'actionable', ipa: '/ˈæk.ʃən.ə.bəl/', vi: 'có thể hành động ngay được', example: 'Replace vague observations with actionable recommendations.', exampleVi: 'Hãy thay nhận xét mơ hồ bằng khuyến nghị hành động được ngay.' },
        { en: 'skim', ipa: '/skɪm/', vi: 'đọc lướt nhanh lấy ý chính', example: 'Bold subheadings help busy directors skim the memo in thirty seconds.', exampleVi: 'Tiêu đề phụ in đậm giúp giám đốc bận rộn đọc lướt bản ghi nhớ trong 30 giây.' },
        { en: 'distill', ipa: '/dɪˈstɪl/', vi: 'chắt lọc tinh túy', example: 'Your job is to distill ten pages of research into three core insights.', exampleVi: 'Nhiệm vụ của bạn là chắt lọc mười trang nghiên cứu thành ba nhận định cốt lõi.' },
      ],
      patterns: [
        {
          en: 'This summary [distills] [our Q3 audit] into [three actionable findings] for [immediate sign-off].',
          vi: 'Bản tóm tắt này [chắt lọc] [đợt kiểm toán quý 3] thành [ba phát hiện hành động được ngay] để [phê duyệt tức thì].',
          note: { vi: 'Câu mở đầu bản tóm tắt điều hành chuẩn B2: nêu phạm vi + giá trị + mục đích.', en: 'A crisp B2 summary opener stating source, takeaway count, and purpose.' },
        },
        {
          en: 'Bottom line: [moving to regional hubs] cuts [delivery time by 30%] while saving [$40K annually].',
          vi: 'Kết luận cốt lõi: [chuyển sang kho khu vực] giảm [30% thời gian giao] và tiết kiệm [40.000 đô mỗi năm].',
        },
      ],
      pronunciation: [
        {
          sound: 'concise /kənˈsaɪs/',
          ipa: '/kənˈsaɪs/',
          tip: { vi: 'Nhấn âm 2 SAIS: kờn-SAIS.', en: 'Stress SAIS: kuhn-SYSE.' },
          example: 'concise · distill · actionable',
        },
      ],
      audioLines: [
        'When writing an executive summary, remember that senior leaders skim before they read.',
        'Start with the bottom line: state your recommendation and its measurable impact in the very first sentence.',
        'Your goal is to distill complex analysis into concise, actionable points.',
        'Avoid burying the main decision on page three—put it right at the top.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 nguyên tắc BLUF và đọc lại câu mẫu to, rõ.', en: 'Listen to the 4 BLUF principles and read the prompt aloud.' },
        { vi: 'Thử rút gọn một đoạn báo cáo dài thành 1 câu "Bottom line" súc tích.', en: 'Practice distilling a long update into a single "Bottom line" sentence.' },
      ],
      voicePromptEn: 'This summary distills our Q3 audit into three actionable findings, led by a thirty-percent cost reduction.',
      voicePromptVi: 'Bản tóm tắt này chắt lọc đợt rà soát quý 3 thành ba phát hiện hành động được ngay, nổi bật là mức giảm chi phí ba mươi phần trăm.',
      nextDayTeaser: { vi: 'Ngày 2: Cấu trúc 4 phần của một Executive Summary chuẩn!', en: 'Day 2: The 4-part anatomy of a crisp Executive Summary!' },
    },
    {
      dayNumber: 2,
      slug: 'w191-four-part-summary-structure',
      title: { vi: 'Cấu trúc 4 phần: Bối cảnh – Phát hiện – Khuyến nghị – Bước tiếp', en: '4-Part Structure: Context, Findings, Ask, Next' },
      subtitle: { vi: 'findings, recommendation, implication, resource, timeline', en: 'Organize executive memos for effortless scanning' },
      goal: {
        vi: 'Sắp xếp một bản tóm tắt điều hành theo 4 khối chuẩn mực và dùng tiêu đề ngắn gọn giúp người đọc nắm ý ngay.',
        en: 'Structure an executive summary into Context, Key Findings, Recommendation, and Next Steps.',
      },
      intro: {
        vi: 'Một bản tóm tắt điều hành không phải là bài văn kể chuyện—nó là bản đồ ra quyết định gồm 4 ô rõ ràng.',
        en: 'An executive summary is not a narrative essay—it is a four-box decision map: Context, Findings, Recommendation, and Next Steps.',
      },
      vocab: [
        { en: 'implication', ipa: '/ˌɪm.pləˈkeɪ.ʃən/', vi: 'hệ quả, tác động kéo theo', example: 'Spell out the financial implication of delaying the upgrade.', exampleVi: 'Hãy nêu rõ hệ quả tài chính của việc trì hoãn nâng cấp.' },
        { en: 'finding', ipa: '/ˈfaɪn.dɪŋ/', vi: 'phát hiện, kết quả rút ra (từ dữ liệu)', example: 'Our key finding is that mobile users convert twice as fast.', exampleVi: 'Phát hiện chính của chúng tôi là người dùng di động chuyển đổi nhanh gấp đôi.' },
        { en: 'recommendation', ipa: '/ˌrek.ə.menˈdeɪ.ʃən/', vi: 'khuyến nghị giải pháp', example: 'Pair every finding with a clear recommendation.', exampleVi: 'Hãy ghép mỗi phát hiện với một khuyến nghị rõ ràng.' },
        { en: 'allocate', ipa: '/ˈæl.ə.keɪt/', vi: 'phân bổ (ngân sách, nhân lực)', example: 'We recommend allocating ten percent of the budget to retention.', exampleVi: 'Chúng tôi khuyến nghị phân bổ mười phần trăm ngân sách cho việc giữ chân khách.' },
        { en: 'bullet point', ipa: '/ˈbʊl.ɪt pɔɪnt/', vi: 'gạch đầu dòng', example: 'Three sharp bullet points beat one dense paragraph.', exampleVi: 'Ba gạch đầu dòng sắc nét ăn đứt một đoạn văn đặc chữ.' },
      ],
      patterns: [
        {
          en: 'Based on [three core findings], the [implication] is clear: we recommend [allocating resources to X].',
          vi: 'Dựa trên [ba phát hiện cốt lõi], [hệ quả] rất rõ ràng: chúng tôi khuyến nghị [phân bổ nguồn lực cho X].',
        },
      ],
      pronunciation: [
        {
          sound: 'implication /ˌɪm.pləˈkeɪ.ʃən/',
          ipa: '/ˌɪm.pləˈkeɪ.ʃən/',
          tip: { vi: 'Nhấn âm 3 KAY: im-plờ-KAY-shờn.', en: 'Stress KAY: im-pluh-KAY-shuhn.' },
          example: 'implication · allocate · recommendation',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I drafted a two-page summary for the board, but it still feels too dense.' },
        { speaker: 'B', text: 'Try splitting it into four short blocks: Context, Key Findings, Recommendation, and Next Steps.' },
        { speaker: 'A', text: 'Should I include the raw survey numbers in Key Findings?' },
        { speaker: 'B', text: 'Keep it to three bullet points showing the business implication, then recommend how to allocate the budget.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm bài quiz 2 câu.', en: 'Listen to the conversation and complete the 2-question quiz.' },
        { vi: 'Luyện nói to 4 đề mục chuẩn của một Executive Summary.', en: 'Practice stating the 4-part structure aloud.' },
      ],
      voicePromptEn: 'Based on our three key findings, the implication is clear: we recommend allocating ten percent more budget to retention.',
      voicePromptVi: 'Dựa trên ba phát hiện chính, hệ quả rất rõ: chúng tôi khuyến nghị phân bổ thêm mười phần trăm ngân sách cho giữ chân khách hàng.',
      nextDayTeaser: { vi: 'Ngày 3: Gọt câu chữ rườm rà thành văn phong điều hành sắc bén!', en: 'Day 3: Cutting wordiness for crisp executive prose!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w191d2-q1',
            question: { vi: 'Người B gợi ý chia bản tóm tắt thành mấy khối?', en: 'How many blocks does Speaker B suggest for the summary?' },
            options: ['Two long essays', 'Four short blocks', 'Ten tables'],
            correctIndex: 1,
            explanation: { vi: 'Bốn khối ngắn: Context, Key Findings, Recommendation, Next Steps.', en: 'Four short blocks: Context, Key Findings, Recommendation, and Next Steps.' },
          },
          {
            id: 'w191d2-q2',
            question: { vi: 'Phần Key Findings nên trình bày thế nào?', en: 'How should Key Findings be presented?' },
            options: ['Three bullet points showing the business implication', 'All raw survey numbers', 'A five-paragraph story'],
            correctIndex: 0,
            explanation: { vi: 'Ba gạch đầu dòng ngắn nêu bật tác động kinh doanh.', en: 'Three bullet points showing the business implication.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'w191-cutting-jargon-and-wordiness',
      title: { vi: 'Cắt bỏ rườm rà & Chọn động từ mạnh', en: 'Cutting Wordiness & Using Strong Verbs' },
      subtitle: { vi: 'streamline, quantify, eliminate, active voice, bloated', en: 'Turn bloated paragraphs into razor-sharp bullets' },
      goal: {
        vi: 'Thay thế cụm từ dài dòng và thể bị động mơ hồ bằng động từ chủ động mạnh mẽ, có định lượng.',
        en: 'Replace wordy phrases and vague passive voice with strong active verbs and quantified outcomes.',
      },
      intro: {
        vi: 'So sánh: "A decision was made by the team to try to reduce costs" (12 từ, yếu) vs. "The team cut costs by 15%" (6 từ, sắc nét). Hôm nay bạn luyện nghệ thuật gọt chữ chuẩn B2.',
        en: 'Compare "A decision was made to try to reduce costs" with "We cut costs by 15%." Today you practice trimming wordiness into razor-sharp executive prose.',
      },
      vocab: [
        { en: 'streamline', ipa: '/ˈstriːm.laɪn/', vi: 'tinh gọn, làm trơn tru (quy trình/câu chữ)', example: 'Streamline your memo by cutting filler phrases like "in order to".', exampleVi: 'Hãy tinh gọn bản ghi nhớ bằng cách cắt bỏ cụm thừa như "in order to".' },
        { en: 'quantify', ipa: '/ˈkwɑːn.t̬ə.faɪ/', vi: 'định lượng bằng con số cụ thể', example: 'Always quantify results—say "saved 12 hours" instead of "saved time".', exampleVi: 'Luôn định lượng kết quả—nói "tiết kiệm 12 giờ" thay vì "tiết kiệm thời gian".' },
        { en: 'bloated', ipa: '/ˈbloʊ.t̬ɪd/', vi: 'dài dòng, phình to không cần thiết', example: 'Bloated reports lose the reader’s attention by paragraph two.', exampleVi: 'Báo cáo dài dòng làm người đọc mất tập trung ngay từ đoạn hai.' },
        { en: 'eliminate', ipa: '/ɪˈlɪm.ə.neɪt/', vi: 'loại bỏ hoàn toàn', example: 'The new checklist eliminated three redundant approval steps.', exampleVi: 'Danh sách kiểm tra mới đã loại bỏ ba bước duyệt thừa thãi.' },
        { en: 'active voice', ipa: '/ˈæk.tɪv vɔɪs/', vi: 'thể chủ động (chủ ngữ trực tiếp hành động)', example: 'Active voice makes ownership crystal clear in executive writing.', exampleVi: 'Thể chủ động giúp thấy rõ ai chịu trách nhiệm trong văn bản điều hành.' },
      ],
      patterns: [
        {
          en: 'Instead of "[it was decided that]", write "[Operations streamlined approvals, cutting wait times by 40%]".',
          vi: 'Thay vì "[người ta đã quyết định rằng]", hãy viết "[Bộ phận Vận hành đã tinh gọn phê duyệt, giảm 40% thời gian chờ]".',
        },
      ],
      pronunciation: [
        {
          sound: 'streamline /ˈstriːm.laɪn/',
          ipa: '/ˈstriːm.laɪn/',
          tip: { vi: 'Nhấn âm đầu STREAM: STREEM-line.', en: 'Stress STREAM: STREEM-lyne.' },
          example: 'streamline · quantify · eliminate',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Why did you rewrite my opening sentence from twenty-two words down to nine?' },
        { speaker: 'B', text: 'The original version was bloated with passive voice. By using active voice, we made ownership obvious.' },
        { speaker: 'A', text: 'And why did you add "twelve percent" to the bullet?' },
        { speaker: 'B', text: 'Because executives trust quantified impact—streamlined writing with concrete numbers always wins.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại chỉnh sửa văn bản và làm bài quiz.', en: 'Listen to the editing discussion and complete the quiz.' },
        { vi: 'Tập chuyển một câu bị động dài sang câu chủ động có con số.', en: 'Practice turning a wordy passive sentence into a quantified active one.' },
      ],
      voicePromptEn: 'Operations streamlined the approval flow, eliminating three redundant steps and saving twelve hours weekly.',
      voicePromptVi: 'Bộ phận Vận hành đã tinh gọn luồng phê duyệt, loại bỏ ba bước thừa và tiết kiệm mười hai giờ mỗi tuần.',
      nextDayTeaser: { vi: 'Ngày 4: Trình bày tóm tắt bằng lời nói trong cuộc họp 2 phút!', en: 'Day 4: Delivering an executive summary verbally in 2 minutes!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w191d3-q1',
            question: { vi: 'Tại sao câu mở đầu gốc được rút từ 22 từ xuống 9 từ?', en: 'Why was the opening sentence shortened from 22 words to 9?' },
            options: ['It was bloated with passive voice', 'It had spelling errors', 'It was too short'],
            correctIndex: 0,
            explanation: { vi: 'Câu gốc bị dài dòng do dùng thể bị động.', en: 'It was bloated with passive voice.' },
          },
          {
            id: 'w191d3-q2',
            question: { vi: 'Lợi ích của việc thêm con số cụ thể ("12%") là gì?', en: 'Why did Speaker B add "twelve percent"?' },
            options: ['To make the page longer', 'Executives trust quantified impact', 'To confuse competitors'],
            correctIndex: 1,
            explanation: { vi: 'Lãnh đạo tin tưởng tác động được định lượng bằng con số.', en: 'Executives trust quantified impact.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'w191-verbal-executive-summary',
      title: { vi: 'Tóm tắt bằng lời nói & Email gửi kèm tài liệu', en: 'Verbal Summaries & Pre-Read Cover Notes' },
      subtitle: { vi: 'pre-read, highlight, key risk, decision needed, follow-up', en: 'Summarize a report aloud or in a 4-line cover email' },
      goal: {
        vi: 'Nói tóm tắt nội dung một báo cáo dài trong 60 giây hoặc viết email dẫn nhập tài liệu đọc trước (pre-read) thật gọn.',
        en: 'Deliver a 60-second verbal summary of a report or write a crisp 4-line pre-read cover note.',
      },
      intro: {
        vi: 'Trước cuộc họp lớn, bạn thường phải gửi tài liệu đọc trước (pre-read) kèm một email tóm tắt, hoặc được sếp hỏi "Give me the 60-second version". Hôm nay bạn luyện cả hai tình huống!',
        en: 'Before major meetings, you send a pre-read with a short cover note—or get asked "Give me the 60-second version." Today covers both!',
      },
      vocab: [
        { en: 'pre-read', ipa: '/ˈpriː.riːd/', vi: 'tài liệu gửi đọc trước cuộc họp', example: 'Attached is the Q3 pre-read; see the three-line summary below.', exampleVi: 'Đính kèm là tài liệu đọc trước quý 3; xem tóm tắt ba dòng bên dưới.' },
        { en: 'in a nutshell', ipa: '/ɪn ə ˈnʌt.ʃel/', vi: 'nói ngắn gọn lại thì', example: 'In a nutshell, we need two more engineers to hit the October date.', exampleVi: 'Nói ngắn gọn thì ta cần thêm hai kỹ sư để kịp mốc tháng Mười.' },
        { en: 'flag', ipa: '/flæɡ/', vi: 'gắn cờ cảnh báo, lưu ý sớm', example: 'I want to flag one supply-chain risk in paragraph four.', exampleVi: 'Tôi muốn lưu ý sớm một rủi ro chuỗi cung ứng ở đoạn bốn.' },
        { en: 'decision needed', ipa: '/dɪˈsɪʒ.ən ˈniː.dɪd/', vi: 'quyết định cần chốt', example: 'Label the final line "Decision Needed" so nobody misses it.', exampleVi: 'Hãy đặt nhãn dòng cuối là "Quyết định cần chốt" để không ai bỏ sót.' },
      ],
      patterns: [
        {
          en: 'Attached is [the pre-read]; [in a nutshell], [summary], and the [decision needed] by [Thursday] is [approval].',
          vi: 'Đính kèm là [tài liệu đọc trước]; [tóm gọn lại], [nội dung chính], và [quyết định cần chốt] trước [thứ Năm] là [phê duyệt].',
        },
      ],
      pronunciation: [
        {
          sound: 'in a nutshell /ɪn ə ˈnʌt.ʃel/',
          ipa: '/ɪn ə ˈnʌt.ʃel/',
          tip: { vi: 'Nối mượt "in_a", nhấn NUT-shel.', en: 'Link "in a" smoothly and stress NUT-shell.' },
          example: 'in a nutshell · pre-read · flag',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I have not had time to open the fifteen-page vendor report yet. Give me the sixty-second version.' },
        { speaker: 'B', text: 'In a nutshell, switching to Vendor B cuts unit costs by eighteen percent and speeds up delivery by two days.' },
        { speaker: 'A', text: 'Any risks I should know about?' },
        { speaker: 'B', text: 'I want to flag one risk: a ninety-day transition overlap. The decision needed by Friday is whether to sign the letter of intent.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời quiz 2 câu.', en: 'Listen to the verbal summary and complete the 2-question quiz.' },
        { vi: 'Luyện nói bản tóm tắt "In a nutshell" kèm một rủi ro cần lưu ý.', en: 'Practice an "In a nutshell" summary with one flagged risk.' },
      ],
      voicePromptEn: 'In a nutshell, switching vendors cuts unit costs by eighteen percent, though I want to flag one transition risk.',
      voicePromptVi: 'Nói ngắn gọn thì đổi nhà cung cấp giảm mười tám phần trăm chi phí đơn vị, nhưng tôi muốn lưu ý một rủi ro chuyển tiếp.',
      nextDayTeaser: { vi: 'Ngày 5: Trình bày trọn vẹn một bản tóm tắt điều hành 90 giây!', en: 'Day 5: Delivering a complete 90-second executive summary!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w191d4-q1',
            question: { vi: 'Lợi ích chính khi chuyển sang Vendor B là gì?', en: 'What is the main benefit of switching to Vendor B?' },
            options: ['18% lower unit costs and 2-day faster delivery', 'Free office furniture', 'Longer contracts'],
            correctIndex: 0,
            explanation: { vi: 'Giảm 18% chi phí đơn vị và giao nhanh hơn 2 ngày.', en: 'Eighteen percent lower unit costs and two days faster delivery.' },
          },
          {
            id: 'w191d4-q2',
            question: { vi: 'Rủi ro nào được gắn cờ lưu ý sớm?', en: 'What risk does Speaker B flag?' },
            options: ['A ninety-day transition overlap', 'Staff turnover', 'Currency collapse'],
            correctIndex: 0,
            explanation: { vi: 'Giai đoạn chuyển giao chồng chéo kéo dài 90 ngày.', en: 'A ninety-day transition overlap.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'w191-summary-monologue-review',
      title: { vi: 'Tổng hợp: Trình bày Tóm tắt Điều hành 90 giây', en: 'Review: 90-Second Executive Summary' },
      subtitle: { vi: 'BLUF + 3 phát hiện định lượng + Rủi ro + Quyết định cần chốt', en: 'BLUF + quantified findings + risk + decision needed' },
      goal: {
        vi: 'Trình bày miệng một bản tóm tắt điều hành súc tích, có số liệu định lượng và chốt rõ quyết định cần xin.',
        en: 'Deliver a crisp spoken executive summary with quantified findings, one flagged risk, and a clear decision ask.',
      },
      intro: {
        vi: 'Hôm nay bạn đọc/nói trọn vẹn một bản tóm tắt điều hành chuẩn B2: đi thẳng kết luận, nêu 3 phát hiện có con số, cảnh báo 1 rủi ro và chốt yêu cầu.',
        en: 'Deliver a complete B2 executive summary today: bottom line first, three quantified findings, one flagged risk, and the exact decision needed.',
      },
      vocab: [
        { en: 'decision-ready', ipa: '/dɪˈsɪʒ.ən ˈred.i/', vi: 'đủ thông tin để ra quyết định ngay', example: 'A great summary leaves the leadership team decision-ready.', exampleVi: 'Một bản tóm tắt tốt giúp ban lãnh đạo sẵn sàng ra quyết định ngay.' },
      ],
      patterns: [
        {
          en: 'Bottom line: [impact]. Three key findings stand out: [1, 2, 3]. One risk to flag is [risk]. Decision needed: [ask].',
          vi: 'Điểm cốt lõi: [tác động]. Có ba phát hiện nổi bật: [1, 2, 3]. Một rủi ro cần lưu ý là [rủi ro]. Quyết định cần chốt: [yêu cầu].',
        },
      ],
      pronunciation: [
        {
          sound: 'quantify · implication · concise',
          ipa: '/ˈkwɑːn.t̬ə.faɪ · ˌɪm.pləˈkeɪ.ʃən · kənˈsaɪs/',
          tip: { vi: 'Ngắt nhịp rõ ràng giữa từng ý để người nghe dễ ghi nhớ.', en: 'Pause cleanly between numbered findings.' },
          example: 'quantify · implication · concise',
        },
      ],
      audioLines: [
        'Here is the executive summary of our Q3 logistics audit.',
        'Bottom line: shifting thirty percent of orders to regional hubs cuts delivery time by two days and saves forty thousand dollars a year.',
        'Three quantified findings stand out: first, central shipping accounts for sixty percent of delays; second, regional stock reduces returns by twelve percent; and third, setup requires only three weeks.',
        'The implication is clear: we should allocate twenty thousand dollars to pilot two regional hubs in Q4.',
        'One risk to flag is a brief inventory overlap during week one, which we mitigate with daily tracking.',
        'Decision needed by Friday: approval to sign the regional warehouse agreement.',
      ],
      missionSteps: [
        { vi: 'Nghe bản tóm tắt mẫu 2 lần, chú ý cách đánh số "first, second, third".', en: 'Listen to the model summary twice, noting the crisp numbering.' },
        { vi: 'Tự trình bày bản tóm tắt 60–90 giây cho một dự án hoặc báo cáo của bạn.', en: 'Deliver your own 60–90 second executive summary.' },
      ],
      voicePromptEn: 'Bottom line: regional hubs cut delivery time by two days and save forty thousand dollars a year. Decision needed: pilot approval by Friday.',
      voicePromptVi: 'Điểm cốt lõi: kho khu vực giảm hai ngày giao hàng và tiết kiệm bốn mươi nghìn đô mỗi năm. Quyết định cần chốt: duyệt thử nghiệm trước thứ Sáu.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill cô đọng thông tin trong 5 giây!', en: 'Day 6: Speed Drill on executive summary skills!' },
    },
    {
      dayNumber: 6,
      slug: 'w191-speed-drill',
      title: { vi: 'Phản xạ nhanh: Tóm tắt Điều hành', en: 'Speed Drill: Executive Summaries' },
      subtitle: { vi: 'Gọt câu chữ và đưa kết luận lên đầu trong 5 giây', en: 'Deliver BLUF summaries in 5 seconds' },
      goal: {
        vi: 'Phản xạ nhanh khi sếp yêu cầu bản tóm tắt ngắn, định lượng kết quả hoặc hỏi rủi ro cần lưu ý.',
        en: 'Respond concisely when asked for the short version, quantified impact, or key risk.',
      },
      intro: {
        vi: 'Khi sếp nói "Give me the 30-second version", bạn không được phép vòng vo. Bật phản xạ BLUF ngay!',
        en: 'When an executive asks for the 30-second version, never ramble. Fire off crisp BLUF answers!',
      },
      vocab: [
        { en: 'boilerplate', ipa: '/ˈbɔɪ.lɚ.pleɪt/', vi: 'đoạn văn mẫu rập khuôn, sáo rỗng', example: 'Cut the boilerplate intro and start with the impact.', exampleVi: 'Cắt phần mở đầu sáo rỗng và bắt đầu ngay bằng tác động.' },
      ],
      patterns: [
        {
          en: 'In a nutshell, [recommendation] saves [quantified amount]—the only risk to flag is [risk].',
          vi: 'Nói ngắn gọn thì [khuyến nghị] tiết kiệm [con số]—rủi ro duy nhất cần lưu ý là [rủi ro].',
        },
      ],
      pronunciation: [
        {
          sound: 'distill · nutshell · allocate',
          ipa: '/dɪˈstɪl · ˈnʌt.ʃel · ˈæl.ə.keɪt/',
          tip: { vi: 'Nhấn âm 2 ở "distill" và âm 1 ở "allocate".', en: 'Stress syllable 2 in "distill" and syllable 1 in "allocate".' },
          example: 'distill · nutshell · allocate',
        },
      ],
      audioLines: [
        'In a nutshell, we cut costs by eighteen percent and need your sign-off by Friday!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill tóm tắt súc tích.', en: 'Complete all 5 executive summary Speed Drill prompts.' },
      ],
      voicePromptEn: 'Let us cut the boilerplate and start with the quantified impact.',
      voicePromptVi: 'Hãy cắt phần mở đầu sáo rỗng và bắt đầu ngay bằng tác động đã định lượng.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai báo cáo tóm tắt tài liệu trước Trưởng ban Elena!', en: 'Day 7: Role-play briefing Board Chair Elena on a pre-read!' },
      speedDrill: [
        {
          id: 'w191-sd1',
          questionEn: 'How do you start an executive summary using the BLUF principle?',
          questionVi: 'Bạn mở đầu bản tóm tắt điều hành theo nguyên tắc BLUF thế nào?',
          responseSeconds: 5,
          modelAnswerEn: 'Bottom line: moving to regional hubs cuts delivery time by thirty percent and saves forty thousand dollars.',
          hintVi: 'Dùng "Bottom line:" + tác động định lượng.',
        },
        {
          id: 'w191-sd2',
          questionEn: 'What four sections belong in a concise executive summary?',
          questionVi: 'Bốn phần chuẩn của một bản tóm tắt điều hành súc tích là gì?',
          responseSeconds: 4,
          modelAnswerEn: 'Context, key findings, recommendation, and next steps.',
          hintVi: 'Nêu đủ 4 đề mục ngắn gọn.',
        },
        {
          id: 'w191-sd3',
          questionEn: 'How do you fix a bloated passive sentence like "It was decided to reduce delays"?',
          questionVi: 'Bạn sửa câu bị động rườm rà "It was decided to reduce delays" thế nào?',
          responseSeconds: 5,
          modelAnswerEn: 'Operations streamlined approvals, cutting wait times by forty percent.',
          hintVi: 'Dùng thể chủ động + "streamline" + con số.',
        },
        {
          id: 'w191-sd4',
          questionEn: 'What do you say when your manager asks for the 60-second version of a report?',
          questionVi: 'Bạn nói sao khi sếp xin bản tóm tắt 60 giây của một báo cáo dài?',
          responseSeconds: 5,
          modelAnswerEn: 'In a nutshell, switching to Vendor B cuts unit costs by eighteen percent.',
          hintVi: 'Dùng "In a nutshell".',
        },
        {
          id: 'w191-sd5',
          questionEn: 'How do you highlight one risk and the exact decision needed?',
          questionVi: 'Bạn nêu một rủi ro cần lưu ý và quyết định cần chốt thế nào?',
          responseSeconds: 5,
          modelAnswerEn: 'I want to flag one transition risk, and the decision needed by Friday is pilot sign-off.',
          hintVi: 'Dùng "flag one risk" và "decision needed".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'w191-roleplay',
      title: { vi: 'Nhập vai: Trình bày tóm tắt pre-read', en: 'Role-Play: Briefing the Executive Pre-Read' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng Trưởng ban Elena', en: '8-turn pre-read summary briefing with Chair Elena' },
      goal: {
        vi: 'Chuyển hóa báo cáo dài thành bản tóm tắt nói súc tích, định lượng rõ ràng, nêu rủi ro và chốt phê duyệt.',
        en: 'Deliver a verbal executive summary with quantified findings, risk flagging, and a clear sign-off ask.',
      },
      intro: {
        vi: 'Trưởng ban Elena chưa kịp đọc hết file báo cáo 18 trang bạn gửi tối qua. Hãy tóm tắt bản Executive Summary thật sắc nét trong vài lượt trao đổi!',
        en: 'Chair Elena has not finished reading your 18-page pre-read from last night. Give her the crisp, decision-ready executive summary.',
      },
      vocab: [
        { en: 'takeaway', ipa: '/ˈteɪk.ə.weɪ/', vi: 'điểm cốt lõi rút ra', example: 'The main takeaway is that training pays for itself in one quarter.', exampleVi: 'Điểm cốt lõi là chi phí đào tạo tự hoàn vốn chỉ trong một quý.' },
      ],
      patterns: [
        {
          en: 'In a nutshell, [summary]. The [implication] is [action], and the [decision needed] is [sign-off].',
          vi: 'Tóm gọn lại, [nội dung chính]. [Hệ quả] là [hành động], và [quyết định cần chốt] là [phê duyệt].',
        },
      ],
      pronunciation: [
        {
          sound: 'executive · concise · implication',
          ipa: '/ɪɡˈzek.jə.t̬ɪv · kənˈsaɪs · ˌɪm.pləˈkeɪ.ʃən/',
          tip: { vi: 'Phát âm rõ ràng các con số định lượng và mốc thời gian.', en: 'Articulate quantified metrics and deadlines clearly.' },
          example: 'executive · concise · implication',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I only had time to skim the cover note of your pre-read. Give me the bottom line.' },
        { speaker: 'B', text: 'In a nutshell, consolidating two software tools saves thirty-five thousand dollars a year.' },
        { speaker: 'A', text: 'What are the key findings behind that number?' },
        { speaker: 'B', text: 'First, forty percent of licenses are unused; second, support tickets drop when teams share one workspace.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai tóm tắt điều hành với Trưởng ban Elena.', en: 'Complete the 8-turn executive summary role-play with Chair Elena.' },
      ],
      voicePromptEn: 'In a nutshell, consolidating two tools saves thirty-five thousand dollars a year, and the decision needed is Friday sign-off.',
      voicePromptVi: 'Tóm gọn lại, gộp hai công cụ tiết kiệm ba mươi lăm nghìn đô mỗi năm, và quyết định cần chốt là ký duyệt trước thứ Sáu.',
      nextDayTeaser: { vi: 'Tuần 192: Làm chủ phần Hỏi–Đáp khó (Q&A Sessions)!', en: 'Week 192: Managing Difficult Q&A Sessions!' },
      rolePlay: {
        scenario: { vi: 'Tóm tắt báo cáo dài 18 trang cho Trưởng ban Elena trước phiên họp chốt ngân sách.', en: 'Briefing Chair Elena verbally on an 18-page pre-read before a budget vote.' },
        partnerName: 'Elena',
        learnerRole: 'Trưởng nhóm Phân tích (Analytics Lead)',
        lines: [
          { speaker: 'partner', en: 'Hi! Honestly, I only had time to skim the first paragraph of your eighteen-page pre-read. Can you distill it for me?', vi: 'Chào bạn! Thật lòng mình mới kịp đọc lướt đoạn đầu của tài liệu 18 trang. Bạn chắt lọc giúp mình nhé?' },
          { speaker: 'learner', en: 'Of course, Elena. Bottom line: consolidating our two project tools saves thirty-five thousand dollars annually and eliminates duplicate entry.', vi: 'Dạ được chứ chị Elena. Điểm cốt lõi: gộp hai công cụ quản lý dự án giúp tiết kiệm 35.000 đô mỗi năm và loại bỏ nhập liệu trùng lặp.', hint: { vi: 'Dùng "Bottom line:" và "eliminates".', en: 'Use "Bottom line:" and "eliminates".' } },
          { speaker: 'partner', en: 'That is concise. What were the two biggest findings from your audit?', vi: 'Súc tích đấy. Hai phát hiện lớn nhất từ đợt rà soát là gì?' },
          { speaker: 'learner', en: 'First, forty percent of secondary licenses sit unused; second, teams using one hub complete handoffs twenty-five percent faster.', vi: 'Thứ nhất, 40% tài khoản phụ đang bỏ không; thứ hai, các nhóm dùng chung một nền tảng bàn giao nhanh hơn 25%.', hint: { vi: 'Định lượng rõ hai phát hiện bằng phần trăm.', en: 'Quantify both findings clearly with percentages.' } },
          { speaker: 'partner', en: 'Clear numbers. So what is the practical implication for next quarter’s budget?', vi: 'Số liệu rõ ràng. Vậy hệ quả thực tế cho ngân sách quý tới là gì?' },
          { speaker: 'learner', en: 'The implication is we should allocate eight thousand dollars for migration now, which breaks even in under three months.', vi: 'Hệ quả là ta nên phân bổ 8.000 đô cho khâu chuyển đổi ngay bây giờ, và sẽ hòa vốn trong dưới ba tháng.', hint: { vi: 'Dùng "implication" và "allocate".', en: 'Use "implication" and "allocate".' } },
          { speaker: 'partner', en: 'Any risks or caveats you want to flag before I bring this to the committee?', vi: 'Có rủi ro hay lưu ý nào cần gắn cờ trước khi tôi đưa ra hội đồng không?' },
          { speaker: 'learner', en: 'I want to flag a two-week learning curve for design teams, which we will mitigate with live workshops. The decision needed by Friday is your sign-off.', vi: 'Em muốn lưu ý hai tuần làm quen của nhóm thiết kế, tụi em sẽ giảm thiểu bằng buổi hướng dẫn trực tiếp. Quyết định cần chốt trước thứ Sáu là chữ ký duyệt của chị ạ.', hint: { vi: 'Dùng "flag", "mitigate" và "decision needed".', en: 'Use "flag", "mitigate", and "decision needed".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w191-c1', label: { vi: 'Đi thẳng kết luận & định lượng sắc nét', en: 'BLUF opening & quantified findings' }, description: { vi: 'Dùng chuẩn "Bottom line", "eliminates", số liệu phần trăm cụ thể.', en: 'Led with bottom line and quantified every finding.' }, maxPoints: 5 },
        { id: 'w191-c2', label: { vi: 'Nêu rõ hệ quả, rủi ro & quyết định cần chốt', en: 'Clear implication, risk flag & decision ask' }, description: { vi: 'Dùng được "implication", "allocate", "flag", "decision needed".', en: 'Connected findings to budget allocation, risk, and sign-off.' }, maxPoints: 5 },
        { id: 'w191-c3', label: { vi: 'Văn phong nói súc tích, không rườm rà', en: 'Concise, active delivery' }, description: { vi: 'Phát âm rõ "concise", "implication", "allocate", "mitigate".', en: 'Trimmed filler and spoke with crisp pacing.' }, maxPoints: 5 },
      ],
    },
  ],
});

export const WEEKS_187_TO_191: LessonDay[] = [
  ...WEEK_187,
  ...WEEK_188,
  ...WEEK_189,
  ...WEEK_190,
  ...WEEK_191,
];
