import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_182 = buildWeekLessons({
  weekNumber: 182,
  level: 'Level B1→B2',
  weekTitleVi: 'Xử lý phản đối & Câu hỏi hóc búa',
  weekTitleEn: 'Handling Pushback & Objections',
  days: [
    {
      dayNumber: 1,
      slug: 'acknowledging-objections-without-caving',
      title: { vi: 'Đón nhận phản đối mà không bị cuốn vào thế phòng thủ', en: 'Acknowledging Objections Without Losing Ground' },
      subtitle: { vi: 'objection, validate, legitimate, defensive, pivot', en: 'Lower tension first so your answer actually lands' },
      goal: {
        vi: 'Biết cách công nhận tính hợp lý của câu hỏi phản đối (validate) trước khi trình bày góc nhìn của mình.',
        en: 'Validate the legitimate core of an objection before pivoting to your response.',
      },
      intro: {
        vi: 'Khi bị phản đối gay gắt, phản xạ tự nhiên là nhảy vào cãi ngay. Tuần 182 giúp bạn làm chủ nhịp độ: công nhận (validate) → làm rõ (clarify) → giải đáp (address).',
        en: 'When hit with tough pushback, our instinct is to argue back immediately. Week 182 teaches a calmer cadence: validate, clarify, and address.',
      },
      vocab: [
        { en: 'objection', ipa: '/əbˈdʒek.ʃən/', vi: 'lời phản đối, sự phản bác', example: 'Anticipating the top three objections makes your pitch far stronger.', exampleVi: 'Lường trước ba lời phản đối lớn nhất giúp bài thuyết trình vững hơn nhiều.' },
        { en: 'legitimate', ipa: '/ləˈdʒɪt̬.ə.mət/', vi: 'hợp lý, chính đáng', example: 'Cost is a legitimate concern for a team of that size.', exampleVi: 'Chi phí là một băn khoăn chính đáng với nhóm quy mô đó.' },
        { en: 'validate', ipa: '/ˈvæl.ə.deɪt/', vi: 'công nhận, xác nhận giá trị (của mối lo)', example: 'Always validate the speaker’s intent before offering a counter-view.', exampleVi: 'Luôn công nhận thiện ý của người nói trước khi đưa góc nhìn khác.' },
        { en: 'brush off', ipa: '/ˈbrʌʃ ɔːf/', vi: 'gạt phăng đi, phớt lờ', example: 'Never brush off a client’s security question as minor.', exampleVi: 'Đừng bao giờ gạt phăng câu hỏi bảo mật của khách hàng là chuyện nhỏ.' },
        { en: 'bridge', ipa: '/brɪdʒ/', vi: 'bắc cầu nối (từ câu hỏi khó sang thông điệp chính)', example: 'She bridged smoothly from the budget concern to long-term ROI.', exampleVi: 'Cô ấy bắc cầu mượt mà từ nỗi lo ngân sách sang hiệu quả dài hạn.' },
      ],
      patterns: [
        {
          en: 'That is a legitimate concern—especially when [budgets are tight].',
          vi: 'Đó là một băn khoăn hoàn toàn chính đáng—đặc biệt là khi [ngân sách đang eo hẹp].',
          note: { vi: 'Câu mở đầu giúp hạ nhiệt ngay lập tức trước khi bạn giải thích.', en: 'Immediately lowers tension before you explain.' },
        },
        {
          en: 'Rather than brushing that off, let me share how we [handle data privacy].',
          vi: 'Thay vì gạt đi, để tôi chia sẻ cách chúng tôi [xử lý bảo mật dữ liệu].',
        },
        {
          en: 'To bridge back to your main goal, [this approach protects uptime].',
          vi: 'Quay lại mục tiêu chính của bạn, [cách tiếp cận này bảo vệ độ ổn định hệ thống].',
        },
      ],
      pronunciation: [
        {
          sound: 'legitimate /ləˈdʒɪt̬.ə.mət/',
          ipa: '/ləˈdʒɪt̬.ə.mət/',
          tip: { vi: 'Nhấn âm 2 JIT: luh-JIT-uh-muht (âm cuối /mət/, không đọc /meɪt/).', en: 'Stress JIT: luh-JIT-uh-muht.' },
          example: 'legitimate · validate',
        },
        {
          sound: 'objection /əbˈdʒek.ʃən/',
          ipa: '/əbˈdʒek.ʃən/',
          tip: { vi: 'Nhấn âm 2 JEK: uhb-JEK-shuhn.', en: 'Stress JEK: uhb-JEK-shuhn.' },
          example: 'objection · brush off',
        },
      ],
      audioLines: [
        'Tough questions are not a sign that you are losing—they show your audience is engaged.',
        'If you brush off an objection, people repeat it louder.',
        'Instead, validate the legitimate core of the concern in one calm sentence.',
        'Then bridge smoothly to the evidence or safeguard that resolves it.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và chú ý trọng âm "legitimate", "objection", "validate".', en: 'Listen to the 4 lines, noting stress on "legitimate", "objection", and "validate".' },
        { vi: 'Thu âm câu đón nhận một lời phản đối về chi phí hoặc thời gian.', en: 'Record a validating opening for a cost or timeline objection.' },
      ],
      voicePromptEn: 'That is a legitimate concern about cost, and I want to share how our phased plan mitigates it.',
      voicePromptVi: 'Đó là băn khoăn chính đáng về chi phí, và tôi muốn chia sẻ cách kế hoạch phân kỳ của ta giảm thiểu nó.',
      nextDayTeaser: { vi: 'Ngày 2: Làm rõ câu hỏi mơ hồ hoặc mang tính công kích trước khi trả lời!', en: 'Day 2: Clarifying vague or loaded questions before answering!' },
    },
    {
      dayNumber: 2,
      slug: 'clarifying-loaded-questions',
      title: { vi: 'Làm rõ câu hỏi hóc búa hoặc mang tính gài bẫy', en: 'Clarifying Vague or Loaded Questions' },
      subtitle: { vi: 'loaded question, unpack, clarify, pinpoint, narrow down', en: 'Ask one sharp clarifying question before you commit to an answer' },
      goal: {
        vi: 'Nghe hiểu cách tách một câu hỏi mơ hồ hoặc gài bẫy ("loaded question") thành câu hỏi cụ thể để trả lời trúng đích.',
        en: 'Deconstruct vague or loaded questions into specific, answerable parts before responding.',
      },
      intro: {
        vi: 'Đôi khi câu hỏi của đối phương chứa sẵn giả định tiêu cực ("Sao hệ thống mới lại rắc rối thế?"). Hôm nay bạn sẽ nghe Minh xử lý câu hỏi hóc búa từ khách hàng khó tính.',
        en: 'Sometimes a question carries a built-in accusation ("Why is your new system so complicated?"). Today you will hear Minh handle a loaded question calmly.',
      },
      vocab: [
        { en: 'loaded question', ipa: '/ˈloʊ.dɪd ˈkwes.tʃən/', vi: 'câu hỏi gài bẫy (chứa sẵn giả định bất lợi)', example: 'Before answering a loaded question, gently separate the premise from the facts.', exampleVi: 'Trước khi trả lời câu hỏi gài bẫy, hãy khéo léo tách tiền đề khỏi sự thật.' },
        { en: 'pinpoint', ipa: '/ˈpɪn.pɔɪnt/', vi: 'chỉ ra chính xác, khoanh vùng đúng điểm', example: 'Could you help me pinpoint which step felt confusing?', exampleVi: 'Bạn có thể giúp tôi chỉ chính xác bước nào gây bối rối không?' },
        { en: 'narrow down', ipa: '/ˈner.oʊ daʊn/', vi: 'thu hẹp phạm vi (để dễ xử lý)', example: 'Asking one question helps narrow down the real issue.', exampleVi: 'Hỏi lại một câu giúp thu hẹp đúng vấn đề cốt lõi.' },
        { en: 'premise', ipa: '/ˈprem.ɪs/', vi: 'tiền đề nằm sau câu hỏi', example: 'I want to address your question without accepting its negative premise.', exampleVi: 'Tôi muốn giải đáp câu hỏi của bạn mà không mặc nhiên nhận tiền đề tiêu cực đó.' },
        { en: 'fairly', ipa: '/ˈfer.li/', vi: 'công bằng, thỏa đáng', example: 'Let me make sure I answer that fairly.', exampleVi: 'Hãy để tôi chắc chắn mình trả lời câu đó thật thỏa đáng.' },
      ],
      patterns: [
        {
          en: 'To make sure I answer fairly, could you pinpoint whether your concern is [price] or [rollout speed]?',
          vi: 'Để chắc chắn tôi trả lời thỏa đáng, bạn có thể chỉ rõ băn khoăn của bạn là về [giá] hay [tốc độ triển khai] không?',
          note: { vi: 'Thu hẹp câu hỏi rộng thành 2 lựa chọn cụ thể giúp bạn nắm lại quyền chủ động.', en: 'Narrows a broad attack into two concrete, manageable topics.' },
        },
        {
          en: 'Just to narrow that down, which specific workflow caused friction?',
          vi: 'Để thu hẹp lại chút, quy trình cụ thể nào đã gây vướng mắc ạ?',
        },
      ],
      pronunciation: [
        {
          sound: 'pinpoint /ˈpɪn.pɔɪnt/',
          ipa: '/ˈpɪn.pɔɪnt/',
          tip: { vi: 'Nhấn âm đầu PIN: PIN-poynt.', en: 'Stress PIN: PIN-poynt.' },
          example: 'pinpoint · narrow down',
        },
        {
          sound: 'loaded /ˈloʊ.dɪd/',
          ipa: '/ˈloʊ.dɪd/',
          tip: { vi: 'Nhấn âm đầu LO: LOH-did.', en: 'Stress LO: LOH-did.' },
          example: 'loaded question · fairly',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Client', text: 'Why is your new onboarding portal so much harder for our staff to use?' },
        { speaker: 'B', speakerLabel: 'Minh', text: 'I appreciate your candor, and it is a legitimate concern if staff feel slowed down.' },
        { speaker: 'A', speakerLabel: 'Client', text: 'Well, two people complained yesterday.' },
        { speaker: 'B', speakerLabel: 'Minh', text: 'To make sure I answer fairly, could you help me pinpoint which step caused friction—login or document upload?' },
        { speaker: 'A', speakerLabel: 'Client', text: 'Actually, it was just the two-factor code timing out on mobile.' },
        { speaker: 'B', speakerLabel: 'Minh', text: 'Aha, thank you for narrowing that down. We can extend that code timer to five minutes today.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi kiểm tra.', en: 'Listen to the dialogue and answer the 3 quiz questions.' },
        { vi: 'Thu âm câu hỏi làm rõ dùng "pinpoint" hoặc "narrow down".', en: 'Record a clarifying question using "pinpoint" or "narrow down".' },
      ],
      voicePromptEn: 'To make sure I answer fairly, could you help me pinpoint which step in the workflow caused friction?',
      voicePromptVi: 'Để chắc chắn tôi trả lời thỏa đáng, bạn có thể giúp tôi chỉ chính xác bước nào trong quy trình gây vướng mắc không?',
      nextDayTeaser: { vi: 'Ngày 3: Xử lý khi bị ngắt lời hoặc bị ép trả lời Có/Không!', en: 'Day 3: Handling interruptions and binary traps!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại giữa khách hàng và Minh rồi chọn đáp án đúng.', en: 'Listen to the client and Minh and choose the correct answer.' },
        items: [
          {
            id: 'w182d2-q1',
            question: { vi: 'Khách hàng mở đầu bằng câu hỏi mang tính gì?', en: 'What kind of question does the client open with?' },
            options: ['A loaded question claiming the portal is much harder', 'A budget approval question', 'A question about competitor pricing'],
            correctIndex: 0,
            explanation: { vi: 'Khách hỏi tại sao cổng mới lại khó dùng hơn hẳn—một câu hỏi chứa sẵn giả định tiêu cực.', en: 'The client asks a loaded question claiming the portal is much harder.' },
          },
          {
            id: 'w182d2-q2',
            question: { vi: 'Minh làm gì trước khi đưa ra giải pháp?', en: 'What does Minh do before offering a fix?' },
            options: ['Promises a full redesign', 'Asks the client to pinpoint the exact step causing friction', 'Blames the staff for not reading the manual'],
            correctIndex: 1,
            explanation: { vi: 'Minh hỏi lại để chỉ rõ bước gây vướng mắc là đăng nhập hay tải tài liệu.', en: 'Minh asks the client to pinpoint whether login or upload caused friction.' },
          },
          {
            id: 'w182d2-q3',
            question: { vi: 'Vấn đề thực sự hóa ra là gì?', en: 'What did the actual issue turn out to be?' },
            options: ['The entire portal was broken', 'The two-factor code timed out too fast on mobile', 'Passwords were not accepted'],
            correctIndex: 1,
            explanation: { vi: 'Thực chất chỉ là mã xác thực 2 bước bị hết hạn quá nhanh trên điện thoại.', en: 'The two-factor code was timing out on mobile.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'handling-interruptions-and-i-dont-know',
      title: { vi: 'Ứng xử khi bị ngắt lời & Khi chưa có câu trả lời ngay', en: 'Handling Interruptions & "I Don’t Know Yet"' },
      subtitle: { vi: 'circle back, on the spot, follow up, hold that thought, stand firm', en: 'Stay composed under pressure without guessing facts' },
      goal: {
        vi: 'Giữ bình tĩnh khi bị ngắt lời hoặc gặp câu hỏi vượt ngoài dữ liệu hiện có mà vẫn giữ trọn uy tín chuyên môn.',
        en: 'Stay composed when interrupted or asked for data you do not have on hand, without guessing.',
      },
      intro: {
        vi: 'Bịa đại một con số khi bị hỏi bất ngờ sẽ phá hủy uy tín ngay lập tức. Hôm nay bạn sẽ học cách nói "Tôi chưa có số chính xác ngay đây, nhưng tôi sẽ kiểm tra và phản hồi trước 4 giờ chiều" thật chuyên nghiệp.',
        en: 'Guessing a number under pressure destroys credibility. Today you will practice saying "I do not have that figure on hand, and I will follow up by 4 p.m." with authority.',
      },
      vocab: [
        { en: 'circle back', ipa: '/ˈsɝː.kəl bæk/', vi: 'quay lại vấn đề đó sau', example: 'Let me finish this point, and I will circle back to pricing right after.', exampleVi: 'Để tôi nói nốt ý này rồi sẽ quay lại phần giá ngay sau đó.' },
        { en: 'on hand', ipa: '/ɑːn hænd/', vi: 'có sẵn ngay lúc này', example: 'I do not have the exact Q1 breakdown on hand right now.', exampleVi: 'Tôi không có sẵn bảng chi tiết quý 1 ngay tại đây.' },
        { en: 'follow up', ipa: '/ˈfɑː.loʊ ʌp/', vi: 'theo sát, phản hồi bổ sung sau cuộc họp', example: 'I will verify that number and follow up by three o’clock.', exampleVi: 'Tôi sẽ kiểm chứng con số đó và phản hồi trước 3 giờ.' },
        { en: 'speculate', ipa: '/ˈspek.jə.leɪt/', vi: 'đoán mò, suy đoán không chắc chắn', example: 'I would rather not speculate on legal timelines without checking counsel.', exampleVi: 'Tôi không muốn đoán mò về tiến độ pháp lý khi chưa hỏi bộ phận luật.' },
        { en: 'stand firm', ipa: '/stænd fɝːm/', vi: 'giữ vững lập trường', example: 'Stand firm politely when someone talks over your main point.', exampleVi: 'Hãy giữ vững lập trường một cách lịch sự khi có người nói chen.' },
      ],
      patterns: [
        {
          en: 'I want to address that—let me finish this thought, and I will circle back in ten seconds.',
          vi: 'Tôi rất muốn trả lời ý đó—để tôi nói nốt ý này và sẽ quay lại ngay sau 10 giây.',
          note: { vi: 'Cách giữ quyền nói lịch sự nhưng dứt khoát khi bị ngắt lời.', en: 'Polite, firm way to hold the floor when interrupted.' },
        },
        {
          en: 'I do not have that exact figure on hand, and rather than speculate, I will follow up by [4 p.m.].',
          vi: 'Tôi chưa có sẵn con số chính xác ngay đây, và thay vì đoán mò, tôi sẽ phản hồi trước [4 giờ chiều].',
        },
      ],
      pronunciation: [
        {
          sound: 'speculate /ˈspek.jə.leɪt/',
          ipa: '/ˈspek.jə.leɪt/',
          tip: { vi: 'Nhấn âm đầu SPEK: SPEK-yuh-layt.', en: 'Stress SPEK: SPEK-yuh-layt.' },
          example: 'speculate · circle back',
        },
        {
          sound: 'on hand /ɑːn hænd/',
          ipa: '/ɑːn hænd/',
          tip: { vi: 'Nhấn vào HAND, bật nhẹ âm /d/ cuối.', en: 'Stress HAND with a soft final /d/.' },
          example: 'on hand · follow up',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Linh', text: 'Our regional retention rose twelve percent this quarter—' },
        { speaker: 'B', speakerLabel: 'Director', text: 'Sorry to jump in, Linh, but how much did marketing spend on that region?' },
        { speaker: 'A', speakerLabel: 'Linh', text: 'Great question—let me finish this retention point in ten seconds, and I will circle back to ad spend right after.' },
        { speaker: 'B', speakerLabel: 'Director', text: 'Sure, go ahead.' },
        { speaker: 'A', speakerLabel: 'Linh', text: 'Thank you. So retention hit twelve percent. Now on ad spend: I do not have the exact breakdown on hand, and rather than speculate, I will follow up with finance’s numbers by four today.' },
        { speaker: 'B', speakerLabel: 'Director', text: 'I appreciate you checking rather than guessing. Four o’clock works.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi kiểm tra.', en: 'Listen to the dialogue and complete the 3 quiz questions.' },
        { vi: 'Thu âm câu từ chối đoán mò và hẹn giờ phản hồi cụ thể.', en: 'Record a confident "I do not have that on hand" + follow-up time.' },
      ],
      voicePromptEn: 'I do not have that exact figure on hand, and rather than speculate, I will follow up by four today.',
      voicePromptVi: 'Tôi chưa có sẵn con số chính xác ngay đây, và thay vì đoán mò, tôi sẽ phản hồi trước 4 giờ chiều nay.',
      nextDayTeaser: { vi: 'Ngày 4: Hóa giải phản đối về giá & ngân sách ("Quá đắt!")!', en: 'Day 4: Reframing budget and price objections!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại giữa Linh và Giám đốc rồi chọn đáp án đúng.', en: 'Listen to Linh and the Director and choose the correct answer.' },
        items: [
          {
            id: 'w182d3-q1',
            question: { vi: 'Linh làm gì khi bị Giám đốc ngắt lời?', en: 'How does Linh handle being interrupted by the Director?' },
            options: ['Stops her point and changes topic', 'Asks for ten seconds to finish, then circles back', 'Ignores the question'],
            correctIndex: 1,
            explanation: { vi: 'Linh xin 10 giây nói nốt ý về tỷ lệ giữ chân rồi quay lại câu hỏi ngay sau đó.', en: 'Linh asks for ten seconds to finish her point and then circles back.' },
          },
          {
            id: 'w182d3-q2',
            question: { vi: 'Tại sao Linh không trả lời con số chi tiêu quảng cáo ngay tại chỗ?', en: 'Why does Linh not give the ad-spend figure on the spot?' },
            options: ['It is confidential', 'She does not have the exact breakdown on hand', 'Marketing forgot to track it'],
            correctIndex: 1,
            explanation: { vi: 'Cô ấy không có sẵn bảng chi tiết ngay lúc đó và không muốn đoán mò.', en: 'She does not have the exact breakdown on hand and refuses to speculate.' },
          },
          {
            id: 'w182d3-q3',
            question: { vi: 'Linh cam kết phản hồi lại vào lúc nào?', en: 'When does Linh promise to follow up?' },
            options: ['Next Monday', 'By four o’clock today', 'At the end of the month'],
            correctIndex: 1,
            explanation: { vi: 'Linh hẹn sẽ gửi số liệu từ bộ phận tài chính trước 4 giờ chiều nay.', en: 'Linh promises to follow up by four o’clock today.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'reframing-cost-and-risk-objections',
      title: { vi: 'Hóa giải phản đối về Chi phí & Rủi ro chuyển đổi', en: 'Reframing Cost & Switching-Risk Objections' },
      subtitle: { vi: 'upfront price, cost of inaction, phased, de-risk, perspective', en: 'Shift the focus from sticker price to total value and risk reduction' },
      goal: {
        vi: 'Nghe hiểu cách chuyển câu chuyện từ "giá cao quá" sang "chi phí của việc không hành động" và phương án thử nghiệm giảm rủi ro.',
        en: 'Shift budget objections from sticker price to the cost of inaction and low-risk pilot options.',
      },
      intro: {
        vi: 'Khi đối tác nói "Đắt quá" hoặc "Đổi hệ thống rủi ro lắm", đừng giảm giá vội. Hãy giúp họ nhìn chi phí của việc giữ nguyên hiện trạng và đề xuất bước thử nhỏ.',
        en: 'When someone says "It is too expensive" or "Switching is too risky," do not rush to discount. Highlight the cost of inaction and offer a way to de-risk the first step.',
      },
      vocab: [
        { en: 'cost of inaction', ipa: '/kɑːst ʌv ɪnˈæk.ʃən/', vi: 'cái giá phải trả nếu không làm gì cả', example: 'When we factor in the cost of inaction, delaying actually loses money.', exampleVi: 'Khi tính cả cái giá của việc đứng yên, trì hoãn thực ra còn tốn tiền hơn.' },
        { en: 'de-risk', ipa: '/ˌdiːˈrɪsk/', vi: 'giảm thiểu rủi ro (cho quyết định)', example: 'A thirty-day pilot helps de-risk the transition for your team.', exampleVi: 'Gói thử nghiệm 30 ngày giúp giảm rủi ro chuyển đổi cho nhóm của bạn.' },
        { en: 'phased', ipa: '/feɪzd/', vi: 'chia theo giai đoạn', example: 'A phased rollout avoids disrupting daily operations.', exampleVi: 'Triển khai theo từng giai đoạn tránh làm gián đoạn vận hành hàng ngày.' },
        { en: 'perspective', ipa: '/pɚˈspek.tɪv/', vi: 'góc nhìn, sự đối chiếu toàn cảnh', example: 'Putting the fee in perspective, it is less than one lost order a week.', exampleVi: 'Đặt mức phí vào toàn cảnh, nó còn ít hơn một đơn hàng bị mất mỗi tuần.' },
      ],
      patterns: [
        {
          en: 'Putting the cost in perspective, [the monthly fee] is less than [what delays currently cost].',
          vi: 'Đặt chi phí vào toàn cảnh, [phí hàng tháng] còn thấp hơn [thiệt hại do chậm trễ hiện nay].',
          note: { vi: 'So sánh giá với chi phí vấn đề đang tồn tại.', en: 'Anchors price against the ongoing cost of the problem.' },
        },
        {
          en: 'To de-risk the move, we can start with a [phased 30-day pilot].',
          vi: 'Để giảm rủi ro chuyển đổi, ta có thể bắt đầu bằng [thử nghiệm phân kỳ 30 ngày].',
        },
      ],
      pronunciation: [
        {
          sound: 'perspective /pɚˈspek.tɪv/',
          ipa: '/pɚˈspek.tɪv/',
          tip: { vi: 'Nhấn âm 2 SPEK: per-SPEK-tiv.', en: 'Stress SPEK: per-SPEK-tiv.' },
          example: 'perspective · de-risk',
        },
        {
          sound: 'inaction /ɪnˈæk.ʃən/',
          ipa: '/ɪnˈæk.ʃən/',
          tip: { vi: 'Nhấn âm 2 AK: in-AK-shuhn.', en: 'Stress AK: in-AK-shuhn.' },
          example: 'cost of inaction · phased',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Buyer', text: 'Your annual fee is twenty percent higher than what we pay now. We cannot justify that.' },
        { speaker: 'B', speakerLabel: 'Sara', text: 'That is a legitimate concern, especially with tighter budgets this year.' },
        { speaker: 'A', speakerLabel: 'Buyer', text: 'Right—our finance team watches every line item.' },
        { speaker: 'B', speakerLabel: 'Sara', text: 'Putting the fee in perspective, though, the cost of inaction on manual billing errors is roughly triple that difference.' },
        { speaker: 'A', speakerLabel: 'Buyer', text: 'Even if it pays off, switching mid-quarter feels risky.' },
        { speaker: 'B', speakerLabel: 'Sara', text: 'Agreed—let us de-risk it with a phased thirty-day pilot for just one branch before you commit.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi kiểm tra.', en: 'Listen to the dialogue and answer the 3 quiz questions.' },
        { vi: 'Thu âm câu dùng "cost of inaction" và "de-risk".', en: 'Record a sentence using "cost of inaction" and "de-risk".' },
      ],
      voicePromptEn: 'Putting the fee in perspective, the cost of inaction is higher, and a phased pilot helps de-risk the switch.',
      voicePromptVi: 'Đặt mức phí vào toàn cảnh, cái giá của việc không hành động còn cao hơn, và thử nghiệm phân kỳ giúp giảm rủi ro chuyển đổi.',
      nextDayTeaser: { vi: 'Ngày 5: Công thức 3 bước trả lời mọi câu hỏi hóc búa (Validate → Clarify/Bridge → Evidence)!', en: 'Day 5: The 3-step objection-handling formula!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại giữa Người mua và Sara rồi chọn đáp án đúng.', en: 'Listen to the Buyer and Sara and choose the correct answer.' },
        items: [
          {
            id: 'w182d4-q1',
            question: { vi: 'Phản đối đầu tiên của người mua là gì?', en: 'What is the buyer’s first objection?' },
            options: ['The software is too slow', 'The annual fee is 20% higher than their current tool', 'Training takes too long'],
            correctIndex: 1,
            explanation: { vi: 'Người mua nói phí thường niên cao hơn 20% so với công cụ họ đang dùng.', en: 'The buyer says the annual fee is 20% higher than what they pay now.' },
          },
          {
            id: 'w182d4-q2',
            question: { vi: 'Sara so sánh mức chênh lệch giá với điều gì?', en: 'What does Sara compare the price difference against?' },
            options: ['Competitor salaries', 'The cost of inaction on manual billing errors', 'Future tax rates'],
            correctIndex: 1,
            explanation: { vi: 'Sara chỉ ra chi phí do lỗi hóa đơn thủ công gây ra gấp ba lần khoản chênh lệch đó.', en: 'Sara points out the cost of inaction on manual billing errors is triple the difference.' },
          },
          {
            id: 'w182d4-q3',
            question: { vi: 'Sara đề xuất cách nào để giảm rủi ro chuyển đổi giữa quý?', en: 'How does Sara propose to de-risk switching mid-quarter?' },
            options: ['A phased 30-day pilot for one branch', 'A lifetime guarantee', 'Free hardware'],
            correctIndex: 0,
            explanation: { vi: 'Sara đề xuất thử nghiệm phân kỳ 30 ngày cho chỉ một chi nhánh trước khi cam kết.', en: 'Sara proposes a phased 30-day pilot for one branch.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'three-step-objection-playbook',
      title: { vi: 'Công thức 3 bước xử lý mọi phản đối', en: 'The 3-Step Objection-Handling Playbook' },
      subtitle: { vi: 'validate, bridge, de-risk, follow up, composure', en: 'Respond smoothly in 30 seconds without sounding scripted' },
      goal: {
        vi: 'Ghép trọn bộ kỹ năng Tuần 182 thành phản xạ 3 bước: Công nhận → Làm rõ/Bắc cầu → Bằng chứng hoặc Bước giảm rủi ro.',
        en: 'Combine Week 182’s skills into one 30-second flow: Validate → Clarify/Bridge → Evidence or De-risk.',
      },
      intro: {
        vi: 'Hôm nay bạn sẽ luyện công thức 3 bước để dù gặp câu hỏi bất ngờ trong phỏng vấn hay họp khách hàng, bạn vẫn giữ được phong thái điềm tĩnh.',
        en: 'Today you will practice the 3-step playbook so surprise questions in interviews or client meetings never rattle your composure.',
      },
      vocab: [
        { en: 'composure', ipa: '/kəmˈpoʊ.ʒɚ/', vi: 'sự điềm tĩnh, giữ phong thái vững vàng', example: 'Keeping your composure under tough questioning earns instant respect.', exampleVi: 'Giữ sự điềm tĩnh khi bị chất vấn gắt gao mang lại sự tôn trọng ngay lập tức.' },
        { en: 'address', ipa: '/əˈdres/', vi: 'giải quyết, trả lời trực tiếp (một vấn đề)', example: 'Let me address both parts of your question clearly.', exampleVi: 'Để tôi trả lời rõ ràng cả hai vế trong câu hỏi của bạn.' },
      ],
      patterns: [
        {
          en: 'That is a legitimate point about [X]. To put it in perspective, [Y]. And to de-risk it, [Z].',
          vi: 'Đó là điểm rất chính đáng về [X]. Đặt vào toàn cảnh thì [Y]. Và để giảm rủi ro, [Z].',
        },
      ],
      pronunciation: [
        {
          sound: 'composure /kəmˈpoʊ.ʒɚ/',
          ipa: '/kəmˈpoʊ.ʒɚ/',
          tip: { vi: 'Nhấn âm 2 PO, âm /ʒ/ nhẹ: kuhm-POH-zher.', en: 'Stress PO with a soft /ʒ/: kuhm-POH-zher.' },
          example: 'composure · address',
        },
      ],
      audioLines: [
        'When someone pushes back on your proposal, pause for one breath.',
        'First, validate the legitimate concern behind their question.',
        'Second, pinpoint or bridge to the real issue rather than reacting to tone.',
        'Third, offer concrete evidence, a phased pilot, or a clear follow-up time.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 bước hướng dẫn và luyện ngắt nghỉ tự nhiên.', en: 'Listen to the 4 lines and practice pausing calmly.' },
        { vi: 'Thu âm câu trả lời 3 bước cho một lời phản đối quen thuộc.', en: 'Record a 3-step response to a common objection.' },
      ],
      voicePromptEn: 'That is a legitimate concern; putting it in perspective, the cost of inaction is higher, and a pilot de-risks it.',
      voicePromptVi: 'Đó là băn khoăn chính đáng; đặt vào toàn cảnh thì chi phí đứng yên còn cao hơn, và thử nghiệm giúp giảm rủi ro.',
      nextDayTeaser: { vi: 'Ngày 6: Phản xạ nhanh — đối đáp câu hỏi hóc búa trong 5 giây!', en: 'Day 6: Speed drill — handling tough pushback on the spot!' },
    },
    {
      dayNumber: 6,
      slug: 'objection-handling-speed-drill',
      title: { vi: 'Phản xạ nhanh: Xử lý câu hỏi hóc búa', en: 'Speed Drill: Handling Tough Pushback' },
      subtitle: { vi: 'legitimate, pinpoint, circle back, on hand, de-risk', en: 'Stay calm and structured under rapid questioning' },
      goal: {
        vi: 'Phản xạ nhanh trong 5–6 giây để đón nhận phản đối, xin làm rõ, giữ quyền nói hoặc hẹn phản hồi minh bạch.',
        en: 'Respond in 5–6 seconds to validate pushback, clarify, hold the floor, or commit to a follow-up.',
      },
      intro: {
        vi: 'Luyện phản xạ 5 tình huống chất vấn căng thẳng nhưng hoàn toàn thực tế trong công việc.',
        en: 'Practice five realistic high-pressure Q&A moments.',
      },
      vocab: [
        { en: 'candor', ipa: '/ˈkæn.dɚ/', vi: 'sự thẳng thắn, chân thành', example: 'I appreciate your candor on the timeline concern.', exampleVi: 'Tôi trân trọng sự thẳng thắn của bạn về nỗi lo tiến độ.' },
      ],
      patterns: [
        {
          en: 'I appreciate your candor; let me address that directly.',
          vi: 'Tôi trân trọng sự thẳng thắn của bạn; để tôi trả lời thẳng vấn đề đó.',
        },
      ],
      pronunciation: [
        {
          sound: 'candor /ˈkæn.dɚ/',
          ipa: '/ˈkæn.dɚ/',
          tip: { vi: 'Nhấn âm đầu KAN: KAN-der.', en: 'Stress KAN: KAN-der.' },
          example: 'candor · composure',
        },
      ],
      audioLines: [
        'Confidence in Q&A comes from structure, not memorizing every number.',
        'Validate first, clarify second, and never guess when you can follow up.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu phản xạ nhanh bên dưới.', en: 'Complete all 5 speed-drill prompts below.' },
        { vi: 'Nghe lại để chắc rằng giọng điệu vẫn bình tĩnh, không vội vã.', en: 'Listen back to verify a calm, steady tone.' },
      ],
      voicePromptEn: 'I appreciate your candor; to make sure I answer fairly, could you pinpoint the main bottleneck?',
      voicePromptVi: 'Tôi trân trọng sự thẳng thắn của bạn; để trả lời thỏa đáng, bạn có thể chỉ rõ nút thắt chính không?',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai họp Q&A bảo vệ đề xuất chuyển đổi phần mềm trước CFO Dana!', en: 'Day 7: Role-play handling tough objections from CFO Dana!' },
      speedDrill: [
        {
          id: 'w182-sd1',
          questionEn: 'A stakeholder says: "This timeline feels way too risky." Validate first.',
          questionVi: 'Một bên liên quan nói: "Lộ trình này rủi ro quá." Hãy công nhận trước.',
          responseSeconds: 5,
          modelAnswerEn: 'That is a legitimate concern—especially with our busy Q3 schedule.',
          hintVi: 'Dùng "That is a legitimate concern...".',
        },
        {
          id: 'w182-sd2',
          questionEn: 'Someone asks a vague attack: "Why is your process so slow?" Narrow it down.',
          questionVi: 'Có người hỏi chung chung: "Sao quy trình của bạn chậm thế?" Hãy thu hẹp câu hỏi.',
          responseSeconds: 6,
          modelAnswerEn: 'To make sure I answer fairly, could you pinpoint which step feels slowest—intake or approval?',
          hintVi: 'Dùng "pinpoint".',
        },
        {
          id: 'w182-sd3',
          questionEn: 'Someone interrupts your key point. Hold the floor politely.',
          questionVi: 'Có người ngắt lời khi bạn đang nói ý chính. Hãy giữ quyền nói lịch sự.',
          responseSeconds: 5,
          modelAnswerEn: 'Great question—let me finish this point in ten seconds, and I will circle back right after.',
          hintVi: 'Dùng "circle back".',
        },
        {
          id: 'w182-sd4',
          questionEn: 'You are asked for an exact metric you do not have memorized. Respond.',
          questionVi: 'Bạn bị hỏi một con số chi tiết mà bạn chưa nhớ ngay lúc đó. Bạn đáp sao?',
          responseSeconds: 6,
          modelAnswerEn: 'I do not have that exact figure on hand, and rather than speculate, I will follow up by four today.',
          hintVi: 'Dùng "on hand", "speculate", và "follow up".',
        },
        {
          id: 'w182-sd5',
          questionEn: 'Respond to "Your tool is too expensive" without cutting the price.',
          questionVi: 'Đáp lại câu "Công cụ của bạn đắt quá" mà không giảm giá.',
          responseSeconds: 6,
          modelAnswerEn: 'Putting the fee in perspective, the cost of inaction is higher, and a thirty-day pilot de-risks it.',
          hintVi: 'Dùng "cost of inaction" và "de-risk".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'cfo-objection-qa-roleplay',
      title: { vi: 'Nhập vai: Trả lời chất vấn ngân sách cùng CFO Dana', en: 'Role-Play: Handling Tough Objections with CFO Dana' },
      subtitle: { vi: 'Validate, Pinpoint, No Speculation & De-risking', en: 'Defend a software migration proposal under tough financial scrutiny' },
      goal: {
        vi: 'Xử lý 4 câu hỏi phản đối sắc bén của CFO Dana bằng sự điềm tĩnh, minh bạch và phương án giảm rủi ro.',
        en: 'Handle four sharp financial and operational objections from CFO Dana with composure and clarity.',
      },
      intro: {
        vi: 'CFO Dana nổi tiếng với những câu hỏi thẳng thắn và không thích câu trả lời vòng vo. Hãy dùng trọn bộ kỹ năng Tuần 182 để thuyết phục Dana cho phép thử nghiệm.',
        en: 'CFO Dana is known for blunt questions and dislikes vague answers. Use Week 182’s playbook to earn approval for a phased trial.',
      },
      vocab: [
        { en: 'scrutiny', ipa: '/ˈskruː.tən.i/', vi: 'sự soi xét kỹ lưỡng', example: 'Every budget request faces strict scrutiny.', exampleVi: 'Mọi đề xuất ngân sách đều chịu sự soi xét kỹ lưỡng.' },
      ],
      patterns: [
        {
          en: 'Rather than speculate, I will follow up by [time], and in the meantime we can de-risk this via [a pilot].',
          vi: 'Thay vì đoán mò, tôi sẽ phản hồi trước [giờ], và trong lúc đó ta có thể giảm rủi ro bằng [thử nghiệm].',
        },
      ],
      pronunciation: [
        {
          sound: 'legitimate /ləˈdʒɪt̬.ə.mət/',
          ipa: '/ləˈdʒɪt̬.ə.mət/',
          tip: { vi: 'Giữ nhịp nói chậm rãi, chắc chắn khi đối thoại với CFO.', en: 'Keep a steady, unhurried pace.' },
          example: 'legitimate · speculate · perspective',
        },
      ],
      audioLines: [
        'Validate Dana’s financial scrutiny before defending your plan.',
        'Clarify vague complaints, refuse to guess missing figures, and offer a phased pilot.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 4 lượt đối đáp với CFO Dana.', en: 'Complete all 4 learner turns with CFO Dana.' },
        { vi: 'Tự chấm điểm theo 3 tiêu chí rubric bên dưới.', en: 'Self-assess against the 3 rubric criteria.' },
      ],
      voicePromptEn: 'That is a legitimate concern; putting it in perspective, a phased pilot de-risks the migration.',
      voicePromptVi: 'Đó là băn khoăn chính đáng; đặt vào toàn cảnh thì thử nghiệm phân kỳ giúp giảm rủi ro chuyển đổi.',
      nextDayTeaser: { vi: 'Tuần 183: Giả định & Phân tích rủi ro (Hypothetical Scenarios & Risk Analysis)!', en: 'Week 183: Hypothetical Scenarios & Risk Analysis!' },
      rolePlay: {
        scenario: { vi: 'Phiên hỏi đáp bảo vệ đề xuất nâng cấp hệ thống thanh toán trước CFO Dana.', en: 'Defending a billing-system upgrade proposal in Q&A with CFO Dana.' },
        partnerName: 'Dana',
        learnerRole: 'Project Lead',
        lines: [
          { speaker: 'partner', en: 'This upgrade costs forty thousand dollars upfront. Why should we spend that when budgets are frozen?', vi: 'Bản nâng cấp này tốn 40 nghìn đô trả trước. Sao ta phải chi khoản đó khi ngân sách đang đóng băng?' },
          { speaker: 'learner', en: 'That is a legitimate concern, especially with frozen budgets. Putting it in perspective, the cost of inaction on manual billing errors is costing us twice that each year.', vi: 'Đó là băn khoăn hoàn toàn chính đáng, nhất là khi ngân sách đóng băng. Đặt vào toàn cảnh, chi phí của việc đứng yên trước lỗi hóa đơn thủ công đang làm ta mất gấp đôi con số đó mỗi năm.', hint: { vi: 'Công nhận ("legitimate concern") + "cost of inaction".', en: 'Validate first, then reframe via cost of inaction.' } },
          { speaker: 'partner', en: 'Even if it saves money, why is your team’s rollout plan always so disruptive to finance?', vi: 'Kể cả tiết kiệm được tiền, sao kế hoạch triển khai của nhóm bạn lúc nào cũng gây xáo trộn cho bộ phận tài chính vậy?' },
          { speaker: 'learner', en: 'I appreciate your candor. To make sure I address that fairly, could you pinpoint which part felt disruptive last time—data export or staff training?', vi: 'Tôi trân trọng sự thẳng thắn của bạn. Để trả lời thỏa đáng, bạn có thể chỉ rõ phần nào gây xáo trộn lần trước—xuất dữ liệu hay đào tạo nhân sự?', hint: { vi: 'Dùng "pinpoint" để làm rõ câu hỏi gài bẫy.', en: 'Pinpoint the specific issue behind the loaded question.' } },
          { speaker: 'partner', en: 'Mostly staff training during month-end close. Also, what is the exact overtime cost from last December?', vi: 'Chủ yếu là đào tạo nhân sự đúng lúc chốt sổ cuối tháng. Mà chi phí làm thêm giờ chính xác của tháng 12 năm ngoái là bao nhiêu?' },
          { speaker: 'learner', en: 'I do not have last December’s exact overtime figure on hand, and rather than speculate, I will pull it from payroll and follow up by three today.', vi: 'Tôi chưa có sẵn con số làm thêm giờ chính xác của tháng 12 năm ngoái, và thay vì đoán mò, tôi sẽ lấy từ bảng lương và phản hồi trước 3 giờ chiều nay.', hint: { vi: 'Không đoán mò ("on hand", "speculate", "follow up").', en: 'Decline to speculate and commit to a follow-up time.' } },
          { speaker: 'partner', en: 'Thank you for not guessing. Still, switching all regions at once feels too risky.', vi: 'Cảm ơn bạn đã không đoán mò. Dù vậy, chuyển đổi tất cả khu vực cùng lúc vẫn có vẻ quá rủi ro.' },
          { speaker: 'learner', en: 'Agreed—let us de-risk it with a phased thirty-day pilot for one region after month-end close, so finance stays completely uninterrupted.', vi: 'Tôi đồng ý—hãy giảm rủi ro bằng thử nghiệm phân kỳ 30 ngày cho một khu vực sau kỳ chốt sổ tháng, để tài chính không bị gián đoạn.', hint: { vi: 'Chốt bằng "de-risk" + "phased pilot".', en: 'Propose a phased pilot to de-risk the rollout.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w182-c1', label: { vi: 'Công nhận & tái khung phản đối chi phí', en: 'Validation & cost reframing' }, description: { vi: 'Dùng chuẩn "legitimate concern", "perspective", "cost of inaction".', en: 'Validated the objection before reframing cost.' }, maxPoints: 5 },
        { id: 'w182-c2', label: { vi: 'Làm rõ câu hỏi gài & không đoán mò số liệu', en: 'Clarifying & refusing to speculate' }, description: { vi: 'Biết "pinpoint" vấn đề và hẹn giờ "follow up" minh bạch.', en: 'Pinpointed the vague complaint and declined to speculate.' }, maxPoints: 5 },
        { id: 'w182-c3', label: { vi: 'Đề xuất bước giảm rủi ro khả thi', en: 'Actionable de-risking close' }, description: { vi: 'Đề xuất "phased pilot" giữ phong thái điềm tĩnh.', en: 'Closed with a practical phased pilot.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_183 = buildWeekLessons({
  weekNumber: 183,
  level: 'Level B1→B2',
  weekTitleVi: 'Giả định & Phân tích rủi ro',
  weekTitleEn: 'Hypothetical Scenarios & Risk Analysis',
  days: [
    {
      dayNumber: 1,
      slug: 'stress-testing-with-hypotheticals',
      title: { vi: 'Kiểm thử kế hoạch bằng kịch bản giả định (What-if)', en: 'Stress-Testing Plans with Hypotheticals' },
      subtitle: { vi: 'contingency, worst-case, likelihood, severity, exposure', en: 'Explore "what if" scenarios systematically before trouble hits' },
      goal: {
        vi: 'Diễn đạt các kịch bản giả định theo mức độ xác suất (likelihood) và mức độ nghiêm trọng (severity) bằng cấu trúc câu điều kiện B2.',
        en: 'Frame hypothetical scenarios by likelihood and severity using B2 conditional structures.',
      },
      intro: {
        vi: 'Phân tích rủi ro không phải là bi quan—mà là chuẩn bị phương án dự phòng (contingency) trước khi sự cố xảy ra. Tuần 183 giúp bạn nói về kịch bản giả định thật sắc bén.',
        en: 'Risk analysis is not pessimism—it is building contingencies before trouble strikes. Week 183 trains you to discuss hypothetical scenarios with precision.',
      },
      vocab: [
        { en: 'contingency', ipa: '/kənˈtɪn.dʒən.si/', vi: 'phương án dự phòng (cho tình huống bất ngờ)', example: 'We always keep a contingency budget of ten percent.', exampleVi: 'Chúng tôi luôn giữ ngân sách dự phòng 10%.' },
        { en: 'likelihood', ipa: '/ˈlaɪk.li.hʊd/', vi: 'khả năng xảy ra, xác suất', example: 'The likelihood of a power outage is low, yet the impact is high.', exampleVi: 'Khả năng mất điện thấp, nhưng tác động lại lớn.' },
        { en: 'severity', ipa: '/səˈver.ə.t̬i/', vi: 'mức độ nghiêm trọng', example: 'We rank risks by both likelihood and severity.', exampleVi: 'Ta xếp hạng rủi ro theo cả xác suất và mức độ nghiêm trọng.' },
        { en: 'worst-case scenario', ipa: '/ˌwɝːst.keɪs səˈner.i.oʊ/', vi: 'kịch bản xấu nhất', example: 'In a worst-case scenario, deliveries slip by five days.', exampleVi: 'Trong kịch bản xấu nhất, việc giao hàng trễ 5 ngày.' },
        { en: 'exposure', ipa: '/ɪkˈspoʊ.ʒɚ/', vi: 'mức độ phơi nhiễm rủi ro, rủi ro gánh chịu', example: 'Splitting orders across two suppliers reduces our exposure.', exampleVi: 'Chia đơn hàng cho hai nhà cung cấp giúp giảm mức độ rủi ro gánh chịu.' },
      ],
      patterns: [
        {
          en: 'Supposing [our primary vendor misses the deadline], what is our contingency?',
          vi: 'Giả sử [nhà cung cấp chính trễ hạn], phương án dự phòng của ta là gì?',
          note: { vi: '"Supposing..." là cách mở kịch bản giả định rất tự nhiên.', en: '"Supposing..." cleanly introduces a hypothetical test.' },
        },
        {
          en: 'Even in a worst-case scenario, we can limit our exposure by [capping orders].',
          vi: 'Ngay cả trong kịch bản xấu nhất, ta vẫn giới hạn được rủi ro bằng cách [giới hạn lượng đơn].',
        },
      ],
      pronunciation: [
        {
          sound: 'severity /səˈver.ə.t̬i/',
          ipa: '/səˈver.ə.t̬i/',
          tip: { vi: 'Nhấn âm 2 VER: suh-VER-uh-tee.', en: 'Stress VER: suh-VER-uh-tee.' },
          example: 'severity · likelihood',
        },
        {
          sound: 'contingency /kənˈtɪn.dʒən.si/',
          ipa: '/kənˈtɪn.dʒən.si/',
          tip: { vi: 'Nhấn âm 2 TIN: kuhn-TIN-juhn-see.', en: 'Stress TIN: kuhn-TIN-juhn-see.' },
          example: 'contingency · exposure',
        },
      ],
      audioLines: [
        'Good risk analysis separates low-probability worries from real operational threats.',
        'We evaluate every scenario on two axes: likelihood and severity.',
        'Supposing a key supplier delays shipment, our contingency is switching to a local backup.',
        'Mapping the worst-case scenario early lets teams limit exposure calmly.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và chú ý trọng âm "severity", "contingency", "exposure".', en: 'Listen to the 4 lines, noting stress on "severity", "contingency", and "exposure".' },
        { vi: 'Thu âm 2 câu đặt giả định bằng "Supposing..." và nêu "contingency".', en: 'Record 2 sentences posing a "Supposing..." scenario and a contingency.' },
      ],
      voicePromptEn: 'Supposing traffic triples overnight, our contingency is shifting static assets to a backup server.',
      voicePromptVi: 'Giả sử lưu lượng tăng gấp ba qua đêm, phương án dự phòng của ta là chuyển tài nguyên sang máy chủ dự phòng.',
      nextDayTeaser: { vi: 'Ngày 2: Phân tích đánh giá Ma trận Rủi ro (High impact vs. Low probability)!', en: 'Day 2: Evaluating a Risk Matrix in a team meeting!' },
    },
    {
      dayNumber: 2,
      slug: 'weighing-probability-and-impact',
      title: { vi: 'Đánh giá Xác suất & Mức độ Tác động', en: 'Weighing Probability vs. Impact' },
      subtitle: { vi: 'remote possibility, probable, buffer, threshold, trigger point', en: 'Focus preparation on high-impact risks without over-engineering' },
      goal: {
        vi: 'Nghe hiểu cuộc họp rà soát rủi ro, phân biệt rủi ro "khó xảy ra nhưng nặng" với "rủi ro thường xuyên nhưng nhẹ".',
        en: 'Understand a risk-review meeting distinguishing high-impact tail risks from minor, frequent hiccups.',
      },
      intro: {
        vi: 'Ta không thể chuẩn bị cho mọi rủi ro nhỏ trên đời. Hôm nay bạn sẽ nghe Rachel và Khải đặt ngưỡng kích hoạt (threshold) và vùng đệm (buffer) cho dự án ra mắt.',
        en: 'You cannot engineer against every tiny risk. Today Rachel and Khai set thresholds and buffers for an upcoming product launch.',
      },
      vocab: [
        { en: 'buffer', ipa: '/ˈbʌf.ɚ/', vi: 'vùng đệm (thời gian/ngân sách dự phòng)', example: 'Adding a three-day buffer absorbed the unexpected review delay.', exampleVi: 'Thêm vùng đệm 3 ngày đã gánh được phần chậm trễ khâu duyệt.' },
        { en: 'threshold', ipa: '/ˈθreʃ.hoʊld/', vi: 'ngưỡng (vượt qua mức này sẽ hành động)', example: 'If error rates cross the two-percent threshold, we pause the rollout.', exampleVi: 'Nếu tỷ lệ lỗi vượt ngưỡng 2%, ta tạm dừng triển khai.' },
        { en: 'remote', ipa: '/rɪˈmoʊt/', vi: 'mong manh, rất ít khả năng xảy ra', example: 'The chance of a full outage is remote, though we still back up daily.', exampleVi: 'Khả năng sập toàn bộ rất mong manh, nhưng ta vẫn sao lưu hàng ngày.' },
        { en: 'probable', ipa: '/ˈprɑː.bə.bəl/', vi: 'có khả năng cao xảy ra', example: 'Minor delays during customs clearance are probable.', exampleVi: 'Chậm trễ nhỏ khi thông quan là điều có khả năng cao xảy ra.' },
        { en: 'fall back on', ipa: '/fɔːl bæk ɑːn/', vi: 'dựa vào, dùng tới (phương án B khi phương án A hỏng)', example: 'If the live stream drops, we can fall back on a pre-recorded demo.', exampleVi: 'Nếu phát trực tiếp rớt mạng, ta có thể dùng bản demo quay sẵn.' },
      ],
      patterns: [
        {
          en: 'While the odds of [X] are remote, the severity warrants [a simple fallback].',
          vi: 'Dù xác suất của [X] rất thấp, mức độ nghiêm trọng vẫn đáng để có [phương án dự phòng đơn giản].',
          note: { vi: 'Cách cân bằng giữa lo xa vừa đủ và không làm quá.', en: 'Balances prudence with practicality.' },
        },
        {
          en: 'Should [wait times] cross [our five-minute threshold], we will trigger [the backup queue].',
          vi: 'Nếu [thời gian chờ] vượt [ngưỡng 5 phút], ta sẽ kích hoạt [hàng đợi dự phòng].',
        },
      ],
      pronunciation: [
        {
          sound: 'threshold /ˈθreʃ.hoʊld/',
          ipa: '/ˈθreʃ.hoʊld/',
          tip: { vi: 'Âm đầu /θ/ thổi nhẹ rồi sang /r/: THRESH-hohld.', en: 'Crisp /θr/ cluster: THRESH-hohld.' },
          example: 'threshold · buffer',
        },
        {
          sound: 'probable /ˈprɑː.bə.bəl/',
          ipa: '/ˈprɑː.bə.bəl/',
          tip: { vi: 'Nhấn âm đầu PRA: PRA-buh-buhl.', en: 'Stress PRA: PRA-buh-buhl.' },
          example: 'probable · remote',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Rachel', text: 'Let us review the risk list for next week’s live product event.' },
        { speaker: 'B', speakerLabel: 'Khai', text: 'Sure. A minor audio glitch is pretty probable, so we built in a fifteen-minute buffer before going live.' },
        { speaker: 'A', speakerLabel: 'Rachel', text: 'Smart. What about the internet dropping completely?' },
        { speaker: 'B', speakerLabel: 'Khai', text: 'The odds are remote, yet the severity is huge—so we can fall back on a cellular hotspot and a recorded demo.' },
        { speaker: 'A', speakerLabel: 'Rachel', text: 'When do we switch to the recorded demo?' },
        { speaker: 'B', speakerLabel: 'Khai', text: 'Our threshold is two minutes of downtime. If we hit that, we switch immediately.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi kiểm tra.', en: 'Listen to the dialogue and answer the 3 quiz questions.' },
        { vi: 'Thu âm câu đặt ngưỡng kích hoạt dùng "threshold" và "fall back on".', en: 'Record a sentence using "threshold" and "fall back on".' },
      ],
      voicePromptEn: 'If latency crosses our two-second threshold, we will fall back on the cached version.',
      voicePromptVi: 'Nếu độ trễ vượt ngưỡng hai giây, ta sẽ chuyển sang dùng phiên bản lưu đệm.',
      nextDayTeaser: { vi: 'Ngày 3: Đảo ngữ câu điều kiện (Were we to / Had we / Should this happen)!', en: 'Day 3: Formal inverted conditionals for executive briefings!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại giữa Rachel và Khải rồi chọn đáp án đúng.', en: 'Listen to Rachel and Khai and choose the correct answer.' },
        items: [
          {
            id: 'w183d2-q1',
            question: { vi: 'Rủi ro nào được đánh giá là "có khả năng cao" (probable)?', en: 'Which risk is rated as probable?' },
            options: ['A full internet outage', 'A minor audio glitch', 'The venue closing'],
            correctIndex: 1,
            explanation: { vi: 'Khải nói lỗi âm thanh nhỏ có khả năng cao xảy ra nên họ đã thêm vùng đệm 15 phút.', en: 'Khai says a minor audio glitch is pretty probable.' },
          },
          {
            id: 'w183d2-q2',
            question: { vi: 'Nếu mất mạng hoàn toàn, họ có thể dựa vào phương án dự phòng nào?', en: 'What can they fall back on if the internet drops completely?' },
            options: ['Canceling the event', 'A cellular hotspot and a recorded demo', 'Mailing slides afterward'],
            correctIndex: 1,
            explanation: { vi: 'Họ chuẩn bị bộ phát 4G/5G và bản demo quay sẵn.', en: 'They have a cellular hotspot and a recorded demo.' },
          },
          {
            id: 'w183d2-q3',
            question: { vi: 'Ngưỡng (threshold) để chuyển sang bản demo quay sẵn là bao lâu?', en: 'What is the threshold for switching to the recorded demo?' },
            options: ['30 seconds', 'Two minutes of downtime', 'Ten minutes'],
            correctIndex: 1,
            explanation: { vi: 'Nếu mất kết nối chạm ngưỡng 2 phút, họ sẽ chuyển ngay.', en: 'Two minutes of downtime is the threshold.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'inverted-conditionals-and-foresight',
      title: { vi: 'Câu điều kiện đảo ngữ trang trọng (Were we to / Had we)', en: 'Formal Conditionals: "Were We To" & "Had We"' },
      subtitle: { vi: 'were we to, should this occur, had we, in hindsight, avert', en: 'Sound poised and executive when discussing hypotheticals' },
      goal: {
        vi: 'Nghe hiểu và sử dụng cấu trúc đảo ngữ điều kiện B2 ("Were we to...", "Should X happen...", "Had we...") trong phân tích rủi ro và hậu kiểm.',
        en: 'Understand and use inverted conditionals ("Were we to...", "Should...", "Had we...") in risk briefings and post-mortems.',
      },
      intro: {
        vi: 'Thay vì chỉ dùng "If we...", cấu trúc đảo ngữ như "Were we to delay..." hay "Had we checked earlier..." giúp câu nói của bạn gọn, trang trọng và rất chuẩn B2.',
        en: 'Moving beyond "If we..." to inverted conditionals like "Were we to..." or "Had we..." gives your risk briefings a crisp, executive polish.',
      },
      vocab: [
        { en: 'in hindsight', ipa: '/ɪn ˈhaɪnd.saɪt/', vi: 'nhìn lại sau khi chuyện đã xảy ra', example: 'In hindsight, we should have run a load test before the sale.', exampleVi: 'Nhìn lại mới thấy đáng lẽ ta nên kiểm thử tải trước đợt giảm giá.' },
        { en: 'avert', ipa: '/əˈvɝːt/', vi: 'ngăn chặn, né tránh được (thảm họa/sự cố)', example: 'Early alerts helped us avert a major service outage.', exampleVi: 'Cảnh báo sớm giúp chúng tôi ngăn chặn được một sự cố sập hệ thống lớn.' },
        { en: 'oversight', ipa: '/ˈoʊ.vɚ.saɪt/', vi: 'sự sơ suất bỏ sót; hoặc sự giám sát', example: 'Missing that clause was an honest oversight, not intentional.', exampleVi: 'Bỏ sót điều khoản đó là một sơ suất vô tình.' },
        { en: 'feasible', ipa: '/ˈfiː.zə.bəl/', vi: 'khả thi về mặt thực tế', example: 'Keeping two full teams on standby is not financially feasible.', exampleVi: 'Giữ hai nhóm trực toàn thời gian là không khả thi về tài chính.' },
      ],
      patterns: [
        {
          en: 'Were we to [launch without a backup], our exposure would [double].',
          vi: 'Nếu chúng ta [ra mắt mà không có dự phòng], mức rủi ro sẽ [tăng gấp đôi].',
          note: { vi: 'Đảo ngữ loại 2 ("Were + S + to V") trang trọng hơn "If we launched...".', en: 'Formal Type 2 conditional for hypothetical future risks.' },
        },
        {
          en: 'Had we [tested the link earlier], we would have averted [the delay].',
          vi: 'Giá như ta [kiểm tra đường dẫn sớm hơn], ta đã tránh được [sự chậm trễ].',
        },
      ],
      pronunciation: [
        {
          sound: 'avert /əˈvɝːt/',
          ipa: '/əˈvɝːt/',
          tip: { vi: 'Nhấn âm 2 VERT: uh-VURT.', en: 'Stress VERT: uh-VURT.' },
          example: 'avert · in hindsight',
        },
        {
          sound: 'feasible /ˈfiː.zə.bəl/',
          ipa: '/ˈfiː.zə.bəl/',
          tip: { vi: 'Nhấn âm đầu FEE, âm /z/ giữa: FEE-zuh-buhl.', en: 'Stress FEE: FEE-zuh-buhl.' },
          example: 'feasible · oversight',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Ben', text: 'Looking back at last week’s campaign launch, what is our biggest lesson?' },
        { speaker: 'B', speakerLabel: 'Hana', text: 'In hindsight, leaving the coupon limit unchecked was an oversight.' },
        { speaker: 'A', speakerLabel: 'Ben', text: 'Agreed. Had we set a daily cap beforehand, we would have averted the budget overrun.' },
        { speaker: 'B', speakerLabel: 'Hana', text: 'Now looking ahead: were we to run a similar promo next month, what changes?' },
        { speaker: 'A', speakerLabel: 'Ben', text: 'We add an automated spending threshold. Should traffic spike again, alerts fire immediately.' },
        { speaker: 'B', speakerLabel: 'Hana', text: 'That is both feasible and easy to maintain.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi kiểm tra.', en: 'Listen to the dialogue and complete the 3 quiz questions.' },
        { vi: 'Thu âm 1 câu dùng "Were we to..." hoặc "Had we...".', en: 'Record a sentence using "Were we to..." or "Had we...".' },
      ],
      voicePromptEn: 'Had we set a spending threshold earlier, we would have averted the budget overrun.',
      voicePromptVi: 'Giá như ta đặt ngưỡng chi tiêu sớm hơn, ta đã tránh được việc vượt ngân sách.',
      nextDayTeaser: { vi: 'Ngày 4: So sánh hai rủi ro — Rủi ro hành động vs. Rủi ro đứng yên!', en: 'Day 4: Weighing the risk of acting vs. the risk of waiting!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại giữa Ben và Hana rồi chọn đáp án đúng.', en: 'Listen to Ben and Hana and choose the correct answer.' },
        items: [
          {
            id: 'w183d3-q1',
            question: { vi: 'Sơ suất (oversight) trong đợt ra mắt chiến dịch tuần trước là gì?', en: 'What was the oversight during last week’s campaign launch?' },
            options: ['Leaving the coupon limit unchecked', 'Sending emails too early', 'Using the wrong logo'],
            correctIndex: 0,
            explanation: { vi: 'Họ đã để sót việc giới hạn mã giảm giá (coupon limit).', en: 'They left the coupon limit unchecked.' },
          },
          {
            id: 'w183d3-q2',
            question: { vi: 'Nếu đặt giới hạn theo ngày từ trước, họ đã tránh được điều gì?', en: 'What would they have averted by setting a daily cap?' },
            options: ['Low click rates', 'A budget overrun', 'Customer complaints'],
            correctIndex: 1,
            explanation: { vi: 'Họ đã tránh được việc vượt ngân sách (budget overrun).', en: 'They would have averted the budget overrun.' },
          },
          {
            id: 'w183d3-q3',
            question: { vi: 'Giải pháp cho tháng tới nếu lưu lượng tăng vọt là gì?', en: 'What is the fix for next month if traffic spikes?' },
            options: ['Automated spending threshold alerts', 'Hiring two more marketers', 'Removing all discounts'],
            correctIndex: 0,
            explanation: { vi: 'Họ sẽ thêm ngưỡng chi tiêu tự động để cảnh báo bật lên ngay.', en: 'They will add an automated spending threshold that fires alerts.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'pre-mortem-risk-brainstorming',
      title: { vi: 'Kỹ thuật Pre-mortem: Hình dung thất bại trước khi làm', en: 'Running a Pre-Mortem Before Launch' },
      subtitle: { vi: 'pre-mortem, single point of failure, blind spot, resilient, safeguard', en: 'Spot fragile points while there is still time to fix them' },
      goal: {
        vi: 'Nghe hiểu cách tổ chức một buổi Pre-mortem ("Giả sử 6 tháng nữa dự án thất bại, tại sao?") để tìm điểm yếu chí tử.',
        en: 'Run or participate in a pre-mortem ("Imagine this failed—what went wrong?") to catch single points of failure.',
      },
      intro: {
        vi: 'Post-mortem là mổ xẻ sau khi thất bại; còn Pre-mortem là giả vờ dự án đã thất bại ngay hôm nay để tìm ra điểm yếu trước khi quá muộn.',
        en: 'A post-mortem happens after failure; a pre-mortem imagines failure today so you can fix weak links before launch.',
      },
      vocab: [
        { en: 'pre-mortem', ipa: '/ˌpriːˈmɔːr.t̬əm/', vi: 'buổi phân tích giả định thất bại trước khi triển khai', example: 'A twenty-minute pre-mortem saved us from a messy launch.', exampleVi: 'Buổi pre-mortem 20 phút đã cứu chúng tôi khỏi một đợt ra mắt lộn xộn.' },
        { en: 'single point of failure', ipa: '/ˌsɪŋ.ɡəl pɔɪnt ʌv ˈfeɪl.jɚ/', vi: 'điểm yếu đơn lẻ (nếu hỏng là cả hệ thống sụp)', example: 'Having only one person know the password is a single point of failure.', exampleVi: 'Chỉ có một người biết mật khẩu là điểm yếu đơn lẻ cực kỳ nguy hiểm.' },
        { en: 'resilient', ipa: '/rɪˈzɪl.jənt/', vi: 'bền bỉ, có khả năng chống chịu và phục hồi', example: 'Cross-training makes the support team far more resilient.', exampleVi: 'Đào tạo chéo giúp đội hỗ trợ bền bỉ và linh hoạt hơn nhiều.' },
        { en: 'fragile', ipa: '/ˈfrædʒ.əl/', vi: 'mong manh, dễ gãy vỡ khi có biến động', example: 'A schedule with zero buffer is fragile.', exampleVi: 'Một lịch trình không có vùng đệm là lịch trình mong manh.' },
      ],
      patterns: [
        {
          en: 'Imagine it is six months from now and this launch stalled—what was the single point of failure?',
          vi: 'Hãy tưởng tượng 6 tháng nữa đợt ra mắt này bị kẹt—đâu là điểm yếu đơn lẻ gây sụp đổ?',
          note: { vi: 'Câu mở đầu kinh điển cho buổi họp Pre-mortem.', en: 'Classic prompt to kick off a pre-mortem.' },
        },
        {
          en: 'To make the plan more resilient, we should [cross-train a backup lead].',
          vi: 'Để kế hoạch bền bỉ hơn, ta nên [đào tạo chéo một người dự phòng].',
        },
      ],
      pronunciation: [
        {
          sound: 'resilient /rɪˈzɪl.jənt/',
          ipa: '/rɪˈzɪl.jənt/',
          tip: { vi: 'Nhấn âm 2 ZIL: rih-ZIL-yuhnt.', en: 'Stress ZIL: rih-ZIL-yuhnt.' },
          example: 'resilient · fragile',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Linh', text: 'Before we finalize the event plan, let us run a quick ten-minute pre-mortem.' },
        { speaker: 'B', speakerLabel: 'David', text: 'Okay—so we pretend the event went badly and ask why?' },
        { speaker: 'A', speakerLabel: 'Linh', text: 'Exactly. Imagine it is Monday after the event and registration broke. What is our single point of failure?' },
        { speaker: 'B', speakerLabel: 'David', text: 'Honestly, only one vendor manages the badge printers. If their app crashes, check-in freezes.' },
        { speaker: 'A', speakerLabel: 'Linh', text: 'That does sound fragile. How can we make check-in more resilient?' },
        { speaker: 'B', speakerLabel: 'David', text: 'We can export a PDF attendee list as a contingency so staff can check people in offline.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi kiểm tra.', en: 'Listen to the dialogue and answer the 3 quiz questions.' },
        { vi: 'Thu âm câu hỏi khởi động Pre-mortem hoặc chỉ ra "single point of failure".', en: 'Record a sentence identifying a single point of failure.' },
      ],
      voicePromptEn: 'Having only one person manage client billing is a single point of failure; cross-training makes us resilient.',
      voicePromptVi: 'Chỉ một người phụ trách hóa đơn khách hàng là điểm yếu đơn lẻ; đào tạo chéo giúp ta bền bỉ hơn.',
      nextDayTeaser: { vi: 'Ngày 5: Cấu trúc bài trình bày phân tích rủi ro 45 giây!', en: 'Day 5: Delivering a crisp 45-second risk briefing!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại giữa Linh và David rồi chọn đáp án đúng.', en: 'Listen to Linh and David and choose the correct answer.' },
        items: [
          {
            id: 'w183d4-q1',
            question: { vi: 'Mục đích của buổi "pre-mortem" 10 phút là gì?', en: 'What is the purpose of the ten-minute pre-mortem?' },
            options: ['To celebrate past wins', 'To imagine failure in advance and spot weak links', 'To cut the event budget'],
            correctIndex: 1,
            explanation: { vi: 'Pre-mortem giả định sự cố đã xảy ra để tìm điểm yếu trước khi triển khai.', en: 'It imagines failure in advance to uncover fragile points.' },
          },
          {
            id: 'w183d4-q2',
            question: { vi: 'Điểm yếu đơn lẻ (single point of failure) mà David nhận ra là gì?', en: 'What single point of failure does David identify?' },
            options: ['Too few chairs', 'Only one vendor manages badge printers', 'Catering arriving late'],
            correctIndex: 1,
            explanation: { vi: 'Chỉ có một nhà cung cấp quản lý máy in thẻ tên; nếu app lỗi là khâu check-in đứng hình.', en: 'Only one vendor manages the badge printers.' },
          },
          {
            id: 'w183d4-q3',
            question: { vi: 'Phương án dự phòng giúp khâu check-in bền bỉ hơn là gì?', en: 'What contingency makes check-in more resilient?' },
            options: ['Exporting an offline PDF attendee list', 'Buying ten more printers', 'Closing registration early'],
            correctIndex: 0,
            explanation: { vi: 'Xuất sẵn danh sách khách mời bản PDF để nhân viên check-in ngoại tuyến nếu cần.', en: 'Exporting an offline PDF attendee list.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'delivering-a-balanced-risk-brief',
      title: { vi: 'Trình bày Bản tin Rủi ro cân bằng (Risk Brief)', en: 'Delivering a Balanced Risk Briefing' },
      subtitle: { vi: 'probability, severity, threshold, contingency, resilient', en: 'Present risks without causing panic—and pair every risk with a plan' },
      goal: {
        vi: 'Trình bày một bản tin rủi ro 45 giây theo mạch: Rủi ro chính → Xác suất/Tác động → Ngưỡng kích hoạt → Phương án dự phòng.',
        en: 'Deliver a 45-second risk briefing: Key Risk → Likelihood/Severity → Threshold → Contingency.',
      },
      intro: {
        vi: 'Người trình bày rủi ro giỏi không chỉ gieo nỗi sợ—họ luôn mang theo phương án B gọn gàng. Hôm nay bạn sẽ luyện cấu trúc bản tin rủi ro chuẩn mực.',
        en: 'Great risk communicators never just sound the alarm—they pair every risk with a clear Plan B. Today you will practice a clean risk-briefing structure.',
      },
      vocab: [
        { en: 'mitigation', ipa: '/ˌmɪt̬.əˈɡeɪ.ʃən/', vi: 'biện pháp giảm nhẹ rủi ro', example: 'Each top risk has a named owner and mitigation step.', exampleVi: 'Mỗi rủi ro hàng đầu đều có người phụ trách và bước giảm nhẹ cụ thể.' },
        { en: 'standby', ipa: '/ˈstænd.baɪ/', vi: 'ở trạng thái sẵn sàng ứng cứu', example: 'We have a backup courier on standby for Friday.', exampleVi: 'Chúng tôi có đơn vị giao hàng dự phòng trực sẵn cho thứ Sáu.' },
      ],
      patterns: [
        {
          en: 'Were [X] to happen, the severity would be [high]; therefore, our contingency is [Y].',
          vi: 'Nếu [X] xảy ra, mức độ nghiêm trọng sẽ [cao]; do đó phương án dự phòng của ta là [Y].',
        },
      ],
      pronunciation: [
        {
          sound: 'mitigation /ˌmɪt̬.əˈɡeɪ.ʃən/',
          ipa: '/ˌmɪt̬.əˈɡeɪ.ʃən/',
          tip: { vi: 'Nhấn chính ở GAY: mit-ih-GAY-shuhn.', en: 'Primary stress on GAY: mit-ih-GAY-shuhn.' },
          example: 'mitigation · standby',
        },
      ],
      audioLines: [
        'For next Friday’s migration, our main risk is database slowdown during peak hours.',
        'While the likelihood is low, the severity for checkout would be high.',
        'Were latency to cross our three-second threshold, we would roll back automatically.',
        'We also have two engineers on standby as an added mitigation.',
        'With these buffers in place, the launch plan is resilient.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu và chú ý cách dùng "Were latency to cross...".', en: 'Listen to the 5 lines, noting "Were latency to cross...".' },
        { vi: 'Thu âm bản tin rủi ro 4 câu cho một sự kiện hoặc dự án.', en: 'Record a 4-sentence risk briefing for a project or event.' },
      ],
      voicePromptEn: 'Were latency to cross our threshold, we would roll back immediately with two engineers on standby.',
      voicePromptVi: 'Nếu độ trễ vượt ngưỡng cho phép, ta sẽ quay lui ngay lập tức với hai kỹ sư trực sẵn sàng.',
      nextDayTeaser: { vi: 'Ngày 6: Phản xạ nhanh — phân tích giả định & phương án dự phòng!', en: 'Day 6: Speed drill — hypotheticals and risk mitigation!' },
    },
    {
      dayNumber: 6,
      slug: 'risk-analysis-speed-drill',
      title: { vi: 'Phản xạ nhanh: Giả định & Phương án dự phòng', en: 'Speed Drill: Hypotheticals & Contingencies' },
      subtitle: { vi: 'supposing, threshold, fall back on, were we to, single point of failure', en: 'Think through risk scenarios in 5 seconds' },
      goal: {
        vi: 'Phản xạ nhanh để đặt kịch bản giả định, nêu ngưỡng kích hoạt và đề xuất phương án dự phòng.',
        en: 'Respond rapidly to pose hypotheticals, set thresholds, and propose resilient fallbacks.',
      },
      intro: {
        vi: 'Luyện 5 tình huống phản xạ nhanh về phân tích rủi ro và kịch bản dự phòng.',
        en: 'Practice five rapid-fire risk-analysis and contingency prompts.',
      },
      vocab: [
        { en: 'fail-safe', ipa: '/ˈfeɪl.seɪf/', vi: 'cơ chế an toàn khi có sự cố', example: 'Every automated campaign needs a manual fail-safe.', exampleVi: 'Mọi chiến dịch tự động đều cần một cơ chế an toàn thủ công.' },
      ],
      patterns: [
        {
          en: 'As a fail-safe, we can fall back on [manual approval].',
          vi: 'Như một cơ chế an toàn, ta có thể chuyển sang [duyệt thủ công].',
        },
      ],
      pronunciation: [
        {
          sound: 'exposure /ɪkˈspoʊ.ʒɚ/',
          ipa: '/ɪkˈspoʊ.ʒɚ/',
          tip: { vi: 'Nhấn âm 2 SPO, âm /ʒ/ nhẹ: ik-SPOH-zher.', en: 'Stress SPO: ik-SPOH-zher.' },
          example: 'exposure · fail-safe',
        },
      ],
      audioLines: [
        'In risk discussions, pair every "what if" with a "then we".',
        'Keep thresholds concrete so the team knows exactly when to switch plans.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu phản xạ nhanh bên dưới.', en: 'Complete all 5 speed-drill prompts below.' },
        { vi: 'Kiểm tra lại câu đảo ngữ "Were we to..." và "Had we...".', en: 'Check your inverted conditionals.' },
      ],
      voicePromptEn: 'As a fail-safe, if automated alerts fail, we can fall back on a manual checklist.',
      voicePromptVi: 'Như một cơ chế an toàn, nếu cảnh báo tự động lỗi, ta có thể chuyển sang danh sách kiểm tra thủ công.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai họp rà soát rủi ro trước ngày ra mắt cùng Giám đốc kỹ thuật Chris!', en: 'Day 7: Role-play a pre-launch risk review with Engineering Lead Chris!' },
      speedDrill: [
        {
          id: 'w183-sd1',
          questionEn: 'Ask your team what happens if the main shipping partner goes on strike.',
          questionVi: 'Hỏi nhóm xem chuyện gì xảy ra nếu đối tác giao hàng chính đình công.',
          responseSeconds: 5,
          modelAnswerEn: 'Supposing our main shipping partner goes on strike, what is our contingency?',
          hintVi: 'Dùng "Supposing..." và "contingency".',
        },
        {
          id: 'w183-sd2',
          questionEn: 'State a risk that is unlikely yet serious enough to prepare for.',
          questionVi: 'Nêu một rủi ro ít khả năng xảy ra nhưng đủ nghiêm trọng để chuẩn bị.',
          responseSeconds: 6,
          modelAnswerEn: 'While the likelihood of a server outage is remote, the severity warrants a daily backup.',
          hintVi: 'Dùng "likelihood", "remote", và "severity".',
        },
        {
          id: 'w183-sd3',
          questionEn: 'Use an inverted conditional ("Were we to...") to warn against skipping testing.',
          questionVi: 'Dùng đảo ngữ ("Were we to...") để cảnh báo việc bỏ qua kiểm thử.',
          responseSeconds: 6,
          modelAnswerEn: 'Were we to skip load testing, our exposure to a launch-day crash would double.',
          hintVi: 'Dùng "Were we to..." và "exposure".',
        },
        {
          id: 'w183-sd4',
          questionEn: 'Set a clear threshold for switching to a backup plan.',
          questionVi: 'Đặt một ngưỡng rõ ràng để chuyển sang phương án dự phòng.',
          responseSeconds: 5,
          modelAnswerEn: 'If wait times cross our five-minute threshold, we fall back on the secondary queue.',
          hintVi: 'Dùng "threshold" và "fall back on".',
        },
        {
          id: 'w183-sd5',
          questionEn: 'Reflect on a past mistake using "In hindsight" and "Had we...".',
          questionVi: 'Nhìn lại một lỗi cũ bằng "In hindsight" và "Had we...".',
          responseSeconds: 6,
          modelAnswerEn: 'In hindsight, had we added a two-day buffer, we would have averted the late launch.',
          hintVi: 'Dùng "In hindsight", "Had we...", và "avert".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'pre-launch-risk-review-roleplay',
      title: { vi: 'Nhập vai: Rà soát rủi ro trước giờ G cùng Chris', en: 'Role-Play: Pre-Launch Risk Review with Chris' },
      subtitle: { vi: 'Pre-mortem, Thresholds, Inverted Conditionals & Contingencies', en: 'Stress-test a product launch and lock in resilient fallbacks' },
      goal: {
        vi: 'Cùng Engineering Lead Chris rà soát điểm yếu đơn lẻ, đặt ngưỡng kích hoạt và chốt phương án dự phòng cho ngày ra mắt.',
        en: 'Work with Engineering Lead Chris to spot single points of failure, set thresholds, and lock in contingencies.',
      },
      intro: {
        vi: 'Ngày mai là sự kiện ra mắt lớn. Chris khá tự tin rằng mọi thứ sẽ suôn sẻ, nhưng bạn muốn thực hiện một buổi rà soát rủi ro nhanh để bảo đảm kế hoạch thật bền bỉ.',
        en: 'Tomorrow is a major launch event. Chris is confident everything will go smoothly, and you want a quick risk review to ensure the plan is truly resilient.',
      },
      vocab: [
        { en: 'dress rehearsal', ipa: '/ˈdres rɪˌhɝː.səl/', vi: 'buổi tổng duyệt cuối cùng', example: 'A quick dress rehearsal reveals hidden glitches.', exampleVi: 'Một buổi tổng duyệt nhanh giúp lộ ra các trục trặc ẩn.' },
      ],
      patterns: [
        {
          en: 'Were [X] to fail, [Y] would happen—so let us set [threshold] and fall back on [contingency].',
          vi: 'Nếu [X] gặp sự cố, [Y] sẽ xảy ra—nên hãy đặt [ngưỡng] và dùng [phương án dự phòng].',
        },
      ],
      pronunciation: [
        {
          sound: 'resilient /rɪˈzɪl.jənt/',
          ipa: '/rɪˈzɪl.jənt/',
          tip: { vi: 'Nhấn rõ "resilient", "threshold", "contingency".', en: 'Articulate "resilient", "threshold", and "contingency".' },
          example: 'resilient · threshold · contingency',
        },
      ],
      audioLines: [
        'Invite Chris into a calm pre-mortem mindset.',
        'Identify the single point of failure, use an inverted conditional, and agree on a clear threshold.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 4 lượt hội thoại với Chris.', en: 'Complete all 4 learner turns with Chris.' },
        { vi: 'Tự chấm điểm theo 3 tiêu chí rubric.', en: 'Self-assess against the 3 rubric criteria.' },
      ],
      voicePromptEn: 'Were the payment gateway to slow down, our threshold is two minutes before falling back on manual invoices.',
      voicePromptVi: 'Nếu cổng thanh toán chậm lại, ngưỡng của ta là hai phút trước khi chuyển sang xuất hóa đơn thủ công.',
      nextDayTeaser: { vi: 'Tuần 184: Tóm tắt đa chiều các quan điểm phức tạp!', en: 'Week 184: Summarizing Complex Viewpoints!' },
      rolePlay: {
        scenario: { vi: 'Họp rà soát rủi ro trước ngày ra mắt sản phẩm lớn cùng Engineering Lead Chris.', en: 'Pre-launch risk review with Engineering Lead Chris.' },
        partnerName: 'Chris',
        learnerRole: 'Launch Coordinator',
        lines: [
          { speaker: 'partner', en: 'Everything passed our tests today—I think tomorrow’s launch will be smooth sailing.', vi: 'Mọi thứ hôm nay đều vượt qua bài kiểm tra rồi—tôi nghĩ ngày mai ra mắt sẽ thuận buồm xuôi gió thôi.' },
          { speaker: 'learner', en: 'That is great news. Just to run a five-minute pre-mortem, supposing traffic triples right at noon, where is our single point of failure?', vi: 'Tin tuyệt quá. Chỉ để làm nhanh một buổi pre-mortem 5 phút, giả sử lưu lượng tăng gấp ba đúng buổi trưa, điểm yếu đơn lẻ của ta nằm ở đâu?', hint: { vi: 'Mở đầu "pre-mortem", "supposing...", và "single point of failure".', en: 'Suggest a quick pre-mortem and ask about a single point of failure.' } },
          { speaker: 'partner', en: 'Hmm, probably our email confirmation service. It is third-party, though the odds of it crashing are pretty remote.', vi: 'Ừm, có lẽ là dịch vụ gửi email xác nhận. Đó là bên thứ ba, nhưng khả năng nó sập khá thấp.' },
          { speaker: 'learner', en: 'Even if the likelihood is remote, the severity for new buyers would be high. Were it to stall during peak hour, what is our contingency?', vi: 'Ngay cả khi xác suất thấp, mức độ nghiêm trọng với khách mới sẽ cao. Nếu nó bị nghẽn vào giờ cao điểm, phương án dự phòng của ta là gì?', hint: { vi: 'Đối chiếu "likelihood" vs "severity" + dùng đảo ngữ "Were it to...".', en: 'Contrast likelihood and severity, then use "Were it to...".' } },
          { speaker: 'partner', en: 'We could queue emails locally and show an instant confirmation screen on the website instead.', vi: 'Ta có thể xếp hàng email ở máy chủ nội bộ và hiển thị ngay màn hình xác nhận trên website thay thế.' },
          { speaker: 'learner', en: 'Smart. Let us set a clear threshold: if delivery delays cross two minutes, we fall back on the on-screen confirmation automatically.', vi: 'Rất hay. Hãy đặt một ngưỡng rõ ràng: nếu thời gian gửi vượt 2 phút, ta tự động chuyển sang xác nhận ngay trên màn hình.', hint: { vi: 'Chốt "threshold" và "fall back on".', en: 'Set a concrete threshold and fallback trigger.' } },
          { speaker: 'partner', en: 'Done. Anything else we missed in hindsight from last quarter’s launch?', vi: 'Xong. Nhìn lại đợt ra mắt quý trước, còn điều gì ta đã bỏ sót không?' },
          { speaker: 'learner', en: 'Yes—had we added a thirty-minute buffer before the live demo last time, we would have averted the audio rush. Let us keep that buffer tomorrow so the plan stays resilient.', vi: 'Có—giá như lần trước ta thêm vùng đệm 30 phút trước phần demo trực tiếp, ta đã tránh được sự cập rập âm thanh. Ngày mai hãy giữ vùng đệm đó để kế hoạch thật bền bỉ.', hint: { vi: 'Dùng "Had we..." + "avert" + "buffer" + "resilient".', en: 'Use "Had we..." to apply a past lesson and keep a buffer.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w183-c1', label: { vi: 'Đặt kịch bản giả định & đánh giá xác suất/tác động', en: 'Hypotheticals & likelihood/severity' }, description: { vi: 'Dùng chuẩn "pre-mortem", "supposing", "likelihood", "severity".', en: 'Framed hypotheticals and weighed likelihood vs. severity.' }, maxPoints: 5 },
        { id: 'w183-c2', label: { vi: 'Dùng câu điều kiện đảo ngữ B2 chính xác', en: 'Accurate inverted conditionals' }, description: { vi: 'Sử dụng tự nhiên "Were it to..." và "Had we...".', en: 'Used "Were it to..." and "Had we..." naturally.' }, maxPoints: 5 },
        { id: 'w183-c3', label: { vi: 'Đặt ngưỡng kích hoạt & phương án dự phòng rõ ràng', en: 'Clear thresholds & contingencies' }, description: { vi: 'Chốt được "threshold", "fall back on", "buffer".', en: 'Defined actionable thresholds and resilient fallbacks.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_184 = buildWeekLessons({
  weekNumber: 184,
  level: 'Level B1→B2',
  weekTitleVi: 'Tóm tắt đa chiều các quan điểm phức tạp',
  weekTitleEn: 'Summarizing Complex Viewpoints',
  days: [
    {
      dayNumber: 1,
      slug: 'distilling-core-tensions-neutrally',
      title: { vi: 'Chắt lọc điểm cốt lõi & Trung lập hóa bất đồng', en: 'Distilling Core Tensions Neutrally' },
      subtitle: { vi: 'distill, consensus, divergence, neutral, crux', en: 'Summarize what people actually agree and disagree on without taking sides' },
      goal: {
        vi: 'Tóm tắt ngắn gọn (distill) cuộc tranh luận dài thành phần đồng thuận (consensus) và điểm khác biệt cốt lõi (crux) một cách trung lập.',
        en: 'Distill a long debate into points of consensus and the core divergence neutrally.',
      },
      intro: {
        vi: 'Trong các cuộc họp đông người, ai tóm tắt được vấn đề rõ ràng nhất sẽ là người dẫn dắt cuộc chơi. Tuần 184 giúp bạn tổng hợp đa chiều các quan điểm phức tạp.',
        en: 'In crowded meetings, the person who summarizes the room best shapes the decision. Week 184 trains you to synthesize competing viewpoints neutrally.',
      },
      vocab: [
        { en: 'distill', ipa: '/dɪˈstɪl/', vi: 'chắt lọc (ý chính từ nhiều thông tin)', example: 'Let me distill our forty-minute debate into two key questions.', exampleVi: 'Hãy để tôi chắt lọc cuộc tranh luận 40 phút thành hai câu hỏi chính.' },
        { en: 'consensus', ipa: '/kənˈsen.səs/', vi: 'sự đồng thuận chung', example: 'There is broad consensus on the goal, even if methods differ.', exampleVi: 'Có sự đồng thuận rộng rãi về mục tiêu, dù cách làm khác nhau.' },
        { en: 'divergence', ipa: '/dɪˈvɝː.dʒəns/', vi: 'sự phân kỳ, chỗ tách nhánh bất đồng', example: 'The main divergence is over whether to launch globally or regionally.', exampleVi: 'Điểm khác biệt chính nằm ở việc ra mắt toàn cầu hay theo từng vùng.' },
        { en: 'crux', ipa: '/krʌks/', vi: 'điểm mấu chốt, nút thắt cốt lõi', example: 'The crux of the issue is not budget—it is staffing capacity.', exampleVi: 'Điểm mấu chốt của vấn đề không phải ngân sách—mà là năng lực nhân sự.' },
        { en: 'neutral', ipa: '/ˈnuː.trəl/', vi: 'trung lập, không thiên vị', example: 'Keep your summary neutral so both sides feel represented.', exampleVi: 'Giữ bản tóm tắt trung lập để cả hai phía đều thấy mình được đại diện.' },
      ],
      patterns: [
        {
          en: 'To distill what we have heard, there is consensus on [A], while the main divergence is over [B].',
          vi: 'Chắt lọc lại những gì chúng ta vừa nghe, mọi người đồng thuận về [A], còn điểm khác biệt chính là về [B].',
          note: { vi: 'Câu mẫu vàng để tóm tắt cuộc họp sau 20 phút tranh luận.', en: 'Gold-standard synthesis opener after a long debate.' },
        },
        {
          en: 'The crux of the disagreement seems to be [timing rather than direction].',
          vi: 'Điểm mấu chốt của sự bất đồng dường như là [thời điểm chứ không phải hướng đi].',
        },
      ],
      pronunciation: [
        {
          sound: 'consensus /kənˈsen.səs/',
          ipa: '/kənˈsen.səs/',
          tip: { vi: 'Nhấn âm 2 SEN: kuhn-SEN-suhs.', en: 'Stress SEN: kuhn-SEN-suhs.' },
          example: 'consensus · divergence',
        },
        {
          sound: 'crux /krʌks/',
          ipa: '/krʌks/',
          tip: { vi: 'Một âm tiết gọn, bật rõ /ks/ cuối: KRUHKS.', en: 'Crisp final /ks/: KRUHKS.' },
          example: 'crux · distill',
        },
      ],
      audioLines: [
        'When a meeting gets messy, resist the urge to add a fourth opinion.',
        'Instead, pause and distill the room into two clear buckets.',
        'Start with where everyone has already reached consensus.',
        'Then name the crux of the divergence neutrally, without favoring one speaker.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và chú ý trọng âm "consensus", "divergence", "distill".', en: 'Listen to the 4 lines, noting stress on "consensus", "divergence", and "distill".' },
        { vi: 'Thu âm câu tóm tắt điểm đồng thuận và điểm khác biệt cốt lõi.', en: 'Record a sentence summarizing consensus and divergence.' },
      ],
      voicePromptEn: 'To distill what we have heard, there is broad consensus on the goal, while the crux of our divergence is timing.',
      voicePromptVi: 'Chắt lọc lại những gì đã nghe, ta có đồng thuận rộng rãi về mục tiêu, còn mấu chốt khác biệt nằm ở thời điểm.',
      nextDayTeaser: { vi: 'Ngày 2: Đối chiếu hai góc nhìn đối lập bằng "Whereas / On the one hand"!', en: 'Day 2: Contrasting competing viewpoints fairly!' },
    },
    {
      dayNumber: 2,
      slug: 'contrasting-competing-perspectives',
      title: { vi: 'Đối chiếu các góc nhìn đối lập một cách công bằng', en: 'Contrasting Competing Viewpoints Fairly' },
      subtitle: { vi: 'whereas, camp, prioritize, merit, reconcile', en: 'Represent two or three camps accurately side by side' },
      goal: {
        vi: 'Nghe hiểu cách tóm tắt lại quan điểm của hai nhóm (camps) đối lập sao cho cả hai bên đều công nhận là chính xác.',
        en: 'Summarize two opposing camps fairly so each side feels accurately understood.',
      },
      intro: {
        vi: 'Khi Sales muốn tính năng mới ngay còn Engineering muốn trả nợ kỹ thuật, hai bên dễ hiểu nhầm động cơ của nhau. Hôm nay bạn sẽ nghe Mai tổng hợp hai luồng ý kiến đó.',
        en: 'When Sales wants new features and Engineering wants stability, each side can misread the other. Today Mai synthesizes both camps fairly.',
      },
      vocab: [
        { en: 'whereas', ipa: '/ˌwerˈæz/', vi: 'trong khi đó (đối chiếu hai vế ngang hàng)', example: 'Sales prioritizes speed, whereas engineering prioritizes system stability.', exampleVi: 'Kinh doanh ưu tiên tốc độ, trong khi kỹ thuật ưu tiên sự ổn định hệ thống.' },
        { en: 'camp', ipa: '/kæmp/', vi: 'phe, nhóm quan điểm', example: 'Both camps want the company to grow, just through different levers.', exampleVi: 'Cả hai nhóm quan điểm đều muốn công ty phát triển, chỉ khác công cụ ưu tiên.' },
        { en: 'reconcile', ipa: '/ˈrek.ən.saɪl/', vi: 'hòa giải, dung hòa (hai ý kiến tưởng chừng trái ngược)', example: 'Can we reconcile the need for speed with our quality standards?', exampleVi: 'Ta có thể dung hòa nhu cầu tốc độ với tiêu chuẩn chất lượng không?' },
        { en: 'valid', ipa: '/ˈvæl.ɪd/', vi: 'có cơ sở, đáng ghi nhận', example: 'Both teams raised valid points about Q4 capacity.', exampleVi: 'Cả hai nhóm đều nêu ra những điểm có cơ sở về năng lực quý 4.' },
      ],
      patterns: [
        {
          en: 'One camp emphasizes [A], whereas the other camp is focused on [B].',
          vi: 'Một nhóm nhấn mạnh [A], trong khi nhóm kia tập trung vào [B].',
          note: { vi: '"whereas" giúp đặt hai quan điểm ngang hàng, không thiên vị.', en: '"whereas" balances two perspectives neutrally.' },
        },
        {
          en: 'Both points are valid—the real question is how we reconcile them.',
          vi: 'Cả hai điểm đều có cơ sở—câu hỏi thực sự là làm sao dung hòa chúng.',
        },
      ],
      pronunciation: [
        {
          sound: 'reconcile /ˈrek.ən.saɪl/',
          ipa: '/ˈrek.ən.saɪl/',
          tip: { vi: 'Nhấn âm đầu REK: REK-uhn-syl.', en: 'Stress REK: REK-uhn-syl.' },
          example: 'reconcile · whereas',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Tom', text: 'That meeting got tense. Sales wants custom pricing next week, and Engineering says no way.' },
        { speaker: 'B', speakerLabel: 'Mai', text: 'Let us step back and look at both camps fairly.' },
        { speaker: 'A', speakerLabel: 'Tom', text: 'Fairly? They sounded completely opposite.' },
        { speaker: 'B', speakerLabel: 'Mai', text: 'Sales is focused on closing three enterprise deals this month, whereas Engineering is protecting billing reliability before audit.' },
        { speaker: 'A', speakerLabel: 'Tom', text: 'Okay, when you put it like that, both points are valid.' },
        { speaker: 'B', speakerLabel: 'Mai', text: 'Right. Now we can reconcile them—maybe Engineering builds a manual workaround just for those three deals.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi kiểm tra.', en: 'Listen to the dialogue and answer the 3 quiz questions.' },
        { vi: 'Thu âm câu đối chiếu hai góc nhìn dùng "whereas" và "reconcile".', en: 'Record a balanced contrast using "whereas" and "reconcile".' },
      ],
      voicePromptEn: 'Sales is focused on closing Q3 deals, whereas Engineering is protecting reliability; let us reconcile both goals.',
      voicePromptVi: 'Kinh doanh tập trung chốt hợp đồng quý 3, trong khi Kỹ thuật bảo vệ độ ổn định; hãy dung hòa cả hai mục tiêu.',
      nextDayTeaser: { vi: 'Ngày 3: Tổng hợp báo cáo & bài viết đa nguồn (Synthesizing Sources)!', en: 'Day 3: Synthesizing multiple reports without listing them one by one!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại giữa Tom và Mai rồi chọn đáp án đúng.', en: 'Listen to Tom and Mai and choose the correct answer.' },
        items: [
          {
            id: 'w184d2-q1',
            question: { vi: 'Nhóm Sales đang tập trung vào mục tiêu gì?', en: 'What is the Sales camp focused on?' },
            options: ['Passing a financial audit', 'Closing three enterprise deals this month', 'Hiring more engineers'],
            correctIndex: 1,
            explanation: { vi: 'Sales muốn chốt ba hợp đồng doanh nghiệp trong tháng này.', en: 'Sales is focused on closing three enterprise deals this month.' },
          },
          {
            id: 'w184d2-q2',
            question: { vi: 'Nhóm Engineering đang bảo vệ điều gì?', en: 'What is Engineering protecting?' },
            options: ['Marketing budgets', 'Billing reliability before an audit', 'Office space'],
            correctIndex: 1,
            explanation: { vi: 'Kỹ thuật muốn bảo vệ độ ổn định hệ thống thanh toán trước kỳ kiểm toán.', en: 'Engineering is protecting billing reliability before an audit.' },
          },
          {
            id: 'w184d2-q3',
            question: { vi: 'Mai gợi ý cách dung hòa (reconcile) nào?', en: 'How does Mai suggest reconciling both sides?' },
            options: ['Delaying the audit', 'A manual workaround just for those three deals', 'Canceling custom pricing'],
            correctIndex: 1,
            explanation: { vi: 'Làm giải pháp thủ công tạm thời chỉ cho 3 hợp đồng đó.', en: 'Building a manual workaround just for those three deals.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'synthesizing-multiple-sources',
      title: { vi: 'Tổng hợp thông tin từ nhiều nguồn (Synthesis)', en: 'Synthesizing Multiple Perspectives & Sources' },
      subtitle: { vi: 'synthesize, thread, overlap, nuance, overarching', en: 'Weave 3+ viewpoints into themes instead of a dry list' },
      goal: {
        vi: 'Nghe hiểu cách nhóm các ý kiến hoặc báo cáo rời rạc thành 2–3 chủ đề lớn (themes) có sợi dây liên kết.',
        en: 'Group multiple scattered viewpoints or reports into clear overarching themes rather than listing them sequentially.',
      },
      intro: {
        vi: 'Tóm tắt kiểu "Anh A nói..., chị B nói..., báo cáo C nói..." rất dễ gây buồn ngủ. Tổng hợp (synthesis) là gom chúng theo chủ đề chung và điểm khác biệt.',
        en: 'Listing "Person A said..., Person B said..." puts listeners to sleep. Synthesis groups multiple voices by shared themes and key nuances.',
      },
      vocab: [
        { en: 'synthesize', ipa: '/ˈsɪn.θə.saɪz/', vi: 'tổng hợp, kết nối các nguồn thành bức tranh chung', example: 'She synthesized twelve customer interviews into three clear insights.', exampleVi: 'Cô ấy tổng hợp 12 cuộc phỏng vấn khách hàng thành 3 phát hiện rõ ràng.' },
        { en: 'common thread', ipa: '/ˈkɑː.mən θred/', vi: 'sợi dây xuyên suốt, điểm chung lặp lại', example: 'The common thread across all departments is slow onboarding.', exampleVi: 'Điểm chung xuyên suốt các phòng ban là khâu nhập môn chậm.' },
        { en: 'overlap', ipa: '/ˌoʊ.vɚˈlæp/', vi: 'phần giao thoa, trùng khớp nhau', example: 'There is significant overlap between the two proposals.', exampleVi: 'Có sự giao thoa đáng kể giữa hai bản đề xuất.' },
        { en: 'overarching', ipa: '/ˌoʊ.vɚˈɑːr.tʃɪŋ/', vi: 'bao trùm, tổng thể', example: 'Our overarching theme today is sustainable growth.', exampleVi: 'Chủ đề bao trùm hôm nay của chúng ta là tăng trưởng bền vững.' },
      ],
      patterns: [
        {
          en: 'Across all three reports, the common thread is [rising support volume].',
          vi: 'Xuyên suốt cả ba báo cáo, điểm chung lặp lại là [khối lượng hỗ trợ tăng].',
          note: { vi: 'Gom nhiều nguồn vào một câu chủ đề bao trùm.', en: 'Pulls multiple sources into one unifying insight.' },
        },
        {
          en: 'Where the viewpoints overlap is [A]; where they diverge is [B].',
          vi: 'Chỗ các quan điểm giao thoa là [A]; chỗ chúng tách nhánh là [B].',
        },
      ],
      pronunciation: [
        {
          sound: 'synthesize /ˈsɪn.θə.saɪz/',
          ipa: '/ˈsɪn.θə.saɪz/',
          tip: { vi: 'Nhấn âm đầu SIN, âm /θ/ nhẹ ở giữa: SIN-thuh-syz.', en: 'Stress SIN with a soft /θ/: SIN-thuh-syz.' },
          example: 'synthesize · common thread',
        },
        {
          sound: 'overarching /ˌoʊ.vɚˈɑːr.tʃɪŋ/',
          ipa: '/ˌoʊ.vɚˈɑːr.tʃɪŋ/',
          tip: { vi: 'Nhấn chính ở ARCH: oh-ver-AR-ching.', en: 'Primary stress on ARCH: oh-ver-AR-ching.' },
          example: 'overarching · overlap',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Sam', text: 'I read all four regional manager memos, and every region wants something different.' },
        { speaker: 'B', speakerLabel: 'Linh', text: 'Really? Let us try to synthesize them by theme rather than region.' },
        { speaker: 'A', speakerLabel: 'Sam', text: 'Okay—well, North and South both asked for faster mobile tools, and West asked for offline mode.' },
        { speaker: 'B', speakerLabel: 'Linh', text: 'See? The common thread is field productivity. Where they overlap is wanting fewer manual steps.' },
        { speaker: 'A', speakerLabel: 'Sam', text: 'And where they diverge is internet reliability—West needs offline mode first.' },
        { speaker: 'B', speakerLabel: 'Linh', text: 'Great! Now we have one overarching takeaway instead of four separate wish lists.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi kiểm tra.', en: 'Listen to the dialogue and answer the 3 quiz questions.' },
        { vi: 'Thu âm câu tổng hợp dùng "common thread" và "overlap".', en: 'Record a synthesis sentence using "common thread" and "overlap".' },
      ],
      voicePromptEn: 'Across all four memos, the common thread is field productivity, while their main divergence is offline access.',
      voicePromptVi: 'Xuyên suốt cả bốn bản ghi nhớ, điểm chung là năng suất hiện trường, còn khác biệt chính là truy cập ngoại tuyến.',
      nextDayTeaser: { vi: 'Ngày 4: Tóm tắt kiểm chứng (Mirroring) — xác nhận lại để không ai hiểu nhầm!', en: 'Day 4: Mirroring & checking alignment!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại giữa Sam và Linh rồi chọn đáp án đúng.', en: 'Listen to Sam and Linh and choose the correct answer.' },
        items: [
          {
            id: 'w184d3-q1',
            question: { vi: 'Điểm chung xuyên suốt (common thread) của các quản lý vùng là gì?', en: 'What is the common thread across all regional memos?' },
            options: ['Lower product prices', 'Field productivity and fewer manual steps', 'New office furniture'],
            correctIndex: 1,
            explanation: { vi: 'Tất cả đều xoay quanh năng suất làm việc hiện trường và giảm thao tác thủ công.', en: 'The common thread is field productivity and fewer manual steps.' },
          },
          {
            id: 'w184d3-q2',
            question: { vi: 'Khu vực phía Tây (West) khác biệt ở điểm nào?', en: 'Where does the West region diverge?' },
            options: ['They need offline mode first', 'They want longer meetings', 'They have too many staff'],
            correctIndex: 0,
            explanation: { vi: 'Phía Tây cần chế độ ngoại tuyến (offline mode) trước tiên.', en: 'West needs offline mode first due to internet reliability.' },
          },
          {
            id: 'w184d3-q3',
            question: { vi: 'Cách tổng hợp theo chủ đề giúp ích gì cho Sam?', en: 'How does synthesizing by theme help Sam?' },
            options: ['It gives one overarching takeaway instead of four wish lists', 'It cancels the regional budgets', 'It delays the project'],
            correctIndex: 0,
            explanation: { vi: 'Biến 4 danh sách mong muốn rời rạc thành 1 thông điệp bao trùm rõ ràng.', en: 'It turns four wish lists into one overarching takeaway.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'mirroring-and-confirming-alignment',
      title: { vi: 'Tóm tắt kiểm chứng & Chốt đồng thuận (Alignment)', en: 'Mirroring & Confirming Alignment' },
      subtitle: { vi: 'capture, nuance, on the same page, action item, open question', en: 'Check that every side feels heard before closing a discussion' },
      goal: {
        vi: 'Biết cách kiểm tra xem bản tóm tắt của mình đã giữ đúng sắc thái (nuance) của mọi người chưa trước khi chốt việc cần làm.',
        en: 'Verify that your summary captured everyone’s nuance before locking in next steps.',
      },
      intro: {
        vi: 'Tóm tắt xong mà không hỏi lại "Tôi đã nắm đúng ý mọi người chưa?" thì rất dễ bỏ sót sắc thái quan trọng. Hôm nay bạn sẽ luyện bước kiểm chứng đồng thuận.',
        en: 'Summarizing without checking "Did I capture that accurately?" risks missing a key nuance. Today you will practice confirming alignment.',
      },
      vocab: [
        { en: 'capture', ipa: '/ˈkæp.tʃɚ/', vi: 'nắm bắt, ghi nhận đúng', example: 'Did that summary capture your concern about training?', exampleVi: 'Bản tóm tắt đó đã nắm đúng băn khoăn của bạn về đào tạo chưa?' },
        { en: 'on the same page', ipa: '/ɑːn ðə seɪm peɪdʒ/', vi: 'cùng chung cách hiểu, đồng thuận', example: 'Let us recap quickly so everyone leaves on the same page.', exampleVi: 'Hãy tóm tắt nhanh để mọi người rời phòng họp với cùng một cách hiểu.' },
        { en: 'open question', ipa: '/ˈoʊ.pən ˈkwes.tʃən/', vi: 'câu hỏi còn bỏ ngỏ (chưa chốt xong)', example: 'We settled the scope, with one open question on budget.', exampleVi: 'Ta đã chốt phạm vi, chỉ còn một câu hỏi bỏ ngỏ về ngân sách.' },
      ],
      patterns: [
        {
          en: 'Just to make sure we are on the same page, did I capture [your nuance] accurately?',
          vi: 'Để chắc chắn ta cùng chung cách hiểu, tôi đã nắm đúng [sắc thái ý của bạn] chưa?',
        },
        {
          en: 'So we have agreed on [X], leaving [Y] as our one open question for Friday.',
          vi: 'Vậy ta đã thống nhất [X], còn [Y] là câu hỏi mở duy nhất cho thứ Sáu.',
        },
      ],
      pronunciation: [
        {
          sound: 'capture /ˈkæp.tʃɚ/',
          ipa: '/ˈkæp.tʃɚ/',
          tip: { vi: 'Nhấn âm đầu KAP, âm /tʃ/ rõ: KAP-cher.', en: 'Stress KAP: KAP-cher.' },
          example: 'capture · nuance',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Linh', text: 'Before we wrap up, let me check that I captured everyone’s view accurately.' },
        { speaker: 'B', speakerLabel: 'David', text: 'Go ahead—it has been a packed hour.' },
        { speaker: 'A', speakerLabel: 'Linh', text: 'We agree on launching the new dashboard in July, whereas we still differ on whether to retire the old view immediately.' },
        { speaker: 'B', speakerLabel: 'David', text: 'Yes, you captured that nuance—support wants a thirty-day overlap.' },
        { speaker: 'A', speakerLabel: 'Linh', text: 'Great. So are we on the same page that July launch is locked, with the sunset date as our one open question?' },
        { speaker: 'B', speakerLabel: 'David', text: 'Completely on the same page. Let us decide the sunset date on Thursday.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi kiểm tra.', en: 'Listen to the dialogue and answer the 3 quiz questions.' },
        { vi: 'Thu âm câu xác nhận đồng thuận dùng "capture" và "open question".', en: 'Record an alignment check using "capture" and "open question".' },
      ],
      voicePromptEn: 'Did I capture that nuance accurately, and are we on the same page about our one open question?',
      voicePromptVi: 'Tôi đã nắm đúng sắc thái đó chưa, và chúng ta có cùng cách hiểu về câu hỏi mở duy nhất còn lại không?',
      nextDayTeaser: { vi: 'Ngày 5: Tóm tắt đa chiều 45 giây (Consensus → Divergence → Open Question)!', en: 'Day 5: The 45-second neutral synthesis recap!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại giữa Linh và David rồi chọn đáp án đúng.', en: 'Listen to Linh and David and choose the correct answer.' },
        items: [
          {
            id: 'w184d4-q1',
            question: { vi: 'Hai bên đã đồng thuận điều gì?', en: 'What do both sides agree on?' },
            options: ['Retiring the old view tomorrow', 'Launching the new dashboard in July', 'Canceling support training'],
            correctIndex: 1,
            explanation: { vi: 'Họ đồng ý ra mắt bảng điều khiển mới vào tháng Bảy.', en: 'They agree on launching the new dashboard in July.' },
          },
          {
            id: 'w184d4-q2',
            question: { vi: 'Sắc thái nào của đội hỗ trợ mà Linh cần giữ đúng?', en: 'What nuance from the support team does David confirm?' },
            options: ['They want a 30-day overlap before retiring the old view', 'They want a new color theme', 'They want fewer reports'],
            correctIndex: 0,
            explanation: { vi: 'Đội hỗ trợ muốn giữ giao diện cũ song song 30 ngày.', en: 'Support wants a thirty-day overlap.' },
          },
          {
            id: 'w184d4-q3',
            question: { vi: 'Câu hỏi bỏ ngỏ (open question) còn lại là gì?', en: 'What remains the one open question?' },
            options: ['The July launch date', 'The sunset date for the old view', 'Who leads engineering'],
            correctIndex: 1,
            explanation: { vi: 'Ngày ngừng hẳn giao diện cũ (sunset date) sẽ quyết định vào thứ Năm.', en: 'The sunset date for the old view.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'executive-synthesis-recap',
      title: { vi: 'Bản tóm tắt đa chiều 45 giây chuẩn điều hành', en: 'The 45-Second Multi-Viewpoint Recap' },
      subtitle: { vi: 'distill, consensus, whereas, common thread, open question', en: 'Synthesize three viewpoints into one clear meeting close' },
      goal: {
        vi: 'Trình bày một bản tóm tắt 45 giây ghép đủ: Điểm chung → Đối chiếu các phe → Câu hỏi mở cần chốt.',
        en: 'Deliver a 45-second recap covering Common Thread → Contrasting Camps → Open Question.',
      },
      intro: {
        vi: 'Hôm nay bạn sẽ luyện bài tóm tắt cuối cuộc họp—kỹ năng giúp bạn nổi bật như một người điều phối đáng tin cậy.',
        en: 'Today you will practice the end-of-meeting synthesis—the skill that marks you as a trusted facilitator.',
      },
      vocab: [
        { en: 'take stock', ipa: '/teɪk stɑːk/', vi: 'dừng lại điểm lại tình hình', example: 'Let us pause and take stock of where all three teams stand.', exampleVi: 'Hãy dừng lại một nhịp để điểm lại lập trường của cả ba nhóm.' },
      ],
      patterns: [
        {
          en: 'To take stock, our common thread is [X]; Team A prioritizes [Y], whereas Team B stresses [Z].',
          vi: 'Điểm lại tình hình, điểm chung của ta là [X]; Nhóm A ưu tiên [Y], trong khi Nhóm B nhấn mạnh [Z].',
        },
      ],
      pronunciation: [
        {
          sound: 'synthesize /ˈsɪn.θə.saɪz/',
          ipa: '/ˈsɪn.θə.saɪz/',
          tip: { vi: 'Giữ nhịp chậm ở các từ nối "whereas", "while", "leaving".', en: 'Pause briefly around "whereas" and "leaving".' },
          example: 'synthesize · consensus · whereas',
        },
      ],
      audioLines: [
        'To distill our discussion, there is strong consensus on upgrading customer onboarding.',
        'The common thread across Sales, Support, and Product is cutting setup time in half.',
        'Where views diverge is rollout pace: Sales wants all accounts migrated next month, whereas Support favors a gradual transition.',
        'Did I capture both camps accurately, leaving the migration pace as our one open question for Friday?',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu tóm tắt đa chiều.', en: 'Listen to the 4-line multi-viewpoint synthesis.' },
        { vi: 'Thu âm bản tóm tắt 4 câu cho một cuộc họp giả định có 2–3 phe quan điểm.', en: 'Record a 4-sentence synthesis of two or three viewpoints.' },
      ],
      voicePromptEn: 'To distill our discussion, the common thread is faster setup; Sales favors speed, whereas Support prefers a gradual rollout.',
      voicePromptVi: 'Chắt lọc lại cuộc thảo luận, điểm chung là cài đặt nhanh hơn; Kinh doanh chuộng tốc độ, trong khi Hỗ trợ muốn triển khai dần.',
      nextDayTeaser: { vi: 'Ngày 6: Phản xạ nhanh — tóm tắt & đối chiếu quan điểm trong 5 giây!', en: 'Day 6: Speed drill — distilling complex views on the spot!' },
    },
    {
      dayNumber: 6,
      slug: 'summarizing-viewpoints-speed-drill',
      title: { vi: 'Phản xạ nhanh: Tóm tắt đa chiều', en: 'Speed Drill: Synthesizing Viewpoints' },
      subtitle: { vi: 'distill, consensus, whereas, reconcile, on the same page', en: 'Neutralize tension and summarize clearly in 5 seconds' },
      goal: {
        vi: 'Phản xạ nhanh để chắt lọc điểm đồng thuận, đối chiếu hai phe trung lập và kiểm chứng đồng thuận.',
        en: 'Respond rapidly to state consensus, contrast camps neutrally, and confirm alignment.',
      },
      intro: {
        vi: 'Luyện 5 tình huống phản xạ nhanh khi bạn cần làm người tóm tắt trung lập trong phòng họp.',
        en: 'Practice five rapid-fire facilitation prompts for summarizing a room neutrally.',
      },
      vocab: [
        { en: 'middle ground', ipa: '/ˈmɪd.əl ɡraʊnd/', vi: 'điểm dung hòa ở giữa', example: 'There is clear middle ground between both proposals.', exampleVi: 'Có điểm dung hòa rất rõ giữa hai bản đề xuất.' },
      ],
      patterns: [
        {
          en: 'It sounds like there is middle ground around [a two-week trial].',
          vi: 'Nghe có vẻ có điểm dung hòa xoay quanh [đợt thử nghiệm hai tuần].',
        },
      ],
      pronunciation: [
        {
          sound: 'divergence /dɪˈvɝː.dʒəns/',
          ipa: '/dɪˈvɝː.dʒəns/',
          tip: { vi: 'Nhấn âm 2 VER: dih-VUR-juhns.', en: 'Stress VER: dih-VUR-juhns.' },
          example: 'divergence · middle ground',
        },
      ],
      audioLines: [
        'A great summary names what everyone agrees on first.',
        'Keep your tone neutral—represent each camp fairly before asking to confirm.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu phản xạ nhanh bên dưới.', en: 'Complete all 5 speed-drill prompts below.' },
        { vi: 'Nghe lại để chắc rằng giọng điệu trung lập, không thiên vị.', en: 'Check your playback for a neutral, balanced tone.' },
      ],
      voicePromptEn: 'There is clear middle ground here: we agree on the goal, while timing remains our open question.',
      voicePromptVi: 'Có điểm dung hòa rõ ràng ở đây: ta đồng ý về mục tiêu, còn thời điểm vẫn là câu hỏi mở.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai tóm tắt cuộc họp đa phòng ban cùng Giám đốc điều hành Pat!', en: 'Day 7: Role-play synthesizing a cross-team debate for Director Pat!' },
      speedDrill: [
        {
          id: 'w184-sd1',
          questionEn: 'Start a neutral summary after a 30-minute debate.',
          questionVi: 'Mở đầu một bản tóm tắt trung lập sau 30 phút tranh luận.',
          responseSeconds: 5,
          modelAnswerEn: 'To distill what we have heard, there is broad consensus on the goal, while our divergence is over timing.',
          hintVi: 'Dùng "distill", "consensus", và "divergence".',
        },
        {
          id: 'w184-sd2',
          questionEn: 'Contrast Marketing (wants growth) and Finance (wants cost control) neutrally.',
          questionVi: 'Đối chiếu Marketing (muốn tăng trưởng) và Tài chính (muốn kiểm soát chi phí) một cách trung lập.',
          responseSeconds: 6,
          modelAnswerEn: 'Marketing prioritizes rapid growth, whereas Finance is focused on keeping unit costs predictable.',
          hintVi: 'Dùng "whereas".',
        },
        {
          id: 'w184-sd3',
          questionEn: 'Point out the shared theme across three different customer surveys.',
          questionVi: 'Chỉ ra điểm chung xuyên suốt ba khảo sát khách hàng khác nhau.',
          responseSeconds: 5,
          modelAnswerEn: 'Across all three surveys, the common thread is that users want clearer billing.',
          hintVi: 'Dùng "common thread".',
        },
        {
          id: 'w184-sd4',
          questionEn: 'Ask if your summary captured both sides accurately.',
          questionVi: 'Hỏi xem bản tóm tắt của bạn đã nắm đúng sắc thái của cả hai bên chưa.',
          responseSeconds: 5,
          modelAnswerEn: 'Did I capture your nuance accurately, so we leave on the same page?',
          hintVi: 'Dùng "capture" và "on the same page".',
        },
        {
          id: 'w184-sd5',
          questionEn: 'Close by naming one agreed decision and one remaining open question.',
          questionVi: 'Chốt bằng một quyết định đã thống nhất và một câu hỏi còn bỏ ngỏ.',
          responseSeconds: 6,
          modelAnswerEn: 'We have agreed on the Q3 scope, leaving vendor selection as our one open question for Friday.',
          hintVi: 'Dùng "open question".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'cross-team-synthesis-roleplay',
      title: { vi: 'Nhập vai: Tổng hợp cuộc họp đa phòng ban cho Pat', en: 'Role-Play: Synthesizing a Cross-Team Debate' },
      subtitle: { vi: 'Distill, Neutral Contrast, Reconcile & Alignment Check', en: 'Brief Director Pat on a three-department discussion fairly' },
      goal: {
        vi: 'Tóm tắt lại cuộc tranh luận giữa Sales, Product và Support cho Giám đốc Pat một cách trung lập, rõ điểm chung và hướng dung hòa.',
        en: 'Brief Director Pat neutrally on competing views from Sales, Product, and Support, highlighting common ground and next steps.',
      },
      intro: {
        vi: 'Giám đốc Pat vừa bước vào phòng sau 40 phút ba phòng ban tranh luận về chính sách hoàn tiền mới. Pat hỏi bạn: "Tình hình thế nào rồi?" Hãy tỏa sáng bằng bản tóm tắt đa chiều.',
        en: 'Director Pat just walked in after a 40-minute debate among Sales, Product, and Support on a new refund policy. Give Pat a crystal-clear, neutral synthesis.',
      },
      vocab: [
        { en: 'briefing', ipa: '/ˈbriː.fɪŋ/', vi: 'bản tóm tắt nhanh tình hình', example: 'Give Pat a two-minute briefing before the vote.', exampleVi: 'Hãy tóm tắt nhanh cho Pat trong 2 phút trước khi biểu quyết.' },
      ],
      patterns: [
        {
          en: 'To distill the room, the common thread is [A]; Camp 1 stresses [B], whereas Camp 2 stresses [C].',
          vi: 'Chắt lọc lại ý kiến cả phòng, điểm chung là [A]; Nhóm 1 nhấn mạnh [B], trong khi Nhóm 2 nhấn mạnh [C].',
        },
      ],
      pronunciation: [
        {
          sound: 'reconcile /ˈrek.ən.saɪl/',
          ipa: '/ˈrek.ən.saɪl/',
          tip: { vi: 'Giữ phát âm rõ ràng ở "consensus", "whereas", "reconcile".', en: 'Enunciate "consensus", "whereas", and "reconcile".' },
          example: 'consensus · whereas · reconcile',
        },
      ],
      audioLines: [
        'Lead with the overarching consensus before contrasting the camps.',
        'Name a realistic way to reconcile the divergence and confirm alignment.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 4 lượt tóm tắt đa chiều với Giám đốc Pat.', en: 'Complete all 4 learner turns with Director Pat.' },
        { vi: 'Tự chấm điểm theo 3 tiêu chí rubric bên dưới.', en: 'Self-assess against the 3 rubric criteria.' },
      ],
      voicePromptEn: 'To distill the discussion, everyone agrees on clearer refund rules; the crux of the divergence is the window length.',
      voicePromptVi: 'Chắt lọc lại cuộc thảo luận, mọi người đều đồng ý cần quy định hoàn tiền rõ hơn; mấu chốt khác biệt nằm ở số ngày.',
      nextDayTeaser: { vi: 'Tuần 185: Thảo luận bàn tròn & Điều phối ý kiến (Panel Discussion & Moderation)!', en: 'Week 185: Panel Discussion & Moderation!' },
      rolePlay: {
        scenario: { vi: 'Tóm tắt lại cuộc tranh luận 40 phút giữa Sales, Support và Finance cho Giám đốc Pat.', en: 'Briefing Director Pat on a 40-minute cross-team debate over refund policy.' },
        partnerName: 'Pat',
        learnerRole: 'Meeting Facilitator',
        lines: [
          { speaker: 'partner', en: 'Sorry I missed the first forty minutes on the new refund policy—can you catch me up quickly?', vi: 'Xin lỗi tôi lỡ 40 phút đầu về chính sách hoàn tiền mới—bạn tóm tắt nhanh giúp tôi được không?' },
          { speaker: 'learner', en: 'Of course. To distill the room, there is broad consensus that our current refund rules are too vague, and the common thread is wanting faster decisions.', vi: 'Chắc chắn rồi. Chắt lọc lại thì cả phòng đồng thuận rộng rãi rằng quy định hiện tại quá mơ hồ, và điểm chung là đều muốn ra quyết định nhanh hơn.', hint: { vi: 'Mở đầu bằng "distill", "consensus", và "common thread".', en: 'Start with consensus and the common thread.' } },
          { speaker: 'partner', en: 'Good to hear we agree on the goal. So where is the divergence?', vi: 'Mừng là ta thống nhất về mục tiêu. Vậy điểm khác biệt nằm ở đâu?' },
          { speaker: 'learner', en: 'The crux of the divergence is the refund window: Sales favors a thirty-day guarantee to boost conversions, whereas Finance stresses a fourteen-day cap to protect margins.', vi: 'Mấu chốt khác biệt nằm ở thời hạn hoàn tiền: Sales muốn bảo đảm 30 ngày để tăng chuyển đổi, trong khi Tài chính nhấn mạnh mức trần 14 ngày để bảo vệ biên lợi nhuận.', hint: { vi: 'Dùng "crux", "divergence", và "whereas" trung lập.', en: 'Use "crux" and "whereas" to contrast both camps neutrally.' } },
          { speaker: 'partner', en: 'And where does Support stand on this?', vi: 'Còn bộ phận Hỗ trợ khách hàng có quan điểm thế nào về việc này?' },
          { speaker: 'learner', en: 'Support’s nuance is that either window works, provided the eligibility criteria are crystal clear so agents do not argue case by case. Do you see a way to reconcile those views?', vi: 'Sắc thái của Hỗ trợ là thời hạn nào cũng được, miễn tiêu chí đủ rõ để nhân viên không phải tranh cãi từng ca. Bạn có thấy hướng dung hòa nào không?', hint: { vi: 'Thêm sắc thái của Support ("nuance") và hỏi hướng "reconcile".', en: 'Include Support’s nuance and invite reconciliation.' } },
          { speaker: 'partner', en: 'Yes—what if we keep fourteen days as standard, and offer thirty days only for annual plans?', vi: 'Đúng vậy—nếu ta giữ 14 ngày làm tiêu chuẩn, và chỉ áp dụng 30 ngày cho gói năm thì sao?' },
          { speaker: 'learner', en: 'That feels like strong middle ground. Just to make sure we are on the same page, let us lock that in and leave FAQ wording as our one open question for Thursday.', vi: 'Nghe như một điểm dung hòa rất tốt. Để chắc chắn mọi người cùng chung cách hiểu, hãy chốt hướng đó và để phần câu chữ Hỏi Đáp làm câu hỏi mở duy nhất cho thứ Năm.', hint: { vi: 'Chốt "middle ground", "on the same page", và "open question".', en: 'Confirm alignment with "on the same page" and one open question.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w184-c1', label: { vi: 'Chắt lọc điểm chung & mấu chốt khác biệt', en: 'Distilled consensus & core divergence' }, description: { vi: 'Dùng chuẩn "distill", "consensus", "common thread", "crux".', en: 'Synthesized shared ground before naming the core tension.' }, maxPoints: 5 },
        { id: 'w184-c2', label: { vi: 'Đối chiếu các phe trung lập, giữ đúng sắc thái', en: 'Neutral contrast & preserved nuance' }, description: { vi: 'Dùng "whereas" công bằng và nêu được góc nhìn của cả 3 nhóm.', en: 'Represented Sales, Finance, and Support fairly.' }, maxPoints: 5 },
        { id: 'w184-c3', label: { vi: 'Kiểm chứng đồng thuận & chốt câu hỏi mở', en: 'Alignment check & open question' }, description: { vi: 'Chốt rõ "middle ground", "on the same page", "open question".', en: 'Confirmed alignment and named the remaining open question.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_185 = buildWeekLessons({
  weekNumber: 185,
  level: 'Level B1→B2',
  weekTitleVi: 'Thảo luận bàn tròn & Điều phối ý kiến',
  weekTitleEn: 'Panel Discussion & Moderation',
  days: [
    {
      dayNumber: 1,
      slug: 'moderating-and-inviting-voices',
      title: { vi: 'Điều phối & Mời người ít nói lên tiếng', en: 'Moderating & Bringing Quiet Voices In' },
      subtitle: { vi: 'moderate, weigh in, floor, tangent, wrap up', en: 'Keep a multi-person discussion balanced and on track' },
      goal: {
        vi: 'Biết cách mở phiên thảo luận, mời người chưa phát biểu tham gia (weigh in) và kéo cuộc nói chuyện về đúng trọng tâm.',
        en: 'Open a panel or roundtable smoothly, invite quieter voices to weigh in, and steer tangents back on track.',
      },
      intro: {
        vi: 'Trong thảo luận bàn tròn, người điều phối (moderator) giỏi không nói nhiều nhất—họ giúp mọi người nói đúng lúc và đúng trọng tâm. Tuần 185 rèn cho bạn kỹ năng điều phối tự tin.',
        en: 'In a roundtable, the best moderator does not talk the most—they help everyone contribute at the right moment. Week 185 builds confident facilitation skills.',
      },
      vocab: [
        { en: 'weigh in', ipa: '/weɪ ɪn/', vi: 'góp ý, tham gia cho ý kiến', example: 'Before we vote, I would love for operations to weigh in.', exampleVi: 'Trước khi biểu quyết, tôi rất muốn bên vận hành góp ý.' },
        { en: 'tangent', ipa: '/ˈtæn.dʒənt/', vi: 'chuyện lạc đề, rẽ nhánh xa chủ đề chính', example: 'Let us not go off on a tangent about software vendors right now.', exampleVi: 'Đừng rẽ sang chuyện lạc đề về nhà cung cấp phần mềm lúc này.' },
        { en: 'floor', ipa: '/flɔːr/', vi: 'quyền phát biểu trong cuộc họp', example: 'Thank you, Sam—let us give the floor to Mai next.', exampleVi: 'Cảm ơn Sam—tiếp theo xin nhường lời cho Mai.' },
        { en: 'moderate', ipa: '/ˈmɑː.də.reɪt/', vi: 'điều phối, dẫn dắt thảo luận', example: 'She moderated the three-person panel with warmth and structure.', exampleVi: 'Cô ấy điều phối buổi tọa đàm ba người rất ấm áp và có cấu trúc.' },
        { en: 'time-check', ipa: '/ˈtaɪm.tʃek/', vi: 'nhắc mốc thời gian còn lại', example: 'Quick time-check: we have ten minutes left for final recommendations.', exampleVi: 'Nhắc nhanh thời gian: ta còn 10 phút cho các khuyến nghị cuối.' },
      ],
      patterns: [
        {
          en: 'We have heard from [Sales]; [Linh], would you like to weigh in from [the support side]?',
          vi: 'Ta đã nghe ý kiến từ [Sales]; [Linh], bạn có muốn góp ý từ [góc độ hỗ trợ] không?',
          note: { vi: 'Cách chuyển lời tự nhiên cho người ít nói trong cuộc họp.', en: 'Warmly invites a quieter participant into the conversation.' },
        },
        {
          en: 'That is an interesting point—to keep us on track, let us park that tangent for later.',
          vi: 'Ý đó rất thú vị—để giữ đúng mạch họp, ta tạm gác nhánh đó sang sau nhé.',
        },
      ],
      pronunciation: [
        {
          sound: 'tangent /ˈtæn.dʒənt/',
          ipa: '/ˈtæn.dʒənt/',
          tip: { vi: 'Nhấn âm đầu TAN: TAN-juhnt.', en: 'Stress TAN: TAN-juhnt.' },
          example: 'tangent · moderate',
        },
        {
          sound: 'weigh in /weɪ ɪn/',
          ipa: '/weɪ ɪn/',
          tip: { vi: 'Đọc nối nhẹ "way-yin".', en: 'Link smoothly: way-yin.' },
          example: 'weigh in · floor',
        },
      ],
      audioLines: [
        'A balanced roundtable feels energized when every perspective gets airtime.',
        'If one speaker dominates, thank them warmly and pass the floor to someone quieter.',
        'If a great side-topic appears, park the tangent politely and protect the clock.',
        'Simple time-checks keep the panel moving toward a clear conclusion.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu và chú ý cách dùng "weigh in", "tangent", "floor".', en: 'Listen to the 4 lines, noting "weigh in", "tangent", and "floor".' },
        { vi: 'Thu âm câu mời một thành viên phát biểu và câu giữ đúng chủ đề.', en: 'Record a turn-passing line and a polite tangent redirect.' },
      ],
      voicePromptEn: 'Thank you for that point; before we move on, Linh, would you like to weigh in from the customer side?',
      voicePromptVi: 'Cảm ơn ý kiến đó; trước khi chuyển tiếp, Linh, bạn có muốn góp ý từ góc độ khách hàng không?',
      nextDayTeaser: { vi: 'Ngày 2: Nối ý & Xây dựng trên ý kiến người trước trong bàn tròn!', en: 'Day 2: Building on and bridging between panelists!' },
    },
    {
      dayNumber: 2,
      slug: 'building-on-other-panelists',
      title: { vi: 'Nối ý & Phản hồi linh hoạt trong bàn tròn', en: 'Building on & Bridging Between Panelists' },
      subtitle: { vi: 'piggyback on, echo, respectful disagreement, thread, spark', en: 'Connect your point directly to what the previous speaker said' },
      goal: {
        vi: 'Nghe hiểu cách người tham gia bàn tròn nối tiếp ý (build on) hoặc bất đồng lịch sự với diễn giả trước đó.',
        en: 'Understand how panelists build on a prior speaker’s point or disagree respectfully in a live discussion.',
      },
      intro: {
        vi: 'Thảo luận bàn tròn hay không phải là 3 bài độc thoại rời rạc—mà là các diễn giả biết "bắt bóng" từ người trước. Hôm nay bạn sẽ nghe một đoạn tọa đàm 2 người cùng người điều phối.',
        en: 'A great panel is not three separate monologues—it is speakers passing the ball to one another. Today you will hear a lively panel exchange.',
      },
      vocab: [
        { en: 'echo', ipa: '/ˈek.oʊ/', vi: 'đồng tình lặp lại, hưởng ứng ý của ai', example: 'I want to echo David’s point about clear onboarding.', exampleVi: 'Tôi muốn hưởng ứng ý của David về việc hướng dẫn nhập môn rõ ràng.' },
        { en: 'build on', ipa: '/bɪld ɑːn/', vi: 'phát triển thêm dựa trên ý của ai', example: 'Building on Mai’s example, we saw the same pattern in retail.', exampleVi: 'Phát triển thêm từ ví dụ của Mai, chúng tôi cũng thấy xu hướng đó ở bán lẻ.' },
        { en: 'part ways', ipa: '/pɑːrt weɪz/', vi: 'tách hướng, không còn đồng tình ở điểm nào', example: 'I agree on the diagnosis, though I part ways on the timeline.', exampleVi: 'Tôi đồng ý về chẩn đoán, nhưng tôi khác quan điểm về lộ trình.' },
        { en: 'spark', ipa: '/spɑːrk/', vi: 'khơi mào, châm ngòi (cuộc thảo luận sôi nổi)', example: 'Her question sparked a lively debate about remote culture.', exampleVi: 'Câu hỏi của cô ấy đã khơi mào một cuộc tranh luận sôi nổi về văn hóa làm từ xa.' },
      ],
      patterns: [
        {
          en: 'To build on [David’s point], I would add that [training also matters].',
          vi: 'Phát triển thêm từ [ý của David], tôi xin bổ sung rằng [đào tạo cũng rất quan trọng].',
          note: { vi: 'Giúp cuộc thảo luận liền mạch thay vì ai nấy nói một phách.', en: 'Keeps the panel conversational rather than disconnected.' },
        },
        {
          en: 'I echo [Mai’s goal], though I part ways slightly on [how fast we automate].',
          vi: 'Tôi đồng tình với [mục tiêu của Mai], dù tôi hơi khác một chút về [tốc độ tự động hóa].',
        },
      ],
      pronunciation: [
        {
          sound: 'echo /ˈek.oʊ/',
          ipa: '/ˈek.oʊ/',
          tip: { vi: 'Đọc là EK-oh (chữ ch đọc thành /k/).', en: 'Pronounce "ch" as /k/: EK-oh.' },
          example: 'echo · build on · part ways',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Moderator', text: 'Let us talk about AI tools at work. David, what is your view on speed versus quality?' },
        { speaker: 'B', speakerLabel: 'David', text: 'Tools save huge drafting time, though teams still need human review at the end.' },
        { speaker: 'A', speakerLabel: 'Moderator', text: 'Mai, how does that land with your team?' },
        { speaker: 'B', speakerLabel: 'Mai', text: 'I echo David’s point on human review, and building on that, we actually train junior staff to edit AI drafts critically.' },
        { speaker: 'A', speakerLabel: 'Moderator', text: 'Interesting—do you both agree on banning raw AI copy?' },
        { speaker: 'B', speakerLabel: 'David', text: 'Yes for client work, though I part ways slightly on internal notes—rough drafts there are fine.' },
      ],
      missionSteps: [
        { vi: 'Nghe đoạn tọa đàm và trả lời 3 câu hỏi kiểm tra.', en: 'Listen to the panel exchange and answer the 3 quiz questions.' },
        { vi: 'Thu âm câu nối ý dùng "echo" hoặc "building on".', en: 'Record a bridging sentence using "echo" or "building on".' },
      ],
      voicePromptEn: 'I echo David’s point on review, and building on that, we train staff to edit drafts critically.',
      voicePromptVi: 'Tôi hưởng ứng ý của David về khâu rà soát, và phát triển thêm từ đó, chúng tôi đào tạo nhân sự biên tập bản nháp một cách phản biện.',
      nextDayTeaser: { vi: 'Ngày 3: Giữ nhịp & Cắt lời lịch sự khi có người nói quá dài!', en: 'Day 3: Stepping in politely when someone runs over time!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe đoạn tọa đàm và chọn đáp án đúng.', en: 'Listen to the panel exchange and choose the correct answer.' },
        items: [
          {
            id: 'w185d2-q1',
            question: { vi: 'David nhấn mạnh điều kiện gì khi dùng công cụ AI?', en: 'What condition does David emphasize for using AI tools?' },
            options: ['Human review at the end', 'Using them only on Fridays', 'Replacing all writers'],
            correctIndex: 0,
            explanation: { vi: 'David nói các nhóm vẫn cần bước rà soát của con người ở khâu cuối.', en: 'David says teams still need human review at the end.' },
          },
          {
            id: 'w185d2-q2',
            question: { vi: 'Mai phát triển thêm (build on) ý của David như thế nào?', en: 'How does Mai build on David’s point?' },
            options: ['She bans all AI tools', 'Her team trains junior staff to edit AI drafts critically', 'She outsources editing'],
            correctIndex: 1,
            explanation: { vi: 'Nhóm của Mai đào tạo nhân sự trẻ biên tập bản nháp AI một cách có tư duy phản biện.', en: 'Mai’s team trains junior staff to edit AI drafts critically.' },
          },
          {
            id: 'w185d2-q3',
            question: { vi: 'David hơi khác quan điểm (part ways) ở điểm nào?', en: 'Where does David part ways slightly?' },
            options: ['Internal rough notes do not need strict polish', 'Client reports need no review', 'AI is useless for drafting'],
            correctIndex: 0,
            explanation: { vi: 'Với ghi chú nội bộ thì bản nháp thô là ổn, không cần quá khắt khe như tài liệu khách hàng.', en: 'He thinks rough drafts are fine for internal notes.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'keeping-discussions-on-track',
      title: { vi: 'Giữ mạch thảo luận & Ngắt lời người nói lan man', en: 'Keeping Discussions on Track Politely' },
      subtitle: { vi: 'for the sake of time, park, wrap up, step in, concise', en: 'Protect the clock without embarrassing any speaker' },
      goal: {
        vi: 'Nghe hiểu cách người điều phối ngắt lời khéo léo khi ai đó nói quá giờ hoặc đi lạc đề.',
        en: 'Step in gracefully when a panelist runs long or drifts off-topic while preserving goodwill.',
      },
      intro: {
        vi: 'Một diễn giả nói quá 5 phút sẽ làm cả buổi tọa đàm vỡ giờ. Hôm nay bạn sẽ học những cụm từ vàng như "For the sake of time..." và "Let us park that for Q&A".',
        en: 'One speaker running five minutes over derails the whole panel. Today you will learn graceful phrases like "For the sake of time..." and "Let us park that for Q&A."',
      },
      vocab: [
        { en: 'for the sake of time', ipa: '/fɔːr ðə seɪk ʌv taɪm/', vi: 'vì quỹ thời gian có hạn', example: 'For the sake of time, let us move to our final question.', exampleVi: 'Vì quỹ thời gian có hạn, hãy chuyển sang câu hỏi cuối cùng.' },
        { en: 'park', ipa: '/pɑːrk/', vi: 'tạm gác lại (để bàn sau)', example: 'Great point—can we park the pricing details until after the panel?', exampleVi: 'Ý rất hay—ta tạm gác chi tiết giá sang sau buổi tọa đàm được không?' },
        { en: 'concise', ipa: '/kənˈsaɪs/', vi: 'ngắn gọn, súc tích', example: 'Keep your closing takeaway concise—about thirty seconds.', exampleVi: 'Hãy giữ lời kết thật súc tích—khoảng 30 giây thôi.' },
        { en: 'step in', ipa: '/step ɪn/', vi: 'can thiệp, chen vào điều phối', example: 'A good moderator steps in early before a debate turns circular.', exampleVi: 'Người điều phối giỏi sẽ can thiệp sớm trước khi tranh luận đi vào vòng luẩn quẩn.' },
      ],
      patterns: [
        {
          en: 'I love where you are going with that—for the sake of time, could you give us the headline?',
          vi: 'Tôi rất thích hướng bạn đang nói—nhưng vì thời gian có hạn, bạn chốt giúp ý chính được không?',
          note: { vi: 'Khen ngắn trước khi xin người nói chốt nhanh.', en: 'Appreciates the speaker before asking for the headline.' },
        },
        {
          en: 'Let us park [that tangent] and bring it back to [our core question].',
          vi: 'Hãy tạm gác [ý rẽ nhánh đó] và quay lại [câu hỏi cốt lõi của ta].',
        },
      ],
      pronunciation: [
        {
          sound: 'concise /kənˈsaɪs/',
          ipa: '/kənˈsaɪs/',
          tip: { vi: 'Nhấn âm 2 SICE, âm cuối /s/: kuhn-SYS.', en: 'Stress SICE with a crisp /s/: kuhn-SYS.' },
          example: 'concise · for the sake of time',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Ben', text: '...and that reminds me of a vendor contract we signed in 2021, which had six clauses—' },
        { speaker: 'B', speakerLabel: 'Moderator', text: 'Ben, I love the context—for the sake of time, could you give us your main takeaway for today’s topic?' },
        { speaker: 'A', speakerLabel: 'Ben', text: 'Sure! The concise version is: always test support response times before signing.' },
        { speaker: 'B', speakerLabel: 'Moderator', text: 'Perfect, thank you. Let us park vendor contracts for Q&A and hear Hana’s view on onboarding.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi kiểm tra.', en: 'Listen to the dialogue and answer the 3 quiz questions.' },
        { vi: 'Thu âm câu ngắt lời lịch sự dùng "for the sake of time".', en: 'Record a polite time-check redirect using "for the sake of time".' },
      ],
      voicePromptEn: 'I love that context; for the sake of time, could you give us the concise headline?',
      voicePromptVi: 'Tôi rất thích bối cảnh đó; nhưng vì quỹ thời gian có hạn, bạn chốt giúp thông điệp chính ngắn gọn được không?',
      nextDayTeaser: { vi: 'Ngày 4: Mở Q&A cho khán giả & Kết thúc buổi tọa đàm ấn tượng!', en: 'Day 4: Opening audience Q&A and closing a panel with impact!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe đoạn điều phối giữa Người điều phối và Ben rồi chọn đáp án đúng.', en: 'Listen to the Moderator and Ben and choose the correct answer.' },
        items: [
          {
            id: 'w185d3-q1',
            question: { vi: 'Tại sao người điều phối phải can thiệp khi Ben đang nói?', en: 'Why does the Moderator step in while Ben is speaking?' },
            options: ['Ben is going into a long story about a 2021 contract', 'Ben is speaking too quietly', 'The microphone is broken'],
            correctIndex: 0,
            explanation: { vi: 'Ben đang kể lan man sang chi tiết hợp đồng năm 2021.', en: 'Ben is drifting into details about a 2021 vendor contract.' },
          },
          {
            id: 'w185d3-q2',
            question: { vi: 'Thông điệp ngắn gọn (concise version) của Ben là gì?', en: 'What is Ben’s concise takeaway?' },
            options: ['Never sign contracts', 'Always test support response times before signing', 'Hire more lawyers'],
            correctIndex: 1,
            explanation: { vi: 'Luôn kiểm thử thời gian phản hồi hỗ trợ trước khi ký hợp đồng.', en: 'Always test support response times before signing.' },
          },
          {
            id: 'w185d3-q3',
            question: { vi: 'Người điều phối làm gì với chủ đề hợp đồng nhà cung cấp?', en: 'What does the Moderator do with the vendor-contract topic?' },
            options: ['Parks it for Q&A and passes the floor to Hana', 'Deletes it from the agenda', 'Asks Ben to explain more'],
            correctIndex: 0,
            explanation: { vi: 'Tạm gác sang phần hỏi đáp (Q&A) và chuyển lời cho Hana.', en: 'Parks it for Q&A and moves to Hana.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'closing-a-panel-with-takeaways',
      title: { vi: 'Điều phối Q&A & Kết thúc tọa đàm ấn tượng', en: 'Managing Q&A & Closing a Panel Strongly' },
      subtitle: { vi: 'lightning round, parting thought, wrap up, thread, takeaway', en: 'Leave the audience with crisp, memorable takeaways' },
      goal: {
        vi: 'Biết cách dẫn dắt phần hỏi đáp cuối giờ (lightning round) và đúc kết một câu chốt đắt giá cho khán giả.',
        en: 'Run a brisk closing lightning round and leave the audience with a memorable synthesis.',
      },
      intro: {
        vi: 'Phần kết thúc (wrap-up) quyết định khán giả có nhớ buổi thảo luận hay không. Hôm nay bạn sẽ học cách tổ chức vòng hỏi nhanh (lightning round) và chốt lại sợi dây xuyên suốt.',
        en: 'A strong wrap-up determines what the audience remembers. Today you will practice running a lightning round and closing with impact.',
      },
      vocab: [
        { en: 'lightning round', ipa: '/ˈlaɪt.nɪŋ raʊnd/', vi: 'vòng hỏi đáp nhanh cuối giờ', example: 'Let us do a thirty-second lightning round for final advice.', exampleVi: 'Hãy làm một vòng hỏi nhanh 30 giây cho lời khuyên cuối cùng.' },
        { en: 'parting thought', ipa: '/ˈpɑːr.t̬ɪŋ θɔːt/', vi: 'suy nghĩ đúc kết trước khi chia tay', example: 'What is one parting thought you want listeners to test Monday?', exampleVi: 'Một suy nghĩ đúc kết bạn muốn người nghe thử ngay thứ Hai là gì?' },
        { en: 'wrap up', ipa: '/ræp ʌp/', vi: 'khép lại, tổng kết kết thúc', example: 'To wrap up, thank you all for a candid and practical session.', exampleVi: 'Để khép lại, cảm ơn tất cả mọi người vì một phiên trao đổi thẳng thắn và thực tế.' },
      ],
      patterns: [
        {
          en: 'To wrap up with a lightning round: in one sentence, what is your parting thought on [X]?',
          vi: 'Để khép lại bằng vòng hỏi nhanh: trong một câu, lời nhắn nhủ cuối của bạn về [X] là gì?',
        },
      ],
      pronunciation: [
        {
          sound: 'lightning /ˈlaɪt.nɪŋ/',
          ipa: '/ˈlaɪt.nɪŋ/',
          tip: { vi: 'Hai âm tiết gọn: LYT-ning (không thêm âm ở giữa).', en: 'Two syllables: LYT-ning.' },
          example: 'lightning round · parting thought',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Moderator', text: 'We have four minutes left, so let us do a quick lightning round.' },
        { speaker: 'B', speakerLabel: 'Linh', text: 'Sounds great—ready!' },
        { speaker: 'A', speakerLabel: 'Moderator', text: 'In one sentence, what is your parting thought for teams starting hybrid work next week?' },
        { speaker: 'B', speakerLabel: 'Linh', text: 'Protect two hours of deep-focus time on everyone’s calendar before adding any new meetings.' },
        { speaker: 'A', speakerLabel: 'Moderator', text: 'Crisp and practical. To wrap up, thank you all for sharing candid lessons today.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 3 câu hỏi kiểm tra.', en: 'Listen to the dialogue and answer the 3 quiz questions.' },
        { vi: 'Thu âm câu mở vòng hỏi nhanh (lightning round) và lời kết.', en: 'Record a lightning-round prompt and closing line.' },
      ],
      voicePromptEn: 'To wrap up with a quick lightning round, what is one parting thought listeners can apply on Monday?',
      voicePromptVi: 'Để khép lại bằng vòng hỏi nhanh, một lời nhắn nhủ cuối mà người nghe có thể áp dụng ngay thứ Hai là gì?',
      nextDayTeaser: { vi: 'Ngày 5: Mẫu kịch bản mở – dẫn – kết hoàn chỉnh cho người điều phối!', en: 'Day 5: The complete moderator script (Open → Bridge → Wrap Up)!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe đoạn kết buổi tọa đàm và chọn đáp án đúng.', en: 'Listen to the closing exchange and choose the correct answer.' },
        items: [
          {
            id: 'w185d4-q1',
            question: { vi: 'Còn bao nhiêu phút khi người điều phối bắt đầu vòng hỏi nhanh?', en: 'How much time is left when the Moderator starts the lightning round?' },
            options: ['Ten minutes', 'Four minutes', 'Thirty seconds'],
            correctIndex: 1,
            explanation: { vi: 'Còn 4 phút nên người điều phối chuyển sang vòng hỏi nhanh.', en: 'Four minutes are left.' },
          },
          {
            id: 'w185d4-q2',
            question: { vi: 'Lời khuyên cuối (parting thought) của Linh cho nhóm làm việc kết hợp là gì?', en: 'What is Linh’s parting thought for hybrid teams?' },
            options: ['Buy better webcams', 'Protect two hours of deep-focus time on calendars', 'Meet every morning'],
            correctIndex: 1,
            explanation: { vi: 'Bảo vệ 2 giờ tập trung sâu trên lịch trước khi thêm cuộc họp mới.', en: 'Protect two hours of deep-focus time before adding meetings.' },
          },
          {
            id: 'w185d4-q3',
            question: { vi: 'Người điều phối nhận xét câu trả lời của Linh thế nào?', en: 'How does the Moderator describe Linh’s answer?' },
            options: ['Crisp and practical', 'Too long', 'Too theoretical'],
            correctIndex: 0,
            explanation: { vi: 'Người điều phối khen ngắn gọn, sắc nét và thực tế (crisp and practical).', en: 'Crisp and practical.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'moderator-full-arc-practice',
      title: { vi: 'Thực hành trọn mạch Điều phối (Open → Bridge → Close)', en: 'Full Moderation Arc: Open, Bridge & Close' },
      subtitle: { vi: 'weigh in, build on, for the sake of time, lightning round', en: 'Run a smooth 45-second moderation sequence' },
      goal: {
        vi: 'Ghép 4 động tác điều phối chuẩn: Đặt câu hỏi mở → Chuyển lời → Giữ giờ → Chốt tổng kết.',
        en: 'Execute all four moderation moves smoothly: Frame → Pass the Floor → Time-Check → Wrap Up.',
      },
      intro: {
        vi: 'Hôm nay bạn tự mình dẫn dắt toàn bộ khung điều phối 4 bước—chuẩn bị cho bài nhập vai ngày 7.',
        en: 'Today you will practice the full four-step moderation arc to prepare for Day 7’s live panel simulation.',
      },
      vocab: [
        { en: 'airtime', ipa: '/ˈer.taɪm/', vi: 'thời lượng phát biểu', example: 'Make sure every panelist gets fair airtime.', exampleVi: 'Hãy bảo đảm mỗi diễn giả đều có thời lượng phát biểu công bằng.' },
      ],
      patterns: [
        {
          en: 'Building on [X], let us bring [Y] in before we wrap up with a quick lightning round.',
          vi: 'Phát triển từ [X], hãy mời [Y] góp ý trước khi ta khép lại bằng vòng hỏi nhanh.',
        },
      ],
      pronunciation: [
        {
          sound: 'airtime /ˈer.taɪm/',
          ipa: '/ˈer.taɪm/',
          tip: { vi: 'Nhấn âm đầu AIR: AIR-tym.', en: 'Stress AIR: AIR-tym.' },
          example: 'airtime · lightning round',
        },
      ],
      audioLines: [
        'Welcome everyone to today’s roundtable on sustainable team pace.',
        'Building on our first speaker’s point, I would love for operations to weigh in.',
        'For the sake of time, let us park tool pricing for Q&A.',
        'To wrap up with a lightning round, share one parting thought our listeners can try Monday.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu điều phối mẫu và luyện ngữ điệu ấm áp, dứt khoát.', en: 'Listen to the 4 moderation lines, practicing a warm, decisive tone.' },
        { vi: 'Thu âm chuỗi 4 câu điều phối của riêng bạn.', en: 'Record your own 4-sentence moderation sequence.' },
      ],
      voicePromptEn: 'Building on that point, I would love for operations to weigh in before we wrap up with a lightning round.',
      voicePromptVi: 'Phát triển từ ý đó, tôi rất muốn bên vận hành góp ý trước khi ta khép lại bằng vòng hỏi nhanh.',
      nextDayTeaser: { vi: 'Ngày 6: Phản xạ nhanh — điều phối bàn tròn & nối ý trong 5 giây!', en: 'Day 6: Speed drill — moderating and bridging live!' },
    },
    {
      dayNumber: 6,
      slug: 'panel-moderation-speed-drill',
      title: { vi: 'Phản xạ nhanh: Điều phối & Nối ý bàn tròn', en: 'Speed Drill: Panel & Moderation' },
      subtitle: { vi: 'weigh in, echo, build on, for the sake of time, lightning round', en: 'Facilitate and bridge smoothly under live time pressure' },
      goal: {
        vi: 'Phản xạ nhanh để mời người phát biểu, nối ý giữa các diễn giả, giữ giờ và chốt vòng hỏi nhanh.',
        en: 'Respond rapidly to invite speakers, bridge points, manage time, and close a panel.',
      },
      intro: {
        vi: 'Luyện 5 tình huống điều phối bàn tròn thường gặp nhất.',
        en: 'Practice five essential roundtable and panel facilitation moments.',
      },
      vocab: [
        { en: 'keep the ball rolling', ipa: '/kiːp ðə bɔːl ˈroʊ.lɪŋ/', vi: 'giữ nhịp cuộc trò chuyện trôi chảy', example: 'A sharp follow-up question keeps the ball rolling.', exampleVi: 'Một câu hỏi nối tiếp sắc bén giúp giữ nhịp cuộc trò chuyện trôi chảy.' },
      ],
      patterns: [
        {
          en: 'To keep the ball rolling, [Name], how does that compare with your team?',
          vi: 'Để giữ nhịp trao đổi, [Tên], điều đó so với nhóm bạn thì sao?',
        },
      ],
      pronunciation: [
        {
          sound: 'moderate /ˈmɑː.də.reɪt/',
          ipa: '/ˈmɑː.də.reɪt/',
          tip: { vi: 'Nhấn âm đầu MOD: MOD-uh-rayt.', en: 'Stress MOD: MOD-uh-rayt.' },
          example: 'moderate · echo · tangent',
        },
      ],
      audioLines: [
        'Great moderators listen for bridges between speakers.',
        'Keep transitions warm, concise, and respectful of everyone’s clock.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu phản xạ nhanh bên dưới.', en: 'Complete all 5 speed-drill prompts below.' },
        { vi: 'Kiểm tra lại ngữ điệu ở câu ngắt lời "for the sake of time".', en: 'Check your tone on the "for the sake of time" redirect.' },
      ],
      voicePromptEn: 'To keep the ball rolling, let us hear from support before our closing lightning round.',
      voicePromptVi: 'Để giữ nhịp trao đổi, hãy nghe ý kiến từ bộ phận hỗ trợ trước vòng hỏi nhanh kết thúc.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai điều phối thảo luận bàn tròn cùng diễn giả Alex!', en: 'Day 7: Role-play moderating a live roundtable with Panelist Alex!' },
      speedDrill: [
        {
          id: 'w185-sd1',
          questionEn: 'Invite a quiet colleague from Operations to share their view.',
          questionVi: 'Mời một đồng nghiệp ít nói ở bộ phận Vận hành góp ý.',
          responseSeconds: 5,
          modelAnswerEn: 'Before we move on, would you like to weigh in from the operations side?',
          hintVi: 'Dùng "weigh in".',
        },
        {
          id: 'w185-sd2',
          questionEn: 'Agree with the previous speaker and add one supporting idea.',
          questionVi: 'Hưởng ứng ý của diễn giả trước và phát triển thêm một ý.',
          responseSeconds: 6,
          modelAnswerEn: 'I echo that point, and building on it, clear checklists also cut training time.',
          hintVi: 'Dùng "echo" và "building on".',
        },
        {
          id: 'w185-sd3',
          questionEn: 'Disagree politely with a speaker’s timeline while keeping the goal.',
          questionVi: 'Bất đồng lịch sự về tiến độ với diễn giả trước nhưng vẫn giữ mục tiêu chung.',
          responseSeconds: 6,
          modelAnswerEn: 'I share your goal on quality, though I part ways slightly on launching this month.',
          hintVi: 'Dùng "part ways".',
        },
        {
          id: 'w185-sd4',
          questionEn: 'Politely stop someone from going off-topic so you stay on schedule.',
          questionVi: 'Ngắt khéo một người đang lạc đề để giữ đúng lịch trình.',
          responseSeconds: 6,
          modelAnswerEn: 'That is a great point—for the sake of time, let us park that tangent for Q&A.',
          hintVi: 'Dùng "for the sake of time" và "park".',
        },
        {
          id: 'w185-sd5',
          questionEn: 'Run a 30-second closing lightning round.',
          questionVi: 'Mở vòng hỏi nhanh 30 giây kết thúc buổi tọa đàm.',
          responseSeconds: 5,
          modelAnswerEn: 'To wrap up with a lightning round, what is your one parting thought for today?',
          hintVi: 'Dùng "wrap up", "lightning round", và "parting thought".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'moderating-roundtable-roleplay',
      title: { vi: 'Nhập vai: Điều phối Tọa đàm về Làm việc Kết hợp', en: 'Role-Play: Moderating a Hybrid-Work Panel' },
      subtitle: { vi: 'Opening, Bridging, Time-Check & Lightning Round', en: 'Facilitate a lively discussion with Panelist Alex' },
      goal: {
        vi: 'Đóng vai người điều phối dẫn dắt buổi tọa đàm cùng diễn giả Alex: mở đầu, nối ý, giữ giờ khi Alex lan man, và chốt vòng hỏi nhanh.',
        en: 'Moderate a live roundtable with Panelist Alex: open, bridge, redirect a tangent, and close with a lightning round.',
      },
      intro: {
        vi: 'Bạn là người điều phối buổi tọa đàm nội bộ về "Làm việc kết hợp hiệu quả". Diễn giả Alex rất nhiệt tình nhưng hay nói lan man—hãy điều phối thật duyên dáng và chắc nhịp!',
        en: 'You are moderating an internal panel on effective hybrid work. Panelist Alex is enthusiastic but prone to tangents—guide the session smoothly!',
      },
      vocab: [
        { en: 'wrap-up', ipa: '/ˈræp.ʌp/', vi: 'phần đúc kết cuối buổi', example: 'A crisp wrap-up ties the whole panel together.', exampleVi: 'Phần đúc kết gọn gàng giúp kết nối toàn bộ buổi tọa đàm.' },
      ],
      patterns: [
        {
          en: 'Building on that, let us park [tangent] for Q&A and close with a parting thought.',
          vi: 'Phát triển từ ý đó, ta tạm gác [ý rẽ nhánh] sang Q&A và chốt bằng một lời nhắn nhủ.',
        },
      ],
      pronunciation: [
        {
          sound: 'lightning round /ˈlaɪt.nɪŋ raʊnd/',
          ipa: '/ˈlaɪt.nɪŋ raʊnd/',
          tip: { vi: 'Giữ nhịp nói ấm áp, tự nhiên như một MC chuyên nghiệp.', en: 'Maintain a warm, confident facilitator cadence.' },
          example: 'weigh in · for the sake of time · lightning round',
        },
      ],
      audioLines: [
        'Invite Alex to weigh in, bridge from their point, redirect a tangent gracefully, and wrap up strong.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 4 lượt điều phối với diễn giả Alex.', en: 'Complete all 4 learner turns with Panelist Alex.' },
        { vi: 'Tự chấm điểm theo 3 tiêu chí rubric bên dưới.', en: 'Self-assess against the 3 rubric criteria.' },
      ],
      voicePromptEn: 'For the sake of time, let us park software tools for Q&A and move into our closing lightning round.',
      voicePromptVi: 'Vì quỹ thời gian có hạn, hãy tạm gác chủ đề phần mềm sang phần Q&A và bước vào vòng hỏi nhanh kết thúc.',
      nextDayTeaser: { vi: 'Tuần 186: Checkpoint 16 · Ôn tập tổng hợp Tuần 177–185!', en: 'Week 186: Checkpoint 16 · Weeks 177–185 Review!' },
      rolePlay: {
        scenario: { vi: 'Điều phối buổi tọa đàm nội bộ về Làm việc kết hợp hiệu quả với diễn giả Alex.', en: 'Moderating an internal roundtable on effective hybrid work with Panelist Alex.' },
        partnerName: 'Alex',
        learnerRole: 'Panel Moderator',
        lines: [
          { speaker: 'partner', en: 'Thanks for inviting me to the panel! Ready whenever you want to kick off.', vi: 'Cảm ơn đã mời tôi tham gia tọa đàm! Tôi sẵn sàng bất cứ lúc nào bạn bắt đầu.' },
          { speaker: 'learner', en: 'Welcome everyone! To open, Alex, would you like to weigh in on what makes hybrid weeks actually feel productive?', vi: 'Chào mừng mọi người! Để mở đầu, Alex, bạn có muốn góp ý xem điều gì khiến tuần làm việc kết hợp thực sự hiệu quả không?', hint: { vi: 'Mở đầu ấm áp và mời Alex "weigh in".', en: 'Welcome listeners and invite Alex to weigh in.' } },
          { speaker: 'partner', en: 'For sure. Having two set anchor days in the office helps teams collaborate without commuting five days a week.', vi: 'Chắc chắn rồi. Có hai ngày cố định lên văn phòng giúp các nhóm phối hợp mà không phải đi lại cả năm ngày mỗi tuần.' },
          { speaker: 'learner', en: 'I echo that—and building on anchor days, clear meeting norms matter too. Wait, how do you handle people who feel left out online?', vi: 'Tôi hoàn toàn hưởng ứng—và phát triển thêm từ ngày cố định tại văn phòng, quy tắc họp rõ ràng cũng rất quan trọng. Vậy bạn xử lý thế nào với người cảm thấy bị bỏ rơi khi họp trực tuyến?', hint: { vi: 'Dùng "echo" + "building on" + hỏi nối tiếp.', en: 'Echo, build on Alex’s point, and ask a follow-up.' } },
          { speaker: 'partner', en: 'Good question—oh, that reminds me of our 2019 office renovation and the coffee machine debate, which took three months—', vi: 'Câu hỏi hay—à, nó làm tôi nhớ đến đợt sửa văn phòng năm 2019 và cuộc tranh luận về máy pha cà phê kéo dài ba tháng—' },
          { speaker: 'learner', en: 'I love the story, Alex—for the sake of time, let us park the renovation tangent and bring it back to online inclusion.', vi: 'Câu chuyện rất thú vị, Alex—nhưng vì thời gian có hạn, ta tạm gác nhánh sửa văn phòng lại và quay về việc hòa nhập trực tuyến nhé.', hint: { vi: 'Dùng "for the sake of time" + "park" + "tangent".', en: 'Redirect the tangent gracefully for the sake of time.' } },
          { speaker: 'partner', en: 'Fair enough! Simple rule: one person online means everyone joins on laptops with cameras on.', vi: 'Có lý! Quy tắc đơn giản: chỉ cần một người họp online thì tất cả cùng vào bằng laptop và bật camera.' },
          { speaker: 'learner', en: 'Crisp and practical. To wrap up with a thirty-second lightning round, what is one parting thought listeners can test Monday?', vi: 'Ngắn gọn và thực tế. Để khép lại bằng vòng hỏi nhanh 30 giây, đâu là lời nhắn nhủ cuối mà người nghe có thể thử ngay thứ Hai?', hint: { vi: 'Chốt bằng "wrap up", "lightning round", và "parting thought".', en: 'Close with a lightning round and parting thought.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w185-c1', label: { vi: 'Mở đầu & nối ý linh hoạt giữa các diễn giả', en: 'Smooth opening & bridging' }, description: { vi: 'Dùng chuẩn "weigh in", "echo", "building on".', en: 'Invited input and bridged points naturally.' }, maxPoints: 5 },
        { id: 'w185-c2', label: { vi: 'Giữ giờ & kéo lại chủ đề khéo léo', en: 'Graceful time & tangent control' }, description: { vi: 'Dùng "for the sake of time", "park", "tangent" mà không gây gượng.', en: 'Redirected tangents warmly without awkwardness.' }, maxPoints: 5 },
        { id: 'w185-c3', label: { vi: 'Khép lại buổi tọa đàm súc tích, ấn tượng', en: 'Impactful closing wrap-up' }, description: { vi: 'Chốt bằng "lightning round" và "parting thought" rõ ràng.', en: 'Closed with a crisp lightning round.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_186 = buildWeekLessons({
  weekNumber: 186,
  level: 'Level B1→B2',
  weekTitleVi: 'Checkpoint 16 · Ôn tập Tuần 177–185',
  weekTitleEn: 'Checkpoint 16 · Weeks 177–185 Review',
  days: [
    {
      dayNumber: 1,
      slug: 'checkpoint-16-logic-and-assumptions',
      title: { vi: 'Ôn tập Tuần 177–178: Lập luận & Phản biện giả định', en: 'Review W177–178: Logic & Assumptions' },
      subtitle: { vi: 'claim, substantiate, false dilemma, take for granted, steel-man', en: 'Consolidate Claim–Evidence–Reasoning and diplomatic pushback' },
      goal: {
        vi: 'Hệ thống lại cấu trúc lập luận CER, cách phát hiện ngụy biện và phản biện giả định ngầm một cách lịch sự.',
        en: 'Consolidate CER argumentation, fallacy spotting, and polite assumption-challenging.',
      },
      intro: {
        vi: 'Chào mừng đến với Checkpoint 16! Tuần này tổng hợp toàn bộ Module 1 (Persuasion & Argumentation) từ Tuần 177 đến 185. Ngày 1 ôn lại Lập luận chặt chẽ và Phản biện giả định.',
        en: 'Welcome to Checkpoint 16! This week consolidates Module 1 (Weeks 177–185). Day 1 reviews logical arguments and challenging assumptions politely.',
      },
      vocab: [
        { en: 'substantiate', ipa: '/səbˈstæn.ʃi.eɪt/', vi: 'chứng minh bằng bằng chứng', example: 'Substantiate your claim with empirical data rather than anecdotes.', exampleVi: 'Hãy chứng minh luận điểm bằng dữ liệu thực nghiệm thay vì chuyện cá nhân.' },
        { en: 'false dilemma', ipa: '/ˌfɔːls dɪˈlem.ə/', vi: 'ngụy biện song đề giả', example: 'Offer a third path when someone presents a false dilemma.', exampleVi: 'Hãy đưa phương án thứ ba khi ai đó đặt ra song đề giả.' },
        { en: 'take for granted', ipa: '/teɪk fɔːr ˈɡræn.t̬ɪd/', vi: 'mặc định coi là hiển nhiên', example: 'Do not take for granted that users understand new terms.', exampleVi: 'Đừng mặc định rằng người dùng hiểu các thuật ngữ mới.' },
        { en: 'reframe', ipa: '/ˌriːˈfreɪm/', vi: 'tái khung, nhìn lại dưới góc độ mới', example: 'Reframe the debate around shared customer outcomes.', exampleVi: 'Hãy đặt lại cuộc tranh luận xoay quanh kết quả chung cho khách hàng.' },
      ],
      patterns: [
        {
          en: 'My central claim is [X], corroborated by [Y]; where I gently push back is on [assumption].',
          vi: 'Luận điểm chính của tôi là [X], được xác nhận bởi [Y]; điểm tôi phản biện nhẹ là [giả định].',
        },
      ],
      pronunciation: [
        {
          sound: 'substantiate /səbˈstæn.ʃi.eɪt/',
          ipa: '/səbˈstæn.ʃi.eɪt/',
          tip: { vi: 'Ôn lại trọng âm âm 2: sờb-STAN-shee-ayt.', en: 'Review stress on STAN: suhb-STAN-shee-ayt.' },
          example: 'substantiate · assumption · reframe',
        },
      ],
      audioLines: [
        'Strong persuasion starts with a clear, nuanced claim backed by empirical evidence.',
        'Always bridge your numbers to your conclusion with explicit reasoning.',
        'When someone relies on an unspoken assumption, steel-man their goal first before gently pushing back.',
      ],
      missionSteps: [
        { vi: 'Nghe 3 câu tóm tắt Tuần 177–178 và rà lại các cụm từ khóa.', en: 'Listen to the 3 summary lines for Weeks 177–178.' },
        { vi: 'Thu âm 1 lập luận ngắn có đủ Claim, Evidence và một lời phản biện khéo.', en: 'Record a brief argument combining CER with a polite pushback.' },
      ],
      voicePromptEn: 'My central claim is corroborated by six-month data, though I wonder if we take regional habits for granted.',
      voicePromptVi: 'Luận điểm chính của tôi được xác nhận bởi dữ liệu 6 tháng, nhưng tôi tự hỏi liệu ta có đang mặc định thói quen vùng miền.',
      nextDayTeaser: { vi: 'Ngày 2: Ôn tập Tuần 179–180 — Nhân quả, Tác động ngoài ý muốn & Đánh đổi!', en: 'Day 2: Review W179–180 — Cause, unintended effects & trade-offs!' },
    },
    {
      dayNumber: 2,
      slug: 'checkpoint-16-causation-and-tradeoffs',
      title: { vi: 'Ôn tập Tuần 179–180: Nhân quả & Đánh đổi', en: 'Review W179–180: Cause, Effect & Trade-offs' },
      subtitle: { vi: 'stem from, backfire, provided that, trade-off, outweigh', en: 'Trace root causes, spot ripple effects, and weigh priorities' },
      goal: {
        vi: 'Nghe hiểu và ôn tập cách phân tích nguyên nhân gốc, cảnh báo hiệu ứng ngược và chốt ưu tiên cân bằng.',
        en: 'Review root-cause analysis, unintended consequences, and criteria-based trade-offs.',
      },
      intro: {
        vi: 'Ngày 2 ôn tập Tuần 179–180: làm sao phân biệt triệu chứng với gốc rễ, và diễn đạt sự đánh đổi mà không né tránh.',
        en: 'Day 2 reviews Weeks 179–180: separating symptoms from root causes and naming trade-offs decisively.',
      },
      vocab: [
        { en: 'stem from', ipa: '/stem frʌm/', vi: 'bắt nguồn từ', example: 'Delays often stem from unclear handoffs.', exampleVi: 'Chậm trễ thường bắt nguồn từ bàn giao thiếu rõ ràng.' },
        { en: 'backfire', ipa: '/ˈbæk.faɪr/', vi: 'phản tác dụng', example: 'Rushed quotas can backfire on quality.', exampleVi: 'Chỉ tiêu vội vàng có thể phản tác dụng lên chất lượng.' },
        { en: 'at the expense of', ipa: '/æt ði ɪkˈspens ʌv/', vi: 'trả giá bằng', example: 'Speed should not come at the expense of trust.', exampleVi: 'Tốc độ không nên trả giá bằng niềm tin.' },
        { en: 'on balance', ipa: '/ɑːn ˈbæl.əns/', vi: 'cân nhắc mọi mặt', example: 'On balance, reliability outweighs minor features.', exampleVi: 'Cân nhắc mọi mặt, độ tin cậy quan trọng hơn tính năng phụ.' },
      ],
      patterns: [
        {
          en: 'The issue stems from [root cause]; on balance, we should prioritize [X] provided that [safeguard].',
          vi: 'Vấn đề bắt nguồn từ [nguyên nhân gốc]; cân nhắc mọi mặt, ta nên ưu tiên [X] với điều kiện có [hàng rào bảo vệ].',
        },
      ],
      pronunciation: [
        {
          sound: 'outweigh /ˌaʊtˈweɪ/',
          ipa: '/ˌaʊtˈweɪ/',
          tip: { vi: 'Nhấn âm 2 WEIGH: owt-WAY.', en: 'Stress WEIGH: owt-WAY.' },
          example: 'outweigh · backfire · provided that',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Linh', text: 'Before we approve the new bonus, did we check whether late tickets stem from staffing or unclear docs?' },
        { speaker: 'B', speakerLabel: 'David', text: 'Good point—a pure speed bonus could backfire if it creates a perverse incentive to rush replies.' },
        { speaker: 'A', speakerLabel: 'Linh', text: 'Agreed. Faster service should not come at the expense of accuracy.' },
        { speaker: 'B', speakerLabel: 'David', text: 'On balance, I recommend fixing the docs first and keeping the bonus provided that we add a quality safeguard.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại ôn tập và trả lời 3 câu hỏi kiểm tra.', en: 'Listen to the review dialogue and answer the 3 quiz questions.' },
        { vi: 'Thu âm câu kết hợp "stem from" và "at the expense of".', en: 'Record a sentence combining "stem from" and "at the expense of".' },
      ],
      voicePromptEn: 'Delays stem from unclear briefs, and faster output should not come at the expense of accuracy.',
      voicePromptVi: 'Chậm trễ bắt nguồn từ mô tả thiếu rõ ràng, và tốc độ nhanh hơn không nên trả giá bằng độ chính xác.',
      nextDayTeaser: { vi: 'Ngày 3: Ôn tập Tuần 181–182 — Kể chuyện số liệu & Xử lý phản đối!', en: 'Day 3: Review W181–182 — Data storytelling & objection handling!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại ôn tập giữa Linh và David rồi chọn đáp án đúng.', en: 'Listen to Linh and David and choose the correct answer.' },
        items: [
          {
            id: 'w186d2-q1',
            question: { vi: 'Linh muốn kiểm tra xem việc xử lý chậm bắt nguồn từ đâu?', en: 'What root causes does Linh want to check?' },
            options: ['Staffing or unclear documentation', 'Office hours', 'Internet speed'],
            correctIndex: 0,
            explanation: { vi: 'Linh hỏi liệu chậm trễ bắt nguồn từ nhân sự hay tài liệu thiếu rõ ràng.', en: 'She asks whether delays stem from staffing or unclear docs.' },
          },
          {
            id: 'w186d2-q2',
            question: { vi: 'David lo chính sách thưởng thuần tốc độ có thể gây ra điều gì?', en: 'What does David warn a pure speed bonus could do?' },
            options: ['Backfire via a perverse incentive', 'Cost too little', 'Make agents quit'],
            correctIndex: 0,
            explanation: { vi: 'Nó có thể phản tác dụng vì tạo động lực lệch lạc khiến nhân viên trả lời vội.', en: 'It could backfire by creating a perverse incentive to rush.' },
          },
          {
            id: 'w186d2-q3',
            question: { vi: 'Khuyến nghị cân bằng cuối cùng của David là gì?', en: 'What is David’s balanced recommendation?' },
            options: ['Fix docs first and add a quality safeguard to the bonus', 'Cancel all bonuses forever', 'Ignore accuracy'],
            correctIndex: 0,
            explanation: { vi: 'Sửa tài liệu trước và chỉ giữ thưởng nếu có hàng rào bảo vệ chất lượng.', en: 'Fix docs first and add a quality safeguard.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'checkpoint-16-data-and-objections',
      title: { vi: 'Ôn tập Tuần 181–182: Số liệu & Xử lý phản đối', en: 'Review W181–182: Data & Objections' },
      subtitle: { vi: 'benchmark, caveat, legitimate, cost of inaction, de-risk', en: 'Anchor metrics to benchmarks and handle pushback calmly' },
      goal: {
        vi: 'Ôn tập cách biến số liệu thành thông điệp có mốc chuẩn và xử lý phản đối về giá/rủi ro một cách điềm tĩnh.',
        en: 'Review translating metrics against benchmarks and handling cost or risk objections calmly.',
      },
      intro: {
        vi: 'Ngày 3 ôn tập Tuần 181–182: kể chuyện số liệu trung thực (caveat) và hóa giải phản đối bằng bước giảm rủi ro (de-risk).',
        en: 'Day 3 reviews Weeks 181–182: credible data narratives and calm objection handling.',
      },
      vocab: [
        { en: 'benchmark', ipa: '/ˈbentʃ.mɑːrk/', vi: 'mốc chuẩn đối chiếu', example: 'Compare every result to a clear benchmark.', exampleVi: 'Hãy đối chiếu mọi kết quả với một mốc chuẩn rõ ràng.' },
        { en: 'caveat', ipa: '/ˈkæv.i.æt/', vi: 'lưu ý giới hạn', example: 'One caveat is that the pilot ran for four weeks.', exampleVi: 'Một lưu ý là đợt thử nghiệm mới chạy 4 tuần.' },
        { en: 'cost of inaction', ipa: '/kɑːst ʌv ɪnˈæk.ʃən/', vi: 'cái giá của việc không hành động', example: 'Remind stakeholders of the cost of inaction.', exampleVi: 'Nhắc các bên liên quan về cái giá của việc đứng yên.' },
        { en: 'de-risk', ipa: '/ˌdiːˈrɪsk/', vi: 'giảm thiểu rủi ro', example: 'A small pilot helps de-risk the decision.', exampleVi: 'Một thử nghiệm nhỏ giúp giảm rủi ro quyết định.' },
      ],
      patterns: [
        {
          en: 'That is a legitimate concern; putting it in perspective against our benchmark, [insight], and a pilot de-risks it.',
          vi: 'Đó là băn khoăn chính đáng; đối chiếu với mốc chuẩn thì [phát hiện], và thử nghiệm sẽ giúp giảm rủi ro.',
        },
      ],
      pronunciation: [
        {
          sound: 'caveat /ˈkæv.i.æt/',
          ipa: '/ˈkæv.i.æt/',
          tip: { vi: 'Nhấn âm đầu KAV: KAV-ee-at.', en: 'Stress KAV: KAV-ee-at.' },
          example: 'caveat · legitimate · benchmark',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Dana', text: 'Your onboarding tool costs more upfront, and three weeks of data feels short.' },
        { speaker: 'B', speakerLabel: 'Minh', text: 'That is a legitimate concern. One caveat is that three weeks is brief, yet against our industry benchmark, completion jumped fifteen percent.' },
        { speaker: 'A', speakerLabel: 'Dana', text: 'Still, why pay more now?' },
        { speaker: 'B', speakerLabel: 'Minh', text: 'Putting it in perspective, the cost of inaction on lost sign-ups is higher—and a phased rollout de-risks the budget.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại ôn tập và trả lời 3 câu hỏi kiểm tra.', en: 'Listen to the review dialogue and complete the 3 quiz questions.' },
        { vi: 'Thu âm câu kết hợp "caveat" và "de-risk".', en: 'Record a sentence combining "caveat" and "de-risk".' },
      ],
      voicePromptEn: 'One caveat is that the pilot lasted three weeks, yet against our benchmark the lift is strong and a phased rollout de-risks it.',
      voicePromptVi: 'Một lưu ý là thử nghiệm mới kéo dài 3 tuần, nhưng so với mốc chuẩn mức tăng rất tốt và triển khai phân kỳ giúp giảm rủi ro.',
      nextDayTeaser: { vi: 'Ngày 4: Ôn tập Tuần 183–185 — Rủi ro, Tóm tắt đa chiều & Điều phối!', en: 'Day 4: Review W183–185 — Risk, synthesis & moderation!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại ôn tập giữa Dana và Minh rồi chọn đáp án đúng.', en: 'Listen to Dana and Minh and choose the correct answer.' },
        items: [
          {
            id: 'w186d3-q1',
            question: { vi: 'Hai điểm phản đối của Dana là gì?', en: 'What are Dana’s two objections?' },
            options: ['Higher upfront cost and short three-week data', 'Slow speed and poor design', 'Missing mobile support'],
            correctIndex: 0,
            explanation: { vi: 'Dana thấy chi phí ban đầu cao hơn và dữ liệu 3 tuần hơi ngắn.', en: 'Higher upfront cost and short three-week data.' },
          },
          {
            id: 'w186d3-q2',
            question: { vi: 'Tỷ lệ hoàn thành đã tăng bao nhiêu so với mốc chuẩn ngành?', en: 'How much did completion jump against the industry benchmark?' },
            options: ['5 percent', '15 percent', '50 percent'],
            correctIndex: 1,
            explanation: { vi: 'Tỷ lệ hoàn thành tăng 15% so với mốc chuẩn ngành.', en: 'Completion jumped 15% against the industry benchmark.' },
          },
          {
            id: 'w186d3-q3',
            question: { vi: 'Minh đề xuất cách nào để giảm rủi ro ngân sách?', en: 'How does Minh propose to de-risk the budget?' },
            options: ['A phased rollout', 'Cutting staff', 'Freezing marketing'],
            correctIndex: 0,
            explanation: { vi: 'Triển khai phân kỳ (phased rollout) giúp giảm rủi ro ngân sách.', en: 'With a phased rollout.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'checkpoint-16-risk-synthesis-moderation',
      title: { vi: 'Ôn tập Tuần 183–185: Rủi ro, Tóm tắt & Điều phối', en: 'Review W183–185: Risk, Synthesis & Moderation' },
      subtitle: { vi: 'were we to, threshold, distill, whereas, weigh in', en: 'Consolidate risk framing, neutral synthesis, and facilitation' },
      goal: {
        vi: 'Ôn tập câu điều kiện đảo ngữ phân tích rủi ro, tóm tắt trung lập các phe quan điểm và kỹ năng điều phối.',
        en: 'Review inverted conditionals for risk, neutral viewpoint synthesis, and panel moderation.',
      },
      intro: {
        vi: 'Ngày 4 ôn tập 3 tuần cuối của Module 1: Giả định rủi ro (Tuần 183), Tóm tắt đa chiều (Tuần 184) và Điều phối bàn tròn (Tuần 185).',
        en: 'Day 4 reviews Weeks 183–185: risk hypotheticals, neutral synthesis, and roundtable moderation.',
      },
      vocab: [
        { en: 'threshold', ipa: '/ˈθreʃ.hoʊld/', vi: 'ngưỡng kích hoạt', example: 'Set a clear threshold before launch.', exampleVi: 'Hãy đặt ngưỡng rõ ràng trước khi ra mắt.' },
        { en: 'distill', ipa: '/dɪˈstɪl/', vi: 'chắt lọc ý chính', example: 'Distill competing views into one consensus and one divergence.', exampleVi: 'Chắt lọc các góc nhìn thành một điểm đồng thuận và một điểm khác biệt.' },
        { en: 'whereas', ipa: '/ˌwerˈæz/', vi: 'trong khi đó', example: 'Sales favors speed, whereas Finance favors predictability.', exampleVi: 'Sales chuộng tốc độ, trong khi Tài chính chuộng sự ổn định.' },
        { en: 'weigh in', ipa: '/weɪ ɪn/', vi: 'tham gia góp ý', example: 'Invite quieter teammates to weigh in early.', exampleVi: 'Hãy mời các đồng đội ít nói góp ý sớm.' },
      ],
      patterns: [
        {
          en: 'Were [X] to stall, our threshold is [Y]; to distill the room, Team A stresses [A], whereas Team B stresses [B].',
          vi: 'Nếu [X] bị kẹt, ngưỡng của ta là [Y]; chắt lọc lại thì Nhóm A nhấn mạnh [A], trong khi Nhóm B nhấn mạnh [B].',
        },
      ],
      pronunciation: [
        {
          sound: 'threshold /ˈθreʃ.hoʊld/',
          ipa: '/ˈθreʃ.hoʊld/',
          tip: { vi: 'Âm đầu /θr/ gọn, rõ: THRESH-hohld.', en: 'Crisp /θr/: THRESH-hohld.' },
          example: 'threshold · distill · whereas',
        },
      ],
      audioLines: [
        { speaker: 'A', speakerLabel: 'Moderator', text: 'To distill our risk review, everyone agrees we need a backup plan for Friday.' },
        { speaker: 'B', speakerLabel: 'Alex', text: 'Right—were the main server to slow down, our threshold is two minutes before switching to backup.' },
        { speaker: 'A', speakerLabel: 'Moderator', text: 'Great. Finance prefers keeping costs flat, whereas Ops wants an extra engineer on standby. Linh, would you like to weigh in?' },
        { speaker: 'B', speakerLabel: 'Alex', text: 'Also, for the sake of time, let us lock the standby engineer for peak hours only.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại ôn tập và trả lời 3 câu hỏi kiểm tra.', en: 'Listen to the review dialogue and answer the 3 quiz questions.' },
        { vi: 'Thu âm câu dùng đảo ngữ "Were ... to ..." + "threshold".', en: 'Record a sentence using "Were ... to ..." and "threshold".' },
      ],
      voicePromptEn: 'Were the server to slow down, our threshold is two minutes before falling back on the backup.',
      voicePromptVi: 'Nếu máy chủ chậm lại, ngưỡng của ta là hai phút trước khi chuyển sang hệ thống dự phòng.',
      nextDayTeaser: { vi: 'Ngày 5: Bài tổng hợp Module 1 — Từ Luận điểm đến Khuyến nghị hành động!', en: 'Day 5: Module 1 Capstone Pitch — From Claim to Action!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại ôn tập và chọn đáp án đúng.', en: 'Listen to the review exchange and choose the correct answer.' },
        items: [
          {
            id: 'w186d4-q1',
            question: { vi: 'Ngưỡng thời gian trước khi chuyển sang máy chủ dự phòng là bao lâu?', en: 'What is the threshold before switching to the backup server?' },
            options: ['Ten seconds', 'Two minutes', 'Ten minutes'],
            correctIndex: 1,
            explanation: { vi: 'Ngưỡng là 2 phút nếu máy chủ chính chậm lại.', en: 'The threshold is two minutes.' },
          },
          {
            id: 'w186d4-q2',
            question: { vi: 'Quan điểm của Tài chính (Finance) khác với Vận hành (Ops) thế nào?', en: 'How does Finance differ from Ops?' },
            options: ['Finance wants flat costs, whereas Ops wants an extra standby engineer', 'Finance wants two extra engineers', 'Ops wants to cancel Friday'],
            correctIndex: 0,
            explanation: { vi: 'Tài chính muốn giữ nguyên chi phí, còn Vận hành muốn thêm một kỹ sư trực dự phòng.', en: 'Finance prefers flat costs, whereas Ops wants an extra standby engineer.' },
          },
          {
            id: 'w186d4-q3',
            question: { vi: 'Giải pháp dung hòa cuối cùng cho kỹ sư trực là gì?', en: 'What compromise is suggested for the standby engineer?' },
            options: ['Locking standby coverage for peak hours only', 'Hiring three contractors', 'Skipping the backup'],
            correctIndex: 0,
            explanation: { vi: 'Chỉ bố trí kỹ sư trực dự phòng trong khung giờ cao điểm.', en: 'Booking standby coverage for peak hours only.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'checkpoint-16-capstone-monologue',
      title: { vi: 'Tổng hợp Module 1: Bài thuyết phục 60 giây toàn diện', en: 'Module 1 Capstone: 60-Second Persuasive Pitch' },
      subtitle: { vi: 'Claim, Evidence, Trade-off, Contingency & Call to Action', en: 'Weave every Module 1 skill into one executive-ready pitch' },
      goal: {
        vi: 'Trình bày một bài nói 60 giây hoàn chỉnh kết hợp: Luận điểm → Số liệu chuẩn → Đánh đổi → Dự phòng rủi ro → Kêu gọi hành động.',
        en: 'Deliver a 60-second pitch weaving Claim, Benchmarked Data, Trade-off, Contingency, and Call to Action.',
      },
      intro: {
        vi: 'Hôm nay bạn tự tổng hợp toàn bộ Module 1 thành một bài thuyết trình ngắn gọn, sắc bén và đầy sức thuyết phục.',
        en: 'Today you pull all of Module 1 together into one sharp, executive-ready 60-second pitch.',
      },
      vocab: [
        { en: 'cohesive', ipa: '/koʊˈhiː.sɪv/', vi: 'chặt chẽ, gắn kết liền mạch', example: 'A cohesive pitch connects data, trade-offs, and next steps.', exampleVi: 'Một bài thuyết trình chặt chẽ kết nối số liệu, đánh đổi và bước tiếp theo.' },
      ],
      patterns: [
        {
          en: 'My central claim is [X]. Against our benchmark, [data]. On balance, [trade-off], and provided [safeguard], our call to action is [Z].',
          vi: 'Luận điểm chính là [X]. So với mốc chuẩn thì [số liệu]. Cân nhắc mọi mặt thì [đánh đổi], và với [hàng rào bảo vệ], đề xuất hành động là [Z].',
        },
      ],
      pronunciation: [
        {
          sound: 'cohesive /koʊˈhiː.sɪv/',
          ipa: '/koʊˈhiː.sɪv/',
          tip: { vi: 'Nhấn âm 2 HEE: koh-HEE-siv.', en: 'Stress HEE: koh-HEE-siv.' },
          example: 'cohesive · substantiate · contingency',
        },
      ],
      audioLines: [
        'My central claim is that a phased onboarding upgrade will lift retention without straining engineering.',
        'Against our industry benchmark, our four-week pilot raised completion by fifteen percent, translating into 120 support hours saved.',
        'Admittedly, migrating all users at once carries risk; on balance, a phased rollout de-risks the switch.',
        'Were any error rate to cross two percent, our contingency is rolling back automatically.',
        'These results underscore our call to action: approve phase one for Monday.',
      ],
      missionSteps: [
        { vi: 'Nghe bài nói tổng hợp 5 câu và chú ý nhịp ngắt giữa các phần.', en: 'Listen to the 5-line capstone pitch and note the pacing.' },
        { vi: 'Thu âm bài thuyết phục 5 câu của riêng bạn.', en: 'Record your own 5-sentence Module 1 capstone pitch.' },
      ],
      voicePromptEn: 'Against our benchmark, the pilot raised completion by fifteen percent; on balance, a phased rollout de-risks our call to action.',
      voicePromptVi: 'So với mốc chuẩn, thử nghiệm tăng tỷ lệ hoàn thành 15%; cân nhắc mọi mặt, triển khai phân kỳ giúp giảm rủi ro cho đề xuất hành động.',
      nextDayTeaser: { vi: 'Ngày 6: Phản xạ nhanh tổng hợp toàn Module 1 (Tuần 177–185)!', en: 'Day 6: Full Module 1 speed drill!' },
    },
    {
      dayNumber: 6,
      slug: 'checkpoint-16-full-speed-drill',
      title: { vi: 'Phản xạ nhanh Tổng hợp Module 1', en: 'Checkpoint 16 Speed Drill: Full Module 1' },
      subtitle: { vi: 'substantiate, take for granted, stem from, outweigh, distill', en: 'Switch smoothly across argumentation, risk, and synthesis' },
      goal: {
        vi: 'Phản xạ linh hoạt qua cả 6 kỹ năng cốt lõi của Module 1 trong thời gian giới hạn 5–6 giây.',
        en: 'Switch rapidly across argumentation, assumption checks, risk, data, objections, and synthesis.',
      },
      intro: {
        vi: 'Bài kiểm tra phản xạ tổng hợp Tuần 177–185! Mỗi câu đại diện cho một kỹ năng quan trọng trong Module 1.',
        en: 'Your Module 1 rapid-fire review! Each prompt tests a different core persuasion skill from Weeks 177–185.',
      },
      vocab: [
        { en: 'agile', ipa: '/ˈædʒ.əl/', vi: 'linh hoạt, ứng biến nhanh', example: 'Being agile in Q&A comes from practicing core frames.', exampleVi: 'Ứng biến nhanh trong hỏi đáp đến từ việc luyện các khung câu cốt lõi.' },
      ],
      patterns: [
        {
          en: 'State the frame first, then fill in the specific detail.',
          vi: 'Nêu khung câu trước, rồi điền chi tiết cụ thể sau.',
        },
      ],
      pronunciation: [
        {
          sound: 'agile /ˈædʒ.əl/',
          ipa: '/ˈædʒ.əl/',
          tip: { vi: 'Nhấn âm đầu AJ: AJ-uhl.', en: 'Stress AJ: AJ-uhl.' },
          example: 'agile · substantiate · distill',
        },
      ],
      audioLines: [
        'In live meetings, you switch roles constantly: arguer, skeptic, analyst, and moderator.',
        'Use this drill to test your speed across all of them.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 6 câu phản xạ nhanh tổng hợp bên dưới.', en: 'Complete all 6 review speed-drill prompts below.' },
        { vi: 'Ghi chú lại 1–2 kỹ năng bạn muốn ưu tiên dùng trong bài nhập vai Ngày 7.', en: 'Pick 1–2 phrases to showcase in tomorrow’s capstone role-play.' },
      ],
      voicePromptEn: 'That is a legitimate concern; on balance, a phased pilot de-risks the cost and tests our root assumption.',
      voicePromptVi: 'Đó là băn khoăn chính đáng; cân nhắc mọi mặt, thử nghiệm phân kỳ giúp giảm rủi ro chi phí và kiểm chứng giả định gốc.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai Tổng kết Module 1 — Hội đồng chiến lược cùng Phó chủ tịch Morgan!', en: 'Day 7: Checkpoint 16 Capstone Role-Play with VP Morgan!' },
      speedDrill: [
        {
          id: 'w186-sd1',
          questionEn: 'Counter a "do it now or fail" binary choice politely (W177).',
          questionVi: 'Hóa giải lựa chọn cực đoan "làm ngay hoặc thất bại" (W177).',
          responseSeconds: 6,
          modelAnswerEn: 'Framing this as all-or-nothing is a false dilemma; a third option is a two-week pilot.',
          hintVi: 'Dùng "false dilemma".',
        },
        {
          id: 'w186-sd2',
          questionEn: 'Surface an unspoken assumption without sounding accusatory (W178).',
          questionVi: 'Chỉ ra một giả định ngầm mà không gây cảm giác công kích (W178).',
          responseSeconds: 6,
          modelAnswerEn: 'I wonder if we are taking for granted that all clients have dedicated IT staff.',
          hintVi: 'Dùng "take for granted".',
        },
        {
          id: 'w186-sd3',
          questionEn: 'Warn that a speed-only bonus might hurt quality (W179).',
          questionVi: 'Cảnh báo thưởng thuần tốc độ có thể hại chất lượng (W179).',
          responseSeconds: 6,
          modelAnswerEn: 'Rewarding speed alone could backfire by creating a perverse incentive to rush work.',
          hintVi: 'Dùng "backfire" và "perverse incentive".',
        },
        {
          id: 'w186-sd4',
          questionEn: 'Make a decisive priority call weighing cost vs. long-term value (W180).',
          questionVi: 'Chốt thứ tự ưu tiên giữa chi phí và giá trị dài hạn (W180).',
          responseSeconds: 6,
          modelAnswerEn: 'On balance, I recommend investing in reliability because long-term retention outweighs upfront cost.',
          hintVi: 'Dùng "On balance" và "outweigh".',
        },
        {
          id: 'w186-sd5',
          questionEn: 'Handle a tough objection where you lack the exact number right now (W182).',
          questionVi: 'Xử lý câu hỏi khi bạn chưa có sẵn con số chính xác ngay lúc đó (W182).',
          responseSeconds: 6,
          modelAnswerEn: 'I do not have that figure on hand, and rather than speculate, I will follow up by four today.',
          hintVi: 'Dùng "on hand", "speculate", và "follow up".',
        },
        {
          id: 'w186-sd6',
          questionEn: 'Distill a two-sided debate neutrally and name one open question (W184).',
          questionVi: 'Chắt lọc trung lập cuộc tranh luận hai phe và nêu 1 câu hỏi mở (W184).',
          responseSeconds: 6,
          modelAnswerEn: 'Sales favors speed, whereas Finance stresses margin, leaving pilot length as our one open question.',
          hintVi: 'Dùng "whereas" và "open question".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'checkpoint-16-executive-capstone-roleplay',
      title: { vi: 'Nhập vai Tổng kết Checkpoint 16: Hội đồng Chiến lược', en: 'Checkpoint 16 Role-Play: Executive Strategy Review' },
      subtitle: { vi: 'CER, Trade-offs, Data Caveats, Risk & Synthesis', en: 'Lead a high-stakes strategy review with VP Morgan' },
      goal: {
        vi: 'Vận dụng tổng hợp kỹ năng Tuần 177–185 để bảo vệ đề xuất chiến lược trước Phó chủ tịch Morgan: lập luận dữ liệu, xử lý phản đối, phân tích rủi ro và tóm tắt đồng thuận.',
        en: 'Integrate Weeks 177–185 in a high-stakes review with VP Morgan: present data, handle objections, address risk, and confirm alignment.',
      },
      intro: {
        vi: 'Bài thi tổng kết Checkpoint 16! Phó chủ tịch Morgan sẽ thử thách bạn ở mọi góc độ: từ cỡ mẫu số liệu, tác động ngoài ý muốn, đánh đổi ngân sách đến tóm tắt đa phòng ban.',
        en: 'Checkpoint 16 Capstone! VP Morgan will test you across data caveats, unintended consequences, budget trade-offs, and cross-team synthesis.',
      },
      vocab: [
        { en: 'sign-off', ipa: '/ˈsaɪn.ɔːf/', vi: 'sự phê duyệt chính thức', example: 'We need final sign-off before kicking off phase one.', exampleVi: 'Ta cần phê duyệt chính thức trước khi khởi động giai đoạn một.' },
      ],
      patterns: [
        {
          en: 'On balance, provided we put [safeguard] in place, we can de-risk [concern] and stay on the same page.',
          vi: 'Cân nhắc mọi mặt, với điều kiện có [hàng rào bảo vệ], ta có thể giảm rủi ro [băn khoăn] và giữ đồng thuận chung.',
        },
      ],
      pronunciation: [
        {
          sound: 'substantiate /səbˈstæn.ʃi.eɪt/',
          ipa: '/səbˈstæn.ʃi.eɪt/',
          tip: { vi: 'Giữ phong thái bình tĩnh, phát âm rõ các từ khóa B2.', en: 'Maintain calm executive poise and clear stress.' },
          example: 'substantiate · caveat · on balance · threshold',
        },
      ],
      audioLines: [
        'Combine your strongest Module 1 habits: lead with a clear claim, be transparent about caveats, validate objections, and close with neutral alignment.',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 4 lượt đối thoại tổng hợp với VP Morgan.', en: 'Complete all 4 capstone turns with VP Morgan.' },
        { vi: 'Tự chấm điểm theo 3 tiêu chí rubric để hoàn tất Checkpoint 16!', en: 'Self-assess against the 3 rubric criteria to complete Checkpoint 16!' },
      ],
      voicePromptEn: 'On balance, I recommend a phased thirty-day pilot with a two-percent error threshold so we de-risk the rollout.',
      voicePromptVi: 'Cân nhắc mọi mặt, tôi khuyến nghị thử nghiệm phân kỳ 30 ngày với ngưỡng lỗi 2% để giảm rủi ro triển khai.',
      nextDayTeaser: { vi: 'Chúc mừng bạn hoàn thành Module 1 (B1→B2)! Hẹn gặp ở Module 2!', en: 'Congrats on completing Module 1 (B1→B2)! See you in Module 2!' },
      rolePlay: {
        scenario: { vi: 'Phiên họp chiến lược tổng kết Module 1 với Phó chủ tịch Morgan để xin phê duyệt chương trình tự động hóa hỗ trợ.', en: 'Executive strategy review with VP Morgan requesting sign-off on a support automation rollout.' },
        partnerName: 'Morgan',
        learnerRole: 'Senior Operations Lead',
        lines: [
          { speaker: 'partner', en: 'Welcome back. Give me your central recommendation on the support automation rollout—and be honest about any caveats in the data.', vi: 'Chào mừng quay lại. Hãy nêu khuyến nghị trung tâm về triển khai tự động hóa hỗ trợ—và thành thật về các lưu ý trong số liệu nhé.' },
          { speaker: 'learner', en: 'My central claim is that guided automation cuts ticket handling by eighteen percent, corroborated by our pilot against the industry benchmark. One caveat is that we tested web users first, yet the median lift is strong.', vi: 'Luận điểm chính của tôi là tự động hóa có hướng dẫn giảm 18% thời gian xử lý phiếu, được xác nhận bởi thử nghiệm so với mốc chuẩn ngành. Một lưu ý là ta mới thử trên web, nhưng mức tăng trung vị rất vững.', hint: { vi: 'Kết hợp Claim + Benchmark + Caveat minh bạch.', en: 'Combine Claim, Benchmark, and transparent Caveat.' } },
          { speaker: 'partner', en: 'Fair transparency. Still, Finance thinks it is too expensive right now, whereas Support worries automated replies could backfire if customers feel ignored.', vi: 'Minh bạch như vậy là tốt. Tuy nhiên, Tài chính cho rằng hiện tại quá tốn kém, còn Hỗ trợ khách hàng lo phản hồi tự động có thể phản tác dụng nếu khách cảm thấy bị phớt lờ.' },
          { speaker: 'learner', en: 'Both concerns are legitimate. Putting Finance’s cost in perspective, the cost of inaction on overtime is higher; and to keep automation from backfiring on Support, we add a safeguard routing complex disputes straight to humans.', vi: 'Cả hai băn khoăn đều chính đáng. Đặt chi phí của Tài chính vào toàn cảnh, cái giá của việc đứng yên trước chi phí tăng ca còn cao hơn; và để tránh phản tác dụng với Hỗ trợ, ta thêm hàng rào chuyển thẳng các ca phức tạp cho nhân sự xử lý.', hint: { vi: 'Validate + Cost of inaction + Safeguard chống backfire.', en: 'Validate both camps, address cost of inaction, and add a safeguard.' } },
          { speaker: 'partner', en: 'Smart. Were the automation to misfire during peak week, what threshold triggers a rollback?', vi: 'Thông minh đấy. Nếu hệ thống tự động gặp trục trặc vào tuần cao điểm, ngưỡng nào sẽ kích hoạt việc quay lại phiên bản cũ?' },
          { speaker: 'learner', en: 'Were satisfaction to dip or error rates to cross our two-percent threshold, we fall back on manual routing immediately with one engineer on standby.', vi: 'Nếu mức hài lòng giảm hoặc tỷ lệ lỗi vượt ngưỡng 2%, ta lập tức chuyển về điều phối thủ công với một kỹ sư trực sẵn sàng.', hint: { vi: 'Dùng đảo ngữ "Were ... to ..." + "threshold" + "fall back on".', en: 'Use an inverted conditional, threshold, and fallback.' } },
          { speaker: 'partner', en: 'Okay, summarize where we stand so we can wrap up and sign off.', vi: 'Được rồi, bạn tóm tắt lại tình hình hiện tại để ta kết thúc và chốt phê duyệt nhé.' },
          { speaker: 'learner', en: 'To distill our alignment, on balance we prioritize a phased thirty-day rollout provided that our quality safeguard is active—leaving regional training dates as our one open question for Friday. Are we on the same page for sign-off?', vi: 'Chắt lọc lại sự đồng thuận, cân nhắc mọi mặt ta ưu tiên triển khai phân kỳ 30 ngày với điều kiện hàng rào chất lượng được bật—chỉ còn lịch đào tạo vùng là câu hỏi mở cho thứ Sáu. Ta cùng thống nhất để phê duyệt chứ ạ?', hint: { vi: 'Chốt "distill", "on balance", "provided that", "open question", "on the same page".', en: 'Synthesize decisively and confirm alignment for sign-off.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w186-c1', label: { vi: 'Lập luận CER & minh bạch số liệu', en: 'CER logic & transparent data' }, description: { vi: 'Nêu rõ luận điểm, mốc chuẩn và lưu ý giới hạn (caveat).', en: 'Paired a clear claim with benchmarked data and honest caveats.' }, maxPoints: 5 },
        { id: 'w186-c2', label: { vi: 'Xử lý phản đối & dự phòng rủi ro B2', en: 'Objections & inverted-conditional risk' }, description: { vi: 'Hóa giải phản đối chi phí/chất lượng và đặt ngưỡng kích hoạt rõ ràng.', en: 'Reframed objections and used "Were..." + threshold fallbacks.' }, maxPoints: 5 },
        { id: 'w186-c3', label: { vi: 'Tổng hợp đa chiều & chốt đồng thuận', en: 'Multi-viewpoint synthesis & sign-off' }, description: { vi: 'Chốt gọn gàng, trung lập và kiểm chứng "on the same page".', en: 'Distilled alignment clearly to secure sign-off.' }, maxPoints: 5 },
      ],
    },
  ],
});

export const WEEKS_182_TO_186: LessonDay[] = [
  ...WEEK_182,
  ...WEEK_183,
  ...WEEK_184,
  ...WEEK_185,
  ...WEEK_186,
];
