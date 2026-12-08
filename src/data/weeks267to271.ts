import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_267 = buildWeekLessons({
  weekNumber: 267,
  level: 'Level B1→B2',
  weekTitleVi: 'Câu điều kiện hỗn hợp: If I had studied, I would be…',
  weekTitleEn: 'Mixed Conditionals: Connecting Past & Present',
  days: [
    {
      dayNumber: 1,
      slug: 'past-cause-present-result',
      title: { vi: 'Quá khứ giả định, kết quả hiện tại', en: 'Past Cause, Present Result' },
      subtitle: { vi: 'If + S + had + V3, S + would/could + V (now)', en: 'Connect unreal past choices to present reality' },
      goal: {
        vi: 'Dùng thành thạo câu điều kiện hỗn hợp loại 3–2 để nói về hệ quả hiện tại của một quyết định trong quá khứ.',
        en: 'Use third-to-second mixed conditionals to explain how a different past choice would change today.',
      },
      intro: {
        vi: 'Ở trình độ B2, bạn không chỉ nói "Nếu hôm qua trời mưa" hay "Nếu hôm nay rảnh", mà còn kết nối hai mốc thời gian: một hành động trái sự thật trong quá khứ dẫn tới một trạng thái trái sự thật ở hiện tại.',
        en: 'At B2, you connect timelines smoothly: an unreal past action paired with an unreal present outcome.',
      },
      vocab: [
        { en: 'in hindsight', ipa: '/ɪn ˈhaɪnd.saɪt/', vi: 'nhìn lại mới thấy, ngẫm lại', example: 'In hindsight, if I had taken that internship, I would be leading a team by now.', exampleVi: 'Ngẫm lại thì nếu hồi đó tôi nhận kỳ thực tập ấy, giờ chắc tôi đã dẫn dắt một nhóm rồi.' },
        { en: 'turning point', ipa: '/ˈtɝː.nɪŋ pɔɪnt/', vi: 'bước ngoặt', example: 'Moving abroad was a major turning point in my career.', exampleVi: 'Chuyển ra nước ngoài là một bước ngoặt lớn trong sự nghiệp của tôi.' },
        { en: 'settle for', ipa: '/ˈset̬.əl fɔːr/', vi: 'bằng lòng, chấp nhận tạm', example: 'If she had negotiated harder, she wouldn’t be settling for a lower salary today.', exampleVi: 'Nếu cô ấy thương lượng quyết liệt hơn, hôm nay cô ấy đã không phải chấp nhận mức lương thấp hơn.' },
        { en: 'ripple effect', ipa: '/ˈrɪp.əl ɪˈfekt/', vi: 'hiệu ứng lan tỏa, dây chuyền', example: 'One bold decision can create a lifelong ripple effect.', exampleVi: 'Một quyết định táo bạo có thể tạo ra hiệu ứng dây chuyền suốt đời.' },
        { en: 'better off', ipa: '/ˌbet̬.ɚ ˈɔːf/', vi: 'khá giả hơn, ở vị thế tốt hơn', example: 'We would be much better off now if we had invested in renewable energy earlier.', exampleVi: 'Giờ chúng ta đã ở vị thế tốt hơn nhiều nếu đầu tư vào năng lượng tái tạo sớm hơn.' },
      ],
      patterns: [
        {
          en: 'If [I had studied] [finance], [I would be working] [in Zurich] right now.',
          vi: 'Nếu [trước đây tôi học] [tài chính], thì ngay lúc này [tôi đã đang làm việc] [ở Zurich] rồi.',
          note: { vi: 'Mệnh đề If dùng quá khứ hoàn thành (had + V3); mệnh đề chính dùng would/could + V nguyên mẫu (hoặc be + V-ing) kèm dấu hiệu hiện tại như now, today.', en: 'Use Past Perfect in the if-clause and would + base verb (or be + -ing) for the present result.' },
        },
        {
          en: 'Had [we not missed] [that flight], [we wouldn’t be stuck] [at the airport] now.',
          vi: 'Nếu [lúc đó chúng ta không lỡ] [chuyến bay ấy], giờ [chúng ta đã không bị kẹt] [ở sân bay].',
          note: { vi: 'Đảo ngữ "Had + S + (not) + V3" thay cho "If + S + had..." giúp câu trang trọng và tự nhiên chuẩn B2.', en: 'Inverting "Had + subject + V3" drops "if" for a sharper B2 style.' },
        },
      ],
      pronunciation: [
        {
          sound: 'hindsight /ˈhaɪnd.saɪt/',
          ipa: '/ˈhaɪnd.saɪt/',
          tip: { vi: 'Nhấn âm đầu HIND, bật nhẹ /d/ rồi nối sang /s/ của SIGHT.', en: 'Stress HIND and keep both /aɪ/ diphthongs clear.' },
          example: 'in hindsight · turning point · ripple effect',
        },
        {
          sound: 'wouldn’t be /ˈwʊd.ənt biː/',
          ipa: '/ˈwʊd.ənt biː/',
          tip: { vi: 'Âm /d/ trong wouldn’t chặn nhẹ, không đọc thành "wu-đờn-tờ".', en: 'Hold the /t/ lightly before "be" without adding an extra vowel.' },
          example: 'wouldn’t be · would be working',
        },
      ],
      audioLines: [
        'In hindsight, small choices often create a huge ripple effect years later.',
        'If I had kept practicing piano as a teenager, I would be playing in a jazz band today.',
        'Similarly, if my brother hadn’t turned down that job in Singapore, he would be living there now.',
        'We wouldn’t be scrambling to fix this budget if we had audited the numbers last quarter.',
        'Thinking about mixed conditionals helps us explain why the past still shapes our present.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu, chú ý ranh giới thì quá khứ hoàn thành (had + V3) và kết quả hiện tại (would + V).', en: 'Listen to the 5 lines, tracking the shift from past perfect to present would.' },
        { vi: 'Thu âm 2 câu nói về một quyết định trong quá khứ ảnh hưởng đến hiện tại của bạn.', en: 'Record 2 mixed-conditional sentences about your own life.' },
      ],
      voicePromptEn: 'In hindsight, if I had learned to code earlier, I would be building my own apps today.',
      voicePromptVi: 'Ngẫm lại thì nếu trước đây tôi học lập trình sớm hơn, hôm nay tôi đã tự làm ứng dụng của mình rồi.',
      nextDayTeaser: { vi: 'Ngày 2: Nghe hội thoại về tính cách hiện tại ảnh hưởng đến quá khứ (Loại 2–3)!', en: 'Day 2: Listening—when present traits explain a different past (2nd-to-3rd mixed)!' },
    },
    {
      dayNumber: 2,
      slug: 'present-trait-past-result',
      title: { vi: 'Tính cách hiện tại, kết quả quá khứ', en: 'Present Trait, Past Outcome' },
      subtitle: { vi: 'If + S + V2/were, S + would have + V3', en: 'Explain how a permanent trait would have changed a past event' },
      goal: {
        vi: 'Nghe hiểu và dùng câu điều kiện hỗn hợp loại 2–3 để diễn đạt: nếu bản chất hiện tại khác đi, quá khứ đã khác.',
        en: 'Understand and use second-to-third mixed conditionals for ongoing traits affecting past events.',
      },
      intro: {
        vi: 'Không chỉ quá khứ tác động hiện tại—đôi khi chính tính cách hoặc thực tế lâu dài ở hiện tại giải thích vì sao chuyện trong quá khứ đã xảy ra như vậy.',
        en: 'Sometimes an ongoing present fact or personality trait explains why a past event turned out the way it did.',
      },
      vocab: [
        { en: 'outgoing', ipa: '/ˌaʊtˈɡoʊ.ɪŋ/', vi: 'cởi mở, hướng ngoại', example: 'If he were more outgoing, he would have networked better at the summit.', exampleVi: 'Nếu anh ấy cởi mở hơn thì tại hội nghị vừa rồi anh ấy đã kết nối tốt hơn rồi.' },
        { en: 'risk-averse', ipa: '/ˈrɪsk.ə.vɝːs/', vi: 'ngại rủi ro', example: 'If I weren’t so risk-averse, I would have bought that studio flat in 2019.', exampleVi: 'Nếu tôi không ngại rủi ro đến thế thì năm 2019 tôi đã mua căn hộ studio đó rồi.' },
        { en: 'speak up', ipa: '/spiːk ʌp/', vi: 'lên tiếng thẳng thắn', example: 'If she weren’t afraid of conflict, she would have spoken up during yesterday’s meeting.', exampleVi: 'Nếu cô ấy không ngại va chạm thì hôm qua cô ấy đã lên tiếng trong cuộc họp rồi.' },
        { en: 'fluent', ipa: '/ˈfluː.ənt/', vi: 'trôi chảy, thành thạo', example: 'If I were fluent in Japanese, I wouldn’t have needed an interpreter last week.', exampleVi: 'Nếu tôi nói tiếng Nhật trôi chảy thì tuần trước tôi đã chẳng cần phiên dịch.' },
      ],
      patterns: [
        {
          en: 'If [I weren’t] [so disorganized], [I wouldn’t have missed] [the deadline].',
          vi: 'Nếu [tôi không] [bừa bộn/thiếu ngăn nắp đến vậy], [tôi đã không trễ] [hạn chót].',
          note: { vi: 'Dùng "were/weren’t" cho mọi ngôi trong mệnh đề If loại 2 khi diễn đạt tính chất lâu dài.', en: 'Use "were/weren’t" for all subjects when describing a lasting trait.' },
        },
        {
          en: 'If [she knew] [how to drive], [she could have taken] [the coastal road].',
          vi: 'Nếu [cô ấy biết] [lái xe], [cô ấy đã có thể đi] [cung đường ven biển] rồi.',
        },
      ],
      pronunciation: [
        {
          sound: 'would have /ˈwʊd.əv/',
          ipa: '/ˈwʊd.əv/',
          tip: { vi: 'Trong văn nói tự nhiên, "would have" rút gọn thành /ˈwʊd.əv/ hoặc "would’ve", không tách rời nặng nề.', en: 'Reduce "would have" naturally to /ˈwʊd.əv/ in connected speech.' },
          example: 'would have needed · wouldn’t have missed',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Did you end up pitching your startup idea to the angel investors last night?' },
        { speaker: 'B', text: 'Not really. Honestly, if I were more outgoing, I would have walked right up to them.' },
        { speaker: 'A', text: 'Wait, you have a solid product! Why did you hold back?' },
        { speaker: 'B', text: 'I’m just naturally risk-averse. If I didn’t overthink every detail, I would have sent them my deck weeks ago.' },
        { speaker: 'A', text: 'Well, if you had sent it earlier, you’d probably be preparing for a second meeting now!' },
        { speaker: 'B', text: 'True—and that’s why I’m emailing them this afternoon before I talk myself out of it.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và nhận diện cả hai dạng điều kiện hỗn hợp (2–3 và 3–2).', en: 'Listen and spot both mixed conditional directions in the dialogue.' },
        { vi: 'Hoàn thành 3 câu quiz nghe hiểu.', en: 'Complete the 3 listening quiz items.' },
      ],
      voicePromptEn: 'If I weren’t so risk-averse, I would have pitched my idea to the investors last night.',
      voicePromptVi: 'Nếu tôi không ngại rủi ro đến vậy, tối qua tôi đã trình bày ý tưởng với các nhà đầu tư rồi.',
      nextDayTeaser: { vi: 'Ngày 3: Nuối tiếc & Thay thế với "If only" và "But for"!', en: 'Day 3: Regrets & alternatives with "If only" and "But for"!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe hội thoại và chọn đáp án đúng.', en: 'Listen to the conversation and choose the correct answer.' },
        items: [
          {
            id: 'w267d2-q1',
            question: { vi: 'Vì sao người B không tiếp cận các nhà đầu tư tối qua?', en: 'Why didn’t Speaker B approach the investors last night?' },
            options: ['The product wasn’t ready', 'Speaker B is not outgoing enough', 'The investors left early'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói: "if I were more outgoing, I would have walked right up to them."', en: 'Speaker B says they would have approached them if they were more outgoing.' },
          },
          {
            id: 'w267d2-q2',
            question: { vi: 'Theo người A, nếu người B gửi hồ sơ sớm hơn thì giờ sao?', en: 'According to Speaker A, what would be happening now if Speaker B had sent the deck earlier?' },
            options: ['They would be preparing for a second meeting', 'They would have rejected the idea', 'They would be rewriting the deck'],
            correctIndex: 0,
            explanation: { vi: 'Người A dùng loại 3–2: "you’d probably be preparing for a second meeting now."', en: 'Speaker A says they would probably be preparing for a second meeting now.' },
          },
          {
            id: 'w267d2-q3',
            question: { vi: 'Người B quyết định làm gì chiều nay?', en: 'What does Speaker B decide to do this afternoon?' },
            options: ['Wait another month', 'Email the investors before overthinking', 'Ask Speaker A to pitch instead'],
            correctIndex: 1,
            explanation: { vi: 'Người B sẽ gửi email ngay chiều nay trước khi tự thuyết phục mình bỏ cuộc.', en: 'Speaker B will email them this afternoon before talking themselves out of it.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'but-for-and-if-it-werent-for',
      title: { vi: 'Cấu trúc nâng cao: But for & If it hadn’t been for', en: 'Advanced Alternatives: But for & Without' },
      subtitle: { vi: 'But for your advice, I wouldn’t be here today', en: 'Express gratitude or blame concisely at B2' },
      goal: {
        vi: 'Dùng "But for + danh từ" và "If it hadn’t been for..." để diễn đạt sự biết ơn hoặc nguyên nhân mang tính bước ngoặt.',
        en: 'Use "But for" and "If it hadn’t been for" to express crucial past or present influences.',
      },
      intro: {
        vi: 'Trong bài nói và viết B2, việc lặp đi lặp lại "If there hadn’t been..." dễ bị dài dòng. Cụm "But for + danh từ" là cách rút gọn cực kỳ thanh lịch để nói "Nếu không có...".',
        en: '"But for + noun phrase" is a concise, high-scoring B2 alternative to "If it hadn’t been for..." or "If it weren’t for...".',
      },
      vocab: [
        { en: 'but for', ipa: '/bʌt fɔːr/', vi: 'nếu không có (ai/điều gì)', example: 'But for your timely warning, we would be dealing with a huge loss now.', exampleVi: 'Nếu không có lời cảnh báo kịp thời của bạn, giờ chúng tôi đã phải gánh khoản lỗ lớn.' },
        { en: 'mentor', ipa: '/ˈmen.tɔːr/', vi: 'người cố vấn, dẫn dắt', example: 'If it hadn’t been for my mentor, I wouldn’t have applied for the scholarship.', exampleVi: 'Nếu không nhờ người cố vấn của tôi, tôi đã chẳng nộp đơn xin học bổng.' },
        { en: 'lifesaver', ipa: '/ˈlaɪfˌseɪ.vɚ/', vi: 'vị cứu tinh, giải pháp cứu nguy', example: 'That backup hard drive was a complete lifesaver.', exampleVi: 'Chiếc ổ cứng sao lưu đó thực sự là cứu tinh.' },
        { en: 'fall apart', ipa: '/fɔːl əˈpɑːrt/', vi: 'tan vỡ, sụp đổ', example: 'Without clear communication, the whole deal could have fallen apart.', exampleVi: 'Nếu thiếu trao đổi rõ ràng, cả thương vụ có thể đã đổ bể.' },
      ],
      patterns: [
        {
          en: 'But for [your patience], [I wouldn’t be] [confident speaking English] today.',
          vi: 'Nếu không có [sự kiên nhẫn của bạn], hôm nay [tôi đã không] [tự tin nói tiếng Anh] thế này.',
        },
        {
          en: 'If it hadn’t been for [the heavy traffic], [we would be sitting] [at the café] now.',
          vi: 'Nếu không phải vì [kẹt xe], giờ [chúng ta đã đang ngồi] [ở quán cà phê] rồi.',
        },
      ],
      pronunciation: [
        {
          sound: 'but for /bʌt fɔːr/',
          ipa: '/bʌt fɔːr/',
          tip: { vi: 'Nhấn nhẹ vào "for" khi theo sau là danh từ trọng tâm: but FOR your help.', en: 'Keep "but" short and let the noun carry the main stress.' },
          example: 'but for · mentor · lifesaver',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Congratulations on winning the design award! You must be thrilled.' },
        { speaker: 'B', text: 'Thank you! Honestly, but for my mentor’s feedback last winter, I wouldn’t be standing here today.' },
        { speaker: 'A', text: 'Really? Did she push you to submit the project?' },
        { speaker: 'B', text: 'Yes. If it hadn’t been for her encouragement, I would have shelved the whole concept.' },
        { speaker: 'A', text: 'And if you hadn’t entered, the judges would have missed the best prototype of the year.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời câu hỏi quiz.', en: 'Listen to the dialogue and answer the quiz.' },
        { vi: 'Đặt 1 câu tri ân dùng "But for..." nói về một người đã giúp bạn.', en: 'Create one gratitude sentence with "But for...".' },
      ],
      voicePromptEn: 'But for my mentor’s encouragement last year, I wouldn’t be leading this project today.',
      voicePromptVi: 'Nếu không có sự động viên của người cố vấn năm ngoái, hôm nay tôi đã không dẫn dắt dự án này.',
      nextDayTeaser: { vi: 'Ngày 4: Tranh luận về lịch sử & chính sách với điều kiện hỗn hợp!', en: 'Day 4: Debating history and policy with mixed conditionals!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án chính xác theo nội dung hội thoại.', en: 'Choose the accurate answer based on the dialogue.' },
        items: [
          {
            id: 'w267d3-q1',
            question: { vi: 'Người B cho rằng thành công hôm nay nhờ vào ai?', en: 'Who does Speaker B credit for today’s award?' },
            options: ['A childhood friend', 'Their mentor', 'One of the judges'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói: "but for my mentor’s feedback last winter, I wouldn’t be standing here today."', en: 'Speaker B credits their mentor’s feedback from last winter.' },
          },
          {
            id: 'w267d3-q2',
            question: { vi: 'Nếu không được động viên, người B đã làm gì?', en: 'What would Speaker B have done without encouragement?' },
            options: ['Shelved the concept', 'Changed careers', 'Sold the prototype'],
            correctIndex: 0,
            explanation: { vi: 'Người B nói: "I would have shelved the whole concept" (gác lại toàn bộ ý tưởng).', en: 'Speaker B would have shelved the whole concept.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'mixed-conditionals-in-debates',
      title: { vi: 'Lập luận & Phản biện bằng điều kiện hỗn hợp', en: 'Debating Consequences with Mixed Conditionals' },
      subtitle: { vi: 'If cities had invested in transit, traffic wouldn’t be this severe', en: 'Analyze social and workplace decisions persuasively' },
      goal: {
        vi: 'Vận dụng câu điều kiện hỗn hợp để phân tích nguyên nhân – hệ quả trong thảo luận xã hội hoặc công việc.',
        en: 'Use mixed conditionals to analyze cause and effect in workplace or social discussions.',
      },
      intro: {
        vi: 'Khi bàn về quy hoạch đô thị, giáo dục hay chiến lược công ty, câu điều kiện hỗn hợp giúp bạn chỉ rõ sai lầm quá khứ đang gây ra vấn đề hiện tại như thế nào.',
        en: 'In discussions about policy, education, or strategy, mixed conditionals sharply link past decisions to present problems.',
      },
      vocab: [
        { en: 'short-sighted', ipa: '/ˌʃɔːrtˈsaɪ.t̬ɪd/', vi: 'thiển cận, thiếu tầm nhìn dài hạn', example: 'If the board hadn’t been so short-sighted, the company would be thriving now.', exampleVi: 'Nếu ban lãnh đạo không thiển cận như vậy thì giờ công ty đã phát triển mạnh rồi.' },
        { en: 'infrastructure', ipa: '/ˈɪn.frəˌstrʌk.tʃɚ/', vi: 'cơ sở hạ tầng', example: 'If the city had upgraded its infrastructure earlier, commuters wouldn’t be losing hours daily.', exampleVi: 'Nếu thành phố nâng cấp hạ tầng sớm hơn, người đi làm đã không mất hàng giờ mỗi ngày.' },
        { en: 'foreseeable', ipa: '/fɔːrˈsiː.ə.bəl/', vi: 'có thể lường trước được', example: 'This bottleneck was completely foreseeable.', exampleVi: 'Điểm nghẽn này hoàn toàn có thể lường trước được.' },
        { en: 'rectify', ipa: '/ˈrek.tə.faɪ/', vi: 'chấn chỉnh, khắc phục', example: 'We need to rectify the issue before it escalates further.', exampleVi: 'Chúng ta cần khắc phục vấn đề trước khi nó leo thang thêm.' },
      ],
      patterns: [
        {
          en: 'Had [planners prioritized] [public transit], [air quality wouldn’t be] [deteriorating] now.',
          vi: 'Nếu [nhà quy hoạch ưu tiên] [giao thông công cộng], [chất lượng không khí đã không] [xuống cấp] như bây giờ.',
        },
        {
          en: 'If [we took] [preventive action] seriously, [this crisis wouldn’t have occurred] last month.',
          vi: 'Nếu [chúng ta coi trọng] [biện pháp phòng ngừa], [cuộc khủng hoảng này đã không xảy ra] tháng trước.',
        },
      ],
      pronunciation: [
        {
          sound: 'infrastructure /ˈɪn.frəˌstrʌk.tʃɚ/',
          ipa: '/ˈɪn.frəˌstrʌk.tʃɚ/',
          tip: { vi: 'Nhấn chính ở âm đầu IN, nhấn phụ ở STRUC: IN-frờ-străk-chờ.', en: 'Primary stress on IN, secondary stress on STRUC.' },
          example: 'infrastructure · short-sighted · rectify',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Why is the downtown commute getting worse every single quarter?' },
        { speaker: 'B', text: 'Honestly, if the city had expanded the metro network ten years ago, we wouldn’t be facing this gridlock today.' },
        { speaker: 'A', text: 'True, though the rapid population growth was partly foreseeable.' },
        { speaker: 'B', text: 'Exactly. Had officials invested in infrastructure earlier, businesses wouldn’t be losing productivity now.' },
        { speaker: 'A', text: 'Let’s hope the new rail line rectifies at least half the problem.' },
      ],
      missionSteps: [
        { vi: 'Nghe đoạn tranh luận và trả lời 2 câu hỏi.', en: 'Listen to the debate and answer 2 quiz questions.' },
        { vi: 'Tập nói lại câu đảo ngữ "Had officials invested..." thật trôi chảy.', en: 'Practice saying the inverted "Had officials invested..." smoothly.' },
      ],
      voicePromptEn: 'Had the city invested in infrastructure earlier, commuters wouldn’t be stuck in gridlock today.',
      voicePromptVi: 'Nếu thành phố đầu tư hạ tầng sớm hơn, người đi làm hôm nay đã không bị kẹt cứng trên đường.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói 2 phút tổng hợp về bước ngoặt cuộc đời!', en: 'Day 5: 2-minute monologue on a life turning point!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and select the correct answer.' },
        items: [
          {
            id: 'w267d4-q1',
            question: { vi: 'Theo người B, điều gì sẽ xảy ra hôm nay nếu tàu điện được mở rộng 10 năm trước?', en: 'According to Speaker B, what would be different today if the metro had expanded ten years ago?' },
            options: ['There wouldn’t be severe gridlock today', 'Fuel prices would be higher', 'Fewer people would live downtown'],
            correctIndex: 0,
            explanation: { vi: 'Người B nói: "we wouldn’t be facing this gridlock today."', en: 'Speaker B says they wouldn’t be facing this gridlock today.' },
          },
          {
            id: 'w267d4-q2',
            question: { vi: 'Hệ quả hiện tại đối với doanh nghiệp là gì?', en: 'What present consequence for businesses is mentioned?' },
            options: ['Higher office rent', 'Losing productivity', 'Shortage of drivers'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói: "businesses wouldn’t be losing productivity now."', en: 'Speaker B mentions businesses losing productivity now.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'week267-monologue-turning-point',
      title: { vi: 'Tổng hợp: Bài nói 2 phút về Bước ngoặt & Hệ quả', en: 'Review: 2-Minute Turning Point Monologue' },
      subtitle: { vi: 'Kết hợp loại 3–2, loại 2–3, But for và đảo ngữ Had', en: 'Weave all Week 267 mixed conditionals into one fluent story' },
      goal: {
        vi: 'Trình bày bài nói 90–120 giây mạch lạc về một bước ngoặt, kết hợp linh hoạt các dạng điều kiện hỗn hợp.',
        en: 'Deliver a cohesive 90–120 second talk on a turning point using varied mixed conditionals.',
      },
      intro: {
        vi: 'Ngày 5 giúp bạn chuyển từ câu rời sang tư duy diễn đạt dài hơi: kể lại một lựa chọn quan trọng, cảm ơn điều đã giữ mình đi đúng hướng, và nhìn nhận bài học.',
        en: 'Today you synthesize Week 267 into a natural B2 narrative: context, turning point, gratitude, and reflection.',
      },
      vocab: [
        { en: 'crossroads', ipa: '/ˈkrɔːs.roʊdz/', vi: 'ngã rẽ cuộc đời, thời điểm quyết định', example: 'At twenty-five, I found myself at a career crossroads.', exampleVi: 'Năm 25 tuổi, tôi đứng trước một ngã rẽ sự nghiệp.' },
        { en: 'pay off', ipa: '/peɪ ɔːf/', vi: 'đem lại quả ngọt, xứng đáng', example: 'Taking that risk really paid off in the end.', exampleVi: 'Việc chấp nhận rủi ro đó cuối cùng đã đem lại quả ngọt.' },
      ],
      patterns: [
        {
          en: 'Looking back, [if I hadn’t taken] [that leap], [I wouldn’t be] [where I am] today.',
          vi: 'Nhìn lại thì [nếu tôi không thực hiện] [bước nhảy vọt đó], hôm nay [tôi đã chẳng ở] [vị trí hiện tại].',
        },
      ],
      pronunciation: [
        {
          sound: 'crossroads /ˈkrɔːs.roʊdz/',
          ipa: '/ˈkrɔːs.roʊdz/',
          tip: { vi: 'Giữ nguyên âm đôi /oʊ/ ở âm tiết hai và bật nhẹ âm cuối /dz/.', en: 'Keep the /oʊ/ clear in "roads" and finish with /dz/.' },
          example: 'crossroads · in hindsight · pay off',
        },
      ],
      audioLines: [
        'Five years ago, I stood at a major career crossroads after graduating.',
        'If I were a naturally fearless person, I would have launched my own business immediately.',
        'Instead, I joined a small startup, which turned out to be a huge turning point.',
        'But for that experience, I wouldn’t have the confidence to manage clients today.',
        'Had I played it safe and stayed in my hometown, I wouldn’t be working on international projects now.',
        'In hindsight, taking that calculated risk truly paid off.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần để cảm nhận nhịp chuyển giữa quá khứ và hiện tại.', en: 'Listen to the model twice, noting the smooth timeline shifts.' },
        { vi: 'Tự nói 90 giây về một ngã rẽ hoặc quyết định quan trọng của bản thân.', en: 'Speak for 90 seconds about your own crossroads or key decision.' },
      ],
      voicePromptEn: 'But for that turning point five years ago, I wouldn’t be working on international projects today.',
      voicePromptVi: 'Nếu không có bước ngoặt cách đây năm năm, hôm nay tôi đã không làm việc trong các dự án quốc tế.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill phản xạ điều kiện hỗn hợp trong 5 giây!', en: 'Day 6: 5-second Mixed Conditional Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'week267-speed-drill',
      title: { vi: 'Phản xạ nhanh: Câu điều kiện hỗn hợp', en: 'Speed Drill: Mixed Conditionals' },
      subtitle: { vi: 'Chuyển đổi nhanh giữa quá khứ ↔ hiện tại', en: 'Switch effortlessly between past causes and present traits' },
      goal: {
        vi: 'Phản xạ trong 5 giây với cả câu điều kiện hỗn hợp 3–2, 2–3 và But for.',
        en: 'Respond within 5 seconds using 3–2, 2–3, and "But for" structures accurately.',
      },
      intro: {
        vi: 'Đừng nghĩ quá lâu về công thức—hãy bám vào nghĩa thời gian: quá khứ giả định dùng "had + V3", hiện tại giả định dùng "would + V" hoặc "were".',
        en: 'Anchor on time meaning rather than formulas: unreal past = had + V3; unreal present = would + V / were.',
      },
      vocab: [
        { en: 'second-guess', ipa: '/ˌsek.əndˈɡes/', vi: 'nghi ngờ lại quyết định của mình', example: 'Don’t second-guess yourself once you’ve committed.', exampleVi: 'Đừng tự nghi ngờ quyết định của mình một khi đã dấn thân.' },
      ],
      patterns: [
        {
          en: 'If [past/present condition], [present/past result].',
          vi: 'Nếu [điều kiện quá khứ/hiện tại], thì [kết quả hiện tại/quá khứ].',
        },
      ],
      pronunciation: [
        {
          sound: 'would’ve · wouldn’t be',
          ipa: '/ˈwʊd.əv · ˈwʊd.ənt biː/',
          tip: { vi: 'Phân biệt rõ "would’ve + V3" (quá khứ) và "would + V" (hiện tại).', en: 'Keep "would’ve + V3" distinct from "would + base verb".' },
          example: 'would’ve spoken · wouldn’t be stuck',
        },
      ],
      audioLines: [
        'If I had slept earlier last night, I wouldn’t be yawning right now!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành cả 5 câu Speed Drill đúng mốc thời gian.', en: 'Complete all 5 Speed Drill prompts with accurate time frames.' },
      ],
      voicePromptEn: 'If I hadn’t stayed up late last night, I wouldn’t be drinking my third coffee now.',
      voicePromptVi: 'Nếu tối qua tôi không thức khuya, giờ tôi đã không phải uống ly cà phê thứ ba.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai họp tổng kết dự án & rút kinh nghiệm!', en: 'Day 7: Role-play a project post-mortem meeting!' },
      speedDrill: [
        {
          id: 'w267-sd1',
          questionEn: 'How would your life be different today if you had chosen a different major?',
          questionVi: 'Cuộc sống hôm nay của bạn sẽ khác thế nào nếu trước đây bạn chọn ngành khác?',
          responseSeconds: 5,
          modelAnswerEn: 'If I had studied architecture, I would be designing buildings instead of spreadsheets now.',
          hintVi: 'Dùng If + had V3, ... would be V-ing now.',
        },
        {
          id: 'w267-sd2',
          questionEn: 'What happened last year because of a personality trait you still have?',
          questionVi: 'Có chuyện gì năm ngoái xảy ra vì một nét tính cách bạn vẫn có đến nay không?',
          responseSeconds: 5,
          modelAnswerEn: 'If I weren’t so shy, I would have volunteered to host the annual event.',
          hintVi: 'Dùng If I weren’t..., I would have V3.',
        },
        {
          id: 'w267-sd3',
          questionEn: 'Who made a lasting difference in where you are today?',
          questionVi: 'Ai đã tạo ra khác biệt lâu dài cho vị trí hôm nay của bạn?',
          responseSeconds: 5,
          modelAnswerEn: 'But for my English teacher’s patience, I wouldn’t be speaking so confidently today.',
          hintVi: 'Dùng "But for...".',
        },
        {
          id: 'w267-sd4',
          questionEn: 'Say this formally using inversion: If we had backed up the files, we wouldn’t be panicking now.',
          questionVi: 'Nói trang trọng hơn bằng đảo ngữ: Nếu chúng ta sao lưu tệp, giờ đã không hoảng loạn.',
          responseSeconds: 5,
          modelAnswerEn: 'Had we backed up the files, we wouldn’t be panicking right now.',
          hintVi: 'Bắt đầu bằng "Had we...".',
        },
        {
          id: 'w267-sd5',
          questionEn: 'Why did the team miss last week’s client deadline?',
          questionVi: 'Vì sao nhóm trễ hạn với khách hàng tuần trước?',
          responseSeconds: 5,
          modelAnswerEn: 'If our workflow were more streamlined, we wouldn’t have missed that deadline.',
          hintVi: 'Dùng tính chất hiện tại (were) → kết quả quá khứ (wouldn’t have V3).',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week267-roleplay',
      title: { vi: 'Nhập vai: Họp rút kinh nghiệm sau dự án', en: 'Role-Play: Project Post-Mortem Review' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng Giám đốc sản phẩm Maya', en: '8-turn retrospective with Product Lead Maya' },
      goal: {
        vi: 'Phân tích nguyên nhân sự cố quá khứ và hệ quả hiện tại một cách khách quan, xây dựng bằng câu điều kiện hỗn hợp.',
        en: 'Analyze past project decisions and present impacts constructively using mixed conditionals.',
      },
      intro: {
        vi: 'Dự án vừa ra mắt gặp một số trục trặc nhỏ. Bạn và Maya ngồi lại đánh giá xem quyết định nào ở giai đoạn đầu đang ảnh hưởng tới hiện tại và cần rút kinh nghiệm gì.',
        en: 'After a bumpy launch, you and Maya review which early choices affect the product today and what to improve.',
      },
      vocab: [
        { en: 'post-mortem', ipa: '/ˌpoʊstˈmɔːr.təm/', vi: 'buổi họp rút kinh nghiệm sau dự án', example: 'Let’s keep the post-mortem focused on systems, not blame.', exampleVi: 'Hãy giữ buổi họp rút kinh nghiệm tập trung vào hệ thống chứ không đổ lỗi.' },
      ],
      patterns: [
        {
          en: 'Had we [tested earlier], we wouldn’t be [patching bugs] right now.',
          vi: 'Giá mà chúng ta [kiểm thử sớm hơn], giờ đã không phải [vá lỗi] thế này.',
        },
      ],
      pronunciation: [
        {
          sound: 'post-mortem · foreseeable · rectify',
          ipa: '/ˌpoʊstˈmɔːr.təm · fɔːrˈsiː.ə.bəl · ˈrek.tə.faɪ/',
          tip: { vi: 'Giữ giọng điềm tĩnh, chuyên nghiệp khi phân tích lỗi.', en: 'Maintain a calm, constructive tone while analyzing issues.' },
          example: 'post-mortem · foreseeable · rectify',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Thanks for joining the post-mortem. Looking at user tickets today, what stands out to you?' },
        { speaker: 'B', text: 'In hindsight, had we run a beta test in August, we wouldn’t be fielding so many login complaints now.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Maya và tự chấm điểm theo 3 tiêu chí.', en: 'Complete the 8-turn role-play with Maya and self-rate.' },
      ],
      voicePromptEn: 'Had we tested the checkout flow earlier, we wouldn’t be dealing with these support tickets today.',
      voicePromptVi: 'Nếu chúng ta kiểm thử quy trình thanh toán sớm hơn, hôm nay đã không phải xử lý đống phiếu hỗ trợ này.',
      nextDayTeaser: { vi: 'Tuần 268: Suy đoán quá khứ với must have, might have, can’t have!', en: 'Week 268: Modals of Deduction in the Past!' },
      rolePlay: {
        scenario: { vi: 'Họp rút kinh nghiệm sau khi ra mắt sản phẩm cùng Giám đốc sản phẩm Maya.', en: 'Post-launch retrospective meeting with Product Lead Maya.' },
        partnerName: 'Maya',
        learnerRole: 'Trưởng nhóm vận hành (Operations Lead)',
        lines: [
          { speaker: 'partner', en: 'Thanks for making time for this post-mortem. Our support queue is still packed today—where do you think things slipped?', vi: 'Cảm ơn bạn đã tham gia buổi họp rút kinh nghiệm. Hàng chờ hỗ trợ hôm nay vẫn kín đặc—bạn nghĩ khâu nào đã bị hụt?' },
          { speaker: 'learner', en: 'In hindsight, if we had run a two-week beta test last month, we wouldn’t be dealing with so many bugs right now.', vi: 'Ngẫm lại thì nếu tháng trước chúng ta chạy thử nghiệm beta hai tuần, giờ đã không phải xử lý nhiều lỗi thế này.', hint: { vi: 'Dùng điều kiện hỗn hợp 3–2 với "in hindsight".', en: 'Use a 3–2 mixed conditional with "in hindsight".' } },
          { speaker: 'partner', en: 'Fair point. Why didn’t we catch the server bottleneck during the final week?', vi: 'Chuẩn đấy. Vì sao tuần cuối chúng ta lại không phát hiện ra điểm nghẽn máy chủ?' },
          { speaker: 'learner', en: 'Honestly, if our monitoring tools were more automated, we would have spotted that spike immediately.', vi: 'Thật lòng là nếu công cụ giám sát của mình tự động hóa tốt hơn, chúng ta đã phát hiện đợt tăng đột biến đó ngay lập tức rồi.', hint: { vi: 'Dùng loại 2–3: tính chất hiện tại → kết quả quá khứ.', en: 'Use 2–3 mixed conditional: present trait/state → past outcome.' } },
          { speaker: 'partner', en: 'That makes sense. At least the payment gateway stayed stable the whole time.', vi: 'Hợp lý. Ít nhất cổng thanh toán vẫn ổn định suốt thời gian qua.' },
          { speaker: 'learner', en: 'Yes! But for Elena’s audit in July, we would be facing a much bigger crisis today.', vi: 'Đúng vậy! Nếu không có đợt rà soát của Elena hồi tháng Bảy, hôm nay chúng ta đã đối mặt với khủng hoảng lớn hơn nhiều.', hint: { vi: 'Dùng "But for..." để ghi nhận đóng góp.', en: 'Use "But for..." to credit Elena’s audit.' } },
          { speaker: 'partner', en: 'So what’s our immediate priority to rectify this before Monday?', vi: 'Vậy ưu tiên trước mắt để khắc phục trước thứ Hai là gì?' },
          { speaker: 'learner', en: 'We’re automating alerts today, because had we set them up earlier, none of us would be working this weekend.', vi: 'Hôm nay nhóm sẽ tự động hóa cảnh báo, vì nếu cài đặt sớm hơn thì cuối tuần này không ai phải làm thêm giờ cả.', hint: { vi: 'Dùng đảo ngữ "had we..." kết nối quá khứ với hiện tại.', en: 'Use inverted "had we..." linking past to present.' } },
        ],
      },
      rubricCriteria: [
        { id: 'w267-c1', label: { vi: 'Dùng chính xác điều kiện hỗn hợp 3–2 & 2–3', en: 'Accurate 3–2 & 2–3 mixed conditionals' }, description: { vi: 'Phân biệt đúng "had + V3 → would + V" và "were → would have + V3".', en: 'Correctly paired past and present time frames.' }, maxPoints: 5 },
        { id: 'w267-c2', label: { vi: 'Vận dụng But for & đảo ngữ Had', en: 'Used "But for" & "Had" inversion' }, description: { vi: 'Đưa được cấu trúc rút gọn và đảo ngữ B2 vào ngữ cảnh tự nhiên.', en: 'Integrated "But for" and inverted "Had" smoothly.' }, maxPoints: 5 },
        { id: 'w267-c3', label: { vi: 'Giọng điệu khách quan, phát âm rõ ràng', en: 'Constructive tone & clear pronunciation' }, description: { vi: 'Rút gọn "would’ve / wouldn’t be" tự nhiên, nhấn đúng trọng âm.', en: 'Natural contractions and accurate word stress.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_268 = buildWeekLessons({
  weekNumber: 268,
  level: 'Level B1→B2',
  weekTitleVi: 'Suy đoán quá khứ: must have, might have, can’t have',
  weekTitleEn: 'Modals of Deduction in the Past',
  days: [
    {
      dayNumber: 1,
      slug: 'certainty-in-the-past-must-cant',
      title: { vi: 'Suy đoán chắc chắn: must have & can’t have', en: 'Strong Deduction: must have & can’t have' },
      subtitle: { vi: 'Dựa vào bằng chứng hiện tại để kết luận chuyện đã qua', en: 'Draw logical conclusions about past events from evidence' },
      goal: {
        vi: 'Dùng "must have + V3" (chắc hẳn đã) và "can’t/couldn’t have + V3" (chắc chắn không thể đã) dựa trên dấu hiệu thực tế.',
        en: 'Use "must have + V3" and "can’t/couldn’t have + V3" for near-certain past deductions.',
      },
      intro: {
        vi: 'Khi thấy mặt đường ướt sũng lúc sáng sớm, bạn không nói "It rained" một cách đơn thuần mà suy luận: "It must have rained overnight." Ngược lại, để bác bỏ điều vô lý, ta dùng "can’t have + V3" (không dùng "mustn’t have").',
        en: 'When evidence points strongly to a past explanation, B2 speakers use "must have + V3" for certainty and "can’t/couldn’t have + V3" for impossibility.',
      },
      vocab: [
        { en: 'deduce', ipa: '/dɪˈduːs/', vi: 'suy luận ra từ bằng chứng', example: 'From the muddy footprints, we deduced someone must have entered through the garden.', exampleVi: 'Từ dấu chân bùn, chúng tôi suy luận rằng chắc hẳn có ai đó đã vào qua lối vườn.' },
        { en: 'overlook', ipa: '/ˌoʊ.vɚˈlʊk/', vi: 'bỏ sót, sơ ý không thấy', example: 'He’s usually meticulous, so he can’t have overlooked such an obvious error.', exampleVi: 'Anh ấy vốn rất tỉ mỉ, nên chắc chắn không thể nào bỏ sót lỗi rõ rành rành như vậy.' },
        { en: 'alibi', ipa: '/ˈæl.ə.baɪ/', vi: 'chứng cứ ngoại phạm', example: 'She has flight receipts, so she couldn’t have been in town.', exampleVi: 'Cô ấy có hóa đơn chuyến bay nên không thể nào có mặt ở thành phố lúc đó.' },
        { en: 'plausible', ipa: '/ˈplɔː.zə.bəl/', vi: 'hợp lý, đáng tin', example: 'That’s the only plausible explanation for the missing keys.', exampleVi: 'Đó là lời giải thích hợp lý duy nhất cho việc mất chìa khóa.' },
      ],
      patterns: [
        {
          en: 'The lights are off and the door is locked—they [must have gone] [home early].',
          vi: 'Đèn tắt và cửa khóa rồi—chắc hẳn họ [đã về nhà sớm].',
        },
        {
          en: 'He [can’t have written] [that email]; [it doesn’t sound like him] at all.',
          vi: 'Anh ấy [chắc chắn không thể đã viết] [email đó]; [chẳng giống văn phong của anh ấy] chút nào.',
          note: { vi: 'Lưu ý: Phủ định của suy đoán chắc chắn là "can’t have / couldn’t have", tuyệt đối KHÔNG dùng "mustn’t have".', en: 'Never use "mustn’t have" for deduction—always use "can’t have" or "couldn’t have".' },
        },
      ],
      pronunciation: [
        {
          sound: 'must have /ˈmʌs.təv/ · can’t have /ˈkæn.təv/',
          ipa: '/ˈmʌs.təv · ˈkæn.təv/',
          tip: { vi: 'Nối âm /t/ sang /əv/: "mắt-stờv", "kén-tờv". Không đọc tách "have" thành /hæv/ trừ khi nhấn mạnh.', en: 'Link /t/ into reduced /əv/: "mus-tuv", "can-tuv".' },
          example: 'must have left · can’t have forgotten',
        },
      ],
      audioLines: [
        'When I arrived at the office, the coffee pot was still warm, so someone must have left just minutes before.',
        'Yet the main server was completely offline, which meant the backup generator can’t have kicked in.',
        'At first we thought Ben forgot to save the report, but he’s too careful—he couldn’t have overlooked it.',
        'Looking at the timestamp, we deduced a power surge must have triggered the shutdown.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu suy luận và chú ý cách nối "must’ve / can’t’ve".', en: 'Listen to the 4 deductions, noting linked "must’ve / can’t’ve".' },
        { vi: 'Thu âm 2 câu suy đoán một tình huống đời thường dùng "must have" và "can’t have".', en: 'Record 2 deductions using "must have" and "can’t have".' },
      ],
      voicePromptEn: 'The street is soaking wet, so it must have poured overnight, though it can’t have hailed.',
      voicePromptVi: 'Đường ướt sũng thế này chắc hẳn đêm qua mưa to lắm, nhưng chắc chắn không thể có mưa đá được.',
      nextDayTeaser: { vi: 'Ngày 2: Suy đoán chưa chắc chắn với may/might/could have!', en: 'Day 2: Uncertain past possibilities with may/might/could have!' },
    },
    {
      dayNumber: 2,
      slug: 'possibility-in-the-past-might-could',
      title: { vi: 'Suy đoán khả năng: may, might, could have', en: 'Uncertain Past: may, might & could have' },
      subtitle: { vi: 'Có lẽ đã / Có thể đã xảy ra nhưng chưa có bằng chứng chắc chắn', en: 'Speculate cautiously when evidence is incomplete' },
      goal: {
        vi: 'Phân biệt mức độ chắc chắn khi dùng "may/might/could have + V3" và "might not have + V3".',
        en: 'Speculate about past possibilities using "may/might/could have" and "might not have".',
      },
      intro: {
        vi: 'Khi bạn chưa đủ bằng chứng để khẳng định 95%, hãy hạ tông xuống mức 40–60% bằng "may have", "might have" hoặc "could have". Lưu ý: "might not have" nghĩa là có lẽ đã không, khác hoàn toàn với "couldn’t have" (chắc chắn không thể)!',
        en: 'Use "may/might/could have" when something is possible but unproven. Note the crucial contrast: "might not have" = maybe not, whereas "couldn’t have" = impossible.',
      },
      vocab: [
        { en: 'speculate', ipa: '/ˈspek.jə.leɪt/', vi: 'suy đoán, phỏng đoán', example: 'Without the logs, we can only speculate about what might have gone wrong.', exampleVi: 'Không có nhật ký hệ thống, ta chỉ có thể phỏng đoán điều gì có lẽ đã trục trặc.' },
        { en: 'misinterpret', ipa: '/ˌmɪs.ɪnˈtɝː.prɪt/', vi: 'hiểu sai ý', example: 'He might have misinterpreted your brief message as frustration.', exampleVi: 'Anh ấy có lẽ đã hiểu nhầm tin nhắn ngắn của bạn là sự bực bội.' },
        { en: 'slip one’s mind', ipa: '/slɪp wʌnz maɪnd/', vi: 'quên bẵng đi', example: 'The meeting could have slipped her mind completely.', exampleVi: 'Cuộc họp có thể đã tuột khỏi trí nhớ của cô ấy mất rồi.' },
        { en: 'rule out', ipa: '/ruːl aʊt/', vi: 'loại trừ khả năng', example: 'We can’t rule out that the courier may have delivered it next door.', exampleVi: 'Ta chưa thể loại trừ khả năng người giao hàng đã giao nhầm sang nhà bên.' },
      ],
      patterns: [
        {
          en: 'She [might not have seen] [your message] yet, so let’s not jump to conclusions.',
          vi: 'Có lẽ cô ấy [vẫn chưa thấy] [tin nhắn của bạn], nên đừng vội kết luận.',
        },
        {
          en: 'The parcel [could have been delayed] [by customs]—we shouldn’t rule that out.',
          vi: 'Kiện hàng [có thể đã bị chậm] [ở khâu hải quan]—ta không nên loại trừ khả năng đó.',
        },
      ],
      pronunciation: [
        {
          sound: 'might have /ˈmaɪ.t̬əv/ · might not have',
          ipa: '/ˈmaɪ.t̬əv · maɪt nɑːt əv/',
          tip: { vi: 'Nhấn nhẹ vào "not" khi nói "might NOT have" để người nghe phân biệt với khẳng định.', en: 'Give "not" a clear beat in "might NOT have" so the negative meaning stands out.' },
          example: 'might have slipped · might not have noticed',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Have you heard back from Liam about the venue contract? He usually replies within an hour.' },
        { speaker: 'B', text: 'Not yet. He might have gotten stuck in back-to-back workshops this morning.' },
        { speaker: 'A', text: 'Or could he have sent the reply to my old email address?' },
        { speaker: 'B', text: 'True, we shouldn’t rule that out. He also might not have noticed the attachment if he read it on his phone.' },
        { speaker: 'A', text: 'Good point. I’ll give him a quick call after lunch rather than speculating.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm bài quiz phân biệt mức độ chắc chắn.', en: 'Listen and complete the quiz on certainty levels.' },
        { vi: 'Nói to 1 câu dùng "might not have" để tránh kết luận vội.', en: 'Say 1 sentence with "might not have" to avoid jumping to conclusions.' },
      ],
      voicePromptEn: 'He might not have noticed the attachment on his phone, or the email could have landed in spam.',
      voicePromptVi: 'Có lẽ anh ấy chưa thấy tệp đính kèm trên điện thoại, hoặc email có thể đã rơi vào mục thư rác.',
      nextDayTeaser: { vi: 'Ngày 3: Suy đoán hành động đang diễn ra lúc đó (must have been + V-ing)!', en: 'Day 3: Continuous past deduction (must have been + V-ing)!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn phương án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w268d2-q1',
            question: { vi: 'Người B đoán Liam có thể đang làm gì sáng nay?', en: 'What does Speaker B speculate Liam might have been doing this morning?' },
            options: ['Taking a day off', 'Stuck in back-to-back workshops', 'Traveling abroad'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói: "He might have gotten stuck in back-to-back workshops."', en: 'Speaker B says he might have been stuck in back-to-back workshops.' },
          },
          {
            id: 'w268d2-q2',
            question: { vi: 'Khả năng nào khác được người B nêu ra?', en: 'What other possibility does Speaker B mention?' },
            options: ['Liam rejected the contract', 'Liam might not have noticed the attachment on his phone', 'Liam lost his laptop'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói anh ấy có lẽ chưa thấy tệp đính kèm khi xem trên điện thoại.', en: 'He might not have noticed the attachment on his phone.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'continuous-and-passive-past-deduction',
      title: { vi: 'Suy đoán tiếp diễn & bị động trong quá khứ', en: 'Continuous & Passive Past Deduction' },
      subtitle: { vi: 'must have been sleeping / could have been stolen', en: 'Deduce ongoing actions or passive events in the past' },
      goal: {
        vi: 'Dùng thành thạo "modal + have been + V-ing" (chắc lúc đó đang...) và "modal + have been + V3" (có lẽ đã bị...).',
        en: 'Use "modal + have been + V-ing" and "modal + have been + V3" accurately.',
      },
      intro: {
        vi: 'Đôi khi ta muốn suy đoán ai đó *đang làm gì* tại một thời điểm trong quá khứ (must have been driving) hoặc một sự việc *bị tác động* (might have been hacked).',
        en: 'Sometimes you deduce what someone was doing at a past moment (must have been driving) or what happened to an object (might have been hacked).',
      },
      vocab: [
        { en: 'tamper with', ipa: '/ˈtæm.pɚ wɪð/', vi: 'can thiệp trái phép, làm sai lệch', example: 'The seal is broken, so the package could have been tampered with.', exampleVi: 'Niêm phong bị rách, nên kiện hàng có thể đã bị mở trái phép.' },
        { en: 'sound asleep', ipa: '/ˌsaʊnd əˈsliːp/', vi: 'ngủ say như chết', example: 'She must have been sound asleep when we knocked.', exampleVi: 'Chắc hẳn lúc chúng tôi gõ cửa cô ấy đang ngủ say.' },
        { en: 'misplace', ipa: '/ˌmɪsˈpleɪs/', vi: 'để thất lạc, để quên chỗ nào đó', example: 'My badge might have been misplaced during the office move.', exampleVi: 'Thẻ nhân viên của tôi có lẽ đã bị thất lạc trong lúc chuyển văn phòng.' },
        { en: 'compromise', ipa: '/ˈkɑːm.prə.maɪz/', vi: 'làm lộ, gây tổn hại (bảo mật)', example: 'If strange logins appear, your password may have been compromised.', exampleVi: 'Nếu thấy đăng nhập lạ, mật khẩu của bạn có lẽ đã bị lộ.' },
      ],
      patterns: [
        {
          en: 'He didn’t pick up at 11 p.m.—he [must have been] [driving home].',
          vi: 'Lúc 11 giờ đêm anh ấy không nghe máy—chắc lúc đó anh ấy [đang lái xe về nhà].',
        },
        {
          en: 'The file vanished, so it [might have been] [deleted by accident].',
          vi: 'Tệp tin biến mất rồi, nên nó [có lẽ đã bị] [xóa nhầm].',
        },
      ],
      pronunciation: [
        {
          sound: 'have been /əv bɪn/',
          ipa: '/əv bɪn/',
          tip: { vi: 'Đọc lướt "have been" thành /əv bɪn/, trọng âm rơi vào động từ chính phía sau.', en: 'Keep "have been" light (/əv bɪn/) and stress the main participle.' },
          example: 'must have been sleeping · could have been tampered with',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Did you see that our shared folder is empty this morning?' },
        { speaker: 'B', text: 'Wait, seriously? It can’t have been deleted automatically—we turned off auto-archive.' },
        { speaker: 'A', text: 'Someone might have been reorganizing the drive late last night and dragged it by mistake.' },
        { speaker: 'B', text: 'Or the permissions may have been changed during the system update. Let’s check the activity log.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời câu hỏi quiz.', en: 'Listen to the dialogue and answer the quiz.' },
        { vi: 'Đặt 1 câu bị động suy đoán quá khứ với "might have been + V3".', en: 'Create 1 passive deduction sentence with "might have been + V3".' },
      ],
      voicePromptEn: 'The folder can’t have been deleted automatically; someone must have been reorganizing the drive.',
      voicePromptVi: 'Thư mục chắc chắn không thể tự xóa được; chắc hẳn ai đó đã đang sắp xếp lại ổ đĩa.',
      nextDayTeaser: { vi: 'Ngày 4: Giải mã bí ẩn đời sống & tin tức bằng suy đoán quá khứ!', en: 'Day 4: Solving mysteries & news stories with past deduction!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng theo hội thoại.', en: 'Choose the correct answer from the dialogue.' },
        items: [
          {
            id: 'w268d3-q1',
            question: { vi: 'Vì sao người B tin rằng thư mục không thể tự động bị xóa?', en: 'Why is Speaker B sure the folder wasn’t deleted automatically?' },
            options: ['They turned off auto-archive', 'The drive was locked', 'Only admins have access'],
            correctIndex: 0,
            explanation: { vi: 'Người B nói: "we turned off auto-archive."', en: 'Speaker B says they turned off auto-archive.' },
          },
          {
            id: 'w268d3-q2',
            question: { vi: 'Họ quyết định kiểm tra gì tiếp theo?', en: 'What do they decide to check next?' },
            options: ['The IT helpdesk', 'The activity log', 'Their email trash'],
            correctIndex: 1,
            explanation: { vi: 'Người B đề nghị: "Let’s check the activity log."', en: 'Speaker B suggests checking the activity log.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'evaluating-evidence-in-mystery',
      title: { vi: 'Cân nhắc bằng chứng & Phản bác giả thuyết', en: 'Weighing Evidence & Challenging Theories' },
      subtitle: { vi: 'That doesn’t add up—he couldn’t have...', en: 'Evaluate clues critically in B2 discussions' },
      goal: {
        vi: 'Kết hợp từ vựng phân tích bằng chứng với các động từ khiếm khuyết suy đoán để ủng hộ hoặc bác bỏ một giả thuyết.',
        en: 'Combine evidence vocabulary with past modals to support or refute a theory.',
      },
      intro: {
        vi: 'Trong tranh luận hoặc đọc tin tức, người nói B2 biết cách đặt các mảnh ghép cạnh nhau: khẳng định điều chắc chắn, loại trừ điều phi lý, và giữ thái độ thận trọng với phần còn lại.',
        en: 'Skilled B2 speakers weigh clues systematically: confirming strong evidence, ruling out impossibilities, and leaving room for doubt.',
      },
      vocab: [
        { en: 'add up', ipa: '/æd ʌp/', vi: 'hợp lý, khớp với nhau (chi tiết)', example: 'The timeline doesn’t add up—she couldn’t have arrived before noon.', exampleVi: 'Mốc thời gian không khớp—cô ấy không thể nào đến trước buổi trưa.' },
        { en: 'circumstantial', ipa: '/ˌsɝː.kəmˈstæn.ʃəl/', vi: 'gián tiếp, theo tình huống (bằng chứng)', example: 'So far, the evidence is purely circumstantial.', exampleVi: 'Đến giờ, bằng chứng mới chỉ mang tính gián tiếp.' },
        { en: 'jump to conclusions', ipa: '/dʒʌmp tə kənˈkluː.ʒənz/', vi: 'kết luận vội vàng', example: 'Let’s not jump to conclusions before hearing both sides.', exampleVi: 'Đừng vội kết luận trước khi nghe cả hai phía.' },
        { en: 'far-fetched', ipa: '/ˌfɑːrˈfetʃt/', vi: 'gượng gạo, khó tin', example: 'That theory sounds a bit far-fetched to me.', exampleVi: 'Giả thuyết đó nghe hơi gượng gạo với tôi.' },
      ],
      patterns: [
        {
          en: 'The details [don’t add up], so [they couldn’t have] [acted alone].',
          vi: 'Các chi tiết [không khớp nhau], nên [họ chắc chắn không thể đã] [hành động một mình].',
        },
        {
          en: 'While that sounds [far-fetched], [the storm may have] [triggered the outage].',
          vi: 'Dù nghe có vẻ [khó tin], [cơn bão có lẽ đã] [gây ra sự cố mất điện].',
        },
      ],
      pronunciation: [
        {
          sound: 'circumstantial /ˌsɝː.kəmˈstæn.ʃəl/',
          ipa: '/ˌsɝː.kəmˈstæn.ʃəl/',
          tip: { vi: 'Nhấn mạnh âm 3 STAN: sơ-kờm-STÉN-shồl.', en: 'Stress STAN: sur-kum-STAN-shul.' },
          example: 'circumstantial · far-fetched · add up',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Did you read the article about the museum painting disappearing overnight?' },
        { speaker: 'B', text: 'Yes, and the official timeline doesn’t add up. The alarms were disabled from inside, so an outsider couldn’t have pulled it off alone.' },
        { speaker: 'A', text: 'Some commentators claim a guard might have been bribed, though that sounds a bit far-fetched.' },
        { speaker: 'B', text: 'Let’s not jump to conclusions—the security system may have simply malfunctioned during the storm.' },
      ],
      missionSteps: [
        { vi: 'Nghe phân tích và hoàn thành 2 câu quiz.', en: 'Listen to the analysis and complete 2 quiz questions.' },
        { vi: 'Nói 1 câu phản bác giả thuyết dùng "doesn’t add up" và "couldn’t have".', en: 'Practice refuting a theory with "doesn’t add up" and "couldn’t have".' },
      ],
      voicePromptEn: 'The timeline doesn’t add up, so an outsider couldn’t have pulled it off without help.',
      voicePromptVi: 'Mốc thời gian không khớp, nên người ngoài chắc chắn không thể tự làm việc đó mà không có trợ giúp.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói 2 phút phân tích một sự cố bất ngờ!', en: 'Day 5: 2-minute monologue analyzing an unexpected incident!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng theo đoạn hội thoại.', en: 'Choose the correct answer based on the dialogue.' },
        items: [
          {
            id: 'w268d4-q1',
            question: { vi: 'Vì sao người B nghĩ kẻ ngoài không thể hành động một mình?', en: 'Why does Speaker B think an outsider couldn’t have acted alone?' },
            options: ['The painting was too heavy', 'The alarms were disabled from inside', 'There were cameras everywhere'],
            correctIndex: 1,
            explanation: { vi: 'Hệ thống báo động bị tắt từ bên trong.', en: 'The alarms were disabled from inside.' },
          },
          {
            id: 'w268d4-q2',
            question: { vi: 'Người B đề xuất lời giải thích nào khác để tránh kết luận vội?', en: 'What alternative explanation does Speaker B suggest?' },
            options: ['The security system may have malfunctioned during the storm', 'The painting was never there', 'A visitor hid in the building'],
            correctIndex: 0,
            explanation: { vi: 'Hệ thống an ninh có lẽ đã gặp trục trặc trong cơn bão.', en: 'The security system may have malfunctioned during the storm.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'week268-monologue-case-analysis',
      title: { vi: 'Tổng hợp: Phân tích sự cố trong 90–120 giây', en: 'Review: 2-Minute Incident Deduction Talk' },
      subtitle: { vi: 'Kết hợp must have, might have, can’t have & thể bị động', en: 'Present a balanced deduction from clues to conclusion' },
      goal: {
        vi: 'Trình bày mạch lạc một phân tích tình huống quá khứ với nhiều mức độ chắc chắn khác nhau.',
        en: 'Deliver a balanced analysis of a past incident using varied certainty modals.',
      },
      intro: {
        vi: 'Bài nói hôm nay mô phỏng cách bạn báo cáo một sự cố chưa rõ nguyên nhân với quản lý hoặc khách hàng: nêu bằng chứng → loại trừ khả năng vô lý → đưa ra giả thuyết hợp lý nhất.',
        en: 'Model how you brief a manager or friend on an unexplained incident: state clues, rule out impossibilities, and propose likely causes.',
      },
      vocab: [
        { en: 'narrow down', ipa: '/ˈnær.oʊ daʊn/', vi: 'thu hẹp phạm vi (nguyên nhân, lựa chọn)', example: 'We narrowed down the cause to two possibilities.', exampleVi: 'Chúng tôi đã thu hẹp nguyên nhân xuống còn hai khả năng.' },
        { en: 'piece together', ipa: '/piːs təˈɡeð.ɚ/', vi: 'ghép nối các mảnh thông tin', example: 'Investigators are still piecing together what happened.', exampleVi: 'Các điều tra viên vẫn đang ghép nối lại diễn biến sự việc.' },
      ],
      patterns: [
        {
          en: 'At first we thought [X], but it [couldn’t have been] that because [evidence]; instead, it [must have been] [Y].',
          vi: 'Ban đầu chúng tôi nghĩ là [X], nhưng [chắc chắn không thể] vì [bằng chứng]; thay vào đó, chắc hẳn là [Y].',
        },
      ],
      pronunciation: [
        {
          sound: 'piece together · narrow down',
          ipa: '/piːs təˈɡeð.ɚ · ˈnær.oʊ daʊn/',
          tip: { vi: 'Nhấn đúng trọng âm cụm động từ: piece to-GE-ther, NAR-row down.', en: 'Stress "GE" in together and "NAR" in narrow.' },
          example: 'piece together · narrow down · plausible',
        },
      ],
      audioLines: [
        'Yesterday morning, our team arrived to find the conference room projector completely dead.',
        'At first, we thought someone might have unplugged it, but the power light was faintly blinking.',
        'So it couldn’t have been a simple cable issue.',
        'Judging by the burnt smell near the vent, the bulb must have overheated during the late-night presentation.',
        'Whoever was using it must have been rushing out and forgotten to let the fan cool down.',
        'We’ve narrowed down the fix to replacing the lamp module today.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần, chú ý cách chuyển từ giả thuyết yếu sang kết luận chắc chắn.', en: 'Listen twice to hear the shift from tentative guesses to strong deduction.' },
        { vi: 'Tự nói 90 giây kể lại một lần bạn đoán nguyên nhân của một sự cố hoặc tình huống lạ.', en: 'Speak for 90 seconds about a time you figured out what had happened.' },
      ],
      voicePromptEn: 'It couldn’t have been a cable issue; judging by the smell, the projector bulb must have overheated.',
      voicePromptVi: 'Chắc chắn không thể do dây cáp; dựa vào mùi khét thì bóng đèn máy chiếu chắc hẳn đã bị quá nhiệt.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill suy đoán nhanh từ dấu hiệu!', en: 'Day 6: Speed Drill—instant deductions from clues!' },
    },
    {
      dayNumber: 6,
      slug: 'week268-speed-drill',
      title: { vi: 'Phản xạ nhanh: Suy đoán quá khứ', en: 'Speed Drill: Past Deduction' },
      subtitle: { vi: 'Chọn đúng must / might / can’t have trong 5 giây', en: 'Pick the exact certainty modal within 5 seconds' },
      goal: {
        vi: 'Phản xạ tức thì với mức độ chắc chắn phù hợp dựa trên manh mối được đưa ra.',
        en: 'React immediately with the right past modal for each clue.',
      },
      intro: {
        vi: 'Đọc nhanh manh mối và trả lời dứt khoát: chắc chắn (must have), bất khả thi (can’t/couldn’t have), hay có thể (might/could have).',
        en: 'Read each clue and respond decisively with must have, can’t have, or might have.',
      },
      vocab: [
        { en: 'telltale sign', ipa: '/ˈtel.teɪl saɪn/', vi: 'dấu hiệu tố cáo rõ ràng', example: 'The dusty shelves were a telltale sign nobody had lived there for months.', exampleVi: 'Những kệ sách phủ bụi là dấu hiệu rõ ràng cho thấy đã nhiều tháng không có ai ở đó.' },
      ],
      patterns: [
        {
          en: 'Judging by [clue], [subject] [must/might/can’t have + V3].',
          vi: 'Xét theo [dấu hiệu], [chủ thể] [chắc hẳn/có lẽ/không thể đã...].',
        },
      ],
      pronunciation: [
        {
          sound: 'must’ve · might’ve · couldn’t’ve',
          ipa: '/ˈmʌs.təv · ˈmaɪ.t̬əv · ˈkʊd.ən.təv/',
          tip: { vi: 'Giữ nhịp gọn gàng, không tách rời từ "have".', en: 'Keep the reduced /əv/ smooth and connected.' },
          example: 'must’ve left · couldn’t’ve known',
        },
      ],
      audioLines: [
        'All the chairs are stacked on the tables—the café must have closed already!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng ngữ cảnh.', en: 'Complete all 5 Speed Drill prompts accurately.' },
      ],
      voicePromptEn: 'Judging by the stacked chairs, the café must have closed at least an hour ago.',
      voicePromptVi: 'Nhìn ghế xếp hết lên bàn thế kia thì quán cà phê chắc hẳn đã đóng cửa ít nhất một tiếng trước rồi.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai tìm chiếc laptop thất lạc cùng đồng nghiệp!', en: 'Day 7: Role-play tracking down a missing laptop!' },
      speedDrill: [
        {
          id: 'w268-sd1',
          questionEn: 'Your friend’s umbrella is dripping by the door. What do you deduce?',
          questionVi: 'Chiếc ô của bạn bạn đang nhỏ nước ở cửa. Bạn suy đoán gì?',
          responseSeconds: 4,
          modelAnswerEn: 'It must have rained on her way home.',
          hintVi: 'Dùng "must have + V3".',
        },
        {
          id: 'w268-sd2',
          questionEn: 'Someone says Tom broke the window at 3 p.m., but Tom was in a live video call with you at 3 p.m.',
          questionVi: 'Có người nói Tom làm vỡ cửa kính lúc 3 giờ chiều, nhưng lúc đó Tom đang gọi video trực tiếp với bạn.',
          responseSeconds: 5,
          modelAnswerEn: 'He couldn’t have broken the window because he was on a live call with me.',
          hintVi: 'Dùng "can’t have" hoặc "couldn’t have".',
        },
        {
          id: 'w268-sd3',
          questionEn: 'Your colleague hasn’t answered your Slack message for three hours. Give a cautious guess.',
          questionVi: 'Đồng nghiệp chưa trả lời tin nhắn Slack suốt 3 tiếng. Hãy đoán thận trọng.',
          responseSeconds: 5,
          modelAnswerEn: 'She might have been sitting in client interviews all afternoon.',
          hintVi: 'Dùng "might have been + V-ing".',
        },
        {
          id: 'w268-sd4',
          questionEn: 'A package arrived with torn tape and an empty box inside.',
          questionVi: 'Một kiện hàng tới nơi với băng keo bị rách và hộp rỗng bên trong.',
          responseSeconds: 5,
          modelAnswerEn: 'The box must have been tampered with during transit.',
          hintVi: 'Dùng bị động "must have been + V3".',
        },
        {
          id: 'w268-sd5',
          questionEn: 'Your friend missed the bus—maybe she didn’t hear her alarm.',
          questionVi: 'Bạn của bạn lỡ xe buýt—có lẽ cô ấy đã không nghe chuông báo thức.',
          responseSeconds: 4,
          modelAnswerEn: 'She might not have heard her alarm this morning.',
          hintVi: 'Dùng "might not have + V3".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week268-roleplay',
      title: { vi: 'Nhập vai: Truy tìm chiếc laptop mẫu thất lạc', en: 'Role-Play: Tracing a Missing Demo Laptop' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng điều phối viên sự kiện Noah', en: '8-turn investigation with event coordinator Noah' },
      goal: {
        vi: 'Phối hợp suy đoán logic từ các dấu hiệu thực tế để tìm ra chuyện gì đã xảy ra với chiếc laptop.',
        en: 'Collaborate to deduce what happened to a missing demo laptop using past modals.',
      },
      intro: {
        vi: 'Sau buổi triển lãm công nghệ, chiếc laptop chạy bản demo không thấy đâu. Bạn và Noah cùng ghép nối manh mối trước khi báo bảo vệ.',
        en: 'After a tech expo, the demo laptop is missing. You and Noah piece together the clues before calling security.',
      },
      vocab: [
        { en: 'sign-out sheet', ipa: '/ˈsaɪn.aʊt ʃiːt/', vi: 'bảng ký nhận thiết bị', example: 'Check the sign-out sheet to see who borrowed it last.', exampleVi: 'Kiểm tra bảng ký nhận xem ai mượn nó lần cuối.' },
      ],
      patterns: [
        {
          en: 'It [couldn’t have been] [stolen] because [clue]; someone [must have] [packed it].',
          vi: 'Nó [không thể nào bị] [lấy cắp] vì [dấu hiệu]; chắc hẳn ai đó [đã] [đóng gói nhầm].',
        },
      ],
      pronunciation: [
        {
          sound: 'must’ve · couldn’t’ve · tampered',
          ipa: '/ˈmʌs.təv · ˈkʊd.ən.təv · ˈtæm.pɚd/',
          tip: { vi: 'Giữ nhịp hỏi–đáp tự nhiên, nhấn vào từ khóa bằng chứng.', en: 'Stress the evidence keywords while keeping modal reductions light.' },
          example: 'must’ve · couldn’t’ve · tampered',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Have you seen the demo laptop? It’s not on the main booth table.' },
        { speaker: 'B', text: 'Wait—the charger is still plugged in, so whoever moved it must have been in a huge hurry.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Noah và tự đánh giá.', en: 'Complete the 8-turn role-play with Noah and self-rate.' },
      ],
      voicePromptEn: 'The charger is still plugged in, so someone must have moved the laptop in a hurry.',
      voicePromptVi: 'Bộ sạc vẫn còn cắm điện thế này, chắc hẳn ai đó đã mang chiếc laptop đi rất vội.',
      nextDayTeaser: { vi: 'Tuần 269: Câu chẻ nhấn mạnh (What I really need is... / It was... who...)!', en: 'Week 269: Cleft Sentences for Emphasis!' },
      rolePlay: {
        scenario: { vi: 'Cùng điều phối viên Noah suy luận tìm chiếc laptop demo thất lạc sau sự kiện.', en: 'Deducing what happened to a missing demo laptop with event coordinator Noah.' },
        partnerName: 'Noah',
        learnerRole: 'Trưởng gian hàng triển lãm (Booth Lead)',
        lines: [
          { speaker: 'partner', en: 'Hey, I’m packing up the booth and the silver demo laptop is gone! Any idea what happened?', vi: 'Này, mình đang dọn gian hàng mà không thấy chiếc laptop demo màu bạc đâu! Bạn có đoán được chuyện gì xảy ra không?' },
          { speaker: 'learner', en: 'Look, the power brick is still plugged in, so whoever took it must have grabbed it in a hurry.', vi: 'Nhìn kìa, cục sạc vẫn còn cắm điện, nên ai lấy nó chắc hẳn đã cầm đi rất vội.', hint: { vi: 'Dùng "must have + V3" dựa vào dấu hiệu cục sạc.', en: 'Use "must have + V3" based on the charger clue.' } },
          { speaker: 'partner', en: 'True. Do you think an outsider could have walked off with it?', vi: 'Đúng thật. Bạn có nghĩ người ngoài đã cầm nhầm hoặc lấy mất không?' },
          { speaker: 'learner', en: 'No, it couldn’t have been stolen from the street because security badges were checked at every exit.', vi: 'Không, nó chắc chắn không thể bị lấy trộm ra ngoài được vì thẻ an ninh được kiểm ở mọi lối ra.', hint: { vi: 'Bác bỏ bằng "couldn’t have been + V3".', en: 'Rule it out using "couldn’t have been + V3".' } },
          { speaker: 'partner', en: 'Good point. Could Maya have borrowed it for the afternoon panel?', vi: 'Hợp lý đấy. Có khi nào Maya đã mượn nó cho phiên thảo luận chiều không?' },
          { speaker: 'learner', en: 'She might have taken it without signing the sheet, or she might not have realized it was our only backup.', vi: 'Có lẽ cô ấy đã mang đi mà chưa ký sổ, hoặc có lẽ cô ấy không nhận ra đó là máy dự phòng duy nhất của mình.', hint: { vi: 'Dùng "might have" và "might not have".', en: 'Use "might have" and "might not have".' } },
          { speaker: 'partner', en: 'Wait—security just texted me: a laptop was left in Green Room B!', vi: 'Khoan—bên an ninh vừa nhắn cho mình: có một chiếc laptop để quên ở phòng chờ B!' },
          { speaker: 'learner', en: 'Mystery solved! Maya must have been reviewing her slides there and left it behind before going on stage.', vi: 'Giải mã xong rồi! Chắc hẳn lúc đó Maya đang xem lại slide ở đó rồi để quên trước khi lên sân khấu.', hint: { vi: 'Dùng "must have been + V-ing".', en: 'Use "must have been + V-ing".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w268-c1', label: { vi: 'Phân biệt chuẩn must / might / couldn’t have', en: 'Accurate must / might / couldn’t have' }, description: { vi: 'Chọn đúng mức độ chắc chắn và tránh lỗi "mustn’t have".', en: 'Matched modal certainty to clues without "mustn’t have".' }, maxPoints: 5 },
        { id: 'w268-c2', label: { vi: 'Dùng được thể bị động & tiếp diễn quá khứ', en: 'Used passive & continuous past modals' }, description: { vi: 'Áp dụng "couldn’t have been + V3" và "must have been + V-ing".', en: 'Integrated passive and continuous deduction forms.' }, maxPoints: 5 },
        { id: 'w268-c3', label: { vi: 'Nối âm tự nhiên, lập luận mạch lạc', en: 'Natural linking & logical flow' }, description: { vi: 'Đọc mượt "must’ve / might’ve / couldn’t’ve".', en: 'Smooth reduced modal pronunciation and clear logic.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_269 = buildWeekLessons({
  weekNumber: 269,
  level: 'Level B1→B2',
  weekTitleVi: 'Câu chẻ nhấn mạnh: What I really need is… / It was… who…',
  weekTitleEn: 'Cleft Sentences for Emphasis',
  days: [
    {
      dayNumber: 1,
      slug: 'it-cleft-sentences-for-focus',
      title: { vi: 'Câu chẻ It-cleft: Nhấn đúng trọng tâm', en: 'It-Clefts: Spotlighting Key Facts' },
      subtitle: { vi: 'It was + [focused item] + that/who + [clause]', en: 'Clarify who, when, or why something really happened' },
      goal: {
        vi: 'Dùng câu chẻ "It is/was... that/who..." để sửa hiểu lầm hoặc nhấn mạnh yếu tố then chốt.',
        en: 'Use "It is/was... that/who..." clefts to correct assumptions or spotlight key information.',
      },
      intro: {
        vi: 'Câu chẻ (Cleft sentences) giống như đèn pha sân khấu: chia một câu bình thường thành hai vế để rọi thẳng ánh sáng vào người, thời điểm, hoặc lý do quan trọng nhất.',
        en: 'Cleft sentences act like a spotlight—splitting a simple clause in two to highlight the exact person, time, or reason that matters.',
      },
      vocab: [
        { en: 'pinpoint', ipa: '/ˈpɪn.pɔɪnt/', vi: 'chỉ rõ chính xác', example: 'It was the second audit that pinpointed the billing error.', exampleVi: 'Chính đợt kiểm toán thứ hai mới là thứ chỉ rõ sai sót hóa đơn.' },
        { en: 'misconception', ipa: '/ˌmɪs.kənˈsep.ʃən/', vi: 'hiểu lầm phổ biến', example: 'It’s a common misconception that fluency requires zero accent.', exampleVi: 'Người ta hay hiểu nhầm rằng nói trôi chảy nghĩa là không được có giọng địa phương.' },
        { en: 'trigger', ipa: '/ˈtrɪɡ.ɚ/', vi: 'châm ngòi, kích hoạt', example: 'It wasn’t the price that triggered the boycott—it was the lack of transparency.', exampleVi: 'Không phải giá cả châm ngòi làn sóng tẩy chay—mà chính là sự thiếu minh bạch.' },
        { en: 'credit', ipa: '/ˈkred.ɪt/', vi: 'ghi nhận công lao', example: 'It was our junior designer who came up with the winning logo.', exampleVi: 'Chính bạn thiết kế trẻ của nhóm đã nghĩ ra mẫu logo thắng giải.' },
      ],
      patterns: [
        {
          en: 'It was [Elena] who [spotted the flaw], not [the external consultant].',
          vi: 'Chính [Elena] là người [phát hiện ra lỗi], chứ không phải [chuyên gia bên ngoài].',
          note: { vi: 'Dùng "who" hoặc "that" khi nhấn vào người; dùng "that" khi nhấn vào vật, nơi chốn, thời gian.', en: 'Use "who/that" for people and "that" for things, times, or places.' },
        },
        {
          en: 'It wasn’t until [midnight] that [the power finally came back on].',
          vi: 'Mãi cho đến [nửa đêm] thì [điện mới có trở lại].',
          note: { vi: 'Cấu trúc "It wasn’t until X that Y" rất đắt giá ở B2 để nhấn thời điểm muộn.', en: '"It wasn’t until X that Y" is a classic B2 emphasis structure.' },
        },
      ],
      pronunciation: [
        {
          sound: 'It WAS... · It WASN’T...',
          ipa: '/ɪt ˈwʌz · ɪt ˈwʌz.ənt/',
          tip: { vi: 'Đặt trọng âm chính vào phần đứng ngay sau "It is/was": It was ELENA who noticed.', en: 'Place the strongest pitch stress on the focused element right after "It was".' },
          example: 'It was ELENA who... · It wasn’t until MIDNIGHT that...',
        },
      ],
      audioLines: [
        'In meetings, cleft sentences help you correct misunderstandings politely without sounding harsh.',
        'For example, it wasn’t the budget that delayed the launch—it was the delayed supplier shipment.',
        'And it was our warehouse lead who stayed late to reorganize the deliveries.',
        'It wasn’t until Friday afternoon that the final crates cleared customs.',
        'By spotlighting the exact cause, your audience follows your point immediately.',
      ],
      missionSteps: [
        { vi: 'Nghe 5 câu mẫu, chú ý trọng âm rơi vào phần được nhấn.', en: 'Listen to the 5 lines, noting pitch stress on the focused item.' },
        { vi: 'Thu âm 2 câu dùng "It was... who/that..." và "It wasn’t until... that...".', en: 'Record 2 sentences using "It was... who/that..." and "It wasn’t until... that...".' },
      ],
      voicePromptEn: 'It wasn’t the budget that delayed the project; it was the late shipment from our supplier.',
      voicePromptVi: 'Không phải ngân sách làm chậm dự án; chính lô hàng giao trễ từ nhà cung cấp mới là nguyên nhân.',
      nextDayTeaser: { vi: 'Ngày 2: Câu chẻ What-cleft (What I really need is...)!', en: 'Day 2: Wh-clefts (What I really need is...)!' },
    },
    {
      dayNumber: 2,
      slug: 'what-cleft-sentences-priorities',
      title: { vi: 'Câu chẻ Wh-cleft: What I really need is…', en: 'Wh-Clefts: Expressing Priorities Clearly' },
      subtitle: { vi: 'What + S + V + is/was + [focus]', en: 'Highlight needs, surprises, and solutions in speech' },
      goal: {
        vi: 'Dùng "What I need/love/hate is..." để nêu rõ nhu cầu, cảm xúc hoặc giải pháp trong giao tiếp tự nhiên.',
        en: 'Use "What + clause + is/was..." to express needs, reactions, and solutions naturally.',
      },
      intro: {
        vi: 'Trong văn nói hằng ngày và thuyết trình, "What really matters is..." hoặc "What surprised me was..." nghe tự nhiên và thuyết phục hơn nhiều so với câu đơn thông thường.',
        en: 'In everyday speech and presentations, "What really matters is..." creates anticipation before delivering your main point.',
      },
      vocab: [
        { en: 'bottleneck', ipa: '/ˈbɑːt̬.əl.nek/', vi: 'nút thắt cổ chai, điểm nghẽn', example: 'What’s slowing us down is the manual approval bottleneck.', exampleVi: 'Điều đang làm chúng ta chậm lại chính là nút thắt phê duyệt thủ công.' },
        { en: 'clarity', ipa: '/ˈkler.ə.t̬i/', vi: 'sự rõ ràng, mạch lạc', example: 'What the team needs right now is clarity on priorities.', exampleVi: 'Điều cả nhóm cần ngay lúc này là sự rõ ràng về các ưu tiên.' },
        { en: 'stand out', ipa: '/stænd aʊt/', vi: 'nổi bật lên', example: 'What stood out to me was her calm under pressure.', exampleVi: 'Điều khiến tôi ấn tượng nhất là sự bình tĩnh của cô ấy dưới áp lực.' },
        { en: 'iron out', ipa: '/ˈaɪ.ɚn aʊt/', vi: 'giải quyết êm đẹp, là phẳng (vướng mắc)', example: 'What we need to iron out today is the handover schedule.', exampleVi: 'Điều hôm nay ta cần chốt êm đẹp là lịch bàn giao.' },
      ],
      patterns: [
        {
          en: 'What [we really need] is [a realistic timeline], not [more meetings].',
          vi: 'Điều [chúng ta thực sự cần] là [một lộ trình thực tế], chứ không phải [thêm họp hành].',
        },
        {
          en: 'What [surprised me most] was [how quickly users adapted].',
          vi: 'Điều [khiến tôi bất ngờ nhất] là [người dùng thích nghi nhanh đến thế nào].',
        },
      ],
      pronunciation: [
        {
          sound: 'What I NEED is...',
          ipa: '/wʌt aɪ ˈniːd ɪz/',
          tip: { vi: 'Ngừng một nhịp siêu ngắn sau "is" để làm nổi bật phần giải pháp phía sau.', en: 'Pause a micro-beat after "is" before delivering the key noun or clause.' },
          example: 'What we need is... clarity · What stood out was... her calm',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'The new onboarding guide is getting mixed reviews from new hires.' },
        { speaker: 'B', text: 'Really? What surprised me was how positive the feedback was on the video tutorials.' },
        { speaker: 'A', text: 'Oh, the videos are great. What they’re struggling with is the technical setup checklist.' },
        { speaker: 'B', text: 'Got it. So what we need to iron out this week is step three of that checklist.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và hoàn thành 2 câu quiz.', en: 'Listen to the dialogue and complete 2 quiz questions.' },
        { vi: 'Nói 1 câu dùng "What I really need right now is...".', en: 'Say 1 sentence starting with "What I really need right now is...".' },
      ],
      voicePromptEn: 'What our team really needs right now is clarity on priorities, not another long meeting.',
      voicePromptVi: 'Điều nhóm chúng ta thực sự cần lúc này là sự rõ ràng về ưu tiên, chứ không phải thêm một cuộc họp dài.',
      nextDayTeaser: { vi: 'Ngày 3: All I want is... & The reason why...!', en: 'Day 3: All-clefts and The-reason-why clefts!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng theo nội dung hội thoại.', en: 'Select the correct answer from the dialogue.' },
        items: [
          {
            id: 'w269d2-q1',
            question: { vi: 'Điều gì khiến người B bất ngờ về tài liệu hướng dẫn mới?', en: 'What surprised Speaker B about the new onboarding guide?' },
            options: ['People skipped the videos', 'The feedback on video tutorials was positive', 'New hires finished it in ten minutes'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói: "What surprised me was how positive the feedback was on the video tutorials."', en: 'Speaker B was surprised by the positive feedback on the video tutorials.' },
          },
          {
            id: 'w269d2-q2',
            question: { vi: 'Nhân viên mới đang gặp khó khăn ở phần nào?', en: 'What are new hires struggling with?' },
            options: ['The video audio', 'The technical setup checklist', 'Meeting their manager'],
            correctIndex: 1,
            explanation: { vi: 'Người A nói: "What they’re struggling with is the technical setup checklist."', en: 'They are struggling with the technical setup checklist.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'all-cleft-and-reason-cleft',
      title: { vi: 'Biến thể tinh tế: All I did was… & The thing is…', en: 'Refining Focus: All-Clefts & Reason Clefts' },
      subtitle: { vi: 'All I asked for was… / The reason why I called is…', en: 'Soften complaints and frame explanations smoothly' },
      goal: {
        vi: 'Dùng "All + S + V + is/was..." để nhấn mạnh yêu cầu tối thiểu và "The reason why... / The place where..." để dẫn dắt mạch lạc.',
        en: 'Use "All + S + V + is/was..." and "The reason (why)... is..." to frame explanations clearly.',
      },
      intro: {
        vi: 'Khi muốn nói "Tôi đâu có đòi hỏi gì nhiều, tôi chỉ cần...", cấu trúc "All I’m asking for is..." cực kỳ tự nhiên. Tương tự, "The reason I brought this up is..." giúp bạn mở đầu lý do gọn gàng.',
        en: '"All I’m asking for is..." emphasizes how minimal your request is, while "The reason I brought this up is..." frames your explanation cleanly.',
      },
      vocab: [
        { en: 'reasonable', ipa: '/ˈriː.zən.ə.bəl/', vi: 'hợp lý, phải chăng', example: 'All we’re asking for is a reasonable heads-up before changes.', exampleVi: 'Tất cả những gì chúng tôi đề nghị chỉ là thông báo trước hợp lý khi có thay đổi.' },
        { en: 'heads-up', ipa: '/ˌhedzˈʌp/', vi: 'lời báo trước', example: 'Thanks for the quick heads-up about the traffic.', exampleVi: 'Cảm ơn vì đã báo trước nhanh về tình hình giao thông.' },
        { en: 'escalate', ipa: '/ˈes.kə.leɪt/', vi: 'leo thang, đẩy lên cấp cao hơn', example: 'The reason I’m escalating this is that the issue affects billing.', exampleVi: 'Lý do tôi chuyển việc này lên cấp trên là vì nó ảnh hưởng tới thanh toán.' },
        { en: 'workaround', ipa: '/ˈwɝː.kə.raʊnd/', vi: 'giải pháp tình thế, cách lách tạm', example: 'All we found so far is a temporary workaround.', exampleVi: 'Tất cả những gì tụi mình tìm được đến giờ mới chỉ là cách xử lý tạm thời.' },
      ],
      patterns: [
        {
          en: 'All [I did] was [ask a simple question], and [everyone froze].',
          vi: 'Tất cả những gì [tôi làm] chỉ là [hỏi một câu đơn giản], vậy mà [mọi người im phăng phắc].',
          note: { vi: 'Sau "All + S + did + was", động từ có thể dùng nguyên mẫu không "to" (ask) hoặc có "to" (to ask); văn nói thường bỏ "to".', en: 'After "All S did was", a bare infinitive (without "to") sounds most natural.' },
        },
        {
          en: 'The reason [I suggested a workaround] is [that we’re short on time].',
          vi: 'Lý do [tôi đề xuất cách xử lý tạm] là [vì mình đang thiếu thời gian].',
        },
      ],
      pronunciation: [
        {
          sound: 'All I ASKED was...',
          ipa: '/ɔːl aɪ ˈæskt wʌz/',
          tip: { vi: 'Nối mượt "All_I": /ɔː.laɪ/, nhấn vào động từ chính phía sau.', en: 'Link "All I" smoothly and stress the main verb.' },
          example: 'All I asked was · The reason I called is',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Why did Sam look so stressed after the vendor call?' },
        { speaker: 'B', text: 'Honestly, all he asked for was a 48-hour heads-up before any price changes.' },
        { speaker: 'A', text: 'That seems completely reasonable. Did they push back?' },
        { speaker: 'B', text: 'Yes—and the reason Sam is escalating it to legal is that our contract guarantees notice.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm quiz.', en: 'Listen to the dialogue and complete the quiz.' },
        { vi: 'Tập nói 1 câu dùng "All I’m asking for is...".', en: 'Practice 1 sentence with "All I’m asking for is...".' },
      ],
      voicePromptEn: 'All we’re asking for is a quick heads-up before any schedule changes.',
      voicePromptVi: 'Tất cả những gì chúng tôi mong muốn chỉ là một lời báo trước ngắn trước khi đổi lịch.',
      nextDayTeaser: { vi: 'Ngày 4: Nhấn mạnh hành động với "What happened was..."!', en: 'Day 4: Highlighting actions with "What happened was..."!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án chính xác.', en: 'Choose the accurate answer.' },
        items: [
          {
            id: 'w269d3-q1',
            question: { vi: 'Sam chỉ yêu cầu nhà cung cấp điều gì?', en: 'What was all Sam asked the vendor for?' },
            options: ['A 20% discount', 'A 48-hour heads-up before price changes', 'A brand-new contract'],
            correctIndex: 1,
            explanation: { vi: 'Sam chỉ yêu cầu báo trước 48 giờ trước khi thay đổi giá.', en: 'Sam only asked for a 48-hour heads-up before price changes.' },
          },
          {
            id: 'w269d3-q2',
            question: { vi: 'Vì sao Sam chuyển vụ việc sang bộ phận pháp chế?', en: 'Why is Sam escalating the issue to legal?' },
            options: ['The contract guarantees advance notice', 'The vendor stopped replying', 'The product arrived broken'],
            correctIndex: 0,
            explanation: { vi: 'Vì hợp đồng có điều khoản đảm bảo thông báo trước.', en: 'Because the contract guarantees advance notice.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'action-clefts-and-persuasive-pitching',
      title: { vi: 'Câu chẻ nhấn mạnh hành động & Thuyết phục', en: 'Action Clefts in Persuasive Speaking' },
      subtitle: { vi: 'What we did was… / What sets this apart is…', en: 'Structure pitches and stories with punchy emphasis' },
      goal: {
        vi: 'Dùng câu chẻ để làm nổi bật điểm khác biệt hoặc giải pháp trong phần trình bày, thuyết phục.',
        en: 'Use action and value clefts to highlight differentiators and solutions persuasively.',
      },
      intro: {
        vi: 'Khi giới thiệu ý tưởng hoặc kể lại cách bạn giải quyết vấn đề, "What we did was..." và "What sets this apart is..." giúp người nghe nắm ngay giá trị cốt lõi.',
        en: 'When pitching an idea or explaining how you solved a problem, "What we did was..." and "What sets this apart is..." immediately frame the core value.',
      },
      vocab: [
        { en: 'set apart', ipa: '/set əˈpɑːrt/', vi: 'tạo nên sự khác biệt, nổi trội hơn', example: 'What sets this course apart is the daily speaking feedback.', exampleVi: 'Điều tạo nên sự khác biệt cho khóa học này là phản hồi nói mỗi ngày.' },
        { en: 'streamline', ipa: '/ˈstriːm.laɪn/', vi: 'tinh gọn, hợp lý hóa (quy trình)', example: 'What we did was streamline the checkout from five steps to two.', exampleVi: 'Việc chúng tôi làm là tinh gọn quy trình thanh toán từ 5 bước xuống 2 bước.' },
        { en: 'trade-off', ipa: '/ˈtreɪd.ɔːf/', vi: 'sự đánh đổi', example: 'What you have to accept is a slight trade-off between speed and cost.', exampleVi: 'Điều bạn phải chấp nhận là một chút đánh đổi giữa tốc độ và chi phí.' },
        { en: 'game-changer', ipa: '/ˈɡeɪmˌtʃeɪn.dʒɚ/', vi: 'yếu tố thay đổi cuộc chơi', example: 'It was offline access that proved to be a real game-changer.', exampleVi: 'Chính tính năng dùng ngoại tuyến mới là yếu tố thay đổi cuộc chơi.' },
      ],
      patterns: [
        {
          en: 'What [we did] was [interview twenty customers] before [building anything].',
          vi: 'Việc [chúng tôi làm] là [phỏng vấn 20 khách hàng] trước khi [xây dựng bất cứ thứ gì].',
        },
        {
          en: 'What [sets our approach apart] is [how practical it is].',
          vi: 'Điều [tạo nên khác biệt cho cách tiếp cận của chúng tôi] là [tính thực tế của nó].',
        },
      ],
      pronunciation: [
        {
          sound: 'streamline · game-changer',
          ipa: '/ˈstriːm.laɪn · ˈɡeɪmˌtʃeɪn.dʒɚ/',
          tip: { vi: 'Nhấn âm đầu ở cả hai từ ghép: STREAM-line, GAME-changer.', en: 'Place primary stress on the first element of both compounds.' },
          example: 'streamline · game-changer · trade-off',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Your retention numbers jumped thirty percent this quarter—how did you pull that off?' },
        { speaker: 'B', text: 'Well, what we did was cut the onboarding survey in half and add a live welcome call.' },
        { speaker: 'A', text: 'That sounds simple, yet effective.' },
        { speaker: 'B', text: 'It really was the personal welcome call that proved to be a game-changer.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu quiz.', en: 'Listen and complete the 2 quiz items.' },
        { vi: 'Nói 1 câu giới thiệu điểm mạnh bằng "What sets... apart is...".', en: 'Speak 1 sentence highlighting a strength with "What sets... apart is...".' },
      ],
      voicePromptEn: 'What sets our approach apart is that we test every feature with real users first.',
      voicePromptVi: 'Điều tạo nên sự khác biệt trong cách làm của chúng tôi là luôn thử nghiệm mọi tính năng với người dùng thật trước.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói 2 phút trình bày một giải pháp ấn tượng!', en: 'Day 5: 2-minute persuasive solution pitch!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w269d4-q1',
            question: { vi: 'Nhóm của người B đã làm gì để tăng tỷ lệ giữ chân người dùng?', en: 'What did Speaker B’s team do to boost retention?' },
            options: ['Lowered the subscription fee', 'Cut the onboarding survey and added a welcome call', 'Sent daily reminder emails'],
            correctIndex: 1,
            explanation: { vi: 'Họ rút ngắn khảo sát ban đầu còn một nửa và thêm cuộc gọi chào mừng trực tiếp.', en: 'They cut the onboarding survey in half and added a live welcome call.' },
          },
          {
            id: 'w269d4-q2',
            question: { vi: 'Yếu tố nào được xem là "game-changer"?', en: 'Which element proved to be a game-changer?' },
            options: ['The personal welcome call', 'The new logo', 'Longer surveys'],
            correctIndex: 0,
            explanation: { vi: 'Người B nói: "It really was the personal welcome call that proved to be a game-changer."', en: 'The personal welcome call proved to be a game-changer.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'week269-monologue-persuasive-story',
      title: { vi: 'Tổng hợp: Trình bày giải pháp bằng Câu chẻ', en: 'Review: 2-Minute Emphatic Pitch' },
      subtitle: { vi: 'Kết hợp It-cleft, What-cleft & All-cleft mượt mà', en: 'Blend It-clefts, What-clefts, and All-clefts naturally' },
      goal: {
        vi: 'Trình bày một bài nói 90–120 giây có điểm nhấn rõ ràng, dùng câu chẻ đúng chỗ chứ không lạm dụng.',
        en: 'Deliver a 90–120 second pitch using cleft sentences strategically for maximum impact.',
      },
      intro: {
        vi: 'Bí quyết dùng câu chẻ chuẩn B2 là tiết chế: dùng 3–4 câu chẻ ở những điểm chuyển ý quan trọng để người nghe bị cuốn theo lập luận của bạn.',
        en: 'The secret to B2 clefts is restraint: place 3–4 clefts at pivotal moments so your key takeaways land with punch.',
      },
      vocab: [
        { en: 'root cause', ipa: '/ruːt kɔːz/', vi: 'nguyên nhân gốc rễ', example: 'It’s the root cause we need to address, not just the symptoms.', exampleVi: 'Chính nguyên nhân gốc rễ mới là thứ ta cần xử lý, chứ không chỉ phần ngọn.' },
        { en: 'resonate with', ipa: '/ˈrez.ə.neɪt wɪð/', vi: 'chạm tới, tạo đồng cảm với', example: 'What resonates with listeners is honesty.', exampleVi: 'Điều chạm tới người nghe chính là sự chân thành.' },
      ],
      patterns: [
        {
          en: 'It wasn’t [X] that [caused the problem]; what [actually happened] was [Y].',
          vi: 'Không phải [X] [gây ra vấn đề]; điều [thực sự xảy ra] là [Y].',
        },
      ],
      pronunciation: [
        {
          sound: 'resonate /ˈrez.ə.neɪt/',
          ipa: '/ˈrez.ə.neɪt/',
          tip: { vi: 'Nhấn âm đầu REZ: RÉZ-ờ-nây-t.', en: 'Stress REZ: REZ-uh-nate.' },
          example: 'resonate with · root cause · clarity',
        },
      ],
      audioLines: [
        'Last year, our community library noticed fewer young adults were borrowing books.',
        'At first, staff assumed it was smartphones that kept people away.',
        'However, what we discovered through a quick survey was quite different.',
        'It wasn’t a lack of interest in reading—it was our 5 p.m. closing time that blocked working adults.',
        'So what we did was stay open until 9 p.m. on Wednesdays and host quiet reading nights.',
        'All people really needed was a welcoming space after work, and attendance doubled in two months.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần, chú ý cách dùng câu chẻ ở từng bước chuyển ý.', en: 'Listen twice to hear how clefts mark each narrative turn.' },
        { vi: 'Tự nói 90 giây về một vấn đề bạn từng hiểu nhầm nguyên nhân và cách giải quyết.', en: 'Speak for 90 seconds about a problem whose real cause surprised you.' },
      ],
      voicePromptEn: 'It wasn’t a lack of interest that kept people away; what they needed was a later closing time.',
      voicePromptVi: 'Không phải sự thiếu hứng thú khiến mọi người ngại đến; điều họ cần là giờ đóng cửa muộn hơn.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill biến đổi câu sang câu chẻ trong 5 giây!', en: 'Day 6: 5-second Cleft Transformation Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'week269-speed-drill',
      title: { vi: 'Phản xạ nhanh: Câu chẻ nhấn mạnh', en: 'Speed Drill: Cleft Sentences' },
      subtitle: { vi: 'Chuyển câu thường thành câu nhấn mạnh trong 5 giây', en: 'Transform flat statements into emphatic clefts in 5 seconds' },
      goal: {
        vi: 'Phản xạ nhanh với It-cleft, What-cleft và All-cleft để nhấn đúng từ khóa.',
        en: 'Respond rapidly with It-clefts, What-clefts, and All-clefts.',
      },
      intro: {
        vi: 'Hãy tưởng tượng bạn đang đính chính thông tin hoặc nêu bật nhu cầu trong cuộc họp—bắt đầu ngay bằng "It was...", "What I need is...", hoặc "All I did was...".',
        en: 'Imagine clarifying a point in a meeting—launch straight into "It was...", "What I need is...", or "All I did was...".',
      },
      vocab: [
        { en: 'set the record straight', ipa: '/set ðə ˈrek.ɚd streɪt/', vi: 'đính chính lại cho rõ sự thật', example: 'Let me set the record straight about yesterday’s delay.', exampleVi: 'Để tôi đính chính lại cho rõ về sự chậm trễ hôm qua.' },
      ],
      patterns: [
        {
          en: 'It was [focus] that/who... / What [S + V] is/was...',
          vi: 'Chính [trọng tâm] là... / Điều [chủ thể làm/cần] là...',
        },
      ],
      pronunciation: [
        {
          sound: 'It WAS... · What MATTERS is...',
          ipa: '/ɪt wʌz · wʌt ˈmæt̬.ɚz ɪz/',
          tip: { vi: 'Đừng quên nâng tông nhẹ ở từ được nhấn.', en: 'Lift your pitch slightly on the focused word.' },
          example: 'It was TUESDAY · What matters is QUALITY',
        },
      ],
      audioLines: [
        'It wasn’t the software that crashed—it was the Wi-Fi router!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành 5 câu Speed Drill đúng cấu trúc câu chẻ.', en: 'Complete all 5 Speed Drill prompts with accurate clefts.' },
      ],
      voicePromptEn: 'Let me set the record straight: it was Tuesday, not Monday, that we agreed on.',
      voicePromptVi: 'Để tôi nói lại cho rõ: chính thứ Ba, chứ không phải thứ Hai, là ngày chúng ta đã thống nhất.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai đính chính hiểu lầm với khách hàng!', en: 'Day 7: Role-play clarifying a misunderstanding with a client!' },
      speedDrill: [
        {
          id: 'w269-sd1',
          questionEn: 'Someone thinks Ben wrote the proposal, but actually Linh did. Correct them.',
          questionVi: 'Có người nghĩ Ben viết bản đề xuất, nhưng thực ra là Linh. Hãy đính chính.',
          responseSeconds: 4,
          modelAnswerEn: 'Actually, it was Linh who wrote the proposal, not Ben.',
          hintVi: 'Dùng "It was Linh who...".',
        },
        {
          id: 'w269-sd2',
          questionEn: 'Say what you really need right now (e.g., quiet time, clear feedback).',
          questionVi: 'Nói điều bạn thực sự cần ngay lúc này.',
          responseSeconds: 4,
          modelAnswerEn: 'What I really need right now is an uninterrupted hour to finish this draft.',
          hintVi: 'Bắt đầu bằng "What I really need right now is...".',
        },
        {
          id: 'w269-sd3',
          questionEn: 'You didn’t ask for a full refund—you only asked for a replacement.',
          questionVi: 'Bạn không đòi hoàn tiền toàn bộ—bạn chỉ yêu cầu đổi sản phẩm mới.',
          responseSeconds: 5,
          modelAnswerEn: 'All I asked for was a simple replacement, not a full refund.',
          hintVi: 'Dùng "All I asked for was...".',
        },
        {
          id: 'w269-sd4',
          questionEn: 'The team waited until 8 p.m. before getting the green light.',
          questionVi: 'Nhóm phải đợi tận 8 giờ tối mới nhận được cái gật đầu.',
          responseSeconds: 5,
          modelAnswerEn: 'It wasn’t until eight p.m. that we finally got the green light.',
          hintVi: 'Dùng "It wasn’t until... that...".',
        },
        {
          id: 'w269-sd5',
          questionEn: 'Explain why your favorite cafe stands out.',
          questionVi: 'Nói điều tạo nên sự khác biệt cho quán cà phê bạn thích.',
          responseSeconds: 5,
          modelAnswerEn: 'What sets that café apart is its quiet courtyard and friendly baristas.',
          hintVi: 'Dùng "What sets... apart is...".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week269-roleplay',
      title: { vi: 'Nhập vai: Đính chính hiểu lầm & Chốt giải pháp', en: 'Role-Play: Clarifying a Client Mix-Up' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng khách hàng Claire', en: '8-turn call with client Claire' },
      goal: {
        vi: 'Xử lý hiểu lầm bình tĩnh, chỉ rõ nguyên nhân và nêu bật giải pháp bằng các mẫu câu chẻ B2.',
        en: 'Clarify a mix-up calmly and spotlight the real solution using B2 cleft sentences.',
      },
      intro: {
        vi: 'Khách hàng Claire nghĩ nhóm bạn gửi nhầm báo giá và trễ tiến độ. Hãy dùng câu chẻ để đính chính khéo léo, giữ uy tín và chốt hướng xử lý.',
        en: 'Client Claire thinks your team sent the wrong quote and missed a step. Use clefts to set the record straight tactfully.',
      },
      vocab: [
        { en: 'mix-up', ipa: '/ˈmɪks.ʌp/', vi: 'sự nhầm lẫn, trục trặc thông tin', example: 'Let’s clear up this mix-up right away.', exampleVi: 'Hãy làm rõ sự nhầm lẫn này ngay lập tức.' },
      ],
      patterns: [
        {
          en: 'What [happened] was [explanation], and all [we need] is [action].',
          vi: 'Chuyện [đã xảy ra] là [giải thích], và tất cả những gì [chúng ta cần] là [hành động].',
        },
      ],
      pronunciation: [
        {
          sound: 'set the record straight · mix-up',
          ipa: '/set ðə ˈrek.ɚd streɪt · ˈmɪks.ʌp/',
          tip: { vi: 'Giữ giọng điềm đạm, nhấn rõ từ khóa giải pháp.', en: 'Keep a steady, reassuring tone and stress the solution.' },
          example: 'mix-up · heads-up · clarity',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Hi, thanks for hopping on. I’m a bit confused—I thought we were getting the revised quote yesterday.' },
        { speaker: 'B', text: 'I completely understand, Claire. What happened was that our finance team updated the tax line at the last minute.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Claire và tự chấm điểm.', en: 'Complete the 8-turn role-play with Claire and self-rate.' },
      ],
      voicePromptEn: 'It wasn’t the design team that held things up; what happened was a last-minute tax update.',
      voicePromptVi: 'Không phải nhóm thiết kế làm chậm tiến độ; chuyện xảy ra là do cập nhật thuế vào phút chót.',
      nextDayTeaser: { vi: 'Tuần 270: Mệnh đề phân từ rút gọn (Having finished..., Built in...)!', en: 'Week 270: Participle Clauses for Concise Fluency!' },
      rolePlay: {
        scenario: { vi: 'Cuộc gọi làm rõ hiểu lầm về báo giá và tiến độ với khách hàng Claire.', en: 'Call with client Claire to clarify a quote mix-up and align on next steps.' },
        partnerName: 'Claire',
        learnerRole: 'Quản lý tài khoản khách hàng (Account Manager)',
        lines: [
          { speaker: 'partner', en: 'Hi! Thanks for calling. Honestly, I was surprised—I thought your design team hadn’t finished the mockups yet.', vi: 'Chào bạn! Cảm ơn đã gọi. Thật lòng là mình hơi bất ngờ—mình tưởng nhóm thiết kế bên bạn vẫn chưa làm xong bản mẫu.' },
          { speaker: 'learner', en: 'Let me set the record straight, Claire: it wasn’t the design team that held things up—it was the shipping quote that needed recalculating.', vi: 'Để mình nói rõ nhé Claire: không phải nhóm thiết kế làm chậm đâu—chính bảng báo giá vận chuyển mới là phần cần tính lại.', hint: { vi: 'Dùng It-cleft để đính chính nhẹ nhàng.', en: 'Use an It-cleft to clarify tactfully.' } },
          { speaker: 'partner', en: 'Oh, I see! Why did the quote change from last week’s email?', vi: 'À ra vậy! Sao báo giá lại thay đổi so với email tuần trước thế?' },
          { speaker: 'learner', en: 'What happened was that the courier added a seasonal surcharge, and it wasn’t until Tuesday that they notified us.', vi: 'Chuyện xảy ra là bên vận chuyển thêm phụ phí theo mùa, và mãi đến thứ Ba họ mới báo cho bên mình.', hint: { vi: 'Dùng "What happened was..." và "It wasn’t until...".', en: 'Use "What happened was..." and "It wasn’t until...".' } },
          { speaker: 'partner', en: 'Got it. So what’s the main thing we need to agree on today?', vi: 'Mình hiểu rồi. Vậy điều chính hôm nay tụi mình cần thống nhất là gì?' },
          { speaker: 'learner', en: 'What we really need is your sign-off on the two-day air option so we can keep Friday’s launch.', vi: 'Điều bên mình thực sự cần là xác nhận của bạn cho gói chuyển phát nhanh 2 ngày để giữ đúng lịch ra mắt thứ Sáu.', hint: { vi: 'Dùng "What we really need is...".', en: 'Use "What we really need is...".' } },
          { speaker: 'partner', en: 'That sounds fair—does it require any extra paperwork from my side?', vi: 'Nghe hợp lý đấy—bên mình có cần làm thêm giấy tờ gì không?' },
          { speaker: 'learner', en: 'Not at all! All you need to do is reply "Approved" to the updated PDF, and we’ll handle the rest.', vi: 'Không hề! Tất cả những gì bạn cần làm chỉ là trả lời "Approved" vào file PDF mới nhất, phần còn lại bên mình lo hết.', hint: { vi: 'Dùng "All you need to do is...".', en: 'Use "All you need to do is...".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w269-c1', label: { vi: 'Dùng linh hoạt It-cleft, What-cleft & All-cleft', en: 'Used It-, What- & All-clefts accurately' }, description: { vi: 'Đặt đúng cấu trúc nhấn mạnh để đính chính và chốt yêu cầu.', en: 'Applied all three cleft patterns naturally.' }, maxPoints: 5 },
        { id: 'w269-c2', label: { vi: 'Đặt trọng âm đúng phần được nhấn', en: 'Stressed the focused element clearly' }, description: { vi: 'Ngữ điệu làm nổi bật thông tin trọng tâm, không đều đều.', en: 'Pitch emphasis landed on the spotlighted words.' }, maxPoints: 5 },
        { id: 'w269-c3', label: { vi: 'Thái độ chuyên nghiệp, giải quyết vấn đề gọn', en: 'Professional tone & clear resolution' }, description: { vi: 'Không đổ lỗi gay gắt, dẫn dắt khách hàng tới hành động cụ thể.', en: 'Kept a constructive tone and ended with a clear next step.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_270 = buildWeekLessons({
  weekNumber: 270,
  level: 'Level B1→B2',
  weekTitleVi: 'Mệnh đề phân từ rút gọn: Having finished…, Built in…',
  weekTitleEn: 'Participle Clauses for Concise Fluency',
  days: [
    {
      dayNumber: 1,
      slug: 'present-and-perfect-participles',
      title: { vi: 'Phân từ hiện tại & hoàn thành: Doing… / Having done…', en: 'Present & Perfect Participle Clauses' },
      subtitle: { vi: 'Rút gọn hai mệnh đề cùng chủ ngữ cho câu văn sắc gọn chuẩn B2', en: 'Combine same-subject actions smoothly without repetitive conjunctions' },
      goal: {
        vi: 'Dùng "V-ing..." (hành động song song/nguyên nhân) và "Having + V3..." (hành động xảy ra trước) với điều kiện cùng chủ ngữ.',
        en: 'Use "V-ing..." for simultaneous/causal actions and "Having + V3..." for prior completed actions.',
      },
      intro: {
        vi: 'Thay vì nói "After she had finished her degree, she moved to Hanoi", người viết và nói B2 rút gọn thành: "Having finished her degree, she moved to Hanoi." Quy tắc vàng: chủ ngữ của hai vế PHẢI giống nhau!',
        en: 'Participle clauses pack two ideas into one sleek sentence. Golden rule: the implied subject of the participle MUST match the subject of the main clause.',
      },
      vocab: [
        { en: 'exhausted', ipa: '/ɪɡˈzɔː.stɪd/', vi: 'kiệt sức', example: 'Having worked twelve hours straight, he felt completely exhausted.', exampleVi: 'Làm việc liền 12 tiếng xong, anh ấy thấy kiệt sức hoàn toàn.' },
        { en: 'overwhelmed', ipa: '/ˌoʊ.vɚˈwelmd/', vi: 'choáng ngợp', example: 'Not knowing where to start, I asked my mentor for a checklist.', exampleVi: 'Không biết bắt đầu từ đâu, tôi xin người cố vấn một danh sách kiểm tra.' },
        { en: 'compile', ipa: '/kəmˈpaɪl/', vi: 'tổng hợp, biên soạn', example: 'Having compiled the survey results, we spotted a clear trend.', exampleVi: 'Sau khi tổng hợp kết quả khảo sát, chúng tôi nhận ra một xu hướng rõ rệt.' },
        { en: 'hesitate', ipa: '/ˈhez.ə.teɪt/', vi: 'do dự, ngần ngại', example: 'Realizing the deadline was near, she didn’t hesitate to call.', exampleVi: 'Nhận ra hạn chót đã cận kề, cô ấy không ngần ngại gọi ngay.' },
      ],
      patterns: [
        {
          en: '[Having finished] [the quarterly audit], [we] [took the afternoon off].',
          vi: 'Sau khi [hoàn thành] [đợt kiểm toán quý], [chúng tôi] [nghỉ buổi chiều].',
          note: { vi: 'Dùng "Not + V-ing" hoặc "Not having + V3" cho dạng phủ định.', en: 'Place "Not" directly before the participle for negatives.' },
        },
        {
          en: '[Realizing] [the train was delayed], [Marco] [booked a cab].',
          vi: '[Nhận ra] [tàu bị trễ], [Marco] [đặt taxi].',
        },
      ],
      pronunciation: [
        {
          sound: 'Having + V3 /ˈhæv.ɪŋ/',
          ipa: '/ˈhæv.ɪŋ/',
          tip: { vi: 'Ngừng nhẹ ở dấu phẩy sau mệnh đề phân từ để tách rõ nguyên nhân/trình tự và kết quả.', en: 'Pause briefly at the comma after the participle clause before the main subject.' },
          example: 'Having compiled... , we · Not knowing... , I',
        },
      ],
      audioLines: [
        'Having lived in three different cities, Mia adapts to new teams effortlessly.',
        'Walking into the studio, she noticed everyone was already reviewing the script.',
        'Not wanting to interrupt, she quietly took a seat in the back row.',
        'Having compiled all the client notes earlier, Mia was ready when her turn came.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu mẫu, chú ý khoảng ngắt nhẹ tại dấu phẩy.', en: 'Listen to the 4 lines, noting the brief pause at the comma.' },
        { vi: 'Thu âm 2 câu dùng "Having + V3..." và "Not wanting to...".', en: 'Record 2 sentences using "Having + V3..." and "Not wanting to...".' },
      ],
      voicePromptEn: 'Having finished the presentation early, we had plenty of time to answer questions.',
      voicePromptVi: 'Sau khi hoàn thành bài thuyết trình sớm, chúng tôi có rất nhiều thời gian trả lời câu hỏi.',
      nextDayTeaser: { vi: 'Ngày 2: Phân từ quá khứ bị động (Built in..., Faced with...)!', en: 'Day 2: Past participle clauses (Built in..., Faced with...)!' },
    },
    {
      dayNumber: 2,
      slug: 'past-participle-clauses-passive',
      title: { vi: 'Mệnh đề phân từ bị động: Built in…, Faced with…', en: 'Past Participle Clauses (Passive Meaning)' },
      subtitle: { vi: 'Mở đầu câu bằng V3/ed để mô tả bối cảnh hoặc hoàn cảnh bị tác động', en: 'Open sentences with V3/ed to describe passive conditions or background' },
      goal: {
        vi: 'Dùng mệnh đề phân từ quá khứ (V3/ed) để mô tả kiến trúc, sản phẩm hoặc tình huống con người phải đối mặt.',
        en: 'Use past participle clauses to describe background facts, places, or challenges faced.',
      },
      intro: {
        vi: 'Thay vì viết "Because it was built in 1920, the bridge needs repairs", bạn có thể nói gọn: "Built in 1920, the bridge needs repairs." Cấu trúc này xuất hiện dày đặc trong báo chí, hướng dẫn du lịch và báo cáo B2.',
        en: 'Past participle clauses replace passive clauses cleanly: "Built in 1920, the bridge..." or "Faced with rising costs, the café...".',
      },
      vocab: [
        { en: 'restore', ipa: '/rɪˈstɔːr/', vi: 'trùng tu, phục hồi', example: 'Restored last year, the old theater now hosts concerts.', exampleVi: 'Được trùng tu năm ngoái, nhà hát cũ nay tổ chức các buổi hòa nhạc.' },
        { en: 'faced with', ipa: '/feɪst wɪð/', vi: 'đối mặt với', example: 'Faced with a tight budget, we prioritized essential features.', exampleVi: 'Đối mặt với ngân sách eo hẹp, chúng tôi ưu tiên các tính năng thiết yếu.' },
        { en: 'located', ipa: '/ˈloʊ.keɪ.t̬ɪd/', vi: 'tọa lạc tại', example: 'Located beside the river, the market attracts both locals and tourists.', exampleVi: 'Tọa lạc bên bờ sông, khu chợ thu hút cả người dân địa phương lẫn du khách.' },
        { en: 'inspire', ipa: '/ɪnˈspaɪr/', vi: 'truyền cảm hứng', example: 'Inspired by street food stalls, the chef opened a cozy bistro.', exampleVi: 'Lấy cảm hứng từ các quầy ăn đường phố, đầu bếp mở một quán ăn ấm cúng.' },
      ],
      patterns: [
        {
          en: '[Built in] [the 1890s], [the train station] [still retains its original ironwork].',
          vi: '[Được xây dựng vào] [thập niên 1890], [nhà ga] [vẫn giữ được khung sắt nguyên bản].',
        },
        {
          en: '[Faced with] [declining sales], [the bookstore] [launched a weekend book club].',
          vi: '[Đối mặt với] [doanh số giảm], [hiệu sách] [mở câu lạc bộ đọc sách cuối tuần].',
        },
      ],
      pronunciation: [
        {
          sound: 'Built in · Faced with · Located',
          ipa: '/ˈbɪlt ɪn · ˈfeɪst wɪð · ˈloʊ.keɪ.t̬ɪd/',
          tip: { vi: 'Bật rõ âm cuối -t/-d của phân từ quá khứ để người nghe nhận ra nghĩa bị động.', en: 'Articulate the -t/-d/-ed ending clearly so the passive sense comes through.' },
          example: 'Built in 1920 · Faced with rising costs',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'I love this neighborhood! That red-brick library looks really historic.' },
        { speaker: 'B', text: 'It is! Built in 1908, it survived two major floods before being restored.' },
        { speaker: 'A', text: 'Wait—didn’t they nearly close it a few years ago?' },
        { speaker: 'B', text: 'Yes. Faced with budget cuts, the community raised funds to add a café inside.' },
        { speaker: 'A', text: 'Inspired by that success, other districts are trying the same model.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu quiz.', en: 'Listen to the dialogue and answer 2 quiz questions.' },
        { vi: 'Mô tả một địa điểm ở thành phố bạn bằng "Located..." hoặc "Built in...".', en: 'Describe a local landmark using "Located..." or "Built in...".' },
      ],
      voicePromptEn: 'Built in 1908, the historic library was restored and turned into a lively community hub.',
      voicePromptVi: 'Được xây năm 1908, thư viện cổ đã được trùng tu và trở thành trung tâm cộng đồng sôi nổi.',
      nextDayTeaser: { vi: 'Ngày 3: Rút gọn mệnh đề quan hệ bằng phân từ (The woman speaking...)!', en: 'Day 3: Reduced relative clauses with participles!' },
      listeningQuiz: {
        instruction: { vi: 'Nghe và chọn đáp án đúng.', en: 'Listen and choose the correct answer.' },
        items: [
          {
            id: 'w270d2-q1',
            question: { vi: 'Thư viện gạch đỏ được xây dựng từ năm nào?', en: 'When was the red-brick library built?' },
            options: ['1908', '1920', '1980'],
            correctIndex: 0,
            explanation: { vi: 'Người B nói: "Built in 1908, it survived two major floods."', en: 'Speaker B says it was built in 1908.' },
          },
          {
            id: 'w270d2-q2',
            question: { vi: 'Khi đối mặt với việc cắt giảm ngân sách, cộng đồng đã làm gì?', en: 'Faced with budget cuts, what did the community do?' },
            options: ['Moved the books online', 'Raised funds to add a café inside', 'Sold the building'],
            correctIndex: 1,
            explanation: { vi: 'Cộng đồng đã gây quỹ để mở thêm quán cà phê bên trong.', en: 'They raised funds to add a café inside.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'reduced-relative-clauses',
      title: { vi: 'Rút gọn mệnh đề quan hệ bằng phân từ', en: 'Reduced Relative Clauses with Participles' },
      subtitle: { vi: 'The guests arriving early / The report written by Mia', en: 'Trim unnecessary "who is / which was" for tighter sentences' },
      goal: {
        vi: 'Rút gọn mệnh đề quan hệ chủ động (V-ing) và bị động (V3) ngay sau danh từ trong cả nói và viết.',
        en: 'Reduce active (V-ing) and passive (V3) relative clauses smoothly after nouns.',
      },
      intro: {
        vi: 'Thay vì nói "The students who are waiting outside", hãy nói gọn: "The students waiting outside." Thay vì "The email which was sent yesterday", nói: "The email sent yesterday." Câu văn lập tức gọn và tự nhiên hơn.',
        en: 'Trimming "who/which + be" turns wordy relative clauses into crisp modifiers: "the students waiting outside" and "the email sent yesterday".',
      },
      vocab: [
        { en: 'pending', ipa: '/ˈpen.dɪŋ/', vi: 'đang chờ xử lý', example: 'Anyone applying for a visa must bring the pending forms.', exampleVi: 'Bất kỳ ai nộp đơn xin thị thực phải mang theo các mẫu đang chờ xử lý.' },
        { en: 'outline', ipa: '/ˈaʊt.laɪn/', vi: 'vạch ra, phác thảo', example: 'The steps outlined in the memo take effect Monday.', exampleVi: 'Các bước được nêu trong thông báo sẽ có hiệu lực từ thứ Hai.' },
        { en: 'attending', ipa: '/əˈten.dɪŋ/', vi: 'tham dự', example: 'Delegates attending the morning session should sign in first.', exampleVi: 'Các đại biểu tham dự phiên sáng cần ký tên trước.' },
        { en: 'allocate', ipa: '/ˈæl.ə.keɪt/', vi: 'phân bổ', example: 'The funds allocated to training doubled this year.', exampleVi: 'Ngân sách phân bổ cho đào tạo năm nay đã tăng gấp đôi.' },
      ],
      patterns: [
        {
          en: 'The [applicants] [waiting in the lobby] [are next].',
          vi: 'Những [ứng viên] [đang đợi ở sảnh] [sẽ tới lượt tiếp theo].',
        },
        {
          en: 'The [guidelines] [published last week] [apply to all remote staff].',
          vi: 'Các [hướng dẫn] [được công bố tuần trước] [áp dụng cho toàn bộ nhân sự làm từ xa].',
        },
      ],
      pronunciation: [
        {
          sound: 'guidelines published · steps outlined',
          ipa: '/ˈɡaɪd.laɪnz ˈpʌb.lɪʃt · steps ˈaʊt.laɪnd/',
          tip: { vi: 'Đọc liền cụm danh từ + phân từ như một khối ý rồi mới ngắt nhẹ trước động từ chính.', en: 'Group the noun and participle together as one phrase before the main verb.' },
          example: 'The steps outlined in the memo... take effect Monday.',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Are the workshop materials ready for tomorrow’s seminar?' },
        { speaker: 'B', text: 'Almost. The slides prepared by the marketing team look super clean.' },
        { speaker: 'A', text: 'Great. What about the guests flying in from Da Nang?' },
        { speaker: 'B', text: 'Anyone arriving before nine can grab breakfast in the lounge.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm 2 câu quiz.', en: 'Listen and complete the 2 quiz items.' },
        { vi: 'Rút gọn câu: "The people who work upstairs are noisy" → đọc to đáp án.', en: 'Reduce "The people who work upstairs are noisy" aloud.' },
      ],
      voicePromptEn: 'The guidelines published last week apply to everyone working in the regional offices.',
      voicePromptVi: 'Các hướng dẫn được công bố tuần trước áp dụng cho tất cả những người làm việc ở văn phòng khu vực.',
      nextDayTeaser: { vi: 'Ngày 4: Tránh lỗi "dangling participle" (lệch chủ ngữ)!', en: 'Day 4: Avoiding dangling participles!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w270d3-q1',
            question: { vi: 'Ai đã chuẩn bị bộ slide cho hội thảo?', en: 'Who prepared the slides for the seminar?' },
            options: ['The marketing team', 'The guests from Da Nang', 'Speaker A'],
            correctIndex: 0,
            explanation: { vi: 'Người B nói: "The slides prepared by the marketing team look super clean."', en: 'The slides were prepared by the marketing team.' },
          },
          {
            id: 'w270d3-q2',
            question: { vi: 'Khách đến trước 9 giờ có thể làm gì?', en: 'What can guests arriving before nine do?' },
            options: ['Start the seminar early', 'Grab breakfast in the lounge', 'Pick up printed slides'],
            correctIndex: 1,
            explanation: { vi: 'Họ có thể dùng bữa sáng tại phòng chờ.', en: 'They can grab breakfast in the lounge.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'avoiding-dangling-participles',
      title: { vi: 'Tránh lỗi kinh điển: Lệch chủ ngữ (Dangling Participle)', en: 'Fixing Dangling Participles' },
      subtitle: { vi: 'Đảm bảo chủ ngữ chính khớp với hành động ở mệnh đề phân từ', en: 'Keep your participle subject crystal clear' },
      goal: {
        vi: 'Nhận diện và sửa lỗi "dangling participle" để câu văn B2 vừa ngắn gọn vừa chuẩn xác tuyệt đối.',
        en: 'Spot and fix dangling participles so reduced clauses stay grammatically airtight.',
      },
      intro: {
        vi: 'Lỗi rất hay gặp ở người học B2: "Walking down the street, the trees looked beautiful." (Nghe như... cái cây đang đi bộ!). Hãy luôn kiểm tra xem danh từ đứng ngay sau dấu phẩy có thực sự là người làm hành động đó không.',
        en: 'A classic B2 slip: "Walking down the street, the trees looked beautiful" (it sounds like the trees are walking!). Always match the main subject to the participle.',
      },
      vocab: [
        { en: 'ambiguous', ipa: '/æmˈbɪɡ.ju.əs/', vi: 'mơ hồ, dễ hiểu nhầm', example: 'When a participle dangles, the sentence becomes unintentionally ambiguous.', exampleVi: 'Khi phân từ bị lệch chủ ngữ, câu văn vô tình trở nên mơ hồ.' },
        { en: 'revise', ipa: '/rɪˈvaɪz/', vi: 'chỉnh sửa lại', example: 'Having spotted the mismatch, she revised the opening paragraph.', exampleVi: 'Phát hiện ra chỗ lệch, cô ấy sửa lại đoạn mở đầu.' },
        { en: 'on closer inspection', ipa: '/ɑːn ˈkloʊ.sɚ ɪnˈspek.ʃən/', vi: 'khi xem xét kỹ hơn', example: 'On closer inspection, the draft needed two quick fixes.', exampleVi: 'Khi xem kỹ hơn, bản nháp cần hai chỗ chỉnh nhỏ.' },
        { en: 'coherent', ipa: '/koʊˈhɪr.ənt/', vi: 'mạch lạc, chặt chẽ', example: 'Matching subjects keep your writing coherent.', exampleVi: 'Khớp chủ ngữ giúp bài viết của bạn mạch lạc.' },
      ],
      patterns: [
        {
          en: 'Walking into the café, [I noticed] [the aroma of fresh espresso]. (NOT: the aroma noticed...)',
          vi: 'Bước vào quán cà phê, [tôi nhận thấy] [hương cà phê mới pha].',
        },
        {
          en: 'Having reviewed the contract, [our lawyer] [suggested two edits].',
          vi: 'Sau khi rà soát hợp đồng, [luật sư của chúng tôi] [đề xuất hai điểm sửa].',
        },
      ],
      pronunciation: [
        {
          sound: 'ambiguous /æmˈbɪɡ.ju.əs/ · coherent /koʊˈhɪr.ənt/',
          ipa: '/æmˈbɪɡ.ju.əs · koʊˈhɪr.ənt/',
          tip: { vi: 'Nhấn BIG trong ambiguous; nhấn HIR trong coherent.', en: 'Stress BIG in ambiguous and HIR in coherent.' },
          example: 'ambiguous · coherent · revise',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Could you proofread my cover letter? Something in the first line feels off.' },
        { speaker: 'B', text: 'Sure! Look here: "Having studied economics, my internship taught me data analysis." That sounds like the internship studied economics!' },
        { speaker: 'A', text: 'Haha, good catch! Let me revise it to: "Having studied economics, I learned data analysis during my internship."' },
        { speaker: 'B', text: 'Much better—now it’s completely coherent.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm 2 câu quiz nhận diện câu đúng.', en: 'Listen and complete the 2 quiz items.' },
        { vi: 'Sửa câu sai: "Driving to work, a deer crossed the road."', en: 'Fix aloud: "Driving to work, a deer crossed the road."' },
      ],
      voicePromptEn: 'Having studied economics at university, I applied those analytical skills during my internship.',
      voicePromptVi: 'Sau khi học kinh tế ở đại học, tôi đã vận dụng kỹ năng phân tích đó trong kỳ thực tập.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói 2 phút kể chuyện du lịch/trải nghiệm dùng mệnh đề phân từ!', en: 'Day 5: 2-minute travel/experience story with participle clauses!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w270d4-q1',
            question: { vi: 'Câu gốc trong thư xin việc của người A mắc lỗi gì?', en: 'What was wrong with Speaker A’s original sentence?' },
            options: ['Wrong verb tense', 'Dangling participle—subject mismatch', 'Too informal'],
            correctIndex: 1,
            explanation: { vi: 'Chủ ngữ "my internship" không khớp với "Having studied economics".', en: 'The subject "my internship" didn’t match "Having studied economics".' },
          },
          {
            id: 'w270d4-q2',
            question: { vi: 'Người A sửa lại chủ ngữ chính thành gì?', en: 'How did Speaker A fix the main subject?' },
            options: ['Changed it to "I"', 'Removed the comma', 'Added "because"'],
            correctIndex: 0,
            explanation: { vi: 'Người A đổi chủ ngữ sau dấu phẩy thành "I".', en: 'Speaker A changed the subject after the comma to "I".' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'week270-monologue-travel-story',
      title: { vi: 'Tổng hợp: Kể chuyện mượt mà bằng Mệnh đề phân từ', en: 'Review: 2-Minute Narrative with Participles' },
      subtitle: { vi: 'Kết hợp V-ing, Having + V3, V3 bị động & rút gọn quan hệ', en: 'Blend active, perfect, passive, and reduced relative participles' },
      goal: {
        vi: 'Kể lại một trải nghiệm hoặc chuyến đi trong 90–120 giây với nhịp câu gọn, giàu hình ảnh chuẩn B2.',
        en: 'Tell a vivid 90–120 second story using participle clauses smoothly without dangling subjects.',
      },
      intro: {
        vi: 'Mệnh đề phân từ đặc biệt tỏa sáng khi kể chuyện hoặc mô tả địa điểm: giúp câu trôi chảy tự nhiên mà không bị lặp "and then... and then...".',
        en: 'Participle clauses shine in storytelling—replacing repetitive "and then..." chains with smooth, vivid transitions.',
      },
      vocab: [
        { en: 'tucked away', ipa: '/ˌtʌkt əˈweɪ/', vi: 'nằm ẩn mình, khuất nẻo', example: 'Tucked away in a quiet alley, the bookshop felt like another world.', exampleVi: 'Nằm ẩn mình trong con hẻm yên tĩnh, hiệu sách như một thế giới khác.' },
        { en: 'catch one’s breath', ipa: '/kætʃ wʌnz breθ/', vi: 'lấy lại hơi, dừng lại nghỉ một nhịp', example: 'Reaching the ridge, we paused to catch our breath.', exampleVi: 'Lên tới sống núi, chúng tôi dừng lại lấy hơi.' },
      ],
      patterns: [
        {
          en: '[Having climbed] [for two hours], [we] [were rewarded with a panoramic view].',
          vi: '[Sau khi leo] [suốt hai tiếng], [chúng tôi] [được đền đáp bằng khung cảnh toàn cảnh].',
        },
      ],
      pronunciation: [
        {
          sound: 'tucked away · panoramic',
          ipa: '/ˌtʌkt əˈweɪ · ˌpæn.əˈræm.ɪk/',
          tip: { vi: 'Nối "tucked_away" (/tʌk.təˈweɪ/); nhấn RAM trong panoramic.', en: 'Link "tucked away" smoothly; stress RAM in panoramic.' },
          example: 'tucked away · panoramic · catch our breath',
        },
      ],
      audioLines: [
        'Last autumn, I visited a small mountain town two hours north of the city.',
        'Arriving just after sunrise, I found the streets still wrapped in thin mist.',
        'Tucked away behind the old clock tower, a family-run bakery was already serving warm pastries.',
        'Having grabbed a coffee and a croissant, I followed a stone trail leading up the hillside.',
        'Reaching the lookout point, I joined a few hikers photographing the valley below.',
        'Built over a century ago, the wooden shelter at the top offered the most peaceful view of my year.',
      ],
      missionSteps: [
        { vi: 'Nghe bài mẫu 2 lần để cảm nhận nhịp kể chuyện gọn gàng.', en: 'Listen twice to feel the concise narrative rhythm.' },
        { vi: 'Tự kể 90 giây về một chuyến đi hoặc quán quen ấn tượng, dùng ít nhất 3 mệnh đề phân từ.', en: 'Speak for 90 seconds about a memorable trip or spot using at least 3 participle clauses.' },
      ],
      voicePromptEn: 'Tucked away behind the old square, the café served travelers arriving on the early train.',
      voicePromptVi: 'Nằm ẩn mình sau quảng trường cũ, quán cà phê phục vụ những du khách đến trên chuyến tàu sớm.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill rút gọn câu trong 5 giây!', en: 'Day 6: 5-second Participle Reduction Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'week270-speed-drill',
      title: { vi: 'Phản xạ nhanh: Mệnh đề phân từ', en: 'Speed Drill: Participle Clauses' },
      subtitle: { vi: 'Rút gọn câu dài thành câu phân từ trong 5 giây', en: 'Condense wordy clauses into crisp participles in 5 seconds' },
      goal: {
        vi: 'Phản xạ rút gọn nhanh các mệnh đề thời gian, nguyên nhân, bị động và quan hệ.',
        en: 'Rapidly condense time, reason, passive, and relative clauses into participles.',
      },
      intro: {
        vi: 'Nghe/đọc câu đầy đủ và rút gọn ngay bằng V-ing, Having + V3, hoặc V3 bị động—nhớ giữ đúng chủ ngữ!',
        en: 'Condense each prompt using V-ing, Having + V3, or a past participle—keeping the main subject aligned!',
      },
      vocab: [
        { en: 'condense', ipa: '/kənˈdens/', vi: 'cô đọng, rút gọn lại', example: 'Participles help you condense long explanations.', exampleVi: 'Phân từ giúp bạn cô đọng những lời giải thích dài dòng.' },
      ],
      patterns: [
        {
          en: 'After I checked... → Having checked... / Because it was designed... → Designed...',
          vi: 'Sau khi kiểm tra... → Having checked... / Vì được thiết kế... → Designed...',
        },
      ],
      pronunciation: [
        {
          sound: 'Having checked · Designed for',
          ipa: '/ˈhæv.ɪŋ tʃekt · dɪˈzaɪnd fɔːr/',
          tip: { vi: 'Bật nhẹ âm cuối -ed/-t trước khi ngắt nhịp ở dấu phẩy.', en: 'Keep the final -t/-d audible before pausing at the comma.' },
          example: 'Having checked · Designed for · Waiting outside',
        },
      ],
      audioLines: [
        'Having locked the office, we headed straight to dinner!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành cả 5 câu Speed Drill đúng chủ ngữ.', en: 'Complete all 5 Speed Drill reductions with matching subjects.' },
      ],
      voicePromptEn: 'Designed for busy commuters, the app summarizes daily news in three minutes.',
      voicePromptVi: 'Được thiết kế cho người đi làm bận rộn, ứng dụng tóm tắt tin tức hằng ngày trong ba phút.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai hướng dẫn viên giới thiệu bảo tàng/khu phố cổ!', en: 'Day 7: Role-play guiding a visitor through a historic district!' },
      speedDrill: [
        {
          id: 'w270-sd1',
          questionEn: 'Condense: "After she had saved enough money, Ana booked a flight to Lisbon."',
          questionVi: 'Rút gọn: "After she had saved enough money, Ana booked a flight to Lisbon."',
          responseSeconds: 5,
          modelAnswerEn: 'Having saved enough money, Ana booked a flight to Lisbon.',
          hintVi: 'Dùng "Having + V3".',
        },
        {
          id: 'w270-sd2',
          questionEn: 'Condense: "Because he didn’t know the local language, he used a translation app."',
          questionVi: 'Rút gọn: "Because he didn’t know the local language, he used a translation app."',
          responseSeconds: 5,
          modelAnswerEn: 'Not knowing the local language, he used a translation app.',
          hintVi: 'Dùng "Not + V-ing".',
        },
        {
          id: 'w270-sd3',
          questionEn: 'Condense: "Because it was founded in 1995, the studio has decades of experience."',
          questionVi: 'Rút gọn: "Because it was founded in 1995, the studio has decades of experience."',
          responseSeconds: 5,
          modelAnswerEn: 'Founded in 1995, the studio has decades of experience.',
          hintVi: 'Bắt đầu bằng "Founded in 1995,...".',
        },
        {
          id: 'w270-sd4',
          questionEn: 'Condense: "The passengers who are waiting at Gate 4 will board soon."',
          questionVi: 'Rút gọn: "The passengers who are waiting at Gate 4 will board soon."',
          responseSeconds: 4,
          modelAnswerEn: 'The passengers waiting at Gate 4 will board soon.',
          hintVi: 'Bỏ "who are".',
        },
        {
          id: 'w270-sd5',
          questionEn: 'Condense: "The emails that were flagged yesterday have been answered."',
          questionVi: 'Rút gọn: "The emails that were flagged yesterday have been answered."',
          responseSeconds: 5,
          modelAnswerEn: 'The emails flagged yesterday have been answered.',
          hintVi: 'Bỏ "that were".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week270-roleplay',
      title: { vi: 'Nhập vai: Giới thiệu khu phố cổ & Bảo tàng', en: 'Role-Play: Guiding a Visitor Through a Historic Quarter' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng du khách Daniel', en: '8-turn walking tour with visitor Daniel' },
      goal: {
        vi: 'Giới thiệu lịch sử, kiến trúc và quán xá địa phương tự nhiên bằng các mệnh đề phân từ.',
        en: 'Describe local history, architecture, and spots smoothly using participle clauses.',
      },
      intro: {
        vi: 'Daniel lần đầu ghé thăm thành phố bạn và nhờ bạn dẫn đi dạo khu phố cổ. Hãy dùng các mệnh đề phân từ để kể chuyện lịch sử và gợi ý chỗ ăn uống thật cuốn hút.',
        en: 'Daniel is visiting your city for the first time. Walk him through the old quarter using concise, vivid participle clauses.',
      },
      vocab: [
        { en: 'landmark', ipa: '/ˈlænd.mɑːrk/', vi: 'địa danh biểu tượng', example: 'Restored in 2018, this clock tower is our best-known landmark.', exampleVi: 'Được trùng tu năm 2018, tháp đồng hồ này là địa danh nổi tiếng nhất của chúng tôi.' },
      ],
      patterns: [
        {
          en: 'Built in [year], [landmark]... / Visitors [walking past] often...',
          vi: 'Được xây năm [năm], [địa danh]... / Du khách [đi ngang qua] thường...',
        },
      ],
      pronunciation: [
        {
          sound: 'Restored · Tucked away · Having walked',
          ipa: '/rɪˈstɔːrd · ˌtʌkt əˈweɪ · ˈhæv.ɪŋ wɔːkt/',
          tip: { vi: 'Ngắt nhịp nhẹ ở dấu phẩy để lời giới thiệu nghe như hướng dẫn viên chuyên nghiệp.', en: 'Pause cleanly at commas so your tour sounds poised and engaging.' },
          example: 'Restored in 2018 · Tucked away · Having walked',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'This square is gorgeous! When was that arched hall built?' },
        { speaker: 'B', text: 'Built in 1895, it served as a spice market before being restored as a cultural center.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Daniel và tự đánh giá.', en: 'Complete the 8-turn role-play with Daniel and self-rate.' },
      ],
      voicePromptEn: 'Built in 1895, the arched hall served as a spice market before becoming a cultural center.',
      voicePromptVi: 'Được xây năm 1895, hội trường mái vòm từng là chợ gia vị trước khi trở thành trung tâm văn hóa.',
      nextDayTeaser: { vi: 'Tuần 271: Bị động tường thuật (It is believed that / is expected to)!', en: 'Week 271: Passive Reporting Structures!' },
      rolePlay: {
        scenario: { vi: 'Dẫn du khách Daniel tham quan khu phố cổ và giới thiệu địa danh, quán xá.', en: 'Walking tour of the historic quarter with visitor Daniel.' },
        partnerName: 'Daniel',
        learnerRole: 'Người bạn địa phương (Local Host)',
        lines: [
          { speaker: 'partner', en: 'Thanks for showing me around! That stone bridge over there looks ancient—what’s its story?', vi: 'Cảm ơn đã dẫn mình đi dạo nhé! Cây cầu đá đằng kia trông cổ kính quá—câu chuyện của nó là gì thế?' },
          { speaker: 'learner', en: 'Built in the seventeenth century, it survived several floods and still carries foot traffic today.', vi: 'Được xây vào thế kỷ 17, cây cầu đã vượt qua nhiều trận lũ và đến nay vẫn phục vụ người đi bộ.', hint: { vi: 'Mở đầu bằng phân từ bị động "Built in...".', en: 'Open with a past participle clause ("Built in...").' } },
          { speaker: 'partner', en: 'Amazing! And why are so many people lining up outside that corner shop?', vi: 'Tuyệt thật! Còn sao mọi người xếp hàng đông thế trước cửa hàng góc phố kia?' },
          { speaker: 'learner', en: 'Featured in a travel documentary last year, that bakery sells the best sesame pastries in town.', vi: 'Được giới thiệu trong một phim tài liệu du lịch năm ngoái, tiệm bánh đó bán món bánh mè ngon nhất thành phố.', hint: { vi: 'Dùng phân từ bị động "Featured in...".', en: 'Use "Featured in...".' } },
          { speaker: 'partner', en: 'Let’s grab one later! By the way, is there a quieter spot to rest our feet?', vi: 'Lát nữa ghé mua thử nhé! À, có chỗ nào yên tĩnh hơn để nghỉ chân không?' },
          { speaker: 'learner', en: 'Yes—tucked away behind the museum, there’s a garden café overlooking the lotus pond.', vi: 'Có chứ—nằm ẩn mình phía sau bảo tàng có một quán cà phê sân vườn nhìn ra hồ sen.', hint: { vi: 'Dùng "tucked away" và rút gọn quan hệ "overlooking...".', en: 'Use "tucked away" and "overlooking...".' } },
          { speaker: 'partner', en: 'Sounds ideal. Having walked six kilometers already, I could really use an iced tea!', vi: 'Nghe lý tưởng quá. Đi bộ 6 cây số rồi, mình rất cần một ly trà đá!', },
          { speaker: 'learner', en: 'Not wanting to rush you, we can sit there for an hour and watch the sunset.', vi: 'Không muốn giục bạn đâu, tụi mình có thể ngồi đó cả tiếng ngắm hoàng hôn luôn.', hint: { vi: 'Dùng phủ định "Not wanting to...".', en: 'Use negative participle "Not wanting to...".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w270-c1', label: { vi: 'Dùng đúng phân từ chủ động, bị động & hoàn thành', en: 'Accurate active, passive & perfect participles' }, description: { vi: 'Áp dụng "Built in...", "Featured in...", "Not wanting..." chuẩn xác.', en: 'Used varied participle clauses naturally.' }, maxPoints: 5 },
        { id: 'w270-c2', label: { vi: 'Không mắc lỗi lệch chủ ngữ', en: 'No dangling participles' }, description: { vi: 'Chủ ngữ chính khớp hoàn toàn với mệnh đề phân từ.', en: 'Main clause subjects matched every participle.' }, maxPoints: 5 },
        { id: 'w270-c3', label: { vi: 'Ngắt nhịp & phát âm âm cuối rõ', en: 'Clean comma pauses & endings' }, description: { vi: 'Phát âm rõ -ed/-t và ngắt nhịp kể chuyện tự nhiên.', en: 'Clear -ed/-t endings and engaging tour pacing.' }, maxPoints: 5 },
      ],
    },
  ],
});

const WEEK_271 = buildWeekLessons({
  weekNumber: 271,
  level: 'Level B1→B2',
  weekTitleVi: 'Bị động tường thuật: It is believed that / is expected to',
  weekTitleEn: 'Passive Reporting Structures',
  days: [
    {
      dayNumber: 1,
      slug: 'impersonal-it-is-said-that',
      title: { vi: 'Tường thuật khách quan: It is believed / reported that…', en: 'Impersonal Reporting: It is believed that…' },
      subtitle: { vi: 'Truyền đạt tin đồn, báo cáo, nhận định chung một cách khách quan', en: 'Report widely held beliefs, forecasts, and news neutrally' },
      goal: {
        vi: 'Dùng "It is said / believed / reported / expected that..." để trình bày thông tin khách quan chuẩn văn phong tin tức và học thuật B2.',
        en: 'Use "It is + past participle + that..." to report news, consensus, and forecasts neutrally.',
      },
      intro: {
        vi: 'Thay vì nói "People say that..." hay "Someone reported that...", tiếng Anh B2 dùng bị động tường thuật không ngôi: "It is widely believed that..." để giữ giọng văn trung lập, chuyên nghiệp.',
        en: 'Instead of vague "People say that...", B2 English uses impersonal passive reporting ("It is widely believed that...") to sound objective and authoritative.',
      },
      vocab: [
        { en: 'widely believed', ipa: '/ˈwaɪd.li bɪˈliːvd/', vi: 'được nhiều người tin rằng', example: 'It is widely believed that early sleep improves memory.', exampleVi: 'Người ta tin rộng rãi rằng ngủ sớm giúp cải thiện trí nhớ.' },
        { en: 'anticipate', ipa: '/ænˈtɪs.ə.peɪt/', vi: 'dự đoán, lường trước', example: 'It is anticipated that passenger numbers will rise this summer.', exampleVi: 'Dự kiến lượng hành khách sẽ tăng vào mùa hè này.' },
        { en: 'allege', ipa: '/əˈledʒ/', vi: 'cáo buộc (chưa chứng minh)', example: 'It is alleged that the firm concealed safety data.', exampleVi: 'Có cáo buộc rằng công ty đã che giấu dữ liệu an toàn.' },
        { en: 'consensus', ipa: '/kənˈsen.səs/', vi: 'sự đồng thuận', example: 'It is generally agreed that remote work is here to stay.', exampleVi: 'Mọi người nhìn chung đồng thuận rằng làm việc từ xa sẽ tiếp tục tồn tại.' },
      ],
      patterns: [
        {
          en: 'It is [widely believed] that [urban green spaces] [reduce stress].',
          vi: '[Người ta tin rộng rãi] rằng [không gian xanh đô thị] [giúp giảm căng thẳng].',
        },
        {
          en: 'It is [expected] that [the new policy] [will take effect in October].',
          vi: '[Dự kiến] rằng [chính sách mới] [sẽ có hiệu lực vào tháng Mười].',
        },
      ],
      pronunciation: [
        {
          sound: 'anticipate /ænˈtɪs.ə.peɪt/ · allege /əˈledʒ/',
          ipa: '/ænˈtɪs.ə.peɪt · əˈledʒ/',
          tip: { vi: 'Nhấn âm 2 TIS trong anticipate; nhấn LEDGE trong allege.', en: 'Stress TIS in anticipate and LEDGE in allege.' },
          example: 'It is anticipated that · It is widely believed that',
        },
      ],
      audioLines: [
        'It is widely believed that cities with walkable neighborhoods enjoy stronger local economies.',
        'In our latest transport bulletin, it is expected that the express rail will cut travel times by a third.',
        'However, it is also reported that construction costs have risen slightly since spring.',
        'Overall, it is generally agreed that the long-term benefits outweigh the short-term disruption.',
      ],
      missionSteps: [
        { vi: 'Nghe 4 câu bản tin và chú ý cụm trạng từ đi kèm (widely, generally).', en: 'Listen to the 4 bulletin lines, noting adverbs like "widely" and "generally".' },
        { vi: 'Thu âm 2 câu dự báo hoặc nhận định chung dùng "It is believed/expected that...".', en: 'Record 2 objective statements with "It is believed/expected that...".' },
      ],
      voicePromptEn: 'It is widely believed that walkable neighborhoods improve both public health and local business.',
      voicePromptVi: 'Người ta tin rộng rãi rằng các khu phố dễ đi bộ giúp cải thiện cả sức khỏe cộng đồng lẫn kinh doanh địa phương.',
      nextDayTeaser: { vi: 'Ngày 2: Chuyển chủ ngữ lên đầu (Subject + is expected to + V)!', en: 'Day 2: Personal passive reporting (Subject + is expected to + V)!' },
    },
    {
      dayNumber: 2,
      slug: 'personal-passive-subject-to-infinitive',
      title: { vi: 'Chuyển chủ ngữ: S + is expected / thought to…', en: 'Subject + Passive Reporting + to-Infinitive' },
      subtitle: { vi: 'The economy is expected to grow / She is said to speak...', en: 'Put the key topic first for sharper B2 headlines and speech' },
      goal: {
        vi: 'Chuyển đổi mượt mà giữa "It is + V3 + that S + V" và "S + is/are + V3 + to + V" (hoặc to be V-ing).',
        en: 'Transform "It is said that..." into "Subject + is said to + V / to be V-ing" accurately.',
      },
      intro: {
        vi: 'Khi muốn đưa nhân vật hoặc chủ đề chính lên đầu câu cho gọn và trực diện hơn, tiếng Anh dùng: "The new CEO is expected to announce..." thay cho "It is expected that the new CEO will announce...".',
        en: 'To put the main topic front and center, shift from "It is expected that the CEO will..." to "The CEO is expected to...".',
      },
      vocab: [
        { en: 'rumored', ipa: '/ˈruː.mɚd/', vi: 'được đồn đại là', example: 'The café is rumored to be opening a second branch downtown.', exampleVi: 'Quán cà phê được đồn là sắp mở chi nhánh thứ hai ở trung tâm.' },
        { en: 'estimate', ipa: '/ˈes.tə.meɪt/', vi: 'ước tính', example: 'Around two thousand runners are estimated to join the marathon.', exampleVi: 'Khoảng 2.000 vận động viên được ước tính sẽ tham gia giải chạy.' },
        { en: 'unveil', ipa: '/ʌnˈveɪl/', vi: 'tiết lộ, ra mắt chính thức', example: 'The company is expected to unveil its electric van next month.', exampleVi: 'Công ty dự kiến sẽ ra mắt dòng xe tải điện vào tháng tới.' },
        { en: 'consider', ipa: '/kənˈsɪd.ɚ/', vi: 'được xem là, cân nhắc', example: 'This neighborhood is considered to be the safest in the city.', exampleVi: 'Khu phố này được xem là an toàn nhất thành phố.' },
      ],
      patterns: [
        {
          en: '[The festival] is [expected to attract] [over fifty thousand visitors].',
          vi: '[Lễ hội] [được kỳ vọng sẽ thu hút] [hơn 50.000 lượt khách].',
        },
        {
          en: '[They] are [rumored to be negotiating] [a joint venture].',
          vi: '[Họ] [được đồn là đang đàm phán] [một liên doanh].',
          note: { vi: 'Dùng "to be + V-ing" khi hành động đang diễn ra ở hiện tại.', en: 'Use "to be + V-ing" for an ongoing action.' },
        },
      ],
      pronunciation: [
        {
          sound: 'rumored to /ˈruː.mɚd tə/ · expected to /ɪkˈspek.tɪd tə/',
          ipa: '/ˈruː.mɚd tə · ɪkˈspek.tɪd tə/',
          tip: { vi: 'Đọc nhẹ "to" thành /tə/ và nối mượt vào động từ phía sau.', en: 'Reduce "to" to /tə/ and link smoothly into the infinitive.' },
          example: 'expected to unveil · rumored to be negotiating',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Did you hear the news about the downtown tech hub?' },
        { speaker: 'B', text: 'A little—the city is expected to unveil the final blueprint this Friday.' },
        { speaker: 'A', text: 'Nice! Two local universities are also rumored to be setting up AI labs there.' },
        { speaker: 'B', text: 'That makes sense. The project is estimated to create over a thousand jobs.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và làm 2 câu quiz.', en: 'Listen to the dialogue and complete 2 quiz items.' },
        { vi: 'Đổi câu "It is expected that ticket prices will drop" sang dạng chủ ngữ cá nhân.', en: 'Transform "It is expected that ticket prices will drop" aloud.' },
      ],
      voicePromptEn: 'The city is expected to unveil the new transit plan, which is estimated to cut commute times.',
      voicePromptVi: 'Thành phố dự kiến sẽ công bố kế hoạch giao thông mới, ước tính giúp giảm thời gian đi lại.',
      nextDayTeaser: { vi: 'Ngày 3: Tường thuật chuyện đã qua với "to have + V3"!', en: 'Day 3: Reporting past events with "to have + V3"!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w271d2-q1',
            question: { vi: 'Thành phố dự kiến làm gì vào thứ Sáu này?', en: 'What is the city expected to do this Friday?' },
            options: ['Close the downtown hub', 'Unveil the final blueprint', 'Hire two thousand engineers'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói: "the city is expected to unveil the final blueprint this Friday."', en: 'The city is expected to unveil the final blueprint this Friday.' },
          },
          {
            id: 'w271d2-q2',
            question: { vi: 'Hai trường đại học địa phương được đồn là đang làm gì?', en: 'What are two local universities rumored to be doing?' },
            options: ['Setting up AI labs there', 'Selling the building', 'Moving to another city'],
            correctIndex: 0,
            explanation: { vi: 'Họ được đồn là đang lập các phòng thí nghiệm AI tại đó.', en: 'They are rumored to be setting up AI labs there.' },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'reporting-past-events-to-have-done',
      title: { vi: 'Tường thuật quá khứ: is believed to have + V3', en: 'Reporting Past Events: to have + V3' },
      subtitle: { vi: 'The manuscript is thought to have been written in 1450', en: 'Report historical facts and past actions objectively' },
      goal: {
        vi: 'Dùng "to have + V3" (chủ động) và "to have been + V3" (bị động) sau động từ tường thuật để chỉ hành động xảy ra trước thời điểm nói.',
        en: 'Use "to have + V3" and "to have been + V3" to report completed past actions.',
      },
      intro: {
        vi: 'Khi sự việc được tường thuật đã xảy ra trong quá khứ (ví dụ: một phát hiện khảo cổ hay một sự cố hôm qua), ta không dùng "to + V" mà lùi thời gian bằng "to have + V3" (hoặc "to have been + V3" nếu là bị động).',
        en: 'When the reported event happened in the past, use the perfect infinitive: "is believed to have escaped" (active) or "is thought to have been built" (passive).',
      },
      vocab: [
        { en: 'originate', ipa: '/əˈrɪdʒ.ə.neɪt/', vi: 'bắt nguồn từ', example: 'The recipe is thought to have originated in central Vietnam.', exampleVi: 'Công thức này được cho là bắt nguồn từ miền Trung Việt Nam.' },
        { en: 'date back to', ipa: '/deɪt bæk tuː/', vi: 'có niên đại từ', example: 'The pottery is believed to date back to the Bronze Age.', exampleVi: 'Đồ gốm này được tin là có niên đại từ thời Đồ Đồng.' },
        { en: 'trigger', ipa: '/ˈtrɪɡ.ɚ/', vi: 'gây ra, kích hoạt', example: 'A faulty sensor is thought to have triggered the alarm.', exampleVi: 'Một cảm biến lỗi được cho là đã kích hoạt chuông báo động.' },
        { en: 'abandon', ipa: '/əˈbæn.dən/', vi: 'bỏ hoang, từ bỏ', example: 'The village is believed to have been abandoned after a drought.', exampleVi: 'Ngôi làng được tin là đã bị bỏ hoang sau một trận hạn hán.' },
      ],
      patterns: [
        {
          en: '[The fire] is [believed to have started] [in the storage room].',
          vi: '[Đám cháy] [được cho là đã bùng phát] [từ phòng kho].',
        },
        {
          en: '[The statue] is [thought to have been carved] [over five hundred years ago].',
          vi: '[Bức tượng] [được cho là đã được tạc] [cách đây hơn 500 năm].',
        },
      ],
      pronunciation: [
        {
          sound: 'to have /təv/ · to have been /təv bɪn/',
          ipa: '/təv · təv bɪn/',
          tip: { vi: 'Rút gọn "to have" thành /təv/ nhẹ nhàng, nhấn vào động từ V3 phía sau.', en: 'Blend "to have" into /təv/ and stress the past participle.' },
          example: 'thought to have originated · believed to have been abandoned',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Look at these ceramic bowls in the museum—they’re remarkably intact.' },
        { speaker: 'B', text: 'Yes! According to the plaque, they’re believed to have been traded along maritime routes.' },
        { speaker: 'A', text: 'How old are they?' },
        { speaker: 'B', text: 'The kiln itself is thought to have operated in the fourteenth century before being abandoned.' },
      ],
      missionSteps: [
        { vi: 'Nghe hội thoại và trả lời 2 câu quiz.', en: 'Listen and complete the 2 quiz questions.' },
        { vi: 'Đọc to câu bị động quá khứ: "The temple is thought to have been built in 1620."', en: 'Read aloud: "The temple is thought to have been built in 1620."' },
      ],
      voicePromptEn: 'The ceramic bowls are believed to have been traded along maritime routes centuries ago.',
      voicePromptVi: 'Những chiếc bát gốm này được tin là đã được giao thương qua các tuyến đường biển từ nhiều thế kỷ trước.',
      nextDayTeaser: { vi: 'Ngày 4: Đọc & bình luận tin tức bằng bị động tường thuật!', en: 'Day 4: Reporting news & trends neutrally!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w271d3-q1',
            question: { vi: 'Những chiếc bát gốm được tin là đã lưu thông qua đâu?', en: 'How are the ceramic bowls believed to have been traded?' },
            options: ['Along maritime routes', 'By mountain caravans', 'Only inside the capital'],
            correctIndex: 0,
            explanation: { vi: 'Bảng thông tin ghi chúng được giao thương qua các tuyến đường biển.', en: 'They are believed to have been traded along maritime routes.' },
          },
          {
            id: 'w271d3-q2',
            question: { vi: 'Lò gốm được cho là đã hoạt động vào thế kỷ nào?', en: 'When is the kiln thought to have operated?' },
            options: ['The 11th century', 'The 14th century', 'The 19th century'],
            correctIndex: 1,
            explanation: { vi: 'Người B nói: "thought to have operated in the fourteenth century."', en: 'It is thought to have operated in the 14th century.' },
          },
        ],
      },
    },
    {
      dayNumber: 4,
      slug: 'distancing-and-hedging-in-journalism',
      title: { vi: 'Giữ khoảng cách khách quan trong tin tức & báo cáo', en: 'Journalistic Hedging & Neutrality' },
      subtitle: { vi: 'There is said to be… / It has been suggested that…', en: 'Avoid overstating unverified claims in formal contexts' },
      goal: {
        vi: 'Dùng "There is said/thought to be..." và "It has been suggested/claimed that..." để đưa tin thận trọng, không khẳng định bừa.',
        en: 'Use "There is said to be..." and "It has been suggested that..." for cautious, balanced reporting.',
      },
      intro: {
        vi: 'Khi bạn chưa thể tự kiểm chứng một con số hay tin đồn (ví dụ: thị trường nhà đất hoặc chính sách sắp tới), cấu trúc "There is thought to be..." và "It has been reported that..." giúp bạn truyền đạt thông tin mà vẫn bảo vệ độ tin cậy của mình.',
        en: 'When facts aren’t yet verified, hedging with "There is thought to be..." or "It has been suggested that..." protects your credibility.',
      },
      vocab: [
        { en: 'unverified', ipa: '/ˌʌnˈver.ə.faɪd/', vi: 'chưa được kiểm chứng', example: 'Be careful when repeating unverified claims.', exampleVi: 'Hãy cẩn trọng khi nhắc lại những tuyên bố chưa được kiểm chứng.' },
        { en: 'shortfall', ipa: '/ˈʃɔːrt.fɔːl/', vi: 'sự thiếu hụt', example: 'There is expected to be a slight shortfall in seasonal staff.', exampleVi: 'Dự kiến sẽ có sự thiếu hụt nhẹ về nhân sự thời vụ.' },
        { en: 'preliminary', ipa: '/prɪˈlɪm.ə.ner.i/', vi: 'sơ bộ, ban đầu', example: 'Preliminary data is said to show promising results.', exampleVi: 'Dữ liệu sơ bộ được cho là cho thấy những kết quả khả quan.' },
        { en: 'skepticism', ipa: '/ˈskep.tə.sɪ.zəm/', vi: 'sự hoài nghi', example: 'The announcement was met with some skepticism.', exampleVi: 'Thông báo vấp phải một số sự hoài nghi.' },
      ],
      patterns: [
        {
          en: 'There is [thought to be] [a growing gap] between [supply and demand].',
          vi: '[Người ta cho rằng đang có] [khoảng cách ngày càng lớn] giữa [cung và cầu].',
        },
        {
          en: 'It has been [suggested] that [the deadline] [could be extended].',
          vi: '[Có ý kiến cho rằng] [hạn chót] [có thể được gia hạn].',
        },
      ],
      pronunciation: [
        {
          sound: 'preliminary /prɪˈlɪm.ə.ner.i/ · skepticism /ˈskep.tə.sɪ.zəm/',
          ipa: '/prɪˈlɪm.ə.ner.i · ˈskep.tə.sɪ.zəm/',
          tip: { vi: 'Nhấn LIM trong preliminary; nhấn SKEP trong skepticism.', en: 'Stress LIM in preliminary and SKEP in skepticism.' },
          example: 'preliminary · skepticism · shortfall',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Have you seen the preliminary figures for this year’s renewable energy output?' },
        { speaker: 'B', text: 'Yes, though it’s wise to stay cautious. There is said to be a gap in how two regions count solar rooftops.' },
        { speaker: 'A', text: 'Oh, really? So the record numbers might be revised?' },
        { speaker: 'B', text: 'Possibly. It has been suggested that an independent audit will clarify everything next month.' },
      ],
      missionSteps: [
        { vi: 'Nghe đoạn trao đổi và trả lời 2 câu quiz.', en: 'Listen to the exchange and answer 2 quiz questions.' },
        { vi: 'Tập nói 1 câu bắt đầu bằng "There is expected to be...".', en: 'Practice 1 sentence starting with "There is expected to be...".' },
      ],
      voicePromptEn: 'There is said to be a slight shortfall in seasonal staff, though preliminary figures are still unverified.',
      voicePromptVi: 'Người ta nói có sự thiếu hụt nhẹ nhân sự thời vụ, dù số liệu sơ bộ vẫn chưa được kiểm chứng.',
      nextDayTeaser: { vi: 'Ngày 5: Bài nói 2 phút tổng hợp tin tức & xu hướng khách quan!', en: 'Day 5: 2-minute objective news & trend briefing!' },
      listeningQuiz: {
        instruction: { vi: 'Chọn đáp án đúng.', en: 'Choose the correct answer.' },
        items: [
          {
            id: 'w271d4-q1',
            question: { vi: 'Vì sao người B khuyên nên thận trọng với số liệu sơ bộ?', en: 'Why does Speaker B advise caution about the preliminary figures?' },
            options: ['There is said to be a counting gap between two regions', 'The report was leaked', 'Solar output dropped'],
            correctIndex: 0,
            explanation: { vi: 'Có sự chênh lệch trong cách hai khu vực thống kê điện mặt trời áp mái.', en: 'There is said to be a gap in how two regions count solar rooftops.' },
          },
          {
            id: 'w271d4-q2',
            question: { vi: 'Điều gì được đề xuất sẽ diễn ra vào tháng tới?', en: 'What has been suggested for next month?' },
            options: ['A new tax', 'An independent audit', 'Closing two plants'],
            correctIndex: 1,
            explanation: { vi: 'Có thông tin cho rằng một cuộc kiểm toán độc lập sẽ làm rõ mọi thứ vào tháng tới.', en: 'An independent audit has been suggested for next month.' },
          },
        ],
      },
    },
    {
      dayNumber: 5,
      slug: 'week271-monologue-news-briefing',
      title: { vi: 'Tổng hợp: Điểm tin khách quan trong 2 phút', en: 'Review: 2-Minute Objective Briefing' },
      subtitle: { vi: 'Kết hợp It is said that, S is expected to & to have + V3', en: 'Deliver a polished news or market briefing using passive reporting' },
      goal: {
        vi: 'Trình bày bản tin ngắn 90–120 giây một cách trung lập, cân bằng giữa dự báo tương lai và thông tin quá khứ.',
        en: 'Deliver a 90–120 second neutral briefing balancing future forecasts and past reports.',
      },
      intro: {
        vi: 'Hãy đóng vai biên tập viên hoặc chuyên viên phân tích trình bày bản cập nhật ngắn: dùng đủ cả 3 dạng bị động tường thuật đã học trong tuần.',
        en: 'Step into the role of a correspondent or analyst: blend impersonal, personal, and past-infinitive reporting structures smoothly.',
      },
      vocab: [
        { en: 'roll out', ipa: '/roʊl aʊt/', vi: 'triển khai đồng loạt', example: 'The bike-share program is expected to roll out across five districts.', exampleVi: 'Chương trình chia sẻ xe đạp dự kiến sẽ triển khai trên năm quận.' },
        { en: 'spur', ipa: '/spɝː/', vi: 'thúc đẩy, kích thích', example: 'The grant is believed to have spurred dozens of local startups.', exampleVi: 'Khoản tài trợ được tin là đã thúc đẩy hàng chục công ty khởi nghiệp địa phương.' },
      ],
      patterns: [
        {
          en: 'It is [reported] that... / [Subject] is [expected to]... / [Subject] is [believed to have]...',
          vi: 'Có báo cáo rằng... / [Chủ thể] dự kiến sẽ... / [Chủ thể] được tin là đã...',
        },
      ],
      pronunciation: [
        {
          sound: 'roll out · spur · bulletin',
          ipa: '/roʊl aʊt · spɝː · ˈbʊl.ə.tɪn/',
          tip: { vi: 'Giữ nhịp đọc tin tức đều đặn, dứt khoát và rõ ràng.', en: 'Keep a crisp, steady broadcast cadence.' },
          example: 'roll out · spur · widely believed',
        },
      ],
      audioLines: [
        'Good morning—here is a quick briefing on this week’s urban mobility updates.',
        'First, the city’s electric bus fleet is expected to expand by forty vehicles before autumn.',
        'It is widely believed that quieter buses have already encouraged more commuters to leave cars at home.',
        'Meanwhile, a pilot bike-share lane is thought to have reduced minor traffic delays by fifteen percent.',
        'There is also rumored to be a new night-shuttle route linking the university district to the main station.',
        'Overall, it has been suggested that final approval will be announced early next month.',
      ],
      missionSteps: [
        { vi: 'Nghe bản tin mẫu 2 lần, chú ý giọng điệu khách quan.', en: 'Listen to the sample briefing twice, noting the neutral tone.' },
        { vi: 'Tự đọc hoặc nói 90 giây một bản tin ngắn về công nghệ, giáo dục hoặc thành phố bạn.', en: 'Deliver a 90-second briefing on a local, tech, or education update.' },
      ],
      voicePromptEn: 'The electric bus fleet is expected to expand, and the pilot lane is thought to have reduced delays.',
      voicePromptVi: 'Đội xe buýt điện dự kiến sẽ mở rộng, và làn đường thí điểm được cho là đã giảm ùn tắc.',
      nextDayTeaser: { vi: 'Ngày 6: Speed Drill chuyển đổi bị động tường thuật trong 5 giây!', en: 'Day 6: 5-second Passive Reporting Speed Drill!' },
    },
    {
      dayNumber: 6,
      slug: 'week271-speed-drill',
      title: { vi: 'Phản xạ nhanh: Bị động tường thuật', en: 'Speed Drill: Passive Reporting' },
      subtitle: { vi: 'Chuyển câu chủ động sang bị động tường thuật trong 5 giây', en: 'Convert active rumors and forecasts into passive reporting in 5 seconds' },
      goal: {
        vi: 'Phản xạ nhanh giữa "It is + V3 + that...", "S + is + V3 + to + V" và "to have + V3".',
        en: 'Switch rapidly between impersonal, personal, and past-infinitive reporting.',
      },
      intro: {
        vi: 'Chuyển nhanh các câu tin tức bình thường sang văn phong báo cáo khách quan!',
        en: 'Upgrade each everyday statement into crisp, objective B2 reporting!',
      },
      vocab: [
        { en: 'reputable', ipa: '/ˈrep.jə.tə.bəl/', vi: 'có uy tín', example: 'Always rely on reputable sources.', exampleVi: 'Luôn dựa vào các nguồn tin có uy tín.' },
      ],
      patterns: [
        {
          en: 'People say X does Y → X is said to do Y / People think X did Y → X is thought to have done Y.',
          vi: 'Người ta nói X làm Y → X is said to do Y / Người ta nghĩ X đã làm Y → X is thought to have done Y.',
        },
      ],
      pronunciation: [
        {
          sound: 'is said to · is thought to have',
          ipa: '/ɪz ˈsed tə · ɪz ˈθɔːt təv/',
          tip: { vi: 'Đọc gọn "to" (/tə/) và "to have" (/təv/).', en: 'Keep "to" (/tə/) and "to have" (/təv/) light and connected.' },
          example: 'is said to · is thought to have',
        },
      ],
      audioLines: [
        'The new café is rumored to serve the best cold brew in the neighborhood!',
      ],
      missionSteps: [
        { vi: 'Hoàn thành cả 5 câu Speed Drill đúng thì nguyên mẫu (to V / to have V3).', en: 'Complete all 5 Speed Drill prompts with accurate infinitive forms.' },
      ],
      voicePromptEn: 'The ancient manuscript is believed to have been written over six hundred years ago.',
      voicePromptVi: 'Bản thảo cổ được tin là đã được viết cách đây hơn sáu trăm năm.',
      nextDayTeaser: { vi: 'Ngày 7: Nhập vai phỏng vấn phóng viên về kế hoạch tái phát triển khu phố!', en: 'Day 7: Role-play a journalist briefing on a city project!' },
      speedDrill: [
        {
          id: 'w271-sd1',
          questionEn: 'Rewrite starting with "It": "Experts believe that sleep deprivation harms focus."',
          questionVi: 'Viết lại bắt đầu bằng "It": "Experts believe that sleep deprivation harms focus."',
          responseSeconds: 5,
          modelAnswerEn: 'It is believed that sleep deprivation harms focus.',
          hintVi: 'Dùng "It is believed that...".',
        },
        {
          id: 'w271-sd2',
          questionEn: 'Rewrite starting with "The company": "Analysts expect the company to hire 200 engineers."',
          questionVi: 'Viết lại bắt đầu bằng "The company": "Analysts expect the company to hire 200 engineers."',
          responseSeconds: 5,
          modelAnswerEn: 'The company is expected to hire 200 engineers.',
          hintVi: 'Dùng "is expected to + V".',
        },
        {
          id: 'w271-sd3',
          questionEn: 'Rewrite starting with "The thief": "Police think the thief escaped through a side window."',
          questionVi: 'Viết lại bắt đầu bằng "The thief": "Police think the thief escaped through a side window."',
          responseSeconds: 5,
          modelAnswerEn: 'The thief is thought to have escaped through a side window.',
          hintVi: 'Quá khứ → "to have escaped".',
        },
        {
          id: 'w271-sd4',
          questionEn: 'Rewrite starting with "The bridge": "Historians say the bridge was built in 1780."',
          questionVi: 'Viết lại bắt đầu bằng "The bridge": "Historians say the bridge was built in 1780."',
          responseSeconds: 5,
          modelAnswerEn: 'The bridge is said to have been built in 1780.',
          hintVi: 'Bị động quá khứ → "to have been built".',
        },
        {
          id: 'w271-sd5',
          questionEn: 'Rewrite starting with "There": "People expect there will be heavy rain this weekend."',
          questionVi: 'Viết lại bắt đầu bằng "There": "People expect there will be heavy rain this weekend."',
          responseSeconds: 5,
          modelAnswerEn: 'There is expected to be heavy rain this weekend.',
          hintVi: 'Dùng "There is expected to be...".',
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week271-roleplay',
      title: { vi: 'Nhập vai: Trao đổi bản tin cùng biên tập viên', en: 'Role-Play: Editorial Briefing on City Project' },
      subtitle: { vi: 'Hội thoại 8 lượt cùng biên tập viên Leo', en: '8-turn editorial check-in with editor Leo' },
      goal: {
        vi: 'Trình bày thông tin dự án công cộng một cách thận trọng, phân biệt rõ dữ kiện đã xác minh và tin chưa kiểm chứng.',
        en: 'Report public project updates cautiously, distinguishing verified facts from unconfirmed claims.',
      },
      intro: {
        vi: 'Bạn là phóng viên cộng đồng đang báo cáo nhanh với biên tập viên Leo về dự án cải tạo công viên ven sông. Hãy dùng bị động tường thuật để giữ chuẩn mực báo chí B2.',
        en: 'As a local reporter, you brief editor Leo on the riverside park redevelopment using cautious, accurate passive reporting.',
      },
      vocab: [
        { en: 'press release', ipa: '/ˈpres rɪˌliːs/', vi: 'thông cáo báo chí', example: 'Our figures match the official press release.', exampleVi: 'Số liệu của chúng ta khớp với thông cáo báo chí chính thức.' },
      ],
      patterns: [
        {
          en: 'The park [is expected to]..., though [it has been suggested that]...',
          vi: 'Công viên [dự kiến sẽ]..., dù [có ý kiến cho rằng]...',
        },
      ],
      pronunciation: [
        {
          sound: 'expected to · rumored to be · thought to have been',
          ipa: '/ɪkˈspek.tɪd tə · ˈruː.mɚd tə biː · ˈθɔːt təv bɪn/',
          tip: { vi: 'Giữ tốc độ vừa phải, rõ ràng ở các cụm nguyên mẫu hoàn thành.', en: 'Keep a measured pace and articulate perfect infinitives cleanly.' },
          example: 'expected to · rumored to be · thought to have been',
        },
      ],
      audioLines: [
        { speaker: 'A', text: 'Morning! Do we have enough verified details for the riverside park story?' },
        { speaker: 'B', text: 'Mostly, yes. The city council is expected to approve the final phase later this week.' },
      ],
      missionSteps: [
        { vi: 'Hoàn thành 8 lượt nhập vai với Leo và tự chấm điểm.', en: 'Complete the 8-turn role-play with Leo and self-rate.' },
      ],
      voicePromptEn: 'The city council is expected to approve the final phase, though funding is said to be tight.',
      voicePromptVi: 'Hội đồng thành phố dự kiến sẽ phê duyệt giai đoạn cuối, dù nguồn vốn được cho là khá eo hẹp.',
      nextDayTeaser: { vi: 'Tuần 272: Đảo ngữ nhấn mạnh (Never have I..., Not only did...)!', en: 'Week 272: Inversion for Emphasis!' },
      rolePlay: {
        scenario: { vi: 'Báo cáo tiến độ tin bài về dự án công viên ven sông với biên tập viên Leo.', en: 'Editorial briefing on the riverside park redevelopment with editor Leo.' },
        partnerName: 'Leo',
        learnerRole: 'Phóng viên địa phương (Local Reporter)',
        lines: [
          { speaker: 'partner', en: 'Hey! Ready to run through the riverside park story before we publish?', vi: 'Chào bạn! Sẵn sàng rà lại tin về công viên ven sông trước khi đăng chưa?' },
          { speaker: 'learner', en: 'Yes! First, the city council is expected to unveil the new bike path map on Thursday.', vi: 'Rồi ạ! Đầu tiên, hội đồng thành phố dự kiến sẽ công bố bản đồ đường xe đạp mới vào thứ Năm.', hint: { vi: 'Dùng "is expected to + V".', en: 'Use "is expected to + V".' } },
          { speaker: 'partner', en: 'Solid. What about the rumor that an old stone pier was found under the riverbank?', vi: 'Chắc chắn rồi. Thế còn tin đồn tìm thấy bến đá cổ dưới bờ sông thì sao?' },
          { speaker: 'learner', en: 'The pier is thought to have been built in the 1880s, though archaeologists are still checking preliminary records.', vi: 'Bến đá được cho là đã được xây từ thập niên 1880, dù các nhà khảo cổ vẫn đang kiểm tra hồ sơ sơ bộ.', hint: { vi: 'Dùng "is thought to have been + V3".', en: 'Use "is thought to have been + V3".' } },
          { speaker: 'partner', en: 'Fascinating! Should we mention the budget overrun people are talking about?', vi: 'Thú vị đấy! Mình có nên nhắc chuyện vượt ngân sách mà mọi người đang bàn không?' },
          { speaker: 'learner', en: 'Let’s phrase it cautiously: it has been suggested that material costs rose, but the claims remain unverified.', vi: 'Mình nên diễn đạt thận trọng: có ý kiến cho rằng chi phí vật liệu đã tăng, nhưng thông tin này vẫn chưa được kiểm chứng.', hint: { vi: 'Dùng "it has been suggested that..." và "unverified".', en: 'Use "it has been suggested that..." and "unverified".' } },
          { speaker: 'partner', en: 'Smart call. Any word on when the café pavilion will open?', vi: 'Chuẩn đấy. Có tin gì về thời điểm khu quán cà phê mở cửa chưa?' },
          { speaker: 'learner', en: 'There is rumored to be a soft opening in June, and it is widely believed that local vendors will run it.', vi: 'Được đồn là sẽ mở thử nghiệm vào tháng Sáu, và nhiều người tin rằng các hộ kinh doanh địa phương sẽ vận hành nó.', hint: { vi: 'Dùng "There is rumored to be..." và "It is widely believed that...".', en: 'Use "There is rumored to be..." and "It is widely believed that...".' } },
        ],
      },
      rubricCriteria: [
        { id: 'w271-c1', label: { vi: 'Dùng đủ 3 dạng bị động tường thuật', en: 'Used all 3 passive reporting forms' }, description: { vi: 'Kết hợp It is..., S is expected to..., và to have been V3.', en: 'Combined impersonal, personal, and past-infinitive forms.' }, maxPoints: 5 },
        { id: 'w271-c2', label: { vi: 'Giữ giọng điệu báo chí thận trọng, khách quan', en: 'Maintained cautious, objective tone' }, description: { vi: 'Phân biệt rõ thông tin chính thức và tin chưa kiểm chứng.', en: 'Distinguished confirmed updates from unverified rumors.' }, maxPoints: 5 },
        { id: 'w271-c3', label: { vi: 'Rút gọn "to / to have" mượt mà, phát âm rõ', en: 'Smooth infinitive reductions & clear stress' }, description: { vi: 'Đọc tự nhiên "expected to", "thought to have been".', en: 'Natural rhythm and accurate stress on reporting verbs.' }, maxPoints: 5 },
      ],
    },
  ],
});

export const WEEKS_267_TO_271: LessonDay[] = [
  ...WEEK_267,
  ...WEEK_268,
  ...WEEK_269,
  ...WEEK_270,
  ...WEEK_271,
];
