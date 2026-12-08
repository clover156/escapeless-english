import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_247 = buildWeekLessons({
  weekNumber: 247,
  level: 'Level B1→B2',
  weekTitleVi: 'Thiên kiến nhận thức trong quyết định hằng ngày',
  weekTitleEn: 'Cognitive Biases in Everyday Decisions',
  days: [
    {
      dayNumber: 1,
      slug: 'cognitive-biases-intro',
      title: { vi: 'Thiên kiến nhận thức & Bẫy tư duy nhanh', en: 'Cognitive Biases & Mental Shortcuts' },
      subtitle: { vi: 'cognitive bias, confirmation bias, intuition, objective, jump to conclusions', en: 'Explain why smart people still make predictable mental errors' },
      goal: {
        vi: 'Giải thích được khái niệm thiên kiến nhận thức và nhận diện cách não bộ dùng lối tắt khi ra quyết định.',
        en: 'Explain what cognitive biases are and how mental shortcuts shape everyday judgments.',
      },
      intro: {
        vi: 'Chào mừng bạn đến với Module 8 (B1→B2): Khoa học, Sức khỏe & Tâm lý học! Tuần 247 mở đầu bằng cách bộ não con người tự đánh lừa chính mình qua các thiên kiến nhận thức (cognitive biases).',
        en: 'Welcome to Module 8: Science, Health & Psychology! Week 247 explores how our brains rely on mental shortcuts—and why those shortcuts sometimes mislead us.',
      },
      vocab: [
        { en: 'cognitive bias', ipa: '/ˈkɑːɡ.nə.t̬ɪv ˈbaɪ.əs/', vi: 'thiên kiến nhận thức', example: 'Recognizing our own cognitive biases is the first step toward clearer thinking.', exampleVi: 'Nhận ra thiên kiến nhận thức của chính mình là bước đầu để tư duy sáng suốt hơn.' },
        { en: 'confirmation bias', ipa: '/ˌkɑːn.fɚˈmeɪ.ʃən ˈbaɪ.əs/', vi: 'thiên kiến xác nhận (chỉ tìm thông tin ủng hộ ý kiến sẵn có)', example: 'Confirmation bias makes us click on headlines that already match our beliefs.', exampleVi: 'Thiên kiến xác nhận khiến chúng ta hay bấm vào những tiêu đề hợp với niềm tin sẵn có.' },
        { en: 'mental shortcut', ipa: '/ˈmen.təl ˈʃɔːrt.kʌt/', vi: 'lối tắt tư duy', example: 'The brain uses mental shortcuts to save energy when decisions feel urgent.', exampleVi: 'Não bộ dùng lối tắt tư duy để tiết kiệm năng lượng khi quyết định có vẻ gấp rút.' },
        { en: 'jump to conclusions', ipa: '/dʒʌmp tə kənˈkluː.ʒənz/', vi: 'vội vàng kết luận', example: 'Without checking the full data, it is easy to jump to conclusions.', exampleVi: 'Nếu không kiểm tra đủ dữ liệu, ta rất dễ vội vàng kết luận.' },
        { en: 'objective', ipa: '/əbˈdʒek.tɪv/', vi: 'khách quan', example: 'Asking a colleague for feedback helps us stay more objective.', exampleVi: 'Nhờ đồng nghiệp góp ý giúp chúng ta giữ được góc nhìn khách quan hơn.' },
      ],
      patterns: [
        {
          en: 'Rather than [evaluating the evidence objectively], we tend to [rely on mental shortcuts].',
          vi: 'Thay vì [đánh giá bằng chứng một cách khách quan], chúng ta có xu hướng [dựa vào lối tắt tư duy].',
          note: { vi: '"Rather than + V-ing" giúp câu B2 sắc nét khi đối chiếu hai hành vi.', en: '"Rather than + V-ing" cleanly contrasts two behaviors at B2 level.' },
        },
        {
          en: 'Because of [confirmation bias], people often [dismiss information that challenges their view].',
          vi: 'Do [thiên kiến xác nhận], mọi người thường [bác bỏ thông tin thách thức quan điểm của họ].',
        },
      ],
      pronunciation: [
        {
          sound: 'cognitive /ˈkɑːɡ.nə.t̬ɪv/',
          ipa: '/ˈkɑːɡ.nə.t̬ɪv/',
          tip: { vi: 'Nhấn âm đầu COG: KOG-nờ-tiv, âm /ɡ/ rõ.', en: 'Stress COG: KOG-nuh-tiv.' },
          example: 'cognitive bias · confirmation · objective',
        },
      ],
      audioLines: [
        'Every day, we make thousands of decisions—from what to buy to whom to trust.',
        'To handle that load, the human brain relies on fast mental shortcuts.',
        'While these shortcuts save time, they also create predictable cognitive biases.',
        'Confirmation bias, for instance, pushes us to notice evidence that supports what we already believe.',
        'Rather than jumping to conclusions, slowing down helps us think more objectively.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu, chú ý cấu trúc "Rather than + V-ing" và "tend to".', en: 'Listen to the 5 lines, noting "Rather than + V-ing" and "tend to".' },
        { vi: 'Thu âm 3 câu mô tả một lần bạn nhận ra mình từng bị thiên kiến xác nhận.', en: 'Record 3 sentences about a time you noticed confirmation bias in yourself or others.' },
      ],
      voicePromptEn: 'Rather than jumping to conclusions, we should pause and check whether confirmation bias is influencing us.',
      voicePromptVi: 'Thay vì vội vàng kết luận, ta nên dừng lại và kiểm tra xem thiên kiến xác nhận có đang chi phối mình không.',
      nextDayTeaser: { vi: 'Ngày 2: Ngụy biện chi phí chìm (Sunk Cost Fallacy) & Quyết định mua sắm!', en: 'Day 2: The Sunk Cost Fallacy & everyday spending choices!' },
    },
    {
      dayNumber: 2,
      slug: 'sunk-cost-fallacy',
      title: { vi: 'Ngụy biện chi phí chìm & Áp lực bỏ cuộc', en: 'The Sunk Cost Fallacy & Walking Away' },
      subtitle: { vi: 'sunk cost, cut your losses, rational, invest, walk away', en: 'Discuss why we stick with bad choices just because we already paid' },
      goal: {
        vi: 'Nghe hiểu khái niệm chi phí chìm và giải thích được vì sao người ta khó từ bỏ một lựa chọn không còn phù hợp.',
        en: 'Understand the sunk cost fallacy and explain why people hesitate to abandon failing plans.',
      },
      intro: {
        vi: 'Bạn đã bao giờ xem hết một bộ phim dở tệ chỉ vì lỡ mua vé chưa? Đó chính là "sunk cost fallacy" (ngụy biện chi phí chìm).',
        en: 'Have you ever sat through a terrible movie just because you paid for the ticket? That is the classic sunk cost fallacy.',
      },
      vocab: [
        { en: 'sunk cost', ipa: '/ˌsʌŋk ˈkɑːst/', vi: 'chi phí chìm (đã bỏ ra và không lấy lại được)', example: 'The money you spent last year is a sunk cost—it should not control next year’s plan.', exampleVi: 'Số tiền bạn tiêu năm ngoái là chi phí chìm—nó không nên chi phối kế hoạch năm tới.' },
        { en: 'cut one’s losses', ipa: '/kʌt wʌnz ˈlɑː.sɪz/', vi: 'dừng lỗ, ngừng đầu tư thêm vào việc không hiệu quả', example: 'Sometimes the smartest move is to cut your losses early.', exampleVi: 'Đôi khi bước đi khôn ngoan nhất là dừng lỗ sớm.' },
        { en: 'rational', ipa: '/ˈræʃ.ən.əl/', vi: 'hợp lý, có lý trí', example: 'It feels hard emotionally, even though walking away is the rational choice.', exampleVi: 'Về mặt cảm xúc thì khó, dù rời đi mới là lựa chọn hợp lý.' },
        { en: 'justify', ipa: '/ˈdʒʌs.tə.faɪ/', vi: 'biện minh, lý giải hợp lý', example: 'We often justify staying in a bad project because of the hours already invested.', exampleVi: 'Ta hay biện minh cho việc bám trụ dự án dở vì số giờ đã bỏ ra.' },
      ],
      patterns: [
        {
          en: 'Even though [we have already invested time], the [rational] choice is to [cut our losses].',
          vi: 'Dù [chúng ta đã đầu tư thời gian], lựa chọn [hợp lý] là [dừng lỗ].',
        },
        {
          en: 'People tend to [justify] continuing simply because [they hate feeling wasteful].',
          vi: 'Mọi người hay [biện minh] cho việc tiếp tục chỉ vì [họ ghét cảm giác lãng phí].',
        },
      ],
      pronunciation: [
        {
          sound: 'rational /ˈræʃ.ən.əl/',
          ipa: '/ˈræʃ.ən.əl/',
          tip: { vi: 'Âm /æ/ ở RASH, âm giữa lướt nhẹ: RÁ-shờ-nồl.', en: 'Short /æ/ in RASH: RASH-uh-nuhl.' },
          example: 'rational · justify · sunk cost',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Are you still taking that evening coding course? You said last month it was poorly organized.' },
        { speaker: 'B', text: 'I know, I keep forcing myself to attend because I already paid the full tuition.' },
        { speaker: 'A', text: 'That sounds like the sunk cost fallacy. Whether you go or not, that money is already gone.' },
        { speaker: 'B', text: 'True. If I keep going, I am losing both my money and six hours of free time every week.' },
        { speaker: 'A', text: 'Exactly. Cutting your losses now frees you up for a better course.' },
        { speaker: 'B', text: 'You are right. It is time to make a rational decision instead of trying to justify a bad purchase.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại giữa A và B và hoàn thành 3 câu hỏi.', en: 'Listen to the dialogue and answer the 3 quiz items.' },
        { vi: 'Nói to 2 câu về một tình huống nên "cut your losses".', en: 'Say 2 sentences about a situation where cutting your losses makes sense.' },
      ],
      voicePromptEn: 'Even though I already paid for it, staying is a sunk cost, so the rational choice is to cut my losses.',
      voicePromptVi: 'Dù đã trả tiền rồi, việc ở lại chỉ là chi phí chìm, nên lựa chọn hợp lý là dừng lỗ.',
      nextDayTeaser: { vi: 'Ngày 3: Hiệu ứng mỏ neo (Anchoring Effect) trong đàm phán & giá cả!', en: 'Day 3: The Anchoring Effect in pricing and negotiation!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen and select the correct answer.' },
        items: [
          {
            id: 'w247d2-q1',
            question: { vi: 'Tại sao người B vẫn tiếp tục học khóa lập trình dù chất lượng kém?', en: 'Why does Speaker B keep attending the poorly organized course?' },
            options: ['The teacher is a close friend', 'They already paid the full tuition', 'It is required for graduation'],
            correctIndex: 1,
            explanation: { vi: 'Người B đã đóng toàn bộ học phí nên ngại bỏ.', en: 'Speaker B already paid the full tuition.' },
          },
          {
            id: 'w247d2-q2',
            question: { vi: 'Người B nhận ra mình mất thêm gì nếu tiếp tục học?', en: 'What else does Speaker B lose by continuing?' },
            options: ['Six hours of free time each week', 'Their current job', 'A scholarship'],
            correctIndex: 0,
            explanation: { vi: 'Ngoài tiền đã mất, người B mất thêm 6 tiếng rảnh mỗi tuần.', en: 'Six hours of free time every week.' },
          },
          {
            id: 'w247d2-q3',
            question: { vi: 'Lời khuyên của người A là gì?', en: 'What does Speaker A advise?' },
            options: ['Ask for extra homework', 'Cut their losses and free up time', 'Pay for a private tutor'],
            correctIndex: 1,
            explanation: { vi: 'Người A khuyên nên dừng lỗ để dành thời gian cho khóa tốt hơn.', en: 'Cut their losses now to free up time for a better course.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'anchoring-framing-effects',
      title: { vi: 'Hiệu ứng mỏ neo & Cách đóng khung thông tin', en: 'Anchoring & Framing Effects' },
      subtitle: { vi: 'anchor, framing, perception, subtle, discount', en: 'Analyze how numbers and wording shape what feels like a fair deal' },
      goal: {
        vi: 'Phân tích được cách con số đầu tiên (mỏ neo) và cách diễn đạt ảnh hưởng đến quyết định mua sắm hay thương lượng.',
        en: 'Analyze how initial reference numbers and wording shape consumer and negotiation choices.',
      },
      intro: {
        vi: 'Tại sao một chiếc áo ghi "giảm từ 2 triệu xuống 900 nghìn" lại hấp dẫn hơn hẳn chiếc áo niêm yết thẳng 900 nghìn? Hôm nay ta tìm hiểu Anchoring và Framing.',
        en: 'Why does a jacket marked "down from \$100 to \$45" feel like a steal compared to one simply priced at \$45? Today we unpack anchoring and framing.',
      },
      vocab: [
        { en: 'anchoring effect', ipa: '/ˈæŋ.kɚ.ɪŋ ɪˈfekt/', vi: 'hiệu ứng mỏ neo (bị chi phối bởi thông tin/con số đầu tiên)', example: 'Stores use high original prices to trigger the anchoring effect.', exampleVi: 'Các cửa hàng dùng giá gốc cao để kích hoạt hiệu ứng mỏ neo.' },
        { en: 'framing', ipa: '/ˈfreɪ.mɪŋ/', vi: 'cách đóng khung / cách trình bày thông tin', example: 'Positive framing, such as "90% fat-free," sounds healthier than "10% fat."', exampleVi: 'Cách nói tích cực như "90% không béo" nghe lành mạnh hơn "10% chất béo".' },
        { en: 'subtle', ipa: '/ˈsʌt.əl/', vi: 'tinh vi, khó nhận ra ngay', example: 'The shift in wording was subtle, yet it doubled sign-ups.', exampleVi: 'Sự thay đổi câu chữ rất tinh tế, nhưng đã giúp lượt đăng ký tăng gấp đôi.' },
        { en: 'perception', ipa: '/pɚˈsep.ʃən/', vi: 'nhận thức, cách nhìn nhận', example: 'Price tags strongly shape our perception of quality.', exampleVi: 'Nhãn giá tác động mạnh đến nhận thức của chúng ta về chất lượng.' },
      ],
      patterns: [
        {
          en: 'By [presenting the higher figure first], sellers subtly [shape our perception of value].',
          vi: 'Bằng cách [đưa ra con số cao trước], người bán khéo léo [định hình nhận thức của ta về giá trị].',
        },
        {
          en: 'Depending on how the choice is [framed], people may [react completely differently].',
          vi: 'Tùy vào cách lựa chọn được [đóng khung], mọi người có thể [phản ứng hoàn toàn khác nhau].',
        },
      ],
      pronunciation: [
        {
          sound: 'subtle /ˈsʌt.əl/',
          ipa: '/ˈsʌt.əl/',
          tip: { vi: 'Chữ "b" bị câm! Đọc là SẮT-ồl, không đọc âm /b/.', en: 'The "b" is silent! Pronounce it SUT-uhl.' },
          example: 'subtle · perception · anchor',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Did you notice how that coffee shop lists a huge five-dollar drink right at the top of the menu?' },
        { speaker: 'B', text: 'Yes! That is a classic anchoring tactic. Once you see five dollars, a three-fifty latte suddenly feels cheap.' },
        { speaker: 'A', text: 'And the same goes for framing. Labels say "85% lean meat" instead of "15% fat."' },
        { speaker: 'B', text: 'Exactly. The facts are identical, but subtle framing changes our perception completely.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu quiz.', en: 'Listen and answer the 2 quiz questions.' },
        { vi: 'Đọc chuẩn từ "subtle" (âm b câm) trong câu ví dụ.', en: 'Practice pronouncing "subtle" with a silent "b" in context.' },
      ],
      voicePromptEn: 'Depending on how an offer is framed, a subtle anchor can completely shift our perception of value.',
      voicePromptVi: 'Tùy vào cách lời đề nghị được đóng khung, một mỏ neo tinh tế có thể làm thay đổi hoàn toàn nhận thức về giá trị.',
      nextDayTeaser: { vi: 'Ngày 4: Thiên kiến hiện trạng (Status Quo Bias) & Nỗi sợ thay đổi!', en: 'Day 4: Status Quo Bias & why we resist change!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án chính xác dựa trên hội thoại.', en: 'Select the accurate answer based on the dialogue.' },
        items: [
          {
            id: 'w247d3-q1',
            question: { vi: 'Đặt món đồ uống đắt tiền ở đầu menu nhằm mục đích gì?', en: 'Why is an expensive drink placed at the top of the menu?' },
            options: ['To make mid-priced drinks feel cheaper', 'To hide the prices', 'To discourage ordering'],
            correctIndex: 0,
            explanation: { vi: 'Để tạo mỏ neo giá cao, khiến các món tầm trung có vẻ rẻ hơn.', en: 'To set a high price anchor so other drinks feel cheaper.' },
          },
          {
            id: 'w247d3-q2',
            question: { vi: 'Ví dụ "85% lean meat" minh họa cho điều gì?', en: 'What does the "85% lean meat" label illustrate?' },
            options: ['Confirmation bias', 'Framing', 'Sunk cost'],
            correctIndex: 1,
            explanation: { vi: 'Cùng một sự thật nhưng cách diễn đạt tích cực tạo cảm giác tốt hơn (framing).', en: 'Framing identical facts in a more appealing way.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'status-quo-availability-bias',
      title: { vi: 'Thiên kiến hiện trạng & Hiệu ứng sẵn có', en: 'Status Quo & Availability Bias' },
      subtitle: { vi: 'status quo, availability heuristic, vivid, outweigh, default', en: 'Examine why dramatic stories feel more likely than quiet statistics' },
      goal: {
        vi: 'Phân biệt được thiên kiến hiện trạng và thiên kiến sẵn có khi đánh giá rủi ro.',
        en: 'Distinguish status quo bias from availability bias when assessing everyday risks.',
      },
      intro: {
        vi: 'Vì sao nhiều người sợ đi máy bay hơn đi xe máy dù số liệu tai nạn ngược lại? Đó là do Availability Bias: não đánh giá xác suất dựa trên những hình ảnh sống động dễ nhớ nhất.',
        en: 'Why do vivid news stories make rare risks feel common? Today we look at availability bias and our preference for the status quo.',
      },
      vocab: [
        { en: 'status quo', ipa: '/ˌsteɪ.t̬əs ˈkwoʊ/', vi: 'hiện trạng (giữ nguyên như cũ)', example: 'People often stick to the status quo because change feels risky.', exampleVi: 'Mọi người hay giữ nguyên hiện trạng vì thay đổi tạo cảm giác rủi ro.' },
        { en: 'vivid', ipa: '/ˈvɪv.ɪd/', vi: 'sống động, rõ mồn một', example: 'A vivid news clip stays in memory longer than a dry statistic.', exampleVi: 'Một đoạn tin tức sống động đọng lại trong trí nhớ lâu hơn số liệu khô khan.' },
        { en: 'outweigh', ipa: '/ˌaʊtˈweɪ/', vi: 'nặng ký hơn, lấn át', example: 'Emotion should not outweigh reliable evidence when we plan.', exampleVi: 'Cảm xúc không nên lấn át bằng chứng đáng tin cậy khi ta lập kế hoạch.' },
        { en: 'default', ipa: '/dɪˈfɑːlt/', vi: 'mặc định', example: 'Most users never change the default privacy settings.', exampleVi: 'Hầu hết người dùng không bao giờ đổi cài đặt quyền riêng tư mặc định.' },
      ],
      patterns: [
        {
          en: 'Because [dramatic examples] are more [vivid], they often [outweigh actual statistics] in our minds.',
          vi: 'Vì [những ví dụ kịch tính] thường [sống động] hơn, chúng hay [lấn át số liệu thực tế] trong tâm trí ta.',
        },
      ],
      pronunciation: [
        {
          sound: 'status quo /ˌsteɪ.t̬əs ˈkwoʊ/',
          ipa: '/ˌsteɪ.t̬əs ˈkwoʊ/',
          tip: { vi: 'Đọc rõ "STAY-tơs KWOH", không đọc là "kô".', en: 'Pronounce "quo" as KWOH.' },
          example: 'status quo · outweigh · default',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'My cousin refuses to fly, even though statistically driving on highways is far riskier.' },
        { speaker: 'B', text: 'That is availability bias in action. Plane incidents get vivid media coverage, so they come to mind instantly.' },
        { speaker: 'A', text: 'And once a fear feels vivid, it outweighs the actual data.' },
        { speaker: 'B', text: 'True. We also prefer the status quo—staying with what feels familiar—even when a new option is safer.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu quiz.', en: 'Listen and answer the 2 quiz items.' },
        { vi: 'Đặt 1 câu dùng "outweigh" để so sánh cảm xúc và số liệu.', en: 'Make 1 sentence using "outweigh" to contrast emotion and data.' },
      ],
      voicePromptEn: 'Vivid headlines often outweigh calm statistics, pushing us to cling to the familiar status quo.',
      voicePromptVi: 'Những tiêu đề sống động thường lấn át số liệu bình tĩnh, khiến ta bám lấy hiện trạng quen thuộc.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói B2 1–2 phút về cách giảm thiên kiến khi ra quyết định!', en: 'Day 5: 1–2 minute talk on debiasing everyday decisions!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w247d4-q1',
            question: { vi: 'Tại sao người anh họ lại sợ đi máy bay hơn lái xe?', en: 'Why is the cousin more afraid of flying than driving?' },
            options: ['Plane incidents receive vivid media coverage', 'Tickets are too expensive', 'Airports are too far'],
            correctIndex: 0,
            explanation: { vi: 'Tin tức về máy bay thường sống động nên dễ nhớ hơn (availability bias).', en: 'Vivid media coverage makes plane incidents easier to recall.' },
          },
          {
            id: 'w247d4-q2',
            question: { vi: 'Thiên kiến hiện trạng (status quo) khiến ta làm gì?', en: 'What does status quo bias push us to do?' },
            options: ['Take big risks', 'Stick with what feels familiar', 'Ignore all defaults'],
            correctIndex: 1,
            explanation: { vi: 'Giữ nguyên lựa chọn quen thuộc dù có phương án tốt hơn.', en: 'Stay with what feels familiar even when better options exist.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'week247-debiasing-talk',
      title: { vi: 'Tổng hợp: Kiểm soát thiên kiến trong quyết định lớn', en: 'Review: Debiasing Everyday Decisions' },
      subtitle: { vi: 'Kết nối 4 loại thiên kiến và chiến lược phản biện bản thân', en: 'Synthesize Week 247 concepts into a structured B2 talk' },
      goal: {
        vi: 'Trình bày mạch lạc 1–2 phút về thiên kiến nhận thức và cách giảm thiểu sai lầm khi quyết định.',
        en: 'Deliver a 1–2 minute talk explaining cognitive biases and practical debiasing habits.',
      },
      intro: {
        vi: 'Ngày 5 giúp bạn tổng hợp các khái niệm tuần 247 thành một bài phân tích B2 rõ ràng: định nghĩa → ví dụ thực tế → giải pháp kiểm chứng.',
        en: 'Today you will connect Week 247’s concepts into a cohesive B2 explanation: mechanism, real-life example, and practical safeguard.',
      },
      vocab: [
        { en: 'blind spot', ipa: '/ˈblaɪnd spɑːt/', vi: 'điểm mù (trong tư duy)', example: 'A devil’s advocate can reveal our blind spots.', exampleVi: 'Một người phản biện giúp chỉ ra các điểm mù của chúng ta.' },
        { en: 'counteract', ipa: '/ˌkaʊn.t̬ɚˈækt/', vi: 'làm giảm tác động, đối trọng lại', example: 'Writing down pros and cons helps counteract impulse decisions.', exampleVi: 'Viết ra ưu nhược điểm giúp giảm tác động của quyết định bốc đồng.' },
      ],
      patterns: [
        {
          en: 'To [counteract] [confirmation bias], it helps to [actively seek opposing evidence].',
          vi: 'Để [giảm tác động của] [thiên kiến xác nhận], việc [chủ động tìm bằng chứng trái chiều] rất hữu ích.',
        },
      ],
      pronunciation: [
        {
          sound: 'counteract /ˌkaʊn.t̬ɚˈækt/',
          ipa: '/ˌkaʊn.t̬ɚˈækt/',
          tip: { vi: 'Nhấn mạnh ở ACT: kaun-tờ-RÁKT.', en: 'Primary stress on ACT: koun-ter-ACT.' },
          example: 'counteract · blind spot · objective',
        },
      ],
      audioLines: [
        'We like to think our choices are purely rational, yet cognitive biases quietly shape almost every decision.',
        'When we shop, anchoring and framing nudge our perception of what counts as a bargain.',
        'At work, the sunk cost fallacy can trap us in projects that no longer make sense.',
        'Meanwhile, confirmation bias pushes us to ignore facts that challenge our blind spots.',
        'To counteract these mental shortcuts, I try to pause before major commitments and ask what evidence could prove me wrong.',
        'Slowing down does not eliminate bias completely, but it keeps emotion from outweighing good judgment.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu và chú ý cách dùng từ nối: yet, meanwhile, to counteract.', en: 'Listen to the model, noting transitions: yet, meanwhile, to counteract.' },
        { vi: 'Nói 60–90 giây về một thiên kiến bạn thấy phổ biến nhất và cách khắc phục.', en: 'Speak for 60–90 seconds about one common bias and how to counteract it.' },
      ],
      voicePromptEn: 'To counteract confirmation bias and blind spots, I actively look for evidence that challenges my first impression.',
      voicePromptVi: 'Để đối trọng lại thiên kiến xác nhận và điểm mù, tôi chủ động tìm bằng chứng thách thức ấn tượng ban đầu.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ nhanh về thiên kiến nhận thức!', en: 'Day 6: Speed Drill on cognitive biases!' },
    },
    {
      dayNumber: 6,
      slug: 'week247-speed-drill',
      title: { vi: 'Phản xạ nhanh: Thiên kiến nhận thức', en: 'Speed Drill: Cognitive Biases' },
      subtitle: { vi: 'Trả lời sắc bén trong 5–6 giây ở cấp độ B2', en: 'Deliver concise B2 explanations in 5–6 seconds' },
      goal: {
        vi: 'Phản xạ nhanh với câu hỏi về confirmation bias, sunk cost, anchoring và cách ra quyết định khách quan.',
        en: 'Respond smoothly to prompts about confirmation bias, sunk costs, anchoring, and objective thinking.',
      },
      intro: {
        vi: 'Trả lời theo công thức B2: Nêu khái niệm hoặc lập trường + 1 lý do hoặc ví dụ ngắn.',
        en: 'Use the B2 formula: state the concept or stance clearly, then add one brief reason or example.',
      },
      vocab: [
        { en: 'step back', ipa: '/step bæk/', vi: 'lùi lại một bước (để nhìn toàn cảnh)', example: 'Stepping back for ten minutes prevents hasty decisions.', exampleVi: 'Lùi lại mười phút giúp tránh những quyết định vội vàng.' },
      ],
      patterns: [
        {
          en: 'Rather than [acting on impulse], I try to [step back and check the facts].',
          vi: 'Thay vì [hành động bốc đồng], tôi cố gắng [lùi lại và kiểm tra sự thật].',
        },
      ],
      pronunciation: [
        {
          sound: 'objective · rational · subtle',
          ipa: '/əbˈdʒek.tɪv · ˈræʃ.ən.əl · ˈsʌt.əl/',
          tip: { vi: 'Nhớ âm /b/ câm trong "subtle" và nhấn âm 2 trong "objective".', en: 'Silent "b" in "subtle"; stress JEC in "objective".' },
          example: 'objective · rational · subtle',
        },
      ],
      audioLines: [
        'Why do smart people still fall for cognitive biases? Because mental shortcuts happen automatically before we notice!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng thời gian.', en: 'Complete all 5 Speed Drill prompts within the timer.' },
      ],
      voicePromptEn: 'Stepping back helps counteract cognitive biases before we jump to conclusions.',
      voicePromptVi: 'Lùi lại một bước giúp giảm tác động của thiên kiến nhận thức trước khi ta vội kết luận.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai bàn luận với bạn thân về một quyết định đầu tư/mua sắm!', en: 'Day 7: Role-play advising a friend on a biased decision!' },
      speedDrill: [
        {
          id: 'w247-sd1',
          questionEn: 'How does confirmation bias affect how we read the news?',
          questionVi: 'Thiên kiến xác nhận ảnh hưởng thế nào đến cách ta đọc tin tức?',
          responseSeconds: 6,
          modelAnswerEn: 'It makes us click on stories that support our existing beliefs and dismiss opposing facts.',
          hintVi: 'Dùng "support our existing beliefs" hoặc "dismiss".',
        },
        {
          id: 'w247-sd2',
          questionEn: 'What is a classic example of the sunk cost fallacy?',
          questionVi: 'Một ví dụ kinh điển của ngụy biện chi phí chìm là gì?',
          responseSeconds: 6,
          modelAnswerEn: 'Staying in a bad movie or useless course simply because you already paid for it.',
          hintVi: 'Nêu ví dụ phim dở hoặc khóa học đã trả tiền.',
        },
        {
          id: 'w247-sd3',
          questionEn: 'How do stores use the anchoring effect?',
          questionVi: 'Các cửa hàng dùng hiệu ứng mỏ neo như thế nào?',
          responseSeconds: 5,
          modelAnswerEn: 'They show a high original price first so the discounted price looks like a bargain.',
          hintVi: 'Dùng "high original price" và "perception".',
        },
        {
          id: 'w247-sd4',
          questionEn: 'Why do vivid stories sometimes outweigh dry statistics?',
          questionVi: 'Tại sao câu chuyện sống động đôi khi lấn át số liệu khô khan?',
          responseSeconds: 6,
          modelAnswerEn: 'Because vivid images are easier to recall, triggering availability bias.',
          hintVi: 'Dùng "vivid", "recall" hoặc "availability bias".',
        },
        {
          id: 'w247-sd5',
          questionEn: 'What is one practical way to counteract cognitive biases?',
          questionVi: 'Một cách thực tế để giảm tác động của thiên kiến nhận thức là gì?',
          responseSeconds: 5,
          modelAnswerEn: 'Step back, slow down, and ask someone objective to challenge your assumptions.',
          hintVi: 'Dùng "step back" và "objective".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week247-roleplay',
      title: { vi: 'Nhập vai: Phân tích quyết định cùng bạn thân', en: 'Role-Play: Spotting Bias with a Friend' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng Minh về việc nên tiếp tục hay dừng lại', en: '8-turn discussion with Minh on sunk costs and framing' },
      goal: {
        vi: 'Giúp bạn mình nhận ra chi phí chìm và hiệu ứng mỏ neo một cách khéo léo, có lập luận.',
        en: 'Help a friend recognize sunk cost and anchoring biases tactfully using clear reasoning.',
      },
      intro: {
        vi: 'Bạn thân Minh đang định chi thêm tiền cho một gói hội viên phòng tập đắt đỏ dù ít đi, chỉ vì "đã lỡ đóng phí khởi tạo" và thấy quảng cáo giảm 40%. Hãy góp ý thật khéo nhé!',
        en: 'Your friend Minh is about to renew an expensive gym membership they barely use because of the signup fee they already paid and a "40% off" promo.',
      },
      vocab: [
        { en: 'perspective', ipa: '/pɚˈspek.tɪv/', vi: 'góc nhìn', example: 'Taking an outside perspective makes the choice much clearer.', exampleVi: 'Nhìn từ góc độ bên ngoài giúp lựa chọn sáng rõ hơn nhiều.' },
      ],
      patterns: [
        {
          en: 'From an [objective perspective], [that past fee] is a [sunk cost].',
          vi: 'Từ [góc nhìn khách quan], [khoản phí cũ đó] là [chi phí chìm].',
        },
      ],
      pronunciation: [
        {
          sound: 'perspective · rational · counteract',
          ipa: '/pɚˈspek.tɪv · ˈræʃ.ən.əl · ˌkaʊn.t̬ɚˈækt/',
          tip: { vi: 'Giữ giọng đồng cảm, không phán xét khi chỉ ra thiên kiến.', en: 'Use an empathetic, non-judgmental tone.' },
          example: 'perspective · rational · counteract',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I am thinking of renewing my premium gym pass. They offered 40% off, and I already paid the signup fee.' },
        { speaker: 'B', text: 'I get why that 40% anchor looks tempting, but how often did you actually go last quarter?' },
        { speaker: 'A', text: 'Only twice. Still, walking away feels like wasting the signup fee.' },
        { speaker: 'B', text: 'From an objective perspective, that fee is a sunk cost—cutting your losses saves you money going forward.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Minh và tự đánh giá.', en: 'Complete the 8-turn role-play with Minh and self-assess.' },
      ],
      voicePromptEn: 'From an objective perspective, that signup fee is a sunk cost, so cutting your losses is the rational move.',
      voicePromptVi: 'Từ góc nhìn khách quan, phí đăng ký đó là chi phí chìm, nên dừng lỗ là bước đi hợp lý.',
      nextDayTeaser: { vi: 'Tuần 248: Động lực, Sự trì hoãn & Tập trung!', en: 'Week 248: Motivation, Procrastination & Focus!' },
      rolePlay: {
        scenario: { vi: 'Trao đổi với Minh về quyết định gia hạn gói tập đắt đỏ đang bị chi phối bởi chi phí chìm và hiệu ứng mỏ neo.', en: 'Advising your friend Minh who is influenced by sunk cost and anchoring biases on a gym renewal.' },
        partnerName: 'Minh',
        learnerRole: 'Bạn thân có tư duy phản biện (Thoughtful Friend)',
        lines: [
          { speaker: 'partner', en: 'Hey, I cannot decide whether to renew my premium gym membership. They say it is 40% off the regular price today!', vi: 'Này, mình đang phân vân có nên gia hạn gói tập cao cấp không. Hôm nay họ bảo giảm 40% so với giá gốc đấy!' },
          { speaker: 'learner', en: 'That discount sounds tempting, but could that big original price be an anchoring effect? How much would you still pay?', vi: 'Mức giảm nghe hấp dẫn thật, nhưng liệu mức giá gốc cao đó có phải hiệu ứng mỏ neo không? Tính ra bạn vẫn phải trả bao nhiêu?', hint: { vi: 'Chỉ ra "anchoring effect" và hỏi giá thực tế.', en: 'Point out the anchoring effect and ask the actual cost.' } },
          { speaker: 'partner', en: 'Still quite a lot, honestly. And I only went three times in four months—but I already paid the huge signup fee!', vi: 'Thật ra vẫn khá cao. Bốn tháng qua mình mới đi có ba lần—nhưng mình lỡ đóng phí khởi tạo lớn rồi!' },
          { speaker: 'learner', en: 'I understand why you hate wasting it, yet that signup fee is a sunk cost. Whether you renew or not, it is already spent.', vi: 'Mình hiểu cảm giác tiếc, nhưng phí khởi tạo đó là chi phí chìm rồi. Gia hạn hay không thì tiền đó cũng đã tiêu rồi.', hint: { vi: 'Giải thích "sunk cost" một cách nhẹ nhàng.', en: 'Explain "sunk cost" empathetically.' } },
          { speaker: 'partner', en: 'True, though I keep telling myself I will suddenly start going four times a week next month.', vi: 'Đúng vậy, nhưng mình cứ tự nhủ tháng sau mình sẽ đột nhiên đi tập tuần bốn buổi.' },
          { speaker: 'learner', en: 'From an objective perspective, rather than relying on hope, it might be more rational to cut your losses and try a pay-per-visit class.', vi: 'Nhìn khách quan thì thay vì trông vào hy vọng, có lẽ hợp lý hơn là dừng lỗ và thử lớp trả theo buổi.', hint: { vi: 'Dùng "objective perspective", "rather than", "rational" và "cut your losses".', en: 'Use "objective perspective", "rational", and "cut your losses".' } },
          { speaker: 'partner', en: 'Good point. Stepping back like that makes it way clearer. Any tip so I do not fall for promos like this again?', vi: 'Có lý đấy. Lùi lại nhìn như vậy thấy rõ hẳn. Có mẹo nào để mình đỡ dính bẫy khuyến mãi kiểu này không?' },
          { speaker: 'learner', en: 'To counteract framing and impulse, I always wait 48 hours and ask if I would buy it at full price with zero history.', vi: 'Để giảm tác động của cách đóng khung và bốc đồng, mình luôn đợi 48 tiếng và tự hỏi liệu mình có mua nếu không có lịch sử cũ không.', hint: { vi: 'Dùng "counteract" và "framing".', en: 'Use "counteract" and "framing".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w247-c1', label: { vi: 'Nhận diện & giải thích chuẩn các thiên kiến', en: 'Identified & explained biases accurately' }, description: { vi: 'Dùng đúng "anchoring effect", "sunk cost", "framing".', en: 'Used anchoring, sunk cost, and framing concepts accurately.' }, maxPoints: 5 },
        { id: 'w247-c2', label: { vi: 'Lập luận khách quan & đề xuất giải pháp hợp lý', en: 'Objective reasoning & rational alternative' }, description: { vi: 'Đưa ra được góc nhìn khách quan và cách "counteract" thiên kiến.', en: 'Offered objective framing and practical debiasing tips.' }, maxPoints: 5 },
        { id: 'w247-c3', label: { vi: 'Ngữ điệu đồng cảm, tự tin & phát âm chuẩn', en: 'Empathetic tone & clear pronunciation' }, description: { vi: 'Phát âm rõ "rational", "objective", "subtle".', en: 'Natural delivery with accurate B2 stress.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_248 = buildWeekLessons({
  weekNumber: 248,
  level: 'Level B1→B2',
  weekTitleVi: 'Động lực, Sự trì hoãn & Tập trung',
  weekTitleEn: 'Motivation, Procrastination & Focus',
  days: [
    {
      dayNumber: 1,
      slug: 'psychology-of-procrastination',
      title: { vi: 'Tâm lý học của sự trì hoãn', en: 'The Psychology of Procrastination' },
      subtitle: { vi: 'procrastinate, emotional regulation, dread, perfectionism, put off', en: 'Understand procrastination as mood management, not laziness' },
      goal: {
        vi: 'Giải thích được nguyên nhân tâm lý của sự trì hoãn (quản lý cảm xúc chứ không chỉ là lười biếng).',
        en: 'Explain procrastination as an emotional regulation issue rather than simple laziness.',
      },
      intro: {
        vi: 'Tuần 248 khám phá vì sao ta biết việc quan trọng nhưng vẫn lần lữa: tâm lý học hiện đại cho thấy trì hoãn là cách né tránh cảm giác lo âu hoặc sợ làm không hoàn hảo.',
        en: 'Week 248 examines why we delay important tasks: modern psychology views procrastination as emotional avoidance rather than poor time management.',
      },
      vocab: [
        { en: 'procrastinate', ipa: '/prəˈkræs.tə.neɪt/', vi: 'trì hoãn, lần lữa', example: 'We often procrastinate on tasks that trigger self-doubt.', exampleVi: 'Ta thường trì hoãn những việc khơi gợi sự nghi ngờ bản thân.' },
        { en: 'emotional regulation', ipa: '/ɪˈmoʊ.ʃən.əl ˌreɡ.jəˈleɪ.ʃən/', vi: 'điều tiết cảm xúc', example: 'Overcoming procrastination starts with better emotional regulation.', exampleVi: 'Vượt qua sự trì hoãn bắt đầu từ việc điều tiết cảm xúc tốt hơn.' },
        { en: 'perfectionism', ipa: '/pɚˈfek.ʃən.ɪ.zəm/', vi: 'chủ nghĩa hoàn hảo', example: 'Perfectionism can paralyze you before you even write the first line.', exampleVi: 'Chủ nghĩa hoàn hảo có thể làm bạn tê liệt trước khi kịp viết dòng đầu tiên.' },
        { en: 'put off', ipa: '/pʊt ɑːf/', vi: 'hoãn lại, dời lại', example: 'I kept putting off the report because the scope felt vague.', exampleVi: 'Tôi cứ hoãn bản báo cáo vì phạm vi công việc có vẻ mơ hồ.' },
        { en: 'dread', ipa: '/dred/', vi: 'ngán ngẩm, sợ phải đối mặt', example: 'Once I start for five minutes, the sense of dread fades.', exampleVi: 'Một khi bắt đầu làm năm phút, cảm giác ngán ngẩm sẽ tan dần.' },
      ],
      patterns: [
        {
          en: 'Contrary to popular belief, [procrastination] stems from [emotional avoidance] rather than [laziness].',
          vi: 'Trái với quan niệm phổ biến, [sự trì hoãn] bắt nguồn từ [việc né tránh cảm xúc] chứ không phải [sự lười biếng].',
          note: { vi: '"Contrary to popular belief" là cụm mở đầu lập luận B2 rất tự nhiên.', en: '"Contrary to popular belief" is a strong B2 argumentative opener.' },
        },
      ],
      pronunciation: [
        {
          sound: 'procrastinate /prəˈkræs.tə.neɪt/',
          ipa: '/prəˈkræs.tə.neɪt/',
          tip: { vi: 'Nhấn âm 2 CRAS: prờ-KRÁS-tờ-neit.', en: 'Stress CRAS: pruh-KRAS-tuh-nayt.' },
          example: 'procrastinate · perfectionism · regulation',
        },
      ],
      audioLines: [
        'Contrary to popular belief, chronic procrastination is rarely about poor time management.',
        'Psychologists suggest it is mainly a struggle with emotional regulation.',
        'When a task triggers boredom, anxiety, or perfectionism, we put it off to feel better in the short term.',
        'Unfortunately, that brief relief turns into guilt and heavier dread later on.',
        'Recognizing the emotion behind the delay helps us break the cycle gently.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu và chú ý cách dùng "Contrary to popular belief".', en: 'Listen to the 5 lines, noting "Contrary to popular belief".' },
        { vi: 'Thu âm 3 câu nói về một việc bạn từng trì hoãn và cảm xúc đằng sau đó.', en: 'Record 3 sentences about a task you delayed and the emotion behind it.' },
      ],
      voicePromptEn: 'Contrary to popular belief, we procrastinate to avoid uncomfortable emotions like perfectionism and dread.',
      voicePromptVi: 'Trái với quan niệm phổ biến, ta trì hoãn để né tránh cảm xúc khó chịu như chủ nghĩa hoàn hảo và sự ngán ngẩm.',
      nextDayTeaser: { vi: 'Ngày 2: Động lực nội tại vs. Động lực bên ngoài!', en: 'Day 2: Intrinsic vs. Extrinsic Motivation!' },
    },
    {
      dayNumber: 2,
      slug: 'intrinsic-vs-extrinsic-motivation',
      title: { vi: 'Động lực nội tại vs. Phần thưởng bên ngoài', en: 'Intrinsic vs. Extrinsic Motivation' },
      subtitle: { vi: 'intrinsic, extrinsic, autonomy, sustain, incentive', en: 'Compare short-term rewards with lasting internal drive' },
      goal: {
        vi: 'Nghe hiểu và phân biệt được động lực nội tại (intrinsic) với động lực bên ngoài (extrinsic).',
        en: 'Understand and contrast intrinsic and extrinsic motivation in learning and work.',
      },
      intro: {
        vi: 'Tiền thưởng hay điểm số có giúp ta bền bỉ lâu dài không? Hôm nay bạn sẽ nghe cuộc trao đổi về động lực nội tại và lý do tính tự chủ (autonomy) lại quan trọng đến vậy.',
        en: 'Do bonuses and grades keep us going in the long run? Today’s dialogue compares external incentives with intrinsic motivation and autonomy.',
      },
      vocab: [
        { en: 'intrinsic', ipa: '/ɪnˈtrɪn.zɪk/', vi: 'nội tại, từ bên trong', example: 'Curiosity is a powerful form of intrinsic motivation.', exampleVi: 'Sự tò mò là một dạng động lực nội tại rất mạnh.' },
        { en: 'extrinsic', ipa: '/ekˈstrɪn.zɪk/', vi: 'bên ngoài (thưởng, phạt, danh hiệu)', example: 'Extrinsic rewards work quickly, yet their effect often fades.', exampleVi: 'Phần thưởng bên ngoài có tác dụng nhanh, nhưng hiệu quả hay phai dần.' },
        { en: 'autonomy', ipa: '/ɑːˈtɑː.nə.mi/', vi: 'quyền tự chủ', example: 'Having autonomy over how I work boosts my engagement.', exampleVi: 'Có quyền tự chủ trong cách làm việc giúp tăng sự gắn kết của tôi.' },
        { en: 'sustain', ipa: '/səˈsteɪn/', vi: 'duy trì lâu dài', example: 'Passion alone is hard to sustain without clear milestones.', exampleVi: 'Chỉ đam mê thôi thì khó duy trì lâu nếu thiếu cột mốc rõ ràng.' },
      ],
      patterns: [
        {
          en: 'While [extrinsic incentives] can [spark action], [intrinsic motivation] is what [sustains effort].',
          vi: 'Trong khi [động lực bên ngoài] có thể [khởi phát hành động], [động lực nội tại] mới là thứ [duy trì nỗ lực].',
        },
      ],
      pronunciation: [
        {
          sound: 'autonomy /ɑːˈtɑː.nə.mi/',
          ipa: '/ɑːˈtɑː.nə.mi/',
          tip: { vi: 'Nhấn âm 2 TON: o-TÓN-ờ-mi.', en: 'Stress TON: aw-TON-uh-mee.' },
          example: 'autonomy · intrinsic · sustain',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Why do so many people quit language apps right after winning a streak badge?' },
        { speaker: 'B', text: 'Because badges are extrinsic rewards. Once the novelty wears off, the motivation drops.' },
        { speaker: 'A', text: 'So what actually helps learners sustain effort over months?' },
        { speaker: 'B', text: 'Intrinsic motivation—things like genuine curiosity, visible progress, and having autonomy over what they study.' },
        { speaker: 'A', text: 'That makes sense. When I choose podcasts I actually care about, I never need a reminder.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm bài quiz 3 câu.', en: 'Listen to the dialogue and complete the 3 quiz items.' },
        { vi: 'Nói 2 câu so sánh động lực bên ngoài và nội tại của bản thân.', en: 'Say 2 sentences comparing your own extrinsic and intrinsic drivers.' },
      ],
      voicePromptEn: 'While extrinsic rewards can spark action, intrinsic motivation and autonomy sustain effort over time.',
      voicePromptVi: 'Trong khi phần thưởng bên ngoài có thể khơi mào hành động, động lực nội tại và quyền tự chủ giúp duy trì nỗ lực lâu dài.',
      nextDayTeaser: { vi: 'Ngày 3: Trạng thái dòng chảy (Flow State) & Tập trung sâu!', en: 'Day 3: Deep Work & Reaching a Flow State!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w248d2-q1',
            question: { vi: 'Theo người B, nhược điểm của phần thưởng bên ngoài (như huy hiệu) là gì?', en: 'According to Speaker B, what is the drawback of extrinsic badges?' },
            options: ['They are too expensive', 'Motivation drops once the novelty fades', 'They cause insomnia'],
            correctIndex: 1,
            explanation: { vi: 'Khi sự mới mẻ qua đi, động lực cũng giảm theo.', en: 'Once the novelty wears off, motivation drops.' },
          },
          {
            id: 'w248d2-q2',
            question: { vi: 'Yếu tố nào giúp người học duy trì nỗ lực lâu dài?', en: 'What helps learners sustain effort over months?' },
            options: ['Curiosity, visible progress, and autonomy', 'Strict penalties', 'Studying only grammar charts'],
            correctIndex: 0,
            explanation: { vi: 'Sự tò mò, tiến bộ rõ rệt và quyền tự chủ.', en: 'Genuine curiosity, visible progress, and autonomy.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'deep-work-flow-state',
      title: { vi: 'Làm việc sâu & Trạng thái dòng chảy (Flow)', en: 'Deep Work & The Flow State' },
      subtitle: { vi: 'cognitive load, context switching, immerse, threshold, uninterrupted', en: 'Protect attention from constant context switching' },
      goal: {
        vi: 'Giải thích được tác hại của việc nhảy việc liên tục (context switching) và điều kiện để vào trạng thái Flow.',
        en: 'Explain the cost of context switching and the conditions needed for deep focus.',
      },
      intro: {
        vi: 'Mỗi lần bạn liếc tin nhắn giữa lúc làm việc, não mất nhiều phút để quay lại độ sâu ban đầu. Hôm nay ta học cách nói về tải nhận thức (cognitive load) và trạng thái Flow.',
        en: 'Every quick glance at a message carries a hidden attention cost. Today we explore cognitive load and how to enter a flow state.',
      },
      vocab: [
        { en: 'context switching', ipa: '/ˈkɑːn.tekst ˈswɪtʃ.ɪŋ/', vi: 'chuyển đổi ngữ cảnh liên tục (đa nhiệm)', example: 'Constant context switching drains mental energy faster than hard work.', exampleVi: 'Chuyển đổi đầu việc liên tục làm cạn năng lượng trí óc nhanh hơn cả làm việc khó.' },
        { en: 'cognitive load', ipa: '/ˈkɑːɡ.nə.t̬ɪv loʊd/', vi: 'tải nhận thức (lượng thông tin não phải xử lý)', example: 'Closing unused tabs lowers my cognitive load immediately.', exampleVi: 'Đóng các tab không dùng giúp giảm tải nhận thức ngay lập tức.' },
        { en: 'immerse oneself in', ipa: '/ɪˈmɝːs wʌnˈself ɪn/', vi: 'đắm mình hoàn toàn vào', example: 'It takes about fifteen minutes to immerse myself in complex writing.', exampleVi: 'Mất khoảng 15 phút để tôi đắm mình hoàn toàn vào việc viết lách phức tạp.' },
        { en: 'uninterrupted', ipa: '/ˌʌn.ɪn.təˈrʌp.tɪd/', vi: 'không bị ngắt quãng', example: 'I block ninety minutes of uninterrupted time every morning.', exampleVi: 'Tôi khóa 90 phút không bị làm phiền mỗi buổi sáng.' },
      ],
      patterns: [
        {
          en: 'The more frequently we [switch tasks], the higher our [cognitive load] becomes.',
          vi: 'Chúng ta càng [đổi việc] thường xuyên, [tải nhận thức] càng tăng cao.',
          note: { vi: 'Cấu trúc so sánh kép "The more..., the + adj-er..." rất đắt giá ở B2.', en: 'Double comparatives ("The more..., the higher...") express cause-and-effect cleanly.' },
        },
      ],
      pronunciation: [
        {
          sound: 'uninterrupted /ˌʌn.ɪn.təˈrʌp.tɪd/',
          ipa: '/ˌʌn.ɪn.təˈrʌp.tɪd/',
          tip: { vi: 'Nhấn âm RUPT: ăn-in-tờ-RẮP-tịd.', en: 'Primary stress on RUPT.' },
          example: 'uninterrupted · immerse · context switching',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I worked all afternoon, yet I barely finished one page of my proposal.' },
        { speaker: 'B', text: 'Were you answering Slack messages while writing? Constant context switching raises your cognitive load.' },
        { speaker: 'A', text: 'Yeah, I checked chat every five minutes.' },
        { speaker: 'B', text: 'Try forty-five minutes of uninterrupted focus. Once you immerse yourself in the task, flow kicks in naturally.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu quiz.', en: 'Listen and answer the 2 quiz items.' },
        { vi: 'Nói 1 câu dùng "The more..., the higher/lower...".', en: 'Say 1 sentence using "The more..., the higher/lower...".' },
      ],
      voicePromptEn: 'The more we avoid context switching, the easier it becomes to immerse ourselves in uninterrupted deep work.',
      voicePromptVi: 'Càng tránh chuyển đổi việc liên tục, ta càng dễ đắm mình vào làm việc sâu không ngắt quãng.',
      nextDayTeaser: { vi: 'Ngày 4: Thiết kế môi trường & Hệ thống thói quen chống trì hoãn!', en: 'Day 4: Designing your environment to beat friction!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w248d3-q1',
            question: { vi: 'Tại sao người A làm cả buổi chiều mà mới xong gần một trang?', en: 'Why did Speaker A barely finish one page all afternoon?' },
            options: ['Their laptop crashed', 'They kept switching between writing and chat', 'The topic was too easy'],
            correctIndex: 1,
            explanation: { vi: 'Kiểm tra chat mỗi 5 phút gây chuyển đổi ngữ cảnh liên tục.', en: 'Checking chat every five minutes caused constant context switching.' },
          },
          {
            id: 'w248d3-q2',
            question: { vi: 'Người B gợi ý khung thời gian tập trung bao lâu?', en: 'How long does Speaker B suggest focusing uninterrupted?' },
            options: ['Forty-five minutes', 'Five minutes', 'Three hours'],
            correctIndex: 0,
            explanation: { vi: 'Thử 45 phút tập trung không ngắt quãng.', en: 'Forty-five minutes of uninterrupted focus.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'friction-and-habit-design',
      title: { vi: 'Giảm ma sát hành động & Thiết kế môi trường', en: 'Reducing Friction & Designing Habits' },
      subtitle: { vi: 'friction, willpower, cue, break down, momentum', en: 'Rely on environment design instead of exhausting willpower' },
      goal: {
        vi: 'Trình bày được cách giảm "ma sát" cho việc tốt và tăng ma sát cho thói quen gây xao nhãng.',
        en: 'Explain how reducing friction for good habits works better than relying purely on willpower.',
      },
      intro: {
        vi: 'Ý chí (willpower) rất dễ cạn vào cuối ngày. Bí quyết của người làm việc hiệu quả là giảm ma sát (friction) để việc bắt đầu trở nên nhẹ nhàng nhất.',
        en: 'Willpower runs low by evening. High performers design their surroundings to lower friction for good habits and raise it for distractions.',
      },
      vocab: [
        { en: 'friction', ipa: '/ˈfrɪk.ʃən/', vi: 'lực cản, sự bất tiện khi bắt đầu', example: 'Leaving my guitar on a stand removes friction from practicing.', exampleVi: 'Để đàn ghi-ta trên giá giúp loại bỏ lực cản khi tập luyện.' },
        { en: 'willpower', ipa: '/ˈwɪl.paʊ.ɚ/', vi: 'ý chí, sức mạnh tinh thần', example: 'Relying solely on willpower rarely works when you are exhausted.', exampleVi: 'Chỉ dựa vào ý chí hiếm khi hiệu quả lúc bạn đã kiệt sức.' },
        { en: 'momentum', ipa: '/moʊˈmen.təm/', vi: 'đà tiến triển', example: 'Finishing a tiny step first builds momentum for harder work.', exampleVi: 'Hoàn thành một bước nhỏ trước tạo đà cho phần việc khó hơn.' },
        { en: 'break down', ipa: '/breɪk daʊn/', vi: 'chia nhỏ ra', example: 'Breaking down a vague goal into concrete steps reduces dread.', exampleVi: 'Chia nhỏ mục tiêu mơ hồ thành các bước cụ thể giúp giảm cảm giác ngán.' },
      ],
      patterns: [
        {
          en: 'Instead of [relying solely on willpower], it is more effective to [reduce friction in your environment].',
          vi: 'Thay vì [chỉ dựa vào ý chí], cách hiệu quả hơn là [giảm ma sát trong môi trường xung quanh].',
        },
      ],
      pronunciation: [
        {
          sound: 'momentum /moʊˈmen.təm/',
          ipa: '/moʊˈmen.təm/',
          tip: { vi: 'Nhấn âm 2 MEN: mou-MEN-tầm.', en: 'Stress MEN: moh-MEN-tuhm.' },
          example: 'momentum · friction · willpower',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I always plan to study at 8 p.m., but my willpower is gone by then.' },
        { speaker: 'B', text: 'That is normal. Instead of relying on willpower, try reducing friction earlier in the day.' },
        { speaker: 'A', text: 'Like setting my notes and headphones on the desk before dinner?' },
        { speaker: 'B', text: 'Exactly! And break down the first task into something tiny—once you start, momentum carries you forward.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu quiz.', en: 'Listen and answer the 2 quiz questions.' },
        { vi: 'Nêu 1 cách bạn giảm ma sát cho việc học tiếng Anh.', en: 'State 1 way you reduce friction for studying English.' },
      ],
      voicePromptEn: 'Instead of relying solely on willpower, I break tasks down and reduce friction to build momentum.',
      voicePromptVi: 'Thay vì chỉ dựa vào ý chí, tôi chia nhỏ việc và giảm lực cản để tạo đà tiến triển.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói 1–2 phút về vượt qua trì hoãn & giữ tập trung!', en: 'Day 5: 1–2 minute talk on beating procrastination and staying focused!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w248d4-q1',
            question: { vi: 'Ví dụ nào giúp giảm ma sát trước buổi học tối?', en: 'What example reduces friction before an evening study session?' },
            options: ['Setting notes and headphones on the desk early', 'Drinking energy drinks', 'Buying a new desk'],
            correctIndex: 0,
            explanation: { vi: 'Chuẩn bị sẵn sổ và tai nghe trên bàn trước bữa tối.', en: 'Setting notes and headphones on the desk before dinner.' },
          },
          {
            id: 'w248d4-q2',
            question: { vi: 'Việc chia nhỏ bước đầu tiên giúp tạo ra điều gì?', en: 'What does starting with a tiny step create?' },
            options: ['Perfectionism', 'Momentum', 'Context switching'],
            correctIndex: 1,
            explanation: { vi: 'Tạo đà (momentum) để đi tiếp.', en: 'It builds momentum to carry you forward.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'week248-focus-system-talk',
      title: { vi: 'Tổng hợp: Hệ thống tập trung chống trì hoãn', en: 'Review: Building a Focus System' },
      subtitle: { vi: 'Kết hợp điều tiết cảm xúc, động lực nội tại và thiết kế môi trường', en: 'Combine Week 248 insights into a cohesive B2 monologue' },
      goal: {
        vi: 'Trình bày mạch lạc 1–2 phút về nguyên nhân trì hoãn và hệ thống giúp bạn tập trung bền vững.',
        en: 'Present a structured 1–2 minute talk on overcoming procrastination and protecting focus.',
      },
      intro: {
        vi: 'Ngày 5 giúp bạn nối toàn bộ ý tuần 248 thành một bài chia sẻ có chiều sâu: hiểu gốc rễ cảm xúc → thiết lập môi trường → bảo vệ trạng thái Flow.',
        en: 'Bring Week 248 together in a well-structured B2 talk: emotional root causes, environment design, and deep focus.',
      },
      vocab: [
        { en: 'sustainable', ipa: '/səˈsteɪ.nə.bəl/', vi: 'bền vững', example: 'A calm system is far more sustainable than last-minute panic.', exampleVi: 'Một hệ thống điềm tĩnh bền vững hơn nhiều so với hoảng loạn phút chót.' },
      ],
      patterns: [
        {
          en: 'Once I stopped [blaming laziness] and started [designing my environment], [my focus improved dramatically].',
          vi: 'Một khi tôi ngừng [đổ lỗi cho sự lười biếng] và bắt đầu [thiết kế môi trường], [sự tập trung của tôi cải thiện rõ rệt].',
        },
      ],
      pronunciation: [
        {
          sound: 'procrastination · autonomy · momentum',
          ipa: '/prəˌkræs.təˈneɪ.ʃən · ɑːˈtɑː.nə.mi · moʊˈmen.təm/',
          tip: { vi: 'Giữ nhịp điệu đều, nhấn rõ các từ khóa lập luận.', en: 'Keep steady pacing and stress key analytical nouns.' },
          example: 'procrastination · autonomy · momentum',
        },
      ],
      audioLines: [
        'For years, I assumed my procrastination was just a lack of willpower.',
        'Eventually, I learned that putting tasks off often comes from perfectionism and poor emotional regulation.',
        'When a project feels overwhelming, I now break it down into a ten-minute starter step.',
        'I also lower friction by clearing my desk and blocking forty-five minutes of uninterrupted time.',
        'Avoiding context switching lowers my cognitive load and lets me immerse myself in the work.',
        'Combined with intrinsic curiosity, this simple system creates steady momentum without burnout.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần để nắm mạch chuyển ý.', en: 'Listen twice to follow the logical progression.' },
        { vi: 'Tự nói 60–90 giây về hệ thống chống trì hoãn của riêng bạn.', en: 'Speak for 60–90 seconds about your own focus system.' },
      ],
      voicePromptEn: 'Once I stopped relying on willpower and reduced friction, building momentum became far more sustainable.',
      voicePromptVi: 'Khi ngừng dựa vào ý chí và giảm ma sát, việc tạo đà trở nên bền vững hơn nhiều.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ nhanh về động lực & tập trung!', en: 'Day 6: Speed Drill on motivation & focus!' },
    },
    {
      dayNumber: 6,
      slug: 'week248-speed-drill',
      title: { vi: 'Phản xạ nhanh: Động lực & Tập trung', en: 'Speed Drill: Motivation & Focus' },
      subtitle: { vi: 'Trả lời gọn, sắc nét trong 5–6 giây', en: 'Respond concisely in 5–6 seconds' },
      goal: {
        vi: 'Phản xạ nhanh về tâm lý trì hoãn, động lực nội tại, tải nhận thức và giảm ma sát.',
        en: 'Answer prompts on procrastination psychology, intrinsic drive, cognitive load, and friction.',
      },
      intro: {
        vi: 'Giữ nhịp trả lời dứt khoát và dùng ít nhất 1 từ khóa B2 trong mỗi câu.',
        en: 'Keep your delivery crisp and include at least one B2 keyword per answer.',
      },
      vocab: [
        { en: 'trigger', ipa: '/ˈtrɪɡ.ɚ/', vi: 'kích hoạt, khơi lên', example: 'Vague instructions often trigger procrastination.', exampleVi: 'Hướng dẫn mơ hồ thường kích hoạt sự trì hoãn.' },
      ],
      patterns: [
        {
          en: 'To [lower cognitive load], I [block uninterrupted time and mute alerts].',
          vi: 'Để [giảm tải nhận thức], tôi [khóa thời gian không ngắt quãng và tắt thông báo].',
        },
      ],
      pronunciation: [
        {
          sound: 'procrastinate · intrinsic · friction',
          ipa: '/prəˈkræs.tə.neɪt · ɪnˈtrɪn.zɪk · ˈfrɪk.ʃən/',
          tip: { vi: 'Phát âm rõ cụm phụ âm /kr/ và /fr/.', en: 'Pronounce /kr/ and /fr/ clusters crisply.' },
          example: 'procrastinate · intrinsic · friction',
        },
      ],
      audioLines: [
        'Why does breaking a task down help? Because a tiny first step reduces dread and builds momentum!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill trong thời gian quy định.', en: 'Complete all 5 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'Breaking tasks down reduces dread and helps us build momentum without relying on willpower.',
      voicePromptVi: 'Chia nhỏ công việc giúp giảm cảm giác ngán và tạo đà mà không phải gồng bằng ý chí.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai trao đổi với mentor về cách vượt qua trì hoãn!', en: 'Day 7: Role-play coaching session on overcoming procrastination!' },
      speedDrill: [
        {
          id: 'w248-sd1',
          questionEn: 'Why do psychologists say procrastination is not just laziness?',
          questionVi: 'Tại sao các nhà tâm lý nói trì hoãn không chỉ là lười biếng?',
          responseSeconds: 6,
          modelAnswerEn: 'Because it is usually a way to avoid uncomfortable emotions like dread or perfectionism.',
          hintVi: 'Dùng "emotional regulation" hoặc "perfectionism".',
        },
        {
          id: 'w248-sd2',
          questionEn: 'What is the difference between intrinsic and extrinsic motivation?',
          questionVi: 'Sự khác biệt giữa động lực nội tại và bên ngoài là gì?',
          responseSeconds: 6,
          modelAnswerEn: 'Intrinsic motivation comes from curiosity or enjoyment, while extrinsic relies on outside rewards.',
          hintVi: 'Đối chiếu "curiosity" và "outside rewards".',
        },
        {
          id: 'w248-sd3',
          questionEn: 'Why is context switching harmful to deep focus?',
          questionVi: 'Tại sao chuyển đổi việc liên tục lại hại cho sự tập trung sâu?',
          responseSeconds: 5,
          modelAnswerEn: 'Because it raises cognitive load and prevents you from immersing yourself in the task.',
          hintVi: 'Dùng "cognitive load" và "immerse".',
        },
        {
          id: 'w248-sd4',
          questionEn: 'How can you reduce friction for a daily study habit?',
          questionVi: 'Bạn có thể giảm ma sát cho thói quen học hằng ngày bằng cách nào?',
          responseSeconds: 5,
          modelAnswerEn: 'Keep your study materials ready on the desk and start with a five-minute step.',
          hintVi: 'Nêu cách chuẩn bị sẵn hoặc chia nhỏ bước đầu.',
        },
        {
          id: 'w248-sd5',
          questionEn: 'Why is willpower alone unreliable at night?',
          questionVi: 'Tại sao chỉ dựa vào ý chí vào buổi tối lại thiếu tin cậy?',
          responseSeconds: 5,
          modelAnswerEn: 'Because mental energy is low by evening, so environment design works better.',
          hintVi: 'Dùng "exhausted" hoặc "environment".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week248-roleplay',
      title: { vi: 'Nhập vai: Gỡ rối trì hoãn cùng Mentor', en: 'Role-Play: Coaching Through Procrastination' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng mentor Lan về dự án bị đình trệ', en: '8-turn coaching check-in with mentor Lan' },
      goal: {
        vi: 'Phân tích nguyên nhân trì hoãn của bản thân và thống nhất kế hoạch tập trung thực tế.',
        en: 'Diagnose personal procrastination triggers and agree on a practical focus plan.',
      },
      intro: {
        vi: 'Bạn đang bị kẹt với một bản báo cáo lớn và cứ trì hoãn suốt tuần. Trong buổi trao đổi với mentor Lan, hãy phân tích gốc rễ cảm xúc và đề xuất hệ thống hành động cụ thể.',
        en: 'You have been putting off a major report all week. In this check-in with mentor Lan, unpack the emotional trigger and propose a concrete focus plan.',
      },
      vocab: [
        { en: 'paralysis', ipa: '/pəˈræl.ə.sɪs/', vi: 'sự tê liệt (không nhúc nhích nổi)', example: 'Too many options can lead to analysis paralysis.', exampleVi: 'Quá nhiều lựa chọn có thể dẫn đến tê liệt vì phân tích.' },
      ],
      patterns: [
        {
          en: 'I realized my delay stems from [perfectionism], so my plan is to [break it down and lower friction].',
          vi: 'Mình nhận ra việc chậm trễ bắt nguồn từ [chủ nghĩa hoàn hảo], nên kế hoạch là [chia nhỏ và giảm ma sát].',
        },
      ],
      pronunciation: [
        {
          sound: 'perfectionism · cognitive load · momentum',
          ipa: '/pɚˈfek.ʃən.ɪ.zəm · ˈkɑːɡ.nə.t̬ɪv loʊd · moʊˈmen.təm/',
          tip: { vi: 'Nói rõ ràng, tự nhận thức và chủ động hướng giải pháp.', en: 'Sound self-aware and solution-oriented.' },
          example: 'perfectionism · cognitive load · momentum',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'You mentioned the quarterly analysis has been sitting untouched since Monday. What is holding you back?' },
        { speaker: 'B', text: 'Honestly, perfectionism. I dread writing a messy first draft, so I keep putting it off.' },
        { speaker: 'A', text: 'That makes total sense. What would lower the friction enough to get started today?' },
        { speaker: 'B', text: 'Breaking it down into a rough outline during a 45-minute uninterrupted block.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với mentor Lan.', en: 'Complete the 8-turn role-play with mentor Lan.' },
      ],
      voicePromptEn: 'My delay stems from perfectionism, so I will break the draft down and block uninterrupted time.',
      voicePromptVi: 'Sự chậm trễ của mình bắt nguồn từ chủ nghĩa hoàn hảo, nên mình sẽ chia nhỏ bản nháp và khóa giờ không gián đoạn.',
      nextDayTeaser: { vi: 'Tuần 249: Khoa học giấc ngủ & Nhịp sinh học!', en: 'Week 249: Sleep Science & Circadian Rhythms!' },
      rolePlay: {
        scenario: { vi: 'Buổi coaching với mentor Lan về cách vượt qua sự trì hoãn và thiết lập lại sự tập trung.', en: 'Coaching session with mentor Lan to overcome procrastination and rebuild focus.' },
        partnerName: 'Lan',
        learnerRole: 'Học viên / Nhân sự đang tìm giải pháp (Proactive Mentee)',
        lines: [
          { speaker: 'partner', en: 'Hey! I noticed the research report has been on your to-do list all week. What is making it hard to start?', vi: 'Chào bạn! Chị thấy báo cáo nghiên cứu nằm trên danh sách cả tuần nay rồi. Điều gì khiến em khó bắt đầu thế?' },
          { speaker: 'learner', en: 'Honestly, it is not laziness—it stems from perfectionism. I dread starting because I want the first draft to be flawless.', vi: 'Thật lòng không phải em lười đâu—nó bắt nguồn từ chủ nghĩa hoàn hảo. Em ngại bắt đầu vì muốn bản nháp đầu tiên phải hoàn chỉnh.', hint: { vi: 'Nêu "stem from perfectionism" và "dread".', en: 'Mention perfectionism and dread.' } },
          { speaker: 'partner', en: 'I hear you. Perfectionism creates huge pressure. Are you also getting pulled away by chats or emails?', vi: 'Chị hiểu. Cầu toàn tạo áp lực lớn lắm. Em có hay bị tin nhắn hay email kéo đi không?' },
          { speaker: 'learner', en: 'Yes, constant context switching raises my cognitive load, and then my willpower is gone by afternoon.', vi: 'Có ạ, việc chuyển đổi ngữ cảnh liên tục làm tăng tải nhận thức, rồi đến chiều là em cạn ý chí luôn.', hint: { vi: 'Dùng "context switching", "cognitive load", "willpower".', en: 'Use "context switching", "cognitive load", and "willpower".' } },
          { speaker: 'partner', en: 'Makes sense. So how can we redesign your morning to reduce friction?', vi: 'Hợp lý đấy. Vậy mình thiết kế lại buổi sáng thế nào để giảm lực cản?' },
          { speaker: 'learner', en: 'I will break the report down into a ten-minute outline and block forty-five minutes of uninterrupted focus.', vi: 'Em sẽ chia nhỏ báo cáo thành dàn ý 10 phút và khóa 45 phút tập trung không bị ngắt quãng.', hint: { vi: 'Dùng "break down" và "uninterrupted".', en: 'Use "break down" and "uninterrupted".' } },
          { speaker: 'partner', en: 'Love that. And what will help you sustain your motivation once the novelty wears off?', vi: 'Tuyệt vời. Và điều gì sẽ giúp em duy trì động lực khi cảm giác mới mẻ qua đi?' },
          { speaker: 'learner', en: 'Focusing on intrinsic curiosity—treating it as a puzzle to solve—so momentum carries me forward.', vi: 'Tập trung vào sự tò mò nội tại—coi nó như một bài toán thú vị—để đà tiến triển tự đẩy em đi tiếp.', hint: { vi: 'Dùng "intrinsic" và "momentum".', en: 'Use "intrinsic" and "momentum".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w248-c1', label: { vi: 'Phân tích đúng gốc rễ tâm lý trì hoãn', en: 'Diagnosed psychological root causes' }, description: { vi: 'Dùng chính xác "perfectionism", "dread", "cognitive load".', en: 'Explained emotional triggers and cognitive load clearly.' }, maxPoints: 5 },
        { id: 'w248-c2', label: { vi: 'Đề xuất hệ thống hành động giảm ma sát', en: 'Proposed friction-reducing focus plan' }, description: { vi: 'Kết hợp được "break down", "uninterrupted", "momentum".', en: 'Outlined concrete steps using Week 248 vocabulary.' }, maxPoints: 5 },
        { id: 'w248-c3', label: { vi: 'Phát âm & ngữ điệu tự tin, tự nhiên', en: 'Confident tone & clear pronunciation' }, description: { vi: 'Nhấn đúng trọng âm "procrastinate", "autonomy", "intrinsic".', en: 'Accurate stress and smooth B2 flow.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_249 = buildWeekLessons({
  weekNumber: 249,
  level: 'Level B1→B2',
  weekTitleVi: 'Khoa học giấc ngủ & Nhịp sinh học',
  weekTitleEn: 'Sleep Science & Circadian Rhythms',
  days: [
    {
      dayNumber: 1,
      slug: 'circadian-rhythm-basics',
      title: { vi: 'Nhịp sinh học & Đồng hồ bên trong cơ thể', en: 'Circadian Rhythms & Your Internal Clock' },
      subtitle: { vi: 'circadian rhythm, melatonin, cues, regulate, align', en: 'Explain how light and timing govern alertness and sleep' },
      goal: {
        vi: 'Giải thích được cơ chế hoạt động của nhịp sinh học và vai trò của ánh sáng đối với melatonin.',
        en: 'Explain how circadian rhythms work and how light cues regulate melatonin.',
      },
      intro: {
        vi: 'Tuần 249 đưa bạn vào khoa học giấc ngủ: tại sao tiếp xúc ánh sáng mặt trời buổi sáng lại giúp bạn ngủ ngon hơn vào ban đêm?',
        en: 'Week 249 explores sleep science: why morning sunlight and evening dimness act as powerful signals for your internal clock.',
      },
      vocab: [
        { en: 'circadian rhythm', ipa: '/sɚˈkeɪ.di.ən ˈrɪð.əm/', vi: 'nhịp sinh học (chu kỳ 24 giờ)', example: 'Shift work often disrupts the body’s natural circadian rhythm.', exampleVi: 'Làm việc theo ca thường làm rối loạn nhịp sinh học tự nhiên của cơ thể.' },
        { en: 'melatonin', ipa: '/ˌmel.əˈtoʊ.nɪn/', vi: 'hoóc-môn điều hòa giấc ngủ', example: 'Bright screens at night can suppress melatonin release.', exampleVi: 'Màn hình sáng vào ban đêm có thể ức chế tiết melatonin.' },
        { en: 'regulate', ipa: '/ˈreɡ.jə.leɪt/', vi: 'điều hòa, điều chỉnh', example: 'Consistent wake-up times help regulate your internal clock.', exampleVi: 'Giờ thức dậy đều đặn giúp điều hòa đồng hồ sinh học.' },
        { en: 'align with', ipa: '/əˈlaɪn wɪð/', vi: 'khớp với, đồng bộ với', example: 'Morning daylight aligns your energy curve with your workday.', exampleVi: 'Ánh nắng sáng giúp đường cong năng lượng khớp với ngày làm việc.' },
        { en: 'cue', ipa: '/kjuː/', vi: 'tín hiệu kích hoạt', example: 'Darkness serves as a biological cue that it is time to rest.', exampleVi: 'Bóng tối đóng vai trò là tín hiệu sinh học báo đã đến giờ nghỉ.' },
      ],
      patterns: [
        {
          en: 'Exposure to [morning sunlight] acts as a [biological cue] that [regulates your circadian rhythm].',
          vi: 'Việc tiếp xúc với [ánh nắng buổi sáng] đóng vai trò như [tín hiệu sinh học] giúp [điều hòa nhịp sinh học].',
        },
      ],
      pronunciation: [
        {
          sound: 'circadian /sɚˈkeɪ.di.ən/',
          ipa: '/sɚˈkeɪ.di.ən/',
          tip: { vi: 'Nhấn âm 2 KAY: sơ-KAY-đi-ần.', en: 'Stress KAY: ser-KAY-dee-uhn.' },
          example: 'circadian · melatonin · regulate',
        },
      ],
      audioLines: [
        'Your body runs on an internal 24-hour clock known as the circadian rhythm.',
        'Natural light is the strongest cue that keeps this clock synchronized.',
        'Getting ten minutes of morning sunlight tells your brain to boost alertness and set a timer for sleep later.',
        'At night, darkness triggers melatonin, a hormone that prepares your body for rest.',
        'When we align our routines with these signals, falling asleep becomes far easier.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu và chú ý cách phát âm "circadian" và "melatonin".', en: 'Listen to the 5 lines, noting "circadian" and "melatonin".' },
        { vi: 'Thu âm 3 câu giải thích cách ánh sáng sáng/tối ảnh hưởng đến đồng hồ sinh học.', en: 'Record 3 sentences explaining how light cues affect your internal clock.' },
      ],
      voicePromptEn: 'Morning sunlight acts as a biological cue that regulates our circadian rhythm and melatonin cycle.',
      voicePromptVi: 'Ánh nắng buổi sáng là tín hiệu sinh học giúp điều hòa nhịp sinh học và chu kỳ melatonin.',
      nextDayTeaser: { vi: 'Ngày 2: Các giai đoạn giấc ngủ (REM & Deep Sleep)!', en: 'Day 2: Sleep Stages—Deep Sleep vs. REM!' },
    },
    {
      dayNumber: 2,
      slug: 'sleep-stages-rem-deep',
      title: { vi: 'Giấc ngủ sâu & Giấc ngủ REM', en: 'Deep Sleep vs. REM Sleep' },
      subtitle: { vi: 'restorative, consolidate, sleep cycle, groggy, deprivation', en: 'Discuss how different sleep stages restore body and memory' },
      goal: {
        vi: 'Nghe hiểu vai trò khác nhau của giấc ngủ sâu (phục hồi thể chất) và giấc ngủ REM (củng cố trí nhớ).',
        en: 'Understand the distinct roles of deep sleep and REM sleep in recovery and memory.',
      },
      intro: {
        vi: 'Ngủ 8 tiếng nhưng sáng dậy vẫn mệt? Có thể chu kỳ ngủ (sleep cycle) của bạn bị cắt ngang. Hôm nay ta tìm hiểu Deep Sleep và REM.',
        en: 'Ever sleep eight hours yet still wake up exhausted? Today’s dialogue unpacks sleep cycles, deep sleep, and REM.',
      },
      vocab: [
        { en: 'restorative', ipa: '/rɪˈstɔːr.ə.tɪv/', vi: 'có tính phục hồi', example: 'Deep sleep is the most physically restorative stage of the night.', exampleVi: 'Giấc ngủ sâu là giai đoạn phục hồi thể chất mạnh nhất trong đêm.' },
        { en: 'consolidate', ipa: '/kənˈsɑː.lə.deɪt/', vi: 'củng cố, hệ thống lại', example: 'During REM sleep, the brain helps consolidate new memories.', exampleVi: 'Trong giấc ngủ REM, não bộ giúp củng cố các ký ức mới.' },
        { en: 'groggy', ipa: '/ˈɡrɑː.ɡi/', vi: 'lờ đờ, ngái ngủ', example: 'Waking up in the middle of deep sleep leaves you feeling groggy.', exampleVi: 'Thức dậy giữa lúc đang ngủ sâu khiến bạn thấy lờ đờ.' },
        { en: 'sleep deprivation', ipa: '/sliːp ˌdep.rəˈveɪ.ʃən/', vi: 'tình trạng thiếu ngủ', example: 'Chronic sleep deprivation impairs judgment almost like alcohol.', exampleVi: 'Thiếu ngủ kéo dài làm suy giảm phán đoán gần như rượu bia.' },
      ],
      patterns: [
        {
          en: 'While [deep sleep] focuses on [physical recovery], [REM sleep] helps [consolidate memories].',
          vi: 'Trong khi [giấc ngủ sâu] tập trung vào [phục hồi thể chất], [giấc ngủ REM] giúp [củng cố trí nhớ].',
        },
      ],
      pronunciation: [
        {
          sound: 'consolidate /kənˈsɑː.lə.deɪt/',
          ipa: '/kənˈsɑː.lə.deɪt/',
          tip: { vi: 'Nhấn âm 2 SOL: kần-SÓ-lờ-deit.', en: 'Stress SOL: kuhn-SOL-uh-dayt.' },
          example: 'consolidate · restorative · deprivation',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I slept seven hours last night, so why do I still feel so groggy?' },
        { speaker: 'B', text: 'Your alarm probably went off right in the middle of a deep sleep cycle.' },
        { speaker: 'A', text: 'Wait—is deep sleep different from REM sleep?' },
        { speaker: 'B', text: 'Yes! Deep sleep is physically restorative for muscles and tissue, while REM sleep helps consolidate memories and process emotions.' },
        { speaker: 'A', text: 'No wonder pulling an all-nighter before an exam backfires!' },
        { speaker: 'B', text: 'Exactly. Sleep deprivation blocks the very stage that locks in what you studied.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và hoàn thành 3 câu quiz.', en: 'Listen and complete the 3 quiz questions.' },
        { vi: 'Nói 2 câu phân biệt chức năng của Deep Sleep và REM.', en: 'Say 2 sentences contrasting deep sleep and REM sleep.' },
      ],
      voicePromptEn: 'While deep sleep is physically restorative, REM sleep helps the brain consolidate memories and emotions.',
      voicePromptVi: 'Trong khi giấc ngủ sâu phục hồi thể chất, giấc ngủ REM giúp não củng cố trí nhớ và cảm xúc.',
      nextDayTeaser: { vi: 'Ngày 3: Caffeine, Ánh sáng xanh & Những kẻ phá bĩnh giấc ngủ!', en: 'Day 3: Caffeine, Blue Light & Hidden Sleep Disruptors!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w249d2-q1',
            question: { vi: 'Tại sao người A dù ngủ 7 tiếng vẫn thấy lờ đờ?', en: 'Why does Speaker A feel groggy despite sleeping seven hours?' },
            options: ['They drank too much water', 'Their alarm likely rang during deep sleep', 'They slept too long'],
            correctIndex: 1,
            explanation: { vi: 'Chuông báo thức reo đúng lúc đang ở giai đoạn ngủ sâu.', en: 'The alarm likely went off during a deep sleep stage.' },
          },
          {
            id: 'w249d2-q2',
            question: { vi: 'Giấc ngủ REM giúp ích gì cho việc học?', en: 'How does REM sleep support learning?' },
            options: ['It consolidates new memories', 'It builds muscle tissue', 'It replaces breakfast'],
            correctIndex: 0,
            explanation: { vi: 'Giấc ngủ REM giúp củng cố ký ức mới.', en: 'REM sleep helps consolidate new memories.' },
          },
          {
            id: 'w249d2-q3',
            question: { vi: 'Thức trắng đêm ôn thi phản tác dụng vì sao?', en: 'Why does pulling an all-nighter before an exam backfire?' },
            options: ['It causes sunburn', 'Sleep deprivation blocks memory consolidation', 'It increases appetite'],
            correctIndex: 1,
            explanation: { vi: 'Thiếu ngủ chặn mất giai đoạn khóa chặt kiến thức đã học.', en: 'Sleep deprivation blocks the stage that locks in what you studied.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'caffeine-blue-light-disruptors',
      title: { vi: 'Caffeine, Ánh sáng xanh & Chất lượng giấc ngủ', en: 'Caffeine, Blue Light & Sleep Quality' },
      subtitle: { vi: 'half-life, linger, suppress, wind-down, sleep debt', en: 'Evaluate everyday habits that silently fragment sleep' },
      goal: {
        vi: 'Giải thích được thời gian bán rã của caffeine và tác động của ánh sáng xanh lên chất lượng giấc ngủ.',
        en: 'Explain caffeine’s half-life and how late screens degrade sleep quality.',
      },
      intro: {
        vi: 'Nhiều người uống cà phê lúc 4 giờ chiều vẫn ngủ được, nhưng giấc ngủ lại nông hơn hẳn. Hôm nay ta tìm hiểu cơ chế "half-life" (thời gian bán rã) và ánh sáng xanh.',
        en: 'Even if afternoon coffee does not stop you from falling asleep, it can quietly reduce deep sleep. Let’s look at caffeine’s half-life and blue light.',
      },
      vocab: [
        { en: 'half-life', ipa: '/ˈhæf.laɪf/', vi: 'thời gian bán rã (thời gian để lượng chất giảm đi một nửa)', example: 'Caffeine has a half-life of roughly five to six hours.', exampleVi: 'Caffeine có thời gian bán rã khoảng 5 đến 6 tiếng.' },
        { en: 'linger', ipa: '/ˈlɪŋ.ɡɚ/', vi: 'tồn đọng, nán lại', example: 'Even if you fall asleep, caffeine lingering in your system reduces deep sleep.', exampleVi: 'Dù bạn vẫn ngủ được, caffeine còn tồn đọng sẽ làm giảm giấc ngủ sâu.' },
        { en: 'suppress', ipa: '/səˈpres/', vi: 'ức chế, kìm hãm', example: 'Overhead LEDs and phones suppress melatonin late at night.', exampleVi: 'Đèn trần sáng và điện thoại ức chế melatonin vào đêm muộn.' },
        { en: 'sleep debt', ipa: '/sliːp det/', vi: 'nợ giấc ngủ', example: 'Sleeping in on Sunday rarely erases a whole week of sleep debt.', exampleVi: 'Ngủ bù Chủ Nhật hiếm khi xóa sạch nợ giấc ngủ cả tuần.' },
      ],
      patterns: [
        {
          en: 'Even when [caffeine does not keep you awake], it can still [linger and reduce deep sleep].',
          vi: 'Ngay cả khi [caffeine không làm bạn thức trắng], nó vẫn có thể [tồn đọng và làm giảm giấc ngủ sâu].',
        },
      ],
      pronunciation: [
        {
          sound: 'suppress /səˈpres/',
          ipa: '/səˈpres/',
          tip: { vi: 'Nhấn âm 2 PRESS: sờ-PRÉS.', en: 'Stress PRESS: suh-PRESS.' },
          example: 'suppress · linger · half-life',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I can drink espresso at five p.m. and still fall asleep by eleven, so caffeine does not affect me.' },
        { speaker: 'B', text: 'Actually, caffeine has a half-life of about five hours, so half of it still lingers in your system at ten.' },
        { speaker: 'A', text: 'Really? So what happens if I still fall asleep?' },
        { speaker: 'B', text: 'Your deep sleep drops noticeably, leaving you with hidden sleep debt—especially if you also scroll under bright screens that suppress melatonin.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu quiz.', en: 'Listen and answer the 2 quiz items.' },
        { vi: 'Đặt 1 câu với "Even when..., it can still...".', en: 'Make 1 sentence using "Even when..., it can still...".' },
      ],
      voicePromptEn: 'Even when afternoon caffeine lets you fall asleep, it lingers in your system and reduces deep sleep.',
      voicePromptVi: 'Ngay cả khi cà phê buổi chiều vẫn cho bạn ngủ được, nó vẫn tồn đọng và làm giảm giấc ngủ sâu.',
      nextDayTeaser: { vi: 'Ngày 4: Người thức khuya vs. Người dậy sớm (Chronotypes)!', en: 'Day 4: Night Owls, Early Birds & Chronotypes!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án chính xác.', en: 'Select the accurate answer.' },
        items: [
          {
            id: 'w249d3-q1',
            question: { vi: 'Nếu uống cà phê lúc 5 giờ chiều, điều gì xảy ra lúc 10 giờ tối?', en: 'If you drink coffee at 5 p.m., what happens around 10 p.m.?' },
            options: ['Half of the caffeine still lingers', 'All caffeine is gone', 'Melatonin doubles'],
            correctIndex: 0,
            explanation: { vi: 'Với thời gian bán rã khoảng 5 tiếng, một nửa lượng caffeine vẫn còn.', en: 'About half of the caffeine still lingers in your system.' },
          },
          {
            id: 'w249d3-q2',
            question: { vi: 'Màn hình sáng vào ban đêm gây ra tác động gì?', en: 'What effect do bright screens have at night?' },
            options: ['They boost deep sleep', 'They suppress melatonin', 'They erase sleep debt'],
            correctIndex: 1,
            explanation: { vi: 'Ánh sáng màn hình ức chế tiết melatonin.', en: 'They suppress melatonin.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'chronotypes-social-jetlag',
      title: { vi: 'Kiểu nhịp sinh học & Lệch múi giờ xã hội', en: 'Chronotypes & Social Jetlag' },
      subtitle: { vi: 'chronotype, social jetlag, peak alertness, flexible, accommodate', en: 'Debate whether society should adapt to different sleep chronotypes' },
      goal: {
        vi: 'Tranh luận được về khái niệm chronotype (cú đêm / chim sớm) và hiện tượng social jetlag.',
        en: 'Discuss biological chronotypes and why social jetlag affects health and productivity.',
      },
      intro: {
        vi: 'Không phải ai cũng sinh ra để dậy lúc 5 giờ sáng. Hôm nay ta tìm hiểu "chronotype" (kiểu nhịp sinh học di truyền) và "social jetlag".',
        en: 'Not everyone is wired for 5 a.m. alarms. Today we examine genetic chronotypes and "social jetlag."',
      },
      vocab: [
        { en: 'chronotype', ipa: '/ˈkrɑː.nə.taɪp/', vi: 'kiểu nhịp sinh học (người dậy sớm hay thức khuya tự nhiên)', example: 'Your chronotype is partly shaped by genetics, not just willpower.', exampleVi: 'Kiểu nhịp sinh học của bạn phần nào do di truyền, không chỉ do ý chí.' },
        { en: 'social jetlag', ipa: '/ˈsoʊ.ʃəl ˈdʒet.læɡ/', vi: 'lệch múi giờ xã hội (ngủ bù cuối tuần lệch hẳn ngày thường)', example: 'Sleeping three hours later on weekends creates social jetlag on Monday.', exampleVi: 'Ngủ muộn hơn 3 tiếng vào cuối tuần tạo ra lệch múi giờ xã hội vào thứ Hai.' },
        { en: 'peak alertness', ipa: '/piːk əˈlɝːt.nəs/', vi: 'đỉnh điểm tỉnh táo', example: 'Night owls often reach peak alertness in the late afternoon.', exampleVi: 'Cú đêm thường đạt đỉnh tỉnh táo vào cuối buổi chiều.' },
        { en: 'accommodate', ipa: '/əˈkɑː.mə.deɪt/', vi: 'đáp ứng, linh hoạt điều chỉnh cho phù hợp', example: 'Flexible hours allow companies to accommodate diverse chronotypes.', exampleVi: 'Giờ làm linh hoạt giúp công ty đáp ứng nhiều kiểu nhịp sinh học khác nhau.' },
      ],
      patterns: [
        {
          en: 'Because [chronotypes vary biologically], [flexible schedules] can [boost both health and output].',
          vi: 'Vì [nhịp sinh học khác nhau về mặt sinh học], [lịch trình linh hoạt] có thể [tăng cả sức khỏe lẫn năng suất].',
        },
      ],
      pronunciation: [
        {
          sound: 'chronotype /ˈkrɑː.nə.taɪp/',
          ipa: '/ˈkrɑː.nə.taɪp/',
          tip: { vi: 'Đọc "ch" thành /k/: KRO-nờ-taip.', en: 'Pronounce "ch" as /k/: KRON-uh-type.' },
          example: 'chronotype · accommodate · alertness',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Do you think schools and offices should start later for night owls?' },
        { speaker: 'B', text: 'Yes, at least partially. Research shows chronotypes are biological, not a sign of laziness.' },
        { speaker: 'A', text: 'What happens when late chronotypes are forced into early schedules?' },
        { speaker: 'B', text: 'They suffer from constant social jetlag, working against their peak alertness all week.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu quiz.', en: 'Listen and answer the 2 quiz items.' },
        { vi: 'Nêu quan điểm 2 câu về giờ làm việc linh hoạt theo chronotype.', en: 'Give a 2-sentence opinion on flexible schedules for different chronotypes.' },
      ],
      voicePromptEn: 'Because chronotypes vary biologically, flexible hours help accommodate different peak alertness windows.',
      voicePromptVi: 'Vì nhịp sinh học khác nhau về mặt sinh học, giờ làm linh hoạt giúp đáp ứng các khung giờ tỉnh táo khác nhau.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói 1–2 phút về khoa học giấc ngủ & thói quen ngủ khỏe!', en: 'Day 5: 1–2 minute talk on sleep science & healthy sleep habits!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w249d4-q1',
            question: { vi: 'Theo người B, kiểu nhịp sinh học (chronotype) bắt nguồn từ đâu?', en: 'According to Speaker B, what shapes a person’s chronotype?' },
            options: ['Pure laziness', 'Biology, not laziness', 'Coffee habits'],
            correctIndex: 1,
            explanation: { vi: 'Là yếu tố sinh học chứ không phải lười biếng.', en: 'Chronotypes are biological, not a sign of laziness.' },
          },
          {
            id: 'w249d4-q2',
            question: { vi: 'Điều gì xảy ra khi người thức khuya bị ép theo lịch quá sớm?', en: 'What happens when late chronotypes are forced into early schedules?' },
            options: ['They suffer from social jetlag', 'They gain extra REM sleep', 'They never need caffeine'],
            correctIndex: 0,
            explanation: { vi: 'Họ bị lệch múi giờ xã hội (social jetlag) và làm trái giờ tỉnh táo.', en: 'They suffer from social jetlag and work against their peak alertness.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'week249-sleep-science-talk',
      title: { vi: 'Tổng hợp: Khoa học giấc ngủ & Hiệu suất bền vững', en: 'Review: Sleep Science & Sustainable Energy' },
      subtitle: { vi: 'Kết nối nhịp sinh học, Deep/REM sleep và thói quen buổi tối', en: 'Synthesize Week 249 sleep science into a 1–2 minute talk' },
      goal: {
        vi: 'Trình bày mạch lạc 1–2 phút về vai trò của giấc ngủ và 3 thói quen dựa trên bằng chứng khoa học.',
        en: 'Deliver a 1–2 minute talk explaining sleep science and three evidence-based habits.',
      },
      intro: {
        vi: 'Ngày 5 giúp bạn tổng hợp tuần 249 thành bài nói B2 rõ ràng: cơ chế đồng hồ sinh học → giá trị của Deep/REM → thói quen bảo vệ giấc ngủ.',
        en: 'Bring Week 249 together: circadian cues, the value of deep and REM sleep, and practical evening habits.',
      },
      vocab: [
        { en: 'evidence-based', ipa: '/ˈev.ɪ.dəns beɪst/', vi: 'dựa trên bằng chứng khoa học', example: 'Setting a caffeine cutoff is an evidence-based sleep habit.', exampleVi: 'Đặt giờ ngừng caffeine là một thói quen ngủ dựa trên bằng chứng khoa học.' },
      ],
      patterns: [
        {
          en: 'Rather than [treating sleep as optional], we should [view it as the foundation of memory and health].',
          vi: 'Thay vì [coi giấc ngủ là thứ tùy chọn], ta nên [xem nó là nền tảng của trí nhớ và sức khỏe].',
        },
      ],
      pronunciation: [
        {
          sound: 'circadian · restorative · consolidate',
          ipa: '/sɚˈkeɪ.di.ən · rɪˈstɔːr.ə.tɪv · kənˈsɑː.lə.deɪt/',
          tip: { vi: 'Phát âm rõ ràng các thuật ngữ khoa học.', en: 'Articulate scientific terms cleanly.' },
          example: 'circadian · restorative · consolidate',
        },
      ],
      audioLines: [
        'Rather than treating sleep as lost time, sleep science shows it is essential for both body and mind.',
        'During deep sleep, our tissues recover, while REM sleep helps consolidate memories and regulate mood.',
        'To protect those stages, we need to align our routines with our circadian rhythm.',
        'Getting morning sunlight acts as a natural cue, whereas dimming screens at night prevents melatonin suppression.',
        'Cutting off caffeine eight hours before bed also stops it from lingering in the system.',
        'Ultimately, consistent wake times beat weekend catch-up sleep and prevent social jetlag.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần và ghi chú cấu trúc 3 phần.', en: 'Listen twice and note the 3-part structure.' },
        { vi: 'Nói 60–90 giây về thói quen ngủ dựa trên khoa học của bạn.', en: 'Speak for 60–90 seconds about evidence-based sleep habits.' },
      ],
      voicePromptEn: 'Rather than treating sleep as optional, I protect my circadian rhythm with morning light and a caffeine cutoff.',
      voicePromptVi: 'Thay vì xem nhẹ giấc ngủ, tôi bảo vệ nhịp sinh học bằng ánh nắng sáng và giờ ngừng caffeine.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ nhanh về khoa học giấc ngủ!', en: 'Day 6: Speed Drill on sleep science!' },
    },
    {
      dayNumber: 6,
      slug: 'week249-speed-drill',
      title: { vi: 'Phản xạ nhanh: Khoa học giấc ngủ', en: 'Speed Drill: Sleep Science' },
      subtitle: { vi: 'Trả lời chuẩn xác trong 5–6 giây', en: 'Respond accurately in 5–6 seconds' },
      goal: {
        vi: 'Phản xạ nhanh về nhịp sinh học, melatonin, REM/Deep sleep, caffeine và social jetlag.',
        en: 'Answer prompts on circadian cues, melatonin, sleep stages, caffeine, and social jetlag.',
      },
      intro: {
        vi: 'Trả lời ngắn gọn, đúng thuật ngữ và nêu 1 lý do khoa học đi kèm.',
        en: 'Keep answers concise, accurate, and supported by one scientific reason.',
      },
      vocab: [
        { en: 'cutoff', ipa: '/ˈkʌt.ɑːf/', vi: 'mốc thời gian ngừng lại', example: 'My caffeine cutoff is two p.m. sharp.', exampleVi: 'Mốc ngừng uống caffeine của tôi là đúng 2 giờ chiều.' },
      ],
      patterns: [
        {
          en: 'Setting a [caffeine cutoff] prevents [stimulants from lingering at night].',
          vi: 'Đặt [mốc ngừng caffeine] giúp ngăn [chất kích thích tồn đọng vào ban đêm].',
        },
      ],
      pronunciation: [
        {
          sound: 'melatonin · chronotype · groggy',
          ipa: '/ˌmel.əˈtoʊ.nɪn · ˈkrɑː.nə.taɪp · ˈɡrɑː.ɡi/',
          tip: { vi: 'Nhấn âm 3 TO trong melatonin.', en: 'Stress TO in melatonin.' },
          example: 'melatonin · chronotype · groggy',
        },
      ],
      audioLines: [
        'Why does morning sunlight help you sleep at night? It sets your circadian clock early in the day!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng thời gian.', en: 'Complete all 5 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'Setting a caffeine cutoff prevents stimulants from lingering and disrupting deep sleep.',
      voicePromptVi: 'Đặt mốc ngừng caffeine giúp ngăn chất kích thích tồn đọng và phá vỡ giấc ngủ sâu.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai tư vấn thói quen ngủ cho đồng nghiệp hay thức khuya!', en: 'Day 7: Role-play advising a sleep-deprived coworker!' },
      speedDrill: [
        {
          id: 'w249-sd1',
          questionEn: 'How does morning sunlight affect your sleep later that night?',
          questionVi: 'Ánh nắng sáng ảnh hưởng thế nào đến giấc ngủ tối hôm đó?',
          responseSeconds: 6,
          modelAnswerEn: 'It acts as a biological cue that regulates your circadian rhythm for the whole day.',
          hintVi: 'Dùng "biological cue" và "circadian rhythm".',
        },
        {
          id: 'w249-sd2',
          questionEn: 'What is the main difference between deep sleep and REM sleep?',
          questionVi: 'Sự khác biệt chính giữa giấc ngủ sâu và REM là gì?',
          responseSeconds: 6,
          modelAnswerEn: 'Deep sleep restores the body physically, while REM sleep consolidates memories.',
          hintVi: 'Dùng "restorative" và "consolidate".',
        },
        {
          id: 'w249-sd3',
          questionEn: 'Why can afternoon coffee hurt sleep even if you fall asleep easily?',
          questionVi: 'Tại sao cà phê chiều vẫn hại giấc ngủ dù bạn dễ ngủ?',
          responseSeconds: 6,
          modelAnswerEn: 'Because caffeine has a long half-life, lingers in your system, and reduces deep sleep.',
          hintVi: 'Dùng "half-life" và "linger".',
        },
        {
          id: 'w249-sd4',
          questionEn: 'What causes social jetlag on Monday mornings?',
          questionVi: 'Điều gì gây ra lệch múi giờ xã hội vào sáng thứ Hai?',
          responseSeconds: 5,
          modelAnswerEn: 'Sleeping much later on weekends shifts your internal clock out of sync.',
          hintVi: 'Nói về việc ngủ bù cuối tuần lệch giờ.',
        },
        {
          id: 'w249-sd5',
          questionEn: 'Why do bright screens right before bed delay sleep?',
          questionVi: 'Tại sao màn hình sáng ngay trước giờ ngủ lại làm chậm cơn buồn ngủ?',
          responseSeconds: 5,
          modelAnswerEn: 'They suppress melatonin, signaling to your brain that it is still daytime.',
          hintVi: 'Dùng "suppress melatonin".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week249-roleplay',
      title: { vi: 'Nhập vai: Chia sẻ khoa học giấc ngủ với đồng nghiệp', en: 'Role-Play: Sleep Science Check-In' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng David về việc hay mệt mỏi buổi sáng', en: '8-turn chat with David about fixing groggy mornings' },
      goal: {
        vi: 'Giải thích cơ chế giấc ngủ một cách dễ hiểu và gợi ý thay đổi thực tế cho đồng nghiệp.',
        en: 'Explain sleep mechanisms clearly and suggest realistic, evidence-based adjustments.',
      },
      intro: {
        vi: 'Đồng nghiệp David lúc nào cũng than sáng thứ Hai lờ đờ dù cuối tuần ngủ bù 11 tiếng và hay uống trà sữa/cà phê lúc 4 giờ chiều. Hãy giải thích cho David hiểu nhé!',
        en: 'Your coworker David always feels groggy on Mondays despite sleeping in on weekends and having afternoon coffee. Help him troubleshoot!',
      },
      vocab: [
        { en: 'in sync', ipa: '/ɪn sɪŋk/', vi: 'đồng bộ, khớp nhịp', example: 'Keeping wake times within one hour keeps your clock in sync.', exampleVi: 'Giữ giờ thức dậy chênh tối đa 1 tiếng giúp đồng hồ sinh học đồng bộ.' },
      ],
      patterns: [
        {
          en: 'Even though [sleeping in feels nice], it actually creates [social jetlag] by Monday.',
          vi: 'Dù [ngủ nướng cuối tuần thấy thích], nó thực chất tạo ra [lệch múi giờ xã hội] vào thứ Hai.',
        },
      ],
      pronunciation: [
        {
          sound: 'circadian · melatonin · social jetlag',
          ipa: '/sɚˈkeɪ.di.ən · ˌmel.əˈtoʊ.nɪn · ˈsoʊ.ʃəl ˈdʒet.læɡ/',
          tip: { vi: 'Giải thích tự nhiên như đang trò chuyện cùng đồng nghiệp.', en: 'Keep the explanation conversational and encouraging.' },
          example: 'circadian · melatonin · social jetlag',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I slept ten hours on Sunday, yet I still feel completely groggy this Monday morning.' },
        { speaker: 'B', text: 'That sounds like social jetlag—shifting your wake time on weekends throws your circadian rhythm off.' },
        { speaker: 'A', text: 'That makes sense. Maybe my 4 p.m. iced coffee is not helping either.' },
        { speaker: 'B', text: 'Probably not—caffeine lingers for hours and cuts into restorative deep sleep.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với David.', en: 'Complete the 8-turn role-play with David.' },
      ],
      voicePromptEn: 'Sleeping in creates social jetlag, while afternoon caffeine lingers and cuts into restorative deep sleep.',
      voicePromptVi: 'Ngủ nướng cuối tuần tạo lệch múi giờ xã hội, còn cà phê chiều thì tồn đọng và làm giảm giấc ngủ sâu phục hồi.',
      nextDayTeaser: { vi: 'Tuần 250: Y tế cộng đồng & Y học dự phòng!', en: 'Week 250: Public Health & Preventive Medicine!' },
      rolePlay: {
        scenario: { vi: 'Trò chuyện giờ nghỉ trưa với đồng nghiệp David về lý do sáng thứ Hai hay lờ đờ.', en: 'Lunchtime chat with coworker David about why he feels groggy and sleep-deprived.' },
        partnerName: 'David',
        learnerRole: 'Đồng nghiệp am hiểu khoa học giấc ngủ (Informed Coworker)',
        lines: [
          { speaker: 'partner', en: 'Ugh, I am exhausted. I slept until noon on Sunday to catch up, yet I feel groggy all Monday!', vi: 'Trời ơi mệt quá. Chủ Nhật mình ngủ tới trưa để bù rồi mà thứ Hai vẫn lờ đờ cả ngày!' },
          { speaker: 'learner', en: 'Actually, sleeping in that late creates social jetlag—it shifts your circadian rhythm out of sync by Monday.', vi: 'Thật ra ngủ muộn tới trưa vậy tạo ra lệch múi giờ xã hội—nó làm nhịp sinh học của bạn bị lệch nhịp vào thứ Hai đấy.', hint: { vi: 'Giải thích "social jetlag" và "circadian rhythm".', en: 'Explain social jetlag and circadian rhythm.' } },
          { speaker: 'partner', en: 'Oh, really? So catching up on sleep debt on weekends does not fully reset it?', vi: 'Thật sao? Vậy ngủ bù vào cuối tuần cũng không xóa được hoàn toàn tình trạng thiếu ngủ à?' },
          { speaker: 'learner', en: 'Not really. Consistent wake times work much better, especially paired with morning sunlight as a biological cue.', vi: 'Không hẳn đâu. Giờ thức dậy đều đặn hiệu quả hơn nhiều, nhất là kết hợp ánh nắng sáng làm tín hiệu sinh học.', hint: { vi: 'Dùng "biological cue" và "morning sunlight".', en: 'Mention biological cue and morning sunlight.' } },
          { speaker: 'partner', en: 'Got it. Also, I usually drink coffee at four p.m., and I still fall asleep at eleven—so that part is fine, right?', vi: 'Hiểu rồi. Mà tôi hay uống cà phê lúc 4 giờ chiều, vẫn ngủ được lúc 11 giờ—vậy phần đó ổn đúng không?' },
          { speaker: 'learner', en: 'Not quite! Caffeine has a long half-life, so it lingers in your system and reduces restorative deep sleep even if you fall asleep.', vi: 'Chưa hẳn đâu! Caffeine có thời gian bán rã dài nên nó vẫn tồn đọng và làm giảm giấc ngủ sâu phục hồi dù bạn vẫn ngủ được.', hint: { vi: 'Dùng "half-life", "linger", "restorative".', en: 'Use "half-life", "linger", and "restorative".' } },
          { speaker: 'partner', en: 'Whoa, no wonder I wake up tired. Anything else I should change at night?', vi: 'Trời, thảo nào sáng nào tôi cũng thấy mệt. Buổi tối tôi còn nên thay đổi gì nữa không?' },
          { speaker: 'learner', en: 'Try dimming bright screens an hour before bed so they do not suppress melatonin, giving your brain time to consolidate memories in REM sleep.', vi: 'Thử giảm sáng màn hình một tiếng trước khi ngủ để không ức chế melatonin, giúp não có thời gian củng cố trí nhớ ở giấc ngủ REM nhé.', hint: { vi: 'Dùng "suppress melatonin" và "consolidate".', en: 'Use "suppress melatonin" and "consolidate".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w249-c1', label: { vi: 'Giải thích chuẩn xác cơ chế sinh học', en: 'Accurate explanation of sleep biology' }, description: { vi: 'Dùng đúng "circadian rhythm", "social jetlag", "half-life", "melatonin".', en: 'Used sleep science terms accurately.' }, maxPoints: 5 },
        { id: 'w249-c2', label: { vi: 'Đưa ra gợi ý thực tế, dựa trên bằng chứng', en: 'Evidence-based practical advice' }, description: { vi: 'Nêu được ánh sáng sáng, mốc ngừng caffeine và giảm màn hình tối.', en: 'Recommended morning light, caffeine cutoff, and screen dimming.' }, maxPoints: 5 },
        { id: 'w249-c3', label: { vi: 'Phát âm rõ & ngữ điệu tự nhiên', en: 'Clear pronunciation & natural flow' }, description: { vi: 'Phát âm chuẩn "circadian", "consolidate", "restorative".', en: 'Accurate stress and conversational warmth.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_250 = buildWeekLessons({
  weekNumber: 250,
  level: 'Level B1→B2',
  weekTitleVi: 'Y tế cộng đồng & Y học dự phòng',
  weekTitleEn: 'Public Health & Preventive Medicine',
  days: [
    {
      dayNumber: 1,
      slug: 'preventive-care-vs-treatment',
      title: { vi: 'Y học dự phòng vs. Điều trị khi đã bệnh', en: 'Preventive Care vs. Reactive Treatment' },
      subtitle: { vi: 'preventive, screening, early detection, burden, cost-effective', en: 'Discuss why preventing illness saves lives and healthcare costs' },
      goal: {
        vi: 'Trình bày được vai trò của y học dự phòng và tầm soát sớm so với việc chỉ chữa khi đã phát bệnh.',
        en: 'Explain why preventive medicine and early screening outperform reactive treatment.',
      },
      intro: {
        vi: 'Tuần 250 chuyển sang chủ đề Y tế cộng đồng (Public Health): làm sao để cả cộng đồng khỏe mạnh hơn thông qua phòng ngừa, tầm soát và môi trường sống.',
        en: 'Week 250 focuses on Public Health: how preventive care, screening, and community policies keep populations healthier.',
      },
      vocab: [
        { en: 'preventive', ipa: '/prɪˈven.t̬ɪv/', vi: 'mang tính phòng ngừa', example: 'Regular check-ups are the cornerstone of preventive healthcare.', exampleVi: 'Khám định kỳ là nền tảng của chăm sóc sức khỏe dự phòng.' },
        { en: 'screening', ipa: '/ˈskriː.nɪŋ/', vi: 'tầm soát, sàng lọc bệnh', example: 'Early screening detects health risks long before symptoms appear.', exampleVi: 'Tầm soát sớm phát hiện nguy cơ bệnh từ rất lâu trước khi có triệu chứng.' },
        { en: 'early detection', ipa: '/ˈɝː.li dɪˈtek.ʃən/', vi: 'phát hiện sớm', example: 'Early detection dramatically improves recovery rates.', exampleVi: 'Phát hiện sớm cải thiện rõ rệt tỷ lệ hồi phục.' },
        { en: 'cost-effective', ipa: '/ˌkɑːst.ɪˈfek.tɪv/', vi: 'hiệu quả về chi phí', example: 'Clean water programs are one of the most cost-effective public health investments.', exampleVi: 'Chương trình nước sạch là một trong những khoản đầu tư y tế hiệu quả chi phí nhất.' },
        { en: 'burden', ipa: '/ˈbɝː.dən/', vi: 'gánh nặng', example: 'Chronic diseases place a heavy burden on hospitals.', exampleVi: 'Các bệnh mãn tính đặt gánh nặng lớn lên hệ thống bệnh viện.' },
      ],
      patterns: [
        {
          en: 'Investing in [early screening] is far more [cost-effective] than [treating advanced illness].',
          vi: 'Đầu tư vào [tầm soát sớm] [hiệu quả về chi phí] hơn nhiều so với [điều trị bệnh ở giai đoạn muộn].',
        },
      ],
      pronunciation: [
        {
          sound: 'preventive /prɪˈven.t̬ɪv/',
          ipa: '/prɪˈven.t̬ɪv/',
          tip: { vi: 'Nhấn âm 2 VEN: pri-VEN-tiv.', en: 'Stress VEN: pri-VEN-tiv.' },
          example: 'preventive · screening · detection',
        },
      ],
      audioLines: [
        'Modern healthcare often focuses on treating people after they fall ill.',
        'However, public health experts emphasize preventive care—stopping disease before it starts.',
        'Routine screening and early detection catch high blood pressure or diabetes while they are still manageable.',
        'In the long run, prevention is both more humane and more cost-effective for society.',
        'It reduces the burden on emergency rooms and helps people live healthier, longer lives.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu và chú ý cách so sánh bằng "far more ... than".', en: 'Listen to the 5 lines, noting "far more ... than".' },
        { vi: 'Thu âm 3 câu nói về lợi ích của khám sàng lọc định kỳ.', en: 'Record 3 sentences on the benefits of routine screening.' },
      ],
      voicePromptEn: 'Investing in preventive screening and early detection is far more cost-effective than treating late-stage illness.',
      voicePromptVi: 'Đầu tư vào tầm soát dự phòng và phát hiện sớm hiệu quả chi phí hơn nhiều so với chữa bệnh giai đoạn muộn.',
      nextDayTeaser: { vi: 'Ngày 2: Tiêm chủng & Miễn dịch cộng đồng!', en: 'Day 2: Vaccination & Community Immunity!' },
    },
    {
      dayNumber: 2,
      slug: 'vaccination-community-immunity',
      title: { vi: 'Tiêm chủng & Miễn dịch cộng đồng', en: 'Vaccination & Community Protection' },
      subtitle: { vi: 'immunization, vulnerable, outbreak, herd immunity, eradicate', en: 'Explain how vaccines protect both individuals and vulnerable neighbors' },
      goal: {
        vi: 'Nghe hiểu và giải thích được khái niệm miễn dịch cộng đồng và vai trò bảo vệ nhóm dễ tổn thương.',
        en: 'Understand and explain how immunization protects vulnerable populations through herd immunity.',
      },
      intro: {
        vi: 'Tiêm chủng không chỉ bảo vệ một người mà còn tạo lá chắn cho trẻ sơ sinh và người yếu miễn dịch. Hôm nay ta học cách diễn đạt chủ đề này ở mức B2.',
        en: 'Vaccination protects more than one person—it builds a shield around newborns and immunocompromised neighbors.',
      },
      vocab: [
        { en: 'immunization', ipa: '/ˌɪm.jə.nəˈzeɪ.ʃən/', vi: 'sự tiêm chủng, tạo miễn dịch', example: 'Childhood immunization programs have saved millions of lives.', exampleVi: 'Các chương trình tiêm chủng trẻ em đã cứu sống hàng triệu người.' },
        { en: 'vulnerable', ipa: '/ˈvʌl.nɚ.ə.bəl/', vi: 'dễ bị tổn thương', example: 'Elderly patients are more vulnerable to seasonal flu complications.', exampleVi: 'Bệnh nhân lớn tuổi dễ bị tổn thương hơn trước biến chứng cúm mùa.' },
        { en: 'outbreak', ipa: '/ˈaʊt.breɪk/', vi: 'đợt bùng phát dịch', example: 'Rapid testing helps contain an outbreak early.', exampleVi: 'Xét nghiệm nhanh giúp khoanh vùng đợt bùng phát sớm.' },
        { en: 'eradicate', ipa: '/ɪˈræd.ɪ.keɪt/', vi: 'xóa sổ hoàn toàn (bệnh tật)', example: 'Global cooperation helped eradicate smallpox.', exampleVi: 'Hợp tác toàn cầu đã giúp xóa sổ bệnh đậu mùa.' },
      ],
      patterns: [
        {
          en: 'When enough people are [immunized], it protects [vulnerable groups] and prevents [wide outbreaks].',
          vi: 'Khi đủ số người được [tiêm chủng], điều đó bảo vệ [nhóm dễ tổn thương] và ngăn [bùng phát diện rộng].',
        },
      ],
      pronunciation: [
        {
          sound: 'vulnerable /ˈvʌl.nɚ.ə.bəl/',
          ipa: '/ˈvʌl.nɚ.ə.bəl/',
          tip: { vi: 'Âm /l/ đầu rõ: VẮL-nơ-rờ-bồl.', en: 'Keep the first /l/: VUL-ner-uh-buhl.' },
          example: 'vulnerable · immunization · eradicate',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Why do public health campaigns encourage healthy young adults to get flu shots?' },
        { speaker: 'B', text: 'Because immunization is not just personal—it slows transmission across the whole community.' },
        { speaker: 'A', text: 'So it protects people who cannot get vaccinated themselves?' },
        { speaker: 'B', text: 'Exactly. High coverage shields vulnerable groups like newborns and elderly patients, reducing the risk of a major outbreak.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm bài quiz 2 câu.', en: 'Listen to the dialogue and answer the 2 quiz items.' },
        { vi: 'Đọc to từ "vulnerable" 3 lần trong câu hoàn chỉnh.', en: 'Say "vulnerable" clearly inside a full sentence.' },
      ],
      voicePromptEn: 'Widespread immunization shields vulnerable neighbors and helps prevent a community outbreak.',
      voicePromptVi: 'Tiêm chủng rộng rãi che chở cho những người dễ tổn thương và giúp ngăn bùng phát trong cộng đồng.',
      nextDayTeaser: { vi: 'Ngày 3: Môi trường đô thị & Sức khỏe cộng đồng!', en: 'Day 3: Urban Design & Public Health!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w250d2-q1',
            question: { vi: 'Tại sao người trẻ khỏe vẫn được khuyến khích tiêm phòng cúm?', en: 'Why are healthy young adults encouraged to get flu shots?' },
            options: ['It slows transmission across the community', 'It replaces exercise', 'It cures allergies'],
            correctIndex: 0,
            explanation: { vi: 'Giúp làm chậm tốc độ lây lan trong toàn cộng đồng.', en: 'It slows transmission across the whole community.' },
          },
          {
            id: 'w250d2-q2',
            question: { vi: 'Nhóm nào được bảo vệ nhờ tỷ lệ tiêm chủng cao?', en: 'Who benefits from high immunization coverage?' },
            options: ['Only athletes', 'Vulnerable groups like newborns and elderly patients', 'Only hospital staff'],
            correctIndex: 1,
            explanation: { vi: 'Nhóm dễ tổn thương như trẻ sơ sinh và người cao tuổi.', en: 'Vulnerable groups such as newborns and elderly patients.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'urban-design-public-health',
      title: { vi: 'Thiết kế đô thị & Sức khỏe cộng đồng', en: 'Healthy Cities & Urban Design' },
      subtitle: { vi: 'walkable, green space, air quality, sedentary, infrastructure', en: 'Analyze how city planning shapes physical and mental health' },
      goal: {
        vi: 'Phân tích được mối liên hệ giữa hạ tầng đô thị (vỉa hè, công viên, không khí) và sức khỏe cư dân.',
        en: 'Analyze how urban infrastructure—such as walkable streets and parks—shapes public health.',
      },
      intro: {
        vi: 'Sức khỏe không chỉ nằm trong bệnh viện: một khu phố nhiều cây xanh và dễ đi bộ giúp giảm lối sống ít vận động (sedentary lifestyle) tự nhiên nhất.',
        en: 'Health is shaped outside hospitals too: shaded sidewalks and green spaces naturally reduce sedentary lifestyles.',
      },
      vocab: [
        { en: 'sedentary', ipa: '/ˈsed.ən.ter.i/', vi: 'ít vận động, ngồi nhiều', example: 'Office jobs often encourage a sedentary lifestyle.', exampleVi: 'Công việc văn phòng thường dẫn đến lối sống ít vận động.' },
        { en: 'walkable', ipa: '/ˈwɔː.kə.bəl/', vi: 'thân thiện cho người đi bộ', example: 'Walkable neighborhoods make daily exercise effortless.', exampleVi: 'Khu dân cư dễ đi bộ giúp việc vận động hằng ngày diễn ra tự nhiên.' },
        { en: 'infrastructure', ipa: '/ˈɪn.frəˌstrʌk.tʃɚ/', vi: 'cơ sở hạ tầng', example: 'Safe bike lanes are vital public health infrastructure.', exampleVi: 'Làn xe đạp an toàn là hạ tầng thiết yếu cho sức khỏe cộng đồng.' },
        { en: 'air quality', ipa: '/er ˈkwɑː.lə.t̬i/', vi: 'chất lượng không khí', example: 'Expanding urban parks improves air quality and lowers stress.', exampleVi: 'Mở rộng công viên đô thị cải thiện chất lượng không khí và giảm căng thẳng.' },
      ],
      patterns: [
        {
          en: 'By investing in [walkable infrastructure], cities can [combat sedentary habits] naturally.',
          vi: 'Bằng cách đầu tư vào [hạ tầng dễ đi bộ], các thành phố có thể [chống lại thói quen ít vận động] một cách tự nhiên.',
        },
      ],
      pronunciation: [
        {
          sound: 'sedentary /ˈsed.ən.ter.i/',
          ipa: '/ˈsed.ən.ter.i/',
          tip: { vi: 'Nhấn âm đầu SED: SÉ-đần-te-ri.', en: 'Stress SED: SED-uhn-ter-ee.' },
          example: 'sedentary · infrastructure · walkable',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I never thought of city planners as health workers, yet they have a huge impact.' },
        { speaker: 'B', text: 'True! When neighborhoods are walkable and full of green space, residents move more without even joining a gym.' },
        { speaker: 'A', text: 'And fewer cars also mean better air quality and lower respiratory risk.' },
        { speaker: 'B', text: 'Exactly. Good infrastructure tackles sedentary habits and stress at the root.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu quiz.', en: 'Listen and answer the 2 quiz items.' },
        { vi: 'Nói 1 câu về yếu tố hạ tầng giúp khu bạn sống khỏe mạnh hơn.', en: 'Say 1 sentence about infrastructure that makes a neighborhood healthier.' },
      ],
      voicePromptEn: 'By investing in walkable infrastructure and green space, cities combat sedentary habits naturally.',
      voicePromptVi: 'Bằng cách đầu tư vào hạ tầng đi bộ và không gian xanh, thành phố chống lại lối sống ít vận động tự nhiên.',
      nextDayTeaser: { vi: 'Ngày 4: Truyền thông y tế & Tin giả sức khỏe!', en: 'Day 4: Health Literacy & Fighting Medical Misinformation!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w250d3-q1',
            question: { vi: 'Khu dân cư dễ đi bộ và nhiều cây xanh giúp ích gì?', en: 'How do walkable neighborhoods with green spaces help residents?' },
            options: ['People move more without needing a gym', 'Traffic doubles', 'Housing becomes noisy'],
            correctIndex: 0,
            explanation: { vi: 'Cư dân vận động tự nhiên hơn mà không cần đến phòng gym.', en: 'Residents move more naturally without even joining a gym.' },
          },
          {
            id: 'w250d3-q2',
            question: { vi: 'Lợi ích thêm khi giảm xe cộ là gì?', en: 'What extra benefit comes from having fewer cars?' },
            options: ['Better air quality and lower respiratory risk', 'More sedentary habits', 'Higher stress'],
            correctIndex: 0,
            explanation: { vi: 'Không khí sạch hơn và giảm nguy cơ bệnh hô hấp.', en: 'Better air quality and lower respiratory risk.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'health-literacy-misinformation',
      title: { vi: 'Hiểu biết y tế & Chống tin giả sức khỏe', en: 'Health Literacy & Medical Misinformation' },
      subtitle: { vi: 'health literacy, credible, anecdotal, verify, miracle cure', en: 'Evaluate health claims critically using credible sources' },
      goal: {
        vi: 'Phân biệt được nguồn thông tin y tế đáng tin cậy với lời đồn truyền miệng thiếu kiểm chứng.',
        en: 'Distinguish credible medical evidence from anecdotal claims and miracle-cure hype.',
      },
      intro: {
        vi: 'Mạng xã hội tràn ngập mẹo chữa bệnh "thần tốc". Hôm nay ta học cách đánh giá nguồn tin y tế đáng tin cậy (credible) và nhận diện bằng chứng truyền miệng (anecdotal).',
        en: 'Social media is full of "miracle cures." Today we practice evaluating whether a health claim is credible or merely anecdotal.',
      },
      vocab: [
        { en: 'health literacy', ipa: '/helθ ˈlɪt.ɚ.ə.si/', vi: 'năng lực hiểu biết về sức khỏe', example: 'Strong health literacy helps patients ask better questions.', exampleVi: 'Hiểu biết y tế vững giúp bệnh nhân đặt câu hỏi đúng trọng tâm hơn.' },
        { en: 'credible', ipa: '/ˈkred.ə.bəl/', vi: 'đáng tin cậy, có cơ sở', example: 'Always check whether a health article cites credible clinical studies.', exampleVi: 'Luôn kiểm tra xem bài viết sức khỏe có trích dẫn nghiên cứu lâm sàng đáng tin không.' },
        { en: 'anecdotal', ipa: '/ˌæn.ɪkˈdoʊ.təl/', vi: 'truyền miệng, mang tính cá nhân (chưa kiểm chứng khoa học)', example: 'One friend’s recovery is anecdotal, not scientific proof.', exampleVi: 'Câu chuyện khỏi bệnh của một người bạn chỉ là trải nghiệm cá nhân, chưa phải bằng chứng khoa học.' },
        { en: 'verify', ipa: '/ˈver.ə.faɪ/', vi: 'kiểm chứng, xác minh', example: 'Take a moment to verify dramatic claims with a doctor or health agency.', exampleVi: 'Hãy dành chút thời gian xác minh các tuyên bố giật gân với bác sĩ hoặc cơ quan y tế.' },
      ],
      patterns: [
        {
          en: 'Before [following health advice online], we should [verify whether it is backed by credible evidence].',
          vi: 'Trước khi [làm theo lời khuyên sức khỏe trên mạng], ta nên [kiểm chứng xem nó có bằng chứng đáng tin không].',
        },
      ],
      pronunciation: [
        {
          sound: 'anecdotal /ˌæn.ɪkˈdoʊ.təl/',
          ipa: '/ˌæn.ɪkˈdoʊ.təl/',
          tip: { vi: 'Nhấn âm 3 DO: a-nịk-ĐÔU-tồl.', en: 'Stress DO: an-ik-DOH-tuhl.' },
          example: 'anecdotal · credible · verify',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Someone shared a video claiming lemon water cures chronic fatigue in three days.' },
        { speaker: 'B', text: 'Be careful with miracle claims. Is it based on a credible study or just anecdotal stories?' },
        { speaker: 'A', text: 'Mostly comments from people saying it worked for them.' },
        { speaker: 'B', text: 'Good catch. Building health literacy means verifying dramatic claims before changing your routine.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu quiz.', en: 'Listen and answer the 2 quiz items.' },
        { vi: 'Đặt 1 câu phân biệt "credible evidence" và "anecdotal stories".', en: 'Say 1 sentence contrasting credible evidence and anecdotal stories.' },
      ],
      voicePromptEn: 'Before following online health advice, we should verify whether it relies on credible evidence rather than anecdotal stories.',
      voicePromptVi: 'Trước khi nghe theo lời khuyên sức khỏe trên mạng, ta nên kiểm chứng xem có bằng chứng đáng tin thay vì chuyện truyền miệng không.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói 1–2 phút về Tương lai của Y học dự phòng!', en: 'Day 5: 1–2 minute talk on the future of preventive public health!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w250d4-q1',
            question: { vi: 'Video về nước chanh trong hội thoại dựa trên cơ sở nào?', en: 'What is the lemon-water video in the dialogue based on?' },
            options: ['Clinical trials', 'Anecdotal comments from viewers', 'Hospital data'],
            correctIndex: 1,
            explanation: { vi: 'Chủ yếu là bình luận cá nhân truyền miệng (anecdotal).', en: 'Mostly anecdotal comments from viewers.' },
          },
          {
            id: 'w250d4-q2',
            question: { vi: 'Hiểu biết y tế (health literacy) đòi hỏi thói quen gì?', en: 'What habit does health literacy require?' },
            options: ['Verifying dramatic claims with credible sources', 'Sharing every viral post', 'Ignoring doctors'],
            correctIndex: 0,
            explanation: { vi: 'Xác minh các tuyên bố giật gân với nguồn đáng tin cậy.', en: 'Verifying dramatic claims before acting on them.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'week250-public-health-talk',
      title: { vi: 'Tổng hợp: Đầu tư vào Y tế cộng đồng', en: 'Review: Investing in Public Health' },
      subtitle: { vi: 'Kết hợp tầm soát, tiêm chủng, đô thị xanh và hiểu biết y tế', en: 'Combine Week 250 pillars into a structured B2 talk' },
      goal: {
        vi: 'Trình bày mạch lạc 1–2 phút về lý do xã hội cần ưu tiên y học dự phòng.',
        en: 'Deliver a cohesive 1–2 minute argument for prioritizing preventive public health.',
      },
      intro: {
        vi: 'Ngày 5 tổng hợp bốn trụ cột của tuần 250: tầm soát sớm, tiêm chủng, thiết kế đô thị lành mạnh và nâng cao hiểu biết y tế.',
        en: 'Synthesize Week 250’s four pillars: early screening, immunization, healthy urban design, and health literacy.',
      },
      vocab: [
        { en: 'proactive', ipa: '/ˌproʊˈæk.tɪv/', vi: 'chủ động đi trước', example: 'A proactive health system saves both money and lives.', exampleVi: 'Một hệ thống y tế chủ động tiết kiệm cả tiền bạc lẫn sinh mạng.' },
      ],
      patterns: [
        {
          en: 'A truly [proactive] public health strategy combines [medical screening] with [healthy everyday environments].',
          vi: 'Một chiến lược y tế cộng đồng thực sự [chủ động] kết hợp giữa [tầm soát y khoa] và [môi trường sống lành mạnh].',
        },
      ],
      pronunciation: [
        {
          sound: 'preventive · vulnerable · proactive',
          ipa: '/prɪˈven.t̬ɪv · ˈvʌl.nɚ.ə.bəl · ˌproʊˈæk.tɪv/',
          tip: { vi: 'Giữ nhịp điệu mạch lạc, nhấn mạnh từ nối luận điểm.', en: 'Keep steady rhythm and stress signposting words.' },
          example: 'preventive · vulnerable · proactive',
        },
      ],
      audioLines: [
        'When we think about healthcare, we often picture hospitals and emergency rooms.',
        'Yet the most cost-effective care happens long before anyone gets sick.',
        'Preventive screening and early detection catch serious conditions while they are still easy to treat.',
        'At the community level, immunization shields vulnerable neighbors and prevents widespread outbreaks.',
        'Meanwhile, walkable streets and clean air reduce sedentary habits, while strong health literacy protects people from misinformation.',
        'Together, these proactive steps lighten the burden on hospitals and raise quality of life for everyone.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần và ghi nhớ 4 trụ cột.', en: 'Listen twice and note the 4 pillars.' },
        { vi: 'Nói 60–90 giây trình bày quan điểm về y học dự phòng.', en: 'Speak for 60–90 seconds making the case for preventive care.' },
      ],
      voicePromptEn: 'A proactive health system combines early screening, immunization, and walkable cities to lighten the hospital burden.',
      voicePromptVi: 'Hệ thống y tế chủ động kết hợp tầm soát sớm, tiêm chủng và đô thị dễ đi bộ để giảm gánh nặng bệnh viện.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ nhanh về Y tế cộng đồng!', en: 'Day 6: Speed Drill on Public Health!' },
    },
    {
      dayNumber: 6,
      slug: 'week250-speed-drill',
      title: { vi: 'Phản xạ nhanh: Y tế cộng đồng', en: 'Speed Drill: Public Health' },
      subtitle: { vi: 'Trả lời dứt khoát trong 5–6 giây', en: 'Respond concisely in 5–6 seconds' },
      goal: {
        vi: 'Phản xạ nhanh về tầm soát, tiêm chủng, môi trường đô thị và kiểm chứng thông tin y tế.',
        en: 'Respond smoothly to questions on screening, immunization, urban design, and health literacy.',
      },
      intro: {
        vi: 'Bật đồng hồ và trả lời rõ ràng bằng từ vựng B2 vừa học.',
        en: 'Beat the clock using precise B2 public health vocabulary.',
      },
      vocab: [
        { en: 'check-up', ipa: '/ˈtʃek.ʌp/', vi: 'khám sức khỏe tổng quát', example: 'An annual check-up catches silent issues early.', exampleVi: 'Khám tổng quát hằng năm phát hiện sớm các vấn đề âm thầm.' },
      ],
      patterns: [
        {
          en: 'Early [detection] is vital because [it lowers both risk and treatment costs].',
          vi: '[Phát hiện sớm] rất thiết yếu vì [nó giảm cả rủi ro lẫn chi phí điều trị].',
        },
      ],
      pronunciation: [
        {
          sound: 'credible · anecdotal · infrastructure',
          ipa: '/ˈkred.ə.bəl · ˌæn.ɪkˈdoʊ.təl · ˈɪn.frəˌstrʌk.tʃɚ/',
          tip: { vi: 'Nhấn âm đầu ở "credible" và "infrastructure".', en: 'Stress first syllable in "credible" and "infrastructure".' },
          example: 'credible · anecdotal · infrastructure',
        },
      ],
      audioLines: [
        'Why is preventive care cost-effective? Because catching an issue early costs far less than emergency treatment!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng thời gian.', en: 'Complete all 5 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'Early detection and credible health literacy empower people to stay proactive.',
      voicePromptVi: 'Phát hiện sớm và hiểu biết y tế đáng tin cậy giúp mọi người chủ động bảo vệ sức khỏe.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai họp cộng đồng đề xuất nâng cấp công viên & khám tầm soát!', en: 'Day 7: Role-play a community health council meeting!' },
      speedDrill: [
        {
          id: 'w250-sd1',
          questionEn: 'Why is preventive screening better than waiting for symptoms?',
          questionVi: 'Tại sao tầm soát dự phòng tốt hơn là đợi có triệu chứng?',
          responseSeconds: 6,
          modelAnswerEn: 'Because early detection catches risks while they are still manageable and cost-effective to treat.',
          hintVi: 'Dùng "early detection" và "cost-effective".',
        },
        {
          id: 'w250-sd2',
          questionEn: 'How does immunization protect vulnerable people?',
          questionVi: 'Tiêm chủng bảo vệ những người dễ tổn thương như thế nào?',
          responseSeconds: 6,
          modelAnswerEn: 'High vaccination coverage slows transmission and reduces the chance of an outbreak.',
          hintVi: 'Dùng "slows transmission" hoặc "outbreak".',
        },
        {
          id: 'w250-sd3',
          questionEn: 'How can city design reduce sedentary habits?',
          questionVi: 'Thiết kế đô thị giúp giảm thói quen ít vận động bằng cách nào?',
          responseSeconds: 5,
          modelAnswerEn: 'By building walkable streets, safe bike lanes, and accessible green spaces.',
          hintVi: 'Dùng "walkable" và "green spaces".',
        },
        {
          id: 'w250-sd4',
          questionEn: 'Why should we be cautious about anecdotal health claims online?',
          questionVi: 'Tại sao ta nên thận trọng với lời khuyên sức khỏe truyền miệng trên mạng?',
          responseSeconds: 6,
          modelAnswerEn: 'Because personal stories are not scientific proof, so we need to verify them with credible sources.',
          hintVi: 'Dùng "anecdotal", "verify", "credible".',
        },
        {
          id: 'w250-sd5',
          questionEn: 'What does preventive care do for hospital capacity?',
          questionVi: 'Chăm sóc dự phòng giúp gì cho năng lực của bệnh viện?',
          responseSeconds: 5,
          modelAnswerEn: 'It lightens the burden on emergency rooms by keeping chronic illnesses under control.',
          hintVi: 'Dùng "lighten the burden".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week250-roleplay',
      title: { vi: 'Nhập vai: Đề xuất ngân sách Y tế cộng đồng', en: 'Role-Play: Community Health Proposal' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng đại diện phường Nga về phân bổ ngân sách', en: '8-turn planning meeting with community coordinator Nga' },
      goal: {
        vi: 'Thuyết phục đại diện địa phương đầu tư vào tầm soát sớm, hạ tầng đi bộ và truyền thông y tế.',
        en: 'Persuade a local coordinator to fund preventive screening, walkable spaces, and health literacy.',
      },
      intro: {
        vi: 'Phường đang có khoản ngân sách y tế nhỏ. Đại diện Nga nghiêng về việc mua thêm thiết bị cấp cứu, còn bạn muốn chia phần lớn cho dự phòng và hạ tầng xanh. Hãy thương lượng thuyết phục nhé!',
        en: 'Your district has a small health budget. Coordinator Nga leans toward reactive equipment, while you advocate for preventive screening and walkable parks.',
      },
      vocab: [
        { en: 'allocate', ipa: '/ˈæl.ə.keɪt/', vi: 'phân bổ (ngân sách, nguồn lực)', example: 'We should allocate at least half the fund to prevention.', exampleVi: 'Chúng ta nên phân bổ ít nhất một nửa quỹ cho phòng ngừa.' },
      ],
      patterns: [
        {
          en: 'While [emergency gear] is important, allocating funds to [preventive care] will [lighten the burden long term].',
          vi: 'Dù [thiết bị cấp cứu] quan trọng, phân bổ ngân sách cho [chăm sóc dự phòng] sẽ [giảm gánh nặng về lâu dài].',
        },
      ],
      pronunciation: [
        {
          sound: 'allocate · preventive · cost-effective',
          ipa: '/ˈæl.ə.keɪt · prɪˈven.t̬ɪv · ˌkɑːst.ɪˈfek.tɪv/',
          tip: { vi: 'Giữ lập luận cân bằng, tôn trọng ý kiến đối tác.', en: 'Keep your argument balanced and respectful.' },
          example: 'allocate · preventive · cost-effective',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'We have limited funds this year. Should we spend it all on clinic equipment?' },
        { speaker: 'B', text: 'Equipment helps, yet allocating part of it to early screening is far more cost-effective.' },
        { speaker: 'A', text: 'How would that help residents right away?' },
        { speaker: 'B', text: 'Early detection catches risks before emergencies happen, lightening the burden on local clinics.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Nga.', en: 'Complete the 8-turn role-play with Nga.' },
      ],
      voicePromptEn: 'Allocating funds to early screening and walkable parks is cost-effective and lightens the long-term clinic burden.',
      voicePromptVi: 'Phân bổ quỹ cho tầm soát sớm và công viên đi bộ rất hiệu quả chi phí và giảm gánh nặng phòng khám lâu dài.',
      nextDayTeaser: { vi: 'Tuần 251: Năng lượng tái tạo & Giải pháp khí hậu!', en: 'Week 251: Renewable Energy & Climate Solutions!' },
      rolePlay: {
        scenario: { vi: 'Cuộc họp với điều phối viên cộng đồng Nga về phân bổ ngân sách y tế địa phương.', en: 'Meeting with community coordinator Nga to allocate a local public health budget.' },
        partnerName: 'Nga',
        learnerRole: 'Cố vấn y tế cộng đồng (Public Health Advocate)',
        lines: [
          { speaker: 'partner', en: 'Thanks for joining the budget meeting! Most members want to spend the entire fund on new clinic beds for emergencies.', vi: 'Cảm ơn bạn đã tham gia họp ngân sách! Đa số thành viên muốn chi toàn bộ quỹ để mua thêm giường cấp cứu cho phòng khám.' },
          { speaker: 'learner', en: 'I understand the need for beds, yet allocating part of the budget to preventive screening is far more cost-effective.', vi: 'Mình hiểu nhu cầu giường bệnh, nhưng phân bổ một phần ngân sách cho tầm soát dự phòng sẽ hiệu quả chi phí hơn nhiều.', hint: { vi: 'Dùng "allocate", "preventive screening", "cost-effective".', en: 'Use "allocate", "preventive screening", and "cost-effective".' } },
          { speaker: 'partner', en: 'Interesting. Why do you think screening makes such a big difference locally?', vi: 'Thú vị đấy. Theo bạn tại sao việc tầm soát lại tạo ra khác biệt lớn như vậy ở địa phương?' },
          { speaker: 'learner', en: 'Early detection catches high blood pressure and diabetes before complications start, which lightens the burden on clinics.', vi: 'Phát hiện sớm giúp nhận ra cao huyết áp hay tiểu đường trước khi biến chứng, từ đó giảm gánh nặng cho phòng khám.', hint: { vi: 'Dùng "early detection" và "lighten the burden".', en: 'Use "early detection" and "lighten the burden".' } },
          { speaker: 'partner', en: 'That makes sense. Still, people complain there is nowhere safe to exercise around here.', vi: 'Hợp lý. Nhưng người dân vẫn phàn nàn rằng quanh đây không có chỗ nào an toàn để tập thể dục.' },
          { speaker: 'learner', en: 'Exactly why upgrading walkable paths and green spaces matters—good infrastructure fights sedentary habits naturally.', vi: 'Đó chính là lý do nâng cấp đường đi bộ và không gian xanh rất quan trọng—hạ tầng tốt giúp giảm lối sống ít vận động tự nhiên.', hint: { vi: 'Dùng "walkable", "infrastructure", "sedentary".', en: 'Use "walkable", "infrastructure", and "sedentary".' } },
          { speaker: 'partner', en: 'True! Also, a lot of seniors follow strange health rumors on social media. Can we address that too?', vi: 'Đúng thế! Ngoài ra, nhiều người cao tuổi tin theo những tin đồn sức khỏe kỳ lạ trên mạng xã hội. Ta có thể xử lý cả vấn đề đó không?' },
          { speaker: 'learner', en: 'Definitely—we can run short health literacy workshops so residents learn to verify claims with credible sources instead of anecdotal rumors.', vi: 'Chắc chắn rồi—mình có thể mở các buổi hướng dẫn hiểu biết y tế để bà con biết kiểm chứng thông tin từ nguồn uy tín thay vì tin đồn truyền miệng.', hint: { vi: 'Dùng "health literacy", "verify", "credible", "anecdotal".', en: 'Use "health literacy", "verify", "credible", and "anecdotal".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w250-c1', label: { vi: 'Bảo vệ quan điểm y học dự phòng thuyết phục', en: 'Persuasive case for preventive care' }, description: { vi: 'Dùng chuẩn "preventive", "early detection", "cost-effective", "burden".', en: 'Used preventive health arguments accurately.' }, maxPoints: 5 },
        { id: 'w250-c2', label: { vi: 'Kết nối hạ tầng đô thị & hiểu biết y tế', en: 'Integrated urban design & health literacy' }, description: { vi: 'Đề xuất được giải pháp cho lối sống ít vận động và tin giả.', en: 'Addressed sedentary habits and misinformation.' }, maxPoints: 5 },
        { id: 'w250-c3', label: { vi: 'Phát âm rõ ràng & phong thái chuyên nghiệp', en: 'Clear pronunciation & collaborative tone' }, description: { vi: 'Phát âm chuẩn "vulnerable", "anecdotal", "infrastructure".', en: 'Accurate stress and diplomatic tone.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_251 = buildWeekLessons({
  weekNumber: 251,
  level: 'Level B1→B2',
  weekTitleVi: 'Năng lượng tái tạo & Giải pháp khí hậu',
  weekTitleEn: 'Renewable Energy & Climate Solutions',
  days: [
    {
      dayNumber: 1,
      slug: 'clean-energy-transition',
      title: { vi: 'Chuyển dịch sang Năng lượng sạch', en: 'The Clean Energy Transition' },
      subtitle: { vi: 'renewable, fossil fuels, carbon footprint, transition, emission', en: 'Explain why shifting away from fossil fuels is urgent and practical' },
      goal: {
        vi: 'Trình bày được lý do chuyển dịch từ nhiên liệu hóa thạch sang năng lượng tái tạo và giảm phát thải.',
        en: 'Explain the shift from fossil fuels to renewable energy and emission reduction.',
      },
      intro: {
        vi: 'Tuần 251 đưa bạn vào chủ đề Năng lượng tái tạo & Giải pháp khí hậu: làm sao để vừa đảm bảo điện cho cuộc sống hiện đại, vừa giảm khí thải nhà kính?',
        en: 'Week 251 explores Renewable Energy & Climate Solutions: how societies balance reliable power with cutting greenhouse emissions.',
      },
      vocab: [
        { en: 'renewable energy', ipa: '/rɪˈnuː.ə.bəl ˈen.ɚ.dʒi/', vi: 'năng lượng tái tạo (mặt trời, gió, thủy điện)', example: 'Solar and wind are the fastest-growing sources of renewable energy.', exampleVi: 'Điện mặt trời và điện gió là hai nguồn năng lượng tái tạo tăng trưởng nhanh nhất.' },
        { en: 'fossil fuels', ipa: '/ˈfɑː.səl fjuːlz/', vi: 'nhiên liệu hóa thạch (than, dầu, khí đốt)', example: 'Reducing dependence on fossil fuels is essential for cleaner air.', exampleVi: 'Giảm phụ thuộc vào nhiên liệu hóa thạch là thiết yếu để không khí sạch hơn.' },
        { en: 'emission', ipa: '/ɪˈmɪʃ.ən/', vi: 'lượng khí thải', example: 'Electric buses help cut urban carbon emissions.', exampleVi: 'Xe buýt điện giúp cắt giảm khí thải carbon ở đô thị.' },
        { en: 'transition', ipa: '/trænˈzɪʃ.ən/', vi: 'quá trình chuyển dịch', example: 'The energy transition creates thousands of green engineering jobs.', exampleVi: 'Quá trình chuyển dịch năng lượng tạo ra hàng nghìn việc làm kỹ thuật xanh.' },
        { en: 'carbon footprint', ipa: '/ˈkɑːr.bən ˈfʊt.prɪnt/', vi: 'dấu chân carbon (tổng lượng phát thải)', example: 'Improving home insulation shrinks your household carbon footprint.', exampleVi: 'Cải thiện cách nhiệt nhà ở giúp thu nhỏ dấu chân carbon của gia đình.' },
      ],
      patterns: [
        {
          en: 'Transitioning from [fossil fuels] to [renewable energy] is crucial for [cutting global emissions].',
          vi: 'Việc chuyển dịch từ [nhiên liệu hóa thạch] sang [năng lượng tái tạo] rất quan trọng để [cắt giảm khí thải toàn cầu].',
        },
      ],
      pronunciation: [
        {
          sound: 'renewable /rɪˈnuː.ə.bəl/',
          ipa: '/rɪˈnuː.ə.bəl/',
          tip: { vi: 'Nhấn âm 2 NEW: ri-NIU-ờ-bồl.', en: 'Stress NEW: ri-NOO-uh-buhl.' },
          example: 'renewable · emission · transition',
        },
      ],
      audioLines: [
        'For over a century, modern economies relied heavily on fossil fuels like coal and oil.',
        'Today, falling solar and wind costs are accelerating the transition to renewable energy.',
        'Switching to clean power not only cuts carbon emissions but also improves city air quality.',
        'Of course, the shift requires upgrading power grids and training new technicians.',
        'Even at the household level, energy efficiency helps shrink our collective carbon footprint.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu và chú ý cách dùng "accelerate the transition".', en: 'Listen to the 5 lines, noting "accelerate the transition".' },
        { vi: 'Thu âm 3 câu nói về lợi ích của chuyển dịch năng lượng sạch.', en: 'Record 3 sentences about the benefits of the clean energy transition.' },
      ],
      voicePromptEn: 'Accelerating the transition from fossil fuels to renewable energy cuts emissions and cleans our air.',
      voicePromptVi: 'Đẩy nhanh quá trình chuyển dịch từ nhiên liệu hóa thạch sang năng lượng tái tạo giúp giảm phát thải và làm sạch không khí.',
      nextDayTeaser: { vi: 'Ngày 2: Bài toán lưu trữ pin & Lưới điện thông minh!', en: 'Day 2: Battery Storage & Smart Power Grids!' },
    },
    {
      dayNumber: 2,
      slug: 'grid-storage-intermittency',
      title: { vi: 'Lưu trữ năng lượng & Lưới điện thông minh', en: 'Energy Storage & Smart Grids' },
      subtitle: { vi: 'intermittent, grid, storage, capacity, reliable', en: 'Discuss how battery storage solves solar and wind intermittency' },
      goal: {
        vi: 'Nghe hiểu và giải thích được thách thức gián đoạn của điện gió/mặt trời và vai trò của pin lưu trữ.',
        en: 'Understand intermittency in solar/wind power and how grid storage makes renewables reliable.',
      },
      intro: {
        vi: 'Một câu hỏi hay gặp là: "Trời không nắng, gió không thổi thì lấy điện đâu ra?" Hôm nay ta học cách giải thích bài toán kỹ thuật này bằng tiếng Anh B2.',
        en: 'A common question is: "What happens when the sun sets or the wind stops?" Today’s dialogue explains grid storage and reliability.',
      },
      vocab: [
        { en: 'intermittent', ipa: '/ˌɪn.t̬ɚˈmɪt.ənt/', vi: 'gián đoạn, không liên tục', example: 'Solar power is intermittent because sunlight varies by hour and weather.', exampleVi: 'Điện mặt trời có tính gián đoạn vì ánh nắng thay đổi theo giờ và thời tiết.' },
        { en: 'power grid', ipa: '/ˈpaʊ.ɚ ɡrɪd/', vi: 'lưới điện', example: 'Upgrading the power grid lets regions share surplus electricity.', exampleVi: 'Nâng cấp lưới điện giúp các vùng chia sẻ lượng điện dư thừa.' },
        { en: 'storage', ipa: '/ˈstɔːr.ɪdʒ/', vi: 'hệ thống lưu trữ (pin, thủy điện tích năng)', example: 'Large-scale battery storage keeps lights on after sunset.', exampleVi: 'Hệ thống pin lưu trữ quy mô lớn giúp duy trì điện sau khi mặt trời lặn.' },
        { en: 'reliable', ipa: '/rɪˈlaɪ.ə.bəl/', vi: 'đáng tin cậy, ổn định', example: 'Combining wind, solar, and batteries creates a reliable energy mix.', exampleVi: 'Kết hợp gió, mặt trời và pin tạo nên cơ cấu năng lượng ổn định.' },
      ],
      patterns: [
        {
          en: 'Although [solar energy] is [intermittent], [battery storage] makes the [grid] much more [reliable].',
          vi: 'Mặc dù [năng lượng mặt trời] có tính [gián đoạn], [pin lưu trữ] giúp [lưới điện] [ổn định] hơn nhiều.',
        },
      ],
      pronunciation: [
        {
          sound: 'intermittent /ˌɪn.t̬ɚˈmɪt.ənt/',
          ipa: '/ˌɪn.t̬ɚˈmɪt.ənt/',
          tip: { vi: 'Nhấn âm 3 MIT: in-tờ-MÍT-tầnt.', en: 'Stress MIT: in-ter-MIT-uhnt.' },
          example: 'intermittent · reliable · storage',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Critics say renewable energy cannot power a whole city because sunshine and wind are intermittent.' },
        { speaker: 'B', text: 'That used to be a huge hurdle, but battery storage technology has improved rapidly.' },
        { speaker: 'A', text: 'So surplus solar power at noon gets stored for the evening peak?' },
        { speaker: 'B', text: 'Exactly. Plus, a smart power grid can balance supply across different regions so electricity stays reliable.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và hoàn thành 2 câu quiz.', en: 'Listen and complete the 2 quiz items.' },
        { vi: 'Nói 2 câu giải thích cách khắc phục tính gián đoạn của điện tái tạo.', en: 'Say 2 sentences explaining how to solve renewable intermittency.' },
      ],
      voicePromptEn: 'Although solar and wind are intermittent, battery storage and smart grids keep electricity reliable.',
      voicePromptVi: 'Dù điện mặt trời và gió có tính gián đoạn, pin lưu trữ và lưới điện thông minh vẫn giữ điện ổn định.',
      nextDayTeaser: { vi: 'Ngày 3: Giải pháp khí hậu thực tế—Giảm lãng phí thực phẩm & Giao thông xanh!', en: 'Day 3: Practical Climate Solutions—Food Waste & Green Transit!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w251d2-q1',
            question: { vi: 'Pin lưu trữ giải quyết vấn đề gì cho điện mặt trời?', en: 'What problem does battery storage solve for solar power?' },
            options: ['It stores noon surplus for evening peak demand', 'It creates sunlight at night', 'It replaces wind turbines'],
            correctIndex: 0,
            explanation: { vi: 'Lưu trữ lượng điện dư buổi trưa để dùng vào giờ cao điểm buổi tối.', en: 'It stores midday surplus for evening peak demand.' },
          },
          {
            id: 'w251d2-q2',
            question: { vi: 'Lưới điện thông minh (smart grid) giúp ích gì?', en: 'What does a smart power grid do?' },
            options: ['Balances supply across regions', 'Increases fossil fuel use', 'Turns off street lights'],
            correctIndex: 0,
            explanation: { vi: 'Cân bằng nguồn cung điện giữa các khu vực khác nhau.', en: 'It balances electricity supply across different regions.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'climate-solutions-beyond-energy',
      title: { vi: 'Giải pháp khí hậu: Giao thông & Lãng phí thực phẩm', en: 'Climate Solutions Beyond Power Plants' },
      subtitle: { vi: 'public transit, food waste, efficiency, systemic, practical', en: 'Compare high-impact climate actions in cities and daily life' },
      goal: {
        vi: 'So sánh được tác động của giải pháp hệ thống (giao thông công cộng, tiết kiệm năng lượng) và hành động cá nhân.',
        en: 'Compare systemic climate solutions with everyday individual actions.',
      },
      intro: {
        vi: 'Giải pháp khí hậu không chỉ là tấm pin mặt trời: giảm lãng phí thực phẩm và mở rộng tàu điện, xe buýt sạch cũng cắt giảm lượng khí thải khổng lồ.',
        en: 'Climate action goes beyond solar panels: cutting food waste and expanding clean public transit deliver massive emission reductions.',
      },
      vocab: [
        { en: 'energy efficiency', ipa: '/ˈen.ɚ.dʒi ɪˈfɪʃ.ən.si/', vi: 'hiệu suất sử dụng năng lượng', example: 'Energy efficiency is often the cheapest way to lower demand.', exampleVi: 'Hiệu suất năng lượng thường là cách rẻ nhất để giảm nhu cầu tiêu thụ.' },
        { en: 'systemic', ipa: '/sɪˈstem.ɪk/', vi: 'mang tính hệ thống', example: 'We need systemic changes in transit alongside personal habits.', exampleVi: 'Ta cần thay đổi mang tính hệ thống về giao thông song song với thói quen cá nhân.' },
        { en: 'public transit', ipa: '/ˈpʌb.lɪk ˈtræn.zɪt/', vi: 'giao thông công cộng', example: 'Reliable public transit takes thousands of private cars off the road.', exampleVi: 'Giao thông công cộng đáng tin cậy giúp giảm hàng nghìn xe cá nhân trên đường.' },
        { en: 'food waste', ipa: '/fuːd weɪst/', vi: 'lãng phí thực phẩm', example: 'Cutting food waste prevents methane emissions from landfills.', exampleVi: 'Giảm lãng phí thực phẩm ngăn khí mê-tan phát sinh từ bãi rác.' },
      ],
      patterns: [
        {
          en: 'While [individual habits] matter, [systemic solutions like clean public transit] deliver [far greater scale].',
          vi: 'Trong khi [thói quen cá nhân] có ý nghĩa, [các giải pháp hệ thống như giao thông công cộng sạch] mang lại [quy mô tác động lớn hơn nhiều].',
        },
      ],
      pronunciation: [
        {
          sound: 'efficiency /ɪˈfɪʃ.ən.si/',
          ipa: '/ɪˈfɪʃ.ən.si/',
          tip: { vi: 'Nhấn âm 2 FISH: i-FÍ-shần-si.', en: 'Stress FISH: ih-FISH-uhn-see.' },
          example: 'efficiency · systemic · transit',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'People sometimes feel guilty about using a plastic straw, yet ignore bigger climate factors.' },
        { speaker: 'B', text: 'Right—personal habits help build awareness, but systemic solutions drive the biggest impact.' },
        { speaker: 'A', text: 'Like expanding electric public transit and improving building energy efficiency?' },
        { speaker: 'B', text: 'Yes! And cutting food waste is surprisingly powerful too, because rotting food releases potent greenhouse gases.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu quiz.', en: 'Listen and answer the 2 quiz items.' },
        { vi: 'Nói 1 câu so sánh hành động cá nhân và giải pháp hệ thống.', en: 'Say 1 sentence comparing personal habits and systemic solutions.' },
      ],
      voicePromptEn: 'While personal habits build awareness, systemic solutions like clean public transit and energy efficiency deliver greater scale.',
      voicePromptVi: 'Trong khi thói quen cá nhân tạo nhận thức, giải pháp hệ thống như giao thông công cộng sạch và hiệu suất năng lượng tạo tác động lớn hơn.',
      nextDayTeaser: { vi: 'Ngày 4: Tránh "Greenwashing" & Đọc kỹ cam kết môi trường!', en: 'Day 4: Spotting Greenwashing & Real Climate Impact!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w251d3-q1',
            question: { vi: 'Theo người B, điều gì tạo tác động khí hậu lớn nhất?', en: 'According to Speaker B, what drives the biggest climate impact?' },
            options: ['Systemic solutions', 'Only avoiding straws', 'Ignoring transit'],
            correctIndex: 0,
            explanation: { vi: 'Các giải pháp mang tính hệ thống tạo tác động lớn nhất.', en: 'Systemic solutions drive the biggest impact.' },
          },
          {
            id: 'w251d3-q2',
            question: { vi: 'Tại sao giảm lãng phí thực phẩm lại quan trọng với khí hậu?', en: 'Why does cutting food waste matter for the climate?' },
            options: ['Rotting food releases potent greenhouse gases', 'It increases traffic', 'It uses more coal'],
            correctIndex: 0,
            explanation: { vi: 'Thực phẩm phân hủy ở bãi rác thải ra khí nhà kính mạnh.', en: 'Rotting food releases potent greenhouse gases.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'spotting-greenwashing',
      title: { vi: 'Nhận diện "Tẩy xanh" (Greenwashing)', en: 'Spotting Greenwashing & Real Impact' },
      subtitle: { vi: 'greenwashing, transparent, measurable, supply chain, genuine', en: 'Evaluate corporate sustainability claims critically' },
      goal: {
        vi: 'Phân biệt được cam kết môi trường thực chất (có số liệu đo lường) với chiêu trò "tẩy xanh".',
        en: 'Distinguish measurable sustainability progress from vague greenwashing claims.',
      },
      intro: {
        vi: 'Nhiều sản phẩm gắn nhãn "eco-friendly" nhưng không có số liệu kiểm chứng. Hôm nay ta học cách đặt câu hỏi sắc sảo về tính minh bạch (transparency) và chuỗi cung ứng.',
        en: 'Many products carry vague "eco-friendly" labels without proof. Today we learn how to spot greenwashing and ask for measurable data.',
      },
      vocab: [
        { en: 'greenwashing', ipa: '/ˈɡriːn.wɑː.ʃɪŋ/', vi: 'tẩy xanh (quảng cáo thân thiện môi trường nhưng thực chất không đáng kể)', example: 'Changing packaging to green paper while ignoring emissions is greenwashing.', exampleVi: 'Đổi bao bì sang giấy màu xanh nhưng phớt lờ khí thải chính là tẩy xanh.' },
        { en: 'measurable', ipa: '/ˈmeʒ.ɚ.ə.bəl/', vi: 'đo lường được', example: 'Consumers increasingly expect measurable emission targets.', exampleVi: 'Người tiêu dùng ngày càng kỳ vọng các mục tiêu giảm thải đo lường được.' },
        { en: 'transparent', ipa: '/trænsˈper.ənt/', vi: 'minh bạch', example: 'Transparent reporting builds real trust with the public.', exampleVi: 'Báo cáo minh bạch xây dựng niềm tin thực sự với công chúng.' },
        { en: 'supply chain', ipa: '/səˈplaɪ tʃeɪn/', vi: 'chuỗi cung ứng', example: 'Most of a company’s carbon footprint often hides in its supply chain.', exampleVi: 'Phần lớn dấu chân carbon của doanh nghiệp thường nằm ở chuỗi cung ứng.' },
      ],
      patterns: [
        {
          en: 'Without [measurable data] and [transparent reporting], [green claims] often amount to [greenwashing].',
          vi: 'Nếu thiếu [dữ liệu đo lường được] và [báo cáo minh bạch], [các tuyên bố xanh] thường chỉ là [tẩy xanh].',
        },
      ],
      pronunciation: [
        {
          sound: 'measurable /ˈmeʒ.ɚ.ə.bəl/',
          ipa: '/ˈmeʒ.ɚ.ə.bəl/',
          tip: { vi: 'Âm giữa là /ʒ/ như trong "measure": MÉ-zhơ-rờ-bồl.', en: 'Use /ʒ/ as in "measure": MEZH-er-uh-buhl.' },
          example: 'measurable · transparent · greenwashing',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'This brand says its new bottle is "100% nature-inspired," yet there are no numbers on the label.' },
        { speaker: 'B', text: 'That vague wording is a red flag for greenwashing.' },
        { speaker: 'A', text: 'What should a genuine sustainability report include instead?' },
        { speaker: 'B', text: 'Transparent data across the supply chain and measurable targets—not just catchy slogans.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu quiz.', en: 'Listen and answer the 2 quiz items.' },
        { vi: 'Nói 1 câu với "measurable" và "transparent".', en: 'Say 1 sentence using "measurable" and "transparent".' },
      ],
      voicePromptEn: 'Without measurable targets and transparent supply-chain data, vague eco-labels often amount to greenwashing.',
      voicePromptVi: 'Nếu thiếu mục tiêu đo lường được và dữ liệu chuỗi cung ứng minh bạch, nhãn xanh mơ hồ thường chỉ là tẩy xanh.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói 1–2 phút về Năng lượng tái tạo & Giải pháp khí hậu!', en: 'Day 5: 1–2 minute talk on Renewable Energy & Climate Solutions!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w251d4-q1',
            question: { vi: 'Dấu hiệu cảnh báo "tẩy xanh" trên nhãn chai là gì?', en: 'What is the red flag for greenwashing on the bottle label?' },
            options: ['Vague wording with no numbers', 'Detailed supply-chain charts', 'Clear recycling instructions'],
            correctIndex: 0,
            explanation: { vi: 'Câu chữ mơ hồ ("nature-inspired") nhưng không có số liệu.', en: 'Vague wording with no supporting numbers.' },
          },
          {
            id: 'w251d4-q2',
            question: { vi: 'Báo cáo bền vững thực chất cần có gì?', en: 'What should a genuine sustainability report include?' },
            options: ['Only green colors', 'Transparent supply-chain data and measurable targets', 'Celebrity quotes'],
            correctIndex: 1,
            explanation: { vi: 'Dữ liệu chuỗi cung ứng minh bạch và mục tiêu đo lường được.', en: 'Transparent supply-chain data and measurable targets.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'week251-climate-solutions-talk',
      title: { vi: 'Tổng hợp: Lộ trình Năng lượng & Khí hậu thực tế', en: 'Review: Practical Climate & Energy Roadmap' },
      subtitle: { vi: 'Kết hợp năng lượng tái tạo, lưu trữ, giải pháp hệ thống và tính minh bạch', en: 'Synthesize Week 251 into a balanced B2 presentation' },
      goal: {
        vi: 'Trình bày mạch lạc 1–2 phút về giải pháp năng lượng sạch và điều kiện để hành động khí hậu hiệu quả.',
        en: 'Deliver a balanced 1–2 minute talk on clean energy and effective climate action.',
      },
      intro: {
        vi: 'Ngày 5 giúp bạn tổng hợp tuần 251 thành một bài nói B2 có góc nhìn thực tế: vừa lạc quan về công nghệ sạch, vừa tỉnh táo trước thách thức kỹ thuật và greenwashing.',
        en: 'Synthesize Week 251 with a realistic B2 perspective: optimistic about clean tech, yet clear-eyed about grid storage and greenwashing.',
      },
      vocab: [
        { en: 'viable', ipa: '/ˈvaɪ.ə.bəl/', vi: 'khả thi, đứng vững được', example: 'Falling battery costs make clean energy economically viable.', exampleVi: 'Chi phí pin giảm giúp năng lượng sạch trở nên khả thi về kinh tế.' },
      ],
      patterns: [
        {
          en: 'As [clean technology becomes more viable], the focus must shift to [grid upgrades and transparent standards].',
          vi: 'Khi [công nghệ sạch trở nên khả thi hơn], trọng tâm cần chuyển sang [nâng cấp lưới điện và tiêu chuẩn minh bạch].',
        },
      ],
      pronunciation: [
        {
          sound: 'renewable · intermittent · measurable',
          ipa: '/rɪˈnuː.ə.bəl · ˌɪn.t̬ɚˈmɪt.ənt · ˈmeʒ.ɚ.ə.bəl/',
          tip: { vi: 'Nhấn rõ trọng âm các tính từ kỹ thuật.', en: 'Keep stress crisp on technical adjectives.' },
          example: 'renewable · intermittent · measurable',
        },
      ],
      audioLines: [
        'Solving the climate challenge requires shifting away from fossil fuels toward viable renewable energy.',
        'Although wind and solar are intermittent, modern battery storage and smart power grids make clean electricity reliable.',
        'At the same time, systemic steps like electric public transit and cutting food waste slash emissions at scale.',
        'On the consumer side, we must look past greenwashing and demand transparent, measurable data across supply chains.',
        'When technology, smart policy, and energy efficiency work together, a low-carbon future becomes both practical and affordable.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần và nắm cách nối ý cân bằng.', en: 'Listen twice and note the balanced structure.' },
        { vi: 'Nói 60–90 giây trình bày lộ trình giải pháp khí hậu.', en: 'Speak for 60–90 seconds presenting a practical climate roadmap.' },
      ],
      voicePromptEn: 'Combining renewable energy, battery storage, and transparent standards makes a low-carbon future viable.',
      voicePromptVi: 'Kết hợp năng lượng tái tạo, pin lưu trữ và tiêu chuẩn minh bạch giúp tương lai phát thải thấp trở nên khả thi.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ nhanh về Năng lượng & Khí hậu!', en: 'Day 6: Speed Drill on Energy & Climate!' },
    },
    {
      dayNumber: 6,
      slug: 'week251-speed-drill',
      title: { vi: 'Phản xạ nhanh: Năng lượng & Khí hậu', en: 'Speed Drill: Energy & Climate' },
      subtitle: { vi: 'Trả lời chắc chắn trong 5–6 giây', en: 'Respond clearly in 5–6 seconds' },
      goal: {
        vi: 'Phản xạ nhanh về năng lượng tái tạo, pin lưu trữ, giải pháp hệ thống và greenwashing.',
        en: 'Answer prompts on renewables, grid storage, systemic solutions, and greenwashing.',
      },
      intro: {
        vi: 'Trả lời trực tiếp vào trọng tâm và kèm 1 ví dụ hoặc lý do ngắn.',
        en: 'Answer directly and add one brief reason or example.',
      },
      vocab: [
        { en: 'phase out', ipa: '/feɪz aʊt/', vi: 'loại bỏ dần theo lộ trình', example: 'Many cities plan to phase out diesel buses.', exampleVi: 'Nhiều thành phố lên kế hoạch loại bỏ dần xe buýt chạy dầu diesel.' },
      ],
      patterns: [
        {
          en: 'To [phase out fossil fuels], we need [reliable storage and grid upgrades].',
          vi: 'Để [loại bỏ dần nhiên liệu hóa thạch], ta cần [lưu trữ ổn định và nâng cấp lưới điện].',
        },
      ],
      pronunciation: [
        {
          sound: 'emission · efficiency · viable',
          ipa: '/ɪˈmɪʃ.ən · ɪˈfɪʃ.ən.si · ˈvaɪ.ə.bəl/',
          tip: { vi: 'Âm /aɪ/ rõ trong "viable": VAI-ờ-bồl.', en: 'Clear /aɪ/ in "viable": VY-uh-buhl.' },
          example: 'emission · efficiency · viable',
        },
      ],
      audioLines: [
        'How do we keep the lights on when the wind stops? By pairing renewables with battery storage and smart grids!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng thời gian.', en: 'Complete all 5 Speed Drill prompts on time.' },
      ],
      voicePromptEn: 'To phase out fossil fuels reliably, cities need battery storage, clean transit, and measurable standards.',
      voicePromptVi: 'Để loại bỏ dần nhiên liệu hóa thạch ổn định, các thành phố cần pin lưu trữ, giao thông sạch và tiêu chuẩn đo lường được.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai họp đề xuất sáng kiến xanh tại công ty!', en: 'Day 7: Role-play pitching a workplace sustainability plan!' },
      speedDrill: [
        {
          id: 'w251-sd1',
          questionEn: 'Why is the transition to renewable energy accelerating now?',
          questionVi: 'Tại sao quá trình chuyển dịch sang năng lượng tái tạo đang tăng tốc?',
          responseSeconds: 6,
          modelAnswerEn: 'Because falling solar and wind costs make clean power economically viable while cutting emissions.',
          hintVi: 'Dùng "viable" và "emissions".',
        },
        {
          id: 'w251-sd2',
          questionEn: 'How can grids handle the intermittent nature of solar power?',
          questionVi: 'Lưới điện xử lý tính gián đoạn của điện mặt trời bằng cách nào?',
          responseSeconds: 6,
          modelAnswerEn: 'By using large-scale battery storage and smart grids that balance supply across regions.',
          hintVi: 'Dùng "battery storage" và "smart grids".',
        },
        {
          id: 'w251-sd3',
          questionEn: 'Why is public transit considered a systemic climate solution?',
          questionVi: 'Tại sao giao thông công cộng được coi là giải pháp khí hậu hệ thống?',
          responseSeconds: 5,
          modelAnswerEn: 'Because it replaces thousands of private cars and cuts urban emissions at scale.',
          hintVi: 'Dùng "at scale" và "emissions".',
        },
        {
          id: 'w251-sd4',
          questionEn: 'What makes a company’s eco-claim look like greenwashing?',
          questionVi: 'Điều gì khiến tuyên bố xanh của một công ty trông giống tẩy xanh?',
          responseSeconds: 6,
          modelAnswerEn: 'Using vague green slogans without transparent supply-chain data or measurable targets.',
          hintVi: 'Dùng "transparent" và "measurable".',
        },
        {
          id: 'w251-sd5',
          questionEn: 'How does cutting food waste help the climate?',
          questionVi: 'Giảm lãng phí thực phẩm giúp ích gì cho khí hậu?',
          responseSeconds: 5,
          modelAnswerEn: 'It prevents rotting food in landfills from releasing potent greenhouse gases.',
          hintVi: 'Nói về khí nhà kính từ bãi rác.',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week251-roleplay',
      title: { vi: 'Nhập vai: Đề xuất kế hoạch Xanh tại công ty', en: 'Role-Play: Pitching a Real Green Plan' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng quản lý vận hành Huy về sáng kiến bền vững', en: '8-turn meeting with operations lead Huy' },
      goal: {
        vi: 'Thuyết phục quản lý chọn giải pháp giảm phát thải thực chất, đo lường được thay vì hình thức.',
        en: 'Convince an operations lead to adopt measurable sustainability actions instead of surface-level perks.',
      },
      intro: {
        vi: 'Quản lý Huy muốn gắn nhãn "Green Office" bằng cách đổi cốc giấy màu xanh. Bạn đề xuất những bước thực chất hơn như tối ưu hiệu suất năng lượng và hỗ trợ nhân viên đi tàu/xe buýt.',
        en: 'Operations lead Huy suggests a quick "Green Office" slogan, while you pitch measurable energy efficiency and transit support.',
      },
      vocab: [
        { en: 'benchmark', ipa: '/ˈbentʃ.mɑːrk/', vi: 'mốc chuẩn để đo lường', example: 'We should set a baseline benchmark for electricity use first.', exampleVi: 'Ta nên đặt mốc chuẩn ban đầu cho lượng điện tiêu thụ trước.' },
      ],
      patterns: [
        {
          en: 'Rather than [surface-level gestures], let us [set a benchmark and focus on measurable impact].',
          vi: 'Thay vì [những cử chỉ bề nổi], hãy [đặt mốc chuẩn và tập trung vào tác động đo lường được].',
        },
      ],
      pronunciation: [
        {
          sound: 'greenwashing · measurable · efficiency',
          ipa: '/ˈɡriːn.wɑː.ʃɪŋ · ˈmeʒ.ɚ.ə.bəl · ɪˈfɪʃ.ən.si/',
          tip: { vi: 'Giữ giọng xây dựng, tập trung vào lợi ích thực tế.', en: 'Keep a constructive, business-minded tone.' },
          example: 'greenwashing · measurable · efficiency',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Should we launch a "Green Office" poster campaign next month?' },
        { speaker: 'B', text: 'Posters are fine, yet without real numbers people might view that as greenwashing.' },
        { speaker: 'A', text: 'Fair point. What would give us a measurable impact instead?' },
        { speaker: 'B', text: 'Upgrading building energy efficiency and offering transit passes to shrink our commuting carbon footprint.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Huy.', en: 'Complete the 8-turn role-play with Huy.' },
      ],
      voicePromptEn: 'Rather than surface-level slogans, let us set a benchmark and focus on measurable energy efficiency.',
      voicePromptVi: 'Thay vì khẩu hiệu bề nổi, hãy đặt mốc chuẩn và tập trung vào hiệu suất năng lượng đo lường được.',
      nextDayTeaser: { vi: 'Tuần 252: Khám phá vũ trụ & Trí tò mò khoa học!', en: 'Week 252: Space Exploration & Scientific Curiosity!' },
      rolePlay: {
        scenario: { vi: 'Buổi trao đổi với quản lý vận hành Huy về kế hoạch văn phòng bền vững.', en: 'Meeting with operations lead Huy to turn a vague green campaign into measurable action.' },
        partnerName: 'Huy',
        learnerRole: 'Thành viên nhóm Bền vững (Sustainability Lead)',
        lines: [
          { speaker: 'partner', en: 'Hey! Management wants to announce a "Green Office" campaign. I thought we could start by printing green posters and switching to green-colored folders.', vi: 'Chào bạn! Ban giám đốc muốn công bố chiến dịch "Văn phòng Xanh". Mình tính bắt đầu bằng việc in áp phích xanh và đổi sang bìa hồ sơ màu xanh.' },
          { speaker: 'learner', en: 'I love the enthusiasm, yet without real emission cuts, employees might see posters alone as greenwashing.', vi: 'Mình rất thích sự nhiệt tình đó, nhưng nếu không giảm phát thải thật, nhân viên dễ coi việc chỉ treo áp phích là tẩy xanh lắm.', hint: { vi: 'Khéo léo cảnh báo "greenwashing".', en: 'Tactfully flag the risk of greenwashing.' } },
          { speaker: 'partner', en: 'Good catch—we definitely want genuine impact. Where should we start so it is actually measurable?', vi: 'Ý hay—ta chắc chắn muốn tạo ra tác động thật sự. Nên bắt đầu từ đâu để có thể đo lường được?' },
          { speaker: 'learner', en: 'First, let us set an electricity benchmark and improve energy efficiency with smart lighting and better AC scheduling.', vi: 'Đầu tiên, hãy đặt mốc chuẩn tiêu thụ điện và cải thiện hiệu suất năng lượng bằng đèn thông minh và lịch điều hòa hợp lý.', hint: { vi: 'Dùng "benchmark" và "energy efficiency".', en: 'Use "benchmark" and "energy efficiency".' } },
          { speaker: 'partner', en: 'Nice, that saves money too. What about how everyone commutes to the office?', vi: 'Hay đấy, lại còn tiết kiệm tiền nữa. Còn cách mọi người đi lại đến văn phòng thì sao?' },
          { speaker: 'learner', en: 'Offering a monthly public transit pass is a practical systemic step that shrinks our team’s carbon footprint.', vi: 'Hỗ trợ vé tháng giao thông công cộng là bước hệ thống thiết thực giúp thu nhỏ dấu chân carbon của cả nhóm.', hint: { vi: 'Dùng "public transit", "systemic", "carbon footprint".', en: 'Use "public transit", "systemic", and "carbon footprint".' } },
          { speaker: 'partner', en: 'I like that. Should we also look into where our office electricity comes from?', vi: 'Tôi thích ý đó. Ta có nên tìm hiểu xem điện của văn phòng đến từ nguồn nào không?' },
          { speaker: 'learner', en: 'Yes! Exploring a renewable energy supplier and publishing transparent quarterly progress will make our transition truly credible.', vi: 'Có chứ! Tìm hiểu nhà cung cấp năng lượng tái tạo và công bố tiến độ minh bạch hằng quý sẽ giúp quá trình chuyển dịch thực sự đáng tin cậy.', hint: { vi: 'Dùng "renewable energy", "transparent", "transition".', en: 'Use "renewable energy", "transparent", and "transition".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w251-c1', label: { vi: 'Nhận diện greenwashing & đề xuất đo lường', en: 'Flagged greenwashing & proposed benchmarks' }, description: { vi: 'Dùng chuẩn "greenwashing", "measurable", "benchmark".', en: 'Emphasized measurable targets over slogans.' }, maxPoints: 5 },
        { id: 'w251-c2', label: { vi: 'Đề xuất giải pháp năng lượng & giao thông thực tế', en: 'Proposed practical energy & transit steps' }, description: { vi: 'Kết hợp được "energy efficiency", "public transit", "renewable energy".', en: 'Included efficiency, transit, and clean power.' }, maxPoints: 5 },
        { id: 'w251-c3', label: { vi: 'Phong thái hợp tác & phát âm B2 chuẩn', en: 'Collaborative tone & clear pronunciation' }, description: { vi: 'Phát âm rõ "efficiency", "measurable", "transparent".', en: 'Accurate stress and persuasive delivery.' }, maxPoints: 5 },
      ],
    },
  ],
});

export const WEEKS_247_TO_251: LessonDay[] = [
  ...WEEK_247,
  ...WEEK_248,
  ...WEEK_249,
  ...WEEK_250,
  ...WEEK_251,
];
